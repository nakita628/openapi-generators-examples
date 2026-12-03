import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const StandardHeaderSchemaSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(16000)),
    v.description(
      'Standard headers are generally less restrictive in structure due to historical precedent across browsers, etc. This is a common schema for use in defining most standard headers.',
    ),
  ),
  v.metadata({ ref: 'standard_header_schema' }),
)

export type StandardHeaderSchema = v.InferOutput<typeof StandardHeaderSchemaSchema>

export const EmailAddressSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:[A-Za-z0-9!#$%&'*+\/=?^_`{|}~-]+(?:\.[A-Za-z0-9!#$%&'*+\/=?^_`{|}~-]+)*|"(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21\x23-\x5b\x5d-\x7f]|\\[\x01-\x09\x0b\x0c\x0e-\x7f])*")@(?:(?:[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?\.)+[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?|\[(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?|[A-Za-z0-9-]*[A-Za-z0-9]:(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21-\x5a\x53-\x7f]|\\[\x01-\x09\x0b\x0c\x0e-\x7f])+)\])$/,
      ),
      v.minCodePoints(3),
      v.maxCodePoints(254),
    ),
    v.description(
      'The internationalized email address.<blockquote><strong>Note:</strong> Up to 64 characters are allowed before and 255 characters are allowed after the <code>@</code> sign. However, the generally accepted maximum length for an email address is 254 characters. The pattern verifies that an unquoted <code>@</code> sign exists.</blockquote>',
    ),
  ),
  v.metadata({ ref: 'email_address' }),
)

export type EmailAddress = v.InferOutput<typeof EmailAddressSchema>

export const CardBrandSchema = v.pipe(
  v.pipe(
    v.picklist([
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
    ]),
    v.description('The card network or brand. Applies to credit, debit, gift, and payment cards.'),
  ),
  v.metadata({ ref: 'card_brand' }),
)

export type CardBrand = v.InferOutput<typeof CardBrandSchema>

export const EmailSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^.*(?:[a-zA-Z0-9!#$%&'*+\/=?^_`{|}~-]+(?:\.[a-zA-Z0-9!#$%&'*+\/=?^_`{|}~-]+)*|(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21\x23-\x5b\x5d-\x7f]|\[\x01-\x09\x0b\x0c\x0e-\x7f])*")@(?:(?:[a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?\.)+[a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?|\[(?:(?:(2(5[0-5]|[0-4][0-9])|1[0-9][0-9]|[1-9]?[0-9]))\.){3}(?:(2(5[0-5]|[0-4][0-9])|1[0-9][0-9]|[1-9]?[0-9])|[a-zA-Z0-9-]*[a-zA-Z0-9]:(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21-\x5a\x53-\x7f]|\[\x01-\x09\x0b\x0c\x0e-\x7f])+)\]).*$/,
      ),
      v.minCodePoints(3),
      v.maxCodePoints(254),
    ),
    v.description(
      'The internationalized email address.<blockquote><strong>Note:</strong> Up to 64 characters are allowed before and 255 characters are allowed after the <code>@</code> sign. However, the generally accepted maximum length for an email address is 254 characters. The pattern verifies that an unquoted <code>@</code> sign exists.</blockquote>',
    ),
  ),
  v.metadata({ ref: 'email' }),
)

export type Email = v.InferOutput<typeof EmailSchema>

export const NetworkTransactionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9-_@.:&+=*^'~#!$%()]+$/),
            v.minCodePoints(9),
            v.maxCodePoints(36),
          ),
          v.description(
            'Transaction reference id returned by the scheme. For Visa and Amex, this is the "Tran id" field in response. For MasterCard, this is the "BankNet reference id" field in response. For Discover, this is the "NRID" field in response. The pattern we expect for this field from Visa/Amex/CB/Discover is numeric, Mastercard/BNPP is alphanumeric and Paysecure is alphanumeric with special character -.',
          ),
        ),
        date: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-9]+$/), v.codePoints(4)),
          v.description(
            'The date that the transaction was authorized by the scheme. This field may not be returned for all networks. MasterCard refers to this field as "BankNet reference date". For some specific networks, such as MasterCard and Discover, this date field is mandatory when the `previous_network_transaction_reference_id` is passed.',
          ),
        ),
        network: v.intersect([
          CardBrandSchema,
          v.pipe(
            v.any(),
            v.description('Name of the card network through which the transaction was routed.'),
          ),
        ]),
        acquirer_reference_number: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]+$/), v.minCodePoints(1), v.maxCodePoints(36)),
          v.description(
            'Reference ID issued for the card transaction. This ID can be used to track the transaction across processors, card brands and issuing banks.',
          ),
        ),
      }),
    ),
    v.description('Reference values used by the card network to identify a transaction.'),
  ),
  v.metadata({ ref: 'network_transaction' }),
)

export type NetworkTransaction = v.InferOutput<typeof NetworkTransactionSchema>

export const CurrencyCodeSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.codePoints(3)),
    v.description(
      'The [three-character ISO-4217 currency code](/api/rest/reference/currency-codes/) that identifies the currency.',
    ),
  ),
  v.metadata({ ref: 'currency_code' }),
)

export type CurrencyCode = v.InferOutput<typeof CurrencyCodeSchema>

export const MoneySchema = v.pipe(
  v.pipe(
    v.object({
      currency_code: CurrencyCodeSchema,
      value: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^((-?[0-9]+)|(-?([0-9]+)?[.][0-9]+))$/),
          v.minCodePoints(0),
          v.maxCodePoints(32),
        ),
        v.description(
          'The value, which might be:<ul><li>An integer for currencies like `JPY` that are not typically fractional.</li><li>A decimal fraction for currencies like `TND` that are subdivided into thousandths.</li></ul>For the required number of decimal places for a currency code, see [Currency Codes](/api/rest/reference/currency-codes/).',
        ),
      ),
    }),
    v.description(
      'The currency and amount for a financial transaction, such as a balance or payment due.',
    ),
  ),
  v.metadata({ ref: 'money' }),
)

export type Money = v.InferOutput<typeof MoneySchema>

export const DateTimeSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
      ),
      v.minCodePoints(20),
      v.maxCodePoints(64),
    ),
    v.description(
      'The date and time, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). Seconds are required while fractional seconds are optional.<blockquote><strong>Note:</strong> The regular expression provides guidance but does not reject all invalid dates.</blockquote>',
    ),
  ),
  v.metadata({ ref: 'date_time' }),
)

export type DateTime = v.InferOutput<typeof DateTimeSchema>

export const CountryCode2Schema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^([A-Z]{2}|C2)$/), v.codePoints(2)),
    v.description(
      'The [two-character ISO 3166-1 code](/api/rest/reference/country-codes/) that identifies the country or region.<blockquote><strong>Note:</strong> The country code for Great Britain is <code>GB</code> and not <code>UK</code> as used in the top-level domain names for that country. Use the `C2` country code for China worldwide for comparable uncontrolled price (CUP) method, bank card, and cross-border transactions.</blockquote>',
    ),
  ),
  v.metadata({ ref: 'country_code-2' }),
)

export type CountryCode2 = v.InferOutput<typeof CountryCode2Schema>

export const Phone2Schema = v.pipe(
  v.pipe(
    v.object({
      country_code: v.pipe(
        v.pipe(v.string(), v.regex(/^[0-9]{1,3}?$/), v.minCodePoints(1), v.maxCodePoints(3)),
        v.description(
          'The country calling code (CC), in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). The combined length of the CC and the national number must not be greater than 15 digits. The national number consists of a national destination code (NDC) and subscriber number (SN).',
        ),
      ),
      national_number: v.pipe(
        v.pipe(v.string(), v.regex(/^[0-9]{1,14}?$/), v.minCodePoints(1), v.maxCodePoints(14)),
        v.description(
          'The national number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). The combined length of the country calling code (CC) and the national number must not be greater than 15 digits. The national number consists of a national destination code (NDC) and subscriber number (SN).',
        ),
      ),
      extension_number: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[0-9]{1,15}?$/), v.minCodePoints(1), v.maxCodePoints(15)),
          v.description('The extension number.'),
        ),
      ),
    }),
    v.description(
      'The phone number in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en).',
    ),
  ),
  v.metadata({ ref: 'phone-2' }),
)

export type Phone2 = v.InferOutput<typeof Phone2Schema>

export const DiscountWithBreakdownSchema = v.pipe(
  v.pipe(
    v.intersect([MoneySchema, v.object({})]),
    v.description(
      'The discount amount and currency code. For list of supported currencies and decimal precision, see the PayPal REST APIs <a href="/docs/integration/direct/rest/currency-codes/">Currency Codes</a>.',
    ),
  ),
  v.metadata({ ref: 'discount_with_breakdown' }),
)

export type DiscountWithBreakdown = v.InferOutput<typeof DiscountWithBreakdownSchema>

export const AmountBreakdownSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        item_total: v.intersect([
          MoneySchema,
          v.pipe(
            v.any(),
            v.description(
              'The subtotal for all items. Required if the request includes `purchase_units[].items[].unit_amount`. Must equal the sum of `(items[].unit_amount * items[].quantity)` for all items. <code>item_total.value</code> can not be a negative number.',
            ),
          ),
        ]),
        shipping: v.intersect([
          MoneySchema,
          v.pipe(
            v.any(),
            v.description(
              'The shipping fee for all items within a given `purchase_unit`. <code>shipping.value</code> can not be a negative number.',
            ),
          ),
        ]),
        handling: v.intersect([
          MoneySchema,
          v.pipe(
            v.any(),
            v.description(
              'The handling fee for all items within a given `purchase_unit`. <code>handling.value</code> can not be a negative number.',
            ),
          ),
        ]),
        tax_total: v.intersect([
          MoneySchema,
          v.pipe(
            v.any(),
            v.description(
              'The total tax for all items. Required if the request includes `purchase_units.items.tax`. Must equal the sum of `(items[].tax * items[].quantity)` for all items. <code>tax_total.value</code> can not be a negative number.',
            ),
          ),
        ]),
        insurance: v.intersect([
          MoneySchema,
          v.pipe(
            v.any(),
            v.description(
              'The insurance fee for all items within a given `purchase_unit`. <code>insurance.value</code> can not be a negative number.',
            ),
          ),
        ]),
        shipping_discount: v.intersect([
          MoneySchema,
          v.pipe(
            v.any(),
            v.description(
              'The shipping discount for all items within a given `purchase_unit`. <code>shipping_discount.value</code> can not be a negative number.',
            ),
          ),
        ]),
        discount: v.intersect([
          DiscountWithBreakdownSchema,
          v.pipe(
            v.any(),
            v.description(
              'The discount for all items within a given `purchase_unit`. <code>discount.value</code> can not be a negative number.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'The breakdown of the amount. Breakdown provides details such as total item amount, total tax amount, shipping, handling, insurance, and discounts, if any.',
    ),
  ),
  v.metadata({ ref: 'amount_breakdown' }),
)

export type AmountBreakdown = v.InferOutput<typeof AmountBreakdownSchema>

export const AmountWithBreakdownSchema = v.pipe(
  v.pipe(
    v.intersect([MoneySchema, v.partial(v.object({ breakdown: AmountBreakdownSchema }))]),
    v.description(
      'The total order amount with an optional breakdown that provides details, such as the total item amount, total tax amount, shipping, handling, insurance, and discounts, if any.<br/>If you specify `amount.breakdown`, the amount equals `item_total` plus `tax_total` plus `shipping` plus `handling` plus `insurance` minus `shipping_discount` minus discount.<br/>The amount must be a positive number. For listed of supported currencies and decimal precision, see the PayPal REST APIs <a href="/docs/integration/direct/rest/currency-codes/">Currency Codes</a>.',
    ),
  ),
  v.metadata({ ref: 'amount_with_breakdown' }),
)

export type AmountWithBreakdown = v.InferOutput<typeof AmountWithBreakdownSchema>

export const AccountId2Schema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^[2-9A-HJ-NP-Z]{13}$/), v.codePoints(13)),
    v.description('The account identifier for a PayPal account.'),
  ),
  v.metadata({ ref: 'account_id-2' }),
)

export type AccountId2 = v.InferOutput<typeof AccountId2Schema>

export const PayeeBaseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        email_address: v.intersect([
          EmailSchema,
          v.pipe(v.any(), v.description('The email address of merchant.')),
        ]),
        merchant_id: v.intersect([
          AccountId2Schema,
          v.pipe(v.any(), v.description('The encrypted PayPal account ID of the merchant.')),
        ]),
      }),
    ),
    v.description(
      'The details for the merchant who receives the funds and fulfills the order. The merchant is also known as the payee.',
    ),
  ),
  v.metadata({ ref: 'payee_base' }),
)

export type PayeeBase = v.InferOutput<typeof PayeeBaseSchema>

export const PayeeSchema = v.pipe(
  v.pipe(
    v.intersect([PayeeBaseSchema, v.object({})]),
    v.description(
      'The merchant who receives the funds and fulfills the order. The merchant is also known as the payee.',
    ),
  ),
  v.metadata({ ref: 'payee' }),
)

export type Payee = v.InferOutput<typeof PayeeSchema>

export const LinkSchemaSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        additionalItems: v.pipe(v.object({}), v.description('Any additional items.')),
        dependencies: v.pipe(v.object({}), v.description('The dependencies.')),
        items: v.pipe(v.object({}), v.description('An item.')),
        definitions: v.pipe(v.object({}), v.description('Definitions.')),
        patternProperties: v.pipe(v.object({}), v.description('The pattern properties.')),
        properties: v.pipe(v.object({}), v.description('The properties.')),
        allOf: v.pipe(
          v.pipe(
            v.array(
              v.pipe(
                v.object({}),
                v.description('A sub-schema against which the data must validate.'),
              ),
            ),
            v.minLength(0),
            v.maxLength(32767),
          ),
          v.description('An array of sub-schemas. The data must validate against all sub-schemas.'),
        ),
        anyOf: v.pipe(
          v.pipe(
            v.array(
              v.pipe(
                v.object({}),
                v.description('A sub-schema against which the data must validate.'),
              ),
            ),
            v.minLength(0),
            v.maxLength(32767),
          ),
          v.description(
            'An array of sub-schemas. The data must validate against one or more sub-schemas.',
          ),
        ),
        oneOf: v.pipe(
          v.pipe(
            v.array(
              v.pipe(
                v.object({}),
                v.description('A sub-schema against which the data must validate.'),
              ),
            ),
            v.minLength(0),
            v.maxLength(32767),
          ),
          v.description('An array of sub-schemas. The data must validate against one sub-schema.'),
        ),
        not: v.pipe(v.object({}), v.description('Not.')),
        links: v.pipe(
          v.pipe(
            v.array(v.pipe(v.object({}), v.description('A link.'), v.metadata({ readOnly: true }))),
            v.minLength(0),
            v.maxLength(32767),
          ),
          v.description('An array of links.'),
          v.metadata({ readOnly: true }),
        ),
        fragmentResolution: v.pipe(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(2147483647)),
          v.description('The fragment resolution.'),
        ),
        media: v.pipe(
          v.partial(
            v.object({
              type: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^[\S\s]*$/),
                  v.minCodePoints(0),
                  v.maxCodePoints(2147483647),
                ),
                v.description(
                  'The media type. See [Multipurpose Internet Mail Extensions (MIME) Part Two: Media Types](https://tools.ietf.org/html/rfc2046).',
                ),
              ),
              binaryEncoding: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^[\S\s]*$/),
                  v.minCodePoints(0),
                  v.maxCodePoints(2147483647),
                ),
                v.description(
                  'The content-encoding scheme. See [Multipurpose Internet Mail Extensions (MIME) Part One: Format of Internet Message Bodies](https://tools.ietf.org/html/rfc2045).',
                ),
              ),
            }),
          ),
          v.description('The media type and context-encoding scheme.'),
        ),
        pathStart: v.pipe(
          v.pipe(v.string(), v.url(), v.minCodePoints(0), v.maxCodePoints(2147483647)),
          v.description(
            "To apply this schema to the instances' URIs, start the URIs with this value.",
          ),
        ),
      }),
    ),
    v.description('The request data or link target.'),
  ),
  v.metadata({ ref: 'link_schema' }),
)

export type LinkSchema = v.InferOutput<typeof LinkSchemaSchema>

export const LinkDescriptionSchema = v.pipe(
  v.pipe(
    v.object({
      href: v.pipe(
        v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(2147483647)),
        v.description(
          'The complete target URL. To make the related call, combine the method with this [URI Template-formatted](https://tools.ietf.org/html/rfc6570) link. For pre-processing, include the `$`, `(`, and `)` characters. The `href` is the key HATEOAS component that links a completed call with a subsequent call.',
        ),
      ),
      rel: v.pipe(
        v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(2147483647)),
        v.description(
          'The [link relation type](https://tools.ietf.org/html/rfc5988#section-4), which serves as an ID for a link that unambiguously describes the semantics of the link. See [Link Relations](https://www.iana.org/assignments/link-relations/link-relations.xhtml).',
        ),
      ),
      method: v.optional(
        v.pipe(
          v.picklist(['GET', 'POST', 'PUT', 'DELETE', 'HEAD', 'CONNECT', 'OPTIONS', 'PATCH']),
          v.description('The HTTP method required to make the related call.'),
        ),
      ),
      title: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(2147483647)),
          v.description('The link title.'),
        ),
      ),
      mediaType: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(2147483647)),
          v.description(
            'The media type, as defined by [RFC 2046](https://www.ietf.org/rfc/rfc2046.txt). Describes the link target.',
          ),
        ),
      ),
      encType: v.pipe(
        v.optional(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(2147483647)),
          'application/json',
        ),
        v.description('The media type in which to submit the request data.'),
      ),
      schema: v.optional(
        v.intersect([
          LinkSchemaSchema,
          v.pipe(v.any(), v.description('The schema that describes the request data.')),
        ]),
      ),
      targetSchema: v.optional(
        v.intersect([
          LinkSchemaSchema,
          v.pipe(v.any(), v.description('The schema that describes the link target.')),
        ]),
      ),
    }),
    v.description(
      'The request-related [HATEOAS link](/api/rest/responses/#hateoas-links) information.',
    ),
  ),
  v.metadata({ ref: 'link_description' }),
)

export type LinkDescription = v.InferOutput<typeof LinkDescriptionSchema>

export const ErrorDetailsSchema = v.pipe(
  v.pipe(
    v.object({
      field: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(2147483647)),
          v.description(
            "The field that caused the error. If this field is in the body, set this value to the field's JSON pointer value. Required for client-side errors.",
          ),
        ),
      ),
      value: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(2147483647)),
          v.description('The value of the field that caused the error.'),
        ),
      ),
      location: v.pipe(
        v.optional(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(2147483647)),
          'body',
        ),
        v.description(
          'The location of the field that caused the error. Value is `body`, `path`, or `query`.',
        ),
      ),
      issue: v.pipe(
        v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(2147483647)),
        v.description('The unique, fine-grained application-level error code.'),
      ),
      links: v.optional(
        v.pipe(
          v.pipe(
            v.array(
              v.intersect([LinkDescriptionSchema, v.pipe(v.any(), v.metadata({ readOnly: true }))]),
            ),
            v.minLength(1),
            v.maxLength(4),
          ),
          v.description(
            'An array of request-related [HATEOAS links](/api/rest/responses/#hateoas-links) that are either relevant to the issue by providing additional information or offering potential resolutions.',
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(2147483647)),
          v.description(
            'The human-readable description for an issue. The description can change over the lifetime of an API, so clients must not depend on this value.',
          ),
        ),
      ),
    }),
    v.description('The error details. Required for client-side `4XX` errors.'),
  ),
  v.metadata({ ref: 'error_details' }),
)

export type ErrorDetails = v.InferOutput<typeof ErrorDetailsSchema>

export const ErrorSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(2147483647)),
        v.description('The human-readable, unique name of the error.'),
      ),
      message: v.pipe(
        v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(2147483647)),
        v.description('The message that describes the error.'),
      ),
      debug_id: v.pipe(
        v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(2147483647)),
        v.description('The PayPal internal ID. Used for correlation purposes.'),
      ),
      details: v.optional(
        v.pipe(
          v.pipe(
            v.array(v.intersect([ErrorDetailsSchema, v.any()])),
            v.minLength(0),
            v.maxLength(32767),
          ),
          v.description('An array of additional details about the error.'),
        ),
      ),
      links: v.optional(
        v.pipe(
          v.pipe(
            v.array(
              v.intersect([LinkDescriptionSchema, v.pipe(v.any(), v.metadata({ readOnly: true }))]),
            ),
            v.minLength(0),
            v.maxLength(32767),
          ),
          v.description(
            'An array of request-related [HATEOAS links](/api/rest/responses/#hateoas-links).',
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
    }),
    v.description('The error details.'),
  ),
  v.metadata({ ref: 'error' }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const AuthorizationStatusDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        reason: v.pipe(
          v.picklist(['PENDING_REVIEW', 'DECLINED_BY_RISK_FRAUD_FILTERS']),
          v.description('The reason why the authorized status is `PENDING`.'),
        ),
      }),
    ),
    v.description('The details of the authorized payment status.'),
  ),
  v.metadata({ ref: 'authorization_status_details' }),
)

export type AuthorizationStatusDetails = v.InferOutput<typeof AuthorizationStatusDetailsSchema>

export const AuthorizationStatusSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        status: v.pipe(
          v.picklist(['CREATED', 'CAPTURED', 'DENIED', 'PARTIALLY_CAPTURED', 'VOIDED', 'PENDING']),
          v.description('The status for the authorized payment.'),
          v.metadata({ readOnly: true }),
        ),
        status_details: v.intersect([
          AuthorizationStatusDetailsSchema,
          v.pipe(
            v.any(),
            v.description('The details of the authorized order pending status.'),
            v.metadata({ readOnly: true }),
          ),
        ]),
      }),
    ),
    v.description('The status fields and status details for an authorized payment.'),
  ),
  v.metadata({ ref: 'authorization_status' }),
)

export type AuthorizationStatus = v.InferOutput<typeof AuthorizationStatusSchema>

export const SellerProtectionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        status: v.pipe(
          v.picklist(['ELIGIBLE', 'PARTIALLY_ELIGIBLE', 'NOT_ELIGIBLE']),
          v.description(
            'Indicates whether the transaction is eligible for seller protection. For information, see [PayPal Seller Protection for Merchants](https://www.paypal.com/us/webapps/mpp/security/seller-protection).',
          ),
          v.metadata({ readOnly: true }),
        ),
        dispute_categories: v.pipe(
          v.pipe(
            v.array(
              v.pipe(
                v.picklist(['ITEM_NOT_RECEIVED', 'UNAUTHORIZED_TRANSACTION']),
                v.description('The condition that is covered for the transaction.'),
              ),
            ),
            v.minLength(0),
            v.maxLength(32767),
          ),
          v.description('An array of conditions that are covered for the transaction.'),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description(
      'The level of protection offered as defined by [PayPal Seller Protection for Merchants](https://www.paypal.com/us/webapps/mpp/security/seller-protection).',
    ),
  ),
  v.metadata({ ref: 'seller_protection' }),
)

export type SellerProtection = v.InferOutput<typeof SellerProtectionSchema>

export const LinkSchema2Schema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        additionalItems: v.pipe(v.object({}), v.description('Any additional items.')),
        dependencies: v.pipe(v.object({}), v.description('Any Dependencies.')),
        items: v.pipe(v.object({}), v.description('An item.')),
        definitions: v.pipe(v.object({}), v.description('Definitions.')),
        patternProperties: v.pipe(v.object({}), v.description('The pattern properties.')),
        properties: v.pipe(v.object({}), v.description('Properties.')),
        allOf: v.pipe(
          v.pipe(
            v.array(
              v.pipe(
                v.object({}),
                v.description('A sub-schema against which the data must validate.'),
              ),
            ),
            v.minLength(0),
            v.maxLength(32767),
          ),
          v.description('An array of sub-schemas. The data must validate against all sub-schemas.'),
        ),
        anyOf: v.pipe(
          v.pipe(
            v.array(
              v.pipe(
                v.object({}),
                v.description('A sub-schema against which the data must validate.'),
              ),
            ),
            v.minLength(0),
            v.maxLength(32767),
          ),
          v.description(
            'An array of sub-schemas. The data must validate against one or more sub-schemas.',
          ),
        ),
        oneOf: v.pipe(
          v.pipe(
            v.array(
              v.pipe(
                v.object({}),
                v.description('A sub-schema against which the data must validate.'),
              ),
            ),
            v.minLength(0),
            v.maxLength(32767),
          ),
          v.description('An array of sub-schemas. The data must validate against one sub-schema.'),
        ),
        not: v.pipe(v.object({}), v.description('Not.')),
        links: v.pipe(
          v.pipe(
            v.array(v.pipe(v.object({}), v.description('A link.'), v.metadata({ readOnly: true }))),
            v.minLength(0),
            v.maxLength(32767),
          ),
          v.description('An array of links.'),
          v.metadata({ readOnly: true }),
        ),
        fragmentResolution: v.pipe(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(2147483647)),
          v.description('The fragment resolution.'),
        ),
        media: v.pipe(
          v.partial(
            v.object({
              type: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^[\S\s]*$/),
                  v.minCodePoints(0),
                  v.maxCodePoints(2147483647),
                ),
                v.description(
                  'The media type. See [Multipurpose Internet Mail Extensions (MIME) Part Two: Media Types](https://tools.ietf.org/html/rfc2046).',
                ),
              ),
              binaryEncoding: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^[\S\s]*$/),
                  v.minCodePoints(0),
                  v.maxCodePoints(2147483647),
                ),
                v.description(
                  'The content-encoding scheme. See [Multipurpose Internet Mail Extensions (MIME) Part One: Format of Internet Message Bodies](https://tools.ietf.org/html/rfc2045).',
                ),
              ),
            }),
          ),
          v.description('The media type and context-encoding scheme.'),
        ),
        pathStart: v.pipe(
          v.pipe(v.string(), v.url(), v.minCodePoints(0), v.maxCodePoints(2147483647)),
          v.description(
            "To apply this schema to the instances' URIs, start the URIs with this value.",
          ),
        ),
      }),
    ),
    v.description('The request data or link target.'),
  ),
  v.metadata({ ref: 'link_schema-2' }),
)

export type LinkSchema2 = v.InferOutput<typeof LinkSchema2Schema>

export const LinkDescription2Schema = v.pipe(
  v.pipe(
    v.object({
      href: v.pipe(
        v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(2147483647)),
        v.description(
          'The complete target URL. To make the related call, combine the method with this [URI Template-formatted](https://tools.ietf.org/html/rfc6570) link. For pre-processing, include the `$`, `(`, and `)` characters. The `href` is the key HATEOAS component that links a completed call with a subsequent call.',
        ),
      ),
      rel: v.pipe(
        v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(2147483647)),
        v.description(
          'The [link relation type](https://tools.ietf.org/html/rfc5988#section-4), which serves as an ID for a link that unambiguously describes the semantics of the link. See [Link Relations](https://www.iana.org/assignments/link-relations/link-relations.xhtml).',
        ),
      ),
      method: v.optional(
        v.pipe(
          v.picklist(['GET', 'POST', 'PUT', 'DELETE', 'HEAD', 'CONNECT', 'OPTIONS', 'PATCH']),
          v.description('The HTTP method required to make the related call.'),
        ),
      ),
      title: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(2147483647)),
          v.description('The link title.'),
        ),
      ),
      mediaType: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(2147483647)),
          v.description(
            'The media type, as defined by [RFC 2046](https://www.ietf.org/rfc/rfc2046.txt). Describes the link target.',
          ),
        ),
      ),
      encType: v.pipe(
        v.optional(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(2147483647)),
          'application/json',
        ),
        v.description('The media type in which to submit the request data.'),
      ),
      schema: v.optional(
        v.intersect([
          LinkSchema2Schema,
          v.pipe(v.any(), v.description('The schema that describes the request data.')),
        ]),
      ),
      targetSchema: v.optional(
        v.intersect([
          LinkSchema2Schema,
          v.pipe(v.any(), v.description('The schema that describes the link target.')),
        ]),
      ),
    }),
    v.description(
      'The request-related [HATEOAS link](/api/rest/responses/#hateoas-links) information.',
    ),
  ),
  v.metadata({ ref: 'link_description-2' }),
)

export type LinkDescription2 = v.InferOutput<typeof LinkDescription2Schema>

export const ActivityTimestampsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        create_time: v.intersect([
          DateTimeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The date and time when the transaction occurred, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
            ),
            v.metadata({ readOnly: true }),
          ),
        ]),
        update_time: v.intersect([
          DateTimeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The date and time when the transaction was last updated, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
            ),
            v.metadata({ readOnly: true }),
          ),
        ]),
      }),
    ),
    v.description(
      'The date and time stamps that are common to authorized payment, captured payment, and refund transactions.',
    ),
  ),
  v.metadata({ ref: 'activity_timestamps' }),
)

export type ActivityTimestamps = v.InferOutput<typeof ActivityTimestampsSchema>

export const AuthorizationSchema = v.pipe(
  v.pipe(
    v.intersect([
      AuthorizationStatusSchema,
      v.partial(
        v.object({
          id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[\S\s]*$/),
              v.minCodePoints(0),
              v.maxCodePoints(2147483647),
            ),
            v.description('The PayPal-generated ID for the authorized payment.'),
            v.metadata({ readOnly: true }),
          ),
          amount: v.intersect([
            AmountWithBreakdownSchema,
            v.pipe(
              v.any(),
              v.description('The amount for this authorized payment.'),
              v.metadata({ readOnly: true }),
            ),
          ]),
          invoice_id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[\S\s]*$/),
              v.minCodePoints(0),
              v.maxCodePoints(2147483647),
            ),
            v.description(
              "The API caller-provided external invoice number for this order. Appears in both the payer's transaction history and the emails that the payer receives.",
            ),
            v.metadata({ readOnly: true }),
          ),
          custom_id: v.pipe(
            v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(255)),
            v.description(
              'The API caller-provided external ID. Used to reconcile API caller-initiated transactions with PayPal transactions. Appears in transaction and settlement reports.',
            ),
          ),
          network_transaction_reference: NetworkTransactionSchema,
          seller_protection: v.intersect([
            SellerProtectionSchema,
            v.pipe(v.any(), v.metadata({ readOnly: true })),
          ]),
          expiration_time: v.intersect([
            DateTimeSchema,
            v.pipe(
              v.any(),
              v.description(
                'The date and time when the authorized payment expires, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
              ),
              v.metadata({ readOnly: true }),
            ),
          ]),
          links: v.pipe(
            v.pipe(
              v.array(v.intersect([LinkDescription2Schema, v.any()])),
              v.minLength(0),
              v.maxLength(32767),
            ),
            v.description(
              'An array of related [HATEOAS links](/docs/api/reference/api-responses/#hateoas-links).',
            ),
            v.metadata({ readOnly: true }),
          ),
        }),
      ),
      ActivityTimestampsSchema,
    ]),
    v.description('The authorized payment transaction.'),
  ),
  v.metadata({ ref: 'authorization' }),
)

export type Authorization = v.InferOutput<typeof AuthorizationSchema>

export const RelatedIdsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        order_id: v.pipe(
          v.pipe(v.string(), v.regex(/^[A-Z0-9]+$/), v.minCodePoints(1), v.maxCodePoints(20)),
          v.description('Order ID related to the resource.'),
        ),
        authorization_id: v.pipe(
          v.pipe(v.string(), v.regex(/^[A-Z0-9]+$/), v.minCodePoints(1), v.maxCodePoints(20)),
          v.description('Authorization ID related to the resource.'),
        ),
        capture_id: v.pipe(
          v.pipe(v.string(), v.regex(/^[A-Z0-9]+$/), v.minCodePoints(1), v.maxCodePoints(20)),
          v.description('Capture ID related to the resource.'),
        ),
      }),
    ),
    v.description('Identifiers related to a specific resource.'),
  ),
  v.metadata({ ref: 'related_ids' }),
)

export type RelatedIds = v.InferOutput<typeof RelatedIdsSchema>

export const SupplementaryDataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        related_ids: v.intersect([
          RelatedIdsSchema,
          v.pipe(v.any(), v.metadata({ readOnly: true })),
        ]),
      }),
    ),
    v.description('The supplementary data.'),
  ),
  v.metadata({ ref: 'supplementary_data' }),
)

export type SupplementaryData = v.InferOutput<typeof SupplementaryDataSchema>

export const Authorization2Schema = v.pipe(
  v.pipe(
    v.intersect([
      AuthorizationSchema,
      v.partial(
        v.object({
          supplementary_data: v.intersect([
            SupplementaryDataSchema,
            v.pipe(v.any(), v.metadata({ readOnly: true })),
          ]),
          payee: v.intersect([PayeeBaseSchema, v.pipe(v.any(), v.metadata({ readOnly: true }))]),
        }),
      ),
    ]),
    v.description('The authorized payment transaction.'),
  ),
  v.metadata({ ref: 'authorization-2' }),
)

export type Authorization2 = v.InferOutput<typeof Authorization2Schema>

export const SupplementaryPurchaseDataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        invoice_id: v.pipe(
          v.pipe(v.string(), v.regex(/^.{1,127}$/), v.minCodePoints(1), v.maxCodePoints(127)),
          v.description(
            "The API caller-provided external invoice number for this order. Appears in both the payer's transaction history and the emails that the payer receives.",
          ),
        ),
        note_to_payer: v.pipe(
          v.pipe(v.string(), v.regex(/^.{1,255}$/), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description(
            "An informational note about this settlement. Appears in both the payer's transaction history and the emails that the payer receives.",
          ),
        ),
      }),
    ),
    v.description(
      'The capture identification-related fields. Includes the invoice ID, custom ID, note to payer, and soft descriptor.',
    ),
  ),
  v.metadata({ ref: 'supplementary_purchase_data' }),
)

export type SupplementaryPurchaseData = v.InferOutput<typeof SupplementaryPurchaseDataSchema>

export const PlatformFeeSchema = v.pipe(
  v.pipe(
    v.object({
      amount: v.intersect([
        MoneySchema,
        v.pipe(v.any(), v.description('The fee for this transaction.')),
      ]),
      payee: v.optional(
        v.intersect([
          PayeeBaseSchema,
          v.pipe(v.any(), v.description('The recipient of the fee for this transaction.')),
        ]),
      ),
    }),
    v.description(
      'The platform or partner fee, commission, or brokerage fee that is associated with the transaction. Not a separate or isolated transaction leg from the external perspective. The platform fee is limited in scope and is always associated with the original payment for the purchase unit.',
    ),
  ),
  v.metadata({ ref: 'platform_fee' }),
)

export type PlatformFee = v.InferOutput<typeof PlatformFeeSchema>

export const DisbursementModeSchema = v.pipe(
  v.pipe(
    v.optional(v.picklist(['INSTANT', 'DELAYED']), 'INSTANT'),
    v.description('The funds that are held on behalf of the merchant.'),
  ),
  v.metadata({ ref: 'disbursement_mode' }),
)

export type DisbursementMode = v.InferOutput<typeof DisbursementModeSchema>

export const PaymentInstructionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        platform_fees: v.pipe(
          v.pipe(
            v.array(v.intersect([PlatformFeeSchema, v.any()])),
            v.minLength(0),
            v.maxLength(1),
          ),
          v.description(
            'An array of various fees, commissions, tips, or donations. This field is only applicable to merchants that been enabled for PayPal Complete Payments Platform for Marketplaces and Platforms capability.',
          ),
        ),
        disbursement_mode: v.intersect([
          DisbursementModeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The funds that are held payee by the marketplace/platform. This field is only applicable to merchants that been enabled for PayPal Complete Payments Platform for Marketplaces and Platforms capability.',
            ),
          ),
        ]),
        payee_pricing_tier_id: v.pipe(
          v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(20)),
          v.description(
            "This field is only enabled for selected merchants/partners to use and provides the ability to trigger a specific pricing rate/plan for a payment transaction. The list of eligible 'payee_pricing_tier_id' would be provided to you by your Account Manager. Specifying values other than the one provided to you by your account manager would result in an error.",
          ),
        ),
        payee_receivable_fx_rate_id: v.pipe(
          v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(4000)),
          v.description(
            'FX identifier generated returned by PayPal to be used for payment processing in order to honor FX rate (for eligible integrations) to be used when amount is settled/received into the payee account.',
          ),
        ),
      }),
    ),
    v.description(
      'Any additional payment instructions to be consider during payment processing. This processing instruction is applicable for Capturing an order or Authorizing an Order.',
    ),
  ),
  v.metadata({ ref: 'payment_instruction' }),
)

export type PaymentInstruction = v.InferOutput<typeof PaymentInstructionSchema>

export const CaptureRequestSchema = v.pipe(
  v.pipe(
    v.intersect([
      SupplementaryPurchaseDataSchema,
      v.object({
        amount: v.optional(
          v.intersect([
            MoneySchema,
            v.pipe(
              v.any(),
              v.description(
                'The amount to capture. To capture a portion of the full authorized amount, specify an amount. If amount is not specified, the full authorized amount is captured. The amount must be a positive number and in the same currency as the authorization against which the payment is being captured.',
              ),
            ),
          ]),
        ),
        invoice_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(127)),
            v.description(
              "The API caller-provided external invoice number for this order. Appears in both the payer's transaction history and the emails that the payer receives.",
            ),
          ),
        ),
        final_capture: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Indicates whether you can make additional captures against the authorized payment. Set to `true` if you do not intend to capture additional payments against the authorization. Set to `false` if you intend to capture additional payments against the authorization.',
          ),
        ),
        payment_instruction: v.optional(
          v.intersect([
            PaymentInstructionSchema,
            v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
          ]),
        ),
        note_to_payer: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(255)),
            v.description(
              "An informational note about this settlement. Appears in both the payer's transaction history and the emails that the payer receives.",
            ),
          ),
        ),
        soft_descriptor: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(22)),
            v.description("The payment descriptor on the payer's account statement."),
          ),
        ),
      }),
    ]),
    v.description(
      'Captures either a portion or the full authorized amount of an authorized payment.',
    ),
  ),
  v.metadata({ ref: 'capture_request' }),
)

export type CaptureRequest = v.InferOutput<typeof CaptureRequestSchema>

export const CaptureStatusDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        reason: v.pipe(
          v.picklist([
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
          ]),
          v.description('The reason why the captured payment status is `PENDING` or `DENIED`.'),
        ),
      }),
    ),
    v.description('The details of the captured payment status.'),
  ),
  v.metadata({ ref: 'capture_status_details' }),
)

export type CaptureStatusDetails = v.InferOutput<typeof CaptureStatusDetailsSchema>

export const CaptureStatusSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        status: v.pipe(
          v.picklist([
            'COMPLETED',
            'DECLINED',
            'PARTIALLY_REFUNDED',
            'PENDING',
            'REFUNDED',
            'FAILED',
          ]),
          v.description('The status of the captured payment.'),
          v.metadata({ readOnly: true }),
        ),
        status_details: v.intersect([
          CaptureStatusDetailsSchema,
          v.pipe(
            v.any(),
            v.description('The details of the captured payment status.'),
            v.metadata({ readOnly: true }),
          ),
        ]),
      }),
    ),
    v.description('The status and status details of a captured payment.'),
  ),
  v.metadata({ ref: 'capture_status' }),
)

export type CaptureStatus = v.InferOutput<typeof CaptureStatusSchema>

export const ExchangeRateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        source_currency: v.intersect([
          CurrencyCodeSchema,
          v.pipe(v.any(), v.description('The source currency from which to convert an amount.')),
        ]),
        target_currency: v.intersect([
          CurrencyCodeSchema,
          v.pipe(v.any(), v.description('The target currency to which to convert an amount.')),
        ]),
        value: v.pipe(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(2147483647)),
          v.description(
            'The target currency amount. Equivalent to one unit of the source currency. Formatted as integer or decimal value with one to 15 digits to the right of the decimal point.',
          ),
        ),
      }),
    ),
    v.description(
      'The exchange rate that determines the amount to convert from one currency to another currency.',
    ),
    v.metadata({ readOnly: true }),
  ),
  v.metadata({ ref: 'exchange_rate' }),
)

export type ExchangeRate = v.InferOutput<typeof ExchangeRateSchema>

export const SellerReceivableBreakdownSchema = v.pipe(
  v.pipe(
    v.object({
      gross_amount: v.intersect([
        MoneySchema,
        v.pipe(
          v.any(),
          v.description('The amount for this captured payment in the currency of the transaction.'),
        ),
      ]),
      paypal_fee: v.optional(
        v.intersect([
          MoneySchema,
          v.pipe(
            v.any(),
            v.description(
              'The applicable fee for this captured payment in the currency of the transaction.',
            ),
          ),
        ]),
      ),
      paypal_fee_in_receivable_currency: v.optional(
        v.intersect([
          MoneySchema,
          v.pipe(
            v.any(),
            v.description(
              "The applicable fee for this captured payment in the receivable currency. Returned only in cases the fee is charged in the receivable currency. Example 'CNY'.",
            ),
          ),
        ]),
      ),
      net_amount: v.optional(
        v.intersect([
          MoneySchema,
          v.pipe(
            v.any(),
            v.description(
              'The net amount that the payee receives for this captured payment in their PayPal account. The net amount is computed as <code>gross_amount</code> minus the <code>paypal_fee</code> minus the <code>platform_fees</code>.',
            ),
          ),
        ]),
      ),
      receivable_amount: v.optional(
        v.intersect([
          MoneySchema,
          v.pipe(
            v.any(),
            v.description(
              "The net amount that is credited to the payee's PayPal account. Returned only when the currency of the captured payment is different from the currency of the PayPal account where the payee wants to credit the funds. The amount is computed as <code>net_amount</code> times <code>exchange_rate</code>.",
            ),
          ),
        ]),
      ),
      exchange_rate: v.optional(
        v.intersect([
          ExchangeRateSchema,
          v.pipe(
            v.any(),
            v.description(
              "The exchange rate that determines the amount that is credited to the payee's PayPal account. Returned when the currency of the captured payment is different from the currency of the PayPal account where the payee wants to credit the funds.",
            ),
          ),
        ]),
      ),
      platform_fees: v.optional(
        v.pipe(
          v.pipe(
            v.array(v.intersect([PlatformFeeSchema, v.any()])),
            v.minLength(0),
            v.maxLength(1),
          ),
          v.description(
            'An array of platform or partner fees, commissions, or brokerage fees that associated with the captured payment.',
          ),
        ),
      ),
    }),
    v.description(
      'The detailed breakdown of the capture activity. This is not available for transactions that are in pending state.',
    ),
  ),
  v.metadata({ ref: 'seller_receivable_breakdown' }),
)

export type SellerReceivableBreakdown = v.InferOutput<typeof SellerReceivableBreakdownSchema>

export const ProcessorResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        avs_code: v.pipe(
          v.picklist([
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
          ]),
          v.description(
            'The address verification code for Visa, Discover, Mastercard, or American Express transactions.',
          ),
          v.metadata({ readOnly: true }),
        ),
        cvv_code: v.pipe(
          v.picklist([
            'E',
            'I',
            'M',
            'N',
            'P',
            'S',
            'U',
            'X',
            'All others',
            '0',
            '1',
            '2',
            '3',
            '4',
          ]),
          v.description(
            'The card verification value code for for Visa, Discover, Mastercard, or American Express.',
          ),
          v.metadata({ readOnly: true }),
        ),
        response_code: v.pipe(
          v.picklist([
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
          ]),
          v.description('Processor response code for the non-PayPal payment processor errors.'),
          v.metadata({ readOnly: true }),
        ),
        payment_advice_code: v.pipe(
          v.picklist([
            '01',
            '02',
            '03',
            '04',
            '21',
            '22',
            '24',
            '25',
            '26',
            '27',
            '28',
            '29',
            '30',
            '40',
            '43',
          ]),
          v.description(
            'The declined payment transactions might have payment advice codes. The card networks, like Visa and Mastercard, return payment advice codes.',
          ),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description(
      'The processor response information for payment requests, such as direct credit card transactions.',
    ),
  ),
  v.metadata({ ref: 'processor_response' }),
)

export type ProcessorResponse = v.InferOutput<typeof ProcessorResponseSchema>

export const CaptureSchema = v.pipe(
  v.pipe(
    v.intersect([
      CaptureStatusSchema,
      v.object({
        id: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[\S\s]*$/),
              v.minCodePoints(0),
              v.maxCodePoints(2147483647),
            ),
            v.description('The PayPal-generated ID for the captured payment.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        amount: v.optional(
          v.intersect([
            AmountWithBreakdownSchema,
            v.pipe(
              v.any(),
              v.description('The amount for this captured payment.'),
              v.metadata({ readOnly: true }),
            ),
          ]),
        ),
        invoice_id: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[\S\s]*$/),
              v.minCodePoints(0),
              v.maxCodePoints(2147483647),
            ),
            v.description(
              "The API caller-provided external invoice number for this order. Appears in both the payer's transaction history and the emails that the payer receives.",
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        custom_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(255)),
            v.description(
              'The API caller-provided external ID. Used to reconcile API caller-initiated transactions with PayPal transactions. Appears in transaction and settlement reports.',
            ),
          ),
        ),
        network_transaction_reference: v.optional(NetworkTransactionSchema),
        seller_protection: v.optional(
          v.intersect([SellerProtectionSchema, v.pipe(v.any(), v.metadata({ readOnly: true }))]),
        ),
        final_capture: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Indicates whether you can make additional captures against the authorized payment. Set to `true` if you do not intend to capture additional payments against the authorization. Set to `false` if you intend to capture additional payments against the authorization.',
          ),
          v.metadata({ readOnly: true }),
        ),
        seller_receivable_breakdown: v.optional(
          v.intersect([
            SellerReceivableBreakdownSchema,
            v.pipe(v.any(), v.metadata({ readOnly: true })),
          ]),
        ),
        disbursement_mode: v.optional(DisbursementModeSchema),
        links: v.optional(
          v.pipe(
            v.pipe(
              v.array(v.intersect([LinkDescription2Schema, v.any()])),
              v.minLength(0),
              v.maxLength(32767),
            ),
            v.description(
              'An array of related [HATEOAS links](/docs/api/reference/api-responses/#hateoas-links).',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        processor_response: v.optional(
          v.intersect([
            ProcessorResponseSchema,
            v.pipe(
              v.any(),
              v.description(
                'An object that provides additional processor information for a direct credit card transaction.',
              ),
            ),
          ]),
        ),
      }),
      ActivityTimestampsSchema,
    ]),
    v.description('A captured payment.'),
  ),
  v.metadata({ ref: 'capture' }),
)

export type Capture = v.InferOutput<typeof CaptureSchema>

export const Capture2Schema = v.pipe(
  v.pipe(
    v.intersect([
      CaptureSchema,
      v.partial(
        v.object({
          supplementary_data: v.intersect([
            SupplementaryDataSchema,
            v.pipe(
              v.any(),
              v.description(
                'An object that provides supplementary/additional data related to a payment transaction.',
              ),
              v.metadata({ readOnly: true }),
            ),
          ]),
          payee: v.intersect([PayeeBaseSchema, v.pipe(v.any(), v.metadata({ readOnly: true }))]),
        }),
      ),
    ]),
    v.description('A captured payment.'),
  ),
  v.metadata({ ref: 'capture-2' }),
)

export type Capture2 = v.InferOutput<typeof Capture2Schema>

export const ReauthorizeRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        amount: v.intersect([
          MoneySchema,
          v.pipe(v.any(), v.description('The amount to reauthorize for an authorized payment.')),
        ]),
      }),
    ),
    v.description(
      'Reauthorizes an authorized PayPal account payment, by ID. To ensure that funds are still available, reauthorize a payment after its initial three-day honor period expires. You can reauthorize a payment only once from days four to 29.<br/><br/>If 30 days have transpired since the date of the original authorization, you must create an authorized payment instead of reauthorizing the original authorized payment.<br/><br/>A reauthorized payment itself has a new honor period of three days.<br/><br/>You can reauthorize an authorized payment once. The allowed amount depends on context and geography, for example in US it is up to 115% of the original authorized amount, not to exceed an increase of $75 USD.<br/><br/>Supports only the `amount` request parameter.',
    ),
  ),
  v.metadata({ ref: 'reauthorize_request' }),
)

export type ReauthorizeRequest = v.InferOutput<typeof ReauthorizeRequestSchema>

export const PaymentInstruction2Schema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        platform_fees: v.pipe(
          v.pipe(
            v.array(
              v.intersect([
                PlatformFeeSchema,
                v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
              ]),
            ),
            v.minLength(0),
            v.maxLength(1),
          ),
          v.description(
            'Specifies the amount that the API caller will contribute to the refund being processed. The amount needs to be lower than platform_fees amount originally captured or the amount that is remaining if multiple refunds have been processed. This field is only applicable to merchants that have been enabled for PayPal Commerce Platform for Marketplaces and Platforms capability. Please speak to your account manager if you want to use this capability.',
          ),
        ),
      }),
    ),
    v.description(
      'Any additional payments instructions during refund payment processing. This object is only applicable to merchants that have been enabled for PayPal Commerce Platform for Marketplaces and Platforms capability. Please speak to your account manager if you want to use this capability.',
    ),
  ),
  v.metadata({ ref: 'payment_instruction-2' }),
)

export type PaymentInstruction2 = v.InferOutput<typeof PaymentInstruction2Schema>

export const RefundRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        amount: v.intersect([
          MoneySchema,
          v.pipe(
            v.any(),
            v.description(
              'The amount to refund. To refund a portion of the captured amount, specify an amount. If amount is not specified, an amount equal to <code>captured amount - previous refunds</code> is refunded. The amount must be a positive number and in the same currency as the one in which the payment was captured.',
            ),
          ),
        ]),
        custom_id: v.pipe(
          v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(127)),
          v.description(
            'The API caller-provided external ID. Used to reconcile API caller-initiated transactions with PayPal transactions. Appears in transaction and settlement reports. The pattern is defined by an external party and supports Unicode.',
          ),
        ),
        invoice_id: v.pipe(
          v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(127)),
          v.description(
            'The API caller-provided external invoice ID for this order. The pattern is defined by an external party and supports Unicode.',
          ),
        ),
        note_to_payer: v.pipe(
          v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description(
            "The reason for the refund. Appears in both the payer's transaction history and the emails that the payer receives. The pattern is defined by an external party and supports Unicode.",
          ),
        ),
        payment_instruction: v.intersect([
          PaymentInstruction2Schema,
          v.pipe(
            v.any(),
            v.description(
              'Any additional refund instructions to be set during refund payment processing. This object is only applicable to merchants that have been enabled for PayPal Commerce Platform for Marketplaces and Platforms capability. Please speak to your account manager if you want to use this capability.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Refunds a captured payment, by ID. For a full refund, include an empty request body. For a partial refund, include an <code>amount</code> object in the request body.',
    ),
  ),
  v.metadata({ ref: 'refund_request' }),
)

export type RefundRequest = v.InferOutput<typeof RefundRequestSchema>

export const RefundStatusDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        reason: v.pipe(
          v.literal('ECHECK'),
          v.description('The reason why the refund has the `PENDING` or `FAILED` status.'),
        ),
      }),
    ),
    v.description('The details of the refund status.'),
  ),
  v.metadata({ ref: 'refund_status_details' }),
)

export type RefundStatusDetails = v.InferOutput<typeof RefundStatusDetailsSchema>

export const RefundStatusSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        status: v.pipe(
          v.picklist(['CANCELLED', 'FAILED', 'PENDING', 'COMPLETED']),
          v.description('The status of the refund.'),
          v.metadata({ readOnly: true }),
        ),
        status_details: v.intersect([
          RefundStatusDetailsSchema,
          v.pipe(
            v.any(),
            v.description('The details of the refund status.'),
            v.metadata({ readOnly: true }),
          ),
        ]),
      }),
    ),
    v.description('The refund status with details.'),
  ),
  v.metadata({ ref: 'refund_status' }),
)

export type RefundStatus = v.InferOutput<typeof RefundStatusSchema>

export const NetAmountBreakdownItemSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        payable_amount: v.intersect([
          MoneySchema,
          v.pipe(
            v.any(),
            v.description("The net amount debited from the merchant's PayPal account."),
            v.metadata({ readOnly: true }),
          ),
        ]),
        converted_amount: v.intersect([
          MoneySchema,
          v.pipe(
            v.any(),
            v.description('The converted payable amount.'),
            v.metadata({ readOnly: true }),
          ),
        ]),
        exchange_rate: v.intersect([
          ExchangeRateSchema,
          v.pipe(
            v.any(),
            v.description(
              "The exchange rate that determines the amount that was debited from the merchant's PayPal account.",
            ),
            v.metadata({ readOnly: true }),
          ),
        ]),
      }),
    ),
    v.description(
      'The net amount. Returned when the currency of the refund is different from the currency of the PayPal account where the merchant holds their funds.',
    ),
  ),
  v.metadata({ ref: 'net_amount_breakdown_item' }),
)

export type NetAmountBreakdownItem = v.InferOutput<typeof NetAmountBreakdownItemSchema>

export const RefundSchema = v.pipe(
  v.pipe(
    v.intersect([
      RefundStatusSchema,
      v.pipe(
        v.partial(
          v.object({
            id: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^[\S\s]*$/),
                v.minCodePoints(0),
                v.maxCodePoints(2147483647),
              ),
              v.description('The PayPal-generated ID for the refund.'),
              v.metadata({ readOnly: true }),
            ),
            amount: v.intersect([
              MoneySchema,
              v.pipe(
                v.any(),
                v.description('The amount that the payee refunded to the payer.'),
                v.metadata({ readOnly: true }),
              ),
            ]),
            invoice_id: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^[\S\s]*$/),
                v.minCodePoints(0),
                v.maxCodePoints(2147483647),
              ),
              v.description(
                "The API caller-provided external invoice number for this order. Appears in both the payer's transaction history and the emails that the payer receives.",
              ),
              v.metadata({ readOnly: true }),
            ),
            custom_id: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^[A-Za-z0-9-_.,]*$/),
                v.minCodePoints(1),
                v.maxCodePoints(255),
              ),
              v.description(
                'The API caller-provided external ID. Used to reconcile API caller-initiated transactions with PayPal transactions. Appears in transaction and settlement reports.',
              ),
            ),
            acquirer_reference_number: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^[a-zA-Z0-9]+$/),
                v.minCodePoints(1),
                v.maxCodePoints(36),
              ),
              v.description(
                'Reference ID issued for the card transaction. This ID can be used to track the transaction across processors, card brands and issuing banks.',
              ),
            ),
            note_to_payer: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^[\S\s]*$/),
                v.minCodePoints(0),
                v.maxCodePoints(2147483647),
              ),
              v.description(
                "The reason for the refund. Appears in both the payer's transaction history and the emails that the payer receives.",
              ),
              v.metadata({ readOnly: true }),
            ),
            seller_payable_breakdown: v.pipe(
              v.partial(
                v.object({
                  gross_amount: v.intersect([
                    MoneySchema,
                    v.pipe(
                      v.any(),
                      v.description('The amount that the payee refunded to the payer.'),
                      v.metadata({ readOnly: true }),
                    ),
                  ]),
                  paypal_fee: v.intersect([
                    MoneySchema,
                    v.pipe(
                      v.any(),
                      v.description(
                        'The PayPal fee that was refunded to the payer in the currency of the transaction. This fee might not match the PayPal fee that the payee paid when the payment was captured.',
                      ),
                      v.metadata({ readOnly: true }),
                    ),
                  ]),
                  paypal_fee_in_receivable_currency: v.intersect([
                    MoneySchema,
                    v.pipe(
                      v.any(),
                      v.description(
                        "The PayPal fee that was refunded to the payer in the receivable currency. Returned only in cases when the receivable currency is different from transaction currency. Example 'CNY'.",
                      ),
                      v.metadata({ readOnly: true }),
                    ),
                  ]),
                  net_amount: v.intersect([
                    MoneySchema,
                    v.pipe(
                      v.any(),
                      v.description(
                        "The net amount that the payee's account is debited in the transaction currency. The net amount is calculated as <code>gross_amount</code> minus <code>paypal_fee</code> minus <code>platform_fees</code>.",
                      ),
                      v.metadata({ readOnly: true }),
                    ),
                  ]),
                  net_amount_in_receivable_currency: v.intersect([
                    MoneySchema,
                    v.pipe(
                      v.any(),
                      v.description(
                        "The net amount that the payee's account is debited in the receivable currency. Returned only in cases when the receivable currency is different from transaction currency. Example 'CNY'.",
                      ),
                      v.metadata({ readOnly: true }),
                    ),
                  ]),
                  platform_fees: v.pipe(
                    v.pipe(
                      v.array(v.intersect([PlatformFeeSchema, v.any()])),
                      v.minLength(0),
                      v.maxLength(1),
                    ),
                    v.description(
                      'An array of platform or partner fees, commissions, or brokerage fees for the refund.',
                    ),
                  ),
                  net_amount_breakdown: v.pipe(
                    v.pipe(
                      v.array(v.intersect([NetAmountBreakdownItemSchema, v.any()])),
                      v.minLength(0),
                      v.maxLength(32767),
                    ),
                    v.description(
                      'An array of breakdown values for the net amount. Returned when the currency of the refund is different from the currency of the PayPal account where the payee holds their funds.',
                    ),
                    v.metadata({ readOnly: true }),
                  ),
                  total_refunded_amount: v.intersect([
                    MoneySchema,
                    v.pipe(
                      v.any(),
                      v.description(
                        'The total amount refunded from the original capture to date. For example, if a payer makes a $100 purchase and was refunded $20 a week ago and was refunded $30 in this refund, the `gross_amount` is $30 for this refund and the `total_refunded_amount` is $50.',
                      ),
                    ),
                  ]),
                }),
              ),
              v.description('The breakdown of the refund.'),
              v.metadata({ readOnly: true }),
            ),
            payer: v.intersect([
              PayeeBaseSchema,
              v.pipe(
                v.any(),
                v.description('The details associated with the merchant for this transaction.'),
                v.metadata({ readOnly: true }),
              ),
            ]),
            links: v.pipe(
              v.pipe(
                v.array(v.intersect([LinkDescription2Schema, v.any()])),
                v.minLength(0),
                v.maxLength(32767),
              ),
              v.description(
                'An array of related [HATEOAS links](/docs/api/reference/api-responses/#hateoas-links).',
              ),
              v.metadata({ readOnly: true }),
            ),
          }),
        ),
        v.description(
          'The detailed properties of the refund transaction, including identifiers, amounts, breakdowns, and associated metadata.',
        ),
      ),
      ActivityTimestampsSchema,
    ]),
    v.description('The refund information.'),
  ),
  v.metadata({ ref: 'refund' }),
)

export type Refund = v.InferOutput<typeof RefundSchema>

export const GuidSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^[A-Za-z0-9-{}(),]*$/), v.minCodePoints(1), v.maxCodePoints(68)),
    v.description('A Globally Unique Identifier (GUID) value.'),
  ),
  v.metadata({ ref: 'guid' }),
)

export type Guid = v.InferOutput<typeof GuidSchema>

export const FindEligibleMethodsRequestCustomerChannelSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        browser_type: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[0-9a-zA-Z_,. -]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(30),
          ),
          v.description('The browser used by the customer. Example: Safari, Chrome, etc.'),
        ),
        client_os: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[0-9a-zA-Z_,. -]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(30),
          ),
          v.description(
            'The operating system on the device used by the customer. Example: iOS 16.5, Android 30, etc.',
          ),
        ),
        device_type: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[0-9a-zA-Z_,. -]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(30),
          ),
          v.description(
            'The type of device used by the customer. Example: Mobile, Desktop, Tablet, etc.',
          ),
        ),
      }),
    ),
    v.description('Channel through which the request is being posted.'),
  ),
  v.metadata({ ref: 'find_eligible_methods_request_customer_channel' }),
)

export type FindEligibleMethodsRequestCustomerChannel = v.InferOutput<
  typeof FindEligibleMethodsRequestCustomerChannelSchema
>

export const FindEligibleMethodsRequestCustomerSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        country_code: v.intersect([
          CountryCode2Schema,
          v.pipe(
            v.any(),
            v.description(
              'Country from which the customer is purchasing products/services from the merchant/partner. Result will factor in local payment methods that are available in the country mentioned. Value should be in the 2-character ISO 3166-1 code format.',
            ),
          ),
        ]),
        channel: v.intersect([
          FindEligibleMethodsRequestCustomerChannelSchema,
          v.pipe(
            v.any(),
            v.description(
              'Channel through which the request is being posted. This object intends to collect information such as browser, operating system, device of the buyer. If both channel and User-Agent header are passed, data passed in the channel object takes precedence and User-Agent header will be used for information not provided in channel object.',
            ),
          ),
        ]),
        id: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-9a-zA-Z_-]+$/), v.minCodePoints(1), v.maxCodePoints(36)),
          v.description(
            "The unique ID for a customer in merchant's or partner's system of records.",
          ),
        ),
        email: EmailAddressSchema,
        phone: v.intersect([
          Phone2Schema,
          v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
        ]),
      }),
    ),
    v.description('Customer who is making a purchase from the merchant/partner.'),
  ),
  v.metadata({ ref: 'find_eligible_methods_request_customer' }),
)

export type FindEligibleMethodsRequestCustomer = v.InferOutput<
  typeof FindEligibleMethodsRequestCustomerSchema
>

export const EligibilityPurchaseUnitRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ amount: AmountWithBreakdownSchema, payee: PayeeSchema })),
    v.description('Purchase unit for payment eligibility.'),
  ),
  v.metadata({ ref: 'eligibility_purchase_unit_request' }),
)

export type EligibilityPurchaseUnitRequest = v.InferOutput<
  typeof EligibilityPurchaseUnitRequestSchema
>

export const PaymentMethodSchema = v.pipe(
  v.pipe(
    v.picklist(['PAYPAL', 'VENMO', 'PAYPAL_CREDIT', 'PAYPAL_PAY_LATER']),
    v.description('Set of unique payment methods.'),
  ),
  v.metadata({ ref: 'payment_method' }),
)

export type PaymentMethod = v.InferOutput<typeof PaymentMethodSchema>

export const FindEligibleMethodsRequestPreferencesSchema = v.pipe(
  v.pipe(
    v.object({
      payment_flow: v.optional(
        v.pipe(
          v.picklist([
            'ONE_TIME_PAYMENT',
            'RECURRING_PAYMENT',
            'VAULT_WITH_PAYMENT',
            'VAULT_WITHOUT_PAYMENT',
          ]),
          v.description(
            'This field specifies the payment flow, expected to provide a hint about which payment action the customer is intending to perform.',
          ),
        ),
      ),
      include_account_details: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'If this value is set to true, response will include confirmation if the customer has PayPal and/or Venmo accounts if they are eligible payment methods. Value defaults to false.',
        ),
      ),
      include_vault_tokens: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'If this value is set to true, response will include vaulted token information if the eligible funding source has any instrument vaulted for the customer. Value defaults to false.',
        ),
      ),
      payment_source_constraint: v.optional(
        v.pipe(
          v.object({
            constraint_type: v.pipe(
              v.picklist(['INCLUDE', 'EXCLUDE']),
              v.description(
                'Constraint type defines whether given payment sources needs to be included or excluded.',
              ),
            ),
            payment_sources: v.pipe(
              v.pipe(v.array(PaymentMethodSchema), v.minLength(1), v.maxLength(75)),
              v.description(
                'Set of unique payment methods that will be included/excluded for eligibility assessment.',
              ),
            ),
          }),
          v.description(
            'Payment source constraint defines the payment methods that needs to be included/excluded for eligibility assessment. If not passed, all payment methods will be assessed for eligibility.',
          ),
        ),
      ),
    }),
    v.description('Preferences of merchant/partner consuming the API.'),
  ),
  v.metadata({ ref: 'find_eligible_methods_request_preferences' }),
)

export type FindEligibleMethodsRequestPreferences = v.InferOutput<
  typeof FindEligibleMethodsRequestPreferencesSchema
>

export const FindEligibleMethodsRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        customer: FindEligibleMethodsRequestCustomerSchema,
        purchase_units: v.pipe(
          v.pipe(v.array(EligibilityPurchaseUnitRequestSchema), v.minLength(1), v.maxLength(10)),
          v.description('Array of purchase units.'),
        ),
        preferences: FindEligibleMethodsRequestPreferencesSchema,
      }),
    ),
    v.description('Request to get list of eligible payment methods.'),
  ),
  v.metadata({ ref: 'find_eligible_methods_request' }),
)

export type FindEligibleMethodsRequest = v.InferOutput<typeof FindEligibleMethodsRequestSchema>

export const CreditProductButtonCodeSchema = v.pipe(
  v.pipe(
    v.picklist(['CREDIT', 'PAYLATER', 'PAY_IN_3', 'PAY_IN_4']),
    v.description(
      'The button code corresponding to a particular product or set of products. The values followed are defined by the SDK team.',
    ),
  ),
  v.metadata({ ref: 'credit_product_button_code' }),
)

export type CreditProductButtonCode = v.InferOutput<typeof CreditProductButtonCodeSchema>

export const PaymentMethodCommonSchema = v.pipe(
  v.pipe(
    v.object({
      can_be_vaulted: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'Indicates if the payment method can be vaulted or not. A true value indicates the payment method can be vaulted using our vaults product. If false, vaulting is not currently supported for this payment method.',
        ),
      ),
      country_code: v.optional(
        v.intersect([
          CountryCode2Schema,
          v.pipe(
            v.any(),
            v.description("Returns a country_code which is derived from the buyer's country."),
          ),
        ]),
      ),
      product_code: v.optional(
        v.intersect([
          CreditProductButtonCodeSchema,
          v.pipe(v.any(), v.description('Returns a product code.')),
        ]),
      ),
    }),
    v.description('Common response fields for all payment methods.'),
  ),
  v.metadata({ ref: 'payment_method_common' }),
)

export type PaymentMethodCommon = v.InferOutput<typeof PaymentMethodCommonSchema>

export const PaymentMethodEligibleInPaypalNetworkSchema = v.pipe(
  v.pipe(
    v.boolean(),
    v.description(
      'Flag that indicates if the customer is in the PayPal network. This value will be included in the response if the include_account_details flag is set to "true" in the API request.',
    ),
  ),
  v.metadata({ ref: 'payment_method_eligible_in_paypal_network' }),
)

export type PaymentMethodEligibleInPaypalNetwork = v.InferOutput<
  typeof PaymentMethodEligibleInPaypalNetworkSchema
>

export const PaypalSchema = v.pipe(
  v.pipe(
    v.intersect([
      PaymentMethodCommonSchema,
      v.object({
        eligible_in_paypal_network: v.optional(PaymentMethodEligibleInPaypalNetworkSchema),
        recommended: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Indicates if the payment method is recommended or not. A true value indicates the customer is payment ready and this payment method may be presented upfront.',
          ),
        ),
        recommended_priority: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(3)),
            v.description(
              'This value is included in the response when recommended is true for a payment method. It indicates the priority of recommendation for payment readiness of eligible payment methods with lowest number taking the highest precedence.',
            ),
          ),
        ),
      }),
    ]),
    v.description('Response for PayPal.'),
  ),
  v.metadata({ ref: 'paypal' }),
)

export type Paypal = v.InferOutput<typeof PaypalSchema>

export const VenmoSchema = v.pipe(
  v.pipe(
    v.intersect([
      PaymentMethodCommonSchema,
      v.object({
        eligible_in_paypal_network: v.optional(PaymentMethodEligibleInPaypalNetworkSchema),
        recommended: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Indicates if the payment method is recommended or not. A true value indicates the customer is payment ready and this payment method may be presented upfront.',
          ),
        ),
        recommended_priority: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(3)),
            v.description(
              'This value is included in the response when recommended is true for a payment method. It indicates the priority of recommendation for payment readiness of eligible payment methods with lowest number taking the highest precedence.',
            ),
          ),
        ),
      }),
    ]),
    v.description('Response for Venmo.'),
  ),
  v.metadata({ ref: 'venmo' }),
)

export type Venmo = v.InferOutput<typeof VenmoSchema>

export const PaymentMethodsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        paypal: v.intersect([
          PaypalSchema,
          v.pipe(v.any(), v.description('PayPal payment method.')),
        ]),
        venmo: v.intersect([VenmoSchema, v.pipe(v.any(), v.description('Venmo payment method.'))]),
        paypal_credit: v.intersect([
          PaymentMethodCommonSchema,
          v.pipe(v.any(), v.description('PayPal Credit payment method.')),
        ]),
        paypal_pay_later: v.intersect([
          PaymentMethodCommonSchema,
          v.pipe(v.any(), v.description('PayPal Pay Later payment method.')),
        ]),
      }),
    ),
    v.description('List of payment methods.'),
  ),
  v.metadata({ ref: 'payment_methods' }),
)

export type PaymentMethods = v.InferOutput<typeof PaymentMethodsSchema>

export const PayerBaseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        email_address: v.intersect([
          EmailSchema,
          v.pipe(v.any(), v.description('The email address of the payer.')),
        ]),
        payer_id: v.intersect([
          AccountId2Schema,
          v.pipe(
            v.any(),
            v.description('The PayPal-assigned ID for the payer.'),
            v.metadata({ readOnly: true }),
          ),
        ]),
      }),
    ),
    v.description(
      'The customer who approves and pays for the order. The customer is also known as the payer.',
    ),
  ),
  v.metadata({ ref: 'payer_base' }),
)

export type PayerBase = v.InferOutput<typeof PayerBaseSchema>

export const VenmoPaymentTokenInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        user_name: v.pipe(
          v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]*$/), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description('The Venmo username, as chosen by the user.'),
        ),
      }),
    ),
    v.description('Payment Token info for Venmo payment source.'),
  ),
  v.metadata({ ref: 'venmo_payment_token_info' }),
)

export type VenmoPaymentTokenInfo = v.InferOutput<typeof VenmoPaymentTokenInfoSchema>

export const PaymentTokenSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-9a-zA-Z_-]+$/), v.minCodePoints(7), v.maxCodePoints(36)),
          v.description('The PayPal-generated ID for the vault token.'),
        ),
        payment_source: v.pipe(
          v.partial(
            v.object({
              paypal: v.intersect([
                PayerBaseSchema,
                v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
              ]),
              venmo: VenmoPaymentTokenInfoSchema,
            }),
          ),
          v.description('The vaulted payment method details.'),
        ),
        links: v.pipe(
          v.pipe(v.array(LinkDescriptionSchema), v.minLength(1), v.maxLength(32)),
          v.description('An array of related [HATEOAS links](/api/rest/responses/#hateoas).'),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description('Vaulted instrument for a payment-method.'),
  ),
  v.metadata({ ref: 'payment_token' }),
)

export type PaymentToken = v.InferOutput<typeof PaymentTokenSchema>

export const FindEligibleMethodsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        eligible_methods: v.intersect([
          PaymentMethodsSchema,
          v.pipe(v.any(), v.description('List of payment methods that are eligible.')),
        ]),
        payment_tokens: v.pipe(
          v.pipe(
            v.array(
              v.intersect([PaymentTokenSchema, v.pipe(v.any(), v.description('Payment Token.'))]),
            ),
            v.minLength(1),
            v.maxLength(64),
          ),
          v.description(
            'Payment tokens for vaulted instruments, if available. This object will be included only if include_vault_tokens is set to true in the request.',
          ),
        ),
      }),
    ),
    v.description('Eligible payment methods along with applicable vault tokens, if requested.'),
  ),
  v.metadata({ ref: 'find_eligible_methods_response' }),
)

export type FindEligibleMethodsResponse = v.InferOutput<typeof FindEligibleMethodsResponseSchema>

export const PaypalRequestIdParamsSchema = resolver(
  v.pipe(
    v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(10000)),
    v.description('A unique ID identifying the request header for idempotency purposes.'),
  ),
)
export const AuthorizationParamsSchema = resolver(StandardHeaderSchemaSchema)
export const PaypalAuthAssertionParamsSchema = resolver(
  v.pipe(
    v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(10000)),
    v.description(
      'Header for an API client-provided JWT assertion that identifies the merchant. Establishing the consent to act-on-behalf of a merchant is a prerequisite for using this header.',
    ),
  ),
)
export const UserAgentParamsSchema = resolver(StandardHeaderSchemaSchema)
export const PaypalClientMetadataIdParamsSchema = resolver(GuidSchema)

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
      schema: resolver(ErrorSchema),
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
      schema: resolver(ErrorSchema),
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
      schema: resolver(ErrorSchema),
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
      schema: resolver(ErrorSchema),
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
      schema: resolver(ErrorSchema),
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
              v.pipe(
                v.partial(
                  v.object({
                    id: v.pipe(
                      v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(255)),
                      v.description('The ID of the webhook event notification.'),
                    ),
                    event_version: v.pipe(
                      v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(50)),
                      v.description('The version of the event.'),
                    ),
                    create_time: v.pipe(
                      DateTimeSchema,
                      v.description(
                        'The date and time when the webhook event notification was created.',
                      ),
                    ),
                    resource_type: v.pipe(
                      v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(100)),
                      v.description(
                        'The name of the resource related to the webhook notification event.',
                      ),
                    ),
                    resource_version: v.pipe(
                      v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(50)),
                      v.description('The version of the resource.'),
                    ),
                    event_type: v.pipe(
                      v.literal('PAYMENT.AUTHORIZATION.CREATED'),
                      v.description('The event that triggered the webhook event notification.'),
                    ),
                    summary: v.pipe(
                      v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(500)),
                      v.description('A summary description for the event notification.'),
                    ),
                    resource: Authorization2Schema,
                    links: v.pipe(
                      v.pipe(v.array(LinkDescription2Schema), v.minLength(1), v.maxLength(10)),
                      v.description('An array of request-related HATEOAS links.'),
                    ),
                  }),
                ),
                v.description('Webhook event notification for authorization created.'),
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
              schema: resolver(ErrorSchema),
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
              v.pipe(
                v.partial(
                  v.object({
                    id: v.pipe(
                      v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(255)),
                      v.description('The ID of the webhook event notification.'),
                    ),
                    event_version: v.pipe(
                      v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(50)),
                      v.description('The version of the event.'),
                    ),
                    create_time: v.pipe(
                      DateTimeSchema,
                      v.description(
                        'The date and time when the webhook event notification was created.',
                      ),
                    ),
                    resource_type: v.pipe(
                      v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(100)),
                      v.description(
                        'The name of the resource related to the webhook notification event.',
                      ),
                    ),
                    resource_version: v.pipe(
                      v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(50)),
                      v.description('The version of the resource.'),
                    ),
                    event_type: v.pipe(
                      v.literal('PAYMENT.CAPTURE.COMPLETED'),
                      v.description('The event that triggered the webhook event notification.'),
                    ),
                    summary: v.pipe(
                      v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(500)),
                      v.description('A summary description for the event notification.'),
                    ),
                    resource: Capture2Schema,
                    links: v.pipe(
                      v.pipe(v.array(LinkDescription2Schema), v.minLength(1), v.maxLength(10)),
                      v.description('An array of request-related HATEOAS links.'),
                    ),
                  }),
                ),
                v.description('Webhook event notification for capture completed.'),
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
              schema: resolver(ErrorSchema),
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
              v.pipe(
                v.partial(
                  v.object({
                    id: v.pipe(
                      v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(255)),
                      v.description('The ID of the webhook event notification.'),
                    ),
                    event_version: v.pipe(
                      v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(50)),
                      v.description('The version of the event.'),
                    ),
                    create_time: v.pipe(
                      DateTimeSchema,
                      v.description(
                        'The date and time when the webhook event notification was created.',
                      ),
                    ),
                    resource_type: v.pipe(
                      v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(100)),
                      v.description(
                        'The name of the resource related to the webhook notification event.',
                      ),
                    ),
                    resource_version: v.pipe(
                      v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(50)),
                      v.description('The version of the resource.'),
                    ),
                    event_type: v.pipe(
                      v.literal('PAYMENT.CAPTURE.DECLINED'),
                      v.description('The event that triggered the webhook event notification.'),
                    ),
                    summary: v.pipe(
                      v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(500)),
                      v.description('A summary description for the event notification.'),
                    ),
                    resource: Capture2Schema,
                    links: v.pipe(
                      v.pipe(v.array(LinkDescription2Schema), v.minLength(1), v.maxLength(10)),
                      v.description('An array of request-related HATEOAS links.'),
                    ),
                  }),
                ),
                v.description('Webhook event notification for capture declined.'),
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
              schema: resolver(ErrorSchema),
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
              v.pipe(
                v.partial(
                  v.object({
                    id: v.pipe(
                      v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(255)),
                      v.description('The ID of the webhook event notification.'),
                    ),
                    event_version: v.pipe(
                      v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(50)),
                      v.description('The version of the event.'),
                    ),
                    create_time: v.pipe(
                      DateTimeSchema,
                      v.description(
                        'The date and time when the webhook event notification was created.',
                      ),
                    ),
                    resource_type: v.pipe(
                      v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(100)),
                      v.description(
                        'The name of the resource related to the webhook notification event.',
                      ),
                    ),
                    resource_version: v.pipe(
                      v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(50)),
                      v.description('The version of the resource.'),
                    ),
                    event_type: v.pipe(
                      v.literal('PAYMENT.CAPTURE.PENDING'),
                      v.description('The event that triggered the webhook event notification.'),
                    ),
                    summary: v.pipe(
                      v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(500)),
                      v.description('A summary description for the event notification.'),
                    ),
                    resource: Capture2Schema,
                    links: v.pipe(
                      v.pipe(v.array(LinkDescription2Schema), v.minLength(1), v.maxLength(10)),
                      v.description('An array of request-related HATEOAS links.'),
                    ),
                  }),
                ),
                v.description(
                  'Webhook event notification for capture pending due to incomplete KYC.',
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
              schema: resolver(ErrorSchema),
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
              v.pipe(
                v.partial(
                  v.object({
                    id: v.pipe(
                      v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(255)),
                      v.description('The ID of the webhook event notification.'),
                    ),
                    event_version: v.pipe(
                      v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(50)),
                      v.description('The version of the event.'),
                    ),
                    create_time: v.pipe(
                      DateTimeSchema,
                      v.description(
                        'The date and time when the webhook event notification was created.',
                      ),
                    ),
                    resource_type: v.pipe(
                      v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(100)),
                      v.description(
                        'The name of the resource related to the webhook notification event.',
                      ),
                    ),
                    resource_version: v.pipe(
                      v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(50)),
                      v.description('The version of the resource.'),
                    ),
                    event_type: v.pipe(
                      v.literal('PAYMENT.AUTHORIZATION.VOIDED'),
                      v.description('The event that triggered the webhook event notification.'),
                    ),
                    summary: v.pipe(
                      v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(500)),
                      v.description('A summary description for the event notification.'),
                    ),
                    resource: Authorization2Schema,
                    links: v.pipe(
                      v.pipe(v.array(LinkDescription2Schema), v.minLength(1), v.maxLength(10)),
                      v.description('An array of request-related HATEOAS links.'),
                    ),
                  }),
                ),
                v.description('Webhook event notification for authorization voided.'),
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
              schema: resolver(ErrorSchema),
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
              v.pipe(
                v.partial(
                  v.object({
                    id: v.pipe(
                      v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(255)),
                      v.description('The ID of the webhook event notification.'),
                    ),
                    event_version: v.pipe(
                      v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(50)),
                      v.description('The version of the event.'),
                    ),
                    create_time: v.pipe(
                      DateTimeSchema,
                      v.description(
                        'The date and time when the webhook event notification was created.',
                      ),
                    ),
                    resource_type: v.pipe(
                      v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(100)),
                      v.description(
                        'The name of the resource related to the webhook notification event.',
                      ),
                    ),
                    resource_version: v.pipe(
                      v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(50)),
                      v.description('The version of the resource.'),
                    ),
                    event_type: v.pipe(
                      v.literal('PAYMENT.AUTHORIZATION.VOIDED'),
                      v.description('The event that triggered the webhook event notification.'),
                    ),
                    summary: v.pipe(
                      v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(500)),
                      v.description('A summary description for the event notification.'),
                    ),
                    resource: Authorization2Schema,
                    links: v.pipe(
                      v.pipe(v.array(LinkDescription2Schema), v.minLength(1), v.maxLength(10)),
                      v.description('An array of request-related HATEOAS links.'),
                    ),
                  }),
                ),
                v.description('Webhook event notification for authorization voided due to expiry.'),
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
              schema: resolver(ErrorSchema),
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
              v.pipe(
                v.partial(
                  v.object({
                    id: v.pipe(
                      v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(255)),
                      v.description('The ID of the webhook event notification.'),
                    ),
                    event_version: v.pipe(
                      v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(50)),
                      v.description('The version of the event.'),
                    ),
                    create_time: v.pipe(
                      DateTimeSchema,
                      v.description(
                        'The date and time when the webhook event notification was created.',
                      ),
                    ),
                    resource_type: v.pipe(
                      v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(100)),
                      v.description(
                        'The name of the resource related to the webhook notification event.',
                      ),
                    ),
                    resource_version: v.pipe(
                      v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(50)),
                      v.description('The version of the resource.'),
                    ),
                    event_type: v.pipe(
                      v.literal('PAYMENT.CAPTURE.REFUNDED'),
                      v.description('The event that triggered the webhook event notification.'),
                    ),
                    summary: v.pipe(
                      v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(500)),
                      v.description('A summary description for the event notification.'),
                    ),
                    resource: RefundSchema,
                    links: v.pipe(
                      v.pipe(v.array(LinkDescription2Schema), v.minLength(1), v.maxLength(10)),
                      v.description('An array of request-related HATEOAS links.'),
                    ),
                  }),
                ),
                v.description('Webhook event notification for capture refunded.'),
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
              schema: resolver(ErrorSchema),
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
              v.pipe(
                v.partial(
                  v.object({
                    id: v.pipe(
                      v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(255)),
                      v.description('The ID of the webhook event notification.'),
                    ),
                    event_version: v.pipe(
                      v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(50)),
                      v.description('The version of the event.'),
                    ),
                    create_time: v.pipe(
                      DateTimeSchema,
                      v.description(
                        'The date and time when the webhook event notification was created.',
                      ),
                    ),
                    resource_type: v.pipe(
                      v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(100)),
                      v.description(
                        'The name of the resource related to the webhook notification event.',
                      ),
                    ),
                    resource_version: v.pipe(
                      v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(50)),
                      v.description('The version of the resource.'),
                    ),
                    event_type: v.pipe(
                      v.literal('PAYMENT.REFUND.COMPLETED'),
                      v.description('The event that triggered the webhook event notification.'),
                    ),
                    summary: v.pipe(
                      v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(500)),
                      v.description('A summary description for the event notification.'),
                    ),
                    resource: RefundSchema,
                    links: v.pipe(
                      v.pipe(v.array(LinkDescription2Schema), v.minLength(1), v.maxLength(10)),
                      v.description('An array of request-related HATEOAS links.'),
                    ),
                  }),
                ),
                v.description('Webhook event notification for refund completed.'),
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
              schema: resolver(ErrorSchema),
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
              v.pipe(
                v.partial(
                  v.object({
                    context_id: v.pipe(
                      v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(255)),
                      v.description('The context ID for the payment verification.'),
                    ),
                    idempotent: v.pipe(
                      v.boolean(),
                      v.description('Indicates if the operation is idempotent.'),
                    ),
                  }),
                ),
                v.description('Webhook event notification for payment verification verified.'),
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
              schema: resolver(ErrorSchema),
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
              v.pipe(
                v.partial(
                  v.object({
                    context_id: v.pipe(
                      v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(255)),
                      v.description('The context ID for the payment verification.'),
                    ),
                    idempotent: v.pipe(
                      v.boolean(),
                      v.description('Indicates if the operation is idempotent.'),
                    ),
                  }),
                ),
                v.description('Webhook event notification for payment verification failed.'),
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
              schema: resolver(ErrorSchema),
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
