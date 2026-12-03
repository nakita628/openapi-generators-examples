import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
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

export const StandardHeaderSchemaSchema = Type.String({
  ref: 'standard_header_schema',
  pattern: '^.*$',
  minLength: 1,
  maxLength: 16000,
  description:
    'Standard headers are generally less restrictive in structure due to historical precedent across browsers, etc. This is a common schema for use in defining most standard headers.',
})

export type StandardHeaderSchema = Static<typeof StandardHeaderSchemaSchema>

export const EmailAddressSchema = Type.String({
  ref: 'email_address',
  pattern:
    '^(?:[A-Za-z0-9!#$%&\'*+/=?^_`{|}~-]+(?:\\.[A-Za-z0-9!#$%&\'*+/=?^_`{|}~-]+)*|"(?:[\\x01-\\x08\\x0b\\x0c\\x0e-\\x1f\\x21\\x23-\\x5b\\x5d-\\x7f]|\\\\[\\x01-\\x09\\x0b\\x0c\\x0e-\\x7f])*")@(?:(?:[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?\\.)+[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?|\\[(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?|[A-Za-z0-9-]*[A-Za-z0-9]:(?:[\\x01-\\x08\\x0b\\x0c\\x0e-\\x1f\\x21-\\x5a\\x53-\\x7f]|\\\\[\\x01-\\x09\\x0b\\x0c\\x0e-\\x7f])+)\\])$',
  minLength: 3,
  maxLength: 254,
  description:
    'The internationalized email address.<blockquote><strong>Note:</strong> Up to 64 characters are allowed before and 255 characters are allowed after the <code>@</code> sign. However, the generally accepted maximum length for an email address is 254 characters. The pattern verifies that an unquoted <code>@</code> sign exists.</blockquote>',
})

export type EmailAddress = Static<typeof EmailAddressSchema>

export const CardBrandSchema = Type.Union(
  [
    Type.Literal('VISA'),
    Type.Literal('MASTERCARD'),
    Type.Literal('DISCOVER'),
    Type.Literal('AMEX'),
    Type.Literal('SOLO'),
    Type.Literal('JCB'),
    Type.Literal('STAR'),
    Type.Literal('DELTA'),
    Type.Literal('SWITCH'),
    Type.Literal('MAESTRO'),
    Type.Literal('CB_NATIONALE'),
    Type.Literal('CONFIGOGA'),
    Type.Literal('CONFIDIS'),
    Type.Literal('ELECTRON'),
    Type.Literal('CETELEM'),
    Type.Literal('CHINA_UNION_PAY'),
    Type.Literal('DINERS'),
    Type.Literal('ELO'),
    Type.Literal('HIPER'),
    Type.Literal('HIPERCARD'),
    Type.Literal('RUPAY'),
    Type.Literal('GE'),
    Type.Literal('SYNCHRONY'),
    Type.Literal('EFTPOS'),
    Type.Literal('CARTE_BANCAIRE'),
    Type.Literal('STAR_ACCESS'),
    Type.Literal('PULSE'),
    Type.Literal('NYCE'),
    Type.Literal('ACCEL'),
    Type.Literal('UNKNOWN'),
  ],
  {
    ref: 'card_brand',
    description: 'The card network or brand. Applies to credit, debit, gift, and payment cards.',
  },
)

export type CardBrand = Static<typeof CardBrandSchema>

export const EmailSchema = Type.String({
  ref: 'email',
  pattern:
    "^.*(?:[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+(?:\\.[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+)*|(?:[\\x01-\\x08\\x0b\\x0c\\x0e-\\x1f\\x21\\x23-\\x5b\\x5d-\\x7f]|\\[\\x01-\\x09\\x0b\\x0c\\x0e-\\x7f])*\")@(?:(?:[a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?\\.)+[a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?|\\[(?:(?:(2(5[0-5]|[0-4][0-9])|1[0-9][0-9]|[1-9]?[0-9]))\\.){3}(?:(2(5[0-5]|[0-4][0-9])|1[0-9][0-9]|[1-9]?[0-9])|[a-zA-Z0-9-]*[a-zA-Z0-9]:(?:[\\x01-\\x08\\x0b\\x0c\\x0e-\\x1f\\x21-\\x5a\\x53-\\x7f]|\\[\\x01-\\x09\\x0b\\x0c\\x0e-\\x7f])+)\\]).*$",
  minLength: 3,
  maxLength: 254,
  description:
    'The internationalized email address.<blockquote><strong>Note:</strong> Up to 64 characters are allowed before and 255 characters are allowed after the <code>@</code> sign. However, the generally accepted maximum length for an email address is 254 characters. The pattern verifies that an unquoted <code>@</code> sign exists.</blockquote>',
})

export type Email = Static<typeof EmailSchema>

export const NetworkTransactionSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        pattern: "^[a-zA-Z0-9-_@.:&+=*^'~#!$%()]+$",
        minLength: 9,
        maxLength: 36,
        description:
          'Transaction reference id returned by the scheme. For Visa and Amex, this is the "Tran id" field in response. For MasterCard, this is the "BankNet reference id" field in response. For Discover, this is the "NRID" field in response. The pattern we expect for this field from Visa/Amex/CB/Discover is numeric, Mastercard/BNPP is alphanumeric and Paysecure is alphanumeric with special character -.',
      }),
    ),
    date: Type.Optional(
      Type.String({
        pattern: '^[0-9]+$',
        minLength: 4,
        maxLength: 4,
        description:
          'The date that the transaction was authorized by the scheme. This field may not be returned for all networks. MasterCard refers to this field as "BankNet reference date". For some specific networks, such as MasterCard and Discover, this date field is mandatory when the `previous_network_transaction_reference_id` is passed.',
      }),
    ),
    network: Type.Optional(
      Type.Intersect([
        CardBrandSchema,
        Type.Any({
          description: 'Name of the card network through which the transaction was routed.',
        }),
      ]),
    ),
    acquirer_reference_number: Type.Optional(
      Type.String({
        pattern: '^[a-zA-Z0-9]+$',
        minLength: 1,
        maxLength: 36,
        description:
          'Reference ID issued for the card transaction. This ID can be used to track the transaction across processors, card brands and issuing banks.',
      }),
    ),
  },
  {
    ref: 'network_transaction',
    description: 'Reference values used by the card network to identify a transaction.',
  },
)

export type NetworkTransaction = Static<typeof NetworkTransactionSchema>

export const CurrencyCodeSchema = Type.String({
  ref: 'currency_code',
  pattern: '^[\\S\\s]*$',
  minLength: 3,
  maxLength: 3,
  description:
    'The [three-character ISO-4217 currency code](/api/rest/reference/currency-codes/) that identifies the currency.',
})

export type CurrencyCode = Static<typeof CurrencyCodeSchema>

export const MoneySchema = Type.Object(
  {
    currency_code: CurrencyCodeSchema,
    value: Type.String({
      pattern: '^((-?[0-9]+)|(-?([0-9]+)?[.][0-9]+))$',
      minLength: 0,
      maxLength: 32,
      description:
        'The value, which might be:<ul><li>An integer for currencies like `JPY` that are not typically fractional.</li><li>A decimal fraction for currencies like `TND` that are subdivided into thousandths.</li></ul>For the required number of decimal places for a currency code, see [Currency Codes](/api/rest/reference/currency-codes/).',
    }),
  },
  {
    ref: 'money',
    description:
      'The currency and amount for a financial transaction, such as a balance or payment due.',
  },
)

export type Money = Static<typeof MoneySchema>

export const DateTimeSchema = Type.String({
  ref: 'date_time',
  pattern:
    '^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$',
  minLength: 20,
  maxLength: 64,
  description:
    'The date and time, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). Seconds are required while fractional seconds are optional.<blockquote><strong>Note:</strong> The regular expression provides guidance but does not reject all invalid dates.</blockquote>',
})

export type DateTime = Static<typeof DateTimeSchema>

export const CountryCode2Schema = Type.String({
  ref: 'country_code-2',
  pattern: '^([A-Z]{2}|C2)$',
  minLength: 2,
  maxLength: 2,
  description:
    'The [two-character ISO 3166-1 code](/api/rest/reference/country-codes/) that identifies the country or region.<blockquote><strong>Note:</strong> The country code for Great Britain is <code>GB</code> and not <code>UK</code> as used in the top-level domain names for that country. Use the `C2` country code for China worldwide for comparable uncontrolled price (CUP) method, bank card, and cross-border transactions.</blockquote>',
})

export type CountryCode2 = Static<typeof CountryCode2Schema>

export const Phone2Schema = Type.Object(
  {
    country_code: Type.String({
      pattern: '^[0-9]{1,3}?$',
      minLength: 1,
      maxLength: 3,
      description:
        'The country calling code (CC), in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). The combined length of the CC and the national number must not be greater than 15 digits. The national number consists of a national destination code (NDC) and subscriber number (SN).',
    }),
    national_number: Type.String({
      pattern: '^[0-9]{1,14}?$',
      minLength: 1,
      maxLength: 14,
      description:
        'The national number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). The combined length of the country calling code (CC) and the national number must not be greater than 15 digits. The national number consists of a national destination code (NDC) and subscriber number (SN).',
    }),
    extension_number: Type.Optional(
      Type.String({
        pattern: '^[0-9]{1,15}?$',
        minLength: 1,
        maxLength: 15,
        description: 'The extension number.',
      }),
    ),
  },
  {
    ref: 'phone-2',
    description:
      'The phone number in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en).',
  },
)

export type Phone2 = Static<typeof Phone2Schema>

export const DiscountWithBreakdownSchema = Type.Intersect([MoneySchema, Type.Object({})], {
  ref: 'discount_with_breakdown',
  description:
    'The discount amount and currency code. For list of supported currencies and decimal precision, see the PayPal REST APIs <a href="/docs/integration/direct/rest/currency-codes/">Currency Codes</a>.',
})

export type DiscountWithBreakdown = Static<typeof DiscountWithBreakdownSchema>

export const AmountBreakdownSchema = Type.Object(
  {
    item_total: Type.Optional(
      Type.Intersect([
        MoneySchema,
        Type.Any({
          description:
            'The subtotal for all items. Required if the request includes `purchase_units[].items[].unit_amount`. Must equal the sum of `(items[].unit_amount * items[].quantity)` for all items. <code>item_total.value</code> can not be a negative number.',
        }),
      ]),
    ),
    shipping: Type.Optional(
      Type.Intersect([
        MoneySchema,
        Type.Any({
          description:
            'The shipping fee for all items within a given `purchase_unit`. <code>shipping.value</code> can not be a negative number.',
        }),
      ]),
    ),
    handling: Type.Optional(
      Type.Intersect([
        MoneySchema,
        Type.Any({
          description:
            'The handling fee for all items within a given `purchase_unit`. <code>handling.value</code> can not be a negative number.',
        }),
      ]),
    ),
    tax_total: Type.Optional(
      Type.Intersect([
        MoneySchema,
        Type.Any({
          description:
            'The total tax for all items. Required if the request includes `purchase_units.items.tax`. Must equal the sum of `(items[].tax * items[].quantity)` for all items. <code>tax_total.value</code> can not be a negative number.',
        }),
      ]),
    ),
    insurance: Type.Optional(
      Type.Intersect([
        MoneySchema,
        Type.Any({
          description:
            'The insurance fee for all items within a given `purchase_unit`. <code>insurance.value</code> can not be a negative number.',
        }),
      ]),
    ),
    shipping_discount: Type.Optional(
      Type.Intersect([
        MoneySchema,
        Type.Any({
          description:
            'The shipping discount for all items within a given `purchase_unit`. <code>shipping_discount.value</code> can not be a negative number.',
        }),
      ]),
    ),
    discount: Type.Optional(
      Type.Intersect([
        DiscountWithBreakdownSchema,
        Type.Any({
          description:
            'The discount for all items within a given `purchase_unit`. <code>discount.value</code> can not be a negative number.',
        }),
      ]),
    ),
  },
  {
    ref: 'amount_breakdown',
    description:
      'The breakdown of the amount. Breakdown provides details such as total item amount, total tax amount, shipping, handling, insurance, and discounts, if any.',
  },
)

export type AmountBreakdown = Static<typeof AmountBreakdownSchema>

export const AmountWithBreakdownSchema = Type.Intersect(
  [MoneySchema, Type.Object({ breakdown: Type.Optional(AmountBreakdownSchema) })],
  {
    ref: 'amount_with_breakdown',
    description:
      'The total order amount with an optional breakdown that provides details, such as the total item amount, total tax amount, shipping, handling, insurance, and discounts, if any.<br/>If you specify `amount.breakdown`, the amount equals `item_total` plus `tax_total` plus `shipping` plus `handling` plus `insurance` minus `shipping_discount` minus discount.<br/>The amount must be a positive number. For listed of supported currencies and decimal precision, see the PayPal REST APIs <a href="/docs/integration/direct/rest/currency-codes/">Currency Codes</a>.',
  },
)

export type AmountWithBreakdown = Static<typeof AmountWithBreakdownSchema>

export const AccountId2Schema = Type.String({
  ref: 'account_id-2',
  pattern: '^[2-9A-HJ-NP-Z]{13}$',
  minLength: 13,
  maxLength: 13,
  description: 'The account identifier for a PayPal account.',
})

export type AccountId2 = Static<typeof AccountId2Schema>

export const PayeeBaseSchema = Type.Object(
  {
    email_address: Type.Optional(
      Type.Intersect([EmailSchema, Type.Any({ description: 'The email address of merchant.' })]),
    ),
    merchant_id: Type.Optional(
      Type.Intersect([
        AccountId2Schema,
        Type.Any({ description: 'The encrypted PayPal account ID of the merchant.' }),
      ]),
    ),
  },
  {
    ref: 'payee_base',
    description:
      'The details for the merchant who receives the funds and fulfills the order. The merchant is also known as the payee.',
  },
)

export type PayeeBase = Static<typeof PayeeBaseSchema>

export const PayeeSchema = Type.Intersect([PayeeBaseSchema, Type.Object({})], {
  ref: 'payee',
  description:
    'The merchant who receives the funds and fulfills the order. The merchant is also known as the payee.',
})

export type Payee = Static<typeof PayeeSchema>

// FIXME: JSON Schema `not` is not enforced by this generator; TypeBox v1 has no runtime `Type.Not` and `Value.Check` ignores the keyword (the schema is generated without it)
export const LinkSchemaSchema = Type.Object(
  {
    additionalItems: Type.Optional(Type.Object({}, { description: 'Any additional items.' })),
    dependencies: Type.Optional(Type.Object({}, { description: 'The dependencies.' })),
    items: Type.Optional(Type.Object({}, { description: 'An item.' })),
    definitions: Type.Optional(Type.Object({}, { description: 'Definitions.' })),
    patternProperties: Type.Optional(Type.Object({}, { description: 'The pattern properties.' })),
    properties: Type.Optional(Type.Object({}, { description: 'The properties.' })),
    allOf: Type.Optional(
      Type.Array(
        Type.Object({}, { description: 'A sub-schema against which the data must validate.' }),
        {
          minItems: 0,
          maxItems: 32767,
          description: 'An array of sub-schemas. The data must validate against all sub-schemas.',
        },
      ),
    ),
    anyOf: Type.Optional(
      Type.Array(
        Type.Object({}, { description: 'A sub-schema against which the data must validate.' }),
        {
          minItems: 0,
          maxItems: 32767,
          description:
            'An array of sub-schemas. The data must validate against one or more sub-schemas.',
        },
      ),
    ),
    oneOf: Type.Optional(
      Type.Array(
        Type.Object({}, { description: 'A sub-schema against which the data must validate.' }),
        {
          minItems: 0,
          maxItems: 32767,
          description: 'An array of sub-schemas. The data must validate against one sub-schema.',
        },
      ),
    ),
    not: Type.Optional(Type.Object({}, { description: 'Not.' })),
    links: Type.Optional(
      Type.Array(Type.Object({}, { description: 'A link.', readOnly: true }), {
        minItems: 0,
        maxItems: 32767,
        description: 'An array of links.',
        readOnly: true,
      }),
    ),
    fragmentResolution: Type.Optional(
      Type.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 2147483647,
        description: 'The fragment resolution.',
      }),
    ),
    media: Type.Optional(
      Type.Object(
        {
          type: Type.Optional(
            Type.String({
              pattern: '^[\\S\\s]*$',
              minLength: 0,
              maxLength: 2147483647,
              description:
                'The media type. See [Multipurpose Internet Mail Extensions (MIME) Part Two: Media Types](https://tools.ietf.org/html/rfc2046).',
            }),
          ),
          binaryEncoding: Type.Optional(
            Type.String({
              pattern: '^[\\S\\s]*$',
              minLength: 0,
              maxLength: 2147483647,
              description:
                'The content-encoding scheme. See [Multipurpose Internet Mail Extensions (MIME) Part One: Format of Internet Message Bodies](https://tools.ietf.org/html/rfc2045).',
            }),
          ),
        },
        { description: 'The media type and context-encoding scheme.' },
      ),
    ),
    pathStart: Type.Optional(
      Type.String({
        format: 'uri',
        minLength: 0,
        maxLength: 2147483647,
        description: "To apply this schema to the instances' URIs, start the URIs with this value.",
      }),
    ),
  },
  { ref: 'link_schema', description: 'The request data or link target.' },
)

export type LinkSchema = Static<typeof LinkSchemaSchema>

export const LinkDescriptionSchema = Type.Object(
  {
    href: Type.String({
      pattern: '^[\\S\\s]*$',
      minLength: 0,
      maxLength: 2147483647,
      description:
        'The complete target URL. To make the related call, combine the method with this [URI Template-formatted](https://tools.ietf.org/html/rfc6570) link. For pre-processing, include the `$`, `(`, and `)` characters. The `href` is the key HATEOAS component that links a completed call with a subsequent call.',
    }),
    rel: Type.String({
      pattern: '^[\\S\\s]*$',
      minLength: 0,
      maxLength: 2147483647,
      description:
        'The [link relation type](https://tools.ietf.org/html/rfc5988#section-4), which serves as an ID for a link that unambiguously describes the semantics of the link. See [Link Relations](https://www.iana.org/assignments/link-relations/link-relations.xhtml).',
    }),
    method: Type.Optional(
      Type.Union(
        [
          Type.Literal('GET'),
          Type.Literal('POST'),
          Type.Literal('PUT'),
          Type.Literal('DELETE'),
          Type.Literal('HEAD'),
          Type.Literal('CONNECT'),
          Type.Literal('OPTIONS'),
          Type.Literal('PATCH'),
        ],
        { description: 'The HTTP method required to make the related call.' },
      ),
    ),
    title: Type.Optional(
      Type.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 2147483647,
        description: 'The link title.',
      }),
    ),
    mediaType: Type.Optional(
      Type.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 2147483647,
        description:
          'The media type, as defined by [RFC 2046](https://www.ietf.org/rfc/rfc2046.txt). Describes the link target.',
      }),
    ),
    encType: Type.Optional(
      Type.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 2147483647,
        description: 'The media type in which to submit the request data.',
        default: 'application/json',
      }),
    ),
    schema: Type.Optional(
      Type.Intersect([
        LinkSchemaSchema,
        Type.Any({ description: 'The schema that describes the request data.' }),
      ]),
    ),
    targetSchema: Type.Optional(
      Type.Intersect([
        LinkSchemaSchema,
        Type.Any({ description: 'The schema that describes the link target.' }),
      ]),
    ),
  },
  {
    ref: 'link_description',
    description:
      'The request-related [HATEOAS link](/api/rest/responses/#hateoas-links) information.',
  },
)

export type LinkDescription = Static<typeof LinkDescriptionSchema>

export const ErrorDetailsSchema = Type.Object(
  {
    field: Type.Optional(
      Type.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 2147483647,
        description:
          "The field that caused the error. If this field is in the body, set this value to the field's JSON pointer value. Required for client-side errors.",
      }),
    ),
    value: Type.Optional(
      Type.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 2147483647,
        description: 'The value of the field that caused the error.',
      }),
    ),
    location: Type.Optional(
      Type.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 2147483647,
        description:
          'The location of the field that caused the error. Value is `body`, `path`, or `query`.',
        default: 'body',
      }),
    ),
    issue: Type.String({
      pattern: '^[\\S\\s]*$',
      minLength: 0,
      maxLength: 2147483647,
      description: 'The unique, fine-grained application-level error code.',
    }),
    links: Type.Optional(
      Type.Array(Type.Intersect([LinkDescriptionSchema, Type.Any({ readOnly: true })]), {
        minItems: 1,
        maxItems: 4,
        description:
          'An array of request-related [HATEOAS links](/api/rest/responses/#hateoas-links) that are either relevant to the issue by providing additional information or offering potential resolutions.',
        readOnly: true,
      }),
    ),
    description: Type.Optional(
      Type.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 2147483647,
        description:
          'The human-readable description for an issue. The description can change over the lifetime of an API, so clients must not depend on this value.',
      }),
    ),
  },
  {
    ref: 'error_details',
    description: 'The error details. Required for client-side `4XX` errors.',
  },
)

export type ErrorDetails = Static<typeof ErrorDetailsSchema>

export const ErrorSchema = Type.Object(
  {
    name: Type.String({
      pattern: '^[\\S\\s]*$',
      minLength: 0,
      maxLength: 2147483647,
      description: 'The human-readable, unique name of the error.',
    }),
    message: Type.String({
      pattern: '^[\\S\\s]*$',
      minLength: 0,
      maxLength: 2147483647,
      description: 'The message that describes the error.',
    }),
    debug_id: Type.String({
      pattern: '^[\\S\\s]*$',
      minLength: 0,
      maxLength: 2147483647,
      description: 'The PayPal internal ID. Used for correlation purposes.',
    }),
    details: Type.Optional(
      Type.Array(Type.Intersect([ErrorDetailsSchema, Type.Any()]), {
        minItems: 0,
        maxItems: 32767,
        description: 'An array of additional details about the error.',
      }),
    ),
    links: Type.Optional(
      Type.Array(Type.Intersect([LinkDescriptionSchema, Type.Any({ readOnly: true })]), {
        minItems: 0,
        maxItems: 32767,
        description:
          'An array of request-related [HATEOAS links](/api/rest/responses/#hateoas-links).',
        readOnly: true,
      }),
    ),
  },
  { ref: 'error', description: 'The error details.' },
)

export type Error = Static<typeof ErrorSchema>

export const AuthorizationStatusDetailsSchema = Type.Object(
  {
    reason: Type.Optional(
      Type.Union([Type.Literal('PENDING_REVIEW'), Type.Literal('DECLINED_BY_RISK_FRAUD_FILTERS')], {
        description: 'The reason why the authorized status is `PENDING`.',
      }),
    ),
  },
  {
    ref: 'authorization_status_details',
    description: 'The details of the authorized payment status.',
  },
)

export type AuthorizationStatusDetails = Static<typeof AuthorizationStatusDetailsSchema>

export const AuthorizationStatusSchema = Type.Object(
  {
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('CREATED'),
          Type.Literal('CAPTURED'),
          Type.Literal('DENIED'),
          Type.Literal('PARTIALLY_CAPTURED'),
          Type.Literal('VOIDED'),
          Type.Literal('PENDING'),
        ],
        { description: 'The status for the authorized payment.', readOnly: true },
      ),
    ),
    status_details: Type.Optional(
      Type.Intersect([
        AuthorizationStatusDetailsSchema,
        Type.Any({
          description: 'The details of the authorized order pending status.',
          readOnly: true,
        }),
      ]),
    ),
  },
  {
    ref: 'authorization_status',
    description: 'The status fields and status details for an authorized payment.',
  },
)

export type AuthorizationStatus = Static<typeof AuthorizationStatusSchema>

export const SellerProtectionSchema = Type.Object(
  {
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('ELIGIBLE'),
          Type.Literal('PARTIALLY_ELIGIBLE'),
          Type.Literal('NOT_ELIGIBLE'),
        ],
        {
          description:
            'Indicates whether the transaction is eligible for seller protection. For information, see [PayPal Seller Protection for Merchants](https://www.paypal.com/us/webapps/mpp/security/seller-protection).',
          readOnly: true,
        },
      ),
    ),
    dispute_categories: Type.Optional(
      Type.Array(
        Type.Union([Type.Literal('ITEM_NOT_RECEIVED'), Type.Literal('UNAUTHORIZED_TRANSACTION')], {
          description: 'The condition that is covered for the transaction.',
        }),
        {
          minItems: 0,
          maxItems: 32767,
          description: 'An array of conditions that are covered for the transaction.',
          readOnly: true,
        },
      ),
    ),
  },
  {
    ref: 'seller_protection',
    description:
      'The level of protection offered as defined by [PayPal Seller Protection for Merchants](https://www.paypal.com/us/webapps/mpp/security/seller-protection).',
  },
)

export type SellerProtection = Static<typeof SellerProtectionSchema>

// FIXME: JSON Schema `not` is not enforced by this generator; TypeBox v1 has no runtime `Type.Not` and `Value.Check` ignores the keyword (the schema is generated without it)
export const LinkSchema2Schema = Type.Object(
  {
    additionalItems: Type.Optional(Type.Object({}, { description: 'Any additional items.' })),
    dependencies: Type.Optional(Type.Object({}, { description: 'Any Dependencies.' })),
    items: Type.Optional(Type.Object({}, { description: 'An item.' })),
    definitions: Type.Optional(Type.Object({}, { description: 'Definitions.' })),
    patternProperties: Type.Optional(Type.Object({}, { description: 'The pattern properties.' })),
    properties: Type.Optional(Type.Object({}, { description: 'Properties.' })),
    allOf: Type.Optional(
      Type.Array(
        Type.Object({}, { description: 'A sub-schema against which the data must validate.' }),
        {
          minItems: 0,
          maxItems: 32767,
          description: 'An array of sub-schemas. The data must validate against all sub-schemas.',
        },
      ),
    ),
    anyOf: Type.Optional(
      Type.Array(
        Type.Object({}, { description: 'A sub-schema against which the data must validate.' }),
        {
          minItems: 0,
          maxItems: 32767,
          description:
            'An array of sub-schemas. The data must validate against one or more sub-schemas.',
        },
      ),
    ),
    oneOf: Type.Optional(
      Type.Array(
        Type.Object({}, { description: 'A sub-schema against which the data must validate.' }),
        {
          minItems: 0,
          maxItems: 32767,
          description: 'An array of sub-schemas. The data must validate against one sub-schema.',
        },
      ),
    ),
    not: Type.Optional(Type.Object({}, { description: 'Not.' })),
    links: Type.Optional(
      Type.Array(Type.Object({}, { description: 'A link.', readOnly: true }), {
        minItems: 0,
        maxItems: 32767,
        description: 'An array of links.',
        readOnly: true,
      }),
    ),
    fragmentResolution: Type.Optional(
      Type.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 2147483647,
        description: 'The fragment resolution.',
      }),
    ),
    media: Type.Optional(
      Type.Object(
        {
          type: Type.Optional(
            Type.String({
              pattern: '^[\\S\\s]*$',
              minLength: 0,
              maxLength: 2147483647,
              description:
                'The media type. See [Multipurpose Internet Mail Extensions (MIME) Part Two: Media Types](https://tools.ietf.org/html/rfc2046).',
            }),
          ),
          binaryEncoding: Type.Optional(
            Type.String({
              pattern: '^[\\S\\s]*$',
              minLength: 0,
              maxLength: 2147483647,
              description:
                'The content-encoding scheme. See [Multipurpose Internet Mail Extensions (MIME) Part One: Format of Internet Message Bodies](https://tools.ietf.org/html/rfc2045).',
            }),
          ),
        },
        { description: 'The media type and context-encoding scheme.' },
      ),
    ),
    pathStart: Type.Optional(
      Type.String({
        format: 'uri',
        minLength: 0,
        maxLength: 2147483647,
        description: "To apply this schema to the instances' URIs, start the URIs with this value.",
      }),
    ),
  },
  { ref: 'link_schema-2', description: 'The request data or link target.' },
)

export type LinkSchema2 = Static<typeof LinkSchema2Schema>

export const LinkDescription2Schema = Type.Object(
  {
    href: Type.String({
      pattern: '^[\\S\\s]*$',
      minLength: 0,
      maxLength: 2147483647,
      description:
        'The complete target URL. To make the related call, combine the method with this [URI Template-formatted](https://tools.ietf.org/html/rfc6570) link. For pre-processing, include the `$`, `(`, and `)` characters. The `href` is the key HATEOAS component that links a completed call with a subsequent call.',
    }),
    rel: Type.String({
      pattern: '^[\\S\\s]*$',
      minLength: 0,
      maxLength: 2147483647,
      description:
        'The [link relation type](https://tools.ietf.org/html/rfc5988#section-4), which serves as an ID for a link that unambiguously describes the semantics of the link. See [Link Relations](https://www.iana.org/assignments/link-relations/link-relations.xhtml).',
    }),
    method: Type.Optional(
      Type.Union(
        [
          Type.Literal('GET'),
          Type.Literal('POST'),
          Type.Literal('PUT'),
          Type.Literal('DELETE'),
          Type.Literal('HEAD'),
          Type.Literal('CONNECT'),
          Type.Literal('OPTIONS'),
          Type.Literal('PATCH'),
        ],
        { description: 'The HTTP method required to make the related call.' },
      ),
    ),
    title: Type.Optional(
      Type.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 2147483647,
        description: 'The link title.',
      }),
    ),
    mediaType: Type.Optional(
      Type.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 2147483647,
        description:
          'The media type, as defined by [RFC 2046](https://www.ietf.org/rfc/rfc2046.txt). Describes the link target.',
      }),
    ),
    encType: Type.Optional(
      Type.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 2147483647,
        description: 'The media type in which to submit the request data.',
        default: 'application/json',
      }),
    ),
    schema: Type.Optional(
      Type.Intersect([
        LinkSchema2Schema,
        Type.Any({ description: 'The schema that describes the request data.' }),
      ]),
    ),
    targetSchema: Type.Optional(
      Type.Intersect([
        LinkSchema2Schema,
        Type.Any({ description: 'The schema that describes the link target.' }),
      ]),
    ),
  },
  {
    ref: 'link_description-2',
    description:
      'The request-related [HATEOAS link](/api/rest/responses/#hateoas-links) information.',
  },
)

export type LinkDescription2 = Static<typeof LinkDescription2Schema>

export const ActivityTimestampsSchema = Type.Object(
  {
    create_time: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description:
            'The date and time when the transaction occurred, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
          readOnly: true,
        }),
      ]),
    ),
    update_time: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description:
            'The date and time when the transaction was last updated, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
          readOnly: true,
        }),
      ]),
    ),
  },
  {
    ref: 'activity_timestamps',
    description:
      'The date and time stamps that are common to authorized payment, captured payment, and refund transactions.',
  },
)

export type ActivityTimestamps = Static<typeof ActivityTimestampsSchema>

export const AuthorizationSchema = Type.Intersect(
  [
    AuthorizationStatusSchema,
    Type.Object({
      id: Type.Optional(
        Type.String({
          pattern: '^[\\S\\s]*$',
          minLength: 0,
          maxLength: 2147483647,
          description: 'The PayPal-generated ID for the authorized payment.',
          readOnly: true,
        }),
      ),
      amount: Type.Optional(
        Type.Intersect([
          AmountWithBreakdownSchema,
          Type.Any({ description: 'The amount for this authorized payment.', readOnly: true }),
        ]),
      ),
      invoice_id: Type.Optional(
        Type.String({
          pattern: '^[\\S\\s]*$',
          minLength: 0,
          maxLength: 2147483647,
          description:
            "The API caller-provided external invoice number for this order. Appears in both the payer's transaction history and the emails that the payer receives.",
          readOnly: true,
        }),
      ),
      custom_id: Type.Optional(
        Type.String({
          pattern: '^[\\S\\s]*$',
          minLength: 0,
          maxLength: 255,
          description:
            'The API caller-provided external ID. Used to reconcile API caller-initiated transactions with PayPal transactions. Appears in transaction and settlement reports.',
        }),
      ),
      network_transaction_reference: Type.Optional(NetworkTransactionSchema),
      seller_protection: Type.Optional(
        Type.Intersect([SellerProtectionSchema, Type.Any({ readOnly: true })]),
      ),
      expiration_time: Type.Optional(
        Type.Intersect([
          DateTimeSchema,
          Type.Any({
            description:
              'The date and time when the authorized payment expires, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
            readOnly: true,
          }),
        ]),
      ),
      links: Type.Optional(
        Type.Array(Type.Intersect([LinkDescription2Schema, Type.Any()]), {
          minItems: 0,
          maxItems: 32767,
          description:
            'An array of related [HATEOAS links](/docs/api/reference/api-responses/#hateoas-links).',
          readOnly: true,
        }),
      ),
    }),
    ActivityTimestampsSchema,
  ],
  { ref: 'authorization', description: 'The authorized payment transaction.' },
)

export type Authorization = Static<typeof AuthorizationSchema>

export const RelatedIdsSchema = Type.Object(
  {
    order_id: Type.Optional(
      Type.String({
        pattern: '^[A-Z0-9]+$',
        minLength: 1,
        maxLength: 20,
        description: 'Order ID related to the resource.',
      }),
    ),
    authorization_id: Type.Optional(
      Type.String({
        pattern: '^[A-Z0-9]+$',
        minLength: 1,
        maxLength: 20,
        description: 'Authorization ID related to the resource.',
      }),
    ),
    capture_id: Type.Optional(
      Type.String({
        pattern: '^[A-Z0-9]+$',
        minLength: 1,
        maxLength: 20,
        description: 'Capture ID related to the resource.',
      }),
    ),
  },
  { ref: 'related_ids', description: 'Identifiers related to a specific resource.' },
)

export type RelatedIds = Static<typeof RelatedIdsSchema>

export const SupplementaryDataSchema = Type.Object(
  { related_ids: Type.Optional(Type.Intersect([RelatedIdsSchema, Type.Any({ readOnly: true })])) },
  { ref: 'supplementary_data', description: 'The supplementary data.' },
)

export type SupplementaryData = Static<typeof SupplementaryDataSchema>

export const Authorization2Schema = Type.Intersect(
  [
    AuthorizationSchema,
    Type.Object({
      supplementary_data: Type.Optional(
        Type.Intersect([SupplementaryDataSchema, Type.Any({ readOnly: true })]),
      ),
      payee: Type.Optional(Type.Intersect([PayeeBaseSchema, Type.Any({ readOnly: true })])),
    }),
  ],
  { ref: 'authorization-2', description: 'The authorized payment transaction.' },
)

export type Authorization2 = Static<typeof Authorization2Schema>

export const SupplementaryPurchaseDataSchema = Type.Object(
  {
    invoice_id: Type.Optional(
      Type.String({
        pattern: '^.{1,127}$',
        minLength: 1,
        maxLength: 127,
        description:
          "The API caller-provided external invoice number for this order. Appears in both the payer's transaction history and the emails that the payer receives.",
      }),
    ),
    note_to_payer: Type.Optional(
      Type.String({
        pattern: '^.{1,255}$',
        minLength: 1,
        maxLength: 255,
        description:
          "An informational note about this settlement. Appears in both the payer's transaction history and the emails that the payer receives.",
      }),
    ),
  },
  {
    ref: 'supplementary_purchase_data',
    description:
      'The capture identification-related fields. Includes the invoice ID, custom ID, note to payer, and soft descriptor.',
  },
)

export type SupplementaryPurchaseData = Static<typeof SupplementaryPurchaseDataSchema>

export const PlatformFeeSchema = Type.Object(
  {
    amount: Type.Intersect([
      MoneySchema,
      Type.Any({ description: 'The fee for this transaction.' }),
    ]),
    payee: Type.Optional(
      Type.Intersect([
        PayeeBaseSchema,
        Type.Any({ description: 'The recipient of the fee for this transaction.' }),
      ]),
    ),
  },
  {
    ref: 'platform_fee',
    description:
      'The platform or partner fee, commission, or brokerage fee that is associated with the transaction. Not a separate or isolated transaction leg from the external perspective. The platform fee is limited in scope and is always associated with the original payment for the purchase unit.',
  },
)

export type PlatformFee = Static<typeof PlatformFeeSchema>

export const DisbursementModeSchema = Type.Optional(
  Type.Union([Type.Literal('INSTANT'), Type.Literal('DELAYED')], {
    ref: 'disbursement_mode',
    description: 'The funds that are held on behalf of the merchant.',
    default: 'INSTANT',
  }),
)

export type DisbursementMode = Static<typeof DisbursementModeSchema>

export const PaymentInstructionSchema = Type.Object(
  {
    platform_fees: Type.Optional(
      Type.Array(Type.Intersect([PlatformFeeSchema, Type.Any()]), {
        minItems: 0,
        maxItems: 1,
        description:
          'An array of various fees, commissions, tips, or donations. This field is only applicable to merchants that been enabled for PayPal Complete Payments Platform for Marketplaces and Platforms capability.',
      }),
    ),
    disbursement_mode: Type.Optional(
      Type.Intersect([
        DisbursementModeSchema,
        Type.Any({
          description:
            'The funds that are held payee by the marketplace/platform. This field is only applicable to merchants that been enabled for PayPal Complete Payments Platform for Marketplaces and Platforms capability.',
        }),
      ]),
    ),
    payee_pricing_tier_id: Type.Optional(
      Type.String({
        pattern: '^.*$',
        minLength: 1,
        maxLength: 20,
        description:
          "This field is only enabled for selected merchants/partners to use and provides the ability to trigger a specific pricing rate/plan for a payment transaction. The list of eligible 'payee_pricing_tier_id' would be provided to you by your Account Manager. Specifying values other than the one provided to you by your account manager would result in an error.",
      }),
    ),
    payee_receivable_fx_rate_id: Type.Optional(
      Type.String({
        pattern: '^.*$',
        minLength: 1,
        maxLength: 4000,
        description:
          'FX identifier generated returned by PayPal to be used for payment processing in order to honor FX rate (for eligible integrations) to be used when amount is settled/received into the payee account.',
      }),
    ),
  },
  {
    ref: 'payment_instruction',
    description:
      'Any additional payment instructions to be consider during payment processing. This processing instruction is applicable for Capturing an order or Authorizing an Order.',
  },
)

export type PaymentInstruction = Static<typeof PaymentInstructionSchema>

// FIXME: JSON Schema `not` is not enforced by this generator; TypeBox v1 has no runtime `Type.Not` and `Value.Check` ignores the keyword (the schema is generated without it)
export const CaptureRequestSchema = Type.Intersect(
  [
    SupplementaryPurchaseDataSchema,
    Type.Object({
      amount: Type.Optional(
        Type.Intersect([
          MoneySchema,
          Type.Any({
            description:
              'The amount to capture. To capture a portion of the full authorized amount, specify an amount. If amount is not specified, the full authorized amount is captured. The amount must be a positive number and in the same currency as the authorization against which the payment is being captured.',
          }),
        ]),
      ),
      invoice_id: Type.Optional(
        Type.String({
          pattern: '^[\\S\\s]*$',
          minLength: 0,
          maxLength: 127,
          description:
            "The API caller-provided external invoice number for this order. Appears in both the payer's transaction history and the emails that the payer receives.",
        }),
      ),
      final_capture: Type.Optional(
        Type.Boolean({
          description:
            'Indicates whether you can make additional captures against the authorized payment. Set to `true` if you do not intend to capture additional payments against the authorization. Set to `false` if you intend to capture additional payments against the authorization.',
          default: false,
        }),
      ),
      payment_instruction: Type.Optional(Type.Intersect([PaymentInstructionSchema, Type.Any()])),
      note_to_payer: Type.Optional(
        Type.String({
          pattern: '^[\\S\\s]*$',
          minLength: 0,
          maxLength: 255,
          description:
            "An informational note about this settlement. Appears in both the payer's transaction history and the emails that the payer receives.",
        }),
      ),
      soft_descriptor: Type.Optional(
        Type.String({
          pattern: '^[\\S\\s]*$',
          minLength: 0,
          maxLength: 22,
          description: "The payment descriptor on the payer's account statement.",
        }),
      ),
    }),
  ],
  {
    ref: 'capture_request',
    description:
      'Captures either a portion or the full authorized amount of an authorized payment.',
  },
)

export type CaptureRequest = Static<typeof CaptureRequestSchema>

export const CaptureStatusDetailsSchema = Type.Object(
  {
    reason: Type.Optional(
      Type.Union(
        [
          Type.Literal('BUYER_COMPLAINT'),
          Type.Literal('CHARGEBACK'),
          Type.Literal('ECHECK'),
          Type.Literal('INTERNATIONAL_WITHDRAWAL'),
          Type.Literal('OTHER'),
          Type.Literal('PENDING_REVIEW'),
          Type.Literal('RECEIVING_PREFERENCE_MANDATES_MANUAL_ACTION'),
          Type.Literal('REFUNDED'),
          Type.Literal('TRANSACTION_APPROVED_AWAITING_FUNDING'),
          Type.Literal('UNILATERAL'),
          Type.Literal('VERIFICATION_REQUIRED'),
          Type.Literal('DECLINED_BY_RISK_FRAUD_FILTERS'),
        ],
        { description: 'The reason why the captured payment status is `PENDING` or `DENIED`.' },
      ),
    ),
  },
  { ref: 'capture_status_details', description: 'The details of the captured payment status.' },
)

export type CaptureStatusDetails = Static<typeof CaptureStatusDetailsSchema>

export const CaptureStatusSchema = Type.Object(
  {
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('COMPLETED'),
          Type.Literal('DECLINED'),
          Type.Literal('PARTIALLY_REFUNDED'),
          Type.Literal('PENDING'),
          Type.Literal('REFUNDED'),
          Type.Literal('FAILED'),
        ],
        { description: 'The status of the captured payment.', readOnly: true },
      ),
    ),
    status_details: Type.Optional(
      Type.Intersect([
        CaptureStatusDetailsSchema,
        Type.Any({ description: 'The details of the captured payment status.', readOnly: true }),
      ]),
    ),
  },
  { ref: 'capture_status', description: 'The status and status details of a captured payment.' },
)

export type CaptureStatus = Static<typeof CaptureStatusSchema>

export const ExchangeRateSchema = Type.Object(
  {
    source_currency: Type.Optional(
      Type.Intersect([
        CurrencyCodeSchema,
        Type.Any({ description: 'The source currency from which to convert an amount.' }),
      ]),
    ),
    target_currency: Type.Optional(
      Type.Intersect([
        CurrencyCodeSchema,
        Type.Any({ description: 'The target currency to which to convert an amount.' }),
      ]),
    ),
    value: Type.Optional(
      Type.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 2147483647,
        description:
          'The target currency amount. Equivalent to one unit of the source currency. Formatted as integer or decimal value with one to 15 digits to the right of the decimal point.',
      }),
    ),
  },
  {
    ref: 'exchange_rate',
    description:
      'The exchange rate that determines the amount to convert from one currency to another currency.',
    readOnly: true,
  },
)

export type ExchangeRate = Static<typeof ExchangeRateSchema>

export const SellerReceivableBreakdownSchema = Type.Object(
  {
    gross_amount: Type.Intersect([
      MoneySchema,
      Type.Any({
        description: 'The amount for this captured payment in the currency of the transaction.',
      }),
    ]),
    paypal_fee: Type.Optional(
      Type.Intersect([
        MoneySchema,
        Type.Any({
          description:
            'The applicable fee for this captured payment in the currency of the transaction.',
        }),
      ]),
    ),
    paypal_fee_in_receivable_currency: Type.Optional(
      Type.Intersect([
        MoneySchema,
        Type.Any({
          description:
            "The applicable fee for this captured payment in the receivable currency. Returned only in cases the fee is charged in the receivable currency. Example 'CNY'.",
        }),
      ]),
    ),
    net_amount: Type.Optional(
      Type.Intersect([
        MoneySchema,
        Type.Any({
          description:
            'The net amount that the payee receives for this captured payment in their PayPal account. The net amount is computed as <code>gross_amount</code> minus the <code>paypal_fee</code> minus the <code>platform_fees</code>.',
        }),
      ]),
    ),
    receivable_amount: Type.Optional(
      Type.Intersect([
        MoneySchema,
        Type.Any({
          description:
            "The net amount that is credited to the payee's PayPal account. Returned only when the currency of the captured payment is different from the currency of the PayPal account where the payee wants to credit the funds. The amount is computed as <code>net_amount</code> times <code>exchange_rate</code>.",
        }),
      ]),
    ),
    exchange_rate: Type.Optional(
      Type.Intersect([
        ExchangeRateSchema,
        Type.Any({
          description:
            "The exchange rate that determines the amount that is credited to the payee's PayPal account. Returned when the currency of the captured payment is different from the currency of the PayPal account where the payee wants to credit the funds.",
        }),
      ]),
    ),
    platform_fees: Type.Optional(
      Type.Array(Type.Intersect([PlatformFeeSchema, Type.Any()]), {
        minItems: 0,
        maxItems: 1,
        description:
          'An array of platform or partner fees, commissions, or brokerage fees that associated with the captured payment.',
      }),
    ),
  },
  {
    ref: 'seller_receivable_breakdown',
    description:
      'The detailed breakdown of the capture activity. This is not available for transactions that are in pending state.',
  },
)

export type SellerReceivableBreakdown = Static<typeof SellerReceivableBreakdownSchema>

export const ProcessorResponseSchema = Type.Object(
  {
    avs_code: Type.Optional(
      Type.Union(
        [
          Type.Literal('A'),
          Type.Literal('B'),
          Type.Literal('C'),
          Type.Literal('D'),
          Type.Literal('E'),
          Type.Literal('F'),
          Type.Literal('G'),
          Type.Literal('I'),
          Type.Literal('M'),
          Type.Literal('N'),
          Type.Literal('P'),
          Type.Literal('R'),
          Type.Literal('S'),
          Type.Literal('U'),
          Type.Literal('W'),
          Type.Literal('X'),
          Type.Literal('Y'),
          Type.Literal('Z'),
          Type.Literal('Null'),
          Type.Literal('0'),
          Type.Literal('1'),
          Type.Literal('2'),
          Type.Literal('3'),
          Type.Literal('4'),
        ],
        {
          description:
            'The address verification code for Visa, Discover, Mastercard, or American Express transactions.',
          readOnly: true,
        },
      ),
    ),
    cvv_code: Type.Optional(
      Type.Union(
        [
          Type.Literal('E'),
          Type.Literal('I'),
          Type.Literal('M'),
          Type.Literal('N'),
          Type.Literal('P'),
          Type.Literal('S'),
          Type.Literal('U'),
          Type.Literal('X'),
          Type.Literal('All others'),
          Type.Literal('0'),
          Type.Literal('1'),
          Type.Literal('2'),
          Type.Literal('3'),
          Type.Literal('4'),
        ],
        {
          description:
            'The card verification value code for for Visa, Discover, Mastercard, or American Express.',
          readOnly: true,
        },
      ),
    ),
    response_code: Type.Optional(
      Type.Union(
        [
          Type.Literal('0000'),
          Type.Literal('00N7'),
          Type.Literal('0100'),
          Type.Literal('0390'),
          Type.Literal('0500'),
          Type.Literal('0580'),
          Type.Literal('0800'),
          Type.Literal('0880'),
          Type.Literal('0890'),
          Type.Literal('0960'),
          Type.Literal('0R00'),
          Type.Literal('1000'),
          Type.Literal('10BR'),
          Type.Literal('1300'),
          Type.Literal('1310'),
          Type.Literal('1312'),
          Type.Literal('1317'),
          Type.Literal('1320'),
          Type.Literal('1330'),
          Type.Literal('1335'),
          Type.Literal('1340'),
          Type.Literal('1350'),
          Type.Literal('1352'),
          Type.Literal('1360'),
          Type.Literal('1370'),
          Type.Literal('1380'),
          Type.Literal('1382'),
          Type.Literal('1384'),
          Type.Literal('1390'),
          Type.Literal('1393'),
          Type.Literal('5100'),
          Type.Literal('5110'),
          Type.Literal('5120'),
          Type.Literal('5130'),
          Type.Literal('5135'),
          Type.Literal('5140'),
          Type.Literal('5150'),
          Type.Literal('5160'),
          Type.Literal('5170'),
          Type.Literal('5180'),
          Type.Literal('5190'),
          Type.Literal('5200'),
          Type.Literal('5210'),
          Type.Literal('5400'),
          Type.Literal('5500'),
          Type.Literal('5650'),
          Type.Literal('5700'),
          Type.Literal('5710'),
          Type.Literal('5800'),
          Type.Literal('5900'),
          Type.Literal('5910'),
          Type.Literal('5920'),
          Type.Literal('5930'),
          Type.Literal('5950'),
          Type.Literal('6300'),
          Type.Literal('7600'),
          Type.Literal('7700'),
          Type.Literal('7710'),
          Type.Literal('7800'),
          Type.Literal('7900'),
          Type.Literal('8000'),
          Type.Literal('8010'),
          Type.Literal('8020'),
          Type.Literal('8030'),
          Type.Literal('8100'),
          Type.Literal('8110'),
          Type.Literal('8220'),
          Type.Literal('9100'),
          Type.Literal('9500'),
          Type.Literal('9510'),
          Type.Literal('9520'),
          Type.Literal('9530'),
          Type.Literal('9540'),
          Type.Literal('9600'),
          Type.Literal('PCNR'),
          Type.Literal('PCVV'),
          Type.Literal('PP06'),
          Type.Literal('PPRN'),
          Type.Literal('PPAD'),
          Type.Literal('PPAB'),
          Type.Literal('PPAE'),
          Type.Literal('PPAG'),
          Type.Literal('PPAI'),
          Type.Literal('PPAR'),
          Type.Literal('PPAU'),
          Type.Literal('PPAV'),
          Type.Literal('PPAX'),
          Type.Literal('PPBG'),
          Type.Literal('PPC2'),
          Type.Literal('PPCE'),
          Type.Literal('PPCO'),
          Type.Literal('PPCR'),
          Type.Literal('PPCT'),
          Type.Literal('PPCU'),
          Type.Literal('PPD3'),
          Type.Literal('PPDC'),
          Type.Literal('PPDI'),
          Type.Literal('PPDV'),
          Type.Literal('PPDT'),
          Type.Literal('PPEF'),
          Type.Literal('PPEL'),
          Type.Literal('PPER'),
          Type.Literal('PPEX'),
          Type.Literal('PPFE'),
          Type.Literal('PPFI'),
          Type.Literal('PPFR'),
          Type.Literal('PPFV'),
          Type.Literal('PPGR'),
          Type.Literal('PPH1'),
          Type.Literal('PPIF'),
          Type.Literal('PPII'),
          Type.Literal('PPIM'),
          Type.Literal('PPIT'),
          Type.Literal('PPLR'),
          Type.Literal('PPLS'),
          Type.Literal('PPMB'),
          Type.Literal('PPMC'),
          Type.Literal('PPMD'),
          Type.Literal('PPNC'),
          Type.Literal('PPNL'),
          Type.Literal('PPNM'),
          Type.Literal('PPNT'),
          Type.Literal('PPPH'),
          Type.Literal('PPPI'),
          Type.Literal('PPPM'),
          Type.Literal('PPQC'),
          Type.Literal('PPRE'),
          Type.Literal('PPRF'),
          Type.Literal('PPRR'),
          Type.Literal('PPS0'),
          Type.Literal('PPS1'),
          Type.Literal('PPS2'),
          Type.Literal('PPS3'),
          Type.Literal('PPS4'),
          Type.Literal('PPS5'),
          Type.Literal('PPS6'),
          Type.Literal('PPSC'),
          Type.Literal('PPSD'),
          Type.Literal('PPSE'),
          Type.Literal('PPTE'),
          Type.Literal('PPTF'),
          Type.Literal('PPTI'),
          Type.Literal('PPTR'),
          Type.Literal('PPTT'),
          Type.Literal('PPTV'),
          Type.Literal('PPUA'),
          Type.Literal('PPUC'),
          Type.Literal('PPUE'),
          Type.Literal('PPUI'),
          Type.Literal('PPUP'),
          Type.Literal('PPUR'),
          Type.Literal('PPVC'),
          Type.Literal('PPVE'),
          Type.Literal('PPVT'),
        ],
        {
          description: 'Processor response code for the non-PayPal payment processor errors.',
          readOnly: true,
        },
      ),
    ),
    payment_advice_code: Type.Optional(
      Type.Union(
        [
          Type.Literal('01'),
          Type.Literal('02'),
          Type.Literal('03'),
          Type.Literal('04'),
          Type.Literal('21'),
          Type.Literal('22'),
          Type.Literal('24'),
          Type.Literal('25'),
          Type.Literal('26'),
          Type.Literal('27'),
          Type.Literal('28'),
          Type.Literal('29'),
          Type.Literal('30'),
          Type.Literal('40'),
          Type.Literal('43'),
        ],
        {
          description:
            'The declined payment transactions might have payment advice codes. The card networks, like Visa and Mastercard, return payment advice codes.',
          readOnly: true,
        },
      ),
    ),
  },
  {
    ref: 'processor_response',
    description:
      'The processor response information for payment requests, such as direct credit card transactions.',
  },
)

export type ProcessorResponse = Static<typeof ProcessorResponseSchema>

export const CaptureSchema = Type.Intersect(
  [
    CaptureStatusSchema,
    Type.Object({
      id: Type.Optional(
        Type.String({
          pattern: '^[\\S\\s]*$',
          minLength: 0,
          maxLength: 2147483647,
          description: 'The PayPal-generated ID for the captured payment.',
          readOnly: true,
        }),
      ),
      amount: Type.Optional(
        Type.Intersect([
          AmountWithBreakdownSchema,
          Type.Any({ description: 'The amount for this captured payment.', readOnly: true }),
        ]),
      ),
      invoice_id: Type.Optional(
        Type.String({
          pattern: '^[\\S\\s]*$',
          minLength: 0,
          maxLength: 2147483647,
          description:
            "The API caller-provided external invoice number for this order. Appears in both the payer's transaction history and the emails that the payer receives.",
          readOnly: true,
        }),
      ),
      custom_id: Type.Optional(
        Type.String({
          pattern: '^[\\S\\s]*$',
          minLength: 0,
          maxLength: 255,
          description:
            'The API caller-provided external ID. Used to reconcile API caller-initiated transactions with PayPal transactions. Appears in transaction and settlement reports.',
        }),
      ),
      network_transaction_reference: Type.Optional(NetworkTransactionSchema),
      seller_protection: Type.Optional(
        Type.Intersect([SellerProtectionSchema, Type.Any({ readOnly: true })]),
      ),
      final_capture: Type.Optional(
        Type.Boolean({
          description:
            'Indicates whether you can make additional captures against the authorized payment. Set to `true` if you do not intend to capture additional payments against the authorization. Set to `false` if you intend to capture additional payments against the authorization.',
          readOnly: true,
          default: false,
        }),
      ),
      seller_receivable_breakdown: Type.Optional(
        Type.Intersect([SellerReceivableBreakdownSchema, Type.Any({ readOnly: true })]),
      ),
      disbursement_mode: Type.Optional(DisbursementModeSchema),
      links: Type.Optional(
        Type.Array(Type.Intersect([LinkDescription2Schema, Type.Any()]), {
          minItems: 0,
          maxItems: 32767,
          description:
            'An array of related [HATEOAS links](/docs/api/reference/api-responses/#hateoas-links).',
          readOnly: true,
        }),
      ),
      processor_response: Type.Optional(
        Type.Intersect([
          ProcessorResponseSchema,
          Type.Any({
            description:
              'An object that provides additional processor information for a direct credit card transaction.',
          }),
        ]),
      ),
    }),
    ActivityTimestampsSchema,
  ],
  { ref: 'capture', description: 'A captured payment.' },
)

export type Capture = Static<typeof CaptureSchema>

export const Capture2Schema = Type.Intersect(
  [
    CaptureSchema,
    Type.Object({
      supplementary_data: Type.Optional(
        Type.Intersect([
          SupplementaryDataSchema,
          Type.Any({
            description:
              'An object that provides supplementary/additional data related to a payment transaction.',
            readOnly: true,
          }),
        ]),
      ),
      payee: Type.Optional(Type.Intersect([PayeeBaseSchema, Type.Any({ readOnly: true })])),
    }),
  ],
  { ref: 'capture-2', description: 'A captured payment.' },
)

export type Capture2 = Static<typeof Capture2Schema>

export const ReauthorizeRequestSchema = Type.Object(
  {
    amount: Type.Optional(
      Type.Intersect([
        MoneySchema,
        Type.Any({ description: 'The amount to reauthorize for an authorized payment.' }),
      ]),
    ),
  },
  {
    ref: 'reauthorize_request',
    description:
      'Reauthorizes an authorized PayPal account payment, by ID. To ensure that funds are still available, reauthorize a payment after its initial three-day honor period expires. You can reauthorize a payment only once from days four to 29.<br/><br/>If 30 days have transpired since the date of the original authorization, you must create an authorized payment instead of reauthorizing the original authorized payment.<br/><br/>A reauthorized payment itself has a new honor period of three days.<br/><br/>You can reauthorize an authorized payment once. The allowed amount depends on context and geography, for example in US it is up to 115% of the original authorized amount, not to exceed an increase of $75 USD.<br/><br/>Supports only the `amount` request parameter.',
  },
)

export type ReauthorizeRequest = Static<typeof ReauthorizeRequestSchema>

// FIXME: JSON Schema `not` is not enforced by this generator; TypeBox v1 has no runtime `Type.Not` and `Value.Check` ignores the keyword (the schema is generated without it)
export const PaymentInstruction2Schema = Type.Object(
  {
    platform_fees: Type.Optional(
      Type.Array(Type.Intersect([PlatformFeeSchema, Type.Any()]), {
        minItems: 0,
        maxItems: 1,
        description:
          'Specifies the amount that the API caller will contribute to the refund being processed. The amount needs to be lower than platform_fees amount originally captured or the amount that is remaining if multiple refunds have been processed. This field is only applicable to merchants that have been enabled for PayPal Commerce Platform for Marketplaces and Platforms capability. Please speak to your account manager if you want to use this capability.',
      }),
    ),
  },
  {
    ref: 'payment_instruction-2',
    description:
      'Any additional payments instructions during refund payment processing. This object is only applicable to merchants that have been enabled for PayPal Commerce Platform for Marketplaces and Platforms capability. Please speak to your account manager if you want to use this capability.',
  },
)

export type PaymentInstruction2 = Static<typeof PaymentInstruction2Schema>

export const RefundRequestSchema = Type.Object(
  {
    amount: Type.Optional(
      Type.Intersect([
        MoneySchema,
        Type.Any({
          description:
            'The amount to refund. To refund a portion of the captured amount, specify an amount. If amount is not specified, an amount equal to <code>captured amount - previous refunds</code> is refunded. The amount must be a positive number and in the same currency as the one in which the payment was captured.',
        }),
      ]),
    ),
    custom_id: Type.Optional(
      Type.String({
        pattern: '^.*$',
        minLength: 1,
        maxLength: 127,
        description:
          'The API caller-provided external ID. Used to reconcile API caller-initiated transactions with PayPal transactions. Appears in transaction and settlement reports. The pattern is defined by an external party and supports Unicode.',
      }),
    ),
    invoice_id: Type.Optional(
      Type.String({
        pattern: '^.*$',
        minLength: 1,
        maxLength: 127,
        description:
          'The API caller-provided external invoice ID for this order. The pattern is defined by an external party and supports Unicode.',
      }),
    ),
    note_to_payer: Type.Optional(
      Type.String({
        pattern: '^.*$',
        minLength: 1,
        maxLength: 255,
        description:
          "The reason for the refund. Appears in both the payer's transaction history and the emails that the payer receives. The pattern is defined by an external party and supports Unicode.",
      }),
    ),
    payment_instruction: Type.Optional(
      Type.Intersect([
        PaymentInstruction2Schema,
        Type.Any({
          description:
            'Any additional refund instructions to be set during refund payment processing. This object is only applicable to merchants that have been enabled for PayPal Commerce Platform for Marketplaces and Platforms capability. Please speak to your account manager if you want to use this capability.',
        }),
      ]),
    ),
  },
  {
    ref: 'refund_request',
    description:
      'Refunds a captured payment, by ID. For a full refund, include an empty request body. For a partial refund, include an <code>amount</code> object in the request body.',
  },
)

export type RefundRequest = Static<typeof RefundRequestSchema>

export const RefundStatusDetailsSchema = Type.Object(
  {
    reason: Type.Optional(
      Type.Literal('ECHECK', {
        description: 'The reason why the refund has the `PENDING` or `FAILED` status.',
      }),
    ),
  },
  { ref: 'refund_status_details', description: 'The details of the refund status.' },
)

export type RefundStatusDetails = Static<typeof RefundStatusDetailsSchema>

export const RefundStatusSchema = Type.Object(
  {
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('CANCELLED'),
          Type.Literal('FAILED'),
          Type.Literal('PENDING'),
          Type.Literal('COMPLETED'),
        ],
        { description: 'The status of the refund.', readOnly: true },
      ),
    ),
    status_details: Type.Optional(
      Type.Intersect([
        RefundStatusDetailsSchema,
        Type.Any({ description: 'The details of the refund status.', readOnly: true }),
      ]),
    ),
  },
  { ref: 'refund_status', description: 'The refund status with details.' },
)

export type RefundStatus = Static<typeof RefundStatusSchema>

export const NetAmountBreakdownItemSchema = Type.Object(
  {
    payable_amount: Type.Optional(
      Type.Intersect([
        MoneySchema,
        Type.Any({
          description: "The net amount debited from the merchant's PayPal account.",
          readOnly: true,
        }),
      ]),
    ),
    converted_amount: Type.Optional(
      Type.Intersect([
        MoneySchema,
        Type.Any({ description: 'The converted payable amount.', readOnly: true }),
      ]),
    ),
    exchange_rate: Type.Optional(
      Type.Intersect([
        ExchangeRateSchema,
        Type.Any({
          description:
            "The exchange rate that determines the amount that was debited from the merchant's PayPal account.",
          readOnly: true,
        }),
      ]),
    ),
  },
  {
    ref: 'net_amount_breakdown_item',
    description:
      'The net amount. Returned when the currency of the refund is different from the currency of the PayPal account where the merchant holds their funds.',
  },
)

export type NetAmountBreakdownItem = Static<typeof NetAmountBreakdownItemSchema>

export const RefundSchema = Type.Intersect(
  [
    RefundStatusSchema,
    Type.Object(
      {
        id: Type.Optional(
          Type.String({
            pattern: '^[\\S\\s]*$',
            minLength: 0,
            maxLength: 2147483647,
            description: 'The PayPal-generated ID for the refund.',
            readOnly: true,
          }),
        ),
        amount: Type.Optional(
          Type.Intersect([
            MoneySchema,
            Type.Any({
              description: 'The amount that the payee refunded to the payer.',
              readOnly: true,
            }),
          ]),
        ),
        invoice_id: Type.Optional(
          Type.String({
            pattern: '^[\\S\\s]*$',
            minLength: 0,
            maxLength: 2147483647,
            description:
              "The API caller-provided external invoice number for this order. Appears in both the payer's transaction history and the emails that the payer receives.",
            readOnly: true,
          }),
        ),
        custom_id: Type.Optional(
          Type.String({
            pattern: '^[A-Za-z0-9-_.,]*$',
            minLength: 1,
            maxLength: 255,
            description:
              'The API caller-provided external ID. Used to reconcile API caller-initiated transactions with PayPal transactions. Appears in transaction and settlement reports.',
          }),
        ),
        acquirer_reference_number: Type.Optional(
          Type.String({
            pattern: '^[a-zA-Z0-9]+$',
            minLength: 1,
            maxLength: 36,
            description:
              'Reference ID issued for the card transaction. This ID can be used to track the transaction across processors, card brands and issuing banks.',
          }),
        ),
        note_to_payer: Type.Optional(
          Type.String({
            pattern: '^[\\S\\s]*$',
            minLength: 0,
            maxLength: 2147483647,
            description:
              "The reason for the refund. Appears in both the payer's transaction history and the emails that the payer receives.",
            readOnly: true,
          }),
        ),
        seller_payable_breakdown: Type.Optional(
          Type.Object(
            {
              gross_amount: Type.Optional(
                Type.Intersect([
                  MoneySchema,
                  Type.Any({
                    description: 'The amount that the payee refunded to the payer.',
                    readOnly: true,
                  }),
                ]),
              ),
              paypal_fee: Type.Optional(
                Type.Intersect([
                  MoneySchema,
                  Type.Any({
                    description:
                      'The PayPal fee that was refunded to the payer in the currency of the transaction. This fee might not match the PayPal fee that the payee paid when the payment was captured.',
                    readOnly: true,
                  }),
                ]),
              ),
              paypal_fee_in_receivable_currency: Type.Optional(
                Type.Intersect([
                  MoneySchema,
                  Type.Any({
                    description:
                      "The PayPal fee that was refunded to the payer in the receivable currency. Returned only in cases when the receivable currency is different from transaction currency. Example 'CNY'.",
                    readOnly: true,
                  }),
                ]),
              ),
              net_amount: Type.Optional(
                Type.Intersect([
                  MoneySchema,
                  Type.Any({
                    description:
                      "The net amount that the payee's account is debited in the transaction currency. The net amount is calculated as <code>gross_amount</code> minus <code>paypal_fee</code> minus <code>platform_fees</code>.",
                    readOnly: true,
                  }),
                ]),
              ),
              net_amount_in_receivable_currency: Type.Optional(
                Type.Intersect([
                  MoneySchema,
                  Type.Any({
                    description:
                      "The net amount that the payee's account is debited in the receivable currency. Returned only in cases when the receivable currency is different from transaction currency. Example 'CNY'.",
                    readOnly: true,
                  }),
                ]),
              ),
              platform_fees: Type.Optional(
                Type.Array(Type.Intersect([PlatformFeeSchema, Type.Any()]), {
                  minItems: 0,
                  maxItems: 1,
                  description:
                    'An array of platform or partner fees, commissions, or brokerage fees for the refund.',
                }),
              ),
              net_amount_breakdown: Type.Optional(
                Type.Array(Type.Intersect([NetAmountBreakdownItemSchema, Type.Any()]), {
                  minItems: 0,
                  maxItems: 32767,
                  description:
                    'An array of breakdown values for the net amount. Returned when the currency of the refund is different from the currency of the PayPal account where the payee holds their funds.',
                  readOnly: true,
                }),
              ),
              total_refunded_amount: Type.Optional(
                Type.Intersect([
                  MoneySchema,
                  Type.Any({
                    description:
                      'The total amount refunded from the original capture to date. For example, if a payer makes a $100 purchase and was refunded $20 a week ago and was refunded $30 in this refund, the `gross_amount` is $30 for this refund and the `total_refunded_amount` is $50.',
                  }),
                ]),
              ),
            },
            { description: 'The breakdown of the refund.', readOnly: true },
          ),
        ),
        payer: Type.Optional(
          Type.Intersect([
            PayeeBaseSchema,
            Type.Any({
              description: 'The details associated with the merchant for this transaction.',
              readOnly: true,
            }),
          ]),
        ),
        links: Type.Optional(
          Type.Array(Type.Intersect([LinkDescription2Schema, Type.Any()]), {
            minItems: 0,
            maxItems: 32767,
            description:
              'An array of related [HATEOAS links](/docs/api/reference/api-responses/#hateoas-links).',
            readOnly: true,
          }),
        ),
      },
      {
        description:
          'The detailed properties of the refund transaction, including identifiers, amounts, breakdowns, and associated metadata.',
      },
    ),
    ActivityTimestampsSchema,
  ],
  { ref: 'refund', description: 'The refund information.' },
)

export type Refund = Static<typeof RefundSchema>

export const GuidSchema = Type.String({
  ref: 'guid',
  pattern: '^[A-Za-z0-9-{}(),]*$',
  minLength: 1,
  maxLength: 68,
  description: 'A Globally Unique Identifier (GUID) value.',
})

export type Guid = Static<typeof GuidSchema>

export const FindEligibleMethodsRequestCustomerChannelSchema = Type.Object(
  {
    browser_type: Type.Optional(
      Type.String({
        pattern: '^[0-9a-zA-Z_,. -]+$',
        minLength: 1,
        maxLength: 30,
        description: 'The browser used by the customer. Example: Safari, Chrome, etc.',
      }),
    ),
    client_os: Type.Optional(
      Type.String({
        pattern: '^[0-9a-zA-Z_,. -]+$',
        minLength: 1,
        maxLength: 30,
        description:
          'The operating system on the device used by the customer. Example: iOS 16.5, Android 30, etc.',
      }),
    ),
    device_type: Type.Optional(
      Type.String({
        pattern: '^[0-9a-zA-Z_,. -]+$',
        minLength: 1,
        maxLength: 30,
        description:
          'The type of device used by the customer. Example: Mobile, Desktop, Tablet, etc.',
      }),
    ),
  },
  {
    ref: 'find_eligible_methods_request_customer_channel',
    description: 'Channel through which the request is being posted.',
  },
)

export type FindEligibleMethodsRequestCustomerChannel = Static<
  typeof FindEligibleMethodsRequestCustomerChannelSchema
>

// FIXME: JSON Schema `not` is not enforced by this generator; TypeBox v1 has no runtime `Type.Not` and `Value.Check` ignores the keyword (the schema is generated without it)
export const FindEligibleMethodsRequestCustomerSchema = Type.Object(
  {
    country_code: Type.Optional(
      Type.Intersect([
        CountryCode2Schema,
        Type.Any({
          description:
            'Country from which the customer is purchasing products/services from the merchant/partner. Result will factor in local payment methods that are available in the country mentioned. Value should be in the 2-character ISO 3166-1 code format.',
        }),
      ]),
    ),
    channel: Type.Optional(
      Type.Intersect([
        FindEligibleMethodsRequestCustomerChannelSchema,
        Type.Any({
          description:
            'Channel through which the request is being posted. This object intends to collect information such as browser, operating system, device of the buyer. If both channel and User-Agent header are passed, data passed in the channel object takes precedence and User-Agent header will be used for information not provided in channel object.',
        }),
      ]),
    ),
    id: Type.Optional(
      Type.String({
        pattern: '^[0-9a-zA-Z_-]+$',
        minLength: 1,
        maxLength: 36,
        description: "The unique ID for a customer in merchant's or partner's system of records.",
      }),
    ),
    email: Type.Optional(EmailAddressSchema),
    phone: Type.Optional(Type.Intersect([Phone2Schema, Type.Any()])),
  },
  {
    ref: 'find_eligible_methods_request_customer',
    description: 'Customer who is making a purchase from the merchant/partner.',
  },
)

export type FindEligibleMethodsRequestCustomer = Static<
  typeof FindEligibleMethodsRequestCustomerSchema
>

export const EligibilityPurchaseUnitRequestSchema = Type.Object(
  { amount: Type.Optional(AmountWithBreakdownSchema), payee: Type.Optional(PayeeSchema) },
  {
    ref: 'eligibility_purchase_unit_request',
    description: 'Purchase unit for payment eligibility.',
  },
)

export type EligibilityPurchaseUnitRequest = Static<typeof EligibilityPurchaseUnitRequestSchema>

export const PaymentMethodSchema = Type.Union(
  [
    Type.Literal('PAYPAL'),
    Type.Literal('VENMO'),
    Type.Literal('PAYPAL_CREDIT'),
    Type.Literal('PAYPAL_PAY_LATER'),
  ],
  { ref: 'payment_method', description: 'Set of unique payment methods.' },
)

export type PaymentMethod = Static<typeof PaymentMethodSchema>

export const FindEligibleMethodsRequestPreferencesSchema = Type.Object(
  {
    payment_flow: Type.Optional(
      Type.Union(
        [
          Type.Literal('ONE_TIME_PAYMENT'),
          Type.Literal('RECURRING_PAYMENT'),
          Type.Literal('VAULT_WITH_PAYMENT'),
          Type.Literal('VAULT_WITHOUT_PAYMENT'),
        ],
        {
          description:
            'This field specifies the payment flow, expected to provide a hint about which payment action the customer is intending to perform.',
        },
      ),
    ),
    include_account_details: Type.Optional(
      Type.Boolean({
        description:
          'If this value is set to true, response will include confirmation if the customer has PayPal and/or Venmo accounts if they are eligible payment methods. Value defaults to false.',
        default: false,
      }),
    ),
    include_vault_tokens: Type.Optional(
      Type.Boolean({
        description:
          'If this value is set to true, response will include vaulted token information if the eligible funding source has any instrument vaulted for the customer. Value defaults to false.',
        default: false,
      }),
    ),
    payment_source_constraint: Type.Optional(
      Type.Object(
        {
          constraint_type: Type.Union([Type.Literal('INCLUDE'), Type.Literal('EXCLUDE')], {
            description:
              'Constraint type defines whether given payment sources needs to be included or excluded.',
          }),
          payment_sources: Type.Array(PaymentMethodSchema, {
            minItems: 1,
            maxItems: 75,
            description:
              'Set of unique payment methods that will be included/excluded for eligibility assessment.',
          }),
        },
        {
          description:
            'Payment source constraint defines the payment methods that needs to be included/excluded for eligibility assessment. If not passed, all payment methods will be assessed for eligibility.',
        },
      ),
    ),
  },
  {
    ref: 'find_eligible_methods_request_preferences',
    description: 'Preferences of merchant/partner consuming the API.',
  },
)

export type FindEligibleMethodsRequestPreferences = Static<
  typeof FindEligibleMethodsRequestPreferencesSchema
>

export const FindEligibleMethodsRequestSchema = Type.Object(
  {
    customer: Type.Optional(FindEligibleMethodsRequestCustomerSchema),
    purchase_units: Type.Optional(
      Type.Array(EligibilityPurchaseUnitRequestSchema, {
        minItems: 1,
        maxItems: 10,
        description: 'Array of purchase units.',
      }),
    ),
    preferences: Type.Optional(FindEligibleMethodsRequestPreferencesSchema),
  },
  {
    ref: 'find_eligible_methods_request',
    description: 'Request to get list of eligible payment methods.',
  },
)

export type FindEligibleMethodsRequest = Static<typeof FindEligibleMethodsRequestSchema>

export const CreditProductButtonCodeSchema = Type.Union(
  [
    Type.Literal('CREDIT'),
    Type.Literal('PAYLATER'),
    Type.Literal('PAY_IN_3'),
    Type.Literal('PAY_IN_4'),
  ],
  {
    ref: 'credit_product_button_code',
    description:
      'The button code corresponding to a particular product or set of products. The values followed are defined by the SDK team.',
  },
)

export type CreditProductButtonCode = Static<typeof CreditProductButtonCodeSchema>

export const PaymentMethodCommonSchema = Type.Object(
  {
    can_be_vaulted: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if the payment method can be vaulted or not. A true value indicates the payment method can be vaulted using our vaults product. If false, vaulting is not currently supported for this payment method.',
        default: false,
      }),
    ),
    country_code: Type.Optional(
      Type.Intersect([
        CountryCode2Schema,
        Type.Any({
          description: "Returns a country_code which is derived from the buyer's country.",
        }),
      ]),
    ),
    product_code: Type.Optional(
      Type.Intersect([
        CreditProductButtonCodeSchema,
        Type.Any({ description: 'Returns a product code.' }),
      ]),
    ),
  },
  { ref: 'payment_method_common', description: 'Common response fields for all payment methods.' },
)

export type PaymentMethodCommon = Static<typeof PaymentMethodCommonSchema>

export const PaymentMethodEligibleInPaypalNetworkSchema = Type.Boolean({
  ref: 'payment_method_eligible_in_paypal_network',
  description:
    'Flag that indicates if the customer is in the PayPal network. This value will be included in the response if the include_account_details flag is set to "true" in the API request.',
})

export type PaymentMethodEligibleInPaypalNetwork = Static<
  typeof PaymentMethodEligibleInPaypalNetworkSchema
>

export const PaypalSchema = Type.Intersect(
  [
    PaymentMethodCommonSchema,
    Type.Object({
      eligible_in_paypal_network: Type.Optional(PaymentMethodEligibleInPaypalNetworkSchema),
      recommended: Type.Optional(
        Type.Boolean({
          description:
            'Indicates if the payment method is recommended or not. A true value indicates the customer is payment ready and this payment method may be presented upfront.',
          default: false,
        }),
      ),
      recommended_priority: Type.Optional(
        Type.Integer({
          minimum: 1,
          maximum: 3,
          description:
            'This value is included in the response when recommended is true for a payment method. It indicates the priority of recommendation for payment readiness of eligible payment methods with lowest number taking the highest precedence.',
        }),
      ),
    }),
  ],
  { ref: 'paypal', description: 'Response for PayPal.' },
)

export type Paypal = Static<typeof PaypalSchema>

export const VenmoSchema = Type.Intersect(
  [
    PaymentMethodCommonSchema,
    Type.Object({
      eligible_in_paypal_network: Type.Optional(PaymentMethodEligibleInPaypalNetworkSchema),
      recommended: Type.Optional(
        Type.Boolean({
          description:
            'Indicates if the payment method is recommended or not. A true value indicates the customer is payment ready and this payment method may be presented upfront.',
          default: false,
        }),
      ),
      recommended_priority: Type.Optional(
        Type.Integer({
          minimum: 1,
          maximum: 3,
          description:
            'This value is included in the response when recommended is true for a payment method. It indicates the priority of recommendation for payment readiness of eligible payment methods with lowest number taking the highest precedence.',
        }),
      ),
    }),
  ],
  { ref: 'venmo', description: 'Response for Venmo.' },
)

export type Venmo = Static<typeof VenmoSchema>

export const PaymentMethodsSchema = Type.Object(
  {
    paypal: Type.Optional(
      Type.Intersect([PaypalSchema, Type.Any({ description: 'PayPal payment method.' })]),
    ),
    venmo: Type.Optional(
      Type.Intersect([VenmoSchema, Type.Any({ description: 'Venmo payment method.' })]),
    ),
    paypal_credit: Type.Optional(
      Type.Intersect([
        PaymentMethodCommonSchema,
        Type.Any({ description: 'PayPal Credit payment method.' }),
      ]),
    ),
    paypal_pay_later: Type.Optional(
      Type.Intersect([
        PaymentMethodCommonSchema,
        Type.Any({ description: 'PayPal Pay Later payment method.' }),
      ]),
    ),
  },
  { ref: 'payment_methods', description: 'List of payment methods.' },
)

export type PaymentMethods = Static<typeof PaymentMethodsSchema>

export const PayerBaseSchema = Type.Object(
  {
    email_address: Type.Optional(
      Type.Intersect([EmailSchema, Type.Any({ description: 'The email address of the payer.' })]),
    ),
    payer_id: Type.Optional(
      Type.Intersect([
        AccountId2Schema,
        Type.Any({ description: 'The PayPal-assigned ID for the payer.', readOnly: true }),
      ]),
    ),
  },
  {
    ref: 'payer_base',
    description:
      'The customer who approves and pays for the order. The customer is also known as the payer.',
  },
)

export type PayerBase = Static<typeof PayerBaseSchema>

export const VenmoPaymentTokenInfoSchema = Type.Object(
  {
    user_name: Type.Optional(
      Type.String({
        pattern: '^[-a-zA-Z0-9_]*$',
        minLength: 1,
        maxLength: 50,
        description: 'The Venmo username, as chosen by the user.',
      }),
    ),
  },
  { ref: 'venmo_payment_token_info', description: 'Payment Token info for Venmo payment source.' },
)

export type VenmoPaymentTokenInfo = Static<typeof VenmoPaymentTokenInfoSchema>

// FIXME: JSON Schema `not` is not enforced by this generator; TypeBox v1 has no runtime `Type.Not` and `Value.Check` ignores the keyword (the schema is generated without it)
export const PaymentTokenSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        pattern: '^[0-9a-zA-Z_-]+$',
        minLength: 7,
        maxLength: 36,
        description: 'The PayPal-generated ID for the vault token.',
      }),
    ),
    payment_source: Type.Optional(
      Type.Object(
        {
          paypal: Type.Optional(Type.Intersect([PayerBaseSchema, Type.Any()])),
          venmo: Type.Optional(VenmoPaymentTokenInfoSchema),
        },
        { description: 'The vaulted payment method details.' },
      ),
    ),
    links: Type.Optional(
      Type.Array(LinkDescriptionSchema, {
        minItems: 1,
        maxItems: 32,
        description: 'An array of related [HATEOAS links](/api/rest/responses/#hateoas).',
        readOnly: true,
      }),
    ),
  },
  { ref: 'payment_token', description: 'Vaulted instrument for a payment-method.' },
)

export type PaymentToken = Static<typeof PaymentTokenSchema>

export const FindEligibleMethodsResponseSchema = Type.Object(
  {
    eligible_methods: Type.Optional(
      Type.Intersect([
        PaymentMethodsSchema,
        Type.Any({ description: 'List of payment methods that are eligible.' }),
      ]),
    ),
    payment_tokens: Type.Optional(
      Type.Array(
        Type.Intersect([PaymentTokenSchema, Type.Any({ description: 'Payment Token.' })]),
        {
          minItems: 1,
          maxItems: 64,
          description:
            'Payment tokens for vaulted instruments, if available. This object will be included only if include_vault_tokens is set to true in the request.',
        },
      ),
    ),
  },
  {
    ref: 'find_eligible_methods_response',
    description: 'Eligible payment methods along with applicable vault tokens, if requested.',
  },
)

export type FindEligibleMethodsResponse = Static<typeof FindEligibleMethodsResponseSchema>

export const PaypalRequestIdParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({
      pattern: '^.*$',
      minLength: 1,
      maxLength: 10000,
      description: 'A unique ID identifying the request header for idempotency purposes.',
    }),
  ),
)
export const AuthorizationParamsSchema = resolver(toStandardSchemaV1(StandardHeaderSchemaSchema))
export const PaypalAuthAssertionParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({
      pattern: '^.*$',
      minLength: 1,
      maxLength: 10000,
      description:
        'Header for an API client-provided JWT assertion that identifies the merchant. Establishing the consent to act-on-behalf of a merchant is a prerequisite for using this header.',
    }),
  ),
)
export const UserAgentParamsSchema = resolver(toStandardSchemaV1(StandardHeaderSchemaSchema))
export const PaypalClientMetadataIdParamsSchema = resolver(toStandardSchemaV1(GuidSchema))

export const Oauth2SecurityScheme = {
  type: 'oauth2',
  description: 'OAuth 2.0 authentication',
  flows: {
    clientCredentials: {
      tokenUrl: 'https://api-m.paypal.com/v1/oauth2/token',
      scopes: {
        'https://uri.paypal.com/services/payments/payment/authcapture':
          'Permission to do non-real time payments like capture on authorization',
        'https://uri.paypal.com/services/payments/refund':
          'Permission to initiate a refund on a capture transaction',
        'https://uri.paypal.com/services/payments/non-referenced-credit':
          'Permission to initiate non referenced credit',
        'https://uri.paypal.com/services/payments/realtimepayment':
          'Permission to do any real time payment, with support for sale/authorize/order intents',
        'https://uri.paypal.com/services/payments/reversepayment':
          'Permission to do any reverse payment',
        'https://uri.paypal.com/services/payments/payments-ready':
          'Permission to get information about payment readiness.',
        'Braintree:PaymentsReady': 'Permission to call PaymentsReady via BrainTree SDK.',
        'https://uri.paypal.com/services/payments/client-payments-eligibility':
          "Permission to get information about merchant's eligible payment methods.",
      },
    },
  },
}

export const DefaultResponseResponse = {
  description: 'Default response.',
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(ErrorSchema)),
      examples: {
        generic: {
          summary: 'Default response.',
          description: 'Example catch all response, should not be encountered in practice.',
          value: {
            name: 'INTERNAL_SERVER_ERROR',
            debug_id: 'b1d1f06c7246c',
            message: 'An internal server error has occurred.',
          },
        },
      },
    },
  },
}
export const _401ErrorResponseResponse = {
  description: 'Unauthorized.',
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(ErrorSchema)),
      examples: {
        generic: {
          summary: "Generic 'Unauthorized' error.",
          description: 'Example response for unauthorized request.',
          value: {
            name: 'AUTHENTICATION_FAILURE',
            debug_id: 'b1d1f06c7246c',
            message:
              'Authentication failed due to missing Authorization header, or invalid authentication credentials.',
          },
        },
      },
    },
  },
}
export const _403ErrorResponseResponse = {
  description: 'Forbidden.',
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(ErrorSchema)),
      examples: {
        generic: {
          summary: "Generic 'Forbidden' error.",
          description: 'Example response for a forbidden request.',
          value: {
            name: 'NOT_AUTHORIZED',
            debug_id: 'b1d1f06c7246c',
            message: 'Authorization failed due to insufficient permissions.',
          },
        },
      },
    },
  },
}
export const _404ErrorResponseResponse = {
  description: 'Not Found.',
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(ErrorSchema)),
      examples: {
        generic: {
          summary: "Generic 'Not Found' error.",
          description: 'Example response for a request to a resource that does not exist.',
          value: {
            name: 'RESOURCE_NOT_FOUND',
            debug_id: 'b1d1f06c7246c',
            message: 'The specified resource does not exist.',
          },
        },
      },
    },
  },
}
export const _500ErrorResponseResponse = {
  description: 'Internal Server Error.',
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(ErrorSchema)),
      examples: {
        generic: {
          summary: 'Generic internal server error.',
          description:
            'Example response for a request that fails for reasons internal to the server.',
          value: {
            name: 'INTERNAL_SERVER_ERROR',
            debug_id: 'b1d1f06c7246c',
            message: 'An internal server error has occurred.',
          },
        },
      },
    },
  },
}
export const _204ResponseResponse = { description: 'No Content.' }

export const AuthorizationCreatedCallback = {
  'authorizations/{$request.path.authorization_id}': {
    post: {
      summary: 'Authorization created notification',
      description: 'Notification sent when the authorization is created.',
      operationId: 'authorizations.created.callback',
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object(
                  {
                    id: Type.Optional(
                      Type.String({
                        pattern: '^.*$',
                        minLength: 1,
                        maxLength: 255,
                        description: 'The ID of the webhook event notification.',
                      }),
                    ),
                    event_version: Type.Optional(
                      Type.String({
                        pattern: '^.*$',
                        minLength: 1,
                        maxLength: 50,
                        description: 'The version of the event.',
                      }),
                    ),
                    create_time: Type.Optional(DateTimeSchema),
                    resource_type: Type.Optional(
                      Type.String({
                        pattern: '^.*$',
                        minLength: 1,
                        maxLength: 100,
                        description:
                          'The name of the resource related to the webhook notification event.',
                      }),
                    ),
                    resource_version: Type.Optional(
                      Type.String({
                        pattern: '^.*$',
                        minLength: 1,
                        maxLength: 50,
                        description: 'The version of the resource.',
                      }),
                    ),
                    event_type: Type.Optional(
                      Type.Literal('PAYMENT.AUTHORIZATION.CREATED', {
                        description: 'The event that triggered the webhook event notification.',
                      }),
                    ),
                    summary: Type.Optional(
                      Type.String({
                        pattern: '^.*$',
                        minLength: 1,
                        maxLength: 500,
                        description: 'A summary description for the event notification.',
                      }),
                    ),
                    resource: Type.Optional(Authorization2Schema),
                    links: Type.Optional(
                      Type.Array(LinkDescription2Schema, {
                        minItems: 1,
                        maxItems: 10,
                        description: 'An array of request-related HATEOAS links.',
                      }),
                    ),
                  },
                  { description: 'Webhook event notification for authorization created.' },
                ),
              ),
            ),
            examples: {
              authorization_created: {
                summary: 'Authorization created event',
                description: 'Webhook notification when the authorization is created.',
                value: {
                  id: 'WH-5VE77420C3914002P-5G649181HP975980P',
                  event_version: '1.0',
                  create_time: '2022-10-27T22:00:21.590Z',
                  resource_type: 'authorization',
                  resource_version: '2.0',
                  event_type: 'PAYMENT.AUTHORIZATION.CREATED',
                  summary: 'A successful payment authorization was created for $ 10.0 USD',
                  resource: {
                    amount: { value: '10.00', currency_code: 'USD' },
                    seller_protection: {
                      dispute_categories: ['ITEM_NOT_RECEIVED', 'UNAUTHORIZED_TRANSACTION'],
                      status: 'ELIGIBLE',
                    },
                    supplementary_data: { related_ids: { order_id: '91A92299SF4077927' } },
                    update_time: '2022-10-27T22:00:17Z',
                    create_time: '2022-10-27T22:00:17Z',
                    expiration_time: '2022-11-25T22:00:17Z',
                    links: [
                      {
                        method: 'GET',
                        rel: 'self',
                        href: 'https://api-m.paypal.com/v2/payments/authorizations/91T13242G72341823',
                      },
                      {
                        method: 'POST',
                        rel: 'capture',
                        href: 'https://api-m.paypal.com/v2/payments/authorizations/91T13242G72341823/capture',
                      },
                      {
                        method: 'POST',
                        rel: 'void',
                        href: 'https://api-m.paypal.com/v2/payments/authorizations/91T13242G72341823/void',
                      },
                      {
                        method: 'POST',
                        rel: 'reauthorize',
                        href: 'https://api-m.paypal.com/v2/payments/authorizations/91T13242G72341823/reauthorize',
                      },
                    ],
                    id: '91T13242G72341823',
                    status: 'CREATED',
                  },
                  links: [
                    {
                      href: 'https://api-m.paypal.com/v1/notifications/webhooks-events/WH-5VE77420C3914002P-5G649181HP975980P',
                      rel: 'self',
                      method: 'GET',
                    },
                    {
                      href: 'https://api-m.paypal.com/v1/notifications/webhooks-events/WH-5VE77420C3914002P-5G649181HP975980P/resend',
                      rel: 'resend',
                      method: 'POST',
                    },
                  ],
                },
              },
            },
          },
        },
      },
      responses: {
        '204': {
          description:
            'Your server implementation should return this HTTP status code if the data was received successfully.',
        },
        '400': {
          description:
            'Your server should return this HTTP status code if the request is malformed.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  summary: 'Invalid webhook request.',
                  description: 'Request with malformed data.',
                  value: {
                    name: 'INVALID_REQUEST',
                    debug_id: 'b1d1f06c7246c',
                    message:
                      'Request is not well-formed, syntactically incorrect, or violates schema.',
                    details: [
                      {
                        field: '/event_type',
                        location: 'body',
                        issue: 'INVALID_PARAMETER_SYNTAX',
                        description:
                          'The value of a field does not conform to the expected format.',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '500': { $ref: '#/components/responses/500_error_response' },
      },
    },
  },
}
export const CaptureCompletedCallback = {
  'captures/{$request.path.capture_id}': {
    post: {
      summary: 'Capture completed notification',
      description: 'Notification sent when the capture is completed.',
      operationId: 'captures.completed.callback',
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object(
                  {
                    id: Type.Optional(
                      Type.String({
                        pattern: '^.*$',
                        minLength: 1,
                        maxLength: 255,
                        description: 'The ID of the webhook event notification.',
                      }),
                    ),
                    event_version: Type.Optional(
                      Type.String({
                        pattern: '^.*$',
                        minLength: 1,
                        maxLength: 50,
                        description: 'The version of the event.',
                      }),
                    ),
                    create_time: Type.Optional(DateTimeSchema),
                    resource_type: Type.Optional(
                      Type.String({
                        pattern: '^.*$',
                        minLength: 1,
                        maxLength: 100,
                        description:
                          'The name of the resource related to the webhook notification event.',
                      }),
                    ),
                    resource_version: Type.Optional(
                      Type.String({
                        pattern: '^.*$',
                        minLength: 1,
                        maxLength: 50,
                        description: 'The version of the resource.',
                      }),
                    ),
                    event_type: Type.Optional(
                      Type.Literal('PAYMENT.CAPTURE.COMPLETED', {
                        description: 'The event that triggered the webhook event notification.',
                      }),
                    ),
                    summary: Type.Optional(
                      Type.String({
                        pattern: '^.*$',
                        minLength: 1,
                        maxLength: 500,
                        description: 'A summary description for the event notification.',
                      }),
                    ),
                    resource: Type.Optional(Capture2Schema),
                    links: Type.Optional(
                      Type.Array(LinkDescription2Schema, {
                        minItems: 1,
                        maxItems: 10,
                        description: 'An array of request-related HATEOAS links.',
                      }),
                    ),
                  },
                  { description: 'Webhook event notification for capture completed.' },
                ),
              ),
            ),
            examples: {
              capture_completed: {
                summary: 'Capture completed event',
                description: 'Webhook notification when the capture is completed.',
                value: {
                  id: 'WH-152442318H6474839-1HN0997948621344U',
                  event_version: '1.0',
                  create_time: '2022-10-27T22:32:49.870Z',
                  resource_type: 'capture',
                  resource_version: '2.0',
                  event_type: 'PAYMENT.CAPTURE.COMPLETED',
                  summary: 'Payment completed for $ 10.0 USD',
                  resource: {
                    amount: { value: '10.00', currency_code: 'USD' },
                    seller_protection: {
                      dispute_categories: ['ITEM_NOT_RECEIVED', 'UNAUTHORIZED_TRANSACTION'],
                      status: 'ELIGIBLE',
                    },
                    supplementary_data: { related_ids: { order_id: '28U14622MW998902M' } },
                    update_time: '2022-10-27T22:32:45Z',
                    create_time: '2022-10-27T22:32:45Z',
                    final_capture: true,
                    seller_receivable_breakdown: {
                      paypal_fee: { value: '0.84', currency_code: 'USD' },
                      gross_amount: { value: '10.00', currency_code: 'USD' },
                      net_amount: { value: '9.16', currency_code: 'USD' },
                    },
                    links: [
                      {
                        method: 'GET',
                        rel: 'self',
                        href: 'https://api-m.paypal.com/v2/payments/captures/27C890397M291943E',
                      },
                      {
                        method: 'POST',
                        rel: 'refund',
                        href: 'https://api-m.paypal.com/v2/payments/captures/27C890397M291943E/refund',
                      },
                      {
                        method: 'GET',
                        rel: 'up',
                        href: 'https://api-m.paypal.com/v2/checkout/orders/28U14622MW998902M',
                      },
                    ],
                    id: '27C890397M291943E',
                    status: 'COMPLETED',
                  },
                  links: [
                    {
                      href: 'https://api-m.paypal.com/v1/notifications/webhooks-events/WH-152442318H6474839-1HN0997948621344U',
                      rel: 'self',
                      method: 'GET',
                    },
                    {
                      href: 'https://api-m.paypal.com/v1/notifications/webhooks-events/WH-152442318H6474839-1HN0997948621344U/resend',
                      rel: 'resend',
                      method: 'POST',
                    },
                  ],
                },
              },
            },
          },
        },
      },
      responses: {
        '204': {
          description:
            'Your server implementation should return this HTTP status code if the data was received successfully.',
        },
        '400': {
          description:
            'Your server should return this HTTP status code if the request is malformed.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  summary: 'Invalid webhook request.',
                  description: 'Request with malformed data.',
                  value: {
                    name: 'INVALID_REQUEST',
                    debug_id: 'b1d1f06c7246c',
                    message:
                      'Request is not well-formed, syntactically incorrect, or violates schema.',
                    details: [
                      {
                        field: '/event_type',
                        location: 'body',
                        issue: 'INVALID_PARAMETER_SYNTAX',
                        description:
                          'The value of a field does not conform to the expected format.',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '500': { $ref: '#/components/responses/500_error_response' },
      },
    },
  },
}
export const CaptureDeclinedCallback = {
  'captures/{$request.path.capture_id}/declined': {
    post: {
      summary: 'Capture declined notification',
      description: 'Notification sent when capture for authorization is declined.',
      operationId: 'captures.declined.callback',
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object(
                  {
                    id: Type.Optional(
                      Type.String({
                        pattern: '^.*$',
                        minLength: 1,
                        maxLength: 255,
                        description: 'The ID of the webhook event notification.',
                      }),
                    ),
                    event_version: Type.Optional(
                      Type.String({
                        pattern: '^.*$',
                        minLength: 1,
                        maxLength: 50,
                        description: 'The version of the event.',
                      }),
                    ),
                    create_time: Type.Optional(DateTimeSchema),
                    resource_type: Type.Optional(
                      Type.String({
                        pattern: '^.*$',
                        minLength: 1,
                        maxLength: 100,
                        description:
                          'The name of the resource related to the webhook notification event.',
                      }),
                    ),
                    resource_version: Type.Optional(
                      Type.String({
                        pattern: '^.*$',
                        minLength: 1,
                        maxLength: 50,
                        description: 'The version of the resource.',
                      }),
                    ),
                    event_type: Type.Optional(
                      Type.Literal('PAYMENT.CAPTURE.DECLINED', {
                        description: 'The event that triggered the webhook event notification.',
                      }),
                    ),
                    summary: Type.Optional(
                      Type.String({
                        pattern: '^.*$',
                        minLength: 1,
                        maxLength: 500,
                        description: 'A summary description for the event notification.',
                      }),
                    ),
                    resource: Type.Optional(Capture2Schema),
                    links: Type.Optional(
                      Type.Array(LinkDescription2Schema, {
                        minItems: 1,
                        maxItems: 10,
                        description: 'An array of request-related HATEOAS links.',
                      }),
                    ),
                  },
                  { description: 'Webhook event notification for capture declined.' },
                ),
              ),
            ),
            examples: {
              capture_declined: {
                summary: 'Capture declined event',
                description: 'Webhook notification when capture for authorization is declined.',
                value: {
                  id: 'WH-30Y09481LL7353048-6K675100AV972021E',
                  create_time: '2022-09-21T18:41:07.071Z',
                  event_type: 'PAYMENT.CAPTURE.DECLINED',
                  event_version: '1.0',
                  resource_type: 'capture',
                  resource_version: '2.0',
                  summary: 'A payment capture for $ 50.0 USD was declined.',
                  resource: {
                    id: '40222075YX552741V',
                    status: 'DECLINED',
                    amount: { currency_code: 'USD', value: '50.00' },
                    final_capture: false,
                    seller_protection: {
                      status: 'ELIGIBLE',
                      dispute_categories: ['ITEM_NOT_RECEIVED', 'UNAUTHORIZED_TRANSACTION'],
                    },
                    disbursement_mode: 'INSTANT',
                    seller_receivable_breakdown: {
                      gross_amount: { currency_code: 'USD', value: '50.00' },
                      paypal_fee: { currency_code: 'USD', value: '2.24' },
                      net_amount: { currency_code: 'USD', value: '47.76' },
                    },
                    invoice_id: '1663785654',
                    supplementary_data: {
                      related_ids: {
                        order_id: '6AY135578D653613P',
                        authorization_id: '3U5721406T774122W',
                      },
                    },
                    create_time: '2022-09-21T18:40:22Z',
                    update_time: '2022-09-21T18:41:03Z',
                    links: [
                      {
                        href: 'https://api-m.paypal.com/v2/payments/captures/40222075YX552741V',
                        rel: 'self',
                        method: 'GET',
                      },
                      {
                        href: 'https://api-m.paypal.com/v2/payments/authorizations/3U5721406T774122W',
                        rel: 'up',
                        method: 'GET',
                      },
                    ],
                  },
                  links: [
                    {
                      href: 'https://api-m.paypal.com/v1/notifications/webhooks-events/WH-30Y09481LL7353048-6K675100AV972021E',
                      rel: 'self',
                      method: 'GET',
                    },
                    {
                      href: 'https://api-m.paypal.com/v1/notifications/webhooks-events/WH-30Y09481LL7353048-6K675100AV972021E/resend',
                      rel: 'resend',
                      method: 'POST',
                    },
                  ],
                },
              },
            },
          },
        },
      },
      responses: {
        '204': {
          description:
            'Your server implementation should return this HTTP status code if the data was received successfully.',
        },
        '400': {
          description:
            'Your server should return this HTTP status code if the request is malformed.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  summary: 'Invalid webhook request.',
                  description: 'Request with malformed data.',
                  value: {
                    name: 'INVALID_REQUEST',
                    debug_id: 'b1d1f06c7246c',
                    message:
                      'Request is not well-formed, syntactically incorrect, or violates schema.',
                    details: [
                      {
                        field: '/event_type',
                        location: 'body',
                        issue: 'INVALID_PARAMETER_SYNTAX',
                        description:
                          'The value of a field does not conform to the expected format.',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '500': { $ref: '#/components/responses/500_error_response' },
      },
    },
  },
}
export const CapturePendingKycIncompleteCallback = {
  'captures/{$request.path.capture_id}/pending': {
    post: {
      summary: 'Capture pending KYC incomplete notification',
      description:
        'Notification sent when capture a sale order for a merchant with incomplete KYC status, and the partner is enabled for Progressive Onboarding.',
      operationId: 'captures.pending.kyc_incomplete.callback',
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object(
                  {
                    id: Type.Optional(
                      Type.String({
                        pattern: '^.*$',
                        minLength: 1,
                        maxLength: 255,
                        description: 'The ID of the webhook event notification.',
                      }),
                    ),
                    event_version: Type.Optional(
                      Type.String({
                        pattern: '^.*$',
                        minLength: 1,
                        maxLength: 50,
                        description: 'The version of the event.',
                      }),
                    ),
                    create_time: Type.Optional(DateTimeSchema),
                    resource_type: Type.Optional(
                      Type.String({
                        pattern: '^.*$',
                        minLength: 1,
                        maxLength: 100,
                        description:
                          'The name of the resource related to the webhook notification event.',
                      }),
                    ),
                    resource_version: Type.Optional(
                      Type.String({
                        pattern: '^.*$',
                        minLength: 1,
                        maxLength: 50,
                        description: 'The version of the resource.',
                      }),
                    ),
                    event_type: Type.Optional(
                      Type.Literal('PAYMENT.CAPTURE.PENDING', {
                        description: 'The event that triggered the webhook event notification.',
                      }),
                    ),
                    summary: Type.Optional(
                      Type.String({
                        pattern: '^.*$',
                        minLength: 1,
                        maxLength: 500,
                        description: 'A summary description for the event notification.',
                      }),
                    ),
                    resource: Type.Optional(Capture2Schema),
                    links: Type.Optional(
                      Type.Array(LinkDescription2Schema, {
                        minItems: 1,
                        maxItems: 10,
                        description: 'An array of request-related HATEOAS links.',
                      }),
                    ),
                  },
                  {
                    description:
                      'Webhook event notification for capture pending due to incomplete KYC.',
                  },
                ),
              ),
            ),
            examples: {
              capture_pending_kyc_incomplete: {
                summary: 'Capture pending KYC incomplete event',
                description:
                  'Webhook notification when capture a sale order for a merchant with incomplete KYC status.',
                value: {
                  id: 'WH-36845715LW9646800-7FJ097926K9003132',
                  event_version: '1.0',
                  create_time: '2025-07-08T22:07:56.096Z',
                  resource_type: 'capture',
                  resource_version: '2.0',
                  event_type: 'PAYMENT.CAPTURE.PENDING',
                  summary: 'Payment pending for $ 80.0 USD',
                  resource: {
                    id: '30N459334R4656637',
                    amount: { currency_code: 'USD', value: '80.00' },
                    final_capture: true,
                    seller_protection: { status: 'NOT_ELIGIBLE' },
                    disbursement_mode: 'INSTANT',
                    status: 'PENDING',
                    status_details: { reason: 'KYC_HOLD' },
                    processor_response: { avs_code: 'A', cvv_code: 'S', response_code: '0000' },
                    supplementary_data: { related_ids: { order_id: '9XF68199B43440616' } },
                    payee: { merchant_id: '972Y8QJUSCK3W' },
                    create_time: '2025-07-08T22:07:50Z',
                    update_time: '2025-07-08T22:07:50Z',
                    links: [
                      {
                        href: 'https://msmaster1intdev52.dev52.cbf.dev.paypalinc.com:25137/v2/payments/captures/30N459334R4656637',
                        rel: 'self',
                        method: 'GET',
                      },
                      {
                        href: 'https://msmaster1intdev52.dev52.cbf.dev.paypalinc.com:25137/v2/payments/captures/30N459334R4656637/refund',
                        rel: 'refund',
                        method: 'POST',
                      },
                      {
                        href: 'https://msmaster1intdev52.dev52.cbf.dev.paypalinc.com:25137/v2/checkout/orders/9XF68199B43440616',
                        rel: 'up',
                        method: 'GET',
                      },
                    ],
                    network_transaction_reference: { id: '752835256460198', network: 'VISA' },
                  },
                  links: [
                    {
                      href: 'https://msmaster1intdev52.dev52.cbf.dev.paypalinc.com:14084/v1/notifications/webhooks-events/WH-36845715LW9646800-7FJ097926K9003132',
                      rel: 'self',
                      method: 'GET',
                    },
                    {
                      href: 'https://msmaster1intdev52.dev52.cbf.dev.paypalinc.com:14084/v1/notifications/webhooks-events/WH-36845715LW9646800-7FJ097926K9003132/resend',
                      rel: 'resend',
                      method: 'POST',
                    },
                  ],
                },
              },
            },
          },
        },
      },
      responses: {
        '204': {
          description:
            'Your server implementation should return this HTTP status code if the data was received successfully.',
        },
        '400': {
          description:
            'Your server should return this HTTP status code if the request is malformed.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  summary: 'Invalid webhook request.',
                  description: 'Request with malformed data.',
                  value: {
                    name: 'INVALID_REQUEST',
                    debug_id: 'b1d1f06c7246c',
                    message:
                      'Request is not well-formed, syntactically incorrect, or violates schema.',
                    details: [
                      {
                        field: '/event_type',
                        location: 'body',
                        issue: 'INVALID_PARAMETER_SYNTAX',
                        description:
                          'The value of a field does not conform to the expected format.',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '500': { $ref: '#/components/responses/500_error_response' },
      },
    },
  },
}
export const AuthorizationVoidedCallback = {
  'authorizations/{$request.path.authorization_id}/void': {
    post: {
      summary: 'Authorization voided notification',
      description: 'Notification sent when the authorization is voided.',
      operationId: 'authorizations.voided.callback',
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object(
                  {
                    id: Type.Optional(
                      Type.String({
                        pattern: '^.*$',
                        minLength: 1,
                        maxLength: 255,
                        description: 'The ID of the webhook event notification.',
                      }),
                    ),
                    event_version: Type.Optional(
                      Type.String({
                        pattern: '^.*$',
                        minLength: 1,
                        maxLength: 50,
                        description: 'The version of the event.',
                      }),
                    ),
                    create_time: Type.Optional(DateTimeSchema),
                    resource_type: Type.Optional(
                      Type.String({
                        pattern: '^.*$',
                        minLength: 1,
                        maxLength: 100,
                        description:
                          'The name of the resource related to the webhook notification event.',
                      }),
                    ),
                    resource_version: Type.Optional(
                      Type.String({
                        pattern: '^.*$',
                        minLength: 1,
                        maxLength: 50,
                        description: 'The version of the resource.',
                      }),
                    ),
                    event_type: Type.Optional(
                      Type.Literal('PAYMENT.AUTHORIZATION.VOIDED', {
                        description: 'The event that triggered the webhook event notification.',
                      }),
                    ),
                    summary: Type.Optional(
                      Type.String({
                        pattern: '^.*$',
                        minLength: 1,
                        maxLength: 500,
                        description: 'A summary description for the event notification.',
                      }),
                    ),
                    resource: Type.Optional(Authorization2Schema),
                    links: Type.Optional(
                      Type.Array(LinkDescription2Schema, {
                        minItems: 1,
                        maxItems: 10,
                        description: 'An array of request-related HATEOAS links.',
                      }),
                    ),
                  },
                  { description: 'Webhook event notification for authorization voided.' },
                ),
              ),
            ),
            examples: {
              authorization_voided: {
                summary: 'Authorization voided event',
                description: 'Webhook notification when the authorization is voided.',
                value: {
                  id: 'WH-30Y09481LL7353048-6K675100AV972020E',
                  create_time: '2022-09-21T18:41:07.071Z',
                  event_type: 'PAYMENT.AUTHORIZATION.VOIDED',
                  event_version: '1.0',
                  resource_type: 'authorization',
                  resource_version: '2.0',
                  summary: 'A payment authorization was voided',
                  resource: {
                    id: '3C679366HH908993F',
                    status: 'VOIDED',
                    amount: { currency_code: 'USD', value: '100.00' },
                    seller_protection: {
                      status: 'ELIGIBLE',
                      dispute_categories: ['ITEM_NOT_RECEIVED', 'UNAUTHORIZED_TRANSACTION'],
                    },
                    supplementary_data: { related_ids: { order_id: '6AY135578D653613P' } },
                    expiration_time: '2022-10-20T18:40:22Z',
                    create_time: '2022-09-21T18:40:22Z',
                    update_time: '2022-09-21T18:41:03Z',
                    links: [
                      {
                        href: 'https://api-m.paypal.com/v2/payments/captures/3C679366HH908993F',
                        rel: 'self',
                        method: 'GET',
                      },
                    ],
                  },
                  links: [
                    {
                      href: 'https://api-m.paypal.com/v1/notifications/webhooks-events/WH-30Y09481LL7353048-6K675100AV972020E',
                      rel: 'self',
                      method: 'GET',
                    },
                    {
                      href: 'https://api-m.paypal.com/v1/notifications/webhooks-events/WH-30Y09481LL7353048-6K675100AV972020E/resend',
                      rel: 'resend',
                      method: 'POST',
                    },
                  ],
                },
              },
            },
          },
        },
      },
      responses: {
        '204': {
          description:
            'Your server implementation should return this HTTP status code if the data was received successfully.',
        },
        '400': {
          description:
            'Your server should return this HTTP status code if the request is malformed.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  summary: 'Invalid webhook request.',
                  description: 'Request with malformed data.',
                  value: {
                    name: 'INVALID_REQUEST',
                    debug_id: 'b1d1f06c7246c',
                    message:
                      'Request is not well-formed, syntactically incorrect, or violates schema.',
                    details: [
                      {
                        field: '/event_type',
                        location: 'body',
                        issue: 'INVALID_PARAMETER_SYNTAX',
                        description:
                          'The value of a field does not conform to the expected format.',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '500': { $ref: '#/components/responses/500_error_response' },
      },
    },
  },
}
export const AuthorizationVoidedExpiredCallback = {
  'authorizations/{$request.path.authorization_id}/void-expired': {
    post: {
      summary: 'Authorization voided due to expiry notification',
      description: 'Notification sent when the authorization is voided due to expiry.',
      operationId: 'authorizations.voided.expired.callback',
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object(
                  {
                    id: Type.Optional(
                      Type.String({
                        pattern: '^.*$',
                        minLength: 1,
                        maxLength: 255,
                        description: 'The ID of the webhook event notification.',
                      }),
                    ),
                    event_version: Type.Optional(
                      Type.String({
                        pattern: '^.*$',
                        minLength: 1,
                        maxLength: 50,
                        description: 'The version of the event.',
                      }),
                    ),
                    create_time: Type.Optional(DateTimeSchema),
                    resource_type: Type.Optional(
                      Type.String({
                        pattern: '^.*$',
                        minLength: 1,
                        maxLength: 100,
                        description:
                          'The name of the resource related to the webhook notification event.',
                      }),
                    ),
                    resource_version: Type.Optional(
                      Type.String({
                        pattern: '^.*$',
                        minLength: 1,
                        maxLength: 50,
                        description: 'The version of the resource.',
                      }),
                    ),
                    event_type: Type.Optional(
                      Type.Literal('PAYMENT.AUTHORIZATION.VOIDED', {
                        description: 'The event that triggered the webhook event notification.',
                      }),
                    ),
                    summary: Type.Optional(
                      Type.String({
                        pattern: '^.*$',
                        minLength: 1,
                        maxLength: 500,
                        description: 'A summary description for the event notification.',
                      }),
                    ),
                    resource: Type.Optional(Authorization2Schema),
                    links: Type.Optional(
                      Type.Array(LinkDescription2Schema, {
                        minItems: 1,
                        maxItems: 10,
                        description: 'An array of request-related HATEOAS links.',
                      }),
                    ),
                  },
                  {
                    description:
                      'Webhook event notification for authorization voided due to expiry.',
                  },
                ),
              ),
            ),
            examples: {
              authorization_voided_expired: {
                summary: 'Authorization voided due to expiry event',
                description: 'Webhook notification when the authorization is voided due to expiry.',
                value: {
                  id: 'WH-30Y09481LL7353048-6K675100AV972020E',
                  create_time: '2022-09-21T18:41:07.071Z',
                  event_type: 'PAYMENT.AUTHORIZATION.VOIDED',
                  event_version: '1.0',
                  resource_type: 'authorization',
                  resource_version: '2.0',
                  summary: 'A payment authorization was expired',
                  resource: {
                    id: '3C679366HH908993F',
                    status: 'VOIDED',
                    amount: { currency_code: 'USD', value: '100.00' },
                    seller_protection: {
                      status: 'ELIGIBLE',
                      dispute_categories: ['ITEM_NOT_RECEIVED', 'UNAUTHORIZED_TRANSACTION'],
                    },
                    supplementary_data: { related_ids: { order_id: '6AY135578D653613P' } },
                    expiration_time: '2022-10-20T18:40:22Z',
                    create_time: '2022-09-21T18:40:22Z',
                    update_time: '2022-09-21T18:41:03Z',
                    links: [
                      {
                        href: 'https://api-m.paypal.com/v2/payments/captures/3C679366HH908993F',
                        rel: 'self',
                        method: 'GET',
                      },
                    ],
                  },
                  links: [
                    {
                      href: 'https://api-m.paypal.com/v1/notifications/webhooks-events/WH-30Y09481LL7353048-6K675100AV972020E',
                      rel: 'self',
                      method: 'GET',
                    },
                    {
                      href: 'https://api-m.paypal.com/v1/notifications/webhooks-events/WH-30Y09481LL7353048-6K675100AV972020E/resend',
                      rel: 'resend',
                      method: 'POST',
                    },
                  ],
                },
              },
            },
          },
        },
      },
      responses: {
        '204': {
          description:
            'Your server implementation should return this HTTP status code if the data was received successfully.',
        },
        '400': {
          description:
            'Your server should return this HTTP status code if the request is malformed.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  summary: 'Invalid webhook request.',
                  description: 'Request with malformed data.',
                  value: {
                    name: 'INVALID_REQUEST',
                    debug_id: 'b1d1f06c7246c',
                    message:
                      'Request is not well-formed, syntactically incorrect, or violates schema.',
                    details: [
                      {
                        field: '/event_type',
                        location: 'body',
                        issue: 'INVALID_PARAMETER_SYNTAX',
                        description:
                          'The value of a field does not conform to the expected format.',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '500': { $ref: '#/components/responses/500_error_response' },
      },
    },
  },
}
export const CaptureRefundedCallback = {
  'captures/{$request.path.capture_id}/refunds': {
    post: {
      summary: 'Capture refunded notification',
      description: 'Notification sent when a capture is refunded.',
      operationId: 'captures.refunded.callback',
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object(
                  {
                    id: Type.Optional(
                      Type.String({
                        pattern: '^.*$',
                        minLength: 1,
                        maxLength: 255,
                        description: 'The ID of the webhook event notification.',
                      }),
                    ),
                    event_version: Type.Optional(
                      Type.String({
                        pattern: '^.*$',
                        minLength: 1,
                        maxLength: 50,
                        description: 'The version of the event.',
                      }),
                    ),
                    create_time: Type.Optional(DateTimeSchema),
                    resource_type: Type.Optional(
                      Type.String({
                        pattern: '^.*$',
                        minLength: 1,
                        maxLength: 100,
                        description:
                          'The name of the resource related to the webhook notification event.',
                      }),
                    ),
                    resource_version: Type.Optional(
                      Type.String({
                        pattern: '^.*$',
                        minLength: 1,
                        maxLength: 50,
                        description: 'The version of the resource.',
                      }),
                    ),
                    event_type: Type.Optional(
                      Type.Literal('PAYMENT.CAPTURE.REFUNDED', {
                        description: 'The event that triggered the webhook event notification.',
                      }),
                    ),
                    summary: Type.Optional(
                      Type.String({
                        pattern: '^.*$',
                        minLength: 1,
                        maxLength: 500,
                        description: 'A summary description for the event notification.',
                      }),
                    ),
                    resource: Type.Optional(RefundSchema),
                    links: Type.Optional(
                      Type.Array(LinkDescription2Schema, {
                        minItems: 1,
                        maxItems: 10,
                        description: 'An array of request-related HATEOAS links.',
                      }),
                    ),
                  },
                  { description: 'Webhook event notification for capture refunded.' },
                ),
              ),
            ),
            examples: {
              capture_refunded: {
                summary: 'Capture refunded event',
                description: 'Webhook notification when a capture is refunded.',
                value: {
                  id: 'WH-3UE850097C805102A-18305212AB1299210',
                  event_version: '1.0',
                  create_time: '2022-10-27T22:34:27.088Z',
                  resource_type: 'refund',
                  resource_version: '2.0',
                  event_type: 'PAYMENT.CAPTURE.REFUNDED',
                  summary: 'A $ 5.0 USD capture payment was refunded',
                  resource: {
                    seller_payable_breakdown: {
                      total_refunded_amount: { value: '5.00', currency_code: 'USD' },
                      paypal_fee: { value: '0.00', currency_code: 'USD' },
                      gross_amount: { value: '5.00', currency_code: 'USD' },
                      net_amount: { value: '5.00', currency_code: 'USD' },
                    },
                    amount: { value: '5.00', currency_code: 'USD' },
                    update_time: '2022-10-27T15:34:22-07:00',
                    create_time: '2022-10-27T15:34:22-07:00',
                    invoice_id: '1666910062',
                    links: [
                      {
                        method: 'GET',
                        rel: 'self',
                        href: 'https://api-m.paypal.com/v2/payments/refunds/3NG36268BJ600681V',
                      },
                      {
                        method: 'GET',
                        rel: 'up',
                        href: 'https://api-m.paypal.com/v2/payments/captures/27C890397M291943E',
                      },
                    ],
                    id: '3NG36268BJ600681V',
                    note_to_payer: 'Defective product',
                    status: 'COMPLETED',
                  },
                  links: [
                    {
                      href: 'https://api-m.paypal.com/v1/notifications/webhooks-events/WH-3UE850097C805102A-18305212AB1299210',
                      rel: 'self',
                      method: 'GET',
                    },
                    {
                      href: 'https://api-m.paypal.com/v1/notifications/webhooks-events/WH-3UE850097C805102A-18305212AB1299210/resend',
                      rel: 'resend',
                      method: 'POST',
                    },
                  ],
                },
              },
            },
          },
        },
      },
      responses: {
        '204': {
          description:
            'Your server implementation should return this HTTP status code if the data was received successfully.',
        },
        '400': {
          description:
            'Your server should return this HTTP status code if the request is malformed.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  summary: 'Invalid webhook request.',
                  description: 'Request with malformed data.',
                  value: {
                    name: 'INVALID_REQUEST',
                    debug_id: 'b1d1f06c7246c',
                    message:
                      'Request is not well-formed, syntactically incorrect, or violates schema.',
                    details: [
                      {
                        field: '/event_type',
                        location: 'body',
                        issue: 'INVALID_PARAMETER_SYNTAX',
                        description:
                          'The value of a field does not conform to the expected format.',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '500': { $ref: '#/components/responses/500_error_response' },
      },
    },
  },
}
export const RefundCompletedCallback = {
  'refunds/{$request.path.refund_id}': {
    post: {
      summary: 'Refund completed notification',
      description: 'Notification sent when non referenced credit request have been processed.',
      operationId: 'refunds.completed.callback',
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object(
                  {
                    id: Type.Optional(
                      Type.String({
                        pattern: '^.*$',
                        minLength: 1,
                        maxLength: 255,
                        description: 'The ID of the webhook event notification.',
                      }),
                    ),
                    event_version: Type.Optional(
                      Type.String({
                        pattern: '^.*$',
                        minLength: 1,
                        maxLength: 50,
                        description: 'The version of the event.',
                      }),
                    ),
                    create_time: Type.Optional(DateTimeSchema),
                    resource_type: Type.Optional(
                      Type.String({
                        pattern: '^.*$',
                        minLength: 1,
                        maxLength: 100,
                        description:
                          'The name of the resource related to the webhook notification event.',
                      }),
                    ),
                    resource_version: Type.Optional(
                      Type.String({
                        pattern: '^.*$',
                        minLength: 1,
                        maxLength: 50,
                        description: 'The version of the resource.',
                      }),
                    ),
                    event_type: Type.Optional(
                      Type.Literal('PAYMENT.REFUND.COMPLETED', {
                        description: 'The event that triggered the webhook event notification.',
                      }),
                    ),
                    summary: Type.Optional(
                      Type.String({
                        pattern: '^.*$',
                        minLength: 1,
                        maxLength: 500,
                        description: 'A summary description for the event notification.',
                      }),
                    ),
                    resource: Type.Optional(RefundSchema),
                    links: Type.Optional(
                      Type.Array(LinkDescription2Schema, {
                        minItems: 1,
                        maxItems: 10,
                        description: 'An array of request-related HATEOAS links.',
                      }),
                    ),
                  },
                  { description: 'Webhook event notification for refund completed.' },
                ),
              ),
            ),
            examples: {
              refund_completed: {
                summary: 'Refund completed event',
                description:
                  'Webhook notification when non referenced credit request have been processed.',
                value: {
                  id: 'WH-COC11055RA711503B-4YM959094A144403T',
                  create_time: '2019-12-05T21:21:49.000Z',
                  event_type: 'PAYMENT.REFUND.COMPLETED',
                  resource_type: 'refund',
                  resource_version: '2.0',
                  summary: 'Non Referenced Credit Completed',
                  resource: {
                    id: '1JU08902781691411',
                    amount: { value: '10.99', currency_code: 'USD' },
                    status: 'COMPLETED',
                    note_to_payer: 'Defective product',
                    seller_payable_breakdown: {
                      gross_amount: { value: '10.99', currency_code: 'USD' },
                      paypal_fee: { value: '0', currency_code: 'USD' },
                      net_amount: { value: '10.99', currency_code: 'USD' },
                      total_refunded_amount: { value: '10.99', currency_code: 'USD' },
                    },
                    create_time: '2019-11-18T11:24:19Z',
                    update_time: '2018-11-18T11:24:19Z',
                    links: [
                      {
                        rel: 'self',
                        method: 'GET',
                        href: 'https://api.paypal.com/v2/payments/refunds/1JU08902781691411',
                      },
                    ],
                  },
                  links: [
                    {
                      href: 'https://api.paypal.com/v1/notifications/webhooks-events/WH-COC11055RA711503B-4YM959094A144403T',
                      rel: 'self',
                      method: 'GET',
                    },
                    {
                      href: 'https://api.paypal.com/v1/notifications/webhooks-events/WH-COC11055RA711503B-4YM959094A144403T/resend',
                      rel: 'resend',
                      method: 'POST',
                    },
                  ],
                  event_version: '1.0',
                },
              },
            },
          },
        },
      },
      responses: {
        '204': {
          description:
            'Your server implementation should return this HTTP status code if the data was received successfully.',
        },
        '400': {
          description:
            'Your server should return this HTTP status code if the request is malformed.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  summary: 'Invalid webhook request.',
                  description: 'Request with malformed data.',
                  value: {
                    name: 'INVALID_REQUEST',
                    debug_id: 'b1d1f06c7246c',
                    message:
                      'Request is not well-formed, syntactically incorrect, or violates schema.',
                    details: [
                      {
                        field: '/event_type',
                        location: 'body',
                        issue: 'INVALID_PARAMETER_SYNTAX',
                        description:
                          'The value of a field does not conform to the expected format.',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '500': { $ref: '#/components/responses/500_error_response' },
      },
    },
  },
}
export const VerificationVerifiedCallback = {
  'verifications/{$request.path.id}': {
    post: {
      summary: 'Payment verification verified notification',
      description: 'Notification sent when payment verification has been verified.',
      operationId: 'verifications.verified.callback',
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object(
                  {
                    context_id: Type.Optional(
                      Type.String({
                        pattern: '^.*$',
                        minLength: 1,
                        maxLength: 255,
                        description: 'The context ID for the payment verification.',
                      }),
                    ),
                    idempotent: Type.Optional(
                      Type.Boolean({ description: 'Indicates if the operation is idempotent.' }),
                    ),
                  },
                  { description: 'Webhook event notification for payment verification verified.' },
                ),
              ),
            ),
            examples: {
              verification_verified: {
                summary: 'Payment verification verified event',
                description: 'Webhook notification when payment verification has been verified.',
                value: {
                  context_id: '50K38686VU458603L',
                  payment: {
                    payment_id: '50K38686VU458603L',
                    status: 'COMPLETED',
                    intent: 'VERIFICATION',
                    payment_source: {
                      card: {
                        name: '**********',
                        expiry: '2029-02',
                        last_digits: '9107',
                        type: 'DEBIT',
                        bin_details: {
                          bin: '41252417',
                          issuing_bank: 'BPCE',
                          bin_country_code: 'FR',
                          products: [
                            'ELECTRONIC',
                            'GOLD',
                            'CONSUMER',
                            'NON_ELECTRONIC',
                            'CASH_WITHDRAWAL',
                          ],
                        },
                        available_networks: ['VISA'],
                        billing_address: {
                          address_line_1: '**********',
                          admin_area_2: '**********',
                          postal_code: '**********',
                          country_code: 'FR',
                        },
                      },
                    },
                    verification: {
                      verification_status: 'VERIFIED',
                      verification_id: '8P908649EK0538737',
                      network_transaction_reference: { id: '385195638562731', network: 'VISA' },
                    },
                    amount: { currency_code: 'EUR', value: '0.00' },
                    transaction_context: {},
                    links: [
                      {
                        href: 'https://api.paypal.com/v2/payments/payment/50K38686VU458603L',
                        rel: 'self',
                        method: 'GET',
                      },
                      {
                        href: 'https://api.paypal.com/v2/payments/verification/8P908649EK0538737',
                        rel: 'self',
                        method: 'GET',
                      },
                    ],
                  },
                  idempotent: false,
                },
              },
            },
          },
        },
      },
      responses: {
        '204': {
          description:
            'Your server implementation should return this HTTP status code if the data was received successfully.',
        },
        '400': {
          description:
            'Your server should return this HTTP status code if the request is malformed.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  summary: 'Invalid webhook request.',
                  description: 'Request with malformed data.',
                  value: {
                    name: 'INVALID_REQUEST',
                    debug_id: 'b1d1f06c7246c',
                    message:
                      'Request is not well-formed, syntactically incorrect, or violates schema.',
                    details: [
                      {
                        field: '/payment',
                        location: 'body',
                        issue: 'INVALID_PARAMETER_SYNTAX',
                        description:
                          'The value of a field does not conform to the expected format.',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '500': { $ref: '#/components/responses/500_error_response' },
      },
    },
  },
}
export const VerificationFailedCallback = {
  'verifications/{$request.path.id}/failed': {
    post: {
      summary: 'Payment verification failed notification',
      description: 'Notification sent when payment verification has failed.',
      operationId: 'verifications.failed.callback',
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object(
                  {
                    context_id: Type.Optional(
                      Type.String({
                        pattern: '^.*$',
                        minLength: 1,
                        maxLength: 255,
                        description: 'The context ID for the payment verification.',
                      }),
                    ),
                    idempotent: Type.Optional(
                      Type.Boolean({ description: 'Indicates if the operation is idempotent.' }),
                    ),
                  },
                  { description: 'Webhook event notification for payment verification failed.' },
                ),
              ),
            ),
            examples: {
              verification_failed: {
                summary: 'Payment verification failed event',
                description: 'Webhook notification when payment verification has failed.',
                value: {
                  context_id: '3DT72694M7836131K',
                  payment: {
                    payment_id: '3DT72694M7836131K',
                    status: 'COMPLETED',
                    intent: 'VERIFICATION',
                    payment_source: {
                      card: {
                        name: '**********',
                        expiry: '2029-02',
                        last_digits: '6514',
                        type: 'DEBIT',
                        bin_details: {
                          bin: '47666427',
                          issuing_bank: 'CAIXABANK SA',
                          bin_country_code: 'ES',
                          products: ['CONSUMER'],
                        },
                        available_networks: ['VISA'],
                        billing_address: {
                          address_line_1: '**********',
                          admin_area_2: '**********',
                          postal_code: '**********',
                          country_code: 'FR',
                        },
                      },
                    },
                    verification: {
                      verification_status: 'FAILED',
                      verification_id: '3Y969738N8657733W',
                    },
                    amount: { currency_code: 'EUR', value: '0.00' },
                    transaction_context: {},
                    links: [
                      {
                        href: 'https://api.paypal.com/v2/payments/payment/3DT72694M7836131K',
                        rel: 'self',
                        method: 'GET',
                      },
                      {
                        href: 'https://api.paypal.com/v2/payments/verification/3Y969738N8657733W',
                        rel: 'self',
                        method: 'GET',
                      },
                    ],
                  },
                  idempotent: false,
                },
              },
            },
          },
        },
      },
      responses: {
        '204': {
          description:
            'Your server implementation should return this HTTP status code if the data was received successfully.',
        },
        '400': {
          description:
            'Your server should return this HTTP status code if the request is malformed.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              examples: {
                invalid_request: {
                  summary: 'Invalid webhook request.',
                  description: 'Request with malformed data.',
                  value: {
                    name: 'INVALID_REQUEST',
                    debug_id: 'b1d1f06c7246c',
                    message:
                      'Request is not well-formed, syntactically incorrect, or violates schema.',
                    details: [
                      {
                        field: '/payment',
                        location: 'body',
                        issue: 'INVALID_PARAMETER_SYNTAX',
                        description:
                          'The value of a field does not conform to the expected format.',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '500': { $ref: '#/components/responses/500_error_response' },
      },
    },
  },
}
