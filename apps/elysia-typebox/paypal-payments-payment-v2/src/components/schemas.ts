import { t } from 'elysia'

export const StandardHeaderSchemaSchema = t.String({
  pattern: '^.*$',
  minLength: 1,
  maxLength: 16000,
  title: 'Schema Object for standard headers',
  description:
    'Standard headers are generally less restrictive in structure due to historical precedent across browsers, etc. This is a common schema for use in defining most standard headers.',
})

export const EmailAddressSchema = t.String({
  pattern:
    '^(?:[A-Za-z0-9!#$%&\'*+/=?^_`{|}~-]+(?:\\.[A-Za-z0-9!#$%&\'*+/=?^_`{|}~-]+)*|"(?:[\\x01-\\x08\\x0b\\x0c\\x0e-\\x1f\\x21\\x23-\\x5b\\x5d-\\x7f]|\\\\[\\x01-\\x09\\x0b\\x0c\\x0e-\\x7f])*")@(?:(?:[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?\\.)+[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?|\\[(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?|[A-Za-z0-9-]*[A-Za-z0-9]:(?:[\\x01-\\x08\\x0b\\x0c\\x0e-\\x1f\\x21-\\x5a\\x53-\\x7f]|\\\\[\\x01-\\x09\\x0b\\x0c\\x0e-\\x7f])+)\\])$',
  minLength: 3,
  maxLength: 254,
  description:
    'The internationalized email address.<blockquote><strong>Note:</strong> Up to 64 characters are allowed before and 255 characters are allowed after the <code>@</code> sign. However, the generally accepted maximum length for an email address is 254 characters. The pattern verifies that an unquoted <code>@</code> sign exists.</blockquote>',
})

export const CardBrandSchema = t.UnionEnum(
  [
    'VISA',
    'MASTERCARD',
    'DISCOVER',
    'AMEX',
    'SOLO',
    'JCB',
    'STAR',
    'DELTA',
    'SWITCH',
    'MAESTRO',
    'CB_NATIONALE',
    'CONFIGOGA',
    'CONFIDIS',
    'ELECTRON',
    'CETELEM',
    'CHINA_UNION_PAY',
    'DINERS',
    'ELO',
    'HIPER',
    'HIPERCARD',
    'RUPAY',
    'GE',
    'SYNCHRONY',
    'EFTPOS',
    'CARTE_BANCAIRE',
    'STAR_ACCESS',
    'PULSE',
    'NYCE',
    'ACCEL',
    'UNKNOWN',
  ],
  {
    title: 'card_brand',
    description: 'The card network or brand. Applies to credit, debit, gift, and payment cards.',
    default: undefined,
  },
)

export const EmailSchema = t.String({
  pattern:
    "^.*(?:[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+(?:\\.[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+)*|(?:[\\x01-\\x08\\x0b\\x0c\\x0e-\\x1f\\x21\\x23-\\x5b\\x5d-\\x7f]|\\[\\x01-\\x09\\x0b\\x0c\\x0e-\\x7f])*\")@(?:(?:[a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?\\.)+[a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?|\\[(?:(?:(2(5[0-5]|[0-4][0-9])|1[0-9][0-9]|[1-9]?[0-9]))\\.){3}(?:(2(5[0-5]|[0-4][0-9])|1[0-9][0-9]|[1-9]?[0-9])|[a-zA-Z0-9-]*[a-zA-Z0-9]:(?:[\\x01-\\x08\\x0b\\x0c\\x0e-\\x1f\\x21-\\x5a\\x53-\\x7f]|\\[\\x01-\\x09\\x0b\\x0c\\x0e-\\x7f])+)\\]).*$",
  minLength: 3,
  maxLength: 254,
  title: 'email',
  description:
    'The internationalized email address.<blockquote><strong>Note:</strong> Up to 64 characters are allowed before and 255 characters are allowed after the <code>@</code> sign. However, the generally accepted maximum length for an email address is 254 characters. The pattern verifies that an unquoted <code>@</code> sign exists.</blockquote>',
})

export const NetworkTransactionSchema = t.Object(
  {
    id: t.Optional(
      t.String({
        pattern: "^[a-zA-Z0-9-_@.:&+=*^'~#!$%()]+$",
        minLength: 9,
        maxLength: 36,
        description:
          'Transaction reference id returned by the scheme. For Visa and Amex, this is the "Tran id" field in response. For MasterCard, this is the "BankNet reference id" field in response. For Discover, this is the "NRID" field in response. The pattern we expect for this field from Visa/Amex/CB/Discover is numeric, Mastercard/BNPP is alphanumeric and Paysecure is alphanumeric with special character -.',
      }),
    ),
    date: t.Optional(
      t.String({
        pattern: '^[0-9]+$',
        minLength: 4,
        maxLength: 4,
        description:
          'The date that the transaction was authorized by the scheme. This field may not be returned for all networks. MasterCard refers to this field as "BankNet reference date". For some specific networks, such as MasterCard and Discover, this date field is mandatory when the `previous_network_transaction_reference_id` is passed.',
      }),
    ),
    network: t.Optional(t.Intersect([CardBrandSchema, t.Unknown()])),
    acquirer_reference_number: t.Optional(
      t.String({
        pattern: '^[a-zA-Z0-9]+$',
        minLength: 1,
        maxLength: 36,
        description:
          'Reference ID issued for the card transaction. This ID can be used to track the transaction across processors, card brands and issuing banks.',
      }),
    ),
  },
  {
    title: 'network_transaction',
    description: 'Reference values used by the card network to identify a transaction.',
  },
)

export const CurrencyCodeSchema = t.String({
  pattern: '^[\\S\\s]*$',
  minLength: 3,
  maxLength: 3,
  description:
    'The [three-character ISO-4217 currency code](/api/rest/reference/currency-codes/) that identifies the currency.',
})

export const MoneySchema = t.Object(
  {
    currency_code: CurrencyCodeSchema,
    value: t.String({
      pattern: '^((-?[0-9]+)|(-?([0-9]+)?[.][0-9]+))$',
      minLength: 0,
      maxLength: 32,
      description:
        'The value, which might be:<ul><li>An integer for currencies like `JPY` that are not typically fractional.</li><li>A decimal fraction for currencies like `TND` that are subdivided into thousandths.</li></ul>For the required number of decimal places for a currency code, see [Currency Codes](/api/rest/reference/currency-codes/).',
    }),
  },
  {
    title: 'Money',
    description:
      'The currency and amount for a financial transaction, such as a balance or payment due.',
  },
)

export const DateTimeSchema = t.String({
  pattern:
    '^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$',
  minLength: 20,
  maxLength: 64,
  description:
    'The date and time, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). Seconds are required while fractional seconds are optional.<blockquote><strong>Note:</strong> The regular expression provides guidance but does not reject all invalid dates.</blockquote>',
})

export const CountryCode2Schema = t.String({
  pattern: '^([A-Z]{2}|C2)$',
  minLength: 2,
  maxLength: 2,
  description:
    'The [two-character ISO 3166-1 code](/api/rest/reference/country-codes/) that identifies the country or region.<blockquote><strong>Note:</strong> The country code for Great Britain is <code>GB</code> and not <code>UK</code> as used in the top-level domain names for that country. Use the `C2` country code for China worldwide for comparable uncontrolled price (CUP) method, bank card, and cross-border transactions.</blockquote>',
})

export const Phone2Schema = t.Object(
  {
    country_code: t.String({
      pattern: '^[0-9]{1,3}?$',
      minLength: 1,
      maxLength: 3,
      title: 'country_calling_code',
      description:
        'The country calling code (CC), in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). The combined length of the CC and the national number must not be greater than 15 digits. The national number consists of a national destination code (NDC) and subscriber number (SN).',
    }),
    national_number: t.String({
      pattern: '^[0-9]{1,14}?$',
      minLength: 1,
      maxLength: 14,
      description:
        'The national number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). The combined length of the country calling code (CC) and the national number must not be greater than 15 digits. The national number consists of a national destination code (NDC) and subscriber number (SN).',
    }),
    extension_number: t.Optional(
      t.String({
        pattern: '^[0-9]{1,15}?$',
        minLength: 1,
        maxLength: 15,
        description: 'The extension number.',
      }),
    ),
  },
  {
    title: 'Phone',
    description:
      'The phone number in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en).',
  },
)

export const DiscountWithBreakdownSchema = t.Intersect([MoneySchema, t.Object({})], {
  title: 'discount_with_breakdown',
  description:
    'The discount amount and currency code. For list of supported currencies and decimal precision, see the PayPal REST APIs <a href="/docs/integration/direct/rest/currency-codes/">Currency Codes</a>.',
})

export const AmountBreakdownSchema = t.Object(
  {
    item_total: t.Optional(t.Intersect([MoneySchema, t.Unknown()])),
    shipping: t.Optional(t.Intersect([MoneySchema, t.Unknown()])),
    handling: t.Optional(t.Intersect([MoneySchema, t.Unknown()])),
    tax_total: t.Optional(t.Intersect([MoneySchema, t.Unknown()])),
    insurance: t.Optional(t.Intersect([MoneySchema, t.Unknown()])),
    shipping_discount: t.Optional(t.Intersect([MoneySchema, t.Unknown()])),
    discount: t.Optional(t.Intersect([DiscountWithBreakdownSchema, t.Unknown()])),
  },
  {
    title: 'amount_breakdown',
    description:
      'The breakdown of the amount. Breakdown provides details such as total item amount, total tax amount, shipping, handling, insurance, and discounts, if any.',
  },
)

export const AmountWithBreakdownSchema = t.Intersect(
  [MoneySchema, t.Object({ breakdown: t.Optional(AmountBreakdownSchema) })],
  {
    title: 'amount_with_breakdown',
    description:
      'The total order amount with an optional breakdown that provides details, such as the total item amount, total tax amount, shipping, handling, insurance, and discounts, if any.<br/>If you specify `amount.breakdown`, the amount equals `item_total` plus `tax_total` plus `shipping` plus `handling` plus `insurance` minus `shipping_discount` minus discount.<br/>The amount must be a positive number. For listed of supported currencies and decimal precision, see the PayPal REST APIs <a href="/docs/integration/direct/rest/currency-codes/">Currency Codes</a>.',
  },
)

export const AccountId2Schema = t.String({
  pattern: '^[2-9A-HJ-NP-Z]{13}$',
  minLength: 13,
  maxLength: 13,
  title: 'PayPal Account Identifier',
  description: 'The account identifier for a PayPal account.',
})

export const PayeeBaseSchema = t.Object(
  {
    email_address: t.Optional(t.Intersect([EmailSchema, t.Unknown()])),
    merchant_id: t.Optional(t.Intersect([AccountId2Schema, t.Unknown()])),
  },
  {
    title: 'payee_base',
    description:
      'The details for the merchant who receives the funds and fulfills the order. The merchant is also known as the payee.',
  },
)

export const PayeeSchema = t.Intersect([PayeeBaseSchema, t.Object({})], {
  title: 'payee',
  description:
    'The merchant who receives the funds and fulfills the order. The merchant is also known as the payee.',
})

export const LinkSchemaSchema = t.Object(
  {
    additionalItems: t.Optional(
      t.Object({}, { title: 'additional_items', description: 'Any additional items.' }),
    ),
    dependencies: t.Optional(
      t.Object({}, { title: 'Dependencies', description: 'The dependencies.' }),
    ),
    items: t.Optional(t.Object({}, { title: 'Items', description: 'An item.' })),
    definitions: t.Optional(t.Object({}, { title: 'Definitions', description: 'Definitions.' })),
    patternProperties: t.Optional(
      t.Object({}, { title: 'pattern_properties', description: 'The pattern properties.' }),
    ),
    properties: t.Optional(t.Object({}, { title: 'Properties', description: 'The properties.' })),
    allOf: t.Optional(
      t.Array(
        t.Object(
          {},
          {
            title: 'all_of_item',
            description: 'A sub-schema against which the data must validate.',
          },
        ),
        {
          minItems: 0,
          maxItems: 32767,
          title: 'all_of',
          description: 'An array of sub-schemas. The data must validate against all sub-schemas.',
        },
      ),
    ),
    anyOf: t.Optional(
      t.Array(
        t.Object(
          {},
          {
            title: 'any_of_item',
            description: 'A sub-schema against which the data must validate.',
          },
        ),
        {
          minItems: 0,
          maxItems: 32767,
          title: 'any_of',
          description:
            'An array of sub-schemas. The data must validate against one or more sub-schemas.',
        },
      ),
    ),
    oneOf: t.Optional(
      t.Array(
        t.Object(
          {},
          {
            title: 'one_of_item',
            description: 'A sub-schema against which the data must validate.',
          },
        ),
        {
          minItems: 0,
          maxItems: 32767,
          title: 'one_of',
          description: 'An array of sub-schemas. The data must validate against one sub-schema.',
        },
      ),
    ),
    not: t.Optional(t.Object({}, { title: 'Not', description: 'Not.' })),
    links: t.ReadonlyOptional(
      t.Array(t.Object({}, { title: 'link', description: 'A link.', readOnly: true }), {
        minItems: 0,
        maxItems: 32767,
        description: 'An array of links.',
        readOnly: true,
      }),
    ),
    fragmentResolution: t.Optional(
      t.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 2147483647,
        title: 'fragment_resolution',
        description: 'The fragment resolution.',
      }),
    ),
    media: t.Optional(
      t.Object(
        {
          type: t.Optional(
            t.String({
              pattern: '^[\\S\\s]*$',
              minLength: 0,
              maxLength: 2147483647,
              description:
                'The media type. See [Multipurpose Internet Mail Extensions (MIME) Part Two: Media Types](https://tools.ietf.org/html/rfc2046).',
            }),
          ),
          binaryEncoding: t.Optional(
            t.String({
              pattern: '^[\\S\\s]*$',
              minLength: 0,
              maxLength: 2147483647,
              title: 'binary_encoding',
              description:
                'The content-encoding scheme. See [Multipurpose Internet Mail Extensions (MIME) Part One: Format of Internet Message Bodies](https://tools.ietf.org/html/rfc2045).',
            }),
          ),
        },
        { title: 'Media', description: 'The media type and context-encoding scheme.' },
      ),
    ),
    pathStart: t.Optional(
      t.String({
        format: 'uri',
        minLength: 0,
        maxLength: 2147483647,
        title: 'path_start',
        description: "To apply this schema to the instances' URIs, start the URIs with this value.",
      }),
    ),
  },
  { title: 'Link Schema', description: 'The request data or link target.' },
)

export const LinkDescriptionSchema = t.Object(
  {
    href: t.String({
      pattern: '^[\\S\\s]*$',
      minLength: 0,
      maxLength: 2147483647,
      description:
        'The complete target URL. To make the related call, combine the method with this [URI Template-formatted](https://tools.ietf.org/html/rfc6570) link. For pre-processing, include the `$`, `(`, and `)` characters. The `href` is the key HATEOAS component that links a completed call with a subsequent call.',
    }),
    rel: t.String({
      pattern: '^[\\S\\s]*$',
      minLength: 0,
      maxLength: 2147483647,
      description:
        'The [link relation type](https://tools.ietf.org/html/rfc5988#section-4), which serves as an ID for a link that unambiguously describes the semantics of the link. See [Link Relations](https://www.iana.org/assignments/link-relations/link-relations.xhtml).',
    }),
    method: t.Optional(
      t.UnionEnum(['GET', 'POST', 'PUT', 'DELETE', 'HEAD', 'CONNECT', 'OPTIONS', 'PATCH'], {
        description: 'The HTTP method required to make the related call.',
        default: undefined,
      }),
    ),
    title: t.Optional(
      t.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 2147483647,
        description: 'The link title.',
      }),
    ),
    mediaType: t.Optional(
      t.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 2147483647,
        title: 'media_type',
        description:
          'The media type, as defined by [RFC 2046](https://www.ietf.org/rfc/rfc2046.txt). Describes the link target.',
      }),
    ),
    encType: t.Optional(
      t.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 2147483647,
        title: 'enc_type',
        description: 'The media type in which to submit the request data.',
        default: 'application/json',
      }),
    ),
    schema: t.Optional(t.Intersect([LinkSchemaSchema, t.Unknown()])),
    targetSchema: t.Optional(t.Intersect([LinkSchemaSchema, t.Unknown()])),
  },
  {
    title: 'Link Description',
    description:
      'The request-related [HATEOAS link](/api/rest/responses/#hateoas-links) information.',
  },
)

export const ErrorDetailsSchema = t.Object(
  {
    field: t.Optional(
      t.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 2147483647,
        description:
          "The field that caused the error. If this field is in the body, set this value to the field's JSON pointer value. Required for client-side errors.",
      }),
    ),
    value: t.Optional(
      t.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 2147483647,
        description: 'The value of the field that caused the error.',
      }),
    ),
    location: t.Optional(
      t.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 2147483647,
        description:
          'The location of the field that caused the error. Value is `body`, `path`, or `query`.',
        default: 'body',
      }),
    ),
    issue: t.String({
      pattern: '^[\\S\\s]*$',
      minLength: 0,
      maxLength: 2147483647,
      description: 'The unique, fine-grained application-level error code.',
    }),
    links: t.ReadonlyOptional(
      t.Array(t.Intersect([LinkDescriptionSchema, t.Unknown()]), {
        minItems: 1,
        maxItems: 4,
        description:
          'An array of request-related [HATEOAS links](/api/rest/responses/#hateoas-links) that are either relevant to the issue by providing additional information or offering potential resolutions.',
        readOnly: true,
      }),
    ),
    description: t.Optional(
      t.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 2147483647,
        description:
          'The human-readable description for an issue. The description can change over the lifetime of an API, so clients must not depend on this value.',
      }),
    ),
  },
  {
    title: 'Error Details',
    description: 'The error details. Required for client-side `4XX` errors.',
  },
)

export const ErrorSchema = t.Object(
  {
    name: t.String({
      pattern: '^[\\S\\s]*$',
      minLength: 0,
      maxLength: 2147483647,
      description: 'The human-readable, unique name of the error.',
    }),
    message: t.String({
      pattern: '^[\\S\\s]*$',
      minLength: 0,
      maxLength: 2147483647,
      description: 'The message that describes the error.',
    }),
    debug_id: t.String({
      pattern: '^[\\S\\s]*$',
      minLength: 0,
      maxLength: 2147483647,
      description: 'The PayPal internal ID. Used for correlation purposes.',
    }),
    details: t.Optional(
      t.Array(t.Intersect([ErrorDetailsSchema, t.Unknown()]), {
        minItems: 0,
        maxItems: 32767,
        description: 'An array of additional details about the error.',
      }),
    ),
    links: t.ReadonlyOptional(
      t.Array(t.Intersect([LinkDescriptionSchema, t.Unknown()]), {
        minItems: 0,
        maxItems: 32767,
        description:
          'An array of request-related [HATEOAS links](/api/rest/responses/#hateoas-links).',
        readOnly: true,
      }),
    ),
  },
  { title: 'Error', description: 'The error details.' },
)

export const AuthorizationStatusDetailsSchema = t.Object(
  {
    reason: t.Optional(
      t.UnionEnum(['PENDING_REVIEW', 'DECLINED_BY_RISK_FRAUD_FILTERS'], {
        title: 'Authorization Incomplete Reason',
        description: 'The reason why the authorized status is `PENDING`.',
        default: undefined,
      }),
    ),
  },
  {
    title: 'authorization_status_details',
    description: 'The details of the authorized payment status.',
  },
)

export const AuthorizationStatusSchema = t.Object(
  {
    status: t.ReadonlyOptional(
      t.UnionEnum(['CREATED', 'CAPTURED', 'DENIED', 'PARTIALLY_CAPTURED', 'VOIDED', 'PENDING'], {
        title: 'Authorization Status',
        description: 'The status for the authorized payment.',
        readOnly: true,
        default: undefined,
      }),
    ),
    status_details: t.Optional(t.Intersect([AuthorizationStatusDetailsSchema, t.Unknown()])),
  },
  {
    title: 'authorization_status',
    description: 'The status fields and status details for an authorized payment.',
  },
)

export const SellerProtectionSchema = t.Object(
  {
    status: t.ReadonlyOptional(
      t.UnionEnum(['ELIGIBLE', 'PARTIALLY_ELIGIBLE', 'NOT_ELIGIBLE'], {
        title: 'Seller Protection Status',
        description:
          'Indicates whether the transaction is eligible for seller protection. For information, see [PayPal Seller Protection for Merchants](https://www.paypal.com/us/webapps/mpp/security/seller-protection).',
        readOnly: true,
        default: undefined,
      }),
    ),
    dispute_categories: t.ReadonlyOptional(
      t.Array(
        t.UnionEnum(['ITEM_NOT_RECEIVED', 'UNAUTHORIZED_TRANSACTION'], {
          title: 'dispute_category',
          description: 'The condition that is covered for the transaction.',
          default: undefined,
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
    title: 'seller_protection',
    description:
      'The level of protection offered as defined by [PayPal Seller Protection for Merchants](https://www.paypal.com/us/webapps/mpp/security/seller-protection).',
  },
)

export const LinkSchema2Schema = t.Object(
  {
    additionalItems: t.Optional(
      t.Object({}, { title: 'additional_items', description: 'Any additional items.' }),
    ),
    dependencies: t.Optional(
      t.Object({}, { title: 'Dependencies', description: 'Any Dependencies.' }),
    ),
    items: t.Optional(t.Object({}, { title: 'Items', description: 'An item.' })),
    definitions: t.Optional(t.Object({}, { title: 'Definitions', description: 'Definitions.' })),
    patternProperties: t.Optional(
      t.Object({}, { title: 'pattern_properties', description: 'The pattern properties.' }),
    ),
    properties: t.Optional(t.Object({}, { title: 'Properties', description: 'Properties.' })),
    allOf: t.Optional(
      t.Array(
        t.Object(
          {},
          {
            title: 'all_of_item',
            description: 'A sub-schema against which the data must validate.',
          },
        ),
        {
          minItems: 0,
          maxItems: 32767,
          title: 'all_of',
          description: 'An array of sub-schemas. The data must validate against all sub-schemas.',
        },
      ),
    ),
    anyOf: t.Optional(
      t.Array(
        t.Object(
          {},
          {
            title: 'any_of_item',
            description: 'A sub-schema against which the data must validate.',
          },
        ),
        {
          minItems: 0,
          maxItems: 32767,
          title: 'any_of',
          description:
            'An array of sub-schemas. The data must validate against one or more sub-schemas.',
        },
      ),
    ),
    oneOf: t.Optional(
      t.Array(
        t.Object(
          {},
          {
            title: 'one_of_item',
            description: 'A sub-schema against which the data must validate.',
          },
        ),
        {
          minItems: 0,
          maxItems: 32767,
          title: 'one_of',
          description: 'An array of sub-schemas. The data must validate against one sub-schema.',
        },
      ),
    ),
    not: t.Optional(t.Object({}, { title: 'Not', description: 'Not.' })),
    links: t.ReadonlyOptional(
      t.Array(t.Object({}, { title: 'link', description: 'A link.', readOnly: true }), {
        minItems: 0,
        maxItems: 32767,
        description: 'An array of links.',
        readOnly: true,
      }),
    ),
    fragmentResolution: t.Optional(
      t.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 2147483647,
        title: 'fragment_resolution',
        description: 'The fragment resolution.',
      }),
    ),
    media: t.Optional(
      t.Object(
        {
          type: t.Optional(
            t.String({
              pattern: '^[\\S\\s]*$',
              minLength: 0,
              maxLength: 2147483647,
              description:
                'The media type. See [Multipurpose Internet Mail Extensions (MIME) Part Two: Media Types](https://tools.ietf.org/html/rfc2046).',
            }),
          ),
          binaryEncoding: t.Optional(
            t.String({
              pattern: '^[\\S\\s]*$',
              minLength: 0,
              maxLength: 2147483647,
              title: 'binary_encoding',
              description:
                'The content-encoding scheme. See [Multipurpose Internet Mail Extensions (MIME) Part One: Format of Internet Message Bodies](https://tools.ietf.org/html/rfc2045).',
            }),
          ),
        },
        { title: 'Media', description: 'The media type and context-encoding scheme.' },
      ),
    ),
    pathStart: t.Optional(
      t.String({
        format: 'uri',
        minLength: 0,
        maxLength: 2147483647,
        title: 'path_start',
        description: "To apply this schema to the instances' URIs, start the URIs with this value.",
      }),
    ),
  },
  { title: 'Link Schema', description: 'The request data or link target.' },
)

export const LinkDescription2Schema = t.Object(
  {
    href: t.String({
      pattern: '^[\\S\\s]*$',
      minLength: 0,
      maxLength: 2147483647,
      description:
        'The complete target URL. To make the related call, combine the method with this [URI Template-formatted](https://tools.ietf.org/html/rfc6570) link. For pre-processing, include the `$`, `(`, and `)` characters. The `href` is the key HATEOAS component that links a completed call with a subsequent call.',
    }),
    rel: t.String({
      pattern: '^[\\S\\s]*$',
      minLength: 0,
      maxLength: 2147483647,
      description:
        'The [link relation type](https://tools.ietf.org/html/rfc5988#section-4), which serves as an ID for a link that unambiguously describes the semantics of the link. See [Link Relations](https://www.iana.org/assignments/link-relations/link-relations.xhtml).',
    }),
    method: t.Optional(
      t.UnionEnum(['GET', 'POST', 'PUT', 'DELETE', 'HEAD', 'CONNECT', 'OPTIONS', 'PATCH'], {
        description: 'The HTTP method required to make the related call.',
        default: undefined,
      }),
    ),
    title: t.Optional(
      t.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 2147483647,
        description: 'The link title.',
      }),
    ),
    mediaType: t.Optional(
      t.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 2147483647,
        title: 'media_type',
        description:
          'The media type, as defined by [RFC 2046](https://www.ietf.org/rfc/rfc2046.txt). Describes the link target.',
      }),
    ),
    encType: t.Optional(
      t.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 2147483647,
        title: 'enc_type',
        description: 'The media type in which to submit the request data.',
        default: 'application/json',
      }),
    ),
    schema: t.Optional(t.Intersect([LinkSchema2Schema, t.Unknown()])),
    targetSchema: t.Optional(t.Intersect([LinkSchema2Schema, t.Unknown()])),
  },
  {
    title: 'Link Description',
    description:
      'The request-related [HATEOAS link](/api/rest/responses/#hateoas-links) information.',
  },
)

export const ActivityTimestampsSchema = t.Object(
  {
    create_time: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    update_time: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
  },
  {
    title: 'activity_timestamps',
    description:
      'The date and time stamps that are common to authorized payment, captured payment, and refund transactions.',
  },
)

export const AuthorizationSchema = t.Intersect(
  [
    AuthorizationStatusSchema,
    t.Object({
      id: t.ReadonlyOptional(
        t.String({
          pattern: '^[\\S\\s]*$',
          minLength: 0,
          maxLength: 2147483647,
          description: 'The PayPal-generated ID for the authorized payment.',
          readOnly: true,
        }),
      ),
      amount: t.Optional(t.Intersect([AmountWithBreakdownSchema, t.Unknown()])),
      invoice_id: t.ReadonlyOptional(
        t.String({
          pattern: '^[\\S\\s]*$',
          minLength: 0,
          maxLength: 2147483647,
          description:
            "The API caller-provided external invoice number for this order. Appears in both the payer's transaction history and the emails that the payer receives.",
          readOnly: true,
        }),
      ),
      custom_id: t.Optional(
        t.String({
          pattern: '^[\\S\\s]*$',
          minLength: 0,
          maxLength: 255,
          description:
            'The API caller-provided external ID. Used to reconcile API caller-initiated transactions with PayPal transactions. Appears in transaction and settlement reports.',
        }),
      ),
      network_transaction_reference: t.Optional(NetworkTransactionSchema),
      seller_protection: t.Optional(t.Intersect([SellerProtectionSchema, t.Unknown()])),
      expiration_time: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
      links: t.ReadonlyOptional(
        t.Array(t.Intersect([LinkDescription2Schema, t.Unknown()]), {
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
  { title: 'authorization', description: 'The authorized payment transaction.' },
)

export const RelatedIdsSchema = t.Object(
  {
    order_id: t.Optional(
      t.String({
        pattern: '^[A-Z0-9]+$',
        minLength: 1,
        maxLength: 20,
        description: 'Order ID related to the resource.',
      }),
    ),
    authorization_id: t.Optional(
      t.String({
        pattern: '^[A-Z0-9]+$',
        minLength: 1,
        maxLength: 20,
        description: 'Authorization ID related to the resource.',
      }),
    ),
    capture_id: t.Optional(
      t.String({
        pattern: '^[A-Z0-9]+$',
        minLength: 1,
        maxLength: 20,
        description: 'Capture ID related to the resource.',
      }),
    ),
  },
  { title: 'Related Identifiers', description: 'Identifiers related to a specific resource.' },
)

export const SupplementaryDataSchema = t.Object(
  { related_ids: t.Optional(t.Intersect([RelatedIdsSchema, t.Unknown()])) },
  { title: 'Payment Supplementary Data', description: 'The supplementary data.' },
)

export const Authorization2Schema = t.Intersect(
  [
    AuthorizationSchema,
    t.Object({
      supplementary_data: t.Optional(t.Intersect([SupplementaryDataSchema, t.Unknown()])),
      payee: t.Optional(t.Intersect([PayeeBaseSchema, t.Unknown()])),
    }),
  ],
  { title: 'Authorization', description: 'The authorized payment transaction.' },
)

export const SupplementaryPurchaseDataSchema = t.Object(
  {
    invoice_id: t.Optional(
      t.String({
        pattern: '^.{1,127}$',
        minLength: 1,
        maxLength: 127,
        description:
          "The API caller-provided external invoice number for this order. Appears in both the payer's transaction history and the emails that the payer receives.",
      }),
    ),
    note_to_payer: t.Optional(
      t.String({
        pattern: '^.{1,255}$',
        minLength: 1,
        maxLength: 255,
        description:
          "An informational note about this settlement. Appears in both the payer's transaction history and the emails that the payer receives.",
      }),
    ),
  },
  {
    title: 'Capture Identifier',
    description:
      'The capture identification-related fields. Includes the invoice ID, custom ID, note to payer, and soft descriptor.',
  },
)

export const PlatformFeeSchema = t.Object(
  {
    amount: t.Intersect([MoneySchema, t.Unknown()]),
    payee: t.Optional(t.Intersect([PayeeBaseSchema, t.Unknown()])),
  },
  {
    title: 'platform_fee',
    description:
      'The platform or partner fee, commission, or brokerage fee that is associated with the transaction. Not a separate or isolated transaction leg from the external perspective. The platform fee is limited in scope and is always associated with the original payment for the purchase unit.',
  },
)

export const DisbursementModeSchema = t.UnionEnum(['INSTANT', 'DELAYED'], {
  title: 'disbursement_mode',
  description: 'The funds that are held on behalf of the merchant.',
  default: 'INSTANT',
})

export const PaymentInstructionSchema = t.Object(
  {
    platform_fees: t.Optional(
      t.Array(t.Intersect([PlatformFeeSchema, t.Unknown()]), {
        minItems: 0,
        maxItems: 1,
        description:
          'An array of various fees, commissions, tips, or donations. This field is only applicable to merchants that been enabled for PayPal Complete Payments Platform for Marketplaces and Platforms capability.',
      }),
    ),
    disbursement_mode: t.Optional(t.Intersect([DisbursementModeSchema, t.Unknown()])),
    payee_pricing_tier_id: t.Optional(
      t.String({
        pattern: '^.*$',
        minLength: 1,
        maxLength: 20,
        description:
          "This field is only enabled for selected merchants/partners to use and provides the ability to trigger a specific pricing rate/plan for a payment transaction. The list of eligible 'payee_pricing_tier_id' would be provided to you by your Account Manager. Specifying values other than the one provided to you by your account manager would result in an error.",
      }),
    ),
    payee_receivable_fx_rate_id: t.Optional(
      t.String({
        pattern: '^.*$',
        minLength: 1,
        maxLength: 4000,
        description:
          'FX identifier generated returned by PayPal to be used for payment processing in order to honor FX rate (for eligible integrations) to be used when amount is settled/received into the payee account.',
      }),
    ),
  },
  {
    title: 'payment_instruction',
    description:
      'Any additional payment instructions to be consider during payment processing. This processing instruction is applicable for Capturing an order or Authorizing an Order.',
  },
)

export const CaptureRequestSchema = t.Intersect(
  [
    SupplementaryPurchaseDataSchema,
    t.Object({
      amount: t.Optional(t.Intersect([MoneySchema, t.Unknown()])),
      invoice_id: t.Optional(
        t.String({
          pattern: '^[\\S\\s]*$',
          minLength: 0,
          maxLength: 127,
          description:
            "The API caller-provided external invoice number for this order. Appears in both the payer's transaction history and the emails that the payer receives.",
        }),
      ),
      final_capture: t.Optional(
        t.Boolean({
          description:
            'Indicates whether you can make additional captures against the authorized payment. Set to `true` if you do not intend to capture additional payments against the authorization. Set to `false` if you intend to capture additional payments against the authorization.',
          default: false,
        }),
      ),
      payment_instruction: t.Optional(t.Intersect([PaymentInstructionSchema, t.Not(t.Unknown())])),
      note_to_payer: t.Optional(
        t.String({
          pattern: '^[\\S\\s]*$',
          minLength: 0,
          maxLength: 255,
          description:
            "An informational note about this settlement. Appears in both the payer's transaction history and the emails that the payer receives.",
        }),
      ),
      soft_descriptor: t.Optional(
        t.String({
          pattern: '^[\\S\\s]*$',
          minLength: 0,
          maxLength: 22,
          description: "The payment descriptor on the payer's account statement.",
        }),
      ),
    }),
  ],
  {
    title: 'Capture Request',
    description:
      'Captures either a portion or the full authorized amount of an authorized payment.',
  },
)

export const CaptureStatusDetailsSchema = t.Object(
  {
    reason: t.Optional(
      t.UnionEnum(
        [
          'BUYER_COMPLAINT',
          'CHARGEBACK',
          'ECHECK',
          'INTERNATIONAL_WITHDRAWAL',
          'OTHER',
          'PENDING_REVIEW',
          'RECEIVING_PREFERENCE_MANDATES_MANUAL_ACTION',
          'REFUNDED',
          'TRANSACTION_APPROVED_AWAITING_FUNDING',
          'UNILATERAL',
          'VERIFICATION_REQUIRED',
          'DECLINED_BY_RISK_FRAUD_FILTERS',
        ],
        {
          title: 'Capture Incomplete Reason',
          description: 'The reason why the captured payment status is `PENDING` or `DENIED`.',
          default: undefined,
        },
      ),
    ),
  },
  { title: 'capture_status_details', description: 'The details of the captured payment status.' },
)

export const CaptureStatusSchema = t.Object(
  {
    status: t.ReadonlyOptional(
      t.UnionEnum(
        ['COMPLETED', 'DECLINED', 'PARTIALLY_REFUNDED', 'PENDING', 'REFUNDED', 'FAILED'],
        {
          title: 'Capture Status',
          description: 'The status of the captured payment.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    status_details: t.Optional(t.Intersect([CaptureStatusDetailsSchema, t.Unknown()])),
  },
  { title: 'capture_status', description: 'The status and status details of a captured payment.' },
)

export const ExchangeRateSchema = t.Object(
  {
    source_currency: t.Optional(t.Intersect([CurrencyCodeSchema, t.Unknown()])),
    target_currency: t.Optional(t.Intersect([CurrencyCodeSchema, t.Unknown()])),
    value: t.Optional(
      t.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 2147483647,
        description:
          'The target currency amount. Equivalent to one unit of the source currency. Formatted as integer or decimal value with one to 15 digits to the right of the decimal point.',
      }),
    ),
  },
  {
    title: 'exchange_rate',
    description:
      'The exchange rate that determines the amount to convert from one currency to another currency.',
    readOnly: true,
  },
)

export const SellerReceivableBreakdownSchema = t.Object(
  {
    gross_amount: t.Intersect([MoneySchema, t.Unknown()]),
    paypal_fee: t.Optional(t.Intersect([MoneySchema, t.Unknown()])),
    paypal_fee_in_receivable_currency: t.Optional(t.Intersect([MoneySchema, t.Unknown()])),
    net_amount: t.Optional(t.Intersect([MoneySchema, t.Unknown()])),
    receivable_amount: t.Optional(t.Intersect([MoneySchema, t.Unknown()])),
    exchange_rate: t.Optional(t.Intersect([ExchangeRateSchema, t.Unknown()])),
    platform_fees: t.Optional(
      t.Array(t.Intersect([PlatformFeeSchema, t.Unknown()]), {
        minItems: 0,
        maxItems: 1,
        description:
          'An array of platform or partner fees, commissions, or brokerage fees that associated with the captured payment.',
      }),
    ),
  },
  {
    title: 'Seller Receivable Breakdown',
    description:
      'The detailed breakdown of the capture activity. This is not available for transactions that are in pending state.',
  },
)

export const ProcessorResponseSchema = t.Object(
  {
    avs_code: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'A',
          'B',
          'C',
          'D',
          'E',
          'F',
          'G',
          'I',
          'M',
          'N',
          'P',
          'R',
          'S',
          'U',
          'W',
          'X',
          'Y',
          'Z',
          'Null',
          '0',
          '1',
          '2',
          '3',
          '4',
        ],
        {
          description:
            'The address verification code for Visa, Discover, Mastercard, or American Express transactions.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    cvv_code: t.ReadonlyOptional(
      t.UnionEnum(['E', 'I', 'M', 'N', 'P', 'S', 'U', 'X', 'All others', '0', '1', '2', '3', '4'], {
        description:
          'The card verification value code for for Visa, Discover, Mastercard, or American Express.',
        readOnly: true,
        default: undefined,
      }),
    ),
    response_code: t.ReadonlyOptional(
      t.UnionEnum(
        [
          '0000',
          '00N7',
          '0100',
          '0390',
          '0500',
          '0580',
          '0800',
          '0880',
          '0890',
          '0960',
          '0R00',
          '1000',
          '10BR',
          '1300',
          '1310',
          '1312',
          '1317',
          '1320',
          '1330',
          '1335',
          '1340',
          '1350',
          '1352',
          '1360',
          '1370',
          '1380',
          '1382',
          '1384',
          '1390',
          '1393',
          '5100',
          '5110',
          '5120',
          '5130',
          '5135',
          '5140',
          '5150',
          '5160',
          '5170',
          '5180',
          '5190',
          '5200',
          '5210',
          '5400',
          '5500',
          '5650',
          '5700',
          '5710',
          '5800',
          '5900',
          '5910',
          '5920',
          '5930',
          '5950',
          '6300',
          '7600',
          '7700',
          '7710',
          '7800',
          '7900',
          '8000',
          '8010',
          '8020',
          '8030',
          '8100',
          '8110',
          '8220',
          '9100',
          '9500',
          '9510',
          '9520',
          '9530',
          '9540',
          '9600',
          'PCNR',
          'PCVV',
          'PP06',
          'PPRN',
          'PPAD',
          'PPAB',
          'PPAE',
          'PPAG',
          'PPAI',
          'PPAR',
          'PPAU',
          'PPAV',
          'PPAX',
          'PPBG',
          'PPC2',
          'PPCE',
          'PPCO',
          'PPCR',
          'PPCT',
          'PPCU',
          'PPD3',
          'PPDC',
          'PPDI',
          'PPDV',
          'PPDT',
          'PPEF',
          'PPEL',
          'PPER',
          'PPEX',
          'PPFE',
          'PPFI',
          'PPFR',
          'PPFV',
          'PPGR',
          'PPH1',
          'PPIF',
          'PPII',
          'PPIM',
          'PPIT',
          'PPLR',
          'PPLS',
          'PPMB',
          'PPMC',
          'PPMD',
          'PPNC',
          'PPNL',
          'PPNM',
          'PPNT',
          'PPPH',
          'PPPI',
          'PPPM',
          'PPQC',
          'PPRE',
          'PPRF',
          'PPRR',
          'PPS0',
          'PPS1',
          'PPS2',
          'PPS3',
          'PPS4',
          'PPS5',
          'PPS6',
          'PPSC',
          'PPSD',
          'PPSE',
          'PPTE',
          'PPTF',
          'PPTI',
          'PPTR',
          'PPTT',
          'PPTV',
          'PPUA',
          'PPUC',
          'PPUE',
          'PPUI',
          'PPUP',
          'PPUR',
          'PPVC',
          'PPVE',
          'PPVT',
        ],
        {
          description: 'Processor response code for the non-PayPal payment processor errors.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    payment_advice_code: t.ReadonlyOptional(
      t.UnionEnum(
        ['01', '02', '03', '04', '21', '22', '24', '25', '26', '27', '28', '29', '30', '40', '43'],
        {
          description:
            'The declined payment transactions might have payment advice codes. The card networks, like Visa and Mastercard, return payment advice codes.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
  },
  {
    title: 'processor_response',
    description:
      'The processor response information for payment requests, such as direct credit card transactions.',
  },
)

export const CaptureSchema = t.Intersect(
  [
    CaptureStatusSchema,
    t.Object({
      id: t.ReadonlyOptional(
        t.String({
          pattern: '^[\\S\\s]*$',
          minLength: 0,
          maxLength: 2147483647,
          description: 'The PayPal-generated ID for the captured payment.',
          readOnly: true,
        }),
      ),
      amount: t.Optional(t.Intersect([AmountWithBreakdownSchema, t.Unknown()])),
      invoice_id: t.ReadonlyOptional(
        t.String({
          pattern: '^[\\S\\s]*$',
          minLength: 0,
          maxLength: 2147483647,
          description:
            "The API caller-provided external invoice number for this order. Appears in both the payer's transaction history and the emails that the payer receives.",
          readOnly: true,
        }),
      ),
      custom_id: t.Optional(
        t.String({
          pattern: '^[\\S\\s]*$',
          minLength: 0,
          maxLength: 255,
          description:
            'The API caller-provided external ID. Used to reconcile API caller-initiated transactions with PayPal transactions. Appears in transaction and settlement reports.',
        }),
      ),
      network_transaction_reference: t.Optional(NetworkTransactionSchema),
      seller_protection: t.Optional(t.Intersect([SellerProtectionSchema, t.Unknown()])),
      final_capture: t.ReadonlyOptional(
        t.Boolean({
          description:
            'Indicates whether you can make additional captures against the authorized payment. Set to `true` if you do not intend to capture additional payments against the authorization. Set to `false` if you intend to capture additional payments against the authorization.',
          default: false,
          readOnly: true,
        }),
      ),
      seller_receivable_breakdown: t.Optional(
        t.Intersect([SellerReceivableBreakdownSchema, t.Unknown()]),
      ),
      disbursement_mode: t.Optional(DisbursementModeSchema),
      links: t.ReadonlyOptional(
        t.Array(t.Intersect([LinkDescription2Schema, t.Unknown()]), {
          minItems: 0,
          maxItems: 32767,
          description:
            'An array of related [HATEOAS links](/docs/api/reference/api-responses/#hateoas-links).',
          readOnly: true,
        }),
      ),
      processor_response: t.Optional(t.Intersect([ProcessorResponseSchema, t.Unknown()])),
    }),
    ActivityTimestampsSchema,
  ],
  { title: 'capture', description: 'A captured payment.' },
)

export const Capture2Schema = t.Intersect(
  [
    CaptureSchema,
    t.Object({
      supplementary_data: t.Optional(t.Intersect([SupplementaryDataSchema, t.Unknown()])),
      payee: t.Optional(t.Intersect([PayeeBaseSchema, t.Unknown()])),
    }),
  ],
  { title: 'Captured Payment', description: 'A captured payment.' },
)

export const ReauthorizeRequestSchema = t.Object(
  { amount: t.Optional(t.Intersect([MoneySchema, t.Unknown()])) },
  {
    title: 'Reauthorize Request',
    description:
      'Reauthorizes an authorized PayPal account payment, by ID. To ensure that funds are still available, reauthorize a payment after its initial three-day honor period expires. You can reauthorize a payment only once from days four to 29.<br/><br/>If 30 days have transpired since the date of the original authorization, you must create an authorized payment instead of reauthorizing the original authorized payment.<br/><br/>A reauthorized payment itself has a new honor period of three days.<br/><br/>You can reauthorize an authorized payment once. The allowed amount depends on context and geography, for example in US it is up to 115% of the original authorized amount, not to exceed an increase of $75 USD.<br/><br/>Supports only the `amount` request parameter.',
  },
)

export const PaymentInstruction2Schema = t.Object(
  {
    platform_fees: t.Optional(
      t.Array(t.Intersect([PlatformFeeSchema, t.Not(t.Unknown(), { title: 'platform_fee' })]), {
        minItems: 0,
        maxItems: 1,
        description:
          'Specifies the amount that the API caller will contribute to the refund being processed. The amount needs to be lower than platform_fees amount originally captured or the amount that is remaining if multiple refunds have been processed. This field is only applicable to merchants that have been enabled for PayPal Commerce Platform for Marketplaces and Platforms capability. Please speak to your account manager if you want to use this capability.',
      }),
    ),
  },
  {
    title: 'payment_instruction',
    description:
      'Any additional payments instructions during refund payment processing. This object is only applicable to merchants that have been enabled for PayPal Commerce Platform for Marketplaces and Platforms capability. Please speak to your account manager if you want to use this capability.',
  },
)

export const RefundRequestSchema = t.Object(
  {
    amount: t.Optional(t.Intersect([MoneySchema, t.Unknown()])),
    custom_id: t.Optional(
      t.String({
        pattern: '^.*$',
        minLength: 1,
        maxLength: 127,
        description:
          'The API caller-provided external ID. Used to reconcile API caller-initiated transactions with PayPal transactions. Appears in transaction and settlement reports. The pattern is defined by an external party and supports Unicode.',
      }),
    ),
    invoice_id: t.Optional(
      t.String({
        pattern: '^.*$',
        minLength: 1,
        maxLength: 127,
        description:
          'The API caller-provided external invoice ID for this order. The pattern is defined by an external party and supports Unicode.',
      }),
    ),
    note_to_payer: t.Optional(
      t.String({
        pattern: '^.*$',
        minLength: 1,
        maxLength: 255,
        description:
          "The reason for the refund. Appears in both the payer's transaction history and the emails that the payer receives. The pattern is defined by an external party and supports Unicode.",
      }),
    ),
    payment_instruction: t.Optional(t.Intersect([PaymentInstruction2Schema, t.Unknown()])),
  },
  {
    title: 'Refund Request',
    description:
      'Refunds a captured payment, by ID. For a full refund, include an empty request body. For a partial refund, include an <code>amount</code> object in the request body.',
  },
)

export const RefundStatusDetailsSchema = t.Object(
  {
    reason: t.Optional(
      t.Literal('ECHECK', {
        title: 'Refund Incomplete Reason',
        description: 'The reason why the refund has the `PENDING` or `FAILED` status.',
      }),
    ),
  },
  { title: 'refund_status_details', description: 'The details of the refund status.' },
)

export const RefundStatusSchema = t.Object(
  {
    status: t.ReadonlyOptional(
      t.UnionEnum(['CANCELLED', 'FAILED', 'PENDING', 'COMPLETED'], {
        title: 'Refund Status With Details',
        description: 'The status of the refund.',
        readOnly: true,
        default: undefined,
      }),
    ),
    status_details: t.Optional(t.Intersect([RefundStatusDetailsSchema, t.Unknown()])),
  },
  { title: 'refund_status', description: 'The refund status with details.' },
)

export const NetAmountBreakdownItemSchema = t.Object(
  {
    payable_amount: t.Optional(t.Intersect([MoneySchema, t.Unknown()])),
    converted_amount: t.Optional(t.Intersect([MoneySchema, t.Unknown()])),
    exchange_rate: t.Optional(t.Intersect([ExchangeRateSchema, t.Unknown()])),
  },
  {
    title: 'net_amount_breakdown',
    description:
      'The net amount. Returned when the currency of the refund is different from the currency of the PayPal account where the merchant holds their funds.',
  },
)

export const RefundSchema = t.Intersect(
  [
    RefundStatusSchema,
    t.Object(
      {
        id: t.ReadonlyOptional(
          t.String({
            pattern: '^[\\S\\s]*$',
            minLength: 0,
            maxLength: 2147483647,
            description: 'The PayPal-generated ID for the refund.',
            readOnly: true,
          }),
        ),
        amount: t.Optional(t.Intersect([MoneySchema, t.Unknown()])),
        invoice_id: t.ReadonlyOptional(
          t.String({
            pattern: '^[\\S\\s]*$',
            minLength: 0,
            maxLength: 2147483647,
            description:
              "The API caller-provided external invoice number for this order. Appears in both the payer's transaction history and the emails that the payer receives.",
            readOnly: true,
          }),
        ),
        custom_id: t.Optional(
          t.String({
            pattern: '^[A-Za-z0-9-_.,]*$',
            minLength: 1,
            maxLength: 255,
            description:
              'The API caller-provided external ID. Used to reconcile API caller-initiated transactions with PayPal transactions. Appears in transaction and settlement reports.',
          }),
        ),
        acquirer_reference_number: t.Optional(
          t.String({
            pattern: '^[a-zA-Z0-9]+$',
            minLength: 1,
            maxLength: 36,
            description:
              'Reference ID issued for the card transaction. This ID can be used to track the transaction across processors, card brands and issuing banks.',
          }),
        ),
        note_to_payer: t.ReadonlyOptional(
          t.String({
            pattern: '^[\\S\\s]*$',
            minLength: 0,
            maxLength: 2147483647,
            description:
              "The reason for the refund. Appears in both the payer's transaction history and the emails that the payer receives.",
            readOnly: true,
          }),
        ),
        seller_payable_breakdown: t.ReadonlyOptional(
          t.Object(
            {
              gross_amount: t.Optional(t.Intersect([MoneySchema, t.Unknown()])),
              paypal_fee: t.Optional(t.Intersect([MoneySchema, t.Unknown()])),
              paypal_fee_in_receivable_currency: t.Optional(
                t.Intersect([MoneySchema, t.Unknown()]),
              ),
              net_amount: t.Optional(t.Intersect([MoneySchema, t.Unknown()])),
              net_amount_in_receivable_currency: t.Optional(
                t.Intersect([MoneySchema, t.Unknown()]),
              ),
              platform_fees: t.Optional(
                t.Array(t.Intersect([PlatformFeeSchema, t.Unknown()]), {
                  minItems: 0,
                  maxItems: 1,
                  description:
                    'An array of platform or partner fees, commissions, or brokerage fees for the refund.',
                }),
              ),
              net_amount_breakdown: t.ReadonlyOptional(
                t.Array(t.Intersect([NetAmountBreakdownItemSchema, t.Unknown()]), {
                  minItems: 0,
                  maxItems: 32767,
                  description:
                    'An array of breakdown values for the net amount. Returned when the currency of the refund is different from the currency of the PayPal account where the payee holds their funds.',
                  readOnly: true,
                }),
              ),
              total_refunded_amount: t.Optional(t.Intersect([MoneySchema, t.Unknown()])),
            },
            {
              title: 'Seller Payable Breakdown',
              description: 'The breakdown of the refund.',
              readOnly: true,
            },
          ),
        ),
        payer: t.Optional(t.Intersect([PayeeBaseSchema, t.Unknown()])),
        links: t.ReadonlyOptional(
          t.Array(t.Intersect([LinkDescription2Schema, t.Unknown()]), {
            minItems: 0,
            maxItems: 32767,
            description:
              'An array of related [HATEOAS links](/docs/api/reference/api-responses/#hateoas-links).',
            readOnly: true,
          }),
        ),
      },
      {
        title: 'Refund Properties',
        description:
          'The detailed properties of the refund transaction, including identifiers, amounts, breakdowns, and associated metadata.',
      },
    ),
    ActivityTimestampsSchema,
  ],
  { title: 'refund', description: 'The refund information.' },
)

export const GuidSchema = t.String({
  pattern: '^[A-Za-z0-9-{}(),]*$',
  minLength: 1,
  maxLength: 68,
  title: 'GUID',
  description: 'A Globally Unique Identifier (GUID) value.',
})

export const FindEligibleMethodsRequestCustomerChannelSchema = t.Object(
  {
    browser_type: t.Optional(
      t.String({
        pattern: '^[0-9a-zA-Z_,. -]+$',
        minLength: 1,
        maxLength: 30,
        description: 'The browser used by the customer. Example: Safari, Chrome, etc.',
      }),
    ),
    client_os: t.Optional(
      t.String({
        pattern: '^[0-9a-zA-Z_,. -]+$',
        minLength: 1,
        maxLength: 30,
        description:
          'The operating system on the device used by the customer. Example: iOS 16.5, Android 30, etc.',
      }),
    ),
    device_type: t.Optional(
      t.String({
        pattern: '^[0-9a-zA-Z_,. -]+$',
        minLength: 1,
        maxLength: 30,
        description:
          'The type of device used by the customer. Example: Mobile, Desktop, Tablet, etc.',
      }),
    ),
  },
  { title: 'Customer Channel', description: 'Channel through which the request is being posted.' },
)

export const FindEligibleMethodsRequestCustomerSchema = t.Object(
  {
    country_code: t.Optional(t.Intersect([CountryCode2Schema, t.Unknown()])),
    channel: t.Optional(
      t.Intersect([FindEligibleMethodsRequestCustomerChannelSchema, t.Unknown()]),
    ),
    id: t.Optional(
      t.String({
        pattern: '^[0-9a-zA-Z_-]+$',
        minLength: 1,
        maxLength: 36,
        description: "The unique ID for a customer in merchant's or partner's system of records.",
      }),
    ),
    email: t.Optional(EmailAddressSchema),
    phone: t.Optional(t.Intersect([Phone2Schema, t.Not(t.Unknown())])),
  },
  {
    title: 'Customer',
    description: 'Customer who is making a purchase from the merchant/partner.',
  },
)

export const EligibilityPurchaseUnitRequestSchema = t.Object(
  { amount: t.Optional(AmountWithBreakdownSchema), payee: t.Optional(PayeeSchema) },
  {
    title: 'eligibility_purchase_unit_request',
    description: 'Purchase unit for payment eligibility.',
  },
)

export const PaymentMethodSchema = t.UnionEnum(
  ['PAYPAL', 'VENMO', 'PAYPAL_CREDIT', 'PAYPAL_PAY_LATER'],
  { title: 'payment_method', description: 'Set of unique payment methods.', default: undefined },
)

export const FindEligibleMethodsRequestPreferencesSchema = t.Object(
  {
    payment_flow: t.Optional(
      t.UnionEnum(
        ['ONE_TIME_PAYMENT', 'RECURRING_PAYMENT', 'VAULT_WITH_PAYMENT', 'VAULT_WITHOUT_PAYMENT'],
        {
          title: 'Payment Flow',
          description:
            'This field specifies the payment flow, expected to provide a hint about which payment action the customer is intending to perform.',
          default: undefined,
        },
      ),
    ),
    include_account_details: t.Optional(
      t.Boolean({
        description:
          'If this value is set to true, response will include confirmation if the customer has PayPal and/or Venmo accounts if they are eligible payment methods. Value defaults to false.',
        default: 'false',
      }),
    ),
    include_vault_tokens: t.Optional(
      t.Boolean({
        description:
          'If this value is set to true, response will include vaulted token information if the eligible funding source has any instrument vaulted for the customer. Value defaults to false.',
        default: 'false',
      }),
    ),
    payment_source_constraint: t.Optional(
      t.Object(
        {
          constraint_type: t.UnionEnum(['INCLUDE', 'EXCLUDE'], {
            description:
              'Constraint type defines whether given payment sources needs to be included or excluded.',
            default: undefined,
          }),
          payment_sources: t.Array(PaymentMethodSchema, {
            minItems: 1,
            maxItems: 75,
            description:
              'Set of unique payment methods that will be included/excluded for eligibility assessment.',
          }),
        },
        {
          title: 'Payment Source Constraint',
          description:
            'Payment source constraint defines the payment methods that needs to be included/excluded for eligibility assessment. If not passed, all payment methods will be assessed for eligibility.',
        },
      ),
    ),
  },
  { title: 'Preferences', description: 'Preferences of merchant/partner consuming the API.' },
)

export const FindEligibleMethodsRequestSchema = t.Object(
  {
    customer: t.Optional(FindEligibleMethodsRequestCustomerSchema),
    purchase_units: t.Optional(
      t.Array(EligibilityPurchaseUnitRequestSchema, {
        minItems: 1,
        maxItems: 10,
        description: 'Array of purchase units.',
      }),
    ),
    preferences: t.Optional(FindEligibleMethodsRequestPreferencesSchema),
  },
  {
    title: 'Find Eligible Payment Methods Request',
    description: 'Request to get list of eligible payment methods.',
  },
)

export const CreditProductButtonCodeSchema = t.UnionEnum(
  ['CREDIT', 'PAYLATER', 'PAY_IN_3', 'PAY_IN_4'],
  {
    title: 'Credit Button Eligibility Button Code',
    description:
      'The button code corresponding to a particular product or set of products. The values followed are defined by the SDK team.',
    default: undefined,
  },
)

export const PaymentMethodCommonSchema = t.Object(
  {
    can_be_vaulted: t.Optional(
      t.Boolean({
        description:
          'Indicates if the payment method can be vaulted or not. A true value indicates the payment method can be vaulted using our vaults product. If false, vaulting is not currently supported for this payment method.',
        default: 'false',
      }),
    ),
    country_code: t.Optional(t.Intersect([CountryCode2Schema, t.Unknown()])),
    product_code: t.Optional(t.Intersect([CreditProductButtonCodeSchema, t.Unknown()])),
  },
  {
    title: 'Common response fields',
    description: 'Common response fields for all payment methods.',
  },
)

export const PaymentMethodEligibleInPaypalNetworkSchema = t.Boolean({
  title: 'PayPal services member indicator',
  description:
    'Flag that indicates if the customer is in the PayPal network. This value will be included in the response if the include_account_details flag is set to "true" in the API request.',
})

export const PaypalSchema = t.Intersect(
  [
    PaymentMethodCommonSchema,
    t.Object({
      eligible_in_paypal_network: t.Optional(PaymentMethodEligibleInPaypalNetworkSchema),
      recommended: t.Optional(
        t.Boolean({
          description:
            'Indicates if the payment method is recommended or not. A true value indicates the customer is payment ready and this payment method may be presented upfront.',
          default: 'false',
        }),
      ),
      recommended_priority: t.Optional(
        t.Integer({
          minimum: 1,
          maximum: 3,
          description:
            'This value is included in the response when recommended is true for a payment method. It indicates the priority of recommendation for payment readiness of eligible payment methods with lowest number taking the highest precedence.',
        }),
      ),
    }),
  ],
  { title: 'Response for PayPal', description: 'Response for PayPal.' },
)

export const VenmoSchema = t.Intersect(
  [
    PaymentMethodCommonSchema,
    t.Object({
      eligible_in_paypal_network: t.Optional(PaymentMethodEligibleInPaypalNetworkSchema),
      recommended: t.Optional(
        t.Boolean({
          description:
            'Indicates if the payment method is recommended or not. A true value indicates the customer is payment ready and this payment method may be presented upfront.',
          default: 'false',
        }),
      ),
      recommended_priority: t.Optional(
        t.Integer({
          minimum: 1,
          maximum: 3,
          description:
            'This value is included in the response when recommended is true for a payment method. It indicates the priority of recommendation for payment readiness of eligible payment methods with lowest number taking the highest precedence.',
        }),
      ),
    }),
  ],
  { title: 'Response for Venmo', description: 'Response for Venmo.' },
)

export const PaymentMethodsSchema = t.Object(
  {
    paypal: t.Optional(t.Intersect([PaypalSchema, t.Unknown()])),
    venmo: t.Optional(t.Intersect([VenmoSchema, t.Unknown()])),
    paypal_credit: t.Optional(t.Intersect([PaymentMethodCommonSchema, t.Unknown()])),
    paypal_pay_later: t.Optional(t.Intersect([PaymentMethodCommonSchema, t.Unknown()])),
  },
  { title: 'Payment Methods', description: 'List of payment methods.' },
)

export const PayerBaseSchema = t.Object(
  {
    email_address: t.Optional(t.Intersect([EmailSchema, t.Unknown()])),
    payer_id: t.Optional(t.Intersect([AccountId2Schema, t.Unknown()])),
  },
  {
    title: 'payer_base',
    description:
      'The customer who approves and pays for the order. The customer is also known as the payer.',
  },
)

export const VenmoPaymentTokenInfoSchema = t.Object(
  {
    user_name: t.Optional(
      t.String({
        pattern: '^[-a-zA-Z0-9_]*$',
        minLength: 1,
        maxLength: 50,
        description: 'The Venmo username, as chosen by the user.',
      }),
    ),
  },
  { title: 'venmo_payment_token', description: 'Payment Token info for Venmo payment source.' },
)

export const PaymentTokenSchema = t.Object(
  {
    id: t.Optional(
      t.String({
        pattern: '^[0-9a-zA-Z_-]+$',
        minLength: 7,
        maxLength: 36,
        title: 'id',
        description: 'The PayPal-generated ID for the vault token.',
      }),
    ),
    payment_source: t.Optional(
      t.Object(
        {
          paypal: t.Optional(t.Intersect([PayerBaseSchema, t.Not(t.Unknown())])),
          venmo: t.Optional(VenmoPaymentTokenInfoSchema),
        },
        {
          title: 'The vaulted payment method details',
          description: 'The vaulted payment method details.',
        },
      ),
    ),
    links: t.ReadonlyOptional(
      t.Array(LinkDescriptionSchema, {
        minItems: 1,
        maxItems: 32,
        description: 'An array of related [HATEOAS links](/api/rest/responses/#hateoas).',
        readOnly: true,
      }),
    ),
  },
  { title: 'payment_token', description: 'Vaulted instrument for a payment-method.' },
)

export const FindEligibleMethodsResponseSchema = t.Object(
  {
    eligible_methods: t.Optional(t.Intersect([PaymentMethodsSchema, t.Unknown()])),
    payment_tokens: t.Optional(
      t.Array(t.Intersect([PaymentTokenSchema, t.Unknown()]), {
        minItems: 1,
        maxItems: 64,
        description:
          'Payment tokens for vaulted instruments, if available. This object will be included only if include_vault_tokens is set to true in the request.',
      }),
    ),
  },
  {
    title: 'paypal_response',
    description: 'Eligible payment methods along with applicable vault tokens, if requested.',
  },
)
