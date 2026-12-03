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

export const CurrencySchema = Type.Union(
  [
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
    Type.Literal('BIF'),
    Type.Literal('BMD'),
    Type.Literal('BND'),
    Type.Literal('BOB'),
    Type.Literal('BRL'),
    Type.Literal('BSD'),
    Type.Literal('BWP'),
    Type.Literal('BYN'),
    Type.Literal('BZD'),
    Type.Literal('CAD'),
    Type.Literal('CDF'),
    Type.Literal('CHF'),
    Type.Literal('CLF'),
    Type.Literal('CLP'),
    Type.Literal('CNY'),
    Type.Literal('COP'),
    Type.Literal('CRC'),
    Type.Literal('CVE'),
    Type.Literal('CZK'),
    Type.Literal('DJF'),
    Type.Literal('DKK'),
    Type.Literal('DOP'),
    Type.Literal('DZD'),
    Type.Literal('EGP'),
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
    Type.Literal('ISK'),
    Type.Literal('JMD'),
    Type.Literal('JPY'),
    Type.Literal('KES'),
    Type.Literal('KGS'),
    Type.Literal('KHR'),
    Type.Literal('KMF'),
    Type.Literal('KRW'),
    Type.Literal('KYD'),
    Type.Literal('KZT'),
    Type.Literal('LAK'),
    Type.Literal('LBP'),
    Type.Literal('LKR'),
    Type.Literal('LRD'),
    Type.Literal('LSL'),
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
    Type.Literal('MYR'),
    Type.Literal('MZN'),
    Type.Literal('NAD'),
    Type.Literal('NGN'),
    Type.Literal('NIO'),
    Type.Literal('NOK'),
    Type.Literal('NPR'),
    Type.Literal('NZD'),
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
    Type.Literal('SEK'),
    Type.Literal('SGD'),
    Type.Literal('SHP'),
    Type.Literal('SLL'),
    Type.Literal('SOS'),
    Type.Literal('SRD'),
    Type.Literal('STD'),
    Type.Literal('SYP'),
    Type.Literal('SZL'),
    Type.Literal('THB'),
    Type.Literal('TJS'),
    Type.Literal('TND'),
    Type.Literal('TOP'),
    Type.Literal('TRY'),
    Type.Literal('TTD'),
    Type.Literal('TWD'),
    Type.Literal('TZS'),
    Type.Literal('UAH'),
    Type.Literal('UGX'),
    Type.Literal('USD'),
    Type.Literal('UYU'),
    Type.Literal('UZS'),
    Type.Literal('VND'),
    Type.Literal('VUV'),
    Type.Literal('WST'),
    Type.Literal('XAF'),
    Type.Literal('XCD'),
    Type.Literal('XOF'),
    Type.Literal('XPF'),
    Type.Literal('YER'),
    Type.Literal('ZAR'),
    Type.Literal('ZMW'),
  ],
  { ref: 'Currency', examples: ['USD'] },
)

export type Currency = Static<typeof CurrencySchema>

export const PaymentTermObjectSchema = Type.Object(
  {
    term_type: Type.Union(
      [
        Type.Literal('due_on_receipt'),
        Type.Literal('net'),
        Type.Literal('end_of_month'),
        Type.Literal('net_end_of_month'),
        Type.Literal('days_end_of_month'),
        Type.Literal('day_of_month'),
      ],
      {
        description:
          'The type of payment term. It decides which other fields are accepted and returned.',
        examples: ['net'],
      },
    ),
    days: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 365,
        description:
          'The number of days. Required for `net`, `net_end_of_month` and `days_end_of_month`; not accepted for other term types.',
        examples: [30],
      }),
    ),
    day_of_month: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 31,
        description:
          'The day of the month the invoice is due on. Required for `day_of_month`; not accepted for other term types.',
        examples: [15],
      }),
    ),
    month_offset: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 12,
        description:
          'The number of months after the issuing month. Only accepted for `day_of_month`. Defaults to `1` (the following month) when omitted; always returned for a `day_of_month` term.',
        examples: [1],
        default: 1,
      }),
    ),
  },
  {
    ref: 'PaymentTermObject',
    description:
      'A structured payment term. It defines how the payment due date of an invoice is computed from its issuing date.\n\nThe fields accepted and returned depend on `term_type`:\n- `due_on_receipt`: no other field. The invoice is due on its issuing date.\n- `net`: `days`. Due `days` days after the issuing date.\n- `end_of_month`: no other field. Due on the last day of the issuing month.\n- `net_end_of_month`: `days`. Due `days` days after the last day of the issuing month.\n- `days_end_of_month`: `days`. Due on the last day of the month reached `days` days after the issuing date.\n- `day_of_month`: `day_of_month` and `month_offset`. Due on `day_of_month` of the month `month_offset` months after the issuing month. A day past the end of the target month is clamped to its last day. With a `month_offset` of `0`, a day already past on the issuing date rolls over to the following month.\n\nAny field not listed for the `term_type` is rejected with a `422` and the error code `unexpected_fields`. Other error codes on this field: `invalid_format`, `invalid_term_type`, `invalid_days`, `invalid_day_of_month`, `invalid_month_offset`.\n\nThe legacy integer field `net_payment_term` is an alias of this object: `days` for a `net` term, `0` for `due_on_receipt`, and `null` for every other term type.\n',
  },
)

export type PaymentTermObject = Static<typeof PaymentTermObjectSchema>

export const CountryOrNullSchema = Type.Union([
  Type.Union(
    [
      Type.Literal('AD'),
      Type.Literal('AE'),
      Type.Literal('AF'),
      Type.Literal('AG'),
      Type.Literal('AI'),
      Type.Literal('AL'),
      Type.Literal('AM'),
      Type.Literal('AO'),
      Type.Literal('AQ'),
      Type.Literal('AR'),
      Type.Literal('AS'),
      Type.Literal('AT'),
      Type.Literal('AU'),
      Type.Literal('AW'),
      Type.Literal('AX'),
      Type.Literal('AZ'),
      Type.Literal('BA'),
      Type.Literal('BB'),
      Type.Literal('BD'),
      Type.Literal('BE'),
      Type.Literal('BF'),
      Type.Literal('BG'),
      Type.Literal('BH'),
      Type.Literal('BI'),
      Type.Literal('BJ'),
      Type.Literal('BL'),
      Type.Literal('BM'),
      Type.Literal('BN'),
      Type.Literal('BO'),
      Type.Literal('BQ'),
      Type.Literal('BR'),
      Type.Literal('BS'),
      Type.Literal('BT'),
      Type.Literal('BV'),
      Type.Literal('BW'),
      Type.Literal('BY'),
      Type.Literal('BZ'),
      Type.Literal('CA'),
      Type.Literal('CC'),
      Type.Literal('CD'),
      Type.Literal('CF'),
      Type.Literal('CG'),
      Type.Literal('CH'),
      Type.Literal('CI'),
      Type.Literal('CK'),
      Type.Literal('CL'),
      Type.Literal('CM'),
      Type.Literal('CN'),
      Type.Literal('CO'),
      Type.Literal('CR'),
      Type.Literal('CU'),
      Type.Literal('CV'),
      Type.Literal('CW'),
      Type.Literal('CX'),
      Type.Literal('CY'),
      Type.Literal('CZ'),
      Type.Literal('DE'),
      Type.Literal('DJ'),
      Type.Literal('DK'),
      Type.Literal('DM'),
      Type.Literal('DO'),
      Type.Literal('DZ'),
      Type.Literal('EC'),
      Type.Literal('EE'),
      Type.Literal('EG'),
      Type.Literal('EH'),
      Type.Literal('ER'),
      Type.Literal('ES'),
      Type.Literal('ET'),
      Type.Literal('FI'),
      Type.Literal('FJ'),
      Type.Literal('FK'),
      Type.Literal('FM'),
      Type.Literal('FO'),
      Type.Literal('FR'),
      Type.Literal('GA'),
      Type.Literal('GB'),
      Type.Literal('GD'),
      Type.Literal('GE'),
      Type.Literal('GF'),
      Type.Literal('GG'),
      Type.Literal('GH'),
      Type.Literal('GI'),
      Type.Literal('GL'),
      Type.Literal('GM'),
      Type.Literal('GN'),
      Type.Literal('GP'),
      Type.Literal('GQ'),
      Type.Literal('GR'),
      Type.Literal('GS'),
      Type.Literal('GT'),
      Type.Literal('GU'),
      Type.Literal('GW'),
      Type.Literal('GY'),
      Type.Literal('HK'),
      Type.Literal('HM'),
      Type.Literal('HN'),
      Type.Literal('HR'),
      Type.Literal('HT'),
      Type.Literal('HU'),
      Type.Literal('ID'),
      Type.Literal('IE'),
      Type.Literal('IL'),
      Type.Literal('IM'),
      Type.Literal('IN'),
      Type.Literal('IO'),
      Type.Literal('IQ'),
      Type.Literal('IR'),
      Type.Literal('IS'),
      Type.Literal('IT'),
      Type.Literal('JE'),
      Type.Literal('JM'),
      Type.Literal('JO'),
      Type.Literal('JP'),
      Type.Literal('KE'),
      Type.Literal('KG'),
      Type.Literal('KH'),
      Type.Literal('KI'),
      Type.Literal('KM'),
      Type.Literal('KN'),
      Type.Literal('KP'),
      Type.Literal('KR'),
      Type.Literal('KW'),
      Type.Literal('KY'),
      Type.Literal('KZ'),
      Type.Literal('LA'),
      Type.Literal('LB'),
      Type.Literal('LC'),
      Type.Literal('LI'),
      Type.Literal('LK'),
      Type.Literal('LR'),
      Type.Literal('LS'),
      Type.Literal('LT'),
      Type.Literal('LU'),
      Type.Literal('LV'),
      Type.Literal('LY'),
      Type.Literal('MA'),
      Type.Literal('MC'),
      Type.Literal('MD'),
      Type.Literal('ME'),
      Type.Literal('MF'),
      Type.Literal('MG'),
      Type.Literal('MH'),
      Type.Literal('MK'),
      Type.Literal('ML'),
      Type.Literal('MM'),
      Type.Literal('MN'),
      Type.Literal('MO'),
      Type.Literal('MP'),
      Type.Literal('MQ'),
      Type.Literal('MR'),
      Type.Literal('MS'),
      Type.Literal('MT'),
      Type.Literal('MU'),
      Type.Literal('MV'),
      Type.Literal('MW'),
      Type.Literal('MX'),
      Type.Literal('MY'),
      Type.Literal('MZ'),
      Type.Literal('NA'),
      Type.Literal('NC'),
      Type.Literal('NE'),
      Type.Literal('NF'),
      Type.Literal('NG'),
      Type.Literal('NI'),
      Type.Literal('NL'),
      Type.Literal('NO'),
      Type.Literal('NP'),
      Type.Literal('NR'),
      Type.Literal('NU'),
      Type.Literal('NZ'),
      Type.Literal('OM'),
      Type.Literal('PA'),
      Type.Literal('PE'),
      Type.Literal('PF'),
      Type.Literal('PG'),
      Type.Literal('PH'),
      Type.Literal('PK'),
      Type.Literal('PL'),
      Type.Literal('PM'),
      Type.Literal('PN'),
      Type.Literal('PR'),
      Type.Literal('PS'),
      Type.Literal('PT'),
      Type.Literal('PW'),
      Type.Literal('PY'),
      Type.Literal('QA'),
      Type.Literal('RE'),
      Type.Literal('RO'),
      Type.Literal('RS'),
      Type.Literal('RU'),
      Type.Literal('RW'),
      Type.Literal('SA'),
      Type.Literal('SB'),
      Type.Literal('SC'),
      Type.Literal('SD'),
      Type.Literal('SE'),
      Type.Literal('SG'),
      Type.Literal('SH'),
      Type.Literal('SI'),
      Type.Literal('SJ'),
      Type.Literal('SK'),
      Type.Literal('SL'),
      Type.Literal('SM'),
      Type.Literal('SN'),
      Type.Literal('SO'),
      Type.Literal('SR'),
      Type.Literal('SS'),
      Type.Literal('ST'),
      Type.Literal('SV'),
      Type.Literal('SX'),
      Type.Literal('SY'),
      Type.Literal('SZ'),
      Type.Literal('TC'),
      Type.Literal('TD'),
      Type.Literal('TF'),
      Type.Literal('TG'),
      Type.Literal('TH'),
      Type.Literal('TJ'),
      Type.Literal('TK'),
      Type.Literal('TL'),
      Type.Literal('TM'),
      Type.Literal('TN'),
      Type.Literal('TO'),
      Type.Literal('TR'),
      Type.Literal('TT'),
      Type.Literal('TV'),
      Type.Literal('TW'),
      Type.Literal('TZ'),
      Type.Literal('UA'),
      Type.Literal('UG'),
      Type.Literal('UM'),
      Type.Literal('US'),
      Type.Literal('UY'),
      Type.Literal('UZ'),
      Type.Literal('VA'),
      Type.Literal('VC'),
      Type.Literal('VE'),
      Type.Literal('VG'),
      Type.Literal('VI'),
      Type.Literal('VN'),
      Type.Literal('VU'),
      Type.Literal('WF'),
      Type.Literal('WS'),
      Type.Literal('YE'),
      Type.Literal('YT'),
      Type.Literal('ZA'),
      Type.Literal('ZM'),
      Type.Literal('ZW'),
    ],
    { ref: 'CountryOrNull', examples: ['US'] },
  ),
  Type.Null(),
])

export type CountryOrNull = Static<typeof CountryOrNullSchema>

export const TimezoneSchema = Type.Union(
  [
    Type.Literal('UTC'),
    Type.Literal('Africa/Algiers'),
    Type.Literal('Africa/Cairo'),
    Type.Literal('Africa/Casablanca'),
    Type.Literal('Africa/Harare'),
    Type.Literal('Africa/Johannesburg'),
    Type.Literal('Africa/Monrovia'),
    Type.Literal('Africa/Nairobi'),
    Type.Literal('America/Argentina/Buenos_Aires'),
    Type.Literal('America/Bogota'),
    Type.Literal('America/Caracas'),
    Type.Literal('America/Chicago'),
    Type.Literal('America/Chihuahua'),
    Type.Literal('America/Denver'),
    Type.Literal('America/Guatemala'),
    Type.Literal('America/Guyana'),
    Type.Literal('America/Halifax'),
    Type.Literal('America/Indiana/Indianapolis'),
    Type.Literal('America/Juneau'),
    Type.Literal('America/La_Paz'),
    Type.Literal('America/Lima'),
    Type.Literal('America/Los_Angeles'),
    Type.Literal('America/Mazatlan'),
    Type.Literal('America/Mexico_City'),
    Type.Literal('America/Monterrey'),
    Type.Literal('America/Montevideo'),
    Type.Literal('America/New_York'),
    Type.Literal('America/Nuuk'),
    Type.Literal('America/Phoenix'),
    Type.Literal('America/Puerto_Rico'),
    Type.Literal('America/Regina'),
    Type.Literal('America/Santiago'),
    Type.Literal('America/Sao_Paulo'),
    Type.Literal('America/St_Johns'),
    Type.Literal('America/Tijuana'),
    Type.Literal('Asia/Almaty'),
    Type.Literal('Asia/Baghdad'),
    Type.Literal('Asia/Baku'),
    Type.Literal('Asia/Bangkok'),
    Type.Literal('Asia/Chongqing'),
    Type.Literal('Asia/Colombo'),
    Type.Literal('Asia/Dhaka'),
    Type.Literal('Asia/Hong_Kong'),
    Type.Literal('Asia/Irkutsk'),
    Type.Literal('Asia/Jakarta'),
    Type.Literal('Asia/Jerusalem'),
    Type.Literal('Asia/Kabul'),
    Type.Literal('Asia/Kamchatka'),
    Type.Literal('Asia/Karachi'),
    Type.Literal('Asia/Kathmandu'),
    Type.Literal('Asia/Kolkata'),
    Type.Literal('Asia/Krasnoyarsk'),
    Type.Literal('Asia/Kuala_Lumpur'),
    Type.Literal('Asia/Kuwait'),
    Type.Literal('Asia/Magadan'),
    Type.Literal('Asia/Muscat'),
    Type.Literal('Asia/Novosibirsk'),
    Type.Literal('Asia/Riyadh'),
    Type.Literal('Asia/Seoul'),
    Type.Literal('Asia/Shanghai'),
    Type.Literal('Asia/Singapore'),
    Type.Literal('Asia/Srednekolymsk'),
    Type.Literal('Asia/Taipei'),
    Type.Literal('Asia/Tashkent'),
    Type.Literal('Asia/Tbilisi'),
    Type.Literal('Asia/Tehran'),
    Type.Literal('Asia/Tokyo'),
    Type.Literal('Asia/Ulaanbaatar'),
    Type.Literal('Asia/Urumqi'),
    Type.Literal('Asia/Vladivostok'),
    Type.Literal('Asia/Yakutsk'),
    Type.Literal('Asia/Yangon'),
    Type.Literal('Asia/Yekaterinburg'),
    Type.Literal('Asia/Yerevan'),
    Type.Literal('Atlantic/Azores'),
    Type.Literal('Atlantic/Cape_Verde'),
    Type.Literal('Atlantic/South_Georgia'),
    Type.Literal('Australia/Adelaide'),
    Type.Literal('Australia/Brisbane'),
    Type.Literal('Australia/Darwin'),
    Type.Literal('Australia/Hobart'),
    Type.Literal('Australia/Melbourne'),
    Type.Literal('Australia/Perth'),
    Type.Literal('Australia/Sydney'),
    Type.Literal('Europe/Amsterdam'),
    Type.Literal('Europe/Athens'),
    Type.Literal('Europe/Belgrade'),
    Type.Literal('Europe/Berlin'),
    Type.Literal('Europe/Bratislava'),
    Type.Literal('Europe/Brussels'),
    Type.Literal('Europe/Bucharest'),
    Type.Literal('Europe/Budapest'),
    Type.Literal('Europe/Copenhagen'),
    Type.Literal('Europe/Dublin'),
    Type.Literal('Europe/Helsinki'),
    Type.Literal('Europe/Istanbul'),
    Type.Literal('Europe/Kaliningrad'),
    Type.Literal('Europe/Kyiv'),
    Type.Literal('Europe/Lisbon'),
    Type.Literal('Europe/Ljubljana'),
    Type.Literal('Europe/London'),
    Type.Literal('Europe/Madrid'),
    Type.Literal('Europe/Minsk'),
    Type.Literal('Europe/Moscow'),
    Type.Literal('Europe/Paris'),
    Type.Literal('Europe/Prague'),
    Type.Literal('Europe/Riga'),
    Type.Literal('Europe/Rome'),
    Type.Literal('Europe/Samara'),
    Type.Literal('Europe/Sarajevo'),
    Type.Literal('Europe/Skopje'),
    Type.Literal('Europe/Sofia'),
    Type.Literal('Europe/Stockholm'),
    Type.Literal('Europe/Tallinn'),
    Type.Literal('Europe/Vienna'),
    Type.Literal('Europe/Vilnius'),
    Type.Literal('Europe/Volgograd'),
    Type.Literal('Europe/Warsaw'),
    Type.Literal('Europe/Zagreb'),
    Type.Literal('Europe/Zurich'),
    Type.Literal('GMT+12'),
    Type.Literal('Pacific/Apia'),
    Type.Literal('Pacific/Auckland'),
    Type.Literal('Pacific/Chatham'),
    Type.Literal('Pacific/Fakaofo'),
    Type.Literal('Pacific/Fiji'),
    Type.Literal('Pacific/Guadalcanal'),
    Type.Literal('Pacific/Guam'),
    Type.Literal('Pacific/Honolulu'),
    Type.Literal('Pacific/Majuro'),
    Type.Literal('Pacific/Midway'),
    Type.Literal('Pacific/Noumea'),
    Type.Literal('Pacific/Pago_Pago'),
    Type.Literal('Pacific/Port_Moresby'),
    Type.Literal('Pacific/Tongatapu'),
  ],
  { ref: 'Timezone', examples: ['America/Los_Angeles'] },
)

export type Timezone = Static<typeof TimezoneSchema>

export const BillingEntityObjectSchema = Type.Object(
  {
    lago_id: Type.String({
      format: 'uuid',
      description: 'A unique identifier for the billing entity in the Lago application',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    code: Type.String({
      description: 'The unique code of the billing entity',
      examples: ['acme_corp'],
    }),
    name: Type.String({ description: 'The name of the billing entity', examples: ['Acme Corp'] }),
    default_currency: CurrencySchema,
    document_locale: Type.String({
      description:
        'The language of the documents generated for this billing entity, in the ISO 639-1 format.',
      examples: ['en'],
    }),
    document_numbering: Type.Union(
      [Type.Literal('per_customer'), Type.Literal('per_billing_entity')],
      {
        description:
          'The type of document numbering for this billing entity:\n- `per_customer`: document numbers are unique per customer\n- `per_billing_entity`: document numbers are unique per billing entity',
        examples: ['per_customer'],
      },
    ),
    document_number_prefix: Type.Union([
      Type.String({
        description:
          'The prefix used in document numbers for this billing entity. It is upper cased. When no prefix is given at creation, Lago builds one from the first three letters of the name and the last four characters of the identifier.',
        examples: ['ABC-123'],
      }),
      Type.Null(),
    ]),
    finalize_zero_amount_invoice: Type.Boolean({
      description: 'Whether to finalize invoices with zero amount for this billing entity',
      examples: [true],
    }),
    invoice_footer: Type.Union([
      Type.String({
        description: 'The footer text to be displayed on invoices for this billing entity',
        examples: ['Thank you for your business'],
      }),
      Type.Null(),
    ]),
    invoice_grace_period: Type.Integer({
      description: 'The grace period (in days) for invoice finalization',
      examples: [0],
    }),
    subscription_invoice_issuing_date_anchor: Type.Optional(
      Type.Union([Type.Literal('current_period_end'), Type.Literal('next_period_start')], {
        description:
          "Defines whether the issuing date follows the current billing period's end date or the next period starting date.",
        default: 'next_period_start',
      }),
    ),
    subscription_invoice_issuing_date_adjustment: Type.Optional(
      Type.Union([Type.Literal('align_with_finalization_date'), Type.Literal('keep_anchor')], {
        description:
          'The logic applied on top of the subscription_invoice_issuing_date_anchor rule. You can opt to use the invoice finalization date, that includes any configured grace period.',
        default: 'align_with_finalization_date',
      }),
    ),
    is_default: Type.Boolean({
      description:
        "Whether this billing entity is the organization's default billing entity. The default billing entity is the oldest active one, and is used as a fallback whenever no billing entity is provided, for example when an invoice is created. This flag cannot be changed.",
      examples: [false],
    }),
    payment_term: Type.Union([PaymentTermObjectSchema, Type.Null()], {
      description:
        'The structured payment term of the billing entity. It applies to every customer and subscription of the billing entity that has no term of its own. New billing entities default to a `net` term of `0` days. It is `null` when the term was removed, and invoices are then due on their issuing date.',
    }),
    net_payment_term: Type.Union([
      Type.Integer({
        description:
          '**Deprecated.** Use `payment_term` instead. Legacy alias of `payment_term`, expressed in days. It is the `days` of a `net` term, `0` for a `due_on_receipt` term, and `null` for every other term type or when the billing entity has no term.',
        examples: [0],
        deprecated: true,
      }),
      Type.Null(),
    ]),
    address_line1: Type.Union([
      Type.String({
        description: 'The first line of the billing address',
        examples: ['5230 Penfield Ave'],
      }),
      Type.Null(),
    ]),
    address_line2: Type.Union([
      Type.String({
        description: 'The second line of the billing address',
        examples: ['Suite 100'],
      }),
      Type.Null(),
    ]),
    phone: Type.Union([
      Type.String({
        description: 'The phone number of the billing entity',
        examples: ['1-171-883-3711 x245'],
      }),
      Type.Null(),
    ]),
    city: Type.Union([
      Type.String({ description: 'The city of the billing address', examples: ['Woodland Hills'] }),
      Type.Null(),
    ]),
    state: Type.Union([
      Type.String({ description: 'The state of the billing address', examples: ['CA'] }),
      Type.Null(),
    ]),
    country: CountryOrNullSchema,
    zipcode: Type.Union([
      Type.String({ description: 'The zipcode of the billing address', examples: ['91364'] }),
      Type.Null(),
    ]),
    email: Type.Union([
      Type.String({
        format: 'email',
        description: 'The email address of the billing entity',
        examples: ['billing@acme.com'],
      }),
      Type.Null(),
    ]),
    legal_name: Type.Union([
      Type.String({
        description: 'The legal name of the billing entity',
        examples: ['Acme Corporation'],
      }),
      Type.Null(),
    ]),
    legal_number: Type.Union([
      Type.String({
        description: 'The legal registration number of the billing entity',
        examples: ['US123456789'],
      }),
      Type.Null(),
    ]),
    tax_identification_number: Type.Union([
      Type.String({
        description: 'The tax identification number of the billing entity',
        examples: ['EU123456789'],
      }),
      Type.Null(),
    ]),
    timezone: TimezoneSchema,
    email_settings: Type.Array(
      Type.Union([
        Type.Literal('invoice.finalized'),
        Type.Literal('credit_note.created'),
        Type.Literal('payment_receipt.created'),
      ]),
      { description: 'The email notification settings for this billing entity' },
    ),
    eu_tax_management: Type.Union([
      Type.Boolean({
        description:
          'Whether EU tax management is enabled for this billing entity. It can only be enabled when the billing entity country is in the European Union.',
        examples: [false],
      }),
      Type.Null(),
    ]),
    einvoicing: Type.Boolean({
      description:
        'Whether e-invoicing is enabled for this billing entity. It can only be enabled when the billing entity country is `FR` or `DE`.',
      examples: [false],
    }),
    logo_url: Type.Union([
      Type.String({
        format: 'uri',
        description: "The URL of the billing entity's logo",
        examples: ['https://getlago.com/logo.png'],
      }),
      Type.Null(),
    ]),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date and time when the billing entity was created',
      examples: ['2022-04-29T08:59:51Z'],
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date and time when the billing entity was last updated',
      examples: ['2022-04-29T08:59:51Z'],
    }),
  },
  { ref: 'BillingEntityObject', description: 'Billing entity object' },
)

export type BillingEntityObject = Static<typeof BillingEntityObjectSchema>

export const ApiErrorUnauthorizedSchema = Type.Object(
  { status: Type.Integer({ examples: [401] }), error: Type.String({ examples: ['Unauthorized'] }) },
  { ref: 'ApiErrorUnauthorized' },
)

export type ApiErrorUnauthorized = Static<typeof ApiErrorUnauthorizedSchema>

export const ApiErrorForbiddenSchema = Type.Object(
  {
    status: Type.Integer({ examples: [403] }),
    error: Type.String({ examples: ['Forbidden'] }),
    code: Type.String({ examples: ['feature_unavailable'] }),
  },
  { ref: 'ApiErrorForbidden' },
)

export type ApiErrorForbidden = Static<typeof ApiErrorForbiddenSchema>

export const BillingEntityCreateInputSchema = Type.Object(
  {
    billing_entity: Type.Object({
      code: Type.String({
        description: 'The unique code of the billing entity',
        examples: ['acme_corp'],
      }),
      name: Type.String({ description: 'The name of the billing entity', examples: ['Acme Corp'] }),
      default_currency: Type.Optional(CurrencySchema),
      document_numbering: Type.Optional(
        Type.Union([Type.Literal('per_customer'), Type.Literal('per_billing_entity')], {
          description:
            'The type of document numbering for this billing entity:\n- `per_customer`: document numbers are unique per customer\n- `per_billing_entity`: document numbers are unique per billing entity',
        }),
      ),
      document_number_prefix: Type.Optional(
        Type.Union([
          Type.String({
            minLength: 1,
            maxLength: 10,
            description:
              'The prefix used in document numbers for this billing entity (1 to 10 characters). It is upper cased. When it is not provided, Lago builds one from the first three letters of the name and the last four characters of the identifier.',
            examples: ['ABC-123'],
          }),
          Type.Null(),
        ]),
      ),
      finalize_zero_amount_invoice: Type.Optional(
        Type.Boolean({
          description: 'Whether to finalize invoices with zero amount for this billing entity',
          examples: [true],
        }),
      ),
      billing_configuration: Type.Optional(
        Type.Object({
          invoice_footer: Type.Optional(
            Type.String({
              maxLength: 600,
              description:
                'The footer text to be displayed on invoices for this billing entity (600 characters max).',
              examples: ['Thank you for your business'],
            }),
          ),
          document_locale: Type.Optional(
            Type.String({
              description:
                'The language of the documents generated for this billing entity, in the ISO 639-1 format.',
              examples: ['en'],
            }),
          ),
          invoice_grace_period: Type.Optional(
            Type.Integer({
              description:
                'The grace period (in days) for invoice finalization. This is a premium feature, the value is ignored without a premium license.',
              examples: [0],
            }),
          ),
          subscription_invoice_issuing_date_anchor: Type.Optional(
            Type.Union([Type.Literal('current_period_end'), Type.Literal('next_period_start')], {
              description:
                "Defines whether the issuing date follows the current billing period's end date or the next period starting date.",
              default: 'next_period_start',
            }),
          ),
          subscription_invoice_issuing_date_adjustment: Type.Optional(
            Type.Union(
              [Type.Literal('align_with_finalization_date'), Type.Literal('keep_anchor')],
              {
                description:
                  'The logic applied on top of the subscription_invoice_issuing_date_anchor rule. You can opt to use the invoice finalization date, that includes any configured grace period.',
                default: 'align_with_finalization_date',
              },
            ),
          ),
        }),
      ),
      payment_term: Type.Optional(
        Type.Union([PaymentTermObjectSchema, Type.Null()], {
          description:
            'The structured payment term of the billing entity. It applies to every customer and subscription of the billing entity that has no term of its own. When neither `payment_term` nor `net_payment_term` is sent, the billing entity gets a `net` term of `0` days.\n\nIt supersedes the legacy `net_payment_term`, which is kept in sync as an alias. Whenever `payment_term` is sent, it wins and `net_payment_term` is ignored, even when `payment_term` is `null`, which clears both.\n\nWhen only `net_payment_term` is sent, the term becomes a `net` term of that many days, and `null` clears both.\n',
        }),
      ),
      net_payment_term: Type.Optional(
        Type.Union([
          Type.Integer({
            minimum: 0,
            maximum: 365,
            description:
              '**Deprecated.** Use `payment_term` instead. The net payment term (in days) for this billing entity. When `payment_term` is sent in the same request, even as `null`, `payment_term` wins and this field is ignored; see `payment_term` for the full rules. It must be between 0 and 365 days. Send `null` to create the billing entity with no term of its own.',
            examples: [0],
            deprecated: true,
          }),
          Type.Null(),
        ]),
      ),
      address_line1: Type.Optional(
        Type.Union([
          Type.String({
            description: 'The first line of the billing address',
            examples: ['5230 Penfield Ave'],
          }),
          Type.Null(),
        ]),
      ),
      address_line2: Type.Optional(
        Type.Union([
          Type.String({
            description: 'The second line of the billing address',
            examples: ['Suite 100'],
          }),
          Type.Null(),
        ]),
      ),
      phone: Type.Optional(
        Type.Union([
          Type.String({
            description: 'The phone number of the billing entity',
            examples: ['1-171-883-3711 x245'],
          }),
          Type.Null(),
        ]),
      ),
      city: Type.Optional(
        Type.Union([
          Type.String({
            description: 'The city of the billing address',
            examples: ['Woodland Hills'],
          }),
          Type.Null(),
        ]),
      ),
      state: Type.Optional(
        Type.Union([
          Type.String({ description: 'The state of the billing address', examples: ['CA'] }),
          Type.Null(),
        ]),
      ),
      country: Type.Optional(CountryOrNullSchema),
      zipcode: Type.Optional(
        Type.Union([
          Type.String({ description: 'The zipcode of the billing address', examples: ['91364'] }),
          Type.Null(),
        ]),
      ),
      email: Type.Optional(
        Type.Union([
          Type.String({
            format: 'email',
            description: 'The email address of the billing entity',
            examples: ['billing@acme.com'],
          }),
          Type.Null(),
        ]),
      ),
      legal_name: Type.Optional(
        Type.Union([
          Type.String({
            description: 'The legal name of the billing entity',
            examples: ['Acme Corporation'],
          }),
          Type.Null(),
        ]),
      ),
      legal_number: Type.Optional(
        Type.Union([
          Type.String({
            description: 'The legal registration number of the billing entity',
            examples: ['US123456789'],
          }),
          Type.Null(),
        ]),
      ),
      tax_identification_number: Type.Optional(
        Type.Union([
          Type.String({
            description: 'The tax identification number of the billing entity',
            examples: ['EU123456789'],
          }),
          Type.Null(),
        ]),
      ),
      timezone: Type.Optional(TimezoneSchema),
      email_settings: Type.Optional(
        Type.Array(
          Type.Union([
            Type.Literal('invoice.finalized'),
            Type.Literal('credit_note.created'),
            Type.Literal('payment_receipt.created'),
          ]),
          {
            description:
              'The email notification settings for this billing entity. This is a premium feature, the value is ignored without a premium license.',
          },
        ),
      ),
      eu_tax_management: Type.Optional(
        Type.Boolean({
          description:
            'Whether EU tax management is enabled for this billing entity. It can only be enabled when the billing entity country is in the European Union.',
          examples: [false],
        }),
      ),
      einvoicing: Type.Optional(
        Type.Boolean({
          description:
            'Whether e-invoicing is enabled for this billing entity. It can only be enabled when the billing entity country is `FR` or `DE`.',
          examples: [false],
        }),
      ),
      logo: Type.Optional(
        Type.Union([
          Type.String({
            format: 'uri',
            description:
              'The base64 encoded logo image for the billing entity. Accepted formats are PNG, JPG and JPEG, up to 800 kB.',
            examples: ['data:image/png;base64,...'],
          }),
          Type.Null(),
        ]),
      ),
    }),
  },
  { ref: 'BillingEntityCreateInput', description: 'Billing entity create input' },
)

export type BillingEntityCreateInput = Static<typeof BillingEntityCreateInputSchema>

export const ApiErrorBadRequestSchema = Type.Object(
  { status: Type.Integer({ examples: [400] }), error: Type.String({ examples: ['Bad request'] }) },
  { ref: 'ApiErrorBadRequest' },
)

export type ApiErrorBadRequest = Static<typeof ApiErrorBadRequestSchema>

export const ApiErrorUnprocessableEntitySchema = Type.Object(
  {
    status: Type.Integer({ examples: [422] }),
    error: Type.String({ examples: ['Unprocessable entity'] }),
    code: Type.String({ examples: ['validation_errors'] }),
    error_details: Type.Object({}),
  },
  { ref: 'ApiErrorUnprocessableEntity' },
)

export type ApiErrorUnprocessableEntity = Static<typeof ApiErrorUnprocessableEntitySchema>

export const TaxObjectSchema = Type.Object(
  {
    lago_id: Type.String({
      format: 'uuid',
      description: 'Unique identifier of the tax, created by Lago.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    name: Type.String({ description: 'Name of the tax.', examples: ['TVA'] }),
    code: Type.String({
      description: 'Unique code used to identify the tax associated with the API request.',
      examples: ['french_standard_vat'],
    }),
    description: Type.Union([
      Type.String({
        description: 'Internal description of the tax.',
        examples: ['French standard VAT'],
      }),
      Type.Null(),
    ]),
    rate: Type.Number({ description: 'The percentage rate of the tax.', examples: [20] }),
    applied_to_organization: Type.Boolean({
      description:
        "**Deprecated.** This field will be removed in a future version. When set to true, it applies the tax to the organization's default billing entity. To apply or remove a tax from any billing entity (including the default one), please use the `PUT /billing_entities/:code` endpoint instead.",
      examples: [true],
      deprecated: true,
    }),
    applied_to_billing_entities_codes: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The codes of the billing entities the tax is applied to, sorted alphabetically. It is empty when the tax is only attached to customers. This field is only returned by the tax endpoints, not by taxes nested in another object.',
        examples: [['acme_corp', 'foo_bar']],
      }),
    ),
    created_at: Type.String({
      format: 'date-time',
      description: 'Creation date of the tax.',
      examples: ['2023-07-06T14:35:58Z'],
    }),
  },
  { ref: 'TaxObject' },
)

export type TaxObject = Static<typeof TaxObjectSchema>

export const InvoiceCustomSectionObjectSchema = Type.Object(
  {
    lago_id: Type.String({
      format: 'uuid',
      description:
        'Unique identifier for the invoice custom section in the Lago application, generated by Lago to ensure record uniqueness within the system.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    name: Type.String({
      description: 'Name of the invoice custom section.',
      examples: ['EU Bank Details'],
    }),
    code: Type.String({
      description: 'Unique code identifying the invoice custom section for the API request.',
      examples: ['eu_bank_details'],
    }),
    description: Type.Optional(
      Type.String({
        description: 'Internal description of the invoice custom section.',
        examples: ['This section contains the bank details for EU customers.'],
      }),
    ),
    details: Type.Optional(
      Type.String({
        description: 'The value shown on the invoice PDF.',
        examples: ['Bank Name: Lago Bank, IBAN: FR7630004000031234567890143'],
      }),
    ),
    display_name: Type.Optional(
      Type.String({
        description: 'The name of the invoice custom section displayed on the invoice.',
        examples: ['Bank Details:'],
      }),
    ),
    applied_to_organization: Type.Optional(
      Type.Boolean({
        description:
          "**Deprecated.** This field will be removed in a future version. When set to true, it applies the invoice custom section to the organization's default billing entity. To apply or remove an invoice custom section from any billing entity (including the default one), please use the `PUT /billing_entities/:code` endpoint instead.",
        examples: [true],
        deprecated: true,
      }),
    ),
    organization_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'Unique identifier for the organization associated with the invoice custom section.',
        examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
      }),
    ),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Creation date of the tax.',
        examples: ['2023-07-06T14:35:58Z'],
      }),
    ),
  },
  { ref: 'InvoiceCustomSectionObject' },
)

export type InvoiceCustomSectionObject = Static<typeof InvoiceCustomSectionObjectSchema>

export const BillingEntityObjectExtendedSchema = Type.Intersect(
  [
    BillingEntityObjectSchema,
    Type.Object({
      taxes: Type.Optional(Type.Array(TaxObjectSchema)),
      selected_invoice_custom_sections: Type.Optional(Type.Array(InvoiceCustomSectionObjectSchema)),
    }),
  ],
  { ref: 'BillingEntityObjectExtended' },
)

export type BillingEntityObjectExtended = Static<typeof BillingEntityObjectExtendedSchema>

export const ApiErrorNotFoundSchema = Type.Object(
  {
    status: Type.Integer({ examples: [404] }),
    error: Type.String({ examples: ['Not Found'] }),
    code: Type.String({ examples: ['object_not_found'] }),
  },
  { ref: 'ApiErrorNotFound' },
)

export type ApiErrorNotFound = Static<typeof ApiErrorNotFoundSchema>

export const TaxCodesSchema = Type.Array(Type.String(), {
  ref: 'TaxCodes',
  description: 'List of unique code used to identify the taxes.',
  examples: [['french_standard_vat']],
})

export type TaxCodes = Static<typeof TaxCodesSchema>

export const BillingEntityUpdateInputSchema = Type.Object(
  {
    billing_entity: Type.Object({
      name: Type.Optional(
        Type.String({ description: 'The name of the billing entity', examples: ['Acme Corp'] }),
      ),
      default_currency: Type.Optional(CurrencySchema),
      document_numbering: Type.Optional(
        Type.Union([Type.Literal('per_customer'), Type.Literal('per_billing_entity')], {
          description:
            'The type of document numbering for this billing entity:\n- `per_customer`: document numbers are unique per customer\n- `per_billing_entity`: document numbers are unique per billing entity',
        }),
      ),
      document_number_prefix: Type.Optional(
        Type.String({
          minLength: 1,
          maxLength: 10,
          description:
            'The prefix used in document numbers for this billing entity (1 to 10 characters). It is upper cased. It cannot be removed once the billing entity exists, and sending `null` returns a `422` error.',
          examples: ['ABC-123'],
        }),
      ),
      finalize_zero_amount_invoice: Type.Optional(
        Type.Boolean({
          description: 'Whether to finalize invoices with zero amount for this billing entity',
          examples: [true],
        }),
      ),
      billing_configuration: Type.Optional(
        Type.Object({
          invoice_footer: Type.Optional(
            Type.String({
              maxLength: 600,
              description:
                'The footer text to be displayed on invoices for this billing entity (600 characters max).',
              examples: ['Thank you for your business'],
            }),
          ),
          document_locale: Type.Optional(
            Type.String({
              description:
                'The language of the documents generated for this billing entity, in the ISO 639-1 format.',
              examples: ['en'],
            }),
          ),
          invoice_grace_period: Type.Optional(
            Type.Integer({
              description:
                'The grace period (in days) for invoice finalization. This is a premium feature, the value is ignored without a premium license.',
              examples: [0],
            }),
          ),
          subscription_invoice_issuing_date_anchor: Type.Optional(
            Type.Union([Type.Literal('current_period_end'), Type.Literal('next_period_start')], {
              description:
                "Defines whether the issuing date follows the current billing period's end date or the next period starting date.",
              default: 'next_period_start',
            }),
          ),
          subscription_invoice_issuing_date_adjustment: Type.Optional(
            Type.Union(
              [Type.Literal('align_with_finalization_date'), Type.Literal('keep_anchor')],
              {
                description:
                  'The logic applied on top of the subscription_invoice_issuing_date_anchor rule. You can opt to use the invoice finalization date, that includes any configured grace period.',
                default: 'align_with_finalization_date',
              },
            ),
          ),
        }),
      ),
      payment_term: Type.Optional(
        Type.Union([PaymentTermObjectSchema, Type.Null()], {
          description:
            'The structured payment term of the billing entity. It applies to every customer and subscription of the billing entity that has no term of its own. Send `null` to remove it.\n\nIt supersedes the legacy `net_payment_term`, which is kept in sync as an alias. Whenever `payment_term` is sent, it wins and `net_payment_term` is ignored, even when `payment_term` is `null`, which clears both.\n\nWhen only `net_payment_term` is sent, the term becomes a `net` term of that many days, and `null` clears both.\n',
        }),
      ),
      net_payment_term: Type.Optional(
        Type.Union([
          Type.Integer({
            minimum: 0,
            maximum: 365,
            description:
              "**Deprecated.** Use `payment_term` instead. The net payment term (in days) for this billing entity. When `payment_term` is sent in the same request, even as `null`, `payment_term` wins and this field is ignored; see `payment_term` for the full rules. It must be between 0 and 365 days. Send `null` to remove the billing entity's term.",
            examples: [0],
            deprecated: true,
          }),
          Type.Null(),
        ]),
      ),
      address_line1: Type.Optional(
        Type.Union([
          Type.String({
            description: 'The first line of the billing address',
            examples: ['5230 Penfield Ave'],
          }),
          Type.Null(),
        ]),
      ),
      address_line2: Type.Optional(
        Type.Union([
          Type.String({
            description: 'The second line of the billing address',
            examples: ['Suite 100'],
          }),
          Type.Null(),
        ]),
      ),
      phone: Type.Optional(
        Type.Union([
          Type.String({
            description: 'The phone number of the billing entity',
            examples: ['1-171-883-3711 x245'],
          }),
          Type.Null(),
        ]),
      ),
      city: Type.Optional(
        Type.Union([
          Type.String({
            description: 'The city of the billing address',
            examples: ['Woodland Hills'],
          }),
          Type.Null(),
        ]),
      ),
      state: Type.Optional(
        Type.Union([
          Type.String({ description: 'The state of the billing address', examples: ['CA'] }),
          Type.Null(),
        ]),
      ),
      country: Type.Optional(CountryOrNullSchema),
      zipcode: Type.Optional(
        Type.Union([
          Type.String({ description: 'The zipcode of the billing address', examples: ['91364'] }),
          Type.Null(),
        ]),
      ),
      email: Type.Optional(
        Type.Union([
          Type.String({
            format: 'email',
            description: 'The email address of the billing entity',
            examples: ['billing@acme.com'],
          }),
          Type.Null(),
        ]),
      ),
      legal_name: Type.Optional(
        Type.Union([
          Type.String({
            description: 'The legal name of the billing entity',
            examples: ['Acme Corporation'],
          }),
          Type.Null(),
        ]),
      ),
      legal_number: Type.Optional(
        Type.Union([
          Type.String({
            description: 'The legal registration number of the billing entity',
            examples: ['US123456789'],
          }),
          Type.Null(),
        ]),
      ),
      tax_identification_number: Type.Optional(
        Type.Union([
          Type.String({
            description: 'The tax identification number of the billing entity',
            examples: ['EU123456789'],
          }),
          Type.Null(),
        ]),
      ),
      timezone: Type.Optional(TimezoneSchema),
      tax_codes: Type.Optional(TaxCodesSchema),
      email_settings: Type.Optional(
        Type.Array(
          Type.Union([
            Type.Literal('invoice.finalized'),
            Type.Literal('credit_note.created'),
            Type.Literal('payment_receipt.created'),
          ]),
          {
            description:
              'The email notification settings for this billing entity. This is a premium feature, the value is ignored without a premium license.',
          },
        ),
      ),
      eu_tax_management: Type.Optional(
        Type.Boolean({
          description:
            'Whether EU tax management is enabled for this billing entity. It can only be enabled when the billing entity country is in the European Union.',
          examples: [false],
        }),
      ),
      einvoicing: Type.Optional(
        Type.Boolean({
          description:
            'Whether e-invoicing is enabled for this billing entity. It can only be enabled when the billing entity country is `FR` or `DE`.',
          examples: [false],
        }),
      ),
      logo: Type.Optional(
        Type.Union([
          Type.String({
            format: 'uri',
            description:
              'The base64 encoded logo image for the billing entity. Accepted formats are PNG, JPG and JPEG, up to 800 kB. Sending "null" removes the current logo.',
            examples: ['data:image/png;base64,...'],
          }),
          Type.Null(),
        ]),
      ),
      invoice_custom_section_codes: Type.Optional(
        Type.Array(Type.String(), {
          description:
            'The codes of the invoice custom section that should be associated with this billing entity',
          examples: [['custom_section_1', 'custom_section_2']],
        }),
      ),
    }),
  },
  { ref: 'BillingEntityUpdateInput', description: 'Billing entity update input' },
)

export type BillingEntityUpdateInput = Static<typeof BillingEntityUpdateInputSchema>

export const ActivityLogObjectSchema = Type.Object(
  {
    activity_id: Type.String({
      format: 'uuid',
      description:
        'Unique identifier assigned to the activity log within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the activity log record within the Lago system.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    user_email: Type.Union([
      Type.String({
        format: 'email',
        description:
          'The email of the user who performed the activity. It is null when the action was performed with an API key or by the system.',
        examples: ['dinesh@piedpiper.example'],
      }),
      Type.Null(),
    ]),
    activity_type: Type.String({
      description: 'The action that was performed on the resource.',
      examples: ['billable_metric.created'],
    }),
    activity_source: Type.Union(
      [Type.Literal('api'), Type.Literal('front'), Type.Literal('system')],
      { description: 'The source that triggered the action.', examples: ['api'] },
    ),
    activity_object: Type.Object(
      {},
      {
        description:
          'The state of the resource after the action, keyed by top-level attribute name. Nested values are returned JSON-encoded.',
        examples: [
          {
            lago_id: 'dad68bc7-c01a-4ad8-a87b-13e78693a5bc',
            plan_id: 'b9155544-e261-4e92-b54e-f65d7609294c',
          },
        ],
      },
    ),
    activity_object_changes: Type.Object(
      {},
      {
        description:
          'The attributes the action changed, keyed by attribute name. Each value is the JSON-encoded pair of the previous and the new value. It is an empty object when the activity type is not an update.',
        examples: [{ plan_id: '[null,"b9155544-e261-4e92-b54e-f65d7609294c"]' }],
      },
    ),
    external_customer_id: Type.Union([
      Type.String({
        description: 'The customer external unique identifier (provided by your own application).',
        examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
      }),
      Type.Null(),
    ]),
    external_subscription_id: Type.Union([
      Type.String({
        description: 'Unique identifier assigned to the subscription in your application.',
        examples: ['external_id'],
      }),
      Type.Null(),
    ]),
    resource_id: Type.String({
      format: 'uuid',
      description: 'The unique identifier of the resource the action was applied to.',
      examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
    }),
    resource_type: Type.String({
      description: 'The type of the resource the action was applied to.',
      examples: ['BillableMetric'],
    }),
    logged_at: Type.String({
      format: 'date-time',
      description:
        'The date when the action happened, presented in the ISO 8601 datetime format, specifically in Coordinated Universal Time (UTC).',
      examples: ['2025-03-31T12:31:44Z'],
    }),
    created_at: Type.String({
      format: 'date-time',
      description:
        'The creation date of the activity log record in the Lago application, presented in the ISO 8601 datetime format, specifically in Coordinated Universal Time (UTC).',
      examples: ['2022-04-29T08:59:51Z'],
    }),
  },
  { ref: 'ActivityLogObject' },
)

export type ActivityLogObject = Static<typeof ActivityLogObjectSchema>

export const PaginationMetaSchema = Type.Object(
  {
    current_page: Type.Integer({ description: 'Current page.', examples: [2] }),
    next_page: Type.Optional(
      Type.Union([Type.Integer({ description: 'Next page.', examples: [3] }), Type.Null()]),
    ),
    prev_page: Type.Optional(
      Type.Union([Type.Integer({ description: 'Previous page.', examples: [1] }), Type.Null()]),
    ),
    total_pages: Type.Integer({ description: 'Total number of pages.', examples: [4] }),
    total_count: Type.Integer({ description: 'Total number of records.', examples: [70] }),
  },
  { ref: 'PaginationMeta' },
)

export type PaginationMeta = Static<typeof PaginationMetaSchema>

export const ActivityLogsPaginatedSchema = Type.Object(
  { activity_logs: Type.Array(ActivityLogObjectSchema), meta: PaginationMetaSchema },
  { ref: 'ActivityLogsPaginated' },
)

export type ActivityLogsPaginated = Static<typeof ActivityLogsPaginatedSchema>

export const ActivityLogSchema = Type.Object(
  { activity_log: ActivityLogObjectSchema },
  { ref: 'ActivityLog' },
)

export type ActivityLog = Static<typeof ActivityLogSchema>

export const AddOnObjectSchema = Type.Object(
  {
    lago_id: Type.String({
      format: 'uuid',
      description: 'Unique identifier of the add-on, created by Lago.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    name: Type.String({ description: 'The name of the add-on.', examples: ['Setup Fee'] }),
    invoice_display_name: Type.Union([
      Type.String({
        description:
          'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the add-on will be used as the default display name.',
        examples: ['Setup Fee (SF1)'],
      }),
      Type.Null(),
    ]),
    code: Type.String({
      description: 'Unique code used to identify the add-on.',
      examples: ['setup_fee'],
    }),
    amount_cents: Type.Integer({
      description:
        'The cost of the add-on in cents, excluding any applicable taxes, that is billed to a customer. By creating a one-off invoice, you will be able to override this value.',
      examples: [50000],
    }),
    amount_currency: CurrencySchema,
    description: Type.Union([
      Type.String({
        description: 'The description of the add-on.',
        examples: ['Implementation fee for new customers.'],
      }),
      Type.Null(),
    ]),
    created_at: Type.String({
      format: 'date-time',
      description:
        'The date and time when the add-on was created. It is expressed in UTC format according to the ISO 8601 datetime standard. This field provides the timestamp for the exact moment when the add-on was initially created.',
      examples: ['2022-04-29T08:59:51Z'],
    }),
    taxes: Type.Array(TaxObjectSchema, { description: 'All taxes applied to the add-on.' }),
  },
  { ref: 'AddOnObject' },
)

export type AddOnObject = Static<typeof AddOnObjectSchema>

export const AddOnsPaginatedSchema = Type.Object(
  { add_ons: Type.Array(AddOnObjectSchema), meta: PaginationMetaSchema },
  { ref: 'AddOnsPaginated' },
)

export type AddOnsPaginated = Static<typeof AddOnsPaginatedSchema>

export const AddOnBaseInputSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({ description: 'The name of the add-on.', examples: ['Setup Fee'] }),
    ),
    invoice_display_name: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the add-on will be used as the default display name.',
          examples: ['Setup Fee (SF1)'],
        }),
        Type.Null(),
      ]),
    ),
    code: Type.Optional(
      Type.String({
        description: 'Unique code used to identify the add-on.',
        examples: ['setup_fee'],
      }),
    ),
    amount_cents: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          'The cost of the add-on in cents, excluding any applicable taxes, that is billed to a customer. It must be greater than zero. By creating a one-off invoice, you will be able to override this value.',
        examples: [50000],
      }),
    ),
    amount_currency: Type.Optional(CurrencySchema),
    description: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The description of the add-on.',
          examples: ['Implementation fee for new customers.'],
        }),
        Type.Null(),
      ]),
    ),
    tax_codes: Type.Optional(TaxCodesSchema),
  },
  { ref: 'AddOnBaseInput' },
)

export type AddOnBaseInput = Static<typeof AddOnBaseInputSchema>

export const AddOnCreateInputSchema = Type.Object(
  { add_on: AddOnBaseInputSchema },
  { ref: 'AddOnCreateInput' },
)

export type AddOnCreateInput = Static<typeof AddOnCreateInputSchema>

export const AddOnSchema = Type.Object({ add_on: AddOnObjectSchema }, { ref: 'AddOn' })

export type AddOn = Static<typeof AddOnSchema>

export const AddOnUpdateInputSchema = Type.Object(
  { add_on: AddOnBaseInputSchema },
  { ref: 'AddOnUpdateInput' },
)

export type AddOnUpdateInput = Static<typeof AddOnUpdateInputSchema>

export const ApiLogObjectSchema = Type.Object(
  {
    api_version: Type.String({
      description: 'Lago API version used in the request.',
      examples: ['v1'],
    }),
    client: Type.String({
      description: 'The client that made the request, as reported by its user agent.',
      examples: ['Lago Ruby v1.26.0'],
    }),
    http_method: Type.Union(
      [Type.Literal('post'), Type.Literal('put'), Type.Literal('patch'), Type.Literal('delete')],
      {
        description:
          'The HTTP method of the request. Requests made with the GET method are not logged.',
        examples: ['post'],
      },
    ),
    http_status: Type.Integer({
      description: 'The HTTP status Lago returned for the request.',
      examples: [200],
    }),
    logged_at: Type.String({
      format: 'date-time',
      description:
        'The date when the request was logged, presented in the ISO 8601 datetime format, specifically in Coordinated Universal Time (UTC).',
      examples: ['2025-03-31T12:31:44Z'],
    }),
    request_body: Type.Any({
      description:
        'The parameters of the request, keyed by their top-level name. Nested values are returned JSON-encoded. When the log is too large to be stored, this object is replaced by a `truncated` key set to `"true"` and an `original_bytesize` key holding the size of the log before truncation.',
      examples: [{ billable_metric: '{"name":"Storage","code":"storage"}' }],
    }),
    request_origin: Type.String({
      description: 'The base URL the request was sent to.',
      examples: ['https://api.getlago.com'],
    }),
    request_path: Type.String({
      description: 'The path of the request.',
      examples: ['/api/v1/billable_metrics'],
    }),
    created_at: Type.String({
      format: 'date-time',
      description:
        'The creation date of the API log record in the Lago application, presented in the ISO 8601 datetime format, specifically in Coordinated Universal Time (UTC).',
      examples: ['2022-04-29T08:59:51Z'],
    }),
    request_id: Type.String({
      description:
        'Unique identifier of the API log. It is the identifier of the request, taken from the `X-Request-Id` header when the request carries one, and generated by Lago otherwise.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    request_response: Type.Any({
      description:
        'The body Lago returned for the request, keyed by its top-level name. Nested values are returned JSON-encoded. It is an empty object when the response had no body. When the log is too large to be stored, this object is replaced by a `truncated` key set to `"true"` and an `original_bytesize` key holding the size of the log before truncation.',
      examples: [{ billable_metric: '{"lago_id":"b9155544-e261-4e92-b54e-f65d7609294c"}' }],
    }),
  },
  { ref: 'ApiLogObject' },
)

export type ApiLogObject = Static<typeof ApiLogObjectSchema>

export const ApiLogsPaginatedSchema = Type.Object(
  { api_logs: Type.Array(ApiLogObjectSchema), meta: PaginationMetaSchema },
  { ref: 'ApiLogsPaginated' },
)

export type ApiLogsPaginated = Static<typeof ApiLogsPaginatedSchema>

export const ApiLogSchema = Type.Object({ api_log: ApiLogObjectSchema }, { ref: 'ApiLog' })

export type ApiLog = Static<typeof ApiLogSchema>

export const GrossRevenueObjectSchema = Type.Object(
  {
    month: Type.String({
      format: 'date-time',
      description:
        'The month the revenue is reported for, returned as the first instant of that month in UTC.',
      examples: ['2023-11-01T00:00:00.000Z'],
    }),
    amount_cents: Type.Integer({
      description: 'The total amount of revenue for a period, expressed in cents.',
      examples: [50000],
    }),
    currency: CurrencySchema,
    invoices_count: Type.Integer({
      description:
        'The number of `finalized` invoices issued during the month. Fees paid in advance that are not attached to an invoice are not counted.',
      examples: [10],
    }),
    billing_entity_id: Type.String({
      format: 'uuid',
      description:
        'Unique identifier assigned to the billing entity the revenue is attributed to, created by Lago.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  },
  { ref: 'GrossRevenueObject' },
)

export type GrossRevenueObject = Static<typeof GrossRevenueObjectSchema>

export const GrossRevenuesSchema = Type.Object(
  { gross_revenues: Type.Array(GrossRevenueObjectSchema) },
  { ref: 'GrossRevenues' },
)

export type GrossRevenues = Static<typeof GrossRevenuesSchema>

export const InvoiceCollectionObjectSchema = Type.Object(
  {
    month: Type.String({
      description: 'Identifies the month of the invoice issuing date.',
      examples: ['2023-11-01T00:00:00.000Z'],
    }),
    payment_status: Type.Union([
      Type.Union([Type.Literal('pending'), Type.Literal('succeeded'), Type.Literal('failed')], {
        description:
          'The payment status of the finalized invoices counted in this row. It is `null` for a month without finalized invoices.',
        examples: ['succeeded'],
      }),
      Type.Null(),
    ]),
    invoices_count: Type.Integer({
      description:
        'The number of finalized invoices issued during the month with this payment status.',
      examples: [10],
    }),
    amount_cents: Type.Integer({
      description:
        'The total amount of the finalized invoices counted in this row, expressed in cents.',
      examples: [50000],
    }),
    currency: Type.Union([CurrencySchema, Type.Null()], {
      description:
        'The currency of the finalized invoices counted in this row. Format must be ISO 4217. It is `null` for a month without finalized invoices.',
      examples: ['USD'],
    }),
  },
  { ref: 'InvoiceCollectionObject' },
)

export type InvoiceCollectionObject = Static<typeof InvoiceCollectionObjectSchema>

export const InvoiceCollectionsSchema = Type.Object(
  { invoice_collections: Type.Array(InvoiceCollectionObjectSchema) },
  { ref: 'InvoiceCollections' },
)

export type InvoiceCollections = Static<typeof InvoiceCollectionsSchema>

export const InvoicedUsageObjectSchema = Type.Object(
  {
    month: Type.String({
      format: 'date-time',
      description:
        'The month the invoiced usage is reported for, returned as the first instant of that month in UTC.',
      examples: ['2023-11-01T00:00:00.000Z'],
    }),
    code: Type.String({
      description: 'The code of the billable metric the usage fees were charged for.',
      examples: ['code1'],
    }),
    amount_cents: Type.Integer({
      description:
        'The total invoiced usage for the month and the billable metric, expressed in cents. It excludes taxes and is net of coupons.',
      examples: [50000],
    }),
    currency: CurrencySchema,
  },
  { ref: 'InvoicedUsageObject' },
)

export type InvoicedUsageObject = Static<typeof InvoicedUsageObjectSchema>

export const InvoicedUsagesSchema = Type.Object(
  { invoiced_usages: Type.Array(InvoicedUsageObjectSchema) },
  { ref: 'InvoicedUsages' },
)

export type InvoicedUsages = Static<typeof InvoicedUsagesSchema>

export const MrrObjectSchema = Type.Object(
  {
    month: Type.String({
      format: 'date-time',
      description:
        'The month the MRR is reported for, returned as the first instant of that month in UTC.',
      examples: ['2023-11-01T00:00:00.000Z'],
    }),
    amount_cents: Type.Union([
      Type.Integer({
        description:
          'The total amount of MRR, expressed in cents. It is `null` for a month with no subscription fee.',
        examples: [50000],
      }),
      Type.Null(),
    ]),
    currency: Type.Union([CurrencySchema, Type.Null()], {
      description:
        'The currency of MRR analytics. Format must be ISO 4217. It is `null` for a month with no subscription fee.',
      examples: ['USD'],
    }),
  },
  { ref: 'MrrObject' },
)

export type MrrObject = Static<typeof MrrObjectSchema>

export const MrrsSchema = Type.Object({ mrrs: Type.Array(MrrObjectSchema) }, { ref: 'Mrrs' })

export type Mrrs = Static<typeof MrrsSchema>

export const OverdueBalanceObjectSchema = Type.Object(
  {
    month: Type.String({
      description: 'Identifies the month of the payment due date of the overdue invoices.',
      examples: ['2023-11-01T00:00:00.000Z'],
    }),
    amount_cents: Type.Integer({
      description:
        'The amount still due for this month, expressed in cents. It is the total of the overdue invoices minus the amounts already paid and minus the credits applied by finalized credit notes.',
      examples: [50000],
    }),
    currency: CurrencySchema,
    lago_invoice_ids: Type.Array(Type.String({ format: 'uuid' }), {
      description:
        'Unique identifiers of the overdue invoices included in this amount, created by Lago.',
      examples: [['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba']],
    }),
    billing_entity_id: Type.String({
      format: 'uuid',
      description:
        'Unique identifier assigned to the billing entity the overdue balance is attributed to, created by Lago.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
  },
  { ref: 'OverdueBalanceObject' },
)

export type OverdueBalanceObject = Static<typeof OverdueBalanceObjectSchema>

export const OverdueBalancesSchema = Type.Object(
  { overdue_balances: Type.Array(OverdueBalanceObjectSchema) },
  { ref: 'OverdueBalances' },
)

export type OverdueBalances = Static<typeof OverdueBalancesSchema>

export const CountrySchema = Type.Union(
  [
    Type.Literal('AD'),
    Type.Literal('AE'),
    Type.Literal('AF'),
    Type.Literal('AG'),
    Type.Literal('AI'),
    Type.Literal('AL'),
    Type.Literal('AM'),
    Type.Literal('AO'),
    Type.Literal('AQ'),
    Type.Literal('AR'),
    Type.Literal('AS'),
    Type.Literal('AT'),
    Type.Literal('AU'),
    Type.Literal('AW'),
    Type.Literal('AX'),
    Type.Literal('AZ'),
    Type.Literal('BA'),
    Type.Literal('BB'),
    Type.Literal('BD'),
    Type.Literal('BE'),
    Type.Literal('BF'),
    Type.Literal('BG'),
    Type.Literal('BH'),
    Type.Literal('BI'),
    Type.Literal('BJ'),
    Type.Literal('BL'),
    Type.Literal('BM'),
    Type.Literal('BN'),
    Type.Literal('BO'),
    Type.Literal('BQ'),
    Type.Literal('BR'),
    Type.Literal('BS'),
    Type.Literal('BT'),
    Type.Literal('BV'),
    Type.Literal('BW'),
    Type.Literal('BY'),
    Type.Literal('BZ'),
    Type.Literal('CA'),
    Type.Literal('CC'),
    Type.Literal('CD'),
    Type.Literal('CF'),
    Type.Literal('CG'),
    Type.Literal('CH'),
    Type.Literal('CI'),
    Type.Literal('CK'),
    Type.Literal('CL'),
    Type.Literal('CM'),
    Type.Literal('CN'),
    Type.Literal('CO'),
    Type.Literal('CR'),
    Type.Literal('CU'),
    Type.Literal('CV'),
    Type.Literal('CW'),
    Type.Literal('CX'),
    Type.Literal('CY'),
    Type.Literal('CZ'),
    Type.Literal('DE'),
    Type.Literal('DJ'),
    Type.Literal('DK'),
    Type.Literal('DM'),
    Type.Literal('DO'),
    Type.Literal('DZ'),
    Type.Literal('EC'),
    Type.Literal('EE'),
    Type.Literal('EG'),
    Type.Literal('EH'),
    Type.Literal('ER'),
    Type.Literal('ES'),
    Type.Literal('ET'),
    Type.Literal('FI'),
    Type.Literal('FJ'),
    Type.Literal('FK'),
    Type.Literal('FM'),
    Type.Literal('FO'),
    Type.Literal('FR'),
    Type.Literal('GA'),
    Type.Literal('GB'),
    Type.Literal('GD'),
    Type.Literal('GE'),
    Type.Literal('GF'),
    Type.Literal('GG'),
    Type.Literal('GH'),
    Type.Literal('GI'),
    Type.Literal('GL'),
    Type.Literal('GM'),
    Type.Literal('GN'),
    Type.Literal('GP'),
    Type.Literal('GQ'),
    Type.Literal('GR'),
    Type.Literal('GS'),
    Type.Literal('GT'),
    Type.Literal('GU'),
    Type.Literal('GW'),
    Type.Literal('GY'),
    Type.Literal('HK'),
    Type.Literal('HM'),
    Type.Literal('HN'),
    Type.Literal('HR'),
    Type.Literal('HT'),
    Type.Literal('HU'),
    Type.Literal('ID'),
    Type.Literal('IE'),
    Type.Literal('IL'),
    Type.Literal('IM'),
    Type.Literal('IN'),
    Type.Literal('IO'),
    Type.Literal('IQ'),
    Type.Literal('IR'),
    Type.Literal('IS'),
    Type.Literal('IT'),
    Type.Literal('JE'),
    Type.Literal('JM'),
    Type.Literal('JO'),
    Type.Literal('JP'),
    Type.Literal('KE'),
    Type.Literal('KG'),
    Type.Literal('KH'),
    Type.Literal('KI'),
    Type.Literal('KM'),
    Type.Literal('KN'),
    Type.Literal('KP'),
    Type.Literal('KR'),
    Type.Literal('KW'),
    Type.Literal('KY'),
    Type.Literal('KZ'),
    Type.Literal('LA'),
    Type.Literal('LB'),
    Type.Literal('LC'),
    Type.Literal('LI'),
    Type.Literal('LK'),
    Type.Literal('LR'),
    Type.Literal('LS'),
    Type.Literal('LT'),
    Type.Literal('LU'),
    Type.Literal('LV'),
    Type.Literal('LY'),
    Type.Literal('MA'),
    Type.Literal('MC'),
    Type.Literal('MD'),
    Type.Literal('ME'),
    Type.Literal('MF'),
    Type.Literal('MG'),
    Type.Literal('MH'),
    Type.Literal('MK'),
    Type.Literal('ML'),
    Type.Literal('MM'),
    Type.Literal('MN'),
    Type.Literal('MO'),
    Type.Literal('MP'),
    Type.Literal('MQ'),
    Type.Literal('MR'),
    Type.Literal('MS'),
    Type.Literal('MT'),
    Type.Literal('MU'),
    Type.Literal('MV'),
    Type.Literal('MW'),
    Type.Literal('MX'),
    Type.Literal('MY'),
    Type.Literal('MZ'),
    Type.Literal('NA'),
    Type.Literal('NC'),
    Type.Literal('NE'),
    Type.Literal('NF'),
    Type.Literal('NG'),
    Type.Literal('NI'),
    Type.Literal('NL'),
    Type.Literal('NO'),
    Type.Literal('NP'),
    Type.Literal('NR'),
    Type.Literal('NU'),
    Type.Literal('NZ'),
    Type.Literal('OM'),
    Type.Literal('PA'),
    Type.Literal('PE'),
    Type.Literal('PF'),
    Type.Literal('PG'),
    Type.Literal('PH'),
    Type.Literal('PK'),
    Type.Literal('PL'),
    Type.Literal('PM'),
    Type.Literal('PN'),
    Type.Literal('PR'),
    Type.Literal('PS'),
    Type.Literal('PT'),
    Type.Literal('PW'),
    Type.Literal('PY'),
    Type.Literal('QA'),
    Type.Literal('RE'),
    Type.Literal('RO'),
    Type.Literal('RS'),
    Type.Literal('RU'),
    Type.Literal('RW'),
    Type.Literal('SA'),
    Type.Literal('SB'),
    Type.Literal('SC'),
    Type.Literal('SD'),
    Type.Literal('SE'),
    Type.Literal('SG'),
    Type.Literal('SH'),
    Type.Literal('SI'),
    Type.Literal('SJ'),
    Type.Literal('SK'),
    Type.Literal('SL'),
    Type.Literal('SM'),
    Type.Literal('SN'),
    Type.Literal('SO'),
    Type.Literal('SR'),
    Type.Literal('SS'),
    Type.Literal('ST'),
    Type.Literal('SV'),
    Type.Literal('SX'),
    Type.Literal('SY'),
    Type.Literal('SZ'),
    Type.Literal('TC'),
    Type.Literal('TD'),
    Type.Literal('TF'),
    Type.Literal('TG'),
    Type.Literal('TH'),
    Type.Literal('TJ'),
    Type.Literal('TK'),
    Type.Literal('TL'),
    Type.Literal('TM'),
    Type.Literal('TN'),
    Type.Literal('TO'),
    Type.Literal('TR'),
    Type.Literal('TT'),
    Type.Literal('TV'),
    Type.Literal('TW'),
    Type.Literal('TZ'),
    Type.Literal('UA'),
    Type.Literal('UG'),
    Type.Literal('UM'),
    Type.Literal('US'),
    Type.Literal('UY'),
    Type.Literal('UZ'),
    Type.Literal('VA'),
    Type.Literal('VC'),
    Type.Literal('VE'),
    Type.Literal('VG'),
    Type.Literal('VI'),
    Type.Literal('VN'),
    Type.Literal('VU'),
    Type.Literal('WF'),
    Type.Literal('WS'),
    Type.Literal('YE'),
    Type.Literal('YT'),
    Type.Literal('ZA'),
    Type.Literal('ZM'),
    Type.Literal('ZW'),
  ],
  { ref: 'Country', examples: ['US'] },
)

export type Country = Static<typeof CountrySchema>

export const UsageObjectSchema = Type.Object(
  {
    organization_id: Type.String({
      format: 'uuid',
      description:
        'The unique identifier of the organization for which the usage analytics is calculated.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    start_of_period_dt: Type.String({
      format: 'date',
      description: 'The start date of the period for which the usage analytics is calculated.',
      examples: ['2023-11-01'],
    }),
    end_of_period_dt: Type.String({
      format: 'date',
      description: 'The end date of the period for which the usage analytics is calculated.',
      examples: ['2023-11-30'],
    }),
    amount_currency: CurrencySchema,
    amount_cents: Type.Integer({
      description: 'The total amount for usages for a period, expressed in cents.',
      examples: [50000],
    }),
    billable_metric_code: Type.String({
      description: 'The code of the usage-based billable metrics.',
      examples: ['code1'],
    }),
    units: Type.Number({
      description: 'The total number of units for the usage-based billable metrics.',
      examples: [1],
    }),
    is_billable_metric_deleted: Type.Boolean({
      description:
        'Indicates whether the billable metric associated with the usage has been deleted. It is set on every entry of the response.',
      examples: [false],
    }),
  },
  { ref: 'UsageObject' },
)

export type UsageObject = Static<typeof UsageObjectSchema>

export const UsagesSchema = Type.Object(
  { usages: Type.Array(UsageObjectSchema) },
  { ref: 'Usages' },
)

export type Usages = Static<typeof UsagesSchema>

export const CurrencyOrNullSchema = Type.Union([
  Type.Union(
    [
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
      Type.Literal('BIF'),
      Type.Literal('BMD'),
      Type.Literal('BND'),
      Type.Literal('BOB'),
      Type.Literal('BRL'),
      Type.Literal('BSD'),
      Type.Literal('BWP'),
      Type.Literal('BYN'),
      Type.Literal('BZD'),
      Type.Literal('CAD'),
      Type.Literal('CDF'),
      Type.Literal('CHF'),
      Type.Literal('CLF'),
      Type.Literal('CLP'),
      Type.Literal('CNY'),
      Type.Literal('COP'),
      Type.Literal('CRC'),
      Type.Literal('CVE'),
      Type.Literal('CZK'),
      Type.Literal('DJF'),
      Type.Literal('DKK'),
      Type.Literal('DOP'),
      Type.Literal('DZD'),
      Type.Literal('EGP'),
      Type.Literal('ETB'),
      Type.Literal('EUR'),
      Type.Literal('FJD'),
      Type.Literal('FKP'),
      Type.Literal('GBP'),
      Type.Literal('GEL'),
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
      Type.Literal('ISK'),
      Type.Literal('JMD'),
      Type.Literal('JPY'),
      Type.Literal('KES'),
      Type.Literal('KGS'),
      Type.Literal('KHR'),
      Type.Literal('KMF'),
      Type.Literal('KRW'),
      Type.Literal('KYD'),
      Type.Literal('KZT'),
      Type.Literal('LAK'),
      Type.Literal('LBP'),
      Type.Literal('LKR'),
      Type.Literal('LRD'),
      Type.Literal('LSL'),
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
      Type.Literal('MYR'),
      Type.Literal('MZN'),
      Type.Literal('NAD'),
      Type.Literal('NGN'),
      Type.Literal('NIO'),
      Type.Literal('NOK'),
      Type.Literal('NPR'),
      Type.Literal('NZD'),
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
      Type.Literal('SEK'),
      Type.Literal('SGD'),
      Type.Literal('SHP'),
      Type.Literal('SLL'),
      Type.Literal('SOS'),
      Type.Literal('SRD'),
      Type.Literal('STD'),
      Type.Literal('SYP'),
      Type.Literal('SZL'),
      Type.Literal('THB'),
      Type.Literal('TJS'),
      Type.Literal('TND'),
      Type.Literal('TOP'),
      Type.Literal('TRY'),
      Type.Literal('TTD'),
      Type.Literal('TWD'),
      Type.Literal('TZS'),
      Type.Literal('UAH'),
      Type.Literal('UGX'),
      Type.Literal('USD'),
      Type.Literal('UYU'),
      Type.Literal('UZS'),
      Type.Literal('VND'),
      Type.Literal('VUV'),
      Type.Literal('WST'),
      Type.Literal('XAF'),
      Type.Literal('XCD'),
      Type.Literal('XOF'),
      Type.Literal('XPF'),
      Type.Literal('YER'),
      Type.Literal('ZAR'),
      Type.Literal('ZMW'),
    ],
    { ref: 'CurrencyOrNull', examples: ['USD'] },
  ),
  Type.Null(),
])

export type CurrencyOrNull = Static<typeof CurrencyOrNullSchema>

export const AppliedCouponObjectSchema = Type.Object(
  {
    lago_id: Type.String({
      format: 'uuid',
      description: 'Unique identifier of the applied coupon, created by Lago.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    lago_coupon_id: Type.String({
      format: 'uuid',
      description: 'Unique identifier of the coupon, created by Lago.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    coupon_code: Type.String({
      description: 'Unique code used to identify the coupon.',
      examples: ['startup_deal'],
    }),
    coupon_name: Type.String({
      description: 'The name of the coupon.',
      examples: ['Startup Deal'],
    }),
    coupon_description: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The description of the parent coupon.',
          examples: ['I am a coupon description'],
        }),
        Type.Null(),
      ]),
    ),
    coupon_status: Type.Union([Type.Literal('active'), Type.Literal('terminated')], {
      description: 'The status of the parent coupon. Can be either `active` or `terminated`.',
      examples: ['active'],
    }),
    coupon_deleted_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'The date and time when the parent coupon was deleted. If null, the coupon still exists. It is expressed in UTC format according to the ISO 8601 datetime standard.',
          examples: ['2022-04-29T08:59:51Z'],
        }),
        Type.Null(),
      ]),
    ),
    lago_customer_id: Type.String({
      format: 'uuid',
      description: 'Unique identifier of the customer, created by Lago.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    external_customer_id: Type.String({
      description: 'The customer external unique identifier (provided by your own application)',
      examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
    }),
    status: Type.Union([Type.Literal('active'), Type.Literal('terminated')], {
      description: 'The status of the coupon. Can be either `active` or `terminated`.',
      examples: ['active'],
    }),
    amount_cents: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'The amount of the coupon in cents. It is set for a coupon with the `fixed_amount` type.',
          examples: [2000],
        }),
        Type.Null(),
      ]),
    ),
    amount_cents_remaining: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'The remaining amount in cents for a `fixed_amount` coupon with a frequency set to `once`. This field indicates the remaining balance or value that can still be utilized from the coupon.',
          examples: [50],
        }),
        Type.Null(),
      ]),
    ),
    amount_currency: Type.Optional(CurrencyOrNullSchema),
    percentage_rate: Type.Optional(
      Type.Union([
        Type.String({
          pattern: '^[0-9]+.?[0-9]*$',
          description:
            'The percentage rate of the coupon. It is set for a coupon with the `percentage` type.',
          examples: [null],
        }),
        Type.Null(),
      ]),
    ),
    frequency: Type.Union(
      [Type.Literal('once'), Type.Literal('recurring'), Type.Literal('forever')],
      {
        description:
          'The type of frequency for the coupon. It can have three possible values: `once`, `recurring` or `forever`.\n\n- If set to `once`, the coupon is applicable only for a single use.\n- If set to `recurring`, the coupon can be used multiple times for recurring billing periods.\n- If set to `forever`, the coupon has unlimited usage and can be applied indefinitely.',
        examples: ['recurring'],
      },
    ),
    frequency_duration: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'The number of billing periods to which the coupon applies. It is set when the frequency is `recurring`.',
          examples: [3],
        }),
        Type.Null(),
      ]),
    ),
    frequency_duration_remaining: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'The remaining number of billing periods to which the coupon is applicable. This field determines the remaining usage or availability of the coupon based on the remaining billing periods.',
          examples: [1],
        }),
        Type.Null(),
      ]),
    ),
    expiration_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            "The date and time after which the coupon will stop applying to customer's invoices. Once the expiration date is reached, the coupon will no longer be applicable, and any further invoices generated for the customer will not include the coupon discount. This value comes from the parent coupon.",
          examples: ['2022-04-29T08:59:51Z'],
        }),
        Type.Null(),
      ]),
    ),
    created_at: Type.String({
      format: 'date-time',
      description:
        'The date and time when the coupon was assigned to a customer. It is expressed in UTC format according to the ISO 8601 datetime standard.',
      examples: ['2022-04-29T08:59:51Z'],
    }),
    terminated_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            "This field indicates the specific moment when the coupon amount is fully utilized or when the coupon is removed from the customer's coupon list. It is expressed in UTC format according to the ISO 8601 datetime standard.",
          examples: ['2022-04-29T08:59:51Z'],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'AppliedCouponObject' },
)

export type AppliedCouponObject = Static<typeof AppliedCouponObjectSchema>

export const CreditObjectSchema = Type.Object(
  {
    lago_id: Type.String({
      format: 'uuid',
      description:
        "Unique identifier assigned to the credit within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the credit's item record within the Lago system.",
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    amount_cents: Type.Integer({
      description: 'The amount of credit associated with the invoice, expressed in cents.',
      examples: [1200],
    }),
    amount_currency: CurrencySchema,
    before_taxes: Type.Boolean({
      description:
        'Indicates whether the credit is applied on the amount before taxes (coupons) or after taxes (credit notes). This flag helps determine the order in which credits are applied to the invoice calculation',
      examples: [false],
    }),
    item: Type.Object(
      {
        lago_item_id: Type.String({
          format: 'uuid',
          description: 'Unique identifier assigned to the credit item within the Lago application.',
          examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
        }),
        type: Type.Union(
          [Type.Literal('coupon'), Type.Literal('credit_note'), Type.Literal('invoice')],
          {
            description:
              'The type of credit applied. Possible values are `coupon`, `credit_note` or `invoice` (for `progressive_billing` invoice).',
            examples: ['coupon'],
          },
        ),
        code: Type.String({
          description:
            "The code of the credit applied. It can be the code of the coupon attached to the credit, the credit note's number or the `progressive_billing` invoice number.",
          examples: ['startup_deal'],
        }),
        name: Type.String({
          description:
            "The name of the credit applied. It can be the name of the coupon attached to the credit, the initial invoice's number linked to the credit note or the `progressive_billing` invoice number.",
          examples: ['Startup Deal'],
        }),
        description: Type.Union([
          Type.String({
            description:
              'The description of the credit applied. It is the description of the coupon attached to the credit or the description of the credit note. It is null for a `progressive_billing` invoice.',
            examples: ['I am a coupon description'],
          }),
          Type.Null(),
        ]),
      },
      { description: 'The item attached to the credit.' },
    ),
    invoice: Type.Object({
      lago_id: Type.String({ format: 'uuid', examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
      payment_status: Type.Union(
        [Type.Literal('pending'), Type.Literal('succeeded'), Type.Literal('failed')],
        { examples: ['succeeded'] },
      ),
    }),
  },
  { ref: 'CreditObject' },
)

export type CreditObject = Static<typeof CreditObjectSchema>

export const AppliedCouponObjectExtendedSchema = Type.Intersect(
  [AppliedCouponObjectSchema, Type.Object({ credits: Type.Array(CreditObjectSchema) })],
  { ref: 'AppliedCouponObjectExtended' },
)

export type AppliedCouponObjectExtended = Static<typeof AppliedCouponObjectExtendedSchema>

export const AppliedCouponsPaginatedSchema = Type.Object(
  { applied_coupons: Type.Array(AppliedCouponObjectExtendedSchema), meta: PaginationMetaSchema },
  { ref: 'AppliedCouponsPaginated' },
)

export type AppliedCouponsPaginated = Static<typeof AppliedCouponsPaginatedSchema>

export const AppliedCouponInputSchema = Type.Object(
  {
    applied_coupon: Type.Object({
      external_customer_id: Type.String({
        description: 'The customer external unique identifier (provided by your own application)',
        examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
      }),
      coupon_code: Type.String({
        description: 'Unique code used to identify the coupon.',
        examples: ['startup_deal'],
      }),
      frequency: Type.Optional(
        Type.Union([
          Type.Union([Type.Literal('once'), Type.Literal('recurring'), Type.Literal('forever')], {
            description:
              'The type of frequency for the coupon. It can have three possible values: `once`, `recurring` or `forever`.\n\n- If set to `once`, the coupon is applicable only for a single use.\n- If set to `recurring`, the coupon can be used multiple times for recurring billing periods.\n- If set to `forever`, the coupon has unlimited usage and can be applied indefinitely.\n\nIf it is not set, the frequency of the coupon is used.',
            examples: ['recurring'],
          }),
          Type.Null(),
        ]),
      ),
      frequency_duration: Type.Optional(
        Type.Union([
          Type.Integer({
            description:
              'The number of billing periods to which the coupon applies. If it is not set, the frequency duration of the coupon is used. A `recurring` applied coupon must end up with a frequency duration greater than 0.',
            examples: [3],
          }),
          Type.Null(),
        ]),
      ),
      amount_cents: Type.Optional(
        Type.Union([
          Type.Integer({
            description:
              'The amount of the coupon in cents. If it is not set, the amount of the coupon is used.',
            examples: [2000],
          }),
          Type.Null(),
        ]),
      ),
      amount_currency: Type.Optional(CurrencyOrNullSchema),
      percentage_rate: Type.Optional(
        Type.Union([
          Type.String({
            pattern: '^[0-9]+.?[0-9]*$',
            description:
              'The percentage rate of the coupon. Accepts a number or a decimal string. If it is not set, the percentage rate of the coupon is used.',
            examples: [null],
          }),
          Type.Null(),
        ]),
      ),
    }),
  },
  { ref: 'AppliedCouponInput' },
)

export type AppliedCouponInput = Static<typeof AppliedCouponInputSchema>

export const AppliedCouponSchema = Type.Object(
  { applied_coupon: AppliedCouponObjectSchema },
  { ref: 'AppliedCoupon' },
)

export type AppliedCoupon = Static<typeof AppliedCouponSchema>

export const ApiErrorNotAllowedSchema = Type.Object(
  {
    status: Type.Integer({ examples: [405] }),
    error: Type.String({ examples: ['Method Not Allowed'] }),
    code: Type.String({ examples: ['not_allowed'] }),
  },
  { ref: 'ApiErrorNotAllowed' },
)

export type ApiErrorNotAllowed = Static<typeof ApiErrorNotAllowedSchema>

export const BillableMetricFilterObjectSchema = Type.Object(
  {
    key: Type.String({
      description: 'Filter key to add to the event properties payload',
      examples: ['region'],
    }),
    values: Type.Array(Type.String({ examples: ['us-east-1'] }), {
      description: 'List of possible filter values',
    }),
  },
  {
    ref: 'BillableMetricFilterObject',
    description:
      'Values used to apply differentiated pricing based on additional event properties.',
  },
)

export type BillableMetricFilterObject = Static<typeof BillableMetricFilterObjectSchema>

export const BillableMetricObjectSchema = Type.Object(
  {
    lago_id: Type.String({
      format: 'uuid',
      description: 'Unique identifier of the billable metric created by Lago.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    name: Type.String({ description: 'Name of the billable metric.', examples: ['Storage'] }),
    code: Type.String({
      description:
        'Unique code used to identify the billable metric associated with the API request. This code associates each event with the correct metric.',
      examples: ['storage'],
    }),
    description: Type.Union([
      Type.String({
        description: 'Internal description of the billable metric.',
        examples: ['GB of storage used in my application'],
      }),
      Type.Null(),
    ]),
    recurring: Type.Boolean({
      description:
        'Defines if the billable metric is persisted billing period over billing period.\n\n- If set to `true`: the accumulated number of units calculated from the previous billing period is persisted to the next billing period.\n- If set to `false`: the accumulated number of units is reset to 0 at the end of the billing period.\n- If not defined in the request, default value is `false`.',
      examples: [false],
    }),
    rounding_function: Type.Union([
      Type.Union([Type.Literal('ceil'), Type.Literal('floor'), Type.Literal('round')], {
        description:
          'Rounding applied to the aggregated number of units. Possible values are `round`, `ceil` and `floor`. When it is not set, the units are not rounded.',
        examples: ['round'],
      }),
      Type.Null(),
    ]),
    rounding_precision: Type.Union([
      Type.Integer({
        description:
          'Number of decimal places kept when `rounding_function` is applied. It can be a positive or negative value, and it defaults to 0.',
        examples: [2],
      }),
      Type.Null(),
    ]),
    created_at: Type.String({
      format: 'date-time',
      description: 'Creation date of the billable metric.',
      examples: ['2022-09-14T16:35:31Z'],
    }),
    expression: Type.Union([
      Type.String({
        description:
          'Expression used to calculate the event units. The expression is evaluated for each event and the result is then used to calculate the total aggregated units.',
        examples: [
          'round((event.properties.ended_at - event.properties.started_at) * event.properties.units)',
        ],
      }),
      Type.Null(),
    ]),
    field_name: Type.Union([
      Type.String({
        description:
          'Property of the billable metric used for aggregating usage data. It is `null` when `aggregation_type` is `count_agg`.',
        examples: ['gb'],
      }),
      Type.Null(),
    ]),
    aggregation_type: Type.Union(
      [
        Type.Literal('count_agg'),
        Type.Literal('sum_agg'),
        Type.Literal('max_agg'),
        Type.Literal('unique_count_agg'),
        Type.Literal('weighted_sum_agg'),
        Type.Literal('latest_agg'),
      ],
      {
        description: 'Aggregation method used to compute usage for this billable metric.',
        examples: ['sum_agg'],
      },
    ),
    weighted_interval: Type.Union([
      Type.Literal('seconds', {
        description:
          'Parameter exclusively utilized in conjunction with the `weighted_sum_agg` aggregation type. It serves to adjust the aggregation result by assigning weights and proration to the result based on time intervals.',
        examples: ['seconds'],
      }),
      Type.Null(),
    ]),
    filters: Type.Array(BillableMetricFilterObjectSchema),
  },
  { ref: 'BillableMetricObject' },
)

export type BillableMetricObject = Static<typeof BillableMetricObjectSchema>

export const BillableMetricsPaginatedSchema = Type.Object(
  { billable_metrics: Type.Array(BillableMetricObjectSchema), meta: PaginationMetaSchema },
  { ref: 'BillableMetricsPaginated' },
)

export type BillableMetricsPaginated = Static<typeof BillableMetricsPaginatedSchema>

export const BillableMetricFilterInputSchema = Type.Object(
  {
    key: Type.String({
      description: 'Filter key to add to the event properties payload',
      examples: ['region'],
    }),
    values: Type.Array(Type.String({ examples: ['us-east-1'] }), {
      description: 'List of possible filter values. It must hold at least one value.',
    }),
  },
  {
    ref: 'BillableMetricFilterInput',
    description:
      'Values used to apply differentiated pricing based on additional event properties.',
  },
)

export type BillableMetricFilterInput = Static<typeof BillableMetricFilterInputSchema>

export const BillableMetricBaseInputSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({ description: 'Name of the billable metric.', examples: ['Storage'] }),
    ),
    code: Type.Optional(
      Type.String({
        description:
          'Unique code used to identify the billable metric associated with the API request. This code associates each event with the correct metric.',
        examples: ['storage'],
      }),
    ),
    description: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Internal description of the billable metric.',
          examples: ['GB of storage used in my application'],
        }),
        Type.Null(),
      ]),
    ),
    recurring: Type.Optional(
      Type.Boolean({
        description:
          'Defines if the billable metric is persisted billing period over billing period.\n\n- If set to `true`: the accumulated number of units calculated from the previous billing period is persisted to the next billing period.\n- If set to `false`: the accumulated number of units is reset to 0 at the end of the billing period.\n- If not defined in the request, default value is `false`.\n- It cannot be set to `true` when `aggregation_type` is `count_agg`, `max_agg` or `latest_agg`.',
        examples: [false],
      }),
    ),
    expression: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Expression used to calculate the event units. The expression is evaluated for each event and the result is then used to calculate the total aggregated units.\nEvent values are read with `event.code`, `event.timestamp` and `event.properties.<name>`.\nAccepted functions are `ceil`, `concat`, `floor`, `greatest`, `least` and `round` as well as `+`, `-`, `/` and `*` operations.\n`ceil`, `floor` and `round` accept an optional second parameter to specify the number of decimals.\n',
          examples: [
            'round((event.properties.ended_at - event.properties.started_at) * event.properties.units)',
          ],
        }),
        Type.Null(),
      ]),
    ),
    rounding_function: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('ceil'), Type.Literal('floor'), Type.Literal('round')], {
          description:
            'Rounding applied to the aggregated number of units. Possible values are `round`, `ceil` and `floor`. When it is not set, the units are not rounded.',
          examples: ['round'],
        }),
        Type.Null(),
      ]),
    ),
    rounding_precision: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'Number of decimal places kept when `rounding_function` is applied. It can be a positive or negative value, and it defaults to 0.',
          examples: [2],
        }),
        Type.Null(),
      ]),
    ),
    field_name: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Property of the billable metric used for aggregating usage data. It is required for every aggregation type except `count_agg`, which ignores it and stores `null`.',
          examples: ['gb'],
        }),
        Type.Null(),
      ]),
    ),
    aggregation_type: Type.Optional(
      Type.Union(
        [
          Type.Literal('count_agg'),
          Type.Literal('sum_agg'),
          Type.Literal('max_agg'),
          Type.Literal('unique_count_agg'),
          Type.Literal('weighted_sum_agg'),
          Type.Literal('latest_agg'),
        ],
        {
          description: 'Aggregation method used to compute usage for this billable metric.',
          examples: ['sum_agg'],
        },
      ),
    ),
    weighted_interval: Type.Optional(
      Type.Union([
        Type.Literal('seconds', {
          description:
            'Parameter exclusively utilized in conjunction with the `weighted_sum_agg` aggregation type. It serves to adjust the aggregation result by assigning weights and proration to the result based on time intervals. It is required when `aggregation_type` is `weighted_sum_agg`, and `seconds` is the only accepted value.',
          examples: ['seconds'],
        }),
        Type.Null(),
      ]),
    ),
    filters: Type.Optional(
      Type.Array(BillableMetricFilterInputSchema, {
        description:
          'List of filters of the billable metric. On update, this list replaces the existing filters: a filter that is not sent is deleted.',
      }),
    ),
  },
  { ref: 'BillableMetricBaseInput' },
)

export type BillableMetricBaseInput = Static<typeof BillableMetricBaseInputSchema>

export const BillableMetricCreateInputSchema = Type.Object(
  { billable_metric: BillableMetricBaseInputSchema },
  { ref: 'BillableMetricCreateInput' },
)

export type BillableMetricCreateInput = Static<typeof BillableMetricCreateInputSchema>

export const BillableMetricSchema = Type.Object(
  { billable_metric: BillableMetricObjectSchema },
  { ref: 'BillableMetric' },
)

export type BillableMetric = Static<typeof BillableMetricSchema>

export const BillableMetricEvaluateExpressionInputSchema = Type.Object(
  {
    expression: Type.String({
      description:
        'Expression used to calculate the event units. The expression is evaluated for each event and the result is then used to calculate the total aggregated units.\nEvent values are read with `event.code`, `event.timestamp` and `event.properties.<name>`.\nAccepted functions are `ceil`, `concat`, `floor`, `greatest`, `least` and `round` as well as `+`, `-`, `/` and `*` operations.\n`ceil`, `floor` and `round` accept an optional second parameter to specify the number of decimals.\n',
      examples: [
        'round((event.properties.ended_at - event.properties.started_at) * event.properties.units)',
      ],
    }),
    event: Type.Object({
      code: Type.Optional(
        Type.String({
          description: 'The code that identifies a targeted billable metric.',
          examples: ['storage'],
        }),
      ),
      timestamp: Type.Optional(
        Type.Union([Type.Integer(), Type.String()], {
          description:
            'This field captures the Unix timestamp in seconds indicating the occurrence of the event in Coordinated Universal Time (UTC).\nIf this timestamp is not provided, the API will automatically set it to the time of event reception.\n',
          examples: ['1651240791'],
        }),
      ),
      properties: Type.Optional(
        Type.Record(Type.String(), Type.Union([Type.String(), Type.Integer(), Type.Number()]), {
          description:
            'This field represents additional properties associated with the event. They can be used when evaluating the expression.',
          examples: [{ gb: 10 }],
        }),
      ),
    }),
  },
  { ref: 'BillableMetricEvaluateExpressionInput' },
)

export type BillableMetricEvaluateExpressionInput = Static<
  typeof BillableMetricEvaluateExpressionInputSchema
>

export const BillableMetricEvaluateExpressionResultSchema = Type.Object(
  {
    expression_result: Type.Object({
      value: Type.String({
        description:
          'Result of evaluating the expression. A numeric result is returned as a decimal string.',
        examples: ['2.0'],
      }),
    }),
  },
  { ref: 'BillableMetricEvaluateExpressionResult' },
)

export type BillableMetricEvaluateExpressionResult = Static<
  typeof BillableMetricEvaluateExpressionResultSchema
>

export const BillableMetricUpdateInputSchema = Type.Object(
  { billable_metric: BillableMetricBaseInputSchema },
  { ref: 'BillableMetricUpdateInput' },
)

export type BillableMetricUpdateInput = Static<typeof BillableMetricUpdateInputSchema>

export const FeaturePrivilegeObjectSchema = Type.Object(
  {
    code: Type.String({ description: 'Unique code for the privilege.', examples: ['max'] }),
    name: Type.Union([
      Type.String({ description: 'Display name for the privilege.', examples: ['Maximum'] }),
      Type.Null(),
    ]),
    value_type: Type.Union(
      [
        Type.Literal('integer'),
        Type.Literal('boolean'),
        Type.Literal('string'),
        Type.Literal('select'),
      ],
      {
        description: 'Data type of the privilege value. It defaults to `string`.',
        examples: ['integer'],
      },
    ),
    config: Type.Object(
      {
        select_options: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'The values the privilege accepts. It is only sent when the value type is `select`.',
            examples: [['google', 'okta']],
          }),
        ),
      },
      {
        description:
          'Extra configuration of the privilege. It is empty unless the value type is `select`.',
      },
    ),
  },
  { ref: 'FeaturePrivilegeObject' },
)

export type FeaturePrivilegeObject = Static<typeof FeaturePrivilegeObjectSchema>

export const FeatureObjectSchema = Type.Object(
  {
    code: Type.String({
      description: 'Unique code used to identify the feature. Max 255 characters.',
      examples: ['seats'],
    }),
    name: Type.Union([
      Type.String({
        description: 'Name of the feature. Max 255 characters.',
        examples: ['Number of seats'],
      }),
      Type.Null(),
    ]),
    description: Type.Union([
      Type.String({
        description: 'Description of the feature. Max 600 characters.',
        examples: ['Number of users of the account'],
      }),
      Type.Null(),
    ]),
    privileges: Type.Array(FeaturePrivilegeObjectSchema, {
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
    created_at: Type.String({
      format: 'date-time',
      description: 'Creation date of the feature.',
      examples: ['2025-07-17T12:34:35Z'],
    }),
  },
  { ref: 'FeatureObject' },
)

export type FeatureObject = Static<typeof FeatureObjectSchema>

export const FeaturesPaginatedSchema = Type.Object(
  { features: Type.Array(FeatureObjectSchema), meta: PaginationMetaSchema },
  { ref: 'FeaturesPaginated' },
)

export type FeaturesPaginated = Static<typeof FeaturesPaginatedSchema>

export const FeatureBaseInputSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'Name of the feature. Max 255 characters.',
          examples: ['Number of seats'],
        }),
        Type.Null(),
      ]),
    ),
    description: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 600,
          description: 'Internal description of the feature. Max 600 characters.',
          examples: ['Number of users of the account'],
        }),
        Type.Null(),
      ]),
    ),
    privileges: Type.Optional(
      Type.Array(
        Type.Object({
          code: Type.String({
            maxLength: 255,
            description: 'Unique code for the privilege. Max 255 characters.',
            examples: ['max'],
          }),
          name: Type.Optional(
            Type.Union([
              Type.String({
                maxLength: 255,
                description: 'Display name for the privilege. Max 255 characters.',
                examples: ['Maximum'],
              }),
              Type.Null(),
            ]),
          ),
          value_type: Type.Optional(
            Type.Union(
              [
                Type.Literal('integer'),
                Type.Literal('boolean'),
                Type.Literal('string'),
                Type.Literal('select'),
              ],
              {
                description:
                  'Data type of the privilege value. It defaults to `string`. It cannot be changed once the privilege exists.',
                examples: ['integer'],
              },
            ),
          ),
          config: Type.Optional(
            Type.Object(
              {
                select_options: Type.Optional(
                  Type.Array(Type.String(), {
                    description:
                      'The values the privilege accepts. It is required when the value type is `select`, must hold at least one value, and must be left out for the other value types.',
                    examples: [['google', 'okta']],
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
        },
      ),
    ),
  },
  { ref: 'FeatureBaseInput' },
)

export type FeatureBaseInput = Static<typeof FeatureBaseInputSchema>

export const FeatureCreateInputSchema = Type.Object(
  {
    feature: Type.Intersect([
      FeatureBaseInputSchema,
      Type.Object({
        code: Type.String({
          maxLength: 255,
          description: 'Unique code used to identify the feature. Max 255 characters.',
          examples: ['seats'],
        }),
      }),
    ]),
  },
  { ref: 'FeatureCreateInput' },
)

export type FeatureCreateInput = Static<typeof FeatureCreateInputSchema>

export const FeatureSchema = Type.Object({ feature: FeatureObjectSchema }, { ref: 'Feature' })

export type Feature = Static<typeof FeatureSchema>

export const FeatureUpdateInputSchema = Type.Object(
  { feature: FeatureBaseInputSchema },
  { ref: 'FeatureUpdateInput' },
)

export type FeatureUpdateInput = Static<typeof FeatureUpdateInputSchema>

export const CouponObjectSchema = Type.Object(
  {
    lago_id: Type.String({
      format: 'uuid',
      description: 'Unique identifier of the coupon, created by Lago.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    name: Type.String({ description: 'The name of the coupon.', examples: ['Startup Deal'] }),
    code: Type.String({
      description: 'Unique code used to identify the coupon.',
      examples: ['startup_deal'],
    }),
    description: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Description of the coupon.',
          examples: ['I am a coupon description'],
        }),
        Type.Null(),
      ]),
    ),
    coupon_type: Type.Union([Type.Literal('fixed_amount'), Type.Literal('percentage')], {
      description:
        'The type of the coupon. It can have two possible values: `fixed_amount` or `percentage`.\n\n- If set to `fixed_amount`, the coupon represents a fixed amount discount.\n- If set to `percentage`, the coupon represents a percentage-based discount.',
      examples: ['fixed_amount'],
    }),
    amount_cents: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'The amount of the coupon in cents. This field is required only for coupon with `fixed_amount` type.',
          examples: [5000],
        }),
        Type.Null(),
      ]),
    ),
    amount_currency: Type.Optional(CurrencyOrNullSchema),
    reusable: Type.Boolean({
      description:
        'Indicates whether the coupon can be reused or not. If set to `true`, the coupon is reusable, meaning it can be applied multiple times to the same customer. If set to `false`, the coupon can only be used once and is not reusable. If not specified, this field is set to `true` by default.',
      examples: [true],
    }),
    limited_plans: Type.Boolean({
      description:
        'The coupon is limited to specific plans. The possible values can be `true` or `false`.',
      examples: [true],
    }),
    plan_codes: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "An array of plan codes to which the coupon is applicable. By specifying the plan codes in this field, you can restrict the coupon's usage to specific plans only.",
        examples: [['startup_plan']],
      }),
    ),
    limited_billable_metrics: Type.Boolean({
      description:
        'The coupon is limited to specific billable metrics. The possible values can be `true` or `false`.',
      examples: [false],
    }),
    billable_metric_codes: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "An array of billable metric codes to which the coupon is applicable. By specifying the billable metric codes in this field, you can restrict the coupon's usage to specific metrics only.",
        examples: [[]],
      }),
    ),
    percentage_rate: Type.Optional(
      Type.Union([
        Type.String({
          pattern: '^[0-9]+.?[0-9]*$',
          description:
            'The percentage rate of the coupon. This field is required only for coupons with a `percentage` coupon type.',
          examples: [null],
        }),
        Type.Null(),
      ]),
    ),
    frequency: Type.Union(
      [Type.Literal('once'), Type.Literal('recurring'), Type.Literal('forever')],
      {
        description:
          'The type of frequency for the coupon. It can have three possible values: `once`, `recurring`, or `forever`.\n\n- If set to `once`, the coupon is applicable only for a single use.\n- If set to `recurring`, the coupon can be used multiple times for recurring billing periods.\n- If set to `forever`, the coupon has unlimited usage and can be applied indefinitely.',
        examples: ['recurring'],
      },
    ),
    frequency_duration: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'Specifies the number of billing periods to which the coupon applies. This field is required only for coupons with a `recurring` frequency type.',
          examples: [6],
        }),
        Type.Null(),
      ]),
    ),
    expiration: Type.Union([Type.Literal('no_expiration'), Type.Literal('time_limit')], {
      description:
        'Specifies the type of expiration for the coupon. It can have two possible values: `time_limit` or `no_expiration`.\n\n- If set to `time_limit`, the coupon has an expiration based on a specified time limit.\n- If set to `no_expiration`, the coupon does not have an expiration date and remains valid indefinitely.',
      examples: ['time_limit'],
    }),
    expiration_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'The expiration date and time of the coupon. This field is required only for coupons with `expiration` set to `time_limit`. The expiration date and time should be specified in UTC format according to the ISO 8601 datetime standard. It indicates the exact moment when the coupon will expire and is no longer valid.',
          examples: ['2022-08-08T23:59:59Z'],
        }),
        Type.Null(),
      ]),
    ),
    created_at: Type.String({
      format: 'date-time',
      description:
        'The date and time when the coupon was created. It is expressed in UTC format according to the ISO 8601 datetime standard. This field provides the timestamp for the exact moment when the coupon was initially created.',
      examples: ['2022-04-29T08:59:51Z'],
    }),
    terminated_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            "This field indicates if the coupon has been terminated and is no longer usable. If it's not null, it won't be removed for existing customers using it, but it prevents the coupon from being applied in the future.",
          examples: ['2022-08-08T23:59:59Z'],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'CouponObject' },
)

export type CouponObject = Static<typeof CouponObjectSchema>

export const CouponsPaginatedSchema = Type.Object(
  { coupons: Type.Array(CouponObjectSchema), meta: PaginationMetaSchema },
  { ref: 'CouponsPaginated' },
)

export type CouponsPaginated = Static<typeof CouponsPaginatedSchema>

export const CouponBaseInputSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({ description: 'The name of the coupon.', examples: ['Startup Deal'] }),
    ),
    code: Type.Optional(
      Type.String({
        description: 'Unique code used to identify the coupon.',
        examples: ['startup_deal'],
      }),
    ),
    description: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Description of the coupon.',
          examples: ['I am a coupon description'],
        }),
        Type.Null(),
      ]),
    ),
    coupon_type: Type.Optional(
      Type.Union([Type.Literal('fixed_amount'), Type.Literal('percentage')], {
        description:
          'The type of the coupon. It can have two possible values: `fixed_amount` or `percentage`.\n\n- If set to `fixed_amount`, the coupon represents a fixed amount discount.\n- If set to `percentage`, the coupon represents a percentage-based discount.',
        examples: ['fixed_amount'],
      }),
    ),
    amount_cents: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'The amount of the coupon in cents. This field is required only for coupon with `fixed_amount` type.',
          examples: [5000],
        }),
        Type.Null(),
      ]),
    ),
    amount_currency: Type.Optional(CurrencyOrNullSchema),
    reusable: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether the coupon can be reused or not. If set to `true`, the coupon is reusable, meaning it can be applied multiple times to the same customer. If set to `false`, the coupon can only be used once and is not reusable. If not specified, this field is set to `true` by default.',
        examples: [false],
      }),
    ),
    percentage_rate: Type.Optional(
      Type.Union([
        Type.String({
          pattern: '^[0-9]+.?[0-9]*$',
          description:
            'The percentage rate of the coupon. Accepts a number or a decimal string. This field is required only for coupons with a `percentage` coupon type.',
          examples: [null],
        }),
        Type.Null(),
      ]),
    ),
    frequency: Type.Optional(
      Type.Union([Type.Literal('once'), Type.Literal('recurring'), Type.Literal('forever')], {
        description:
          'The type of frequency for the coupon. It can have three possible values: `once`, `recurring` or `forever`.\n\n- If set to `once`, the coupon is applicable only for a single use.\n- If set to `recurring`, the coupon can be used multiple times for recurring billing periods.\n- If set to `forever`, the coupon has unlimited usage and can be applied indefinitely.',
        examples: ['recurring'],
      }),
    ),
    frequency_duration: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'Specifies the number of billing periods to which the coupon applies. This field is required only for coupons with a `recurring` frequency type.',
          examples: [6],
        }),
        Type.Null(),
      ]),
    ),
    expiration: Type.Optional(
      Type.Union([Type.Literal('no_expiration'), Type.Literal('time_limit')], {
        description:
          'Specifies the type of expiration for the coupon. It can have two possible values: `time_limit` or `no_expiration`.\n\n- If set to `time_limit`, the coupon has an expiration based on a specified time limit.\n- If set to `no_expiration`, the coupon does not have an expiration date and remains valid indefinitely.',
        examples: ['time_limit'],
      }),
    ),
    expiration_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'The expiration date and time of the coupon. This field is required only for coupons with `expiration` set to `time_limit`. The expiration date and time should be specified in UTC format according to the ISO 8601 datetime standard. It indicates the exact moment when the coupon will expire and is no longer valid.',
          examples: ['2022-08-08T23:59:59Z'],
        }),
        Type.Null(),
      ]),
    ),
    applies_to: Type.Optional(
      Type.Union([
        Type.Object(
          {
            plan_codes: Type.Optional(
              Type.Union([
                Type.Array(Type.String(), {
                  description:
                    "An array of plan codes to which the coupon is applicable. By specifying the plan codes in this field, you can restrict the coupon's usage to specific plans only.",
                  examples: [['startup_plan']],
                }),
                Type.Null(),
              ]),
            ),
            billable_metric_codes: Type.Optional(
              Type.Union([
                Type.Array(Type.String(), {
                  description:
                    "An array of billable metric codes to which the coupon is applicable. By specifying the billable metric codes in this field, you can restrict the coupon's usage to specific metrics only.",
                  examples: [[]],
                }),
                Type.Null(),
              ]),
            ),
          },
          { description: 'Set coupon limitations to plans or specific metrics.' },
        ),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'CouponBaseInput' },
)

export type CouponBaseInput = Static<typeof CouponBaseInputSchema>

export const CouponCreateInputSchema = Type.Object(
  { coupon: CouponBaseInputSchema },
  { ref: 'CouponCreateInput' },
)

export type CouponCreateInput = Static<typeof CouponCreateInputSchema>

export const CouponSchema = Type.Object({ coupon: CouponObjectSchema }, { ref: 'Coupon' })

export type Coupon = Static<typeof CouponSchema>

export const CouponUpdateInputSchema = Type.Object(
  { coupon: CouponBaseInputSchema },
  { ref: 'CouponUpdateInput' },
)

export type CouponUpdateInput = Static<typeof CouponUpdateInputSchema>

export const FeeAmountDetailsSchema = Type.Object(
  {
    plan_amount_cents: Type.Optional(
      Type.Integer({
        description:
          'The base cost of the plan, excluding any applicable taxes, that is billed on a recurring basis. This value is defined at 0 if your plan is a pay-as-you-go plan.',
        examples: [10000],
      }),
    ),
    graduated_ranges: Type.Optional(
      Type.Array(
        Type.Object({
          units: Type.String({
            pattern: '^[0-9]+.?[0-9]*$',
            description: 'Total units received in Lago.',
            examples: ['10.0'],
          }),
          from_value: Type.Integer({
            description:
              "Lower value of a tier. It is either 0 or the previous range's `to_value + 1`.",
            examples: [0],
          }),
          to_value: Type.Union([
            Type.Integer({
              description:
                'Highest value of a tier.\n- This value is higher than the from_value of the same tier.\n- This value is null for the last tier.',
              examples: [10],
            }),
            Type.Null(),
          ]),
          flat_unit_amount: Type.String({
            description: 'Flat unit amount within a specified tier.',
            examples: ['1.0'],
          }),
          per_unit_amount: Type.String({
            description: 'Amount per unit within a specified tier.',
            examples: ['1.0'],
          }),
          per_unit_total_amount: Type.String({
            description: 'Total amount of received units to be charged within a specified tier.',
            examples: ['10.0'],
          }),
          total_with_flat_amount: Type.String({
            description:
              'Total amount to be charged for a specific tier, taking into account the flat_unit_amount and the per_unit_total_amount.',
            examples: ['11.0'],
          }),
        }),
        { description: 'Graduated ranges, used for a `graduated` charge model.' },
      ),
    ),
    graduated_percentage_ranges: Type.Optional(
      Type.Array(
        Type.Object({
          units: Type.String({
            pattern: '^[0-9]+.?[0-9]*$',
            description: 'Total units received in Lago.',
            examples: ['10.0'],
          }),
          from_value: Type.Integer({
            description:
              "Lower value of a tier. It is either 0 or the previous range's `to_value + 1`.",
            examples: [0],
          }),
          to_value: Type.Union([
            Type.Integer({
              description:
                'Highest value of a tier.\n- This value is higher than the from_value of the same tier.\n- This value is null for the last tier.',
              examples: [10],
            }),
            Type.Null(),
          ]),
          flat_unit_amount: Type.String({
            description: 'Flat unit amount within a specified tier.',
            examples: ['1.0'],
          }),
          rate: Type.String({
            description: 'Percentage rate applied within a specified tier.',
            examples: ['1.0'],
          }),
          per_unit_total_amount: Type.String({
            description: 'Total amount of received units to be charged within a specified tier.',
            examples: ['10.0'],
          }),
          total_with_flat_amount: Type.String({
            description:
              'Total amount to be charged for a specific tier, taking into account the flat_unit_amount and the per_unit_total_amount.',
            examples: ['11.0'],
          }),
        }),
        {
          description:
            'Graduated percentage ranges, used for a `graduated_percentage` charge model.',
        },
      ),
    ),
    free_units: Type.Optional(
      Type.String({
        pattern: '^[0-9]+.?[0-9]*$',
        description:
          'The quantity of units that are provided free of charge for each billing period in a `package` charge model.',
        examples: ['10.0'],
      }),
    ),
    paid_units: Type.Optional(
      Type.String({
        pattern: '^[0-9]+.?[0-9]*$',
        description:
          'The quantity of units that are not provided free of charge for each billing period in a `package` charge model.',
        examples: ['40.0'],
      }),
    ),
    per_package_size: Type.Optional(
      Type.Integer({
        description:
          'The quantity of units included, defined for Package or Percentage charge model.',
        examples: [1000],
      }),
    ),
    per_package_unit_amount: Type.Optional(
      Type.String({
        pattern: '^[0-9]+.?[0-9]*$',
        description:
          'Total amount to charge for received paid_units, defined for Package or Percentage charge model.',
        examples: ['0.5'],
      }),
    ),
    per_unit_total_amount: Type.Optional(
      Type.String({
        pattern: '^[0-9]+.?[0-9]*$',
        description:
          'Total amount of received units to be charged for the Volume or Percentage charge model.',
        examples: ['10.0'],
      }),
    ),
    units: Type.Optional(
      Type.String({
        pattern: '^[0-9]+.?[0-9]*$',
        description: 'The total units received in Lago for the Percentage charge model.',
        examples: ['20.0'],
      }),
    ),
    free_events: Type.Optional(
      Type.Integer({
        description: 'Total number of free events allowed for the Percentage charge model.',
        examples: [10],
      }),
    ),
    rate: Type.Optional(
      Type.String({
        description: 'Percentage rate applied for the Percentage charge model.',
        examples: ['1.0'],
      }),
    ),
    paid_events: Type.Optional(
      Type.Integer({
        description: 'Total number of paid events for the Percentage charge model.',
        examples: [20],
      }),
    ),
    fixed_fee_unit_amount: Type.Optional(
      Type.String({
        description:
          'Fixed fee unit price per received paid_event for the Percentage charge model.',
        examples: ['1.0'],
      }),
    ),
    fixed_fee_total_amount: Type.Optional(
      Type.String({
        description:
          'Total amount to charge for received paid_events for the Percentage charge model.',
        examples: ['20.0'],
      }),
    ),
    min_max_adjustment_total_amount: Type.Optional(
      Type.String({
        description:
          'Total adjustment amount linked to minimum and maximum spending per transaction for the Percentage charge model.',
        examples: ['20.0'],
      }),
    ),
    per_unit_amount: Type.Optional(
      Type.String({
        pattern: '^[0-9]+.?[0-9]*$',
        description:
          'The flat amount for a whole tier, excluding tax, for a `volume` charge model.',
        examples: ['0.5'],
      }),
    ),
    flat_unit_amount: Type.Optional(
      Type.String({
        pattern: '^[0-9]+.?[0-9]*$',
        description:
          'The unit price, excluding tax, for a specific tier of a `volume` charge model.',
        examples: ['10.0'],
      }),
    ),
  },
  { ref: 'FeeAmountDetails' },
)

export type FeeAmountDetails = Static<typeof FeeAmountDetailsSchema>

export const BaseAppliedTaxSchema = Type.Object(
  {
    lago_id: Type.String({
      format: 'uuid',
      description: 'Unique identifier of the applied tax, created by Lago.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    lago_tax_id: Type.Union([
      Type.String({
        format: 'uuid',
        description: 'Unique identifier of the tax, created by Lago.',
        examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
      }),
      Type.Null(),
    ]),
    tax_name: Type.String({ description: 'Name of the tax.', examples: ['TVA'] }),
    tax_code: Type.String({
      description: 'Unique code used to identify the tax associated with the API request.',
      examples: ['french_standard_vat'],
    }),
    tax_rate: Type.Number({ description: 'The percentage rate of the tax', examples: [20] }),
    tax_description: Type.Union([
      Type.String({
        description: 'Internal description of the tax',
        examples: ['French standard VAT'],
      }),
      Type.Null(),
    ]),
    amount_cents: Type.Integer({ description: 'Amount of the tax', examples: [2000] }),
    amount_currency: CurrencySchema,
    created_at: Type.String({
      format: 'date-time',
      description:
        'The date and time when the applied tax was created. It is expressed in UTC format according to the ISO 8601 datetime standard. This field provides the timestamp for the exact moment when the applied tax was initially created.',
      examples: ['2022-09-14T16:35:31Z'],
    }),
  },
  { ref: 'BaseAppliedTax' },
)

export type BaseAppliedTax = Static<typeof BaseAppliedTaxSchema>

export const FeeAppliedTaxObjectSchema = BaseAppliedTaxSchema

export type FeeAppliedTaxObject = Static<typeof FeeAppliedTaxObjectSchema>

export const PricingUnitDetailsObjectSchema = Type.Object(
  {
    lago_pricing_unit_id: Type.String({
      format: 'uuid',
      description: 'Unique identifier of the pricing unit, created by Lago.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    pricing_unit_code: Type.String({
      description: 'The code of the pricing unit.',
      examples: ['credits'],
    }),
    short_name: Type.String({
      description:
        'The short name of the pricing unit. Will be used as currency name in the UI and PDFs.',
      examples: ['CR'],
    }),
    amount_cents: Type.Integer({
      description: 'The amount in cents in the pricing unit.',
      examples: [200],
    }),
    precise_amount_cents: Type.String({
      description: 'The precise amount in cents in the pricing unit.',
      examples: ['200.0'],
    }),
    unit_amount_cents: Type.Integer({
      description: 'The unit amount in cents in the pricing unit.',
      examples: [100],
    }),
    precise_unit_amount: Type.String({
      description: 'The precise unit amount in the pricing unit.',
      examples: ['100.0'],
    }),
    conversion_rate: Type.String({
      description: "The conversion rate from pricing units to the plan's currency.",
      examples: ['0.5'],
    }),
  },
  { ref: 'PricingUnitDetailsObject' },
)

export type PricingUnitDetailsObject = Static<typeof PricingUnitDetailsObjectSchema>

export const PresentationBreakdownsObjectSchema = Type.Array(
  Type.Object({
    presentation_by: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Key value list of event properties used for presentation grouping.',
      }),
    ),
    units: Type.Optional(
      Type.String({
        description: 'The number of units consumed for a specific presentation group.',
        examples: ['9.0'],
      }),
    ),
  }),
  {
    ref: 'PresentationBreakdownsObject',
    description:
      'Array of usage breakdowns split by presentation group keys without affecting pricing or aggregation.',
  },
)

export type PresentationBreakdownsObject = Static<typeof PresentationBreakdownsObjectSchema>

export const FeeObjectSchema = Type.Object(
  {
    lago_id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            "Unique identifier assigned to the fee within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the fee's record within the Lago system.",
          examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
        }),
        Type.Null(),
      ]),
    ),
    lago_charge_id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'Unique identifier assigned to the charge that the fee belongs to',
          examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
        }),
        Type.Null(),
      ]),
    ),
    lago_charge_filter_id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'Unique identifier assigned to the charge filter that the fee belongs to',
          examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
        }),
        Type.Null(),
      ]),
    ),
    lago_fixed_charge_id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'Unique identifier assigned to the fixed charge that the fee belongs to',
          examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
        }),
        Type.Null(),
      ]),
    ),
    lago_invoice_id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'Unique identifier assigned to the invoice that the fee belongs to',
          examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
        }),
        Type.Null(),
      ]),
    ),
    lago_true_up_fee_id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'Unique identifier assigned to the true-up fee when a minimum has been set to the charge. This identifier helps to distinguish and manage the true-up fee associated with the charge, which may be applicable when a minimum threshold or limit is set for the charge amount.',
          examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
        }),
        Type.Null(),
      ]),
    ),
    lago_true_up_parent_fee_id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'Unique identifier assigned to the parent fee on which the true-up fee is assigned. This identifier establishes the relationship between the parent fee and the associated true-up fee.',
          examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
        }),
        Type.Null(),
      ]),
    ),
    lago_original_fee_id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'Unique identifier assigned to the fee this fee was derived from. It is set on fees regenerated from an existing fee, and `null` otherwise.',
          examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
        }),
        Type.Null(),
      ]),
    ),
    lago_subscription_id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'Unique identifier assigned to the subscription, created by Lago. This field is specifically displayed when the fee type is charge or subscription.',
          examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
        }),
        Type.Null(),
      ]),
    ),
    lago_customer_id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'Unique identifier assigned to the customer, created by Lago. This field is specifically displayed when the fee type is charge or subscription.',
          examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
        }),
        Type.Null(),
      ]),
    ),
    external_customer_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Unique identifier assigned to the customer in your application. This field is specifically displayed when the fee type is charge or subscription.',
          examples: ['external_id'],
        }),
        Type.Null(),
      ]),
    ),
    external_subscription_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Unique identifier assigned to the subscription in your application. This field is specifically displayed when the fee type is charge or subscription.',
          examples: ['external_id'],
        }),
        Type.Null(),
      ]),
    ),
    amount_cents: Type.Integer({
      description: 'The cost of this specific fee, excluding any applicable taxes.',
      examples: [100],
    }),
    precise_amount: Type.Optional(
      Type.String({
        description:
          'The cost of this specific fee, excluding any applicable taxes, with precision.',
        examples: ['1.0001'],
      }),
    ),
    precise_total_amount: Type.Optional(
      Type.String({
        description:
          'The cost of this specific fee, including any applicable taxes, with precision.',
        examples: ['1.0212'],
      }),
    ),
    amount_currency: CurrencySchema,
    taxes_amount_cents: Type.Integer({
      description: 'The cost of the tax associated with this specific fee.',
      examples: [20],
    }),
    taxes_precise_amount: Type.Optional(
      Type.String({
        description: 'The cost of the tax associated with this specific fee, with precision.',
        examples: ['0.20123'],
      }),
    ),
    taxes_rate: Type.Number({
      description: 'The tax rate associated with this specific fee.',
      examples: [20],
    }),
    units: Type.String({
      description:
        'The number of units used to charge the customer. This field indicates the quantity or count of units consumed or utilized in the context of the charge. It helps in determining the basis for calculating the fee or cost associated with the usage of the service or product provided to the customer.',
      examples: ['0.32'],
    }),
    precise_unit_amount: Type.String({
      description: 'The unit amount of the fee per unit, with precision.',
      examples: ['312.5'],
    }),
    total_aggregated_units: Type.Union([
      Type.String({
        description:
          'The total number of units that have been aggregated for this specific fee. It is `null` on fees that do not aggregate units, such as `subscription`, `add_on` and `credit` fees.',
        examples: ['0.32'],
      }),
      Type.Null(),
    ]),
    total_amount_cents: Type.Integer({
      description: 'The cost of this specific fee, including any applicable taxes.',
      examples: [120],
    }),
    total_amount_currency: CurrencySchema,
    events_count: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'The number of events that have been sent and used to charge the customer. This field indicates the count or quantity of events that have been processed and considered in the charging process.',
          examples: [23],
        }),
        Type.Null(),
      ]),
    ),
    pay_in_advance: Type.Boolean({
      description:
        'Flag that indicates whether the fee was paid in advance. It serves as a boolean value, where `true` represents that the fee was paid in advance (straightaway), and `false` indicates that the fee was not paid in arrears (at the end of the period).',
      examples: [true],
    }),
    invoiceable: Type.Boolean({
      description:
        'Flag that indicates whether the fee was included on the invoice. It serves as a boolean value, where `true` represents that the fee was included on the invoice, and `false` indicates that the fee was not included on the invoice.',
      examples: [true],
    }),
    from_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'The beginning date of the period that the fee covers. It is returned only for `subscription`, `charge`, `add_on` and `fixed_charge` fees. This field indicates the start date of the billing period or subscription period associated with the fee.',
          examples: ['2022-04-29T08:59:51Z'],
        }),
        Type.Null(),
      ]),
    ),
    to_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'The ending date of the period that the fee covers. It is returned only for `subscription`, `charge`, `add_on` and `fixed_charge` fees. This field indicates the end date of the billing period or subscription period associated with the fee.',
          examples: ['2022-05-29T08:59:51Z'],
        }),
        Type.Null(),
      ]),
    ),
    payment_status: Type.Union(
      [
        Type.Literal('pending'),
        Type.Literal('succeeded'),
        Type.Literal('failed'),
        Type.Literal('refunded'),
      ],
      {
        description:
          'Indicates the payment status of the fee. It represents the current status of the payment associated with the fee. The possible values for this field are `pending`, `succeeded`, `failed` and `refunded`.',
        examples: ['pending'],
      },
    ),
    created_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'The date and time when the fee was created. It is provided in Coordinated Universal Time (UTC) format.',
          examples: ['2022-08-24T14:58:59Z'],
        }),
        Type.Null(),
      ]),
    ),
    succeeded_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'The date and time when the payment for the fee was successfully processed. It is provided in Coordinated Universal Time (UTC) format.',
          examples: ['2022-08-24T14:58:59Z'],
        }),
        Type.Null(),
      ]),
    ),
    failed_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'The date and time when the payment for the fee failed to process. It is provided in Coordinated Universal Time (UTC) format.',
          examples: ['2022-08-24T14:58:59Z'],
        }),
        Type.Null(),
      ]),
    ),
    refunded_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'The date and time when the payment for the fee was refunded. It is provided in Coordinated Universal Time (UTC) format',
          examples: ['2022-08-24T14:58:59Z'],
        }),
        Type.Null(),
      ]),
    ),
    event_transaction_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Unique identifier assigned to the transaction. This field is specifically displayed when the fee type is `charge` and the payment for the fee is made in advance (`pay_in_advance` is set to `true`).',
          examples: ['transaction_1234567890'],
        }),
        Type.Null(),
      ]),
    ),
    description: Type.Optional(
      Type.Union([
        Type.String({ description: 'The description of the fee.', examples: ['Fee description'] }),
        Type.Null(),
      ]),
    ),
    precise_coupons_amount_cents: Type.Optional(
      Type.String({
        description: 'The coupon amount applied to the fee, with precision.',
        examples: ['0.0'],
      }),
    ),
    sub_total_excluding_taxes_amount_cents: Type.Integer({
      description: 'The sub total of the fee excluding taxes, in cents.',
      examples: [100],
    }),
    sub_total_excluding_taxes_precise_amount_cents: Type.String({
      description: 'The sub total of the fee excluding taxes, with precision.',
      examples: ['100.0'],
    }),
    amount_details: Type.Optional(FeeAmountDetailsSchema),
    self_billed: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if the fee belongs to self-billed invoice. Self-billing is a process where an organization creates the invoice on behalf of the partner.',
        examples: [false],
      }),
    ),
    item: Type.Object(
      {
        type: Type.Union(
          [
            Type.Literal('charge'),
            Type.Literal('fixed_charge'),
            Type.Literal('add_on'),
            Type.Literal('subscription'),
            Type.Literal('credit'),
            Type.Literal('commitment'),
          ],
          {
            description:
              'The fee type. Possible values are `add_on`, `charge`, `fixed_charge`, `credit`, `subscription` or `commitment`.',
            examples: ['subscription'],
          },
        ),
        code: Type.String({
          description:
            'The code of the fee item. The value depends on the type of the fee item:\n\n- If the fee item is a `charge`, it is the billable metric code.\n- If the fee item is an `add_on` or a `fixed_charge`, it is the add-on code.\n- If the fee item is a `credit`, it is always `"credit"`.\n- For all the other fee items, it is the subscription plan code.\n',
          examples: ['startup'],
        }),
        name: Type.String({
          description:
            'The name of the fee item. The value depends on the type of the fee item:\n\n- If the fee item is a `charge`, it is the billable metric name.\n- If the fee item is an `add_on`, it is the add-on name.\n- If the fee item is a `credit`, it is the wallet transaction name if set, or `"credit"` if not.\n- If the fee item is a `fixed_charge`, it is the fixed charge add-on name.\n- For all the other fee items, it is the subscription plan name.\n',
          examples: ['Startup'],
        }),
        description: Type.Union([
          Type.String({
            description:
              'The description of the fee item. The value depends on the type of the fee item:\n\n- If the fee item is a `charge`, it is the billable metric description.\n- If the fee item is an `add_on`, it is the add-on description.\n- If the fee item is a `credit`, it is always `"credit"`.\n- If the fee item is a `fixed_charge`, it is the fixed charge add-on description.\n- For all the other fee items, it is the subscription plan description.\n',
            examples: ['Startup'],
          }),
          Type.Null(),
        ]),
        invoice_display_name: Type.String({
          description:
            "Specifies the name that will be displayed on an invoice. If no value is set for this field, we'll fallback to a value that depends on the type of the fee items:\n\n- If the fee item is a `charge`, we'll fallback to the `invoice_display_name` of the `charge` or the billable metric name if no `invoice_display_name` is set.\n- If the fee item is an `add_on`, we'll fallback to the `invoice_name` of the `add_on` or the `name` of the `add_on`.\n- If the fee item is a `credit`, we'll fallback to the wallet transaction name if set, or `credit` if not.\n- If the fee item is a `fixed_charge`, we'll fallback to the `invoice_display_name` of the `fixed_charge` or the `invoice_name` of the `fixed_charge_add_on` if no `invoice_display_name` is set.\n- For all the other fee items, we'll fallback to the `invoice_display_name` of the subscription plan.\n",
          examples: ['Setup Fee (SF1)'],
        }),
        filter_invoice_display_name: Type.Union([
          Type.String({
            description:
              'Specifies the name that will be displayed on an invoice. If no value is set for this field, the actual charge filter values will be used as the default display name.',
            examples: ['AWS eu-east-1'],
          }),
          Type.Null(),
        ]),
        filters: Type.Union([
          Type.Record(Type.String(), Type.Array(Type.String()), {
            description: 'Key value list of event properties',
          }),
          Type.Null(),
        ]),
        lago_item_id: Type.String({
          format: 'uuid',
          description:
            'Unique identifier of the fee item, created by Lago. The object it points to is given by `item_type`:\n\n- If the fee item is a `charge`, it is the billable metric identifier.\n- If the fee item is an `add_on` or a `fixed_charge`, it is the add-on identifier.\n- If the fee item is a `credit`, it is the wallet transaction identifier.\n- For all the other fee items, it is the subscription identifier.\n',
          examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
        }),
        item_type: Type.Union(
          [
            Type.Literal('AddOn'),
            Type.Literal('BillableMetric'),
            Type.Literal('Subscription'),
            Type.Literal('WalletTransaction'),
          ],
          {
            description:
              'The type of the fee item. Possible values are `AddOn`, `BillableMetric`, `WalletTransaction`, `Subscription`.',
            examples: ['Subscription'],
          },
        ),
        grouped_by: Type.Record(Type.String(), Type.String(), {
          description: 'Key value list of event properties aggregated by the charge model',
        }),
      },
      { description: 'Item attached to the fee' },
    ),
    applied_taxes: Type.Optional(
      Type.Array(FeeAppliedTaxObjectSchema, { description: 'List of fee applied taxes' }),
    ),
    pricing_unit_details: Type.Optional(
      Type.Union([PricingUnitDetailsObjectSchema, Type.Null()], {
        description:
          'Details about the pricing unit used and amounts for this fee. It is `null` on fees that are not charged in a pricing unit.',
      }),
    ),
    presentation_breakdowns: Type.Optional(PresentationBreakdownsObjectSchema),
  },
  { ref: 'FeeObject' },
)

export type FeeObject = Static<typeof FeeObjectSchema>

export const CreditNoteItemObjectSchema = Type.Object(
  {
    lago_id: Type.String({
      format: 'uuid',
      description: "The credit note's item unique identifier, created by Lago.",
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    amount_cents: Type.Integer({
      description: "The credit note's item amount, expressed in cents.",
      examples: [100],
    }),
    precise_amount_cents: Type.String({
      description: "The credit note's item amount, expressed in cents, with precision.",
      examples: ['100.0001'],
    }),
    amount_currency: CurrencySchema,
    fee: FeeObjectSchema,
  },
  { ref: 'CreditNoteItemObject' },
)

export type CreditNoteItemObject = Static<typeof CreditNoteItemObjectSchema>

export const CreditNoteAppliedTaxObjectSchema = BaseAppliedTaxSchema

export type CreditNoteAppliedTaxObject = Static<typeof CreditNoteAppliedTaxObjectSchema>

export const TimezoneOrNullSchema = Type.Union([
  Type.Union(
    [
      Type.Literal('UTC'),
      Type.Literal('Africa/Algiers'),
      Type.Literal('Africa/Cairo'),
      Type.Literal('Africa/Casablanca'),
      Type.Literal('Africa/Harare'),
      Type.Literal('Africa/Johannesburg'),
      Type.Literal('Africa/Monrovia'),
      Type.Literal('Africa/Nairobi'),
      Type.Literal('America/Argentina/Buenos_Aires'),
      Type.Literal('America/Bogota'),
      Type.Literal('America/Caracas'),
      Type.Literal('America/Chicago'),
      Type.Literal('America/Chihuahua'),
      Type.Literal('America/Denver'),
      Type.Literal('America/Godthab'),
      Type.Literal('America/Guatemala'),
      Type.Literal('America/Guyana'),
      Type.Literal('America/Halifax'),
      Type.Literal('America/Indiana/Indianapolis'),
      Type.Literal('America/Juneau'),
      Type.Literal('America/La_Paz'),
      Type.Literal('America/Lima'),
      Type.Literal('America/Los_Angeles'),
      Type.Literal('America/Mazatlan'),
      Type.Literal('America/Mexico_City'),
      Type.Literal('America/Monterrey'),
      Type.Literal('America/Montevideo'),
      Type.Literal('America/New_York'),
      Type.Literal('America/Phoenix'),
      Type.Literal('America/Puerto_Rico'),
      Type.Literal('America/Regina'),
      Type.Literal('America/Santiago'),
      Type.Literal('America/Sao_Paulo'),
      Type.Literal('America/St_Johns'),
      Type.Literal('America/Tijuana'),
      Type.Literal('Asia/Almaty'),
      Type.Literal('Asia/Baghdad'),
      Type.Literal('Asia/Baku'),
      Type.Literal('Asia/Bangkok'),
      Type.Literal('Asia/Chongqing'),
      Type.Literal('Asia/Colombo'),
      Type.Literal('Asia/Dhaka'),
      Type.Literal('Asia/Hong_Kong'),
      Type.Literal('Asia/Irkutsk'),
      Type.Literal('Asia/Jakarta'),
      Type.Literal('Asia/Jerusalem'),
      Type.Literal('Asia/Kabul'),
      Type.Literal('Asia/Kamchatka'),
      Type.Literal('Asia/Karachi'),
      Type.Literal('Asia/Kathmandu'),
      Type.Literal('Asia/Kolkata'),
      Type.Literal('Asia/Krasnoyarsk'),
      Type.Literal('Asia/Kuala_Lumpur'),
      Type.Literal('Asia/Kuwait'),
      Type.Literal('Asia/Magadan'),
      Type.Literal('Asia/Muscat'),
      Type.Literal('Asia/Novosibirsk'),
      Type.Literal('Asia/Rangoon'),
      Type.Literal('Asia/Riyadh'),
      Type.Literal('Asia/Seoul'),
      Type.Literal('Asia/Shanghai'),
      Type.Literal('Asia/Singapore'),
      Type.Literal('Asia/Srednekolymsk'),
      Type.Literal('Asia/Taipei'),
      Type.Literal('Asia/Tashkent'),
      Type.Literal('Asia/Tbilisi'),
      Type.Literal('Asia/Tehran'),
      Type.Literal('Asia/Tokyo'),
      Type.Literal('Asia/Ulaanbaatar'),
      Type.Literal('Asia/Urumqi'),
      Type.Literal('Asia/Vladivostok'),
      Type.Literal('Asia/Yakutsk'),
      Type.Literal('Asia/Yekaterinburg'),
      Type.Literal('Asia/Yerevan'),
      Type.Literal('Atlantic/Azores'),
      Type.Literal('Atlantic/Cape_Verde'),
      Type.Literal('Atlantic/South_Georgia'),
      Type.Literal('Australia/Adelaide'),
      Type.Literal('Australia/Brisbane'),
      Type.Literal('Australia/Darwin'),
      Type.Literal('Australia/Hobart'),
      Type.Literal('Australia/Melbourne'),
      Type.Literal('Australia/Perth'),
      Type.Literal('Australia/Sydney'),
      Type.Literal('Europe/Amsterdam'),
      Type.Literal('Europe/Athens'),
      Type.Literal('Europe/Belgrade'),
      Type.Literal('Europe/Berlin'),
      Type.Literal('Europe/Bratislava'),
      Type.Literal('Europe/Brussels'),
      Type.Literal('Europe/Bucharest'),
      Type.Literal('Europe/Budapest'),
      Type.Literal('Europe/Copenhagen'),
      Type.Literal('Europe/Dublin'),
      Type.Literal('Europe/Helsinki'),
      Type.Literal('Europe/Istanbul'),
      Type.Literal('Europe/Kaliningrad'),
      Type.Literal('Europe/Kiev'),
      Type.Literal('Europe/Lisbon'),
      Type.Literal('Europe/Ljubljana'),
      Type.Literal('Europe/London'),
      Type.Literal('Europe/Madrid'),
      Type.Literal('Europe/Minsk'),
      Type.Literal('Europe/Moscow'),
      Type.Literal('Europe/Paris'),
      Type.Literal('Europe/Prague'),
      Type.Literal('Europe/Riga'),
      Type.Literal('Europe/Rome'),
      Type.Literal('Europe/Samara'),
      Type.Literal('Europe/Sarajevo'),
      Type.Literal('Europe/Skopje'),
      Type.Literal('Europe/Sofia'),
      Type.Literal('Europe/Stockholm'),
      Type.Literal('Europe/Tallinn'),
      Type.Literal('Europe/Vienna'),
      Type.Literal('Europe/Vilnius'),
      Type.Literal('Europe/Volgograd'),
      Type.Literal('Europe/Warsaw'),
      Type.Literal('Europe/Zagreb'),
      Type.Literal('Europe/Zurich'),
      Type.Literal('GMT+12'),
      Type.Literal('Pacific/Apia'),
      Type.Literal('Pacific/Auckland'),
      Type.Literal('Pacific/Chatham'),
      Type.Literal('Pacific/Fakaofo'),
      Type.Literal('Pacific/Fiji'),
      Type.Literal('Pacific/Guadalcanal'),
      Type.Literal('Pacific/Guam'),
      Type.Literal('Pacific/Honolulu'),
      Type.Literal('Pacific/Majuro'),
      Type.Literal('Pacific/Midway'),
      Type.Literal('Pacific/Noumea'),
      Type.Literal('Pacific/Pago_Pago'),
      Type.Literal('Pacific/Port_Moresby'),
      Type.Literal('Pacific/Tongatapu'),
    ],
    { ref: 'TimezoneOrNull', examples: ['America/Los_Angeles'] },
  ),
  Type.Null(),
])

export type TimezoneOrNull = Static<typeof TimezoneOrNullSchema>

export const CustomerBillingConfigurationSchema = Type.Object(
  {
    invoice_grace_period: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'The grace period, expressed in days, for the invoice. This period refers to the additional time granted to the customer beyond the invoice due date to adjust usage and line items. It is null when the customer has no grace period of its own and falls back to the billing entity. This is a premium feature, the value is ignored without a premium license.',
          examples: [3],
        }),
        Type.Null(),
      ]),
    ),
    subscription_invoice_issuing_date_anchor: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('current_period_end'), Type.Literal('next_period_start')], {
          description:
            "Defines whether the issuing date follows the current billing period's end date or the next period starting date.",
          examples: ['next_period_start'],
          default: null,
        }),
        Type.Null(),
      ]),
    ),
    subscription_invoice_issuing_date_adjustment: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('align_with_finalization_date'), Type.Literal('keep_anchor')], {
          description:
            'The logic applied on top of the subscription_invoice_issuing_date_anchor rule. You can opt to use the invoice finalization date, that includes any configured grace period.',
          examples: ['keep_anchor'],
          default: null,
        }),
        Type.Null(),
      ]),
    ),
    payment_provider: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.Literal('stripe'),
            Type.Literal('adyen'),
            Type.Literal('cashfree'),
            Type.Literal('flutterwave'),
            Type.Literal('gocardless'),
            Type.Literal('moneyhash'),
          ],
          {
            description:
              'The payment provider utilized to initiate payments for invoices issued by Lago.\nAccepted values: `stripe`, `adyen`, `cashfree`, `flutterwave`, `gocardless`, `moneyhash` or null. This field is required if you intend to assign a `provider_customer_id`. Send null to detach the customer from its current payment provider.',
            examples: ['stripe'],
          },
        ),
        Type.Null(),
      ]),
    ),
    payment_provider_code: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Unique code used to identify a payment provider connection.',
          examples: ['stripe-eu-1'],
        }),
        Type.Null(),
      ]),
    ),
    document_locale: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The document locale, specified in the ISO 639-1 format. This field represents the language or locale used for the documents issued by Lago',
          examples: ['fr'],
        }),
        Type.Null(),
      ]),
    ),
    provider_payment_methods: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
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
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'CustomerBillingConfiguration',
    description:
      'The billing configuration fields shared by the customer create payload and the customer object. They hold the settings used to invoice the customer and to process their payments.',
  },
)

export type CustomerBillingConfiguration = Static<typeof CustomerBillingConfigurationSchema>

export const CustomerBillingConfigurationObjectSchema = Type.Intersect(
  [
    CustomerBillingConfigurationSchema,
    Type.Object(
      {
        provider_customer_id: Type.Optional(
          Type.Union([
            Type.String({
              description:
                "The customer ID within the payment provider's system. It is `null` until the customer record exists in that system.",
              examples: ['cus_12345'],
            }),
            Type.Null(),
          ]),
        ),
        invoice_grace_period: Type.Unknown(),
        subscription_invoice_issuing_date_anchor: Type.Unknown(),
        subscription_invoice_issuing_date_adjustment: Type.Unknown(),
        payment_provider: Type.Unknown(),
        payment_provider_code: Type.Unknown(),
        document_locale: Type.Unknown(),
      },
      {
        description:
          'Configuration specific to the payment provider, utilized for billing the customer. `provider_customer_id` and `provider_payment_methods` are only returned when the customer has a payment provider. The `sync` and `sync_with_provider` fields of the create payload are never returned.',
      },
    ),
  ],
  { ref: 'CustomerBillingConfigurationObject' },
)

export type CustomerBillingConfigurationObject = Static<
  typeof CustomerBillingConfigurationObjectSchema
>

export const AddressSchema = Type.Object(
  {
    address_line1: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The first line of the shipping address',
          examples: ['5230 Penfield Ave'],
        }),
        Type.Null(),
      ]),
    ),
    address_line2: Type.Optional(
      Type.Union([
        Type.String({ description: 'The second line of the shipping address', examples: [null] }),
        Type.Null(),
      ]),
    ),
    city: Type.Optional(
      Type.Union([
        Type.String({
          description: "The city of the customer's shipping address",
          examples: ['Woodland Hills'],
        }),
        Type.Null(),
      ]),
    ),
    country: Type.Optional(CountryOrNullSchema),
    state: Type.Optional(
      Type.Union([
        Type.String({
          description: "The state of the customer's shipping address",
          examples: ['CA'],
        }),
        Type.Null(),
      ]),
    ),
    zipcode: Type.Optional(
      Type.Union([
        Type.String({
          description: "The zipcode of the customer's shipping address",
          examples: ['91364'],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'Address', description: 'The shipping address of the customer.' },
)

export type Address = Static<typeof AddressSchema>

export const CustomerMetadataSchema = Type.Object(
  {
    lago_id: Type.String({
      format: 'uuid',
      description:
        'A unique identifier for the customer metadata object in the Lago application. Can be used to update a key-value pair',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    key: Type.String({ description: 'The metadata object key', examples: ['Purchase Order'] }),
    value: Type.String({ description: 'The metadata object value', examples: ['123456789'] }),
    display_in_invoice: Type.Boolean({
      description:
        'Determines whether the item or information should be displayed in the invoice. If set to true, the item or information will be included and visible in the generated invoice. If set to false, the item or information will be excluded and not displayed in the invoice.',
      examples: [true],
    }),
    created_at: Type.String({
      format: 'date-time',
      description:
        'The date of the metadata object creation, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC). The creation_date provides a standardized and internationally recognized timestamp for when the metadata object was created',
      examples: ['2022-04-29T08:59:51Z'],
    }),
  },
  {
    ref: 'CustomerMetadata',
    description:
      'Set of key-value pairs that you can attach to a customer. This can be useful for storing additional information about the customer in a structured format',
  },
)

export type CustomerMetadata = Static<typeof CustomerMetadataSchema>

export const CustomerBaseObjectSchema = Type.Object(
  {
    lago_id: Type.String({
      format: 'uuid',
      description:
        "Unique identifier assigned to the customer within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the customer's record within the Lago system",
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    sequential_id: Type.Integer({
      description:
        "The unique identifier assigned to the customer within the organization's scope. This identifier is used to track and reference the customer's order of creation within the organization's system. It ensures that each customer has a distinct `sequential_id` associated with them, allowing for easy identification and sorting based on the order of creation",
      examples: [1],
    }),
    slug: Type.String({
      description:
        "A concise and unique identifier for the customer, formed by combining the Organization's `name`, `id`, and customer's `sequential_id`",
      examples: ['LAG-1234-001'],
    }),
    external_id: Type.String({
      description: 'The customer external unique identifier (provided by your own application)',
      examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
    }),
    billing_entity_code: Type.String({
      description: 'The unique code of the billing entity associated with the customer.',
      examples: ['acme_corp'],
    }),
    address_line1: Type.Union([
      Type.String({
        description: 'The first line of the billing address',
        examples: ['5230 Penfield Ave'],
      }),
      Type.Null(),
    ]),
    address_line2: Type.Union([
      Type.String({ description: 'The second line of the billing address', examples: [null] }),
      Type.Null(),
    ]),
    applicable_timezone: TimezoneSchema,
    city: Type.Union([
      Type.String({
        description: "The city of the customer's billing address",
        examples: ['Woodland Hills'],
      }),
      Type.Null(),
    ]),
    country: CountryOrNullSchema,
    currency: CurrencyOrNullSchema,
    email: Type.Union([
      Type.String({
        format: 'email',
        description: 'The email of the customer',
        examples: ['dinesh@piedpiper.example'],
      }),
      Type.Null(),
    ]),
    legal_name: Type.Union([
      Type.String({
        description: 'The legal company name of the customer',
        examples: ['Coleman-Blair'],
      }),
      Type.Null(),
    ]),
    legal_number: Type.Union([
      Type.String({
        description: 'The legal company number of the customer',
        examples: ['49-008-2965'],
      }),
      Type.Null(),
    ]),
    logo_url: Type.Union([
      Type.String({
        description: 'The logo URL of the customer',
        examples: ['http://hooli.com/logo.png'],
      }),
      Type.Null(),
    ]),
    name: Type.Union([
      Type.String({ description: 'The full name of the customer', examples: ['Gavin Belson'] }),
      Type.Null(),
    ]),
    firstname: Type.Union([
      Type.String({ description: 'First name of the customer', examples: ['Gavin'] }),
      Type.Null(),
    ]),
    lastname: Type.Union([
      Type.String({ description: 'Last name of the customer', examples: ['Belson'] }),
      Type.Null(),
    ]),
    account_type: Type.Union([Type.Literal('customer'), Type.Literal('partner')], {
      description:
        'The type of the account. It can have one of the following values:\n- `customer`: the account is a customer.\n- `partner`: the account is a partner.',
      examples: ['customer'],
    }),
    customer_type: Type.Union([
      Type.Union([Type.Literal('company'), Type.Literal('individual')], {
        description:
          'The type of the customer. It can have one of the following values:\n- `company`: the customer is a company.\n- `individual`: the customer is an individual.',
        examples: ['company'],
      }),
      Type.Null(),
    ]),
    phone: Type.Union([
      Type.String({
        description: 'The phone number of the customer',
        examples: ['1-171-883-3711 x245'],
      }),
      Type.Null(),
    ]),
    state: Type.Union([
      Type.String({ description: "The state of the customer's billing address", examples: ['CA'] }),
      Type.Null(),
    ]),
    tax_identification_number: Type.Union([
      Type.String({
        description: 'The tax identification number of the customer',
        examples: ['EU123456789'],
      }),
      Type.Null(),
    ]),
    timezone: TimezoneOrNullSchema,
    url: Type.Union([
      Type.String({
        description: 'The custom website URL of the customer',
        examples: ['http://hooli.com'],
      }),
      Type.Null(),
    ]),
    zipcode: Type.Union([
      Type.String({
        description: "The zipcode of the customer's billing address",
        examples: ['91364'],
      }),
      Type.Null(),
    ]),
    payment_term: Type.Union([PaymentTermObjectSchema, Type.Null()], {
      description:
        'The structured payment term of the customer. It is `null` when the customer has no term of its own, in which case the term of its billing entity applies.',
    }),
    net_payment_term: Type.Union([
      Type.Integer({
        description:
          '**Deprecated.** Use `payment_term` instead. Legacy alias of `payment_term`, expressed in days. It is the `days` of a `net` term, `0` for a `due_on_receipt` term, and `null` for every other term type or when the customer has no term of its own.',
        examples: [30],
        deprecated: true,
      }),
      Type.Null(),
    ]),
    external_salesforce_id: Type.Union([
      Type.String({
        description: 'The customer ID within the Salesforce system',
        examples: ['0015p00001JQx1QAAT'],
      }),
      Type.Null(),
    ]),
    created_at: Type.String({
      format: 'date-time',
      description:
        'The date of the customer creation, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC). The creation_date provides a standardized and internationally recognized timestamp for when the customer object was created',
      examples: ['2022-04-29T08:59:51Z'],
    }),
    updated_at: Type.String({
      format: 'date-time',
      description:
        'The date of the customer update, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC). The update_date provides a standardized and internationally recognized timestamp for when the customer object was updated',
      examples: ['2022-04-29T08:59:51Z'],
    }),
    finalize_zero_amount_invoice: Type.Union(
      [Type.Literal('inherit'), Type.Literal('skip'), Type.Literal('finalize')],
      {
        description:
          'Specifies how invoices with a zero total amount should be handled:\n- `inherit`: (Default) Follows the organization-level configuration.\n- `finalize`: Invoices are issued and finalized even if the total amount is zero.\n- `skip`: Invoices with a total amount of zero are not finalized.',
        examples: ['inherit'],
      },
    ),
    skip_invoice_custom_sections: Type.Boolean({
      description:
        'Set to true to exclude all invoice custom sections from PDF generation for this customer only.',
      examples: [false],
    }),
    billing_configuration: CustomerBillingConfigurationObjectSchema,
    shipping_address: AddressSchema,
    metadata: Type.Array(CustomerMetadataSchema),
  },
  { ref: 'CustomerBaseObject' },
)

export type CustomerBaseObject = Static<typeof CustomerBaseObjectSchema>

export const IntegrationCustomerSchema = Type.Object(
  {
    lago_id: Type.String({
      format: 'uuid',
      description:
        'A unique identifier for the integration customer object in the Lago application.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    type: Type.Union(
      [
        Type.Literal('netsuite'),
        Type.Literal('anrok'),
        Type.Literal('avalara'),
        Type.Literal('xero'),
        Type.Literal('hubspot'),
        Type.Literal('salesforce'),
      ],
      {
        description:
          'The integration type used for accounting, tax and CRM syncs.\nAccepted values: `netsuite`, `anrok`, `avalara`, `xero`, `hubspot`, `salesforce`.',
        examples: ['netsuite'],
      },
    ),
    integration_code: Type.String({
      description: 'Unique code used to identify an integration connection.',
      examples: ['netsuite-eu-1'],
    }),
    code: Type.Union([
      Type.String({
        description:
          'Unique code identifying this integration customer. It defaults to the code of the integration connection.',
        examples: ['netsuite-eu-1'],
      }),
      Type.Null(),
    ]),
    is_default: Type.Boolean({
      description:
        'Whether this integration customer is the default one of its category for the customer.',
      examples: [true],
    }),
    category: Type.Union([
      Type.Union(
        [
          Type.Literal('payment'),
          Type.Literal('tax'),
          Type.Literal('accounting'),
          Type.Literal('crm'),
        ],
        {
          description:
            'The category of the integration connection. It is derived from the integration type.\nAccepted values: `payment`, `tax`, `accounting`, `crm`.',
          examples: ['accounting'],
        },
      ),
      Type.Null(),
    ]),
    external_customer_id: Type.Union([
      Type.String({
        description:
          "The customer ID within the integration's system. It is `null` when the customer has not been created in the integration's system yet.",
        examples: ['cus_12345'],
      }),
      Type.Null(),
    ]),
    sync_with_provider: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            "Set this field to `true` if you want to create a customer record in the integration's system. This option is applicable only when the `external_customer_id` is null and the `sync_with_provider` field is set to `true`. By default, the value is set to `false`",
          examples: [true],
        }),
        Type.Null(),
      ]),
    ),
    subsidiary_id: Type.Optional(
      Type.String({
        description: 'This optional field is needed only when working with `netsuite` connection.',
        examples: ['2'],
      }),
    ),
    targeted_object: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'This optional field is present only when working with `hubspot` connection.',
          examples: ['contacts'],
        }),
        Type.Null(),
      ]),
    ),
    email: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'This optional field is present only when working with `hubspot` connection.',
          examples: ['dinesh@piedpiper.example'],
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'IntegrationCustomer',
    description:
      'Configuration specific to the accounting and tax integrations. This object contains settings and parameters necessary for syncing documents and payments.',
  },
)

export type IntegrationCustomer = Static<typeof IntegrationCustomerSchema>

export const CustomerObjectSchema = Type.Intersect(
  [
    CustomerBaseObjectSchema,
    Type.Object({ integration_customers: Type.Optional(Type.Array(IntegrationCustomerSchema)) }),
  ],
  { ref: 'CustomerObject' },
)

export type CustomerObject = Static<typeof CustomerObjectSchema>

export const MetadataObjectSchema = Type.Union([
  Type.Record(Type.String(), Type.Union([Type.String(), Type.Null()]), {
    ref: 'MetadataObject',
    description:
      'Custom metadata stored as key-value pairs.\nKeys are strings (max 100 characters), values can be strings (max 255 characters) or null.',
    examples: [{ external_id: 'ext-123', synced_at: '2024-01-15', source: null }],
  }),
  Type.Null(),
])

export type MetadataObject = Static<typeof MetadataObjectSchema>

export const CreditNoteErrorDetailsObjectSchema = Type.Object(
  {
    lago_id: Type.String({
      format: 'uuid',
      description: 'The credit note error details unique identifier, created by Lago.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    error_code: Type.Union(
      [
        Type.Literal('not_provided'),
        Type.Literal('tax_error'),
        Type.Literal('tax_voiding_error'),
        Type.Literal('invoice_generation_error'),
      ],
      { description: 'The type of the error.', examples: ['tax_error'] },
    ),
    details: Type.Object({}, { description: 'The details of the error.' }),
  },
  { ref: 'CreditNoteErrorDetailsObject' },
)

export type CreditNoteErrorDetailsObject = Static<typeof CreditNoteErrorDetailsObjectSchema>

export const CreditNoteObjectSchema = Type.Object(
  {
    lago_id: Type.String({
      format: 'uuid',
      description: 'The credit note unique identifier, created by Lago.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    billing_entity_code: Type.String({
      description: 'The unique code of the billing entity associated with the credit note.',
      examples: ['acme_corp'],
    }),
    sequential_id: Type.Integer({
      description:
        'The sequential identifier of the credit note, specifically scoped on the associated invoice. It provides a unique numerical identifier for the credit note within the context of the invoice.',
      examples: [2],
    }),
    number: Type.String({
      description: 'The credit note unique number.',
      examples: ['LAG-1234-CN2'],
    }),
    lago_invoice_id: Type.String({
      format: 'uuid',
      description: 'Unique identifier assigned to the invoice that the credit note belongs to',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    invoice_number: Type.String({
      description: 'The invoice unique number, related to the credit note.',
      examples: ['LAG-1234'],
    }),
    purchase_order_number: Type.Union([
      Type.String({
        description: 'The purchase order number of the invoice the credit note belongs to.',
        examples: ['PO-123'],
      }),
      Type.Null(),
    ]),
    issuing_date: Type.String({
      format: 'date',
      description:
        'The date of creation of the credit note. It follows the ISO 8601 date format and provides the specific date when the credit note was created.',
      examples: ['2022-12-06'],
    }),
    credit_status: Type.Union([
      Type.Union([Type.Literal('available'), Type.Literal('consumed'), Type.Literal('voided')], {
        description:
          'The status of the credit portion of the credit note. It indicates the current state or condition of the credit amount associated with the credit note. The possible values for this field are:\n\n- `available`: this status indicates that an amount remains available for future usage. The credit can be applied towards future transactions or invoices.\n- `consumed`: this status indicates that the credit amount has been fully consumed. The remaining amount is 0, indicating that the credit has been utilized in its entirety.\n- `voided`: this status indicates that the remaining amount of the credit cannot be used any further. The credit has been voided and is no longer available for application or redemption.',
        examples: ['available'],
      }),
      Type.Null(),
    ]),
    refund_status: Type.Union([
      Type.Union([Type.Literal('pending'), Type.Literal('succeeded'), Type.Literal('failed')], {
        description:
          'The status of the refund portion of the credit note. It indicates the current state or condition of the refund associated with the credit note. The possible values for this field are:\n\n- `pending`: this status indicates that the refund is pending execution. The refund request has been initiated but has not been processed or completed yet.\n- `succeeded`: this status indicates that the refund has been successfully executed. The refund amount has been processed and returned to the customer or the designated recipient.\n- `failed`: this status indicates that the refund failed to execute. The refund request encountered an error or unsuccessful processing, and the refund amount could not be returned.',
        examples: ['pending'],
      }),
      Type.Null(),
    ]),
    reason: Type.Union(
      [
        Type.Literal('duplicated_charge'),
        Type.Literal('product_unsatisfactory'),
        Type.Literal('order_change'),
        Type.Literal('order_cancellation'),
        Type.Literal('fraudulent_charge'),
        Type.Literal('other'),
      ],
      {
        description:
          'The reason of the credit note creation.\nPossible values are `duplicated_charge`, `product_unsatisfactory`, `order_change`, `order_cancellation`, `fraudulent_charge` or `other`.',
        examples: ['other'],
      },
    ),
    description: Type.Union([
      Type.String({ description: 'The description of the credit note.', examples: ['Free text'] }),
      Type.Null(),
    ]),
    currency: CurrencySchema,
    total_amount_cents: Type.Integer({
      description: 'The total amount of the credit note, expressed in cents.',
      examples: [120],
    }),
    precise_total_amount_cents: Type.String({
      description: 'The total amount of the credit note, expressed in cents, with precision.',
      examples: ['120.0001'],
    }),
    taxes_amount_cents: Type.Integer({
      description: 'The tax amount of the credit note, expressed in cents.',
      examples: [20],
    }),
    precise_taxes_amount_cents: Type.String({
      description: 'The tax amount of the credit note, expressed in cents, with precision.',
      examples: ['20.0001'],
    }),
    taxes_rate: Type.Number({
      description: 'The tax rate associated with this specific credit note.',
      examples: [20],
    }),
    sub_total_excluding_taxes_amount_cents: Type.Integer({
      description:
        'The subtotal of the credit note excluding any applicable taxes, expressed in cents.',
      examples: [100],
    }),
    balance_amount_cents: Type.Integer({
      description: 'The remaining credit note amount, expressed in cents.',
      examples: [100],
    }),
    credit_amount_cents: Type.Integer({
      description: 'The credited amount of the credit note, expressed in cents.',
      examples: [100],
    }),
    refund_amount_cents: Type.Integer({
      description: 'The refunded amount of the credit note, expressed in cents.',
      examples: [0],
    }),
    offset_amount_cents: Type.Integer({
      description:
        'The offset amount (deducted from the invoice balance) of the credit note, expressed in cents.',
      examples: [0],
    }),
    coupons_adjustment_amount_cents: Type.Integer({
      description: 'The pro-rated amount of the coupons applied to the source invoice.',
      examples: [20],
    }),
    created_at: Type.String({
      format: 'date-time',
      description:
        'The date when the credit note was created. It is expressed in Coordinated Universal Time (UTC).',
      examples: ['2022-09-14T16:35:31Z'],
    }),
    updated_at: Type.String({
      format: 'date-time',
      description:
        'The date when the credit note was last updated. It is expressed in Coordinated Universal Time (UTC).',
      examples: ['2022-09-14T16:35:31Z'],
    }),
    file_url: Type.Union([
      Type.String({
        description:
          'The PDF file of the credit note. It is `null` while no PDF has been generated.',
        examples: ['https://getlago.com/credit_note/file'],
      }),
      Type.Null(),
    ]),
    xml_url: Type.Union([
      Type.String({
        description:
          'The e-invoicing XML file of the credit note. It is `null` while no XML file has been generated.',
        examples: ['https://getlago.com/credit_note/xml'],
      }),
      Type.Null(),
    ]),
    items: Type.Optional(
      Type.Array(CreditNoteItemObjectSchema, { description: "Array of credit note's items." }),
    ),
    applied_taxes: Type.Optional(Type.Array(CreditNoteAppliedTaxObjectSchema)),
    self_billed: Type.Boolean({
      description:
        'Indicates if the credit note belongs to self-billed invoice. Self-billing is a process where an organization creates the invoice on behalf of the partner.',
      examples: [false],
    }),
    customer: Type.Optional(CustomerObjectSchema),
    metadata: Type.Optional(MetadataObjectSchema),
    error_details: Type.Optional(
      Type.Array(CreditNoteErrorDetailsObjectSchema, {
        description:
          'The errors raised while the credit note was issued. When the key is present it is always an array, empty when no error was raised.',
      }),
    ),
  },
  { ref: 'CreditNoteObject' },
)

export type CreditNoteObject = Static<typeof CreditNoteObjectSchema>

export const CreditNotesPaginatedSchema = Type.Object(
  { credit_notes: Type.Array(CreditNoteObjectSchema), meta: PaginationMetaSchema },
  { ref: 'CreditNotesPaginated' },
)

export type CreditNotesPaginated = Static<typeof CreditNotesPaginatedSchema>

export const MetadataInputSchema = Type.Record(
  Type.String(),
  Type.Union([Type.String(), Type.Null()]),
  {
    ref: 'MetadataInput',
    description:
      'Metadata to set as key-value pairs. Keys are strings (max 100 characters), values can be strings (max 255 characters) or null.',
    examples: [{ external_id: 'ext-123', synced_at: '2024-01-15' }],
  },
)

export type MetadataInput = Static<typeof MetadataInputSchema>

export const CreditNoteCreateInputSchema = Type.Object(
  {
    credit_note: Type.Object({
      invoice_id: Type.String({
        format: 'uuid',
        description: 'The invoice unique identifier, created by Lago.',
        examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
      }),
      reason: Type.Optional(
        Type.Union([
          Type.Union(
            [
              Type.Literal('duplicated_charge'),
              Type.Literal('product_unsatisfactory'),
              Type.Literal('order_change'),
              Type.Literal('order_cancellation'),
              Type.Literal('fraudulent_charge'),
              Type.Literal('other'),
            ],
            {
              description:
                'The reason of the credit note creation.\nPossible values are `duplicated_charge`, `product_unsatisfactory`, `order_change`, `order_cancellation`, `fraudulent_charge` or `other`.',
              examples: ['duplicated_charge'],
            },
          ),
          Type.Null(),
        ]),
      ),
      description: Type.Optional(
        Type.String({
          description: 'The description of the credit note.',
          examples: ['description'],
        }),
      ),
      credit_amount_cents: Type.Optional(
        Type.Union([
          Type.Integer({
            description:
              "The total amount to be credited to the customer balance for discounts on future invoices. For a total or partial refund, credit or offset, the amount in cents must include both the item amount and the applicable tax. The refunded, credited and offsetted amounts should always balance. The total, including taxes, cannot exceed the invoice's total fees.",
            examples: [100],
          }),
          Type.Null(),
        ]),
      ),
      refund_amount_cents: Type.Optional(
        Type.Union([
          Type.Integer({
            description:
              "The total amount to be refunded immediately to the payment method used by the customer. For a total or partial refund, credit or offset, the amount in cents must include both the item amount and the applicable tax. The refunded, credited and offsetted amounts should always balance. The total, including taxes, cannot exceed the invoice's total fees.",
            examples: [500],
          }),
          Type.Null(),
        ]),
      ),
      offset_amount_cents: Type.Optional(
        Type.Union([
          Type.Integer({
            description:
              "The total amount to be immediately deducted from the invoice balance. For a total or partial refund, credit or offset, the amount in cents must include both the item amount and the applicable tax. The refunded, credited and offsetted amounts should always balance. The total, including taxes, cannot exceed the invoice's total fees.",
            examples: [200],
          }),
          Type.Null(),
        ]),
      ),
      items: Type.Array(
        Type.Object({
          fee_id: Type.String({
            format: 'uuid',
            description: 'The fee unique identifier, created by Lago.',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
          amount_cents: Type.Integer({
            description:
              'This is the amount of the credit note item excluding taxes, expressed in cents.',
            examples: [100],
          }),
        }),
        {
          description: "The list of credit note's items.",
          examples: [
            [
              { fee_id: '1a901a90-1a90-1a90-1a90-1a901a901a90', amount_cents: 100 },
              { fee_id: '1a901a90-1a90-1a90-1a90-1a901a901a91', amount_cents: 500 },
              { fee_id: '1a901a90-1a90-1a90-1a90-1a901a901a92', amount_cents: 200 },
            ],
          ],
        },
      ),
      metadata: Type.Optional(MetadataInputSchema),
    }),
  },
  { ref: 'CreditNoteCreateInput' },
)

export type CreditNoteCreateInput = Static<typeof CreditNoteCreateInputSchema>

export const CreditNoteExtendedObjectSchema = Type.Intersect(
  [CreditNoteObjectSchema, Type.Object({ customer: Type.Optional(CustomerObjectSchema) })],
  { ref: 'CreditNoteExtendedObject' },
)

export type CreditNoteExtendedObject = Static<typeof CreditNoteExtendedObjectSchema>

export const CreditNoteExtendedSchema = Type.Object(
  { credit_note: CreditNoteExtendedObjectSchema },
  { ref: 'CreditNoteExtended' },
)

export type CreditNoteExtended = Static<typeof CreditNoteExtendedSchema>

export const CreditNoteUpdateInputSchema = Type.Object(
  {
    credit_note: Type.Object({
      refund_status: Type.Optional(
        Type.Union([Type.Literal('pending'), Type.Literal('succeeded'), Type.Literal('failed')], {
          description:
            'The status of the refund portion of the credit note. It indicates the current state or condition of the refund associated with the credit note. The possible values for this field are:\n\n- `pending`: this status indicates that the refund is pending execution. The refund request has been initiated but has not been processed or completed yet.\n- `succeeded`: this status indicates that the refund has been successfully executed. The refund amount has been processed and returned to the customer or the designated recipient.\n- `failed`: this status indicates that the refund failed to execute. The refund request encountered an error or unsuccessful processing, and the refund amount could not be returned.',
          examples: ['succeeded'],
        }),
      ),
      metadata: Type.Optional(MetadataInputSchema),
    }),
  },
  { ref: 'CreditNoteUpdateInput' },
)

export type CreditNoteUpdateInput = Static<typeof CreditNoteUpdateInputSchema>

export const CreditNoteSchema = Type.Object(
  { credit_note: CreditNoteObjectSchema },
  { ref: 'CreditNote' },
)

export type CreditNote = Static<typeof CreditNoteSchema>

export const CreditNoteEstimateInputSchema = Type.Object(
  {
    credit_note: Type.Object({
      invoice_id: Type.String({
        format: 'uuid',
        description: 'The invoice unique identifier, created by Lago.',
        examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
      }),
      items: Type.Array(
        Type.Object({
          fee_id: Type.String({
            format: 'uuid',
            description: 'The fee unique identifier, created by Lago.',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
          amount_cents: Type.Integer({
            description: 'The amount of the credit note item, expressed in cents.',
            examples: [10],
          }),
        }),
        {
          description: "The list of credit note's items.",
          examples: [
            [
              { fee_id: '1a901a90-1a90-1a90-1a90-1a901a901a90', amount_cents: 10 },
              { fee_id: '1a901a90-1a90-1a90-1a90-1a901a901a91', amount_cents: 5 },
            ],
          ],
        },
      ),
    }),
  },
  { ref: 'CreditNoteEstimateInput' },
)

export type CreditNoteEstimateInput = Static<typeof CreditNoteEstimateInputSchema>

export const CreditNoteEstimatedSchema = Type.Object(
  {
    estimated_credit_note: Type.Object({
      lago_invoice_id: Type.String({
        format: 'uuid',
        description: 'Unique identifier assigned to the invoice that the credit note belongs to',
        examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
      }),
      invoice_number: Type.String({
        description: 'The invoice unique number, related to the credit note.',
        examples: ['LAG-1234'],
      }),
      currency: CurrencySchema,
      taxes_amount_cents: Type.Integer({
        description: 'The tax amount of the credit note, expressed in cents.',
        examples: [20],
      }),
      precise_taxes_amount_cents: Type.String({
        description:
          'The precise tax amount of the credit note, expressed in cents with decimal precision.',
        examples: ['20.1'],
      }),
      taxes_rate: Type.Number({
        description: 'The tax rate associated with this specific credit note.',
        examples: [20],
      }),
      sub_total_excluding_taxes_amount_cents: Type.Integer({
        description:
          'The subtotal of the credit note excluding any applicable taxes, expressed in cents.',
        examples: [100],
      }),
      max_creditable_amount_cents: Type.Integer({
        description:
          'The maximum amount that can be credited to the customer balance for the requested items, taxes included, expressed in cents.',
        examples: [100],
      }),
      max_refundable_amount_cents: Type.Integer({
        description:
          'The maximum amount that can be refunded for the requested items, expressed in cents. It is capped by the amount the customer already paid on the invoice, so it is lower than `max_creditable_amount_cents` on an unpaid invoice.',
        examples: [0],
      }),
      max_offsettable_amount_cents: Type.Integer({
        description:
          'The maximum amount that can be deducted from the invoice balance for the requested items, expressed in cents.',
        examples: [0],
      }),
      coupons_adjustment_amount_cents: Type.Integer({
        description: 'The pro-rated amount of the coupons applied to the source invoice.',
        examples: [20],
      }),
      precise_coupons_adjustment_amount_cents: Type.String({
        description:
          'The precise pro-rated amount with decimal precision of the coupons applied to the source invoice.',
        examples: ['20.1'],
      }),
      items: Type.Array(
        Type.Object({
          amount_cents: Type.Integer({
            description: "The credit note's item amount, expressed in cents.",
            examples: [100],
          }),
          lago_fee_id: Type.Union([
            Type.String({
              format: 'uuid',
              description:
                "Unique identifier assigned to the fee within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the fee's record within the Lago system.",
              examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
            }),
            Type.Null(),
          ]),
        }),
        { description: "Array of credit note's items." },
      ),
      applied_taxes: Type.Array(
        Type.Object({
          lago_tax_id: Type.Optional(
            Type.String({
              format: 'uuid',
              description: 'Unique identifier of the tax, created by Lago.',
              examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
            }),
          ),
          tax_name: Type.Optional(
            Type.String({ description: 'Name of the tax.', examples: ['TVA'] }),
          ),
          tax_code: Type.Optional(
            Type.String({
              description: 'Unique code used to identify the tax associated with the API request.',
              examples: ['french_standard_vat'],
            }),
          ),
          tax_rate: Type.Optional(
            Type.Number({ description: 'The percentage rate of the tax', examples: [20] }),
          ),
          tax_description: Type.Optional(
            Type.String({
              description: 'Internal description of the tax',
              examples: ['French standard VAT'],
            }),
          ),
          base_amount_cents: Type.Optional(Type.Integer({ examples: [100] })),
          amount_cents: Type.Optional(
            Type.Integer({ description: 'Amount of the tax', examples: [2000] }),
          ),
          amount_currency: Type.Optional(CurrencySchema),
        }),
      ),
    }),
  },
  { ref: 'CreditNoteEstimated' },
)

export type CreditNoteEstimated = Static<typeof CreditNoteEstimatedSchema>

export const CreditNoteMetadataRequestSchema = Type.Object(
  { metadata: Type.Optional(MetadataInputSchema) },
  { ref: 'CreditNoteMetadataRequest' },
)

export type CreditNoteMetadataRequest = Static<typeof CreditNoteMetadataRequestSchema>

export const CreditNoteMetadataResponseSchema = Type.Object(
  { metadata: MetadataObjectSchema },
  { ref: 'CreditNoteMetadataResponse' },
)

export type CreditNoteMetadataResponse = Static<typeof CreditNoteMetadataResponseSchema>

export const ErrorDetailObjectSchema = Type.Object(
  {
    lago_id: Type.Union([
      Type.String({
        format: 'uuid',
        description:
          "Unique identifier assigned to the error_detail within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the error's record within the Lago system.",
        examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
      }),
      Type.Null(),
    ]),
    error_code: Type.String({
      description:
        'Code that specifies part of the application / connection, where the error originally happened',
      examples: ['tax_error'],
    }),
    details: Type.Record(Type.String(), Type.String(), {
      description:
        'Key value list of more elaborated error detail, where by the key of error_code an external service error details are stored',
      examples: [{ tax_error: 'taxDateTooFarInFuture' }],
    }),
  },
  { ref: 'ErrorDetailObject' },
)

export type ErrorDetailObject = Static<typeof ErrorDetailObjectSchema>

export const CustomerObjectExtendedSchema = Type.Intersect(
  [
    CustomerObjectSchema,
    Type.Object({
      metadata: Type.Optional(Type.Array(CustomerMetadataSchema)),
      taxes: Type.Optional(Type.Array(TaxObjectSchema, { description: 'List of customer taxes' })),
      applicable_invoice_custom_sections: Type.Optional(
        Type.Array(InvoiceCustomSectionObjectSchema, {
          description: "The customer's invoice custom sections used for generating invoices.",
        }),
      ),
      error_details: Type.Optional(
        Type.Array(ErrorDetailObjectSchema, {
          description:
            'List of errors with details that might have been raised while processing background actions for the customer',
        }),
      ),
    }),
  ],
  { ref: 'CustomerObjectExtended' },
)

export type CustomerObjectExtended = Static<typeof CustomerObjectExtendedSchema>

export const CustomersPaginatedSchema = Type.Object(
  { customers: Type.Array(CustomerObjectExtendedSchema), meta: PaginationMetaSchema },
  { ref: 'CustomersPaginated' },
)

export type CustomersPaginated = Static<typeof CustomersPaginatedSchema>

export const CustomerBillingConfigurationInputSchema = Type.Intersect(
  [
    CustomerBillingConfigurationSchema,
    Type.Object(
      {
        provider_customer_id: Type.Optional(
          Type.String({
            description:
              "The customer ID within the payment provider's system. If this field is not provided, Lago has the option to create a new customer record within the payment provider's system on behalf of the customer",
            examples: ['cus_12345'],
          }),
        ),
        sync: Type.Optional(
          Type.Boolean({
            description:
              'Set this field to `true` if you want to create the customer in the payment provider synchronously with the customer creation process in Lago. This option is applicable only when the `provider_customer_id` is `null` and the customer is automatically created in the payment provider through Lago. By default, the value is set to `false`',
            examples: [true],
          }),
        ),
        sync_with_provider: Type.Optional(
          Type.Boolean({
            description:
              "Set this field to `true` if you want to create a customer record in the payment provider's system. This option is applicable only when the `provider_customer_id` is null and the `sync_with_provider` field is set to `true`. By default, the value is set to `false`",
            examples: [true],
          }),
        ),
      },
      {
        description:
          'Configuration specific to the payment provider, utilized for billing the customer. Every field is optional.',
      },
    ),
  ],
  { ref: 'CustomerBillingConfigurationInput' },
)

export type CustomerBillingConfigurationInput = Static<
  typeof CustomerBillingConfigurationInputSchema
>

export const CustomerCreateInputSchema = Type.Object(
  {
    customer: Type.Object({
      external_id: Type.String({
        description: 'The customer external unique identifier (provided by your own application)',
        examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
      }),
      billing_entity_code: Type.Optional(
        Type.Union([
          Type.String({
            description:
              'The unique code of the billing entity to associate with the customer. If not provided, the default billing entity will be used.',
            examples: ['acme_corp'],
          }),
          Type.Null(),
        ]),
      ),
      address_line1: Type.Optional(
        Type.Union([
          Type.String({
            maxLength: 500,
            description: 'The first line of the billing address (500 characters max).',
            examples: ['5230 Penfield Ave'],
          }),
          Type.Null(),
        ]),
      ),
      address_line2: Type.Optional(
        Type.Union([
          Type.String({
            maxLength: 500,
            description: 'The second line of the billing address (500 characters max).',
            examples: [''],
          }),
          Type.Null(),
        ]),
      ),
      city: Type.Optional(
        Type.Union([
          Type.String({
            maxLength: 255,
            description: "The city of the customer's billing address (255 characters max).",
            examples: ['Woodland Hills'],
          }),
          Type.Null(),
        ]),
      ),
      country: Type.Optional(CountryOrNullSchema),
      currency: Type.Optional(CurrencyOrNullSchema),
      email: Type.Optional(
        Type.Union([
          Type.String({
            format: 'email',
            description: 'The email of the customer',
            examples: ['dinesh@piedpiper.example'],
          }),
          Type.Null(),
        ]),
      ),
      legal_name: Type.Optional(
        Type.Union([
          Type.String({
            maxLength: 255,
            description: 'The legal company name of the customer (255 characters max).',
            examples: ['Coleman-Blair'],
          }),
          Type.Null(),
        ]),
      ),
      legal_number: Type.Optional(
        Type.Union([
          Type.String({
            description: 'The legal company number of the customer',
            examples: ['49-008-2965'],
          }),
          Type.Null(),
        ]),
      ),
      logo_url: Type.Optional(
        Type.Union([
          Type.String({
            description: 'The logo URL of the customer',
            examples: ['http://hooli.com/logo.png'],
          }),
          Type.Null(),
        ]),
      ),
      name: Type.Optional(
        Type.Union([
          Type.String({
            maxLength: 255,
            description: 'The full name of the customer (255 characters max).',
            examples: ['Gavin Belson'],
          }),
          Type.Null(),
        ]),
      ),
      firstname: Type.Optional(
        Type.Union([
          Type.String({
            maxLength: 255,
            description: 'First name of the customer (255 characters max).',
            examples: ['Gavin'],
          }),
          Type.Null(),
        ]),
      ),
      lastname: Type.Optional(
        Type.Union([
          Type.String({
            maxLength: 255,
            description: 'Last name of the customer (255 characters max).',
            examples: ['Belson'],
          }),
          Type.Null(),
        ]),
      ),
      account_type: Type.Optional(
        Type.Union([Type.Literal('customer'), Type.Literal('partner')], {
          description:
            'The type of the account. It can have one of the following values:\n- `customer`: the account is a customer, default value.\n- `partner`: the account is a partner.\n\nThis field is only applied when revenue share is enabled on your organization and the customer has no subscription, invoice, add-on, fixed-amount coupon or wallet yet; otherwise it is ignored.',
          examples: ['customer'],
        }),
      ),
      customer_type: Type.Optional(
        Type.Union([
          Type.Union([Type.Literal('company'), Type.Literal('individual')], {
            description:
              'The type of the customer. It can have one of the following values:\n- `company`: the customer is a company.\n- `individual`: the customer is an individual.',
            examples: ['company'],
          }),
          Type.Null(),
        ]),
      ),
      phone: Type.Optional(
        Type.Union([
          Type.String({
            description: 'The phone number of the customer',
            examples: ['1-171-883-3711 x245'],
          }),
          Type.Null(),
        ]),
      ),
      state: Type.Optional(
        Type.Union([
          Type.String({
            maxLength: 255,
            description: "The state of the customer's billing address (255 characters max).",
            examples: ['CA'],
          }),
          Type.Null(),
        ]),
      ),
      tax_codes: Type.Optional(TaxCodesSchema),
      tax_identification_number: Type.Optional(
        Type.Union([
          Type.String({
            maxLength: 255,
            description: 'The tax identification number of the customer (255 characters max).',
            examples: ['EU123456789'],
          }),
          Type.Null(),
        ]),
      ),
      timezone: Type.Optional(TimezoneOrNullSchema),
      url: Type.Optional(
        Type.Union([
          Type.String({
            description: 'The custom website URL of the customer',
            examples: ['http://hooli.com'],
          }),
          Type.Null(),
        ]),
      ),
      zipcode: Type.Optional(
        Type.Union([
          Type.String({
            maxLength: 255,
            description: "The zipcode of the customer's billing address (255 characters max).",
            examples: ['91364'],
          }),
          Type.Null(),
        ]),
      ),
      payment_term: Type.Optional(
        Type.Union([PaymentTermObjectSchema, Type.Null()], {
          description:
            "The structured payment term of the customer. Send `null` to remove the customer's own term, so the term of the billing entity applies.\n\nIt supersedes the legacy `net_payment_term`, which is kept in sync as an alias. Whenever `payment_term` is sent, it wins and `net_payment_term` is ignored, even when `payment_term` is `null`, which clears both.\n\nWhen only `net_payment_term` is sent, the term becomes a `net` term of that many days, and `null` clears both.\n",
        }),
      ),
      net_payment_term: Type.Optional(
        Type.Union([
          Type.Integer({
            minimum: 0,
            maximum: 365,
            description:
              "**Deprecated.** Use `payment_term` instead. The net payment term, expressed in days, specifies the duration within which a customer is expected to remit payment after the invoice is finalized. When `payment_term` is sent in the same request, even as `null`, `payment_term` wins and this field is ignored; see `payment_term` for the full rules. It must be between 0 and 365 days. Send `null` to remove the customer's own term, so the term of the billing entity applies.",
            examples: [30],
            deprecated: true,
          }),
          Type.Null(),
        ]),
      ),
      external_salesforce_id: Type.Optional(
        Type.Union([
          Type.String({
            description: 'The customer ID within the Salesforce system',
            examples: ['0015p00001JQx1QAAT'],
          }),
          Type.Null(),
        ]),
      ),
      finalize_zero_amount_invoice: Type.Optional(
        Type.Union([Type.Literal('inherit'), Type.Literal('skip'), Type.Literal('finalize')], {
          description:
            'Specifies how invoices with a zero total amount should be handled:\n- `inherit`: (Default) Follows the organization-level configuration.\n- `finalize`: Invoices are issued and finalized even if the total amount is zero.\n- `skip`: Invoices with a total amount of zero are not finalized.',
          examples: ['inherit'],
        }),
      ),
      billing_configuration: Type.Optional(CustomerBillingConfigurationInputSchema),
      shipping_address: Type.Optional(
        Type.Intersect(
          [
            AddressSchema,
            Type.Object({
              address_line1: Type.Optional(Type.Any()),
              address_line2: Type.Optional(Type.Any()),
              city: Type.Optional(Type.Any()),
              state: Type.Optional(Type.Any()),
              zipcode: Type.Optional(Type.Any()),
            }),
          ],
          {
            description:
              'The shipping address of the customer. The address lines accept up to 500 characters, the city, state and zipcode up to 255.',
          },
        ),
      ),
      integration_customers: Type.Optional(
        Type.Array(
          Type.Object({
            id: Type.Optional(
              Type.String({
                format: 'uuid',
                description:
                  'A unique identifier for the integration customer object in the Lago application.',
                examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
              }),
            ),
            integration_type: Type.Optional(
              Type.Union(
                [
                  Type.Literal('netsuite'),
                  Type.Literal('anrok'),
                  Type.Literal('avalara'),
                  Type.Literal('xero'),
                  Type.Literal('hubspot'),
                  Type.Literal('salesforce'),
                ],
                {
                  description:
                    'The integration type used for accounting, tax and CRM syncs.\nAccepted values: `netsuite`, `anrok`, `avalara`, `xero`, `hubspot`, `salesforce`.',
                  examples: ['netsuite'],
                },
              ),
            ),
            integration_code: Type.Optional(
              Type.String({
                description: 'Unique code used to identify an integration connection.',
                examples: ['netsuite-eu-1'],
              }),
            ),
            code: Type.Optional(
              Type.String({
                description:
                  'Unique code identifying this integration customer. If it is not provided, the code of the integration connection is used.',
                examples: ['netsuite-eu-1'],
              }),
            ),
            external_customer_id: Type.Optional(
              Type.String({
                description:
                  "The customer ID within the integration's system. If this field is not provided, Lago has the option to create a new customer record within the integration's system on behalf of the customer.",
                examples: ['cus_12345'],
              }),
            ),
            sync_with_provider: Type.Optional(
              Type.Boolean({
                description:
                  "Set this field to `true` if you want to create a customer record in the integration's system. This option is applicable only when the `external_customer_id` is null and the `sync_with_provider` field is set to `true`. By default, the value is set to `false`",
                examples: [true],
              }),
            ),
            subsidiary_id: Type.Optional(
              Type.String({
                description:
                  'This optional field is needed only when working with `netsuite` connection.',
                examples: ['2'],
              }),
            ),
            targeted_object: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'This optional field is needed only when working with `hubspot` connection.',
                  examples: ['contacts'],
                }),
                Type.Null(),
              ]),
            ),
          }),
          {
            description:
              'The integration customers to create or update for this customer. Only one entry per `integration_type` is accepted; sending two entries with the same type returns a `422` error with `invalid_count_per_integration_type` on `integration_customers`.',
          },
        ),
      ),
      metadata: Type.Optional(
        Type.Array(
          Type.Object({
            id: Type.Optional(
              Type.String({
                format: 'uuid',
                description:
                  'Identifier for the metadata object, only required when updating a key-value pair',
                examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
              }),
            ),
            key: Type.String({
              maxLength: 20,
              description:
                'The metadata object key (20 characters max). It must be unique for the customer.',
              examples: ['Purchase Order'],
            }),
            value: Type.String({
              maxLength: 100,
              description: 'The metadata object value (100 characters max).',
              examples: ['123456789'],
            }),
            display_in_invoice: Type.Optional(
              Type.Boolean({
                description:
                  'Determines whether the item or information should be displayed in the invoice. If set to true, the item or information will be included and visible in the generated invoice. If set to false, the item or information will be excluded and not displayed in the invoice.',
                examples: [true],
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
      skip_invoice_custom_sections: Type.Optional(
        Type.Boolean({
          description:
            'Set to `true` to exclude all invoice custom sections from PDF generation for this customer only. False by default',
          examples: [false],
        }),
      ),
      invoice_custom_section_codes: Type.Optional(
        Type.Array(Type.String(), {
          description: 'List of unique codes identifying the invoice custom sections.',
          examples: [['eu_bank_details']],
        }),
      ),
    }),
  },
  { ref: 'CustomerCreateInput' },
)

export type CustomerCreateInput = Static<typeof CustomerCreateInputSchema>

export const CustomerSchema = Type.Object(
  { customer: CustomerObjectExtendedSchema },
  { ref: 'Customer' },
)

export type Customer = Static<typeof CustomerSchema>

export const InvoiceBaseObjectSchema = Type.Object(
  {
    lago_id: Type.String({
      format: 'uuid',
      description:
        "Unique identifier assigned to the invoice within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the invoice's record within the Lago system.",
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    billing_entity_code: Type.String({
      description: 'The unique code of the billing entity the invoice was issued from.',
      examples: ['acme_corp'],
    }),
    sequential_id: Type.Union([
      Type.Integer({
        description:
          "This ID helps in uniquely identifying and organizing the invoices associated with a specific customer. It provides a sequential numbering system specific to the customer, allowing for easy tracking and management of invoices within the customer's context. It is assigned when the invoice is finalized, so it is `null` on draft invoices.",
        examples: [2],
      }),
      Type.Null(),
    ]),
    number: Type.String({
      description:
        'The unique number assigned to the invoice. This number serves as a distinct identifier for the invoice and helps in differentiating it from other invoices in the system.',
      examples: ['LAG-1234-001-002'],
    }),
    purchase_order_number: Type.Union([
      Type.String({
        description:
          'The purchase order number associated with the invoice. It is inherited from the subscription, wallet or wallet transaction the invoice was generated for.',
        examples: ['PO-123'],
      }),
      Type.Null(),
    ]),
    issuing_date: Type.String({
      format: 'date',
      description:
        'The date when the invoice was issued. It is provided in the ISO 8601 date format.',
      examples: ['2022-04-30'],
    }),
    payment_dispute_lost_at: Type.Union([
      Type.String({
        format: 'date-time',
        description:
          'The date when the payment dispute was lost. It is expressed in Coordinated Universal Time (UTC). It is `null` until a dispute is lost on the invoice.',
        examples: ['2022-09-14T16:35:31Z'],
      }),
      Type.Null(),
    ]),
    payment_due_date: Type.Union([
      Type.String({
        format: 'date',
        description: 'The payment due date for the invoice, specified in the ISO 8601 date format.',
        examples: ['2022-04-30'],
      }),
      Type.Null(),
    ]),
    payment_overdue: Type.Boolean({
      description: 'Specifies if the payment is considered as overdue.',
      examples: [true],
    }),
    payment_term: Type.Union([PaymentTermObjectSchema, Type.Null()], {
      description:
        'The payment term applied to the invoice, snapshotted when the invoice was created. A term sent on the one-off invoice create wins. Otherwise it comes from the wallet for a wallet top-up invoice, then from the subscription, the customer and the billing entity, and defaults to `due_on_receipt`. Invoices created before structured payment terms existed report a `net` term derived from their `net_payment_term`.',
    }),
    net_payment_term: Type.Union([
      Type.Integer({
        description:
          '**Deprecated.** Use `payment_term` instead. Legacy alias of `payment_term`, expressed in days. It is the `days` of a `net` term, `0` for a `due_on_receipt` term, and `null` for every other term type.',
        examples: [30],
        deprecated: true,
      }),
      Type.Null(),
    ]),
    invoice_type: Type.Union(
      [
        Type.Literal('subscription'),
        Type.Literal('add_on'),
        Type.Literal('credit'),
        Type.Literal('one_off'),
        Type.Literal('advance_charges'),
        Type.Literal('progressive_billing'),
      ],
      {
        description:
          'The type of invoice issued. Possible values are `subscription`, `add_on`, `credit`, `one_off`, `advance_charges` or `progressive_billing`.',
        examples: ['subscription'],
      },
    ),
    status: Type.Union(
      [
        Type.Literal('draft'),
        Type.Literal('finalized'),
        Type.Literal('voided'),
        Type.Literal('failed'),
        Type.Literal('pending'),
        Type.Literal('deleted'),
      ],
      {
        description:
          "The status of the invoice. It indicates the current state of the invoice and can have following values:\n- `draft`: the invoice is in the draft state, waiting for the end of the grace period to be finalized. During this period, events can still be ingested and added to the invoice.\n- `finalized`: the invoice has been issued and finalized. In this state, events cannot be ingested or added to the invoice anymore.\n- `voided`: the invoice has been issued and subsequently voided. In this state, events cannot be ingested or added to the invoice anymore.\n- `pending`: the invoice remains pending until the taxes are fetched from the external provider.\n- `failed`: during an attempt of finalization of the invoice, an error happened. This invoice will have an array of error_details, explaining, in which part of the system an error happened and how it's possible to fix it. This invoice can't be edited or updated, only retried. This action will discard current error_details and will create new ones if the finalization failed again.\n- `deleted`: the draft invoice has been permanently deleted. This status is only returned by the delete endpoint and its webhook; a deleted invoice is no longer retrievable afterwards.",
        examples: ['finalized'],
      },
    ),
    payment_status: Type.Union(
      [Type.Literal('pending'), Type.Literal('succeeded'), Type.Literal('failed')],
      {
        description:
          'The status of the payment associated with the invoice. It can have one of the following values:\n- `pending`: the payment is pending, waiting for processing by the payment provider, or the invoice has been issued and its payment status has not been updated through the update endpoint.\n- `succeeded`: the payment of the invoice has been successfully processed.\n- `failed`: the payment of the invoice has failed or encountered an error during processing.',
        examples: ['succeeded'],
      },
    ),
    currency: CurrencySchema,
    fees_amount_cents: Type.Integer({
      description:
        'The total sum of fees amount in cents. It calculates the cumulative amount of all the fees associated with the invoice, providing a consolidated value.',
      examples: [100],
    }),
    coupons_amount_cents: Type.Integer({
      description:
        'The total sum of all coupons discounted on the invoice. It calculates the cumulative discount amount applied by coupons, expressed in cents.',
      examples: [10],
    }),
    credit_notes_amount_cents: Type.Integer({
      description:
        'The total sum of all credit notes discounted on the invoice. It calculates the cumulative discount amount applied by credit notes, expressed in cents.',
      examples: [10],
    }),
    sub_total_excluding_taxes_amount_cents: Type.Integer({
      description:
        'Subtotal amount, excluding taxes, expressed in cents.\nThis field depends on the version number. Here are the definitions based on the version:\n- Version 1: is equal to the sum of `fees_amount_cents`, minus `coupons_amount_cents`, and minus `prepaid_credit_amount_cents`.\n- Version 2: is equal to the `fees_amount_cents`.\n- Version 3 & 4: is equal to the `fees_amount_cents`, minus `coupons_amount_cents`.',
      examples: [100],
    }),
    taxes_amount_cents: Type.Integer({
      description: 'The sum of tax amount associated with the invoice, expressed in cents.',
      examples: [20],
    }),
    sub_total_including_taxes_amount_cents: Type.Integer({
      description:
        'Subtotal amount, including taxes, expressed in cents.\nThis field depends on the version number. Here are the definitions based on the version:\n- Version 1: is equal to the `total_amount_cents`.\n- Version 2: is equal to the sum of `fees_amount_cents` and `taxes_amount_cents`.\n- Version 3 & 4: is equal to the sum of `sub_total_excluding_taxes_amount_cents` and `taxes_amount_cents`.',
      examples: [120],
    }),
    prepaid_credit_amount_cents: Type.Integer({
      description:
        'The total sum of all prepaid credits discounted on the invoice. It calculates the cumulative discount amount applied by prepaid credits, expressed in cents.',
      examples: [0],
    }),
    prepaid_granted_credit_amount_cents: Type.Union([
      Type.Integer({
        description:
          'The portion of prepaid credits discounted on the invoice that originated from granted (free) credits, expressed in cents. Only populated for invoices associated with traceable wallets.',
        examples: [0],
      }),
      Type.Null(),
    ]),
    prepaid_purchased_credit_amount_cents: Type.Union([
      Type.Integer({
        description:
          'The portion of prepaid credits discounted on the invoice that originated from purchased (paid) credits, expressed in cents. Only populated for invoices associated with traceable wallets.',
        examples: [0],
      }),
      Type.Null(),
    ]),
    progressive_billing_credit_amount_cents: Type.Integer({
      description:
        'The usage already billed in previous invoices. Only apply to `progressive_billing` and `subscription` invoices.',
      examples: [0],
    }),
    progressive_billing_trigger: Type.Union([
      Type.Union([Type.Literal('usage_threshold'), Type.Literal('wallet_expiration')], {
        description:
          'What triggered the progressive billing invoice. Possible values are `usage_threshold` and `wallet_expiration`. `null` for invoices that are not progressive billing.',
        examples: ['usage_threshold'],
      }),
      Type.Null(),
    ]),
    total_amount_cents: Type.Integer({
      description:
        'The sum of the amount and taxes amount on the invoice, expressed in cents. It calculates the total financial value of the invoice, including both the original amount and any applicable taxes.',
      examples: [100],
    }),
    total_paid_amount_cents: Type.Integer({
      description: 'The amount already paid on the invoice, expressed in cents.',
      examples: [40],
    }),
    total_offsetted_credit_note_amount_cents: Type.Integer({
      description:
        'The amount of the invoice settled by finalized credit notes, expressed in cents.',
      examples: [10],
    }),
    total_due_amount_cents: Type.Integer({
      description:
        'The amount still due on the invoice, expressed in cents. It is equal to `total_amount_cents` minus `total_paid_amount_cents` and `total_offsetted_credit_note_amount_cents`, and is `0` for voided invoices.',
      examples: [50],
    }),
    version_number: Type.Integer({
      description:
        'The version of the invoice calculation rules applied to this invoice. It determines how the subtotals are computed.',
      examples: [3],
    }),
    self_billed: Type.Boolean({
      description:
        'Indicates if the invoice is self-billed. Self-billing is a process where an organization creates the invoice on behalf of the partner. This field specifies whether the invoice is self-billed or not.',
      examples: [false],
    }),
    file_url: Type.Union([
      Type.String({
        format: 'uri',
        description:
          'Contains the URL that provides direct access to the invoice PDF file. You can use this URL to download or view the PDF document of the invoice. It is `null` while no PDF has been generated, which is the case for draft invoices.',
        examples: ['https://getlago.com/invoice/file'],
      }),
      Type.Null(),
    ]),
    xml_url: Type.Union([
      Type.String({
        format: 'uri',
        description:
          'Contains the URL that provides direct access to the e-invoicing XML file. It is `null` while no XML file has been generated for the invoice.',
        examples: ['https://getlago.com/invoice/xml'],
      }),
      Type.Null(),
    ]),
    web_url: Type.Union([
      Type.String({
        format: 'uri',
        description:
          'Contains the URL to the invoice page in the Lago dashboard. It is `null` for invoices that are not visible in the dashboard (for example while still generating). Use it to link users directly to the invoice overview page.',
        examples: [
          'https://app.getlago.com/acme/customer/1a901a90-1a90-1a90-1a90-1a901a901a90/invoice/2b012b01-2b01-2b01-2b01-2b012b012b01/overview',
        ],
      }),
      Type.Null(),
    ]),
    created_at: Type.String({
      format: 'date-time',
      description:
        'The date of the invoice creation, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC). It provides a standardized and internationally recognized timestamp for when the invoice object was created.',
      examples: ['2022-04-29T08:59:51Z'],
    }),
    updated_at: Type.String({
      format: 'date-time',
      description:
        'The date of the invoice update, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC). It provides a standardized and internationally recognized timestamp for when the invoice object was last updated.',
      examples: ['2022-04-29T08:59:51Z'],
    }),
    voided_at: Type.Union([
      Type.String({
        format: 'date-time',
        description:
          'The date when the invoice was voided, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC). It is `null` for invoices that have not been voided.',
        examples: ['2022-04-29T08:59:51Z'],
      }),
      Type.Null(),
    ]),
  },
  { ref: 'InvoiceBaseObject' },
)

export type InvoiceBaseObject = Static<typeof InvoiceBaseObjectSchema>

export const InvoiceMetadataObjectSchema = Type.Object(
  {
    lago_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'Unique identifier assigned to the invoice metadata within the Lago application.',
        examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
      }),
    ),
    key: Type.Optional(
      Type.String({
        description: "Represents the key of the metadata's key-value pair.",
        examples: ['digital_ref_id'],
      }),
    ),
    value: Type.Optional(
      Type.String({
        maxLength: 140,
        description: "Represents the value of the metadata's key-value pair (140 characters max).",
        examples: ['INV-0123456-98765'],
      }),
    ),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date and time when the metadata object was created. It follows the ISO 8601 datetime format and is expressed in Coordinated Universal Time (UTC).',
        examples: ['2022-04-29T08:59:51Z'],
      }),
    ),
  },
  { ref: 'InvoiceMetadataObject' },
)

export type InvoiceMetadataObject = Static<typeof InvoiceMetadataObjectSchema>

export const InvoiceAppliedTaxObjectSchema = BaseAppliedTaxSchema

export type InvoiceAppliedTaxObject = Static<typeof InvoiceAppliedTaxObjectSchema>

export const InvoiceAppliedInvoiceCustomSectionObjectSchema = Type.Object(
  {
    lago_id: Type.String({
      format: 'uuid',
      description:
        'Unique identifier of the applied invoice custom section in the Lago application.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    lago_invoice_id: Type.String({
      format: 'uuid',
      description: 'Unique identifier of the invoice this custom section is applied to.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    code: Type.String({
      description: 'Unique code identifying the invoice custom section.',
      examples: ['eu_bank_details'],
    }),
    details: Type.String({
      description: 'The value shown on the invoice PDF.',
      examples: ['Bank Name: Lago Bank, IBAN: FR7630004000031234567890143'],
    }),
    display_name: Type.String({
      description: 'The name of the invoice custom section displayed on the invoice.',
      examples: ['Bank Details:'],
    }),
    created_at: Type.String({
      format: 'date-time',
      description:
        'The date of the applied invoice custom section creation, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
      examples: ['2023-07-06T14:35:58Z'],
    }),
  },
  { ref: 'InvoiceAppliedInvoiceCustomSectionObject' },
)

export type InvoiceAppliedInvoiceCustomSectionObject = Static<
  typeof InvoiceAppliedInvoiceCustomSectionObjectSchema
>

export const UsageThresholdObjectSchema = Type.Object(
  {
    lago_id: Type.String({
      format: 'uuid',
      description: 'Unique identifier of the usage threshold created by Lago.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    threshold_display_name: Type.Union([
      Type.String({
        description: 'The display name of the usage threshold.',
        examples: ['Threshold 1'],
      }),
      Type.Null(),
    ]),
    amount_cents: Type.Integer({
      description: 'The amount to reach to trigger a `progressive_billing` invoice.',
      examples: [10000],
    }),
    recurring: Type.Boolean({
      description:
        'This field when set to `true` indicates that a `progressive_billing` invoice will be created every time the lifetime usage increases by the specified amount.',
      examples: [true],
    }),
    created_at: Type.String({
      format: 'date-time',
      description:
        'The date and time when the usage threshold was created. It is expressed in UTC format according to the ISO 8601 datetime standard.',
      examples: ['2023-06-27T19:43:42Z'],
    }),
    updated_at: Type.String({
      format: 'date-time',
      description:
        'The date and time when the usage threshold was last updated. It is expressed in UTC format according to the ISO 8601 datetime standard.',
      examples: ['2023-06-27T19:43:42Z'],
    }),
  },
  { ref: 'UsageThresholdObject' },
)

export type UsageThresholdObject = Static<typeof UsageThresholdObjectSchema>

export const AppliedUsageThresholdObjectSchema = Type.Object(
  {
    lifetime_usage_amount_cents: Type.Integer({
      description:
        'The amount of usage in cents that has been accumulated over the lifetime of the subscription.',
      examples: [2000],
    }),
    created_at: Type.String({
      format: 'date-time',
      description:
        'The date and time when the lifetime usage was computed. It is expressed in UTC format according to the ISO 8601 datetime standard.',
      examples: ['2025-03-31T12:31:44Z'],
    }),
    usage_threshold: UsageThresholdObjectSchema,
  },
  { ref: 'AppliedUsageThresholdObject' },
)

export type AppliedUsageThresholdObject = Static<typeof AppliedUsageThresholdObjectSchema>

export const InvoiceObjectSchema = Type.Intersect(
  [
    InvoiceBaseObjectSchema,
    Type.Object({
      customer: Type.Optional(CustomerObjectSchema),
      metadata: Type.Optional(Type.Array(InvoiceMetadataObjectSchema)),
      applied_taxes: Type.Optional(Type.Array(InvoiceAppliedTaxObjectSchema)),
      applied_invoice_custom_sections: Type.Optional(
        Type.Array(InvoiceAppliedInvoiceCustomSectionObjectSchema, {
          description: 'The invoice custom sections applied to this invoice for PDF generation.',
        }),
      ),
      applied_usage_thresholds: Type.Optional(Type.Array(AppliedUsageThresholdObjectSchema)),
    }),
  ],
  { ref: 'InvoiceObject' },
)

export type InvoiceObject = Static<typeof InvoiceObjectSchema>

export const InvoicesPaginatedSchema = Type.Object(
  { invoices: Type.Array(InvoiceObjectSchema), meta: PaginationMetaSchema },
  { ref: 'InvoicesPaginated' },
)

export type InvoicesPaginated = Static<typeof InvoicesPaginatedSchema>

export const PaymentMethodObjectSchema = Type.Object(
  {
    lago_id: Type.String({
      format: 'uuid',
      description: 'The unique identifier of the payment method, created by Lago.',
      examples: ['4cf085a7-c196-4f07-a543-97c50ec6e8b2'],
    }),
    is_default: Type.Boolean({
      description: 'Indicates whether this payment method is the default one for the customer.',
      examples: [true],
    }),
    payment_provider_code: Type.Union([
      Type.String({
        description: 'Code of the payment provider associated with this payment method.',
        examples: ['stripe_prod'],
      }),
      Type.Null(),
    ]),
    payment_provider_name: Type.Union([
      Type.String({
        description: 'Human-readable name of the payment provider.',
        examples: ['Stripe'],
      }),
      Type.Null(),
    ]),
    payment_provider_type: Type.Union([
      Type.Union(
        [
          Type.Literal('adyen'),
          Type.Literal('cashfree'),
          Type.Literal('gocardless'),
          Type.Literal('stripe'),
          Type.Literal('flutterwave'),
          Type.Literal('moneyhash'),
        ],
        {
          description:
            'The type of the payment provider. It is `null` when the payment method is no longer attached to a payment provider.',
          examples: ['stripe'],
        },
      ),
      Type.Null(),
    ]),
    provider_method_id: Type.String({
      description: 'Unique identifier of the payment method within the payment provider.',
      examples: ['pm_1N8ZQX2eZvKYlo2CkL9Y8XYZ'],
    }),
    created_at: Type.String({
      format: 'date-time',
      description: "Timestamp when the payment method was created in Lago's database.",
      examples: ['2025-01-21T00:10:29Z'],
    }),
  },
  { ref: 'PaymentMethodObject' },
)

export type PaymentMethodObject = Static<typeof PaymentMethodObjectSchema>

export const PaymentObjectSchema = Type.Object(
  {
    lago_id: Type.String({
      format: 'uuid',
      description: 'The unique identifier of the payment, created by Lago.',
      examples: ['4cf085a7-c196-4f07-a543-97c50ec6e8b2'],
    }),
    lago_customer_id: Type.String({
      format: 'uuid',
      description: 'Unique identifier of the customer, created by Lago.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    external_customer_id: Type.String({
      description: 'The customer external unique identifier (provided by your own application).',
      examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
    }),
    invoice_ids: Type.Array(
      Type.String({ format: 'uuid', examples: ['486b147a-02a1-4ccf-8603-f3541fc25e7a'] }),
      { description: 'List of invoice IDs associated with the payment.' },
    ),
    invoice_numbers: Type.Array(Type.String({ examples: ['HOO-202D-005-001'] }), {
      description: 'List of invoice numbers associated with the payment.',
    }),
    lago_payable_id: Type.String({
      format: 'uuid',
      description: 'The unique identifier of the paid resource, created by Lago.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    payable_type: Type.Union([Type.Literal('Invoice'), Type.Literal('PaymentRequest')], {
      description: 'The type of the paid resource, associated with the `lago_payable_id`.',
      examples: ['Invoice'],
    }),
    amount_cents: Type.Integer({
      description: 'The amount of the payment in cents.',
      examples: [1099],
    }),
    amount_currency: CurrencySchema,
    status: Type.String({
      description:
        'The status of the payment within the payment provider. It differs from one payment provider to another. It is always `succeeded` for a manual payment.',
      examples: ['Completed'],
    }),
    payment_status: Type.Union([
      Type.Union(
        [
          Type.Literal('succeeded'),
          Type.Literal('failed'),
          Type.Literal('pending'),
          Type.Literal('processing'),
        ],
        {
          description:
            'The payment status, normalized by Lago so that it is the same for every payment provider. It is `null` when Lago has not recorded a normalized status for the payment.',
          examples: ['succeeded'],
        },
      ),
      Type.Null(),
    ]),
    type: Type.Union([Type.Literal('manual'), Type.Literal('provider')], {
      description: 'The type of payment.',
      examples: ['manual'],
    }),
    reference: Type.Union([
      Type.String({
        description:
          'Reference for the payment. Set on manual payments only; it is always `null` for payments collected through a payment provider.',
        examples: ['ref1'],
      }),
      Type.Null(),
    ]),
    payment_provider_code: Type.Union([
      Type.String({
        description:
          'Code of the payment provider. It is `null` for manual payments, which are not attached to a payment provider.',
        examples: ['stripe_prod'],
      }),
      Type.Null(),
    ]),
    payment_provider_type: Type.Union([
      Type.Union(
        [
          Type.Literal('adyen'),
          Type.Literal('cashfree'),
          Type.Literal('gocardless'),
          Type.Literal('stripe'),
          Type.Literal('flutterwave'),
          Type.Literal('moneyhash'),
        ],
        {
          description:
            'The type of payment provider. It is `null` for manual payments, which are not attached to a payment provider.',
          examples: ['stripe'],
        },
      ),
      Type.Null(),
    ]),
    external_payment_id: Type.Union([
      Type.String({
        description: '**Deprecated.** Use `provider_payment_id` instead. It holds the same value.',
        examples: ['pi_5eb0285741bc6ba'],
        deprecated: true,
      }),
      Type.Null(),
    ]),
    provider_payment_id: Type.Union([
      Type.String({
        description:
          'Unique identifier of the payment within the payment provider (if applicable).',
        examples: ['pi_5eb0285741bc6ba'],
      }),
      Type.Null(),
    ]),
    provider_customer_id: Type.Union([
      Type.String({
        description:
          'Unique identifier of the customer within the payment provider. It is `null` for manual payments.',
        examples: ['cus_5eb0285bcf941bc6ba'],
      }),
      Type.Null(),
    ]),
    next_action: Type.Any({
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
    created_at: Type.String({
      format: 'date-time',
      description:
        "Timestamp of the payment in Lago's database, not on the payment provider. On a manual payment recorded with `paid_at`, it holds the `paid_at` value instead of the time the payment was recorded.",
      examples: ['2025-01-21T00:10:29Z'],
    }),
    payment_method: Type.Optional(PaymentMethodObjectSchema),
  },
  { ref: 'PaymentObject' },
)

export type PaymentObject = Static<typeof PaymentObjectSchema>

export const PaymentsPaginatedSchema = Type.Object(
  { payments: Type.Array(PaymentObjectSchema), meta: PaginationMetaSchema },
  { ref: 'PaymentsPaginated' },
)

export type PaymentsPaginated = Static<typeof PaymentsPaginatedSchema>

export const PaymentRequestObjectSchema = Type.Object(
  {
    lago_id: Type.String({
      format: 'uuid',
      description: 'Unique identifier of the payment request, created by Lago.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    email: Type.Union([
      Type.String({
        format: 'email',
        description:
          "The email address used for sending dunning notifications. It defaults to the customer's own email address, and is `null` when the customer has none.",
        examples: ['dinesh@piedpiper.example'],
      }),
      Type.Null(),
    ]),
    amount_cents: Type.Integer({
      description:
        'The amount the payment request collects, expressed in cents. It is the sum of the amounts still due on the invoices it covers, minus the credit notes offset against those invoices.',
      examples: [100],
    }),
    amount_currency: CurrencySchema,
    payment_status: Type.Union(
      [Type.Literal('pending'), Type.Literal('succeeded'), Type.Literal('failed')],
      {
        description:
          'The status of the payment associated with the payment request. It can have one of the following values:\n- `pending`: the payment has not been processed yet. A payment request starts with this status.\n- `succeeded`: the payment of the payment request has been successfully processed.\n- `failed`: the payment of the payment request has failed or encountered an error during processing.',
        examples: ['succeeded'],
      },
    ),
    created_at: Type.String({
      format: 'date-time',
      description:
        'The date and time when the payment request was created. It is expressed in UTC format according to the ISO 8601 datetime standard. This field provides the timestamp for the exact moment when the payment request was initially created.',
      examples: ['2022-04-29T08:59:51Z'],
    }),
    customer: CustomerBaseObjectSchema,
    invoices: Type.Array(InvoiceBaseObjectSchema, {
      description: 'The overdue invoices the payment request collects the payment for.',
    }),
  },
  { ref: 'PaymentRequestObject' },
)

export type PaymentRequestObject = Static<typeof PaymentRequestObjectSchema>

export const PaymentRequestsPaginatedSchema = Type.Object(
  { payment_requests: Type.Array(PaymentRequestObjectSchema), meta: PaginationMetaSchema },
  { ref: 'PaymentRequestsPaginated' },
)

export type PaymentRequestsPaginated = Static<typeof PaymentRequestsPaginatedSchema>

export const AppliedInvoiceCustomSectionObjectSchema = Type.Object(
  {
    lago_id: Type.String({
      format: 'uuid',
      description:
        'Unique identifier of the applied invoice custom section in the Lago application.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    created_at: Type.String({
      format: 'date-time',
      description:
        'The date of the applied invoice custom section creation, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
      examples: ['2023-07-06T14:35:58Z'],
    }),
    invoice_custom_section_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          '**Deprecated.** Unique identifier of the invoice custom section that was applied.',
        examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
        deprecated: true,
      }),
    ),
    invoice_custom_section: InvoiceCustomSectionObjectSchema,
  },
  { ref: 'AppliedInvoiceCustomSectionObject' },
)

export type AppliedInvoiceCustomSectionObject = Static<
  typeof AppliedInvoiceCustomSectionObjectSchema
>

export const PaymentMethodReferenceSchema = Type.Object(
  {
    payment_method_type: Type.Optional(
      Type.Union([Type.Literal('provider'), Type.Literal('manual')], {
        description: 'The type of payment method to use.',
        examples: ['provider'],
      }),
    ),
    payment_method_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'The unique identifier of the payment method (required when using a specific provider payment method).',
        examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
      }),
    ),
  },
  {
    ref: 'PaymentMethodReference',
    description: 'Reference to a specific payment method for processing the payment.',
  },
)

export type PaymentMethodReference = Static<typeof PaymentMethodReferenceSchema>

export const SubscriptionActivationRuleObjectSchema = Type.Object(
  {
    lago_id: Type.String({
      format: 'uuid',
      description:
        'Unique identifier assigned to the activation rule within the Lago application. This ID is exclusively created by Lago.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    type: Type.Literal('payment', {
      description:
        'The type of the activation rule. Only `payment` is currently supported. A `payment` rule gates the subscription activation on a successful payment of the first invoice.',
      examples: ['payment'],
    }),
    timeout_hours: Type.Integer({
      description:
        'The number of hours the subscription stays in the `incomplete` state waiting for the payment to succeed before it is automatically canceled.',
      examples: [48],
    }),
    status: Type.Union(
      [
        Type.Literal('inactive'),
        Type.Literal('pending'),
        Type.Literal('satisfied'),
        Type.Literal('declined'),
        Type.Literal('failed'),
        Type.Literal('expired'),
        Type.Literal('not_applicable'),
      ],
      {
        description:
          'The evaluation status of the activation rule:\n- `inactive`: the rule has not been evaluated yet.\n- `pending`: the rule is applicable and is waiting to be satisfied (e.g. waiting for the payment).\n- `satisfied`: the rule has been satisfied and no longer blocks activation.\n- `declined`: the rule was applicable but was declined.\n- `failed`: the rule could not be satisfied (e.g. the payment failed).\n- `expired`: the rule was not satisfied before its timeout elapsed.\n- `not_applicable`: the rule did not apply to this subscription.',
        examples: ['pending'],
      },
    ),
    expires_at: Type.Union([
      Type.String({
        format: 'date-time',
        description:
          'The date and time when the rule expires, after which an unsatisfied rule causes the subscription to be canceled. Represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC). Null until the rule starts being evaluated.',
        examples: ['2022-08-10T00:00:00Z'],
      }),
      Type.Null(),
    ]),
    created_at: Type.String({
      format: 'date-time',
      description:
        'The creation date of the activation rule, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
      examples: ['2022-08-08T00:00:00Z'],
    }),
    updated_at: Type.String({
      format: 'date-time',
      description:
        'The last update date of the activation rule, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
      examples: ['2022-08-08T00:00:00Z'],
    }),
  },
  { ref: 'SubscriptionActivationRuleObject' },
)

export type SubscriptionActivationRuleObject = Static<typeof SubscriptionActivationRuleObjectSchema>

export const SubscriptionObjectSchema = Type.Object(
  {
    lago_id: Type.String({
      format: 'uuid',
      description:
        "Unique identifier assigned to the subscription within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the subscription's record within the Lago system",
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    external_id: Type.String({
      description:
        'The subscription external unique identifier (provided by your own application).',
      examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
    }),
    lago_customer_id: Type.String({
      format: 'uuid',
      description:
        "Unique identifier assigned to the customer within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the customer's record within the Lago system",
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    external_customer_id: Type.String({
      description: 'The customer external unique identifier (provided by your own application).',
      examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
    }),
    billing_entity_code: Type.Optional(
      Type.String({
        description: 'The code of the billing entity associated with the subscription.',
        examples: ['default'],
      }),
    ),
    billing_time: Type.Union([Type.Literal('calendar'), Type.Literal('anniversary')], {
      description:
        'The billing time for the subscription, which can be set as either `anniversary` or `calendar`. If not explicitly provided, it will default to `calendar`. The billing time determines the timing of recurring billing cycles for the subscription. By specifying `anniversary`, the billing cycle will be based on the specific date the subscription started (billed fully), while `calendar` sets the billing cycle at the first day of the week/month/year (billed with proration).',
      examples: ['anniversary'],
    }),
    name: Type.Union([
      Type.String({
        description:
          "The display name of the subscription on an invoice. This field allows for customization of the subscription's name for billing purposes, especially useful when a single customer has multiple subscriptions using the same plan.",
        examples: ['Repository A'],
      }),
      Type.Null(),
    ]),
    plan_code: Type.String({
      description:
        'The unique code representing the plan to be attached to the customer. This code must correspond to the `code` property of one of the active plans.',
      examples: ['premium'],
    }),
    plan_amount_cents: Type.Integer({
      description:
        'The base cost of the related plan, excluding any applicable taxes, that is billed on a recurring basis.',
      examples: [10000],
    }),
    plan_amount_currency: CurrencySchema,
    status: Type.Union(
      [
        Type.Literal('active'),
        Type.Literal('canceled'),
        Type.Literal('incomplete'),
        Type.Literal('pending'),
        Type.Literal('terminated'),
      ],
      {
        description:
          'The status of the subscription, which can have the following values:\n- `active`: the subscription is currently active and applied to the customer.\n- `canceled`: the subscription has been stopped before its activation. This can occur when two consecutive downgrades have been applied to a customer, when a subscription with a pending status is terminated, or when a payment-gated subscription fails to be paid (or its activation rule expires) before activation. When caused by payment gating, the `cancellation_reason` field is set.\n- `incomplete`: the subscription was created with a payment activation rule and is waiting for the gating payment to succeed before it becomes `active`. It is automatically `canceled` if the payment fails or the activation rule expires.\n- `pending`: a previous subscription has been downgraded, and the current one is awaiting automatic activation at the end of the billing period.\n- `terminated`: the subscription is no longer active.',
        examples: ['active'],
      },
    ),
    created_at: Type.String({
      format: 'date-time',
      description:
        'The creation date of the subscription, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC). This date provides a timestamp indicating when the subscription was initially created.',
      examples: ['2022-08-08T00:00:00Z'],
    }),
    canceled_at: Type.Union([
      Type.String({
        format: 'date-time',
        description:
          'The cancellation date of the subscription. This field is not null when the subscription is `canceled`. This date should be provided in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
        examples: ['2022-09-14T16:35:31Z'],
      }),
      Type.Null(),
    ]),
    started_at: Type.Union([
      Type.String({
        format: 'date-time',
        description:
          'The effective start date of the subscription. This field can be null if the subscription is `pending` or `canceled`. This date should be provided in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
        examples: ['2022-08-08T00:00:00Z'],
      }),
      Type.Null(),
    ]),
    ending_at: Type.Union([
      Type.String({
        format: 'date-time',
        description:
          'The effective end date of the subscription. If this field is set to null, the subscription will automatically renew. This date should be provided in ISO 8601 datetime format, and use Coordinated Universal Time (UTC).',
        examples: ['2022-10-08T00:00:00Z'],
      }),
      Type.Null(),
    ]),
    subscription_at: Type.String({
      format: 'date-time',
      description:
        'The anniversary date and time of the initial subscription. This date serves as the basis for billing subscriptions with `anniversary` billing time. The `anniversary_date` should be provided in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
      examples: ['2022-08-08T00:00:00Z'],
    }),
    terminated_at: Type.Union([
      Type.String({
        format: 'date-time',
        description:
          'The termination date of the subscription. This field is not null when the subscription is `terminated`. This date should be provided in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC)',
        examples: ['2022-09-14T16:35:31Z'],
      }),
      Type.Null(),
    ]),
    previous_plan_code: Type.Union([
      Type.String({
        description: 'The code identifying the previous plan associated with this subscription.',
        examples: [null],
      }),
      Type.Null(),
    ]),
    next_plan_code: Type.Union([
      Type.String({
        description: 'The code identifying the next plan in the case of a downgrade.',
        examples: [null],
      }),
      Type.Null(),
    ]),
    downgrade_plan_date: Type.Union([
      Type.String({
        format: 'date',
        description:
          'The date when the plan will be downgraded, represented in ISO 8601 date format.',
        examples: ['2022-04-30'],
      }),
      Type.Null(),
    ]),
    trial_ended_at: Type.Union([
      Type.String({
        format: 'date-time',
        description: 'The date when the free trial is ended, represented in ISO 8601 date format.',
        examples: ['2022-08-08T00:00:00Z'],
      }),
      Type.Null(),
    ]),
    current_billing_period_started_at: Type.Union([
      Type.String({
        format: 'date-time',
        description:
          'The date and time when the current billing period started, represented in ISO 8601 date format.',
        examples: ['2022-08-08T00:00:00Z'],
      }),
      Type.Null(),
    ]),
    current_billing_period_ending_at: Type.Union([
      Type.String({
        format: 'date-time',
        description:
          'The date and time when the current billing period ends, represented in ISO 8601 date format.',
        examples: ['2022-09-08T00:00:00Z'],
      }),
      Type.Null(),
    ]),
    on_termination_credit_note: Type.Union([
      Type.Union(
        [
          Type.Literal('credit'),
          Type.Literal('refund'),
          Type.Literal('offset'),
          Type.Literal('skip'),
        ],
        {
          description:
            'When a pay-in-advance subscription is terminated before the end of its billing period, we generate a credit note for the unused subscription time by default.\nThis field allows you to control the behavior of the credit note generation:\n\n- `credit`: A credit note is generated for the unused subscription time. The unused amount is credited back to the customer.\n- `refund`: A credit note is generated for the unused subscription time. If the invoice is paid or partially paid, the unused paid amount is refunded; any unpaid unused amount is credited back to the customer.\n- `offset`: A credit note is generated for the unused subscription time. If the invoice is paid or partially paid, the unused paid amount is refunded; any unpaid unused amount is applied to the invoice reducing its amount due.\n- `skip`: No credit note is generated for the unused subscription time.\n\n_Note: This field is only applicable to pay-in-advance plans and will be `null` for pay-in-arrears plans._\n',
          examples: ['credit'],
        },
      ),
      Type.Null(),
    ]),
    on_termination_invoice: Type.Optional(
      Type.Union([Type.Literal('generate'), Type.Literal('skip')], {
        description:
          'When a subscription is terminated before the end of its billing period, we generate an invoice for the unbilled usage.\nThis field allows you to control the behavior of the invoice generation:\n\n- `generate`: An invoice is generated for the unbilled usage.\n- `skip`: No invoice is generated for the unbilled usage.\n',
        examples: ['generate'],
        default: 'generate',
      }),
    ),
    applied_invoice_custom_sections: Type.Optional(
      Type.Array(AppliedInvoiceCustomSectionObjectSchema, {
        description:
          'The invoice custom sections applied to invoices generated by this subscription. Only returned when creating, retrieving, updating or terminating a subscription, not when listing subscriptions and not in subscription webhooks.',
      }),
    ),
    payment_method: PaymentMethodReferenceSchema,
    consolidate_invoice: Type.Optional(
      Type.Boolean({
        description:
          "Controls whether this subscription is eligible to be grouped with other subscriptions of the same customer on a consolidated recurring invoice.\n\n- `true` (default): the subscription is included in the customer's standard invoice grouping (by billing entity, currency and payment method).\n- `false`: the subscription is excluded from consolidation and always billed on its own dedicated invoice, regardless of other grouping criteria.\n",
        examples: [true],
        default: true,
      }),
    ),
    progressive_billing_disabled: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether progressive billing is switched off for this subscription, regardless of any usage thresholds defined on the plan (including thresholds inherited from a parent plan when the subscription runs on a plan override).\n\nWhen `true`, no progressive billing invoice is issued for this subscription.\n',
        examples: [false],
        default: false,
      }),
    ),
    cancellation_reason: Type.Union([
      Type.Union(
        [Type.Literal('payment_failed'), Type.Literal('timeout'), Type.Literal('manual')],
        {
          description:
            'The reason a payment-gated subscription was canceled while still `incomplete`. Null unless the subscription was canceled before activation.\n\n- `payment_failed`: the gating payment failed.\n- `timeout`: the activation rule expired before the payment succeeded.\n- `manual`: the incomplete subscription was canceled on demand, via a terminate request with `status=incomplete`.\n',
          examples: ['payment_failed'],
        },
      ),
      Type.Null(),
    ]),
    activated_at: Type.Union([
      Type.String({
        format: 'date-time',
        description:
          'The date and time when a payment-gated subscription was activated (i.e. moved from `incomplete` to `active` once the gating payment succeeded), represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC). Null while the subscription is still `incomplete`.\n',
        examples: ['2022-08-08T00:00:00Z'],
      }),
      Type.Null(),
    ]),
    activation_rules: Type.Array(SubscriptionActivationRuleObjectSchema, {
      description:
        'The activation rules attached to the subscription. A payment activation rule gates activation on a successful first payment, keeping the subscription in the `incomplete` state until the payment succeeds or the rule expires.\n',
    }),
    purchase_order_number: Type.Union([
      Type.String({
        description:
          'The purchase order number associated with the subscription. It will be added to invoices generated for this subscription.',
        examples: ['PO-123'],
      }),
      Type.Null(),
    ]),
    payment_term: Type.Union([PaymentTermObjectSchema, Type.Null()], {
      description:
        'The structured payment term of the subscription. It is `null` when the subscription has no term of its own, in which case the term of the customer, then of the billing entity, applies to its invoices.',
    }),
  },
  { ref: 'SubscriptionObject' },
)

export type SubscriptionObject = Static<typeof SubscriptionObjectSchema>

export const SubscriptionsPaginatedSchema = Type.Object(
  { subscriptions: Type.Array(SubscriptionObjectSchema), meta: PaginationMetaSchema },
  { ref: 'SubscriptionsPaginated' },
)

export type SubscriptionsPaginated = Static<typeof SubscriptionsPaginatedSchema>

export const WalletFeeTypeEnumSchema = Type.Union(
  [
    Type.Literal('charge'),
    Type.Literal('subscription'),
    Type.Literal('commitment'),
    Type.Literal('fixed_charge'),
    Type.Literal('credit'),
  ],
  {
    ref: 'WalletFeeTypeEnum',
    description:
      'Fee type to which a wallet can be restricted. It can be any of the following values:\n  - `charge`\n  - `subscription`\n  - `commitment`\n  - `fixed_charge`\n  - `credit`\n',
  },
)

export type WalletFeeTypeEnum = Static<typeof WalletFeeTypeEnumSchema>

export const WalletRecurringTransactionRuleSchema = Type.Object(
  {
    lago_id: Type.String({
      format: 'uuid',
      description:
        'A unique identifier for the recurring transaction rule in the Lago application. Can be used to update a recurring transaction rule.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    trigger: Type.Union([Type.Literal('interval'), Type.Literal('threshold')], {
      description: 'The trigger. Possible values are `interval` or `threshold`.',
      examples: ['interval'],
    }),
    method: Type.Union([Type.Literal('fixed'), Type.Literal('target')], {
      description: 'The method used for recurring top-up. Possible values are `fixed` or `target`.',
      examples: ['target'],
    }),
    interval: Type.Union([
      Type.Union(
        [
          Type.Literal('weekly'),
          Type.Literal('monthly'),
          Type.Literal('quarterly'),
          Type.Literal('semiannual'),
          Type.Literal('yearly'),
        ],
        {
          description:
            'The interval used for recurring top-up. It represents the frequency at which automatic top-up occurs. The interval can be one of the following values: `weekly`, `monthly`, `quarterly`, `semiannual` or `yearly`. It is `null` when the trigger is `threshold` and no interval was set.',
          examples: ['monthly'],
        },
      ),
      Type.Null(),
    ]),
    status: Type.Union([Type.Literal('active'), Type.Literal('terminated')], {
      description:
        'The status of the recurring transaction rule. Possible values are `active` or `terminated`.',
      examples: ['active'],
    }),
    threshold_credits: Type.String({
      pattern: '^[0-9]+.?[0-9]*$',
      description:
        'The threshold for recurring top-ups is the value at which an automatic top-up is triggered. For example, if this threshold is set at 10 credits, an automatic top-up will occur whenever the wallet balance falls to or below 10 credits. Required only when trigger is set to `threshold`.',
      examples: ['20.0'],
    }),
    paid_credits: Type.String({
      pattern: '^[0-9]+.?[0-9]*$',
      description: 'The number of paid credits. Required only if there is no granted credits.',
      examples: ['20.0'],
    }),
    granted_credits: Type.String({
      pattern: '^[0-9]+.?[0-9]*$',
      description: 'The number of free granted credits. Required only if there is no paid credits.',
      examples: ['10.0'],
    }),
    grants_target_top_up: Type.Union([
      Type.Boolean({
        description:
          'Applies only to `target` rules. When `true`, the recurring top-up grants free credits to reach the target ongoing balance instead of creating a paid top-up (and bypasses the paid top-up minimum). When `false`, the gap is filled with a paid top-up. `null` for `fixed` rules. Defaults to `false` for target rules when omitted.',
        examples: [false],
      }),
      Type.Null(),
    ]),
    started_at: Type.Union([
      Type.String({
        format: 'date-time',
        description:
          'The effective start date for recurring top-ups. This date should be provided in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
        examples: ['2022-08-08T00:00:00Z'],
      }),
      Type.Null(),
    ]),
    target_ongoing_balance: Type.Union([
      Type.String({
        pattern: '^[0-9]+.?[0-9]*$',
        description:
          'The target ongoing balance is the value set for the ongoing balance to be reached by the automatic top-up. Required only when trigger is set to `target`.',
        examples: ['200.0'],
      }),
      Type.Null(),
    ]),
    created_at: Type.String({
      format: 'date-time',
      description:
        'The date of the recurring transaction rule creation, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
      examples: ['2022-04-29T08:59:51Z'],
    }),
    expiration_at: Type.Union([
      Type.String({
        format: 'date-time',
        description:
          'The expiration date and time for this specific recurring transaction rule. It follows the ISO 8601 datetime format and is expressed in Coordinated Universal Time (UTC).',
        examples: ['2023-09-30T23:59:59Z'],
      }),
      Type.Null(),
    ]),
    invoice_requires_successful_payment: Type.Boolean({
      description:
        'A boolean setting that, when set to true, delays issuing an invoice for a wallet top-up until a successful payment is made; if false, the invoice is issued immediately upon wallet top-up, regardless of the payment status. Default value of false.',
      examples: [false],
    }),
    transaction_metadata: Type.Array(
      Type.Object({
        key: Type.Optional(
          Type.String({ description: 'The unique identifier for the attribute.' }),
        ),
        value: Type.Optional(Type.String({ description: 'The value associated with the key.' })),
      }),
      {
        description:
          'This field allows you to store a list of key-value pairs containing additional information or custom attributes. These key-value pairs will populate the metadata of the wallet transactions triggered by this rule.',
        examples: [
          [
            { key: 'example_key', value: 'example_value' },
            { key: 'another_key', value: 'another_value' },
          ],
        ],
      },
    ),
    transaction_name: Type.Union([
      Type.String({
        description:
          'The name of the wallet transactions triggered by this rule. It will appear on the invoice as the label for the fee. If not set, the label on the invoice will fallback to either `Prepaid credits - {{wallet_name}}` if the wallet name is set, or `Prepaid credits`.',
        examples: ["Tokens for models 'high-fidelity-boost'"],
      }),
      Type.Null(),
    ]),
    ignore_paid_top_up_limits: Type.Boolean({
      description:
        'When true, this rule can top up the wallet with transactions that exceed the paid top-up limits. Defaults to false.',
      examples: [false],
    }),
    applied_invoice_custom_sections: Type.Array(AppliedInvoiceCustomSectionObjectSchema, {
      description:
        'The invoice custom sections applied to invoices generated by this recurring transaction rule.',
    }),
    payment_method: PaymentMethodReferenceSchema,
    purchase_order_number: Type.Union([
      Type.String({
        description:
          "The purchase order number associated with this recurring transaction rule. It will be added to invoices generated for the resulting wallet top-ups. If not set, falls back to the wallet's `purchase_order_number`.",
        examples: ['PO-123'],
      }),
      Type.Null(),
    ]),
  },
  {
    ref: 'WalletRecurringTransactionRule',
    description: 'Object that represents rule for wallet recurring transactions.',
  },
)

export type WalletRecurringTransactionRule = Static<typeof WalletRecurringTransactionRuleSchema>

export const WalletObjectSchema = Type.Object(
  {
    lago_id: Type.String({
      format: 'uuid',
      description:
        "Unique identifier assigned to the wallet within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the wallet's record within the Lago system.",
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    lago_customer_id: Type.String({
      format: 'uuid',
      description:
        "Unique identifier assigned to the customer within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the customer's record within the Lago system.",
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    external_customer_id: Type.String({
      description: 'The customer external unique identifier (provided by your own application)',
      examples: ['hooli_1234'],
    }),
    billing_entity_code: Type.String({
      description: 'The code of the billing entity associated with the wallet.',
      examples: ['default'],
    }),
    status: Type.Union([Type.Literal('active'), Type.Literal('terminated')], {
      description: 'The status of the wallet. Possible values are `active` or `terminated`.',
      examples: ['active'],
    }),
    currency: CurrencySchema,
    name: Type.Union([
      Type.String({ description: 'The name of the wallet.', examples: ['Prepaid'] }),
      Type.Null(),
    ]),
    code: Type.Union([
      Type.String({ description: 'The code of the wallet.', examples: ['prepaid'] }),
      Type.Null(),
    ]),
    priority: Type.Integer({
      minimum: 1,
      maximum: 50,
      description:
        'Wallet priority for ordering when a customer has multiple wallets. Allowed values: 1-50, where 1 is highest priority and 50 is lowest. Defaults to 50. Wallets with the same priority are applied by expiration date, soonest first, with wallets without an expiration date last, then by creation date, oldest first.',
      examples: [50],
    }),
    rate_amount: Type.String({
      pattern: '^[0-9]+.?[0-9]*$',
      description:
        'The rate of conversion between credits and the amount in the specified currency. It indicates the ratio or factor used to convert credits into the corresponding monetary value in the currency of the transaction.',
      examples: ['1.5'],
    }),
    credits_balance: Type.String({
      pattern: '^[0-9]+.?[0-9]*$',
      description:
        'The current wallet balance expressed in credits. This reflects the available balance after all transactions are settled.',
      examples: ['28.0'],
    }),
    balance_cents: Type.Integer({
      description:
        'The current wallet balance expressed in cents. This reflects the available balance after all transactions are settled.',
      examples: [1000],
    }),
    consumed_credits: Type.String({
      pattern: '^[0-9]+.?[0-9]*$',
      description: 'The number of consumed credits.',
      examples: ['2.0'],
    }),
    created_at: Type.String({
      format: 'date-time',
      description:
        'The date of the wallet creation, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
      examples: ['2022-04-29T08:59:51Z'],
    }),
    expiration_at: Type.Union([
      Type.String({
        format: 'date-time',
        description:
          'The date and time that determines when the wallet will expire. It follows the ISO 8601 datetime format and is expressed in Coordinated Universal Time (UTC).',
        examples: [null],
      }),
      Type.Null(),
    ]),
    last_balance_sync_at: Type.Union([
      Type.String({
        format: 'date-time',
        description:
          'The date and time of the last balance top-up. It follows the ISO 8601 datetime format and is expressed in Coordinated Universal Time (UTC).',
        examples: ['2022-04-29T08:59:51Z'],
      }),
      Type.Null(),
    ]),
    last_consumed_credit_at: Type.Union([
      Type.String({
        format: 'date-time',
        description:
          'The date and time of the last credits consumption. It follows the ISO 8601 datetime format and is expressed in Coordinated Universal Time (UTC).',
        examples: ['2022-04-29T08:59:51Z'],
      }),
      Type.Null(),
    ]),
    terminated_at: Type.Union([
      Type.String({
        format: 'date-time',
        description:
          'The date of termination of the wallet. It follows the ISO 8601 datetime format and is expressed in Coordinated Universal Time (UTC).',
        examples: ['2022-09-14T16:35:31Z'],
      }),
      Type.Null(),
    ]),
    invoice_requires_successful_payment: Type.Boolean({
      description:
        'A boolean setting that, when set to true, delays issuing an invoice for a wallet top-up until a successful payment is made; if false, the invoice is issued immediately upon wallet top-up, regardless of the payment status. Default value of false.',
      examples: [false],
    }),
    invoice_usage_on_expiration: Type.Optional(
      Type.Boolean({
        description:
          'Whether the wallet is set to issue a progressive billing invoice for the subscription usage when it expires. The invoice is only issued while the feature is available to the organization (premium license and feature enabled). The invoice covers usage from the start of the current billing period until `expiration_at` and is paid first with the remaining credits of this wallet, before the wallet is terminated. The invoice is issued even when the wallet has no credits left or cannot pay its fees. What the wallet does not cover is paid by the other wallets of the customer or is due. Until its expiration invoices are settled (for example while their taxes are computed), the wallet stays active and only pays them. Remaining usage is billed by the regular period invoice, which deducts this invoice. Only present when `true`.',
        examples: [true],
      }),
    ),
    applies_to: Type.Optional(
      Type.Object(
        {
          fee_types: Type.Optional(
            Type.Array(WalletFeeTypeEnumSchema, {
              description:
                "An array of fee types to which the wallet is applicable. By specifying the fee types in this field, you can restrict the wallet's usage to specific fee types only.",
              examples: [['charge']],
            }),
          ),
          billable_metric_codes: Type.Optional(
            Type.Array(Type.String(), {
              description:
                "An array of billable metric codes to which the wallet is applicable. By specifying the billable metric codes in this field, you can restrict the wallet's usage to specific metrics only.",
              examples: [['bm1']],
            }),
          ),
        },
        {
          description:
            'Limitations that restrict where the wallet credits apply. They can be set on fee types, on billable metrics, or on both.',
        },
      ),
    ),
    recurring_transaction_rules: Type.Optional(
      Type.Array(WalletRecurringTransactionRuleSchema, {
        description:
          'List of recurring transaction rules. Only one recurring rule is allowed per wallet. Only the rules that are currently active are returned, so a rule that was terminated or that has passed its `expiration_at` is left out.',
      }),
    ),
    ongoing_balance_cents: Type.Integer({
      description:
        'The ongoing wallet balance expressed in cents. This represents the `balance_cents` minus the `ongoing_usage_balance_cents`, showing the real time balance after accounting for current usage including taxes.',
      examples: [800],
    }),
    ongoing_usage_balance_cents: Type.Integer({
      description:
        'The ongoing usage balance of the wallet, expressed in cents. This reflects all current usage and draft invoices including taxes.',
      examples: [200],
    }),
    credits_ongoing_balance: Type.String({
      pattern: '^[0-9]+.?[0-9]*$',
      description:
        'The ongoing wallet balance expressed in credits. This represents the `credits_balance` minus the `credits_ongoing_usage_balance`, showing the real time balance after accounting for current usage including taxes.',
      examples: ['8.0'],
    }),
    credits_ongoing_usage_balance: Type.String({
      pattern: '^[0-9]+.?[0-9]*$',
      description:
        'The ongoing usage balance of the wallet, expressed in credits. This reflects all current usage and draft invoices including taxes.',
      examples: ['2.0'],
    }),
    paid_top_up_min_amount_cents: Type.Union([
      Type.Integer({
        description: 'The minimum amount, in cents, of a single paid top-up transaction.',
        examples: [100],
      }),
      Type.Null(),
    ]),
    paid_top_up_max_amount_cents: Type.Union([
      Type.Integer({
        description: 'The maximum amount, in cents, of a single paid top-up transaction.',
        examples: [1000],
      }),
      Type.Null(),
    ]),
    applied_invoice_custom_sections: Type.Optional(
      Type.Array(AppliedInvoiceCustomSectionObjectSchema, {
        description: 'The invoice custom sections applied to invoices generated by this wallet.',
      }),
    ),
    payment_method: PaymentMethodReferenceSchema,
    purchase_order_number: Type.Union([
      Type.String({
        description:
          'The purchase order number associated with the wallet. It will be added to invoices generated for wallet top-ups, unless a more specific purchase order number is set on the wallet transaction or recurring transaction rule that triggered the top-up.',
        examples: ['PO-123'],
      }),
      Type.Null(),
    ]),
    payment_term: Type.Union([PaymentTermObjectSchema, Type.Null()], {
      description:
        'The structured payment term applied to the invoices generated for wallet top-ups. It is `null` when the wallet has no term of its own, in which case the term of the customer, then of the billing entity, applies.',
    }),
    metadata: Type.Optional(MetadataObjectSchema),
  },
  { ref: 'WalletObject' },
)

export type WalletObject = Static<typeof WalletObjectSchema>

export const WalletsPaginatedSchema = Type.Object(
  { wallets: Type.Array(WalletObjectSchema), meta: PaginationMetaSchema },
  { ref: 'WalletsPaginated' },
)

export type WalletsPaginated = Static<typeof WalletsPaginatedSchema>

export const InvoiceCustomSectionInputSchema = Type.Object(
  {
    skip_invoice_custom_sections: Type.Optional(
      Type.Boolean({
        description:
          'Set to `true` to exclude all invoice custom sections from PDF generation for invoices related to this resource. When `true`, `invoice_custom_section_codes` is ignored.',
        examples: [false],
      }),
    ),
    invoice_custom_section_codes: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of unique codes identifying the invoice custom sections to apply. These override the default invoice custom sections configured at the customer or billing entity level.',
        examples: [['eu_bank_details']],
      }),
    ),
  },
  {
    ref: 'InvoiceCustomSectionInput',
    description:
      'Configuration for invoice custom sections to apply to invoices generated by this resource.',
  },
)

export type InvoiceCustomSectionInput = Static<typeof InvoiceCustomSectionInputSchema>

export const WalletBaseInputSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the wallet.', examples: ['Prepaid'] }),
        Type.Null(),
      ]),
    ),
    code: Type.Optional(
      Type.Union([
        Type.String({ description: 'The code of the wallet.', examples: ['prepaid'] }),
        Type.Null(),
      ]),
    ),
    priority: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 50,
        description:
          'Wallet priority for ordering when a customer has multiple wallets. Allowed values: 1-50, where 1 is highest priority and 50 is lowest. Defaults to 50. Wallets with the same priority are applied by expiration date, soonest first, with wallets without an expiration date last, then by creation date, oldest first.',
        examples: [50],
      }),
    ),
    rate_amount: Type.Optional(
      Type.String({
        pattern: '^[0-9]+.?[0-9]*$',
        description:
          'The rate of conversion between credits and the amount in the specified currency. It indicates the ratio or factor used to convert credits into the corresponding monetary value in the currency of the transaction.',
        examples: ['1.5'],
      }),
    ),
    currency: Type.Optional(CurrencySchema),
    paid_credits: Type.Optional(
      Type.Union([
        Type.String({
          pattern: '^[0-9]+.?[0-9]*$',
          description: 'The number of paid credits. Required only if there is no granted credits.',
          examples: ['20.0'],
        }),
        Type.Null(),
      ]),
    ),
    granted_credits: Type.Optional(
      Type.Union([
        Type.String({
          pattern: '^[0-9]+.?[0-9]*$',
          description:
            'The number of free granted credits. Required only if there is no paid credits.',
          examples: ['10.0'],
        }),
        Type.Null(),
      ]),
    ),
    billing_entity_code: Type.Optional(
      Type.String({
        description:
          "The code of the billing entity associated with the wallet. If not provided, the customer's billing entity is used.",
        examples: ['default'],
      }),
    ),
    expiration_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'The date and time that determines when the wallet will expire. It follows the ISO 8601 datetime format and is expressed in Coordinated Universal Time (UTC).',
          examples: ['2022-07-07T23:59:59Z'],
        }),
        Type.Null(),
      ]),
    ),
    invoice_requires_successful_payment: Type.Optional(
      Type.Boolean({
        description:
          'A boolean setting that, when set to true, delays issuing an invoice for a wallet top-up until a successful payment is made; if false, the invoice is issued immediately upon wallet top-up, regardless of the payment status. Default value of false.',
        examples: [false],
      }),
    ),
    invoice_usage_on_expiration: Type.Optional(
      Type.Boolean({
        description:
          'Whether to issue a progressive billing invoice for the subscription usage when the wallet expires. The invoice covers usage from the start of the current billing period until `expiration_at` and is paid first with the remaining credits of this wallet, before the wallet is terminated. The invoice is issued even when the wallet has no credits left or cannot pay its fees. What the wallet does not cover is paid by the other wallets of the customer or is due. Until its expiration invoices are settled (for example while their taxes are computed), the wallet stays active and only pays them. Remaining usage is billed by the regular period invoice, which deducts this invoice. Setting it to `true` requires a premium license and the feature to be enabled for your organization, otherwise the request returns a `403` with code `feature_unavailable`. Default value of false.',
        examples: [false],
      }),
    ),
    transaction_metadata: Type.Optional(
      Type.Union([
        Type.Array(
          Type.Object({
            key: Type.Optional(
              Type.String({ description: 'The unique identifier for the attribute.' }),
            ),
            value: Type.Optional(
              Type.String({ description: 'The corresponding value for the key.' }),
            ),
          }),
          {
            description:
              'This optional field allows you to store a list of key-value pairs that provide additional information or custom attributes. These key-value pairs will be included in the metadata of wallet transactions generated during the wallet creation process.',
            examples: [
              [
                { key: 'example_key', value: 'example_value' },
                { key: 'another_key', value: 'another_value' },
              ],
            ],
          },
        ),
        Type.Null(),
      ]),
    ),
    transaction_name: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The name of the wallet transactions triggered when creating the wallet. It will appear on the invoice as the label for the fee. If not set, the label on the invoice will fallback to either `Prepaid credits - {{wallet_name}}` if the wallet name is set, or `Prepaid credits`.',
          examples: ["Tokens for models 'high-fidelity-boost'"],
        }),
        Type.Null(),
      ]),
    ),
    transaction_priority: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 50,
        description:
          'The priority of the wallet transactions triggered when creating the wallet. It drives the order in which credits are consumed. Allowed values: 1-50, where 1 is highest priority and 50 is lowest. Defaults to 50.',
        examples: [50],
      }),
    ),
    purchase_order_number: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The purchase order number associated with the wallet. It will be added to invoices generated for wallet top-ups, unless a more specific purchase order number is set on the wallet transaction or recurring transaction rule that triggered the top-up.',
          examples: ['PO-123'],
        }),
        Type.Null(),
      ]),
    ),
    payment_term: Type.Optional(
      Type.Union([PaymentTermObjectSchema, Type.Null()], {
        description:
          'The structured payment term applied to the invoices generated for wallet top-ups. When not sent or `null`, the term of the customer, then of the billing entity, applies.',
      }),
    ),
    applies_to: Type.Optional(
      Type.Union([
        Type.Object(
          {
            fee_types: Type.Optional(
              Type.Union([
                Type.Array(WalletFeeTypeEnumSchema, {
                  description:
                    "An array of fee types to which the wallet is applicable. By specifying the fee types in this field, you can restrict the wallet's usage to specific fee types only.",
                  examples: [['charge']],
                }),
                Type.Null(),
              ]),
            ),
            billable_metric_codes: Type.Optional(
              Type.Union([
                Type.Array(Type.String(), {
                  description:
                    "An array of billable metric codes to which the wallet is applicable. By specifying the billable metric codes in this field, you can restrict the wallet's usage to specific metrics only.",
                  examples: [[]],
                }),
                Type.Null(),
              ]),
            ),
          },
          {
            description:
              'Limitations that restrict where the wallet credits apply. They can be set on fee types, on billable metrics, or on both.',
          },
        ),
        Type.Null(),
      ]),
    ),
    paid_top_up_min_amount_cents: Type.Optional(
      Type.Union([
        Type.Integer({
          description: 'The minimum amount, in cents, of a single paid top-up transaction.',
          examples: [100],
        }),
        Type.Null(),
      ]),
    ),
    paid_top_up_max_amount_cents: Type.Optional(
      Type.Union([
        Type.Integer({
          description: 'The maximum amount, in cents, of a single paid top-up transaction.',
          examples: [1000],
        }),
        Type.Null(),
      ]),
    ),
    ignore_paid_top_up_limits_on_creation: Type.Optional(
      Type.Union([
        Type.Boolean({
          description: 'If set to true, the wallet will ignore paid top-up limits on creation.',
          examples: [false],
        }),
        Type.Null(),
      ]),
    ),
    invoice_custom_section: Type.Optional(InvoiceCustomSectionInputSchema),
    recurring_transaction_rules: Type.Optional(
      Type.Union([
        Type.Array(
          Type.Object(
            {
              paid_credits: Type.Optional(
                Type.Union([
                  Type.String({
                    pattern: '^[0-9]+.?[0-9]*$',
                    description: 'The number of paid credits used for recurring top-up.',
                    examples: ['20.0'],
                  }),
                  Type.Null(),
                ]),
              ),
              granted_credits: Type.Optional(
                Type.Union([
                  Type.String({
                    pattern: '^[0-9]+.?[0-9]*$',
                    description: 'The number of free granted credits used for recurring top-up.',
                    examples: ['10.0'],
                  }),
                  Type.Null(),
                ]),
              ),
              grants_target_top_up: Type.Optional(
                Type.Union([
                  Type.Boolean({
                    description:
                      'Applies only to `target` rules. When `true`, the recurring top-up grants free credits to reach the target ongoing balance instead of creating a paid top-up (and bypasses the paid top-up minimum). When `false`, the gap is filled with a paid top-up. `null` for `fixed` rules. Defaults to `false` for target rules when omitted.',
                    examples: [false],
                  }),
                  Type.Null(),
                ]),
              ),
              method: Type.Optional(
                Type.Union([Type.Literal('fixed'), Type.Literal('target')], {
                  description:
                    'The method used for recurring top-up. Possible values are `fixed` or `target`.',
                  examples: ['target'],
                }),
              ),
              trigger: Type.Union([Type.Literal('interval'), Type.Literal('threshold')], {
                description: 'The trigger. Possible values are `interval` or `threshold`.',
                examples: ['interval'],
              }),
              interval: Type.Optional(
                Type.Union(
                  [
                    Type.Literal('weekly'),
                    Type.Literal('monthly'),
                    Type.Literal('quarterly'),
                    Type.Literal('semiannual'),
                    Type.Literal('yearly'),
                  ],
                  {
                    description:
                      'The interval used for recurring top-up. It represents the frequency at which automatic top-up occurs. The interval can be one of the following values: `weekly`, `monthly`, `quarterly`, `semiannual` or `yearly`. Required only when trigger is `interval`.',
                    examples: ['monthly'],
                  },
                ),
              ),
              started_at: Type.Optional(
                Type.Union([
                  Type.String({
                    format: 'date-time',
                    description:
                      'The effective start date for recurring top-ups. This date should be provided in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
                    examples: ['2022-08-08T00:00:00Z'],
                  }),
                  Type.Null(),
                ]),
              ),
              expiration_at: Type.Optional(
                Type.Union([
                  Type.String({
                    format: 'date-time',
                    description:
                      'The expiration date and time for this specific recurring transaction rule. It follows the ISO 8601 datetime format and is expressed in Coordinated Universal Time (UTC).',
                    examples: ['2023-09-30T23:59:59Z'],
                  }),
                  Type.Null(),
                ]),
              ),
              threshold_credits: Type.Optional(
                Type.String({
                  pattern: '^[0-9]+.?[0-9]*$',
                  description:
                    'The threshold for recurring top-ups is the value at which an automatic top-up is triggered. For example, if this threshold is set at 10 credits, an automatic top-up will occur whenever the wallet balance falls to or below 10 credits. Required only when trigger is set to `threshold`.',
                  examples: ['20.0'],
                }),
              ),
              target_ongoing_balance: Type.Optional(
                Type.String({
                  pattern: '^[0-9]+.?[0-9]*$',
                  description:
                    'The target ongoing balance is the value set for the ongoing balance to be reached by the automatic top-up. Required only when trigger is set to `target`.',
                  examples: ['200.0'],
                }),
              ),
              invoice_requires_successful_payment: Type.Optional(
                Type.Boolean({
                  description:
                    'A boolean setting that, when set to true, delays issuing an invoice for a wallet top-up until a successful payment is made; if false, the invoice is issued immediately upon wallet top-up, regardless of the payment status. Default value of false.',
                  examples: [false],
                }),
              ),
              transaction_metadata: Type.Optional(
                Type.Array(
                  Type.Object({
                    key: Type.Optional(
                      Type.String({ description: 'The unique identifier for the attribute.' }),
                    ),
                    value: Type.Optional(
                      Type.String({ description: 'The value associated with the key.' }),
                    ),
                  }),
                  {
                    description:
                      'This optional field allows you to store a list of key-value pairs containing additional information or custom attributes. These key-value pairs will populate the metadata of the wallet transactions triggered by this rule.',
                    examples: [
                      [
                        { key: 'example_key', value: 'example_value' },
                        { key: 'another_key', value: 'another_value' },
                      ],
                    ],
                  },
                ),
              ),
              transaction_name: Type.Optional(
                Type.Union([
                  Type.String({
                    description:
                      'The name of the wallet transactions triggered by this rule. It will appear on the invoice as the label for the fee. If not set, the label on the invoice will fallback to either `Prepaid credits - {{wallet_name}}` if the wallet name is set, or `Prepaid credits`.',
                    examples: ["Tokens for models 'high-fidelity-boost'"],
                  }),
                  Type.Null(),
                ]),
              ),
              purchase_order_number: Type.Optional(
                Type.Union([
                  Type.String({
                    description:
                      "The purchase order number associated with this recurring transaction rule. It will be added to invoices generated for the resulting wallet top-ups. If not set, falls back to the wallet's `purchase_order_number`.",
                    examples: ['PO-123'],
                  }),
                  Type.Null(),
                ]),
              ),
              ignore_paid_top_up_limits: Type.Optional(
                Type.Boolean({
                  description:
                    'When true, this rule can top up the wallet with transactions that exceed the paid top-up limits. Defaults to false.',
                  examples: [false],
                }),
              ),
              invoice_custom_section: Type.Optional(InvoiceCustomSectionInputSchema),
              payment_method: Type.Optional(PaymentMethodReferenceSchema),
            },
            { description: 'Object that represents rule for wallet recurring transactions.' },
          ),
          {
            description:
              'List of recurring transaction rules. Only one recurring rule is allowed per wallet. This is a premium feature, the rules are ignored without a premium license.',
          },
        ),
        Type.Null(),
      ]),
    ),
    payment_method: Type.Optional(PaymentMethodReferenceSchema),
    metadata: Type.Optional(MetadataInputSchema),
  },
  {
    ref: 'WalletBaseInput',
    description:
      'The wallet properties shared by the two wallet creation endpoints. The organization-wide endpoint adds `external_customer_id`, while the customer-scoped one takes the customer from the path.',
  },
)

export type WalletBaseInput = Static<typeof WalletBaseInputSchema>

export const CustomerWalletCreateInputSchema = Type.Object(
  { wallet: WalletBaseInputSchema },
  { ref: 'CustomerWalletCreateInput' },
)

export type CustomerWalletCreateInput = Static<typeof CustomerWalletCreateInputSchema>

export const WalletSchema = Type.Object({ wallet: WalletObjectSchema }, { ref: 'Wallet' })

export type Wallet = Static<typeof WalletSchema>

export const WalletUpdateInputSchema = Type.Object(
  {
    wallet: Type.Object({
      name: Type.Optional(
        Type.Union([
          Type.String({ description: 'The name of the wallet.', examples: ['new_name'] }),
          Type.Null(),
        ]),
      ),
      code: Type.Optional(
        Type.Union([
          Type.String({ description: 'The code of the wallet.', examples: ['prepaid'] }),
          Type.Null(),
        ]),
      ),
      priority: Type.Optional(
        Type.Integer({
          minimum: 1,
          maximum: 50,
          description:
            'Wallet priority for ordering when a customer has multiple wallets. Allowed values: 1-50, where 1 is highest priority and 50 is lowest. Defaults to 50. Wallets with the same priority are applied by expiration date, soonest first, with wallets without an expiration date last, then by creation date, oldest first.',
          examples: [50],
        }),
      ),
      expiration_at: Type.Optional(
        Type.Union([
          Type.String({
            format: 'date-time',
            description:
              'The date and time that determines when the wallet will expire. It follows the ISO 8601 datetime format and is expressed in Coordinated Universal Time (UTC). From the moment the usage of an expired wallet is invoiced on its expiration until the wallet is terminated, any update that includes `expiration_at` returns a `422` with code `expiration_already_invoiced`, even when the date is unchanged.',
            examples: ['2022-07-07T23:59:59Z'],
          }),
          Type.Null(),
        ]),
      ),
      invoice_requires_successful_payment: Type.Optional(
        Type.Boolean({
          description:
            'A boolean setting that, when set to true, delays issuing an invoice for a wallet top-up until a successful payment is made; if false, the invoice is issued immediately upon wallet top-up, regardless of the payment status. Default value of false.',
          examples: [false],
        }),
      ),
      invoice_usage_on_expiration: Type.Optional(
        Type.Boolean({
          description:
            'Whether to issue a progressive billing invoice for the subscription usage when the wallet expires. The invoice covers usage from the start of the current billing period until `expiration_at` and is paid first with the remaining credits of this wallet, before the wallet is terminated. The invoice is issued even when the wallet has no credits left or cannot pay its fees. What the wallet does not cover is paid by the other wallets of the customer or is due. Until its expiration invoices are settled (for example while their taxes are computed), the wallet stays active and only pays them. Remaining usage is billed by the regular period invoice, which deducts this invoice. Setting it to `true` requires a premium license and the feature to be enabled for your organization, otherwise the request returns a `403` with code `feature_unavailable`. When omitted, the current value is kept.',
          examples: [false],
        }),
      ),
      paid_top_up_min_amount_cents: Type.Optional(
        Type.Union([
          Type.Integer({
            description: 'The minimum amount, in cents, of a single paid top-up transaction.',
            examples: [100],
          }),
          Type.Null(),
        ]),
      ),
      paid_top_up_max_amount_cents: Type.Optional(
        Type.Union([
          Type.Integer({
            description: 'The maximum amount, in cents, of a single paid top-up transaction.',
            examples: [1000],
          }),
          Type.Null(),
        ]),
      ),
      billing_entity_code: Type.Optional(
        Type.String({
          description: 'The code of the billing entity associated with the wallet.',
          examples: ['default'],
        }),
      ),
      purchase_order_number: Type.Optional(
        Type.Union([
          Type.String({
            description:
              'The purchase order number associated with the wallet. It will be added to invoices generated for wallet top-ups, unless a more specific purchase order number is set on the wallet transaction or recurring transaction rule that triggered the top-up.',
            examples: ['PO-123'],
          }),
          Type.Null(),
        ]),
      ),
      payment_term: Type.Optional(
        Type.Union([PaymentTermObjectSchema, Type.Null()], {
          description:
            'The structured payment term applied to the invoices generated for wallet top-ups. Send `null` to remove it, so the term of the customer, then of the billing entity, applies.',
        }),
      ),
      invoice_custom_section: Type.Optional(InvoiceCustomSectionInputSchema),
      recurring_transaction_rules: Type.Optional(
        Type.Array(
          Type.Object(
            {
              lago_id: Type.Optional(
                Type.String({
                  format: 'uuid',
                  description:
                    'A unique identifier for the recurring transaction rule in the Lago application. Can be used to update a recurring transaction rule.',
                  examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
                }),
              ),
              trigger: Type.Union([Type.Literal('interval'), Type.Literal('threshold')], {
                description: 'The trigger. Possible values are `interval` or `threshold`.',
                examples: ['interval'],
              }),
              method: Type.Optional(
                Type.Union([Type.Literal('fixed'), Type.Literal('target')], {
                  description:
                    'The method used for recurring top-up. Possible values are `fixed` or `target`.',
                  examples: ['target'],
                }),
              ),
              interval: Type.Optional(
                Type.Union(
                  [
                    Type.Literal('weekly'),
                    Type.Literal('monthly'),
                    Type.Literal('quarterly'),
                    Type.Literal('semiannual'),
                    Type.Literal('yearly'),
                  ],
                  {
                    description:
                      'The interval used for recurring top-up. It represents the frequency at which automatic top-up occurs. The interval can be one of the following values: `weekly`, `monthly`, `quarterly`, `semiannual` or `yearly`. Required only when trigger is set to `interval`.',
                    examples: ['monthly'],
                  },
                ),
              ),
              threshold_credits: Type.Optional(
                Type.String({
                  pattern: '^[0-9]+.?[0-9]*$',
                  description:
                    'The threshold for recurring top-ups is the value at which an automatic top-up is triggered. For example, if this threshold is set at 10 credits, an automatic top-up will occur whenever the wallet balance falls to or below 10 credits. Required only when trigger is set to `threshold`.',
                  examples: ['20.0'],
                }),
              ),
              paid_credits: Type.Optional(
                Type.Union([
                  Type.String({
                    pattern: '^[0-9]+.?[0-9]*$',
                    description:
                      'The number of paid credits. Required only if there is no granted credits.',
                    examples: ['20.0'],
                  }),
                  Type.Null(),
                ]),
              ),
              granted_credits: Type.Optional(
                Type.Union([
                  Type.String({
                    pattern: '^[0-9]+.?[0-9]*$',
                    description:
                      'The number of free granted credits. Required only if there is no paid credits.',
                    examples: ['10.0'],
                  }),
                  Type.Null(),
                ]),
              ),
              grants_target_top_up: Type.Optional(
                Type.Union([
                  Type.Boolean({
                    description:
                      'Applies only to `target` rules. When `true`, the recurring top-up grants free credits to reach the target ongoing balance instead of creating a paid top-up (and bypasses the paid top-up minimum). When `false`, the gap is filled with a paid top-up. `null` for `fixed` rules. Defaults to `false` for target rules when omitted.',
                    examples: [false],
                  }),
                  Type.Null(),
                ]),
              ),
              started_at: Type.Optional(
                Type.Union([
                  Type.String({
                    format: 'date-time',
                    description:
                      'The effective start date for recurring top-ups. This date should be provided in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
                    examples: ['2022-08-08T00:00:00Z'],
                  }),
                  Type.Null(),
                ]),
              ),
              expiration_at: Type.Optional(
                Type.Union([
                  Type.String({
                    format: 'date-time',
                    description:
                      'The expiration date and time for this specific recurring transaction rule. It follows the ISO 8601 datetime format and is expressed in Coordinated Universal Time (UTC).',
                    examples: ['2023-09-30T23:59:59Z'],
                  }),
                  Type.Null(),
                ]),
              ),
              target_ongoing_balance: Type.Optional(
                Type.String({
                  pattern: '^[0-9]+.?[0-9]*$',
                  description:
                    'The target ongoing balance is the value set for the ongoing balance to be reached by the automatic top-up. Required only when trigger is set to `target`.',
                  examples: ['200.0'],
                }),
              ),
              invoice_requires_successful_payment: Type.Optional(
                Type.Boolean({
                  description:
                    'A boolean setting that, when set to true, delays issuing an invoice for a wallet top-up until a successful payment is made; if false, the invoice is issued immediately upon wallet top-up, regardless of the payment status. Default value of false.',
                  examples: [false],
                }),
              ),
              transaction_metadata: Type.Optional(
                Type.Array(
                  Type.Object({
                    key: Type.Optional(
                      Type.String({ description: 'The unique identifier for the attribute.' }),
                    ),
                    value: Type.Optional(
                      Type.String({ description: 'The value associated with the key.' }),
                    ),
                  }),
                  {
                    description:
                      'This optional field allows you to store a list of key-value pairs containing additional information or custom attributes. These key-value pairs will populate the metadata of the wallet transactions triggered by this rule.',
                    examples: [
                      [
                        { key: 'example_key', value: 'example_value' },
                        { key: 'another_key', value: 'another_value' },
                      ],
                    ],
                  },
                ),
              ),
              transaction_name: Type.Optional(
                Type.Union([
                  Type.String({
                    description:
                      'The name of the wallet transactions triggered by this rule. It will appear on the invoice as the label for the fee. If not set, the label on the invoice will fallback to either `Prepaid credits - {{wallet_name}}` if the wallet name is set, or `Prepaid credits`.',
                    examples: ["Tokens for models 'high-fidelity-boost'"],
                  }),
                  Type.Null(),
                ]),
              ),
              purchase_order_number: Type.Optional(
                Type.Union([
                  Type.String({
                    description:
                      "The purchase order number associated with this recurring transaction rule. It will be added to invoices generated for the resulting wallet top-ups. If not set, falls back to the wallet's `purchase_order_number`.",
                    examples: ['PO-123'],
                  }),
                  Type.Null(),
                ]),
              ),
              ignore_paid_top_up_limits: Type.Optional(
                Type.Boolean({
                  description:
                    'When true, this rule can top up the wallet with transactions that exceed the paid top-up limits. Defaults to false.',
                  examples: [false],
                }),
              ),
              invoice_custom_section: Type.Optional(InvoiceCustomSectionInputSchema),
              payment_method: Type.Optional(PaymentMethodReferenceSchema),
            },
            { description: 'Object that represents rule for wallet recurring transactions.' },
          ),
          {
            description:
              'List of recurring transaction rules. Only one recurring rule is allowed per wallet. This is a premium feature, the rules are ignored without a premium license.',
          },
        ),
      ),
      payment_method: Type.Optional(PaymentMethodReferenceSchema),
      applies_to: Type.Optional(
        Type.Union([
          Type.Object(
            {
              fee_types: Type.Optional(
                Type.Union([
                  Type.Array(WalletFeeTypeEnumSchema, {
                    description:
                      "An array of fee types to which the wallet is applicable. By specifying the fee types in this field, you can restrict the wallet's usage to specific fee types only.",
                    examples: [['charge']],
                  }),
                  Type.Null(),
                ]),
              ),
              billable_metric_codes: Type.Optional(
                Type.Union([
                  Type.Array(Type.String(), {
                    description:
                      "An array of billable metric codes to which the wallet is applicable. By specifying the billable metric codes in this field, you can restrict the wallet's usage to specific metrics only.",
                    examples: [[]],
                  }),
                  Type.Null(),
                ]),
              ),
            },
            {
              description:
                'Limitations that restrict where the wallet credits apply. They can be set on fee types, on billable metrics, or on both.',
            },
          ),
          Type.Null(),
        ]),
      ),
      metadata: Type.Optional(MetadataInputSchema),
    }),
  },
  { ref: 'WalletUpdateInput' },
)

export type WalletUpdateInput = Static<typeof WalletUpdateInputSchema>

export const WalletMetadataResponseSchema = Type.Object(
  { metadata: MetadataObjectSchema },
  { ref: 'WalletMetadataResponse' },
)

export type WalletMetadataResponse = Static<typeof WalletMetadataResponseSchema>

export const AlertThresholdBaseObjectSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Code identifying the threshold inside the alert. You set it when you create or update the alert.',
          examples: ['warn'],
        }),
        Type.Null(),
      ]),
    ),
    notify_on: Type.Optional(
      Type.Array(Type.Union([Type.Literal('triggered'), Type.Literal('resolved')]), {
        description:
          'The transitions this threshold notifies on. `triggered` is always part of the list, and a request that leaves it out returns a `422` error with `triggered_is_mandatory` on `thresholds:notify_on`. Opting in to `resolved` additionally sends an `alert.resolved` webhook when the value returns past the threshold, and requires the threshold to carry a code that is unique within the alert. Not available on recurring thresholds.',
        examples: [['triggered', 'resolved']],
        default: ['triggered'],
      }),
    ),
    recurring: Type.Optional(
      Type.Boolean({
        description:
          'This field when set to `true` indicates that the alert will be retriggered when this threshold is reached after the last non-recurring threshold. Only one recurring threshold per alert allowed.',
        examples: [false],
        default: false,
      }),
    ),
  },
  { ref: 'AlertThresholdBaseObject' },
)

export type AlertThresholdBaseObject = Static<typeof AlertThresholdBaseObjectSchema>

export const AlertThresholdObjectSchema = Type.Intersect(
  [
    AlertThresholdBaseObjectSchema,
    Type.Object({
      value: Type.String({
        pattern: '^-?[0-9]+(\\.[0-9]+)?$',
        description:
          'A value that should trigger this alert, formatted as a BigDecimal.\n\nThe unit depends on the alert type: `billable_metric_current_usage_units` and `billable_metric_lifetime_usage_units` are expressed in units, `wallet_credits_balance` and `wallet_credits_ongoing_balance` in credits, and all other types in cents.',
        examples: ['99.0'],
      }),
      code: Type.Unknown(),
      recurring: Type.Unknown(),
      notify_on: Type.Unknown(),
    }),
  ],
  { ref: 'AlertThresholdObject' },
)

export type AlertThresholdObject = Static<typeof AlertThresholdObjectSchema>

export const WalletAlertObjectSchema = Type.Object(
  {
    lago_id: Type.String({
      format: 'uuid',
      description: 'Unique identifier of the alert, created by Lago.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    lago_organization_id: Type.String({
      format: 'uuid',
      description: 'Unique identifier of the organization, created by Lago.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    external_subscription_id: Type.Null({
      description:
        'Always null. An alert returned by the wallet endpoints is never attached to a subscription.',
    }),
    lago_wallet_id: Type.String({
      format: 'uuid',
      description: 'Unique identifier of the wallet, created by Lago.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    wallet_code: Type.String({
      description: 'The wallet external unique identifier (provided by your own application).',
      examples: ['wallet_code'],
    }),
    billable_metric: Type.Null({
      description: 'Always null. A wallet alert is never based on a billable metric.',
    }),
    alert_type: Type.Union(
      [
        Type.Literal('wallet_balance_amount'),
        Type.Literal('wallet_credits_balance'),
        Type.Literal('wallet_ongoing_balance_amount'),
        Type.Literal('wallet_credits_ongoing_balance'),
      ],
      { description: 'The type of alert.', examples: ['wallet_balance_amount'] },
    ),
    code: Type.String({
      description: 'Unique code used to identify the alert.',
      examples: ['wallet_balance_alert'],
    }),
    name: Type.Union([
      Type.String({ description: 'The name of the alert.', examples: ['Wallet Balance Alert'] }),
      Type.Null(),
    ]),
    direction: Type.Union([Type.Literal('increasing'), Type.Literal('decreasing')], {
      description:
        'Indicates whether the alert is triggered when the monitored metric goes above or below the threshold. Lago sets it from the alert type and you cannot change it. A wallet alert is always `decreasing`.',
      examples: ['decreasing'],
    }),
    previous_value: Type.String({
      description:
        'When the system checked if this alert should be triggered, this value was retrieved and checked against the thresholds. Returned as a string formatted as a BigDecimal.',
      examples: ['1000.0'],
    }),
    last_processed_at: Type.Union([
      Type.String({
        format: 'date-time',
        description:
          "The date and time in UTC (ISO 8601) when the system checked if this alert should be triggered. Null until it's processed for the first time.",
        examples: ['2025-05-19T10:04:21Z'],
      }),
      Type.Null(),
    ]),
    thresholds: Type.Array(AlertThresholdObjectSchema, {
      description: 'Array of thresholds associated with the alert.',
    }),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date and time in UTC (ISO 8601) when the alert was created.',
      examples: ['2025-03-20T10:00:00Z'],
    }),
  },
  { ref: 'WalletAlertObject' },
)

export type WalletAlertObject = Static<typeof WalletAlertObjectSchema>

export const WalletAlertsSchema = Type.Object(
  { alerts: Type.Array(WalletAlertObjectSchema), meta: Type.Optional(PaginationMetaSchema) },
  { ref: 'WalletAlerts' },
)

export type WalletAlerts = Static<typeof WalletAlertsSchema>

export const AlertThresholdInputSchema = Type.Intersect(
  [
    AlertThresholdBaseObjectSchema,
    Type.Object({
      value: Type.Union([Type.Number(), Type.String()], {
        description:
          'A value that should trigger this alert. This can be a number or a string formatted as a BigDecimal.\n\nThe unit depends on the alert type: `billable_metric_current_usage_units` and `billable_metric_lifetime_usage_units` are expressed in units, `wallet_credits_balance` and `wallet_credits_ongoing_balance` in credits, and all other types in cents.',
        examples: [99],
      }),
    }),
  ],
  { ref: 'AlertThresholdInput' },
)

export type AlertThresholdInput = Static<typeof AlertThresholdInputSchema>

export const AlertBaseInputSchema = Type.Object(
  {
    code: Type.Optional(
      Type.String({
        description: 'Unique code used to identify the alert.',
        examples: ['storage_threshold_alert'],
      }),
    ),
    name: Type.Optional(
      Type.Union([
        Type.String({ description: 'The name of the alert.', examples: ['Storage Usage Alert'] }),
        Type.Null(),
      ]),
    ),
    thresholds: Type.Optional(
      Type.Array(AlertThresholdInputSchema, {
        maxItems: 20,
        description:
          'Array of thresholds associated with the alert. An alert accepts at most 20 thresholds, and a larger array returns a `422` error with `too_many_thresholds` on `thresholds`. Two thresholds cannot share the same value and the same `recurring` flag. The value of a recurring threshold must be positive.',
      }),
    ),
  },
  { ref: 'AlertBaseInput' },
)

export type AlertBaseInput = Static<typeof AlertBaseInputSchema>

export const WalletAlertCreateInputSchema = Type.Object(
  {
    alert: Type.Intersect([
      AlertBaseInputSchema,
      Type.Object({
        alert_type: Type.Union(
          [
            Type.Literal('wallet_balance_amount'),
            Type.Literal('wallet_credits_balance'),
            Type.Literal('wallet_ongoing_balance_amount'),
            Type.Literal('wallet_credits_ongoing_balance'),
          ],
          { description: 'The type of alert.', examples: ['wallet_balance_amount'] },
        ),
        code: Type.String({
          description: 'Unique code used to identify the alert.',
          examples: ['wallet_balance_alert'],
        }),
        name: Type.Optional(
          Type.Union([
            Type.String({
              description: 'The name of the alert.',
              examples: ['Wallet Balance Alert'],
            }),
            Type.Null(),
          ]),
        ),
        thresholds: Type.Unknown(),
      }),
    ]),
  },
  { ref: 'WalletAlertCreateInput' },
)

export type WalletAlertCreateInput = Static<typeof WalletAlertCreateInputSchema>

export const WalletAlertBatchCreateInputSchema = Type.Object(
  {
    alerts: Type.Array(
      Type.Intersect([
        AlertBaseInputSchema,
        Type.Object({
          alert_type: Type.Union(
            [
              Type.Literal('wallet_balance_amount'),
              Type.Literal('wallet_credits_balance'),
              Type.Literal('wallet_ongoing_balance_amount'),
              Type.Literal('wallet_credits_ongoing_balance'),
            ],
            { description: 'The type of alert.', examples: ['wallet_balance_amount'] },
          ),
          code: Type.String({
            description: 'Unique code used to identify the alert.',
            examples: ['wallet_balance_alert'],
          }),
          name: Type.Optional(
            Type.Union([
              Type.String({
                description: 'The name of the alert.',
                examples: ['Wallet Balance Alert'],
              }),
              Type.Null(),
            ]),
          ),
          thresholds: Type.Unknown(),
        }),
      ]),
      {
        description:
          'Array of alerts to create. All alerts are created atomically - if any fail validation, none are created.',
      },
    ),
  },
  { ref: 'WalletAlertBatchCreateInput' },
)

export type WalletAlertBatchCreateInput = Static<typeof WalletAlertBatchCreateInputSchema>

export const WalletAlertSchema = Type.Object(
  { alert: WalletAlertObjectSchema },
  { ref: 'WalletAlert' },
)

export type WalletAlert = Static<typeof WalletAlertSchema>

export const WalletAlertUpdateInputSchema = Type.Object(
  {
    alert: Type.Intersect([
      AlertBaseInputSchema,
      Type.Object({
        code: Type.Optional(
          Type.String({
            description: 'Unique code used to identify the alert.',
            examples: ['wallet_balance_alert'],
          }),
        ),
        name: Type.Optional(
          Type.Union([
            Type.String({
              description: 'The name of the alert.',
              examples: ['Wallet Balance Alert'],
            }),
            Type.Null(),
          ]),
        ),
      }),
    ]),
  },
  { ref: 'WalletAlertUpdateInput' },
)

export type WalletAlertUpdateInput = Static<typeof WalletAlertUpdateInputSchema>

export const UsagePricingUnitDetailsObjectSchema = Type.Union([
  Type.Object(
    {
      amount_cents: Type.Integer({
        description: 'The amount in cents in the pricing unit.',
        examples: [200],
      }),
      short_name: Type.String({
        description: 'The short name of the pricing unit.',
        examples: ['CR'],
      }),
      conversion_rate: Type.String({
        description: "The conversion rate from pricing units to the plan's currency.",
        examples: ['0.5'],
      }),
    },
    {
      ref: 'UsagePricingUnitDetailsObject',
      description: 'Details about the pricing unit used for charge usage.',
    },
  ),
  Type.Null(),
])

export type UsagePricingUnitDetailsObject = Static<typeof UsagePricingUnitDetailsObjectSchema>

export const ChargeModelEnumSchema = Type.Union(
  [
    Type.Literal('dynamic'),
    Type.Literal('graduated'),
    Type.Literal('graduated_percentage'),
    Type.Literal('package'),
    Type.Literal('percentage'),
    Type.Literal('standard'),
    Type.Literal('volume'),
  ],
  {
    ref: 'ChargeModelEnum',
    description:
      'Specifies the pricing model used for the calculation of the final fee. It can be any of the following values:\n  - [`dynamic`](https://docs.getlago.com/guide/plans/charges/charge-models/dynamic)\n  - [`graduated_percentage`](https://docs.getlago.com/guide/plans/charges/charge-models/graduated-percentage)\n  - [`graduated`](https://docs.getlago.com/guide/plans/charges/charge-models/graduated)\n  - [`package`](https://docs.getlago.com/guide/plans/charges/charge-models/package)\n  - [`percentage`](https://docs.getlago.com/guide/plans/charges/charge-models/percentage)\n  - [`standard`](https://docs.getlago.com/guide/plans/charges/charge-models/standard)\n  - [`volume`](https://docs.getlago.com/guide/plans/charges/charge-models/volume)\n',
  },
)

export type ChargeModelEnum = Static<typeof ChargeModelEnumSchema>

export const CustomerChargeFiltersUsageObjectSchema = Type.Array(
  Type.Object({
    units: Type.String({
      pattern: '^[0-9]+.?[0-9]*$',
      description:
        'The number of units consumed for a specific charge filter related to a charge item.',
      examples: ['0.9'],
    }),
    total_aggregated_units: Type.String({
      pattern: '^[0-9]+.?[0-9]*$',
      description:
        'The total number of units consumed by the customer for a specific charge item, aggregated across all usage events.',
      examples: ['1.0'],
    }),
    amount_cents: Type.Integer({
      description:
        'The amount in cents, tax excluded, consumed for a specific charge filter related to a charge item.',
      examples: [1000],
    }),
    events_count: Type.Integer({
      description:
        'The quantity of usage events that have been recorded for a particular charge filter during the specified time period. These events may also be referred to as the number of transactions in some contexts.',
      examples: [10],
    }),
    invoice_display_name: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Specifies the name that will be displayed on an invoice. It is `null` for the entry that holds the usage recorded outside of any charge filter.',
          examples: ['AWS eu-east-1'],
        }),
        Type.Null(),
      ]),
    ),
    pricing_unit_details: Type.Optional(UsagePricingUnitDetailsObjectSchema),
    values: Type.Union([
      Type.Record(Type.String(), Type.Array(Type.String()), {
        description:
          'List of filter values applied to the usage. It is `null` for the entry that holds the usage recorded outside of any charge filter.',
        examples: [{ region: ['us-east-1'] }],
      }),
      Type.Null(),
    ]),
    presentation_breakdowns: Type.Optional(PresentationBreakdownsObjectSchema),
  }),
  {
    ref: 'CustomerChargeFiltersUsageObject',
    description: 'Array of filter objects, representing multiple dimensions for a charge item.',
  },
)

export type CustomerChargeFiltersUsageObject = Static<typeof CustomerChargeFiltersUsageObjectSchema>

export const CustomerChargeGroupedUsageObjectSchema = Type.Array(
  Type.Object({
    amount_cents: Type.Integer({
      description:
        'The amount in cents, tax excluded, consumed for a specific group related to a charge item.',
      examples: [1000],
    }),
    events_count: Type.Integer({
      description:
        'The quantity of usage events that have been recorded for a particular charge during the specified time period. These events may also be referred to as the number of transactions in some contexts.',
      examples: [10],
    }),
    units: Type.String({
      pattern: '^[0-9]+.?[0-9]*$',
      description: 'The number of units consumed for a specific group related to a charge item.',
      examples: ['0.9'],
    }),
    total_aggregated_units: Type.String({
      pattern: '^[0-9]+.?[0-9]*$',
      description:
        'The total number of units consumed by the customer for a specific charge item, aggregated across all usage events.',
      examples: ['1.0'],
    }),
    pricing_unit_details: Type.Optional(UsagePricingUnitDetailsObjectSchema),
    grouped_by: Type.Record(Type.String(), Type.String(), {
      description: 'Key value list of event properties aggregated by the charge model',
    }),
    filters: Type.Optional(CustomerChargeFiltersUsageObjectSchema),
    presentation_breakdowns: Type.Optional(PresentationBreakdownsObjectSchema),
  }),
  {
    ref: 'CustomerChargeGroupedUsageObject',
    description:
      'Array of aggregated fees, grouped by the event properties defined in a `standard` charge model.',
  },
)

export type CustomerChargeGroupedUsageObject = Static<typeof CustomerChargeGroupedUsageObjectSchema>

export const CustomerChargeUsageObjectSchema = Type.Object(
  {
    units: Type.String({
      pattern: '^[0-9]+.?[0-9]*$',
      description: 'The number of units consumed by the customer for a specific charge item.',
      examples: ['1.0'],
    }),
    total_aggregated_units: Type.String({
      pattern: '^[0-9]+.?[0-9]*$',
      description:
        'The total number of units consumed by the customer for a specific charge item, aggregated across all usage events.',
      examples: ['1.0'],
    }),
    events_count: Type.Integer({
      description:
        'The quantity of usage events that have been recorded for a particular charge during the specified time period. These events may also be referred to as the number of transactions in some contexts.',
      examples: [10],
    }),
    amount_cents: Type.Integer({
      description:
        'The amount in cents, tax excluded, consumed by the customer for a specific charge item.',
      examples: [123],
    }),
    amount_currency: CurrencySchema,
    pricing_unit_details: Type.Optional(UsagePricingUnitDetailsObjectSchema),
    charge: Type.Object(
      {
        lago_id: Type.String({
          format: 'uuid',
          description:
            "Unique identifier assigned to the charge within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the charge's record within the Lago system.",
          examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
        }),
        code: Type.String({
          description: 'The code of the charge, unique within the plan.',
          examples: ['storage'],
        }),
        charge_model: ChargeModelEnumSchema,
        invoice_display_name: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the actual charge will be used as the default display name.',
              examples: ['Setup'],
            }),
            Type.Null(),
          ]),
        ),
      },
      { description: 'Object listing all the properties for a specific charge item.' },
    ),
    billable_metric: Type.Object(
      {
        lago_id: Type.String({
          format: 'uuid',
          description:
            "Unique identifier assigned to the billable metric within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the billable metric's record within the Lago system.",
          examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
        }),
        name: Type.String({
          description: 'The name of the billable metric used for this charge.',
          examples: ['Storage'],
        }),
        code: Type.String({
          description: 'The code of the billable metric used for this charge.',
          examples: ['storage'],
        }),
        aggregation_type: Type.Union(
          [
            Type.Literal('count_agg'),
            Type.Literal('sum_agg'),
            Type.Literal('max_agg'),
            Type.Literal('unique_count_agg'),
            Type.Literal('weighted_sum_agg'),
            Type.Literal('latest_agg'),
          ],
          {
            description: 'The aggregation type of the billable metric used for this charge.',
            examples: ['sum_agg'],
          },
        ),
      },
      { description: 'The related billable metric object.' },
    ),
    filters: Type.Optional(CustomerChargeFiltersUsageObjectSchema),
    grouped_usage: Type.Optional(CustomerChargeGroupedUsageObjectSchema),
    presentation_breakdowns: Type.Optional(PresentationBreakdownsObjectSchema),
  },
  { ref: 'CustomerChargeUsageObject' },
)

export type CustomerChargeUsageObject = Static<typeof CustomerChargeUsageObjectSchema>

export const CustomerUsageObjectSchema = Type.Object(
  {
    from_datetime: Type.String({
      format: 'date-time',
      description:
        'The lower bound of the billing period, expressed in the ISO 8601 datetime format in Coordinated Universal Time (UTC).',
      examples: ['2022-07-01T00:00:00Z'],
    }),
    to_datetime: Type.String({
      format: 'date-time',
      description:
        'The upper bound of the billing period, expressed in the ISO 8601 datetime format in Coordinated Universal Time (UTC).',
      examples: ['2022-07-31T23:59:59Z'],
    }),
    issuing_date: Type.String({
      format: 'date',
      description: 'The date of creation of the invoice.',
      examples: ['2022-08-01'],
    }),
    lago_invoice_id: Type.Union([
      Type.String({
        format: 'uuid',
        description:
          'A unique identifier associated with the invoice related to this particular usage record. It is `null` for the current usage, which is not attached to an invoice yet.',
        examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
      }),
      Type.Null(),
    ]),
    currency: CurrencySchema,
    amount_cents: Type.Integer({
      description: 'The amount in cents, tax excluded.',
      examples: [123],
    }),
    taxes_amount_cents: Type.Integer({ description: 'The tax amount in cents.', examples: [200] }),
    total_amount_cents: Type.Integer({
      description: 'The total amount in cents, tax included.',
      examples: [123],
    }),
    charges_usage: Type.Array(CustomerChargeUsageObjectSchema, {
      description:
        'Array of charges that comprise the current usage. It contains detailed information about individual charge items associated with the usage.',
    }),
  },
  { ref: 'CustomerUsageObject' },
)

export type CustomerUsageObject = Static<typeof CustomerUsageObjectSchema>

export const CustomerUsageSchema = Type.Object(
  { customer_usage: CustomerUsageObjectSchema },
  { ref: 'CustomerUsage' },
)

export type CustomerUsage = Static<typeof CustomerUsageSchema>

export const ProjectedUsagePricingUnitDetailsObjectSchema = Type.Union([
  Type.Object(
    {
      amount_cents: Type.Integer({
        description: 'The amount in cents in the pricing unit.',
        examples: [200],
      }),
      projected_amount_cents: Type.Integer({
        description: 'The projected amount in cents in the pricing unit.',
        examples: [400],
      }),
      short_name: Type.String({
        description: 'The short name of the pricing unit.',
        examples: ['CR'],
      }),
      conversion_rate: Type.String({
        description: "The conversion rate from pricing units to the plan's currency.",
        examples: ['0.5'],
      }),
    },
    {
      ref: 'ProjectedUsagePricingUnitDetailsObject',
      description: 'Details about the pricing unit used for charge usage.',
    },
  ),
  Type.Null(),
])

export type ProjectedUsagePricingUnitDetailsObject = Static<
  typeof ProjectedUsagePricingUnitDetailsObjectSchema
>

export const CustomerProjectedChargeFiltersUsageObjectSchema = Type.Array(
  Type.Object({
    units: Type.String({
      pattern: '^[0-9]+.?[0-9]*$',
      description:
        'The number of units consumed for a specific charge filter related to a charge item.',
      examples: ['0.9'],
    }),
    projected_units: Type.String({
      pattern: '^[0-9]+.?[0-9]*$',
      description:
        'The projected number of units that can be consumed for a specific charge filter related to a charge item.',
      examples: ['1.8'],
    }),
    amount_cents: Type.Integer({
      description:
        'The amount in cents, tax excluded, consumed for a specific charge filter related to a charge item.',
      examples: [1000],
    }),
    projected_amount_cents: Type.Integer({
      description:
        'The projected amount in cents, tax excluded, that can be consumed for a specific charge filter related to a charge item.',
      examples: [2000],
    }),
    events_count: Type.Integer({
      description:
        'The quantity of usage events that have been recorded for a particular charge filter during the specified time period. These events may also be referred to as the number of transactions in some contexts.',
      examples: [10],
    }),
    invoice_display_name: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Specifies the name that will be displayed on an invoice. It is `null` for the entry that holds the usage recorded outside of any charge filter.',
          examples: ['AWS eu-east-1'],
        }),
        Type.Null(),
      ]),
    ),
    pricing_unit_details: Type.Optional(ProjectedUsagePricingUnitDetailsObjectSchema),
    values: Type.Union([
      Type.Record(Type.String(), Type.Array(Type.String()), {
        description:
          'List of filter values applied to the usage. It is `null` for the entry that holds the usage recorded outside of any charge filter.',
        examples: [{ region: ['us-east-1'] }],
      }),
      Type.Null(),
    ]),
    presentation_breakdowns: Type.Optional(PresentationBreakdownsObjectSchema),
    projected_presentation_breakdowns: Type.Optional(PresentationBreakdownsObjectSchema),
  }),
  {
    ref: 'CustomerProjectedChargeFiltersUsageObject',
    description: 'Array of filter objects, representing multiple dimensions for a charge item.',
  },
)

export type CustomerProjectedChargeFiltersUsageObject = Static<
  typeof CustomerProjectedChargeFiltersUsageObjectSchema
>

export const CustomerProjectedChargeGroupedUsageObjectSchema = Type.Array(
  Type.Object({
    amount_cents: Type.Integer({
      description:
        'The amount in cents, tax excluded, consumed for a specific group related to a charge item.',
      examples: [1000],
    }),
    projected_amount_cents: Type.Integer({
      description:
        'The projected amount in cents, tax excluded, that can be consumed for a specific group related to a charge item.',
      examples: [2000],
    }),
    events_count: Type.Integer({
      description:
        'The quantity of usage events that have been recorded for a particular charge during the specified time period. These events may also be referred to as the number of transactions in some contexts.',
      examples: [10],
    }),
    units: Type.String({
      pattern: '^[0-9]+.?[0-9]*$',
      description: 'The number of units consumed for a specific group related to a charge item.',
      examples: ['0.9'],
    }),
    projected_units: Type.String({
      pattern: '^[0-9]+.?[0-9]*$',
      description:
        'The projected number of units that can be consumed for a specific group related to a charge item.',
      examples: ['1.8'],
    }),
    pricing_unit_details: Type.Optional(ProjectedUsagePricingUnitDetailsObjectSchema),
    grouped_by: Type.Record(Type.String(), Type.String(), {
      description: 'Key value list of event properties aggregated by the charge model',
    }),
    filters: Type.Optional(CustomerProjectedChargeFiltersUsageObjectSchema),
    presentation_breakdowns: Type.Optional(PresentationBreakdownsObjectSchema),
    projected_presentation_breakdowns: Type.Optional(PresentationBreakdownsObjectSchema),
  }),
  {
    ref: 'CustomerProjectedChargeGroupedUsageObject',
    description:
      'Array of aggregated fees, grouped by the event properties defined in a `standard` charge model.',
  },
)

export type CustomerProjectedChargeGroupedUsageObject = Static<
  typeof CustomerProjectedChargeGroupedUsageObjectSchema
>

export const CustomerProjectedChargeUsageObjectSchema = Type.Object(
  {
    units: Type.String({
      pattern: '^[0-9]+.?[0-9]*$',
      description: 'The number of units consumed by the customer for a specific charge item.',
      examples: ['1.0'],
    }),
    projected_units: Type.String({
      pattern: '^[0-9]+.?[0-9]*$',
      description:
        'The projected number of units that can be consumed by the customer for a specific charge item.',
      examples: ['2.0'],
    }),
    events_count: Type.Integer({
      description:
        'The quantity of usage events that have been recorded for a particular charge during the specified time period. These events may also be referred to as the number of transactions in some contexts.',
      examples: [10],
    }),
    amount_cents: Type.Integer({
      description:
        'The amount in cents, tax excluded, consumed by the customer for a specific charge item.',
      examples: [123],
    }),
    projected_amount_cents: Type.Integer({
      description:
        'The projected amount in cents, tax excluded, that can be consumed by the customer for a specific charge item.',
      examples: [256],
    }),
    amount_currency: CurrencySchema,
    pricing_unit_details: Type.Optional(ProjectedUsagePricingUnitDetailsObjectSchema),
    charge: Type.Object(
      {
        lago_id: Type.String({
          format: 'uuid',
          description:
            "Unique identifier assigned to the charge within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the charge's record within the Lago system.",
          examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
        }),
        charge_model: ChargeModelEnumSchema,
        invoice_display_name: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the actual charge will be used as the default display name.',
              examples: ['Setup'],
            }),
            Type.Null(),
          ]),
        ),
      },
      { description: 'Object listing all the properties for a specific charge item.' },
    ),
    billable_metric: Type.Object(
      {
        lago_id: Type.String({
          format: 'uuid',
          description:
            "Unique identifier assigned to the billable metric within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the billable metric's record within the Lago system.",
          examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
        }),
        name: Type.String({
          description: 'The name of the billable metric used for this charge.',
          examples: ['Storage'],
        }),
        code: Type.String({
          description: 'The code of the billable metric used for this charge.',
          examples: ['storage'],
        }),
        aggregation_type: Type.Union(
          [
            Type.Literal('count_agg'),
            Type.Literal('sum_agg'),
            Type.Literal('max_agg'),
            Type.Literal('unique_count_agg'),
            Type.Literal('weighted_sum_agg'),
            Type.Literal('latest_agg'),
          ],
          {
            description: 'The aggregation type of the billable metric used for this charge.',
            examples: ['sum_agg'],
          },
        ),
      },
      { description: 'The related billable metric object.' },
    ),
    filters: Type.Optional(CustomerProjectedChargeFiltersUsageObjectSchema),
    grouped_usage: CustomerProjectedChargeGroupedUsageObjectSchema,
    presentation_breakdowns: Type.Optional(PresentationBreakdownsObjectSchema),
    projected_presentation_breakdowns: Type.Optional(PresentationBreakdownsObjectSchema),
  },
  { ref: 'CustomerProjectedChargeUsageObject' },
)

export type CustomerProjectedChargeUsageObject = Static<
  typeof CustomerProjectedChargeUsageObjectSchema
>

export const CustomerProjectedUsageObjectSchema = Type.Object(
  {
    from_datetime: Type.String({
      format: 'date-time',
      description:
        'The lower bound of the billing period, expressed in the ISO 8601 datetime format in Coordinated Universal Time (UTC).',
      examples: ['2022-07-01T00:00:00Z'],
    }),
    to_datetime: Type.String({
      format: 'date-time',
      description:
        'The upper bound of the billing period, expressed in the ISO 8601 datetime format in Coordinated Universal Time (UTC).',
      examples: ['2022-07-31T23:59:59Z'],
    }),
    issuing_date: Type.String({
      format: 'date',
      description: 'The date of creation of the invoice.',
      examples: ['2022-08-01'],
    }),
    lago_invoice_id: Type.Union([
      Type.String({
        format: 'uuid',
        description:
          'A unique identifier associated with the invoice related to this particular usage record. It is always `null` here, because the projected usage is not attached to an invoice.',
        examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
      }),
      Type.Null(),
    ]),
    currency: CurrencySchema,
    amount_cents: Type.Integer({
      description: 'The amount in cents, tax excluded.',
      examples: [123],
    }),
    projected_amount_cents: Type.Integer({
      description: 'The projected amount in cents, tax excluded.',
      examples: [256],
    }),
    taxes_amount_cents: Type.Integer({ description: 'The tax amount in cents.', examples: [200] }),
    total_amount_cents: Type.Integer({
      description: 'The total amount in cents, tax included.',
      examples: [123],
    }),
    charges_usage: Type.Array(CustomerProjectedChargeUsageObjectSchema, {
      description:
        'Array of charges that comprise the current usage. It contains detailed information about individual charge items associated with the usage.',
    }),
  },
  { ref: 'CustomerProjectedUsageObject' },
)

export type CustomerProjectedUsageObject = Static<typeof CustomerProjectedUsageObjectSchema>

export const CustomerProjectedUsageSchema = Type.Object(
  { customer_projected_usage: CustomerProjectedUsageObjectSchema },
  { ref: 'CustomerProjectedUsage' },
)

export type CustomerProjectedUsage = Static<typeof CustomerProjectedUsageSchema>

export const CustomerPastUsageSchema = Type.Object(
  { usage_periods: Type.Array(CustomerUsageObjectSchema), meta: PaginationMetaSchema },
  { ref: 'CustomerPastUsage' },
)

export type CustomerPastUsage = Static<typeof CustomerPastUsageSchema>

export const AttributedUsageChargeUsageObjectSchema = Type.Object(
  {
    lago_charge_id: Type.String({
      format: 'uuid',
      description: 'Unique identifier of the charge, created by Lago.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    charge_code: Type.String({ description: 'Code of the charge.', examples: ['tokens'] }),
    billable_metric_code: Type.String({
      description: 'Code of the billable metric of the charge.',
      examples: ['tokens'],
    }),
    lago_charge_filter_id: Type.Union([
      Type.String({
        format: 'uuid',
        description:
          'Unique identifier of the charge filter, created by Lago. It is set only for the charge split by `split_charge_code`, and is `null` for the usage that matches none of its filters.',
        examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
      }),
      Type.Null(),
    ]),
    charge_filter_values: Type.Union([
      Type.Record(Type.String(), Type.Array(Type.String()), {
        description:
          'Values of the charge filter, by billable metric filter key. It is `null` when `lago_charge_filter_id` is `null`.',
        examples: [{ model: ['opus'] }],
      }),
      Type.Null(),
    ]),
    charge_filter_invoice_display_name: Type.Union([
      Type.String({
        description:
          'Name of the charge filter displayed on the invoice. It is `null` when `lago_charge_filter_id` is `null` or when the filter has no display name.',
        examples: ['Opus tokens'],
      }),
      Type.Null(),
    ]),
    units: Type.String({
      pattern: '^-?[0-9]+(\\.[0-9]+)?$',
      description: 'Number of units consumed, sent as a decimal string.',
      examples: ['1250.5'],
    }),
    amount_cents: Type.Union([
      Type.Integer({
        description:
          'Amount of the usage in cents, rounded to the nearest cent. It is `null` when `basis` is `units`, or when the charge cannot be priced (only charges with the `standard` charge model are priced).',
        examples: [1200],
      }),
      Type.Null(),
    ]),
    precise_amount_cents: Type.Union([
      Type.String({
        pattern: '^-?[0-9]+(\\.[0-9]+)?$',
        description:
          'Amount of the usage in cents, sent as a decimal string. It is `null` in the same cases as `amount_cents`.',
        examples: ['1200.4567'],
      }),
      Type.Null(),
    ]),
    events_count: Type.Integer({ description: 'Number of events.', examples: [42] }),
  },
  { ref: 'AttributedUsageChargeUsageObject' },
)

export type AttributedUsageChargeUsageObject = Static<typeof AttributedUsageChargeUsageObjectSchema>

export const AttributedUsageRowObjectSchema = Type.Object(
  {
    value: Type.String({
      description:
        'Attribution value the usage is attributed to, at the level of the `group_by` usage attribution type.',
      examples: ['engineering'],
    }),
    rank: Type.Integer({
      description:
        'Rank of the value in the level, starting at 1. Values are ranked by amount when `basis` is `amount`, and by units, summed across the selected charges, when `basis` is `units`. Values with the same amount or units are ranked by value, in ascending order.',
      examples: [1],
    }),
    amount_cents: Type.Union([
      Type.Integer({
        description:
          'Amount of the usage in cents, rounded to the nearest cent. It is `null` when `basis` is `units`.',
        examples: [1200],
      }),
      Type.Null(),
    ]),
    precise_amount_cents: Type.Union([
      Type.String({
        pattern: '^-?[0-9]+(\\.[0-9]+)?$',
        description:
          'Amount of the usage in cents, sent as a decimal string. It is `null` when `basis` is `units`.',
        examples: ['1200.4567'],
      }),
      Type.Null(),
    ]),
    events_count: Type.Integer({ description: 'Number of events.', examples: [42] }),
    split_charge_units: Type.Union([
      Type.String({
        pattern: '^-?[0-9]+(\\.[0-9]+)?$',
        description:
          'Units of the charge split by `split_charge_code`, across all its filters and the usage that matches none of them, sent as a decimal string. Unlike `charges_usage`, it covers the filters of every page. It is `null` when no charge is split.',
        examples: ['15000.5'],
      }),
      Type.Null(),
    ]),
    charges_usage: Type.Array(AttributedUsageChargeUsageObjectSchema, {
      description:
        'Usage of each charge of the plan, in the order of the charges. A charge split by `split_charge_code` has one entry per filter of the page selected by `split_filters_offset`, then one for the usage that matches none of its filters. The filters of other pages have no entry, but their usage still counts in the amount.',
    }),
  },
  { ref: 'AttributedUsageRowObject' },
)

export type AttributedUsageRowObject = Static<typeof AttributedUsageRowObjectSchema>

export const AttributedUsageTotalsObjectSchema = Type.Object(
  {
    amount_cents: Type.Union([
      Type.Integer({
        description:
          'Amount of the usage in cents, rounded to the nearest cent. It is `null` when `basis` is `units`.',
        examples: [1200],
      }),
      Type.Null(),
    ]),
    precise_amount_cents: Type.Union([
      Type.String({
        pattern: '^-?[0-9]+(\\.[0-9]+)?$',
        description:
          'Amount of the usage in cents, sent as a decimal string. It is `null` when `basis` is `units`.',
        examples: ['1200.4567'],
      }),
      Type.Null(),
    ]),
    events_count: Type.Integer({ description: 'Number of events.', examples: [42] }),
    split_charge_units: Type.Union([
      Type.String({
        pattern: '^-?[0-9]+(\\.[0-9]+)?$',
        description:
          'Units of the charge split by `split_charge_code`, across all its filters and the usage that matches none of them, sent as a decimal string. Unlike `charges_usage`, it covers the filters of every page. It is `null` when no charge is split.',
        examples: ['15000.5'],
      }),
      Type.Null(),
    ]),
    charges_usage: Type.Array(AttributedUsageChargeUsageObjectSchema, {
      description:
        'Usage of each charge of the plan, in the order of the charges. A charge split by `split_charge_code` has one entry per filter of the page selected by `split_filters_offset`, then one for the usage that matches none of its filters. The filters of other pages have no entry, but their usage still counts in the amount.',
    }),
  },
  { ref: 'AttributedUsageTotalsObject' },
)

export type AttributedUsageTotalsObject = Static<typeof AttributedUsageTotalsObjectSchema>

export const AttributedUsageObjectSchema = Type.Object(
  {
    lago_subscription_id: Type.String({
      format: 'uuid',
      description: 'Unique identifier of the subscription, created by Lago.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    external_subscription_id: Type.String({
      description: 'Unique identifier of the subscription in your application.',
      examples: ['sub_1234567890'],
    }),
    group_by: Type.String({
      description: 'Code of the usage attribution type the usage is grouped by.',
      examples: ['team'],
    }),
    basis: Type.Union([Type.Literal('units'), Type.Literal('amount')], {
      description:
        'Basis of the breakdown. With `units`, amounts are `null` and values are ranked by units, summed across the selected charges. With `amount`, amounts are computed and values are ranked by amount.',
      examples: ['amount'],
    }),
    from_datetime: Type.String({
      format: 'date-time',
      description: 'Start of the period of the usage, in UTC.',
      examples: ['2022-04-01T00:00:00Z'],
    }),
    to_datetime: Type.String({
      format: 'date-time',
      description: 'End of the period of the usage, in UTC.',
      examples: ['2022-04-30T23:59:59Z'],
    }),
    currency: CurrencySchema,
    split_filters_count: Type.Union([
      Type.Integer({
        description:
          'Number of filters of the charge split by `split_charge_code`, across all pages. Each response returns up to 10 of them, starting at `split_filters_offset`. It is `null` when no charge is split.',
        examples: [42],
      }),
      Type.Null(),
    ]),
    rows: Type.Array(AttributedUsageRowObjectSchema, {
      description: 'Usage of each attribution value of the page, ordered by rank.',
    }),
    unattributed: AttributedUsageTotalsObjectSchema,
    totals: AttributedUsageTotalsObjectSchema,
  },
  { ref: 'AttributedUsageObject' },
)

export type AttributedUsageObject = Static<typeof AttributedUsageObjectSchema>

export const AttributedUsageSchema = Type.Object(
  { attributed_usage: AttributedUsageObjectSchema, meta: PaginationMetaSchema },
  { ref: 'AttributedUsage' },
)

export type AttributedUsage = Static<typeof AttributedUsageSchema>

export const ApiErrorAttributedUsageQueryLimitSchema = Type.Object(
  {
    status: Type.Integer({ examples: [422] }),
    error: Type.String({ examples: ['Unprocessable Entity'] }),
    code: Type.Union(
      [
        Type.Literal('too_many_groups'),
        Type.Literal('query_timeout'),
        Type.Literal('memory_limit_exceeded'),
      ],
      {
        description:
          'Reason why the query exceeded its limits. Narrow the period or add filters, then retry.',
        examples: ['too_many_groups'],
      },
    ),
  },
  { ref: 'ApiErrorAttributedUsageQueryLimit' },
)

export type ApiErrorAttributedUsageQueryLimit = Static<
  typeof ApiErrorAttributedUsageQueryLimitSchema
>

export const CustomerCheckoutUrlSchema = Type.Object(
  {
    lago_customer_id: Type.String({
      description:
        "Unique identifier assigned to the customer within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the customer's record within the Lago system",
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    external_customer_id: Type.String({
      description: 'The customer external unique identifier (provided by your own application)',
      examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
    }),
    payment_provider: Type.String({
      description: 'The Payment Provider name linked to the Customer.',
      examples: ['stripe'],
    }),
    payment_provider_code: Type.Optional(
      Type.String({ description: 'Code of the payment provider', examples: ['Stripe Prod'] }),
    ),
    checkout_url: Type.Optional(
      Type.String({
        description: 'The new generated Payment Provider Checkout URL for the Customer.',
        examples: ['https://foo.bar'],
      }),
    ),
  },
  { ref: 'CustomerCheckoutUrl' },
)

export type CustomerCheckoutUrl = Static<typeof CustomerCheckoutUrlSchema>

export const PaymentMethodsPaginatedSchema = Type.Object(
  { payment_methods: Type.Array(PaymentMethodObjectSchema), meta: PaginationMetaSchema },
  { ref: 'PaymentMethodsPaginated' },
)

export type PaymentMethodsPaginated = Static<typeof PaymentMethodsPaginatedSchema>

export const PaymentMethodSchema = Type.Object(
  { payment_method: PaymentMethodObjectSchema },
  { ref: 'PaymentMethod' },
)

export type PaymentMethod = Static<typeof PaymentMethodSchema>

export const EventObjectSchema = Type.Object(
  {
    lago_id: Type.Union([
      Type.String({
        description:
          "Unique identifier assigned to the event within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the event's record within the Lago system. It is an opaque identifier and is not guaranteed to be a UUID; on organizations using the ClickHouse events store it is a composite string.",
        examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
      }),
      Type.Null(),
    ]),
    transaction_id: Type.String({
      description:
        'This field represents a unique identifier for the event. It is crucial for ensuring idempotency, meaning that each event can be uniquely identified and processed without causing any unintended side effects.',
      examples: ['transaction_1234567890'],
    }),
    lago_customer_id: Type.Union([
      Type.String({
        format: 'uuid',
        description:
          "Unique identifier assigned to the customer within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the customer's record within the Lago system",
        examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
      }),
      Type.Null(),
    ]),
    code: Type.String({
      description:
        'The code that identifies a targeted billable metric. It is essential that this code matches the `code` property of one of your active billable metrics. If the provided code does not correspond to any active billable metric, it will be ignored during the process.',
      examples: ['storage'],
    }),
    timestamp: Type.String({
      format: 'date-time',
      description:
        'The date and time at which the event occurred, in ISO 8601 format with millisecond precision and expressed in Coordinated Universal Time (UTC). When no timestamp is sent on the event, it is set to the time of event reception.',
      examples: ['2022-04-29T08:59:51.123Z'],
    }),
    precise_total_amount_cents: Type.Union([
      Type.String({
        description:
          'The precise total amount that was sent in the event payload. This field is used by the `dynamic` pricing model.',
        examples: ['1234.56'],
      }),
      Type.Null(),
    ]),
    properties: Type.Object(
      {
        operation_type: Type.Optional(
          Type.Union([
            Type.Union([Type.Literal('add'), Type.Literal('remove')], {
              description:
                'The `operation_type` field is only necessary when adding or removing a specific unit when the targeted billable metric adopts a `unique_count_agg` aggregation method. In other cases, the `operation_type` field is not required. The valid values for the `operation_type` field are `add` or `remove`, which indicate whether the unit is being added or removed from the unique count aggregation, respectively.',
            }),
            Type.Null(),
          ]),
        ),
      },
      {
        additionalProperties: Type.Union([Type.String(), Type.Integer(), Type.Number()]),
        description:
          'This field represents additional properties associated with the event, which are utilized in the calculation of the final fee. This object becomes mandatory when the targeted billable metric employs a `sum_agg`, `max_agg`, or `unique_count_agg` aggregation method. However, when using a simple `count_agg`, this object is not required.',
        examples: [{ gb: 10 }],
      },
    ),
    lago_subscription_id: Type.Union([
      Type.String({
        format: 'uuid',
        description:
          "Unique identifier assigned to the subscription within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the subscription's record within the Lago system",
        examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
      }),
      Type.Null(),
    ]),
    external_subscription_id: Type.String({
      description:
        'The unique identifier of the subscription within your application, as sent on the event. It is the value Lago uses to attach the event to a subscription.',
      examples: ['sub_1234567890'],
    }),
    created_at: Type.Union([
      Type.String({
        format: 'date-time',
        description:
          "The creation date of the event's record in the Lago application, presented in the ISO 8601 datetime format, specifically in Coordinated Universal Time (UTC). It provides the precise timestamp of when the event's record was created within the Lago application",
        examples: ['2022-04-29T08:59:51Z'],
      }),
      Type.Null(),
    ]),
  },
  { ref: 'EventObject' },
)

export type EventObject = Static<typeof EventObjectSchema>

export const EventsPaginatedSchema = Type.Object(
  { events: Type.Array(EventObjectSchema), meta: PaginationMetaSchema },
  { ref: 'EventsPaginated' },
)

export type EventsPaginated = Static<typeof EventsPaginatedSchema>

export const EventInputObjectSchema = Type.Object(
  {
    transaction_id: Type.String({
      description:
        'This field represents a unique identifier for the event.\nIt is crucial for ensuring idempotency, meaning that each event can be uniquely identified and processed without causing any unintended side effects.\n\nWARNING: If the Lago organization is configured to use the new ClickHouse-based event pipeline (designed for high-volume processing), the idempotency logic is handled differently.\nEvent uniqueness is maintained with both `transaction_id` and `timestamp` fields.\nIf a new event arrives with identical values for these two fields as an existing event, the new one will overwrite the previous event rather than being rejected.\n',
      examples: ['transaction_1234567890'],
    }),
    external_subscription_id: Type.String({
      description:
        'The unique identifier of the subscription in your application. This field is mandatory in order to link events to the correct customer subscription.',
      examples: ['sub_1234567890'],
    }),
    code: Type.String({
      description:
        'The code that identifies a targeted billable metric. It is essential that this code matches the `code` property of one of your active billable metrics. If the provided code does not correspond to any active billable metric, it will be ignored during the process.',
      examples: ['storage'],
    }),
    timestamp: Type.Optional(
      Type.Union([Type.Integer(), Type.String()], {
        description:
          'This field captures the Unix timestamp in seconds indicating the occurrence of the event in Coordinated Universal Time (UTC).\nIf this timestamp is not provided, the API will automatically set it to the time of event reception.\nYou can also provide milliseconds precision by appending decimals to the timestamp.\n',
        examples: ['1651240791.123'],
      }),
    ),
    precise_total_amount_cents: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The precise total amount in cents with precision used by the `dynamic` pricing model to compute the usage amount.',
          examples: ['1234.56'],
        }),
        Type.Null(),
      ]),
    ),
    properties: Type.Optional(
      Type.Union([
        Type.Object(
          {
            operation_type: Type.Optional(
              Type.Union([
                Type.Union([Type.Literal('add'), Type.Literal('remove')], {
                  description:
                    'The `operation_type` field is only necessary when adding or removing a specific unit when the targeted billable metric adopts a `unique_count_agg` aggregation method. In other cases, the `operation_type` field is not required. The valid values for the `operation_type` field are `add` or `remove`, which indicate whether the unit is being added or removed from the unique count aggregation, respectively. It defaults to `add` when omitted.',
                }),
                Type.Null(),
              ]),
            ),
            target_wallet_code: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'The code of the wallet targeted by this event for prepaid credits deduction.\nWhen provided, credits are drawn from this specific wallet instead of following the standard wallet selection logic.\nIf the code does not match an existing wallet, no credits will be applied for the event.\nThis field is only taken into account when the targeted charge has `accepts_target_wallet` set to `true`.\nThis field requires a premium integration.',
                  examples: ['main_wallet'],
                }),
                Type.Null(),
              ]),
            ),
          },
          {
            additionalProperties: Type.Union([Type.String(), Type.Integer(), Type.Number()]),
            description:
              'This field represents additional properties associated with the event, which are utilized in the calculation of the final fee. This object becomes mandatory when the targeted billable metric employs a `sum_agg`, `max_agg`, or `unique_count_agg` aggregation method. However, when using a simple `count_agg`, this object is not required.',
            examples: [{ gb: 10 }],
          },
        ),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'EventInputObject' },
)

export type EventInputObject = Static<typeof EventInputObjectSchema>

export const EventInputSchema = Type.Object(
  { event: EventInputObjectSchema },
  { ref: 'EventInput' },
)

export type EventInput = Static<typeof EventInputSchema>

export const EventCreatedSchema = Type.Object(
  {
    event: Type.Intersect([
      EventObjectSchema,
      Type.Object({
        lago_customer_id: Type.Optional(
          Type.Null({
            description:
              'The value will always be null in this response as the event processing is done asynchronously',
            examples: [null],
          }),
        ),
        lago_subscription_id: Type.Optional(
          Type.Null({
            description:
              'The value will always be null in this response as the event processing is done asynchronously',
            examples: [null],
          }),
        ),
      }),
    ]),
  },
  { ref: 'EventCreated' },
)

export type EventCreated = Static<typeof EventCreatedSchema>

export const EventBatchInputSchema = Type.Object(
  {
    events: Type.Array(EventInputObjectSchema, {
      minItems: 1,
      maxItems: 100,
      description:
        'The usage events to ingest. An empty list returns a `422` error with `no_events`, and more than 100 events returns a `422` error with `too_many_events`.',
    }),
  },
  { ref: 'EventBatchInput' },
)

export type EventBatchInput = Static<typeof EventBatchInputSchema>

export const EventsCreatedSchema = Type.Object(
  {
    events: Type.Array(
      Type.Intersect([
        EventObjectSchema,
        Type.Object({
          lago_customer_id: Type.Optional(
            Type.Null({
              description:
                'The value will always be null in this response as the event processing is done asynchronously',
              examples: [null],
            }),
          ),
          lago_subscription_id: Type.Optional(
            Type.Null({
              description:
                'The value will always be null in this response as the event processing is done asynchronously',
              examples: [null],
            }),
          ),
        }),
      ]),
    ),
  },
  { ref: 'EventsCreated' },
)

export type EventsCreated = Static<typeof EventsCreatedSchema>

export const EventEstimateFeesInputSchema = Type.Object(
  {
    event: Type.Object({
      code: Type.String({
        description:
          'The code that identifies a targeted billable metric. It is essential that this code matches the `code` property of one of your active billable metrics. If the provided code does not correspond to any active billable metric, it will be ignored during the process.',
        examples: ['storage'],
      }),
      external_subscription_id: Type.String({
        description: 'The unique identifier of the subscription within your application.',
        examples: ['sub_1234567890'],
      }),
      precise_total_amount_cents: Type.Optional(
        Type.Union([
          Type.String({
            description:
              'The precise total amount in cents with precision used by the `dynamic` pricing model to compute the estimated usage amount. Defaults to `0` when omitted.',
            examples: ['1234.56'],
          }),
          Type.Null(),
        ]),
      ),
      properties: Type.Optional(
        Type.Object(
          {
            target_wallet_code: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'The code of the wallet targeted by this event for prepaid credits deduction.\nWhen provided, credits are drawn from this specific wallet instead of following the standard wallet selection logic.\nIf the code does not match an existing wallet, no credits will be applied for the event.\nThis field is only taken into account when the targeted charge has `accepts_target_wallet` set to `true`.\nThis field requires a premium integration.',
                  examples: ['main_wallet'],
                }),
                Type.Null(),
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
  },
  { ref: 'EventEstimateFeesInput' },
)

export type EventEstimateFeesInput = Static<typeof EventEstimateFeesInputSchema>

export const FeesSchema = Type.Object({ fees: Type.Array(FeeObjectSchema) }, { ref: 'Fees' })

export type Fees = Static<typeof FeesSchema>

export const EventEstimateInstantFeesInputObjectSchema = Type.Object(
  {
    code: Type.String({
      description:
        'The code that identifies a targeted billable metric. It is essential that this code matches the `code` property of one of your active billable metrics. If the provided code does not correspond to any active billable metric, it will be ignored during the process.',
      examples: ['storage'],
    }),
    external_subscription_id: Type.String({
      description: 'The unique identifier of the subscription within your application.',
      examples: ['sub_1234567890'],
    }),
    properties: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'This field represents additional properties associated with the event, which are utilized in the calculation of the final fee. This object becomes mandatory when the targeted billable metric employs a `sum_agg`, `max_agg`, or `unique_count_agg` aggregation method. However, when using a simple `count_agg`, this object is not required.',
        },
      ),
    ),
    transaction_id: Type.Optional(
      Type.Union([
        Type.String({
          description: 'This field represents a unique identifier for the event.',
          examples: ['transaction_1234567890'],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'EventEstimateInstantFeesInputObject' },
)

export type EventEstimateInstantFeesInputObject = Static<
  typeof EventEstimateInstantFeesInputObjectSchema
>

export const EventEstimateInstantFeesInputSchema = Type.Object(
  { event: EventEstimateInstantFeesInputObjectSchema },
  { ref: 'EventEstimateInstantFeesInput' },
)

export type EventEstimateInstantFeesInput = Static<typeof EventEstimateInstantFeesInputSchema>

export const FeeEstimateObjectSchema = Type.Object(
  {
    lago_id: Type.Optional(Type.Null()),
    lago_charge_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Unique identifier assigned to the charge that the fee belongs to',
        examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
      }),
    ),
    lago_charge_filter_id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'Unique identifier assigned to the charge filter that the fee belongs to',
          examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
        }),
        Type.Null(),
      ]),
    ),
    lago_invoice_id: Type.Optional(Type.Null()),
    lago_true_up_fee_id: Type.Optional(Type.Null()),
    lago_true_up_parent_fee_id: Type.Optional(Type.Null()),
    lago_subscription_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'Unique identifier assigned to the subscription, created by Lago. This field is specifically displayed when the fee type is charge or subscription.',
        examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
      }),
    ),
    lago_customer_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'Unique identifier assigned to the customer, created by Lago. This field is specifically displayed when the fee type is charge or subscription.',
        examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
      }),
    ),
    external_customer_id: Type.Optional(
      Type.String({
        description:
          'Unique identifier assigned to the customer in your application. This field is specifically displayed when the fee type is charge or subscription.',
        examples: ['external_id'],
      }),
    ),
    external_subscription_id: Type.Optional(
      Type.String({
        description:
          'Unique identifier assigned to the subscription in your application. This field is specifically displayed when the fee type is charge or subscription.',
        examples: ['external_id'],
      }),
    ),
    amount_cents: Type.String({
      description:
        'The cost of this specific fee, excluding any applicable taxes. On this endpoint the value is a decimal string, not an integer.',
      examples: ['40.0'],
    }),
    precise_amount: Type.Optional(
      Type.String({
        description:
          'The cost of this specific fee, in the currency unit and excluding any applicable taxes, with precision.',
        examples: ['0.4'],
      }),
    ),
    precise_total_amount: Type.Optional(
      Type.String({
        description:
          'The cost of this specific fee, in the currency unit and including any applicable taxes, with precision. Taxes are not estimated on this endpoint, so it has the same value as `precise_amount`.',
        examples: ['0.4'],
      }),
    ),
    amount_currency: CurrencySchema,
    taxes_amount_cents: Type.Integer({
      description:
        'The cost of the tax associated with this specific fee. Taxes are not estimated on this endpoint, so the value is always `0`.',
      examples: [0],
    }),
    taxes_precise_amount: Type.Optional(
      Type.Number({
        description:
          'The cost of the tax associated with this specific fee, with precision. Taxes are not estimated on this endpoint, so the value is always `0`.',
        examples: [0],
      }),
    ),
    taxes_rate: Type.Number({
      description:
        'The tax rate associated with this specific fee. Taxes are not estimated on this endpoint, so the value is always `0`.',
      examples: [0],
    }),
    units: Type.String({
      description:
        'The number of units used to charge the customer. This field indicates the quantity or count of units consumed or utilized in the context of the charge. It helps in determining the basis for calculating the fee or cost associated with the usage of the service or product provided to the customer.',
      examples: ['0.32'],
    }),
    description: Type.Optional(Type.Null()),
    precise_unit_amount: Type.String({
      description: 'The cost of one unit of this specific fee, in cents and with precision.',
      examples: ['0.1'],
    }),
    precise_coupons_amount_cents: Type.Optional(
      Type.String({
        description: 'The coupon amount applied to the estimated instant fee. It is always `0.0`.',
        examples: ['0.0'],
      }),
    ),
    total_amount_cents: Type.String({
      description:
        'The cost of this specific fee, including any applicable taxes. On this endpoint the value is a decimal string, not an integer, and taxes are not estimated, so it has the same value as `amount_cents`.',
      examples: ['40.0'],
    }),
    total_amount_currency: CurrencySchema,
    events_count: Type.Optional(
      Type.Integer({
        description:
          'The number of events that have been sent and used to charge the customer. This field indicates the count or quantity of events that have been processed and considered in the charging process.',
        examples: [1],
      }),
    ),
    pay_in_advance: Type.Boolean({
      description:
        'Flag that indicates whether the fee was paid in advance. It serves as a boolean value, where `true` represents that the fee was paid in advance (straightaway), and `false` indicates that the fee was not paid in arrears (at the end of the period).',
      examples: [true],
    }),
    invoiceable: Type.Boolean({
      description:
        'Flag that indicates whether the fee was included on the invoice. It serves as a boolean value, where `true` represents that the fee was included on the invoice, and `false` indicates that the fee was not included on the invoice.',
      examples: [true],
    }),
    payment_status: Type.Literal('pending', {
      description:
        'Indicates the payment status of the fee. It represents the current status of the payment associated with the fee. The value is always `pending`.',
      examples: ['pending'],
    }),
    created_at: Type.Optional(Type.Null()),
    succeeded_at: Type.Optional(Type.Null()),
    failed_at: Type.Optional(Type.Null()),
    refunded_at: Type.Optional(Type.Null()),
    event_transaction_id: Type.Optional(
      Type.String({
        description:
          'Unique identifier assigned to the transaction. This field is specifically displayed when the fee type is `charge` and the payment for the fee is made in advance (`pay_in_advance` is set to `true`).',
        examples: ['transaction_1234567890'],
      }),
    ),
    amount_details: Type.Optional(Type.Null()),
    item: Type.Object(
      {
        type: Type.Literal('charge', {
          description: 'The fee type. The value will be `charge`.',
          examples: ['charge'],
        }),
        code: Type.String({
          description: 'The code of the fee item. It will be the code of the `billable_metric`.',
          examples: ['startup'],
        }),
        name: Type.String({
          description: 'The name of the fee item. It will be the name of the `billable_metric`.',
          examples: ['Startup'],
        }),
        description: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'The description of the fee item. It will be the description of the `billable_metric`.',
              examples: ['Startup description'],
            }),
            Type.Null(),
          ]),
        ),
        invoice_display_name: Type.Optional(
          Type.String({
            description:
              'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the actual charge will be used as the default display name.',
            examples: ['Setup Fee (SF1)'],
          }),
        ),
        filter_invoice_display_name: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'Specifies the name that will be displayed on an invoice. If no value is set for this field, the actual charge filter values will be used as the default display name.',
              examples: ['AWS eu-east-1'],
            }),
            Type.Null(),
          ]),
        ),
        filters: Type.Optional(
          Type.Union([
            Type.Record(Type.String(), Type.Array(Type.String()), {
              description: 'Key value list of event properties',
            }),
            Type.Null(),
          ]),
        ),
        lago_item_id: Type.String({
          format: 'uuid',
          description:
            'Unique identifier of the fee item, created by Lago. It will be the identifier of the `billable_metric`.',
          examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
        }),
        item_type: Type.Literal('BillableMetric', {
          description: 'The type of the fee item. The value is `BillableMetric`.',
          examples: ['BillableMetric'],
        }),
        grouped_by: Type.Optional(
          Type.Record(Type.String(), Type.String(), {
            description: 'Key value list of event properties aggregated by the charge model',
          }),
        ),
      },
      { description: 'Item attached to the fee' },
    ),
  },
  { ref: 'FeeEstimateObject' },
)

export type FeeEstimateObject = Static<typeof FeeEstimateObjectSchema>

export const FeesEstimateSchema = Type.Object(
  { fees: Type.Array(FeeEstimateObjectSchema) },
  { ref: 'FeesEstimate' },
)

export type FeesEstimate = Static<typeof FeesEstimateSchema>

export const EventBatchEstimateInstantFeesInputSchema = Type.Object(
  { events: Type.Array(EventEstimateInstantFeesInputObjectSchema) },
  { ref: 'EventBatchEstimateInstantFeesInput' },
)

export type EventBatchEstimateInstantFeesInput = Static<
  typeof EventBatchEstimateInstantFeesInputSchema
>

export const EventSchema = Type.Object({ event: EventObjectSchema }, { ref: 'Event' })

export type Event = Static<typeof EventSchema>

export const FeesPaginatedSchema = Type.Object(
  { fees: Type.Array(FeeObjectSchema), meta: PaginationMetaSchema },
  { ref: 'FeesPaginated' },
)

export type FeesPaginated = Static<typeof FeesPaginatedSchema>

export const FeeSchema = Type.Object({ fee: FeeObjectSchema }, { ref: 'Fee' })

export type Fee = Static<typeof FeeSchema>

export const FeeUpdateInputSchema = Type.Object(
  {
    fee: Type.Object({
      payment_status: Type.Union(
        [
          Type.Literal('pending'),
          Type.Literal('succeeded'),
          Type.Literal('failed'),
          Type.Literal('refunded'),
        ],
        {
          description:
            'The payment status of the fee. Possible values are `pending`, `succeeded`, `failed` or `refunded`.',
          examples: ['succeeded'],
        },
      ),
    }),
  },
  { ref: 'FeeUpdateInput' },
)

export type FeeUpdateInput = Static<typeof FeeUpdateInputSchema>

export const InvoiceOneOffCreateInputSchema = Type.Object(
  {
    invoice: Type.Object({
      external_customer_id: Type.String({
        description: 'Unique identifier assigned to the customer in your application.',
        examples: ['hooli_1234'],
      }),
      billing_entity_code: Type.Optional(
        Type.String({
          description:
            "The code of the billing entity to issue the invoice from. If not provided, the customer's billing entity is used.",
          examples: ['default'],
        }),
      ),
      currency: Type.Optional(CurrencySchema),
      skip_psp: Type.Optional(
        Type.Union([
          Type.Boolean({
            description:
              'If true, the invoice will be created but not sent to the payment provider.',
            examples: [true],
            default: false,
          }),
          Type.Null(),
        ]),
      ),
      purchase_order_number: Type.Optional(
        Type.Union([
          Type.String({
            description: 'The purchase order number to associate with the invoice.',
            examples: ['PO-123'],
          }),
          Type.Null(),
        ]),
      ),
      payment_term: Type.Optional(
        Type.Union([PaymentTermObjectSchema, Type.Null()], {
          description:
            'The structured payment term of the invoice, used to compute its payment due date. When not sent or `null`, the term of the customer, then of the billing entity, applies, defaulting to `due_on_receipt`.',
        }),
      ),
      fees: Type.Array(
        Type.Object({
          add_on_code: Type.String({
            description: 'The code of the add-on used as invoice item.',
            examples: ['setup_fee'],
          }),
          invoice_display_name: Type.Optional(
            Type.String({
              description:
                'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the actual charge will be used as the default display name.',
              examples: ['Setup Fee (SF1)'],
            }),
          ),
          unit_amount_cents: Type.Optional(
            Type.Union([
              Type.Integer({
                description:
                  'The amount of the fee per unit, expressed in cents. By default, the amount of the add-on is used.',
                examples: [12000],
              }),
              Type.Null(),
            ]),
          ),
          units: Type.Optional(
            Type.Union([
              Type.String({
                pattern: '^[0-9]+.?[0-9]*$',
                description:
                  'The quantity of units associated with the fee. Accepts a number or a decimal string. By default, only 1 unit is added to the invoice.',
                examples: ['2.5'],
              }),
              Type.Null(),
            ]),
          ),
          description: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'The description of the fee line item in the invoice. By default, the description of the add-on is used.',
                examples: ['Onboarding session, June 2024'],
              }),
              Type.Null(),
            ]),
          ),
          from_datetime: Type.Optional(
            Type.String({
              format: 'date-time',
              description:
                'The lower boundary of the invoice billing interval. The `from_datetime` should be provided in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
              examples: ['2022-08-08T00:00:00Z'],
            }),
          ),
          to_datetime: Type.Optional(
            Type.String({
              format: 'date-time',
              description:
                'The upper boundary of the invoice billing interval. The `to_datetime` should be provided in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
              examples: ['2022-08-08T00:00:00Z'],
            }),
          ),
          tax_codes: Type.Optional(TaxCodesSchema),
        }),
      ),
      invoice_custom_section: Type.Optional(InvoiceCustomSectionInputSchema),
      payment_method: Type.Optional(PaymentMethodReferenceSchema),
    }),
  },
  { ref: 'InvoiceOneOffCreateInput' },
)

export type InvoiceOneOffCreateInput = Static<typeof InvoiceOneOffCreateInputSchema>

export const BillingPeriodObjectSchema = Type.Object(
  {
    lago_subscription_id: Type.String({
      format: 'uuid',
      description: 'Unique identifier assigned to the subscription, created by Lago.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    external_subscription_id: Type.String({
      description: 'Unique identifier assigned to the subscription in your application.',
      examples: ['external_id'],
    }),
    lago_plan_id: Type.String({
      format: 'uuid',
      description: 'Unique identifier assigned to the plan, created by Lago.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    subscription_from_datetime: Type.String({
      format: 'date-time',
      description:
        'The beginning date of the subscription billing period. This field indicates the start date of the billing period associated with the subscription fee.',
      examples: ['2022-04-29T08:59:51Z'],
    }),
    subscription_to_datetime: Type.String({
      format: 'date-time',
      description:
        'The ending date of the subscription billing period. This field indicates the end date of the billing period associated with the subscription fee.',
      examples: ['2022-05-29T08:59:51Z'],
    }),
    charges_from_datetime: Type.String({
      format: 'date-time',
      description:
        'The beginning date of the period that covers the charge fees. It is applicable only to the `charge` fees attached to the subscription. This field indicates the start date of the billing period or subscription period associated with the fees.',
      examples: ['2022-04-29T08:59:51Z'],
    }),
    charges_to_datetime: Type.String({
      format: 'date-time',
      description:
        'The ending date of the period that covers the charge fees. It is applicable only to the `charge` fees attached to the subscription. This field indicates the end date of the billing period or subscription period associated with the fees.',
      examples: ['2022-05-29T08:59:51Z'],
    }),
    fixed_charges_from_datetime: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'The beginning date of the period that covers the fixed charge fees. It is `null` when the billing period carries no fixed charge, for example on an `advance_charges` invoice.',
          examples: ['2022-04-29T08:59:51Z'],
        }),
        Type.Null(),
      ]),
    ),
    fixed_charges_to_datetime: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'The ending date of the period that covers the fixed charge fees. It is `null` when the billing period carries no fixed charge, for example on an `advance_charges` invoice.',
          examples: ['2022-05-29T08:59:51Z'],
        }),
        Type.Null(),
      ]),
    ),
    invoicing_reason: Type.Union(
      [
        Type.Literal('subscription_starting'),
        Type.Literal('subscription_periodic'),
        Type.Literal('subscription_terminating'),
        Type.Literal('in_advance_charge'),
        Type.Literal('in_advance_charge_periodic'),
        Type.Literal('progressive_billing'),
      ],
      {
        description: 'The reason explaining why this subscription appears on the invoice.',
        examples: ['subscription_starting'],
      },
    ),
  },
  { ref: 'BillingPeriodObject' },
)

export type BillingPeriodObject = Static<typeof BillingPeriodObjectSchema>

export const InvoiceObjectExtendedSchema = Type.Intersect(
  [
    InvoiceObjectSchema,
    Type.Object({
      billing_periods: Type.Optional(Type.Array(BillingPeriodObjectSchema)),
      credits: Type.Optional(Type.Array(CreditObjectSchema)),
      fees: Type.Optional(Type.Array(FeeObjectSchema)),
      subscriptions: Type.Optional(Type.Array(SubscriptionObjectSchema)),
      error_details: Type.Optional(Type.Array(ErrorDetailObjectSchema)),
    }),
  ],
  { ref: 'InvoiceObjectExtended' },
)

export type InvoiceObjectExtended = Static<typeof InvoiceObjectExtendedSchema>

export const InvoiceSchema = Type.Object(
  { invoice: InvoiceObjectExtendedSchema },
  { ref: 'Invoice' },
)

export type Invoice = Static<typeof InvoiceSchema>

export const InvoiceUpdateInputSchema = Type.Object(
  {
    invoice: Type.Object({
      payment_status: Type.Optional(
        Type.Union([Type.Literal('pending'), Type.Literal('succeeded'), Type.Literal('failed')], {
          description:
            'The payment status of the invoice. Possible values are `pending`, `failed` or `succeeded`.',
          examples: ['succeeded'],
        }),
      ),
      metadata: Type.Optional(
        Type.Array(
          Type.Object({
            id: Type.Optional(
              Type.String({
                format: 'uuid',
                description:
                  'The metadata object identifier. Only required when updating existing metadata.',
                examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
              }),
            ),
            key: Type.Optional(
              Type.String({
                description: 'The key in the key-value pair of the metadata.',
                examples: ['digital_ref_id'],
              }),
            ),
            value: Type.Optional(
              Type.String({
                maxLength: 140,
                description:
                  'The value in the key-value pair of the metadata (140 characters max).',
                examples: ['INV-0123456-98765'],
              }),
            ),
          }),
        ),
      ),
    }),
  },
  { ref: 'InvoiceUpdateInput' },
)

export type InvoiceUpdateInput = Static<typeof InvoiceUpdateInputSchema>

export const InvoicePaymentUrlSchema = Type.Object(
  {
    invoice_payment_details: Type.Optional(
      Type.Object({
        lago_customer_id: Type.Optional(
          Type.String({
            description:
              "Unique identifier assigned to the customer within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the customer's record within the Lago system",
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        ),
        lago_invoice_id: Type.Optional(
          Type.String({
            description:
              "Unique identifier assigned to the invoice within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the invoice's record within the Lago system",
            examples: ['1e501a90-1a90-1a90-1a90-1a901a901a80'],
          }),
        ),
        external_customer_id: Type.Optional(
          Type.String({
            description:
              'The customer external unique identifier (provided by your own application)',
            examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
          }),
        ),
        payment_provider: Type.Optional(
          Type.String({
            description: 'The Payment Provider name linked to the Customer.',
            examples: ['stripe'],
          }),
        ),
        payment_url: Type.Optional(
          Type.String({
            description: 'The generated Payment URL for the Invoice.',
            examples: ['https://foo.bar'],
          }),
        ),
      }),
    ),
  },
  {
    ref: 'InvoicePaymentUrl',
    description:
      'The checkout link generated for an invoice, with the customer and invoice it belongs to.',
  },
)

export type InvoicePaymentUrl = Static<typeof InvoicePaymentUrlSchema>

export const InvoicePreviewInputSchema = Type.Object(
  {
    customer: Type.Object({
      address_line1: Type.Optional(
        Type.String({
          description: 'The first line of the billing address',
          examples: ['5230 Penfield Ave'],
        }),
      ),
      address_line2: Type.Optional(
        Type.Union([
          Type.String({ description: 'The second line of the billing address', examples: [null] }),
          Type.Null(),
        ]),
      ),
      city: Type.Optional(
        Type.String({
          description: "The city of the customer's billing address",
          examples: ['Woodland Hills'],
        }),
      ),
      country: Type.Optional(CountrySchema),
      external_id: Type.Optional(
        Type.String({
          description: 'Unique identifier assigned to the customer in your application.',
          examples: ['hooli_1234'],
        }),
      ),
      integration_customers: Type.Optional(
        Type.Array(
          Type.Object({
            integration_type: Type.Union(
              [
                Type.Literal('anrok'),
                Type.Literal('avalara'),
                Type.Literal('xero'),
                Type.Literal('hubspot'),
                Type.Literal('salesforce'),
              ],
              {
                description:
                  'The integration type used for accounting, tax and CRM syncs.\nAccepted values: `anrok`, `avalara`, `xero`, `hubspot`, `salesforce`.',
                examples: ['anrok'],
              },
            ),
            integration_code: Type.String({
              description: 'Unique code used to identify an integration connection.',
              examples: ['anrok1'],
            }),
          }),
        ),
      ),
      name: Type.Optional(
        Type.String({ description: 'The full name of the customer', examples: ['Gavin Belson'] }),
      ),
      currency: Type.Optional(CurrencySchema),
      shipping_address: Type.Optional(AddressSchema),
      state: Type.Optional(
        Type.String({
          description: "The state of the customer's billing address",
          examples: ['CA'],
        }),
      ),
      zipcode: Type.Optional(
        Type.String({
          description: "The zipcode of the customer's billing address.",
          examples: ['91364'],
        }),
      ),
      tax_identification_number: Type.Optional(
        Type.String({
          description: 'The tax identification number of the customer',
          examples: ['EU123456789'],
        }),
      ),
      timezone: Type.Optional(TimezoneSchema),
    }),
    plan_code: Type.Optional(
      Type.String({
        description:
          'The code of the plan. It serves as a unique identifier associated with a particular plan. The code is typically used for internal or system-level identification purposes, like assigning a subscription, for instance.',
        examples: ['startup'],
      }),
    ),
    subscription_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The anniversary date and time of the initial subscription. This date serves as the basis for billing subscriptions with `anniversary` billing time. The `anniversary_date` should be provided in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
        examples: ['2022-08-08T00:00:00Z'],
      }),
    ),
    billing_time: Type.Optional(
      Type.Union([Type.Literal('calendar'), Type.Literal('anniversary')], {
        description:
          'The billing time for the subscription, which can be set as either `anniversary` or `calendar`. If not explicitly provided, it will default to `calendar`. The billing time determines the timing of recurring billing cycles for the subscription. By specifying `anniversary`, the billing cycle will be based on the specific date the subscription started (billed fully), while `calendar` sets the billing cycle at the first day of the week/month/year (billed with proration).',
        examples: ['anniversary'],
      }),
    ),
    coupons: Type.Optional(
      Type.Array(
        Type.Object({
          name: Type.Optional(
            Type.String({ description: 'The name of the coupon.', examples: ['Startup Deal'] }),
          ),
          code: Type.String({
            description: 'Unique code used to identify the coupon.',
            examples: ['startup_deal'],
          }),
          coupon_type: Type.Optional(
            Type.Union([Type.Literal('fixed_amount'), Type.Literal('percentage')], {
              description:
                'The type of the coupon. It can have two possible values: `fixed_amount` or `percentage`.\n\n- If set to `fixed_amount`, the coupon represents a fixed amount discount.\n- If set to `percentage`, the coupon represents a percentage-based discount.',
              examples: ['fixed_amount'],
            }),
          ),
          amount_cents: Type.Optional(
            Type.Union([
              Type.Integer({
                description:
                  'The amount of the coupon in cents. This field is required only for coupon with `fixed_amount` type.',
                examples: [5000],
              }),
              Type.Null(),
            ]),
          ),
          amount_currency: Type.Optional(CurrencyOrNullSchema),
          percentage_rate: Type.Optional(
            Type.Union([
              Type.String({
                pattern: '^[0-9]+.?[0-9]*$',
                description:
                  'The percentage rate of the coupon. This field is required only for coupons with a `percentage` coupon type.',
              }),
              Type.Null(),
            ]),
          ),
          frequency: Type.Optional(
            Type.Union([Type.Literal('once'), Type.Literal('recurring'), Type.Literal('forever')], {
              description:
                'The frequency of the coupon. It can have three possible values: `once`, `recurring` or `forever`.\n\n- If set to `once`, the coupon applies to a single invoice.\n- If set to `recurring`, the coupon applies to the number of billing periods set in `frequency_duration`.\n- If set to `forever`, the coupon applies to every invoice of the subscription.',
              examples: ['once'],
            }),
          ),
          frequency_duration: Type.Optional(
            Type.Union([
              Type.Integer({
                description:
                  'Specifies the number of billing periods to which the coupon applies. This field is required only for coupons with a `recurring` frequency type',
                examples: [6],
              }),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    subscriptions: Type.Optional(
      Type.Object({
        external_ids: Type.Array(
          Type.String({
            description: "External identifiers of the customer's subscription.",
            examples: ['441edbe3-9136-4688-a763-e57b6f1dca82'],
          }),
        ),
        plan_code: Type.Optional(
          Type.String({
            description:
              'The code of the plan. It serves as a unique identifier associated with the new plan to which the customer is upgrading or downgrading.',
            examples: ['new_code'],
          }),
        ),
        terminated_at: Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              'The date and time when the subscription is terminated. It should defined in the future.',
            examples: ['2022-08-08T00:00:00Z'],
          }),
        ),
      }),
    ),
    billing_entity_code: Type.Optional(
      Type.String({
        description:
          'The code of the billing entity to which will be associated a customer if the external_id is not provided. If billing_entity_code is not provided, default billing_entity of organization will be used.',
        examples: ['acme_corp'],
      }),
    ),
    payment_term: Type.Optional(
      Type.Union([PaymentTermObjectSchema, Type.Null()], {
        description:
          "The structured payment term of the previewed subscription. When previewing a new subscription (`plan_code` at the top level), it is the term the subscription would have. When previewing a plan change (`subscriptions.plan_code`), it replaces the term of the current subscription, and `null` removes it; when not sent, the current subscription's term is carried over. The term is ignored when previewing an existing subscription or its termination.",
      }),
    ),
  },
  { ref: 'InvoicePreviewInput' },
)

export type InvoicePreviewInput = Static<typeof InvoicePreviewInputSchema>

export const InvoiceVoidInputSchema = Type.Object(
  {
    generate_credit_note: Type.Optional(
      Type.Boolean({
        description: 'Set to `true` to force voiding the invoice and generate a credit note.',
        examples: [true],
      }),
    ),
    refund_amount: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          'Portion of the invoice amount (in cents) to be refunded to the customer in the generated credit note.',
        examples: [2000],
      }),
    ),
    credit_amount: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          "Portion of the invoice amount (in cents) to be credited to the customer's balance in the generated credit note.",
        examples: [1150],
      }),
    ),
  },
  {
    ref: 'InvoiceVoidInput',
    description:
      'Parameters available when voiding an invoice that optionally generate credit notes.',
  },
)

export type InvoiceVoidInput = Static<typeof InvoiceVoidInputSchema>

export const OrderFormStatusEnumSchema = Type.Union(
  [
    Type.Literal('generated'),
    Type.Literal('signed'),
    Type.Literal('expired'),
    Type.Literal('voided'),
  ],
  {
    ref: 'OrderFormStatusEnum',
    description:
      "The status of the order form. It can be any of the following values:\n  - `generated`: the order form is waiting for the customer's signature.\n  - `signed`: the customer has signed, and an order has been created from the order form.\n  - `expired`: the order form reached its `expires_at` without being signed.\n  - `voided`: the order form has been voided before being signed.\n\nOnly a `generated` order form is actionable. Reaching `expired` or `voided` also voids the quote version the order form was generated from; signing does not, since the deal it quotes goes on to be executed.\n",
    examples: ['generated'],
  },
)

export type OrderFormStatusEnum = Static<typeof OrderFormStatusEnumSchema>

export const OrderFormVoidReasonEnumSchema = Type.Union([
  Type.Union([Type.Literal('manual'), Type.Literal('expired'), Type.Literal('invalid')], {
    ref: 'OrderFormVoidReasonEnum',
    description:
      'The reason why the order form is no longer actionable. It is `null` unless the `status` is `voided` or `expired`. It can be any of the following values:\n  - `manual`: the order form has been voided explicitly, through the API or the Lago user interface.\n  - `expired`: the order form reached its `expires_at` without being signed.\n  - `invalid`: reserved for an order form Lago voids because it can no longer be executed. No flow writes it yet.\n',
    examples: ['manual'],
  }),
  Type.Null(),
])

export type OrderFormVoidReasonEnum = Static<typeof OrderFormVoidReasonEnumSchema>

export const OrderFormObjectSchema = Type.Object(
  {
    lago_id: Type.String({
      format: 'uuid',
      description: 'Unique identifier of the order form, created by Lago.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    number: Type.String({
      description: 'The unique number assigned to the order form by Lago.',
      examples: ['OF-2026-0001'],
    }),
    status: OrderFormStatusEnumSchema,
    void_reason: OrderFormVoidReasonEnumSchema,
    expires_at: Type.Union([
      Type.String({
        format: 'date-time',
        description:
          'The date and time in UTC (ISO 8601) after which the order form is meant to expire. It is `null` when the order form never expires. It is validated when the quote is approved, where a value on or after the day the quoted deal stops being executable is rejected rather than clamped. Expiry is then swept hourly and compared by calendar date, so signing keeps succeeding until the sweep moves the order form to `expired`.',
        examples: ['2026-06-30T23:59:59Z'],
      }),
      Type.Null(),
    ]),
    signed_at: Type.Union([
      Type.String({
        format: 'date-time',
        description:
          'The date and time in UTC (ISO 8601) when the order form was marked as signed. It is `null` unless the `status` is `signed`.',
        examples: ['2026-04-29T08:59:51Z'],
      }),
      Type.Null(),
    ]),
    voided_at: Type.Union([
      Type.String({
        format: 'date-time',
        description:
          'The date and time in UTC (ISO 8601) when the order form stopped being actionable. It is set both when the order form is voided and when it expires, and is `null` otherwise.',
        examples: ['2026-04-29T08:59:51Z'],
      }),
      Type.Null(),
    ]),
    signed_document_url: Type.Union([
      Type.String({
        format: 'uri',
        description:
          'The URL of the signed document attached to the order form. It is `null` when no document was uploaded.',
        examples: [
          'https://api.getlago.com/rails/active_storage/blobs/redirect/eyJfcmFpbHMi/OF-2026-0001',
        ],
      }),
      Type.Null(),
    ]),
    lago_organization_id: Type.String({
      format: 'uuid',
      description: 'Unique identifier of the organization, created by Lago.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    lago_customer_id: Type.String({
      format: 'uuid',
      description:
        'Unique identifier of the customer the order form is addressed to, created by Lago.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    lago_quote_id: Type.String({
      format: 'uuid',
      description: 'Unique identifier of the quote the order form comes from, created by Lago.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    lago_quote_version_id: Type.String({
      format: 'uuid',
      description:
        'Unique identifier of the approved quote version the order form was generated from, created by Lago. A quote version carries at most one order form.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date and time in UTC (ISO 8601) when the order form was created.',
      examples: ['2026-04-29T08:59:51Z'],
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date and time in UTC (ISO 8601) when the order form was last updated.',
      examples: ['2026-04-29T08:59:51Z'],
    }),
  },
  { ref: 'OrderFormObject' },
)

export type OrderFormObject = Static<typeof OrderFormObjectSchema>

export const OrderFormsPaginatedSchema = Type.Object(
  { order_forms: Type.Array(OrderFormObjectSchema), meta: PaginationMetaSchema },
  { ref: 'OrderFormsPaginated' },
)

export type OrderFormsPaginated = Static<typeof OrderFormsPaginatedSchema>

export const OrderFormSchema = Type.Object(
  { order_form: OrderFormObjectSchema },
  { ref: 'OrderForm' },
)

export type OrderForm = Static<typeof OrderFormSchema>

export const OrderExecutionModeEnumSchema = Type.Union(
  [Type.Literal('execute_in_lago'), Type.Literal('order_only')],
  {
    ref: 'OrderExecutionModeEnum',
    description:
      'How the order created from the order form is carried out. It can be any of the following values:\n  - `execute_in_lago`: Lago applies the quoted deal itself, creating the subscriptions, coupons, wallets or one-off invoice it describes.\n  - `order_only`: Lago records the order without applying it, leaving the execution to your own systems.\n',
    examples: ['execute_in_lago'],
  },
)

export type OrderExecutionModeEnum = Static<typeof OrderExecutionModeEnumSchema>

export const OrderFormMarkAsSignedInputSchema = Type.Object(
  {
    order_form: Type.Optional(
      Type.Object({
        signed_document: Type.Optional(
          Type.String({
            description:
              'The document signed by the customer, as a base64 data URI (`data:<content_type>;base64,<data>`). Accepted content types are `application/pdf`, `image/jpeg` and `image/png`, for a maximum of 10 MB. Once attached, it is exposed as `signed_document_url` on the order form.',
            examples: ['data:application/pdf;base64,JVBERi0xLjQKJcfs...'],
          }),
        ),
        execution_mode: Type.Optional(OrderExecutionModeEnumSchema),
        execute_at: Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              'The date and time in UTC (ISO 8601) when Lago executes the order created from the order form. It must be in the future, requires `execution_mode` to be set, and must fall strictly before the day the quoted deal stops being executable, otherwise signing is rejected with a `422`. When it is omitted, the order is created but not scheduled, and waits to be executed on demand.',
            examples: ['2026-07-01T00:00:00Z'],
          }),
        ),
      }),
    ),
  },
  {
    ref: 'OrderFormMarkAsSignedInput',
    description:
      'Parameters available when marking an order form as signed. Every parameter is optional, so an empty body records the signature without attaching a document, and creates an order that is not scheduled for execution.',
  },
)

export type OrderFormMarkAsSignedInput = Static<typeof OrderFormMarkAsSignedInputSchema>

export const OrderStatusEnumSchema = Type.Union(
  [Type.Literal('created'), Type.Literal('executed'), Type.Literal('failed')],
  {
    ref: 'OrderStatusEnum',
    description:
      'The status of the order. It can be any of the following values:\n  - `created`: the order has been created from a signed order form and is waiting to be executed.\n  - `executed`: the order has been carried out. What it produced is listed in `execution_record`.\n  - `failed`: the execution was attempted and rolled back. The reasons are listed in `execution_record.errors`. Lago does not retry on its own, so a new attempt has to be triggered through the execute endpoint.\n',
    examples: ['created'],
  },
)

export type OrderStatusEnum = Static<typeof OrderStatusEnumSchema>

export const QuoteOrderTypeEnumSchema = Type.Union(
  [
    Type.Literal('subscription_creation'),
    Type.Literal('subscription_amendment'),
    Type.Literal('one_off'),
  ],
  {
    ref: 'QuoteOrderTypeEnum',
    description:
      "The commercial motion the quote describes. It can be any of the following values:\n  - `subscription_creation`: the quote creates one or more subscriptions.\n  - `subscription_amendment`: the quote amends an existing subscription, named by the quote's own `lago_subscription_id`.\n  - `one_off`: the quote bills add-ons once, without any subscription.\n",
    examples: ['subscription_creation'],
  },
)

export type QuoteOrderTypeEnum = Static<typeof QuoteOrderTypeEnumSchema>

export const OrderExecutionModeEnumOrNullSchema = Type.Union([
  Type.Union([Type.Literal('execute_in_lago'), Type.Literal('order_only')], {
    ref: 'OrderExecutionModeEnumOrNull',
    description:
      'How the order is carried out. It is `null` while the order has neither been scheduled nor executed. It can be any of the following values:\n  - `execute_in_lago`: Lago applies the quoted deal itself, creating the subscriptions, coupons, wallets or one-off invoice it describes.\n  - `order_only`: Lago records the order without applying it, leaving the execution to your own systems.\n',
    examples: ['execute_in_lago'],
  }),
  Type.Null(),
])

export type OrderExecutionModeEnumOrNull = Static<typeof OrderExecutionModeEnumOrNullSchema>

export const OrderExecutionRecordObjectSchema = Type.Object(
  {
    executed_at: Type.Union([
      Type.String({
        format: 'date-time',
        description:
          'The date and time in UTC (ISO 8601) when the execution succeeded. It is `null` until then, and stays `null` on a failed attempt.',
        examples: ['2026-07-01T00:00:00Z'],
      }),
      Type.Null(),
    ]),
    execution_mode: OrderExecutionModeEnumOrNullSchema,
    invoice_id: Type.Union([
      Type.String({
        format: 'uuid',
        description:
          'Unique identifier of the one-off invoice created by the execution, created by Lago. Only for a `one_off` order.',
        examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
      }),
      Type.Null(),
    ]),
    subscription_ids: Type.Array(Type.String({ format: 'uuid' }), {
      description:
        'Unique identifiers of the subscriptions created by the execution, created by Lago.',
      examples: [['1a901a90-1a90-1a90-1a90-1a901a901a90']],
    }),
    terminated_subscription_ids: Type.Array(Type.String({ format: 'uuid' }), {
      description:
        'Unique identifiers of the subscriptions terminated by the execution, created by Lago. Only for a `subscription_amendment` order, and only when the amendment took effect immediately and terminated the subscription it replaced. It stays empty for an amendment scheduled for the next billing period.',
      examples: [['1a901a90-1a90-1a90-1a90-1a901a901a90']],
    }),
    applied_coupon_ids: Type.Array(Type.String({ format: 'uuid' }), {
      description:
        'Unique identifiers of the coupons applied to the customer by the execution, created by Lago.',
      examples: [['1a901a90-1a90-1a90-1a90-1a901a901a90']],
    }),
    wallet_ids: Type.Array(Type.String({ format: 'uuid' }), {
      description:
        'Unique identifiers of the prepaid credit wallets created by the execution, created by Lago.',
      examples: [['1a901a90-1a90-1a90-1a90-1a901a901a90']],
    }),
    errors: Type.Array(Type.String(), {
      description:
        'The reasons why the execution failed. It is empty unless the `status` is `failed`.',
      examples: [['plan_not_found']],
    }),
  },
  {
    ref: 'OrderExecutionRecordObject',
    description:
      'A trace of what the execution produced. Every key is always present, whichever the order type, so a reader never has to tell a missing key from an empty one; the keys that do not apply keep their empty value.\n\nWhich ones are filled depends on the `order_type` of the quote, and only for an `execute_in_lago` order: `invoice_id` for `one_off`, `subscription_ids` with `applied_coupon_ids` and `wallet_ids` for `subscription_creation`, and the same plus `terminated_subscription_ids` for `subscription_amendment`. An `order_only` order records the mode and the timestamp alone.\n',
  },
)

export type OrderExecutionRecordObject = Static<typeof OrderExecutionRecordObjectSchema>

export const OrderObjectSchema = Type.Object(
  {
    lago_id: Type.String({
      format: 'uuid',
      description: 'Unique identifier of the order, created by Lago.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    number: Type.String({
      description: 'The unique number assigned to the order by Lago.',
      examples: ['OR-2026-0001'],
    }),
    status: OrderStatusEnumSchema,
    order_type: QuoteOrderTypeEnumSchema,
    execution_mode: OrderExecutionModeEnumOrNullSchema,
    currency: CurrencyOrNullSchema,
    executed_at: Type.Union([
      Type.String({
        format: 'date-time',
        description:
          'The date and time in UTC (ISO 8601) when the order was executed. It is `null` unless the `status` is `executed`.',
        examples: ['2026-07-01T00:00:00Z'],
      }),
      Type.Null(),
    ]),
    execution_record: OrderExecutionRecordObjectSchema,
    lago_organization_id: Type.String({
      format: 'uuid',
      description: 'Unique identifier of the organization, created by Lago.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    lago_customer_id: Type.String({
      format: 'uuid',
      description: 'Unique identifier of the customer the order was placed for, created by Lago.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    lago_order_form_id: Type.String({
      format: 'uuid',
      description:
        'Unique identifier of the signed order form the order comes from, created by Lago. An order form carries at most one order.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date and time in UTC (ISO 8601) when the order was created.',
      examples: ['2026-04-29T08:59:51Z'],
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date and time in UTC (ISO 8601) when the order was last updated.',
      examples: ['2026-04-29T08:59:51Z'],
    }),
  },
  { ref: 'OrderObject' },
)

export type OrderObject = Static<typeof OrderObjectSchema>

export const QuoteBillingItemAddOnObjectSchema = Type.Object(
  {
    id: Type.String({
      format: 'uuid',
      description:
        'Unique identifier of the add-on in Lago, pinned when the entry was added to the quote.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    localId: Type.String({
      description:
        'Identifier of the entry within the quote version, assigned by the Lago user interface. It allows the quote document to reference the entry.',
      examples: ['b5c1e2a4-4e1e-4a7f-9f0e-9c1a0c7e1f2b'],
    }),
    type: Type.Literal('add_on', {
      description: 'The kind of billing item.',
      examples: ['add_on'],
    }),
    payload: Type.Object(
      {
        code: Type.Optional(
          Type.String({
            description: 'Unique code identifying the add-on.',
            examples: ['setup_fee'],
          }),
        ),
        units: Type.Optional(
          Type.Number({
            description: 'The number of units billed. It must be greater than 0.',
            examples: [1],
          }),
        ),
        unitAmountCents: Type.Optional(
          Type.Integer({
            description: 'The amount of one unit, in cents, in the currency of the quote version.',
            examples: [10000],
          }),
        ),
        totalAmountCents: Type.Optional(
          Type.Integer({
            description:
              'The total amount billed for the entry, in cents, in the currency of the quote version.',
            examples: [10000],
          }),
        ),
        fromDatetime: Type.Optional(
          Type.Union([
            Type.String({
              format: 'date-time',
              description: 'The beginning of the period covered by the entry, in UTC (ISO 8601).',
              examples: ['2026-01-01T00:00:00Z'],
            }),
            Type.Null(),
          ]),
        ),
        toDatetime: Type.Optional(
          Type.Union([
            Type.String({
              format: 'date-time',
              description: 'The end of the period covered by the entry, in UTC (ISO 8601).',
              examples: ['2026-12-31T23:59:59Z'],
            }),
            Type.Null(),
          ]),
        ),
      },
      {
        description:
          'A snapshot of the add-on as it was added to the quote. `code`, `units`, `unitAmountCents` and `totalAmountCents` are required to approve the version.',
      },
    ),
    overrides: Type.Optional(
      Type.Object(
        {
          description: Type.Optional(
            Type.String({
              description: 'Overrides the description of the add-on.',
              examples: ['Onboarding package, discounted for the first year'],
            }),
          ),
          units: Type.Optional(
            Type.Number({
              description: 'Overrides the number of units billed. It must be greater than 0.',
              examples: [2],
            }),
          ),
          unitAmountCents: Type.Optional(
            Type.Integer({
              description: 'Overrides the amount of one unit, in cents.',
              examples: [8000],
            }),
          ),
          totalAmountCents: Type.Optional(
            Type.Integer({
              description: 'Overrides the total amount billed for the entry, in cents.',
              examples: [16000],
            }),
          ),
          invoiceDisplayName: Type.Optional(
            Type.String({
              description: 'Overrides the name of the add-on as it appears on the invoice.',
              examples: ['Onboarding'],
            }),
          ),
          fromDatetime: Type.Optional(
            Type.Union([
              Type.String({
                format: 'date-time',
                description:
                  'Overrides the beginning of the period covered by the entry, in UTC (ISO 8601).',
                examples: ['2026-01-01T00:00:00Z'],
              }),
              Type.Null(),
            ]),
          ),
          toDatetime: Type.Optional(
            Type.Union([
              Type.String({
                format: 'date-time',
                description:
                  'Overrides the end of the period covered by the entry, in UTC (ISO 8601).',
                examples: ['2026-12-31T23:59:59Z'],
              }),
              Type.Null(),
            ]),
          ),
        },
        {
          description:
            'The deviations from the add-on snapshot negotiated on the quote. Only the properties set here are overridden.',
        },
      ),
    ),
  },
  { ref: 'QuoteBillingItemAddOnObject' },
)

export type QuoteBillingItemAddOnObject = Static<typeof QuoteBillingItemAddOnObjectSchema>

export const QuoteBillingItemPlanObjectSchema = Type.Object(
  {
    id: Type.String({
      format: 'uuid',
      description:
        'Unique identifier of the plan in Lago, pinned when the entry was added to the quote.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    localId: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Identifier of the entry within the quote version, assigned by the Lago user interface. It allows the quote document to reference the entry.',
          examples: ['b5c1e2a4-4e1e-4a7f-9f0e-9c1a0c7e1f2b'],
        }),
        Type.Null(),
      ]),
    ),
    type: Type.Literal('plan', { description: 'The kind of billing item.', examples: ['plan'] }),
    payload: Type.Object(
      {
        code: Type.Optional(
          Type.String({
            description: 'Unique code identifying the plan.',
            examples: ['premium_plan'],
          }),
        ),
        subscriptionExternalId: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'The external unique identifier to assign to the subscription created from the entry. For a `subscription_amendment` quote, it identifies the subscription being amended.',
              examples: ['sub_1234567890'],
            }),
            Type.Null(),
          ]),
        ),
        subscriptionName: Type.Optional(
          Type.Union([
            Type.String({
              description: 'The name to assign to the subscription created from the entry.',
              examples: ['Premium plan - Acme Corp'],
            }),
            Type.Null(),
          ]),
        ),
        billingTime: Type.Optional(
          Type.Union([
            Type.Union([Type.Literal('calendar'), Type.Literal('anniversary')], {
              description: 'The billing time of the subscription created from the entry.',
              examples: ['calendar'],
            }),
            Type.Null(),
          ]),
        ),
        startDate: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'The date and time in UTC (ISO 8601) when the subscription starts. It is optional, and a plan naming none starts the moment the order is executed.',
              examples: ['2026-01-01T00:00:00Z'],
            }),
            Type.Null(),
          ]),
        ),
        endDate: Type.Optional(
          Type.Union([
            Type.String({
              description:
                "The date and time in UTC (ISO 8601) when the subscription ends. Leaving it unset makes the deal open-ended, and on a `subscription_amendment` quote it leaves the amended subscription's own ending date in place. It bounds the deal, so the signing window and the execution date must both fall strictly before it.",
              examples: ['2027-01-01T00:00:00Z'],
            }),
            Type.Null(),
          ]),
        ),
        paymentMethodId: Type.Optional(
          Type.Union([
            Type.String({
              format: 'uuid',
              description:
                'Unique identifier of the payment method to charge for the subscription, created by Lago.',
              examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
            }),
            Type.Null(),
          ]),
        ),
        charges: Type.Optional(
          Type.Union([
            Type.Array(
              Type.Object({
                id: Type.Optional(
                  Type.String({
                    format: 'uuid',
                    description:
                      'Unique identifier of the charge in Lago. It is required to approve the version.',
                    examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
                  }),
                ),
                billableMetric: Type.Optional(
                  Type.Object(
                    {
                      code: Type.Optional(
                        Type.String({
                          description:
                            'Unique code identifying the billable metric. It is required to approve the version.',
                          examples: ['api_calls'],
                        }),
                      ),
                    },
                    { description: 'The billable metric the charge is based on.' },
                  ),
                ),
                chargeModel: Type.Optional(
                  Type.Union([
                    Type.Union(
                      [
                        Type.Literal('standard'),
                        Type.Literal('graduated'),
                        Type.Literal('graduated_percentage'),
                        Type.Literal('package'),
                        Type.Literal('percentage'),
                        Type.Literal('volume'),
                        Type.Literal('custom'),
                        Type.Literal('dynamic'),
                      ],
                      { description: 'The pricing model of the charge.', examples: ['standard'] },
                    ),
                    Type.Null(),
                  ]),
                ),
              }),
              {
                description:
                  'A snapshot of the usage-based charges of the plan. It pins the charge each entry of `overrides.charges` applies to.',
              },
            ),
            Type.Null(),
          ]),
        ),
        fixedCharges: Type.Optional(
          Type.Union([
            Type.Array(
              Type.Object({
                id: Type.Optional(
                  Type.String({
                    format: 'uuid',
                    description:
                      'Unique identifier of the fixed charge in Lago. It is required to approve the version.',
                    examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
                  }),
                ),
                addOn: Type.Optional(
                  Type.Object(
                    {
                      code: Type.Optional(
                        Type.String({
                          description:
                            'Unique code identifying the add-on. It is required to approve the version.',
                          examples: ['seats'],
                        }),
                      ),
                    },
                    { description: 'The add-on the fixed charge is based on.' },
                  ),
                ),
                chargeModel: Type.Optional(
                  Type.Union([
                    Type.Union(
                      [Type.Literal('standard'), Type.Literal('graduated'), Type.Literal('volume')],
                      {
                        description: 'The pricing model of the fixed charge.',
                        examples: ['standard'],
                      },
                    ),
                    Type.Null(),
                  ]),
                ),
              }),
              {
                description:
                  'A snapshot of the fixed charges of the plan. It pins the fixed charge each entry of `overrides.fixedCharges` applies to.',
              },
            ),
            Type.Null(),
          ]),
        ),
      },
      {
        description:
          'A snapshot of the plan as it was added to the quote, and of the subscription to create from it. Additional catalog properties may be present, as only the ones Lago reads when the quote is executed are documented here. `code` is required to approve the version.',
      },
    ),
    overrides: Type.Optional(
      Type.Union([
        Type.Object(
          {
            amountCents: Type.Optional(
              Type.Union([
                Type.Integer({
                  description: 'Overrides the base amount of the plan, in cents.',
                  examples: [50000],
                }),
                Type.Null(),
              ]),
            ),
            amountCurrency: Type.Optional(CurrencyOrNullSchema),
            invoiceDisplayName: Type.Optional(
              Type.Union([
                Type.String({
                  description: 'Overrides the name of the plan as it appears on the invoice.',
                  examples: ['Premium'],
                }),
                Type.Null(),
              ]),
            ),
            name: Type.Optional(
              Type.Union([
                Type.String({
                  description: 'Overrides the name of the plan.',
                  examples: ['Premium plan - Acme Corp'],
                }),
                Type.Null(),
              ]),
            ),
            description: Type.Optional(
              Type.Union([
                Type.String({
                  description: 'Overrides the description of the plan.',
                  examples: ['Negotiated premium plan'],
                }),
                Type.Null(),
              ]),
            ),
            trialPeriod: Type.Optional(
              Type.Union([
                Type.Number({
                  description: 'Overrides the trial period of the plan, in days.',
                  examples: [30],
                }),
                Type.Null(),
              ]),
            ),
            minimumCommitment: Type.Optional(
              Type.Union([
                Type.Object(
                  {
                    amountCents: Type.Optional(
                      Type.Union([
                        Type.Integer({
                          description:
                            'The amount of the minimum commitment, in cents. It must be greater than 0.',
                          examples: [100000],
                        }),
                        Type.Null(),
                      ]),
                    ),
                    invoiceDisplayName: Type.Optional(
                      Type.Union([
                        Type.String({
                          description:
                            'The name of the minimum commitment as it appears on the invoice.',
                          examples: ['Annual commitment'],
                        }),
                        Type.Null(),
                      ]),
                    ),
                  },
                  { description: 'Overrides the minimum commitment of the plan.' },
                ),
                Type.Null(),
              ]),
            ),
            usageThresholds: Type.Optional(
              Type.Union([
                Type.Array(
                  Type.Object({
                    amountCents: Type.Integer({
                      description:
                        'The usage amount, in cents, at which the threshold is reached. It must be greater than 0.',
                      examples: [100000],
                    }),
                    recurring: Type.Optional(
                      Type.Union([
                        Type.Boolean({
                          description:
                            'Whether the threshold applies to every period, instead of only once.',
                          examples: [false],
                        }),
                        Type.Null(),
                      ]),
                    ),
                    thresholdDisplayName: Type.Optional(
                      Type.Union([
                        Type.String({
                          description: 'The name of the threshold as it appears on the invoice.',
                          examples: ['First 1,000 EUR of usage'],
                        }),
                        Type.Null(),
                      ]),
                    ),
                  }),
                  { description: 'Overrides the progressive billing thresholds of the plan.' },
                ),
                Type.Null(),
              ]),
            ),
            charges: Type.Optional(
              Type.Union([
                Type.Array(
                  Type.Object({
                    billableMetricCode: Type.String({
                      description:
                        'Unique code identifying the billable metric of the charge to override.',
                      examples: ['api_calls'],
                    }),
                    chargeModel: Type.Optional(
                      Type.Union([
                        Type.Union(
                          [
                            Type.Literal('standard'),
                            Type.Literal('graduated'),
                            Type.Literal('graduated_percentage'),
                            Type.Literal('package'),
                            Type.Literal('percentage'),
                            Type.Literal('volume'),
                            Type.Literal('custom'),
                            Type.Literal('dynamic'),
                          ],
                          {
                            description: 'The pricing model of the charge.',
                            examples: ['standard'],
                          },
                        ),
                        Type.Null(),
                      ]),
                    ),
                    properties: Type.Optional(
                      Type.Union([
                        Type.Object(
                          {},
                          {
                            description:
                              'The pricing properties of the charge. Their shape depends on the charge model, and is validated when the quote is executed.',
                            examples: [{ amount: '0.02' }],
                          },
                        ),
                        Type.Null(),
                      ]),
                    ),
                    minAmountCents: Type.Optional(
                      Type.Union([
                        Type.Integer({
                          description: 'The minimum amount billed for the charge, in cents.',
                          examples: [10000],
                        }),
                        Type.Null(),
                      ]),
                    ),
                    invoiceDisplayName: Type.Optional(
                      Type.Union([
                        Type.String({
                          description: 'The name of the charge as it appears on the invoice.',
                          examples: ['API calls'],
                        }),
                        Type.Null(),
                      ]),
                    ),
                  }),
                  {
                    description:
                      'Overrides the usage-based charges of the plan. Each entry applies to the charge of the same billable metric in `payload.charges`.',
                  },
                ),
                Type.Null(),
              ]),
            ),
            fixedCharges: Type.Optional(
              Type.Union([
                Type.Array(
                  Type.Object({
                    addOnCode: Type.String({
                      description:
                        'Unique code identifying the add-on of the fixed charge to override.',
                      examples: ['seats'],
                    }),
                    units: Type.Optional(
                      Type.Union([
                        Type.String({
                          description: 'The number of units billed by the fixed charge.',
                          examples: ['10'],
                        }),
                        Type.Null(),
                      ]),
                    ),
                    properties: Type.Optional(
                      Type.Union([
                        Type.Object(
                          {},
                          {
                            description:
                              'The pricing properties of the fixed charge. Their shape depends on the charge model, and is validated when the quote is executed.',
                            examples: [{ amount: '5' }],
                          },
                        ),
                        Type.Null(),
                      ]),
                    ),
                    invoiceDisplayName: Type.Optional(
                      Type.Union([
                        Type.String({
                          description: 'The name of the fixed charge as it appears on the invoice.',
                          examples: ['Seats'],
                        }),
                        Type.Null(),
                      ]),
                    ),
                  }),
                  {
                    description:
                      'Overrides the fixed charges of the plan. Each entry applies to the fixed charge of the same add-on in `payload.fixedCharges`.',
                  },
                ),
                Type.Null(),
              ]),
            ),
          },
          {
            description:
              'The deviations from the plan snapshot negotiated on the quote. Only the properties set here are overridden.',
          },
        ),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'QuoteBillingItemPlanObject' },
)

export type QuoteBillingItemPlanObject = Static<typeof QuoteBillingItemPlanObjectSchema>

export const QuoteBillingItemCouponObjectSchema = Type.Object(
  {
    id: Type.String({
      format: 'uuid',
      description:
        'Unique identifier of the coupon in Lago, pinned when the entry was added to the quote.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    localId: Type.String({
      description:
        'Identifier of the entry within the quote version, assigned by the Lago user interface. It allows the quote document to reference the entry.',
      examples: ['b5c1e2a4-4e1e-4a7f-9f0e-9c1a0c7e1f2b'],
    }),
    type: Type.Literal('coupon', {
      description: 'The kind of billing item.',
      examples: ['coupon'],
    }),
    payload: Type.Object(
      {
        code: Type.Optional(
          Type.String({
            description: 'Unique code identifying the coupon.',
            examples: ['welcome_offer'],
          }),
        ),
        type: Type.Optional(
          Type.Union([Type.Literal('fixed_amount'), Type.Literal('percentage')], {
            description: 'Whether the coupon deducts a fixed amount or a percentage.',
            examples: ['fixed_amount'],
          }),
        ),
        amountCents: Type.Optional(
          Type.Union([
            Type.Integer({
              description:
                'The amount deducted by the coupon, in cents. Only for a `fixed_amount` coupon.',
              examples: [10000],
            }),
            Type.Null(),
          ]),
        ),
        currency: Type.Optional(CurrencyOrNullSchema),
        percentageRate: Type.Optional(
          Type.Union([
            Type.Number({
              description:
                'The percentage deducted by the coupon. Only for a `percentage` coupon. It must be greater than 0.',
              examples: [10.5],
            }),
            Type.Null(),
          ]),
        ),
        frequency: Type.Optional(
          Type.Union([
            Type.Union([Type.Literal('once'), Type.Literal('recurring'), Type.Literal('forever')], {
              description: 'How often the coupon is deducted.',
              examples: ['once'],
            }),
            Type.Null(),
          ]),
        ),
        frequencyDuration: Type.Optional(
          Type.Union([
            Type.Integer({
              description:
                'The number of billing periods the coupon is deducted over. Only for a `recurring` coupon. It must be greater than 0.',
              examples: [3],
            }),
            Type.Null(),
          ]),
        ),
      },
      {
        description:
          'A snapshot of the coupon as it was added to the quote. `code` and `type` are required to approve the version.',
      },
    ),
    overrides: Type.Optional(
      Type.Union([
        Type.Object(
          {
            amountCents: Type.Optional(
              Type.Union([
                Type.Integer({
                  description: 'Overrides the amount deducted by the coupon, in cents.',
                  examples: [15000],
                }),
                Type.Null(),
              ]),
            ),
            amountCurrency: Type.Optional(CurrencyOrNullSchema),
            percentageRate: Type.Optional(
              Type.Union([
                Type.Number({
                  description:
                    'Overrides the percentage deducted by the coupon. It must be greater than 0.',
                  examples: [15],
                }),
                Type.Null(),
              ]),
            ),
            frequency: Type.Optional(
              Type.Union([
                Type.Union(
                  [Type.Literal('once'), Type.Literal('recurring'), Type.Literal('forever')],
                  {
                    description: 'Overrides how often the coupon is deducted.',
                    examples: ['recurring'],
                  },
                ),
                Type.Null(),
              ]),
            ),
            frequencyDuration: Type.Optional(
              Type.Union([
                Type.Integer({
                  description:
                    'Overrides the number of billing periods the coupon is deducted over. It must be greater than 0.',
                  examples: [6],
                }),
                Type.Null(),
              ]),
            ),
          },
          {
            description:
              'The deviations from the coupon snapshot negotiated on the quote. Only the properties set here are overridden.',
          },
        ),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'QuoteBillingItemCouponObject' },
)

export type QuoteBillingItemCouponObject = Static<typeof QuoteBillingItemCouponObjectSchema>

export const QuoteBillingItemWalletCreditObjectSchema = Type.Object(
  {
    localId: Type.String({
      description:
        'Identifier of the entry within the quote version, assigned by the Lago user interface. It allows the quote document to reference the entry.',
      examples: ['b5c1e2a4-4e1e-4a7f-9f0e-9c1a0c7e1f2b'],
    }),
    type: Type.Literal('wallet_credit', {
      description: 'The kind of billing item.',
      examples: ['wallet_credit'],
    }),
    payload: Type.Object(
      {
        paidCredits: Type.Optional(
          Type.Union([
            Type.String({
              description: 'The number of credits the customer pays for.',
              examples: ['100.0'],
            }),
            Type.Null(),
          ]),
        ),
        grantedCredits: Type.Optional(
          Type.Union([
            Type.String({
              description: 'The number of credits granted for free.',
              examples: ['20.0'],
            }),
            Type.Null(),
          ]),
        ),
        rateAmount: Type.Optional(
          Type.Union([
            Type.String({
              description: 'The value of one credit, in the currency of the wallet.',
              examples: ['1.0'],
            }),
            Type.Null(),
          ]),
        ),
        currency: Type.Optional(CurrencyOrNullSchema),
        expirationAt: Type.Optional(
          Type.Union([
            Type.String({
              format: 'date-time',
              description: 'The date and time in UTC (ISO 8601) when the credits expire.',
              examples: ['2027-01-01T00:00:00Z'],
            }),
            Type.Null(),
          ]),
        ),
        appliesTo: Type.Optional(
          Type.Union([
            Type.Object(
              {
                feeTypes: Type.Optional(
                  Type.Union([
                    Type.Array(
                      Type.Union([
                        Type.Literal('charge'),
                        Type.Literal('add_on'),
                        Type.Literal('subscription'),
                        Type.Literal('credit'),
                        Type.Literal('commitment'),
                        Type.Literal('fixed_charge'),
                        Type.Literal('product'),
                      ]),
                      {
                        description: 'The fee types the credits can be spent on.',
                        examples: [['charge']],
                      },
                    ),
                    Type.Null(),
                  ]),
                ),
                billableMetricCodes: Type.Optional(
                  Type.Union([
                    Type.Array(Type.String(), {
                      description: 'The codes of the billable metrics the credits can be spent on.',
                      examples: [['api_calls']],
                    }),
                    Type.Null(),
                  ]),
                ),
              },
              { description: 'The limitations restricting what the credits can be spent on.' },
            ),
            Type.Null(),
          ]),
        ),
        recurringTransactionRules: Type.Optional(
          Type.Union([
            Type.Array(
              Type.Object({
                trigger: Type.Optional(
                  Type.Union([
                    Type.Union([Type.Literal('interval'), Type.Literal('threshold')], {
                      description: 'What triggers the top-up.',
                      examples: ['interval'],
                    }),
                    Type.Null(),
                  ]),
                ),
                interval: Type.Optional(
                  Type.Union([
                    Type.Union(
                      [
                        Type.Literal('weekly'),
                        Type.Literal('monthly'),
                        Type.Literal('quarterly'),
                        Type.Literal('semiannual'),
                        Type.Literal('yearly'),
                      ],
                      {
                        description:
                          'How often the wallet is topped up. Only for an `interval` trigger.',
                        examples: ['monthly'],
                      },
                    ),
                    Type.Null(),
                  ]),
                ),
                thresholdCredits: Type.Optional(
                  Type.Union([
                    Type.String({
                      description:
                        'The credit balance below which the wallet is topped up. Only for a `threshold` trigger.',
                      examples: ['10.0'],
                    }),
                    Type.Null(),
                  ]),
                ),
                method: Type.Optional(
                  Type.Union([
                    Type.Union([Type.Literal('fixed'), Type.Literal('target')], {
                      description:
                        'Whether the top-up grants a fixed number of credits, or brings the balance up to a target.',
                      examples: ['fixed'],
                    }),
                    Type.Null(),
                  ]),
                ),
                targetOngoingBalance: Type.Optional(
                  Type.Union([
                    Type.String({
                      description:
                        'The balance the top-up brings the wallet up to. Only for a `target` method.',
                      examples: ['100.0'],
                    }),
                    Type.Null(),
                  ]),
                ),
                grantsTargetTopUp: Type.Optional(
                  Type.Union([
                    Type.Boolean({
                      description: 'Whether the granted credits count towards the target balance.',
                      examples: [false],
                    }),
                    Type.Null(),
                  ]),
                ),
                paidCredits: Type.Optional(
                  Type.Union([
                    Type.String({
                      description: 'The number of credits the customer pays for on every top-up.',
                      examples: ['100.0'],
                    }),
                    Type.Null(),
                  ]),
                ),
                grantedCredits: Type.Optional(
                  Type.Union([
                    Type.String({
                      description: 'The number of credits granted for free on every top-up.',
                      examples: ['20.0'],
                    }),
                    Type.Null(),
                  ]),
                ),
                startedAt: Type.Optional(
                  Type.Union([
                    Type.String({
                      format: 'date-time',
                      description:
                        'The date and time in UTC (ISO 8601) when the rule starts applying.',
                      examples: ['2026-01-01T00:00:00Z'],
                    }),
                    Type.Null(),
                  ]),
                ),
                expirationAt: Type.Optional(
                  Type.Union([
                    Type.String({
                      format: 'date-time',
                      description:
                        'The date and time in UTC (ISO 8601) when the rule stops applying.',
                      examples: ['2027-01-01T00:00:00Z'],
                    }),
                    Type.Null(),
                  ]),
                ),
                transactionName: Type.Optional(
                  Type.Union([
                    Type.String({
                      description: 'The name given to the wallet transactions created by the rule.',
                      examples: ['Monthly top-up'],
                    }),
                    Type.Null(),
                  ]),
                ),
                invoiceRequiresSuccessfulPayment: Type.Optional(
                  Type.Union([
                    Type.Boolean({
                      description:
                        'Whether the credits are granted only once the top-up invoice is paid.',
                      examples: [false],
                    }),
                    Type.Null(),
                  ]),
                ),
              }),
              {
                description:
                  'The rule automatically topping the wallet up. At most one rule is allowed, and its `trigger` is required, to approve the version.',
              },
            ),
            Type.Null(),
          ]),
        ),
      },
      {
        description:
          'The prepaid credit wallet to create for the customer. Unlike the other billing items, a wallet credit is not built from an existing record, so it carries no `id` and no `overrides`. `paidCredits`, `grantedCredits` and `rateAmount` are required to approve the version.',
      },
    ),
  },
  { ref: 'QuoteBillingItemWalletCreditObject' },
)

export type QuoteBillingItemWalletCreditObject = Static<
  typeof QuoteBillingItemWalletCreditObjectSchema
>

export const QuoteBillingItemsSchema = Type.Union([
  Type.Object(
    {
      addOns: Type.Optional(
        Type.Array(QuoteBillingItemAddOnObjectSchema, {
          description:
            'The add-ons billed once by a `one_off` quote. At least one entry is required to approve the version.',
        }),
      ),
      plans: Type.Optional(
        Type.Array(QuoteBillingItemPlanObjectSchema, {
          description:
            'The plans subscribed to, or amended, by a `subscription_creation` or `subscription_amendment` quote. At least one entry is required to approve the version.',
        }),
      ),
      coupons: Type.Optional(
        Type.Array(QuoteBillingItemCouponObjectSchema, {
          description: 'The coupons applied to the customer when the quote is executed.',
        }),
      ),
      walletCredits: Type.Optional(
        Type.Array(QuoteBillingItemWalletCreditObjectSchema, {
          description:
            'The prepaid credit wallets created for the customer when the quote is executed.',
        }),
      ),
    },
    {
      ref: 'QuoteBillingItems',
      description:
        "A snapshot of everything the quote bills. Unlike the rest of the Lago API, the keys nested in this object are camelCased: the object is stored and returned as it is authored in the Lago user interface.\n\nWhich top-level keys are present depends on the `order_type` of the parent quote:\n  - `one_off`: `addOns`.\n  - `subscription_creation` and `subscription_amendment`: `plans`, plus the optional `coupons` and `walletCredits`.\n\nEvery entry pins the catalog record it was built from through its `id` and its `payload`, so that an approved quote keeps billing what was approved even if the catalog changes afterwards. The optional `overrides` object carries the deviations from that record negotiated on the quote.\n\nThis object is the single source of truth for the term of the deal. Three of its nested dates bound that term, because the execution flow refuses them once past: `plans[].payload.endDate`, `walletCredits[].payload.expirationAt` and the `expirationAt` of a wallet credit's recurring top-up rule. The earliest of them is the day the deal stops being executable, and both the signing window and the execution date must fall strictly before it. A `one_off` quote carries none of them and is never bounded.\n\nOn a `draft` version this object may be incomplete: only the properties documented as required below are enforced on every save, the others are enforced when the version is approved.\n",
    },
  ),
  Type.Null(),
])

export type QuoteBillingItems = Static<typeof QuoteBillingItemsSchema>

export const OrderObjectExtendedSchema = Type.Intersect(
  [OrderObjectSchema, Type.Object({ billing_snapshot: QuoteBillingItemsSchema })],
  { ref: 'OrderObjectExtended' },
)

export type OrderObjectExtended = Static<typeof OrderObjectExtendedSchema>

export const OrdersPaginatedSchema = Type.Object(
  { orders: Type.Array(OrderObjectExtendedSchema), meta: PaginationMetaSchema },
  { ref: 'OrdersPaginated' },
)

export type OrdersPaginated = Static<typeof OrdersPaginatedSchema>

export const OrderSchema = Type.Object({ order: OrderObjectExtendedSchema }, { ref: 'Order' })

export type Order = Static<typeof OrderSchema>

export const OrderExecuteInputSchema = Type.Object(
  {
    order: Type.Optional(
      Type.Object({ execution_mode: Type.Optional(OrderExecutionModeEnumSchema) }),
    ),
  },
  {
    ref: 'OrderExecuteInput',
    description:
      'Parameters available when executing an order. The body is optional, as the execution mode is normally chosen when the order form is signed.',
  },
)

export type OrderExecuteInput = Static<typeof OrderExecuteInputSchema>

export const OrganizationBillingConfigurationSchema = Type.Object(
  {
    invoice_footer: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The customer invoice message that appears at the bottom of each billing documents. It accepts up to 600 characters.',
          examples: ['This is my customer footer'],
        }),
        Type.Null(),
      ]),
    ),
    invoice_grace_period: Type.Optional(
      Type.Integer({
        description:
          "The grace period, expressed in days, for finalizing the invoice. This period refers to the additional time granted to your customers beyond the invoice due date to adjust usage and line items. Can be overwritten by the customer's grace period. This is a premium feature, the value is ignored without a premium license.",
        examples: [3],
      }),
    ),
    document_locale: Type.Optional(
      Type.String({
        description:
          'The locale of the billing documents, expressed in the ISO 639-1 format. This field indicates the language or regional variant used for the documents content issued or the embeddable customer portal.',
        examples: ['en'],
      }),
    ),
  },
  {
    ref: 'OrganizationBillingConfiguration',
    description: 'The custom billing settings for your organization.',
  },
)

export type OrganizationBillingConfiguration = Static<typeof OrganizationBillingConfigurationSchema>

export const OrganizationObjectSchema = Type.Object(
  {
    lago_id: Type.String({
      format: 'uuid',
      description:
        "Unique identifier assigned to the organization within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the organization's record within the Lago system",
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    name: Type.String({ description: 'The name of your organization.', examples: ['Name1'] }),
    slug: Type.String({
      description:
        'A concise and unique identifier for your organization, derived from its `name`. It contains between 3 and 40 characters, limited to lowercase letters, digits and hyphens, and it starts and ends with a letter or a digit.',
      examples: ['name1'],
    }),
    created_at: Type.String({
      format: 'date-time',
      description:
        'The date of creation of your organization, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
      examples: ['2022-05-02T13:04:09Z'],
    }),
    webhook_url: Type.String({
      description:
        'The URL of the first webhook endpoint of your organization. This URL allows your organization to receive important messages, notifications, or data from the Lago system. It is an empty string when your organization has no webhook endpoint yet.',
      examples: ['https://webhook.brex.com'],
    }),
    webhook_urls: Type.Array(Type.String(), {
      description:
        'The URLs of every webhook endpoint of your organization, ordered by the Lago identifier of the endpoint. The first value is always the one returned in `webhook_url`.',
      examples: [['https://webhook.brex.com', 'https://webhook2.brex.com']],
    }),
    country: CountryOrNullSchema,
    default_currency: CurrencySchema,
    address_line1: Type.Union([
      Type.String({
        description: "The first line of your organization's billing address.",
        examples: ['100 Brex Street'],
      }),
      Type.Null(),
    ]),
    address_line2: Type.Union([
      Type.String({
        description: "The second line of your organization's billing address.",
        examples: [null],
      }),
      Type.Null(),
    ]),
    state: Type.Union([
      Type.String({
        description: "The state of your organization's billing address.",
        examples: ['NYC'],
      }),
      Type.Null(),
    ]),
    zipcode: Type.Union([
      Type.String({
        description: "The zipcode of your organization's billing address.",
        examples: ['10000'],
      }),
      Type.Null(),
    ]),
    email: Type.Union([
      Type.String({
        format: 'email',
        description: 'The email address of your organization used to bill your customers.',
        examples: ['brex@brex.com'],
      }),
      Type.Null(),
    ]),
    city: Type.Union([
      Type.String({
        description: "The city of your organization's billing address.",
        examples: ['New York'],
      }),
      Type.Null(),
    ]),
    legal_name: Type.Union([
      Type.String({ description: 'The legal name of your organization.', examples: [null] }),
      Type.Null(),
    ]),
    legal_number: Type.Union([
      Type.String({ description: 'The legal number of your organization.', examples: [null] }),
      Type.Null(),
    ]),
    document_numbering: Type.Union(
      [Type.Literal('per_customer'), Type.Literal('per_organization')],
      {
        description:
          "This parameter configures the method of incrementing invoice numbers for your customers.\n\n- `per_customer`: Invoice numbers are incremented individually for each customer. This means every customer will have their own unique sequence of invoice numbers, separate from other customers. It ensures that each customer's invoice numbers follow a distinct and isolated numbering pattern.\n- `per_organization`: Invoice number incrementation is made across your entire organization. Rather than individual sequences for each customer, all invoices within the organization follow a single, unified numbering system. This creates a continuous and organization-wide sequence for all invoice numbers. Invoices are incremented per month (dynamic value used is YYYYMM), and invoice numbers are reset at the end of each month.\n\nThe default value for `document_numbering` is set to `per_customer`, meaning that, unless changed, invoice numbers will increment uniquely for each customer.",
        examples: ['per_customer'],
      },
    ),
    document_number_prefix: Type.String({
      description:
        'Sets the prefix for invoices and credit notes. Default is the first three letters of your organization name plus the last four characters of your organization ID. Customizable within 1-10 characters, and automatically capitalized by Lago.',
      examples: ['ORG-1234'],
    }),
    payment_term: Type.Union([PaymentTermObjectSchema, Type.Null()], {
      description:
        "The structured payment term of the organization's default billing entity. It can only be changed through the billing entity endpoints.",
    }),
    net_payment_term: Type.Union([
      Type.Integer({
        description:
          "**Deprecated.** Use `payment_term` instead. Legacy alias of `payment_term`, expressed in days, read from the organization's default billing entity. It is the `days` of a `net` term, `0` for a `due_on_receipt` term, and `null` for every other term type.",
        examples: [30],
        deprecated: true,
      }),
      Type.Null(),
    ]),
    tax_identification_number: Type.Union([
      Type.String({
        description: 'The tax identification number of your organization.',
        examples: ['US123456789'],
      }),
      Type.Null(),
    ]),
    timezone: TimezoneSchema,
    email_settings: Type.Array(
      Type.Union([
        Type.Literal('invoice.finalized'),
        Type.Literal('credit_note.created'),
        Type.Literal('payment_receipt.created'),
      ]),
      {
        description:
          'Represents the email settings of the organization. It allows you to define which documents are sent by email. The field value determines the types of documents that trigger email notifications. Possible values are `invoice.finalized`, `credit_note.created` and `payment_receipt.created`.',
        examples: [['invoice.finalized', 'credit_note.created']],
      },
    ),
    customer_portal_locked_fields: Type.Array(
      Type.Union([
        Type.Literal('customer_type'),
        Type.Literal('document_locale'),
        Type.Literal('email'),
        Type.Literal('firstname'),
        Type.Literal('lastname'),
        Type.Literal('legal_name'),
        Type.Literal('name'),
        Type.Literal('tax_identification_number'),
        Type.Literal('address_line1'),
        Type.Literal('address_line2'),
        Type.Literal('city'),
        Type.Literal('country'),
        Type.Literal('state'),
        Type.Literal('zipcode'),
        Type.Literal('shipping_address'),
      ]),
      {
        description:
          'The customer fields that your customers cannot edit from the customer portal. Every other field of the list below stays editable. By default `country`, `zipcode` and `tax_identification_number` are locked, because they drive the EU tax rate applied to the customer.',
        examples: [['country', 'zipcode', 'tax_identification_number']],
      },
    ),
    billing_configuration: OrganizationBillingConfigurationSchema,
    taxes: Type.Array(TaxObjectSchema, { description: 'List of default organization taxes' }),
    finalize_zero_amount_invoice: Type.Boolean({
      description:
        'Indicates whether invoices with a zero total amount should be finalized. If set to true, zero amount invoices will be finalized. If set to false, zero amount invoices will not be finalized.',
      examples: [false],
    }),
    document_url_expiration_days: Type.Optional(
      Type.Integer({
        minimum: 30,
        maximum: 120,
        description:
          'The number of days a document download URL stays valid, counted from the date the document is anchored to. It applies to invoices, credit notes and payment receipts. An expired URL answers `410`.',
        examples: [30],
        default: 30,
      }),
    ),
    events_store: Type.Union([Type.Literal('clickhouse'), Type.Literal('postgres')], {
      description:
        'The store that holds the events of your organization. It is `clickhouse` when the ClickHouse event store is enabled for your organization, and `postgres` otherwise.',
      examples: ['clickhouse'],
    }),
  },
  { ref: 'OrganizationObject' },
)

export type OrganizationObject = Static<typeof OrganizationObjectSchema>

export const OrganizationSchema = Type.Object(
  { organization: OrganizationObjectSchema },
  { ref: 'Organization' },
)

export type Organization = Static<typeof OrganizationSchema>

export const OrganizationUpdateInputSchema = Type.Object(
  {
    organization: Type.Object({
      webhook_url: Type.Optional(
        Type.String({
          description:
            'Sets the URL of the first webhook endpoint of your organization. This URL allows your organization to receive important messages, notifications, or data from the Lago system. When your organization has no webhook endpoint yet, this creates one, with `jwt` as its signature algorithm. The value must be an HTTP or HTTPS URL with a host, and it must not already be used by another webhook endpoint of your organization.',
          examples: ['https://webhook.brex.com'],
        }),
      ),
      country: Type.Optional(CountryOrNullSchema),
      default_currency: Type.Optional(CurrencySchema),
      address_line1: Type.Optional(
        Type.Union([
          Type.String({
            description: "The first line of your organization's billing address.",
            examples: ['100 Brex Street'],
          }),
          Type.Null(),
        ]),
      ),
      address_line2: Type.Optional(
        Type.Union([
          Type.String({
            description: "The second line of your organization's billing address.",
            examples: [null],
          }),
          Type.Null(),
        ]),
      ),
      state: Type.Optional(
        Type.Union([
          Type.String({
            description: "The state of your organization's billing address.",
            examples: ['NYC'],
          }),
          Type.Null(),
        ]),
      ),
      zipcode: Type.Optional(
        Type.Union([
          Type.String({
            description: "The zipcode of your organization's billing address.",
            examples: ['10000'],
          }),
          Type.Null(),
        ]),
      ),
      email: Type.Optional(
        Type.Union([
          Type.String({
            format: 'email',
            description: 'The email address of your organization used to bill your customers.',
            examples: ['brex@brex.com'],
          }),
          Type.Null(),
        ]),
      ),
      city: Type.Optional(
        Type.Union([
          Type.String({
            description: "The city of your organization's billing address.",
            examples: ['New York'],
          }),
          Type.Null(),
        ]),
      ),
      legal_name: Type.Optional(
        Type.Union([
          Type.String({ description: 'The legal name of your organization.', examples: [null] }),
          Type.Null(),
        ]),
      ),
      legal_number: Type.Optional(
        Type.Union([
          Type.String({ description: 'The legal number of your organization.', examples: [null] }),
          Type.Null(),
        ]),
      ),
      document_numbering: Type.Optional(
        Type.Union([Type.Literal('per_customer'), Type.Literal('per_organization')], {
          description:
            "This parameter configures the method of incrementing invoice numbers for your customers.\n\n- `per_customer`: Invoice numbers are incremented individually for each customer. This means every customer will have their own unique sequence of invoice numbers, separate from other customers. It ensures that each customer's invoice numbers follow a distinct and isolated numbering pattern.\n- `per_organization`: Invoice number incrementation is made across your entire organization. Rather than individual sequences for each customer, all invoices within the organization follow a single, unified numbering system. This creates a continuous and organization-wide sequence for all invoice numbers. Invoices are incremented per month (dynamic value used is YYYYMM), and invoice numbers are reset at the end of each month.\n\nThe default value for `document_numbering` is set to `per_customer`, meaning that, unless changed, invoice numbers will increment uniquely for each customer.",
          examples: ['per_customer'],
        }),
      ),
      document_number_prefix: Type.Optional(
        Type.String({
          description:
            'Sets the prefix for invoices and credit notes. Default is the first three letters of your organization name plus the last four characters of your organization ID. Customizable within 1-10 characters, and automatically capitalized by Lago.',
          examples: ['ORG-1234'],
        }),
      ),
      net_payment_term: Type.Optional(
        Type.Integer({
          minimum: 0,
          maximum: 365,
          description:
            "**Deprecated.** Use `payment_term` on the billing entity endpoints instead. The net payment term, expressed in days, applied to the organization's default billing entity. It sets the billing entity's `payment_term` to a `net` term of that many days.",
          examples: [30],
          deprecated: true,
        }),
      ),
      tax_identification_number: Type.Optional(
        Type.Union([
          Type.String({
            description: 'The tax identification number of your organization.',
            examples: ['US123456789'],
          }),
          Type.Null(),
        ]),
      ),
      timezone: Type.Optional(TimezoneSchema),
      email_settings: Type.Optional(
        Type.Array(
          Type.Union([
            Type.Literal('invoice.finalized'),
            Type.Literal('credit_note.created'),
            Type.Literal('payment_receipt.created'),
          ]),
          {
            description:
              'Represents the email settings of the organization. It allows you to define which documents are sent by email. The field value determines the types of documents that trigger email notifications. Possible values are `invoice.finalized`, `credit_note.created` and `payment_receipt.created`. This is a premium feature, the value is ignored without a premium license.',
            examples: [['invoice.finalized', 'credit_note.created']],
          },
        ),
      ),
      customer_portal_locked_fields: Type.Optional(
        Type.Array(
          Type.Union([
            Type.Literal('customer_type'),
            Type.Literal('document_locale'),
            Type.Literal('email'),
            Type.Literal('firstname'),
            Type.Literal('lastname'),
            Type.Literal('legal_name'),
            Type.Literal('name'),
            Type.Literal('tax_identification_number'),
            Type.Literal('address_line1'),
            Type.Literal('address_line2'),
            Type.Literal('city'),
            Type.Literal('country'),
            Type.Literal('state'),
            Type.Literal('zipcode'),
            Type.Literal('shipping_address'),
          ]),
          {
            description:
              'Sets the customer fields that your customers cannot edit from the customer portal. Every other field of the list below stays editable. Sending this array replaces the current one, so send the full list. Duplicates are removed. By default `country`, `zipcode` and `tax_identification_number` are locked, because they drive the EU tax rate applied to the customer.',
            examples: [['country', 'zipcode', 'tax_identification_number']],
          },
        ),
      ),
      billing_configuration: Type.Optional(OrganizationBillingConfigurationSchema),
      finalize_zero_amount_invoice: Type.Optional(
        Type.Boolean({
          description:
            'Determines whether invoices with a zero total amount should be finalized. If set to true, zero amount invoices will be finalized. If set to false, zero amount invoices will not be finalized.',
          examples: [false],
        }),
      ),
      document_url_expiration_days: Type.Optional(
        Type.Integer({
          minimum: 30,
          maximum: 120,
          description:
            'Sets the number of days a document download URL stays valid, counted from the date the document is anchored to. It applies to invoices, credit notes and payment receipts. It must be between 30 and 120 days.',
          examples: [30],
          default: 30,
        }),
      ),
      slug: Type.Optional(
        Type.String({
          description:
            'A concise and unique identifier for your organization. It must contain between 3 and 40 characters, limited to lowercase letters, digits and hyphens, and it must start and end with a letter or a digit. Lago trims it and converts it to lowercase before saving it. A value already taken by another organization, or one of the names Lago reserves for its own routes, is rejected.',
          examples: ['name1'],
        }),
      ),
    }),
  },
  { ref: 'OrganizationUpdateInput' },
)

export type OrganizationUpdateInput = Static<typeof OrganizationUpdateInputSchema>

export const PaymentReceiptObjectSchema = Type.Object(
  {
    lago_id: Type.String({
      format: 'uuid',
      description: 'Unique identifier of the payment receipt, created by Lago.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    created_at: Type.String({
      format: 'date-time',
      description:
        'The date and time when the payment receipt was created. It is expressed in UTC format according to the ISO 8601 datetime standard. This field provides the timestamp for the exact moment when the payment receipt was initially created.',
      examples: ['2022-04-29T08:59:51Z'],
    }),
    number: Type.String({
      description: 'The unique number assigned to the payment receipt.',
      examples: ['LAG-1234-001-002'],
    }),
    file_url: Type.Union([
      Type.String({
        description:
          'The PDF file of the payment receipt. It is `null` while no PDF has been generated.',
        examples: ['https://getlago.com/payment_receipt/file'],
      }),
      Type.Null(),
    ]),
    xml_url: Type.Union([
      Type.String({
        description:
          'The e-invoicing XML file of the payment receipt. It is `null` while no XML file has been generated.',
        examples: ['https://getlago.com/payment_receipt/xml'],
      }),
      Type.Null(),
    ]),
    payment: PaymentObjectSchema,
  },
  { ref: 'PaymentReceiptObject' },
)

export type PaymentReceiptObject = Static<typeof PaymentReceiptObjectSchema>

export const PaymentReceiptsPaginatedSchema = Type.Object(
  { payment_receipts: Type.Array(PaymentReceiptObjectSchema), meta: PaginationMetaSchema },
  { ref: 'PaymentReceiptsPaginated' },
)

export type PaymentReceiptsPaginated = Static<typeof PaymentReceiptsPaginatedSchema>

export const PaymentReceiptSchema = Type.Object(
  { payment_receipt: PaymentReceiptObjectSchema },
  { ref: 'PaymentReceipt' },
)

export type PaymentReceipt = Static<typeof PaymentReceiptSchema>

export const PaymentRequestCreateInputSchema = Type.Object(
  {
    payment_request: Type.Object({
      external_customer_id: Type.String({
        description: 'The customer external unique identifier (provided by your own application).',
        examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
      }),
      email: Type.Optional(
        Type.String({
          format: 'email',
          description:
            "The email address used for sending dunning notifications. When omitted, the customer's own email address is used.",
          examples: ['dinesh@piedpiper.example'],
        }),
      ),
      lago_invoice_ids: Type.Array(
        Type.String({
          format: 'uuid',
          description:
            "Unique identifier assigned to the invoice within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the invoice's record within the Lago system.",
          examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
        }),
        {
          description:
            "A list of Lago IDs for the customer's overdue invoices to start the dunning process.",
        },
      ),
      payment_method: Type.Optional(PaymentMethodReferenceSchema),
    }),
  },
  { ref: 'PaymentRequestCreateInput' },
)

export type PaymentRequestCreateInput = Static<typeof PaymentRequestCreateInputSchema>

export const PaymentRequestSchema = Type.Object(
  { payment_request: PaymentRequestObjectSchema },
  { ref: 'PaymentRequest' },
)

export type PaymentRequest = Static<typeof PaymentRequestSchema>

export const PaymentCreateInputSchema = Type.Object(
  {
    payment: Type.Object({
      invoice_id: Type.String({
        format: 'uuid',
        description:
          'Unique identifier of the invoice the payment is recorded on, created by Lago.',
        examples: ['486b147a-02a1-4ccf-8603-f3541fc25e7a'],
      }),
      amount_cents: Type.Integer({
        minimum: 1,
        description: 'The payment amount in cents. It must be greater than zero.',
        examples: [100],
      }),
      reference: Type.String({
        maxLength: 40,
        description: 'Reference for the payment, such as the bank transfer or cheque number.',
        examples: ['ref1'],
      }),
      paid_at: Type.Optional(
        Type.String({
          format: 'date',
          description:
            "The date the payment was made. It is returned as the payment's `created_at`. When omitted, the date and time of the request is used.",
          examples: ['2025-02-20'],
        }),
      ),
    }),
  },
  { ref: 'PaymentCreateInput' },
)

export type PaymentCreateInput = Static<typeof PaymentCreateInputSchema>

export const PaymentSchema = Type.Object({ payment: PaymentObjectSchema }, { ref: 'Payment' })

export type Payment = Static<typeof PaymentSchema>

export const MinimumCommitmentObjectSchema = Type.Union([
  Type.Object(
    {
      lago_id: Type.String({
        format: 'uuid',
        description: 'Unique identifier of the minimum commitment, created by Lago.',
        examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
      }),
      plan_code: Type.Optional(
        Type.String({
          description: 'The unique code representing the plan to be attached to the customer.',
          examples: ['premium'],
        }),
      ),
      amount_cents: Type.Integer({
        description: 'The amount of the minimum commitment in cents.',
        examples: [100000],
      }),
      invoice_display_name: Type.Optional(
        Type.Union([
          Type.String({
            description:
              'Specifies the name that will be displayed on an invoice. If no value is set for this field, the default name will be used as the display name.',
            examples: ['Minimum Commitment (C1)'],
          }),
          Type.Null(),
        ]),
      ),
      interval: Type.Optional(
        Type.Union(
          [
            Type.Literal('weekly'),
            Type.Literal('monthly'),
            Type.Literal('quarterly'),
            Type.Literal('semiannual'),
            Type.Literal('yearly'),
          ],
          {
            description:
              'The interval used for recurring billing. It represents the frequency at which subscription billing occurs. The interval can be one of the following values: `yearly`, `semiannual`, `quarterly`, `monthly` or `weekly`.',
            examples: ['monthly'],
          },
        ),
      ),
      created_at: Type.String({
        format: 'date-time',
        description:
          'The date and time when the minimum commitment was created. It is expressed in UTC format according to the ISO 8601 datetime standard. This field provides the timestamp for the exact moment when the minimum commitment was initially created.',
        examples: ['2022-04-29T08:59:51Z'],
      }),
      updated_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description:
            'The date and time when the minimum commitment was updated. It is expressed in UTC format according to the ISO 8601 datetime standard. This field provides the timestamp for the exact moment when the minimum commitment was initially created.',
          examples: ['2022-04-29T08:59:51Z'],
        }),
      ),
      taxes: Type.Optional(
        Type.Array(TaxObjectSchema, {
          description: 'All taxes applied to the minimum commitment.',
        }),
      ),
    },
    { ref: 'MinimumCommitmentObject' },
  ),
  Type.Null(),
])

export type MinimumCommitmentObject = Static<typeof MinimumCommitmentObjectSchema>

export const ChargePropertiesSchema = Type.Object(
  {
    grouped_by: Type.Optional(
      Type.Array(Type.String(), {
        description:
          '**Deprecated.** Replaced by `pricing_group_keys`.\nThe list of event properties that are used to group the events on the invoice for a `standard` charge model.',
        examples: [['agent_name']],
        deprecated: true,
      }),
    ),
    pricing_group_keys: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The list of event properties that are used to group the events on the invoice.',
        examples: [['agent_name']],
      }),
    ),
    graduated_ranges: Type.Optional(
      Type.Array(
        Type.Object({
          from_value: Type.Integer({
            description:
              "Specifies the lower value of a tier for a `graduated` charge model. It must be either 0 or the previous range's `to_value + 1` to maintain the proper sequence of values.",
            examples: [0],
          }),
          to_value: Type.Union([
            Type.Integer({
              description:
                'Specifies the highest value of a tier for a `graduated` charge model.\n- This value must be higher than the from_value of the same tier.\n- This value must be null for the last tier.',
              examples: [10],
            }),
            Type.Null(),
          ]),
          flat_amount: Type.String({
            pattern: '^[0-9]+.?[0-9]*$',
            description:
              'The flat amount for a whole tier, excluding tax, for a `graduated` charge model. It is expressed as a decimal value.',
            examples: ['10'],
          }),
          per_unit_amount: Type.String({
            pattern: '^[0-9]+.?[0-9]*$',
            description:
              'The unit price, excluding tax, for a specific tier of a `graduated` charge model. It is expressed as a decimal value.',
            examples: ['0.5'],
          }),
        }),
        {
          description:
            'Graduated ranges, sorted from bottom to top tiers, used for a `graduated` charge model.',
        },
      ),
    ),
    graduated_percentage_ranges: Type.Optional(
      Type.Array(
        Type.Object({
          from_value: Type.Integer({
            description:
              "Specifies the lower value of a tier for a `graduated_percentage` charge model. It must be either 0 or the previous range's `to_value + 1` to maintain the proper sequence of values.",
            examples: [0],
          }),
          to_value: Type.Union([
            Type.Integer({
              description:
                'Specifies the highest value of a tier for a `graduated_percentage` charge model.\n- This value must be higher than the from_value of the same tier.\n- This value must be null for the last tier.',
              examples: [10],
            }),
            Type.Null(),
          ]),
          rate: Type.String({
            description:
              'The percentage rate that is applied to the amount of each transaction in the tier for a `graduated_percentage` charge model. It is expressed as a decimal value.',
            examples: ['1'],
          }),
          flat_amount: Type.String({
            description:
              'The flat amount for a whole tier, excluding tax, for a `graduated_percentage` charge model. It is expressed as a decimal value.',
            examples: ['10'],
          }),
        }),
        {
          description:
            'Graduated percentage ranges, sorted from bottom to top tiers, used for a `graduated_percentage` charge model.',
        },
      ),
    ),
    amount: Type.Optional(
      Type.String({
        pattern: '^[0-9]+.?[0-9]*$',
        description:
          '- The unit price, excluding tax, for a `standard` charge model. It is expressed as a decimal value.\n- The amount, excluding tax, for a complete set of units in a `package` charge model. It is expressed as a decimal value.',
        examples: ['30'],
      }),
    ),
    free_units: Type.Optional(
      Type.Integer({
        description:
          'The quantity of units that are provided free of charge for each billing period in a `package` charge model. This field specifies the number of units that customers can use without incurring any additional cost during each billing cycle.',
        examples: [100],
      }),
    ),
    package_size: Type.Optional(
      Type.Integer({
        description:
          'The quantity of units included in each pack or set for a `package` charge model. It indicates the number of units that are bundled together as a single package or set within the pricing structure.',
        examples: [1000],
      }),
    ),
    rate: Type.Optional(
      Type.String({
        pattern: '^[0-9]+.?[0-9]*$',
        description:
          'The percentage rate that is applied to the amount of each transaction for a `percentage` charge model. It is expressed as a decimal value.',
        examples: ['1'],
      }),
    ),
    fixed_amount: Type.Optional(
      Type.String({
        pattern: '^[0-9]+.?[0-9]*$',
        description:
          'The fixed fee that is applied to each transaction for a `percentage` charge model. It is expressed as a decimal value.',
        examples: ['0.5'],
      }),
    ),
    free_units_per_events: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'The count of transactions that are not impacted by the `percentage` rate and fixed fee in a percentage charge model. This field indicates the number of transactions that are exempt from the calculation of charges based on the specified percentage rate and fixed fee.',
          examples: [5],
        }),
        Type.Null(),
      ]),
    ),
    free_units_per_total_aggregation: Type.Optional(
      Type.Union([
        Type.String({
          pattern: '^[0-9]+.?[0-9]*$',
          description:
            'The transaction amount that is not impacted by the `percentage` rate and fixed fee in a percentage charge model. This field indicates the portion of the transaction amount that is exempt from the calculation of charges based on the specified percentage rate and fixed fee.',
          examples: ['500'],
        }),
        Type.Null(),
      ]),
    ),
    per_transaction_max_amount: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Specifies the maximum allowable spending for a single transaction. Working as a transaction cap.',
          examples: ['3.75'],
        }),
        Type.Null(),
      ]),
    ),
    per_transaction_min_amount: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Specifies the minimum allowable spending for a single transaction. Working as a transaction floor.',
          examples: ['1.75'],
        }),
        Type.Null(),
      ]),
    ),
    volume_ranges: Type.Optional(
      Type.Array(
        Type.Object({
          from_value: Type.Integer({
            description:
              "Specifies the lower value of a tier for a `volume` charge model. It must be either 0 or the previous range's `to_value + 1` to maintain the proper sequence of values.",
            examples: [0],
          }),
          to_value: Type.Union([
            Type.Integer({
              description:
                'Specifies the highest value of a tier for a `volume` charge model.\n- This value must be higher than the `from_value` of the same tier.\n- This value must be `null` for the last tier.',
              examples: [10],
            }),
            Type.Null(),
          ]),
          flat_amount: Type.String({
            pattern: '^[0-9]+.?[0-9]*$',
            description:
              'The flat amount for a whole tier, excluding tax, for a `volume` charge model. It is expressed as a decimal value.',
            examples: ['10'],
          }),
          per_unit_amount: Type.String({
            pattern: '^[0-9]+.?[0-9]*$',
            description:
              'The unit price, excluding tax, for a specific tier of a `volume` charge model. It is expressed as a decimal value.',
            examples: ['0.5'],
          }),
        }),
        {
          description:
            'Volume ranges, sorted from bottom to top tiers, used for a `volume` charge model.',
        },
      ),
    ),
  },
  { ref: 'ChargeProperties' },
)

export type ChargeProperties = Static<typeof ChargePropertiesSchema>

export const ChargeObjectPropertiesSchema = Type.Intersect(
  [
    ChargePropertiesSchema,
    Type.Object({
      presentation_group_keys: Type.Optional(
        Type.Array(
          Type.Object({
            value: Type.Optional(
              Type.String({ description: 'The event property to group by.', examples: ['region'] }),
            ),
            options: Type.Optional(
              Type.Object({
                display_in_invoice: Type.Optional(Type.Boolean({ examples: [true] })),
              }),
            ),
          }),
          {
            description:
              'Groups usage into sub-items on invoices for display only, without affecting pricing or aggregation.',
            examples: [[{ value: 'region', options: { display_in_invoice: true } }]],
          },
        ),
      ),
    }),
  ],
  { ref: 'ChargeObjectProperties' },
)

export type ChargeObjectProperties = Static<typeof ChargeObjectPropertiesSchema>

export const ChargeFilterObjectSchema = Type.Object(
  {
    lago_id: Type.String({
      format: 'uuid',
      description: 'Unique identifier of the charge filter, created by Lago.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    charge_code: Type.String({
      description: 'Unique code identifying the charge this filter belongs to.',
      examples: ['api_requests_charge'],
    }),
    invoice_display_name: Type.Union([
      Type.String({
        description:
          'Specifies the name that will be displayed on an invoice. If no value is set for this field, the values of the filter will be used as the default display name.',
        examples: ['AWS'],
      }),
      Type.Null(),
    ]),
    properties: ChargePropertiesSchema,
    values: Type.Record(Type.String(), Type.Array(Type.String()), {
      description:
        'List of possible filter values. The key and values must match one of the billable metric filters.',
      examples: [{ region: ['us-east-1'] }],
    }),
  },
  {
    ref: 'ChargeFilterObject',
    description:
      'Values used to apply differentiated pricing based on additional event properties.',
  },
)

export type ChargeFilterObject = Static<typeof ChargeFilterObjectSchema>

export const ChargeObjectSchema = Type.Object(
  {
    lago_id: Type.String({
      format: 'uuid',
      description: 'Unique identifier of charge, created by Lago.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    lago_billable_metric_id: Type.String({
      format: 'uuid',
      description: 'Unique identifier of the billable metric created by Lago.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    code: Type.Optional(
      Type.String({
        description: 'Unique code identifying the charge within the plan.',
        examples: ['api_requests_charge'],
      }),
    ),
    billable_metric_code: Type.String({
      description: 'Unique code identifying a billable metric.',
      examples: ['requests'],
    }),
    invoice_display_name: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the actual charge will be used as the default display name.',
          examples: ['Setup'],
        }),
        Type.Null(),
      ]),
    ),
    created_at: Type.String({
      format: 'date-time',
      description:
        'The date and time when the charge was created. It is expressed in UTC format according to the ISO 8601 datetime standard.',
      examples: ['2022-09-14T16:35:31Z'],
    }),
    charge_model: ChargeModelEnumSchema,
    pay_in_advance: Type.Boolean({
      description:
        'This field determines the billing timing for this specific usage-based charge. When set to `true`, the charge is due and invoiced immediately. Conversely, when set to `false`, the charge is due and invoiced at the end of each billing period.',
      examples: [true],
    }),
    invoiceable: Type.Boolean({
      description:
        'This field specifies whether the charge should be included in a proper invoice. If set to `false`, no invoice will be issued for this charge. You can only set it to `false` when `pay_in_advance` is `true`.',
      examples: [true],
    }),
    regroup_paid_fees: Type.Union([
      Type.Literal('invoice', {
        description:
          'This setting can only be configured if `pay_in_advance` is `true` and `invoiceable` is `false`.\nThis field determines whether and when the charge fee should be included in\nthe invoice. If `null`, no invoice will be issued for this charge fee.\nIf `invoice`, an invoice will be generated at the end of the period,\nconsolidating all charge fees with a succeeded payment status.',
        examples: ['invoice'],
      }),
      Type.Null(),
    ]),
    prorated: Type.Boolean({
      description:
        'Specifies whether a charge is prorated based on the remaining number of days in the billing period or billed fully.\n\n- If set to `true`, the charge is prorated based on the remaining days in the current billing period.\n- If set to `false`, the charge is billed in full.\n- If not defined in the request, default value is `false`.',
      examples: [false],
    }),
    min_amount_cents: Type.Integer({
      description:
        'The minimum spending amount required for the charge, measured in cents and excluding any applicable taxes. It indicates the minimum amount that needs to be charged for each billing period.',
      examples: [1200],
    }),
    properties: ChargeObjectPropertiesSchema,
    filters: Type.Array(ChargeFilterObjectSchema, {
      description:
        'List of filters used to apply differentiated pricing based on additional event properties.',
    }),
    taxes: Type.Optional(
      Type.Array(TaxObjectSchema, { description: 'All taxes applied to the charge.' }),
    ),
    applied_pricing_unit: Type.Optional(
      Type.Union([
        Type.Object(
          {
            code: Type.String({
              description: 'The code of the pricing unit.',
              examples: ['unit_code'],
            }),
            conversion_rate: Type.String({
              description: "The conversion rate from pricing units to the plan's currency.",
              examples: ['0.5'],
            }),
          },
          { description: 'The pricing unit applied to the charge.' },
        ),
        Type.Null(),
      ]),
    ),
    accepts_target_wallet: Type.Optional(
      Type.Boolean({
        description:
          'Specifies whether the charge accepts a target wallet for prepaid credits deduction.\nWhen `true`, events may include a `target_wallet_code` in their `properties` to direct credit deduction to a specific wallet.\nThis field requires a premium integration.',
        examples: [false],
      }),
    ),
    lago_parent_id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'Unique identifier of the parent charge (if this is an override).',
          examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'ChargeObject' },
)

export type ChargeObject = Static<typeof ChargeObjectSchema>

export const FixedChargePropertiesSchema = Type.Object(
  {
    amount: Type.Optional(
      Type.String({
        pattern: '^[0-9]+.?[0-9]*$',
        description:
          '- The unit price, excluding tax, for a `standard` charge model. It is expressed as a decimal value.\n- The amount, excluding tax, for a complete set of units in a `package` charge model. It is expressed as a decimal value.',
        examples: ['30'],
      }),
    ),
    graduated_ranges: Type.Optional(
      Type.Array(
        Type.Object({
          from_value: Type.Integer({
            description:
              "Specifies the lower value of a tier for a `graduated` charge model. It must be either 0 or the previous range's `to_value + 1` to maintain the proper sequence of values.",
            examples: [0],
          }),
          to_value: Type.Union([
            Type.Integer({
              description:
                'Specifies the highest value of a tier for a `graduated` charge model.\n- This value must be higher than the from_value of the same tier.\n- This value must be null for the last tier.',
              examples: [10],
            }),
            Type.Null(),
          ]),
          flat_amount: Type.String({
            pattern: '^[0-9]+.?[0-9]*$',
            description:
              'The flat amount for a whole tier, excluding tax, for a `graduated` charge model. It is expressed as a decimal value.',
            examples: ['10'],
          }),
          per_unit_amount: Type.String({
            pattern: '^[0-9]+.?[0-9]*$',
            description:
              'The unit price, excluding tax, for a specific tier of a `graduated` charge model. It is expressed as a decimal value.',
            examples: ['0.5'],
          }),
        }),
        {
          description:
            'Graduated ranges, sorted from bottom to top tiers, used for a `graduated` charge model.',
        },
      ),
    ),
    volume_ranges: Type.Optional(
      Type.Array(
        Type.Object({
          from_value: Type.Integer({
            description:
              "Specifies the lower value of a tier for a `volume` charge model. It must be either 0 or the previous range's `to_value + 1` to maintain the proper sequence of values.",
            examples: [0],
          }),
          to_value: Type.Union([
            Type.Integer({
              description:
                'Specifies the highest value of a tier for a `volume` charge model.\n- This value must be higher than the `from_value` of the same tier.\n- This value must be `null` for the last tier.',
              examples: [10],
            }),
            Type.Null(),
          ]),
          flat_amount: Type.String({
            pattern: '^[0-9]+.?[0-9]*$',
            description:
              'The flat amount for a whole tier, excluding tax, for a `volume` charge model. It is expressed as a decimal value.',
            examples: ['10'],
          }),
          per_unit_amount: Type.String({
            pattern: '^[0-9]+.?[0-9]*$',
            description:
              'The unit price, excluding tax, for a specific tier of a `volume` charge model. It is expressed as a decimal value.',
            examples: ['0.5'],
          }),
        }),
        {
          description:
            'Volume ranges, sorted from bottom to top tiers, used for a `volume` charge model.',
        },
      ),
    ),
  },
  { ref: 'FixedChargeProperties' },
)

export type FixedChargeProperties = Static<typeof FixedChargePropertiesSchema>

export const FixedChargeObjectSchema = Type.Object(
  {
    lago_id: Type.String({
      format: 'uuid',
      description: 'Unique identifier of the fixed charge, created by Lago.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    lago_add_on_id: Type.String({
      format: 'uuid',
      description: 'Unique identifier of the add-on associated with this fixed charge.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    invoice_display_name: Type.Union([
      Type.String({
        description:
          'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the actual charge will be used as the default display name.',
        examples: ['Setup fee'],
      }),
      Type.Null(),
    ]),
    add_on_code: Type.String({
      description: 'Unique code used to identify the add-on.',
      examples: ['setup_fee'],
    }),
    created_at: Type.String({
      format: 'date-time',
      description:
        'The date and time when the fixed charge was created. It is expressed in UTC format according to the ISO 8601 datetime standard.',
      examples: ['2023-06-27T19:43:42Z'],
    }),
    code: Type.String({
      description: 'Unique code for the fixed charge.',
      examples: ['setup_fee'],
    }),
    charge_model: Type.Union(
      [Type.Literal('standard'), Type.Literal('graduated'), Type.Literal('volume')],
      {
        description:
          'The charge model for the fixed charge. Only `standard`, `graduated`, and `volume` models are supported for fixed charges.',
        examples: ['standard'],
      },
    ),
    pay_in_advance: Type.Boolean({
      description:
        'This field determines the billing timing for this fixed charge. When set to `true`, the charge is due and invoiced immediately. Conversely, when set to false, the charge is due and invoiced at the end of each billing period.',
      examples: [false],
    }),
    prorated: Type.Boolean({
      description:
        'Specifies whether a fixed charge is prorated based on the remaining number of days in the billing period or billed fully.\n\n- If set to `true`, the charge is prorated based on the remaining days in the current billing period.\n- If set to `false`, the charge is billed in full.\n- If not defined in the request, default value is `false`.\n',
      examples: [false],
    }),
    properties: FixedChargePropertiesSchema,
    units: Type.String({
      description:
        'The number of units for the fixed charge, as a decimal string.\n\nWhen retrieved through a subscription-scoped endpoint (e.g. `GET /subscriptions/{external_id}/fixed_charges`), this reflects the per-subscription unit override when one exists, and falls back to the plan-level units otherwise. Plan-scoped endpoints always return the plan-level units.',
      examples: ['1.0'],
    }),
    lago_parent_id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'Unique identifier of the parent fixed charge (for plan versions).',
          examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
        }),
        Type.Null(),
      ]),
    ),
    taxes: Type.Optional(
      Type.Array(TaxObjectSchema, { description: 'List of taxes applied to the fixed charge.' }),
    ),
  },
  { ref: 'FixedChargeObject' },
)

export type FixedChargeObject = Static<typeof FixedChargeObjectSchema>

export const ApplicableUsageThresholdSchema = Type.Object(
  {
    threshold_display_name: Type.Union([
      Type.String({
        description: 'The display name of the usage threshold.',
        examples: ['Threshold 1'],
      }),
      Type.Null(),
    ]),
    amount_cents: Type.Integer({
      description: 'The amount to reach to trigger a `progressive_billing` invoice.',
      examples: [10000],
    }),
    recurring: Type.Boolean({
      description:
        'This field when set to `true` indicates that a `progressive_billing` invoice will be created every time the lifetime usage increases by the specified amount.',
      examples: [true],
    }),
  },
  { ref: 'ApplicableUsageThreshold' },
)

export type ApplicableUsageThreshold = Static<typeof ApplicableUsageThresholdSchema>

export const PlanEntitlementPrivilegeObjectSchema = Type.Intersect(
  [
    FeaturePrivilegeObjectSchema,
    Type.Object({
      value: Type.Union(
        [
          Type.Integer({ description: 'Value for integer type privileges' }),
          Type.Boolean({ description: 'Value for boolean type privileges' }),
          Type.String({ description: 'Value for string or select type privileges' }),
        ],
        {
          description:
            "Value assigned to this privilege in the entitlement. Type depends on the privilege's value_type.",
          examples: [10],
        },
      ),
    }),
  ],
  { ref: 'PlanEntitlementPrivilegeObject' },
)

export type PlanEntitlementPrivilegeObject = Static<typeof PlanEntitlementPrivilegeObjectSchema>

export const PlanEntitlementObjectSchema = Type.Object(
  {
    code: Type.String({
      description: 'Unique code used to identify the feature. Max 255 characters.',
      examples: ['seats'],
    }),
    name: Type.Union([
      Type.String({
        description: 'Name of the feature. Max 255 characters.',
        examples: ['Number of seats'],
      }),
      Type.Null(),
    ]),
    description: Type.Union([
      Type.String({
        description: 'Description of the feature. Max 600 characters.',
        examples: ['Number of users of the account'],
      }),
      Type.Null(),
    ]),
    privileges: Type.Array(PlanEntitlementPrivilegeObjectSchema, {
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
  },
  { ref: 'PlanEntitlementObject' },
)

export type PlanEntitlementObject = Static<typeof PlanEntitlementObjectSchema>

export const PlanEntitlementSchema = Type.Object(
  { entitlement: PlanEntitlementObjectSchema },
  { ref: 'PlanEntitlement' },
)

export type PlanEntitlement = Static<typeof PlanEntitlementSchema>

export const PlanObjectSchema = Type.Object(
  {
    lago_id: Type.String({
      format: 'uuid',
      description: 'Unique identifier of the plan created by Lago.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    name: Type.String({ description: 'The name of the plan.', examples: ['Startup'] }),
    invoice_display_name: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the plan will be used as the default display name.',
          examples: ['Startup plan'],
        }),
        Type.Null(),
      ]),
    ),
    created_at: Type.String({
      format: 'date-time',
      description:
        'The date and time when the plan was created. It is expressed in UTC format according to the ISO 8601 datetime standard. This field provides the timestamp for the exact moment when the plan was initially created.',
      examples: ['2023-06-27T19:43:42Z'],
    }),
    code: Type.String({
      description:
        'The code of the plan. It serves as a unique identifier associated with a particular plan. The code is typically used for internal or system-level identification purposes, like assigning a subscription, for instance.',
      examples: ['startup'],
    }),
    interval: Type.Union(
      [
        Type.Literal('weekly'),
        Type.Literal('monthly'),
        Type.Literal('quarterly'),
        Type.Literal('semiannual'),
        Type.Literal('yearly'),
      ],
      {
        description:
          'The interval used for recurring billing. It represents the frequency at which subscription billing occurs. The interval can be one of the following values: `yearly`, `semiannual`, `quarterly`, `monthly` or `weekly`.',
        examples: ['monthly'],
      },
    ),
    description: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The description on the plan.',
          examples: ['Plan for early stage startups.'],
        }),
        Type.Null(),
      ]),
    ),
    amount_cents: Type.Integer({
      description:
        'The base cost of the plan, excluding any applicable taxes, that is billed on a recurring basis. This value is defined at 0 if your plan is a pay-as-you-go plan.',
      examples: [10000],
    }),
    amount_currency: CurrencySchema,
    trial_period: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'The duration in days during which the base cost of the plan is offered for free.',
          examples: [5],
        }),
        Type.Null(),
      ]),
    ),
    pay_in_advance: Type.Optional(
      Type.Boolean({
        description:
          'This field determines the billing timing for the plan. When set to `true`, the base cost of the plan is due at the beginning of each billing period. Conversely, when set to `false`, the base cost of the plan is due at the end of each billing period.',
        examples: [true],
      }),
    ),
    bill_charges_monthly: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            "This field, when set to `true`, enables to invoice usage-based charges on monthly basis, even if the cadence of the plan is yearly or semiannual. This allows customers to pay charges overage on a monthly basis. This can be set to true only if the plan's interval is `yearly` or `semiannual`.",
          examples: [null],
        }),
        Type.Null(),
      ]),
    ),
    bill_fixed_charges_monthly: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            "This field, when set to `true`, enables to invoice fixed charges on monthly basis, even if the cadence of the plan is yearly or semiannual. This allows customers to pay fixed charges on a monthly basis. This can be set to true only if the plan's interval is `yearly` or `semiannual`.",
          examples: [null],
        }),
        Type.Null(),
      ]),
    ),
    parent_id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description:
            'Unique identifier of the parent plan, created by Lago. It is set on plans that override a parent plan for a single subscription, and `null` on standard plans.',
          examples: [null],
        }),
        Type.Null(),
      ]),
    ),
    pending_deletion: Type.Optional(
      Type.Boolean({
        description:
          'This field is set to `true` when the plan is scheduled for deletion but still attached to subscriptions that have to be billed first.',
        examples: [false],
      }),
    ),
    minimum_commitment: Type.Optional(MinimumCommitmentObjectSchema),
    charges: Type.Optional(
      Type.Array(ChargeObjectSchema, {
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
      }),
    ),
    fixed_charges: Type.Optional(
      Type.Array(FixedChargeObjectSchema, {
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
      }),
    ),
    taxes: Type.Optional(
      Type.Array(TaxObjectSchema, { description: 'All taxes applied to the plan.' }),
    ),
    usage_thresholds: Type.Optional(
      Type.Array(UsageThresholdObjectSchema, {
        description: 'List of usage thresholds applied to the plan.',
      }),
    ),
    applicable_usage_thresholds: Type.Optional(
      Type.Array(ApplicableUsageThresholdSchema, {
        description:
          'List of usage thresholds that actually apply to the plan. For an overriding plan these are inherited from its parent plan; for a standard plan they match `usage_thresholds`. It is not returned in the plan webhooks.',
      }),
    ),
    entitlements: Type.Optional(
      Type.Array(PlanEntitlementSchema, {
        description:
          'List of all feature entitlements and their privileges available for this plan. It is not returned with the `plan.deleted` webhook, nor on the plan nested in a subscription.',
      }),
    ),
    metadata: Type.Optional(MetadataObjectSchema),
  },
  { ref: 'PlanObject' },
)

export type PlanObject = Static<typeof PlanObjectSchema>

export const PlansPaginatedSchema = Type.Object(
  { plans: Type.Array(PlanObjectSchema), meta: PaginationMetaSchema },
  { ref: 'PlansPaginated' },
)

export type PlansPaginated = Static<typeof PlansPaginatedSchema>

export const MinimumCommitmentInputSchema = Type.Union([
  Type.Object(
    {
      amount_cents: Type.Integer({
        description: 'The amount of the minimum commitment in cents.',
        examples: [100000],
      }),
      invoice_display_name: Type.Optional(
        Type.String({
          description:
            'Specifies the name that will be displayed on an invoice. If no value is set for this field, the default name will be used as the display name.',
          examples: ['Minimum Commitment (C1)'],
        }),
      ),
      tax_codes: Type.Optional(TaxCodesSchema),
    },
    { ref: 'MinimumCommitmentInput', description: 'Minimum commitment for this plan.' },
  ),
  Type.Null(),
])

export type MinimumCommitmentInput = Static<typeof MinimumCommitmentInputSchema>

export const ChargeFilterInputSchema = Type.Object(
  {
    invoice_display_name: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Specifies the name that will be displayed on an invoice. If no value is set for this field, the values of the filter will be used as the default display name.',
          examples: ['AWS'],
        }),
        Type.Null(),
      ]),
    ),
    properties: Type.Optional(ChargePropertiesSchema),
    values: Type.Record(Type.String(), Type.Array(Type.String()), {
      description:
        'List of possible filter values. The key and values must match one of the billable metric filters.',
      examples: [{ region: ['us-east-1'] }],
    }),
  },
  {
    ref: 'ChargeFilterInput',
    description:
      'Values used to apply differentiated pricing based on additional event properties.',
  },
)

export type ChargeFilterInput = Static<typeof ChargeFilterInputSchema>

export const UsageThresholdInputSchema = Type.Object(
  {
    threshold_display_name: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The display name of the usage threshold.',
          examples: ['Threshold 1'],
        }),
        Type.Null(),
      ]),
    ),
    amount_cents: Type.Integer({
      description: 'The amount to reach to trigger a `progressive_billing` invoice.',
      examples: [10000],
    }),
    recurring: Type.Optional(
      Type.Boolean({
        description:
          'This field when set to `true` indicates that a `progressive_billing` invoice will be created every time the lifetime usage increases by the specified amount.',
        examples: [true],
        default: false,
      }),
    ),
  },
  { ref: 'UsageThresholdInput' },
)

export type UsageThresholdInput = Static<typeof UsageThresholdInputSchema>

export const PlanCreateInputSchema = Type.Object(
  {
    plan: Type.Object({
      name: Type.String({ description: 'The name of the plan.', examples: ['Startup'] }),
      invoice_display_name: Type.Optional(
        Type.Union([
          Type.String({
            description:
              'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the plan will be used as the default display name.',
            examples: ['Startup plan'],
          }),
          Type.Null(),
        ]),
      ),
      code: Type.String({
        description:
          'The code of the plan. It serves as a unique identifier associated with a particular plan. The code is typically used for internal or system-level identification purposes, like assigning a subscription, for instance.',
        examples: ['startup'],
      }),
      interval: Type.Union(
        [
          Type.Literal('weekly'),
          Type.Literal('monthly'),
          Type.Literal('quarterly'),
          Type.Literal('semiannual'),
          Type.Literal('yearly'),
        ],
        {
          description:
            'The interval used for recurring billing. It represents the frequency at which subscription billing occurs. The interval can be one of the following values: `yearly`, `semiannual`, `quarterly`, `monthly`, or `weekly`.',
          examples: ['monthly'],
        },
      ),
      description: Type.Optional(
        Type.Union([
          Type.String({
            description: 'The description on the plan.',
            examples: ['Plan for early stage startups.'],
          }),
          Type.Null(),
        ]),
      ),
      amount_cents: Type.Integer({
        description:
          'The base cost of the plan, excluding any applicable taxes, that is billed on a recurring basis. This value is defined at 0 if your plan is a pay-as-you-go plan.',
        examples: [10000],
      }),
      amount_currency: CurrencySchema,
      trial_period: Type.Optional(
        Type.Union([
          Type.Number({
            description:
              'The duration in days during which the base cost of the plan is offered for free.',
            examples: [5],
          }),
          Type.Null(),
        ]),
      ),
      pay_in_advance: Type.Boolean({
        description:
          'This field determines the billing timing for the plan. When set to `true`, the base cost of the plan is due at the beginning of each billing period. Conversely, when set to `false`, the base cost of the plan is due at the end of each billing period.',
        examples: [true],
      }),
      bill_charges_monthly: Type.Optional(
        Type.Union([
          Type.Boolean({
            description:
              "This field, when set to `true`, enables to invoice usage-based charges on monthly basis, even if the cadence of the plan is `yearly` or `semiannual`. This allows customers to pay charges overage on a monthly basis. This can be set to true only if the plan's interval is `yearly` or `semiannual`.",
            examples: [null],
          }),
          Type.Null(),
        ]),
      ),
      bill_fixed_charges_monthly: Type.Optional(
        Type.Union([
          Type.Boolean({
            description:
              "This field, when set to `true`, enables to invoice fixed charges on monthly basis, even if the cadence of the plan is `yearly` or `semiannual`. This allows customers to pay fixed charges on a monthly basis. This can be set to true only if the plan's interval is `yearly` or `semiannual`.",
            examples: [null],
          }),
          Type.Null(),
        ]),
      ),
      tax_codes: Type.Optional(TaxCodesSchema),
      minimum_commitment: Type.Optional(MinimumCommitmentInputSchema),
      charges: Type.Optional(
        Type.Array(
          Type.Object({
            billable_metric_id: Type.String({
              format: 'uuid',
              description: 'Unique identifier of the billable metric created by Lago.',
              examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
            }),
            code: Type.Optional(
              Type.String({
                description:
                  'Unique code identifying the charge within the plan. If not provided, it is generated from the code of the billable metric.',
                examples: ['api_requests_charge'],
              }),
            ),
            charge_model: ChargeModelEnumSchema,
            pay_in_advance: Type.Optional(
              Type.Boolean({
                description:
                  'This field determines the billing timing for this specific usage-based charge. When set to `true`, the charge is due and invoiced immediately. Conversely, when set to false, the charge is due and invoiced at the end of each billing period.',
                examples: [false],
              }),
            ),
            invoiceable: Type.Optional(
              Type.Boolean({
                description:
                  'This field specifies whether the charge should be included in a proper invoice. If set to false, no invoice will be issued for this charge. You can only set it to `false` when `pay_in_advance` is `true`.',
                examples: [true],
              }),
            ),
            regroup_paid_fees: Type.Optional(
              Type.Union([
                Type.Literal('invoice', {
                  description:
                    'This setting can only be configured if `pay_in_advance` is `true` and `invoiceable` is `false`.\nThis field determines whether and when the charge fee should be included in\nthe invoice. If `null`, no invoice will be issued for this charge fee.\nIf `invoice`, an invoice will be generated at the end of the period,\nconsolidating all charge fees with a succeeded payment status.',
                  examples: ['invoice'],
                }),
                Type.Null(),
              ]),
            ),
            invoice_display_name: Type.Optional(
              Type.String({
                description:
                  'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the actual charge will be used as the default display name.',
                examples: ['Setup'],
              }),
            ),
            prorated: Type.Optional(
              Type.Boolean({
                description:
                  'Specifies whether a charge is prorated based on the remaining number of days in the billing period or billed fully.\n\n- If set to `true`, the charge is prorated based on the remaining days in the current billing period.\n- If set to `false`, the charge is billed in full.\n- If not defined in the request, default value is `false`.',
                examples: [false],
              }),
            ),
            min_amount_cents: Type.Optional(
              Type.Integer({
                description:
                  'The minimum spending amount required for the charge, measured in cents and excluding any applicable taxes. It indicates the minimum amount that needs to be charged for each billing period.',
                examples: [0],
              }),
            ),
            properties: Type.Optional(ChargeObjectPropertiesSchema),
            filters: Type.Optional(
              Type.Array(ChargeFilterInputSchema, {
                description:
                  'List of filters used to apply differentiated pricing based on additional event properties.',
              }),
            ),
            tax_codes: Type.Optional(TaxCodesSchema),
            applied_pricing_unit: Type.Optional(
              Type.Object(
                {
                  code: Type.Optional(
                    Type.String({
                      description: 'The code of the pricing unit.',
                      examples: ['credits'],
                    }),
                  ),
                  conversion_rate: Type.Optional(
                    Type.String({
                      description:
                        "The conversion rate from pricing units to the plan's currency.\nThis rate determines how many currency units (in the plan's base currency) equal one pricing unit.\nFor example, if the plan uses USD and the conversion rate is 0.5, then 1 pricing unit = $0.50.",
                      examples: ['0.5'],
                    }),
                  ),
                },
                { description: 'The pricing unit to apply to the charge.' },
              ),
            ),
            accepts_target_wallet: Type.Optional(
              Type.Union([
                Type.Boolean({
                  description:
                    'Specifies whether the charge accepts a target wallet for prepaid credits deduction.',
                  examples: [false],
                }),
                Type.Null(),
              ]),
            ),
          }),
          {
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
          },
        ),
      ),
      fixed_charges: Type.Optional(
        Type.Array(
          Type.Object({
            add_on_id: Type.String({
              format: 'uuid',
              description: 'Unique identifier of the add-on associated with this fixed charge.',
              examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
            }),
            code: Type.Optional(
              Type.String({
                description:
                  'Unique code for the fixed charge. If not provided, it will be automatically generated based on the add-on code.',
                examples: ['setup_fee'],
              }),
            ),
            invoice_display_name: Type.Optional(
              Type.String({
                description:
                  'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the actual charge will be used as the default display name.',
                examples: ['Setup fee'],
              }),
            ),
            units: Type.Optional(
              Type.Number({
                description:
                  'The number of units for the fixed charge. Defaults to 0 if not provided.',
                examples: [1],
                default: 0,
              }),
            ),
            charge_model: Type.Union(
              [Type.Literal('standard'), Type.Literal('graduated'), Type.Literal('volume')],
              {
                description:
                  'The charge model for the fixed charge. Only `standard`, `graduated`, and `volume` models are supported for fixed charges.',
                examples: ['standard'],
              },
            ),
            pay_in_advance: Type.Optional(
              Type.Boolean({
                description:
                  'This field determines the billing timing for this specific fixed charge. When set to `true`, the charge is due and invoiced immediately. Conversely, when set to false, the charge is due and invoiced at the end of each billing period. Defaults to `false` if not provided.',
                examples: [false],
                default: false,
              }),
            ),
            prorated: Type.Optional(
              Type.Boolean({
                description:
                  'Specifies whether a fixed charge is prorated based on the remaining number of days in the billing period or billed fully.\n\n- If set to `true`, the charge is prorated based on the remaining days in the current billing period.\n- If set to `false`, the charge is billed in full.\n- Defaults to `false` if not provided.\n\nNote: Prorated fixed charges with `graduated` model and `pay_in_advance` are not allowed.\n',
                examples: [false],
                default: false,
              }),
            ),
            properties: Type.Optional(FixedChargePropertiesSchema),
            tax_codes: Type.Optional(TaxCodesSchema),
            apply_units_immediately: Type.Optional(
              Type.Boolean({
                description:
                  'When set to `true`, the fixed charge units are applied immediately for active subscriptions. When set to `false`, the units are applied at the next billing period.',
                examples: [false],
                default: false,
              }),
            ),
          }),
          {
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
          },
        ),
      ),
      usage_thresholds: Type.Optional(
        Type.Array(UsageThresholdInputSchema, {
          description: 'List of usage thresholds to apply to the plan.',
        }),
      ),
      metadata: Type.Optional(MetadataInputSchema),
    }),
  },
  { ref: 'PlanCreateInput' },
)

export type PlanCreateInput = Static<typeof PlanCreateInputSchema>

export const PlanSchema = Type.Object({ plan: PlanObjectSchema }, { ref: 'Plan' })

export type Plan = Static<typeof PlanSchema>

export const PlanUpdateInputSchema = Type.Object(
  {
    plan: Type.Object({
      name: Type.Optional(
        Type.String({ description: 'The name of the plan.', examples: ['Startup'] }),
      ),
      invoice_display_name: Type.Optional(
        Type.Union([
          Type.String({
            description:
              'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the plan will be used as the default display name.',
            examples: ['Startup plan'],
          }),
          Type.Null(),
        ]),
      ),
      code: Type.Optional(
        Type.String({
          description:
            'The code of the plan. It serves as a unique identifier associated with a particular plan. The code is typically used for internal or system-level identification purposes, like assigning a subscription, for instance.',
          examples: ['startup'],
        }),
      ),
      interval: Type.Optional(
        Type.Union(
          [
            Type.Literal('weekly'),
            Type.Literal('monthly'),
            Type.Literal('quarterly'),
            Type.Literal('semiannual'),
            Type.Literal('yearly'),
          ],
          {
            description:
              'The interval used for recurring billing. It represents the frequency at which subscription billing occurs. The interval can be one of the following values: `yearly`, `semiannual`, `quarterly`, `monthly`, or `weekly`.',
            examples: ['monthly'],
          },
        ),
      ),
      description: Type.Optional(
        Type.Union([
          Type.String({
            description: 'The description on the plan.',
            examples: ['Plan for early stage startups.'],
          }),
          Type.Null(),
        ]),
      ),
      amount_cents: Type.Optional(
        Type.Integer({
          description:
            'The base cost of the plan, excluding any applicable taxes, that is billed on a recurring basis. This value is defined at 0 if your plan is a pay-as-you-go plan.',
          examples: [10000],
        }),
      ),
      amount_currency: Type.Optional(CurrencySchema),
      trial_period: Type.Optional(
        Type.Union([
          Type.Number({
            description:
              'The duration in days during which the base cost of the plan is offered for free.',
            examples: [5],
          }),
          Type.Null(),
        ]),
      ),
      pay_in_advance: Type.Optional(
        Type.Boolean({
          description:
            'This field determines the billing timing for the plan. When set to `true`, the base cost of the plan is due at the beginning of each billing period. Conversely, when set to `false`, the base cost of the plan is due at the end of each billing period.',
          examples: [true],
        }),
      ),
      bill_charges_monthly: Type.Optional(
        Type.Union([
          Type.Boolean({
            description:
              "This field, when set to `true`, enables to invoice usage-based charges on monthly basis, even if the cadence of the plan is yearly or semiannual. This allows customers to pay charges overage on a monthly basis. This can be set to true only if the plan's interval is `yearly` or `semiannual`.",
            examples: [null],
          }),
          Type.Null(),
        ]),
      ),
      bill_fixed_charges_monthly: Type.Optional(
        Type.Union([
          Type.Boolean({
            description:
              "This field, when set to `true`, enables to invoice fixed charges on monthly basis, even if the cadence of the plan is `yearly` or `semiannual`. This allows customers to pay fixed charges on a monthly basis. This can be set to true only if the plan's interval is `yearly` or `semiannual`.",
            examples: [null],
          }),
          Type.Null(),
        ]),
      ),
      tax_codes: Type.Optional(TaxCodesSchema),
      minimum_commitment: Type.Optional(MinimumCommitmentInputSchema),
      charges: Type.Optional(
        Type.Array(
          Type.Object({
            id: Type.Optional(
              Type.String({
                format: 'uuid',
                description: 'Unique identifier of the charge created by Lago.',
                examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
              }),
            ),
            billable_metric_id: Type.Optional(
              Type.String({
                format: 'uuid',
                description: 'Unique identifier of the billable metric created by Lago.',
                examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
              }),
            ),
            code: Type.Optional(
              Type.String({
                description:
                  'Unique code identifying the charge within the plan. On a new charge, if not provided, it is generated from the code of the billable metric.',
                examples: ['api_requests_charge'],
              }),
            ),
            charge_model: Type.Optional(ChargeModelEnumSchema),
            pay_in_advance: Type.Optional(
              Type.Boolean({
                description:
                  'This field determines the billing timing for this specific usage-based charge. When set to `true`, the charge is due and invoiced immediately. Conversely, when set to false, the charge is due and invoiced at the end of each billing period.',
                examples: [false],
              }),
            ),
            invoiceable: Type.Optional(
              Type.Boolean({
                description:
                  'This field specifies whether the charge should be included in a proper invoice. If set to false, no invoice will be issued for this charge. You can only set it to `false` when `pay_in_advance` is `true`.',
                examples: [true],
              }),
            ),
            regroup_paid_fees: Type.Optional(
              Type.Union([
                Type.Literal('invoice', {
                  description:
                    'This setting can only be configured if `pay_in_advance` is `true` and `invoiceable` is `false`.\nThis field determines whether and when the charge fee should be included in\nthe invoice. If `null`, no invoice will be issued for this charge fee.\nIf `invoice`, an invoice will be generated at the end of the period,\nconsolidating all charge fees with a succeeded payment status.',
                  examples: ['invoice'],
                }),
                Type.Null(),
              ]),
            ),
            invoice_display_name: Type.Optional(
              Type.String({
                description:
                  'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the actual charge will be used as the default display name.',
                examples: ['Setup'],
              }),
            ),
            prorated: Type.Optional(
              Type.Boolean({
                description:
                  'Specifies whether a charge is prorated based on the remaining number of days in the billing period or billed fully.\n\n- If set to `true`, the charge is prorated based on the remaining days in the current billing period.\n- If set to `false`, the charge is billed in full.\n- If not defined in the request, default value is `false`.',
                examples: [false],
              }),
            ),
            min_amount_cents: Type.Optional(
              Type.Integer({
                description:
                  'The minimum spending amount required for the charge, measured in cents and excluding any applicable taxes. It indicates the minimum amount that needs to be charged for each billing period.',
                examples: [0],
              }),
            ),
            properties: Type.Optional(ChargeObjectPropertiesSchema),
            filters: Type.Optional(
              Type.Array(ChargeFilterInputSchema, {
                description:
                  'List of filters used to apply differentiated pricing based on additional event properties.',
              }),
            ),
            tax_codes: Type.Optional(TaxCodesSchema),
            applied_pricing_unit: Type.Optional(
              Type.Object(
                {
                  code: Type.Optional(
                    Type.String({
                      description:
                        'The code of the pricing unit. Only used when the charge is created by this request.',
                      examples: ['credits'],
                    }),
                  ),
                  conversion_rate: Type.Optional(
                    Type.String({
                      description:
                        "The conversion rate from pricing units to the plan's currency.\nThis rate determines how many currency units (in the plan's base currency) equal one pricing unit.\nFor example, if the plan uses USD and the conversion rate is 0.5, then 1 pricing unit = $0.50 USD.",
                      examples: ['0.5'],
                    }),
                  ),
                },
                {
                  description:
                    'The pricing unit of the charge. For an existing charge, only `conversion_rate` is updated, and only if the charge already has an applied pricing unit. For a new charge (no `id`), `code` selects the pricing unit to apply.',
                },
              ),
            ),
            accepts_target_wallet: Type.Optional(
              Type.Union([
                Type.Boolean({
                  description:
                    'Specifies whether the charge accepts a target wallet for prepaid credits deduction.',
                  examples: [false],
                }),
                Type.Null(),
              ]),
            ),
          }),
          {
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
          },
        ),
      ),
      fixed_charges: Type.Optional(
        Type.Array(
          Type.Object({
            id: Type.Optional(
              Type.String({
                format: 'uuid',
                description:
                  'Unique identifier of the fixed charge created by Lago (required for updates).',
                examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
              }),
            ),
            add_on_id: Type.Optional(
              Type.String({
                format: 'uuid',
                description: 'Unique identifier of the add-on associated with this fixed charge.',
                examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
              }),
            ),
            code: Type.Optional(
              Type.String({
                description:
                  'Unique code for the fixed charge. If not provided, it will be automatically generated based on the add-on code.',
                examples: ['setup_fee'],
              }),
            ),
            invoice_display_name: Type.Optional(
              Type.String({
                description:
                  'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the actual charge will be used as the default display name.',
                examples: ['Setup fee'],
              }),
            ),
            units: Type.Optional(
              Type.Number({
                description:
                  'The number of units for the fixed charge. Defaults to 0 if not provided.',
                examples: [1],
                default: 0,
              }),
            ),
            charge_model: Type.Optional(
              Type.Union(
                [Type.Literal('standard'), Type.Literal('graduated'), Type.Literal('volume')],
                {
                  description:
                    'The charge model for the fixed charge. Only `standard`, `graduated`, and `volume` models are supported for fixed charges.',
                  examples: ['standard'],
                },
              ),
            ),
            pay_in_advance: Type.Optional(
              Type.Boolean({
                description:
                  'This field determines the billing timing for this specific fixed charge. When set to `true`, the charge is due and invoiced immediately. Conversely, when set to false, the charge is due and invoiced at the end of each billing period. Defaults to `false` if not provided.',
                examples: [false],
                default: false,
              }),
            ),
            prorated: Type.Optional(
              Type.Boolean({
                description:
                  'Specifies whether a fixed charge is prorated based on the remaining number of days in the billing period or billed fully.\n\n- If set to `true`, the charge is prorated based on the remaining days in the current billing period.\n- If set to `false`, the charge is billed in full.\n- Defaults to `false` if not provided.\n\nNote: Prorated fixed charges with `graduated` model and `pay_in_advance` are not allowed.\n',
                examples: [false],
                default: false,
              }),
            ),
            properties: Type.Optional(FixedChargePropertiesSchema),
            tax_codes: Type.Optional(TaxCodesSchema),
            apply_units_immediately: Type.Optional(
              Type.Boolean({
                description:
                  'Determines if the units should be applied immediately upon assignment or deferred to the next billing cycle.',
                examples: [true],
              }),
            ),
          }),
          {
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
          },
        ),
      ),
      usage_thresholds: Type.Optional(
        Type.Array(UsageThresholdInputSchema, {
          description: 'List of usage thresholds to apply to the plan.',
        }),
      ),
      cascade_updates: Type.Optional(
        Type.Boolean({
          description:
            'This field determines whether the changes made to the plan should be cascaded to the children plans. When set to `true`, the changes will be cascaded into children. Conversely, when set to `false`, the changes will only be applied to the plan itself. If not defined in the request, default value is `false`.',
          examples: [true],
        }),
      ),
      metadata: Type.Optional(MetadataInputSchema),
    }),
  },
  { ref: 'PlanUpdateInput' },
)

export type PlanUpdateInput = Static<typeof PlanUpdateInputSchema>

export const PlanEntitlementsSchema = Type.Object(
  { entitlements: Type.Array(PlanEntitlementObjectSchema) },
  { ref: 'PlanEntitlements' },
)

export type PlanEntitlements = Static<typeof PlanEntitlementsSchema>

export const EntitlementUpdateInputSchema = Type.Object(
  {
    entitlements: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Record(Type.String(), Type.Union([Type.Integer(), Type.Boolean(), Type.String()]), {
          description:
            'Privilege values for this feature. All privileges must exist on the feature.',
        }),
        {
          description:
            'Feature entitlements with their privilege values. Each key is a feature code, and the value is an object containing privilege codes with their associated values. The key is optional and defaults to an empty object. On the replacing endpoints (POST) an omitted or empty object removes every entitlement. On the partial update endpoints (PATCH) it changes nothing.',
          examples: [
            { seats: { max: 20, max_admins: 10, root: false }, sso: { provider: 'okta' } },
          ],
        },
      ),
    ),
  },
  { ref: 'EntitlementUpdateInput' },
)

export type EntitlementUpdateInput = Static<typeof EntitlementUpdateInputSchema>

export const PlanMetadataResponseSchema = Type.Object(
  { metadata: MetadataObjectSchema },
  { ref: 'PlanMetadataResponse' },
)

export type PlanMetadataResponse = Static<typeof PlanMetadataResponseSchema>

export const ChargesPaginatedSchema = Type.Object(
  { charges: Type.Array(ChargeObjectSchema), meta: PaginationMetaSchema },
  { ref: 'ChargesPaginated' },
)

export type ChargesPaginated = Static<typeof ChargesPaginatedSchema>

export const ChargeOverridableInputSchema = Type.Object(
  {
    invoice_display_name: Type.Optional(
      Type.String({
        description:
          'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the actual charge will be used as the default display name.',
        examples: ['Setup'],
      }),
    ),
    min_amount_cents: Type.Optional(
      Type.Integer({
        description:
          'The minimum spending amount required for the charge, measured in cents and excluding any applicable taxes. It indicates the minimum amount that needs to be charged for each billing period.',
        examples: [0],
      }),
    ),
    properties: Type.Optional(ChargeObjectPropertiesSchema),
    filters: Type.Optional(
      Type.Array(ChargeFilterInputSchema, {
        description:
          'List of filters used to apply differentiated pricing based on additional event properties.',
      }),
    ),
    tax_codes: Type.Optional(TaxCodesSchema),
    applied_pricing_unit: Type.Optional(
      Type.Object(
        {
          code: Type.Optional(
            Type.String({ description: 'The code of the pricing unit.', examples: ['credits'] }),
          ),
          conversion_rate: Type.Optional(
            Type.String({
              description:
                "The conversion rate from pricing units to the plan's currency.\nThis rate determines how many currency units (in the plan's base currency) equal one pricing unit.\nFor example, if the plan uses USD and the conversion rate is 0.5, then 1 pricing unit = $0.50.",
              examples: ['0.5'],
            }),
          ),
        },
        { description: 'The pricing unit to apply to the charge.' },
      ),
    ),
  },
  {
    ref: 'ChargeOverridableInput',
    description: 'Properties of a charge that can be overridden at the subscription level.',
  },
)

export type ChargeOverridableInput = Static<typeof ChargeOverridableInputSchema>

export const ChargeInputSchema = Type.Intersect(
  [
    ChargeOverridableInputSchema,
    Type.Object({
      billable_metric_id: Type.Optional(
        Type.String({
          format: 'uuid',
          description: 'Unique identifier of the billable metric created by Lago.',
          examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
        }),
      ),
      code: Type.Optional(
        Type.String({
          description: 'Unique code identifying the charge within the plan.',
          examples: ['api_requests_charge'],
        }),
      ),
      charge_model: Type.Optional(ChargeModelEnumSchema),
      pay_in_advance: Type.Optional(
        Type.Boolean({
          description:
            'This field determines the billing timing for this specific usage-based charge. When set to `true`, the charge is due and invoiced immediately. Conversely, when set to false, the charge is due and invoiced at the end of each billing period.',
          examples: [false],
        }),
      ),
      invoiceable: Type.Optional(
        Type.Boolean({
          description:
            'This field specifies whether the charge should be included in a proper invoice. If set to false, no invoice will be issued for this charge. You can only set it to `false` when `pay_in_advance` is `true`.',
          examples: [true],
        }),
      ),
      regroup_paid_fees: Type.Optional(
        Type.Union([
          Type.Literal('invoice', {
            description:
              'This setting can only be configured if `pay_in_advance` is `true` and `invoiceable` is `false`.\nThis field determines whether and when the charge fee should be included in\nthe invoice. If `null`, no invoice will be issued for this charge fee.\nIf `invoice`, an invoice will be generated at the end of the period,\nconsolidating all charge fees with a succeeded payment status.',
            examples: [null],
          }),
          Type.Null(),
        ]),
      ),
      prorated: Type.Optional(
        Type.Boolean({
          description:
            'Specifies whether a charge is prorated based on the remaining number of days in the billing period or billed fully.\n\n- If set to `true`, the charge is prorated based on the remaining days in the current billing period.\n- If set to `false`, the charge is billed in full.\n- If not defined in the request, default value is `false`.',
          examples: [false],
        }),
      ),
      accepts_target_wallet: Type.Optional(
        Type.Union([
          Type.Boolean({
            description:
              'Specifies whether the charge accepts a target wallet for prepaid credits deduction.\nWhen set to `true`, events may include a `target_wallet_code` in their `properties` to direct credit deduction to a specific wallet.\nIf no `target_wallet_code` is provided on the event, the standard wallet selection logic is applied.\nIf the `target_wallet_code` does not match an existing wallet, no credits will be applied for that event.\n\nThis field requires a premium integration.',
            examples: [false],
          }),
          Type.Null(),
        ]),
      ),
    }),
  ],
  { ref: 'ChargeInput' },
)

export type ChargeInput = Static<typeof ChargeInputSchema>

export const ChargeCreateInputSchema = Type.Object(
  {
    charge: Type.Intersect([
      ChargeInputSchema,
      Type.Any(),
      Type.Object({
        cascade_updates: Type.Optional(
          Type.Boolean({
            description:
              'This field determines whether the creation of the charge should be cascaded to the children plans. When set to `true`, the charge will be created in children plans. Conversely, when set to `false`, the charge will only be created in the plan itself. If not defined in the request, default value is `false`.',
            examples: [true],
          }),
        ),
      }),
    ]),
  },
  { ref: 'ChargeCreateInput' },
)

export type ChargeCreateInput = Static<typeof ChargeCreateInputSchema>

export const ChargeSchema = Type.Object({ charge: ChargeObjectSchema }, { ref: 'Charge' })

export type Charge = Static<typeof ChargeSchema>

export const ChargeUpdateInputSchema = Type.Object(
  {
    charge: Type.Intersect([
      ChargeInputSchema,
      Type.Object({
        cascade_updates: Type.Optional(
          Type.Boolean({
            description:
              'This field determines whether the changes made to the charge should be cascaded to the children plans. When set to `true`, the changes will be cascaded into children. Conversely, when set to `false`, the changes will only be applied to the plan itself. If not defined in the request, default value is `false`.',
            examples: [true],
          }),
        ),
      }),
    ]),
  },
  { ref: 'ChargeUpdateInput' },
)

export type ChargeUpdateInput = Static<typeof ChargeUpdateInputSchema>

export const ChargeDeleteInputSchema = Type.Object(
  {
    charge: Type.Optional(
      Type.Object({
        cascade_updates: Type.Optional(
          Type.Boolean({
            description: 'When set to `true`, the deletion will be cascaded to the children plans.',
            examples: [true],
          }),
        ),
      }),
    ),
  },
  { ref: 'ChargeDeleteInput' },
)

export type ChargeDeleteInput = Static<typeof ChargeDeleteInputSchema>

export const ChargeFilterFullObjectSchema = Type.Object(
  {
    lago_id: Type.String({
      format: 'uuid',
      description: 'Unique identifier of the charge filter, created by Lago.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    charge_code: Type.String({
      description: 'Unique code identifying the charge this filter belongs to.',
      examples: ['api_requests_charge'],
    }),
    invoice_display_name: Type.Union([
      Type.String({
        description:
          'Specifies the name that will be displayed on an invoice. If no value is set for this field, the values of the filter will be used as the default display name.',
        examples: ['AWS'],
      }),
      Type.Null(),
    ]),
    properties: ChargePropertiesSchema,
    values: Type.Record(Type.String(), Type.Array(Type.String()), {
      description:
        'List of possible filter values. The key and values must match one of the billable metric filters.',
      examples: [{ region: ['us-east-1'] }],
    }),
  },
  {
    ref: 'ChargeFilterFullObject',
    description:
      'Charge filter values used to apply differentiated pricing based on additional event properties.',
  },
)

export type ChargeFilterFullObject = Static<typeof ChargeFilterFullObjectSchema>

export const ChargeFiltersPaginatedSchema = Type.Object(
  { filters: Type.Array(ChargeFilterFullObjectSchema), meta: PaginationMetaSchema },
  { ref: 'ChargeFiltersPaginated' },
)

export type ChargeFiltersPaginated = Static<typeof ChargeFiltersPaginatedSchema>

export const ChargeFilterCreateInputSchema = Type.Object(
  {
    filter: Type.Object({
      cascade_updates: Type.Optional(
        Type.Boolean({
          description:
            'This field determines whether the creation of the filter should be cascaded to the children plans. When set to `true`, the changes will be cascaded into children. Conversely, when set to `false`, the changes will only be applied to the plan itself. If not defined in the request, default value is `false`. This field only applies to plan charge filters and is ignored on the subscription charge filter endpoints.',
          examples: [true],
        }),
      ),
      invoice_display_name: Type.Optional(
        Type.Union([
          Type.String({
            description:
              'Specifies the name that will be displayed on an invoice. If no value is set for this field, the values of the filter will be used as the default display name.',
            examples: ['AWS'],
          }),
          Type.Null(),
        ]),
      ),
      properties: Type.Optional(ChargePropertiesSchema),
      values: Type.Record(Type.String(), Type.Array(Type.String()), {
        description:
          'List of possible filter values. The key and values must match one of the billable metric filters.',
        examples: [{ region: ['us-east-1'] }],
      }),
    }),
  },
  { ref: 'ChargeFilterCreateInput' },
)

export type ChargeFilterCreateInput = Static<typeof ChargeFilterCreateInputSchema>

export const ChargeFilterResponseSchema = Type.Object(
  { filter: ChargeFilterFullObjectSchema },
  { ref: 'ChargeFilterResponse' },
)

export type ChargeFilterResponse = Static<typeof ChargeFilterResponseSchema>

export const ChargeFilterUpdateInputSchema = Type.Object(
  {
    filter: Type.Object({
      cascade_updates: Type.Optional(
        Type.Boolean({
          description:
            'This field determines whether the changes made to the filter should be cascaded to the children plans. When set to `true`, the changes will be cascaded into children. Conversely, when set to `false`, the changes will only be applied to the plan itself. If not defined in the request, default value is `false`. This field only applies to plan charge filters and is ignored on the subscription charge filter endpoints.',
          examples: [true],
        }),
      ),
      invoice_display_name: Type.Optional(
        Type.Union([
          Type.String({
            description:
              'Specifies the name that will be displayed on an invoice. If no value is set for this field, the values of the filter will be used as the default display name.',
            examples: ['AWS'],
          }),
          Type.Null(),
        ]),
      ),
      properties: Type.Optional(ChargePropertiesSchema),
      values: Type.Optional(
        Type.Record(Type.String(), Type.Array(Type.String()), {
          description:
            'List of possible filter values. The key and values must match one of the billable metric filters.',
          examples: [{ region: ['us-east-1'] }],
        }),
      ),
    }),
  },
  { ref: 'ChargeFilterUpdateInput' },
)

export type ChargeFilterUpdateInput = Static<typeof ChargeFilterUpdateInputSchema>

export const ChargeFilterDeleteInputSchema = Type.Object(
  {
    filter: Type.Optional(
      Type.Object({
        cascade_updates: Type.Optional(
          Type.Boolean({
            description: 'When set to `true`, the deletion will be cascaded to the children plans.',
            examples: [true],
          }),
        ),
      }),
    ),
  },
  { ref: 'ChargeFilterDeleteInput' },
)

export type ChargeFilterDeleteInput = Static<typeof ChargeFilterDeleteInputSchema>

export const FixedChargesPaginatedSchema = Type.Object(
  { fixed_charges: Type.Array(FixedChargeObjectSchema), meta: PaginationMetaSchema },
  { ref: 'FixedChargesPaginated' },
)

export type FixedChargesPaginated = Static<typeof FixedChargesPaginatedSchema>

export const FixedChargeOverridableInputSchema = Type.Object(
  {
    invoice_display_name: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the add-on will be used as the default display name.',
          examples: ['Setup Fee'],
        }),
        Type.Null(),
      ]),
    ),
    units: Type.Optional(
      Type.String({
        description: 'The quantity of units for the fixed charge.',
        examples: ['1.0'],
      }),
    ),
    apply_units_immediately: Type.Optional(
      Type.Boolean({
        description:
          'When set to `true`, the fixed charge units are applied immediately for active subscriptions. When set to `false`, the units are applied at the next billing period.',
        examples: [false],
      }),
    ),
    properties: Type.Optional(ChargePropertiesSchema),
    tax_codes: Type.Optional(TaxCodesSchema),
  },
  {
    ref: 'FixedChargeOverridableInput',
    description: 'Properties of a fixed charge that can be overridden at the subscription level.',
  },
)

export type FixedChargeOverridableInput = Static<typeof FixedChargeOverridableInputSchema>

export const FixedChargeModelEnumSchema = Type.Union(
  [Type.Literal('standard'), Type.Literal('graduated'), Type.Literal('volume')],
  {
    ref: 'FixedChargeModelEnum',
    description:
      'Specifies the pricing model used for the calculation of the fixed charge fee. It can be any of the following values:\n  - `standard`\n  - `graduated`\n  - `volume`\n',
  },
)

export type FixedChargeModelEnum = Static<typeof FixedChargeModelEnumSchema>

export const FixedChargeInputSchema = Type.Intersect(
  [
    FixedChargeOverridableInputSchema,
    Type.Object({
      add_on_id: Type.Optional(
        Type.String({
          format: 'uuid',
          description:
            'Unique identifier of the add-on. Either add_on_id or add_on_code is required.',
          examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
        }),
      ),
      add_on_code: Type.Optional(
        Type.String({
          description:
            'Unique code identifying an add-on. Either add_on_id or add_on_code is required.',
          examples: ['setup_fee'],
        }),
      ),
      code: Type.Optional(
        Type.String({
          description: 'Unique code identifying the fixed charge within the plan.',
          examples: ['setup_fee_charge'],
        }),
      ),
      charge_model: Type.Optional(FixedChargeModelEnumSchema),
      pay_in_advance: Type.Optional(
        Type.Boolean({
          description:
            'This field determines the billing timing for this fixed charge. When set to `true`, the charge is due and invoiced immediately at the beginning of the billing period. When set to `false`, the charge is due and invoiced at the end of the billing period.',
          examples: [true],
        }),
      ),
      prorated: Type.Optional(
        Type.Boolean({
          description:
            'Specifies whether a fixed charge is prorated based on the remaining number of days in the billing period or billed fully.\n\n- If set to `true`, the charge is prorated based on the remaining days in the current billing period.\n- If set to `false`, the charge is billed in full.',
          examples: [false],
        }),
      ),
    }),
  ],
  { ref: 'FixedChargeInput' },
)

export type FixedChargeInput = Static<typeof FixedChargeInputSchema>

export const FixedChargeCreateInputSchema = Type.Object(
  {
    fixed_charge: Type.Intersect([
      FixedChargeInputSchema,
      Type.Any(),
      Type.Object({
        cascade_updates: Type.Optional(
          Type.Boolean({
            description:
              'This field determines whether the creation of the fixed charge should be cascaded to the children plans. When set to `true`, the fixed charge will be created in children plans. Conversely, when set to `false`, the fixed charge will only be created in the plan itself. If not defined in the request, default value is `false`.',
            examples: [true],
          }),
        ),
      }),
    ]),
  },
  { ref: 'FixedChargeCreateInput' },
)

export type FixedChargeCreateInput = Static<typeof FixedChargeCreateInputSchema>

export const FixedChargeSchema = Type.Object(
  { fixed_charge: FixedChargeObjectSchema },
  { ref: 'FixedCharge' },
)

export type FixedCharge = Static<typeof FixedChargeSchema>

export const FixedChargeUpdateInputSchema = Type.Object(
  {
    fixed_charge: Type.Intersect([
      FixedChargeInputSchema,
      Type.Object({
        cascade_updates: Type.Optional(
          Type.Boolean({
            description:
              'This field determines whether the changes made to the fixed charge should be cascaded to the children plans. When set to `true`, the changes will be cascaded into children. Conversely, when set to `false`, the changes will only be applied to the plan itself. If not defined in the request, default value is `false`.',
            examples: [true],
          }),
        ),
      }),
    ]),
  },
  { ref: 'FixedChargeUpdateInput' },
)

export type FixedChargeUpdateInput = Static<typeof FixedChargeUpdateInputSchema>

export const FixedChargeDeleteInputSchema = Type.Object(
  {
    fixed_charge: Type.Optional(
      Type.Object({
        cascade_updates: Type.Optional(
          Type.Boolean({
            description: 'When set to `true`, the deletion will be cascaded to the children plans.',
            examples: [true],
          }),
        ),
      }),
    ),
  },
  { ref: 'FixedChargeDeleteInput' },
)

export type FixedChargeDeleteInput = Static<typeof FixedChargeDeleteInputSchema>

export const QuoteBaseObjectSchema = Type.Object(
  {
    lago_id: Type.String({
      format: 'uuid',
      description: 'Unique identifier of the quote, created by Lago.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    number: Type.String({
      description: 'The unique number assigned to the quote by Lago.',
      examples: ['QT-2026-0001'],
    }),
    order_type: QuoteOrderTypeEnumSchema,
    lago_customer_id: Type.String({
      format: 'uuid',
      description: 'Unique identifier of the customer the quote is addressed to, created by Lago.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    lago_subscription_id: Type.Union([
      Type.String({
        format: 'uuid',
        description:
          'Unique identifier of the subscription the quote amends, created by Lago. It is set only when the `order_type` is `subscription_amendment`.',
        examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
      }),
      Type.Null(),
    ]),
    lago_organization_id: Type.String({
      format: 'uuid',
      description: 'Unique identifier of the organization, created by Lago.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date and time in UTC (ISO 8601) when the quote was created.',
      examples: ['2026-04-29T08:59:51Z'],
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date and time in UTC (ISO 8601) when the quote was last updated.',
      examples: ['2026-04-29T08:59:51Z'],
    }),
  },
  { ref: 'QuoteBaseObject' },
)

export type QuoteBaseObject = Static<typeof QuoteBaseObjectSchema>

export const QuoteVersionStatusEnumSchema = Type.Union(
  [Type.Literal('draft'), Type.Literal('approved'), Type.Literal('voided')],
  {
    ref: 'QuoteVersionStatusEnum',
    description:
      'The status of the quote version. It can be any of the following values:\n  - `draft`: the version is still editable.\n  - `approved`: the version has been approved and an order form has been generated from it.\n  - `voided`: the version is no longer actionable.\n\nA quote has at most one version in `draft` or `approved` status at any time; all the other versions are `voided`.\n',
    examples: ['draft'],
  },
)

export type QuoteVersionStatusEnum = Static<typeof QuoteVersionStatusEnumSchema>

export const QuoteVersionVoidReasonEnumSchema = Type.Union([
  Type.Union(
    [
      Type.Literal('manual'),
      Type.Literal('superseded'),
      Type.Literal('cascade_of_expired'),
      Type.Literal('cascade_of_voided'),
    ],
    {
      ref: 'QuoteVersionVoidReasonEnum',
      description:
        'The reason why the quote version was voided. It is `null` unless the `status` is `voided`. It can be any of the following values:\n  - `manual`: voided explicitly, through the API or the Lago user interface.\n  - `superseded`: voided because the version was cloned into a new draft.\n  - `cascade_of_expired`: voided because the order form generated from the version expired.\n  - `cascade_of_voided`: voided because the order form generated from the version was voided.\n',
      examples: ['manual'],
    },
  ),
  Type.Null(),
])

export type QuoteVersionVoidReasonEnum = Static<typeof QuoteVersionVoidReasonEnumSchema>

export const QuoteVersionObjectSchema = Type.Object(
  {
    lago_id: Type.String({
      format: 'uuid',
      description: 'Unique identifier of the quote version, created by Lago.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    lago_quote_id: Type.String({
      format: 'uuid',
      description: 'Unique identifier of the quote the version belongs to, created by Lago.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    lago_organization_id: Type.String({
      format: 'uuid',
      description: 'Unique identifier of the organization, created by Lago.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    version: Type.Integer({
      description:
        'The number of the version within the quote. It starts at 1 and increases by 1 for every new version created by cloning.',
      examples: [1],
    }),
    status: QuoteVersionStatusEnumSchema,
    currency: CurrencyOrNullSchema,
    billing_entity_code: Type.Union([
      Type.String({
        description:
          "Unique code identifying the billing entity that issues the deal. It is resolved rather than stored: the version's own entity when it names one, then the entity of the subscription being amended for a `subscription_amendment` quote, then the customer's own. It is `null` when none of them resolves. An amendment cannot name an entity itself, since the subscription it restates is already bound to one, and naming one on an amendment is rejected.",
        examples: ['acme_corp'],
      }),
      Type.Null(),
    ]),
    void_reason: QuoteVersionVoidReasonEnumSchema,
    approved_at: Type.Union([
      Type.String({
        format: 'date-time',
        description:
          'The date and time in UTC (ISO 8601) when the version was approved. It is `null` unless the `status` is `approved`.',
        examples: ['2026-04-29T08:59:51Z'],
      }),
      Type.Null(),
    ]),
    voided_at: Type.Union([
      Type.String({
        format: 'date-time',
        description:
          'The date and time in UTC (ISO 8601) when the version was voided. It is `null` unless the `status` is `voided`.',
        examples: ['2026-04-29T08:59:51Z'],
      }),
      Type.Null(),
    ]),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date and time in UTC (ISO 8601) when the version was created.',
      examples: ['2026-04-29T08:59:51Z'],
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The date and time in UTC (ISO 8601) when the version was last updated.',
      examples: ['2026-04-29T08:59:51Z'],
    }),
  },
  { ref: 'QuoteVersionObject' },
)

export type QuoteVersionObject = Static<typeof QuoteVersionObjectSchema>

export const QuoteObjectSchema = Type.Intersect(
  [
    QuoteBaseObjectSchema,
    Type.Object({
      current_version: Type.Union([QuoteVersionObjectSchema, Type.Null()], {
        description:
          'The latest version of the quote. Its `content` and `billing_items` are omitted here; retrieve the version to get them.',
      }),
    }),
  ],
  { ref: 'QuoteObject' },
)

export type QuoteObject = Static<typeof QuoteObjectSchema>

export const QuotesPaginatedSchema = Type.Object(
  { quotes: Type.Array(QuoteObjectSchema), meta: PaginationMetaSchema },
  { ref: 'QuotesPaginated' },
)

export type QuotesPaginated = Static<typeof QuotesPaginatedSchema>

export const QuoteOwnerObjectSchema = Type.Object(
  {
    lago_id: Type.String({
      format: 'uuid',
      description: 'Unique identifier of the user owning the quote, created by Lago.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    email: Type.Union([
      Type.String({
        format: 'email',
        description: 'The email address of the user owning the quote.',
        examples: ['sales@getlago.com'],
      }),
      Type.Null(),
    ]),
  },
  { ref: 'QuoteOwnerObject' },
)

export type QuoteOwnerObject = Static<typeof QuoteOwnerObjectSchema>

export const QuoteObjectExtendedSchema = Type.Intersect(
  [
    QuoteObjectSchema,
    Type.Object({
      owners: Type.Array(QuoteOwnerObjectSchema, {
        description: 'The users of the organization responsible for the quote.',
      }),
    }),
  ],
  { ref: 'QuoteObjectExtended' },
)

export type QuoteObjectExtended = Static<typeof QuoteObjectExtendedSchema>

export const QuoteSchema = Type.Object({ quote: QuoteObjectExtendedSchema }, { ref: 'Quote' })

export type Quote = Static<typeof QuoteSchema>

export const QuoteVersionsPaginatedSchema = Type.Object(
  { quote_versions: Type.Array(QuoteVersionObjectSchema), meta: PaginationMetaSchema },
  { ref: 'QuoteVersionsPaginated' },
)

export type QuoteVersionsPaginated = Static<typeof QuoteVersionsPaginatedSchema>

export const QuoteVersionObjectExtendedSchema = Type.Intersect(
  [
    QuoteVersionObjectSchema,
    Type.Object({
      content: Type.Union([
        Type.String({
          description:
            'The HTML body of the quote document, as authored in the Lago user interface. It may reference the entries of `billing_items` through their `localId`.',
          examples: ['<h1>Quote QT-2026-0001</h1><p>Prepared for Acme Corp.</p>'],
        }),
        Type.Null(),
      ]),
      billing_items: QuoteBillingItemsSchema,
    }),
  ],
  { ref: 'QuoteVersionObjectExtended' },
)

export type QuoteVersionObjectExtended = Static<typeof QuoteVersionObjectExtendedSchema>

export const QuoteVersionSchema = Type.Object(
  { quote_version: QuoteVersionObjectExtendedSchema },
  { ref: 'QuoteVersion' },
)

export type QuoteVersion = Static<typeof QuoteVersionSchema>

export const QuoteVersionApproveInputSchema = Type.Object(
  {
    expires_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date and time in UTC (ISO 8601) when the order form generated by the approval expires. It must be in the future, and must fall strictly before the day the quoted deal stops being executable, otherwise the approval is rejected with a `422`. That boundary is the earliest of the `endDate` of any quoted plan and the `expirationAt` of any quoted wallet credit or recurring top-up rule. A `one_off` quote carries none of them, so its signing window is never bounded. When `expires_at` is omitted, the order form never expires.',
        examples: ['2026-06-30T23:59:59Z'],
      }),
    ),
  },
  {
    ref: 'QuoteVersionApproveInput',
    description: 'Parameters available when approving a quote version.',
  },
)

export type QuoteVersionApproveInput = Static<typeof QuoteVersionApproveInputSchema>

export const PlanOverridesObjectSchema = Type.Object(
  {
    amount_cents: Type.Optional(
      Type.Integer({
        description:
          'The base cost of the plan, excluding any applicable taxes, that is billed on a recurring basis. This value is defined at 0 if your plan is a pay-as-you-go plan.',
        examples: [10000],
      }),
    ),
    amount_currency: Type.Optional(CurrencySchema),
    description: Type.Optional(
      Type.String({
        description: 'The description on the plan.',
        examples: ['Plan for early stage startups.'],
      }),
    ),
    invoice_display_name: Type.Optional(
      Type.String({
        description:
          'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the plan will be used as the default display name.',
        examples: ['Startup plan'],
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'The name of the plan.', examples: ['Startup'] }),
    ),
    tax_codes: Type.Optional(TaxCodesSchema),
    trial_period: Type.Optional(
      Type.Number({
        description:
          'The duration in days during which the base cost of the plan is offered for free.',
        examples: [5],
      }),
    ),
    minimum_commitment: Type.Optional(MinimumCommitmentInputSchema),
    charges: Type.Optional(
      Type.Array(
        Type.Object({
          id: Type.Optional(
            Type.String({
              format: 'uuid',
              description: 'Unique identifier of the charge created by Lago.',
              examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
            }),
          ),
          billable_metric_id: Type.Optional(
            Type.String({
              format: 'uuid',
              description: 'Unique identifier of the billable metric created by Lago.',
              examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
            }),
          ),
          code: Type.Optional(
            Type.String({
              description: 'Unique code identifying the charge within the plan.',
              examples: ['api_requests_charge'],
            }),
          ),
          charge_model: Type.Optional(ChargeModelEnumSchema),
          invoice_display_name: Type.Optional(
            Type.String({
              description:
                'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the actual charge will be used as the default display name.',
              examples: ['Setup'],
            }),
          ),
          min_amount_cents: Type.Optional(
            Type.Integer({
              description:
                'The minimum spending amount required for the charge, measured in cents and excluding any applicable taxes. It indicates the minimum amount that needs to be charged for each billing period.',
              examples: [0],
            }),
          ),
          properties: Type.Optional(ChargeObjectPropertiesSchema),
          filters: Type.Optional(
            Type.Array(ChargeFilterInputSchema, {
              description:
                'List of filters used to apply differentiated pricing based on additional event properties.',
            }),
          ),
          tax_codes: Type.Optional(TaxCodesSchema),
          applied_pricing_unit: Type.Optional(
            Type.Object(
              {
                code: Type.Optional(
                  Type.String({
                    description: 'The code of the pricing unit.',
                    examples: ['credits'],
                  }),
                ),
                conversion_rate: Type.Optional(
                  Type.String({
                    description:
                      "The conversion rate from pricing units to the plan's currency.\nThis rate determines how many currency units (in the plan's base currency) equal one pricing unit.\nFor example, if the plan uses USD and the conversion rate is 0.5, then 1 pricing unit = $0.50 USD.",
                    examples: ['0.5'],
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
    fixed_charges: Type.Optional(
      Type.Array(
        Type.Object({
          id: Type.String({
            format: 'uuid',
            description: 'Unique identifier of the fixed charge created by Lago.',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
          invoice_display_name: Type.Optional(
            Type.String({
              description:
                'Specifies the name that will be displayed on an invoice. If no value is set for this field, the name of the actual charge will be used as the default display name.',
              examples: ['Setup fee'],
            }),
          ),
          units: Type.Optional(
            Type.Number({
              description:
                'The number of units for the fixed charge. Defaults to 0 if not provided.',
              examples: [1],
              default: 0,
            }),
          ),
          apply_units_immediately: Type.Optional(
            Type.Boolean({
              description:
                'Determines if the units should be applied immediately upon assignment or deferred to the next billing cycle.',
              examples: [true],
            }),
          ),
          properties: Type.Optional(FixedChargePropertiesSchema),
          tax_codes: Type.Optional(TaxCodesSchema),
        }),
        {
          description:
            'Fixed charge overrides for the subscription. When `plan_overrides` contains only `fixed_charges` and every entry contains only `id`, `units`, and optionally `apply_units_immediately`, the units are recorded as a per-subscription override without creating a plan override, and subscription-scoped reads return these units. If any entry carries other fields, or `plan_overrides` contains any other key, the request is applied as a full plan override for the subscription instead.',
        },
      ),
    ),
    usage_thresholds: Type.Optional(
      Type.Array(UsageThresholdInputSchema, {
        description:
          '**Deprecated.** Managing usage thresholds through `plan_overrides` is deprecated and its behavior is inconsistent: an empty array does not reliably clear thresholds (it is ignored the first time a subscription is overridden), and it never affects thresholds inherited from a parent plan. Use the top-level `usage_thresholds` array on the subscription instead, or `progressive_billing_disabled` to switch progressive billing off.\n',
        deprecated: true,
      }),
    ),
  },
  { ref: 'PlanOverridesObject', description: 'Based plan overrides.' },
)

export type PlanOverridesObject = Static<typeof PlanOverridesObjectSchema>

export const SubscriptionActivationRuleInputSchema = Type.Object(
  {
    type: Type.Literal('payment', {
      description:
        'The type of the activation rule. Only `payment` is currently supported. A `payment` rule gates the subscription activation on a successful payment of the first invoice.',
      examples: ['payment'],
    }),
    timeout_hours: Type.Optional(
      Type.Integer({
        description:
          'The number of hours the subscription stays in the `incomplete` state waiting for the payment to succeed before it is automatically canceled. Must be a positive integer or zero.',
        examples: [48],
      }),
    ),
  },
  { ref: 'SubscriptionActivationRuleInput' },
)

export type SubscriptionActivationRuleInput = Static<typeof SubscriptionActivationRuleInputSchema>

export const SubscriptionCreateInputSchema = Type.Object(
  {
    authorization: Type.Optional(
      Type.Object(
        {
          amount_cents: Type.Integer({
            description: 'The amount of the authorization in cents.',
            examples: [1000],
          }),
          amount_currency: Type.String({
            description: 'The currency of the authorization.',
            examples: ['USD'],
          }),
        },
        {
          description:
            "Optionally, you can create a pre-authorization on the customer's card before creating a subscription. This process places a temporary hold (capture) for a specified amount on the customer's account, but does not actually withdraw the funds.\n\nImportant notes:\n  - The final amount due for the subscription is not known at the time of creation; it is determined only after the invoice is finalized.\n  - The payment intent generated for pre-authorization cannot be reused, as the final invoice amount may exceed the authorized amount.\n  - The payment intent is canceled immediately after creation, but this cancellation occurs asynchronously.\n  - For these reasons, it is recommended to use a small amount (such as $1) for pre-authorization. While this does not guarantee sufficient funds for the final payment, it helps reduce the likelihood of payment errors.\n",
        },
      ),
    ),
    subscription: Type.Object({
      billing_entity_code: Type.Optional(
        Type.String({
          description:
            'The code of the billing entity to be used for the subscription. If not provided, the default billing entity will be used.',
          examples: ['default'],
        }),
      ),
      external_customer_id: Type.String({
        description: 'The customer external unique identifier (provided by your own application)',
        examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
      }),
      plan_code: Type.String({
        description:
          'The unique code representing the plan to be attached to the customer. This code must correspond to the `code` property of one of the active plans.',
        examples: ['premium'],
      }),
      name: Type.Optional(
        Type.String({
          description:
            "The display name of the subscription on an invoice. This field allows for customization of the subscription's name for billing purposes, especially useful when a single customer has multiple subscriptions using the same plan.",
          examples: ['Repository A'],
        }),
      ),
      external_id: Type.String({
        description:
          'The unique external identifier for the subscription. This identifier serves as an idempotency key, ensuring that each subscription is unique.',
        examples: ['my_sub_1234567890'],
      }),
      billing_time: Type.Optional(
        Type.Union([Type.Literal('calendar'), Type.Literal('anniversary')], {
          description:
            'The billing time for the subscription, which can be set as either `anniversary` or `calendar`. If not explicitly provided, it will default to `calendar`. The billing time determines the timing of recurring billing cycles for the subscription. By specifying `anniversary`, the billing cycle will be based on the specific date the subscription started (billed fully), while `calendar` sets the billing cycle at the first day of the week/month/year (billed with proration).',
          examples: ['anniversary'],
        }),
      ),
      ending_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description:
            'The effective end date of the subscription. If this field is set to null, the subscription will automatically renew. This date should be provided in ISO 8601 datetime format, and use Coordinated Universal Time (UTC).',
          examples: ['2022-10-08T00:00:00Z'],
        }),
      ),
      subscription_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description:
            'The start date for the subscription, allowing for the creation of subscriptions that can begin in the past or future. Please note that it cannot be used to update the start date of a pending subscription or schedule an upgrade/downgrade. The start_date should be provided in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
          examples: ['2022-08-08T00:00:00Z'],
        }),
      ),
      plan_overrides: Type.Optional(PlanOverridesObjectSchema),
      invoice_custom_section: Type.Optional(InvoiceCustomSectionInputSchema),
      payment_method: Type.Optional(PaymentMethodReferenceSchema),
      consolidate_invoice: Type.Optional(
        Type.Boolean({
          description:
            "Defines whether this subscription should be grouped with other subscriptions of the same customer when generating recurring invoices.\n\n- `true` (default): the subscription is included in the customer's standard invoice grouping (by billing entity, currency and payment method).\n- `false`: the subscription is excluded from consolidation and always billed on its own dedicated invoice.\n",
          examples: [true],
          default: true,
        }),
      ),
      purchase_order_number: Type.Optional(
        Type.Union([
          Type.String({
            description:
              'The purchase order number associated with the subscription. It will be added to invoices generated for this subscription.',
            examples: ['PO-123'],
          }),
          Type.Null(),
        ]),
      ),
      payment_term: Type.Optional(
        Type.Union([PaymentTermObjectSchema, Type.Null()], {
          description:
            "The structured payment term of the subscription. It takes precedence over the customer's and the billing entity's terms for the invoices of this subscription. Subscriptions of a customer whose terms give different due dates are billed on separate invoices. When upgrading or downgrading, the term is carried over to the new subscription unless this field is sent.",
        }),
      ),
      progressive_billing_disabled: Type.Optional(
        Type.Boolean({
          description:
            "Disables progressive billing for this subscription, regardless of any usage thresholds defined on the plan (including thresholds inherited from a parent plan when the subscription runs on a plan override).\n\nSet to `true` to switch progressive billing off for this subscription specifically, without changing the plan's thresholds.\n",
          examples: [true],
          default: false,
        }),
      ),
      usage_thresholds: Type.Optional(
        Type.Array(UsageThresholdInputSchema, {
          description:
            'Usage thresholds managed directly on the subscription. This is the recommended way to set progressive billing thresholds per subscription; when present, they take precedence over the thresholds defined on the plan.\n\nThis field cannot be combined with `plan_overrides.usage_thresholds` in the same request.\n',
        }),
      ),
      activation_rules: Type.Optional(
        Type.Array(SubscriptionActivationRuleInputSchema, {
          description:
            "Optional list of activation rules that gate the subscription activation. When a `payment` rule is provided and the plan is paid in advance (and the subscription is not in a trial), the subscription is created in the `incomplete` state and is only activated once the gating payment succeeds. If the payment fails or the rule's `timeout_hours` elapses, the subscription is canceled.\n",
        }),
      ),
    }),
  },
  { ref: 'SubscriptionCreateInput' },
)

export type SubscriptionCreateInput = Static<typeof SubscriptionCreateInputSchema>

export const SubscriptionEntitlementPrivilegeObjectSchema = Type.Intersect(
  [
    FeaturePrivilegeObjectSchema,
    Type.Object({
      value: Type.Union(
        [
          Type.Integer({ description: 'Value for integer type privileges' }),
          Type.Boolean({ description: 'Value for boolean type privileges' }),
          Type.String({ description: 'Value for string or select type privileges' }),
        ],
        {
          description:
            "Applicable value for this subscription (override_value if set, plan_value otherwise). Type depends on the privilege's value_type.",
          examples: [10],
        },
      ),
      plan_value: Type.Union(
        [
          Type.Integer({ description: 'Value for integer type privileges' }),
          Type.Boolean({ description: 'Value for boolean type privileges' }),
          Type.String({ description: 'Value for string or select type privileges' }),
          Type.Null({ description: 'No plan value set' }),
        ],
        {
          description:
            "Value assigned to this privilege in the plan. Type depends on the privilege's value_type. Null when the privilege only exists as a subscription override.",
          examples: [10],
        },
      ),
      override_value: Type.Union(
        [
          Type.Integer({ description: 'Value for integer type privileges' }),
          Type.Boolean({ description: 'Value for boolean type privileges' }),
          Type.String({ description: 'Value for string or select type privileges' }),
          Type.Null({ description: 'No override value set' }),
        ],
        {
          description:
            "Value assigned to this subscription specifically. Type depends on the privilege's value_type. Null if no override is set.",
          examples: [10],
        },
      ),
    }),
  ],
  { ref: 'SubscriptionEntitlementPrivilegeObject' },
)

export type SubscriptionEntitlementPrivilegeObject = Static<
  typeof SubscriptionEntitlementPrivilegeObjectSchema
>

export const SubscriptionEntitlementObjectSchema = Type.Object(
  {
    code: Type.String({
      description: 'Unique code used to identify the feature. Max 255 characters.',
      examples: ['seats'],
    }),
    name: Type.Union([
      Type.String({
        description: 'Name of the feature. Max 255 characters.',
        examples: ['Number of seats'],
      }),
      Type.Null(),
    ]),
    description: Type.Union([
      Type.String({
        description: 'Description of the feature. Max 600 characters.',
        examples: ['Number of users of the account'],
      }),
      Type.Null(),
    ]),
    privileges: Type.Array(SubscriptionEntitlementPrivilegeObjectSchema, {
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
    overrides: Type.Any({
      description:
        'Privilege values set on this subscription only. Each key is a privilege code and each value is the subscription override. Privileges that use the plan value are not listed.',
      examples: [{ max: 15, provider: 'okta' }],
    }),
  },
  { ref: 'SubscriptionEntitlementObject' },
)

export type SubscriptionEntitlementObject = Static<typeof SubscriptionEntitlementObjectSchema>

export const SubscriptionObjectExtendedSchema = Type.Intersect(
  [
    SubscriptionObjectSchema,
    Type.Object({
      plan: Type.Optional(PlanObjectSchema),
      applicable_usage_thresholds: Type.Optional(
        Type.Array(ApplicableUsageThresholdSchema, {
          description:
            'List of usage thresholds applicable to this subscription. Not returned when terminating a subscription.',
        }),
      ),
      entitlements: Type.Optional(
        Type.Array(SubscriptionEntitlementObjectSchema, {
          description:
            'The feature entitlements of the subscription. Only returned when creating or retrieving a subscription.',
        }),
      ),
    }),
  ],
  { ref: 'SubscriptionObjectExtended' },
)

export type SubscriptionObjectExtended = Static<typeof SubscriptionObjectExtendedSchema>

export const SubscriptionExtendedSchema = Type.Object(
  {
    subscription: SubscriptionObjectExtendedSchema,
    authorization: Type.Optional(
      Type.Object(
        {
          id: Type.String({
            description: 'The identifier of the Stripe payment intent.',
            examples: ['pi_1a901a901a901a901a901a90'],
          }),
          object: Type.String({
            description: 'The Stripe object type. Always `payment_intent`.',
            examples: ['payment_intent'],
          }),
          amount: Type.Integer({
            description: 'The authorized amount, in cents.',
            examples: [5000],
          }),
          amount_capturable: Type.Integer({
            description: 'The amount that can still be captured from the authorization, in cents.',
            examples: [5000],
          }),
          status: Type.String({
            description:
              'The status of the Stripe payment intent. `requires_capture` means the amount is held and about to be released. `requires_action` means 3D Secure was requested, and the subscription is still created.',
            examples: ['requires_capture'],
          }),
        },
        {
          description:
            'The Stripe payment intent created for the pre-authorization. Only returned when creating a subscription with an `authorization` payload.\n',
        },
      ),
    ),
  },
  { ref: 'SubscriptionExtended' },
)

export type SubscriptionExtended = Static<typeof SubscriptionExtendedSchema>

export const SubscriptionUpdateInputSchema = Type.Object(
  {
    status: Type.Optional(
      Type.Union([Type.Literal('active'), Type.Literal('pending')], {
        description:
          'If the field is not defined and multiple `active` and `pending` subscriptions exists, Lago will update the `active` subscription. However, if you wish to update a `pending` subscription, please ensure that you include the `status` attribute with the `pending` value in your request body.',
        examples: ['active'],
      }),
    ),
    subscription: Type.Object({
      name: Type.Optional(
        Type.Union([
          Type.String({
            description:
              "The display name of the subscription on an invoice. This field allows for customization of the subscription's name for billing purposes, especially useful when a single customer has multiple subscriptions using the same plan.",
            examples: ['Repository B'],
          }),
          Type.Null(),
        ]),
      ),
      ending_at: Type.Optional(
        Type.Union([
          Type.String({
            format: 'date-time',
            description:
              'The effective end date of the subscription. If this field is set to null, the subscription will automatically renew. This date should be provided in ISO 8601 datetime format, and use Coordinated Universal Time (UTC).',
            examples: ['2022-10-08T00:00:00Z'],
          }),
          Type.Null(),
        ]),
      ),
      subscription_at: Type.Optional(
        Type.String({
          format: 'date-time',
          description:
            'The start date and time of the subscription. This field can only be modified for pending subscriptions that have not yet started. This date should be provided in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
          examples: ['2022-08-08T00:00:00Z'],
        }),
      ),
      plan_overrides: Type.Optional(PlanOverridesObjectSchema),
      invoice_custom_section: Type.Optional(InvoiceCustomSectionInputSchema),
      payment_method: Type.Optional(PaymentMethodReferenceSchema),
      consolidate_invoice: Type.Optional(
        Type.Boolean({
          description:
            "Defines whether this subscription should be grouped with other subscriptions of the same customer when generating recurring invoices.\n\n- `true`: the subscription is included in the customer's standard invoice grouping (by billing entity, currency and payment method).\n- `false`: the subscription is excluded from consolidation and always billed on its own dedicated invoice.\n",
          examples: [false],
        }),
      ),
      billing_entity_code: Type.Optional(
        Type.String({
          description:
            'The code of the billing entity associated with the subscription. Updates take effect on future invoices only.',
          examples: ['default'],
        }),
      ),
      on_termination_credit_note: Type.Optional(
        Type.Union(
          [
            Type.Literal('credit'),
            Type.Literal('refund'),
            Type.Literal('offset'),
            Type.Literal('skip'),
          ],
          {
            description:
              'Sets the default credit note behaviour applied when this subscription is later terminated before the end of its billing period:\n\n- `credit`: a credit note is generated for the unused subscription time. The unused amount is credited back to the customer.\n- `refund`: a credit note is generated for the unused subscription time. If the invoice is paid or partially paid, the unused paid amount is refunded; any unpaid unused amount is credited back to the customer.\n- `offset`: a credit note is generated for the unused subscription time. If the invoice is paid or partially paid, the unused paid amount is refunded; any unpaid unused amount is applied to the invoice reducing its amount due.\n- `skip`: no credit note is generated for the unused subscription time.\n\n_Note: This field is only applied to pay-in-advance plans and is ignored for pay-in-arrears plans._\n',
            examples: ['credit'],
          },
        ),
      ),
      on_termination_invoice: Type.Optional(
        Type.Union([Type.Literal('generate'), Type.Literal('skip')], {
          description:
            'Sets the default invoice behaviour applied when this subscription is later terminated before the end of its billing period:\n\n- `generate`: an invoice is generated for the unbilled usage.\n- `skip`: no invoice is generated for the unbilled usage.\n',
          examples: ['generate'],
        }),
      ),
      purchase_order_number: Type.Optional(
        Type.Union([
          Type.String({
            description:
              'The purchase order number associated with the subscription. It will be added to invoices generated for this subscription.',
            examples: ['PO-123'],
          }),
          Type.Null(),
        ]),
      ),
      payment_term: Type.Optional(
        Type.Union([PaymentTermObjectSchema, Type.Null()], {
          description:
            "The structured payment term of the subscription. It takes precedence over the customer's and the billing entity's terms for the invoices of this subscription. Send `null` to remove it. A pending downgrade of this subscription that shared the previous term gets the new one too.",
        }),
      ),
      progressive_billing_disabled: Type.Optional(
        Type.Boolean({
          description:
            'Disables progressive billing for this subscription, regardless of any usage thresholds defined on the plan (including thresholds inherited from a parent plan when the subscription runs on a plan override).\n\nSet to `true` to switch progressive billing off for this subscription specifically. This is the recommended way to stop progressive billing on a subscription that inherits thresholds from its plan, since clearing `usage_thresholds` only removes subscription-level thresholds and does not remove those defined on (or inherited from) the plan.\n',
          examples: [true],
          default: false,
        }),
      ),
      usage_thresholds: Type.Optional(
        Type.Array(UsageThresholdInputSchema, {
          description:
            'Usage thresholds managed directly on the subscription. This is the recommended way to set progressive billing thresholds per subscription; when present, they take precedence over the thresholds defined on the plan.\n\nSending an empty array removes all subscription-level thresholds. This field cannot be combined with `plan_overrides.usage_thresholds` in the same request. To fully disable progressive billing on a subscription that inherits thresholds from its plan, use `progressive_billing_disabled` instead.\n',
        }),
      ),
      activation_rules: Type.Optional(
        Type.Array(SubscriptionActivationRuleInputSchema, {
          description:
            'Optional list of activation rules that gate the subscription activation. Activation rules can only be set or modified while the subscription is `pending` (future-dated and not yet activated); the request is rejected for `incomplete`, `active`, or `terminated` subscriptions.\n',
        }),
      ),
    }),
  },
  { ref: 'SubscriptionUpdateInput' },
)

export type SubscriptionUpdateInput = Static<typeof SubscriptionUpdateInputSchema>

export const LifetimeUsageThresholdObjectSchema = Type.Object(
  {
    amount_cents: Type.Integer({
      description: 'The usage threshold amount in cents.',
      examples: [100],
    }),
    completion_ratio: Type.Number({
      description: 'The completion ratio of the usage threshold.',
      examples: [0.5],
    }),
    reached_at: Type.Union([
      Type.String({
        format: 'date-time',
        description:
          'The date and time when the usage threshold was reached. The date and time must be in ISO 8601 format.',
        examples: ['2024-01-01T00:00:00Z'],
      }),
      Type.Null(),
    ]),
  },
  { ref: 'LifetimeUsageThresholdObject' },
)

export type LifetimeUsageThresholdObject = Static<typeof LifetimeUsageThresholdObjectSchema>

export const LifetimeUsageObjectSchema = Type.Object(
  {
    lago_id: Type.String({
      format: 'uuid',
      description:
        'Unique identifier assigned to the lifetime usage record within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the lifetime usage record within the Lago system',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    lago_subscription_id: Type.String({
      format: 'uuid',
      description:
        'Unique identifier assigned to the subscription record within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the subscription record within the Lago system',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    external_subscription_id: Type.String({
      description:
        'The subscription external unique identifier (provided by your own application).',
      examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
    }),
    external_historical_usage_amount_cents: Type.Integer({
      description:
        'The historical usage amount in cents for the subscription (provided by your own application).',
      examples: [100],
    }),
    invoiced_usage_amount_cents: Type.Integer({
      description: 'The total invoiced usage amount in cents for the subscription.',
      examples: [100],
    }),
    current_usage_amount_cents: Type.Integer({
      description:
        'The current usage amount in cents for the subscription on the current billing period.',
      examples: [100],
    }),
    from_datetime: Type.Union([
      Type.String({
        format: 'date-time',
        description:
          'The recording start date and time of the subscription lifetime usage. The date and time must be in ISO 8601 format.',
        examples: ['2024-01-01T00:00:00Z'],
      }),
      Type.Null(),
    ]),
    to_datetime: Type.String({
      format: 'date-time',
      description:
        'The recording end date and time of the subscription lifetime usage. The date and time must be in ISO 8601 format.',
      examples: ['2024-12-31T23:59:59Z'],
    }),
    usage_thresholds: Type.Optional(
      Type.Array(LifetimeUsageThresholdObjectSchema, {
        description:
          'Array of usage thresholds that apply to the subscription. Thresholds attached to the subscription take precedence over the ones attached to its plan. This array is returned only when at least one threshold applies.',
      }),
    ),
  },
  { ref: 'LifetimeUsageObject' },
)

export type LifetimeUsageObject = Static<typeof LifetimeUsageObjectSchema>

export const LifetimeUsageSchema = Type.Object(
  { lifetime_usage: LifetimeUsageObjectSchema },
  { ref: 'LifetimeUsage' },
)

export type LifetimeUsage = Static<typeof LifetimeUsageSchema>

export const LifetimeUsageInputSchema = Type.Object(
  {
    lifetime_usage: Type.Object({
      external_historical_usage_amount_cents: Type.Integer({
        description:
          'The historical usage amount in cents for the subscription (provided by your own application).',
        examples: [100],
      }),
    }),
  },
  { ref: 'LifetimeUsageInput' },
)

export type LifetimeUsageInput = Static<typeof LifetimeUsageInputSchema>

export const AlertObjectSchema = Type.Object(
  {
    lago_id: Type.String({
      format: 'uuid',
      description: 'Unique identifier of the alert, created by Lago.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    lago_organization_id: Type.String({
      format: 'uuid',
      description: 'Unique identifier of the organization, created by Lago.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    external_subscription_id: Type.String({
      description:
        'The subscription external unique identifier (provided by your own application).',
      examples: ['sub_1234567890'],
    }),
    lago_wallet_id: Type.Null({
      description:
        'Always null. An alert returned by the subscription endpoints is never attached to a wallet.',
    }),
    wallet_code: Type.Null({
      description:
        'Always null. An alert returned by the subscription endpoints is never attached to a wallet.',
    }),
    billable_metric: Type.Union([BillableMetricObjectSchema, Type.Null()], {
      description:
        'The billable metric associated with the alert. Null unless the alert type is based on a billable metric.',
    }),
    alert_type: Type.Union(
      [
        Type.Literal('current_usage_amount'),
        Type.Literal('billable_metric_current_usage_amount'),
        Type.Literal('billable_metric_current_usage_units'),
        Type.Literal('lifetime_usage_amount'),
        Type.Literal('billable_metric_lifetime_usage_units'),
      ],
      { description: 'The type of alert.', examples: ['billable_metric_current_usage_amount'] },
    ),
    code: Type.String({
      description: 'Unique code used to identify the alert.',
      examples: ['storage_threshold_alert'],
    }),
    name: Type.Union([
      Type.String({ description: 'The name of the alert.', examples: ['Storage Usage Alert'] }),
      Type.Null(),
    ]),
    direction: Type.Union([Type.Literal('increasing'), Type.Literal('decreasing')], {
      description:
        'Indicates whether the alert is triggered when the monitored metric goes above or below the threshold. Lago sets it from the alert type and you cannot change it. A subscription alert is always `increasing`.',
      examples: ['increasing'],
    }),
    previous_value: Type.String({
      description:
        'When the system checked if this alert should be triggered, this value was retrieved and checked against the thresholds. Returned as a string formatted as a BigDecimal.',
      examples: ['1000.0'],
    }),
    last_processed_at: Type.Union([
      Type.String({
        format: 'date-time',
        description:
          "The date and time in UTC (ISO 8601) when the system checked if this alert should be triggered. Null until it's processed for the first time.",
        examples: ['2025-05-19T10:04:21Z'],
      }),
      Type.Null(),
    ]),
    thresholds: Type.Array(AlertThresholdObjectSchema, {
      description: 'Array of thresholds associated with the alert.',
    }),
    created_at: Type.String({
      format: 'date-time',
      description: 'The date and time in UTC (ISO 8601) when the alert was created.',
      examples: ['2025-03-20T10:00:00Z'],
    }),
  },
  { ref: 'AlertObject' },
)

export type AlertObject = Static<typeof AlertObjectSchema>

export const AlertsSchema = Type.Object(
  { alerts: Type.Array(AlertObjectSchema), meta: Type.Optional(PaginationMetaSchema) },
  { ref: 'Alerts' },
)

export type Alerts = Static<typeof AlertsSchema>

export const AlertCreateInputSchema = Type.Object(
  {
    alert: Type.Intersect([
      AlertBaseInputSchema,
      Type.Object({
        alert_type: Type.Union(
          [
            Type.Literal('current_usage_amount'),
            Type.Literal('billable_metric_current_usage_amount'),
            Type.Literal('billable_metric_current_usage_units'),
            Type.Literal('lifetime_usage_amount'),
            Type.Literal('billable_metric_lifetime_usage_units'),
          ],
          { description: 'The type of alert.', examples: ['billable_metric_current_usage_amount'] },
        ),
        code: Type.String({
          description: 'Unique code used to identify the alert.',
          examples: ['storage_threshold_alert'],
        }),
        billable_metric_code: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'The code of the billable metric associated with the alert. Only for alerts based on a billable metric.',
              examples: ['storage_usage'],
            }),
            Type.Null(),
          ]),
        ),
        thresholds: Type.Unknown(),
      }),
    ]),
  },
  { ref: 'AlertCreateInput' },
)

export type AlertCreateInput = Static<typeof AlertCreateInputSchema>

export const AlertBatchCreateInputSchema = Type.Object(
  {
    alerts: Type.Array(
      Type.Intersect([
        AlertBaseInputSchema,
        Type.Object({
          alert_type: Type.Union(
            [
              Type.Literal('current_usage_amount'),
              Type.Literal('billable_metric_current_usage_amount'),
              Type.Literal('billable_metric_current_usage_units'),
              Type.Literal('lifetime_usage_amount'),
              Type.Literal('billable_metric_lifetime_usage_units'),
            ],
            {
              description: 'The type of alert.',
              examples: ['billable_metric_current_usage_amount'],
            },
          ),
          code: Type.String({
            description: 'Unique code used to identify the alert.',
            examples: ['storage_threshold_alert'],
          }),
          billable_metric_code: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'The code of the billable metric associated with the alert. Only for alerts based on a billable metric.',
                examples: ['storage_usage'],
              }),
              Type.Null(),
            ]),
          ),
          thresholds: Type.Unknown(),
        }),
      ]),
      {
        description:
          'Array of alerts to create. All alerts are created atomically - if any fail validation, none are created.',
      },
    ),
  },
  { ref: 'AlertBatchCreateInput' },
)

export type AlertBatchCreateInput = Static<typeof AlertBatchCreateInputSchema>

export const AlertSchema = Type.Object({ alert: AlertObjectSchema }, { ref: 'Alert' })

export type Alert = Static<typeof AlertSchema>

export const AlertUpdateInputSchema = Type.Object(
  {
    alert: Type.Intersect([
      AlertBaseInputSchema,
      Type.Object({
        billable_metric_code: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'The code of the billable metric associated with the alert. Only for alerts based on a billable metric.',
              examples: ['storage_usage'],
            }),
            Type.Null(),
          ]),
        ),
      }),
    ]),
  },
  { ref: 'AlertUpdateInput' },
)

export type AlertUpdateInput = Static<typeof AlertUpdateInputSchema>

export const SubscriptionEntitlementsSchema = Type.Object(
  { entitlements: Type.Array(SubscriptionEntitlementObjectSchema) },
  { ref: 'SubscriptionEntitlements' },
)

export type SubscriptionEntitlements = Static<typeof SubscriptionEntitlementsSchema>

export const SubscriptionChargeOverrideSchema = Type.Object(
  { charge: ChargeOverridableInputSchema },
  { ref: 'SubscriptionChargeOverride' },
)

export type SubscriptionChargeOverride = Static<typeof SubscriptionChargeOverrideSchema>

export const SubscriptionFixedChargeOverrideSchema = Type.Object(
  { fixed_charge: FixedChargeOverridableInputSchema },
  { ref: 'SubscriptionFixedChargeOverride' },
)

export type SubscriptionFixedChargeOverride = Static<typeof SubscriptionFixedChargeOverrideSchema>

export const TaxesPaginatedSchema = Type.Object(
  { taxes: Type.Array(TaxObjectSchema), meta: PaginationMetaSchema },
  { ref: 'TaxesPaginated' },
)

export type TaxesPaginated = Static<typeof TaxesPaginatedSchema>

export const TaxBaseInputSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'Name of the tax.', examples: ['TVA'] })),
    code: Type.Optional(
      Type.String({
        description: 'Unique code used to identify the tax associated with the API request.',
        examples: ['french_standard_vat'],
      }),
    ),
    rate: Type.Optional(
      Type.String({
        pattern: '^[0-9]+.?[0-9]*$',
        description: 'The percentage rate of the tax. Accepts a number or a decimal string.',
        examples: ['20.0'],
      }),
    ),
    description: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Internal description of the tax.',
          examples: ['French standard VAT'],
        }),
        Type.Null(),
      ]),
    ),
    applied_to_organization: Type.Optional(
      Type.Boolean({
        description:
          "**Deprecated.** This field will be removed in a future version. When set to true, it applies the tax to the organization's default billing entity. When set to false on an update, it removes the tax from the organization's default billing entity. To apply or remove a tax from any billing entity (including the default one), please use the `PUT /billing_entities/:code` endpoint instead.",
        examples: [true],
        deprecated: true,
      }),
    ),
  },
  { ref: 'TaxBaseInput' },
)

export type TaxBaseInput = Static<typeof TaxBaseInputSchema>

export const TaxCreateInputSchema = Type.Object(
  { tax: TaxBaseInputSchema },
  { ref: 'TaxCreateInput' },
)

export type TaxCreateInput = Static<typeof TaxCreateInputSchema>

export const TaxSchema = Type.Object({ tax: TaxObjectSchema }, { ref: 'Tax' })

export type Tax = Static<typeof TaxSchema>

export const TaxUpdateInputSchema = Type.Object(
  { tax: TaxBaseInputSchema },
  { ref: 'TaxUpdateInput' },
)

export type TaxUpdateInput = Static<typeof TaxUpdateInputSchema>

export const UsageAttributionTypeRoleEnumSchema = Type.Union(
  [Type.Literal('hierarchical'), Type.Literal('flat')],
  {
    ref: 'UsageAttributionTypeRoleEnum',
    description:
      'Role of the usage attribution type:\n- `hierarchical`: the type can have a parent and children, and forms a level of the account tree.\n- `flat`: the type stands on its own. It cannot have a parent or children.',
    examples: ['hierarchical'],
  },
)

export type UsageAttributionTypeRoleEnum = Static<typeof UsageAttributionTypeRoleEnumSchema>

export const UsageAttributionTypeObjectSchema = Type.Object(
  {
    lago_id: Type.String({
      format: 'uuid',
      description: 'Unique identifier of the usage attribution type, created by Lago.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    lago_organization_id: Type.String({
      format: 'uuid',
      description: 'Unique identifier of the organization, created by Lago.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    code: Type.String({
      description:
        'Unique code used to identify the usage attribution type within the organization.',
      examples: ['team'],
    }),
    name: Type.Union([
      Type.String({ description: 'Name of the usage attribution type.', examples: ['Team'] }),
      Type.Null(),
    ]),
    description: Type.Union([
      Type.String({
        description: 'Description of the usage attribution type.',
        examples: ['Team that consumed the usage.'],
      }),
      Type.Null(),
    ]),
    attribution_keys: Type.Array(Type.String(), {
      description:
        'Keys of the event properties that attribute usage to this type. A key belongs to a single usage attribution type of the organization.',
      examples: [['team', 'team_id']],
    }),
    role: UsageAttributionTypeRoleEnumSchema,
    lago_parent_id: Type.Union([
      Type.String({
        format: 'uuid',
        description:
          'Unique identifier of the parent usage attribution type, created by Lago. It is `null` when the type has no parent.',
        examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
      }),
      Type.Null(),
    ]),
    parent_code: Type.Union([
      Type.String({
        description:
          'Code of the parent usage attribution type. It is `null` when the type has no parent.',
        examples: ['department'],
      }),
      Type.Null(),
    ]),
    created_at: Type.String({
      format: 'date-time',
      description: 'Creation date of the usage attribution type, in UTC.',
      examples: ['2022-04-29T08:59:51Z'],
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'Date of the last update of the usage attribution type, in UTC.',
      examples: ['2022-04-29T08:59:51Z'],
    }),
  },
  { ref: 'UsageAttributionTypeObject' },
)

export type UsageAttributionTypeObject = Static<typeof UsageAttributionTypeObjectSchema>

export const UsageAttributionTypesPaginatedSchema = Type.Object(
  {
    usage_attribution_types: Type.Array(UsageAttributionTypeObjectSchema),
    meta: PaginationMetaSchema,
  },
  { ref: 'UsageAttributionTypesPaginated' },
)

export type UsageAttributionTypesPaginated = Static<typeof UsageAttributionTypesPaginatedSchema>

export const UsageAttributionTypeBaseInputSchema = Type.Object(
  {
    code: Type.Optional(
      Type.String({
        maxLength: 255,
        description:
          'Unique code used to identify the usage attribution type within the organization. Once usage is attributed to the type, the code cannot be changed.',
        examples: ['team'],
      }),
    ),
    name: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 255,
          description: 'Name of the usage attribution type.',
          examples: ['Team'],
        }),
        Type.Null(),
      ]),
    ),
    description: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Description of the usage attribution type.',
          examples: ['Team that consumed the usage.'],
        }),
        Type.Null(),
      ]),
    ),
    attribution_keys: Type.Optional(
      Type.Array(Type.String({ maxLength: 255 }), {
        minItems: 1,
        maxItems: 4,
        description:
          'Keys of the event properties that attribute usage to this type, up to 4. Blank and duplicate keys are removed. A key already used by another usage attribution type of the organization is rejected.',
        examples: [['team', 'team_id']],
      }),
    ),
    role: Type.Optional(UsageAttributionTypeRoleEnumSchema),
    parent_code: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Code of the parent usage attribution type, which must be `hierarchical`. Send `null` or an empty string to remove the parent. Once usage is attributed to the type, the parent cannot be changed.',
          examples: ['department'],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'UsageAttributionTypeBaseInput' },
)

export type UsageAttributionTypeBaseInput = Static<typeof UsageAttributionTypeBaseInputSchema>

export const UsageAttributionTypeCreateInputSchema = Type.Object(
  { usage_attribution_type: UsageAttributionTypeBaseInputSchema },
  { ref: 'UsageAttributionTypeCreateInput' },
)

export type UsageAttributionTypeCreateInput = Static<typeof UsageAttributionTypeCreateInputSchema>

export const UsageAttributionTypeSchema = Type.Object(
  { usage_attribution_type: UsageAttributionTypeObjectSchema },
  { ref: 'UsageAttributionType' },
)

export type UsageAttributionType = Static<typeof UsageAttributionTypeSchema>

export const UsageAttributionTypeUpdateInputSchema = Type.Object(
  { usage_attribution_type: UsageAttributionTypeBaseInputSchema },
  { ref: 'UsageAttributionTypeUpdateInput' },
)

export type UsageAttributionTypeUpdateInput = Static<typeof UsageAttributionTypeUpdateInputSchema>

export const WalletCreateInputSchema = Type.Object(
  {
    wallet: Type.Intersect([
      WalletBaseInputSchema,
      Type.Object({
        external_customer_id: Type.String({
          description: 'The customer external unique identifier (provided by your own application)',
          examples: ['hooli_1234'],
        }),
        rate_amount: Type.Unknown(),
      }),
    ]),
  },
  { ref: 'WalletCreateInput' },
)

export type WalletCreateInput = Static<typeof WalletCreateInputSchema>

export const WalletTransactionCreateInputSchema = Type.Object(
  {
    wallet_transaction: Type.Object({
      wallet_id: Type.String({
        format: 'uuid',
        description:
          "Unique identifier assigned to the wallet within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the wallet's record within the Lago system.",
        examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
      }),
      name: Type.Optional(
        Type.Union([
          Type.String({
            description:
              'The name of the wallet transaction. It will appear on the invoice as the label for the fee. If not set, the label on the invoice will fallback to either `Prepaid credits - {{wallet_name}}` if the wallet name is set, or `Prepaid credits`.\n\nNote that this name will apply to all transactions (`paid_credits`, `granted_credits` and `voided_credits`) created by this action.\n',
            examples: ["Tokens for models 'high-fidelity-boost'"],
          }),
          Type.Null(),
        ]),
      ),
      paid_credits: Type.Optional(
        Type.Union([
          Type.String({
            pattern: '^[0-9]+.?[0-9]*$',
            description: 'The number of paid credits.',
            examples: ['20.0'],
          }),
          Type.Null(),
        ]),
      ),
      granted_credits: Type.Optional(
        Type.Union([
          Type.String({
            pattern: '^[0-9]+.?[0-9]*$',
            description: 'The number of free granted credits.',
            examples: ['10.0'],
          }),
          Type.Null(),
        ]),
      ),
      voided_credits: Type.Optional(
        Type.Union([
          Type.String({
            pattern: '^[0-9]+.?[0-9]*$',
            description: 'The number of voided credits.',
            examples: ['5.0'],
          }),
          Type.Null(),
        ]),
      ),
      voided_transaction_id: Type.Optional(
        Type.Union([
          Type.String({
            format: 'uuid',
            description:
              'Unique identifier of the inbound wallet transaction to void. Only available on traceable wallets, and the target transaction must still have a remaining amount.',
            examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
          Type.Null(),
        ]),
      ),
      priority: Type.Optional(
        Type.Integer({
          minimum: 1,
          maximum: 50,
          description:
            'The priority of the wallet transaction. It drives the order in which credits are consumed. Allowed values: 1-50, where 1 is highest priority and 50 is lowest. Defaults to 50.',
          examples: [50],
        }),
      ),
      invoice_requires_successful_payment: Type.Optional(
        Type.Boolean({
          description:
            'A boolean setting that, when set to true, delays issuing an invoice for a wallet top-up until a successful payment is made; if false, the invoice is issued immediately upon wallet top-up, regardless of the payment status. Default value of false.',
          examples: [false],
        }),
      ),
      ignore_paid_top_up_limits: Type.Optional(
        Type.Boolean({
          description:
            'When true, allows topping up the wallet with transactions that exceed the paid top-up limits. Defaults to false.',
          examples: [false],
        }),
      ),
      purchase_order_number: Type.Optional(
        Type.Union([
          Type.String({
            description:
              "The purchase order number associated with this wallet transaction. It will be added to invoices generated for the resulting wallet top-up. If not set, falls back to the wallet's `purchase_order_number`.",
            examples: ['PO-123'],
          }),
          Type.Null(),
        ]),
      ),
      invoice_custom_section: Type.Optional(InvoiceCustomSectionInputSchema),
      payment_method: Type.Optional(PaymentMethodReferenceSchema),
      metadata: Type.Optional(
        Type.Union([
          Type.Array(
            Type.Object({
              key: Type.Optional(
                Type.String({ description: 'The unique identifier for the attribute.' }),
              ),
              value: Type.Optional(
                Type.String({ description: 'The value associated with the key.' }),
              ),
            }),
            {
              description:
                'This optional field allows you to store a list of key-value pairs that hold additional information or custom attributes related to the data.',
              examples: [
                [
                  { key: 'example key', value: 'example value' },
                  { key: 'another key', value: 'another value' },
                ],
              ],
            },
          ),
          Type.Null(),
        ]),
      ),
    }),
  },
  { ref: 'WalletTransactionCreateInput' },
)

export type WalletTransactionCreateInput = Static<typeof WalletTransactionCreateInputSchema>

export const WalletTransactionObjectSchema = Type.Object(
  {
    lago_id: Type.String({
      format: 'uuid',
      description:
        "Unique identifier assigned to the wallet transaction within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the wallet transaction's record within the Lago system.",
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    lago_wallet_id: Type.String({
      format: 'uuid',
      description:
        "Unique identifier assigned to the wallet within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the wallet's record within the Lago system.",
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    billing_entity_code: Type.String({
      description:
        "The code of the billing entity associated with the wallet transaction. Falls back to the wallet's billing entity when the transaction does not carry one.",
      examples: ['default'],
    }),
    lago_invoice_id: Type.Union([
      Type.String({
        format: 'uuid',
        description:
          "Unique identifier assigned to the invoice associated with this wallet transaction. This ID is exclusively created by Lago and serves as a unique identifier for the invoice's record within the Lago system.",
        examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
      }),
      Type.Null(),
    ]),
    lago_credit_note_id: Type.Union([
      Type.String({
        format: 'uuid',
        description:
          "Unique identifier of the credit note associated with this wallet transaction. This ID is exclusively created by Lago and serves as a unique identifier for the invoice's record within the Lago system.",
        examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
      }),
      Type.Null(),
    ]),
    lago_voided_invoice_id: Type.Union([
      Type.String({
        format: 'uuid',
        description:
          'Unique identifier of the invoice that was voided and triggered the creation of this inbound wallet transaction. Only present for inbound transactions on traceable wallets that were created as a result of an invoice void.',
        examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
      }),
      Type.Null(),
    ]),
    status: Type.Union([Type.Literal('pending'), Type.Literal('settled'), Type.Literal('failed')], {
      description:
        'The status of the wallet transaction. Possible values are `pending`, `settled` or `failed`.',
      examples: ['settled'],
    }),
    source: Type.Union(
      [Type.Literal('manual'), Type.Literal('interval'), Type.Literal('threshold')],
      {
        description:
          'The source field represents the origin or trigger of the wallet transaction. Possible values are `manual`, `interval`, `threshold`',
        examples: ['manual'],
      },
    ),
    transaction_status: Type.Union(
      [
        Type.Literal('purchased'),
        Type.Literal('granted'),
        Type.Literal('voided'),
        Type.Literal('invoiced'),
      ],
      {
        description:
          'The transaction status of the wallet transaction. Possible values are `purchased` (with pending or settled status), `granted` (without invoice_id), `voided` or `invoiced`.',
        examples: ['purchased'],
      },
    ),
    transaction_type: Type.Union([Type.Literal('inbound'), Type.Literal('outbound')], {
      description:
        'The type of transaction. Possible values are `inbound` (increasing the balance) or `outbound` (decreasing the balance).',
      examples: ['inbound'],
    }),
    amount: Type.String({
      pattern: '^[0-9]+.?[0-9]*$',
      description: 'The amount of credits based on the rate and the currency.',
      examples: ['10.0'],
    }),
    credit_amount: Type.String({
      pattern: '^[0-9]+.?[0-9]*$',
      description: 'The number of credits used in the wallet transaction.',
      examples: ['100.0'],
    }),
    invoice_requires_successful_payment: Type.Boolean({
      description:
        'A boolean setting that, when set to true, delays issuing an invoice for a wallet top-up until a successful payment is made; if false, the invoice is issued immediately upon wallet top-up, regardless of the payment status. Default value of false.',
      examples: [false],
    }),
    metadata: Type.Array(
      Type.Object({
        key: Type.Optional(
          Type.String({ description: 'The unique identifier for the attribute.' }),
        ),
        value: Type.Optional(Type.String({ description: 'The value associated with the key.' })),
      }),
      {
        description:
          'This field allows you to store a list of key-value pairs that hold additional information or custom attributes related to the data.',
        examples: [
          [
            { key: 'example key', value: 'example value' },
            { key: 'another key', value: 'another value' },
          ],
        ],
      },
    ),
    remaining_amount_cents: Type.Union([
      Type.Integer({
        description:
          'The remaining unconsumed amount of an inbound wallet transaction, expressed in cents. Only present for inbound transactions on traceable wallets. Tracks how much of the original credited amount has not yet been consumed by outbound transactions.',
        examples: [5000],
      }),
      Type.Null(),
    ]),
    remaining_credit_amount: Type.Union([
      Type.String({
        pattern: '^[0-9]+.?[0-9]*$',
        description:
          'The remaining unconsumed amount of an inbound wallet transaction, expressed in credits. Only present for inbound transactions on traceable wallets.',
        examples: ['5.0'],
      }),
      Type.Null(),
    ]),
    priority: Type.Integer({
      description:
        'The priority of the wallet transaction, used to determine the order in which inbound transactions are consumed. Lower values are consumed first.',
      examples: [50],
    }),
    settled_at: Type.Union([
      Type.String({
        format: 'date-time',
        description:
          'The date when wallet transaction is settled, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
        examples: ['2022-04-29T08:59:51Z'],
      }),
      Type.Null(),
    ]),
    failed_at: Type.Union([
      Type.String({
        format: 'date-time',
        description:
          'The date when the wallet transaction failed, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
        examples: ['2022-04-29T08:59:51Z'],
      }),
      Type.Null(),
    ]),
    created_at: Type.String({
      format: 'date-time',
      description:
        'The date of the wallet transaction creation, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
      examples: ['2022-04-29T08:59:51Z'],
    }),
    name: Type.Union([
      Type.String({
        description:
          'The name of the wallet transaction. It will appear on the invoice as the label for the fee. If not set, the label on the invoice will fallback to either `Prepaid credits - {{wallet_name}}` if the wallet name is set, or `Prepaid credits`.',
        examples: ["Tokens for models 'high-fidelity-boost'"],
      }),
      Type.Null(),
    ]),
    applied_invoice_custom_sections: Type.Optional(
      Type.Array(AppliedInvoiceCustomSectionObjectSchema, {
        description:
          'The invoice custom sections applied to invoices generated by this wallet transaction.',
      }),
    ),
    payment_method: PaymentMethodReferenceSchema,
    purchase_order_number: Type.Union([
      Type.String({
        description:
          "The purchase order number associated with this wallet transaction. It will be added to invoices generated for the resulting wallet top-up. If not set, falls back to the wallet's `purchase_order_number`.",
        examples: ['PO-123'],
      }),
      Type.Null(),
    ]),
  },
  { ref: 'WalletTransactionObject' },
)

export type WalletTransactionObject = Static<typeof WalletTransactionObjectSchema>

export const WalletTransactionsSchema = Type.Object(
  { wallet_transactions: Type.Array(WalletTransactionObjectSchema) },
  { ref: 'WalletTransactions' },
)

export type WalletTransactions = Static<typeof WalletTransactionsSchema>

export const WalletTransactionSchema = Type.Object(
  { wallet_transaction: WalletTransactionObjectSchema },
  { ref: 'WalletTransaction' },
)

export type WalletTransaction = Static<typeof WalletTransactionSchema>

export const WalletTransactionPaymentUrlSchema = Type.Object(
  {
    wallet_transaction_payment_details: Type.Object({
      lago_customer_id: Type.String({
        description:
          "Unique identifier assigned to the customer within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the customer's record within the Lago system",
        examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
      }),
      lago_wallet_transaction_id: Type.String({
        description:
          "Unique identifier assigned to the wallet transaction within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the wallet transaction's record within the Lago system",
        examples: ['1e501a90-1a90-1a90-1a90-1a901a901a80'],
      }),
      external_customer_id: Type.String({
        description: 'The customer external unique identifier (provided by your own application)',
        examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
      }),
      payment_provider: Type.String({
        description: 'The Payment Provider name linked to the Customer.',
        examples: ['stripe'],
      }),
      payment_url: Type.String({
        description: 'The generated Payment URL for the Wallet transaction.',
        examples: ['https://foo.bar'],
      }),
    }),
  },
  {
    ref: 'WalletTransactionPaymentUrl',
    description: 'The payment details generated for a wallet transaction.',
  },
)

export type WalletTransactionPaymentUrl = Static<typeof WalletTransactionPaymentUrlSchema>

export const WalletTransactionConsumptionObjectSchema = Type.Object(
  {
    lago_id: Type.String({
      format: 'uuid',
      description:
        'Unique identifier assigned to the wallet transaction consumption within the Lago application.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    amount_cents: Type.Integer({
      description: 'The amount consumed from the inbound wallet transaction, expressed in cents.',
      examples: [5000],
    }),
    credit_amount: Type.String({
      pattern: '^[0-9]+.?[0-9]*$',
      description: 'The amount consumed from the inbound wallet transaction, expressed in credits.',
      examples: ['5.0'],
    }),
    created_at: Type.String({
      format: 'date-time',
      description:
        'The date of the consumption record creation, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
      examples: ['2022-04-29T08:59:51Z'],
    }),
    wallet_transaction: WalletTransactionObjectSchema,
  },
  { ref: 'WalletTransactionConsumptionObject' },
)

export type WalletTransactionConsumptionObject = Static<
  typeof WalletTransactionConsumptionObjectSchema
>

export const WalletTransactionConsumptionsSchema = Type.Object(
  { wallet_transaction_consumptions: Type.Array(WalletTransactionConsumptionObjectSchema) },
  { ref: 'WalletTransactionConsumptions' },
)

export type WalletTransactionConsumptions = Static<typeof WalletTransactionConsumptionsSchema>

export const WalletTransactionConsumptionsPaginatedSchema = Type.Intersect(
  [WalletTransactionConsumptionsSchema, Type.Object({ meta: PaginationMetaSchema })],
  { ref: 'WalletTransactionConsumptionsPaginated' },
)

export type WalletTransactionConsumptionsPaginated = Static<
  typeof WalletTransactionConsumptionsPaginatedSchema
>

export const WalletTransactionFundingObjectSchema = Type.Object(
  {
    lago_id: Type.String({
      format: 'uuid',
      description:
        'Unique identifier assigned to the wallet transaction funding within the Lago application.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    amount_cents: Type.Integer({
      description: 'The amount funded from the inbound wallet transaction, expressed in cents.',
      examples: [5000],
    }),
    credit_amount: Type.String({
      pattern: '^[0-9]+.?[0-9]*$',
      description: 'The amount funded from the inbound wallet transaction, expressed in credits.',
      examples: ['5.0'],
    }),
    created_at: Type.String({
      format: 'date-time',
      description:
        'The date of the funding record creation, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
      examples: ['2022-04-29T08:59:51Z'],
    }),
    wallet_transaction: WalletTransactionObjectSchema,
  },
  { ref: 'WalletTransactionFundingObject' },
)

export type WalletTransactionFundingObject = Static<typeof WalletTransactionFundingObjectSchema>

export const WalletTransactionFundingsSchema = Type.Object(
  { wallet_transaction_fundings: Type.Array(WalletTransactionFundingObjectSchema) },
  { ref: 'WalletTransactionFundings' },
)

export type WalletTransactionFundings = Static<typeof WalletTransactionFundingsSchema>

export const WalletTransactionFundingsPaginatedSchema = Type.Intersect(
  [WalletTransactionFundingsSchema, Type.Object({ meta: PaginationMetaSchema })],
  { ref: 'WalletTransactionFundingsPaginated' },
)

export type WalletTransactionFundingsPaginated = Static<
  typeof WalletTransactionFundingsPaginatedSchema
>

export const WalletTransactionsPaginatedSchema = Type.Intersect(
  [WalletTransactionsSchema, Type.Object({ meta: PaginationMetaSchema })],
  { ref: 'WalletTransactionsPaginated' },
)

export type WalletTransactionsPaginated = Static<typeof WalletTransactionsPaginatedSchema>

export const WebhookPublicKeyObjectSchema = Type.Object(
  {
    public_key: Type.String({
      description:
        'The RSA public key used to verify webhook signatures. The key is PEM encoded, then Base64 encoded with line breaks.',
      examples: [
        'LS0tLS1CRUdJTiBQVUJMSUMgS0VZLS0tLS0KTUlJQklqQU5CZ2txaGtpRzl3\nMEJBUUVGQUFPQ0FROEFNSUlCQ2dLQ0FRRUFyRVBKd3hlZUJwSmRGSXFyRTBO\nMQpnTWxUamNaaTRSeGlwN2FsZ0RqQ3B1M2VlUDU5clZ4TUxmb3ZxVnNndENn\naWZYWGp0WmpFc3NnZVJRejh4TW9MCks1YWY5YjhjTjJlaTNMVlRPMDdxaFRF\nYjBjakM3NmhON1NabnF1aTVvS3haNGVOVml4MTZCWXNLb3pyamd2eWEKWDB2\ncUtNNDlGNzM3dloyTld5M1luS2w3cXNTaGs5NGM5bVlFM1creUNMMERSUFQ5\nZ1AxYlliQ1FHc0hZdVV3TgpIQjVxdlM3OFhhUFY5d1doUGNsNzBYSWlreXhR\nL3BiZGtpOEhoRUhtRTAxVnJwSFhNQW1zNzBXQkQyT0toVTJICm1rdGZaZVpJ\nVmROeU5MUXNacGx3TmphUjZOdWxrdUFyOUZnRStWWXVmL01jUEZYZ1ViRUFt\nMkM3emU4Ulp1eUkKb1FJREFRQUIKLS0tLS1FTkQgUFVCTElDIEtFWS0tLS0t\nCg==\n',
      ],
    }),
  },
  { ref: 'WebhookPublicKeyObject' },
)

export type WebhookPublicKeyObject = Static<typeof WebhookPublicKeyObjectSchema>

export const WebhookPublicKeySchema = Type.Object(
  { webhook: WebhookPublicKeyObjectSchema },
  { ref: 'WebhookPublicKey' },
)

export type WebhookPublicKey = Static<typeof WebhookPublicKeySchema>

export const WebhookEndpointSigningKeyObjectSchema = Type.Object(
  {
    lago_id: Type.String({
      format: 'uuid',
      description: 'Unique identifier of the signing key, created by Lago.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    secret_key: Type.String({
      pattern: '^whsec_',
      description:
        'The secret key to set up a Standard Webhooks library with, prefixed with `whsec_`.',
      examples: ['whsec_ZmFrZS1zZWNyZXQtZm9yLWRvY3VtZW50YXRpb24tb25seQ=='],
    }),
    created_at: Type.String({
      format: 'date-time',
      description:
        'The date of the signing key creation, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
      examples: ['2022-04-29T08:59:51Z'],
    }),
  },
  { ref: 'WebhookEndpointSigningKeyObject' },
)

export type WebhookEndpointSigningKeyObject = Static<typeof WebhookEndpointSigningKeyObjectSchema>

export const WebhookEndpointObjectSchema = Type.Object(
  {
    lago_id: Type.String({
      format: 'uuid',
      description:
        "Unique identifier assigned to the webhook endpoint within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the webhook endpoint's record within the Lago system.",
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    lago_organization_id: Type.String({
      format: 'uuid',
      description:
        "Unique identifier assigned to the organization attached to the webhook endpoint within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the organization's record within the Lago system.",
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    webhook_url: Type.String({
      description: 'The URL of the webhook endpoint.',
      examples: ['https://foo.bar'],
    }),
    signature_algo: Type.Union(
      [Type.Literal('jwt'), Type.Literal('hmac'), Type.Literal('standard_webhooks')],
      { description: 'The algorithm used to sign the webhook payload.', examples: ['hmac'] },
    ),
    name: Type.Union([
      Type.String({
        description: 'The name of the webhook endpoint.',
        examples: ['EC2-production'],
      }),
      Type.Null(),
    ]),
    event_types: Type.Union([
      Type.Array(Type.String(), {
        description:
          'The list of event types sent to this webhook endpoint. When the value is `null`, every event type is sent. When the value is an empty array, no event is sent.',
        examples: [['invoice.voided', 'customer.created']],
      }),
      Type.Null(),
    ]),
    created_at: Type.String({
      format: 'date-time',
      description:
        'The date of the webhook endpoint creation, represented in ISO 8601 datetime format and expressed in Coordinated Universal Time (UTC).',
      examples: ['2022-04-29T08:59:51Z'],
    }),
    signing_keys: Type.Optional(
      Type.Array(WebhookEndpointSigningKeyObjectSchema, {
        description:
          'The signing keys of the endpoint, oldest first, used to verify the `webhook-signature` header of `standard_webhooks` deliveries.\nThe list is empty when the endpoint uses the `jwt` or `hmac` signature algorithm.\nReturned only by the create, update and retrieve endpoints, and only to an API key with write access to webhook endpoints.',
      }),
    ),
  },
  { ref: 'WebhookEndpointObject' },
)

export type WebhookEndpointObject = Static<typeof WebhookEndpointObjectSchema>

export const WebhookEndpointsPaginatedSchema = Type.Object(
  { webhook_endpoints: Type.Array(WebhookEndpointObjectSchema), meta: PaginationMetaSchema },
  { ref: 'WebhookEndpointsPaginated' },
)

export type WebhookEndpointsPaginated = Static<typeof WebhookEndpointsPaginatedSchema>

export const WebhookEndpointCreateInputSchema = Type.Object(
  {
    webhook_endpoint: Type.Object({
      webhook_url: Type.String({
        description:
          'The URL of the webhook endpoint. It must be an HTTP or HTTPS URL with a host, and it must be unique within the organization.',
        examples: ['https://foo.bar'],
      }),
      signature_algo: Type.Optional(
        Type.Union([
          Type.Union(
            [Type.Literal('jwt'), Type.Literal('hmac'), Type.Literal('standard_webhooks')],
            {
              description:
                'The algorithm used to sign the webhook payload. Defaults to `jwt` when no value is passed.\n`standard_webhooks` is available to every organization. An unknown value returns a `422` error with `value_is_invalid` on `signature_algo`.\nCreating a `standard_webhooks` endpoint creates its signing key, returned in `signing_keys`.',
              examples: ['hmac'],
              default: 'jwt',
            },
          ),
          Type.Null(),
        ]),
      ),
      name: Type.Optional(
        Type.Union([
          Type.String({
            description: 'The name of the webhook endpoint.',
            examples: ['EC2-production'],
          }),
          Type.Null(),
        ]),
      ),
      event_types: Type.Optional(
        Type.Union([
          Type.Array(Type.String(), {
            description:
              'The list of event types sent to this webhook endpoint. Pass `null` or `["*"]` to receive every event type. An empty array stops every delivery. Values are trimmed, lowercased and deduplicated, and an unsupported event type is rejected.',
            examples: [['invoice.voided', 'customer.created']],
          }),
          Type.Null(),
        ]),
      ),
    }),
  },
  { ref: 'WebhookEndpointCreateInput' },
)

export type WebhookEndpointCreateInput = Static<typeof WebhookEndpointCreateInputSchema>

export const WebhookEndpointSchema = Type.Object(
  { webhook_endpoint: WebhookEndpointObjectSchema },
  { ref: 'WebhookEndpoint' },
)

export type WebhookEndpoint = Static<typeof WebhookEndpointSchema>

export const WebhookEndpointUpdateInputSchema = Type.Object(
  {
    webhook_endpoint: Type.Object({
      webhook_url: Type.Optional(
        Type.String({
          description:
            'The URL of the webhook endpoint. It must be an HTTP or HTTPS URL with a host, and it must be unique within the organization.',
          examples: ['https://foo.bar'],
        }),
      ),
      signature_algo: Type.Optional(
        Type.Union([Type.Literal('jwt'), Type.Literal('hmac'), Type.Literal('standard_webhooks')], {
          description:
            "The algorithm used to sign the webhook payload. When the field is omitted, the current value is kept. `null` is refused.\n`standard_webhooks` is available to every organization. An unknown value returns a `422` error with `value_is_invalid` on `signature_algo`.\nSwitching to `standard_webhooks` creates the endpoint's signing key, or reuses the key it kept from an earlier switch.",
          examples: ['hmac'],
        }),
      ),
      name: Type.Optional(
        Type.Union([
          Type.String({
            description: 'The name of the webhook endpoint.',
            examples: ['EC2-production'],
          }),
          Type.Null(),
        ]),
      ),
      event_types: Type.Optional(
        Type.Union([
          Type.Array(Type.String(), {
            description:
              'The list of event types sent to this webhook endpoint. Pass `null` or `["*"]` to receive every event type. An empty array stops every delivery. Values are trimmed, lowercased and deduplicated, and an unsupported event type is rejected.',
            examples: [['invoice.voided', 'customer.created']],
          }),
          Type.Null(),
        ]),
      ),
    }),
  },
  { ref: 'WebhookEndpointUpdateInput' },
)

export type WebhookEndpointUpdateInput = Static<typeof WebhookEndpointUpdateInputSchema>

export const AlertCrossedThresholdObjectSchema = Type.Object(
  {
    code: Type.Union([
      Type.String({
        description:
          'Code identifying the threshold inside the alert. Null when the threshold has no code.',
        examples: ['warn'],
      }),
      Type.Null(),
    ]),
    value: Type.String({
      pattern: '^-?[0-9]+(\\.[0-9]+)?$',
      description:
        'The value of the threshold line, formatted as a BigDecimal.\n\nThe unit depends on the alert type: `billable_metric_current_usage_units` and `billable_metric_lifetime_usage_units` are expressed in units, `wallet_credits_balance` and `wallet_credits_ongoing_balance` in credits, and all other types in cents.',
      examples: ['99.0'],
    }),
    recurring: Type.Boolean({
      description:
        'True when the line comes from the recurring threshold of the alert. A recurring threshold produces one line per step, so several lines can share the same code.',
      examples: [false],
    }),
  },
  {
    ref: 'AlertCrossedThresholdObject',
    description: 'A threshold line of the alert, as it was recorded when the webhook was sent.',
  },
)

export type AlertCrossedThresholdObject = Static<typeof AlertCrossedThresholdObjectSchema>

export const ResolvedAlertObjectSchema = Type.Object(
  {
    lago_id: Type.String({
      format: 'uuid',
      description: 'Unique identifier of the resolution, created by Lago.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    lago_organization_id: Type.String({
      format: 'uuid',
      description: 'Unique identifier of the organization, created by Lago.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    lago_alert_id: Type.String({
      format: 'uuid',
      description: 'Unique identifier of the alert, created by Lago.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    lago_subscription_id: Type.Union([
      Type.String({
        format: 'uuid',
        description:
          'Unique identifier of the subscription, created by Lago. Null when the alert is attached to a wallet.',
        examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
      }),
      Type.Null(),
    ]),
    external_subscription_id: Type.Union([
      Type.String({
        description:
          'The subscription external unique identifier (provided by your own application). Null when the alert is attached to a wallet.',
        examples: ['sub_1234567890'],
      }),
      Type.Null(),
    ]),
    lago_wallet_id: Type.Union([
      Type.String({
        format: 'uuid',
        description:
          'Unique identifier of the wallet, created by Lago. Null when the alert is attached to a subscription.',
        examples: [null],
      }),
      Type.Null(),
    ]),
    external_customer_id: Type.String({
      description: 'The customer external unique identifier (provided by your own application).',
      examples: ['cust_1234567890'],
    }),
    billable_metric_code: Type.Union([
      Type.String({
        description:
          'The code of the billable metric associated with the alert. Only for alerts based on a billable metric.',
        examples: ['storage_usage'],
      }),
      Type.Null(),
    ]),
    alert_type: Type.Union(
      [
        Type.Literal('current_usage_amount'),
        Type.Literal('billable_metric_current_usage_amount'),
        Type.Literal('billable_metric_current_usage_units'),
        Type.Literal('lifetime_usage_amount'),
        Type.Literal('billable_metric_lifetime_usage_units'),
        Type.Literal('wallet_balance_amount'),
        Type.Literal('wallet_credits_balance'),
        Type.Literal('wallet_ongoing_balance_amount'),
        Type.Literal('wallet_credits_ongoing_balance'),
      ],
      {
        description: 'The type of the resolved alert.',
        examples: ['billable_metric_current_usage_amount'],
      },
    ),
    alert_code: Type.String({
      description: 'Unique code used to identify the alert.',
      examples: ['storage_threshold_alert'],
    }),
    alert_name: Type.Union([
      Type.String({ description: 'The name of the alert.', examples: ['Storage Usage Alert'] }),
      Type.Null(),
    ]),
    current_value: Type.String({
      description:
        'The value checked when the alert was resolved. For a resolution caused by an alert update, it is the last value checked before the update. Returned as a string formatted as a BigDecimal.',
      examples: ['700.0'],
    }),
    previous_value: Type.String({
      description:
        'The value checked during the previous run. Returned as a string formatted as a BigDecimal.',
      examples: ['1200.0'],
    }),
    recovered_thresholds: Type.Array(AlertCrossedThresholdObjectSchema, {
      description:
        'The threshold lines that are no longer in alarm and are announced by this resolution. Recurring thresholds never resolve and are never listed.',
    }),
    in_alarm_thresholds: Type.Array(Type.String(), {
      description:
        'Every threshold of the alert still in alarm after this resolution, whether or not it asked for resolutions, named by its code, or by its value when it has no code. The first line of a recurring threshold is included when it is in alarm. The list is empty exactly when `fully_resolved` is true.',
      examples: [['warning']],
    }),
    fully_resolved: Type.Boolean({
      description:
        'True when no threshold of the alert is in alarm anymore. A consumer that releases a block only when nothing is in alarm can rely on it.',
      examples: [false],
    }),
    reason: Type.Union(
      [
        Type.Literal('recovered'),
        Type.Literal('threshold_updated'),
        Type.Literal('threshold_removed'),
      ],
      {
        description:
          'Why the alarm was resolved:\n- `recovered`: the checked value moved back to the safe side of the thresholds.\n- `threshold_updated`: an update of the alert moved the thresholds, so they are no longer in alarm at the last checked value. Nothing changed in the usage or the balance.\n- `threshold_removed`: an update of the alert removed the thresholds.',
        examples: ['recovered'],
      },
    ),
    resolved_at: Type.String({
      format: 'date-time',
      description: 'The date and time in UTC (ISO 8601) when Lago resolved the alert.',
      examples: ['2025-05-19T10:04:21Z'],
    }),
  },
  { ref: 'ResolvedAlertObject' },
)

export type ResolvedAlertObject = Static<typeof ResolvedAlertObjectSchema>

export const TriggeredAlertObjectSchema = Type.Object(
  {
    lago_id: Type.String({
      format: 'uuid',
      description: 'Unique identifier of the triggered alert, created by Lago.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    lago_organization_id: Type.String({
      format: 'uuid',
      description: 'Unique identifier of the organization, created by Lago.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    lago_alert_id: Type.String({
      format: 'uuid',
      description: 'Unique identifier of the alert, created by Lago.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    lago_subscription_id: Type.Union([
      Type.String({
        format: 'uuid',
        description:
          'Unique identifier of the subscription, created by Lago. Null when the alert is attached to a wallet.',
        examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
      }),
      Type.Null(),
    ]),
    external_subscription_id: Type.Union([
      Type.String({
        description:
          'The subscription external unique identifier (provided by your own application). Null when the alert is attached to a wallet.',
        examples: ['sub_1234567890'],
      }),
      Type.Null(),
    ]),
    lago_wallet_id: Type.Union([
      Type.String({
        format: 'uuid',
        description:
          'Unique identifier of the wallet, created by Lago. Null when the alert is attached to a subscription.',
        examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
      }),
      Type.Null(),
    ]),
    external_customer_id: Type.String({
      description: 'The customer external unique identifier (provided by your own application).',
      examples: ['cust_1234567890'],
    }),
    billable_metric_code: Type.Union([
      Type.String({
        description:
          'The code of the billable metric associated with the alert. Only for alerts based on a billable metric.',
        examples: ['storage_usage'],
      }),
      Type.Null(),
    ]),
    alert_type: Type.Union(
      [
        Type.Literal('current_usage_amount'),
        Type.Literal('billable_metric_current_usage_amount'),
        Type.Literal('billable_metric_current_usage_units'),
        Type.Literal('lifetime_usage_amount'),
        Type.Literal('billable_metric_lifetime_usage_units'),
        Type.Literal('wallet_balance_amount'),
        Type.Literal('wallet_credits_balance'),
        Type.Literal('wallet_ongoing_balance_amount'),
        Type.Literal('wallet_credits_ongoing_balance'),
      ],
      {
        description: 'The type of alert triggered.',
        examples: ['billable_metric_current_usage_amount'],
      },
    ),
    alert_code: Type.String({
      description: 'Unique code used to identify the alert triggered.',
      examples: ['storage_threshold_alert'],
    }),
    alert_name: Type.Union([
      Type.String({
        description: 'The name of the alert triggered.',
        examples: ['Storage Usage Alert'],
      }),
      Type.Null(),
    ]),
    current_value: Type.String({
      description:
        'When the system checked if this alert should be triggered, this value was retrieved and checked against the thresholds crossed since the previous value. Returned as a string formatted as a BigDecimal.',
      examples: ['1200.0'],
    }),
    previous_value: Type.String({
      description:
        'During the previous run, this value was retrieved. Returned as a string formatted as a BigDecimal.',
      examples: ['900.0'],
    }),
    triggered_at: Type.String({
      format: 'date-time',
      description: 'The date and time in UTC (ISO 8601) when the system triggered the alert.',
      examples: ['2025-05-19T10:04:21Z'],
    }),
    crossed_thresholds: Type.Array(AlertCrossedThresholdObjectSchema, {
      description:
        'The threshold lines crossed since the previous check. Every recurring line crossed in that interval is present, so one recurring threshold can appear several times.',
    }),
  },
  { ref: 'TriggeredAlertObject' },
)

export type TriggeredAlertObject = Static<typeof TriggeredAlertObjectSchema>

export const CustomerIntegrationErrorObjectSchema = Type.Object(
  {
    lago_customer_id: Type.String({
      format: 'uuid',
      description:
        "Unique identifier assigned to the customer within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the customer's record within the Lago system.",
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    external_customer_id: Type.String({
      description: 'The customer external unique identifier (provided by your own application)',
      examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
    }),
    accounting_provider: Type.Union(
      [
        Type.Literal('anrok'),
        Type.Literal('hubspot'),
        Type.Literal('netsuite'),
        Type.Literal('xero'),
      ],
      {
        description:
          'The type of provider that failed. The CRM error webhook sends `hubspot` under this same key.',
        examples: ['netsuite'],
      },
    ),
    accounting_provider_code: Type.String({
      description: 'Code of the accounting provider',
      examples: ['Netsuite Prod'],
    }),
    provider_error: Type.Union([Type.String(), Type.Any()]),
  },
  { ref: 'CustomerIntegrationErrorObject' },
)

export type CustomerIntegrationErrorObject = Static<typeof CustomerIntegrationErrorObjectSchema>

export const CustomerPaymentProviderErrorObjectSchema = Type.Object(
  {
    lago_customer_id: Type.String({
      format: 'uuid',
      description:
        "Unique identifier assigned to the customer within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the customer's record within the Lago system.",
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    external_customer_id: Type.String({
      description: 'The customer external unique identifier (provided by your own application).',
      examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
    }),
    payment_provider: Type.Union(
      [
        Type.Literal('adyen'),
        Type.Literal('cashfree'),
        Type.Literal('flutterwave'),
        Type.Literal('gocardless'),
        Type.Literal('moneyhash'),
        Type.Literal('stripe'),
      ],
      {
        description: 'The type of payment provider the customer is attached to.',
        examples: ['stripe'],
      },
    ),
    payment_provider_code: Type.Union([
      Type.String({
        description:
          'Code of the payment provider connection. It is `null` when no payment provider connection is recorded on the customer, for example when the connection could not be created.',
        examples: ['stripe-eu-1'],
      }),
      Type.Null(),
    ]),
    provider_error: Type.Union([Type.String(), Type.Any()], {
      description:
        'The error returned by the payment provider. It carries a `message` and an `error_code` key.',
    }),
  },
  { ref: 'CustomerPaymentProviderErrorObject' },
)

export type CustomerPaymentProviderErrorObject = Static<
  typeof CustomerPaymentProviderErrorObjectSchema
>

export const CustomerTaxProviderErrorObjectSchema = Type.Object(
  {
    lago_customer_id: Type.String({
      format: 'uuid',
      description:
        "Unique identifier assigned to the customer within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the customer's record within the Lago system.",
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    external_customer_id: Type.String({
      description: 'The customer external unique identifier (provided by your own application)',
      examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
    }),
    tax_provider: Type.Union([Type.Literal('anrok'), Type.Literal('avalara')], {
      description: 'The type of tax provider',
      examples: ['anrok'],
    }),
    tax_provider_code: Type.String({
      description: 'Code of the tax provider',
      examples: ['Anrok Prod'],
    }),
    provider_error: Type.Union([Type.String(), Type.Any()]),
  },
  { ref: 'CustomerTaxProviderErrorObject' },
)

export type CustomerTaxProviderErrorObject = Static<typeof CustomerTaxProviderErrorObjectSchema>

export const CustomerViesCheckObjectSchema = Type.Intersect(
  [
    CustomerBaseObjectSchema,
    Type.Object({
      vies_check: Type.Optional(
        Type.Object(
          {
            valid: Type.Optional(
              Type.Boolean({
                description:
                  'Whether VIES recognises the tax identification number of the customer as a valid VAT number.',
                examples: [true],
              }),
            ),
            valid_format: Type.Optional(
              Type.Boolean({
                description:
                  'Whether the tax identification number of the customer has the format of a VAT number. Sent when VIES returned no match or could not be reached.',
                examples: [true],
              }),
            ),
            error: Type.Optional(
              Type.String({
                description:
                  'Message returned when the VIES service could not be reached. Sent only in that case.',
                examples: ['The VIES web service returned the error: rate limit exceeded'],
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
  ],
  { ref: 'CustomerViesCheckObject' },
)

export type CustomerViesCheckObject = Static<typeof CustomerViesCheckObjectSchema>

export const CreditNotePaymentProviderRefundErrorSchema = Type.Object(
  {
    lago_credit_note_id: Type.String({
      format: 'uuid',
      description:
        'Unique identifier assigned to the credit note within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the credit note record within the Lago system.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    lago_customer_id: Type.String({
      format: 'uuid',
      description:
        "Unique identifier assigned to the customer within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the customer's record within the Lago system.",
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    external_customer_id: Type.String({
      description: 'The customer external unique identifier (provided by your own application)',
      examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
    }),
    provider_customer_id: Type.Optional(
      Type.String({
        description: 'Unique identifier of the customer within the payment provider',
        examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
      }),
    ),
    payment_provider: Type.Union(
      [
        Type.Literal('adyen'),
        Type.Literal('cashfree'),
        Type.Literal('gocardless'),
        Type.Literal('stripe'),
      ],
      { description: 'The type of payment provider code', examples: ['stripe'] },
    ),
    payment_provider_code: Type.Optional(
      Type.String({ description: 'Code of the payment provider', examples: ['Stripe Prod'] }),
    ),
    provider_error: Type.Optional(Type.Union([Type.String(), Type.Any()])),
  },
  { ref: 'CreditNotePaymentProviderRefundError' },
)

export type CreditNotePaymentProviderRefundError = Static<
  typeof CreditNotePaymentProviderRefundErrorSchema
>

export const OverdueBalancePerCurrencyObjectSchema = Type.Object(
  {
    amount_cents: Type.Integer({
      description: 'The amount of the overdue balance for this currency, expressed in cents.',
      examples: [120],
    }),
    currency: CurrencySchema,
  },
  { ref: 'OverdueBalancePerCurrencyObject' },
)

export type OverdueBalancePerCurrencyObject = Static<typeof OverdueBalancePerCurrencyObjectSchema>

export const DunningCampaignFinishedObjectSchema = Type.Object(
  {
    external_customer_id: Type.String({
      description: 'The customer external unique identifier (provided by your own application).',
      examples: ['cus_0987654321'],
    }),
    dunning_campaign_code: Type.String({
      description: 'Unique code used to identify the dunning campaign that finished.',
      examples: ['dun_code_1234'],
    }),
    overdue_balance_cents: Type.Integer({
      description:
        'The overdue balance held in the customer currency, expressed in cents. Use `overdue_balances` for the amounts held in the other currencies.',
      examples: [120],
    }),
    overdue_balance_currency: CurrencySchema,
    overdue_balances: Type.Array(OverdueBalancePerCurrencyObjectSchema, {
      description: 'Overdue balance broken down per currency.',
    }),
  },
  { ref: 'DunningCampaignFinishedObject' },
)

export type DunningCampaignFinishedObject = Static<typeof DunningCampaignFinishedObjectSchema>

export const EventErrorsObjectSchema = Type.Object(
  {
    status: Type.Integer({
      description: 'HTTP status code. It will always be 422',
      examples: [422],
    }),
    error: Type.String({
      description: 'HTTP error description. It will always be "Unprocessable entity"',
      examples: ['Unprocessable entity'],
    }),
    message: Type.String({
      description:
        'The validation errors that were detected on the event, serialized as a JSON string.',
      examples: ['{"target_wallet_code":["target_wallet_code_not_found"]}'],
    }),
    event: EventObjectSchema,
  },
  { ref: 'EventErrorsObject' },
)

export type EventErrorsObject = Static<typeof EventErrorsObjectSchema>

export const EventsErrorsObjectSchema = Type.Object(
  {
    invalid_code: Type.Array(Type.String(), {
      description: 'List of event transaction_id with an invalid code',
      examples: [['transaction_1234567890']],
    }),
    missing_aggregation_property: Type.Array(Type.String(), {
      description: 'List of event transaction_id with a missing aggregation property',
      examples: [['transaction_1234567890']],
    }),
    invalid_filter_values: Type.Array(Type.String(), {
      description: 'List of event transaction_id with invalid filter values',
      examples: [['transaction_1234567890']],
    }),
    missing_group_key: Type.Union([
      Type.Array(Type.String(), {
        description:
          '**Deprecated.** List of event transaction_id with a missing group key. The key is always sent, and its value is always `null`.',
        examples: [null],
        deprecated: true,
      }),
      Type.Null(),
    ]),
  },
  { ref: 'EventsErrorsObject' },
)

export type EventsErrorsObject = Static<typeof EventsErrorsObjectSchema>

export const FeeTaxProviderErrorObjectSchema = Type.Object(
  {
    tax_provider_code: Type.String({
      description: 'Code of the tax provider connection that returned the error.',
      examples: ['Anrok Prod'],
    }),
    lago_charge_id: Type.Union([
      Type.String({
        format: 'uuid',
        description: 'Unique identifier assigned to the charge that the fee belongs to',
        examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
      }),
      Type.Null(),
    ]),
    event_transaction_id: Type.Union([
      Type.String({
        description:
          'Unique identifier assigned to the transaction. This field is specifically displayed when the fee type is `charge`.',
        examples: ['transaction_1234567890'],
      }),
      Type.Null(),
    ]),
    provider_error: Type.Union([Type.String(), Type.Any()]),
  },
  { ref: 'FeeTaxProviderErrorObject' },
)

export type FeeTaxProviderErrorObject = Static<typeof FeeTaxProviderErrorObjectSchema>

export const InvoicePaymentDisputeLostObjectSchema = Type.Object(
  {
    invoice: InvoiceObjectSchema,
    provider_error: Type.Optional(
      Type.String({
        description:
          'The dispute reason reported by the payment provider. This key is omitted when the dispute is marked as lost without a reason, which is the case when the dispute is lost through the API endpoint.',
        examples: ['fraudulent'],
      }),
    ),
  },
  { ref: 'InvoicePaymentDisputeLostObject' },
)

export type InvoicePaymentDisputeLostObject = Static<typeof InvoicePaymentDisputeLostObjectSchema>

export const InvoicePaymentFailureObjectSchema = Type.Object(
  {
    lago_invoice_id: Type.String({
      format: 'uuid',
      description:
        "Unique identifier assigned to the invoice within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the invoice's record within the Lago system.",
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    lago_customer_id: Type.String({
      format: 'uuid',
      description:
        "Unique identifier assigned to the customer within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the customer's record within the Lago system.",
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    external_customer_id: Type.String({
      description: 'The customer external unique identifier (provided by your own application)',
      examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
    }),
    provider_customer_id: Type.Union([
      Type.String({
        description:
          'Unique identifier of the customer within the payment provider. It is `null` when the payment failed before the payment provider was called.',
        examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
      }),
      Type.Null(),
    ]),
    payment_provider: Type.Union([
      Type.Union(
        [
          Type.Literal('adyen'),
          Type.Literal('cashfree'),
          Type.Literal('gocardless'),
          Type.Literal('moneyhash'),
          Type.Literal('stripe'),
        ],
        {
          description:
            'The payment provider of the customer. It is `null` when the customer has no payment provider.',
          examples: ['stripe'],
        },
      ),
      Type.Null(),
    ]),
    payment_provider_code: Type.Union([
      Type.String({
        description:
          'Code of the payment provider connection of the customer. It is `null` when the customer has no payment provider.',
        examples: ['stripe-eu-1'],
      }),
      Type.Null(),
    ]),
    provider_error: Type.Union(
      [
        Type.Null(),
        Type.Object({
          message: Type.Optional(
            Type.Union([
              Type.String({
                description: 'The error message returned by the payment provider.',
                examples: ['Your card was declined.'],
              }),
              Type.Null(),
            ]),
          ),
          error_code: Type.Optional(
            Type.Union([
              Type.String({
                description: 'The error code returned by the payment provider.',
                examples: ['card_declined'],
              }),
              Type.Null(),
            ]),
          ),
        }),
      ],
      {
        description:
          'The error returned by the payment provider. It is `null` when the payment failed before the payment provider was called.',
      },
    ),
    error_details: Type.Union([
      Type.Any({
        description:
          'Extra details about the failure. It carries `code` set to `customer_must_have_payment_provider` when a payment is retried for a customer without a payment provider, and the details of the provider exception when one was raised. It is `null` when the failure carries no extra details.',
        examples: [{ code: 'customer_must_have_payment_provider' }],
      }),
      Type.Null(),
    ]),
  },
  { ref: 'InvoicePaymentFailureObject' },
)

export type InvoicePaymentFailureObject = Static<typeof InvoicePaymentFailureObjectSchema>

export const IntegrationProviderErrorObjectSchema = Type.Object(
  {
    lago_integration_id: Type.String({
      format: 'uuid',
      description:
        "Unique identifier assigned to the integration within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the integration's record within the Lago system.",
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    provider: Type.String({
      description: 'The type of integration provider',
      examples: ['netsuite'],
    }),
    provider_code: Type.String({
      description: 'Unique code used to identify an integration connection.',
      examples: ['netsuite-eu-1'],
    }),
    provider_error: Type.Union([Type.String(), Type.Any()]),
  },
  { ref: 'IntegrationProviderErrorObject' },
)

export type IntegrationProviderErrorObject = Static<typeof IntegrationProviderErrorObjectSchema>

export const PaymentProviderErrorObjectSchema = Type.Object(
  {
    lago_payment_provider_id: Type.String({
      format: 'uuid',
      description:
        "Unique identifier assigned to the payment provider within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the payment provider's record within the Lago system.",
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    payment_provider_name: Type.String({
      description: 'The name of the payment provider connection.',
      examples: ['Stripe Prod'],
    }),
    payment_provider_code: Type.String({
      description: 'Code of the payment provider connection.',
      examples: ['stripe'],
    }),
    source: Type.Literal('stripe', {
      description: 'The payment provider that raised the error.',
      examples: ['stripe'],
    }),
    action: Type.Literal('payment_provider.register_webhook', {
      description: 'The action that was being performed when the error occurred.',
      examples: ['payment_provider.register_webhook'],
    }),
    provider_error: Type.Union([Type.String(), Type.Any()], {
      description:
        'The error returned by the payment provider. It carries a `message` and a `code` key.',
    }),
  },
  { ref: 'PaymentProviderErrorObject' },
)

export type PaymentProviderErrorObject = Static<typeof PaymentProviderErrorObjectSchema>

export const PaymentRequestPaymentFailureObjectSchema = Type.Object(
  {
    lago_payment_request_id: Type.String({
      format: 'uuid',
      description:
        'Unique identifier assigned to the payment request within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the payment request record within the Lago system.',
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    lago_invoice_ids: Type.Array(Type.String({ format: 'uuid' }), {
      description:
        'List of unique identifiers assigned to the invoices within the Lago application. These IDs are exclusively created by Lago and serve as unique identifiers for the invoices records within the Lago system.',
      examples: [['1a901a90-1a90-1a90-1a90-1a901a901a90']],
    }),
    lago_customer_id: Type.String({
      format: 'uuid',
      description:
        "Unique identifier assigned to the customer within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the customer's record within the Lago system.",
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    external_customer_id: Type.String({
      description: 'The customer external unique identifier (provided by your own application)',
      examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
    }),
    provider_customer_id: Type.Optional(
      Type.String({
        description: 'Unique identifier of the customer within the payment provider',
        examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
      }),
    ),
    payment_provider: Type.Union(
      [
        Type.Literal('adyen'),
        Type.Literal('cashfree'),
        Type.Literal('gocardless'),
        Type.Literal('moneyhash'),
        Type.Literal('stripe'),
      ],
      { description: 'The type of payment provider', examples: ['stripe'] },
    ),
    payment_provider_code: Type.Optional(
      Type.String({ description: 'Code of the payment provider', examples: ['Stripe Prod'] }),
    ),
    provider_error: Type.Optional(Type.Union([Type.String(), Type.Any()])),
  },
  { ref: 'PaymentRequestPaymentFailureObject' },
)

export type PaymentRequestPaymentFailureObject = Static<
  typeof PaymentRequestPaymentFailureObjectSchema
>

export const QuoteWithVersionObjectSchema = Type.Intersect(
  [QuoteBaseObjectSchema, Type.Object({ version: QuoteVersionObjectSchema })],
  { ref: 'QuoteWithVersionObject' },
)

export type QuoteWithVersionObject = Static<typeof QuoteWithVersionObjectSchema>

export const SubscriptionWithCustomerObjectSchema = Type.Intersect(
  [
    SubscriptionObjectSchema,
    Type.Object({
      plan: PlanObjectSchema,
      customer: CustomerObjectSchema,
      entitlements: Type.Optional(
        Type.Array(SubscriptionEntitlementObjectSchema, {
          description:
            'The feature entitlements of the subscription. Only sent with the `subscription.started` and `subscription.updated` webhooks.',
        }),
      ),
    }),
  ],
  { ref: 'SubscriptionWithCustomerObject' },
)

export type SubscriptionWithCustomerObject = Static<typeof SubscriptionWithCustomerObjectSchema>

export const SubscriptionWithThresholdObjectSchema = Type.Intersect(
  [
    SubscriptionObjectSchema,
    Type.Object({
      plan: PlanObjectSchema,
      customer: CustomerObjectSchema,
      usage_threshold: UsageThresholdObjectSchema,
      applicable_usage_thresholds: Type.Array(ApplicableUsageThresholdSchema, {
        description: 'List of usage thresholds applicable to this subscription.',
      }),
    }),
  ],
  { ref: 'SubscriptionWithThresholdObject' },
)

export type SubscriptionWithThresholdObject = Static<typeof SubscriptionWithThresholdObjectSchema>

export const WalletTransactionObjectExtendedSchema = Type.Intersect(
  [WalletTransactionObjectSchema, Type.Object({ wallet: WalletObjectSchema })],
  { ref: 'WalletTransactionObjectExtended' },
)

export type WalletTransactionObjectExtended = Static<typeof WalletTransactionObjectExtendedSchema>

export const WalletTransactionPaymentFailureObjectSchema = Type.Object(
  {
    lago_wallet_transaction_id: Type.String({
      format: 'uuid',
      description:
        "Unique identifier assigned to the wallet transaction within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the wallet transaction's record within the Lago system.",
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    lago_customer_id: Type.String({
      format: 'uuid',
      description:
        "Unique identifier assigned to the customer within the Lago application. This ID is exclusively created by Lago and serves as a unique identifier for the customer's record within the Lago system.",
      examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
    }),
    external_customer_id: Type.String({
      description: 'The customer external unique identifier (provided by your own application)',
      examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
    }),
    provider_customer_id: Type.Optional(
      Type.String({
        description: 'Unique identifier of the customer within the payment provider',
        examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
      }),
    ),
    payment_provider: Type.Union(
      [
        Type.Literal('adyen'),
        Type.Literal('cashfree'),
        Type.Literal('gocardless'),
        Type.Literal('moneyhash'),
        Type.Literal('stripe'),
      ],
      { description: 'The type of payment provider', examples: ['stripe'] },
    ),
    payment_provider_code: Type.Optional(
      Type.String({ description: 'Code of the payment provider', examples: ['Stripe Prod'] }),
    ),
    provider_error: Type.Optional(Type.Union([Type.String(), Type.Any()])),
  },
  { ref: 'WalletTransactionPaymentFailureObject' },
)

export type WalletTransactionPaymentFailureObject = Static<
  typeof WalletTransactionPaymentFailureObjectSchema
>

export const SubscriptionSchema = Type.Object(
  { subscription: SubscriptionObjectSchema },
  { ref: 'Subscription' },
)

export type Subscription = Static<typeof SubscriptionSchema>

export const SubscriptionEntitlementSchema = Type.Object(
  { entitlement: SubscriptionEntitlementObjectSchema },
  { ref: 'SubscriptionEntitlement' },
)

export type SubscriptionEntitlement = Static<typeof SubscriptionEntitlementSchema>

export const PageParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const PerPageParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const ExternalCustomerIdParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] })),
)
export const ExternalSubscriptionIdParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] })),
)
export const BillingEntityCodeParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['acme_corp'] })),
)
export const MonthsParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const PurchaseOrderNumberParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['PO-123'] })),
)
export const ExternalCustomerIdPathParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] })),
)
export const CurrencyParamsSchema = resolver(toStandardSchemaV1(Type.String({ examples: ['EUR'] })))
export const PaymentStatusParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('pending'), Type.Literal('failed'), Type.Literal('succeeded')], {
      examples: ['pending'],
    }),
  ),
)
export const WalletCodeParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['wallet-code'] })),
)
export const LagoInvoiceIdParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({ format: 'uuid', examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
)
export const LagoOrderFormIdParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({ format: 'uuid', examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
)
export const LagoOrderIdParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({ format: 'uuid', examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
)
export const PlanCodeParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['startup'] })),
)
export const ChargeCodeParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['api_requests_charge'] })),
)
export const ChargeFilterIdParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({ format: 'uuid', examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
)
export const FixedChargeCodeParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['setup_fee_charge'] })),
)
export const LagoQuoteIdParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({ format: 'uuid', examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
)
export const LagoQuoteVersionIdParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({ format: 'uuid', examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
)
export const SubscriptionStatusParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Type.Union(
        [
          Type.Literal('pending'),
          Type.Literal('active'),
          Type.Literal('terminated'),
          Type.Literal('canceled'),
          Type.Literal('incomplete'),
        ],
        { examples: ['active'], default: 'active' },
      ),
    ),
  ),
)
export const SubscriptionExternalIdPathParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['sub_1234567890'] })),
)
export const WebhookSignatureParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] })),
)
export const WebhookSignatureAlgorithmParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('jwt'), Type.Literal('hmac')], { examples: ['hmac'] }),
  ),
)
export const WebhookUniqueKeyParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({ format: 'uuid', examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
)
export const StandardWebhooksIdParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({ format: 'uuid', examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
  ),
)
export const StandardWebhooksTimestampParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ pattern: '^[0-9]+$', examples: ['1651222791'] })),
)
export const StandardWebhooksSignatureParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({ pattern: '^v1,', examples: ['v1,AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8='] }),
  ),
)

export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }

export const UnauthorizedResponse = {
  description: 'Unauthorized error',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorUnauthorizedSchema)) },
  },
}
export const ForbiddenResponse = {
  description: 'Forbidden',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorForbiddenSchema)) },
  },
}
export const BadRequestResponse = {
  description: 'Bad Request error',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorBadRequestSchema)) },
  },
}
export const UnprocessableEntityResponse = {
  description: 'Unprocessable entity error',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorUnprocessableEntitySchema)) },
  },
}
export const NotFoundResponse = {
  description: 'Not Found error',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorNotFoundSchema)) } },
}
export const NotAllowedResponse = {
  description: 'Not Allowed error',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(ApiErrorNotAllowedSchema)) },
  },
}
