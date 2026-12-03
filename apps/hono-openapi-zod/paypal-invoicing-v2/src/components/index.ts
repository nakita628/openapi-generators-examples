import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const _400Schema = z
  .object({
    details: z
      .array(
        z.union([
          z.object({
            issue: z.literal('INVALID_INTEGER_MAX_VALUE').exactOptional(),
            description: z.literal('Value exceeds max value.').exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_INTEGER_MIN_VALUE').exactOptional(),
            description: z.literal('Value less than minimum value.').exactOptional(),
          }),
        ]),
      )
      .exactOptional(),
  })
  .meta({ ref: '400' })

export type _400 = z.infer<typeof _400Schema>

export const _403Schema = z
  .object({
    details: z
      .array(
        z.union([
          z.object({
            issue: z.literal('PERMISSION_DENIED').exactOptional(),
            description: z
              .literal('The requested invoice is not associated with the requested user.')
              .exactOptional(),
          }),
        ]),
      )
      .exactOptional(),
  })
  .meta({ ref: '403' })

export type _403 = z.infer<typeof _403Schema>

export const _422Schema = z
  .object({
    details: z
      .array(
        z.union([
          z.object({
            issue: z.literal('USER_NOT_FOUND').exactOptional(),
            description: z
              .literal('User is not associated with paypal based on invoicer email.')
              .exactOptional(),
          }),
        ]),
      )
      .exactOptional(),
  })
  .meta({ ref: '422' })

export type _422 = z.infer<typeof _422Schema>

export const AddressDetailsSchema = z
  .object({
    street_number: z.string().max(100).meta({ description: 'The street number.' }).exactOptional(),
    street_name: z
      .string()
      .max(100)
      .meta({ description: 'The street name. Just `Drury` in `Drury Lane`.' })
      .exactOptional(),
    street_type: z
      .string()
      .max(100)
      .meta({
        description: 'The street type. For example, avenue, boulevard, road, or expressway.',
      })
      .exactOptional(),
    delivery_service: z
      .string()
      .max(100)
      .meta({
        description: 'The delivery service. Post office box, bag number, or post office name.',
      })
      .exactOptional(),
    building_name: z
      .string()
      .max(100)
      .meta({
        description:
          'A named locations that represents the premise. Usually a building name or number or collection of buildings with a common name or number. For example, <code>Craven House</code>.',
      })
      .exactOptional(),
    sub_building: z
      .string()
      .max(100)
      .meta({
        description:
          'The first-order entity below a named building or location that represents the sub-premises. Usually a single building within a collection of buildings with a common name. Can be a flat, story, floor, room, or apartment.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The non-portable additional address details that are sometimes needed for compliance, risk, or other scenarios where fine-grain address information might be needed. Not portable with common third party and open source. Redundant with core fields.<br/>For example, `address_portable.address_line_1` is usually a combination of `address_details.street_number`, `street_name`, and `street_type`.',
  })
  .meta({ ref: 'address_details' })

export type AddressDetails = z.infer<typeof AddressDetailsSchema>

export const CountryCodeSchema = z
  .string()
  .regex(/^([A-Z]{2}|C2)$/)
  .length(2)
  .meta({
    description:
      'The [two-character ISO 3166-1 code](/api/rest/reference/country-codes/) that identifies the country or region.<blockquote><strong>Note:</strong> The country code for Great Britain is <code>GB</code> and not <code>UK</code> as used in the top-level domain names for that country. Use the `C2` country code for China worldwide for comparable uncontrolled price (CUP) method, bank card, and cross-border transactions.</blockquote>',
  })
  .meta({ ref: 'country_code' })

export type CountryCode = z.infer<typeof CountryCodeSchema>

export const AddressPortableSchema = z
  .object({
    address_line_1: z
      .string()
      .max(300)
      .meta({
        description:
          'The first line of the address. For example, number or street. For example, `173 Drury Lane`. Required for data entry and compliance and risk checks. Must contain the full address.',
      })
      .exactOptional(),
    address_line_2: z
      .string()
      .max(300)
      .meta({
        description: 'The second line of the address. For example, suite or apartment number.',
      })
      .exactOptional(),
    address_line_3: z
      .string()
      .max(100)
      .meta({
        description:
          'The third line of the address, if needed. For example, a street complement for Brazil, direction text, such as `next to Walmart`, or a landmark in an Indian address.',
      })
      .exactOptional(),
    admin_area_4: z
      .string()
      .max(100)
      .meta({
        description:
          'The neighborhood, ward, or district. Smaller than `admin_area_level_3` or `sub_locality`. Value is:<ul><li>The postal sorting code for Guernsey and many French territories, such as French Guiana.</li><li>The fine-grained administrative levels in China.</li></ul>',
      })
      .exactOptional(),
    admin_area_3: z
      .string()
      .max(100)
      .meta({
        description:
          'A sub-locality, suburb, neighborhood, or district. Smaller than `admin_area_level_2`. Value is:<ul><li>Brazil. Suburb, bairro, or neighborhood.</li><li>India. Sub-locality or district. Street name information is not always available but a sub-locality or district can be a very small area.</li></ul>',
      })
      .exactOptional(),
    admin_area_2: z
      .string()
      .max(120)
      .meta({ description: 'A city, town, or village. Smaller than `admin_area_level_1`.' })
      .exactOptional(),
    admin_area_1: z
      .string()
      .max(300)
      .meta({
        description:
          'The highest level sub-division in a country, which is usually a province, state, or ISO-3166-2 subdivision. Format for postal delivery. For example, `CA` and not `California`. Value, by country, is:<ul><li>UK. A county.</li><li>US. A state.</li><li>Canada. A province.</li><li>Japan. A prefecture.</li><li>Switzerland. A kanton.</li></ul>',
      })
      .exactOptional(),
    postal_code: z
      .string()
      .max(60)
      .meta({
        description:
          'The postal code, which is the zip code or equivalent. Typically required for countries with a postal code or an equivalent. See [postal code](https://en.wikipedia.org/wiki/Postal_code).',
      })
      .exactOptional(),
    country_code: CountryCodeSchema,
    address_details: AddressDetailsSchema.exactOptional(),
  })
  .meta({
    description:
      'The portable international postal address. Maps to [AddressValidationMetadata](https://github.com/googlei18n/libaddressinput/wiki/AddressValidationMetadata) and HTML 5.1 [Autofilling form controls: the autocomplete attribute](https://www.w3.org/TR/html51/sec-forms.html#autofilling-form-controls-the-autocomplete-attribute).',
  })
  .meta({ ref: 'address_portable' })

export type AddressPortable = z.infer<typeof AddressPortableSchema>

export const AddressPortableListSchema = z
  .array(AddressPortableSchema)
  .min(0)
  .max(2147483647)
  .meta({ description: "An array of addresses in the user's PayPal profile.", readOnly: true })
  .meta({ ref: 'address_portable_list' })

export type AddressPortableList = z.infer<typeof AddressPortableListSchema>

export const PercentageSchema = z
  .string()
  .regex(/^((-?[0-9]+)|(-?([0-9]+)?[.][0-9]+))$/)
  .meta({
    description:
      'The percentage, as a fixed-point, signed decimal number. For example, define a 19.99% interest rate as `19.99`.',
  })
  .meta({ ref: 'percentage' })

export type Percentage = z.infer<typeof PercentageSchema>

export const CurrencyCodeSchema = z
  .string()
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

export const DiscountSchema = z
  .object({
    percent: PercentageSchema.meta({
      description:
        'The discount as a percentage value. Value is from `0` to `100`. Supports up to five decimal places.',
    }).exactOptional(),
    amount: MoneySchema.meta({
      description:
        'The invoice level discount amount. Value is from `0` to `1000000`. Supports up to two decimal places.',
    }).exactOptional(),
  })
  .meta({
    description:
      'The discount as a percent or amount at invoice level. The invoice discount amount is subtracted from the item total.',
  })
  .meta({ ref: 'discount' })

export type Discount = z.infer<typeof DiscountSchema>

export const AggregatedDiscountSchema = z
  .object({
    invoice_discount: DiscountSchema.meta({
      description:
        'The discount as a percent or amount at invoice level. The invoice discount amount is subtracted from the item total.',
    }).exactOptional(),
    item_discount: MoneySchema.meta({
      description:
        'The discount as a percent or amount at item level. The item discount amount is subtracted from each item amount.',
    }).exactOptional(),
  })
  .meta({
    description:
      'The discount. Can be an item- or invoice-level discount, or both. Can be applied as a percent or amount. If you provide both amount and percent, amount takes precedent.',
  })
  .meta({ ref: 'aggregated_discount' })

export type AggregatedDiscount = z.infer<typeof AggregatedDiscountSchema>

export const AmountRangeSchema = z
  .object({
    lower_amount: MoneySchema.meta({ description: 'The lower limit of the amount range.' }),
    upper_amount: MoneySchema.meta({ description: 'The upper limit of the amount range.' }),
  })
  .meta({ description: 'The amount range.' })
  .meta({ ref: 'amount_range' })

export type AmountRange = z.infer<typeof AmountRangeSchema>

export const TaxSchema = z
  .object({
    name: z
      .string()
      .regex(/^[\s\S]*$/)
      .min(0)
      .max(100)
      .meta({ description: 'The name of the tax applied on the invoice items.' }),
    percent: PercentageSchema.meta({
      description: 'The tax rate. Value is from `0` to `100`. Supports up to five decimal places.',
    }),
    amount: MoneySchema.meta({
      description: 'The calculated tax amount. The tax amount is added to the item total.',
      readOnly: true,
    }).exactOptional(),
    tax_note: z
      .string()
      .regex(/^[\s\S]*$/)
      .min(0)
      .max(40)
      .meta({ description: 'The tax note used to track the tax related data.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The tax information. Includes the tax name and tax rate of invoice items. The tax amount is added to the item total.',
  })
  .meta({ ref: 'tax' })

export type Tax = z.infer<typeof TaxSchema>

export const ShippingCostSchema = z
  .object({
    amount: MoneySchema.meta({
      description:
        'The shipping amount. Value is from `0` to `1000000`. Supports up to two decimal places.',
    }).exactOptional(),
    tax: TaxSchema.meta({ description: 'The tax associated with the shipping.' }).exactOptional(),
  })
  .meta({ description: 'The shipping fee for all items. Includes tax on shipping.' })
  .meta({ ref: 'shipping_cost' })

export type ShippingCost = z.infer<typeof ShippingCostSchema>

export const CustomAmountSchema = z
  .object({
    label: z
      .string()
      .regex(/^[\S\s]*$/)
      .min(0)
      .max(50)
      .meta({ description: 'The label to the custom amount of the invoice.' }),
    amount: MoneySchema.meta({
      description:
        'The custom amount value. Value is from `-1000000` to `1000000`. Supports up to two decimal places.',
    }).exactOptional(),
  })
  .meta({
    description:
      'The custom amount to apply to an invoice. If you include a label, you must include a custom amount.',
  })
  .meta({ ref: 'custom_amount' })

export type CustomAmount = z.infer<typeof CustomAmountSchema>

export const AmountWithBreakdownSchema = z
  .object({
    item_total: MoneySchema.meta({
      description:
        'The subtotal for all items. Must equal the sum of (`items[].unit_amount` * `items[].quantity`) for all items.',
    }).exactOptional(),
    discount: AggregatedDiscountSchema.meta({
      description:
        'The discount can be at the item or invoice level, or both. Can be applied as a percent or amount. If you provide both amount and percent, amount takes precedent.',
    }).exactOptional(),
    tax_total: MoneySchema.meta({
      description: 'The aggregated amount of the item and shipping taxes.',
    }).exactOptional(),
    shipping: ShippingCostSchema.meta({
      description: 'The shipping fee for all items. Includes tax on shipping.',
    }).exactOptional(),
    custom: CustomAmountSchema.meta({
      description:
        'The custom amount to apply to an invoice. If you include a label, you must include the custom amount.',
    }).exactOptional(),
  })
  .meta({
    description:
      'The breakdown of the amount. Includes total item amount, total tax amount, custom amount, and shipping and discounts, if any.',
  })
  .meta({ ref: 'amount_with_breakdown' })

export type AmountWithBreakdown = z.infer<typeof AmountWithBreakdownSchema>

export const AmountSummaryDetailSchema = z
  .object({
    currency_code: CurrencyCodeSchema.exactOptional(),
    value: z
      .string()
      .regex(/^((-?[0-9]+)|(-?([0-9]+)?[.][0-9]+))$/)
      .min(0)
      .max(32)
      .meta({
        description:
          'The value, which might be:<ul><li>An integer for currencies like `JPY` that are not typically fractional.</li><li>A decimal fraction for currencies like `TND` that are subdivided into thousandths.</li></ul>For the required number of decimal places for a currency code, see [Currency Codes](/docs/integration/direct/rest/currency-codes/).',
      })
      .exactOptional(),
    breakdown: AmountWithBreakdownSchema.meta({
      description:
        'The breakdown of the amount. Breakdown provides details such as total item amount, total tax amount, custom amount, shipping and discounts, if any.',
    }).exactOptional(),
  })
  .meta({
    description: 'The invoice amount summary of item total, discount, tax total, and shipping.',
  })
  .meta({ ref: 'amount_summary_detail' })

export type AmountSummaryDetail = z.infer<typeof AmountSummaryDetailSchema>

export const BusinessNameSchema = z
  .object({
    business_name: z
      .string()
      .max(300)
      .meta({ description: 'Required. The business name of the party.' })
      .exactOptional(),
  })
  .meta({ description: 'The business name of the party.' })
  .meta({ ref: 'business_name' })

export type BusinessName = z.infer<typeof BusinessNameSchema>

export const NameSchema = z
  .object({
    prefix: z
      .string()
      .max(140)
      .meta({ description: "The prefix, or title, to the party's name." })
      .exactOptional(),
    given_name: z
      .string()
      .max(140)
      .meta({ description: "When the party is a person, the party's given, or first, name." })
      .exactOptional(),
    surname: z
      .string()
      .max(140)
      .meta({
        description:
          "When the party is a person, the party's surname or family name. Also known as the last name. Required when the party is a person. Use also to store multiple surnames including the matronymic, or mother's, surname.",
      })
      .exactOptional(),
    middle_name: z
      .string()
      .max(140)
      .meta({
        description:
          "When the party is a person, the party's middle name. Use also to store multiple middle names including the patronymic, or father's, middle name.",
      })
      .exactOptional(),
    suffix: z
      .string()
      .max(140)
      .meta({ description: "The suffix for the party's name." })
      .exactOptional(),
    alternate_full_name: z
      .string()
      .max(300)
      .meta({
        description:
          "DEPRECATED. The party's alternate name. Can be a business name, nickname, or any other name that cannot be split into first, last name. Required when the party is a business.",
      })
      .exactOptional(),
    full_name: z
      .string()
      .max(300)
      .meta({ description: "When the party is a person, the party's full name." })
      .exactOptional(),
  })
  .meta({ description: 'The name of the party.' })
  .meta({ ref: 'name' })

export type Name = z.infer<typeof NameSchema>

export const ContactNameAddressSchema = z
  .intersection(
    BusinessNameSchema,
    z.object({
      name: NameSchema.meta({
        description: 'The first and Last name of the recipient.',
      }).exactOptional(),
      address: AddressPortableSchema.meta({
        description: 'The address of the recipient.',
      }).exactOptional(),
    }),
  )
  .meta({ description: 'The contact information of the user. Includes name and address.' })
  .meta({ ref: 'contact_name_address' })

export type ContactNameAddress = z.infer<typeof ContactNameAddressSchema>

export const RestrictiveEmailAddressSchema = z
  .string()
  .regex(
    /^(?!\.)(?:[A-Za-z0-9!#$&'*\/=?^`{|}~_%+-]|\.(?!\.)){1,64}(?<!\.)@(?:[A-Za-z0-9-]|\.(?!\.))+\.[a-zA-Z]{2,}$/,
  )
  .min(3)
  .max(254)
  .meta({
    description:
      "The internationalized email address with more restrictive rules. This version restricts the local-part to a dot-atom as defined in https://www.ietf.org/rfc/rfc5322.txt. It does not allow for a quoted-string or an obs-local-part. <ul><li>Allows alphanumeric and RFC-allowed special characters, !#$%&'*+-/=?^_`{|}~</li><li>Ensures that the local part does not start with dot (.), have consecutive dots, or end with dot. Ensures that the domain part does not have consecutive dots.</li><li>Ensures that the local part does not exceed 64 characters.</li></ul><blockquote><strong>Note:</strong> Up to 64 characters are allowed before and 255 characters are allowed after the <code>@</code> sign. However, the generally accepted maximum length for an email address is 254 characters. The pattern verifies that an unquoted <code>@</code> sign exists.</blockquote>",
  })
  .meta({ ref: 'restrictive_email_address' })

export type RestrictiveEmailAddress = z.infer<typeof RestrictiveEmailAddressSchema>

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

export const PhoneTypeSchema = z
  .enum(['FAX', 'HOME', 'MOBILE', 'OTHER', 'PAGER'])
  .meta({ description: 'The phone type.' })
  .meta({ ref: 'phone_type' })

export type PhoneType = z.infer<typeof PhoneTypeSchema>

export const PhoneDetailSchema = z
  .intersection(PhoneSchema, z.object({ phone_type: PhoneTypeSchema.exactOptional() }))
  .meta({ description: 'The phone details. Includes the phone number and type.' })
  .meta({ ref: 'phone_detail' })

export type PhoneDetail = z.infer<typeof PhoneDetailSchema>

export const DefinitionsPhoneDetailListSchema = z
  .array(PhoneDetailSchema)
  .meta({
    description: "The invoice recipient's phone numbers. Extension number is not supported.",
  })
  .meta({ ref: 'definitions-phone_detail_list' })

export type DefinitionsPhoneDetailList = z.infer<typeof DefinitionsPhoneDetailListSchema>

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

export const BillingInfoSchema = z
  .intersection(
    ContactNameAddressSchema,
    z.object({
      email_address: RestrictiveEmailAddressSchema.meta({
        description:
          'The invoice recipient email address. If you omit this value, the invoice is payable and a notification email is not sent.',
      }).exactOptional(),
      phones: DefinitionsPhoneDetailListSchema.exactOptional(),
      additional_info: z
        .string()
        .max(40)
        .meta({ description: 'Any additional information about the recipient.' })
        .exactOptional(),
      language: LanguageSchema.meta({
        description:
          "The language in which to show the invoice recipient's email message. Used only when the recipient does not have a PayPal account. If you omit the language and the recipient does not have a PayPal account, the email message is sent in the language of the merchant's PayPal account.",
      }).exactOptional(),
    }),
  )
  .meta({
    description:
      'The billing information of the invoice recipient. Includes name, address, email, phone, and language.',
  })
  .meta({ ref: 'billing_info' })

export type BillingInfo = z.infer<typeof BillingInfoSchema>

export const PartialPaymentSchema = z
  .object({
    allow_partial_payment: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Indicates whether the invoice allows a partial payment. If `false`, the invoice must be paid in full. If `true`, the invoice allows partial payments.<blockquote><strong>Note:</strong> This feature is not available for users in `India`, `Brazil`, or `Israel`.</blockquote>',
      })
      .exactOptional(),
    minimum_amount_due: MoneySchema.meta({
      description:
        'The minimum amount allowed for a partial payment. Valid only when `allow_partial_payment` is `true`.',
    }).exactOptional(),
  })
  .meta({
    description:
      'The partial payment details. Includes the minimum amount that the invoicer expects from the payer.',
  })
  .meta({ ref: 'partial_payment' })

export type PartialPayment = z.infer<typeof PartialPaymentSchema>

export const TemplateConfigurationSchema = z
  .object({
    tax_calculated_after_discount: z
      .boolean()
      .default(true)
      .meta({
        description:
          'Indicates whether the tax is calculated before or after a discount. If `false`, the tax is calculated before a discount. If `true`, the tax is calculated after a discount.',
      })
      .exactOptional(),
    tax_inclusive: z
      .boolean()
      .default(false)
      .meta({ description: 'Indicates whether the unit price includes tax.' })
      .exactOptional(),
    allow_tip: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Indicates whether the invoice enables the customer to enter a tip amount during payment. If `true`, the invoice shows a tip amount field so that the customer can enter a tip amount. If `false`, the invoice does not show a tip amount field.<blockquote><strong>Note:</strong> This feature is not available for users in `Hong Kong`, `Taiwan`, `India`, or `Japan`.</blockquote>',
      })
      .exactOptional(),
    partial_payment: PartialPaymentSchema.meta({
      description:
        'The partial payment details. Includes the minimum amount that the invoicer wants the payer to pay.',
    }).exactOptional(),
    has_conditional_rule: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Indicates whether conditional pricing rules are applied to the invoice. If `true`, pricing rules (such as discounts or surcharges based on specific conditions) are applied. If `false`, no conditional pricing rules are applied.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The template configuration details. Includes tax information, tip, and partial payment.',
  })
  .meta({ ref: 'template_configuration' })

export type TemplateConfiguration = z.infer<typeof TemplateConfigurationSchema>

export const ConfigurationSchema = z
  .intersection(
    TemplateConfigurationSchema,
    z.object({
      template_id: z
        .string()
        .max(30)
        .default('PayPal system template')
        .meta({
          description:
            "The template ID. The template determines the layout of the invoice. Includes which fields to show and hide.<blockquote><strong>Note:</strong> This is an optional field. If you wish to customize the invoice layout using a specific template, provide a valid template ID here. You can either use an existing template ID or create a new template via the create template API and then use the newly created template's ID.</blockquote>",
        })
        .exactOptional(),
    }),
  )
  .meta({
    description:
      'The invoice configuration details. Includes partial payment, tip, and tax calculated after discount.',
  })
  .meta({ ref: 'configuration' })

export type Configuration = z.infer<typeof ConfigurationSchema>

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

export const ConnectionSchema = z
  .object({
    platform_name: z
      .string()
      .regex(/^.*$/)
      .min(1)
      .max(64)
      .meta({
        description:
          'The name of the platform. This property supports Unicode. The pattern is not provided because the value is defined by an external party.',
      })
      .exactOptional(),
    last_sync_time: DateTimeSchema.meta({
      description:
        'The date and time when the resource is last synced with the accounting platform. This property supports Unicode.',
    }).exactOptional(),
    last_sync_status: z
      .enum(['IN_PROGRESS', 'SUCCESS', 'FAILED'])
      .meta({ description: 'The status of the last sync. This property supports Unicode.' })
      .exactOptional(),
  })
  .meta({ description: 'This lists last sync status and connection platform name.' })
  .meta({ ref: 'connection' })

export type Connection = z.infer<typeof ConnectionSchema>

export const ConnectionListSchema = z
  .array(ConnectionSchema)
  .min(1)
  .max(1000)
  .meta({ description: 'An array of connection-level details.' })
  .meta({ ref: 'connection_list' })

export type ConnectionList = z.infer<typeof ConnectionListSchema>

export const ConnectionsSchema = z
  .object({ connections: ConnectionListSchema.exactOptional() })
  .meta({
    description:
      'This object contains an array of connection details. It is used to load sync status for a user.',
  })
  .meta({ ref: 'connections' })

export type Connections = z.infer<typeof ConnectionsSchema>

export const ConnectionsListSchema = z
  .array(ConnectionsSchema)
  .min(1)
  .max(1000)
  .meta({ description: 'An array of connection-level details.' })
  .meta({ ref: 'connections_list' })

export type ConnectionsList = z.infer<typeof ConnectionsListSchema>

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

export const DateRangeSchema = z
  .object({
    start: DateNoTimeSchema.meta({
      description:
        'The start date of the range. Filters invoices by creation date, invoice date, due date, and payment date.',
    }),
    end: DateNoTimeSchema.meta({
      description:
        'The end date of the range. Filters invoices by creation date, invoice date, due date, and payment date.',
    }),
  })
  .meta({
    description:
      'The date range. Filters invoices by creation date, invoice date, due date, and payment date.',
  })
  .meta({ ref: 'date_range' })

export type DateRange = z.infer<typeof DateRangeSchema>

export const DateTimeRangeSchema = z
  .object({
    start: DateTimeSchema.meta({
      description:
        'The start date of the range. Filters invoices by creation date, invoice date, due date, and payment date.',
    }),
    end: DateTimeSchema.meta({
      description:
        'The end date of the range. Filters invoices by creation date, invoice date, due date, and payment date. <blockquote><strong>Note: The regular expression provides guidance but does not reject all invalid dates.</strong></blockquote><br/>Minimum length: 20.<br/>Maximum length: 64<br/>Pattern: <code>^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$</code>',
    }),
  })
  .meta({
    description:
      'The date and time range. Filters invoices by creation date, invoice date, due date, and payment date.',
  })
  .meta({ ref: 'date_time_range' })

export type DateTimeRange = z.infer<typeof DateTimeRangeSchema>

export const UnitOfMeasureSchema = z
  .enum(['QUANTITY', 'HOURS', 'AMOUNT'])
  .meta({ description: 'The unit of measure for the invoiced item.' })
  .meta({ ref: 'unit_of_measure' })

export type UnitOfMeasure = z.infer<typeof UnitOfMeasureSchema>

export const ItemSchema = z
  .object({
    id: z
      .string()
      .regex(/^[\S\s]*$/)
      .min(0)
      .max(22)
      .meta({ description: 'The ID of the invoice line item.', readOnly: true })
      .exactOptional(),
    name: z
      .string()
      .regex(/^[\S\s]*$/)
      .min(0)
      .max(200)
      .meta({ description: 'The item name for the invoice line item.' }),
    description: z
      .string()
      .regex(/^[\S\s]*$/)
      .min(0)
      .max(1000)
      .meta({ description: 'The item description for the invoice line item.' })
      .exactOptional(),
    quantity: z
      .string()
      .regex(/\d+(.\d{1,5})?$/)
      .min(0)
      .max(14)
      .meta({
        description:
          'The quantity of the item that the invoicer provides to the payer. Value is from `-1000000` to `1000000`. Supports up to five decimal places.',
      }),
    unit_amount: MoneySchema.meta({
      description:
        'The unit price of the item. This does not include tax and discount. Value is from `-1000000` to `1000000`. Supports up to two decimal places.',
    }),
    tax: TaxSchema.meta({
      description:
        'The tax associated with the item. The tax amount is added to the item total. Value is from `0` to `100`. Supports up to five decimal places.',
    }).exactOptional(),
    item_date: DateNoTimeSchema.meta({
      description:
        'The date when the item or service was provided, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). For example, *yyyy*-*MM*-*dd*T*z*.',
    }).exactOptional(),
    discount: DiscountSchema.meta({
      description:
        'Discount as a percent or amount at invoice level. The invoice discount amount is subtracted from the item total.',
    }).exactOptional(),
    unit_of_measure: UnitOfMeasureSchema.meta({
      description:
        'The unit of measure for the invoiced item. For `AMOUNT` the `unit_amount` and `quantity` are not shown on the invoice.<blockquote><strong>Note:</strong> If your specify different `unit_of_measure` values for the same invoice, the invoice uses the first value.</blockquote>',
    }).exactOptional(),
  })
  .meta({
    description:
      'An array of invoice line item information. The maximum items for an invoice is `100`.',
  })
  .meta({ ref: 'item' })

export type Item = z.infer<typeof ItemSchema>

export const DefinitionsItemListSchema = z
  .array(ItemSchema)
  .min(0)
  .max(100)
  .meta({ description: 'An array of invoice line-item information.' })
  .meta({ ref: 'definitions-item_list' })

export type DefinitionsItemList = z.infer<typeof DefinitionsItemListSchema>

export const RecipientInfoSchema = z
  .object({
    billing_info: BillingInfoSchema.meta({
      description:
        'The billing information for the invoice recipient. Includes name, address, email, phone, and language.',
    }).exactOptional(),
    shipping_info: ContactNameAddressSchema.meta({
      description:
        "The recipient's shipping information. Includes the user's contact information, which includes name and address.",
    }).exactOptional(),
  })
  .meta({
    description:
      'The billing and shipping information. Includes name, email, address, phone, and language.',
  })
  .meta({ ref: 'recipient_info' })

export type RecipientInfo = z.infer<typeof RecipientInfoSchema>

export const DefinitionsRecipientInfoListSchema = z
  .array(RecipientInfoSchema)
  .min(0)
  .max(100)
  .meta({
    description:
      'The billing and shipping information. Includes name, email, address, phone, and language.',
  })
  .meta({ ref: 'definitions-recipient_info_list' })

export type DefinitionsRecipientInfoList = z.infer<typeof DefinitionsRecipientInfoListSchema>

export const FileReferenceSchema = z
  .object({
    id: z
      .string()
      .min(1)
      .max(255)
      .meta({ description: 'The ID of the referenced file.' })
      .exactOptional(),
    reference_url: z
      .url()
      .min(1)
      .max(2000)
      .meta({ description: 'The reference URL for the file.' })
      .exactOptional(),
    content_type: z
      .string()
      .meta({
        description:
          'The [Internet Assigned Numbers Authority (IANA) media type of the file](https://www.iana.org/assignments/media-types/media-types.xhtml).',
      })
      .exactOptional(),
    create_time: DateTimeSchema.meta({
      description:
        'The date and time when the file was created, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
    }).exactOptional(),
    size: z
      .string()
      .regex(/^[0-9]+$/)
      .meta({ description: 'The size of the file, in bytes.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The file reference. Can be a file in PayPal MediaServ, PayPal DMS, or other custom store.',
  })
  .meta({ ref: 'file_reference' })

export type FileReference = z.infer<typeof FileReferenceSchema>

export const FileReferenceListSchema = z
  .array(FileReferenceSchema)
  .min(0)
  .max(2147483647)
  .meta({ description: 'An array of PayPal IDs for the files that are attached to an invoice.' })
  .meta({ ref: 'file_reference_list' })

export type FileReferenceList = z.infer<typeof FileReferenceListSchema>

export const DetailSchema = z
  .object({
    reference: z
      .string()
      .regex(/^[\S\s]*$/)
      .min(0)
      .max(120)
      .meta({ description: 'The reference data. Includes a Purchase Order (PO) number.' })
      .exactOptional(),
    currency_code: CurrencyCodeSchema.meta({
      description:
        'The [three-character ISO-4217 currency code](/docs/integration/direct/rest/currency-codes/) that identifies the currency.',
    }),
    note: z
      .string()
      .regex(/^[\S\s]*$/)
      .min(0)
      .max(4000)
      .meta({
        description:
          'A note to the invoice recipient. Also appears on the invoice notification email.',
      })
      .exactOptional(),
    terms_and_conditions: z
      .string()
      .regex(/^[\S\s]*$/)
      .min(0)
      .max(4000)
      .meta({
        description:
          'The general terms of the invoice. Can include return or cancellation policy and other terms and conditions.',
      })
      .exactOptional(),
    memo: z
      .string()
      .regex(/^[\S\s]*$/)
      .min(0)
      .max(500)
      .meta({ description: 'A private bookkeeping memo for the user.' })
      .exactOptional(),
    attachments: FileReferenceListSchema.exactOptional(),
  })
  .meta({
    description: 'The details of the invoice like notes, terms and conditions, memo, attachments.',
  })
  .meta({ ref: 'detail' })

export type Detail = z.infer<typeof DetailSchema>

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

export const EmailAddressListSchema = z
  .array(EmailAddressSchema)
  .min(0)
  .max(100)
  .meta({
    description:
      'An array of one or more CC: emails to which notifications are sent. If you omit this parameter, a notification is sent to all CC: email addresses that are part of the invoice.<blockquote><strong>Note:</strong> Valid values are email addresses in the `additional_recipients` value associated with the invoice.</blockquote>',
  })
  .meta({ ref: 'email_address_list' })

export type EmailAddressList = z.infer<typeof EmailAddressListSchema>

export const ErrorLocationSchema = z
  .enum(['body', 'path', 'query'])
  .default('body')
  .meta({
    description:
      'The location of the field that caused the error. Value is `body`, `path`, or `query`.',
  })
  .meta({ ref: 'error_location' })

export type ErrorLocation = z.infer<typeof ErrorLocationSchema>

export const ErrorDetailsSchema = z
  .object({
    field: z
      .string()
      .meta({
        description:
          "The field that caused the error. If this field is in the body, set this value to the field's JSON pointer value. Required for client-side errors.",
      })
      .exactOptional(),
    value: z
      .string()
      .meta({ description: 'The value of the field that caused the error.' })
      .exactOptional(),
    location: ErrorLocationSchema.exactOptional(),
    issue: z
      .string()
      .meta({ description: 'The unique, fine-grained application-level error code.' }),
    description: z
      .string()
      .meta({
        description:
          'The human-readable description for an issue. The description can change over the lifetime of an API, so clients must not depend on this value.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The error details. Required for client-side `4XX` errors.' })
  .meta({ ref: 'error_details' })

export type ErrorDetails = z.infer<typeof ErrorDetailsSchema>

export const ErrorLinkDescriptionSchema = z
  .object({
    href: z
      .string()
      .regex(/^.*$/)
      .min(0)
      .max(20000)
      .meta({
        description:
          'The complete target URL. To make the related call, combine the method with this [URI Template-formatted](https://tools.ietf.org/html/rfc6570) link. For pre-processing, include the `$`, `(`, and `)` characters. The `href` is the key HATEOAS component that links a completed call with a subsequent call.',
      }),
    rel: z
      .string()
      .regex(/^.*$/)
      .min(0)
      .max(100)
      .meta({
        description:
          'The [link relation type](https://tools.ietf.org/html/rfc5988#section-4), which serves as an ID for a link that unambiguously describes the semantics of the link. See [Link Relations](https://www.iana.org/assignments/link-relations/link-relations.xhtml).',
      }),
    method: z
      .enum(['GET', 'POST', 'PUT', 'DELETE', 'PATCH'])
      .meta({ description: 'The HTTP method required to make the related call.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The request-related [HATEOAS link](/api/rest/responses/#hateoas-links) information.',
  })
  .meta({ ref: 'error_link_description' })

export type ErrorLinkDescription = z.infer<typeof ErrorLinkDescriptionSchema>

export const Error400Schema = z
  .object({
    name: z.literal('INVALID_REQUEST').exactOptional(),
    message: z
      .literal('Request is not well-formed, syntactically incorrect, or violates schema.')
      .exactOptional(),
    details: z.array(ErrorDetailsSchema).exactOptional(),
    debug_id: z
      .string()
      .meta({ description: 'The PayPal internal ID. Used for correlation purposes.' })
      .exactOptional(),
    links: z
      .array(ErrorLinkDescriptionSchema)
      .min(0)
      .max(10000)
      .meta({
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request is not well-formed, syntactically incorrect, or violates schema.' })
  .meta({ ref: 'error_400' })

export type Error400 = z.infer<typeof Error400Schema>

export const Error401Schema = z
  .object({
    name: z.literal('AUTHENTICATION_FAILURE').exactOptional(),
    message: z
      .literal(
        'Authentication failed due to missing authorization header, or invalid authentication credentials.',
      )
      .exactOptional(),
    details: z.array(ErrorDetailsSchema).exactOptional(),
    debug_id: z
      .string()
      .meta({ description: 'The PayPal internal ID. Used for correlation purposes.' })
      .exactOptional(),
    links: z
      .array(ErrorLinkDescriptionSchema)
      .min(0)
      .max(10000)
      .meta({
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Authentication failed due to missing Authorization header, or invalid authentication credentials.',
  })
  .meta({ ref: 'error_401' })

export type Error401 = z.infer<typeof Error401Schema>

export const Error403Schema = z
  .object({
    name: z.literal('NOT_AUTHORIZED').exactOptional(),
    message: z.literal('Authorization failed due to insufficient permissions.').exactOptional(),
    details: z.array(ErrorDetailsSchema).exactOptional(),
    debug_id: z
      .string()
      .meta({ description: 'The PayPal internal ID. Used for correlation purposes.' })
      .exactOptional(),
    links: z
      .array(ErrorLinkDescriptionSchema)
      .min(0)
      .max(10000)
      .meta({
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The client is not authorized to access this resource, although it may have valid credentials. ',
  })
  .meta({ ref: 'error_403' })

export type Error403 = z.infer<typeof Error403Schema>

export const Error404Schema = z
  .object({
    name: z.literal('RESOURCE_NOT_FOUND').exactOptional(),
    message: z.literal('The specified resource does not exist.').exactOptional(),
    details: z.array(ErrorDetailsSchema).exactOptional(),
    debug_id: z
      .string()
      .meta({ description: 'The PayPal internal ID. Used for correlation purposes.' })
      .exactOptional(),
    links: z
      .array(ErrorLinkDescriptionSchema)
      .min(0)
      .max(10000)
      .meta({
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The server has not found anything matching the request URI. This either means that the URI is incorrect or the resource is not available.',
  })
  .meta({ ref: 'error_404' })

export type Error404 = z.infer<typeof Error404Schema>

export const Error409Schema = z
  .object({
    name: z.literal('RESOURCE_CONFLICT').exactOptional(),
    message: z
      .literal('The server has detected a conflict while processing this request.')
      .exactOptional(),
    details: z.array(ErrorDetailsSchema).exactOptional(),
    debug_id: z
      .string()
      .meta({ description: 'The PayPal internal ID. Used for correlation purposes.' })
      .exactOptional(),
    links: z
      .array(ErrorLinkDescriptionSchema)
      .min(0)
      .max(10000)
      .meta({
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      })
      .exactOptional(),
  })
  .meta({ description: 'The server has detected a conflict while processing this request.' })
  .meta({ ref: 'error_409' })

export type Error409 = z.infer<typeof Error409Schema>

export const Error415Schema = z
  .object({
    name: z.literal('UNSUPPORTED_MEDIA_TYPE').exactOptional(),
    message: z
      .literal("The server does not support the request payload's media type.")
      .exactOptional(),
    details: z.array(ErrorDetailsSchema).exactOptional(),
    debug_id: z
      .string()
      .meta({ description: 'The PayPal internal ID. Used for correlation purposes.' })
      .exactOptional(),
    links: z
      .array(ErrorLinkDescriptionSchema)
      .min(0)
      .max(10000)
      .meta({
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      })
      .exactOptional(),
  })
  .meta({ description: "The server does not support the request payload's media type." })
  .meta({ ref: 'error_415' })

export type Error415 = z.infer<typeof Error415Schema>

export const Error422Schema = z
  .object({
    name: z.literal('UNPROCESSABLE_ENTITY').exactOptional(),
    message: z
      .literal(
        'The requested action could not be performed, semantically incorrect, or failed business validation.',
      )
      .exactOptional(),
    details: z.array(ErrorDetailsSchema).exactOptional(),
    debug_id: z
      .string()
      .meta({ description: 'The PayPal internal ID. Used for correlation purposes.' })
      .exactOptional(),
    links: z
      .array(ErrorLinkDescriptionSchema)
      .min(0)
      .max(10000)
      .meta({
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The requested action cannot be performed and may require interaction with APIs or processes outside of the current request. This is distinct from a 500 response in that there are no systemic problems limiting the API from performing the request.',
  })
  .meta({ ref: 'error_422' })

export type Error422 = z.infer<typeof Error422Schema>

export const Error500Schema = z
  .object({
    name: z.literal('INTERNAL_SERVER_ERROR').exactOptional(),
    message: z.literal('An internal server error occurred.').exactOptional(),
    debug_id: z
      .string()
      .meta({ description: 'The PayPal internal ID. Used for correlation purposes.' })
      .exactOptional(),
    links: z
      .array(ErrorLinkDescriptionSchema)
      .min(0)
      .max(10000)
      .meta({
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This is either a system or application error, and generally indicates that although the client appeared to provide a correct request, something unexpected has gone wrong on the server.',
    examples: [
      {
        name: 'INTERNAL_SERVER_ERROR',
        message: 'An internal server error occurred.',
        debug_id: '90957fca61718',
        links: [
          {
            href: 'https://developer.paypal.com/api/orders/v2/#error-INTERNAL_SERVER_ERROR',
            rel: 'information_link',
          },
        ],
      },
    ],
  })
  .meta({ ref: 'error_500' })

export type Error500 = z.infer<typeof Error500Schema>

export const Error503Schema = z
  .object({
    name: z.literal('SERVICE_UNAVAILABLE').exactOptional(),
    message: z.literal('Service Unavailable.').exactOptional(),
    debug_id: z
      .string()
      .meta({ description: 'The PayPal internal ID. Used for correlation purposes.' })
      .exactOptional(),
    links: z
      .array(ErrorLinkDescriptionSchema)
      .min(0)
      .max(10000)
      .meta({
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The server is temporarily unable to handle the request, for example, because of planned maintenance or downtime.',
    examples: [
      {
        name: 'SERVICE_UNAVAILABLE',
        message: 'Service Unavailable.',
        debug_id: '90957fca61718',
        information_link:
          'https://developer.paypal.com/docs/api/orders/v2/#error-SERVICE_UNAVAILABLE',
      },
    ],
  })
  .meta({ ref: 'error_503' })

export type Error503 = z.infer<typeof Error503Schema>

export const ErrorDefaultSchema = z
  .xor([
    Error400Schema,
    Error401Schema,
    Error403Schema,
    Error404Schema,
    Error409Schema,
    Error415Schema,
    Error422Schema,
    Error500Schema,
    Error503Schema,
  ])
  .meta({ description: 'The default error response.' })
  .meta({ ref: 'error_default' })

export type ErrorDefault = z.infer<typeof ErrorDefaultSchema>

export const FetchtypeSchema = z
  .object({
    fetch_id: z
      .boolean()
      .default(false)
      .meta({ description: 'Optional to decide the number or ID.' })
      .exactOptional(),
  })
  .meta({ description: 'Is the fetch type invoice number or id.' })
  .meta({ ref: 'fetchtype' })

export type Fetchtype = z.infer<typeof FetchtypeSchema>

export const FieldsSchema = z
  .string()
  .regex(/^[\S\s]*$/)
  .min(0)
  .max(2147483647)
  .meta({ description: 'The name of the field.' })
  .meta({ ref: 'fields' })

export type Fields = z.infer<typeof FieldsSchema>

export const FieldsListSchema = z
  .array(FieldsSchema)
  .min(0)
  .max(5)
  .meta({
    description:
      'A CSV file of fields to return for the user, if available. Because the invoice object can be very large, field filtering is required. Valid collection fields are <code>items</code>, <code>payments</code>, <code>refunds</code>, <code>additional_recipients_info</code>, and <code>attachments</code>.',
  })
  .meta({ ref: 'fields_list' })

export type FieldsList = z.infer<typeof FieldsListSchema>

export const InvoiceStatusSchema = z
  .enum([
    'DRAFT',
    'SENT',
    'SCHEDULED',
    'PAID',
    'MARKED_AS_PAID',
    'CANCELLED',
    'REFUNDED',
    'PARTIALLY_PAID',
    'PARTIALLY_REFUNDED',
    'MARKED_AS_REFUNDED',
    'UNPAID',
    'PAYMENT_PENDING',
    'AUTO_CANCELLED',
    'PAID_EXTERNAL',
    'REFUNDED_EXTERNAL',
    'SHARED',
  ])
  .meta({ description: 'The status of the invoice.' })
  .meta({ ref: 'invoice_status' })

export type InvoiceStatus = z.infer<typeof InvoiceStatusSchema>

export const PaymentTermTypeSchema = z
  .enum([
    'DUE_ON_RECEIPT',
    'DUE_ON_DATE_SPECIFIED',
    'NET_10',
    'NET_15',
    'NET_30',
    'NET_45',
    'NET_60',
    'NET_90',
    'NO_DUE_DATE',
  ])
  .meta({
    description:
      'The payment term. Payment can be due upon receipt, a specified date, or in a set number of days.',
  })
  .meta({ ref: 'payment_term_type' })

export type PaymentTermType = z.infer<typeof PaymentTermTypeSchema>

export const PaymentTermSchema = z
  .object({
    term_type: PaymentTermTypeSchema.meta({
      description:
        'The payment term. Payment can be due upon receipt, a specified date, or in a set number of days.',
    }).exactOptional(),
  })
  .meta({
    description:
      'The payment term of the invoice. Payment can be due upon receipt, a specified date, or in a set number of days.',
  })
  .meta({ ref: 'payment_term' })

export type PaymentTerm = z.infer<typeof PaymentTermSchema>

export const InvoicePaymentTermSchema = z
  .intersection(
    PaymentTermSchema,
    z.object({
      due_date: DateNoTimeSchema.meta({
        description:
          'The date when the invoice payment is due, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). For example, *yyyy*-*MM*-*dd*T*z*.',
      }).exactOptional(),
    }),
  )
  .meta({
    description:
      'The payment term of the invoice. Payment can be due upon receipt, a specified date, or in a set number of days.',
  })
  .meta({ ref: 'invoice_payment_term' })

export type InvoicePaymentTerm = z.infer<typeof InvoicePaymentTermSchema>

export const TemplateMetadataSchema = z
  .object({
    create_time: DateTimeSchema.meta({
      description:
        'The date and time when the resource was created, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
      readOnly: true,
    }).exactOptional(),
    created_by: z
      .string()
      .regex(/^[\S\s]*$/)
      .min(0)
      .max(2147483647)
      .meta({
        description: 'The email address of the account that created the resource.',
        readOnly: true,
      })
      .exactOptional(),
    last_update_time: DateTimeSchema.meta({
      description:
        'The date and time when the resource was last edited, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
      readOnly: true,
    }).exactOptional(),
    last_updated_by: z
      .string()
      .regex(/^[\S\s]*$/)
      .min(0)
      .max(2147483647)
      .meta({
        description: 'The email address of the account that last edited the resource.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'The audit metadata. Captures all template actions on create and update.' })
  .meta({ ref: 'template_metadata' })

export type TemplateMetadata = z.infer<typeof TemplateMetadataSchema>

export const InvoiceCreationFlowSchema = z
  .enum(['MULTIPLE_RECIPIENTS_GROUP', 'BATCH', 'REGULAR_SINGLE'])
  .meta({
    description:
      'The frequency at which the invoice is sent:<ul><li>Multiple recipient. Sent to multiple recipients.</li><li>Batch. Sent in a batch.</li><li>Regular single. Sent one time to a single recipient.</li></ul>',
  })
  .meta({ ref: 'invoice_creation_flow' })

export type InvoiceCreationFlow = z.infer<typeof InvoiceCreationFlowSchema>

export const MetadataSchema = z
  .intersection(
    TemplateMetadataSchema,
    z.object({
      cancel_time: DateTimeSchema.meta({
        description:
          'The date and time when the resource was canceled, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
        readOnly: true,
      }).exactOptional(),
      cancelled_by: z
        .string()
        .meta({ description: 'The actor who canceled the resource.', readOnly: true })
        .exactOptional(),
      first_sent_time: DateTimeSchema.meta({
        description:
          'The date and time when the resource was first sent, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
        readOnly: true,
      }).exactOptional(),
      last_sent_time: DateTimeSchema.meta({
        description:
          'The date and time when the resource was last sent, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
        readOnly: true,
      }).exactOptional(),
      last_sent_by: z
        .string()
        .meta({
          description: 'The email address of the account that last sent the resource.',
          readOnly: true,
        })
        .exactOptional(),
      created_by_flow: InvoiceCreationFlowSchema.meta({
        description: 'The flow variation that created this invoice.',
        readOnly: true,
      }).exactOptional(),
      recipient_view_url: z
        .url()
        .meta({
          description: 'The URL for the invoice payer view hosted on paypal.com.',
          readOnly: true,
        })
        .exactOptional(),
      invoicer_view_url: z
        .url()
        .meta({
          description: 'The URL for the invoice merchant view hosted on paypal.com.',
          readOnly: true,
        })
        .exactOptional(),
    }),
  )
  .meta({
    description:
      'The audit metadata. Captures all invoicing actions on create, send, update, and cancel.',
  })
  .meta({ ref: 'metadata' })

export type Metadata = z.infer<typeof MetadataSchema>

export const InvoiceDetailSchema = z
  .intersection(
    DetailSchema,
    z.object({
      invoice_number: z
        .string()
        .max(25)
        .meta({
          description:
            'The invoice number. Default is the number that is auto-incremented number from the last number.',
        })
        .exactOptional(),
      invoice_date: DateNoTimeSchema.meta({
        description:
          'The invoice date as specificed by the sender, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). Only UTC is supported in response. For example, *yyyy*-*MM*-*dd*T*z*.',
      }).exactOptional(),
      payment_term: InvoicePaymentTermSchema.meta({
        description:
          'The payment due date for the invoice. Value is either but not both <code>term_type</code> or <code>due_date</code>.',
      }).exactOptional(),
      metadata: MetadataSchema.meta({
        description:
          'The audit metadata. Captures all invoicing actions on create, send, update, and cancel.',
        readOnly: true,
      }).exactOptional(),
    }),
  )
  .meta({
    description:
      'The details of the invoice. Includes invoice number, date, payment terms, and audit metadata.',
  })
  .meta({ ref: 'invoice_detail' })

export type InvoiceDetail = z.infer<typeof InvoiceDetailSchema>

export const PhoneDetailListSchema = z
  .array(PhoneDetailSchema)
  .meta({
    description:
      "An array of invoicer's phone numbers. The invoicer can choose to hide the phone number on the invoice.",
  })
  .meta({ ref: 'phone_detail_list' })

export type PhoneDetailList = z.infer<typeof PhoneDetailListSchema>

export const InvoicerInfoSchema = z
  .intersection(
    ContactNameAddressSchema,
    z.object({
      email_address: RestrictiveEmailAddressSchema.meta({
        description:
          "The invoicer email address, which must be listed in the user's PayPal profile. If you omit this value, notifications are sent from and to the primary email address but do not appear on the invoice.",
      }).exactOptional(),
      phones: PhoneDetailListSchema.exactOptional(),
      website: z.url().max(2048).meta({ description: "The invoicer's website." }).exactOptional(),
      tax_id: z.string().max(100).meta({ description: "The invoicer's tax ID." }).exactOptional(),
      additional_notes: z
        .string()
        .max(400)
        .meta({ description: 'Any additional information. Includes business hours.' })
        .exactOptional(),
      logo_url: z
        .url()
        .max(2000)
        .meta({
          description:
            'The full URL to an external logo image. The logo image must not be larger than 250 pixels wide by 90 pixels high.',
        })
        .exactOptional(),
    }),
  )
  .meta({ description: 'The invoicer business information that appears on the invoice.' })
  .meta({ ref: 'invoicer_info' })

export type InvoicerInfo = z.infer<typeof InvoicerInfoSchema>

export const RecipientInfoListSchema = z
  .array(RecipientInfoSchema)
  .min(0)
  .max(100)
  .meta({
    description:
      'The billing and shipping information. Includes name, email, address, phone and language.',
  })
  .meta({ ref: 'recipient_info_list' })

export type RecipientInfoList = z.infer<typeof RecipientInfoListSchema>

export const ItemListSchema = z
  .array(ItemSchema)
  .min(0)
  .max(100)
  .meta({ description: 'An array of invoice line item information.' })
  .meta({ ref: 'item_list' })

export type ItemList = z.infer<typeof ItemListSchema>

export const PaymentTypeSchema = z
  .enum(['PAYPAL', 'EXTERNAL'])
  .meta({
    description:
      'The payment type. Can be PayPal or an external payment. Includes cash or a check.',
  })
  .meta({ ref: 'payment_type' })

export type PaymentType = z.infer<typeof PaymentTypeSchema>

export const PaymentMethodSchema = z
  .enum([
    'BANK_TRANSFER',
    'CASH',
    'CHECK',
    'CREDIT_CARD',
    'DEBIT_CARD',
    'PAYPAL',
    'WIRE_TRANSFER',
    'OTHER',
  ])
  .meta({
    description: 'The payment mode or method through which the invoicer can accept the payments.',
  })
  .meta({ ref: 'payment_method' })

export type PaymentMethod = z.infer<typeof PaymentMethodSchema>

export const PaymentDetailSchema = z
  .object({
    type: PaymentTypeSchema.meta({
      description:
        'The payment type in an invoicing flow which can be PayPal or an external cash or check payment.',
      readOnly: true,
    }).exactOptional(),
    payment_id: z
      .string()
      .regex(/^[\S\s]*$/)
      .min(0)
      .max(22)
      .meta({
        description:
          'The ID for a PayPal payment transaction. Required for the `PAYPAL` payment type.',
      })
      .exactOptional(),
    payment_date: DateNoTimeSchema.meta({
      description:
        'The date when the invoice was paid, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). For example, *yyyy*-*MM*-*dd* *z*.',
    }).exactOptional(),
    method: PaymentMethodSchema.meta({
      description: 'The payment mode or method through which the invoicer can accept the payment.',
    }),
    note: z
      .string()
      .regex(/^[\S\s]*$/)
      .min(0)
      .max(2000)
      .meta({ description: 'A note associated with an external cash or check payment.' })
      .exactOptional(),
    amount: MoneySchema.meta({
      description:
        'The payment amount to record against the invoice. If you omit this parameter, the total invoice amount is marked as paid. This amount cannot exceed the amount due.',
    }).exactOptional(),
    shipping_info: ContactNameAddressSchema.meta({
      description:
        "The recipient's shipping information. Includes the user's contact information, which includes name and address.",
    }).exactOptional(),
  })
  .meta({
    description:
      'The payment details of the invoice. Includes payment type, method, date, discount, and transaction type.',
  })
  .meta({ ref: 'payment_detail' })

export type PaymentDetail = z.infer<typeof PaymentDetailSchema>

export const PaymentDetailListSchema = z
  .array(PaymentDetailSchema)
  .min(0)
  .max(100)
  .meta({
    description:
      'An array of payment details for the invoice. The payment details of the invoice like payment type, method, date, discount and transaction type.',
    readOnly: true,
  })
  .meta({ ref: 'payment_detail_list' })

export type PaymentDetailList = z.infer<typeof PaymentDetailListSchema>

export const PaymentsSchema = z
  .object({
    paid_amount: MoneySchema.meta({
      description: 'The aggregated payment amounts against this invoice.',
      readOnly: true,
    }).exactOptional(),
    transactions: PaymentDetailListSchema.exactOptional(),
  })
  .meta({ description: 'An array of payments registered against the invoice.' })
  .meta({ ref: 'payments' })

export type Payments = z.infer<typeof PaymentsSchema>

export const RefundDetailSchema = z
  .object({
    type: PaymentTypeSchema.meta({
      description:
        'The PayPal refund type. Indicates whether the refund was paid through PayPal or externally in the invoicing flow. The record refund method supports the `EXTERNAL` refund type. The `PAYPAL` refund type is supported for backward compatibility.',
      readOnly: true,
    }).exactOptional(),
    refund_id: z
      .string()
      .regex(/^[\S\s]*$/)
      .min(0)
      .max(22)
      .meta({
        description:
          'The ID for a PayPal payment transaction. Required for the `PAYPAL` payment type.',
        readOnly: true,
      })
      .exactOptional(),
    refund_date: DateNoTimeSchema.meta({
      description:
        'The date when the invoice was refunded, in [Internet date format](https://tools.ietf.org/html/rfc3339#section-5.6). For example, `2014-02-27`.',
    }).exactOptional(),
    amount: MoneySchema.meta({
      description:
        'The amount to record as refunded. If you omit the amount, the total invoice paid amount is recorded as refunded.',
    }).exactOptional(),
    method: PaymentMethodSchema.meta({
      description: 'The payment mode or method through which the invoicer can accept the payments.',
    }),
  })
  .meta({
    description:
      'The refund details of the invoice. Includes the refund type, date, amount, and method.',
  })
  .meta({ ref: 'refund_detail' })

export type RefundDetail = z.infer<typeof RefundDetailSchema>

export const RefundDetailListSchema = z
  .array(RefundDetailSchema)
  .min(0)
  .max(100)
  .meta({
    description:
      'An array of refund details for the invoice. Includes the refund type, date, amount, and method.',
    readOnly: true,
  })
  .meta({ ref: 'refund_detail_list' })

export type RefundDetailList = z.infer<typeof RefundDetailListSchema>

export const RefundsSchema = z
  .object({
    refund_amount: MoneySchema.meta({
      description: 'The aggregated refund amounts.',
      readOnly: true,
    }).exactOptional(),
    transactions: RefundDetailListSchema.exactOptional(),
  })
  .meta({
    description:
      'The invoicing refund details. Includes the refund type, date, amount, and method.',
  })
  .meta({ ref: 'refunds' })

export type Refunds = z.infer<typeof RefundsSchema>

export const LinkDescriptionSchema = z
  .object({
    href: z
      .string()
      .meta({
        description:
          'The complete target URL. To make the related call, combine the method with this [URI Template-formatted](https://tools.ietf.org/html/rfc6570) link. For pre-processing, include the `$`, `(`, and `)` characters. The `href` is the key HATEOAS component that links a completed call with a subsequent call.',
      }),
    rel: z
      .string()
      .meta({
        description:
          'The [link relation type](https://tools.ietf.org/html/rfc5988#section-4), which serves as an ID for a link that unambiguously describes the semantics of the link. See [Link Relations](https://www.iana.org/assignments/link-relations/link-relations.xhtml).',
      }),
    method: z
      .enum(['GET', 'POST', 'PUT', 'DELETE', 'HEAD', 'CONNECT', 'OPTIONS', 'PATCH'])
      .meta({ description: 'The HTTP method required to make the related call.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The request-related [HATEOAS link](/api/rest/responses/#hateoas-links) information.',
  })
  .meta({ ref: 'link_description' })

export type LinkDescription = z.infer<typeof LinkDescriptionSchema>

export const LinkDescriptionListSchema = z
  .array(LinkDescriptionSchema)
  .min(0)
  .max(2147483647)
  .meta({
    description:
      'An array of request-related [HATEOAS links](/docs/api/reference/api-responses/#hateoas-links).',
    readOnly: true,
  })
  .meta({ ref: 'link_description_list' })

export type LinkDescriptionList = z.infer<typeof LinkDescriptionListSchema>

export const InvoiceSchema = z
  .object({
    id: z
      .string()
      .regex(/^[\s\S]*$/)
      .min(0)
      .max(30)
      .meta({ description: 'The ID of the invoice.', readOnly: true })
      .exactOptional(),
    parent_id: z
      .string()
      .regex(/^[\s\S]*$/)
      .min(0)
      .max(30)
      .meta({
        description:
          'The parent ID to an invoice that defines the group invoice to which the invoice is related.',
        readOnly: true,
      })
      .exactOptional(),
    status: InvoiceStatusSchema.meta({ readOnly: true }).exactOptional(),
    detail: InvoiceDetailSchema.meta({
      description:
        'The details of the invoice. Includes the invoice number, date, payment terms, and audit metadata.',
    }),
    invoicer: InvoicerInfoSchema.meta({
      description:
        'The invoicer information. Includes the business name, email, address, phone, fax, tax ID, additional notes, and logo URL.',
    }).exactOptional(),
    primary_recipients: RecipientInfoListSchema.exactOptional(),
    additional_recipients: EmailAddressListSchema.exactOptional(),
    items: ItemListSchema.exactOptional(),
    configuration: ConfigurationSchema.meta({
      description:
        'The invoice configuration details. Includes partial payment, tip, and tax calculated after discount.',
    }).exactOptional(),
    amount: AmountSummaryDetailSchema.meta({
      description: 'The invoice amount summary of item total, discount, tax total and shipping..',
    }).exactOptional(),
    due_amount: MoneySchema.meta({
      description: 'The due amount, which is the balance amount outstanding after payments.',
      readOnly: true,
    }).exactOptional(),
    gratuity: MoneySchema.meta({
      description: 'The amount paid by the payer as gratuity to the invoicer.',
      readOnly: true,
    }).exactOptional(),
    payments: PaymentsSchema.meta({
      description: 'List of payments registered against the invoice..',
    }).exactOptional(),
    refunds: RefundsSchema.meta({
      description:
        'List of refunds against this invoice. The invoicing refund details includes refund type, date, amount, and method.',
    }).exactOptional(),
    links: LinkDescriptionListSchema.exactOptional(),
  })
  .meta({
    description:
      'The invoice details which includes all information of the invoice like items, billing information.',
  })
  .meta({ ref: 'invoice' })

export type Invoice = z.infer<typeof InvoiceSchema>

export const InvoiceConnectionDetailsSchema = z
  .object({
    id: z
      .string()
      .regex(/^[A-Za-z0-9\-]+$/)
      .min(1)
      .max(64)
      .meta({ description: 'The ID of the invoice. This property supports Unicode.' })
      .exactOptional(),
    connection_status: ConnectionsListSchema.exactOptional(),
  })
  .meta({ description: 'Returns invoice connection status with timestamp per invoice.' })
  .meta({ ref: 'invoice_connection_details' })

export type InvoiceConnectionDetails = z.infer<typeof InvoiceConnectionDetailsSchema>

export const InvoiceListSchema = z
  .array(InvoiceSchema)
  .min(0)
  .max(100)
  .meta({ description: 'The list of invoices that match the search criteria.', readOnly: true })
  .meta({ ref: 'invoice_list' })

export type InvoiceList = z.infer<typeof InvoiceListSchema>

export const InvoiceNumberSchema = z
  .object({
    invoice_number: z
      .string()
      .regex(/^[\S\s]*$/)
      .min(1)
      .max(25)
      .meta({
        description:
          'The invoice number. If you omit this value, the default is the auto-incremented number from the last number.',
        readOnly: true,
      })
      .exactOptional(),
    invoice_id: z
      .string()
      .regex(/^(INV2-)[A-Z0-9\-]{19}$/)
      .min(1)
      .max(24)
      .meta({ description: 'Resource Id.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'The invoice number.' })
  .meta({ ref: 'invoice_number' })

export type InvoiceNumber = z.infer<typeof InvoiceNumberSchema>

export const InvoiceStatusListSchema = z
  .array(InvoiceStatusSchema)
  .min(0)
  .max(5)
  .meta({ description: 'An array of status values.' })
  .meta({ ref: 'invoice_status_list' })

export type InvoiceStatusList = z.infer<typeof InvoiceStatusListSchema>

export const InvoicesSchema = z
  .object({
    total_pages: z
      .int()
      .min(0)
      .max(2147483647)
      .meta({
        description:
          'The total number of pages that are available for the search criteria. <blockquote><strong>Note:</strong> Clients MUST NOT assume that the value of total_pages is constant. The value MAY change from one request to the next</blockquote>',
        readOnly: true,
      })
      .exactOptional(),
    total_items: z
      .int()
      .min(0)
      .max(2147483647)
      .meta({
        description:
          'The total number of invoices that match the search criteria.<blockquote><strong>Note:</strong> Clients MUST NOT assume that the value of <code>total_items</code> is constant. The value MAY change from one request to the next.</blockquote>',
        readOnly: true,
      })
      .exactOptional(),
    items: InvoiceListSchema.exactOptional(),
    links: LinkDescriptionListSchema.exactOptional(),
  })
  .meta({
    description:
      'An array of merchant invoices. Includes the total invoices count and [HATEOAS links](/docs/api/reference/api-responses/#hateoas-links) for navigation.',
  })
  .meta({ ref: 'invoices' })

export type Invoices = z.infer<typeof InvoicesSchema>

export const InvoicesCancel400Schema = z
  .object({
    details: z
      .array(
        z.union([
          z.object({
            issue: z.literal('INVALID_STRING_MAX_LENGTH').exactOptional(),
            description: z
              .literal('Field value exceeded the maximum allowed number of characters.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_ARRAY_MAX_ITEMS').exactOptional(),
            description: z
              .literal('Only maximum of 100 email address is supported in additional recipients.')
              .exactOptional(),
          }),
        ]),
      )
      .exactOptional(),
  })
  .meta({ ref: 'invoices.cancel-400' })

export type InvoicesCancel400 = z.infer<typeof InvoicesCancel400Schema>

export const InvoicesCancel422Schema = z
  .object({
    details: z
      .array(
        z.union([
          z.object({
            issue: z.literal('CANNOT_CANCEL_DRAFT_INVOICE').exactOptional(),
            description: z.literal('Draft invoice cannot be canceled.').exactOptional(),
          }),
          z.object({
            issue: z.literal('CANNOT_CANCEL_PAID_INVOICE').exactOptional(),
            description: z
              .literal('Cannot cancel a paid or partially paid invoice.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('CANNOT_CANCEL_REFUNDED_INVOICE').exactOptional(),
            description: z
              .literal('Cannot cancel a refunded or partially refunded invoice.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('CANNOT_CANCEL_SCHEDULED_INVOICE').exactOptional(),
            description: z.literal('Cannot cancel a scheduled invoice.').exactOptional(),
          }),
          z.object({
            issue: z.literal('INVOICE_CANCELED_ALREADY').exactOptional(),
            description: z.literal('Invoice is already cancelled.').exactOptional(),
          }),
        ]),
      )
      .exactOptional(),
  })
  .meta({ ref: 'invoices.cancel-422' })

export type InvoicesCancel422 = z.infer<typeof InvoicesCancel422Schema>

export const InvoicesCreate400Schema = z
  .object({
    details: z
      .array(
        z.union([
          z.object({
            issue: z.literal('INVALID_STRING_MAX_LENGTH').exactOptional(),
            description: z
              .literal('Address line2 length should be less than 300 characters.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_STRING_LENGTH').exactOptional(),
            description: z
              .literal('National Number length should be between 1 and 14.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_STRING_MAX_LENGTH').exactOptional(),
            description: z
              .literal('Address line1 length should be less than 300 characters.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_PARAMETER_SYNTAX').exactOptional(),
            description: z.literal('Country code is invalid.').exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_STRING_MAX_LENGTH').exactOptional(),
            description: z
              .literal('Custom label length should be less than 50 characters.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_STRING_MAX_LENGTH').exactOptional(),
            description: z
              .literal('Given name length should be less than 140 characters.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_STRING_LENGTH').exactOptional(),
            description: z.literal('Language is invalid.').exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_STRING_MAX_LENGTH').exactOptional(),
            description: z
              .literal('Admin area1 length should be less than 300 characters.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_STRING_LENGTH').exactOptional(),
            description: z.literal('Item quantity length should be 1 and 14.').exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_STRING_MAX_LENGTH').exactOptional(),
            description: z
              .literal('Surname length should be less than 140 characters.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_STRING_LENGTH').exactOptional(),
            description: z
              .literal('Attachment reference url length should be between 1 and 2000.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_STRING_LENGTH').exactOptional(),
            description: z.literal('Country code length should be 2 characters.').exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_STRING_LENGTH').exactOptional(),
            description: z.literal('Currency code length should be 3 characters.').exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_STRING_MAX_LENGTH').exactOptional(),
            description: z
              .literal('Business name length should be less than 300 characters.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_STRING_MAX_LENGTH').exactOptional(),
            description: z
              .literal('Minimum due amount length should be less than 32 characters.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_STRING_LENGTH').exactOptional(),
            description: z
              .literal('Attachment id length should be between 1 and 255.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_STRING_MAX_LENGTH').exactOptional(),
            description: z
              .literal('Admin area2 length should be less than 300 characters.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_STRING_MAX_LENGTH').exactOptional(),
            description: z.literal('Tax name length should be less than 100.').exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_STRING_MAX_LENGTH').exactOptional(),
            description: z
              .literal('Website url length should be less than 2048 characters.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_STRING_MAX_LENGTH').exactOptional(),
            description: z
              .literal('Postal code length should be less than 60 characters.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_PARAMETER_SYNTAX').exactOptional(),
            description: z.literal('National Number is not valid.').exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_STRING_MAX_LENGTH').exactOptional(),
            description: z
              .literal('Memo length should be less than 4000 characters.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_STRING_MAX_LENGTH').exactOptional(),
            description: z
              .literal('Item name length should be less than 200 characters.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_STRING_LENGTH').exactOptional(),
            description: z
              .literal('country code length should be between 1 and 3.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_STRING_MAX_LENGTH').exactOptional(),
            description: z
              .literal('Template Id length should be less than 22 characters.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_STRING_MAX_LENGTH').exactOptional(),
            description: z
              .literal('Logo url length should be less than 4000 characters.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_STRING_MAX_LENGTH').exactOptional(),
            description: z
              .literal('Invoice note length should be less than 4000 characters.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_STRING_MAX_LENGTH').exactOptional(),
            description: z
              .literal('Reference field length should be less than 120 characters.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_PARAMETER_SYNTAX').exactOptional(),
            description: z.literal('Due date is invalid.').exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_STRING_MAX_LENGTH').exactOptional(),
            description: z
              .literal('Terms and Conditions length should be less than 4000 characters.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_STRING_LENGTH').exactOptional(),
            description: z
              .literal('Email address length should be between 3 and 254.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_STRING_MAX_LENGTH').exactOptional(),
            description: z
              .literal('Additional data length should be less than 4000.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_STRING_MAX_LENGTH').exactOptional(),
            description: z
              .literal('Additional information value length should be less than 40 characters.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_STRING_MAX_LENGTH').exactOptional(),
            description: z
              .literal('Tax id length should be less than 100 characters.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_PARAMETER_SYNTAX').exactOptional(),
            description: z.literal('Invoice date is invalid.').exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_STRING_LENGTH').exactOptional(),
            description: z.literal('Invoice date is invalid.').exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_STRING_MAX_LENGTH').exactOptional(),
            description: z
              .literal('Invoice number length should be less than 25 characters.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_PARAMETER_SYNTAX').exactOptional(),
            description: z.literal('Item Date is invalid.').exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_STRING_MAX_LENGTH').exactOptional(),
            description: z
              .literal('Item description length should be less than 1000 characters.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_STRING_MAX_LENGTH').exactOptional(),
            description: z
              .literal('Shipping Tax name length should be less than 100 characters.')
              .exactOptional(),
          }),
        ]),
      )
      .exactOptional(),
  })
  .meta({ ref: 'invoices.create-400' })

export type InvoicesCreate400 = z.infer<typeof InvoicesCreate400Schema>

export const InvoicesGenerateQrCode400Schema = z
  .object({
    details: z
      .array(
        z.union([
          z.object({
            issue: z.literal('INVALID_INTEGER_MAX_VALUE').exactOptional(),
            description: z.literal('Value exceeds max value.').exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_INTEGER_MIN_VALUE').exactOptional(),
            description: z.literal('Value less than minimum value.').exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_PARAMETER_SYNTAX').exactOptional(),
            description: z
              .literal('Value of the field does not conform to the expected format.')
              .exactOptional(),
          }),
        ]),
      )
      .exactOptional(),
  })
  .meta({ ref: 'invoices.generate-qr-code-400' })

export type InvoicesGenerateQrCode400 = z.infer<typeof InvoicesGenerateQrCode400Schema>

export const InvoicesPayments400Schema = z
  .object({
    details: z
      .array(
        z.union([
          z.object({
            issue: z.literal('MISSING_REQUIRED_PARAMETER').exactOptional(),
            description: z
              .literal('Payment method is missing. Please provide a valid payment method.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_PAYMENT_METHOD').exactOptional(),
            description: z
              .literal('The value provided is not an acceptable method of payment.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('NOT_SUPPORTED').exactOptional(),
            description: z.literal('Currency code is not supported.').exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_STRING_LENGTH').exactOptional(),
            description: z.literal('Currency code length should be 3 characters.').exactOptional(),
          }),
          z.object({
            issue: z.literal('MISSING_REQUIRED_PARAMETER').exactOptional(),
            description: z
              .literal('Amount value is missing. Please provide a valid amount.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_STRING_MAX_LENGTH').exactOptional(),
            description: z
              .literal(
                'Amount value cannot be greater than the maximum limit of 32 characters length.',
              )
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_PARAMETER_SYNTAX').exactOptional(),
            description: z
              .literal('Amount value is invalid. Should be a numeric value.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('VALUE_CANNOT_BE_ZERO').exactOptional(),
            description: z
              .literal('Payment amount cannot be zero. Please provide a valid amount.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_DECIMAL_VALUE').exactOptional(),
            description: z
              .literal(
                'Payment amount value is invalid. Can have non-negative value with maximum 7 digits and upto 2 fractions.',
              )
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_INTEGER_VALUE').exactOptional(),
            description: z
              .literal(
                'Payment amount value is invalid. Can have non-negative value with maximum 6 digits.',
              )
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_PARAMETER_SYNTAX').exactOptional(),
            description: z.literal('Date should be of format yyyy-mm-dd.').exactOptional(),
          }),
        ]),
      )
      .exactOptional(),
  })
  .meta({ ref: 'invoices.payments-400' })

export type InvoicesPayments400 = z.infer<typeof InvoicesPayments400Schema>

export const InvoicesPayments422Schema = z
  .object({
    details: z
      .array(
        z.union([
          z.object({
            issue: z.literal('PAYMENT_AMOUNT_GREATER_THAN_AMOUNT_DUE').exactOptional(),
            description: z
              .literal('Payment amount is greater than the amount due.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_INVOICE_TYPE').exactOptional(),
            description: z
              .literal('The invoice type is not valid for paying an invoice.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('CANNOT_PROCESS_PAYMENTS').exactOptional(),
            description: z
              .literal('Current invoice state does not support payment processing.')
              .exactOptional(),
          }),
        ]),
      )
      .exactOptional(),
  })
  .meta({ ref: 'invoices.payments-422' })

export type InvoicesPayments422 = z.infer<typeof InvoicesPayments422Schema>

export const InvoicesPaymentsDelete422Schema = z
  .object({
    details: z
      .array(
        z.union([
          z.object({
            issue: z.literal('CANNOT_DELETE_EXTERNAL_PAYMENT').exactOptional(),
            description: z
              .literal(
                'The external payment cannot be deleted as the recorded refund cannot exceed the recored payment for an invoice.',
              )
              .exactOptional(),
          }),
        ]),
      )
      .exactOptional(),
  })
  .meta({ ref: 'invoices.payments-delete-422' })

export type InvoicesPaymentsDelete422 = z.infer<typeof InvoicesPaymentsDelete422Schema>

export const InvoicesRefunds400Schema = z
  .object({
    details: z
      .array(
        z.union([
          z.object({
            issue: z.literal('MISSING_REQUIRED_PARAMETER').exactOptional(),
            description: z
              .literal('Payment method is missing. Please provide a valid payment method.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_REFUND_METHOD').exactOptional(),
            description: z
              .literal('The value provided is not an acceptable method of refund.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_PARAMETER_SYNTAX').exactOptional(),
            description: z
              .literal('The value provided is not an acceptable method of refund.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_STRING_LENGTH').exactOptional(),
            description: z.literal('Currency code length should be 3 characters.').exactOptional(),
          }),
          z.object({
            issue: z.literal('NOT_SUPPORTED').exactOptional(),
            description: z
              .literal('Currency code is not supported. Please provide a valid currency code.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('MISSING_REQUIRED_PARAMETER').exactOptional(),
            description: z
              .literal('Amount value is missing. Please provide a valid amount.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_PARAMETER_SYNTAX').exactOptional(),
            description: z
              .literal('Amount value is invalid. Should be a numeric value.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_STRING_MAX_LENGTH').exactOptional(),
            description: z
              .literal(
                'Amount value cannot be greater than the maximum limit of 32 characters length.',
              )
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('VALUE_CANNOT_BE_ZERO').exactOptional(),
            description: z.literal('Refund amount cannot be zero.').exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_INTEGER_VALUE').exactOptional(),
            description: z
              .literal(
                'Refund amount value is invalid. Can have non-negative value with maximum 6 digits.',
              )
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_DECIMAL_VALUE').exactOptional(),
            description: z
              .literal(
                'Refund amount value is invalid. Can have non-negative value with maximum 7 digits and upto 2 fractions.',
              )
              .exactOptional(),
          }),
        ]),
      )
      .exactOptional(),
  })
  .meta({ ref: 'invoices.refunds-400' })

export type InvoicesRefunds400 = z.infer<typeof InvoicesRefunds400Schema>

export const InvoicesRefunds422Schema = z
  .object({
    details: z
      .array(
        z.union([
          z.object({
            issue: z.literal('INVALID_REFUND_AMOUNT').exactOptional(),
            description: z
              .literal('Recorded refunds cannot exceed recorded payments.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('CANNOT_PROCESS_REFUNDS').exactOptional(),
            description: z
              .literal('Current invoice state does not support refunds.')
              .exactOptional(),
          }),
        ]),
      )
      .exactOptional(),
  })
  .meta({ ref: 'invoices.refunds-422' })

export type InvoicesRefunds422 = z.infer<typeof InvoicesRefunds422Schema>

export const InvoicesRemind400Schema = z
  .object({
    details: z
      .array(
        z.union([
          z.object({
            issue: z.literal('INVALID_STRING_MAX_LENGTH').exactOptional(),
            description: z.literal('the value of a field is too long.').exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_ARRAY_MAX_ITEMS').exactOptional(),
            description: z
              .literal('Only maximum of 100 email address is supported in additional recipients.')
              .exactOptional(),
          }),
        ]),
      )
      .exactOptional(),
  })
  .meta({ ref: 'invoices.remind-400' })

export type InvoicesRemind400 = z.infer<typeof InvoicesRemind400Schema>

export const InvoicesRemind422Schema = z
  .object({
    details: z
      .array(
        z.union([
          z.object({
            issue: z.literal('CANNOT_REMIND_INVOICE').exactOptional(),
            description: z
              .literal(
                'You cannot remind an invoice which is in DRAFT status. Only UNPAID, SENT and PARTIALLY_PAID invoices can be reminded.',
              )
              .exactOptional(),
          }),
        ]),
      )
      .exactOptional(),
  })
  .meta({ ref: 'invoices.remind-422' })

export type InvoicesRemind422 = z.infer<typeof InvoicesRemind422Schema>

export const InvoicesSearchInvoices400Schema = z
  .object({
    details: z
      .array(
        z.union([
          z.object({
            issue: z.literal('INVALID_INTEGER_MAX_VALUE').exactOptional(),
            description: z.literal('Value exceeds max value.').exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_INTEGER_MIN_VALUE').exactOptional(),
            description: z.literal('Value less than minimum value.').exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_STRING_MAX_LENGTH').exactOptional(),
            description: z.literal('the value of a field is too long.').exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_ARRAY_MAX_ITEMS').exactOptional(),
            description: z
              .literal('the number of items in an array parameter is too large.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_STRING_LENGTH').exactOptional(),
            description: z
              .literal('the value of a field is either too short or too long.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_STRING_MAX_LENGTH').exactOptional(),
            description: z.literal('the value of a field is too long.').exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_PARAMETER_SYNTAX').exactOptional(),
            description: z
              .literal('the value of a field does not conform to the expected format.')
              .exactOptional(),
          }),
        ]),
      )
      .exactOptional(),
  })
  .meta({ ref: 'invoices.search-invoices-400' })

export type InvoicesSearchInvoices400 = z.infer<typeof InvoicesSearchInvoices400Schema>

export const InvoicesUpdate400Schema = z
  .object({
    details: z
      .array(
        z.union([
          z.object({
            issue: z.literal('INVALID_STRING_MAX_LENGTH').exactOptional(),
            description: z
              .literal('Address line2 length should be less than 300 characters.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_STRING_LENGTH').exactOptional(),
            description: z
              .literal('National Number length should be between 1 and 14.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_STRING_MAX_LENGTH').exactOptional(),
            description: z
              .literal('Address line1 length should be less than 300 characters.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_PARAMETER_SYNTAX').exactOptional(),
            description: z.literal('Country code is invalid.').exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_STRING_MAX_LENGTH').exactOptional(),
            description: z
              .literal('Custom label length should be less than 50 characters.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_STRING_MAX_LENGTH').exactOptional(),
            description: z
              .literal('Given name length should be less than 140 characters.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_STRING_LENGTH').exactOptional(),
            description: z.literal('Language is invalid.').exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_STRING_MAX_LENGTH').exactOptional(),
            description: z
              .literal('Admin area1 length should be less than 300 characters.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_STRING_LENGTH').exactOptional(),
            description: z.literal('Item quantity length should be 1 and 14.').exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_STRING_MAX_LENGTH').exactOptional(),
            description: z
              .literal('Surname length should be less than 140 characters.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_STRING_LENGTH').exactOptional(),
            description: z
              .literal('Attachment reference url length should be between 1 and 2000.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_STRING_LENGTH').exactOptional(),
            description: z.literal('Country code length should be 2 characters.').exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_STRING_LENGTH').exactOptional(),
            description: z.literal('Currency code length should be 3 characters.').exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_STRING_MAX_LENGTH').exactOptional(),
            description: z
              .literal('Business name length should be less than 300 characters.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_STRING_MAX_LENGTH').exactOptional(),
            description: z
              .literal('Minimum due amount length should be less than 32 characters.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_STRING_LENGTH').exactOptional(),
            description: z
              .literal('Attachment id length should be between 1 and 255.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_STRING_MAX_LENGTH').exactOptional(),
            description: z
              .literal('Admin area2 length should be less than 300 characters.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_STRING_MAX_LENGTH').exactOptional(),
            description: z.literal('Tax name length should be less than 100.').exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_STRING_MAX_LENGTH').exactOptional(),
            description: z
              .literal('Website url length should be less than 2048 characters.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_STRING_MAX_LENGTH').exactOptional(),
            description: z
              .literal('Postal code length should be less than 60 characters.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_PARAMETER_SYNTAX').exactOptional(),
            description: z.literal('National Number is not valid.').exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_STRING_MAX_LENGTH').exactOptional(),
            description: z
              .literal('Memo length should be less than 4000 characters.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_STRING_MAX_LENGTH').exactOptional(),
            description: z
              .literal('Item name length should be less than 200 characters.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_STRING_LENGTH').exactOptional(),
            description: z
              .literal('country code length should be between 1 and 3.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_STRING_MAX_LENGTH').exactOptional(),
            description: z
              .literal('Template Id length should be less than 22 characters.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_STRING_MAX_LENGTH').exactOptional(),
            description: z
              .literal('Logo url length should be less than 4000 characters.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_STRING_MAX_LENGTH').exactOptional(),
            description: z
              .literal('Invoice note length should be less than 4000 characters.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_STRING_MAX_LENGTH').exactOptional(),
            description: z
              .literal('Reference field length should be less than 120 characters.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_PARAMETER_SYNTAX').exactOptional(),
            description: z.literal('Due date is invalid.').exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_STRING_MAX_LENGTH').exactOptional(),
            description: z
              .literal('Terms and Conditions length should be less than 4000 characters.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_STRING_LENGTH').exactOptional(),
            description: z
              .literal('Email address length should be between 3 and 254.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_STRING_MAX_LENGTH').exactOptional(),
            description: z
              .literal('Additional data length should be less than 4000.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_STRING_MAX_LENGTH').exactOptional(),
            description: z
              .literal('Additional information value length should be less than 40 characters.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_STRING_MAX_LENGTH').exactOptional(),
            description: z
              .literal('Tax id length should be less than 100 characters.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_PARAMETER_SYNTAX').exactOptional(),
            description: z.literal('Invoice date is invalid.').exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_STRING_LENGTH').exactOptional(),
            description: z.literal('Invoice date is invalid.').exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_STRING_MAX_LENGTH').exactOptional(),
            description: z
              .literal('Invoice number length should be less than 25 characters.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_PARAMETER_SYNTAX').exactOptional(),
            description: z.literal('Item Date is invalid.').exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_STRING_MAX_LENGTH').exactOptional(),
            description: z
              .literal('Item description length should be less than 1000 characters.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_STRING_MAX_LENGTH').exactOptional(),
            description: z
              .literal('Shipping Tax name length should be less than 100 characters.')
              .exactOptional(),
          }),
        ]),
      )
      .exactOptional(),
  })
  .meta({ ref: 'invoices.update-400' })

export type InvoicesUpdate400 = z.infer<typeof InvoicesUpdate400Schema>

export const InvoicesUpdate422Schema = z
  .object({
    details: z
      .array(
        z.union([
          z.object({
            issue: z.literal('USER_NOT_FOUND').exactOptional(),
            description: z
              .literal('User is not associated with paypal based on invoicer email.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('AUTH_FLOW_REQUIRED').exactOptional(),
            description: z.literal('User is required to pass auth challenge').exactOptional(),
          }),
        ]),
      )
      .exactOptional(),
  })
  .meta({ ref: 'invoices.update-422' })

export type InvoicesUpdate422 = z.infer<typeof InvoicesUpdate422Schema>

export const NotificationSchema = z
  .object({
    subject: z
      .string()
      .regex(/^[\S\s]*$/)
      .min(0)
      .max(4000)
      .meta({
        description:
          'The subject of the email that is sent as a notification to the recipient.<blockquote><strong>Note:</strong> User-provided values for this field will not be honored and the subject will always be defaulted to a system-defined value.</blockquote>',
      })
      .exactOptional(),
    note: z
      .string()
      .regex(/^[\S\s]*$/)
      .min(0)
      .max(4000)
      .meta({
        description:
          'A note to the payer.<blockquote><strong>Note:</strong> User-provided values for this field will not be honored and the note will always be defaulted to a system-defined value.</blockquote>',
      })
      .exactOptional(),
    send_to_invoicer: z
      .boolean()
      .default(false)
      .meta({ description: 'Indicates whether to send a copy of the email to the merchant.' })
      .exactOptional(),
    send_to_recipient: z
      .boolean()
      .default(true)
      .meta({ description: 'Indicates whether to send a copy of the email to the recipient.' })
      .exactOptional(),
    additional_recipients: EmailAddressListSchema.exactOptional(),
  })
  .meta({
    description:
      'The email or SMS notification to send to the invoicer or payer on sending an invoice.',
  })
  .meta({ ref: 'notification' })

export type Notification = z.infer<typeof NotificationSchema>

export const PaymentReferenceSchema = z
  .object({
    payment_id: z
      .string()
      .regex(/^[0-9A-Za-z_-]+$/)
      .meta({ description: 'The ID for the invoice payment.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'The reference to the payment detail.' })
  .meta({ ref: 'payment_reference' })

export type PaymentReference = z.infer<typeof PaymentReferenceSchema>

export const QrConfigSchema = z
  .object({
    width: z
      .int()
      .min(150)
      .max(500)
      .default(500)
      .meta({
        description: 'The width, in pixels, of the QR code image. Value is from `150` to `500`.',
      })
      .exactOptional(),
    height: z
      .int()
      .min(150)
      .max(500)
      .default(500)
      .meta({
        description: 'The height, in pixels, of the QR code image. Value is from `150` to `500`.',
      })
      .exactOptional(),
    action: z
      .string()
      .regex(/(?i)^(pay|details)$/)
      .min(0)
      .max(7)
      .default('pay')
      .meta({
        description:
          'The type of URL for which to generate a QR code. Valid values are `pay` and `details`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The configuration for a QR code.' })
  .meta({ ref: 'qr_config' })

export type QrConfig = z.infer<typeof QrConfigSchema>

export const RefundReferenceSchema = z
  .object({
    refund_id: z
      .string()
      .regex(/^[0-9A-Za-z_-]+$/)
      .meta({ description: 'The ID of the refund of an invoice payment.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'The reference to the refund payment detail.' })
  .meta({ ref: 'refund_reference' })

export type RefundReference = z.infer<typeof RefundReferenceSchema>

export const SearchDataSchema = z
  .object({
    recipient_email: z
      .string()
      .regex(/^[\S\s]*$/)
      .min(0)
      .max(254)
      .meta({ description: 'Filters the search by the email address.' })
      .exactOptional(),
    recipient_first_name: z
      .string()
      .regex(/^[\S\s]*$/)
      .min(0)
      .max(140)
      .meta({ description: 'Filters the search by the recipient first name.' })
      .exactOptional(),
    recipient_last_name: z
      .string()
      .regex(/^[\S\s]*$/)
      .min(0)
      .max(140)
      .meta({ description: 'Filters the search by the recipient last name.' })
      .exactOptional(),
    recipient_business_name: z
      .string()
      .regex(/^[\S\s]*$/)
      .min(0)
      .max(300)
      .meta({ description: 'Filters the search by the recipient business name.' })
      .exactOptional(),
    invoice_number: z
      .string()
      .regex(/^[\S\s]*$/)
      .min(0)
      .max(25)
      .meta({ description: 'Filters the search by the invoice number.' })
      .exactOptional(),
    status: InvoiceStatusListSchema.exactOptional(),
    reference: z
      .string()
      .regex(/^[\S\s]*$/)
      .min(0)
      .max(120)
      .meta({ description: 'The reference data. Includes a Purchase Order (PO) number.' })
      .exactOptional(),
    currency_code: CurrencyCodeSchema.meta({
      description:
        'The [three-character ISO-4217 currency code](/docs/integration/direct/rest/currency-codes/) that identifies the currency.',
    }).exactOptional(),
    memo: z
      .string()
      .regex(/^[\S\s]*$/)
      .min(0)
      .max(500)
      .meta({ description: 'A private bookkeeping memo for the user.' })
      .exactOptional(),
    total_amount_range: AmountRangeSchema.meta({
      description: 'Filters the search by the total amount.',
    }).exactOptional(),
    invoice_date_range: DateRangeSchema.meta({
      description:
        'Filters the search by a date range for the invoice, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
    }).exactOptional(),
    due_date_range: DateRangeSchema.meta({
      description:
        'Filters the search by a due date range for the invoice, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
    }).exactOptional(),
    payment_date_range: DateTimeRangeSchema.exactOptional(),
    creation_date_range: DateTimeRangeSchema.meta({
      description:
        'Filters the search by a creation date range for the invoice, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
    }).exactOptional(),
    archived: z
      .boolean()
      .meta({
        description:
          'Indicates whether to list merchant-archived invoices in the response. Value is:<ul><li><code>true</code>. Response lists only merchant-archived invoices.</li><li><code>false</code>. Response lists only unarchived invoices.</li><li><code>null</code>. Response lists all invoices.</li></ul>',
      })
      .exactOptional(),
    fields: FieldsListSchema.exactOptional(),
  })
  .meta({ description: 'The invoice search parameters.' })
  .meta({ ref: 'search_data' })

export type SearchData = z.infer<typeof SearchDataSchema>

export const TemplateDetailSchema = z
  .intersection(
    DetailSchema,
    z.object({
      payment_term: PaymentTermSchema.meta({
        description:
          'The payment due date for the invoice. Value is either but not both <code>term_type</code> or <code>due_date</code>.',
      }).exactOptional(),
      metadata: TemplateMetadataSchema.meta({
        description: 'The audit metadata. Captures all template actions on create and update.',
      }).exactOptional(),
    }),
  )
  .meta({
    description:
      'The template-related details. Includes notes, terms and conditions, memo, and attachments.',
  })
  .meta({ ref: 'template_detail' })

export type TemplateDetail = z.infer<typeof TemplateDetailSchema>

export const TemplateInfoSchema = z
  .object({
    detail: TemplateDetailSchema.meta({
      description:
        'The template-related details. Includes notes, terms and conditions, memo, and attachments.',
    }).exactOptional(),
    invoicer: InvoicerInfoSchema.meta({
      description:
        'The invoicer information. Includes business name, email, address, phone, fax, tax ID, additional notes, and logo URL.',
    }).exactOptional(),
    primary_recipients: DefinitionsRecipientInfoListSchema.exactOptional(),
    additional_recipients: EmailAddressListSchema.exactOptional(),
    items: DefinitionsItemListSchema.exactOptional(),
    configuration: TemplateConfigurationSchema.meta({
      description:
        'The template configuration details. Includes tax information, tip, and partial payment.',
    }).exactOptional(),
    amount: AmountSummaryDetailSchema.meta({
      description:
        'The invoice amount summary of the item total, discount, tax total, and shipping.',
    }).exactOptional(),
    due_amount: MoneySchema.meta({
      description: 'The amount due for the invoice.',
      readOnly: true,
    }).exactOptional(),
  })
  .meta({
    description:
      'The template details. Includes invoicer business information, invoice recipients, items, and configuration.',
  })
  .meta({ ref: 'template_info' })

export type TemplateInfo = z.infer<typeof TemplateInfoSchema>

export const TemplateItemFieldSchema = z
  .enum(['ITEMS_QUANTITY', 'ITEMS_DESCRIPTION', 'ITEMS_DATE', 'ITEMS_DISCOUNT', 'ITEMS_TAX'])
  .meta({ description: 'The field names for the invoice line items in the template.' })
  .meta({ ref: 'template_item_field' })

export type TemplateItemField = z.infer<typeof TemplateItemFieldSchema>

export const TemplateDisplayPreferenceSchema = z
  .object({
    hidden: z
      .boolean()
      .default(false)
      .meta({ description: 'Indicates whether to show or hide this field.' })
      .exactOptional(),
  })
  .meta({ description: 'The template display preference.' })
  .meta({ ref: 'template_display_preference' })

export type TemplateDisplayPreference = z.infer<typeof TemplateDisplayPreferenceSchema>

export const TemplateItemSettingSchema = z
  .object({
    field_name: TemplateItemFieldSchema.meta({
      description:
        'The field name in `template_data` for which to map corresponding display preferences.',
    }).exactOptional(),
    display_preference: TemplateDisplayPreferenceSchema.meta({
      description: 'The display preference.',
    }).exactOptional(),
  })
  .meta({
    description:
      'The template item setting. Sets a template as the default template or edit template.',
  })
  .meta({ ref: 'template_item_setting' })

export type TemplateItemSetting = z.infer<typeof TemplateItemSettingSchema>

export const TemplateItemSettingListSchema = z
  .array(TemplateItemSettingSchema)
  .min(0)
  .max(2147483647)
  .meta({ description: 'The template item headers display preference.' })
  .meta({ ref: 'template_item_setting_list' })

export type TemplateItemSettingList = z.infer<typeof TemplateItemSettingListSchema>

export const TemplateSubtotalFieldSchema = z
  .enum(['DISCOUNT', 'SHIPPING', 'CUSTOM'])
  .meta({
    description: 'The field names in the template for discount, shipping, and custom amounts.',
  })
  .meta({ ref: 'template_subtotal_field' })

export type TemplateSubtotalField = z.infer<typeof TemplateSubtotalFieldSchema>

export const TemplateSubtotalSettingSchema = z
  .object({
    field_name: TemplateSubtotalFieldSchema.meta({
      description:
        'The field name in `template_data` for which to map corresponding display preferences.',
    }).exactOptional(),
    display_preference: TemplateDisplayPreferenceSchema.meta({
      description: 'The display preference.',
    }).exactOptional(),
  })
  .meta({
    description: 'The template subtotal setting. Includes the field name and display preference.',
  })
  .meta({ ref: 'template_subtotal_setting' })

export type TemplateSubtotalSetting = z.infer<typeof TemplateSubtotalSettingSchema>

export const TemplateSubtotalSettingListSchema = z
  .array(TemplateSubtotalSettingSchema)
  .min(0)
  .max(2147483647)
  .meta({ description: 'The template subtotal headers display preference.' })
  .meta({ ref: 'template_subtotal_setting_list' })

export type TemplateSubtotalSettingList = z.infer<typeof TemplateSubtotalSettingListSchema>

export const TemplateSettingsSchema = z
  .object({
    template_item_settings: TemplateItemSettingListSchema.exactOptional(),
    template_subtotal_settings: TemplateSubtotalSettingListSchema.exactOptional(),
  })
  .meta({
    description: 'The template settings. Sets a template as the default template or edit template.',
  })
  .meta({ ref: 'template_settings' })

export type TemplateSettings = z.infer<typeof TemplateSettingsSchema>

export const TemplateSchema = z
  .object({
    id: z
      .string()
      .regex(/^[\S\s]*$/)
      .min(0)
      .max(30)
      .meta({ description: 'The ID of the template.', readOnly: true })
      .exactOptional(),
    name: z
      .string()
      .regex(/^[\S\s]*$/)
      .min(1)
      .max(500)
      .meta({
        description:
          'The template name.<blockquote><strong>Note:</strong> The template name must be unique.</blockquote>',
      })
      .exactOptional(),
    default_template: z
      .boolean()
      .meta({
        description:
          'Indicates whether this template is the default template. A invoicer can have one default template.',
      })
      .exactOptional(),
    template_info: TemplateInfoSchema.meta({
      description:
        'The template details. Includes invoicer business information, invoice recipients, items, and configuration.',
    }).exactOptional(),
    settings: TemplateSettingsSchema.meta({
      description:
        'The template settings. Describes which fields to show or hide when you create an invoice.',
    }).exactOptional(),
    unit_of_measure: UnitOfMeasureSchema.meta({
      description: 'The unit of measure for the template. Value is quantity, hours, or amount.',
    }).exactOptional(),
    standard_template: z
      .boolean()
      .meta({
        description:
          'Indicates whether this template is a invoicer-created custom template. The system generates non-custom templates.',
        readOnly: true,
      })
      .exactOptional(),
    links: LinkDescriptionListSchema.exactOptional(),
  })
  .meta({ description: 'The template with invoice details to load with all captured fields.' })
  .meta({ ref: 'template' })

export type Template = z.infer<typeof TemplateSchema>

export const TemplateListSchema = z
  .array(TemplateSchema)
  .min(0)
  .max(2147483647)
  .meta({
    description:
      'An array of details for each template. If `fields` is `none`, returns only the template name, ID, and default status.',
  })
  .meta({ ref: 'template_list' })

export type TemplateList = z.infer<typeof TemplateListSchema>

export const TemplatesDefinitionsPhoneDetailListSchema = z
  .array(PhoneDetailSchema)
  .min(0)
  .max(2147483647)
  .meta({ description: "An array of phone numbers in the user's PayPal profile." })
  .meta({ ref: 'templates_definitions-phone_detail_list' })

export type TemplatesDefinitionsPhoneDetailList = z.infer<
  typeof TemplatesDefinitionsPhoneDetailListSchema
>

export const TemplatesSchema = z
  .object({
    addresses: AddressPortableListSchema.exactOptional(),
    emails: EmailAddressSchema.meta({
      description: "An array of emails in the user's PayPal profile.",
      readOnly: true,
    }).exactOptional(),
    phones: TemplatesDefinitionsPhoneDetailListSchema.exactOptional(),
    templates: TemplateListSchema.exactOptional(),
    links: LinkDescriptionListSchema.exactOptional(),
  })
  .meta({
    description:
      "An array of merchant-created templates with associated details that include the emails, addresses, and phone numbers from the user's PayPal profile.",
  })
  .meta({ ref: 'templates' })

export type Templates = z.infer<typeof TemplatesSchema>

export const TemplatesCreate400Schema = z
  .object({
    details: z
      .array(
        z.union([
          z.object({
            issue: z.literal('TEMPLATE_NAME_ALREADY_EXISTS').exactOptional(),
            description: z.literal('Template name already exists.').exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_STRING_LENGTH').exactOptional(),
            description: z
              .literal('Template name length should be between 1 and 500.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_STRING_LENGTH').exactOptional(),
            description: z.literal('Currency code length should be 3 characters.').exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_STRING_LENGTH').exactOptional(),
            description: z
              .literal('the value of a field is either too short or too long.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_STRING_MAX_LENGTH').exactOptional(),
            description: z.literal('Value of the field is too long.').exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_PARAMETER_SYNTAX').exactOptional(),
            description: z
              .literal('the value of a field does not conform to the expected format.')
              .exactOptional(),
          }),
        ]),
      )
      .exactOptional(),
  })
  .meta({ ref: 'templates.create-400' })

export type TemplatesCreate400 = z.infer<typeof TemplatesCreate400Schema>

export const TemplatesCreate422Schema = z
  .object({
    details: z
      .array(
        z.union([
          z.object({
            issue: z.literal('CANNOT_CANCEL_DRAFT_INVOICE').exactOptional(),
            description: z.literal('Cannot cancel a draft invoice.').exactOptional(),
          }),
        ]),
      )
      .exactOptional(),
  })
  .meta({ ref: 'templates.create-422' })

export type TemplatesCreate422 = z.infer<typeof TemplatesCreate422Schema>

export const TemplatesDelete403Schema = z
  .object({
    details: z
      .array(
        z.union([
          z.object({
            issue: z.literal('PERMISSION_DENIED').exactOptional(),
            description: z
              .literal('The requested template is not associated with the requested user.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('CANNOT_DELETE_GLOBAL_TEMPLATE').exactOptional(),
            description: z.literal('Global templates cannot be deleted.').exactOptional(),
          }),
        ]),
      )
      .exactOptional(),
  })
  .meta({ ref: 'templates.delete-403' })

export type TemplatesDelete403 = z.infer<typeof TemplatesDelete403Schema>

export const TemplatesGet403Schema = z
  .object({
    details: z
      .array(
        z.union([
          z.object({
            issue: z.literal('PERMISSION_DENIED').exactOptional(),
            description: z
              .literal('The requested template is not associated with the requested user.')
              .exactOptional(),
          }),
        ]),
      )
      .exactOptional(),
  })
  .meta({ ref: 'templates.get-403' })

export type TemplatesGet403 = z.infer<typeof TemplatesGet403Schema>

export const TemplatesUpdate400Schema = z
  .object({
    details: z
      .array(
        z.union([
          z.object({
            issue: z.literal('TEMPLATE_NAME_ALREADY_EXISTS').exactOptional(),
            description: z.literal('Template name already exists.').exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_STRING_LENGTH').exactOptional(),
            description: z
              .literal('Template name length should be between 1 and 500.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_STRING_LENGTH').exactOptional(),
            description: z.literal('Currency code length should be 3 characters.').exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_STRING_LENGTH').exactOptional(),
            description: z
              .literal('Value of the field is either too short or too long.')
              .exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_STRING_MAX_LENGTH').exactOptional(),
            description: z.literal('Value of the field is too long.').exactOptional(),
          }),
          z.object({
            issue: z.literal('INVALID_PARAMETER_SYNTAX').exactOptional(),
            description: z
              .literal('Value of the field does not conform to the expected format.')
              .exactOptional(),
          }),
        ]),
      )
      .exactOptional(),
  })
  .meta({ ref: 'templates.update-400' })

export type TemplatesUpdate400 = z.infer<typeof TemplatesUpdate400Schema>

export const PageParamsSchema = resolver(
  z
    .preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(1000),
    )
    .default(1),
)
export const PageSizeParamsSchema = resolver(
  z
    .preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(100),
    )
    .default(20),
)
export const TotalRequiredParamsSchema = resolver(z.stringbool().default(false))
export const FieldsParamsSchema = resolver(
  z
    .string()
    .regex(/(?i)^(all|none)$/)
    .min(0)
    .max(2147483647)
    .default('all'),
)
export const InvoiceIdParamsSchema = resolver(z.string().regex(/^.*$/).min(0).max(2147483647))
export const TransactionIdParamsSchema = resolver(z.string().regex(/^.*$/).min(0).max(2147483647))
export const SendToRecipientParamsSchema = resolver(z.stringbool().default(true))
export const SendToInvoicerParamsSchema = resolver(z.stringbool().default(true))
export const TemplateIdParamsSchema = resolver(z.string().regex(/^.*$/).min(0).max(2147483647))
export const IdParamsSchema = resolver(
  z
    .string()
    .regex(/^[0-9]+$/)
    .min(1)
    .max(24),
)

export const Oauth2SecurityScheme = {
  type: 'oauth2',
  description: 'Oauth 2.0 authentication',
  flows: {
    clientCredentials: {
      tokenUrl: '/v1/oauth2/token',
      scopes: {
        'https://uri.paypal.com/services/invoicing/invoices/read':
          'For Reading the invoice details.',
        'https://uri.paypal.com/services/invoicing/invoices/readwrite':
          'For managing (Create, Update, Delete) invoice.',
        'https://uri.paypal.com/services/invoicing/internal':
          'Manage invoice resource internal clients.',
      },
    },
  },
}

export const DefaultResponse = {
  description: 'The default response.',
  content: { 'application/json': { schema: resolver(ErrorDefaultSchema) } },
}
