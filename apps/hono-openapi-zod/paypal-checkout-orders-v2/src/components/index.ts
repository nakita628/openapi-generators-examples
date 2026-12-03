import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const GuidSchema = z
  .string()
  .regex(/^[A-Za-z0-9-{}(),]*$/)
  .min(1)
  .max(68)
  .meta({ description: 'A Globally Unique Identifier (GUID) value.' })
  .meta({ ref: 'guid' })

export type Guid = z.infer<typeof GuidSchema>

export const StandardHeaderSchemaSchema = z
  .string()
  .regex(/^.*$/)
  .min(1)
  .max(16000)
  .meta({
    description:
      'Standard headers are generally less restrictive in structure due to historical precedent across browsers, etc. This is a common schema for use in defining most standard headers.',
  })
  .meta({ ref: 'standard_header_schema' })

export type StandardHeaderSchema = z.infer<typeof StandardHeaderSchemaSchema>

export const CheckoutPaymentIntentSchema = z
  .enum(['CAPTURE', 'AUTHORIZE'])
  .meta({
    description:
      'The intent to either capture payment immediately or authorize a payment for an order after order creation.',
  })
  .meta({ ref: 'checkout_payment_intent' })

export type CheckoutPaymentIntent = z.infer<typeof CheckoutPaymentIntentSchema>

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
  .meta({ ref: 'email' })

export type Email = z.infer<typeof EmailSchema>

export const AccountIdSchema = z
  .string()
  .regex(/^[2-9A-HJ-NP-Z]{13}$/)
  .length(13)
  .meta({ description: 'The account identifier for a PayPal account.' })
  .meta({ ref: 'account_id' })

export type AccountId = z.infer<typeof AccountIdSchema>

export const PayerBaseSchema = z
  .object({
    email_address: z
      .intersection(EmailSchema, z.any().meta({ description: 'The email address of the payer.' }))
      .exactOptional(),
    payer_id: z
      .intersection(
        AccountIdSchema,
        z.any().meta({ description: 'The PayPal-assigned ID for the payer.', readOnly: true }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The customer who approves and pays for the order. The customer is also known as the payer.',
  })
  .meta({ ref: 'payer_base' })

export type PayerBase = z.infer<typeof PayerBaseSchema>

export const NameSchema = z
  .object({
    prefix: z
      .string()
      .regex(/^[\S\s]*$/)
      .min(0)
      .max(140)
      .meta({ description: "The prefix, or title, to the party's name." })
      .exactOptional(),
    given_name: z
      .string()
      .regex(/^[\S\s]*$/)
      .min(0)
      .max(140)
      .meta({ description: "When the party is a person, the party's given, or first, name." })
      .exactOptional(),
    surname: z
      .string()
      .regex(/^[\S\s]*$/)
      .min(0)
      .max(140)
      .meta({
        description:
          "When the party is a person, the party's surname or family name. Also known as the last name. Required when the party is a person. Use also to store multiple surnames including the matronymic, or mother's, surname.",
      })
      .exactOptional(),
    middle_name: z
      .string()
      .regex(/^[\S\s]*$/)
      .min(0)
      .max(140)
      .meta({
        description:
          "When the party is a person, the party's middle name. Use also to store multiple middle names including the patronymic, or father's, middle name.",
      })
      .exactOptional(),
    suffix: z
      .string()
      .regex(/^[\S\s]*$/)
      .min(0)
      .max(140)
      .meta({ description: "The suffix for the party's name." })
      .exactOptional(),
    full_name: z
      .string()
      .regex(/^[\S\s]*$/)
      .min(0)
      .max(300)
      .meta({ description: "When the party is a person, the party's full name." })
      .exactOptional(),
  })
  .meta({ description: 'The name of the party.' })
  .meta({ ref: 'name' })

export type Name = z.infer<typeof NameSchema>

export const PhoneTypeSchema = z
  .enum(['FAX', 'HOME', 'MOBILE', 'OTHER', 'PAGER'])
  .meta({ description: 'The phone type.' })
  .meta({ ref: 'phone_type' })

export type PhoneType = z.infer<typeof PhoneTypeSchema>

export const PhoneNumberWithoutCountryCodeSchema = z
  .object({
    national_number: z
      .string()
      .regex(/^[0-9]{1,14}?$/)
      .min(1)
      .max(14)
      .meta({
        description:
          'The national number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). The combined length of the country calling code (CC) and the national number must not be greater than 15 digits. The national number consists of a national destination code (NDC) and subscriber number (SN).',
      }),
  })
  .meta({
    description:
      'A structured representation of a phone number conforming to the international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en),requiring only the national_number field.',
  })
  .meta({ ref: 'phone_number_without_country_code' })

export type PhoneNumberWithoutCountryCode = z.infer<typeof PhoneNumberWithoutCountryCodeSchema>

export const PhoneWithTypeSchema = z
  .object({
    phone_type: PhoneTypeSchema.exactOptional(),
    phone_number: z.intersection(
      PhoneNumberWithoutCountryCodeSchema,
      z
        .any()
        .meta({
          description:
            'The phone number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). Supports only the `national_number` property.',
        }),
    ),
  })
  .meta({ description: 'The phone information.' })
  .meta({ ref: 'phone_with_type' })

export type PhoneWithType = z.infer<typeof PhoneWithTypeSchema>

export const DateNoTimeSchema = z
  .string()
  .regex(/^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])$/)
  .length(10)
  .meta({
    description:
      'The stand-alone date, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). To represent special legal values, such as a date of birth, you should use dates with no associated time or time-zone data. Whenever possible, use the standard `date_time` type. This regular expression does not validate all dates. For example, February 31 is valid and nothing is known about leap years.',
  })
  .meta({ ref: 'date_no_time' })

export type DateNoTime = z.infer<typeof DateNoTimeSchema>

export const TaxInfoSchema = z
  .object({
    tax_id: z
      .string()
      .regex(/^.*([a-zA-Z0-9]).*$/)
      .min(1)
      .max(14)
      .meta({ description: "The customer's tax ID value." }),
    tax_id_type: z.enum(['BR_CPF', 'BR_CNPJ']).meta({ description: "The customer's tax ID type." }),
  })
  .meta({
    description:
      'The tax ID of the customer. The customer is also known as the payer. Both `tax_id` and `tax_id_type` are required.',
  })
  .meta({ ref: 'tax_info' })

export type TaxInfo = z.infer<typeof TaxInfoSchema>

export const CountryCodeSchema = z
  .string()
  .regex(/^([A-Z]{2}|C2)$/)
  .length(2)
  .meta({
    description:
      'The [2-character ISO 3166-1 code](/api/rest/reference/country-codes/) that identifies the country or region.<blockquote><strong>Note:</strong> The country code for Great Britain is <code>GB</code> and not <code>UK</code> as used in the top-level domain names for that country. Use the `C2` country code for China worldwide for comparable uncontrolled price (CUP) method, bank card, and cross-border transactions.</blockquote>',
  })
  .meta({ ref: 'country_code' })

export type CountryCode = z.infer<typeof CountryCodeSchema>

export const AddressPortableSchema = z
  .object({
    address_line_1: z
      .string()
      .regex(/^[\S\s]*$/)
      .min(0)
      .max(300)
      .meta({
        description:
          'The first line of the address, such as number and street, for example, `173 Drury Lane`. Needed for data entry, and Compliance and Risk checks. This field needs to pass the full address.',
      })
      .exactOptional(),
    address_line_2: z
      .string()
      .regex(/^[\S\s]*$/)
      .min(0)
      .max(300)
      .meta({
        description: 'The second line of the address, for example, a suite or apartment number.',
      })
      .exactOptional(),
    address_line_3: z
      .string()
      .regex(/^[\S\s]*$/)
      .min(0)
      .max(100)
      .meta({
        description:
          'The third line of the address, if needed. Examples include a street complement for Brazil, direction text, such as `next to Walmart`, or a landmark in an Indian address.',
      })
      .exactOptional(),
    admin_area_4: z
      .string()
      .regex(/^[\S\s]*$/)
      .min(0)
      .max(100)
      .meta({
        description:
          'The neighborhood, ward, or district. This is smaller than `admin_area_level_3` or `sub_locality`. Value is:<ul><li>The postal sorting code that is used in Guernsey and many French territories, such as French Guiana.</li><li>The fine-grained administrative levels in China.</li></ul>',
      })
      .exactOptional(),
    admin_area_3: z
      .string()
      .regex(/^[\S\s]*$/)
      .min(0)
      .max(100)
      .meta({
        description:
          "The sub-locality, suburb, neighborhood, or district. This is smaller than `admin_area_level_2`. Value is:<ul><li>Brazil. Suburb, *bairro*, or neighborhood.</li><li>India. Sub-locality or district. Street name information isn't always available, but a sub-locality or district can be a very small area.</li></ul>",
      })
      .exactOptional(),
    admin_area_2: z
      .string()
      .regex(/^[\S\s]*$/)
      .min(0)
      .max(120)
      .meta({ description: 'A city, town, or village. Smaller than `admin_area_level_1`.' })
      .exactOptional(),
    admin_area_1: z
      .string()
      .regex(/^[\S\s]*$/)
      .min(0)
      .max(300)
      .meta({
        description:
          'The highest-level sub-division in a country, which is usually a province, state, or ISO-3166-2 subdivision. This data is formatted for postal delivery, for example, `CA` and not `California`. Value, by country, is:<ul><li>UK. A county.</li><li>US. A state.</li><li>Canada. A province.</li><li>Japan. A prefecture.</li><li>Switzerland. A *kanton*.</li></ul>',
      })
      .exactOptional(),
    postal_code: z
      .string()
      .regex(/^[\S\s]*$/)
      .min(0)
      .max(60)
      .meta({
        description:
          'The postal code, which is the ZIP code or equivalent. Typically required for countries with a postal code or an equivalent. See [postal code](https://en.wikipedia.org/wiki/Postal_code).',
      })
      .exactOptional(),
    country_code: CountryCodeSchema,
    address_details: z
      .object({
        street_number: z
          .string()
          .regex(/^[\S\s]*$/)
          .min(0)
          .max(100)
          .meta({ description: 'The street number.' })
          .exactOptional(),
        street_name: z
          .string()
          .regex(/^[\S\s]*$/)
          .min(0)
          .max(100)
          .meta({ description: 'The street name. Just `Drury` in `Drury Lane`.' })
          .exactOptional(),
        street_type: z
          .string()
          .regex(/^[\S\s]*$/)
          .min(0)
          .max(100)
          .meta({
            description: 'The street type. For example, avenue, boulevard, road, or expressway.',
          })
          .exactOptional(),
        delivery_service: z
          .string()
          .regex(/^[\S\s]*$/)
          .min(0)
          .max(100)
          .meta({
            description: 'The delivery service. Post office box, bag number, or post office name.',
          })
          .exactOptional(),
        building_name: z
          .string()
          .regex(/^[\S\s]*$/)
          .min(0)
          .max(100)
          .meta({
            description:
              'A named locations that represents the premise. Usually a building name or number or collection of buildings with a common name or number. For example, <code>Craven House</code>.',
          })
          .exactOptional(),
        sub_building: z
          .string()
          .regex(/^[\S\s]*$/)
          .min(0)
          .max(100)
          .meta({
            description:
              'The first-order entity below a named building or location that represents the sub-premise. Usually a single building within a collection of buildings with a common name. Can be a flat, story, floor, room, or apartment.',
          })
          .exactOptional(),
      })
      .meta({
        description:
          "The non-portable additional address details include fine-grain address information for Compliance, Risk, and other scenarios. This isn't portable with common third-party and open source applications. This can include data that is redundant with core fields. For example, `address_portable.address_line_1` is usually a combination of `address_details.street_number`, `street_name`, and `street_type`.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The portable international postal address. Maps to [AddressValidationMetadata](https://github.com/googlei18n/libaddressinput/wiki/AddressValidationMetadata) and HTML 5.1 [Autofilling form controls: the autocomplete attribute](https://www.w3.org/TR/html51/sec-forms.html#autofilling-form-controls-the-autocomplete-attribute).',
  })
  .meta({ ref: 'address_portable' })

export type AddressPortable = z.infer<typeof AddressPortableSchema>

export const CountryCode2Schema = z
  .string()
  .regex(/^([A-Z]{2}|C2)$/)
  .length(2)
  .meta({
    description:
      'The [two-character ISO 3166-1 code](/api/rest/reference/country-codes/) that identifies the country or region.<blockquote><strong>Note:</strong> The country code for Great Britain is <code>GB</code> and not <code>UK</code> as used in the top-level domain names for that country. Use the `C2` country code for China worldwide for comparable uncontrolled price (CUP) method, bank card, and cross-border transactions.</blockquote>',
  })
  .meta({ ref: 'country_code-2' })

export type CountryCode2 = z.infer<typeof CountryCode2Schema>

export const PayerSchema = z
  .intersection(
    PayerBaseSchema,
    z.object({
      name: z
        .intersection(
          NameSchema,
          z
            .any()
            .refine(
              (val) =>
                !z.union([z.any(), z.any(), z.any(), z.any(), z.any()]).safeParse(val).success,
            )
            .meta({
              description:
                'The name of the payer. Supports only the `given_name` and `surname` properties.',
            }),
        )
        .exactOptional(),
      phone: z
        .intersection(
          PhoneWithTypeSchema,
          z
            .any()
            .meta({
              description:
                'The phone number of the customer. Available only when you enable the **Contact Telephone Number** option in the <a href="https://www.paypal.com/cgi-bin/customerprofileweb?cmd=_profile-website-payments">**Profile & Settings**</a> for the merchant\'s PayPal account. The `phone.phone_number` supports only `national_number`.',
            }),
        )
        .exactOptional(),
      birth_date: z
        .intersection(
          DateNoTimeSchema,
          z.any().meta({ description: 'The birth date of the payer in `YYYY-MM-DD` format.' }),
        )
        .exactOptional(),
      tax_info: z
        .intersection(
          TaxInfoSchema,
          z
            .any()
            .meta({
              description:
                "The tax information of the payer. Required only for Brazilian payer's. Both `tax_id` and `tax_id_type` are required.",
            }),
        )
        .exactOptional(),
      address: z
        .intersection(
          AddressPortableSchema,
          z
            .any()
            .refine((val) => !z.union([z.any(), z.any(), z.any(), z.any()]).safeParse(val).success)
            .meta({
              description:
                'The address of the payer. Supports only the `address_line_1`, `address_line_2`, `admin_area_1`, `admin_area_2`, `postal_code`, and `country_code` properties. Also referred to as the billing address of the customer.',
            }),
        )
        .exactOptional(),
    }),
  )
  .meta({
    description:
      'The customer who approves and pays for the order. The customer is also known as the payer.',
  })
  .meta({ ref: 'payer' })

export type Payer = z.infer<typeof PayerSchema>

export const CurrencyCodeSchema = z
  .string()
  .regex(/^[\S\s]*$/)
  .length(3)
  .meta({
    description:
      'The [three-character ISO-4217 currency code](/api/rest/reference/currency-codes/) that identifies the currency.',
  })
  .meta({ ref: 'currency_code' })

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
  .meta({ ref: 'money' })

export type Money = z.infer<typeof MoneySchema>

export const DiscountWithBreakdownSchema = z
  .intersection(MoneySchema, z.object({}))
  .meta({
    description:
      'The discount amount and currency code. For list of supported currencies and decimal precision, see the PayPal REST APIs <a href="/docs/integration/direct/rest/currency-codes/">Currency Codes</a>.',
  })
  .meta({ ref: 'discount_with_breakdown' })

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
  .meta({ ref: 'amount_breakdown' })

export type AmountBreakdown = z.infer<typeof AmountBreakdownSchema>

export const AmountWithBreakdownSchema = z
  .intersection(MoneySchema, z.object({ breakdown: AmountBreakdownSchema.exactOptional() }))
  .meta({
    description:
      'The total order amount with an optional breakdown that provides details, such as the total item amount, total tax amount, shipping, handling, insurance, and discounts, if any.<br/>If you specify `amount.breakdown`, the amount equals `item_total` plus `tax_total` plus `shipping` plus `handling` plus `insurance` minus `shipping_discount` minus discount.<br/>The amount must be a positive number. For listed of supported currencies and decimal precision, see the PayPal REST APIs <a href="/docs/integration/direct/rest/currency-codes/">Currency Codes</a>.',
  })
  .meta({ ref: 'amount_with_breakdown' })

export type AmountWithBreakdown = z.infer<typeof AmountWithBreakdownSchema>

export const PayeeBaseSchema = z
  .object({
    email_address: z
      .intersection(EmailSchema, z.any().meta({ description: 'The email address of merchant.' }))
      .exactOptional(),
    merchant_id: z
      .intersection(
        AccountIdSchema,
        z.any().meta({ description: 'The encrypted PayPal account ID of the merchant.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The details for the merchant who receives the funds and fulfills the order. The merchant is also known as the payee.',
  })
  .meta({ ref: 'payee_base' })

export type PayeeBase = z.infer<typeof PayeeBaseSchema>

export const PhoneSchema = z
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
      'The phone number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en).',
  })
  .meta({ ref: 'phone' })

export type Phone = z.infer<typeof PhoneSchema>

export const PayeeSchema = z
  .intersection(PayeeBaseSchema, z.object({}))
  .meta({
    description:
      'The merchant who receives the funds and fulfills the order. The merchant is also known as the payee.',
  })
  .meta({ ref: 'payee' })

export type Payee = z.infer<typeof PayeeSchema>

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
  .meta({ ref: 'platform_fee' })

export type PlatformFee = z.infer<typeof PlatformFeeSchema>

export const DisbursementModeSchema = z
  .enum(['INSTANT', 'DELAYED'])
  .default('INSTANT')
  .meta({ description: 'The funds that are held on behalf of the merchant.' })
  .meta({ ref: 'disbursement_mode' })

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
  .meta({ ref: 'payment_instruction' })

export type PaymentInstruction = z.infer<typeof PaymentInstructionSchema>

export const UniversalProductCodeSchema = z
  .object({
    type: z
      .enum(['UPC-A', 'UPC-B', 'UPC-C', 'UPC-D', 'UPC-E', 'UPC-2', 'UPC-5'])
      .meta({ description: 'The Universal Product Code type.' }),
    code: z
      .string()
      .regex(/^[0-9]{0,17}$/)
      .min(6)
      .max(17)
      .meta({ description: 'The UPC product code of the item.' }),
  })
  .meta({ description: 'The Universal Product Code of the item.' })
  .meta({ ref: 'universal_product_code' })

export type UniversalProductCode = z.infer<typeof UniversalProductCodeSchema>

export const PricingSchemeSchema = z
  .object({
    price: z
      .intersection(
        MoneySchema,
        z
          .any()
          .meta({
            description: 'The price the customer will be charged based on the pricing model',
          }),
      )
      .exactOptional(),
    pricing_model: z
      .enum(['FIXED', 'VARIABLE', 'AUTO_RELOAD'])
      .meta({ description: 'The pricing model for the billing cycle.' }),
    reload_threshold_amount: z
      .intersection(
        MoneySchema,
        z
          .any()
          .meta({
            description:
              'The threshold amount on which the reload charge would be triggered. This will be associated with the account-balance where if the account-balance goes below this amount then customer would incur reload charge.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The pricing scheme details.' })
  .meta({ ref: 'pricing_scheme' })

export type PricingScheme = z.infer<typeof PricingSchemeSchema>

export const BillingCycleSchema = z
  .object({
    tenure_type: z
      .enum(['REGULAR', 'TRIAL'])
      .meta({
        description:
          'The tenure type of the billing cycle identifies if the billing cycle is a trial(free or discounted) or regular billing cycle.',
      }),
    pricing_scheme: z
      .intersection(
        PricingSchemeSchema,
        z
          .any()
          .meta({
            description:
              'The active pricing scheme for this billing cycle. A free trial billing cycle does not require a pricing scheme.',
          }),
      )
      .exactOptional(),
    total_cycles: z
      .int()
      .min(0)
      .max(999)
      .default(1)
      .meta({
        description:
          'The number of times this billing cycle gets executed. Trial billing cycles can only be executed a finite number of times (value between <code>1</code> and <code>999</code> for <code>total_cycles</code>). Regular billing cycles can be executed infinite times (value of <code>0</code> for <code>total_cycles</code>) or a finite number of times (value between <code>1</code> and <code>999</code> for <code>total_cycles</code>).',
      })
      .exactOptional(),
    sequence: z
      .int()
      .min(1)
      .max(3)
      .default(1)
      .meta({
        description:
          'The order in which this cycle is to run among other billing cycles. For example, a trial billing cycle has a `sequence` of `1` while a regular billing cycle has a `sequence` of `2`, so that trial cycle runs before the regular cycle.',
      })
      .exactOptional(),
    start_date: z
      .intersection(
        DateNoTimeSchema,
        z
          .any()
          .meta({
            description:
              'The start date for the billing cycle, in YYYY-MM-DD. This field should be not be provided if the billing cycle starts at the time of checkout. When this field is not provided, the billing cycle amount will be included in any data validations confirming that the total provided by the merchant match the sum of individual items due at the time of checkout. Only one billing cycle (with sequence equal to 1) can have a no start date.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The billing cycle providing details of the billing frequency, amount, duration and if the billing cycle is a free, discounted or regular billing cycle. The sequence of the billing cycle will be in the following order - free trial billing cycle(s), discounted trial billing cycle(s), regular billing cycle(s).',
  })
  .meta({ ref: 'billing_cycle' })

export type BillingCycle = z.infer<typeof BillingCycleSchema>

export const OrderBillingPlanSchema = z
  .object({
    billing_cycles: z
      .array(BillingCycleSchema)
      .min(1)
      .max(3)
      .meta({
        description:
          'An array of billing cycles for trial billing and regular billing. A plan can have at most two trial cycles and only one regular cycle.',
      }),
    setup_fee: z
      .intersection(
        MoneySchema,
        z
          .any()
          .meta({
            description:
              'The setup fee for the recurring plan. Ensure its part of the item amount.',
          }),
      )
      .exactOptional(),
    name: z
      .string()
      .regex(/^[A-Za-z0-9() +',.:-]+$/)
      .min(1)
      .max(127)
      .meta({ description: 'Name of the recurring plan.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Metadata for merchant-managed recurring billing plans. Valid only during the saved payment method token or billing agreement creation.',
  })
  .meta({ ref: 'order_billing_plan' })

export type OrderBillingPlan = z.infer<typeof OrderBillingPlanSchema>

export const ItemRequestSchema = z
  .object({
    name: z
      .string()
      .regex(/^[\S\s]*$/)
      .min(1)
      .max(3000)
      .meta({
        description:
          'The item name or title. <blockquote>This field supports up to 3000 characters, but <strong>any content beyond 127 characters (including spaces) will be truncated. The 127 character limit is reflected in the response</strong> representation of this field</blockquote>.',
      }),
    unit_amount: z.intersection(
      MoneySchema,
      z
        .any()
        .meta({
          description:
            'The item price or rate per unit. If you specify <code>unit_amount</code>, <code>purchase_units[].amount.breakdown.item_total</code> is required. Must equal <code>unit_amount * quantity</code> for all items. <code>unit_amount.value</code> can not be a negative number.',
        }),
    ),
    tax: z
      .intersection(
        MoneySchema,
        z
          .any()
          .meta({
            description:
              'The item tax for each unit. If <code>tax</code> is specified, <code>purchase_units[].amount.breakdown.tax_total</code> is required. Must equal <code>tax * quantity</code> for all items. <code>tax.value</code> can not be a negative number.',
          }),
      )
      .exactOptional(),
    quantity: z
      .string()
      .regex(/^[1-9][0-9]{0,9}$/)
      .min(0)
      .max(10)
      .meta({ description: 'The item quantity. Must be a whole number.' }),
    description: z
      .string()
      .regex(/^[\S\s]*$/)
      .min(0)
      .max(4000)
      .meta({
        description:
          '<blockquote>This field supports up to 4000 characters, but <strong>any content beyond 2048 characters (including spaces) will be truncated. The 2048 character limit is reflected in the response</strong> representation of this field</blockquote>.',
      })
      .exactOptional(),
    sku: z
      .string()
      .regex(/^[\S\s]*$/)
      .min(0)
      .max(127)
      .meta({ description: 'The stock keeping unit (SKU) for the item.' })
      .exactOptional(),
    url: z
      .url()
      .min(1)
      .max(2048)
      .meta({
        description:
          'The URL to the item being purchased. Visible to buyer and used in buyer experiences.',
      })
      .exactOptional(),
    category: z
      .enum(['DIGITAL_GOODS', 'PHYSICAL_GOODS', 'DONATION'])
      .meta({ description: 'The item category type.' })
      .exactOptional(),
    image_url: z
      .url()
      .min(1)
      .max(2048)
      .meta({
        description:
          "The URL of the item's image. File type and size restrictions apply. An image that violates these restrictions will not be honored.",
      })
      .exactOptional(),
    upc: z
      .intersection(
        UniversalProductCodeSchema,
        z.any().meta({ description: 'The Universal Product Code of the item.' }),
      )
      .exactOptional(),
    billing_plan: OrderBillingPlanSchema.exactOptional(),
  })
  .meta({ description: 'The details for the items to be purchased.' })
  .meta({ ref: 'item_request' })

export type ItemRequest = z.infer<typeof ItemRequestSchema>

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
  .meta({ ref: 'email_address' })

export type EmailAddress = z.infer<typeof EmailAddressSchema>

export const ShippingTypeSchema = z
  .enum(['SHIPPING', 'PICKUP', 'PICKUP_IN_STORE', 'PICKUP_FROM_PERSON'])
  .default('SHIPPING')
  .meta({ description: 'A classification for the method of purchase fulfillment.' })
  .meta({ ref: 'shipping_type' })

export type ShippingType = z.infer<typeof ShippingTypeSchema>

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
  .meta({ ref: 'date_time' })

export type DateTime = z.infer<typeof DateTimeSchema>

export const ShippingOptionSchema = z
  .object({
    id: z
      .string()
      .regex(/^[\S\s]*$/)
      .min(0)
      .max(127)
      .meta({ description: 'A unique ID that identifies a payer-selected shipping option.' }),
    label: z
      .string()
      .regex(/^[\S\s]*$/)
      .min(0)
      .max(127)
      .meta({
        description:
          "A description that the payer sees, which helps them choose an appropriate shipping option. For example, `Free Shipping`, `USPS Priority Shipping`, `Expédition prioritaire USPS`, or `USPS yōuxiān fā huò`. Localize this description to the payer's locale.",
      }),
    type: z
      .intersection(
        ShippingTypeSchema,
        z.any().meta({ description: 'A classification for the method of purchase fulfillment.' }),
      )
      .exactOptional(),
    amount: z
      .intersection(
        MoneySchema,
        z.any().meta({ description: 'The shipping cost for the selected option.' }),
      )
      .exactOptional(),
    selected: z
      .boolean()
      .meta({
        description:
          'If the API request sets `selected = true`, it represents the shipping option that the payee or merchant expects to be pre-selected for the payer when they first view the `shipping.options` in the PayPal Checkout experience. As part of the response if a `shipping.option` contains `selected=true`, it represents the shipping option that the payer selected during the course of checkout with PayPal. Only one `shipping.option` can be set to `selected=true`.',
      }),
  })
  .meta({
    description:
      'The options that the payee or merchant offers to the payer to ship or pick up their items.',
  })
  .meta({ ref: 'shipping_option' })

export type ShippingOption = z.infer<typeof ShippingOptionSchema>

export const ShippingDetailSchema = z
  .object({
    name: z
      .intersection(
        NameSchema,
        z
          .any()
          .refine(
            (val) =>
              !z.union([z.any(), z.any(), z.any(), z.any(), z.any(), z.any()]).safeParse(val)
                .success,
          )
          .meta({
            description:
              'The name of the person to whom to ship the items. Supports only the `full_name` property.',
          }),
      )
      .exactOptional(),
    email_address: z
      .intersection(
        EmailAddressSchema,
        z
          .any()
          .meta({
            description:
              'The email address of the recipient of the shipped items, which may belong to either the payer, or an alternate contact, for delivery.',
          }),
      )
      .exactOptional(),
    phone_number: z
      .intersection(
        PhoneSchema,
        z
          .any()
          .meta({
            description:
              'The phone number of the recipient of the shipped items, which may belong to either the payer, or an alternate contact, for delivery. [Format - canonical international [E.164 numbering plan](https://www.itu.int/rec/T-REC-E.164/en)]',
          }),
      )
      .exactOptional(),
    type: z
      .enum(['SHIPPING', 'PICKUP_IN_PERSON', 'PICKUP_IN_STORE', 'PICKUP_FROM_PERSON'])
      .default('SHIPPING')
      .meta({
        description:
          'A classification for the method of purchase fulfillment (e.g shipping, in-store pickup, etc). Either `type` or `options` may be present, but not both.',
      })
      .exactOptional(),
    options: z
      .array(
        z.intersection(
          ShippingOptionSchema,
          z
            .any()
            .meta({
              description:
                'The option that the payee or merchant offers to the payer to ship or pick up their items.',
            }),
        ),
      )
      .min(0)
      .max(30)
      .meta({
        description:
          'An array of shipping options that the payee or merchant offers to the payer to ship or pick up their items.',
      })
      .exactOptional(),
    address: z
      .intersection(
        AddressPortableSchema,
        z
          .any()
          .refine((val) => !z.union([z.any(), z.any(), z.any(), z.any()]).safeParse(val).success)
          .meta({
            description:
              'The address of the person to whom to ship the items. Supports only the `address_line_1`, `address_line_2`, `admin_area_1`, `admin_area_2`, `postal_code`, and `country_code` properties. `admin_area_1` is required for addresses located in Argentina, Brazil, China, Canada, India, Indonesia, Japan, Mexico, Thailand, and the United States.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The shipping details.' })
  .meta({ ref: 'shipping_detail' })

export type ShippingDetail = z.infer<typeof ShippingDetailSchema>

export const Level2CardProcessingDataSchema = z
  .object({
    invoice_id: z
      .string()
      .regex(/^[\w‘\-.,":;\!?]*$/)
      .min(1)
      .max(127)
      .meta({
        description:
          'Use this field to pass a purchase identification value of up to 127 ASCII characters. The length of this field will be adjusted to meet network specifications (25chars for Visa and Mastercard, 17chars for Amex), and the original invoice ID will still be displayed in your existing reports.',
      })
      .exactOptional(),
    tax_total: z
      .intersection(
        MoneySchema,
        z
          .any()
          .meta({
            description:
              "Use this field to break down the amount of tax included in the total purchase amount. The value provided here will not add to the total purchase amount. The value can't be negative, and in most cases, it must be greater than zero in order to qualify for lower interchange rates. \n Value, by country, is:\n\n    UK. A county.\n    US. A state.\n    Canada. A province.\n    Japan. A prefecture.\n    Switzerland. A kanton.\n",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The level 2 card processing data collections. If your merchant account has been configured for Level 2 processing this field will be passed to the processor on your behalf. Please contact your PayPal Technical Account Manager to define level 2 data for your business.',
  })
  .meta({ ref: 'level_2_card_processing_data' })

export type Level2CardProcessingData = z.infer<typeof Level2CardProcessingDataSchema>

export const ItemWithoutCategoryTaxOrAmountSchema = z
  .object({
    name: z
      .string()
      .regex(/^[\S\s]*$/)
      .min(1)
      .max(127)
      .meta({ description: 'The item name or title.' }),
    quantity: z
      .string()
      .regex(/^[1-9][0-9]{0,9}$/)
      .min(0)
      .max(10)
      .meta({ description: 'The item quantity. Must be a whole number.' }),
    description: z
      .string()
      .regex(/^[\S\s]*$/)
      .min(0)
      .max(2048)
      .meta({ description: 'The detailed item description.' })
      .exactOptional(),
    sku: z
      .string()
      .regex(/^[\S\s]*$/)
      .min(0)
      .max(127)
      .meta({ description: 'The stock keeping unit (SKU) for the item.' })
      .exactOptional(),
    url: z
      .url()
      .min(1)
      .max(2048)
      .meta({
        description:
          'The URL to the item being purchased. Visible to buyer and used in buyer experiences.',
      })
      .exactOptional(),
    image_url: z
      .url()
      .min(1)
      .max(2048)
      .meta({
        description:
          "The URL of the item's image. File type and size restrictions apply. An image that violates these restrictions will not be honored.",
      })
      .exactOptional(),
    upc: z
      .intersection(
        UniversalProductCodeSchema,
        z.any().meta({ description: 'The Universal Product Code of the item.' }),
      )
      .exactOptional(),
    billing_plan: OrderBillingPlanSchema.exactOptional(),
  })
  .meta({ description: 'The details for the items to be purchased.' })
  .meta({ ref: 'item_without_category_tax_or_amount' })

export type ItemWithoutCategoryTaxOrAmount = z.infer<typeof ItemWithoutCategoryTaxOrAmountSchema>

export const LineItemSchema = z
  .intersection(
    ItemWithoutCategoryTaxOrAmountSchema,
    z.object({
      unit_amount: z
        .intersection(
          MoneySchema,
          z
            .any()
            .meta({
              description:
                'The item price or rate per unit. Must equal <code>unit_amount * quantity</code> for all items. <code>unit_amount.value</code> can not be a negative number.',
            }),
        )
        .exactOptional(),
      tax: z
        .intersection(
          MoneySchema,
          z
            .any()
            .meta({
              description:
                'The item tax for each unit. Must equal <code>tax * quantity</code> for all items. <code>tax.value</code> can not be a negative number.',
            }),
        )
        .exactOptional(),
      commodity_code: z
        .string()
        .regex(/^[a-zA-Z0-9_'.-]*$/)
        .min(1)
        .max(12)
        .meta({
          description:
            'Code used to classify items purchased and track the total amount spent across various categories of products and services. Different corporate purchasing organizations may use different standards, but the United Nations Standard Products and Services Code (UNSPSC) is frequently used.',
        })
        .exactOptional(),
      discount_amount: z
        .intersection(
          MoneySchema,
          z
            .any()
            .meta({
              description:
                'Use this field to break down the discount amount included in the total purchase amount. The value provided here will not add to the total purchase amount. The value cannot be negative.',
            }),
        )
        .exactOptional(),
      total_amount: z
        .intersection(
          MoneySchema,
          z
            .any()
            .meta({
              description:
                'The subtotal for all items. Must equal the sum of (items[].unit_amount * items[].quantity) for all items. item_total.value can not be a negative number.',
            }),
        )
        .exactOptional(),
      unit_of_measure: z
        .string()
        .regex(/^[a-zA-Z0-9_'.-]*$/)
        .min(1)
        .max(12)
        .meta({
          description:
            'Unit of measure is a standard used to express the magnitude of a quantity in international trade. Most commonly used (but not limited to) examples are: Acre (ACR), Ampere (AMP), Centigram (CGM), Centimetre (CMT), Cubic inch (INQ), Cubic metre (MTQ), Fluid ounce (OZA), Foot (FOT), Hour (HUR), Item (ITM), Kilogram (KGM), Kilometre (KMT), Kilowatt (KWT), Liquid gallon (GLL), Liter (LTR), Pounds (LBS), Square foot (FTK).',
        })
        .exactOptional(),
    }),
  )
  .meta({
    description:
      'The line items for this purchase. If your merchant account has been configured for Level 3 processing this field will be passed to the processor on your behalf.',
  })
  .meta({ ref: 'line_item' })

export type LineItem = z.infer<typeof LineItemSchema>

export const Level3CardProcessingDataSchema = z
  .object({
    shipping_amount: z
      .intersection(
        MoneySchema,
        z
          .any()
          .meta({
            description:
              'Use this field to break down the shipping cost included in the total purchase amount. The value provided here will not add to the total purchase amount. The value cannot be negative.',
          }),
      )
      .exactOptional(),
    duty_amount: z
      .intersection(
        MoneySchema,
        z
          .any()
          .meta({
            description:
              'Use this field to break down the duty amount included in the total purchase amount. The value provided here will not add to the total purchase amount. The value cannot be negative.',
          }),
      )
      .exactOptional(),
    discount_amount: z
      .intersection(
        MoneySchema,
        z
          .any()
          .meta({
            description:
              'Use this field to break down the discount amount included in the total purchase amount. The value provided here will not add to the total purchase amount. The value cannot be negative.',
          }),
      )
      .exactOptional(),
    shipping_address: z
      .intersection(
        AddressPortableSchema,
        z
          .any()
          .refine((val) => !z.union([z.any(), z.any(), z.any(), z.any()]).safeParse(val).success)
          .meta({
            description:
              'The address of the person to whom to ship the items. Supports only the `address_line_1`, `address_line_2`, `admin_area_1`, `admin_area_2`, `postal_code`, and `country_code` properties.',
          }),
      )
      .exactOptional(),
    ships_from_postal_code: z
      .string()
      .regex(/^[a-zA-Z0-9_'.-]*$/)
      .min(1)
      .max(60)
      .meta({ description: 'Use this field to specify the postal code of the shipping location.' })
      .exactOptional(),
    line_items: z
      .array(z.intersection(LineItemSchema, z.any()))
      .min(1)
      .max(100)
      .meta({
        description:
          'A list of the items that were purchased with this payment. If your merchant account has been configured for Level 3 processing this field will be passed to the processor on your behalf.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The level 3 card processing data collections, If your merchant account has been configured for Level 3 processing this field will be passed to the processor on your behalf. Please contact your PayPal Technical Account Manager to define level 3 data for your business.',
  })
  .meta({ ref: 'level_3_card_processing_data' })

export type Level3CardProcessingData = z.infer<typeof Level3CardProcessingDataSchema>

export const CardSupplementaryDataSchema = z
  .object({
    level_2: Level2CardProcessingDataSchema.exactOptional(),
    level_3: Level3CardProcessingDataSchema.exactOptional(),
  })
  .meta({
    description:
      'Merchants and partners can add Level 2 and 3 data to payments to reduce risk and payment processing costs. For more information about processing payments, see <a href="https://developer.paypal.com/docs/checkout/advanced/processing/">checkout</a> or <a href="https://developer.paypal.com/docs/multiparty/checkout/advanced/processing/">multiparty checkout</a>.',
  })
  .meta({ ref: 'card_supplementary_data' })

export type CardSupplementaryData = z.infer<typeof CardSupplementaryDataSchema>

export const IpAddressSchema = z
  .string()
  .regex(
    /^(([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-zA-Z]|[a-zA-Z][a-zA-Z0-9\-]*[a-zA-Z0-9])\.)*([A-Za-z]|[A-Za-z][A-Za-z0-9\-]*[A-Za-z0-9])$|^\s*((([0-9A-Fa-f]{1,4}:){7}([0-9A-Fa-f]{1,4}|:))|(([0-9A-Fa-f]{1,4}:){6}(:[0-9A-Fa-f]{1,4}|((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3})|:))|(([0-9A-Fa-f]{1,4}:){5}(((:[0-9A-Fa-f]{1,4}){1,2})|:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3})|:))|(([0-9A-Fa-f]{1,4}:){4}(((:[0-9A-Fa-f]{1,4}){1,3})|((:[0-9A-Fa-f]{1,4})?:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(([0-9A-Fa-f]{1,4}:){3}(((:[0-9A-Fa-f]{1,4}){1,4})|((:[0-9A-Fa-f]{1,4}){0,2}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(([0-9A-Fa-f]{1,4}:){2}(((:[0-9A-Fa-f]{1,4}){1,5})|((:[0-9A-Fa-f]{1,4}){0,3}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(([0-9A-Fa-f]{1,4}:){1}(((:[0-9A-Fa-f]{1,4}){1,6})|((:[0-9A-Fa-f]{1,4}){0,4}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(:(((:[0-9A-Fa-f]{1,4}){1,7})|((:[0-9A-Fa-f]{1,4}){0,5}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:)))(%.+)?\s*$/,
  )
  .min(7)
  .max(39)
  .meta({
    description:
      'An Internet Protocol address (IP address). This address assigns a numerical label to each device that is connected to a computer network through the Internet Protocol. Supports IPv4 and IPv6 addresses.',
  })
  .meta({ ref: 'ip_address' })

export type IpAddress = z.infer<typeof IpAddressSchema>

export const ParticipantMetadataSchema = z
  .object({
    ip_address: z
      .intersection(
        IpAddressSchema,
        z
          .any()
          .meta({
            description:
              "The consumer's IP address, which can be represented in either IPv4 or IPv6 format.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Profile information of the sender or receiver.' })
  .meta({ ref: 'participant_metadata' })

export type ParticipantMetadata = z.infer<typeof ParticipantMetadataSchema>

export const RiskSupplementaryDataSchema = z
  .object({ customer: ParticipantMetadataSchema.exactOptional() })
  .meta({
    description: 'Additional information necessary to evaluate the risk profile of a transaction.',
  })
  .meta({ ref: 'risk_supplementary_data' })

export type RiskSupplementaryData = z.infer<typeof RiskSupplementaryDataSchema>

export const SupplementaryDataSchema = z
  .object({
    card: z
      .intersection(
        CardSupplementaryDataSchema,
        z
          .any()
          .meta({
            description:
              'Merchants and partners can add Level 2 and 3 data to payments to reduce risk and payment processing costs. For more information about processing payments, see <a href="https://developer.paypal.com/docs/checkout/advanced/processing/">checkout</a> or <a href="https://developer.paypal.com/docs/multiparty/checkout/advanced/processing/">multiparty checkout</a>.',
          }),
      )
      .exactOptional(),
    risk: z
      .intersection(
        RiskSupplementaryDataSchema,
        z
          .any()
          .meta({
            description:
              'Merchants and partners can add additional customer parameters that can help with better fraud protection and reduced risk for unbranded card payments.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Supplementary data about a payment. This object passes information that can be used to improve risk assessments and processing costs, for example, by providing Level 2 and Level 3 payment data.',
  })
  .meta({ ref: 'supplementary_data' })

export type SupplementaryData = z.infer<typeof SupplementaryDataSchema>

export const PurchaseUnitRequestSchema = z
  .object({
    reference_id: z
      .string()
      .regex(/^[\S\s]*$/)
      .min(1)
      .max(256)
      .meta({
        description:
          'The API caller-provided external ID for the purchase unit. Required for multiple purchase units when you must update the order through `PATCH`. If you omit this value and the order contains only one purchase unit, PayPal sets this value to `default`.',
      })
      .exactOptional(),
    amount: z.intersection(
      AmountWithBreakdownSchema,
      z
        .any()
        .meta({
          description:
            'The total order amount with an optional breakdown that provides details, such as the total item amount, total tax amount, shipping, handling, insurance, and discounts, if any.<br/>If you specify `amount.breakdown`, the amount equals `item_total` plus `tax_total` plus `shipping` plus `handling` plus `insurance` minus `shipping_discount` minus discount.<br/>The amount must be a positive number. The `amount.value` field supports up to 15 digits preceding the decimal. For a list of supported currencies, decimal precision, and maximum charge amount, see the PayPal REST APIs <a href="https://developer.paypal.com/api/rest/reference/currency-codes/">Currency Codes</a>.',
        }),
    ),
    payee: z
      .intersection(
        PayeeSchema,
        z.any().meta({ description: 'The merchant who receives payment for this transaction.' }),
      )
      .exactOptional(),
    payment_instruction: PaymentInstructionSchema.exactOptional(),
    description: z
      .string()
      .regex(/^[\S\s]*$/)
      .min(1)
      .max(3000)
      .meta({
        description:
          '<blockquote>This field supports up to 3,000 characters, but <strong>any content beyond 127 characters (including spaces) will be truncated. The 127 character limit is reflected in the response</strong> representation of this field.</blockquote>The purchase description. The maximum length of the character is dependent on the type of characters used. The character length is specified assuming a US ASCII character. Depending on type of character; (e.g. accented character, Japanese characters) the number of characters that that can be specified as input might not equal the permissible max length.',
      })
      .exactOptional(),
    custom_id: z
      .string()
      .regex(/^[\S\s]*$/)
      .min(1)
      .max(255)
      .meta({
        description:
          'The API caller-provided external ID. Used to reconcile client transactions with PayPal transactions. Appears in transaction and settlement reports but is not visible to the payer.',
      })
      .exactOptional(),
    invoice_id: z
      .string()
      .regex(/^[\S\s]*$/)
      .min(1)
      .max(127)
      .meta({
        description:
          "The API caller-provided external invoice number for this order. Appears in both the payer's transaction history and the emails that the payer receives. invoice_id values are required to be unique within each merchant account by default. Although the uniqueness validation is configurable, disabling this behavior will remove the account's ability to use invoice_id in other APIs as an identifier. It is highly recommended to keep a unique invoice_id for each Order.",
      })
      .exactOptional(),
    soft_descriptor: z
      .string()
      .regex(/^[\S\s]*$/)
      .min(1)
      .max(1000)
      .meta({
        description:
          '<blockquote>This field supports up to 127 characters, but <strong>any content beyond 22 characters (including spaces) will be truncated. The 22 character limit is reflected in the response</strong> representation of this field.</blockquote>The soft descriptor is the dynamic text used to construct the statement descriptor that appears on a payer\'s card statement.<br><br>If an Order is paid using the "PayPal Wallet", the statement descriptor will appear in following format on the payer\'s card statement: <code><var>PAYPAL_prefix</var>+(space)+<var>merchant_descriptor</var>+(space)+ <var>soft_descriptor</var></code><blockquote><strong>Note:</strong> The merchant descriptor is the descriptor of the merchant’s payment receiving preferences which can be seen by logging into the merchant account https://www.sandbox.paypal.com/businessprofile/settings/info/edit</blockquote>The <code>PAYPAL</code> prefix uses 8 characters. Only the first 22 characters will be displayed in the statement. <br>For example, if:<ul><li>The PayPal prefix toggle is <code>PAYPAL *</code>.</li><li>The merchant descriptor in the profile is <code>Janes Gift</code>.</li><li>The soft descriptor is <code>800-123-1234</code>.</li></ul>Then, the statement descriptor on the card is <code>PAYPAL * Janes Gift 80</code>.',
      })
      .exactOptional(),
    items: z
      .array(z.intersection(ItemRequestSchema, z.any().meta({ description: 'The item.' })))
      .min(0)
      .max(32767)
      .meta({ description: 'An array of items that the customer purchases from the merchant.' })
      .exactOptional(),
    shipping: z
      .intersection(
        ShippingDetailSchema,
        z
          .any()
          .meta({ description: 'The name and address of the person to whom to ship the items.' }),
      )
      .exactOptional(),
    supplementary_data: z
      .intersection(
        SupplementaryDataSchema,
        z.any().meta({ description: 'Contains Supplementary Data.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The purchase unit request. Includes required information for the payment contract.',
  })
  .meta({ ref: 'purchase_unit_request' })

export type PurchaseUnitRequest = z.infer<typeof PurchaseUnitRequestSchema>

export const LanguageSchema = z
  .string()
  .regex(/^[a-z]{2}(?:-[A-Z][a-z]{3})?(?:-(?:[A-Z]{2}|[0-9]{3}))?$/)
  .min(2)
  .max(10)
  .meta({
    description:
      'The [language tag](https://tools.ietf.org/html/bcp47#section-2) for the language in which to localize the error-related strings, such as messages, issues, and suggested actions. The tag is made up of the [ISO 639-2 language code](https://www.loc.gov/standards/iso639-2/php/code_list.php), the optional [ISO-15924 script tag](https://www.unicode.org/iso15924/codelists.html), and the [ISO-3166 alpha-2 country code](/api/rest/reference/country-codes/) or [M49 region code](https://unstats.un.org/unsd/methodology/m49/).',
  })
  .meta({ ref: 'language' })

export type Language = z.infer<typeof LanguageSchema>

export const UrlSchema = z
  .url()
  .min(0)
  .max(2147483647)
  .meta({ description: 'Describes the URL.' })
  .meta({ ref: 'url' })

export type Url = z.infer<typeof UrlSchema>

export const ExperienceContextBaseSchema = z
  .object({
    brand_name: z
      .string()
      .regex(/^.*$/)
      .min(1)
      .max(127)
      .meta({
        description:
          'The label that overrides the business name in the PayPal account on the PayPal site. The pattern is defined by an external party and supports Unicode.',
      })
      .exactOptional(),
    locale: z
      .intersection(
        LanguageSchema,
        z
          .any()
          .meta({
            description:
              'The BCP 47-formatted locale of pages that the PayPal payment experience shows. PayPal supports a five-character code. For example, `da-DK`, `he-IL`, `id-ID`, `ja-JP`, `no-NO`, `pt-BR`, `ru-RU`, `sv-SE`, `th-TH`, `zh-CN`, `zh-HK`, or `zh-TW`.',
          }),
      )
      .exactOptional(),
    shipping_preference: z
      .enum(['GET_FROM_FILE', 'NO_SHIPPING', 'SET_PROVIDED_ADDRESS'])
      .default('GET_FROM_FILE')
      .meta({ description: 'The location from which the shipping address is derived.' })
      .exactOptional(),
    return_url: z
      .intersection(
        UrlSchema,
        z
          .any()
          .meta({
            description:
              'The URL where the customer is redirected after the customer approves the payment.',
          }),
      )
      .exactOptional(),
    cancel_url: z
      .intersection(
        UrlSchema,
        z
          .any()
          .meta({
            description:
              'The URL where the customer is redirected after the customer cancels the payment.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Customizes the payer experience during the approval process for the payment.',
  })
  .meta({ ref: 'experience_context_base' })

export type ExperienceContextBase = z.infer<typeof ExperienceContextBaseSchema>

export const InstrumentIdSchema = z
  .string()
  .regex(/^[A-Za-z0-9-_.+=]+$/)
  .min(1)
  .max(256)
  .meta({ description: 'The identifier of the instrument.' })
  .meta({ ref: 'instrument_id' })

export type InstrumentId = z.infer<typeof InstrumentIdSchema>

export const DateYearMonthSchema = z
  .string()
  .regex(/^[0-9]{4}-(0[1-9]|1[0-2])$/)
  .length(7)
  .meta({
    description:
      'The year and month, in ISO-8601 `YYYY-MM` date format. See [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
  })
  .meta({ ref: 'date_year_month' })

export type DateYearMonth = z.infer<typeof DateYearMonthSchema>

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
  .meta({ ref: 'card_brand' })

export type CardBrand = z.infer<typeof CardBrandSchema>

export const CardTypeSchema = z
  .enum(['CREDIT', 'DEBIT', 'PREPAID', 'STORE', 'UNKNOWN'])
  .meta({ description: 'Type of card. i.e Credit, Debit and so on.' })
  .meta({ ref: 'card_type' })

export type CardType = z.infer<typeof CardTypeSchema>

export const EciFlagSchema = z
  .enum([
    'MASTERCARD_NON_3D_SECURE_TRANSACTION',
    'MASTERCARD_ATTEMPTED_AUTHENTICATION_TRANSACTION',
    'MASTERCARD_FULLY_AUTHENTICATED_TRANSACTION',
    'FULLY_AUTHENTICATED_TRANSACTION',
    'ATTEMPTED_AUTHENTICATION_TRANSACTION',
    'NON_3D_SECURE_TRANSACTION',
  ])
  .meta({
    description:
      'Electronic Commerce Indicator (ECI). The ECI value is part of the 2 data elements that indicate the transaction was processed electronically. This should be passed on the authorization transaction to the Gateway/Processor.',
  })
  .meta({ ref: 'eci_flag' })

export type EciFlag = z.infer<typeof EciFlagSchema>

export const EnrolledSchema = z
  .enum(['Y', 'N', 'U', 'B'])
  .meta({ description: 'Status of Authentication eligibility.' })
  .meta({ ref: 'enrolled' })

export type Enrolled = z.infer<typeof EnrolledSchema>

export const ParesStatusSchema = z
  .enum(['Y', 'N', 'U', 'A', 'C', 'R', 'D', 'I'])
  .meta({
    description:
      "Transactions status result identifier. The outcome of the issuer's authentication.",
  })
  .meta({ ref: 'pares_status' })

export type ParesStatus = z.infer<typeof ParesStatusSchema>

export const MerchantPartnerCustomerIdSchema = z
  .string()
  .regex(/^[0-9a-zA-Z_-]+$/)
  .min(1)
  .max(22)
  .meta({ description: 'The unique ID for a customer generated by PayPal.' })
  .meta({ ref: 'merchant_partner_customer_id' })

export type MerchantPartnerCustomerId = z.infer<typeof MerchantPartnerCustomerIdSchema>

export const CustomerSchema = z
  .object({
    id: MerchantPartnerCustomerIdSchema.exactOptional(),
    email_address: z
      .intersection(
        EmailSchema,
        z
          .any()
          .meta({
            description:
              'Email address of the customer as provided to the merchant or on file with the merchant. Email Address is required if you are processing the transaction using PayPal Guest Processing which is offered to select partners and merchants.',
          }),
      )
      .exactOptional(),
    phone: z
      .intersection(
        PhoneWithTypeSchema,
        z
          .any()
          .meta({
            description:
              'The phone number of the customer as provided to the merchant or on file with the merchant. The `phone.phone_number` supports only `national_number`.',
          }),
      )
      .exactOptional(),
    name: z
      .intersection(
        NameSchema,
        z
          .any()
          .refine(
            (val) => !z.union([z.any(), z.any(), z.any(), z.any(), z.any()]).safeParse(val).success,
          )
          .meta({
            description:
              'The full name of the customer as provided to the merchant or on file with the merchant.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'This object represents a merchant’s customer, allowing them to store contact details, and track all payments associated with the same customer.',
  })
  .meta({ ref: 'customer' })

export type Customer = z.infer<typeof CustomerSchema>

export const CardCustomerSchema = z
  .intersection(
    CustomerSchema,
    z.object({
      merchant_customer_id: z
        .string()
        .regex(/^[0-9a-zA-Z-_.^*$@#]+$/)
        .min(1)
        .max(64)
        .meta({
          description:
            'Merchants and partners may already have a data-store where their customer information is persisted. Use merchant_customer_id to associate the PayPal-generated customer.id to your representation of a customer.',
        })
        .exactOptional(),
    }),
  )
  .meta({ description: "The details about a customer in PayPal's system of record." })
  .meta({ ref: 'card_customer' })

export type CardCustomer = z.infer<typeof CardCustomerSchema>

export const StoreInVaultInstructionSchema = z
  .literal('ON_SUCCESS')
  .meta({ description: 'Defines how and when the payment source gets vaulted.' })
  .meta({ ref: 'store_in_vault_instruction' })

export type StoreInVaultInstruction = z.infer<typeof StoreInVaultInstructionSchema>

export const VaultInstructionBaseSchema = z
  .object({ store_in_vault: StoreInVaultInstructionSchema.exactOptional() })
  .meta({
    description:
      'Basic vault instruction specification that can be extended by specific payment sources that supports vaulting.',
  })
  .meta({ ref: 'vault_instruction_base' })

export type VaultInstructionBase = z.infer<typeof VaultInstructionBaseSchema>

export const CardVerificationSchema = z
  .object({
    method: z
      .enum(['SCA_ALWAYS', 'SCA_WHEN_REQUIRED', '3D_SECURE', 'AVS_CVV'])
      .default('SCA_WHEN_REQUIRED')
      .meta({ description: 'The method used for card verification.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The API caller can opt in to verify the card through PayPal offered verification services (e.g. Smart Dollar Auth, 3DS).',
  })
  .meta({ ref: 'card_verification' })

export type CardVerification = z.infer<typeof CardVerificationSchema>

export const CardAttributesSchema = z
  .object({
    customer: CardCustomerSchema.exactOptional(),
    vault: z
      .intersection(
        VaultInstructionBaseSchema,
        z
          .any()
          .meta({ description: 'Instruction to vault the card based on the specified strategy.' }),
      )
      .exactOptional(),
    verification: z
      .intersection(
        CardVerificationSchema,
        z
          .any()
          .meta({
            description:
              'Instruction to optionally verify the card based on the specified strategy.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Additional attributes associated with the use of this card.' })
  .meta({ ref: 'card_attributes' })

export type CardAttributes = z.infer<typeof CardAttributesSchema>

export const CardSchema = z
  .object({
    id: z
      .intersection(
        InstrumentIdSchema,
        z.any().meta({ description: 'The PayPal-generated ID for the card.', readOnly: true }),
      )
      .exactOptional(),
    name: z
      .string()
      .regex(/^.{1,300}$/)
      .min(1)
      .max(300)
      .meta({ description: "The card holder's name as it appears on the card." })
      .exactOptional(),
    number: z
      .string()
      .regex(/^[0-9]{13,19}$/)
      .min(13)
      .max(19)
      .meta({ description: 'The primary account number (PAN) for the payment card.' })
      .exactOptional(),
    expiry: z
      .intersection(
        DateYearMonthSchema,
        z
          .any()
          .meta({
            description:
              'The card expiration year and month, in [Internet date format](https://tools.ietf.org/html/rfc3339#section-5.6) For example: 2028-04',
          }),
      )
      .exactOptional(),
    security_code: z
      .string()
      .regex(/^[0-9]{3,4}$/)
      .min(3)
      .max(4)
      .meta({
        description:
          'The three- or four-digit security code of the card. Also known as the CVV, CVC, CVN, CVE, or CID. This parameter cannot be present in the request when `payment_initiator=MERCHANT`.',
      })
      .exactOptional(),
    last_digits: z
      .string()
      .regex(/^[0-9]{2,4}$/)
      .min(2)
      .max(4)
      .meta({ description: 'The last digits of the payment card.', readOnly: true })
      .exactOptional(),
    card_type: z
      .intersection(
        CardBrandSchema,
        z
          .any()
          .meta({
            description:
              'The card brand or network. Typically used in the response. <b>DEPRECATED</b><br><table><tr><th>See</th></tr><tr><td>type</td></tr></table>',
            deprecated: true,
            readOnly: true,
          }),
      )
      .exactOptional(),
    type: z
      .intersection(CardTypeSchema, z.any().meta({ description: 'The payment card type.' }))
      .exactOptional(),
    brand: z
      .intersection(
        CardBrandSchema,
        z.any().meta({ description: 'The card brand or network. Typically used in the response.' }),
      )
      .exactOptional(),
    billing_address: z
      .intersection(
        AddressPortableSchema,
        z
          .any()
          .refine((val) => !z.union([z.any(), z.any(), z.any(), z.any()]).safeParse(val).success)
          .meta({
            description:
              'The billing address for this card. Supports only the `address_line_1`, `address_line_2`, `admin_area_1`, `admin_area_2`, `postal_code`, and `country_code` properties.',
          }),
      )
      .exactOptional(),
    attributes: z
      .intersection(
        CardAttributesSchema,
        z
          .any()
          .meta({ description: 'Additional attributes associated with the use of this card.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'The payment card to use to fund a payment. Can be a credit or debit card.',
  })
  .meta({ ref: 'card' })

export type Card = z.infer<typeof CardSchema>

export const VaultIdSchema = z
  .string()
  .regex(/^[0-9a-zA-Z_-]+$/)
  .min(1)
  .max(255)
  .meta({
    description:
      "The PayPal-generated ID for the vaulted payment source. This ID should be stored on the merchant's server so the saved payment source can be used for future transactions.",
  })
  .meta({ ref: 'vault_id' })

export type VaultId = z.infer<typeof VaultIdSchema>

export const SingleUseTokenSchema = z
  .string()
  .regex(/^[0-9a-zA-Z_-]+$/)
  .min(1)
  .max(255)
  .meta({
    description:
      'The PayPal-generated, short-lived, one-time-use token, used to communicate payment information to PayPal for transaction processing.',
  })
  .meta({ ref: 'single_use_token' })

export type SingleUseToken = z.infer<typeof SingleUseTokenSchema>

export const PaymentInitiatorSchema = z
  .enum(['CUSTOMER', 'MERCHANT'])
  .meta({ description: 'The person or party who initiated or triggered the payment.' })
  .meta({ ref: 'payment_initiator' })

export type PaymentInitiator = z.infer<typeof PaymentInitiatorSchema>

export const StoredPaymentSourcePaymentTypeSchema = z
  .enum(['ONE_TIME', 'RECURRING', 'UNSCHEDULED'])
  .meta({ description: 'Indicates the type of the stored payment_source payment.' })
  .meta({ ref: 'stored_payment_source_payment_type' })

export type StoredPaymentSourcePaymentType = z.infer<typeof StoredPaymentSourcePaymentTypeSchema>

export const StoredPaymentSourceUsageTypeSchema = z
  .enum(['FIRST', 'SUBSEQUENT', 'DERIVED'])
  .default('DERIVED')
  .meta({
    description:
      'Indicates if this is a `first` or `subsequent` payment using a stored payment source (also referred to as stored credential or card on file).',
  })
  .meta({ ref: 'stored_payment_source_usage_type' })

export type StoredPaymentSourceUsageType = z.infer<typeof StoredPaymentSourceUsageTypeSchema>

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
  .meta({ ref: 'network_transaction' })

export type NetworkTransaction = z.infer<typeof NetworkTransactionSchema>

export const NetworkTransactionReferenceSchema = NetworkTransactionSchema.meta({
  description: 'Reference values used by the card network to identify a transaction.',
}).meta({ ref: 'network_transaction_reference' })

export type NetworkTransactionReference = z.infer<typeof NetworkTransactionReferenceSchema>

export const CardStoredCredentialSchema = z
  .object({
    payment_initiator: PaymentInitiatorSchema,
    payment_type: StoredPaymentSourcePaymentTypeSchema,
    usage: StoredPaymentSourceUsageTypeSchema.exactOptional(),
    previous_network_transaction_reference: NetworkTransactionReferenceSchema.exactOptional(),
  })
  .meta({
    description:
      'Provides additional details to process a payment using a `card` that has been stored or is intended to be stored (also referred to as stored_credential or card-on-file).<br/>Parameter compatibility:<br/><ul><li>`payment_type=ONE_TIME` is compatible only with `payment_initiator=CUSTOMER`.</li><li>`usage=FIRST` is compatible only with `payment_initiator=CUSTOMER`.</li><li>`previous_transaction_reference` or `previous_network_transaction_reference` is compatible only with `payment_initiator=MERCHANT`.</li><li>Only one of the parameters - `previous_transaction_reference` and `previous_network_transaction_reference` - can be present in the request.</li></ul>',
  })
  .meta({ ref: 'card_stored_credential' })

export type CardStoredCredential = z.infer<typeof CardStoredCredentialSchema>

export const NetworkTokenRequestSchema = z
  .object({
    number: z
      .string()
      .regex(/^[0-9]{13,19}$/)
      .min(13)
      .max(19)
      .meta({ description: 'Third party network token number.' }),
    expiry: z.intersection(
      DateYearMonthSchema,
      z
        .any()
        .meta({
          description:
            'The card expiration year and month, in [Internet date format](https://tools.ietf.org/html/rfc3339#section-5.6).',
        }),
    ),
    cryptogram: z
      .string()
      .regex(/^.*$/)
      .min(28)
      .max(32)
      .meta({
        description:
          "An Encrypted one-time use value that's sent along with Network Token. This field is not required to be present for recurring transactions.",
      })
      .exactOptional(),
    eci_flag: EciFlagSchema.exactOptional(),
    token_requestor_id: z
      .string()
      .regex(/^[0-9A-Z_]+$/)
      .min(1)
      .max(11)
      .meta({
        description:
          'A TRID, or a Token Requestor ID, is an identifier used by merchants to request network tokens from card networks. A TRID is a precursor to obtaining a network token for a credit card primary account number (PAN), and will aid in enabling secure card on file (COF) payments and reducing fraud.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The Third Party Network token used to fund a payment.' })
  .meta({ ref: 'network_token_request' })

export type NetworkTokenRequest = z.infer<typeof NetworkTokenRequestSchema>

export const CardExperienceContextSchema = z
  .object({
    return_url: z
      .intersection(
        UrlSchema,
        z
          .url()
          .min(10)
          .max(4000)
          .meta({
            description:
              'The URL where the customer will be redirected upon successfully completing the 3DS challenge.',
          }),
      )
      .exactOptional(),
    cancel_url: z
      .intersection(
        UrlSchema,
        z
          .url()
          .min(10)
          .max(4000)
          .meta({
            description:
              'The URL where the customer will be redirected upon cancelling the 3DS challenge.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Customizes the payer experience during the 3DS Approval for payment.' })
  .meta({ ref: 'card_experience_context' })

export type CardExperienceContext = z.infer<typeof CardExperienceContextSchema>

export const CardRequestSchema = z
  .intersection(
    z.intersection(
      CardSchema,
      z
        .any()
        .refine(
          (val) => !z.union([z.any(), z.any(), z.any(), z.any(), z.any()]).safeParse(val).success,
        ),
    ),
    z.object({
      vault_id: z
        .intersection(
          VaultIdSchema,
          z
            .any()
            .meta({
              description:
                "The PayPal-generated ID for the saved card payment source. Typically stored on the merchant's server.",
            }),
        )
        .exactOptional(),
      single_use_token: z
        .intersection(
          SingleUseTokenSchema,
          z
            .any()
            .meta({
              description:
                'The PayPal-generated, short-lived, one-time-use token, used to communicate payment information to PayPal for transaction processing.',
            }),
        )
        .exactOptional(),
      stored_credential: CardStoredCredentialSchema.exactOptional(),
      network_token: z
        .intersection(
          NetworkTokenRequestSchema,
          z
            .any()
            .meta({
              description:
                'A 3rd party network token refers to a network token that the merchant provisions from and vaults with an external TSP (Token Service Provider) other than PayPal.',
            }),
        )
        .exactOptional(),
      experience_context: z.intersection(CardExperienceContextSchema, z.any()).exactOptional(),
    }),
  )
  .meta({
    description:
      'The payment card to use to fund a payment. Can be a credit or debit card.<blockquote><strong>Note:</strong> Passing card number, cvv and expiry directly via the API requires <a href="https://www.pcisecuritystandards.org/pci_security/completing_self_assessment"> PCI SAQ D compliance</a>. <br>*PayPal offers a mechanism by which you do not have to take on the <strong>PCI SAQ D</strong> burden by using hosted fields - refer to <a href="https://developer.paypal.com/docs/checkout/advanced/integrate/">this Integration Guide</a>*.</blockquote>',
  })
  .meta({ ref: 'card_request' })

export type CardRequest = z.infer<typeof CardRequestSchema>

export const TokenSchema = z
  .object({
    id: z
      .string()
      .regex(/^[0-9a-zA-Z_-]+$/)
      .min(1)
      .max(255)
      .meta({ description: 'The PayPal-generated ID for the token.' }),
    type: z
      .literal('BILLING_AGREEMENT')
      .meta({ description: 'The tokenization method that generated the ID.' }),
  })
  .meta({ description: 'The tokenized payment source to fund a payment.' })
  .meta({ ref: 'token' })

export type Token = z.infer<typeof TokenSchema>

export const V3VaultInstructionBaseSchema = z
  .object({ store_in_vault: StoreInVaultInstructionSchema })
  .meta({
    description:
      'Base vaulting specification. The object can be extended for specific use cases within each payment_source that supports vaulting.',
  })
  .meta({ ref: 'v3_vault_instruction_base' })

export type V3VaultInstructionBase = z.infer<typeof V3VaultInstructionBaseSchema>

export const PayeePaymentMethodPreferenceSchema = z
  .enum(['UNRESTRICTED', 'IMMEDIATE_PAYMENT_REQUIRED'])
  .default('UNRESTRICTED')
  .meta({ description: 'The merchant-preferred payment methods.' })
  .meta({ ref: 'payee_payment_method_preference' })

export type PayeePaymentMethodPreference = z.infer<typeof PayeePaymentMethodPreferenceSchema>

export const PaypalWalletCustomerSchema = z
  .intersection(
    CustomerSchema,
    z.object({
      merchant_customer_id: z
        .string()
        .regex(/^[0-9a-zA-Z-_.^*$@#]+$/)
        .min(1)
        .max(64)
        .meta({
          description:
            'Merchants and partners may already have a data-store where their customer information is persisted. Use merchant_customer_id to associate the PayPal-generated customer.id to your representation of a customer.',
        })
        .exactOptional(),
    }),
  )
  .meta({ description: "The details about a customer in PayPal's system of record." })
  .meta({ ref: 'paypal_wallet_customer' })

export type PaypalWalletCustomer = z.infer<typeof PaypalWalletCustomerSchema>

export const AccountId2Schema = z
  .string()
  .regex(/^[2-9A-HJ-NP-Z]{13}$/)
  .length(13)
  .meta({
    description:
      'The PayPal payer ID, which is a masked version of the PayPal account number intended for use with third parties. The account number is reversibly encrypted and a proprietary variant of Base32 is used to encode the result.',
  })
  .meta({ ref: 'account_id-2' })

export type AccountId2 = z.infer<typeof AccountId2Schema>

export const VaultPaypalWalletBaseSchema = z
  .intersection(
    VaultInstructionBaseSchema,
    z.object({
      description: z
        .string()
        .regex(/^[\S\s]*$/)
        .min(1)
        .max(128)
        .meta({
          description:
            'The description displayed to PayPal consumer on the approval flow for PayPal, as well as on the PayPal payment token management experience on PayPal.com.',
        })
        .exactOptional(),
      usage_pattern: z
        .enum([
          'IMMEDIATE',
          'DEFERRED',
          'RECURRING_PREPAID',
          'RECURRING_POSTPAID',
          'THRESHOLD_PREPAID',
          'THRESHOLD_POSTPAID',
          'SUBSCRIPTION_PREPAID',
          'SUBSCRIPTION_POSTPAID',
          'UNSCHEDULED_PREPAID',
          'UNSCHEDULED_POSTPAID',
          'INSTALLMENT_PREPAID',
          'INSTALLMENT_POSTPAID',
        ])
        .meta({ description: 'Expected business/pricing model for the billing agreement.' })
        .exactOptional(),
      shipping: z
        .intersection(
          ShippingDetailSchema,
          z.any().meta({ description: 'The shipping address for the Payer.' }),
        )
        .exactOptional(),
      usage_type: z
        .enum(['MERCHANT', 'PLATFORM'])
        .meta({ description: 'The usage type associated with the PayPal payment token.' })
        .exactOptional(),
      customer_type: z
        .enum(['CONSUMER', 'BUSINESS'])
        .default('CONSUMER')
        .meta({
          description:
            'The customer type associated with the PayPal payment token. This is to indicate whether the customer acting on the merchant / platform is either a business or a consumer.',
        })
        .exactOptional(),
      permit_multiple_payment_tokens: z
        .boolean()
        .default(false)
        .meta({
          description:
            'Create multiple payment tokens for the same payer, merchant/platform combination. Use this when the customer has not logged in at merchant/platform. The payment token thus generated, can then also be used to create the customer account at merchant/platform. Use this also when multiple payment tokens are required for the same payer, different customer at merchant/platform. This helps to identify customers distinctly even though they may share the same PayPal account. This only applies to PayPal payment source.',
        })
        .exactOptional(),
    }),
  )
  .meta({
    description:
      'Resource consolidating common request and response attributes for vaulting PayPal Wallet.',
  })
  .meta({ ref: 'vault_paypal_wallet_base' })

export type VaultPaypalWalletBase = z.infer<typeof VaultPaypalWalletBaseSchema>

export const ChargePatternSchema = z
  .enum([
    'IMMEDIATE',
    'DEFERRED',
    'RECURRING_PREPAID',
    'RECURRING_POSTPAID',
    'THRESHOLD_PREPAID',
    'THRESHOLD_POSTPAID',
    'SUBSCRIPTION_PREPAID',
    'SUBSCRIPTION_POSTPAID',
    'UNSCHEDULED_PREPAID',
    'UNSCHEDULED_POSTPAID',
    'INSTALLMENT_PREPAID',
    'INSTALLMENT_POSTPAID',
  ])
  .meta({ description: 'Expected business/pricing model for the billing agreement.' })
  .meta({ ref: 'charge_pattern' })

export type ChargePattern = z.infer<typeof ChargePatternSchema>

export const PaypalWalletAttributesSchema = z
  .object({
    customer: PaypalWalletCustomerSchema.exactOptional(),
    vault: z
      .intersection(
        VaultPaypalWalletBaseSchema,
        z
          .any()
          .meta({
            description:
              'Attributes used to provide the instructions during vaulting of the PayPal Wallet.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Additional attributes associated with the use of this PayPal Wallet.' })
  .meta({ ref: 'paypal_wallet_attributes' })

export type PaypalWalletAttributes = z.infer<typeof PaypalWalletAttributesSchema>

export const NativeAppContextSchema = z
  .object({
    os_type: z
      .enum(['ANDROID', 'IOS', 'OTHER'])
      .meta({
        description: 'Operating System type of the device that the buyer is using.',
        readOnly: true,
      })
      .exactOptional(),
    os_version: z
      .string()
      .regex(/^.*$/)
      .min(1)
      .max(64)
      .meta({
        description: 'Operating System version of the device that the buyer is using.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Merchant provided, buyer's native app preferences to app switch to the PayPal consumer app.",
  })
  .meta({ ref: 'native_app_context' })

export type NativeAppContext = z.infer<typeof NativeAppContextSchema>

export const MobileWebContextSchema = z
  .object({
    return_flow: z
      .enum(['AUTO', 'MANUAL'])
      .default('AUTO')
      .meta({
        description:
          'Merchant preference on how the buyer can navigate back to merchant website post approving the transaction on the PayPal App.',
        readOnly: true,
      })
      .exactOptional(),
    buyer_user_agent: z
      .string()
      .regex(/^.*$/)
      .min(1)
      .max(512)
      .meta({
        description:
          "User agent from the request originating from the buyer's device. This will be used to identify the buyer's operating system and browser versions. NOTE: Merchants must not alter or modify the buyer's device user agent.",
      })
      .exactOptional(),
  })
  .meta({
    description: "Buyer's mobile web browser context to app switch to the PayPal consumer app.",
  })
  .meta({ ref: 'mobile_web_context' })

export type MobileWebContext = z.infer<typeof MobileWebContextSchema>

export const AppSwitchContextSchema = z
  .object({
    native_app: NativeAppContextSchema.exactOptional(),
    mobile_web: MobileWebContextSchema.exactOptional(),
  })
  .meta({
    description:
      "Merchant provided details of the native app or mobile web browser to facilitate buyer's app switch to the PayPal consumer app.",
  })
  .meta({ ref: 'app_switch_context' })

export type AppSwitchContext = z.infer<typeof AppSwitchContextSchema>

export const BillingAgreementIdSchema = z
  .string()
  .regex(/^[a-zA-Z0-9-]+$/)
  .min(2)
  .max(128)
  .meta({
    description:
      'The PayPal billing agreement ID. References an approved recurring payment for goods or services.',
  })
  .meta({ ref: 'billing_agreement_id' })

export type BillingAgreementId = z.infer<typeof BillingAgreementIdSchema>

export const CallbackConfigurationSchema = z
  .object({
    callback_events: z
      .array(
        z.enum(['SHIPPING_ADDRESS', 'SHIPPING_OPTIONS']).meta({ description: 'CallBack event.' }),
      )
      .min(1)
      .max(5)
      .refine((val) => new Set(val).size === val.length)
      .meta({
        description:
          'An array of callback events merchant can subscribe to for the corresponding callback url.',
      }),
    callback_url: z
      .url()
      .min(10)
      .max(2040)
      .meta({
        description:
          'Merchant provided CallBack url.PayPal/Venmo will use this url to call the merchant back when the events occur .PayPal/Venmo expects a secured url usually in the https format.merchant can append the cart id or other params part of the url as query or path params.',
      }),
  })
  .meta({ description: 'CallBack Configuration that the merchant can provide to PayPal/Venmo.' })
  .meta({ ref: 'callback_configuration' })

export type CallbackConfiguration = z.infer<typeof CallbackConfigurationSchema>

export const PaypalWalletExperienceContextSchema = z
  .object({
    brand_name: z
      .string()
      .regex(/^.*$/)
      .min(1)
      .max(127)
      .meta({
        description:
          'The label that overrides the business name in the PayPal account on the PayPal site. The pattern is defined by an external party and supports Unicode.',
      })
      .exactOptional(),
    locale: z
      .intersection(
        LanguageSchema,
        z
          .any()
          .meta({
            description:
              'The BCP 47-formatted locale of pages that the PayPal payment experience shows. PayPal supports a five-character code. For example, `da-DK`, `he-IL`, `id-ID`, `ja-JP`, `no-NO`, `pt-BR`, `ru-RU`, `sv-SE`, `th-TH`, `zh-CN`, `zh-HK`, or `zh-TW`.',
          }),
      )
      .exactOptional(),
    shipping_preference: z
      .enum(['GET_FROM_FILE', 'NO_SHIPPING', 'SET_PROVIDED_ADDRESS'])
      .default('GET_FROM_FILE')
      .meta({ description: 'The location from which the shipping address is derived.' })
      .exactOptional(),
    contact_preference: z
      .enum(['NO_CONTACT_INFO', 'UPDATE_CONTACT_INFO', 'RETAIN_CONTACT_INFO'])
      .default('NO_CONTACT_INFO')
      .meta({
        description:
          "The preference to display the contact information (buyer’s shipping email & phone number) on PayPal's checkout for easy merchant-buyer communication.",
      })
      .exactOptional(),
    return_url: z
      .intersection(
        UrlSchema,
        z
          .any()
          .meta({
            description: 'The URL where the customer will be redirected upon approving a payment.',
          }),
      )
      .exactOptional(),
    cancel_url: z
      .intersection(
        UrlSchema,
        z
          .any()
          .meta({
            description:
              'The URL where the customer will be redirected upon cancelling the payment approval.',
          }),
      )
      .exactOptional(),
    app_switch_context: z
      .intersection(
        AppSwitchContextSchema,
        z
          .any()
          .meta({
            description:
              'Merchants can use this to switch buyers from their website/application to the PayPal consumer app to review and approve the transaction.',
          }),
      )
      .exactOptional(),
    landing_page: z
      .enum(['LOGIN', 'GUEST_CHECKOUT', 'NO_PREFERENCE', 'BILLING'])
      .default('NO_PREFERENCE')
      .meta({
        description: 'The type of landing page to show on the PayPal site for customer checkout.',
      })
      .exactOptional(),
    user_action: z
      .enum(['CONTINUE', 'PAY_NOW'])
      .default('CONTINUE')
      .meta({
        description:
          'Configures a <strong>Continue</strong> or <strong>Pay Now</strong> checkout flow.',
      })
      .exactOptional(),
    payment_method_preference: z
      .enum(['UNRESTRICTED', 'IMMEDIATE_PAYMENT_REQUIRED'])
      .default('UNRESTRICTED')
      .meta({ description: 'The merchant-preferred payment methods.' })
      .exactOptional(),
    order_update_callback_config: z
      .intersection(
        CallbackConfigurationSchema,
        z
          .any()
          .meta({
            description:
              "Merchant provided Order Update callback configuration for PayPal Wallet.PayPal will call back merchant when the specified event occurs.we recommend merchants to pass both the shipping_options and shipping_address callback events. Not supported when `shipping.type` is specified or when 'application_context.shipping_preference' is set as 'NO_SHIPPING' or 'SET_PROVIDED_ADDRESS'.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Customizes the payer experience during the approval process for payment with PayPal.<blockquote><strong>Note:</strong> Partners and Marketplaces might configure <code>brand_name</code> and <code>shipping_preference</code> during partner account setup, which overrides the request values.</blockquote>',
  })
  .meta({ ref: 'paypal_wallet_experience_context' })

export type PaypalWalletExperienceContext = z.infer<typeof PaypalWalletExperienceContextSchema>

export const PaypalWalletStoredCredentialSchema = z
  .object({
    payment_initiator: PaymentInitiatorSchema,
    charge_pattern: z
      .intersection(
        ChargePatternSchema,
        z
          .any()
          .meta({
            description:
              'DEPRECATED. Expected business/pricing model for the billing agreement, Please use usage_pattern instead. <b>DEPRECATED</b><br><table><tr><th>See</th></tr><tr><td>usage_pattern</td></tr></table>',
            deprecated: true,
          }),
      )
      .exactOptional(),
    usage_pattern: ChargePatternSchema.exactOptional(),
    usage: StoredPaymentSourceUsageTypeSchema.exactOptional(),
  })
  .meta({
    description:
      'Provides additional details to process a payment using the PayPal wallet billing agreement or a vaulted payment method that has been stored or is intended to be stored.',
  })
  .meta({ ref: 'paypal_wallet_stored_credential' })

export type PaypalWalletStoredCredential = z.infer<typeof PaypalWalletStoredCredentialSchema>

export const PaypalWalletSchema = z
  .object({
    vault_id: z
      .intersection(
        VaultIdSchema,
        z
          .any()
          .meta({
            description: 'The PayPal-generated ID for the payment_source stored within the Vault.',
          }),
      )
      .exactOptional(),
    email_address: z
      .intersection(
        EmailSchema,
        z.any().meta({ description: 'The email address of the PayPal account holder.' }),
      )
      .exactOptional(),
    name: z
      .intersection(
        NameSchema,
        z
          .any()
          .refine(
            (val) => !z.union([z.any(), z.any(), z.any(), z.any(), z.any()]).safeParse(val).success,
          )
          .meta({
            description:
              'The name of the PayPal account holder. Supports only the `given_name` and `surname` properties.',
          }),
      )
      .exactOptional(),
    phone: z
      .intersection(
        PhoneWithTypeSchema,
        z
          .any()
          .meta({
            description:
              'The phone number of the customer. Available only when you enable the **Contact Telephone Number** option in the <a href="https://www.paypal.com/cgi-bin/customerprofileweb?cmd=_profile-website-payments">**Profile & Settings**</a> for the merchant\'s PayPal account. The `phone.phone_number` supports only `national_number`.',
          }),
      )
      .exactOptional(),
    birth_date: z
      .intersection(
        DateNoTimeSchema,
        z
          .any()
          .meta({
            description: 'The birth date of the PayPal account holder in `YYYY-MM-DD` format.',
          }),
      )
      .exactOptional(),
    tax_info: z
      .intersection(
        TaxInfoSchema,
        z
          .any()
          .meta({
            description:
              "The tax information of the PayPal account holder. Required only for Brazilian PayPal account holder's. Both `tax_id` and `tax_id_type` are required.",
          }),
      )
      .exactOptional(),
    address: z
      .intersection(
        AddressPortableSchema,
        z
          .any()
          .refine((val) => !z.union([z.any(), z.any(), z.any(), z.any()]).safeParse(val).success)
          .meta({
            description:
              'The address of the PayPal account holder. Supports only the `address_line_1`, `address_line_2`, `admin_area_1`, `admin_area_2`, `postal_code`, and `country_code` properties. Also referred to as the billing address of the customer.',
          }),
      )
      .exactOptional(),
    attributes: z
      .intersection(
        PaypalWalletAttributesSchema,
        z
          .any()
          .meta({ description: 'Additional attributes associated with the use of this wallet.' }),
      )
      .exactOptional(),
    experience_context: PaypalWalletExperienceContextSchema.exactOptional(),
    billing_agreement_id: BillingAgreementIdSchema.exactOptional(),
    stored_credential: PaypalWalletStoredCredentialSchema.exactOptional(),
  })
  .meta({ description: 'A resource that identifies a PayPal Wallet is used for payment.' })
  .meta({ ref: 'paypal_wallet' })

export type PaypalWallet = z.infer<typeof PaypalWalletSchema>

export const FullNameSchema = z
  .string()
  .regex(/^[\S\s]*$/)
  .min(3)
  .max(300)
  .meta({ description: 'The full name representation like Mr J Smith.' })
  .meta({ ref: 'full_name' })

export type FullName = z.infer<typeof FullNameSchema>

export const BancontactRequestSchema = z
  .object({
    name: z.intersection(
      FullNameSchema,
      z
        .any()
        .meta({
          description: 'The name of the account holder associated with this payment method.',
        }),
    ),
    country_code: z.intersection(
      CountryCode2Schema,
      z.any().meta({ description: 'The two-character ISO 3166-1 country code.' }),
    ),
    experience_context: z
      .intersection(
        ExperienceContextBaseSchema,
        z
          .any()
          .meta({
            description:
              'Customizes the payer experience during the approval process for the payment.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information needed to pay using Bancontact.' })
  .meta({ ref: 'bancontact_request' })

export type BancontactRequest = z.infer<typeof BancontactRequestSchema>

export const BlikExperienceContextSchema = z
  .intersection(
    ExperienceContextBaseSchema,
    z.object({
      consumer_ip: z
        .intersection(
          IpAddressSchema,
          z
            .any()
            .meta({
              description: 'The IP address of the consumer. It could be either IPv4 or IPv6.',
            }),
        )
        .exactOptional(),
      consumer_user_agent: z
        .string()
        .regex(/^.*$/)
        .min(1)
        .max(256)
        .meta({
          description:
            "The payer's User Agent. For example, Mozilla/5.0 (Macintosh; Intel Mac OS X x.y; rv:42.0).",
        })
        .exactOptional(),
    }),
  )
  .meta({
    description:
      'Customizes the payer experience during the approval process for the BLIK payment.',
  })
  .meta({ ref: 'blik_experience_context' })

export type BlikExperienceContext = z.infer<typeof BlikExperienceContextSchema>

export const BlikSeamlessSchema = z
  .object({
    auth_code: z
      .string()
      .regex(/^[0-9]{6}$/)
      .length(6)
      .meta({ description: 'The 6-digit code used to authenticate a consumer within BLIK.' }),
  })
  .meta({ description: 'Information used to pay using BLIK level_0 flow.' })
  .meta({ ref: 'blik_seamless' })

export type BlikSeamless = z.infer<typeof BlikSeamlessSchema>

export const BlikOneClickSchema = z
  .object({
    auth_code: z
      .string()
      .regex(/^[0-9]{6}$/)
      .length(6)
      .meta({ description: 'The 6-digit code used to authenticate a consumer within BLIK.' })
      .exactOptional(),
    consumer_reference: z
      .string()
      .regex(/^[ -~]{3,64}$/)
      .min(3)
      .max(64)
      .meta({
        description:
          'The merchant generated, unique reference serving as a primary identifier for accounts connected between Blik and a merchant.',
      }),
    alias_label: z
      .string()
      .regex(/^[ -~]{8,35}$/)
      .min(8)
      .max(35)
      .meta({
        description:
          'A bank defined identifier used as a display name to allow the payer to differentiate between multiple registered bank accounts.',
      })
      .exactOptional(),
    alias_key: z
      .string()
      .regex(/^[0-9]+$/)
      .min(1)
      .max(19)
      .meta({
        description:
          'A Blik-defined identifier for a specific Blik-enabled bank account that is associated with a given merchant. Used only in conjunction with a Consumer Reference.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Information used to pay using BLIK one-click flow.' })
  .meta({ ref: 'blik_one_click' })

export type BlikOneClick = z.infer<typeof BlikOneClickSchema>

export const BlikRequestSchema = z
  .object({
    name: z.intersection(
      FullNameSchema,
      z
        .any()
        .meta({
          description: 'The name of the account holder associated with this payment method.',
        }),
    ),
    country_code: z.intersection(
      CountryCode2Schema,
      z.any().meta({ description: 'The two-character ISO 3166-1 country code.' }),
    ),
    email: z
      .intersection(
        EmailAddressSchema,
        z
          .any()
          .meta({
            description:
              'The email address of the account holder associated with this payment method.',
          }),
      )
      .exactOptional(),
    experience_context: z
      .intersection(
        BlikExperienceContextSchema,
        z
          .any()
          .meta({
            description:
              'Customizes the payer experience during the approval process for the payment.',
          }),
      )
      .exactOptional(),
    level_0: z
      .intersection(
        BlikSeamlessSchema,
        z.any().meta({ description: 'The level_0 integration flow object.' }),
      )
      .exactOptional(),
    one_click: z
      .intersection(
        BlikOneClickSchema,
        z.any().meta({ description: 'The one-click integration flow object.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information needed to pay using BLIK.' })
  .meta({ ref: 'blik_request' })

export type BlikRequest = z.infer<typeof BlikRequestSchema>

export const EpsRequestSchema = z
  .object({
    name: z.intersection(
      FullNameSchema,
      z
        .any()
        .meta({
          description: 'The name of the account holder associated with this payment method.',
        }),
    ),
    country_code: z.intersection(
      CountryCode2Schema,
      z.any().meta({ description: 'The two-character ISO 3166-1 country code.' }),
    ),
    experience_context: z
      .intersection(
        ExperienceContextBaseSchema,
        z
          .any()
          .meta({
            description:
              'Customizes the payer experience during the approval process for the payment.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information needed to pay using eps.' })
  .meta({ ref: 'eps_request' })

export type EpsRequest = z.infer<typeof EpsRequestSchema>

export const GiropayRequestSchema = z
  .object({
    name: z.intersection(
      FullNameSchema,
      z
        .any()
        .meta({
          description: 'The name of the account holder associated with this payment method.',
        }),
    ),
    country_code: z.intersection(
      CountryCode2Schema,
      z.any().meta({ description: 'The two-character ISO 3166-1 country code.' }),
    ),
    experience_context: z
      .intersection(
        ExperienceContextBaseSchema,
        z
          .any()
          .meta({
            description:
              'Customizes the payer experience during the approval process for the payment.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information needed to pay using giropay.' })
  .meta({ ref: 'giropay_request' })

export type GiropayRequest = z.infer<typeof GiropayRequestSchema>

export const BicSchema = z
  .string()
  .regex(/^[A-Z-a-z0-9]{4}[A-Z-a-z]{2}[A-Z-a-z0-9]{2}([A-Z-a-z0-9]{3})?$/)
  .min(8)
  .max(11)
  .meta({
    description:
      'The business identification code (BIC). In payments systems, a BIC is used to identify a specific business, most commonly a bank.',
  })
  .meta({ ref: 'bic' })

export type Bic = z.infer<typeof BicSchema>

export const IdealRequestSchema = z
  .object({
    name: z.intersection(
      FullNameSchema,
      z
        .any()
        .meta({
          description: 'The name of the account holder associated with this payment method.',
        }),
    ),
    country_code: z.intersection(
      CountryCode2Schema,
      z.any().meta({ description: 'The two-character ISO 3166-1 country code.' }),
    ),
    bic: z
      .intersection(BicSchema, z.any().meta({ description: 'The bank identification code (BIC).' }))
      .exactOptional(),
    experience_context: z
      .intersection(
        ExperienceContextBaseSchema,
        z
          .any()
          .meta({
            description:
              'Customizes the payer experience during the approval process for the payment.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information needed to pay using iDEAL.' })
  .meta({ ref: 'ideal_request' })

export type IdealRequest = z.infer<typeof IdealRequestSchema>

export const MybankRequestSchema = z
  .object({
    name: z.intersection(
      FullNameSchema,
      z
        .any()
        .meta({
          description: 'The name of the account holder associated with this payment method.',
        }),
    ),
    country_code: z.intersection(
      CountryCode2Schema,
      z.any().meta({ description: 'The two-character ISO 3166-1 country code.' }),
    ),
    experience_context: z
      .intersection(
        ExperienceContextBaseSchema,
        z
          .any()
          .meta({
            description:
              'Customizes the payer experience during the approval process for the payment.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information needed to pay using MyBank.' })
  .meta({ ref: 'mybank_request' })

export type MybankRequest = z.infer<typeof MybankRequestSchema>

export const P24RequestSchema = z
  .object({
    name: z.intersection(
      FullNameSchema,
      z
        .any()
        .meta({
          description: 'The name of the account holder associated with this payment method.',
        }),
    ),
    email: z.intersection(
      EmailAddressSchema,
      z
        .any()
        .meta({
          description:
            'The email address of the account holder associated with this payment method.',
        }),
    ),
    country_code: z.intersection(
      CountryCode2Schema,
      z.any().meta({ description: 'The two-character ISO 3166-1 country code.' }),
    ),
    experience_context: z
      .intersection(
        ExperienceContextBaseSchema,
        z
          .any()
          .meta({
            description:
              'Customizes the payer experience during the approval process for the payment.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information needed to pay using P24 (Przelewy24).' })
  .meta({ ref: 'p24_request' })

export type P24Request = z.infer<typeof P24RequestSchema>

export const SofortRequestSchema = z
  .object({
    name: z.intersection(
      FullNameSchema,
      z
        .any()
        .meta({
          description: 'The name of the account holder associated with this payment method.',
        }),
    ),
    country_code: z.intersection(
      CountryCode2Schema,
      z.any().meta({ description: 'The two-character ISO 3166-1 country code.' }),
    ),
    experience_context: z
      .intersection(
        ExperienceContextBaseSchema,
        z
          .any()
          .meta({
            description:
              'Customizes the payer experience during the approval process for the payment.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information needed to pay using Sofort.' })
  .meta({ ref: 'sofort_request' })

export type SofortRequest = z.infer<typeof SofortRequestSchema>

export const TrustlyRequestSchema = z
  .object({
    name: z.intersection(
      FullNameSchema,
      z
        .any()
        .meta({
          description: 'The name of the account holder associated with this payment method.',
        }),
    ),
    country_code: z.intersection(
      CountryCode2Schema,
      z.any().meta({ description: 'The two-character ISO 3166-1 country code.' }),
    ),
    email: z.intersection(
      EmailAddressSchema,
      z
        .any()
        .meta({
          description:
            'The email address of the account holder associated with this payment method.',
        }),
    ),
    experience_context: z
      .intersection(
        ExperienceContextBaseSchema,
        z
          .any()
          .meta({
            description:
              'Customizes the payer experience during the approval process for the payment.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information needed to pay using Trustly.' })
  .meta({ ref: 'trustly_request' })

export type TrustlyRequest = z.infer<typeof TrustlyRequestSchema>

export const ApplePayPaymentDataSchema = z
  .object({
    cryptogram: z
      .string()
      .regex(/^.*$/)
      .min(1)
      .max(2000)
      .meta({
        description:
          'Online payment cryptogram, as defined by 3D Secure. The pattern is defined by an external party and supports Unicode.',
      })
      .exactOptional(),
    eci_indicator: z
      .string()
      .regex(/^.*$/)
      .min(1)
      .max(256)
      .meta({
        description:
          'ECI indicator, as defined by 3- Secure. The pattern is defined by an external party and supports Unicode.',
      })
      .exactOptional(),
    emv_data: z
      .string()
      .regex(/^.*$/)
      .min(1)
      .max(2000)
      .meta({
        description:
          'Encoded Apple Pay EMV Payment Structure used for payments in China. The pattern is defined by an external party and supports Unicode.',
      })
      .exactOptional(),
    pin: z
      .string()
      .regex(/^.*$/)
      .min(1)
      .max(2000)
      .meta({
        description:
          'Bank Key encrypted Apple Pay PIN. The pattern is defined by an external party and supports Unicode.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Information about the decrypted apple pay payment data for the token like cryptogram, eci indicator.',
  })
  .meta({ ref: 'apple_pay_payment_data' })

export type ApplePayPaymentData = z.infer<typeof ApplePayPaymentDataSchema>

export const ApplePayDecryptedTokenDataSchema = z
  .object({
    transaction_amount: z
      .intersection(
        MoneySchema,
        z
          .any()
          .meta({
            description:
              'The transaction amount for the payment that the payer has approved on apple platform.',
          }),
      )
      .exactOptional(),
    tokenized_card: z.intersection(
      CardSchema,
      z
        .any()
        .refine(
          (val) => !z.union([z.any(), z.any(), z.any(), z.any(), z.any()]).safeParse(val).success,
        )
        .meta({ description: 'Apple Pay tokenized credit card used to pay.' }),
    ),
    device_manufacturer_id: z
      .string()
      .regex(/^.*$/)
      .min(1)
      .max(2000)
      .meta({
        description:
          'Apple Pay Hex-encoded device manufacturer identifier. The pattern is defined by an external party and supports Unicode.',
      })
      .exactOptional(),
    payment_data_type: z
      .enum(['3DSECURE', 'EMV'])
      .meta({
        description:
          'Indicates the type of payment data passed, in case of Non China the payment data is 3DSECURE and for China it is EMV.',
      })
      .exactOptional(),
    payment_data: z
      .intersection(
        ApplePayPaymentDataSchema,
        z
          .any()
          .meta({
            description:
              'Apple Pay payment data object which contains the cryptogram, eci_indicator and other data.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Information about the Payment data obtained by decrypting Apple Pay token.',
  })
  .meta({ ref: 'apple_pay_decrypted_token_data' })

export type ApplePayDecryptedTokenData = z.infer<typeof ApplePayDecryptedTokenDataSchema>

export const ApplePayAttributesSchema = z
  .object({
    customer: CustomerSchema.exactOptional(),
    vault: V3VaultInstructionBaseSchema.exactOptional(),
  })
  .meta({ description: 'Additional attributes associated with apple pay.' })
  .meta({ ref: 'apple_pay_attributes' })

export type ApplePayAttributes = z.infer<typeof ApplePayAttributesSchema>

export const ApplePayExperienceContextSchema = z
  .object({
    return_url: z.intersection(
      UrlSchema,
      z
        .any()
        .meta({
          description:
            'The URL where the customer is redirected after the customer approves the payment.',
        }),
    ),
    cancel_url: z.intersection(
      UrlSchema,
      z
        .any()
        .meta({
          description:
            'The URL where the customer is redirected after the customer cancels the payment.',
        }),
    ),
  })
  .meta({
    description: 'Customizes the payer experience during the approval process for the payment.',
  })
  .meta({ ref: 'apple_pay_experience_context' })

export type ApplePayExperienceContext = z.infer<typeof ApplePayExperienceContextSchema>

export const ApplePayRequestSchema = z
  .object({
    id: z
      .string()
      .regex(/^.*$/)
      .min(1)
      .max(250)
      .meta({
        description:
          'ApplePay transaction identifier, this will be the unique identifier for this transaction provided by Apple. The pattern is defined by an external party and supports Unicode.',
      })
      .exactOptional(),
    name: z
      .intersection(
        FullNameSchema,
        z.any().meta({ description: 'Name on the account holder associated with apple pay.' }),
      )
      .exactOptional(),
    email_address: z
      .intersection(
        EmailAddressSchema,
        z
          .any()
          .meta({
            description: 'The email address of the account holder associated with apple pay.',
          }),
      )
      .exactOptional(),
    phone_number: z
      .intersection(
        PhoneNumberWithoutCountryCodeSchema,
        z
          .any()
          .meta({
            description:
              'The phone number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). Supports only the `national_number` property.',
          }),
      )
      .exactOptional(),
    decrypted_token: z
      .intersection(
        ApplePayDecryptedTokenDataSchema,
        z.any().meta({ description: 'The decrypted payload details for the apple pay token.' }),
      )
      .exactOptional(),
    stored_credential: CardStoredCredentialSchema.exactOptional(),
    vault_id: z
      .intersection(
        VaultIdSchema,
        z
          .any()
          .meta({
            description:
              "The PayPal-generated ID for the saved apple pay payment_source. This ID should be stored on the merchant's server so the saved payment source can be used for future transactions.",
          }),
      )
      .exactOptional(),
    attributes: ApplePayAttributesSchema.exactOptional(),
    experience_context: ApplePayExperienceContextSchema.exactOptional(),
  })
  .meta({ description: 'Information needed to pay using ApplePay.' })
  .meta({ ref: 'apple_pay_request' })

export type ApplePayRequest = z.infer<typeof ApplePayRequestSchema>

export const PhoneWithNationalRequiredAndCountryCodeSchema = z
  .object({
    country_code: z
      .string()
      .regex(/^[0-9]{1,3}?$/)
      .min(1)
      .max(3)
      .meta({
        description:
          'The country calling code (CC), in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). The combined length of the CC and the national number must not be greater than 15 digits. The national number consists of a national destination code (NDC) and subscriber number (SN).',
      })
      .exactOptional(),
    national_number: z
      .string()
      .regex(/^[0-9]{1,14}?$/)
      .min(1)
      .max(14)
      .meta({
        description:
          'The national number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). The combined length of the country calling code (CC) and the national number must not be greater than 15 digits. The national number consists of a national destination code (NDC) and subscriber number (SN).',
      }),
  })
  .meta({
    description:
      'A structured representation of a phone number conforming to the international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en),requiring the national_number field and optionally supporting the country_code.',
  })
  .meta({ ref: 'phone_with_national_required_and_country_code' })

export type PhoneWithNationalRequiredAndCountryCode = z.infer<
  typeof PhoneWithNationalRequiredAndCountryCodeSchema
>

export const GooglePayCardSchema = z
  .object({
    name: z
      .string()
      .regex(/^.{1,300}$/)
      .min(1)
      .max(300)
      .meta({ description: "The card holder's name as it appears on the card." })
      .exactOptional(),
    number: z
      .string()
      .regex(/^[0-9]{13,19}$/)
      .min(13)
      .max(19)
      .meta({ description: 'The primary account number (PAN) for the payment card.' })
      .exactOptional(),
    expiry: z
      .intersection(
        DateYearMonthSchema,
        z
          .any()
          .meta({
            description:
              'The card expiration year and month, in [Internet date format](https://tools.ietf.org/html/rfc3339#section-5.6).',
          }),
      )
      .exactOptional(),
    last_digits: z
      .string()
      .regex(/^[0-9]{2,4}$/)
      .min(2)
      .max(4)
      .meta({ description: 'The last digits of the payment card.', readOnly: true })
      .exactOptional(),
    type: z
      .intersection(CardTypeSchema, z.any().meta({ description: 'The payment card type.' }))
      .exactOptional(),
    brand: z
      .intersection(
        CardBrandSchema,
        z.any().meta({ description: 'The card brand or network. Typically used in the response.' }),
      )
      .exactOptional(),
    billing_address: z
      .intersection(
        AddressPortableSchema,
        z
          .any()
          .refine((val) => !z.union([z.any(), z.any(), z.any(), z.any()]).safeParse(val).success)
          .meta({
            description:
              'The billing address for this card. Supports only the `address_line_1`, `address_line_2`, `admin_area_1`, `admin_area_2`, `postal_code`, and `country_code` properties.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The payment card used to fund a Google Pay payment. Can be a credit or debit card.',
  })
  .meta({ ref: 'google_pay_card' })

export type GooglePayCard = z.infer<typeof GooglePayCardSchema>

export const GooglePayDecryptedTokenDataSchema = z
  .object({
    message_id: z
      .string()
      .regex(/^.*$/)
      .min(1)
      .max(250)
      .meta({
        description:
          'A unique ID that identifies the message in case it needs to be revoked or located at a later time.',
      })
      .exactOptional(),
    message_expiration: z
      .string()
      .regex(/^\d{13}$/)
      .length(13)
      .meta({
        description:
          "Date and time at which the message expires as UTC milliseconds since epoch. Integrators should reject any message that's expired.",
      })
      .exactOptional(),
    payment_method: z
      .literal('CARD')
      .meta({
        description: 'The type of the payment credential. Currently, only CARD is supported.',
      }),
    card: z
      .intersection(GooglePayCardSchema, z.any())
      .meta({ description: 'Google Pay tokenized credit card used to pay.' }),
    authentication_method: z
      .enum(['PAN_ONLY', 'CRYPTOGRAM_3DS'])
      .meta({ description: 'Authentication Method which is used for the card transaction.' }),
    cryptogram: z
      .string()
      .regex(/^[\S\s]*$/)
      .min(1)
      .max(2000)
      .meta({
        description:
          'Base-64 cryptographic identifier used by card schemes to validate the token verification result. This is a conditionally required field if authentication_method is CRYPTOGRAM_3DS.',
      })
      .exactOptional(),
    eci_indicator: z
      .string()
      .regex(/^.*$/)
      .min(1)
      .max(256)
      .meta({
        description:
          'Electronic Commerce Indicator may not always be present. It is only returned for tokens on the Visa card network. This value is passed through in the payment authorization request.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Details shared by Google for the merchant to be shared with PayPal. This is required to process the transaction using the Google Pay payment method.',
  })
  .meta({ ref: 'google_pay_decrypted_token_data' })

export type GooglePayDecryptedTokenData = z.infer<typeof GooglePayDecryptedTokenDataSchema>

export const AssuranceDetailsSchema = z
  .object({
    account_verified: z
      .boolean()
      .default(false)
      .meta({
        description:
          'If true, indicates that Cardholder possession validation has been performed on returned payment credential.',
      })
      .exactOptional(),
    card_holder_authenticated: z
      .boolean()
      .default(false)
      .meta({
        description:
          'If true, indicates that identification and verifications (ID&V) was performed on the returned payment credential.If false, the same risk-based authentication can be performed as you would for card transactions. This risk-based authentication can include, but not limited to, step-up with 3D Secure protocol if applicable.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Information about cardholder possession validation and cardholder identification and verifications (ID&V).',
  })
  .meta({ ref: 'assurance_details' })

export type AssuranceDetails = z.infer<typeof AssuranceDetailsSchema>

export const GooglePayExperienceContextSchema = z
  .object({
    return_url: z.intersection(
      UrlSchema,
      z
        .any()
        .meta({
          description:
            'The URL where the customer is redirected after the customer approves the payment.',
        }),
    ),
    cancel_url: z.intersection(
      UrlSchema,
      z
        .any()
        .meta({
          description:
            'The URL where the customer is redirected after the customer cancels the payment.',
        }),
    ),
  })
  .meta({
    description: 'Customizes the payer experience during the approval process for the payment.',
  })
  .meta({ ref: 'google_pay_experience_context' })

export type GooglePayExperienceContext = z.infer<typeof GooglePayExperienceContextSchema>

export const GooglePayRequestSchema = z
  .object({
    name: z
      .intersection(
        FullNameSchema,
        z.any().meta({ description: 'Name on the account holder associated with Google Pay.' }),
      )
      .exactOptional(),
    email_address: z
      .intersection(
        EmailAddressSchema,
        z
          .any()
          .meta({
            description: 'The email address of the account holder associated with Google Pay.',
          }),
      )
      .exactOptional(),
    phone_number: z
      .intersection(
        PhoneWithNationalRequiredAndCountryCodeSchema,
        z
          .any()
          .meta({
            description:
              'The phone number of account holder, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). Supports only the `national_number` property.',
          }),
      )
      .exactOptional(),
    card: z
      .intersection(
        GooglePayCardSchema,
        z
          .any()
          .refine((val) => !z.union([z.any(), z.any(), z.any()]).safeParse(val).success)
          .meta({ description: 'The payment card information.' }),
      )
      .exactOptional(),
    decrypted_token: z
      .intersection(
        GooglePayDecryptedTokenDataSchema,
        z.any().meta({ description: 'The decrypted payload details for the Google Pay token.' }),
      )
      .exactOptional(),
    assurance_details: z
      .intersection(
        AssuranceDetailsSchema,
        z
          .any()
          .meta({
            description:
              'Information about what validation has been performed on the returned payment credentials.',
          }),
      )
      .exactOptional(),
    experience_context: GooglePayExperienceContextSchema.exactOptional(),
  })
  .meta({ description: 'Information needed to pay using Google Pay.' })
  .meta({ ref: 'google_pay_request' })

export type GooglePayRequest = z.infer<typeof GooglePayRequestSchema>

export const VenmoWalletExperienceContextSchema = z
  .object({
    brand_name: z
      .string()
      .regex(/^.*$/)
      .min(1)
      .max(127)
      .meta({
        description:
          'The business name of the merchant. The pattern is defined by an external party and supports Unicode.',
      })
      .exactOptional(),
    shipping_preference: z
      .enum(['GET_FROM_FILE', 'NO_SHIPPING', 'SET_PROVIDED_ADDRESS'])
      .default('GET_FROM_FILE')
      .meta({ description: 'The location from which the shipping address is derived.' })
      .exactOptional(),
    order_update_callback_config: z
      .intersection(
        CallbackConfigurationSchema,
        z
          .any()
          .meta({
            description:
              "Merchant provided Order Update callback configuration for Venmo Wallet.Venmo will call back merchant when the specified event occurs.we recommend merchants to pass both the shipping_options and shipping_address callback events. Not supported when `shipping.type` is specified or when 'application_context.shipping_preference' is set as 'NO_SHIPPING' or 'SET_PROVIDED_ADDRESS'.",
          }),
      )
      .exactOptional(),
    user_action: z
      .enum(['CONTINUE', 'PAY_NOW'])
      .default('CONTINUE')
      .meta({
        description:
          'Configures a <strong>Continue</strong> or <strong>Pay Now</strong> checkout flow.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Customizes the buyer experience during the approval process for payment with Venmo.<blockquote><strong>Note:</strong> Partners and Marketplaces might configure <code>shipping_preference</code> during partner account setup, which overrides the request values.</blockquote>',
  })
  .meta({ ref: 'venmo_wallet_experience_context' })

export type VenmoWalletExperienceContext = z.infer<typeof VenmoWalletExperienceContextSchema>

export const VenmoWalletCustomerSchema = z
  .intersection(CustomerSchema, z.object({}))
  .meta({
    description:
      'This object represents a merchant’s customer, allowing them to store contact details, and track all payments associated with the same customer.',
  })
  .meta({ ref: 'venmo_wallet_customer' })

export type VenmoWalletCustomer = z.infer<typeof VenmoWalletCustomerSchema>

export const VaultVenmoWalletBaseSchema = z
  .intersection(
    V3VaultInstructionBaseSchema,
    z.object({
      description: z
        .string()
        .regex(/^[a-zA-Z0-9_'\-., :;\!?"]*$/)
        .min(1)
        .max(128)
        .meta({
          description:
            'The description displayed to Venmo consumer on the approval flow for Venmo, as well as on the Venmo payment token management experience on Venmo.com.',
        })
        .exactOptional(),
      usage_pattern: z
        .enum([
          'IMMEDIATE',
          'DEFERRED',
          'RECURRING_PREPAID',
          'RECURRING_POSTPAID',
          'THRESHOLD_PREPAID',
          'THRESHOLD_POSTPAID',
        ])
        .meta({ description: 'Expected business/pricing model for the billing agreement.' })
        .exactOptional(),
      usage_type: z
        .enum(['MERCHANT', 'PLATFORM'])
        .meta({ description: 'The usage type associated with the Venmo payment token.' })
        .exactOptional(),
      customer_type: z
        .enum(['CONSUMER', 'BUSINESS'])
        .default('CONSUMER')
        .meta({
          description:
            'The customer type associated with the Venmo payment token. This is to indicate whether the customer acting on the merchant / platform is either a business or a consumer.',
        })
        .exactOptional(),
      permit_multiple_payment_tokens: z
        .boolean()
        .default(false)
        .meta({
          description:
            'Create multiple payment tokens for the same payer, merchant/platform combination. Use this when the customer has not logged in at merchant/platform. The payment token thus generated, can then also be used to create the customer account at merchant/platform. Use this also when multiple payment tokens are required for the same payer, different customer at merchant/platform. This helps to identify customers distinctly even though they may share the same Venmo account.',
        })
        .exactOptional(),
    }),
  )
  .meta({
    description:
      'Resource consolidating common request and response attirbutes for vaulting Venmo Wallet.',
  })
  .meta({ ref: 'vault_venmo_wallet_base' })

export type VaultVenmoWalletBase = z.infer<typeof VaultVenmoWalletBaseSchema>

export const VenmoWalletAttributesSchema = z
  .object({
    customer: VenmoWalletCustomerSchema.exactOptional(),
    vault: z
      .intersection(
        VaultVenmoWalletBaseSchema,
        z
          .any()
          .meta({
            description:
              'Attributes used to provide the instructions during vaulting of the Venmo Wallet.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Additional attributes associated with the use of this Venmo Wallet.' })
  .meta({ ref: 'venmo_wallet_attributes' })

export type VenmoWalletAttributes = z.infer<typeof VenmoWalletAttributesSchema>

export const VenmoWalletRequestSchema = z
  .object({
    vault_id: z
      .intersection(
        VaultIdSchema,
        z
          .any()
          .meta({
            description:
              "The PayPal-generated ID for the saved Venmo wallet payment_source. This ID should be stored on the merchant's server so the saved payment source can be used for future transactions.",
          }),
      )
      .exactOptional(),
    email_address: z
      .intersection(EmailSchema, z.any().meta({ description: 'The email address of the payer.' }))
      .exactOptional(),
    experience_context: VenmoWalletExperienceContextSchema.exactOptional(),
    attributes: z
      .intersection(
        VenmoWalletAttributesSchema,
        z
          .any()
          .meta({ description: 'Additional attributes associated with the use of this wallet.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information needed to pay using Venmo.' })
  .meta({ ref: 'venmo_wallet_request' })

export type VenmoWalletRequest = z.infer<typeof VenmoWalletRequestSchema>

export const CryptoAccountHolderNameSchema = z
  .object({
    prefix: z
      .string()
      .regex(/^[\S\s]*$/)
      .min(1)
      .max(140)
      .meta({ description: "The prefix, or title, to the account holder's name." })
      .exactOptional(),
    given_name: z
      .string()
      .regex(/^[\S\s]*$/)
      .min(1)
      .max(140)
      .meta({
        description:
          "When the account holder is a person, the account holder's given, or first, name.",
      }),
    surname: z
      .string()
      .regex(/^[\S\s]*$/)
      .min(1)
      .max(140)
      .meta({
        description:
          "When the account holder is a person, the account holder's surname or family name. Also known as the last name. Required when the account holder is a person. Use also to store multiple surnames including the matronymic, or mother's, surname.",
      }),
    middle_name: z
      .string()
      .regex(/^[\S\s]*$/)
      .min(1)
      .max(140)
      .meta({
        description:
          "When the account holder is a person, the account holder's middle name. Use also to store multiple middle names including the patronymic, or father's, middle name.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Crypto account holder name.' })
  .meta({ ref: 'crypto_account_holder_name' })

export type CryptoAccountHolderName = z.infer<typeof CryptoAccountHolderNameSchema>

export const ExperienceContextBaseWithoutBrandShippingSchema = z
  .object({
    locale: z
      .intersection(
        LanguageSchema,
        z
          .any()
          .meta({
            description:
              'The BCP 47-formatted locale of pages that the PayPal payment experience shows. PayPal supports a five-character code. For example, `da-DK`, `he-IL`, `id-ID`, `ja-JP`, `no-NO`, `pt-BR`, `ru-RU`, `sv-SE`, `th-TH`, `zh-CN`, `zh-HK`, or `zh-TW`.',
          }),
      )
      .exactOptional(),
    return_url: z.intersection(
      UrlSchema,
      z
        .any()
        .meta({
          description:
            'The URL where the customer is redirected after the customer approves the payment.',
        }),
    ),
    cancel_url: z.intersection(
      UrlSchema,
      z
        .any()
        .meta({
          description:
            'The URL where the customer is redirected after the customer cancels the payment.',
        }),
    ),
  })
  .meta({
    description: 'Customizes the payer experience during the approval process for the payment.',
  })
  .meta({ ref: 'experience_context_base_without_brand_shipping' })

export type ExperienceContextBaseWithoutBrandShipping = z.infer<
  typeof ExperienceContextBaseWithoutBrandShippingSchema
>

export const CryptoRequestSchema = z
  .object({
    country_code: z.intersection(
      CountryCodeSchema,
      z.any().meta({ description: 'The two-character ISO 3166-1 purchase country code.' }),
    ),
    name: z.intersection(
      CryptoAccountHolderNameSchema,
      z
        .any()
        .meta({ description: 'The name of the account holder associated with Crypto wallet.' }),
    ),
    experience_context: z.intersection(
      ExperienceContextBaseWithoutBrandShippingSchema,
      z
        .any()
        .meta({
          description:
            'Customizes the payer experience during the approval process for the payment.',
        }),
    ),
  })
  .meta({ description: 'Crypto payment used to fund the transaction.' })
  .meta({ ref: 'crypto_request' })

export type CryptoRequest = z.infer<typeof CryptoRequestSchema>

export const PaymentSourceSchema = z
  .object({
    card: CardRequestSchema.exactOptional(),
    token: TokenSchema.exactOptional(),
    paypal: z
      .intersection(
        PaypalWalletSchema,
        z
          .any()
          .meta({
            description:
              'Indicates that PayPal Wallet is the payment source. Main use of this selection is to provide additional instructions associated with this choice like vaulting.',
          }),
      )
      .exactOptional(),
    bancontact: z
      .intersection(
        BancontactRequestSchema,
        z
          .any()
          .meta({
            description:
              'Bancontact is the most popular online payment in Belgium. [More Details](https://www.bancontact.com/).',
          }),
      )
      .exactOptional(),
    blik: z
      .intersection(
        BlikRequestSchema,
        z
          .any()
          .meta({
            description:
              'BLIK is a mobile payment system, created by Polish Payment Standard in order to allow millions of users to pay in shops, payout cash in ATMs and make online purchases and payments. [More Details](https://blikmobile.pl/).',
          }),
      )
      .exactOptional(),
    eps: z
      .intersection(
        EpsRequestSchema,
        z
          .any()
          .meta({
            description:
              'The eps transfer is an online payment method developed by many Austrian banks. [More Details](https://www.eps-ueberweisung.at/).',
          }),
      )
      .exactOptional(),
    giropay: z
      .intersection(
        GiropayRequestSchema,
        z
          .any()
          .meta({
            description:
              'Giropay is an Internet payment System in Germany, based on online banking. [More Details](https://giropay.de/).',
          }),
      )
      .exactOptional(),
    ideal: z
      .intersection(
        IdealRequestSchema,
        z
          .any()
          .meta({
            description:
              'The Dutch payment method iDEAL is an online payment method that enables consumers to pay online through their own bank. [More Details](https://www.ideal.nl/).',
          }),
      )
      .exactOptional(),
    mybank: z
      .intersection(
        MybankRequestSchema,
        z
          .any()
          .meta({
            description:
              'MyBank is an e-authorisation solution which enables safe digital payments and identity authentication through a consumer’s own online banking portal or mobile application. [More Details](https://www.mybank.eu/).',
          }),
      )
      .exactOptional(),
    p24: z
      .intersection(
        P24RequestSchema,
        z
          .any()
          .meta({
            description:
              'P24 (Przelewy24) is a secure and fast online bank transfer service linked to all the major banks in Poland. [More Details](https://www.przelewy24.pl/).',
          }),
      )
      .exactOptional(),
    sofort: z
      .intersection(
        SofortRequestSchema,
        z
          .any()
          .meta({
            description:
              'SOFORT Banking is a real-time bank transfer payment method that buyers use to transfer funds directly to merchants from their bank accounts. [More Details](https://www.klarna.com/sofort/).',
          }),
      )
      .exactOptional(),
    trustly: z
      .intersection(
        TrustlyRequestSchema,
        z
          .any()
          .meta({
            description:
              'Trustly is a payment method that allows customers to shop and pay from their bank account. [More Details](https://www.trustly.net/).',
          }),
      )
      .exactOptional(),
    apple_pay: z
      .intersection(
        ApplePayRequestSchema,
        z
          .any()
          .meta({
            description:
              'ApplePay payment source, allows buyer to pay using ApplePay, both on Web as well as on Native.',
          }),
      )
      .exactOptional(),
    google_pay: z
      .intersection(
        GooglePayRequestSchema,
        z
          .any()
          .meta({
            description: 'Google Pay payment source, allows buyer to pay using Google Pay.',
          }),
      )
      .exactOptional(),
    venmo: z
      .intersection(
        VenmoWalletRequestSchema,
        z
          .any()
          .meta({
            description:
              'Information needed to indicate that Venmo is being used to fund the payment.',
          }),
      )
      .exactOptional(),
    crypto: z
      .intersection(
        CryptoRequestSchema,
        z.any().meta({ description: 'Indicates that Crypto Wallet is the payment source.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The payment source definition.' })
  .meta({ ref: 'payment_source' })

export type PaymentSource = z.infer<typeof PaymentSourceSchema>

export const PaymentMethodSchema = z
  .object({
    payee_preferred: PayeePaymentMethodPreferenceSchema.exactOptional(),
    standard_entry_class_code: z
      .enum(['TEL', 'WEB', 'CCD', 'PPD'])
      .default('WEB')
      .meta({
        description:
          'NACHA (the regulatory body governing the ACH network) requires that API callers (merchants, partners) obtain the consumer’s explicit authorization before initiating a transaction. To stay compliant, you’ll need to make sure that you retain a compliant authorization for each transaction that you originate to the ACH Network using this API. ACH transactions are categorized (using SEC codes) by how you capture authorization from the Receiver (the person whose bank account is being debited or credited). PayPal supports the following SEC codes.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The customer and merchant payment preferences.' })
  .meta({ ref: 'payment_method' })

export type PaymentMethod = z.infer<typeof PaymentMethodSchema>

export const StoredPaymentSourceSchema = z
  .object({
    payment_initiator: PaymentInitiatorSchema,
    payment_type: StoredPaymentSourcePaymentTypeSchema,
    usage: StoredPaymentSourceUsageTypeSchema.exactOptional(),
    previous_network_transaction_reference: NetworkTransactionReferenceSchema.exactOptional(),
  })
  .meta({
    description:
      'Provides additional details to process a payment using a `payment_source` that has been stored or is intended to be stored (also referred to as stored_credential or card-on-file).<br/>Parameter compatibility:<br/><ul><li>`payment_type=ONE_TIME` is compatible only with `payment_initiator=CUSTOMER`.</li><li>`usage=FIRST` is compatible only with `payment_initiator=CUSTOMER`.</li><li>`previous_transaction_reference` or `previous_network_transaction_reference` is compatible only with `payment_initiator=MERCHANT`.</li><li>Only one of the parameters - `previous_transaction_reference` and `previous_network_transaction_reference` - can be present in the request.</li></ul>',
  })
  .meta({ ref: 'stored_payment_source' })

export type StoredPaymentSource = z.infer<typeof StoredPaymentSourceSchema>

export const OrderApplicationContextSchema = z
  .object({
    brand_name: z
      .string()
      .regex(/^[\S\s]*$/)
      .min(1)
      .max(127)
      .meta({
        description:
          'DEPRECATED. The label that overrides the business name in the PayPal account on the PayPal site. The fields in `application_context` are now available in the `experience_context` object under the `payment_source` which supports them (eg. `payment_source.paypal.experience_context.brand_name`). Please specify this field in the `experience_context` object instead of the `application_context` object.',
      })
      .exactOptional(),
    locale: z
      .intersection(
        LanguageSchema,
        z
          .any()
          .meta({
            description:
              'DEPRECATED. The BCP 47-formatted locale of pages that the PayPal payment experience shows. PayPal supports a five-character code. For example, `da-DK`, `he-IL`, `id-ID`, `ja-JP`, `no-NO`, `pt-BR`, `ru-RU`, `sv-SE`, `th-TH`, `zh-CN`, `zh-HK`, or `zh-TW`.  The fields in `application_context` are now available in the `experience_context` object under the `payment_source` which supports them (eg. `payment_source.paypal.experience_context.locale`). Please specify this field in the `experience_context` object instead of the `application_context` object.',
          }),
      )
      .exactOptional(),
    landing_page: z
      .enum(['LOGIN', 'BILLING', 'NO_PREFERENCE'])
      .default('NO_PREFERENCE')
      .meta({
        description:
          'DEPRECATED. DEPRECATED. The type of landing page to show on the PayPal site for customer checkout.  The fields in `application_context` are now available in the `experience_context` object under the `payment_source` which supports them (eg. `payment_source.paypal.experience_context.landing_page`). Please specify this field in the `experience_context` object instead of the `application_context` object. <b>DEPRECATED</b><br><table><tr><th>See</th><th>Since Version</th></tr><tr><td>payment_source.paypal.experience_context.landing_page</td><td>2.9</td></tr></table>',
        deprecated: true,
      })
      .exactOptional(),
    shipping_preference: z
      .enum(['GET_FROM_FILE', 'NO_SHIPPING', 'SET_PROVIDED_ADDRESS'])
      .default('GET_FROM_FILE')
      .meta({
        description:
          'DEPRECATED. DEPRECATED. The shipping preference:<ul><li>Displays the shipping address to the customer.</li><li>Enables the customer to choose an address on the PayPal site.</li><li>Restricts the customer from changing the address during the payment-approval process.</li></ul>.  The fields in `application_context` are now available in the `experience_context` object under the `payment_source` which supports them (eg. `payment_source.paypal.experience_context.shipping_preference`). Please specify this field in the `experience_context` object instead of the `application_context` object. <b>DEPRECATED</b><br><table><tr><th>See</th><th>Since Version</th></tr><tr><td>payment_source.paypal.experience_context.shipping_preference</td><td>2.9</td></tr></table>',
        deprecated: true,
      })
      .exactOptional(),
    user_action: z
      .enum(['CONTINUE', 'PAY_NOW'])
      .default('CONTINUE')
      .meta({
        description:
          'DEPRECATED. Configures a <strong>Continue</strong> or <strong>Pay Now</strong> checkout flow.  The fields in `application_context` are now available in the `experience_context` object under the `payment_source` which supports them (eg. `payment_source.paypal.experience_context.user_action`). Please specify this field in the `experience_context` object instead of the `application_context` object.',
      })
      .exactOptional(),
    payment_method: z
      .intersection(
        PaymentMethodSchema,
        z
          .any()
          .meta({
            description:
              'DEPRECATED. The customer and merchant payment preferences. The fields in `application_context` are now available in the `experience_context` object under the `payment_source` which supports them (eg. `payment_source.paypal.experience_context.payment_method_selected`). Please specify this field in the `experience_context` object instead of the `application_context` object..',
          }),
      )
      .exactOptional(),
    return_url: z
      .url()
      .min(0)
      .max(2147483647)
      .meta({
        description:
          'DEPRECATED. The URL where the customer is redirected after the customer approves the payment. The fields in `application_context` are now available in the `experience_context` object under the `payment_source` which supports them (eg. `payment_source.paypal.experience_context.return_url`). Please specify this field in the `experience_context` object instead of the `application_context` object.',
      })
      .exactOptional(),
    cancel_url: z
      .url()
      .min(0)
      .max(2147483647)
      .meta({
        description:
          'DEPRECATED. The URL where the customer is redirected after the customer cancels the payment. The fields in `application_context` are now available in the `experience_context` object under the `payment_source` which supports them (eg. `payment_source.paypal.experience_context.cancel_url`). Please specify this field in the `experience_context` object instead of the `application_context` object.',
      })
      .exactOptional(),
    stored_payment_source: z
      .intersection(
        StoredPaymentSourceSchema,
        z
          .any()
          .meta({
            description:
              'DEPRECATED. Provides additional details to process a payment using a `payment_source` that has been stored or is intended to be stored (also referred to as stored_credential or card-on-file).<br/>Parameter compatibility:<br/><ul><li>`payment_type=ONE_TIME` is compatible only with `payment_initiator=CUSTOMER`.</li><li>`usage=FIRST` is compatible only with `payment_initiator=CUSTOMER`.</li><li>`previous_transaction_reference` or `previous_network_transaction_reference` is compatible only with `payment_initiator=MERCHANT`.</li><li>Only one of the parameters - `previous_transaction_reference` and `previous_network_transaction_reference` - can be present in the request.</li></ul>.  The fields in `stored_payment_source` are now available in the `stored_credential` object under the `payment_source` which supports them (eg. `payment_source.card.stored_credential.payment_initiator`). Please specify this field in the `payment_source` object instead of the `application_context` object. <b>DEPRECATED</b><br><table><tr><th>See</th><th>Since Version</th></tr><tr><td>payment_source.card.stored_credential</td><td>2.9</td></tr></table>',
            deprecated: true,
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Customizes the payer experience during the approval process for the payment with PayPal.<blockquote><strong>Note:</strong> Partners and Marketplaces might configure <code>brand_name</code> and <code>shipping_preference</code> during partner account setup, which overrides the request values.</blockquote>',
  })
  .meta({ ref: 'order_application_context' })

export type OrderApplicationContext = z.infer<typeof OrderApplicationContextSchema>

export const OrderRequestSchema = z
  .object({
    intent: CheckoutPaymentIntentSchema,
    payer: z
      .intersection(
        PayerSchema,
        z
          .any()
          .meta({
            description:
              'DEPRECATED. The customer is also known as the payer. The Payer object was intended to only be used with the `payment_source.paypal` object. In order to make this design more clear, the details in the `payer` object are now available under `payment_source.paypal`. Please use `payment_source.paypal`. <b>DEPRECATED</b><br><table><tr><th>See</th><th>Since Version</th></tr><tr><td>payment_source.paypal</td><td>2.9</td></tr></table>',
            deprecated: true,
          }),
      )
      .exactOptional(),
    purchase_units: z
      .array(
        z.intersection(
          PurchaseUnitRequestSchema,
          z
            .any()
            .meta({
              description:
                'The purchase unit. Establishes a contract between a payer and the payee.',
            }),
        ),
      )
      .min(1)
      .max(10)
      .meta({
        description:
          'An array of purchase units. Each purchase unit establishes a contract between a payer and the payee. Each purchase unit represents either a full or partial order that the payer intends to purchase from the payee.',
      }),
    payment_source: PaymentSourceSchema.exactOptional(),
    application_context: z
      .intersection(
        OrderApplicationContextSchema,
        z
          .any()
          .meta({
            description:
              'Customize the payer experience during the approval process for the payment with PayPal.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The order request details.' })
  .meta({ ref: 'order_request' })

export type OrderRequest = z.infer<typeof OrderRequestSchema>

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
  .meta({ ref: 'link_schema' })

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
  .meta({ ref: 'link_description' })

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
  .meta({ ref: 'error_details' })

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
  .meta({ ref: 'error' })

export type Error = z.infer<typeof ErrorSchema>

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
  .meta({ ref: 'activity_timestamps' })

export type ActivityTimestamps = z.infer<typeof ActivityTimestampsSchema>

export const LiabilityShiftSchema = z
  .enum(['NO', 'POSSIBLE', 'UNKNOWN'])
  .meta({ description: "Liability shift indicator. The outcome of the issuer's authentication." })
  .meta({ ref: 'liability_shift' })

export type LiabilityShift = z.infer<typeof LiabilityShiftSchema>

export const ThreeDSecureAuthenticationResponseSchema = z
  .object({
    authentication_status: z
      .intersection(
        ParesStatusSchema,
        z.any().meta({ description: "The outcome of the issuer's authentication." }),
      )
      .exactOptional(),
    enrollment_status: z
      .intersection(
        EnrolledSchema,
        z.any().meta({ description: 'Status of authentication eligibility.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Results of 3D Secure Authentication.' })
  .meta({ ref: 'three_d_secure_authentication_response' })

export type ThreeDSecureAuthenticationResponse = z.infer<
  typeof ThreeDSecureAuthenticationResponseSchema
>

export const AuthenticationResponseSchema = z
  .object({
    liability_shift: LiabilityShiftSchema.exactOptional(),
    three_d_secure: ThreeDSecureAuthenticationResponseSchema.exactOptional(),
  })
  .meta({ description: 'Results of Authentication such as 3D Secure.' })
  .meta({ ref: 'authentication_response' })

export type AuthenticationResponse = z.infer<typeof AuthenticationResponseSchema>

export const VaultResponseSchema = z
  .object({
    id: z
      .string()
      .regex(/^[\S\s]*$/)
      .min(1)
      .max(255)
      .meta({ description: 'The PayPal-generated ID for the saved payment source.' })
      .exactOptional(),
    status: z
      .enum(['VAULTED', 'CREATED', 'APPROVED'])
      .meta({ description: 'The vault status.' })
      .exactOptional(),
    customer: z
      .intersection(
        CustomerSchema,
        z.any().refine((val) => !z.union([z.any(), z.any()]).safeParse(val).success),
      )
      .exactOptional(),
    links: z
      .array(
        z.intersection(
          LinkDescriptionSchema,
          z
            .any()
            .meta({
              description:
                'A request-related [HATEOAS link](/docs/api/reference/api-responses/#hateoas-links).',
            }),
        ),
      )
      .min(1)
      .max(10)
      .meta({ description: 'An array of request-related HATEOAS links.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'The details about a saved payment source.' })
  .meta({ ref: 'vault_response' })

export type VaultResponse = z.infer<typeof VaultResponseSchema>

export const CardVaultResponseSchema = z
  .intersection(
    z.intersection(VaultResponseSchema, z.any()),
    z.object({ customer: CardCustomerSchema.exactOptional() }),
  )
  .meta({ description: 'The details about a saved Card payment source.' })
  .meta({ ref: 'card_vault_response' })

export type CardVaultResponse = z.infer<typeof CardVaultResponseSchema>

export const CardAttributesResponseSchema = z
  .object({ vault: CardVaultResponseSchema.exactOptional() })
  .meta({ description: 'Additional attributes associated with the use of this card.' })
  .meta({ ref: 'card_attributes_response' })

export type CardAttributesResponse = z.infer<typeof CardAttributesResponseSchema>

export const CardFromRequestSchema = z
  .object({
    expiry: z
      .intersection(
        DateYearMonthSchema,
        z
          .any()
          .meta({
            description:
              'The card expiration year and month, in [Internet date format](https://tools.ietf.org/html/rfc3339#section-5.6).',
          }),
      )
      .exactOptional(),
    last_digits: z
      .string()
      .regex(/^.*[0-9]{2,}.*$/)
      .min(2)
      .max(4)
      .meta({ description: 'The last digits of the payment card.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Representation of card details as received in the request.' })
  .meta({ ref: 'card_from_request' })

export type CardFromRequest = z.infer<typeof CardFromRequestSchema>

export const BinDetailsSchema = z
  .object({
    bin: z
      .string()
      .regex(/^[0-9]+$/)
      .min(1)
      .max(25)
      .meta({
        description:
          'The Bank Identification Number (BIN) signifies the number that is being used to identify the granular level details (except the PII information) of the card.',
      })
      .exactOptional(),
    issuing_bank: z
      .string()
      .regex(/^[\S\s]*$/)
      .min(1)
      .max(64)
      .meta({ description: 'The issuer of the card instrument.' })
      .exactOptional(),
    bin_country_code: z
      .intersection(
        CountryCode2Schema,
        z
          .any()
          .meta({
            description:
              'The [two-character ISO-3166-1 country code](/docs/integration/direct/rest/country-codes/) of the bank.',
          }),
      )
      .exactOptional(),
    products: z
      .array(
        z
          .string()
          .regex(/^[\S\s]*$/)
          .min(1)
          .max(255)
          .meta({ description: 'This value provides the category of the BIN.' }),
      )
      .min(1)
      .max(256)
      .meta({
        description:
          'The type of card product assigned to the BIN by the issuer. These values are defined by the issuer and may change over time. Some examples include: PREPAID_GIFT, CONSUMER, CORPORATE.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Bank Identification Number (BIN) details used to fund a payment.' })
  .meta({ ref: 'bin_details' })

export type BinDetails = z.infer<typeof BinDetailsSchema>

export const CardResponseSchema = z
  .object({
    name: z
      .string()
      .regex(/^[\S\s]*$/)
      .min(2)
      .max(300)
      .meta({ description: "The card holder's name as it appears on the card." })
      .exactOptional(),
    last_digits: z
      .string()
      .regex(/^.*[0-9]{2,}.*$/)
      .min(0)
      .max(2147483647)
      .meta({ description: 'The last digits of the payment card.', readOnly: true })
      .exactOptional(),
    brand: z
      .intersection(
        CardBrandSchema,
        z
          .any()
          .meta({
            description: 'The card brand or network. Typically used in the response.',
            readOnly: true,
          }),
      )
      .exactOptional(),
    available_networks: z
      .array(z.intersection(CardBrandSchema, z.any()))
      .min(1)
      .max(256)
      .meta({
        description: 'Array of brands or networks associated with the card.',
        readOnly: true,
      })
      .exactOptional(),
    type: z
      .intersection(CardTypeSchema, z.any().meta({ description: 'The payment card type.' }))
      .exactOptional(),
    authentication_result: AuthenticationResponseSchema.exactOptional(),
    attributes: CardAttributesResponseSchema.exactOptional(),
    from_request: CardFromRequestSchema.exactOptional(),
    expiry: z
      .intersection(
        DateYearMonthSchema,
        z
          .any()
          .meta({
            description:
              'The card expiration year and month, in [Internet date format](https://tools.ietf.org/html/rfc3339#section-5.6).',
          }),
      )
      .exactOptional(),
    bin_details: z
      .intersection(
        BinDetailsSchema,
        z
          .any()
          .meta({
            description: 'Bank Identification Number (BIN) details used to fund a payment.',
          }),
      )
      .exactOptional(),
    stored_credential: CardStoredCredentialSchema.exactOptional(),
  })
  .meta({
    description: 'The payment card to use to fund a payment. Card can be a credit or debit card.',
  })
  .meta({ ref: 'card_response' })

export type CardResponse = z.infer<typeof CardResponseSchema>

export const Phone3Schema = z
  .object({
    national_number: z
      .string()
      .regex(/^[0-9]{1,14}?$/)
      .min(1)
      .max(14)
      .meta({
        description:
          'The national number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). The combined length of the country calling code (CC) and the national number must not be greater than 15 digits. The national number consists of a national destination code (NDC) and subscriber number (SN).',
      }),
  })
  .meta({
    description:
      'The phone number in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en).',
  })
  .meta({ ref: 'phone-3' })

export type Phone3 = z.infer<typeof Phone3Schema>

export const PaypalWalletVaultResponseSchema = z
  .intersection(
    z.intersection(VaultResponseSchema, z.any()),
    z.object({ customer: PaypalWalletCustomerSchema.exactOptional() }),
  )
  .meta({ description: 'The details about a saved PayPal Wallet payment source.' })
  .meta({ ref: 'paypal_wallet_vault_response' })

export type PaypalWalletVaultResponse = z.infer<typeof PaypalWalletVaultResponseSchema>

export const CobrandedCardSchema = z
  .object({
    labels: z
      .array(
        z
          .string()
          .regex(/^[\S\s]*$/)
          .min(1)
          .max(256)
          .meta({ description: 'Label for the cobranded card.' }),
      )
      .min(1)
      .max(25)
      .meta({ description: 'Array of labels for the cobranded card.' })
      .exactOptional(),
    payee: z
      .intersection(
        PayeeBaseSchema,
        z.any().meta({ description: 'Merchant associated with the purchase.' }),
      )
      .exactOptional(),
    amount: z
      .intersection(
        MoneySchema,
        z.any().meta({ description: 'Amount that was charged to the cobranded card.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Details about the merchant cobranded card used for order purchase.' })
  .meta({ ref: 'cobranded_card' })

export type CobrandedCard = z.infer<typeof CobrandedCardSchema>

export const PaypalWalletAttributesResponseSchema = z
  .object({
    vault: PaypalWalletVaultResponseSchema.exactOptional(),
    cobranded_cards: z
      .array(z.intersection(CobrandedCardSchema, z.any()))
      .min(0)
      .max(25)
      .meta({
        description:
          'An array of merchant cobranded cards used by buyer to complete an order. This array will be present if a merchant has onboarded their cobranded card with PayPal and provided corresponding label(s).',
      })
      .exactOptional(),
  })
  .meta({ description: 'Additional attributes associated with the use of a PayPal Wallet.' })
  .meta({ ref: 'paypal_wallet_attributes_response' })

export type PaypalWalletAttributesResponse = z.infer<typeof PaypalWalletAttributesResponseSchema>

export const PaypalWalletResponseSchema = z
  .object({
    email_address: z
      .intersection(
        EmailSchema,
        z.any().meta({ description: 'The email address of the PayPal account holder.' }),
      )
      .exactOptional(),
    account_id: z
      .intersection(
        AccountId2Schema,
        z
          .any()
          .meta({
            description: 'The PayPal-assigned ID for the PayPal account holder.',
            readOnly: true,
          }),
      )
      .exactOptional(),
    account_status: z
      .enum(['VERIFIED', 'UNVERIFIED'])
      .meta({
        description:
          'The account status indicates whether the buyer has verified the financial details associated with their PayPal account.',
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .intersection(
        NameSchema,
        z
          .any()
          .refine(
            (val) => !z.union([z.any(), z.any(), z.any(), z.any(), z.any()]).safeParse(val).success,
          )
          .meta({
            description:
              'The name of the PayPal account holder. Supports only the `given_name` and `surname` properties.',
          }),
      )
      .exactOptional(),
    phone_type: PhoneTypeSchema.exactOptional(),
    phone_number: z
      .intersection(
        Phone3Schema,
        z
          .any()
          .meta({
            description:
              'The phone number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). Available only when you enable the **Contact Telephone Number** option in the <a href="https://www.paypal.com/cgi-bin/customerprofileweb?cmd=_profile-website-payments">**Profile & Settings**</a> for the merchant\'s PayPal account. Supports only the `national_number` property.',
          }),
      )
      .exactOptional(),
    birth_date: z
      .intersection(
        DateNoTimeSchema,
        z
          .any()
          .meta({
            description: 'The birth date of the PayPal account holder in `YYYY-MM-DD` format.',
          }),
      )
      .exactOptional(),
    business_name: z
      .string()
      .regex(/^.*$/)
      .min(0)
      .max(300)
      .meta({
        description:
          'The business name of the PayPal account holder (populated for business accounts only)',
      })
      .exactOptional(),
    tax_info: z
      .intersection(
        TaxInfoSchema,
        z
          .any()
          .meta({
            description:
              "The tax information of the PayPal account holder. Required only for Brazilian PayPal account holder's. Both `tax_id` and `tax_id_type` are required.",
          }),
      )
      .exactOptional(),
    address: z
      .intersection(
        AddressPortableSchema,
        z
          .any()
          .refine((val) => !z.union([z.any(), z.any(), z.any(), z.any()]).safeParse(val).success)
          .meta({
            description:
              'The address of the PayPal account holder. Supports only the `address_line_1`, `address_line_2`, `admin_area_1`, `admin_area_2`, `postal_code`, and `country_code` properties. Also referred to as the billing address of the customer.',
          }),
      )
      .exactOptional(),
    attributes: PaypalWalletAttributesResponseSchema.exactOptional(),
    stored_credential: PaypalWalletStoredCredentialSchema.exactOptional(),
    experience_status: z
      .enum(['NOT_STARTED', 'IN_PROGRESS', 'CANCELED', 'APPROVED'])
      .meta({
        description:
          "This field indicates the status of PayPal's Checkout experience throughout the order lifecycle. The values reflect the current stage of the checkout process.",
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'The PayPal Wallet response.' })
  .meta({ ref: 'paypal_wallet_response' })

export type PaypalWalletResponse = z.infer<typeof PaypalWalletResponseSchema>

export const ApplePayCardResponseSchema = z
  .intersection(
    z.intersection(
      CardResponseSchema,
      z.any().refine((val) => !z.union([z.any(), z.any(), z.any()]).safeParse(val).success),
    ),
    z.object({
      name: z
        .string()
        .regex(/^[\S\s]*$/)
        .min(0)
        .max(300)
        .meta({ description: "The card holder's name as it appears on the card." })
        .exactOptional(),
      billing_address: z
        .intersection(
          AddressPortableSchema,
          z
            .any()
            .refine((val) => !z.union([z.any(), z.any(), z.any(), z.any()]).safeParse(val).success)
            .meta({
              description:
                'The billing address for this card. Supports only the `address_line_1`, `address_line_2`, `admin_area_1`, `admin_area_2`, `postal_code`, and `country_code` properties.',
            }),
        )
        .exactOptional(),
      country_code: z
        .intersection(
          CountryCode2Schema,
          z.any().meta({ description: 'The country where the card is issued.' }),
        )
        .exactOptional(),
    }),
  )
  .meta({ description: 'The Card from Apple Pay Wallet used to fund the payment.' })
  .meta({ ref: 'apple_pay_card_response' })

export type ApplePayCardResponse = z.infer<typeof ApplePayCardResponseSchema>

export const IbanLastCharsSchema = z
  .string()
  .regex(/^.*[a-zA-Z0-9]{4}.*$/)
  .min(4)
  .max(34)
  .meta({ description: 'The last characters of the IBAN used to pay.' })
  .meta({ ref: 'iban_last_chars' })

export type IbanLastChars = z.infer<typeof IbanLastCharsSchema>

export const BancontactSchema = z
  .object({
    name: z
      .intersection(
        FullNameSchema,
        z
          .any()
          .meta({
            description: 'The name of the account holder associated with this payment method.',
          }),
      )
      .exactOptional(),
    country_code: z
      .intersection(
        CountryCode2Schema,
        z.any().meta({ description: 'The two-character ISO 3166-1 country code.' }),
      )
      .exactOptional(),
    bic: z
      .intersection(BicSchema, z.any().meta({ description: 'The bank identification code (BIC).' }))
      .exactOptional(),
    iban_last_chars: IbanLastCharsSchema.exactOptional(),
    card_last_digits: z
      .string()
      .regex(/^[0-9]{4}$/)
      .length(4)
      .meta({ description: 'The last digits of the card used to fund the Bancontact payment.' })
      .exactOptional(),
  })
  .meta({ description: 'Information used to pay Bancontact.' })
  .meta({ ref: 'bancontact' })

export type Bancontact = z.infer<typeof BancontactSchema>

export const BlikOneClickResponseSchema = z
  .object({
    consumer_reference: z
      .string()
      .regex(/^[ -~]{3,64}$/)
      .min(3)
      .max(64)
      .meta({
        description:
          'The merchant generated, unique reference serving as a primary identifier for accounts connected between Blik and a merchant.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Information used to pay using BLIK one-click flow.' })
  .meta({ ref: 'blik_one_click_response' })

export type BlikOneClickResponse = z.infer<typeof BlikOneClickResponseSchema>

export const BlikSchema = z
  .object({
    name: z
      .intersection(
        FullNameSchema,
        z
          .any()
          .meta({
            description: 'The name of the account holder associated with this payment method.',
          }),
      )
      .exactOptional(),
    country_code: z
      .intersection(
        CountryCode2Schema,
        z.any().meta({ description: 'The two-character ISO 3166-1 country code.' }),
      )
      .exactOptional(),
    email: z
      .intersection(
        EmailAddressSchema,
        z
          .any()
          .meta({
            description:
              'The email address of the account holder associated with this payment method.',
          }),
      )
      .exactOptional(),
    one_click: z
      .intersection(
        BlikOneClickResponseSchema,
        z.any().meta({ description: 'The one-click integration flow object.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information used to pay using BLIK.' })
  .meta({ ref: 'blik' })

export type Blik = z.infer<typeof BlikSchema>

export const EpsSchema = z
  .object({
    name: z
      .intersection(
        FullNameSchema,
        z
          .any()
          .meta({
            description: 'The name of the account holder associated with this payment method.',
          }),
      )
      .exactOptional(),
    country_code: z
      .intersection(
        CountryCode2Schema,
        z.any().meta({ description: 'The two-character ISO 3166-1 country code.' }),
      )
      .exactOptional(),
    bic: z
      .intersection(BicSchema, z.any().meta({ description: 'The bank identification code (BIC).' }))
      .exactOptional(),
  })
  .meta({ description: 'Information used to pay using eps.' })
  .meta({ ref: 'eps' })

export type Eps = z.infer<typeof EpsSchema>

export const GiropaySchema = z
  .object({
    name: z
      .intersection(
        FullNameSchema,
        z
          .any()
          .meta({
            description: 'The name of the account holder associated with this payment method.',
          }),
      )
      .exactOptional(),
    country_code: z
      .intersection(
        CountryCode2Schema,
        z.any().meta({ description: 'The two-character ISO 3166-1 country code.' }),
      )
      .exactOptional(),
    bic: z
      .intersection(BicSchema, z.any().meta({ description: 'The bank identification code (BIC).' }))
      .exactOptional(),
  })
  .meta({ description: 'Information needed to pay using giropay.' })
  .meta({ ref: 'giropay' })

export type Giropay = z.infer<typeof GiropaySchema>

export const IdealSchema = z
  .object({
    name: z
      .intersection(
        FullNameSchema,
        z
          .any()
          .meta({
            description: 'The name of the account holder associated with this payment method.',
          }),
      )
      .exactOptional(),
    country_code: z
      .intersection(
        CountryCode2Schema,
        z.any().meta({ description: 'The two-character ISO 3166-1 country code.' }),
      )
      .exactOptional(),
    bic: z
      .intersection(BicSchema, z.any().meta({ description: 'The bank identification code (BIC).' }))
      .exactOptional(),
    iban_last_chars: IbanLastCharsSchema.exactOptional(),
  })
  .meta({ description: 'Information used to pay using iDEAL.' })
  .meta({ ref: 'ideal' })

export type Ideal = z.infer<typeof IdealSchema>

export const MybankSchema = z
  .object({
    name: z
      .intersection(
        FullNameSchema,
        z
          .any()
          .meta({
            description: 'The name of the account holder associated with this payment method.',
          }),
      )
      .exactOptional(),
    country_code: z
      .intersection(
        CountryCode2Schema,
        z.any().meta({ description: 'The two-character ISO 3166-1 country code.' }),
      )
      .exactOptional(),
    bic: z
      .intersection(BicSchema, z.any().meta({ description: 'The bank identification code (BIC).' }))
      .exactOptional(),
    iban_last_chars: IbanLastCharsSchema.exactOptional(),
  })
  .meta({ description: 'Information used to pay using MyBank.' })
  .meta({ ref: 'mybank' })

export type Mybank = z.infer<typeof MybankSchema>

export const P24Schema = z
  .object({
    name: z
      .intersection(
        FullNameSchema,
        z
          .any()
          .meta({
            description: 'The name of the account holder associated with this payment method.',
          }),
      )
      .exactOptional(),
    email: z
      .intersection(
        EmailAddressSchema,
        z
          .any()
          .meta({
            description:
              'The email address of the account holder associated with this payment method.',
          }),
      )
      .exactOptional(),
    country_code: z
      .intersection(
        CountryCode2Schema,
        z.any().meta({ description: 'The two-character ISO 3166-1 country code.' }),
      )
      .exactOptional(),
    payment_descriptor: z
      .string()
      .regex(/^[\S\s]*$/)
      .min(1)
      .max(2000)
      .meta({ description: 'P24 generated payment description.' })
      .exactOptional(),
    method_id: z
      .string()
      .regex(/^[\S\s]*$/)
      .min(1)
      .max(300)
      .meta({
        description: 'Numeric identifier of the payment scheme or bank used for the payment.',
      })
      .exactOptional(),
    method_description: z
      .string()
      .regex(/^[\S\s]*$/)
      .min(1)
      .max(2000)
      .meta({ description: 'Friendly name of the payment scheme or bank used for the payment.' })
      .exactOptional(),
  })
  .meta({ description: 'Information used to pay using P24(Przelewy24).' })
  .meta({ ref: 'p24' })

export type P24 = z.infer<typeof P24Schema>

export const SofortSchema = z
  .object({
    name: z
      .intersection(
        FullNameSchema,
        z
          .any()
          .meta({
            description: 'The name of the account holder associated with this payment method.',
          }),
      )
      .exactOptional(),
    country_code: z
      .intersection(
        CountryCode2Schema,
        z.any().meta({ description: 'The two-character ISO 3166-1 country code.' }),
      )
      .exactOptional(),
    bic: z
      .intersection(BicSchema, z.any().meta({ description: 'The bank identification code (BIC).' }))
      .exactOptional(),
    iban_last_chars: IbanLastCharsSchema.exactOptional(),
  })
  .meta({ description: 'Information used to pay using Sofort.' })
  .meta({ ref: 'sofort' })

export type Sofort = z.infer<typeof SofortSchema>

export const TrustlySchema = z
  .object({
    name: z
      .intersection(
        FullNameSchema,
        z
          .any()
          .meta({
            description: 'The name of the account holder associated with this payment method.',
          }),
      )
      .exactOptional(),
    country_code: z
      .intersection(
        CountryCode2Schema,
        z.any().meta({ description: 'The two-character ISO 3166-1 country code.' }),
      )
      .exactOptional(),
    email: z
      .intersection(
        EmailAddressSchema,
        z
          .any()
          .meta({
            description:
              'The email address of the account holder associated with this payment method.',
          }),
      )
      .exactOptional(),
    bic: z
      .intersection(BicSchema, z.any().meta({ description: 'The bank identification code (BIC).' }))
      .exactOptional(),
    iban_last_chars: IbanLastCharsSchema.exactOptional(),
  })
  .meta({ description: 'Information needed to pay using Trustly.' })
  .meta({ ref: 'trustly' })

export type Trustly = z.infer<typeof TrustlySchema>

export const ApplePayAttributesResponseSchema = z
  .object({ vault: VaultResponseSchema.exactOptional() })
  .meta({ description: 'Additional attributes associated with the use of Apple Pay.' })
  .meta({ ref: 'apple_pay_attributes_response' })

export type ApplePayAttributesResponse = z.infer<typeof ApplePayAttributesResponseSchema>

export const ApplePaySchema = z
  .object({
    id: z
      .string()
      .regex(/^.*$/)
      .min(1)
      .max(250)
      .meta({
        description:
          'ApplePay transaction identifier, this will be the unique identifier for this transaction provided by Apple. The pattern is defined by an external party and supports Unicode.',
      })
      .exactOptional(),
    token: z
      .string()
      .regex(/^.*$/)
      .min(1)
      .max(10000)
      .meta({
        description:
          'Encrypted ApplePay token, containing card information. This token would be base64encoded. The pattern is defined by an external party and supports Unicode.',
      })
      .exactOptional(),
    name: z
      .intersection(FullNameSchema, z.any().meta({ description: 'Name on the wallet.' }))
      .exactOptional(),
    email_address: z
      .intersection(
        EmailAddressSchema,
        z
          .any()
          .meta({
            description:
              'The email address of the account holder associated with this payment method.',
          }),
      )
      .exactOptional(),
    phone_number: z
      .intersection(
        PhoneSchema,
        z
          .any()
          .refine((val) => !z.union([z.any(), z.any()]).safeParse(val).success)
          .meta({
            description:
              'The phone number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). Supports only the `national_number` property.',
          }),
      )
      .exactOptional(),
    card: z
      .intersection(
        ApplePayCardResponseSchema,
        z.any().meta({ description: 'The payment card information.' }),
      )
      .exactOptional(),
    attributes: z
      .intersection(
        ApplePayAttributesResponseSchema,
        z.any().meta({ description: 'Additional attributes associated with apple pay.' }),
      )
      .exactOptional(),
    stored_credential: CardStoredCredentialSchema.exactOptional(),
  })
  .meta({ description: 'Information needed to pay using ApplePay.' })
  .meta({ ref: 'apple_pay' })

export type ApplePay = z.infer<typeof ApplePaySchema>

export const GooglePayCardResponseSchema = z
  .object({
    name: z
      .string()
      .regex(/^.{1,300}$/)
      .min(1)
      .max(300)
      .meta({ description: "The card holder's name as it appears on the card." })
      .exactOptional(),
    last_digits: z
      .string()
      .regex(/^[0-9]{2,4}$/)
      .min(2)
      .max(4)
      .meta({ description: 'The last digits of the payment card.', readOnly: true })
      .exactOptional(),
    type: z
      .intersection(CardTypeSchema, z.any().meta({ description: 'The payment card type.' }))
      .exactOptional(),
    brand: z
      .intersection(
        CardBrandSchema,
        z.any().meta({ description: 'The card brand or network. Typically used in the response.' }),
      )
      .exactOptional(),
    billing_address: z
      .intersection(
        AddressPortableSchema,
        z
          .any()
          .refine((val) => !z.union([z.any(), z.any(), z.any(), z.any()]).safeParse(val).success)
          .meta({
            description:
              'The billing address for this card. Supports only the `address_line_1`, `address_line_2`, `admin_area_1`, `admin_area_2`, `postal_code`, and `country_code` properties.',
          }),
      )
      .exactOptional(),
    authentication_result: AuthenticationResponseSchema.exactOptional(),
  })
  .meta({
    description:
      'The payment card to use to fund a Google Pay payment response. Can be a credit or debit card.',
  })
  .meta({ ref: 'google_pay_card_response' })

export type GooglePayCardResponse = z.infer<typeof GooglePayCardResponseSchema>

export const GooglePaySchema = z
  .object({
    name: z
      .intersection(
        FullNameSchema,
        z.any().meta({ description: 'Name on the account holder associated with Google Pay.' }),
      )
      .exactOptional(),
    email_address: z
      .intersection(
        EmailAddressSchema,
        z
          .any()
          .meta({
            description: 'The email address of the account holder associated with Google Pay.',
          }),
      )
      .exactOptional(),
    phone_number: z
      .intersection(
        PhoneWithNationalRequiredAndCountryCodeSchema,
        z
          .any()
          .meta({
            description:
              'The phone number of account holder, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). Supports only the `national_number` property.',
          }),
      )
      .exactOptional(),
    card: z
      .intersection(
        GooglePayCardResponseSchema,
        z.any().meta({ description: 'The Card from Google Pay Wallet used to fund the payment.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Google Pay Wallet payment data.' })
  .meta({ ref: 'google_pay' })

export type GooglePay = z.infer<typeof GooglePaySchema>

export const VenmoVaultResponseSchema = z
  .intersection(
    z.intersection(VaultResponseSchema, z.any()),
    z.object({ customer: VenmoWalletCustomerSchema.exactOptional() }),
  )
  .meta({ description: 'The details about a saved venmo payment source.' })
  .meta({ ref: 'venmo_vault_response' })

export type VenmoVaultResponse = z.infer<typeof VenmoVaultResponseSchema>

export const VenmoWalletAttributesResponseSchema = z
  .object({ vault: VenmoVaultResponseSchema.exactOptional() })
  .meta({ description: 'Additional attributes associated with the use of a Venmo Wallet.' })
  .meta({ ref: 'venmo_wallet_attributes_response' })

export type VenmoWalletAttributesResponse = z.infer<typeof VenmoWalletAttributesResponseSchema>

export const VenmoWalletResponseSchema = z
  .object({
    email_address: z
      .intersection(EmailSchema, z.any().meta({ description: 'The email address of the payer.' }))
      .exactOptional(),
    account_id: z
      .intersection(
        AccountId2Schema,
        z
          .any()
          .meta({
            description: "This is an immutable system-generated id for a user's Venmo account.",
            readOnly: true,
          }),
      )
      .exactOptional(),
    user_name: z
      .string()
      .regex(/^[-a-zA-Z0-9_]*$/)
      .min(1)
      .max(50)
      .meta({ description: 'The Venmo user name chosen by the user, also know as a Venmo handle.' })
      .exactOptional(),
    name: z
      .intersection(
        NameSchema,
        z
          .any()
          .refine(
            (val) => !z.union([z.any(), z.any(), z.any(), z.any(), z.any()]).safeParse(val).success,
          )
          .meta({
            description:
              'The name associated with the Venmo account. Supports only the `given_name` and `surname` properties.',
          }),
      )
      .exactOptional(),
    phone_number: z
      .intersection(
        Phone3Schema,
        z
          .any()
          .meta({
            description:
              'The phone number associated with the Venmo account, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). Supports only the `national_number` property.',
          }),
      )
      .exactOptional(),
    address: z
      .intersection(
        AddressPortableSchema,
        z
          .any()
          .refine((val) => !z.union([z.any(), z.any(), z.any(), z.any()]).safeParse(val).success)
          .meta({
            description:
              'The address of the payer. Supports only the `address_line_1`, `address_line_2`, `admin_area_1`, `admin_area_2`, `postal_code`, and `country_code` properties. Also referred to as the billing address of the customer.',
          }),
      )
      .exactOptional(),
    return_flow: z
      .enum(['AUTO', 'MANUAL'])
      .default('AUTO')
      .meta({
        description:
          'Merchant preference on how the buyer can navigate back to merchant website post approving the transaction on the Venmo App.',
        readOnly: true,
      })
      .exactOptional(),
    attributes: VenmoWalletAttributesResponseSchema.exactOptional(),
  })
  .meta({ description: 'Venmo wallet response.' })
  .meta({ ref: 'venmo_wallet_response' })

export type VenmoWalletResponse = z.infer<typeof VenmoWalletResponseSchema>

export const CryptoSchema = z
  .object({
    country_code: z
      .intersection(
        CountryCodeSchema,
        z.any().meta({ description: 'The two-character ISO 3166-1 purchase country code.' }),
      )
      .exactOptional(),
    name: z
      .intersection(
        CryptoAccountHolderNameSchema,
        z
          .any()
          .meta({ description: 'The name of the account holder associated with Crypto wallet.' }),
      )
      .exactOptional(),
    experience_context: z
      .intersection(
        ExperienceContextBaseSchema,
        z
          .any()
          .refine((val) => !z.union([z.any(), z.any()]).safeParse(val).success)
          .meta({
            description:
              'Customizes the payer experience during the approval process for the payment.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Pay With Crypto details response object.' })
  .meta({ ref: 'crypto' })

export type Crypto = z.infer<typeof CryptoSchema>

export const PaymentSourceResponseSchema = z
  .object({
    card: CardResponseSchema.exactOptional(),
    paypal: PaypalWalletResponseSchema.exactOptional(),
    bancontact: BancontactSchema.exactOptional(),
    blik: BlikSchema.exactOptional(),
    eps: EpsSchema.exactOptional(),
    giropay: GiropaySchema.exactOptional(),
    ideal: IdealSchema.exactOptional(),
    mybank: MybankSchema.exactOptional(),
    p24: P24Schema.exactOptional(),
    sofort: SofortSchema.exactOptional(),
    trustly: TrustlySchema.exactOptional(),
    apple_pay: ApplePaySchema.exactOptional(),
    google_pay: GooglePaySchema.exactOptional(),
    venmo: VenmoWalletResponseSchema.exactOptional(),
    crypto: CryptoSchema.exactOptional(),
  })
  .meta({ description: 'The payment source used to fund the payment.' })
  .meta({ ref: 'payment_source_response' })

export type PaymentSourceResponse = z.infer<typeof PaymentSourceResponseSchema>

export const ItemSchema = z
  .object({
    name: z
      .string()
      .regex(/^[\S\s]*$/)
      .min(1)
      .max(127)
      .meta({ description: 'The item name or title.' }),
    unit_amount: z.intersection(
      MoneySchema,
      z
        .any()
        .meta({
          description:
            'The item price or rate per unit. If you specify <code>unit_amount</code>, <code>purchase_units[].amount.breakdown.item_total</code> is required. Must equal <code>unit_amount * quantity</code> for all items. <code>unit_amount.value</code> can not be a negative number.',
        }),
    ),
    tax: z
      .intersection(
        MoneySchema,
        z
          .any()
          .meta({
            description:
              'The item tax for each unit. If <code>tax</code> is specified, <code>purchase_units[].amount.breakdown.tax_total</code> is required. Must equal <code>tax * quantity</code> for all items. <code>tax.value</code> can not be a negative number.',
          }),
      )
      .exactOptional(),
    quantity: z
      .string()
      .regex(/^[1-9][0-9]{0,9}$/)
      .min(0)
      .max(10)
      .meta({ description: 'The item quantity. Must be a whole number.' }),
    description: z
      .string()
      .regex(/^[\S\s]*$/)
      .min(0)
      .max(2048)
      .meta({ description: 'The detailed item description.' })
      .exactOptional(),
    sku: z
      .string()
      .regex(/^[\S\s]*$/)
      .min(0)
      .max(127)
      .meta({ description: 'The stock keeping unit (SKU) for the item.' })
      .exactOptional(),
    url: z
      .url()
      .min(1)
      .max(2048)
      .meta({
        description:
          'The URL to the item being purchased. Visible to buyer and used in buyer experiences.',
      })
      .exactOptional(),
    category: z
      .enum(['DIGITAL_GOODS', 'PHYSICAL_GOODS', 'DONATION'])
      .meta({ description: 'The item category type.' })
      .exactOptional(),
    image_url: z
      .url()
      .min(1)
      .max(2048)
      .meta({
        description:
          "The URL of the item's image. File type and size restrictions apply. An image that violates these restrictions will not be honored.",
      })
      .exactOptional(),
    upc: z
      .intersection(
        UniversalProductCodeSchema,
        z.any().meta({ description: 'The Universal Product Code of the item.' }),
      )
      .exactOptional(),
    billing_plan: OrderBillingPlanSchema.exactOptional(),
  })
  .meta({ description: 'The details for the items to be purchased.' })
  .meta({ ref: 'item' })

export type Item = z.infer<typeof ItemSchema>

export const TrackerStatusSchema = z
  .enum(['CANCELLED', 'SHIPPED'])
  .meta({ description: 'The status of the item shipment.' })
  .meta({ ref: 'tracker_status' })

export type TrackerStatus = z.infer<typeof TrackerStatusSchema>

export const TrackerItemSchema = z
  .object({
    name: z
      .string()
      .regex(/^[\S\s]*$/)
      .min(1)
      .max(127)
      .meta({ description: 'The item name or title.' })
      .exactOptional(),
    quantity: z
      .string()
      .regex(/^[1-9][0-9]{0,9}$/)
      .min(1)
      .max(10)
      .meta({ description: 'The item quantity. Must be a whole number.' })
      .exactOptional(),
    sku: z
      .string()
      .regex(/^[\S\s]*$/)
      .min(1)
      .max(127)
      .meta({
        description:
          'The stock keeping unit (SKU) for the item. This can contain unicode characters.',
      })
      .exactOptional(),
    url: z
      .url()
      .min(1)
      .max(2048)
      .meta({
        description:
          'The URL to the item being purchased. Visible to buyer and used in buyer experiences.',
      })
      .exactOptional(),
    image_url: z
      .url()
      .min(1)
      .max(2048)
      .meta({
        description:
          "The URL of the item's image. File type and size restrictions apply. An image that violates these restrictions will not be honored.",
      })
      .exactOptional(),
    upc: z
      .intersection(
        UniversalProductCodeSchema,
        z.any().meta({ description: 'The Universal Product Code of the item.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The details of the items in the shipment.' })
  .meta({ ref: 'tracker_item' })

export type TrackerItem = z.infer<typeof TrackerItemSchema>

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
  .meta({ ref: 'link_schema-2' })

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
  .meta({ ref: 'link_description-2' })

export type LinkDescription2 = z.infer<typeof LinkDescription2Schema>

export const TrackerSchema = z
  .intersection(
    z.object({
      id: z
        .string()
        .regex(/^[\S\s]*$/)
        .min(0)
        .max(2147483647)
        .meta({ description: 'The tracker id.', readOnly: true })
        .exactOptional(),
      status: TrackerStatusSchema.exactOptional(),
      items: z
        .array(
          z.intersection(TrackerItemSchema, z.any().meta({ description: 'Items in a shipment.' })),
        )
        .min(0)
        .max(32767)
        .meta({ description: 'An array of details of items in the shipment.' })
        .exactOptional(),
      links: z
        .array(
          z.intersection(
            LinkDescription2Schema,
            z
              .any()
              .meta({
                description:
                  'A request-related [HATEOAS link](/api/rest/responses/#hateoas-links).',
              }),
          ),
        )
        .min(0)
        .max(32767)
        .meta({ description: 'An array of request-related HATEOAS links.', readOnly: true })
        .exactOptional(),
    }),
    ActivityTimestampsSchema,
  )
  .meta({ description: 'The tracking response on creation of tracker.' })
  .meta({ ref: 'tracker' })

export type Tracker = z.infer<typeof TrackerSchema>

export const ShippingWithTrackingDetailsSchema = z
  .intersection(
    ShippingDetailSchema,
    z.object({
      phone_number: z
        .intersection(
          PhoneWithNationalRequiredAndCountryCodeSchema,
          z
            .any()
            .meta({
              description:
                'The phone number of the recipient of the shipped items, which may belong to either the payer, or an alternate contact, for delivery.',
            }),
        )
        .exactOptional(),
      trackers: z
        .array(TrackerSchema)
        .min(0)
        .max(32767)
        .meta({ description: 'An array of trackers for a transaction.' })
        .exactOptional(),
    }),
  )
  .meta({ description: 'The order shipping details.' })
  .meta({ ref: 'shipping_with_tracking_details' })

export type ShippingWithTrackingDetails = z.infer<typeof ShippingWithTrackingDetailsSchema>

export const AuthorizationStatusDetailsSchema = z
  .object({
    reason: z
      .enum(['PENDING_REVIEW', 'DECLINED_BY_RISK_FRAUD_FILTERS'])
      .meta({ description: 'The reason why the authorized status is `PENDING`.' })
      .exactOptional(),
  })
  .meta({ description: 'The details of the authorized payment status.' })
  .meta({ ref: 'authorization_status_details' })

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
  .meta({ ref: 'authorization_status' })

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
  .meta({ ref: 'seller_protection' })

export type SellerProtection = z.infer<typeof SellerProtectionSchema>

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
  .meta({ ref: 'authorization' })

export type Authorization = z.infer<typeof AuthorizationSchema>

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
  .meta({ ref: 'processor_response' })

export type ProcessorResponse = z.infer<typeof ProcessorResponseSchema>

export const AuthorizationWithAdditionalDataSchema = z
  .intersection(
    AuthorizationSchema,
    z.object({
      processor_response: z
        .intersection(
          ProcessorResponseSchema,
          z
            .any()
            .meta({ description: 'The processor response for card transactions.', readOnly: true }),
        )
        .exactOptional(),
    }),
  )
  .meta({
    description:
      'The authorization with additional payment details, such as risk assessment and processor response. These details are populated only for certain payment methods.',
  })
  .meta({ ref: 'authorization_with_additional_data' })

export type AuthorizationWithAdditionalData = z.infer<typeof AuthorizationWithAdditionalDataSchema>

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
  .meta({ ref: 'capture_status_details' })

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
  .meta({ ref: 'capture_status' })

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
  .meta({ ref: 'exchange_rate' })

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
  .meta({ ref: 'seller_receivable_breakdown' })

export type SellerReceivableBreakdown = z.infer<typeof SellerReceivableBreakdownSchema>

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
  .meta({ ref: 'capture' })

export type Capture = z.infer<typeof CaptureSchema>

export const RefundStatusDetailsSchema = z
  .object({
    reason: z
      .literal('ECHECK')
      .meta({ description: 'The reason why the refund has the `PENDING` or `FAILED` status.' })
      .exactOptional(),
  })
  .meta({ description: 'The details of the refund status.' })
  .meta({ ref: 'refund_status_details' })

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
  .meta({ ref: 'refund_status' })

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
  .meta({ ref: 'net_amount_breakdown_item' })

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
  .meta({ ref: 'refund' })

export type Refund = z.infer<typeof RefundSchema>

export const PaymentCollectionSchema = z
  .object({
    authorizations: z
      .array(
        z.intersection(
          AuthorizationWithAdditionalDataSchema,
          z.any().meta({ description: 'The authorized payment for a purchase unit.' }),
        ),
      )
      .min(0)
      .max(32767)
      .meta({
        description:
          'An array of authorized payments for a purchase unit. A purchase unit can have zero or more authorized payments.',
      })
      .exactOptional(),
    captures: z
      .array(
        z.intersection(
          CaptureSchema,
          z.any().meta({ description: 'The captured payment for a purchase unit.' }),
        ),
      )
      .min(0)
      .max(32767)
      .meta({
        description:
          'An array of captured payments for a purchase unit. A purchase unit can have zero or more captured payments.',
      })
      .exactOptional(),
    refunds: z
      .array(
        z.intersection(
          RefundSchema,
          z.any().meta({ description: 'A refund for a purchase unit.' }),
        ),
      )
      .min(0)
      .max(32767)
      .meta({
        description:
          'An array of refunds for a purchase unit. A purchase unit can have zero or more refunds.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The collection of payments, or transactions, for a purchase unit in an order. For example, authorized payments, captured payments, and refunds.',
  })
  .meta({ ref: 'payment_collection' })

export type PaymentCollection = z.infer<typeof PaymentCollectionSchema>

export const PurchaseUnitSchema = z
  .object({
    reference_id: z
      .string()
      .regex(/^[\S\s]*$/)
      .min(1)
      .max(256)
      .meta({
        description:
          'The API caller-provided external ID for the purchase unit. Required for multiple purchase units when you must update the order through `PATCH`. If you omit this value and the order contains only one purchase unit, PayPal sets this value to `default`. <blockquote><strong>Note:</strong> If there are multiple purchase units, <code>reference_id</code> is required for each purchase unit.</blockquote>',
      })
      .exactOptional(),
    amount: AmountWithBreakdownSchema.exactOptional(),
    payee: z
      .intersection(
        PayeeSchema,
        z.any().meta({ description: 'The merchant who receives payment for this transaction.' }),
      )
      .exactOptional(),
    payment_instruction: PaymentInstructionSchema.exactOptional(),
    description: z
      .string()
      .regex(/^[\S\s]*$/)
      .min(1)
      .max(127)
      .meta({ description: 'The purchase description.' })
      .exactOptional(),
    custom_id: z
      .string()
      .regex(/^[\S\s]*$/)
      .min(1)
      .max(255)
      .meta({
        description:
          'The API caller-provided external ID. Used to reconcile API caller-initiated transactions with PayPal transactions. Appears in transaction and settlement reports.',
      })
      .exactOptional(),
    invoice_id: z
      .string()
      .regex(/^[\S\s]*$/)
      .min(1)
      .max(127)
      .meta({ description: 'The API caller-provided external invoice ID for this order.' })
      .exactOptional(),
    id: z
      .string()
      .regex(/^[\S\s]*$/)
      .min(1)
      .max(19)
      .meta({
        description:
          "The PayPal-generated ID for the purchase unit. This ID appears in both the payer's transaction history and the emails that the payer receives. In addition, this ID is available in transaction and settlement reports that merchants and API callers can use to reconcile transactions. This ID is only available when an order is saved by calling <code>v2/checkout/orders/id/save</code>.",
      })
      .exactOptional(),
    soft_descriptor: z
      .string()
      .regex(/^[\S\s]*$/)
      .min(1)
      .max(22)
      .meta({
        description:
          "The payment descriptor on account transactions on the customer's credit card statement, that PayPal sends to processors. The maximum length of the soft descriptor information that you can pass in the API field is 22 characters, in the following format:<code>22 - len(PAYPAL * (8)) - len(<var>Descriptor in Payment Receiving Preferences of Merchant account</var> + 1)</code>The PAYPAL prefix uses 8 characters.<br/><br/>The soft descriptor supports the following ASCII characters:<ul><li>Alphanumeric characters</li><li>Dashes</li><li>Asterisks</li><li>Periods (.)</li><li>Spaces</li></ul>For Wallet payments marketplace integrations:<ul><li>The merchant descriptor in the Payment Receiving Preferences must be the marketplace name.</li><li>You can't use the remaining space to show the customer service number.</li><li>The remaining spaces can be a combination of seller name and country.</li></ul><br/>For unbranded payments (Direct Card) marketplace integrations, use a combination of the seller name and phone number.",
      })
      .exactOptional(),
    items: z
      .array(z.intersection(ItemSchema, z.any().meta({ description: 'An item.' })))
      .min(0)
      .max(32767)
      .meta({ description: 'An array of items that the customer purchases from the merchant.' })
      .exactOptional(),
    shipping: z
      .intersection(
        ShippingWithTrackingDetailsSchema,
        z.any().meta({ description: 'The shipping address and method.' }),
      )
      .exactOptional(),
    supplementary_data: z
      .intersection(
        SupplementaryDataSchema,
        z
          .any()
          .meta({
            description:
              'Supplementary data about this payment. Merchants and partners can add Level 2 and 3 data to payments to reduce risk and payment processing costs. For more information about processing payments, see <a href="https://developer.paypal.com/docs/checkout/advanced/processing/">checkout</a> or <a href="https://developer.paypal.com/docs/multiparty/checkout/advanced/processing/">multiparty checkout</a>.',
          }),
      )
      .exactOptional(),
    payments: z
      .intersection(
        PaymentCollectionSchema,
        z
          .any()
          .meta({
            description: 'The comprehensive history of payments for the purchase unit.',
            readOnly: true,
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The purchase unit details. Used to capture required information for the payment contract.',
  })
  .meta({ ref: 'purchase_unit' })

export type PurchaseUnit = z.infer<typeof PurchaseUnitSchema>

export const OrderStatusSchema = z
  .enum(['CREATED', 'SAVED', 'APPROVED', 'VOIDED', 'COMPLETED', 'PAYER_ACTION_REQUIRED'])
  .meta({ description: 'The order status.' })
  .meta({ ref: 'order_status' })

export type OrderStatus = z.infer<typeof OrderStatusSchema>

export const OrderSchema = z
  .intersection(
    z.intersection(ActivityTimestampsSchema, z.any()),
    z
      .object({
        id: z
          .string()
          .regex(/^[\S\s]*$/)
          .min(0)
          .max(2147483647)
          .meta({ description: 'The ID of the order.', readOnly: true })
          .exactOptional(),
        payment_source: PaymentSourceResponseSchema.exactOptional(),
        intent: CheckoutPaymentIntentSchema.exactOptional(),
        payer: z
          .intersection(
            PayerSchema,
            z
              .any()
              .meta({
                description:
                  'DEPRECATED. The customer is also known as the payer. The Payer object was intended to only be used with the `payment_source.paypal` object. In order to make this design more clear, the details in the `payer` object are now available under `payment_source.paypal`. Please use `payment_source.paypal`. <b>DEPRECATED</b><br><table><tr><th>See</th><th>Since Version</th></tr><tr><td>payment_source.paypal</td><td>2.9</td></tr></table>',
                deprecated: true,
              }),
          )
          .exactOptional(),
        purchase_units: z
          .array(
            z.intersection(
              PurchaseUnitSchema,
              z
                .any()
                .meta({
                  description:
                    'A purchase unit. Establishes a contract between a customer and merchant.',
                }),
            ),
          )
          .min(1)
          .max(10)
          .meta({
            description:
              'An array of purchase units. Each purchase unit establishes a contract between a customer and merchant. Each purchase unit represents either a full or partial order that the customer intends to purchase from the merchant.',
          })
          .exactOptional(),
        status: z.intersection(OrderStatusSchema, z.any().meta({ readOnly: true })).exactOptional(),
        links: z
          .array(
            z.intersection(
              LinkDescription2Schema,
              z
                .any()
                .meta({
                  description:
                    'A request-related [HATEOAS link](/api/rest/responses/#hateoas-links). To complete payer approval, use the `approve` link with the `GET` method.',
                }),
            ),
          )
          .min(0)
          .max(32767)
          .meta({
            description:
              'An array of request-related HATEOAS links. To complete payer approval, use the `approve` link to redirect the payer. The API caller has 6 hours (default setting, this which can be changed by your account manager to 24/48/72 hours to accommodate your use case) from the time the order is created, to redirect your payer. Once redirected, the API caller has 6 hours for the payer to approve the order and either authorize or capture the order. If you are not using the PayPal JavaScript SDK to initiate PayPal Checkout (in context) ensure that you include `application_context.return_url` is specified or you will get "We\'re sorry, Things don\'t appear to be working at the moment" after the payer approves the payment.',
            readOnly: true,
          })
          .exactOptional(),
      })
      .meta({ description: 'The order details.' }),
  )
  .meta({ description: 'The order details.' })
  .meta({ ref: 'order' })

export type Order = z.infer<typeof OrderSchema>

export const PatchSchema = z
  .object({
    op: z
      .enum(['add', 'remove', 'replace', 'move', 'copy', 'test'])
      .meta({ description: 'The operation.' }),
    path: z
      .string()
      .regex(/^[\S\s]*$/)
      .min(0)
      .max(2147483647)
      .meta({
        description:
          'The <a href="https://tools.ietf.org/html/rfc6901">JSON Pointer</a> to the target document location at which to complete the operation.',
      })
      .exactOptional(),
    value: z
      .any()
      .meta({
        description:
          'The value to apply. The <code>remove</code>, <code>copy</code>, and <code>move</code> operations do not require a value. Since <a href="https://www.rfc-editor.org/rfc/rfc6902">JSON Patch</a> allows any type for <code>value</code>, the <code>type</code> property is not specified.',
      })
      .exactOptional(),
    from: z
      .string()
      .regex(/^[\S\s]*$/)
      .min(0)
      .max(2147483647)
      .meta({
        description:
          'The <a href="https://tools.ietf.org/html/rfc6901">JSON Pointer</a> to the target document location from which to move the value. Required for the <code>move</code> operation.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The JSON patch object to apply partial updates to resources.' })
  .meta({ ref: 'patch' })

export type Patch = z.infer<typeof PatchSchema>

export const PatchRequestSchema = z
  .array(z.intersection(PatchSchema, z.any()))
  .min(0)
  .max(32767)
  .meta({ description: 'An array of JSON patch objects to apply partial updates to resources.' })
  .meta({ ref: 'patch_request' })

export type PatchRequest = z.infer<typeof PatchRequestSchema>

export const OrderConfirmApplicationContextSchema = z
  .object({
    brand_name: z
      .string()
      .regex(/^[\S\s]*$/)
      .min(1)
      .max(127)
      .meta({
        description: 'Label to present to your payer as part of the PayPal hosted web experience.',
      })
      .exactOptional(),
    locale: z
      .intersection(
        LanguageSchema,
        z
          .any()
          .meta({
            description:
              'The BCP 47-formatted locale of pages that the PayPal payment experience shows. PayPal supports a five-character code. For example, `da-DK`, `he-IL`, `id-ID`, `ja-JP`, `no-NO`, `pt-BR`, `ru-RU`, `sv-SE`, `th-TH`, `zh-CN`, `zh-HK`, or `zh-TW`.',
          }),
      )
      .exactOptional(),
    return_url: z
      .url()
      .min(10)
      .max(4000)
      .meta({
        description:
          'The URL where the customer is redirected after the customer approves the payment.',
      })
      .exactOptional(),
    cancel_url: z
      .url()
      .min(10)
      .max(4000)
      .meta({
        description:
          'The URL where the customer is redirected after the customer cancels the payment.',
      })
      .exactOptional(),
    stored_payment_source: StoredPaymentSourceSchema.exactOptional(),
  })
  .meta({ description: 'Customizes the payer confirmation experience.' })
  .meta({ ref: 'order_confirm_application_context' })

export type OrderConfirmApplicationContext = z.infer<typeof OrderConfirmApplicationContextSchema>

export const ConfirmOrderRequestSchema = z
  .object({
    payment_source: PaymentSourceSchema,
    application_context: OrderConfirmApplicationContextSchema.exactOptional(),
  })
  .meta({
    description:
      'Payer confirms the intent to pay for the Order using the provided payment source.',
  })
  .meta({ ref: 'confirm_order_request' })

export type ConfirmOrderRequest = z.infer<typeof ConfirmOrderRequestSchema>

export const OrderAuthorizeRequestSchema = z
  .object({
    payment_source: z
      .intersection(
        PaymentSourceSchema,
        z
          .any()
          .meta({
            description:
              'The source of payment for the order, which can be a token or a card. Use this object only if you have not redirected the user after order creation to approve the payment. In such cases, the user-selected payment method in the PayPal flow is implicitly used.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The authorization of an order request.' })
  .meta({ ref: 'order_authorize_request' })

export type OrderAuthorizeRequest = z.infer<typeof OrderAuthorizeRequestSchema>

export const OrderAuthorizeResponseSchema = z
  .intersection(
    z.intersection(ActivityTimestampsSchema, z.any()),
    z
      .object({
        id: z
          .string()
          .regex(/^[\S\s]*$/)
          .min(0)
          .max(2147483647)
          .meta({ description: 'The ID of the order.', readOnly: true })
          .exactOptional(),
        payment_source: z
          .intersection(
            PaymentSourceResponseSchema,
            z
              .any()
              .refine(
                (val) =>
                  !z
                    .union([
                      z.any(),
                      z.any(),
                      z.any(),
                      z.any(),
                      z.any(),
                      z.any(),
                      z.any(),
                      z.any(),
                      z.any(),
                      z.any(),
                      z.any(),
                      z.any(),
                      z.any(),
                      z.any(),
                      z.any(),
                      z.any(),
                      z.any(),
                      z.any(),
                      z.any(),
                      z.any(),
                      z.any(),
                      z.any(),
                      z.any(),
                    ])
                    .safeParse(val).success,
              ),
          )
          .exactOptional(),
        intent: CheckoutPaymentIntentSchema.exactOptional(),
        payer: PayerSchema.exactOptional(),
        purchase_units: z
          .array(
            z.intersection(
              PurchaseUnitSchema,
              z
                .any()
                .meta({
                  description:
                    'A purchase unit. Establishes a contract between a customer and merchant.',
                }),
            ),
          )
          .min(1)
          .max(10)
          .meta({
            description:
              'An array of purchase units. Each purchase unit establishes a contract between a customer and merchant. Each purchase unit represents either a full or partial order that the customer intends to purchase from the merchant.',
          })
          .exactOptional(),
        status: z.intersection(OrderStatusSchema, z.any().meta({ readOnly: true })).exactOptional(),
        links: z
          .array(
            z.intersection(
              LinkDescription2Schema,
              z
                .any()
                .meta({
                  description:
                    'A request-related [HATEOAS link](/api/rest/responses/#hateoas-links). To complete payer approval, use the `approve` link with the `GET` method.',
                }),
            ),
          )
          .min(0)
          .max(32767)
          .meta({
            description:
              'An array of request-related HATEOAS links. To complete payer approval, use the `approve` link to redirect the payer. The API caller has 6 hours (default setting, this which can be changed by your account manager to 24/48/72 hours to accommodate your use case) from the time the order is created, to redirect your payer. Once redirected, the API caller has 6 hours for the payer to approve the order and either authorize or capture the order. If you are not using the PayPal JavaScript SDK to initiate PayPal Checkout (in context) ensure that you include `application_context.return_url` is specified or you will get "We\'re sorry, Things don\'t appear to be working at the moment" after the payer approves the payment.',
            readOnly: true,
          })
          .exactOptional(),
      })
      .meta({ description: 'The order authorize response.' }),
  )
  .meta({ description: 'The order authorize response.' })
  .meta({ ref: 'order_authorize_response' })

export type OrderAuthorizeResponse = z.infer<typeof OrderAuthorizeResponseSchema>

export const OrderCaptureRequestSchema = z
  .object({
    payment_source: z
      .intersection(
        PaymentSourceSchema,
        z
          .any()
          .refine(
            (val) =>
              !z
                .union([
                  z.any(),
                  z.any(),
                  z.any(),
                  z.any(),
                  z.any(),
                  z.any(),
                  z.any(),
                  z.any(),
                  z.any(),
                  z.any(),
                  z.any(),
                  z.any(),
                  z.any(),
                  z.any(),
                  z.any(),
                  z.any(),
                  z.any(),
                  z.any(),
                  z.any(),
                  z.any(),
                  z.any(),
                  z.any(),
                  z.any(),
                  z.any(),
                  z.any(),
                  z.any(),
                  z.any(),
                  z.any(),
                  z.any(),
                  z.any(),
                  z.any(),
                  z.any(),
                  z.any(),
                  z.any(),
                  z.any(),
                  z.any(),
                  z.any(),
                  z.any(),
                  z.any(),
                ])
                .safeParse(val).success,
          ),
      )
      .exactOptional(),
  })
  .meta({ description: 'Completes an capture payment for an order.' })
  .meta({ ref: 'order_capture_request' })

export type OrderCaptureRequest = z.infer<typeof OrderCaptureRequestSchema>

export const ShipmentCarrierSchema = z
  .enum([
    'DPD_RU',
    'BG_BULGARIAN_POST',
    'KR_KOREA_POST',
    'ZA_COURIERIT',
    'FR_EXAPAQ',
    'ARE_EMIRATES_POST',
    'GAC',
    'GEIS',
    'SF_EX',
    'PAGO',
    'MYHERMES',
    'DIAMOND_EUROGISTICS',
    'CORPORATECOURIERS_WEBHOOK',
    'BOND',
    'OMNIPARCEL',
    'SK_POSTA',
    'PUROLATOR',
    'FETCHR_WEBHOOK',
    'THEDELIVERYGROUP',
    'CELLO_SQUARE',
    'TARRIVE',
    'COLLIVERY',
    'MAINFREIGHT',
    'IND_FIRSTFLIGHT',
    'ACSWORLDWIDE',
    'AMSTAN',
    'OKAYPARCEL',
    'ENVIALIA_REFERENCE',
    'SEUR_ES',
    'CONTINENTAL',
    'FDSEXPRESS',
    'AMAZON_FBA_SWISHIP',
    'WYNGS',
    'DHL_ACTIVE_TRACING',
    'ZYLLEM',
    'RUSTON',
    'XPOST',
    'CORREOS_ES',
    'DHL_FR',
    'PAN_ASIA',
    'BRT_IT',
    'SRE_KOREA',
    'SPEEDEE',
    'TNT_UK',
    'VENIPAK',
    'SHREENANDANCOURIER',
    'CROSHOT',
    'NIPOST_NG',
    'EPST_GLBL',
    'NEWGISTICS',
    'POST_SLOVENIA',
    'JERSEY_POST',
    'BOMBINOEXP',
    'WMG',
    'XQ_EXPRESS',
    'FURDECO',
    'LHT_EXPRESS',
    'SOUTH_AFRICAN_POST_OFFICE',
    'SPOTON',
    'DIMERCO',
    'CYPRUS_POST_CYP',
    'ABCUSTOM',
    'IND_DELIVREE',
    'CN_BESTEXPRESS',
    'DX_SFTP',
    'PICKUPP_MYS',
    'FMX',
    'HELLMANN',
    'SHIP_IT_ASIA',
    'KERRY_ECOMMERCE',
    'FRETERAPIDO',
    'PITNEY_BOWES',
    'XPRESSEN_DK',
    'SEUR_SP_API',
    'DELIVERYONTIME',
    'JINSUNG',
    'TRANS_KARGO',
    'SWISHIP_DE',
    'IVOY_WEBHOOK',
    'AIRMEE_WEBHOOK',
    'DHL_BENELUX',
    'FIRSTMILE',
    'FASTWAY_IR',
    'HH_EXP',
    'MYS_MYPOST_ONLINE',
    'TNT_NL',
    'TIPSA',
    'TAQBIN_MY',
    'KGMHUB',
    'INTEXPRESS',
    'OVERSE_EXP',
    'ONECLICK',
    'ROADRUNNER_FREIGHT',
    'GLS_CROTIA',
    'MRW_FTP',
    'BLUEX',
    'DYLT',
    'DPD_IR',
    'SIN_GLBL',
    'TUFFNELLS_REFERENCE',
    'CJPACKET',
    'MILKMAN',
    'ASIGNA',
    'ONEWORLDEXPRESS',
    'ROYAL_MAIL',
    'VIA_EXPRESS',
    'TIGFREIGHT',
    'ZTO_EXPRESS',
    'TWO_GO',
    'IML',
    'INTEL_VALLEY',
    'EFS',
    'UK_UK_MAIL',
    'RAM',
    'ALLIEDEXPRESS',
    'APC_OVERNIGHT',
    'SHIPPIT',
    'TFM',
    'M_XPRESS',
    'HDB_BOX',
    'CLEVY_LINKS',
    'IBEONE',
    'FIEGE_NL',
    'KWE_GLOBAL',
    'CTC_EXPRESS',
    'AMAZON',
    'MORE_LINK',
    'JX',
    'EASY_MAIL',
    'ADUIEPYLE',
    'GB_PANTHER',
    'EXPRESSSALE',
    'SG_DETRACK',
    'TRUNKRS_WEBHOOK',
    'MATDESPATCH',
    'DICOM',
    'MBW',
    'KHM_CAMBODIA_POST',
    'SINOTRANS',
    'BRT_IT_PARCELID',
    'DHL_SUPPLY_CHAIN',
    'DHL_PL',
    'TOPYOU',
    'PALEXPRESS',
    'DHL_SG',
    'CN_WEDO',
    'FULFILLME',
    'DPD_DELISTRACK',
    'UPS_REFERENCE',
    'CARIBOU',
    'LOCUS_WEBHOOK',
    'DSV',
    'P2P_TRC',
    'DIRECTPARCELS',
    'NOVA_POSHTA_INT',
    'FEDEX_POLAND',
    'CN_JCEX',
    'FAR_INTERNATIONAL',
    'IDEXPRESS',
    'GANGBAO',
    'NEWAY',
    'POSTNL_INT_3_S',
    'RPX_ID',
    'DESIGNERTRANSPORT_WEBHOOK',
    'GLS_SLOVEN',
    'PARCELLED_IN',
    'GSI_EXPRESS',
    'CON_WAY',
    'BROUWER_TRANSPORT',
    'CPEX',
    'ISRAEL_POST',
    'DTDC_IN',
    'PTT_POST',
    'XDE_WEBHOOK',
    'TOLOS',
    'GIAO_HANG',
    'GEODIS_ESPACE',
    'MAGYAR_HU',
    'DOORDASH_WEBHOOK',
    'TIKI_ID',
    'CJ_HK_INTERNATIONAL',
    'STAR_TRACK_EXPRESS',
    'HELTHJEM',
    'SFB2C',
    'FREIGHTQUOTE',
    'LANDMARK_GLOBAL_REFERENCE',
    'PARCEL2GO',
    'DELNEXT',
    'RCL',
    'CGS_EXPRESS',
    'HK_POST',
    'SAP_EXPRESS',
    'PARCELPOST_SG',
    'HERMES',
    'IND_SAFEEXPRESS',
    'TOPHATTEREXPRESS',
    'MGLOBAL',
    'AVERITT',
    'LEADER',
    '_2EBOX',
    'SG_SPEEDPOST',
    'DBSCHENKER_SE',
    'ISR_POST_DOMESTIC',
    'BESTWAYPARCEL',
    'ASENDIA_DE',
    'NIGHTLINE_UK',
    'TAQBIN_SG',
    'TCK_EXPRESS',
    'ENDEAVOUR_DELIVERY',
    'NANJINGWOYUAN',
    'HEPPNER_FR',
    'EMPS_CN',
    'FONSEN',
    'PICKRR',
    'APC_OVERNIGHT_CONNUM',
    'STAR_TRACK_NEXT_FLIGHT',
    'DAJIN',
    'UPS_FREIGHT',
    'POSTA_PLUS',
    'CEVA',
    'ANSERX',
    'JS_EXPRESS',
    'PADTF',
    'UPS_MAIL_INNOVATIONS',
    'SYPOST',
    'AMAZON_SHIP_MCF',
    'YUSEN',
    'BRING',
    'SDA_IT',
    'GBA',
    'NEWEGGEXPRESS',
    'SPEEDCOURIERS_GR',
    'FORRUN',
    'PICKUP',
    'ECMS',
    'INTELIPOST',
    'FLASHEXPRESS',
    'CN_STO',
    'SEKO_SFTP',
    'HOME_DELIVERY_SOLUTIONS',
    'DPD_HGRY',
    'KERRYTTC_VN',
    'JOYING_BOX',
    'TOTAL_EXPRESS',
    'ZJS_EXPRESS',
    'STARKEN',
    'DEMANDSHIP',
    'CN_DPEX',
    'AUPOST_CN',
    'LOGISTERS',
    'GOGLOBALPOST',
    'GLS_CZ',
    'PAACK_WEBHOOK',
    'GRAB_WEBHOOK',
    'PARCELPOINT',
    'ICUMULUS',
    'DAIGLOBALTRACK',
    'GLOBAL_IPARCEL',
    'YURTICI_KARGO',
    'CN_PAYPAL_PACKAGE',
    'PARCEL_2_POST',
    'GLS_IT',
    'PIL_LOGISTICS',
    'HEPPNER',
    'GENERAL_OVERNIGHT',
    'HAPPY2POINT',
    'CHITCHATS',
    'SMOOTH',
    'CLE_LOGISTICS',
    'FIEGE',
    'MX_CARGO',
    'ZIINGFINALMILE',
    'DAYTON_FREIGHT',
    'TCS',
    'AEX',
    'HERMES_DE',
    'ROUTIFIC_WEBHOOK',
    'GLOBAVEND',
    'CJ_LOGISTICS',
    'PALLET_NETWORK',
    'RAF_PH',
    'UK_XDP',
    'PAPER_EXPRESS',
    'LA_POSTE_SUIVI',
    'PAQUETEXPRESS',
    'LIEFERY',
    'STRECK_TRANSPORT',
    'PONY_EXPRESS',
    'ALWAYS_EXPRESS',
    'GBS_BROKER',
    'CITYLINK_MY',
    'ALLJOY',
    'YODEL',
    'YODEL_DIR',
    'STONE3PL',
    'PARCELPAL_WEBHOOK',
    'DHL_ECOMERCE_ASA',
    'SIMPLYPOST',
    'KY_EXPRESS',
    'SHENZHEN',
    'US_LASERSHIP',
    'UC_EXPRE',
    'DIDADI',
    'CJ_KR',
    'DBSCHENKER_B2B',
    'MXE',
    'CAE_DELIVERS',
    'PFCEXPRESS',
    'WHISTL',
    'WEPOST',
    'DHL_PARCEL_ES',
    'DDEXPRESS',
    'ARAMEX_AU',
    'BNEED',
    'HK_TGX',
    'LATVIJAS_PASTS',
    'VIAEUROPE',
    'CORREO_UY',
    'CHRONOPOST_FR',
    'J_NET',
    '_6LS',
    'BLR_BELPOST',
    'BIRDSYSTEM',
    'DOBROPOST',
    'WAHANA_ID',
    'WEASHIP',
    'SONICTL',
    'KWT',
    'AFLLOG_FTP',
    'SKYNET_WORLDWIDE',
    'NOVA_POSHTA',
    'SEINO',
    'SZENDEX',
    'BPOST_INT',
    'DBSCHENKER_SV',
    'AO_DEUTSCHLAND',
    'EU_FLEET_SOLUTIONS',
    'PCFCORP',
    'LINKBRIDGE',
    'PRIMAMULTICIPTA',
    'COUREX',
    'ZAJIL_EXPRESS',
    'COLLECTCO',
    'JTEXPRESS',
    'FEDEX_UK',
    'USHIP',
    'PIXSELL',
    'SHIPTOR',
    'CDEK',
    'VNM_VIETTELPOST',
    'CJ_CENTURY',
    'GSO',
    'VIWO',
    'SKYBOX',
    'KERRYTJ',
    'NTLOGISTICS_VN',
    'SDH_SCM',
    'ZINC',
    'DPE_SOUTH_AFRC',
    'CESKA_CZ',
    'ACS_GR',
    'DEALERSEND',
    'JOCOM',
    'CSE',
    'TFORCE_FINALMILE',
    'SHIP_GATE',
    'SHIPTER',
    'NATIONAL_SAMEDAY',
    'YUNEXPRESS',
    'CAINIAO',
    'DMS_MATRIX',
    'DIRECTLOG',
    'ASENDIA_US',
    '_3JMSLOGISTICS',
    'LICCARDI_EXPRESS',
    'SKY_POSTAL',
    'CNWANGTONG',
    'POSTNORD_LOGISTICS_DK',
    'LOGISTIKA',
    'CELERITAS',
    'PRESSIODE',
    'SHREE_MARUTI',
    'LOGISTICSWORLDWIDE_HK',
    'EFEX',
    'LOTTE',
    'LONESTAR',
    'APRISAEXPRESS',
    'BEL_RS',
    'OSM_WORLDWIDE',
    'WESTGATE_GL',
    'FASTRACK',
    'DTD_EXPR',
    'ALFATREX',
    'PROMEDDELIVERY',
    'THABIT_LOGISTICS',
    'HCT_LOGISTICS',
    'CARRY_FLAP',
    'US_OLD_DOMINION',
    'ANICAM_BOX',
    'WANBEXPRESS',
    'AN_POST',
    'DPD_LOCAL',
    'STALLIONEXPRESS',
    'RAIDEREX',
    'SHOPFANS',
    'KYUNGDONG_PARCEL',
    'CHAMPION_LOGISTICS',
    'PICKUPP_SGP',
    'MORNING_EXPRESS',
    'NACEX',
    'THENILE_WEBHOOK',
    'HOLISOL',
    'LBCEXPRESS_FTP',
    'KURASI',
    'USF_REDDAWAY',
    'APG',
    'CN_BOXC',
    'ECOSCOOTING',
    'MAINWAY',
    'PAPERFLY',
    'HOUNDEXPRESS',
    'BOX_BERRY',
    'EP_BOX',
    'PLUS_LOG_UK',
    'FULFILLA',
    'ASE',
    'MAIL_PLUS',
    'XPO_LOGISTICS',
    'WNDIRECT',
    'CLOUDWISH_ASIA',
    'ZELERIS',
    'GIO_EXPRESS',
    'OCS_WORLDWIDE',
    'ARK_LOGISTICS',
    'AQUILINE',
    'PILOT_FREIGHT',
    'QWINTRY',
    'DANSKE_FRAGT',
    'CARRIERS',
    'AIR_CANADA_GLOBAL',
    'PRESIDENT_TRANS',
    'STEPFORWARDFS',
    'SKYNET_UK',
    'PITTOHIO',
    'CORREOS_EXPRESS',
    'RL_US',
    'DESTINY',
    'UK_YODEL',
    'COMET_TECH',
    'DHL_PARCEL_RU',
    'TNT_REFR',
    'SHREE_ANJANI_COURIER',
    'MIKROPAKKET_BE',
    'ETS_EXPRESS',
    'COLIS_PRIVE',
    'CN_YUNDA',
    'AAA_COOPER',
    'ROCKET_PARCEL',
    '_360LION',
    'PANDU',
    'PROFESSIONAL_COURIERS',
    'FLYTEXPRESS',
    'LOGISTICSWORLDWIDE_MY',
    'CORREOS_DE_ESPANA',
    'IMX',
    'FOUR_PX_EXPRESS',
    'XPRESSBEES',
    'PICKUPP_VNM',
    'STARTRACK_EXPRESS',
    'FR_COLISSIMO',
    'NACEX_SPAIN_REFERENCE',
    'DHL_SUPPLY_CHAIN_AU',
    'ESHIPPING',
    'SHREETIRUPATI',
    'HX_EXPRESS',
    'INDOPAKET',
    'CN_17POST',
    'K1_EXPRESS',
    'CJ_GLS',
    'MYS_GDEX',
    'NATIONEX',
    'ANJUN',
    'FARGOOD',
    'SMG_EXPRESS',
    'RZYEXPRESS',
    'SEFL',
    'TNT_CLICK_IT',
    'HDB',
    'HIPSHIPPER',
    'RPXLOGISTICS',
    'KUEHNE',
    'IT_NEXIVE',
    'PTS',
    'SWISS_POST_FTP',
    'FASTRK_SERV',
    '_4_72',
    'US_YRC',
    'POSTNL_INTL_3S',
    'ELIAN_POST',
    'CUBYN',
    'SAU_SAUDI_POST',
    'ABXEXPRESS_MY',
    'HUAHAN_EXPRESS',
    'ZES_EXPRESS',
    'ZEPTO_EXPRESS',
    'SKYNET_ZA',
    'ZEEK_2_DOOR',
    'BLINKLASTMILE',
    'POSTA_UKR',
    'CHROBINSON',
    'CN_POST56',
    'COURANT_PLUS',
    'SCUDEX_EXPRESS',
    'SHIPENTEGRA',
    'B_TWO_C_EUROPE',
    'COPE',
    'IND_GATI',
    'CN_WISHPOST',
    'NACEX_ES',
    'TAQBIN_HK',
    'GLOBALTRANZ',
    'HKD',
    'BJSHOMEDELIVERY',
    'OMNIVA',
    'SUTTON',
    'PANTHER_REFERENCE',
    'SFCSERVICE',
    'LTL',
    'PARKNPARCEL',
    'SPRING_GDS',
    'ECEXPRESS',
    'INTERPARCEL_AU',
    'AGILITY',
    'XL_EXPRESS',
    'ADERONLINE',
    'DIRECTCOURIERS',
    'PLANZER',
    'SENDING',
    'NINJAVAN_WB',
    'NATIONWIDE_MY',
    'SENDIT',
    'GB_ARROW',
    'IND_GOJAVAS',
    'KPOST',
    'DHL_FREIGHT',
    'BLUECARE',
    'JINDOUYUN',
    'TRACKON',
    'GB_TUFFNELLS',
    'TRUMPCARD',
    'ETOTAL',
    'SFPLUS_WEBHOOK',
    'SEKOLOGISTICS',
    'HERMES_2MANN_HANDLING',
    'DPD_LOCAL_REF',
    'UDS',
    'ZA_SPECIALISED_FREIGHT',
    'THA_KERRY',
    'PRT_INT_SEUR',
    'BRA_CORREIOS',
    'NZ_NZ_POST',
    'CN_EQUICK',
    'MYS_EMS',
    'GB_NORSK',
    'ESP_MRW',
    'ESP_PACKLINK',
    'KANGAROO_MY',
    'RPX',
    'XDP_UK_REFERENCE',
    'NINJAVAN_MY',
    'ADICIONAL',
    'ROADBULL',
    'YAKIT',
    'MAILAMERICAS',
    'MIKROPAKKET',
    'DYNALOGIC',
    'DHL_ES',
    'DHL_PARCEL_NL',
    'DHL_GLOBAL_MAIL_ASIA',
    'DAWN_WING',
    'GENIKI_GR',
    'HERMESWORLD_UK',
    'ALPHAFAST',
    'BUYLOGIC',
    'EKART',
    'MEX_SENDA',
    'SFC_LOGISTICS',
    'POST_SERBIA',
    'IND_DELHIVERY',
    'DE_DPD_DELISTRACK',
    'RPD2MAN',
    'CN_SF_EXPRESS',
    'YANWEN',
    'MYS_SKYNET',
    'CORREOS_DE_MEXICO',
    'CBL_LOGISTICA',
    'MEX_ESTAFETA',
    'AU_AUSTRIAN_POST',
    'RINCOS',
    'NLD_DHL',
    'RUSSIAN_POST',
    'COURIERS_PLEASE',
    'POSTNORD_LOGISTICS',
    'FEDEX',
    'DPE_EXPRESS',
    'DPD',
    'ADSONE',
    'IDN_JNE',
    'THECOURIERGUY',
    'CNEXPS',
    'PRT_CHRONOPOST',
    'LANDMARK_GLOBAL',
    'IT_DHL_ECOMMERCE',
    'ESP_NACEX',
    'PRT_CTT',
    'BE_KIALA',
    'ASENDIA_UK',
    'GLOBAL_TNT',
    'POSTUR_IS',
    'EPARCEL_KR',
    'INPOST_PACZKOMATY',
    'IT_POSTE_ITALIA',
    'BE_BPOST',
    'PL_POCZTA_POLSKA',
    'MYS_MYS_POST',
    'SG_SG_POST',
    'THA_THAILAND_POST',
    'LEXSHIP',
    'FASTWAY_NZ',
    'DHL_AU',
    'COSTMETICSNOW',
    'PFLOGISTICS',
    'LOOMIS_EXPRESS',
    'GLS_ITALY',
    'LINE',
    'GEL_EXPRESS',
    'HUODULL',
    'NINJAVAN_SG',
    'JANIO',
    'AO_COURIER',
    'BRT_IT_SENDER_REF',
    'SAILPOST',
    'LALAMOVE',
    'NEWZEALAND_COURIERS',
    'ETOMARS',
    'VIRTRANSPORT',
    'WIZMO',
    'PALLETWAYS',
    'I_DIKA',
    'CFL_LOGISTICS',
    'GEMWORLDWIDE',
    'GLOBAL_EXPRESS',
    'LOGISTYX_TRANSGROUP',
    'WESTBANK_COURIER',
    'ARCO_SPEDIZIONI',
    'YDH_EXPRESS',
    'PARCELINKLOGISTICS',
    'CNDEXPRESS',
    'NOX_NIGHT_TIME_EXPRESS',
    'AERONET',
    'LTIANEXP',
    'INTEGRA2_FTP',
    'PARCELONE',
    'NOX_NACHTEXPRESS',
    'CN_CHINA_POST_EMS',
    'CHUKOU1',
    'GLS_SLOV',
    'ORANGE_DS',
    'JOOM_LOGIS',
    'AUS_STARTRACK',
    'DHL',
    'GB_APC',
    'BONDSCOURIERS',
    'JPN_JAPAN_POST',
    'USPS',
    'WINIT',
    'ARG_OCA',
    'TW_TAIWAN_POST',
    'DMM_NETWORK',
    'TNT',
    'BH_POSTA',
    'SWE_POSTNORD',
    'CA_CANADA_POST',
    'WISELOADS',
    'ASENDIA_HK',
    'NLD_GLS',
    'MEX_REDPACK',
    'JET_SHIP',
    'DE_DHL_EXPRESS',
    'NINJAVAN_THAI',
    'RABEN_GROUP',
    'ESP_ASM',
    'HRV_HRVATSKA',
    'GLOBAL_ESTES',
    'LTU_LIETUVOS',
    'BEL_DHL',
    'AU_AU_POST',
    'SPEEDEXCOURIER',
    'FR_COLIS',
    'ARAMEX',
    'DPEX',
    'MYS_AIRPAK',
    'CUCKOOEXPRESS',
    'DPD_POLAND',
    'NLD_POSTNL',
    'NIM_EXPRESS',
    'QUANTIUM',
    'SENDLE',
    'ESP_REDUR',
    'MATKAHUOLTO',
    'CPACKET',
    'POSTI',
    'HUNTER_EXPRESS',
    'CHOIR_EXP',
    'LEGION_EXPRESS',
    'AUSTRIAN_POST_EXPRESS',
    'GRUPO',
    'POSTA_RO',
    'INTERPARCEL_UK',
    'GLOBAL_ABF',
    'POSTEN_NORGE',
    'XPERT_DELIVERY',
    'DHL_REFR',
    'DHL_HK',
    'SKYNET_UAE',
    'GOJEK',
    'YODEL_INTNL',
    'JANCO',
    'YTO',
    'WISE_EXPRESS',
    'JTEXPRESS_VN',
    'FEDEX_INTL_MLSERV',
    'VAMOX',
    'AMS_GRP',
    'DHL_JP',
    'HRPARCEL',
    'GESWL',
    'BLUESTAR',
    'CDEK_TR',
    'DESCARTES',
    'DELTEC_UK',
    'DTDC_EXPRESS',
    'TOURLINE',
    'BH_WORLDWIDE',
    'OCS',
    'YINGNUO_LOGISTICS',
    'UPS',
    'TOLL',
    'PRT_SEUR',
    'DTDC_AU',
    'THA_DYNAMIC_LOGISTICS',
    'UBI_LOGISTICS',
    'FEDEX_CROSSBORDER',
    'A1POST',
    'TAZMANIAN_FREIGHT',
    'CJ_INT_MY',
    'SAIA_FREIGHT',
    'SG_QXPRESS',
    'NHANS_SOLUTIONS',
    'DPD_FR',
    'COORDINADORA',
    'ANDREANI',
    'DOORA',
    'INTERPARCEL_NZ',
    'PHL_JAMEXPRESS',
    'BEL_BELGIUM_POST',
    'US_APC',
    'IDN_POS',
    'FR_MONDIAL',
    'DE_DHL',
    'HK_RPX',
    'DHL_PIECEID',
    'VNPOST_EMS',
    'RRDONNELLEY',
    'DPD_DE',
    'DELCART_IN',
    'IMEXGLOBALSOLUTIONS',
    'ACOMMERCE',
    'EURODIS',
    'CANPAR',
    'GLS',
    'IND_ECOM',
    'ESP_ENVIALIA',
    'DHL_UK',
    'SMSA_EXPRESS',
    'TNT_FR',
    'DEX_I',
    'BUDBEE_WEBHOOK',
    'COPA_COURIER',
    'VNM_VIETNAM_POST',
    'DPD_HK',
    'TOLL_NZ',
    'ECHO',
    'FEDEX_FR',
    'BORDEREXPRESS',
    'MAILPLUS_JPN',
    'TNT_UK_REFR',
    'KEC',
    'DPD_RO',
    'TNT_JP',
    'TH_CJ',
    'EC_CN',
    'FASTWAY_UK',
    'FASTWAY_US',
    'GLS_DE',
    'GLS_ES',
    'GLS_FR',
    'MONDIAL_BE',
    'SGT_IT',
    'TNT_CN',
    'TNT_DE',
    'TNT_ES',
    'TNT_PL',
    'PARCELFORCE',
    'SWISS_POST',
    'TOLL_IPEC',
    'AIR_21',
    'AIRSPEED',
    'BERT',
    'BLUEDART',
    'COLLECTPLUS',
    'COURIERPLUS',
    'COURIER_POST',
    'DHL_GLOBAL_MAIL',
    'DPD_UK',
    'DELTEC_DE',
    'DEUTSCHE_DE',
    'DOTZOT',
    'ELTA_GR',
    'EMS_CN',
    'ECARGO',
    'ENSENDA',
    'FERCAM_IT',
    'FASTWAY_ZA',
    'FASTWAY_AU',
    'FIRST_LOGISITCS',
    'GEODIS',
    'GLOBEGISTICS',
    'GREYHOUND',
    'JETSHIP_MY',
    'LION_PARCEL',
    'AEROFLASH',
    'ONTRAC',
    'SAGAWA',
    'SIODEMKA',
    'STARTRACK',
    'TNT_AU',
    'TNT_IT',
    'TRANSMISSION',
    'YAMATO',
    'DHL_IT',
    'DHL_AT',
    'LOGISTICSWORLDWIDE_KR',
    'GLS_SPAIN',
    'AMAZON_UK_API',
    'DPD_FR_REFERENCE',
    'DHLPARCEL_UK',
    'MEGASAVE',
    'QUALITYPOST',
    'IDS_LOGISTICS',
    'JOYINGBOX',
    'PANTHER_ORDER_NUMBER',
    'WATKINS_SHEPARD',
    'FASTTRACK',
    'UP_EXPRESS',
    'ELOGISTICA',
    'ECOURIER',
    'CJ_PHILIPPINES',
    'SPEEDEX',
    'ORANGECONNEX',
    'TECOR',
    'SAEE',
    'GLS_ITALY_FTP',
    'DELIVERE',
    'YYCOM',
    'ADICIONAL_PT',
    'DKSH',
    'NIPPON_EXPRESS_FTP',
    'GOLS',
    'FUJEXP',
    'QTRACK',
    'OMLOGISTICS_API',
    'GDPHARM',
    'MISUMI_CN',
    'AIR_CANADA',
    'CITY56_WEBHOOK',
    'SAGAWA_API',
    'KEDAEX',
    'PGEON_API',
    'WEWORLDEXPRESS',
    'JT_LOGISTICS',
    'TRUSK',
    'VIAXPRESS',
    'DHL_SUPPLYCHAIN_ID',
    'ZUELLIGPHARMA_SFTP',
    'MEEST',
    'TOLL_PRIORITY',
    'MOTHERSHIP_API',
    'CAPITAL',
    'EUROPAKET_API',
    'HFD',
    'TOURLINE_REFERENCE',
    'GIO_ECOURIER',
    'CN_LOGISTICS',
    'PANDION',
    'BPOST_API',
    'PASSPORTSHIPPING',
    'PAKAJO',
    'DACHSER',
    'YUSEN_SFTP',
    'SHYPLITE',
    'XYY',
    'MWD',
    'FAXECARGO',
    'MAZET',
    'FIRST_LOGISTICS_API',
    'SPRINT_PACK',
    'HERMES_DE_FTP',
    'CONCISE',
    'KERRY_EXPRESS_TW_API',
    'EWE',
    'FASTDESPATCH',
    'ABCUSTOM_SFTP',
    'CHAZKI',
    'SHIPPIE',
    'GEODIS_API',
    'NAQEL_EXPRESS',
    'PAPA_WEBHOOK',
    'FORWARDAIR',
    'DIALOGO_LOGISTICA_API',
    'LALAMOVE_API',
    'TOMYDOOR',
    'KRONOS_WEBHOOK',
    'JTCARGO',
    'T_CAT',
    'CONCISE_WEBHOOK',
    'TELEPORT_WEBHOOK',
    'CUSTOMCO_API',
    'SPX_TH',
    'BOLLORE_LOGISTICS',
    'CLICKLINK_SFTP',
    'M3LOGISTICS',
    'VNPOST_API',
    'AXLEHIRE_FTP',
    'SHADOWFAX',
    'MYHERMES_UK_API',
    'DAIICHI',
    'MENSAJEROSURBANOS_API',
    'POLARSPEED',
    'IDEXPRESS_ID',
    'PAYO',
    'WHISTL_SFTP',
    'INTEX_DE',
    'TRANS2U',
    'PRODUCTCAREGROUP_SFTP',
    'BIGSMART',
    'EXPEDITORS_API_REF',
    'AITWORLDWIDE_API',
    'WORLDCOURIER',
    'QUIQUP',
    'AGEDISS_SFTP',
    'ANDREANI_API',
    'CRLEXPRESS',
    'SMARTCAT',
    'CROSSFLIGHT',
    'PROCARRIER',
    'DHL_REFERENCE_API',
    'SEINO_API',
    'WSPEXPRESS',
    'KRONOS',
    'TOTAL_EXPRESS_API',
    'PARCLL',
    'XPEDIGO',
    'STAR_TRACK_WEBHOOK',
    'GPOST',
    'UCS',
    'DMFGROUP',
    'COORDINADORA_API',
    'MARKEN',
    'NTL',
    'REDJEPAKKETJE',
    'ALLIED_EXPRESS_FTP',
    'MONDIALRELAY_ES',
    'NAEKO_FTP',
    'MHI',
    'SHIPPIFY',
    'MALCA_AMIT_API',
    'JTEXPRESS_SG_API',
    'DACHSER_WEB',
    'FLIGHTLG',
    'CAGO',
    'COM1EXPRESS',
    'TONAMI_FTP',
    'PACKFLEET',
    'PUROLATOR_INTERNATIONAL',
    'WINESHIPPING_WEBHOOK',
    'DHL_ES_SFTP',
    'PCHOME_API',
    'CESKAPOSTA_API',
    'GORUSH',
    'HOMERUNNER',
    'AMAZON_ORDER',
    'EFWNOW_API',
    'CBL_LOGISTICA_API',
    'NIMBUSPOST',
    'LOGWIN_LOGISTICS',
    'NOWLOG_API',
    'DPD_NL',
    'GODEPENDABLE',
    'ESDEX',
    'LOGISYSTEMS_SFTP',
    'EXPEDITORS',
    'SNTGLOBAL_API',
    'SHIPX',
    'QINTL_API',
    'PACKS',
    'POSTNL_INTERNATIONAL',
    'AMAZON_EMAIL_PUSH',
    'DHL_API',
    'SPX',
    'AXLEHIRE',
    'ICSCOURIER',
    'DIALOGO_LOGISTICA',
    'SHUNBANG_EXPRESS',
    'TCS_API',
    'SF_EXPRESS_CN',
    'PACKETA',
    'SIC_TELIWAY',
    'MONDIALRELAY_FR',
    'INTIME_FTP',
    'JD_EXPRESS',
    'FASTBOX',
    'PATHEON',
    'INDIA_POST',
    'TIPSA_REF',
    'ECOFREIGHT',
    'VOX',
    'DIRECTFREIGHT_AU_REF',
    'BESTTRANSPORT_SFTP',
    'AUSTRALIA_POST_API',
    'FRAGILEPAK_SFTP',
    'FLIPXP',
    'VALUE_WEBHOOK',
    'DAESHIN',
    'SHERPA',
    'MWD_API',
    'SMARTKARGO',
    'DNJ_EXPRESS',
    'GOPEOPLE',
    'MYSENDLE_API',
    'ARAMEX_API',
    'PIDGE',
    'THAIPARCELS',
    'PANTHER_REFERENCE_API',
    'POSTAPLUS',
    'BUFFALO',
    'U_ENVIOS',
    'ELITE_CO',
    'ROCHE_INTERNAL_SFTP',
    'DBSCHENKER_ICELAND',
    'TNT_FR_REFERENCE',
    'NEWGISTICSAPI',
    'GLOVO',
    'GWLOGIS_API',
    'SPREETAIL_API',
    'MOOVA',
    'PLYCONGROUP',
    'USPS_WEBHOOK',
    'REIMAGINEDELIVERY',
    'EDF_FTP',
    'DAO365',
    'BIOCAIR_FTP',
    'RANSA_WEBHOOK',
    'SHIPXPRES',
    'COURANT_PLUS_API',
    'SHIPA',
    'HOMELOGISTICS',
    'DX',
    'POSTE_ITALIANE_PACCOCELERE',
    'TOLL_WEBHOOK',
    'LCTBR_API',
    'DX_FREIGHT',
    'DHL_SFTP',
    'SHIPROCKET',
    'UBER_WEBHOOK',
    'STATOVERNIGHT',
    'BURD',
    'FASTSHIP',
    'IBVENTURE_WEBHOOK',
    'GATI_KWE_API',
    'CRYOPDP_FTP',
    'HUBBED',
    'TIPSA_API',
    'ARASKARGO',
    'THIJS_NL',
    'ATSHEALTHCARE_REFERENCE',
    '99MINUTOS',
    'HELLENIC_POST',
    'HSM_GLOBAL',
    'MNX',
    'NMTRANSFER',
    'LOGYSTO',
    'INDIA_POST_INT',
    'AMAZON_FBA_SWISHIP_IN',
    'SRT_TRANSPORT',
    'BOMI',
    'DELIVERR_SFTP',
    'HSDEXPRESS',
    'SIMPLETIRE_WEBHOOK',
    'HUNTER_EXPRESS_SFTP',
    'UPS_API',
    'WOOYOUNG_LOGISTICS_SFTP',
    'PHSE_API',
    'WISH_EMAIL_PUSH',
    'NORTHLINE',
    'MEDAFRICA',
    'DPD_AT_SFTP',
    'ANTERAJA',
    'DHL_GLOBAL_FORWARDING_API',
    'LBCEXPRESS_API',
    'SIMSGLOBAL',
    'CDLDELIVERS',
    'TYP',
    'TESTING_COURIER_WEBHOOK',
    'PANDAGO_API',
    'ROYAL_MAIL_FTP',
    'THUNDEREXPRESS',
    'SECRETLAB_WEBHOOK',
    'SETEL',
    'JD_WORLDWIDE',
    'DPD_RU_API',
    'ARGENTS_WEBHOOK',
    'POSTONE',
    'TUSKLOGISTICS',
    'RHENUS_UK_API',
    'TAQBIN_SG_API',
    'INNTRALOG_SFTP',
    'DAYROSS',
    'CORREOSEXPRESS_API',
    'INTERNATIONAL_SEUR_API',
    'YODEL_API',
    'HEROEXPRESS',
    'DHL_SUPPLYCHAIN_IN',
    'URGENT_CARGUS',
    'FRONTDOORCORP',
    'JTEXPRESS_PH',
    'PARCELSTARS_WEBHOOK',
    'DPD_SK_SFTP',
    'MOVIANTO',
    'OZEPARTS_SHIPPING',
    'KARGOMKOLAY',
    'TRUNKRS',
    'OMNIRPS_WEBHOOK',
    'CHILEXPRESS',
    'TESTING_COURIER',
    'JNE_API',
    'BJSHOMEDELIVERY_FTP',
    'DEXPRESS_WEBHOOK',
    'USPS_API',
    'TRANSVIRTUAL',
    'SOLISTICA_API',
    'CHIENVENTURE_WEBHOOK',
    'DPD_UK_SFTP',
    'INPOST_UK',
    'JAVIT',
    'ZTO_DOMESTIC',
    'DHL_GT_API',
    'CEVA_TRACKING',
    'KOMON_EXPRESS',
    'EASTWESTCOURIER_FTP',
    'DANNIAO',
    'SPECTRAN',
    'DELIVER_IT',
    'RELAISCOLIS',
    'GLS_SPAIN_API',
    'POSTPLUS',
    'AIRTERRA',
    'GIO_ECOURIER_API',
    'DPD_CH_SFTP',
    'FEDEX_API',
    'INTERSMARTTRANS',
    'HERMES_UK_SFTP',
    'EXELOT_FTP',
    'DHL_PA_API',
    'VIRTRANSPORT_SFTP',
    'WORLDNET',
    'INSTABOX_WEBHOOK',
    'KNG',
    'FLASHEXPRESS_WEBHOOK',
    'MAGYAR_POSTA_API',
    'WESHIP_API',
    'OHI_WEBHOOK',
    'MUDITA',
    'BLUEDART_API',
    'T_CAT_API',
    'ADS',
    'HERMES_IT',
    'FITZMARK_API',
    'POSTI_API',
    'SMSA_EXPRESS_WEBHOOK',
    'TAMERGROUP_WEBHOOK',
    'LIVRAPIDE',
    'NIPPON_EXPRESS',
    'BETTERTRUCKS',
    'FAN',
    'PB_USPSFLATS_FTP',
    'PARCELRIGHT',
    'ITHINKLOGISTICS',
    'KERRY_EXPRESS_TH_WEBHOOK',
    'ECOUTIER',
    'SHOWL',
    'BRT_IT_API',
    'RIXONHK_API',
    'DBSCHENKER_API',
    'ILYANGLOGIS',
    'MAIL_BOX_ETC',
    'WESHIP',
    'DHL_GLOBAL_MAIL_API',
    'ACTIVOS24_API',
    'ATSHEALTHCARE',
    'LUWJISTIK',
    'GW_WORLD',
    'FAIRSENDEN_API',
    'SERVIP_WEBHOOK',
    'SWISHIP',
    'TANET',
    'HOTSIN_CARGO',
    'DIREX',
    'HUANTONG',
    'IMILE_API',
    'AUEXPRESS',
    'NYTLOGISTICS',
    'DSV_REFERENCE',
    'NOVOFARMA_WEBHOOK',
    'AITWORLDWIDE_SFTP',
    'SHOPOLIVE',
    'FNF_ZA',
    'DHL_ECOMMERCE_GC',
    'FETCHR',
    'STARLINKS_API',
    'YYEXPRESS',
    'SERVIENTREGA',
    'HANJIN',
    'SPANISH_SEUR_FTP',
    'DX_B2B_CONNUM',
    'HELTHJEM_API',
    'INEXPOST',
    'A2B_BA',
    'RHENUS_GROUP',
    'SBERLOGISTICS_RU',
    'MALCA_AMIT',
    'PPL',
    'OSM_WORLDWIDE_SFTP',
    'ACILOGISTIX',
    'OPTIMACOURIER',
    'NOVA_POSHTA_API',
    'LOGGI',
    'YIFAN',
    'MYDYNALOGIC',
    'MORNINGLOBAL',
    'CONCISE_API',
    'FXTRAN',
    'DELIVERYOURPARCEL_ZA',
    'UPARCEL',
    'MOBI_BR',
    'LOGINEXT_WEBHOOK',
    'EMS',
    'SPEEDY',
    'ZOOM_RED',
    'NAVLUNGO',
    'CASTLEPARCELS',
    'WEEE',
    'PACKALY',
    'YUNHUIPOST',
    'YOUPARCEL',
    'LEMAN',
    'MOOVIN',
    'URB_IT',
    'MULTIENTREGAPANAMA',
    'JUSDASR',
    'DISCOUNTPOST',
    'RHENUS_UK',
    'SWISHIP_JP',
    'GLS_US',
    'SMTL',
    'EMEGA',
    'EXPRESSONE_SV',
    'HEPSIJET',
    'WELIVERY',
    'BRINGER',
    'EASYROUTES',
    'MRW',
    'RPM',
    'DPD_PRT',
    'GLS_ROMANIA',
    'LMPARCEL',
    'GTAGSM',
    'DOMINO',
    'ESHIPPER',
    'TRANSPAK',
    'XINDUS',
    'AOYUE',
    'EASYPARCEL',
    'EXPRESSONE',
    'SENDEO_KARGO',
    'SPEEDAF',
    'ETOWER',
    'GCX',
    'NINJAVAN_VN',
    'ALLEGRO',
    'JUMPPOINT',
    'SHIPGLOBAL_US',
    'KINISI',
    'OAKH',
    'AWEST',
    'BARSAN',
    'ENERGOLOGISTIC',
    'MADROOEX',
    'GOBOLT',
    'SWISS_UNIVERSAL_EXPRESS',
    'IORDIRECT',
    'XMSZM',
    'GLS_HUN',
    'SENDY',
    'BRAUNSEXPRESS',
    'GRANDSLAMEXPRESS',
    'XGS',
    'OTSCHILE',
    'PACK_UP',
    'PARCELSTARS',
    'TEAMEXPRESSLLC',
    'ASYADEXPRESS',
    'TDN',
    'EARLYBIRD',
    'CACESA',
    'PARCELJET',
    'MNG_KARGO',
    'SUPERPACKLINE',
    'SPEEDX',
    'VESYL',
    'SKYKING',
    'DIRMENSAJERIA',
    'NETLOGIXGROUP',
    'ZYOU',
    'JAWAR',
    'AGSYSTEMS',
    'GPS',
    'PTT_KARGO',
    'MAERGO',
    'ARIHANTCOURIER',
    'VTFE',
    'YUNANT',
    'URBIFY',
    'PACK_MAN',
    'LIEFERGRUN',
    'OBIBOX',
    'PAIKEDA',
    'SCOTTY',
    'INTELCOM_CA',
    'SWE',
    'ASENDIA',
    'DPD_AT',
    'RELAY',
    'ATA',
    'SKYEXPRESS_INTERNATIONAL',
    'SURAT_KARGO',
    'SGLINK',
    'FLEETOPTICSINC',
    'SHOPLINE',
    'PIGGYSHIP',
    'LOGOIX',
    'KOLAY_GELSIN',
    'ASSOCIATED_COURIERS',
    'UPS_CHECKER',
    'WINESHIPPING',
    'SPEDISCI',
    'FOURKITES',
    'ETONAS',
    'FINMILE',
    'UNIUNI',
    'RODONAVES',
    'INPOST_IT',
    'TFORCE_FREIGHT',
    'RICHMOM',
    'FRANCO',
    'ECPARCEL',
    'FEDEX_CHINA',
    'GOFO_EXPRESS',
    'SHIPBOB',
    'JERSEYPOST_ATLAS',
    'CORETRAILS',
    'RHENUS_ITALY',
    'JADLOG',
    'JITSU',
    'YANWEN_EXPRESS',
    'DASHLINK',
    'SEINO_SUPER_EXPRESS',
    'FLOSHIP',
    'METROSCG',
    'SENDPARCEL',
    'P2P',
    'CN_EXPRESS',
    'CIRROTRACK',
    'LAND_LOGISTICS',
    'VEHO',
    'MEDLINE',
    'VDTRACK',
    'SINO_SCM',
    '3PE_EXPRESS',
    'SWIFTX',
    'SFYDEXPRESS',
    'TOPTRANS',
    'OTHER',
  ])
  .meta({
    description:
      'The carrier for the shipment. Some carriers have a global version as well as local subsidiaries. The subsidiaries are repeated over many countries and might also have an entry in the global list. Choose the carrier for your country. If the carrier is not available for your country, choose the global version of the carrier. If your carrier name is not in the list, set `carrier` to `OTHER` and set carrier name in `carrier_name_other`. For allowed values, see <a href="/docs/tracking/reference/carriers/">Carriers</a>.',
  })
  .meta({ ref: 'shipment_carrier' })

export type ShipmentCarrier = z.infer<typeof ShipmentCarrierSchema>

export const ShipmentTrackerSchema = z
  .object({
    tracking_number: z
      .string()
      .regex(/^[\S\s]*$/)
      .min(1)
      .max(64)
      .meta({
        description: 'The tracking number for the shipment. This property supports Unicode.',
      }),
    carrier: ShipmentCarrierSchema,
    carrier_name_other: z
      .string()
      .regex(/^[\S\s]*$/)
      .min(1)
      .max(64)
      .meta({
        description:
          'The name of the carrier for the shipment. Provide this value only if the carrier parameter is OTHER. This property supports Unicode.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The tracking information for a shipment.' })
  .meta({ ref: 'shipment_tracker' })

export type ShipmentTracker = z.infer<typeof ShipmentTrackerSchema>

export const OrderTrackerRequestSchema = z
  .intersection(
    ShipmentTrackerSchema,
    z
      .object({
        capture_id: z
          .string()
          .regex(/^[a-zA-Z0-9]*$/)
          .min(1)
          .max(50)
          .meta({ description: 'The PayPal capture ID.' }),
        notify_payer: z
          .boolean()
          .default(false)
          .meta({
            description:
              "If true, PayPal will send an email notification to the payer of the PayPal transaction. The email contains the tracking details provided through the Orders tracking API request. Independent of any value passed for `notify_payer`, the payer may receive tracking notifications within the PayPal app, based on the user's notification preferences.",
          })
          .exactOptional(),
        items: z
          .array(
            z.intersection(
              TrackerItemSchema,
              z.any().meta({ description: 'Items in a shipment.' }),
            ),
          )
          .min(0)
          .max(32767)
          .meta({ description: 'An array of details of items in the shipment.' })
          .exactOptional(),
      })
      .meta({ description: 'The tracking details of an order.' }),
  )
  .meta({ description: 'The tracking details of an order.' })
  .meta({ ref: 'order_tracker_request' })

export type OrderTrackerRequest = z.infer<typeof OrderTrackerRequestSchema>

export const OrderUpdateCallbackRequestSchema = z
  .object({
    id: z
      .string()
      .regex(/^[A-Z0-9-]+$/)
      .min(1)
      .max(36)
      .meta({ description: 'The ID of the order.', readOnly: true })
      .exactOptional(),
    shipping_address: z
      .intersection(
        AddressPortableSchema,
        z
          .any()
          .refine(
            (val) =>
              !z.union([z.any(), z.any(), z.any(), z.any(), z.any(), z.any()]).safeParse(val)
                .success,
          )
          .meta({
            description:
              'Redacted shipping address to be used for shipping options and tax calculations.',
          }),
      )
      .exactOptional(),
    shipping_option: z
      .intersection(
        ShippingOptionSchema,
        z.any().meta({ description: 'Buyer selected shipping option.' }),
      )
      .exactOptional(),
    purchase_units: z
      .array(z.intersection(PurchaseUnitRequestSchema, z.any()))
      .length(1)
      .meta({
        description:
          'An array of purchase units. At present only 1 purchase_unit is supported. Each purchase unit establishes a contract between a payer and the payee. Each purchase unit represents either a full or partial order that the payer intends to purchase from the payee.',
      }),
  })
  .meta({
    description: 'Shipping Options Callback request. This will be implemented by the merchants.',
  })
  .meta({ ref: 'order_update_callback_request' })

export type OrderUpdateCallbackRequest = z.infer<typeof OrderUpdateCallbackRequestSchema>

export const OrderUpdateCallbackResponseSchema = z
  .object({
    id: z
      .string()
      .regex(/^[A-Z0-9-]+$/)
      .min(1)
      .max(36)
      .meta({ description: 'The ID of the order.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Returns the updated shipping options for an order.' })
  .meta({ ref: 'order_update_callback_response' })

export type OrderUpdateCallbackResponse = z.infer<typeof OrderUpdateCallbackResponseSchema>

export const OrderUpdateCallbackErrorResponseDetailsSchema = z
  .object({
    field: z
      .string()
      .regex(/^.*$/)
      .min(0)
      .max(256)
      .meta({
        description:
          "The field that caused the error. If this field is in the body, set this value to the field's JSON pointer value. Required for client-side errors.",
      })
      .exactOptional(),
    value: z
      .string()
      .regex(/^.*$/)
      .min(0)
      .max(1024)
      .meta({ description: 'The value of the field that caused the error.' })
      .exactOptional(),
    issue: z
      .string()
      .regex(/^.*$/)
      .min(0)
      .max(256)
      .meta({ description: 'The unique, fine-grained application-level error code.' }),
  })
  .meta({ description: 'The error details. Required for client-side `4XX` errors.' })
  .meta({ ref: 'order_update_callback_error_response_details' })

export type OrderUpdateCallbackErrorResponseDetails = z.infer<
  typeof OrderUpdateCallbackErrorResponseDetailsSchema
>

export const OrderUpdateCallbackErrorResponseSchema = z
  .object({
    name: z
      .string()
      .regex(/^.*$/)
      .min(1)
      .max(256)
      .meta({ description: 'The human-readable, unique name of the error.' }),
    message: z
      .string()
      .regex(/^.*$/)
      .min(1)
      .max(2048)
      .meta({ description: 'The message that describes the error.' })
      .exactOptional(),
    details: z
      .array(OrderUpdateCallbackErrorResponseDetailsSchema)
      .min(1)
      .max(100)
      .meta({ description: 'An array of additional details about the error.' })
      .exactOptional(),
  })
  .meta({ description: 'The error details.' })
  .meta({ ref: 'order_update_callback_error_response' })

export type OrderUpdateCallbackErrorResponse = z.infer<
  typeof OrderUpdateCallbackErrorResponseSchema
>

export const PaypalClientMetadataIdParamsSchema = resolver(GuidSchema)
export const AuthorizationParamsSchema = resolver(StandardHeaderSchemaSchema)
export const PaypalAuthAssertionParamsSchema = resolver(
  z
    .string()
    .regex(/^.*$/)
    .min(1)
    .max(10000)
    .meta({
      description:
        'Header for an API client-provided JWT assertion that identifies the merchant. Establishing the consent to act-on-behalf of a merchant is a prerequisite for using this header.',
    }),
)

export const Oauth2SecurityScheme = {
  type: 'oauth2',
  description: 'Oauth 2.0 authentication',
  flows: {
    clientCredentials: {
      tokenUrl: 'https://api-m.paypal.com/v1/oauth2/token',
      scopes: {
        'https://uri.paypal.com/services/payments/payment':
          'Manage payments and checkout workflow.',
        'https://uri.paypal.com/services/payments/payment/reference-transaction':
          'Permission to initiate reference transaction',
        'https://uri.paypal.com/services/payments/initiatepayment':
          'Initiates payments and checkout workflows.',
        'https://uri.paypal.com/services/payments/orders/deprecating-jssdk-migration-for-limited-merchants':
          'Allows client-side integration on Create, Get, Patch, Authorize & Capture Order endpoints.',
        'https://uri.paypal.com/services/payments/orders/client_sdk_orders_api':
          'Enables secure client-side integration on confirm payment source endpoint',
        'https://uri.paypal.com/services/payments/orders/provision-card':
          'Manage card provisioning merchants.',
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
export const _204ResponseResponse = { description: 'No Content.' }
