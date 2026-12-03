import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const StandardHeaderSchemaSchema = z
  .string()
  .regex(/^.*$/)
  .min(1)
  .max(16000)
  .meta({
    description:
      'Standard headers are generally less restrictive in structure due to historical precedent across browsers, etc. This is a common schema for use in defining most standard headers.',
  })

export type StandardHeaderSchema = z.infer<typeof StandardHeaderSchemaSchema>

export const EmailAddressSchema = z
  .string()
  .regex(
    /^(?:[A-Za-z0-9!#$%&'*+\/=?^_`{|}~-]+(?:\.[A-Za-z0-9!#$%&'*+\/=?^_`{|}~-]+)*|"(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21\x23-\x5b\x5d-\x7f]|\\[\x01-\x09\x0b\x0c\x0e-\x7f])*")@(?:(?:[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?\.)+[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?|\[(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?|[A-Za-z0-9-]*[A-Za-z0-9]:(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21-\x5a\x53-\x7f]|\\[\x01-\x09\x0b\x0c\x0e-\x7f])+)\])$/,
  )
  .min(3)
  .max(254)
  .meta({
    description:
      'The internationalized email address.<blockquote><strong>Note:</strong> Up to 64 characters are allowed before and 255 characters are allowed after the <code>@</code> sign. However, the generally accepted maximum length for an email address is 254 characters. The pattern verifies that an unquoted <code>@</code> sign exists.</blockquote>',
  })

export type EmailAddress = z.infer<typeof EmailAddressSchema>

export const CardBrandSchema = z
  .enum([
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
  ])
  .meta({
    description: 'The card network or brand. Applies to credit, debit, gift, and payment cards.',
  })

export type CardBrand = z.infer<typeof CardBrandSchema>

export const EmailSchema = z
  .string()
  .regex(
    /^.*(?:[a-zA-Z0-9!#$%&'*+\/=?^_`{|}~-]+(?:\.[a-zA-Z0-9!#$%&'*+\/=?^_`{|}~-]+)*|(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21\x23-\x5b\x5d-\x7f]|\[\x01-\x09\x0b\x0c\x0e-\x7f])*")@(?:(?:[a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?\.)+[a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?|\[(?:(?:(2(5[0-5]|[0-4][0-9])|1[0-9][0-9]|[1-9]?[0-9]))\.){3}(?:(2(5[0-5]|[0-4][0-9])|1[0-9][0-9]|[1-9]?[0-9])|[a-zA-Z0-9-]*[a-zA-Z0-9]:(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21-\x5a\x53-\x7f]|\[\x01-\x09\x0b\x0c\x0e-\x7f])+)\]).*$/,
  )
  .min(3)
  .max(254)
  .meta({
    description:
      'The internationalized email address.<blockquote><strong>Note:</strong> Up to 64 characters are allowed before and 255 characters are allowed after the <code>@</code> sign. However, the generally accepted maximum length for an email address is 254 characters. The pattern verifies that an unquoted <code>@</code> sign exists.</blockquote>',
  })

export type Email = z.infer<typeof EmailSchema>

export const NetworkTransactionSchema = z
  .object({
    id: z
      .string()
      .regex(/^[a-zA-Z0-9-_@.:&+=*^'~#!$%()]+$/)
      .min(9)
      .max(36)
      .meta({
        description:
          'Transaction reference id returned by the scheme. For Visa and Amex, this is the "Tran id" field in response. For MasterCard, this is the "BankNet reference id" field in response. For Discover, this is the "NRID" field in response. The pattern we expect for this field from Visa/Amex/CB/Discover is numeric, Mastercard/BNPP is alphanumeric and Paysecure is alphanumeric with special character -.',
      })
      .exactOptional(),
    date: z
      .string()
      .regex(/^[0-9]+$/)
      .length(4)
      .meta({
        description:
          'The date that the transaction was authorized by the scheme. This field may not be returned for all networks. MasterCard refers to this field as "BankNet reference date". For some specific networks, such as MasterCard and Discover, this date field is mandatory when the `previous_network_transaction_reference_id` is passed.',
      })
      .exactOptional(),
    network: z
      .intersection(
        CardBrandSchema,
        z
          .any()
          .meta({
            description: 'Name of the card network through which the transaction was routed.',
          }),
      )
      .exactOptional(),
    acquirer_reference_number: z
      .string()
      .regex(/^[a-zA-Z0-9]+$/)
      .min(1)
      .max(36)
      .meta({
        description:
          'Reference ID issued for the card transaction. This ID can be used to track the transaction across processors, card brands and issuing banks.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Reference values used by the card network to identify a transaction.' })

export type NetworkTransaction = z.infer<typeof NetworkTransactionSchema>

export const CurrencyCodeSchema = z
  .string()
  .regex(/^[\S\s]*$/)
  .length(3)
  .meta({
    description:
      'The [three-character ISO-4217 currency code](/api/rest/reference/currency-codes/) that identifies the currency.',
  })

export type CurrencyCode = z.infer<typeof CurrencyCodeSchema>

export const MoneySchema = z
  .object({
    currency_code: CurrencyCodeSchema,
    value: z
      .string()
      .regex(/^((-?[0-9]+)|(-?([0-9]+)?[.][0-9]+))$/)
      .min(0)
      .max(32)
      .meta({
        description:
          'The value, which might be:<ul><li>An integer for currencies like `JPY` that are not typically fractional.</li><li>A decimal fraction for currencies like `TND` that are subdivided into thousandths.</li></ul>For the required number of decimal places for a currency code, see [Currency Codes](/api/rest/reference/currency-codes/).',
      }),
  })
  .meta({
    description:
      'The currency and amount for a financial transaction, such as a balance or payment due.',
  })

export type Money = z.infer<typeof MoneySchema>

export const DateTimeSchema = z
  .string()
  .regex(
    /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
  )
  .min(20)
  .max(64)
  .meta({
    description:
      'The date and time, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). Seconds are required while fractional seconds are optional.<blockquote><strong>Note:</strong> The regular expression provides guidance but does not reject all invalid dates.</blockquote>',
  })

export type DateTime = z.infer<typeof DateTimeSchema>

export const CountryCode2Schema = z
  .string()
  .regex(/^([A-Z]{2}|C2)$/)
  .length(2)
  .meta({
    description:
      'The [two-character ISO 3166-1 code](/api/rest/reference/country-codes/) that identifies the country or region.<blockquote><strong>Note:</strong> The country code for Great Britain is <code>GB</code> and not <code>UK</code> as used in the top-level domain names for that country. Use the `C2` country code for China worldwide for comparable uncontrolled price (CUP) method, bank card, and cross-border transactions.</blockquote>',
  })

export type CountryCode2 = z.infer<typeof CountryCode2Schema>

export const Phone2Schema = z
  .object({
    country_code: z
      .string()
      .regex(/^[0-9]{1,3}?$/)
      .min(1)
      .max(3)
      .meta({
        description:
          'The country calling code (CC), in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). The combined length of the CC and the national number must not be greater than 15 digits. The national number consists of a national destination code (NDC) and subscriber number (SN).',
      }),
    national_number: z
      .string()
      .regex(/^[0-9]{1,14}?$/)
      .min(1)
      .max(14)
      .meta({
        description:
          'The national number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). The combined length of the country calling code (CC) and the national number must not be greater than 15 digits. The national number consists of a national destination code (NDC) and subscriber number (SN).',
      }),
    extension_number: z
      .string()
      .regex(/^[0-9]{1,15}?$/)
      .min(1)
      .max(15)
      .meta({ description: 'The extension number.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The phone number in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en).',
  })

export type Phone2 = z.infer<typeof Phone2Schema>

export const DiscountWithBreakdownSchema = z
  .intersection(MoneySchema, z.object({}))
  .meta({
    description:
      'The discount amount and currency code. For list of supported currencies and decimal precision, see the PayPal REST APIs <a href="/docs/integration/direct/rest/currency-codes/">Currency Codes</a>.',
  })

export type DiscountWithBreakdown = z.infer<typeof DiscountWithBreakdownSchema>

export const AmountBreakdownSchema = z
  .object({
    item_total: z
      .intersection(
        MoneySchema,
        z
          .any()
          .meta({
            description:
              'The subtotal for all items. Required if the request includes `purchase_units[].items[].unit_amount`. Must equal the sum of `(items[].unit_amount * items[].quantity)` for all items. <code>item_total.value</code> can not be a negative number.',
          }),
      )
      .exactOptional(),
    shipping: z
      .intersection(
        MoneySchema,
        z
          .any()
          .meta({
            description:
              'The shipping fee for all items within a given `purchase_unit`. <code>shipping.value</code> can not be a negative number.',
          }),
      )
      .exactOptional(),
    handling: z
      .intersection(
        MoneySchema,
        z
          .any()
          .meta({
            description:
              'The handling fee for all items within a given `purchase_unit`. <code>handling.value</code> can not be a negative number.',
          }),
      )
      .exactOptional(),
    tax_total: z
      .intersection(
        MoneySchema,
        z
          .any()
          .meta({
            description:
              'The total tax for all items. Required if the request includes `purchase_units.items.tax`. Must equal the sum of `(items[].tax * items[].quantity)` for all items. <code>tax_total.value</code> can not be a negative number.',
          }),
      )
      .exactOptional(),
    insurance: z
      .intersection(
        MoneySchema,
        z
          .any()
          .meta({
            description:
              'The insurance fee for all items within a given `purchase_unit`. <code>insurance.value</code> can not be a negative number.',
          }),
      )
      .exactOptional(),
    shipping_discount: z
      .intersection(
        MoneySchema,
        z
          .any()
          .meta({
            description:
              'The shipping discount for all items within a given `purchase_unit`. <code>shipping_discount.value</code> can not be a negative number.',
          }),
      )
      .exactOptional(),
    discount: z
      .intersection(
        DiscountWithBreakdownSchema,
        z
          .any()
          .meta({
            description:
              'The discount for all items within a given `purchase_unit`. <code>discount.value</code> can not be a negative number.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The breakdown of the amount. Breakdown provides details such as total item amount, total tax amount, shipping, handling, insurance, and discounts, if any.',
  })

export type AmountBreakdown = z.infer<typeof AmountBreakdownSchema>

export const AmountWithBreakdownSchema = z
  .intersection(MoneySchema, z.object({ breakdown: AmountBreakdownSchema.exactOptional() }))
  .meta({
    description:
      'The total order amount with an optional breakdown that provides details, such as the total item amount, total tax amount, shipping, handling, insurance, and discounts, if any.<br/>If you specify `amount.breakdown`, the amount equals `item_total` plus `tax_total` plus `shipping` plus `handling` plus `insurance` minus `shipping_discount` minus discount.<br/>The amount must be a positive number. For listed of supported currencies and decimal precision, see the PayPal REST APIs <a href="/docs/integration/direct/rest/currency-codes/">Currency Codes</a>.',
  })

export type AmountWithBreakdown = z.infer<typeof AmountWithBreakdownSchema>

export const AccountId2Schema = z
  .string()
  .regex(/^[2-9A-HJ-NP-Z]{13}$/)
  .length(13)
  .meta({ description: 'The account identifier for a PayPal account.' })

export type AccountId2 = z.infer<typeof AccountId2Schema>

export const PayeeBaseSchema = z
  .object({
    email_address: z
      .intersection(EmailSchema, z.any().meta({ description: 'The email address of merchant.' }))
      .exactOptional(),
    merchant_id: z
      .intersection(
        AccountId2Schema,
        z.any().meta({ description: 'The encrypted PayPal account ID of the merchant.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The details for the merchant who receives the funds and fulfills the order. The merchant is also known as the payee.',
  })

export type PayeeBase = z.infer<typeof PayeeBaseSchema>

export const PayeeSchema = z
  .intersection(PayeeBaseSchema, z.object({}))
  .meta({
    description:
      'The merchant who receives the funds and fulfills the order. The merchant is also known as the payee.',
  })

export type Payee = z.infer<typeof PayeeSchema>

export const LinkSchemaSchema = z
  .object({
    additionalItems: z.object({}).meta({ description: 'Any additional items.' }).exactOptional(),
    dependencies: z.object({}).meta({ description: 'The dependencies.' }).exactOptional(),
    items: z.object({}).meta({ description: 'An item.' }).exactOptional(),
    definitions: z.object({}).meta({ description: 'Definitions.' }).exactOptional(),
    patternProperties: z
      .object({})
      .meta({ description: 'The pattern properties.' })
      .exactOptional(),
    properties: z.object({}).meta({ description: 'The properties.' }).exactOptional(),
    allOf: z
      .array(
        z.object({}).meta({ description: 'A sub-schema against which the data must validate.' }),
      )
      .min(0)
      .max(32767)
      .meta({
        description: 'An array of sub-schemas. The data must validate against all sub-schemas.',
      })
      .exactOptional(),
    anyOf: z
      .array(
        z.object({}).meta({ description: 'A sub-schema against which the data must validate.' }),
      )
      .min(0)
      .max(32767)
      .meta({
        description:
          'An array of sub-schemas. The data must validate against one or more sub-schemas.',
      })
      .exactOptional(),
    oneOf: z
      .array(
        z.object({}).meta({ description: 'A sub-schema against which the data must validate.' }),
      )
      .min(0)
      .max(32767)
      .meta({
        description: 'An array of sub-schemas. The data must validate against one sub-schema.',
      })
      .exactOptional(),
    not: z.object({}).meta({ description: 'Not.' }).exactOptional(),
    links: z
      .array(z.object({}).meta({ description: 'A link.', readOnly: true }))
      .min(0)
      .max(32767)
      .meta({ description: 'An array of links.', readOnly: true })
      .exactOptional(),
    fragmentResolution: z
      .string()
      .regex(/^[\S\s]*$/)
      .min(0)
      .max(2147483647)
      .meta({ description: 'The fragment resolution.' })
      .exactOptional(),
    media: z
      .object({
        type: z
          .string()
          .regex(/^[\S\s]*$/)
          .min(0)
          .max(2147483647)
          .meta({
            description:
              'The media type. See [Multipurpose Internet Mail Extensions (MIME) Part Two: Media Types](https://tools.ietf.org/html/rfc2046).',
          })
          .exactOptional(),
        binaryEncoding: z
          .string()
          .regex(/^[\S\s]*$/)
          .min(0)
          .max(2147483647)
          .meta({
            description:
              'The content-encoding scheme. See [Multipurpose Internet Mail Extensions (MIME) Part One: Format of Internet Message Bodies](https://tools.ietf.org/html/rfc2045).',
          })
          .exactOptional(),
      })
      .meta({ description: 'The media type and context-encoding scheme.' })
      .exactOptional(),
    pathStart: z
      .url()
      .min(0)
      .max(2147483647)
      .meta({
        description: "To apply this schema to the instances' URIs, start the URIs with this value.",
      })
      .exactOptional(),
  })
  .meta({ description: 'The request data or link target.' })

export type LinkSchema = z.infer<typeof LinkSchemaSchema>

export const LinkDescriptionSchema = z
  .object({
    href: z
      .string()
      .regex(/^[\S\s]*$/)
      .min(0)
      .max(2147483647)
      .meta({
        description:
          'The complete target URL. To make the related call, combine the method with this [URI Template-formatted](https://tools.ietf.org/html/rfc6570) link. For pre-processing, include the `$`, `(`, and `)` characters. The `href` is the key HATEOAS component that links a completed call with a subsequent call.',
      }),
    rel: z
      .string()
      .regex(/^[\S\s]*$/)
      .min(0)
      .max(2147483647)
      .meta({
        description:
          'The [link relation type](https://tools.ietf.org/html/rfc5988#section-4), which serves as an ID for a link that unambiguously describes the semantics of the link. See [Link Relations](https://www.iana.org/assignments/link-relations/link-relations.xhtml).',
      }),
    method: z
      .enum(['GET', 'POST', 'PUT', 'DELETE', 'HEAD', 'CONNECT', 'OPTIONS', 'PATCH'])
      .meta({ description: 'The HTTP method required to make the related call.' })
      .exactOptional(),
    title: z
      .string()
      .regex(/^[\S\s]*$/)
      .min(0)
      .max(2147483647)
      .meta({ description: 'The link title.' })
      .exactOptional(),
    mediaType: z
      .string()
      .regex(/^[\S\s]*$/)
      .min(0)
      .max(2147483647)
      .meta({
        description:
          'The media type, as defined by [RFC 2046](https://www.ietf.org/rfc/rfc2046.txt). Describes the link target.',
      })
      .exactOptional(),
    encType: z
      .string()
      .regex(/^[\S\s]*$/)
      .min(0)
      .max(2147483647)
      .default('application/json')
      .meta({ description: 'The media type in which to submit the request data.' })
      .exactOptional(),
    schema: z
      .intersection(
        LinkSchemaSchema,
        z.any().meta({ description: 'The schema that describes the request data.' }),
      )
      .exactOptional(),
    targetSchema: z
      .intersection(
        LinkSchemaSchema,
        z.any().meta({ description: 'The schema that describes the link target.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The request-related [HATEOAS link](/api/rest/responses/#hateoas-links) information.',
  })

export type LinkDescription = z.infer<typeof LinkDescriptionSchema>

export const ErrorDetailsSchema = z
  .object({
    field: z
      .string()
      .regex(/^[\S\s]*$/)
      .min(0)
      .max(2147483647)
      .meta({
        description:
          "The field that caused the error. If this field is in the body, set this value to the field's JSON pointer value. Required for client-side errors.",
      })
      .exactOptional(),
    value: z
      .string()
      .regex(/^[\S\s]*$/)
      .min(0)
      .max(2147483647)
      .meta({ description: 'The value of the field that caused the error.' })
      .exactOptional(),
    location: z
      .string()
      .regex(/^[\S\s]*$/)
      .min(0)
      .max(2147483647)
      .default('body')
      .meta({
        description:
          'The location of the field that caused the error. Value is `body`, `path`, or `query`.',
      })
      .exactOptional(),
    issue: z
      .string()
      .regex(/^[\S\s]*$/)
      .min(0)
      .max(2147483647)
      .meta({ description: 'The unique, fine-grained application-level error code.' }),
    links: z
      .array(z.intersection(LinkDescriptionSchema, z.any().meta({ readOnly: true })))
      .min(1)
      .max(4)
      .meta({
        description:
          'An array of request-related [HATEOAS links](/api/rest/responses/#hateoas-links) that are either relevant to the issue by providing additional information or offering potential resolutions.',
        readOnly: true,
      })
      .exactOptional(),
    description: z
      .string()
      .regex(/^[\S\s]*$/)
      .min(0)
      .max(2147483647)
      .meta({
        description:
          'The human-readable description for an issue. The description can change over the lifetime of an API, so clients must not depend on this value.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The error details. Required for client-side `4XX` errors.' })

export type ErrorDetails = z.infer<typeof ErrorDetailsSchema>

export const ErrorSchema = z
  .object({
    name: z
      .string()
      .regex(/^[\S\s]*$/)
      .min(0)
      .max(2147483647)
      .meta({ description: 'The human-readable, unique name of the error.' }),
    message: z
      .string()
      .regex(/^[\S\s]*$/)
      .min(0)
      .max(2147483647)
      .meta({ description: 'The message that describes the error.' }),
    debug_id: z
      .string()
      .regex(/^[\S\s]*$/)
      .min(0)
      .max(2147483647)
      .meta({ description: 'The PayPal internal ID. Used for correlation purposes.' }),
    details: z
      .array(z.intersection(ErrorDetailsSchema, z.any()))
      .min(0)
      .max(32767)
      .meta({ description: 'An array of additional details about the error.' })
      .exactOptional(),
    links: z
      .array(z.intersection(LinkDescriptionSchema, z.any().meta({ readOnly: true })))
      .min(0)
      .max(32767)
      .meta({
        description:
          'An array of request-related [HATEOAS links](/api/rest/responses/#hateoas-links).',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'The error details.' })

export type Error = z.infer<typeof ErrorSchema>

export const AuthorizationStatusDetailsSchema = z
  .object({
    reason: z
      .enum(['PENDING_REVIEW', 'DECLINED_BY_RISK_FRAUD_FILTERS'])
      .meta({ description: 'The reason why the authorized status is `PENDING`.' })
      .exactOptional(),
  })
  .meta({ description: 'The details of the authorized payment status.' })

export type AuthorizationStatusDetails = z.infer<typeof AuthorizationStatusDetailsSchema>

export const AuthorizationStatusSchema = z
  .object({
    status: z
      .enum(['CREATED', 'CAPTURED', 'DENIED', 'PARTIALLY_CAPTURED', 'VOIDED', 'PENDING'])
      .meta({ description: 'The status for the authorized payment.', readOnly: true })
      .exactOptional(),
    status_details: z
      .intersection(
        AuthorizationStatusDetailsSchema,
        z
          .any()
          .meta({
            description: 'The details of the authorized order pending status.',
            readOnly: true,
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The status fields and status details for an authorized payment.' })

export type AuthorizationStatus = z.infer<typeof AuthorizationStatusSchema>

export const SellerProtectionSchema = z
  .object({
    status: z
      .enum(['ELIGIBLE', 'PARTIALLY_ELIGIBLE', 'NOT_ELIGIBLE'])
      .meta({
        description:
          'Indicates whether the transaction is eligible for seller protection. For information, see [PayPal Seller Protection for Merchants](https://www.paypal.com/us/webapps/mpp/security/seller-protection).',
        readOnly: true,
      })
      .exactOptional(),
    dispute_categories: z
      .array(
        z
          .enum(['ITEM_NOT_RECEIVED', 'UNAUTHORIZED_TRANSACTION'])
          .meta({ description: 'The condition that is covered for the transaction.' }),
      )
      .min(0)
      .max(32767)
      .meta({
        description: 'An array of conditions that are covered for the transaction.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The level of protection offered as defined by [PayPal Seller Protection for Merchants](https://www.paypal.com/us/webapps/mpp/security/seller-protection).',
  })

export type SellerProtection = z.infer<typeof SellerProtectionSchema>

export const LinkSchema2Schema = z
  .object({
    additionalItems: z.object({}).meta({ description: 'Any additional items.' }).exactOptional(),
    dependencies: z.object({}).meta({ description: 'Any Dependencies.' }).exactOptional(),
    items: z.object({}).meta({ description: 'An item.' }).exactOptional(),
    definitions: z.object({}).meta({ description: 'Definitions.' }).exactOptional(),
    patternProperties: z
      .object({})
      .meta({ description: 'The pattern properties.' })
      .exactOptional(),
    properties: z.object({}).meta({ description: 'Properties.' }).exactOptional(),
    allOf: z
      .array(
        z.object({}).meta({ description: 'A sub-schema against which the data must validate.' }),
      )
      .min(0)
      .max(32767)
      .meta({
        description: 'An array of sub-schemas. The data must validate against all sub-schemas.',
      })
      .exactOptional(),
    anyOf: z
      .array(
        z.object({}).meta({ description: 'A sub-schema against which the data must validate.' }),
      )
      .min(0)
      .max(32767)
      .meta({
        description:
          'An array of sub-schemas. The data must validate against one or more sub-schemas.',
      })
      .exactOptional(),
    oneOf: z
      .array(
        z.object({}).meta({ description: 'A sub-schema against which the data must validate.' }),
      )
      .min(0)
      .max(32767)
      .meta({
        description: 'An array of sub-schemas. The data must validate against one sub-schema.',
      })
      .exactOptional(),
    not: z.object({}).meta({ description: 'Not.' }).exactOptional(),
    links: z
      .array(z.object({}).meta({ description: 'A link.', readOnly: true }))
      .min(0)
      .max(32767)
      .meta({ description: 'An array of links.', readOnly: true })
      .exactOptional(),
    fragmentResolution: z
      .string()
      .regex(/^[\S\s]*$/)
      .min(0)
      .max(2147483647)
      .meta({ description: 'The fragment resolution.' })
      .exactOptional(),
    media: z
      .object({
        type: z
          .string()
          .regex(/^[\S\s]*$/)
          .min(0)
          .max(2147483647)
          .meta({
            description:
              'The media type. See [Multipurpose Internet Mail Extensions (MIME) Part Two: Media Types](https://tools.ietf.org/html/rfc2046).',
          })
          .exactOptional(),
        binaryEncoding: z
          .string()
          .regex(/^[\S\s]*$/)
          .min(0)
          .max(2147483647)
          .meta({
            description:
              'The content-encoding scheme. See [Multipurpose Internet Mail Extensions (MIME) Part One: Format of Internet Message Bodies](https://tools.ietf.org/html/rfc2045).',
          })
          .exactOptional(),
      })
      .meta({ description: 'The media type and context-encoding scheme.' })
      .exactOptional(),
    pathStart: z
      .url()
      .min(0)
      .max(2147483647)
      .meta({
        description: "To apply this schema to the instances' URIs, start the URIs with this value.",
      })
      .exactOptional(),
  })
  .meta({ description: 'The request data or link target.' })

export type LinkSchema2 = z.infer<typeof LinkSchema2Schema>

export const LinkDescription2Schema = z
  .object({
    href: z
      .string()
      .regex(/^[\S\s]*$/)
      .min(0)
      .max(2147483647)
      .meta({
        description:
          'The complete target URL. To make the related call, combine the method with this [URI Template-formatted](https://tools.ietf.org/html/rfc6570) link. For pre-processing, include the `$`, `(`, and `)` characters. The `href` is the key HATEOAS component that links a completed call with a subsequent call.',
      }),
    rel: z
      .string()
      .regex(/^[\S\s]*$/)
      .min(0)
      .max(2147483647)
      .meta({
        description:
          'The [link relation type](https://tools.ietf.org/html/rfc5988#section-4), which serves as an ID for a link that unambiguously describes the semantics of the link. See [Link Relations](https://www.iana.org/assignments/link-relations/link-relations.xhtml).',
      }),
    method: z
      .enum(['GET', 'POST', 'PUT', 'DELETE', 'HEAD', 'CONNECT', 'OPTIONS', 'PATCH'])
      .meta({ description: 'The HTTP method required to make the related call.' })
      .exactOptional(),
    title: z
      .string()
      .regex(/^[\S\s]*$/)
      .min(0)
      .max(2147483647)
      .meta({ description: 'The link title.' })
      .exactOptional(),
    mediaType: z
      .string()
      .regex(/^[\S\s]*$/)
      .min(0)
      .max(2147483647)
      .meta({
        description:
          'The media type, as defined by [RFC 2046](https://www.ietf.org/rfc/rfc2046.txt). Describes the link target.',
      })
      .exactOptional(),
    encType: z
      .string()
      .regex(/^[\S\s]*$/)
      .min(0)
      .max(2147483647)
      .default('application/json')
      .meta({ description: 'The media type in which to submit the request data.' })
      .exactOptional(),
    schema: z
      .intersection(
        LinkSchema2Schema,
        z.any().meta({ description: 'The schema that describes the request data.' }),
      )
      .exactOptional(),
    targetSchema: z
      .intersection(
        LinkSchema2Schema,
        z.any().meta({ description: 'The schema that describes the link target.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The request-related [HATEOAS link](/api/rest/responses/#hateoas-links) information.',
  })

export type LinkDescription2 = z.infer<typeof LinkDescription2Schema>

export const ActivityTimestampsSchema = z
  .object({
    create_time: z
      .intersection(
        DateTimeSchema,
        z
          .any()
          .meta({
            description:
              'The date and time when the transaction occurred, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
            readOnly: true,
          }),
      )
      .exactOptional(),
    update_time: z
      .intersection(
        DateTimeSchema,
        z
          .any()
          .meta({
            description:
              'The date and time when the transaction was last updated, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
            readOnly: true,
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The date and time stamps that are common to authorized payment, captured payment, and refund transactions.',
  })

export type ActivityTimestamps = z.infer<typeof ActivityTimestampsSchema>

export const AuthorizationSchema = z
  .intersection(
    z.intersection(
      AuthorizationStatusSchema,
      z.object({
        id: z
          .string()
          .regex(/^[\S\s]*$/)
          .min(0)
          .max(2147483647)
          .meta({
            description: 'The PayPal-generated ID for the authorized payment.',
            readOnly: true,
          })
          .exactOptional(),
        amount: z
          .intersection(
            AmountWithBreakdownSchema,
            z
              .any()
              .meta({ description: 'The amount for this authorized payment.', readOnly: true }),
          )
          .exactOptional(),
        invoice_id: z
          .string()
          .regex(/^[\S\s]*$/)
          .min(0)
          .max(2147483647)
          .meta({
            description:
              "The API caller-provided external invoice number for this order. Appears in both the payer's transaction history and the emails that the payer receives.",
            readOnly: true,
          })
          .exactOptional(),
        custom_id: z
          .string()
          .regex(/^[\S\s]*$/)
          .min(0)
          .max(255)
          .meta({
            description:
              'The API caller-provided external ID. Used to reconcile API caller-initiated transactions with PayPal transactions. Appears in transaction and settlement reports.',
          })
          .exactOptional(),
        network_transaction_reference: NetworkTransactionSchema.exactOptional(),
        seller_protection: z
          .intersection(SellerProtectionSchema, z.any().meta({ readOnly: true }))
          .exactOptional(),
        expiration_time: z
          .intersection(
            DateTimeSchema,
            z
              .any()
              .meta({
                description:
                  'The date and time when the authorized payment expires, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
                readOnly: true,
              }),
          )
          .exactOptional(),
        links: z
          .array(z.intersection(LinkDescription2Schema, z.any()))
          .min(0)
          .max(32767)
          .meta({
            description:
              'An array of related [HATEOAS links](/docs/api/reference/api-responses/#hateoas-links).',
            readOnly: true,
          })
          .exactOptional(),
      }),
    ),
    ActivityTimestampsSchema,
  )
  .meta({ description: 'The authorized payment transaction.' })

export type Authorization = z.infer<typeof AuthorizationSchema>

export const RelatedIdsSchema = z
  .object({
    order_id: z
      .string()
      .regex(/^[A-Z0-9]+$/)
      .min(1)
      .max(20)
      .meta({ description: 'Order ID related to the resource.' })
      .exactOptional(),
    authorization_id: z
      .string()
      .regex(/^[A-Z0-9]+$/)
      .min(1)
      .max(20)
      .meta({ description: 'Authorization ID related to the resource.' })
      .exactOptional(),
    capture_id: z
      .string()
      .regex(/^[A-Z0-9]+$/)
      .min(1)
      .max(20)
      .meta({ description: 'Capture ID related to the resource.' })
      .exactOptional(),
  })
  .meta({ description: 'Identifiers related to a specific resource.' })

export type RelatedIds = z.infer<typeof RelatedIdsSchema>

export const SupplementaryDataSchema = z
  .object({
    related_ids: z.intersection(RelatedIdsSchema, z.any().meta({ readOnly: true })).exactOptional(),
  })
  .meta({ description: 'The supplementary data.' })

export type SupplementaryData = z.infer<typeof SupplementaryDataSchema>

export const Authorization2Schema = z
  .intersection(
    AuthorizationSchema,
    z.object({
      supplementary_data: z
        .intersection(SupplementaryDataSchema, z.any().meta({ readOnly: true }))
        .exactOptional(),
      payee: z.intersection(PayeeBaseSchema, z.any().meta({ readOnly: true })).exactOptional(),
    }),
  )
  .meta({ description: 'The authorized payment transaction.' })

export type Authorization2 = z.infer<typeof Authorization2Schema>

export const SupplementaryPurchaseDataSchema = z
  .object({
    invoice_id: z
      .string()
      .regex(/^.{1,127}$/)
      .min(1)
      .max(127)
      .meta({
        description:
          "The API caller-provided external invoice number for this order. Appears in both the payer's transaction history and the emails that the payer receives.",
      })
      .exactOptional(),
    note_to_payer: z
      .string()
      .regex(/^.{1,255}$/)
      .min(1)
      .max(255)
      .meta({
        description:
          "An informational note about this settlement. Appears in both the payer's transaction history and the emails that the payer receives.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The capture identification-related fields. Includes the invoice ID, custom ID, note to payer, and soft descriptor.',
  })

export type SupplementaryPurchaseData = z.infer<typeof SupplementaryPurchaseDataSchema>

export const PlatformFeeSchema = z
  .object({
    amount: z.intersection(
      MoneySchema,
      z.any().meta({ description: 'The fee for this transaction.' }),
    ),
    payee: z
      .intersection(
        PayeeBaseSchema,
        z.any().meta({ description: 'The recipient of the fee for this transaction.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The platform or partner fee, commission, or brokerage fee that is associated with the transaction. Not a separate or isolated transaction leg from the external perspective. The platform fee is limited in scope and is always associated with the original payment for the purchase unit.',
  })

export type PlatformFee = z.infer<typeof PlatformFeeSchema>

export const DisbursementModeSchema = z
  .enum(['INSTANT', 'DELAYED'])
  .default('INSTANT')
  .meta({ description: 'The funds that are held on behalf of the merchant.' })

export type DisbursementMode = z.infer<typeof DisbursementModeSchema>

export const PaymentInstructionSchema = z
  .object({
    platform_fees: z
      .array(z.intersection(PlatformFeeSchema, z.any()))
      .min(0)
      .max(1)
      .meta({
        description:
          'An array of various fees, commissions, tips, or donations. This field is only applicable to merchants that been enabled for PayPal Complete Payments Platform for Marketplaces and Platforms capability.',
      })
      .exactOptional(),
    disbursement_mode: z
      .intersection(
        DisbursementModeSchema,
        z
          .any()
          .meta({
            description:
              'The funds that are held payee by the marketplace/platform. This field is only applicable to merchants that been enabled for PayPal Complete Payments Platform for Marketplaces and Platforms capability.',
          }),
      )
      .exactOptional(),
    payee_pricing_tier_id: z
      .string()
      .regex(/^.*$/)
      .min(1)
      .max(20)
      .meta({
        description:
          "This field is only enabled for selected merchants/partners to use and provides the ability to trigger a specific pricing rate/plan for a payment transaction. The list of eligible 'payee_pricing_tier_id' would be provided to you by your Account Manager. Specifying values other than the one provided to you by your account manager would result in an error.",
      })
      .exactOptional(),
    payee_receivable_fx_rate_id: z
      .string()
      .regex(/^.*$/)
      .min(1)
      .max(4000)
      .meta({
        description:
          'FX identifier generated returned by PayPal to be used for payment processing in order to honor FX rate (for eligible integrations) to be used when amount is settled/received into the payee account.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Any additional payment instructions to be consider during payment processing. This processing instruction is applicable for Capturing an order or Authorizing an Order.',
  })

export type PaymentInstruction = z.infer<typeof PaymentInstructionSchema>

export const CaptureRequestSchema = z
  .intersection(
    SupplementaryPurchaseDataSchema,
    z.object({
      amount: z
        .intersection(
          MoneySchema,
          z
            .any()
            .meta({
              description:
                'The amount to capture. To capture a portion of the full authorized amount, specify an amount. If amount is not specified, the full authorized amount is captured. The amount must be a positive number and in the same currency as the authorization against which the payment is being captured.',
            }),
        )
        .exactOptional(),
      invoice_id: z
        .string()
        .regex(/^[\S\s]*$/)
        .min(0)
        .max(127)
        .meta({
          description:
            "The API caller-provided external invoice number for this order. Appears in both the payer's transaction history and the emails that the payer receives.",
        })
        .exactOptional(),
      final_capture: z
        .boolean()
        .default(false)
        .meta({
          description:
            'Indicates whether you can make additional captures against the authorized payment. Set to `true` if you do not intend to capture additional payments against the authorization. Set to `false` if you intend to capture additional payments against the authorization.',
        })
        .exactOptional(),
      payment_instruction: z.intersection(PaymentInstructionSchema, z.any()).exactOptional(),
      note_to_payer: z
        .string()
        .regex(/^[\S\s]*$/)
        .min(0)
        .max(255)
        .meta({
          description:
            "An informational note about this settlement. Appears in both the payer's transaction history and the emails that the payer receives.",
        })
        .exactOptional(),
      soft_descriptor: z
        .string()
        .regex(/^[\S\s]*$/)
        .min(0)
        .max(22)
        .meta({ description: "The payment descriptor on the payer's account statement." })
        .exactOptional(),
    }),
  )
  .meta({
    description:
      'Captures either a portion or the full authorized amount of an authorized payment.',
  })

export type CaptureRequest = z.infer<typeof CaptureRequestSchema>

export const CaptureStatusDetailsSchema = z
  .object({
    reason: z
      .enum([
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
      ])
      .meta({ description: 'The reason why the captured payment status is `PENDING` or `DENIED`.' })
      .exactOptional(),
  })
  .meta({ description: 'The details of the captured payment status.' })

export type CaptureStatusDetails = z.infer<typeof CaptureStatusDetailsSchema>

export const CaptureStatusSchema = z
  .object({
    status: z
      .enum(['COMPLETED', 'DECLINED', 'PARTIALLY_REFUNDED', 'PENDING', 'REFUNDED', 'FAILED'])
      .meta({ description: 'The status of the captured payment.', readOnly: true })
      .exactOptional(),
    status_details: z
      .intersection(
        CaptureStatusDetailsSchema,
        z
          .any()
          .meta({ description: 'The details of the captured payment status.', readOnly: true }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The status and status details of a captured payment.' })

export type CaptureStatus = z.infer<typeof CaptureStatusSchema>

export const ExchangeRateSchema = z
  .object({
    source_currency: z
      .intersection(
        CurrencyCodeSchema,
        z.any().meta({ description: 'The source currency from which to convert an amount.' }),
      )
      .exactOptional(),
    target_currency: z
      .intersection(
        CurrencyCodeSchema,
        z.any().meta({ description: 'The target currency to which to convert an amount.' }),
      )
      .exactOptional(),
    value: z
      .string()
      .regex(/^[\S\s]*$/)
      .min(0)
      .max(2147483647)
      .meta({
        description:
          'The target currency amount. Equivalent to one unit of the source currency. Formatted as integer or decimal value with one to 15 digits to the right of the decimal point.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The exchange rate that determines the amount to convert from one currency to another currency.',
    readOnly: true,
  })

export type ExchangeRate = z.infer<typeof ExchangeRateSchema>

export const SellerReceivableBreakdownSchema = z
  .object({
    gross_amount: z.intersection(
      MoneySchema,
      z
        .any()
        .meta({
          description: 'The amount for this captured payment in the currency of the transaction.',
        }),
    ),
    paypal_fee: z
      .intersection(
        MoneySchema,
        z
          .any()
          .meta({
            description:
              'The applicable fee for this captured payment in the currency of the transaction.',
          }),
      )
      .exactOptional(),
    paypal_fee_in_receivable_currency: z
      .intersection(
        MoneySchema,
        z
          .any()
          .meta({
            description:
              "The applicable fee for this captured payment in the receivable currency. Returned only in cases the fee is charged in the receivable currency. Example 'CNY'.",
          }),
      )
      .exactOptional(),
    net_amount: z
      .intersection(
        MoneySchema,
        z
          .any()
          .meta({
            description:
              'The net amount that the payee receives for this captured payment in their PayPal account. The net amount is computed as <code>gross_amount</code> minus the <code>paypal_fee</code> minus the <code>platform_fees</code>.',
          }),
      )
      .exactOptional(),
    receivable_amount: z
      .intersection(
        MoneySchema,
        z
          .any()
          .meta({
            description:
              "The net amount that is credited to the payee's PayPal account. Returned only when the currency of the captured payment is different from the currency of the PayPal account where the payee wants to credit the funds. The amount is computed as <code>net_amount</code> times <code>exchange_rate</code>.",
          }),
      )
      .exactOptional(),
    exchange_rate: z
      .intersection(
        ExchangeRateSchema,
        z
          .any()
          .meta({
            description:
              "The exchange rate that determines the amount that is credited to the payee's PayPal account. Returned when the currency of the captured payment is different from the currency of the PayPal account where the payee wants to credit the funds.",
          }),
      )
      .exactOptional(),
    platform_fees: z
      .array(z.intersection(PlatformFeeSchema, z.any()))
      .min(0)
      .max(1)
      .meta({
        description:
          'An array of platform or partner fees, commissions, or brokerage fees that associated with the captured payment.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The detailed breakdown of the capture activity. This is not available for transactions that are in pending state.',
  })

export type SellerReceivableBreakdown = z.infer<typeof SellerReceivableBreakdownSchema>

export const ProcessorResponseSchema = z
  .object({
    avs_code: z
      .enum([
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
      ])
      .meta({
        description:
          'The address verification code for Visa, Discover, Mastercard, or American Express transactions.',
        readOnly: true,
      })
      .exactOptional(),
    cvv_code: z
      .enum(['E', 'I', 'M', 'N', 'P', 'S', 'U', 'X', 'All others', '0', '1', '2', '3', '4'])
      .meta({
        description:
          'The card verification value code for for Visa, Discover, Mastercard, or American Express.',
        readOnly: true,
      })
      .exactOptional(),
    response_code: z
      .enum([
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
      ])
      .meta({
        description: 'Processor response code for the non-PayPal payment processor errors.',
        readOnly: true,
      })
      .exactOptional(),
    payment_advice_code: z
      .enum([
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
      ])
      .meta({
        description:
          'The declined payment transactions might have payment advice codes. The card networks, like Visa and Mastercard, return payment advice codes.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The processor response information for payment requests, such as direct credit card transactions.',
  })

export type ProcessorResponse = z.infer<typeof ProcessorResponseSchema>

export const CaptureSchema = z
  .intersection(
    z.intersection(
      CaptureStatusSchema,
      z.object({
        id: z
          .string()
          .regex(/^[\S\s]*$/)
          .min(0)
          .max(2147483647)
          .meta({
            description: 'The PayPal-generated ID for the captured payment.',
            readOnly: true,
          })
          .exactOptional(),
        amount: z
          .intersection(
            AmountWithBreakdownSchema,
            z.any().meta({ description: 'The amount for this captured payment.', readOnly: true }),
          )
          .exactOptional(),
        invoice_id: z
          .string()
          .regex(/^[\S\s]*$/)
          .min(0)
          .max(2147483647)
          .meta({
            description:
              "The API caller-provided external invoice number for this order. Appears in both the payer's transaction history and the emails that the payer receives.",
            readOnly: true,
          })
          .exactOptional(),
        custom_id: z
          .string()
          .regex(/^[\S\s]*$/)
          .min(0)
          .max(255)
          .meta({
            description:
              'The API caller-provided external ID. Used to reconcile API caller-initiated transactions with PayPal transactions. Appears in transaction and settlement reports.',
          })
          .exactOptional(),
        network_transaction_reference: NetworkTransactionSchema.exactOptional(),
        seller_protection: z
          .intersection(SellerProtectionSchema, z.any().meta({ readOnly: true }))
          .exactOptional(),
        final_capture: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Indicates whether you can make additional captures against the authorized payment. Set to `true` if you do not intend to capture additional payments against the authorization. Set to `false` if you intend to capture additional payments against the authorization.',
            readOnly: true,
          })
          .exactOptional(),
        seller_receivable_breakdown: z
          .intersection(SellerReceivableBreakdownSchema, z.any().meta({ readOnly: true }))
          .exactOptional(),
        disbursement_mode: DisbursementModeSchema.exactOptional(),
        links: z
          .array(z.intersection(LinkDescription2Schema, z.any()))
          .min(0)
          .max(32767)
          .meta({
            description:
              'An array of related [HATEOAS links](/docs/api/reference/api-responses/#hateoas-links).',
            readOnly: true,
          })
          .exactOptional(),
        processor_response: z
          .intersection(
            ProcessorResponseSchema,
            z
              .any()
              .meta({
                description:
                  'An object that provides additional processor information for a direct credit card transaction.',
              }),
          )
          .exactOptional(),
      }),
    ),
    ActivityTimestampsSchema,
  )
  .meta({ description: 'A captured payment.' })

export type Capture = z.infer<typeof CaptureSchema>

export const Capture2Schema = z
  .intersection(
    CaptureSchema,
    z.object({
      supplementary_data: z
        .intersection(
          SupplementaryDataSchema,
          z
            .any()
            .meta({
              description:
                'An object that provides supplementary/additional data related to a payment transaction.',
              readOnly: true,
            }),
        )
        .exactOptional(),
      payee: z.intersection(PayeeBaseSchema, z.any().meta({ readOnly: true })).exactOptional(),
    }),
  )
  .meta({ description: 'A captured payment.' })

export type Capture2 = z.infer<typeof Capture2Schema>

export const ReauthorizeRequestSchema = z
  .object({
    amount: z
      .intersection(
        MoneySchema,
        z.any().meta({ description: 'The amount to reauthorize for an authorized payment.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Reauthorizes an authorized PayPal account payment, by ID. To ensure that funds are still available, reauthorize a payment after its initial three-day honor period expires. You can reauthorize a payment only once from days four to 29.<br/><br/>If 30 days have transpired since the date of the original authorization, you must create an authorized payment instead of reauthorizing the original authorized payment.<br/><br/>A reauthorized payment itself has a new honor period of three days.<br/><br/>You can reauthorize an authorized payment once. The allowed amount depends on context and geography, for example in US it is up to 115% of the original authorized amount, not to exceed an increase of $75 USD.<br/><br/>Supports only the `amount` request parameter.',
  })

export type ReauthorizeRequest = z.infer<typeof ReauthorizeRequestSchema>

export const PaymentInstruction2Schema = z
  .object({
    platform_fees: z
      .array(z.intersection(PlatformFeeSchema, z.any()))
      .min(0)
      .max(1)
      .meta({
        description:
          'Specifies the amount that the API caller will contribute to the refund being processed. The amount needs to be lower than platform_fees amount originally captured or the amount that is remaining if multiple refunds have been processed. This field is only applicable to merchants that have been enabled for PayPal Commerce Platform for Marketplaces and Platforms capability. Please speak to your account manager if you want to use this capability.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Any additional payments instructions during refund payment processing. This object is only applicable to merchants that have been enabled for PayPal Commerce Platform for Marketplaces and Platforms capability. Please speak to your account manager if you want to use this capability.',
  })

export type PaymentInstruction2 = z.infer<typeof PaymentInstruction2Schema>

export const RefundRequestSchema = z
  .object({
    amount: z
      .intersection(
        MoneySchema,
        z
          .any()
          .meta({
            description:
              'The amount to refund. To refund a portion of the captured amount, specify an amount. If amount is not specified, an amount equal to <code>captured amount - previous refunds</code> is refunded. The amount must be a positive number and in the same currency as the one in which the payment was captured.',
          }),
      )
      .exactOptional(),
    custom_id: z
      .string()
      .regex(/^.*$/)
      .min(1)
      .max(127)
      .meta({
        description:
          'The API caller-provided external ID. Used to reconcile API caller-initiated transactions with PayPal transactions. Appears in transaction and settlement reports. The pattern is defined by an external party and supports Unicode.',
      })
      .exactOptional(),
    invoice_id: z
      .string()
      .regex(/^.*$/)
      .min(1)
      .max(127)
      .meta({
        description:
          'The API caller-provided external invoice ID for this order. The pattern is defined by an external party and supports Unicode.',
      })
      .exactOptional(),
    note_to_payer: z
      .string()
      .regex(/^.*$/)
      .min(1)
      .max(255)
      .meta({
        description:
          "The reason for the refund. Appears in both the payer's transaction history and the emails that the payer receives. The pattern is defined by an external party and supports Unicode.",
      })
      .exactOptional(),
    payment_instruction: z
      .intersection(
        PaymentInstruction2Schema,
        z
          .any()
          .meta({
            description:
              'Any additional refund instructions to be set during refund payment processing. This object is only applicable to merchants that have been enabled for PayPal Commerce Platform for Marketplaces and Platforms capability. Please speak to your account manager if you want to use this capability.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Refunds a captured payment, by ID. For a full refund, include an empty request body. For a partial refund, include an <code>amount</code> object in the request body.',
  })

export type RefundRequest = z.infer<typeof RefundRequestSchema>

export const RefundStatusDetailsSchema = z
  .object({
    reason: z
      .literal('ECHECK')
      .meta({ description: 'The reason why the refund has the `PENDING` or `FAILED` status.' })
      .exactOptional(),
  })
  .meta({ description: 'The details of the refund status.' })

export type RefundStatusDetails = z.infer<typeof RefundStatusDetailsSchema>

export const RefundStatusSchema = z
  .object({
    status: z
      .enum(['CANCELLED', 'FAILED', 'PENDING', 'COMPLETED'])
      .meta({ description: 'The status of the refund.', readOnly: true })
      .exactOptional(),
    status_details: z
      .intersection(
        RefundStatusDetailsSchema,
        z.any().meta({ description: 'The details of the refund status.', readOnly: true }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The refund status with details.' })

export type RefundStatus = z.infer<typeof RefundStatusSchema>

export const NetAmountBreakdownItemSchema = z
  .object({
    payable_amount: z
      .intersection(
        MoneySchema,
        z
          .any()
          .meta({
            description: "The net amount debited from the merchant's PayPal account.",
            readOnly: true,
          }),
      )
      .exactOptional(),
    converted_amount: z
      .intersection(
        MoneySchema,
        z.any().meta({ description: 'The converted payable amount.', readOnly: true }),
      )
      .exactOptional(),
    exchange_rate: z
      .intersection(
        ExchangeRateSchema,
        z
          .any()
          .meta({
            description:
              "The exchange rate that determines the amount that was debited from the merchant's PayPal account.",
            readOnly: true,
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The net amount. Returned when the currency of the refund is different from the currency of the PayPal account where the merchant holds their funds.',
  })

export type NetAmountBreakdownItem = z.infer<typeof NetAmountBreakdownItemSchema>

export const RefundSchema = z
  .intersection(
    z.intersection(
      RefundStatusSchema,
      z
        .object({
          id: z
            .string()
            .regex(/^[\S\s]*$/)
            .min(0)
            .max(2147483647)
            .meta({ description: 'The PayPal-generated ID for the refund.', readOnly: true })
            .exactOptional(),
          amount: z
            .intersection(
              MoneySchema,
              z
                .any()
                .meta({
                  description: 'The amount that the payee refunded to the payer.',
                  readOnly: true,
                }),
            )
            .exactOptional(),
          invoice_id: z
            .string()
            .regex(/^[\S\s]*$/)
            .min(0)
            .max(2147483647)
            .meta({
              description:
                "The API caller-provided external invoice number for this order. Appears in both the payer's transaction history and the emails that the payer receives.",
              readOnly: true,
            })
            .exactOptional(),
          custom_id: z
            .string()
            .regex(/^[A-Za-z0-9-_.,]*$/)
            .min(1)
            .max(255)
            .meta({
              description:
                'The API caller-provided external ID. Used to reconcile API caller-initiated transactions with PayPal transactions. Appears in transaction and settlement reports.',
            })
            .exactOptional(),
          acquirer_reference_number: z
            .string()
            .regex(/^[a-zA-Z0-9]+$/)
            .min(1)
            .max(36)
            .meta({
              description:
                'Reference ID issued for the card transaction. This ID can be used to track the transaction across processors, card brands and issuing banks.',
            })
            .exactOptional(),
          note_to_payer: z
            .string()
            .regex(/^[\S\s]*$/)
            .min(0)
            .max(2147483647)
            .meta({
              description:
                "The reason for the refund. Appears in both the payer's transaction history and the emails that the payer receives.",
              readOnly: true,
            })
            .exactOptional(),
          seller_payable_breakdown: z
            .object({
              gross_amount: z
                .intersection(
                  MoneySchema,
                  z
                    .any()
                    .meta({
                      description: 'The amount that the payee refunded to the payer.',
                      readOnly: true,
                    }),
                )
                .exactOptional(),
              paypal_fee: z
                .intersection(
                  MoneySchema,
                  z
                    .any()
                    .meta({
                      description:
                        'The PayPal fee that was refunded to the payer in the currency of the transaction. This fee might not match the PayPal fee that the payee paid when the payment was captured.',
                      readOnly: true,
                    }),
                )
                .exactOptional(),
              paypal_fee_in_receivable_currency: z
                .intersection(
                  MoneySchema,
                  z
                    .any()
                    .meta({
                      description:
                        "The PayPal fee that was refunded to the payer in the receivable currency. Returned only in cases when the receivable currency is different from transaction currency. Example 'CNY'.",
                      readOnly: true,
                    }),
                )
                .exactOptional(),
              net_amount: z
                .intersection(
                  MoneySchema,
                  z
                    .any()
                    .meta({
                      description:
                        "The net amount that the payee's account is debited in the transaction currency. The net amount is calculated as <code>gross_amount</code> minus <code>paypal_fee</code> minus <code>platform_fees</code>.",
                      readOnly: true,
                    }),
                )
                .exactOptional(),
              net_amount_in_receivable_currency: z
                .intersection(
                  MoneySchema,
                  z
                    .any()
                    .meta({
                      description:
                        "The net amount that the payee's account is debited in the receivable currency. Returned only in cases when the receivable currency is different from transaction currency. Example 'CNY'.",
                      readOnly: true,
                    }),
                )
                .exactOptional(),
              platform_fees: z
                .array(z.intersection(PlatformFeeSchema, z.any()))
                .min(0)
                .max(1)
                .meta({
                  description:
                    'An array of platform or partner fees, commissions, or brokerage fees for the refund.',
                })
                .exactOptional(),
              net_amount_breakdown: z
                .array(z.intersection(NetAmountBreakdownItemSchema, z.any()))
                .min(0)
                .max(32767)
                .meta({
                  description:
                    'An array of breakdown values for the net amount. Returned when the currency of the refund is different from the currency of the PayPal account where the payee holds their funds.',
                  readOnly: true,
                })
                .exactOptional(),
              total_refunded_amount: z
                .intersection(
                  MoneySchema,
                  z
                    .any()
                    .meta({
                      description:
                        'The total amount refunded from the original capture to date. For example, if a payer makes a $100 purchase and was refunded $20 a week ago and was refunded $30 in this refund, the `gross_amount` is $30 for this refund and the `total_refunded_amount` is $50.',
                    }),
                )
                .exactOptional(),
            })
            .meta({ description: 'The breakdown of the refund.', readOnly: true })
            .exactOptional(),
          payer: z
            .intersection(
              PayeeBaseSchema,
              z
                .any()
                .meta({
                  description: 'The details associated with the merchant for this transaction.',
                  readOnly: true,
                }),
            )
            .exactOptional(),
          links: z
            .array(z.intersection(LinkDescription2Schema, z.any()))
            .min(0)
            .max(32767)
            .meta({
              description:
                'An array of related [HATEOAS links](/docs/api/reference/api-responses/#hateoas-links).',
              readOnly: true,
            })
            .exactOptional(),
        })
        .meta({
          description:
            'The detailed properties of the refund transaction, including identifiers, amounts, breakdowns, and associated metadata.',
        }),
    ),
    ActivityTimestampsSchema,
  )
  .meta({ description: 'The refund information.' })

export type Refund = z.infer<typeof RefundSchema>

export const GuidSchema = z
  .string()
  .regex(/^[A-Za-z0-9-{}(),]*$/)
  .min(1)
  .max(68)
  .meta({ description: 'A Globally Unique Identifier (GUID) value.' })

export type Guid = z.infer<typeof GuidSchema>

export const FindEligibleMethodsRequestCustomerChannelSchema = z
  .object({
    browser_type: z
      .string()
      .regex(/^[0-9a-zA-Z_,. -]+$/)
      .min(1)
      .max(30)
      .meta({ description: 'The browser used by the customer. Example: Safari, Chrome, etc.' })
      .exactOptional(),
    client_os: z
      .string()
      .regex(/^[0-9a-zA-Z_,. -]+$/)
      .min(1)
      .max(30)
      .meta({
        description:
          'The operating system on the device used by the customer. Example: iOS 16.5, Android 30, etc.',
      })
      .exactOptional(),
    device_type: z
      .string()
      .regex(/^[0-9a-zA-Z_,. -]+$/)
      .min(1)
      .max(30)
      .meta({
        description:
          'The type of device used by the customer. Example: Mobile, Desktop, Tablet, etc.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Channel through which the request is being posted.' })

export type FindEligibleMethodsRequestCustomerChannel = z.infer<
  typeof FindEligibleMethodsRequestCustomerChannelSchema
>

export const FindEligibleMethodsRequestCustomerSchema = z
  .object({
    country_code: z
      .intersection(
        CountryCode2Schema,
        z
          .any()
          .meta({
            description:
              'Country from which the customer is purchasing products/services from the merchant/partner. Result will factor in local payment methods that are available in the country mentioned. Value should be in the 2-character ISO 3166-1 code format.',
          }),
      )
      .exactOptional(),
    channel: z
      .intersection(
        FindEligibleMethodsRequestCustomerChannelSchema,
        z
          .any()
          .meta({
            description:
              'Channel through which the request is being posted. This object intends to collect information such as browser, operating system, device of the buyer. If both channel and User-Agent header are passed, data passed in the channel object takes precedence and User-Agent header will be used for information not provided in channel object.',
          }),
      )
      .exactOptional(),
    id: z
      .string()
      .regex(/^[0-9a-zA-Z_-]+$/)
      .min(1)
      .max(36)
      .meta({
        description: "The unique ID for a customer in merchant's or partner's system of records.",
      })
      .exactOptional(),
    email: EmailAddressSchema.exactOptional(),
    phone: z.intersection(Phone2Schema, z.any()).exactOptional(),
  })
  .meta({ description: 'Customer who is making a purchase from the merchant/partner.' })

export type FindEligibleMethodsRequestCustomer = z.infer<
  typeof FindEligibleMethodsRequestCustomerSchema
>

export const EligibilityPurchaseUnitRequestSchema = z
  .object({ amount: AmountWithBreakdownSchema.exactOptional(), payee: PayeeSchema.exactOptional() })
  .meta({ description: 'Purchase unit for payment eligibility.' })

export type EligibilityPurchaseUnitRequest = z.infer<typeof EligibilityPurchaseUnitRequestSchema>

export const PaymentMethodSchema = z
  .enum(['PAYPAL', 'VENMO', 'PAYPAL_CREDIT', 'PAYPAL_PAY_LATER'])
  .meta({ description: 'Set of unique payment methods.' })

export type PaymentMethod = z.infer<typeof PaymentMethodSchema>

export const FindEligibleMethodsRequestPreferencesSchema = z
  .object({
    payment_flow: z
      .enum([
        'ONE_TIME_PAYMENT',
        'RECURRING_PAYMENT',
        'VAULT_WITH_PAYMENT',
        'VAULT_WITHOUT_PAYMENT',
      ])
      .meta({
        description:
          'This field specifies the payment flow, expected to provide a hint about which payment action the customer is intending to perform.',
      })
      .exactOptional(),
    include_account_details: z
      .boolean()
      .default(false)
      .meta({
        description:
          'If this value is set to true, response will include confirmation if the customer has PayPal and/or Venmo accounts if they are eligible payment methods. Value defaults to false.',
      })
      .exactOptional(),
    include_vault_tokens: z
      .boolean()
      .default(false)
      .meta({
        description:
          'If this value is set to true, response will include vaulted token information if the eligible funding source has any instrument vaulted for the customer. Value defaults to false.',
      })
      .exactOptional(),
    payment_source_constraint: z
      .object({
        constraint_type: z
          .enum(['INCLUDE', 'EXCLUDE'])
          .meta({
            description:
              'Constraint type defines whether given payment sources needs to be included or excluded.',
          }),
        payment_sources: z
          .array(PaymentMethodSchema)
          .min(1)
          .max(75)
          .meta({
            description:
              'Set of unique payment methods that will be included/excluded for eligibility assessment.',
          }),
      })
      .meta({
        description:
          'Payment source constraint defines the payment methods that needs to be included/excluded for eligibility assessment. If not passed, all payment methods will be assessed for eligibility.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Preferences of merchant/partner consuming the API.' })

export type FindEligibleMethodsRequestPreferences = z.infer<
  typeof FindEligibleMethodsRequestPreferencesSchema
>

export const FindEligibleMethodsRequestSchema = z
  .object({
    customer: FindEligibleMethodsRequestCustomerSchema.exactOptional(),
    purchase_units: z
      .array(EligibilityPurchaseUnitRequestSchema)
      .min(1)
      .max(10)
      .meta({ description: 'Array of purchase units.' })
      .exactOptional(),
    preferences: FindEligibleMethodsRequestPreferencesSchema.exactOptional(),
  })
  .meta({ description: 'Request to get list of eligible payment methods.' })

export type FindEligibleMethodsRequest = z.infer<typeof FindEligibleMethodsRequestSchema>

export const CreditProductButtonCodeSchema = z
  .enum(['CREDIT', 'PAYLATER', 'PAY_IN_3', 'PAY_IN_4'])
  .meta({
    description:
      'The button code corresponding to a particular product or set of products. The values followed are defined by the SDK team.',
  })

export type CreditProductButtonCode = z.infer<typeof CreditProductButtonCodeSchema>

export const PaymentMethodCommonSchema = z
  .object({
    can_be_vaulted: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Indicates if the payment method can be vaulted or not. A true value indicates the payment method can be vaulted using our vaults product. If false, vaulting is not currently supported for this payment method.',
      })
      .exactOptional(),
    country_code: z
      .intersection(
        CountryCode2Schema,
        z
          .any()
          .meta({
            description: "Returns a country_code which is derived from the buyer's country.",
          }),
      )
      .exactOptional(),
    product_code: z
      .intersection(
        CreditProductButtonCodeSchema,
        z.any().meta({ description: 'Returns a product code.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Common response fields for all payment methods.' })

export type PaymentMethodCommon = z.infer<typeof PaymentMethodCommonSchema>

export const PaymentMethodEligibleInPaypalNetworkSchema = z
  .boolean()
  .meta({
    description:
      'Flag that indicates if the customer is in the PayPal network. This value will be included in the response if the include_account_details flag is set to "true" in the API request.',
  })

export type PaymentMethodEligibleInPaypalNetwork = z.infer<
  typeof PaymentMethodEligibleInPaypalNetworkSchema
>

export const PaypalSchema = z
  .intersection(
    PaymentMethodCommonSchema,
    z.object({
      eligible_in_paypal_network: PaymentMethodEligibleInPaypalNetworkSchema.exactOptional(),
      recommended: z
        .boolean()
        .default(false)
        .meta({
          description:
            'Indicates if the payment method is recommended or not. A true value indicates the customer is payment ready and this payment method may be presented upfront.',
        })
        .exactOptional(),
      recommended_priority: z
        .int()
        .min(1)
        .max(3)
        .meta({
          description:
            'This value is included in the response when recommended is true for a payment method. It indicates the priority of recommendation for payment readiness of eligible payment methods with lowest number taking the highest precedence.',
        })
        .exactOptional(),
    }),
  )
  .meta({ description: 'Response for PayPal.' })

export type Paypal = z.infer<typeof PaypalSchema>

export const VenmoSchema = z
  .intersection(
    PaymentMethodCommonSchema,
    z.object({
      eligible_in_paypal_network: PaymentMethodEligibleInPaypalNetworkSchema.exactOptional(),
      recommended: z
        .boolean()
        .default(false)
        .meta({
          description:
            'Indicates if the payment method is recommended or not. A true value indicates the customer is payment ready and this payment method may be presented upfront.',
        })
        .exactOptional(),
      recommended_priority: z
        .int()
        .min(1)
        .max(3)
        .meta({
          description:
            'This value is included in the response when recommended is true for a payment method. It indicates the priority of recommendation for payment readiness of eligible payment methods with lowest number taking the highest precedence.',
        })
        .exactOptional(),
    }),
  )
  .meta({ description: 'Response for Venmo.' })

export type Venmo = z.infer<typeof VenmoSchema>

export const PaymentMethodsSchema = z
  .object({
    paypal: z
      .intersection(PaypalSchema, z.any().meta({ description: 'PayPal payment method.' }))
      .exactOptional(),
    venmo: z
      .intersection(VenmoSchema, z.any().meta({ description: 'Venmo payment method.' }))
      .exactOptional(),
    paypal_credit: z
      .intersection(
        PaymentMethodCommonSchema,
        z.any().meta({ description: 'PayPal Credit payment method.' }),
      )
      .exactOptional(),
    paypal_pay_later: z
      .intersection(
        PaymentMethodCommonSchema,
        z.any().meta({ description: 'PayPal Pay Later payment method.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'List of payment methods.' })

export type PaymentMethods = z.infer<typeof PaymentMethodsSchema>

export const PayerBaseSchema = z
  .object({
    email_address: z
      .intersection(EmailSchema, z.any().meta({ description: 'The email address of the payer.' }))
      .exactOptional(),
    payer_id: z
      .intersection(
        AccountId2Schema,
        z.any().meta({ description: 'The PayPal-assigned ID for the payer.', readOnly: true }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The customer who approves and pays for the order. The customer is also known as the payer.',
  })

export type PayerBase = z.infer<typeof PayerBaseSchema>

export const VenmoPaymentTokenInfoSchema = z
  .object({
    user_name: z
      .string()
      .regex(/^[-a-zA-Z0-9_]*$/)
      .min(1)
      .max(50)
      .meta({ description: 'The Venmo username, as chosen by the user.' })
      .exactOptional(),
  })
  .meta({ description: 'Payment Token info for Venmo payment source.' })

export type VenmoPaymentTokenInfo = z.infer<typeof VenmoPaymentTokenInfoSchema>

export const PaymentTokenSchema = z
  .object({
    id: z
      .string()
      .regex(/^[0-9a-zA-Z_-]+$/)
      .min(7)
      .max(36)
      .meta({ description: 'The PayPal-generated ID for the vault token.' })
      .exactOptional(),
    payment_source: z
      .object({
        paypal: z.intersection(PayerBaseSchema, z.any()).exactOptional(),
        venmo: VenmoPaymentTokenInfoSchema.exactOptional(),
      })
      .meta({ description: 'The vaulted payment method details.' })
      .exactOptional(),
    links: z
      .array(LinkDescriptionSchema)
      .min(1)
      .max(32)
      .meta({
        description: 'An array of related [HATEOAS links](/api/rest/responses/#hateoas).',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Vaulted instrument for a payment-method.' })

export type PaymentToken = z.infer<typeof PaymentTokenSchema>

export const FindEligibleMethodsResponseSchema = z
  .object({
    eligible_methods: z
      .intersection(
        PaymentMethodsSchema,
        z.any().meta({ description: 'List of payment methods that are eligible.' }),
      )
      .exactOptional(),
    payment_tokens: z
      .array(z.intersection(PaymentTokenSchema, z.any().meta({ description: 'Payment Token.' })))
      .min(1)
      .max(64)
      .meta({
        description:
          'Payment tokens for vaulted instruments, if available. This object will be included only if include_vault_tokens is set to true in the request.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Eligible payment methods along with applicable vault tokens, if requested.',
  })

export type FindEligibleMethodsResponse = z.infer<typeof FindEligibleMethodsResponseSchema>

export const PaypalRequestIdParamsSchema = z
  .string()
  .regex(/^.*$/)
  .min(1)
  .max(10000)
  .meta({ description: 'A unique ID identifying the request header for idempotency purposes.' })
export const AuthorizationParamsSchema = StandardHeaderSchemaSchema
export const PaypalAuthAssertionParamsSchema = z
  .string()
  .regex(/^.*$/)
  .min(1)
  .max(10000)
  .meta({
    description:
      'Header for an API client-provided JWT assertion that identifies the merchant. Establishing the consent to act-on-behalf of a merchant is a prerequisite for using this header.',
  })
export const UserAgentParamsSchema = StandardHeaderSchemaSchema
export const PaypalClientMetadataIdParamsSchema = GuidSchema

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
      schema: ErrorSchema,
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
      schema: ErrorSchema,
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
      schema: ErrorSchema,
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
      schema: ErrorSchema,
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
      schema: ErrorSchema,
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
            schema: z
              .object({
                id: z
                  .string()
                  .regex(/^.*$/)
                  .min(1)
                  .max(255)
                  .meta({ description: 'The ID of the webhook event notification.' })
                  .exactOptional(),
                event_version: z
                  .string()
                  .regex(/^.*$/)
                  .min(1)
                  .max(50)
                  .meta({ description: 'The version of the event.' })
                  .exactOptional(),
                create_time: DateTimeSchema.meta({
                  description: 'The date and time when the webhook event notification was created.',
                }).exactOptional(),
                resource_type: z
                  .string()
                  .regex(/^.*$/)
                  .min(1)
                  .max(100)
                  .meta({
                    description:
                      'The name of the resource related to the webhook notification event.',
                  })
                  .exactOptional(),
                resource_version: z
                  .string()
                  .regex(/^.*$/)
                  .min(1)
                  .max(50)
                  .meta({ description: 'The version of the resource.' })
                  .exactOptional(),
                event_type: z
                  .literal('PAYMENT.AUTHORIZATION.CREATED')
                  .meta({ description: 'The event that triggered the webhook event notification.' })
                  .exactOptional(),
                summary: z
                  .string()
                  .regex(/^.*$/)
                  .min(1)
                  .max(500)
                  .meta({ description: 'A summary description for the event notification.' })
                  .exactOptional(),
                resource: Authorization2Schema.exactOptional(),
                links: z
                  .array(LinkDescription2Schema)
                  .min(1)
                  .max(10)
                  .meta({ description: 'An array of request-related HATEOAS links.' })
                  .exactOptional(),
              })
              .meta({ description: 'Webhook event notification for authorization created.' }),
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
              schema: ErrorSchema,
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
            schema: z
              .object({
                id: z
                  .string()
                  .regex(/^.*$/)
                  .min(1)
                  .max(255)
                  .meta({ description: 'The ID of the webhook event notification.' })
                  .exactOptional(),
                event_version: z
                  .string()
                  .regex(/^.*$/)
                  .min(1)
                  .max(50)
                  .meta({ description: 'The version of the event.' })
                  .exactOptional(),
                create_time: DateTimeSchema.meta({
                  description: 'The date and time when the webhook event notification was created.',
                }).exactOptional(),
                resource_type: z
                  .string()
                  .regex(/^.*$/)
                  .min(1)
                  .max(100)
                  .meta({
                    description:
                      'The name of the resource related to the webhook notification event.',
                  })
                  .exactOptional(),
                resource_version: z
                  .string()
                  .regex(/^.*$/)
                  .min(1)
                  .max(50)
                  .meta({ description: 'The version of the resource.' })
                  .exactOptional(),
                event_type: z
                  .literal('PAYMENT.CAPTURE.COMPLETED')
                  .meta({ description: 'The event that triggered the webhook event notification.' })
                  .exactOptional(),
                summary: z
                  .string()
                  .regex(/^.*$/)
                  .min(1)
                  .max(500)
                  .meta({ description: 'A summary description for the event notification.' })
                  .exactOptional(),
                resource: Capture2Schema.exactOptional(),
                links: z
                  .array(LinkDescription2Schema)
                  .min(1)
                  .max(10)
                  .meta({ description: 'An array of request-related HATEOAS links.' })
                  .exactOptional(),
              })
              .meta({ description: 'Webhook event notification for capture completed.' }),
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
              schema: ErrorSchema,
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
            schema: z
              .object({
                id: z
                  .string()
                  .regex(/^.*$/)
                  .min(1)
                  .max(255)
                  .meta({ description: 'The ID of the webhook event notification.' })
                  .exactOptional(),
                event_version: z
                  .string()
                  .regex(/^.*$/)
                  .min(1)
                  .max(50)
                  .meta({ description: 'The version of the event.' })
                  .exactOptional(),
                create_time: DateTimeSchema.meta({
                  description: 'The date and time when the webhook event notification was created.',
                }).exactOptional(),
                resource_type: z
                  .string()
                  .regex(/^.*$/)
                  .min(1)
                  .max(100)
                  .meta({
                    description:
                      'The name of the resource related to the webhook notification event.',
                  })
                  .exactOptional(),
                resource_version: z
                  .string()
                  .regex(/^.*$/)
                  .min(1)
                  .max(50)
                  .meta({ description: 'The version of the resource.' })
                  .exactOptional(),
                event_type: z
                  .literal('PAYMENT.CAPTURE.DECLINED')
                  .meta({ description: 'The event that triggered the webhook event notification.' })
                  .exactOptional(),
                summary: z
                  .string()
                  .regex(/^.*$/)
                  .min(1)
                  .max(500)
                  .meta({ description: 'A summary description for the event notification.' })
                  .exactOptional(),
                resource: Capture2Schema.exactOptional(),
                links: z
                  .array(LinkDescription2Schema)
                  .min(1)
                  .max(10)
                  .meta({ description: 'An array of request-related HATEOAS links.' })
                  .exactOptional(),
              })
              .meta({ description: 'Webhook event notification for capture declined.' }),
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
              schema: ErrorSchema,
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
            schema: z
              .object({
                id: z
                  .string()
                  .regex(/^.*$/)
                  .min(1)
                  .max(255)
                  .meta({ description: 'The ID of the webhook event notification.' })
                  .exactOptional(),
                event_version: z
                  .string()
                  .regex(/^.*$/)
                  .min(1)
                  .max(50)
                  .meta({ description: 'The version of the event.' })
                  .exactOptional(),
                create_time: DateTimeSchema.meta({
                  description: 'The date and time when the webhook event notification was created.',
                }).exactOptional(),
                resource_type: z
                  .string()
                  .regex(/^.*$/)
                  .min(1)
                  .max(100)
                  .meta({
                    description:
                      'The name of the resource related to the webhook notification event.',
                  })
                  .exactOptional(),
                resource_version: z
                  .string()
                  .regex(/^.*$/)
                  .min(1)
                  .max(50)
                  .meta({ description: 'The version of the resource.' })
                  .exactOptional(),
                event_type: z
                  .literal('PAYMENT.CAPTURE.PENDING')
                  .meta({ description: 'The event that triggered the webhook event notification.' })
                  .exactOptional(),
                summary: z
                  .string()
                  .regex(/^.*$/)
                  .min(1)
                  .max(500)
                  .meta({ description: 'A summary description for the event notification.' })
                  .exactOptional(),
                resource: Capture2Schema.exactOptional(),
                links: z
                  .array(LinkDescription2Schema)
                  .min(1)
                  .max(10)
                  .meta({ description: 'An array of request-related HATEOAS links.' })
                  .exactOptional(),
              })
              .meta({
                description:
                  'Webhook event notification for capture pending due to incomplete KYC.',
              }),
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
              schema: ErrorSchema,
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
            schema: z
              .object({
                id: z
                  .string()
                  .regex(/^.*$/)
                  .min(1)
                  .max(255)
                  .meta({ description: 'The ID of the webhook event notification.' })
                  .exactOptional(),
                event_version: z
                  .string()
                  .regex(/^.*$/)
                  .min(1)
                  .max(50)
                  .meta({ description: 'The version of the event.' })
                  .exactOptional(),
                create_time: DateTimeSchema.meta({
                  description: 'The date and time when the webhook event notification was created.',
                }).exactOptional(),
                resource_type: z
                  .string()
                  .regex(/^.*$/)
                  .min(1)
                  .max(100)
                  .meta({
                    description:
                      'The name of the resource related to the webhook notification event.',
                  })
                  .exactOptional(),
                resource_version: z
                  .string()
                  .regex(/^.*$/)
                  .min(1)
                  .max(50)
                  .meta({ description: 'The version of the resource.' })
                  .exactOptional(),
                event_type: z
                  .literal('PAYMENT.AUTHORIZATION.VOIDED')
                  .meta({ description: 'The event that triggered the webhook event notification.' })
                  .exactOptional(),
                summary: z
                  .string()
                  .regex(/^.*$/)
                  .min(1)
                  .max(500)
                  .meta({ description: 'A summary description for the event notification.' })
                  .exactOptional(),
                resource: Authorization2Schema.exactOptional(),
                links: z
                  .array(LinkDescription2Schema)
                  .min(1)
                  .max(10)
                  .meta({ description: 'An array of request-related HATEOAS links.' })
                  .exactOptional(),
              })
              .meta({ description: 'Webhook event notification for authorization voided.' }),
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
              schema: ErrorSchema,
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
            schema: z
              .object({
                id: z
                  .string()
                  .regex(/^.*$/)
                  .min(1)
                  .max(255)
                  .meta({ description: 'The ID of the webhook event notification.' })
                  .exactOptional(),
                event_version: z
                  .string()
                  .regex(/^.*$/)
                  .min(1)
                  .max(50)
                  .meta({ description: 'The version of the event.' })
                  .exactOptional(),
                create_time: DateTimeSchema.meta({
                  description: 'The date and time when the webhook event notification was created.',
                }).exactOptional(),
                resource_type: z
                  .string()
                  .regex(/^.*$/)
                  .min(1)
                  .max(100)
                  .meta({
                    description:
                      'The name of the resource related to the webhook notification event.',
                  })
                  .exactOptional(),
                resource_version: z
                  .string()
                  .regex(/^.*$/)
                  .min(1)
                  .max(50)
                  .meta({ description: 'The version of the resource.' })
                  .exactOptional(),
                event_type: z
                  .literal('PAYMENT.AUTHORIZATION.VOIDED')
                  .meta({ description: 'The event that triggered the webhook event notification.' })
                  .exactOptional(),
                summary: z
                  .string()
                  .regex(/^.*$/)
                  .min(1)
                  .max(500)
                  .meta({ description: 'A summary description for the event notification.' })
                  .exactOptional(),
                resource: Authorization2Schema.exactOptional(),
                links: z
                  .array(LinkDescription2Schema)
                  .min(1)
                  .max(10)
                  .meta({ description: 'An array of request-related HATEOAS links.' })
                  .exactOptional(),
              })
              .meta({
                description: 'Webhook event notification for authorization voided due to expiry.',
              }),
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
              schema: ErrorSchema,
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
            schema: z
              .object({
                id: z
                  .string()
                  .regex(/^.*$/)
                  .min(1)
                  .max(255)
                  .meta({ description: 'The ID of the webhook event notification.' })
                  .exactOptional(),
                event_version: z
                  .string()
                  .regex(/^.*$/)
                  .min(1)
                  .max(50)
                  .meta({ description: 'The version of the event.' })
                  .exactOptional(),
                create_time: DateTimeSchema.meta({
                  description: 'The date and time when the webhook event notification was created.',
                }).exactOptional(),
                resource_type: z
                  .string()
                  .regex(/^.*$/)
                  .min(1)
                  .max(100)
                  .meta({
                    description:
                      'The name of the resource related to the webhook notification event.',
                  })
                  .exactOptional(),
                resource_version: z
                  .string()
                  .regex(/^.*$/)
                  .min(1)
                  .max(50)
                  .meta({ description: 'The version of the resource.' })
                  .exactOptional(),
                event_type: z
                  .literal('PAYMENT.CAPTURE.REFUNDED')
                  .meta({ description: 'The event that triggered the webhook event notification.' })
                  .exactOptional(),
                summary: z
                  .string()
                  .regex(/^.*$/)
                  .min(1)
                  .max(500)
                  .meta({ description: 'A summary description for the event notification.' })
                  .exactOptional(),
                resource: RefundSchema.exactOptional(),
                links: z
                  .array(LinkDescription2Schema)
                  .min(1)
                  .max(10)
                  .meta({ description: 'An array of request-related HATEOAS links.' })
                  .exactOptional(),
              })
              .meta({ description: 'Webhook event notification for capture refunded.' }),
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
              schema: ErrorSchema,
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
            schema: z
              .object({
                id: z
                  .string()
                  .regex(/^.*$/)
                  .min(1)
                  .max(255)
                  .meta({ description: 'The ID of the webhook event notification.' })
                  .exactOptional(),
                event_version: z
                  .string()
                  .regex(/^.*$/)
                  .min(1)
                  .max(50)
                  .meta({ description: 'The version of the event.' })
                  .exactOptional(),
                create_time: DateTimeSchema.meta({
                  description: 'The date and time when the webhook event notification was created.',
                }).exactOptional(),
                resource_type: z
                  .string()
                  .regex(/^.*$/)
                  .min(1)
                  .max(100)
                  .meta({
                    description:
                      'The name of the resource related to the webhook notification event.',
                  })
                  .exactOptional(),
                resource_version: z
                  .string()
                  .regex(/^.*$/)
                  .min(1)
                  .max(50)
                  .meta({ description: 'The version of the resource.' })
                  .exactOptional(),
                event_type: z
                  .literal('PAYMENT.REFUND.COMPLETED')
                  .meta({ description: 'The event that triggered the webhook event notification.' })
                  .exactOptional(),
                summary: z
                  .string()
                  .regex(/^.*$/)
                  .min(1)
                  .max(500)
                  .meta({ description: 'A summary description for the event notification.' })
                  .exactOptional(),
                resource: RefundSchema.exactOptional(),
                links: z
                  .array(LinkDescription2Schema)
                  .min(1)
                  .max(10)
                  .meta({ description: 'An array of request-related HATEOAS links.' })
                  .exactOptional(),
              })
              .meta({ description: 'Webhook event notification for refund completed.' }),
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
              schema: ErrorSchema,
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
            schema: z
              .object({
                context_id: z
                  .string()
                  .regex(/^.*$/)
                  .min(1)
                  .max(255)
                  .meta({ description: 'The context ID for the payment verification.' })
                  .exactOptional(),
                idempotent: z
                  .boolean()
                  .meta({ description: 'Indicates if the operation is idempotent.' })
                  .exactOptional(),
              })
              .meta({
                description: 'Webhook event notification for payment verification verified.',
              }),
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
              schema: ErrorSchema,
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
            schema: z
              .object({
                context_id: z
                  .string()
                  .regex(/^.*$/)
                  .min(1)
                  .max(255)
                  .meta({ description: 'The context ID for the payment verification.' })
                  .exactOptional(),
                idempotent: z
                  .boolean()
                  .meta({ description: 'Indicates if the operation is idempotent.' })
                  .exactOptional(),
              })
              .meta({ description: 'Webhook event notification for payment verification failed.' }),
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
              schema: ErrorSchema,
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

export const getV2PaymentsAuthorizationsAuthorizationIdHandler = defineHandler({
  param: z.object({
    authorization_id: z
      .string()
      .regex(/^[\S\s]*$/)
      .min(0)
      .max(2147483647),
  }),
  header: z.object({
    authorization: StandardHeaderSchemaSchema.exactOptional(),
    'paypal-auth-assertion': z
      .string()
      .regex(/^.*$/)
      .min(1)
      .max(10000)
      .meta({
        description:
          'Header for an API client-provided JWT assertion that identifies the merchant. Establishing the consent to act-on-behalf of a merchant is a prerequisite for using this header.',
      })
      .exactOptional(),
  }),
  response: Authorization2Schema,
})

export const postV2PaymentsAuthorizationsAuthorizationIdCaptureHandler = defineHandler({
  param: z.object({
    authorization_id: z
      .string()
      .regex(/^[\S\s]*$/)
      .min(0)
      .max(2147483647),
  }),
  header: z.object({
    'paypal-request-id': z
      .string()
      .regex(/^.*$/)
      .min(1)
      .max(10000)
      .meta({ description: 'A unique ID identifying the request header for idempotency purposes.' })
      .exactOptional(),
    prefer: z
      .string()
      .regex(/^[\S\s]*$/)
      .min(0)
      .max(2147483647)
      .default('return=minimal')
      .exactOptional(),
    authorization: StandardHeaderSchemaSchema.exactOptional(),
    'paypal-auth-assertion': z
      .string()
      .regex(/^.*$/)
      .min(1)
      .max(10000)
      .meta({
        description:
          'Header for an API client-provided JWT assertion that identifies the merchant. Establishing the consent to act-on-behalf of a merchant is a prerequisite for using this header.',
      })
      .exactOptional(),
  }),
  json: CaptureRequestSchema,
  response: Capture2Schema,
})

export const postV2PaymentsAuthorizationsAuthorizationIdReauthorizeHandler = defineHandler({
  param: z.object({
    authorization_id: z
      .string()
      .regex(/^[\S\s]*$/)
      .min(0)
      .max(2147483647),
  }),
  header: z.object({
    'paypal-request-id': z
      .string()
      .regex(/^.*$/)
      .min(1)
      .max(10000)
      .meta({ description: 'A unique ID identifying the request header for idempotency purposes.' })
      .exactOptional(),
    prefer: z
      .string()
      .regex(/^[\S\s]*$/)
      .min(0)
      .max(2147483647)
      .default('return=minimal')
      .exactOptional(),
    authorization: StandardHeaderSchemaSchema.exactOptional(),
    'paypal-auth-assertion': z
      .string()
      .regex(/^.*$/)
      .min(1)
      .max(10000)
      .meta({
        description:
          'Header for an API client-provided JWT assertion that identifies the merchant. Establishing the consent to act-on-behalf of a merchant is a prerequisite for using this header.',
      })
      .exactOptional(),
  }),
  json: ReauthorizeRequestSchema,
  response: Authorization2Schema,
})

export const postV2PaymentsAuthorizationsAuthorizationIdVoidHandler = defineHandler({
  param: z.object({
    authorization_id: z
      .string()
      .regex(/^[\S\s]*$/)
      .min(0)
      .max(2147483647),
  }),
  header: z.object({
    authorization: StandardHeaderSchemaSchema.exactOptional(),
    'paypal-auth-assertion': z
      .string()
      .regex(/^.*$/)
      .min(1)
      .max(10000)
      .meta({
        description:
          'Header for an API client-provided JWT assertion that identifies the merchant. Establishing the consent to act-on-behalf of a merchant is a prerequisite for using this header.',
      })
      .exactOptional(),
    'paypal-request-id': z
      .string()
      .regex(/^.*$/)
      .min(1)
      .max(10000)
      .meta({ description: 'A unique ID identifying the request header for idempotency purposes.' })
      .exactOptional(),
    prefer: z
      .string()
      .regex(/^[\S\s]*$/)
      .min(0)
      .max(2147483647)
      .default('return=minimal')
      .exactOptional(),
  }),
  response: Authorization2Schema,
})

export const getV2PaymentsCapturesCaptureIdHandler = defineHandler({
  param: z.object({
    capture_id: z
      .string()
      .regex(/^[\S\s]*$/)
      .min(0)
      .max(2147483647),
  }),
  header: z.object({ authorization: StandardHeaderSchemaSchema.exactOptional() }),
  response: Capture2Schema,
})

export const postV2PaymentsCapturesCaptureIdRefundHandler = defineHandler({
  param: z.object({
    capture_id: z
      .string()
      .regex(/^[\S\s]*$/)
      .min(0)
      .max(2147483647),
  }),
  header: z.object({
    'paypal-request-id': z
      .string()
      .regex(/^.*$/)
      .min(1)
      .max(10000)
      .meta({ description: 'A unique ID identifying the request header for idempotency purposes.' })
      .exactOptional(),
    prefer: z
      .string()
      .regex(/^[\S\s]*$/)
      .min(0)
      .max(2147483647)
      .default('return=minimal')
      .exactOptional(),
    authorization: StandardHeaderSchemaSchema.exactOptional(),
    'paypal-auth-assertion': z
      .string()
      .regex(/^.*$/)
      .min(1)
      .max(10000)
      .meta({
        description:
          'Header for an API client-provided JWT assertion that identifies the merchant. Establishing the consent to act-on-behalf of a merchant is a prerequisite for using this header.',
      })
      .exactOptional(),
  }),
  json: RefundRequestSchema,
  response: RefundSchema,
})

export const postV2PaymentsFindEligibleMethodsHandler = defineHandler({
  header: z.object({
    authorization: StandardHeaderSchemaSchema.exactOptional(),
    'paypal-auth-assertion': z
      .string()
      .regex(/^.*$/)
      .min(1)
      .max(10000)
      .meta({
        description:
          'Header for an API client-provided JWT assertion that identifies the merchant. Establishing the consent to act-on-behalf of a merchant is a prerequisite for using this header.',
      })
      .exactOptional(),
    'user-agent': StandardHeaderSchemaSchema.exactOptional(),
    'paypal-client-metadata-id': GuidSchema.exactOptional(),
  }),
  json: FindEligibleMethodsRequestSchema,
  response: FindEligibleMethodsResponseSchema,
})

export const getV2PaymentsRefundsRefundIdHandler = defineHandler({
  param: z.object({
    refund_id: z
      .string()
      .regex(/^[\S\s]*$/)
      .min(0)
      .max(2147483647),
  }),
  header: z.object({
    authorization: StandardHeaderSchemaSchema.exactOptional(),
    'paypal-auth-assertion': z
      .string()
      .regex(/^.*$/)
      .min(1)
      .max(10000)
      .meta({
        description:
          'Header for an API client-provided JWT assertion that identifies the merchant. Establishing the consent to act-on-behalf of a merchant is a prerequisite for using this header.',
      })
      .exactOptional(),
  }),
  response: RefundSchema,
})
