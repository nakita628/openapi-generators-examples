import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const _400Schema = type({
  'details?': type(
    type(
      type({
        'issue?': "'INVALID_INTEGER_MAX_VALUE'",
        'description?': "'Value exceeds max value.'",
      }),
    ).or(
      type({
        'issue?': "'INVALID_INTEGER_MIN_VALUE'",
        'description?': "'Value less than minimum value.'",
      }),
    ),
  ).array(),
})

export type _400 = typeof _400Schema.infer

export const _403Schema = type({
  'details?': type(
    type({
      'issue?': "'PERMISSION_DENIED'",
      'description?': "'The requested invoice is not associated with the requested user.'",
    }),
  ).array(),
})

export type _403 = typeof _403Schema.infer

export const _422Schema = type({
  'details?': type(
    type({
      'issue?': "'USER_NOT_FOUND'",
      'description?': "'User is not associated with paypal based on invoicer email.'",
    }),
  ).array(),
})

export type _422 = typeof _422Schema.infer

export const AddressDetailsSchema = type({
  'street_number?': type('string')
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('The street number.'),
  'street_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('The street name. Just `Drury` in `Drury Lane`.'),
  'street_type?': type('string')
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('The street type. For example, avenue, boulevard, road, or expressway.'),
  'delivery_service?': type('string')
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('The delivery service. Post office box, bag number, or post office name.'),
  'building_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe(
      'A named locations that represents the premise. Usually a building name or number or collection of buildings with a common name or number. For example, <code>Craven House</code>.',
    ),
  'sub_building?': type('string')
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe(
      'The first-order entity below a named building or location that represents the sub-premises. Usually a single building within a collection of buildings with a common name. Can be a flat, story, floor, room, or apartment.',
    ),
}).describe(
  'The non-portable additional address details that are sometimes needed for compliance, risk, or other scenarios where fine-grain address information might be needed. Not portable with common third party and open source. Redundant with core fields.<br/>For example, `address_portable.address_line_1` is usually a combination of `address_details.street_number`, `street_name`, and `street_type`.',
)

export type AddressDetails = typeof AddressDetailsSchema.infer

export const CountryCodeSchema = type('string')
  .and(/^([A-Z]{2}|C2)$/)
  .narrow((data, ctx) => [...data].length === 2 || ctx.mustBe('exactly 2 characters'))
  .describe(
    'The [two-character ISO 3166-1 code](/api/rest/reference/country-codes/) that identifies the country or region.<blockquote><strong>Note:</strong> The country code for Great Britain is <code>GB</code> and not <code>UK</code> as used in the top-level domain names for that country. Use the `C2` country code for China worldwide for comparable uncontrolled price (CUP) method, bank card, and cross-border transactions.</blockquote>',
  )

export type CountryCode = typeof CountryCodeSchema.infer

export const AddressPortableSchema = type({
  'address_line_1?': type('string')
    .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
    .describe(
      'The first line of the address. For example, number or street. For example, `173 Drury Lane`. Required for data entry and compliance and risk checks. Must contain the full address.',
    ),
  'address_line_2?': type('string')
    .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
    .describe('The second line of the address. For example, suite or apartment number.'),
  'address_line_3?': type('string')
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe(
      'The third line of the address, if needed. For example, a street complement for Brazil, direction text, such as `next to Walmart`, or a landmark in an Indian address.',
    ),
  'admin_area_4?': type('string')
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe(
      'The neighborhood, ward, or district. Smaller than `admin_area_level_3` or `sub_locality`. Value is:<ul><li>The postal sorting code for Guernsey and many French territories, such as French Guiana.</li><li>The fine-grained administrative levels in China.</li></ul>',
    ),
  'admin_area_3?': type('string')
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe(
      'A sub-locality, suburb, neighborhood, or district. Smaller than `admin_area_level_2`. Value is:<ul><li>Brazil. Suburb, bairro, or neighborhood.</li><li>India. Sub-locality or district. Street name information is not always available but a sub-locality or district can be a very small area.</li></ul>',
    ),
  'admin_area_2?': type('string')
    .narrow((data, ctx) => [...data].length <= 120 || ctx.mustBe('at most 120 characters'))
    .describe('A city, town, or village. Smaller than `admin_area_level_1`.'),
  'admin_area_1?': type('string')
    .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
    .describe(
      'The highest level sub-division in a country, which is usually a province, state, or ISO-3166-2 subdivision. Format for postal delivery. For example, `CA` and not `California`. Value, by country, is:<ul><li>UK. A county.</li><li>US. A state.</li><li>Canada. A province.</li><li>Japan. A prefecture.</li><li>Switzerland. A kanton.</li></ul>',
    ),
  'postal_code?': type('string')
    .narrow((data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters'))
    .describe(
      'The postal code, which is the zip code or equivalent. Typically required for countries with a postal code or an equivalent. See [postal code](https://en.wikipedia.org/wiki/Postal_code).',
    ),
  country_code: CountryCodeSchema,
  'address_details?': AddressDetailsSchema,
}).describe(
  'The portable international postal address. Maps to [AddressValidationMetadata](https://github.com/googlei18n/libaddressinput/wiki/AddressValidationMetadata) and HTML 5.1 [Autofilling form controls: the autocomplete attribute](https://www.w3.org/TR/html51/sec-forms.html#autofilling-form-controls-the-autocomplete-attribute).',
)

export type AddressPortable = typeof AddressPortableSchema.infer

export const AddressPortableListSchema = type(type(AddressPortableSchema).array())
  .and(type('0 <= unknown[] <= 2147483647'))
  .describe("An array of addresses in the user's PayPal profile.")

export type AddressPortableList = typeof AddressPortableListSchema.infer

export const PercentageSchema = type('string')
  .and(/^((-?[0-9]+)|(-?([0-9]+)?[.][0-9]+))$/)
  .describe(
    'The percentage, as a fixed-point, signed decimal number. For example, define a 19.99% interest rate as `19.99`.',
  )

export type Percentage = typeof PercentageSchema.infer

export const CurrencyCodeSchema = type('string')
  .narrow((data, ctx) => [...data].length === 3 || ctx.mustBe('exactly 3 characters'))
  .describe(
    'The [three-character ISO-4217 currency code](/api/rest/reference/currency-codes/) that identifies the currency.',
  )

export type CurrencyCode = typeof CurrencyCodeSchema.infer

export const MoneySchema = type({
  currency_code: CurrencyCodeSchema,
  value: type('string')
    .and(/^((-?[0-9]+)|(-?([0-9]+)?[.][0-9]+))$/)
    .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
    .describe(
      'The value, which might be:<ul><li>An integer for currencies like `JPY` that are not typically fractional.</li><li>A decimal fraction for currencies like `TND` that are subdivided into thousandths.</li></ul>For the required number of decimal places for a currency code, see [Currency Codes](/api/rest/reference/currency-codes/).',
    ),
}).describe(
  'The currency and amount for a financial transaction, such as a balance or payment due.',
)

export type Money = typeof MoneySchema.infer

export const DiscountSchema = type({
  'percent?': PercentageSchema.describe(
    'The discount as a percentage value. Value is from `0` to `100`. Supports up to five decimal places.',
  ),
  'amount?': MoneySchema.describe(
    'The invoice level discount amount. Value is from `0` to `1000000`. Supports up to two decimal places.',
  ),
}).describe(
  'The discount as a percent or amount at invoice level. The invoice discount amount is subtracted from the item total.',
)

export type Discount = typeof DiscountSchema.infer

export const AggregatedDiscountSchema = type({
  'invoice_discount?': DiscountSchema.describe(
    'The discount as a percent or amount at invoice level. The invoice discount amount is subtracted from the item total.',
  ),
  'item_discount?': MoneySchema.describe(
    'The discount as a percent or amount at item level. The item discount amount is subtracted from each item amount.',
  ),
}).describe(
  'The discount. Can be an item- or invoice-level discount, or both. Can be applied as a percent or amount. If you provide both amount and percent, amount takes precedent.',
)

export type AggregatedDiscount = typeof AggregatedDiscountSchema.infer

export const AmountRangeSchema = type({
  lower_amount: MoneySchema.describe('The lower limit of the amount range.'),
  upper_amount: MoneySchema.describe('The upper limit of the amount range.'),
}).describe('The amount range.')

export type AmountRange = typeof AmountRangeSchema.infer

export const TaxSchema = type({
  name: type('string')
    .and(/^[\s\S]*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('The name of the tax applied on the invoice items.'),
  percent: PercentageSchema.describe(
    'The tax rate. Value is from `0` to `100`. Supports up to five decimal places.',
  ),
  'amount?': MoneySchema.describe(
    'The calculated tax amount. The tax amount is added to the item total.',
  ),
  'tax_note?': type('string')
    .and(/^[\s\S]*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
    .describe('The tax note used to track the tax related data.'),
}).describe(
  'The tax information. Includes the tax name and tax rate of invoice items. The tax amount is added to the item total.',
)

export type Tax = typeof TaxSchema.infer

export const ShippingCostSchema = type({
  'amount?': MoneySchema.describe(
    'The shipping amount. Value is from `0` to `1000000`. Supports up to two decimal places.',
  ),
  'tax?': TaxSchema.describe('The tax associated with the shipping.'),
}).describe('The shipping fee for all items. Includes tax on shipping.')

export type ShippingCost = typeof ShippingCostSchema.infer

export const CustomAmountSchema = type({
  label: type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('The label to the custom amount of the invoice.'),
  'amount?': MoneySchema.describe(
    'The custom amount value. Value is from `-1000000` to `1000000`. Supports up to two decimal places.',
  ),
}).describe(
  'The custom amount to apply to an invoice. If you include a label, you must include a custom amount.',
)

export type CustomAmount = typeof CustomAmountSchema.infer

export const AmountWithBreakdownSchema = type({
  'item_total?': MoneySchema.describe(
    'The subtotal for all items. Must equal the sum of (`items[].unit_amount` * `items[].quantity`) for all items.',
  ),
  'discount?': AggregatedDiscountSchema.describe(
    'The discount can be at the item or invoice level, or both. Can be applied as a percent or amount. If you provide both amount and percent, amount takes precedent.',
  ),
  'tax_total?': MoneySchema.describe('The aggregated amount of the item and shipping taxes.'),
  'shipping?': ShippingCostSchema.describe(
    'The shipping fee for all items. Includes tax on shipping.',
  ),
  'custom?': CustomAmountSchema.describe(
    'The custom amount to apply to an invoice. If you include a label, you must include the custom amount.',
  ),
}).describe(
  'The breakdown of the amount. Includes total item amount, total tax amount, custom amount, and shipping and discounts, if any.',
)

export type AmountWithBreakdown = typeof AmountWithBreakdownSchema.infer

export const AmountSummaryDetailSchema = type({
  'currency_code?': CurrencyCodeSchema,
  'value?': type('string')
    .and(/^((-?[0-9]+)|(-?([0-9]+)?[.][0-9]+))$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
    .describe(
      'The value, which might be:<ul><li>An integer for currencies like `JPY` that are not typically fractional.</li><li>A decimal fraction for currencies like `TND` that are subdivided into thousandths.</li></ul>For the required number of decimal places for a currency code, see [Currency Codes](/docs/integration/direct/rest/currency-codes/).',
    ),
  'breakdown?': AmountWithBreakdownSchema.describe(
    'The breakdown of the amount. Breakdown provides details such as total item amount, total tax amount, custom amount, shipping and discounts, if any.',
  ),
}).describe('The invoice amount summary of item total, discount, tax total, and shipping.')

export type AmountSummaryDetail = typeof AmountSummaryDetailSchema.infer

export const BusinessNameSchema = type({
  'business_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
    .describe('Required. The business name of the party.'),
}).describe('The business name of the party.')

export type BusinessName = typeof BusinessNameSchema.infer

export const NameSchema = type({
  'prefix?': type('string')
    .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
    .describe("The prefix, or title, to the party's name."),
  'given_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
    .describe("When the party is a person, the party's given, or first, name."),
  'surname?': type('string')
    .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
    .describe(
      "When the party is a person, the party's surname or family name. Also known as the last name. Required when the party is a person. Use also to store multiple surnames including the matronymic, or mother's, surname.",
    ),
  'middle_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
    .describe(
      "When the party is a person, the party's middle name. Use also to store multiple middle names including the patronymic, or father's, middle name.",
    ),
  'suffix?': type('string')
    .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
    .describe("The suffix for the party's name."),
  'alternate_full_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
    .describe(
      "DEPRECATED. The party's alternate name. Can be a business name, nickname, or any other name that cannot be split into first, last name. Required when the party is a business.",
    ),
  'full_name?': type('string')
    .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
    .describe("When the party is a person, the party's full name."),
}).describe('The name of the party.')

export type Name = typeof NameSchema.infer

export const ContactNameAddressSchema = type(BusinessNameSchema)
  .and(
    type({
      'name?': NameSchema.describe('The first and Last name of the recipient.'),
      'address?': AddressPortableSchema.describe('The address of the recipient.'),
    }),
  )
  .describe('The contact information of the user. Includes name and address.')

export type ContactNameAddress = typeof ContactNameAddressSchema.infer

export const RestrictiveEmailAddressSchema = type('string')
  .and(
    /^(?!\.)(?:[A-Za-z0-9!#$&'*\/=?^`{|}~_%+-]|\.(?!\.)){1,64}(?<!\.)@(?:[A-Za-z0-9-]|\.(?!\.))+\.[a-zA-Z]{2,}$/,
  )
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'))
  .describe(
    "The internationalized email address with more restrictive rules. This version restricts the local-part to a dot-atom as defined in https://www.ietf.org/rfc/rfc5322.txt. It does not allow for a quoted-string or an obs-local-part. <ul><li>Allows alphanumeric and RFC-allowed special characters, !#$%&'*+-/=?^_`{|}~</li><li>Ensures that the local part does not start with dot (.), have consecutive dots, or end with dot. Ensures that the domain part does not have consecutive dots.</li><li>Ensures that the local part does not exceed 64 characters.</li></ul><blockquote><strong>Note:</strong> Up to 64 characters are allowed before and 255 characters are allowed after the <code>@</code> sign. However, the generally accepted maximum length for an email address is 254 characters. The pattern verifies that an unquoted <code>@</code> sign exists.</blockquote>",
  )

export type RestrictiveEmailAddress = typeof RestrictiveEmailAddressSchema.infer

export const PhoneSchema = type({
  country_code: type('string')
    .and(/^[0-9]{1,3}?$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 3 || ctx.mustBe('at most 3 characters'))
    .describe(
      'The country calling code (CC), in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). The combined length of the CC and the national number must not be greater than 15 digits. The national number consists of a national destination code (NDC) and subscriber number (SN).',
    ),
  national_number: type('string')
    .and(/^[0-9]{1,14}?$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 14 || ctx.mustBe('at most 14 characters'))
    .describe(
      'The national number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). The combined length of the country calling code (CC) and the national number must not be greater than 15 digits. The national number consists of a national destination code (NDC) and subscriber number (SN).',
    ),
  'extension_number?': type('string')
    .and(/^[0-9]{1,15}?$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 15 || ctx.mustBe('at most 15 characters'))
    .describe('The extension number.'),
}).describe(
  'The phone number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en).',
)

export type Phone = typeof PhoneSchema.infer

export const PhoneTypeSchema = type("'FAX' | 'HOME' | 'MOBILE' | 'OTHER' | 'PAGER'").describe(
  'The phone type.',
)

export type PhoneType = typeof PhoneTypeSchema.infer

export const PhoneDetailSchema = type(PhoneSchema)
  .and(type({ 'phone_type?': PhoneTypeSchema }))
  .describe('The phone details. Includes the phone number and type.')

export type PhoneDetail = typeof PhoneDetailSchema.infer

export const DefinitionsPhoneDetailListSchema = type(PhoneDetailSchema)
  .array()
  .describe("The invoice recipient's phone numbers. Extension number is not supported.")

export type DefinitionsPhoneDetailList = typeof DefinitionsPhoneDetailListSchema.infer

export const LanguageSchema = type('string')
  .and(/^[a-z]{2}(?:-[A-Z][a-z]{3})?(?:-(?:[A-Z]{2}|[0-9]{3}))?$/)
  .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
  .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
  .describe(
    'The [language tag](https://tools.ietf.org/html/bcp47#section-2) for the language in which to localize the error-related strings, such as messages, issues, and suggested actions. The tag is made up of the [ISO 639-2 language code](https://www.loc.gov/standards/iso639-2/php/code_list.php), the optional [ISO-15924 script tag](https://www.unicode.org/iso15924/codelists.html), and the [ISO-3166 alpha-2 country code](/api/rest/reference/country-codes/) or [M49 region code](https://unstats.un.org/unsd/methodology/m49/).',
  )

export type Language = typeof LanguageSchema.infer

export const BillingInfoSchema = type(ContactNameAddressSchema)
  .and(
    type({
      'email_address?': RestrictiveEmailAddressSchema.describe(
        'The invoice recipient email address. If you omit this value, the invoice is payable and a notification email is not sent.',
      ),
      'phones?': DefinitionsPhoneDetailListSchema,
      'additional_info?': type('string')
        .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
        .describe('Any additional information about the recipient.'),
      'language?': LanguageSchema.describe(
        "The language in which to show the invoice recipient's email message. Used only when the recipient does not have a PayPal account. If you omit the language and the recipient does not have a PayPal account, the email message is sent in the language of the merchant's PayPal account.",
      ),
    }),
  )
  .describe(
    'The billing information of the invoice recipient. Includes name, address, email, phone, and language.',
  )

export type BillingInfo = typeof BillingInfoSchema.infer

export const PartialPaymentSchema = type({
  'allow_partial_payment?': type('boolean').describe(
    'Indicates whether the invoice allows a partial payment. If `false`, the invoice must be paid in full. If `true`, the invoice allows partial payments.<blockquote><strong>Note:</strong> This feature is not available for users in `India`, `Brazil`, or `Israel`.</blockquote>',
  ),
  'minimum_amount_due?': MoneySchema.describe(
    'The minimum amount allowed for a partial payment. Valid only when `allow_partial_payment` is `true`.',
  ),
}).describe(
  'The partial payment details. Includes the minimum amount that the invoicer expects from the payer.',
)

export type PartialPayment = typeof PartialPaymentSchema.infer

export const TemplateConfigurationSchema = type({
  'tax_calculated_after_discount?': type('boolean').describe(
    'Indicates whether the tax is calculated before or after a discount. If `false`, the tax is calculated before a discount. If `true`, the tax is calculated after a discount.',
  ),
  'tax_inclusive?': type('boolean').describe('Indicates whether the unit price includes tax.'),
  'allow_tip?': type('boolean').describe(
    'Indicates whether the invoice enables the customer to enter a tip amount during payment. If `true`, the invoice shows a tip amount field so that the customer can enter a tip amount. If `false`, the invoice does not show a tip amount field.<blockquote><strong>Note:</strong> This feature is not available for users in `Hong Kong`, `Taiwan`, `India`, or `Japan`.</blockquote>',
  ),
  'partial_payment?': PartialPaymentSchema.describe(
    'The partial payment details. Includes the minimum amount that the invoicer wants the payer to pay.',
  ),
  'has_conditional_rule?': type('boolean').describe(
    'Indicates whether conditional pricing rules are applied to the invoice. If `true`, pricing rules (such as discounts or surcharges based on specific conditions) are applied. If `false`, no conditional pricing rules are applied.',
  ),
}).describe(
  'The template configuration details. Includes tax information, tip, and partial payment.',
)

export type TemplateConfiguration = typeof TemplateConfigurationSchema.infer

export const ConfigurationSchema = type(TemplateConfigurationSchema)
  .and(
    type({
      'template_id?': type('string')
        .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
        .describe(
          "The template ID. The template determines the layout of the invoice. Includes which fields to show and hide.<blockquote><strong>Note:</strong> This is an optional field. If you wish to customize the invoice layout using a specific template, provide a valid template ID here. You can either use an existing template ID or create a new template via the create template API and then use the newly created template's ID.</blockquote>",
        ),
    }),
  )
  .describe(
    'The invoice configuration details. Includes partial payment, tip, and tax calculated after discount.',
  )

export type Configuration = typeof ConfigurationSchema.infer

export const DateTimeSchema = type('string')
  .and(
    /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
  )
  .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .describe(
    'The date and time, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). Seconds are required while fractional seconds are optional.<blockquote><strong>Note:</strong> The regular expression provides guidance but does not reject all invalid dates.</blockquote>',
  )

export type DateTime = typeof DateTimeSchema.infer

export const ConnectionSchema = type({
  'platform_name?': type('string')
    .and(/^.*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      'The name of the platform. This property supports Unicode. The pattern is not provided because the value is defined by an external party.',
    ),
  'last_sync_time?': DateTimeSchema.describe(
    'The date and time when the resource is last synced with the accounting platform. This property supports Unicode.',
  ),
  'last_sync_status?': type("'IN_PROGRESS' | 'SUCCESS' | 'FAILED'").describe(
    'The status of the last sync. This property supports Unicode.',
  ),
}).describe('This lists last sync status and connection platform name.')

export type Connection = typeof ConnectionSchema.infer

export const ConnectionListSchema = type(type(ConnectionSchema).array())
  .and(type('1 <= unknown[] <= 1000'))
  .describe('An array of connection-level details.')

export type ConnectionList = typeof ConnectionListSchema.infer

export const ConnectionsSchema = type({ 'connections?': ConnectionListSchema }).describe(
  'This object contains an array of connection details. It is used to load sync status for a user.',
)

export type Connections = typeof ConnectionsSchema.infer

export const ConnectionsListSchema = type(type(ConnectionsSchema).array())
  .and(type('1 <= unknown[] <= 1000'))
  .describe('An array of connection-level details.')

export type ConnectionsList = typeof ConnectionsListSchema.infer

export const DateNoTimeSchema = type('string')
  .and(/^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])$/)
  .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters'))
  .describe(
    'The stand-alone date, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). To represent special legal values, such as a date of birth, you should use dates with no associated time or time-zone data. Whenever possible, use the standard `date_time` type. This regular expression does not validate all dates. For example, February 31 is valid and nothing is known about leap years.',
  )

export type DateNoTime = typeof DateNoTimeSchema.infer

export const DateRangeSchema = type({
  start: DateNoTimeSchema.describe(
    'The start date of the range. Filters invoices by creation date, invoice date, due date, and payment date.',
  ),
  end: DateNoTimeSchema.describe(
    'The end date of the range. Filters invoices by creation date, invoice date, due date, and payment date.',
  ),
}).describe(
  'The date range. Filters invoices by creation date, invoice date, due date, and payment date.',
)

export type DateRange = typeof DateRangeSchema.infer

export const DateTimeRangeSchema = type({
  start: DateTimeSchema.describe(
    'The start date of the range. Filters invoices by creation date, invoice date, due date, and payment date.',
  ),
  end: DateTimeSchema.describe(
    'The end date of the range. Filters invoices by creation date, invoice date, due date, and payment date. <blockquote><strong>Note: The regular expression provides guidance but does not reject all invalid dates.</strong></blockquote><br/>Minimum length: 20.<br/>Maximum length: 64<br/>Pattern: <code>^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$</code>',
  ),
}).describe(
  'The date and time range. Filters invoices by creation date, invoice date, due date, and payment date.',
)

export type DateTimeRange = typeof DateTimeRangeSchema.infer

export const UnitOfMeasureSchema = type("'QUANTITY' | 'HOURS' | 'AMOUNT'").describe(
  'The unit of measure for the invoiced item.',
)

export type UnitOfMeasure = typeof UnitOfMeasureSchema.infer

export const ItemSchema = type({
  'id?': type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 22 || ctx.mustBe('at most 22 characters'))
    .describe('The ID of the invoice line item.'),
  name: type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The item name for the invoice line item.'),
  'description?': type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
    .describe('The item description for the invoice line item.'),
  quantity: type('string')
    .and(/\d+(.\d{1,5})?$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 14 || ctx.mustBe('at most 14 characters'))
    .describe(
      'The quantity of the item that the invoicer provides to the payer. Value is from `-1000000` to `1000000`. Supports up to five decimal places.',
    ),
  unit_amount: MoneySchema.describe(
    'The unit price of the item. This does not include tax and discount. Value is from `-1000000` to `1000000`. Supports up to two decimal places.',
  ),
  'tax?': TaxSchema.describe(
    'The tax associated with the item. The tax amount is added to the item total. Value is from `0` to `100`. Supports up to five decimal places.',
  ),
  'item_date?': DateNoTimeSchema.describe(
    'The date when the item or service was provided, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). For example, *yyyy*-*MM*-*dd*T*z*.',
  ),
  'discount?': DiscountSchema.describe(
    'Discount as a percent or amount at invoice level. The invoice discount amount is subtracted from the item total.',
  ),
  'unit_of_measure?': UnitOfMeasureSchema.describe(
    'The unit of measure for the invoiced item. For `AMOUNT` the `unit_amount` and `quantity` are not shown on the invoice.<blockquote><strong>Note:</strong> If your specify different `unit_of_measure` values for the same invoice, the invoice uses the first value.</blockquote>',
  ),
}).describe('An array of invoice line item information. The maximum items for an invoice is `100`.')

export type Item = typeof ItemSchema.infer

export const DefinitionsItemListSchema = type(type(ItemSchema).array())
  .and(type('0 <= unknown[] <= 100'))
  .describe('An array of invoice line-item information.')

export type DefinitionsItemList = typeof DefinitionsItemListSchema.infer

export const RecipientInfoSchema = type({
  'billing_info?': BillingInfoSchema.describe(
    'The billing information for the invoice recipient. Includes name, address, email, phone, and language.',
  ),
  'shipping_info?': ContactNameAddressSchema.describe(
    "The recipient's shipping information. Includes the user's contact information, which includes name and address.",
  ),
}).describe(
  'The billing and shipping information. Includes name, email, address, phone, and language.',
)

export type RecipientInfo = typeof RecipientInfoSchema.infer

export const DefinitionsRecipientInfoListSchema = type(type(RecipientInfoSchema).array())
  .and(type('0 <= unknown[] <= 100'))
  .describe(
    'The billing and shipping information. Includes name, email, address, phone, and language.',
  )

export type DefinitionsRecipientInfoList = typeof DefinitionsRecipientInfoListSchema.infer

export const FileReferenceSchema = type({
  'id?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The ID of the referenced file.'),
  'reference_url?': type('string.url')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
    .describe('The reference URL for the file.'),
  'content_type?': type('string').describe(
    'The [Internet Assigned Numbers Authority (IANA) media type of the file](https://www.iana.org/assignments/media-types/media-types.xhtml).',
  ),
  'create_time?': DateTimeSchema.describe(
    'The date and time when the file was created, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
  ),
  'size?': type('string')
    .and(/^[0-9]+$/)
    .describe('The size of the file, in bytes.'),
}).describe(
  'The file reference. Can be a file in PayPal MediaServ, PayPal DMS, or other custom store.',
)

export type FileReference = typeof FileReferenceSchema.infer

export const FileReferenceListSchema = type(type(FileReferenceSchema).array())
  .and(type('0 <= unknown[] <= 2147483647'))
  .describe('An array of PayPal IDs for the files that are attached to an invoice.')

export type FileReferenceList = typeof FileReferenceListSchema.infer

export const DetailSchema = type({
  'reference?': type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 120 || ctx.mustBe('at most 120 characters'))
    .describe('The reference data. Includes a Purchase Order (PO) number.'),
  currency_code: CurrencyCodeSchema.describe(
    'The [three-character ISO-4217 currency code](/docs/integration/direct/rest/currency-codes/) that identifies the currency.',
  ),
  'note?': type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 4000 || ctx.mustBe('at most 4000 characters'))
    .describe('A note to the invoice recipient. Also appears on the invoice notification email.'),
  'terms_and_conditions?': type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 4000 || ctx.mustBe('at most 4000 characters'))
    .describe(
      'The general terms of the invoice. Can include return or cancellation policy and other terms and conditions.',
    ),
  'memo?': type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe('A private bookkeeping memo for the user.'),
  'attachments?': FileReferenceListSchema,
}).describe('The details of the invoice like notes, terms and conditions, memo, attachments.')

export type Detail = typeof DetailSchema.infer

export const EmailAddressSchema = type('string')
  .and(
    /^(?:[A-Za-z0-9!#$%&'*+\/=?^_`{|}~-]+(?:\.[A-Za-z0-9!#$%&'*+\/=?^_`{|}~-]+)*|"(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21\x23-\x5b\x5d-\x7f]|\\[\x01-\x09\x0b\x0c\x0e-\x7f])*")@(?:(?:[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?\.)+[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?|\[(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?|[A-Za-z0-9-]*[A-Za-z0-9]:(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21-\x5a\x53-\x7f]|\\[\x01-\x09\x0b\x0c\x0e-\x7f])+)\])$/,
  )
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'))
  .describe(
    'The internationalized email address.<blockquote><strong>Note:</strong> Up to 64 characters are allowed before and 255 characters are allowed after the <code>@</code> sign. However, the generally accepted maximum length for an email address is 254 characters. The pattern verifies that an unquoted <code>@</code> sign exists.</blockquote>',
  )

export type EmailAddress = typeof EmailAddressSchema.infer

export const EmailAddressListSchema = type(type(EmailAddressSchema).array())
  .and(type('0 <= unknown[] <= 100'))
  .describe(
    'An array of one or more CC: emails to which notifications are sent. If you omit this parameter, a notification is sent to all CC: email addresses that are part of the invoice.<blockquote><strong>Note:</strong> Valid values are email addresses in the `additional_recipients` value associated with the invoice.</blockquote>',
  )

export type EmailAddressList = typeof EmailAddressListSchema.infer

export const ErrorLocationSchema = type("'body' | 'path' | 'query'").describe(
  'The location of the field that caused the error. Value is `body`, `path`, or `query`.',
)

export type ErrorLocation = typeof ErrorLocationSchema.infer

export const ErrorDetailsSchema = type({
  'field?': type('string').describe(
    "The field that caused the error. If this field is in the body, set this value to the field's JSON pointer value. Required for client-side errors.",
  ),
  'value?': type('string').describe('The value of the field that caused the error.'),
  'location?': ErrorLocationSchema,
  issue: type('string').describe('The unique, fine-grained application-level error code.'),
  'description?': type('string').describe(
    'The human-readable description for an issue. The description can change over the lifetime of an API, so clients must not depend on this value.',
  ),
}).describe('The error details. Required for client-side `4XX` errors.')

export type ErrorDetails = typeof ErrorDetailsSchema.infer

export const ErrorLinkDescriptionSchema = type({
  href: type('string')
    .and(/^.*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 20000 || ctx.mustBe('at most 20000 characters'))
    .describe(
      'The complete target URL. To make the related call, combine the method with this [URI Template-formatted](https://tools.ietf.org/html/rfc6570) link. For pre-processing, include the `$`, `(`, and `)` characters. The `href` is the key HATEOAS component that links a completed call with a subsequent call.',
    ),
  rel: type('string')
    .and(/^.*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe(
      'The [link relation type](https://tools.ietf.org/html/rfc5988#section-4), which serves as an ID for a link that unambiguously describes the semantics of the link. See [Link Relations](https://www.iana.org/assignments/link-relations/link-relations.xhtml).',
    ),
  'method?': type("'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH'").describe(
    'The HTTP method required to make the related call.',
  ),
}).describe('The request-related [HATEOAS link](/api/rest/responses/#hateoas-links) information.')

export type ErrorLinkDescription = typeof ErrorLinkDescriptionSchema.infer

export const Error400Schema = type({
  'name?': "'INVALID_REQUEST'",
  'message?': "'Request is not well-formed, syntactically incorrect, or violates schema.'",
  'details?': type(ErrorDetailsSchema).array(),
  'debug_id?': type('string').describe('The PayPal internal ID. Used for correlation purposes.'),
  'links?': type(type(ErrorLinkDescriptionSchema).array())
    .and(type('0 <= unknown[] <= 10000'))
    .describe(
      'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
    ),
}).describe('Request is not well-formed, syntactically incorrect, or violates schema.')

export type Error400 = typeof Error400Schema.infer

export const Error401Schema = type({
  'name?': "'AUTHENTICATION_FAILURE'",
  'message?':
    "'Authentication failed due to missing authorization header, or invalid authentication credentials.'",
  'details?': type(ErrorDetailsSchema).array(),
  'debug_id?': type('string').describe('The PayPal internal ID. Used for correlation purposes.'),
  'links?': type(type(ErrorLinkDescriptionSchema).array())
    .and(type('0 <= unknown[] <= 10000'))
    .describe(
      'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
    ),
}).describe(
  'Authentication failed due to missing Authorization header, or invalid authentication credentials.',
)

export type Error401 = typeof Error401Schema.infer

export const Error403Schema = type({
  'name?': "'NOT_AUTHORIZED'",
  'message?': "'Authorization failed due to insufficient permissions.'",
  'details?': type(ErrorDetailsSchema).array(),
  'debug_id?': type('string').describe('The PayPal internal ID. Used for correlation purposes.'),
  'links?': type(type(ErrorLinkDescriptionSchema).array())
    .and(type('0 <= unknown[] <= 10000'))
    .describe(
      'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
    ),
}).describe(
  'The client is not authorized to access this resource, although it may have valid credentials. ',
)

export type Error403 = typeof Error403Schema.infer

export const Error404Schema = type({
  'name?': "'RESOURCE_NOT_FOUND'",
  'message?': "'The specified resource does not exist.'",
  'details?': type(ErrorDetailsSchema).array(),
  'debug_id?': type('string').describe('The PayPal internal ID. Used for correlation purposes.'),
  'links?': type(type(ErrorLinkDescriptionSchema).array())
    .and(type('0 <= unknown[] <= 10000'))
    .describe(
      'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
    ),
}).describe(
  'The server has not found anything matching the request URI. This either means that the URI is incorrect or the resource is not available.',
)

export type Error404 = typeof Error404Schema.infer

export const Error409Schema = type({
  'name?': "'RESOURCE_CONFLICT'",
  'message?': "'The server has detected a conflict while processing this request.'",
  'details?': type(ErrorDetailsSchema).array(),
  'debug_id?': type('string').describe('The PayPal internal ID. Used for correlation purposes.'),
  'links?': type(type(ErrorLinkDescriptionSchema).array())
    .and(type('0 <= unknown[] <= 10000'))
    .describe(
      'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
    ),
}).describe('The server has detected a conflict while processing this request.')

export type Error409 = typeof Error409Schema.infer

export const Error415Schema = type({
  'name?': "'UNSUPPORTED_MEDIA_TYPE'",
  'message?': type.enumerated("The server does not support the request payload's media type."),
  'details?': type(ErrorDetailsSchema).array(),
  'debug_id?': type('string').describe('The PayPal internal ID. Used for correlation purposes.'),
  'links?': type(type(ErrorLinkDescriptionSchema).array())
    .and(type('0 <= unknown[] <= 10000'))
    .describe(
      'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
    ),
}).describe("The server does not support the request payload's media type.")

export type Error415 = typeof Error415Schema.infer

export const Error422Schema = type({
  'name?': "'UNPROCESSABLE_ENTITY'",
  'message?':
    "'The requested action could not be performed, semantically incorrect, or failed business validation.'",
  'details?': type(ErrorDetailsSchema).array(),
  'debug_id?': type('string').describe('The PayPal internal ID. Used for correlation purposes.'),
  'links?': type(type(ErrorLinkDescriptionSchema).array())
    .and(type('0 <= unknown[] <= 10000'))
    .describe(
      'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
    ),
}).describe(
  'The requested action cannot be performed and may require interaction with APIs or processes outside of the current request. This is distinct from a 500 response in that there are no systemic problems limiting the API from performing the request.',
)

export type Error422 = typeof Error422Schema.infer

export const Error500Schema = type({
  'name?': "'INTERNAL_SERVER_ERROR'",
  'message?': "'An internal server error occurred.'",
  'debug_id?': type('string').describe('The PayPal internal ID. Used for correlation purposes.'),
  'links?': type(type(ErrorLinkDescriptionSchema).array())
    .and(type('0 <= unknown[] <= 10000'))
    .describe(
      'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
    ),
}).describe(
  'This is either a system or application error, and generally indicates that although the client appeared to provide a correct request, something unexpected has gone wrong on the server.',
)

export type Error500 = typeof Error500Schema.infer

export const Error503Schema = type({
  'name?': "'SERVICE_UNAVAILABLE'",
  'message?': "'Service Unavailable.'",
  'debug_id?': type('string').describe('The PayPal internal ID. Used for correlation purposes.'),
  'links?': type(type(ErrorLinkDescriptionSchema).array())
    .and(type('0 <= unknown[] <= 10000'))
    .describe(
      'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
    ),
}).describe(
  'The server is temporarily unable to handle the request, for example, because of planned maintenance or downtime.',
)

export type Error503 = typeof Error503Schema.infer

export const ErrorDefaultSchema = type(
  type(
    type(
      type(
        type(
          type(type(type(Error400Schema).or(Error401Schema)).or(Error403Schema)).or(Error404Schema),
        ).or(Error409Schema),
      ).or(Error415Schema),
    ).or(Error422Schema),
  ).or(Error500Schema),
)
  .or(Error503Schema)
  .describe('The default error response.')

export type ErrorDefault = typeof ErrorDefaultSchema.infer

export const FetchtypeSchema = type({
  'fetch_id?': type('boolean').describe('Optional to decide the number or ID.'),
}).describe('Is the fetch type invoice number or id.')

export type Fetchtype = typeof FetchtypeSchema.infer

export const FieldsSchema = type('string')
  .and(/^[\S\s]*$/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow(
    (data, ctx) => [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
  )
  .describe('The name of the field.')

export type Fields = typeof FieldsSchema.infer

export const FieldsListSchema = type(type(FieldsSchema).array())
  .and(type('0 <= unknown[] <= 5'))
  .describe(
    'A CSV file of fields to return for the user, if available. Because the invoice object can be very large, field filtering is required. Valid collection fields are <code>items</code>, <code>payments</code>, <code>refunds</code>, <code>additional_recipients_info</code>, and <code>attachments</code>.',
  )

export type FieldsList = typeof FieldsListSchema.infer

export const InvoiceStatusSchema = type(
  "'DRAFT' | 'SENT' | 'SCHEDULED' | 'PAID' | 'MARKED_AS_PAID' | 'CANCELLED' | 'REFUNDED' | 'PARTIALLY_PAID' | 'PARTIALLY_REFUNDED' | 'MARKED_AS_REFUNDED' | 'UNPAID' | 'PAYMENT_PENDING' | 'AUTO_CANCELLED' | 'PAID_EXTERNAL' | 'REFUNDED_EXTERNAL' | 'SHARED'",
).describe('The status of the invoice.')

export type InvoiceStatus = typeof InvoiceStatusSchema.infer

export const PaymentTermTypeSchema = type(
  "'DUE_ON_RECEIPT' | 'DUE_ON_DATE_SPECIFIED' | 'NET_10' | 'NET_15' | 'NET_30' | 'NET_45' | 'NET_60' | 'NET_90' | 'NO_DUE_DATE'",
).describe(
  'The payment term. Payment can be due upon receipt, a specified date, or in a set number of days.',
)

export type PaymentTermType = typeof PaymentTermTypeSchema.infer

export const PaymentTermSchema = type({
  'term_type?': PaymentTermTypeSchema.describe(
    'The payment term. Payment can be due upon receipt, a specified date, or in a set number of days.',
  ),
}).describe(
  'The payment term of the invoice. Payment can be due upon receipt, a specified date, or in a set number of days.',
)

export type PaymentTerm = typeof PaymentTermSchema.infer

export const InvoicePaymentTermSchema = type(PaymentTermSchema)
  .and(
    type({
      'due_date?': DateNoTimeSchema.describe(
        'The date when the invoice payment is due, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). For example, *yyyy*-*MM*-*dd*T*z*.',
      ),
    }),
  )
  .describe(
    'The payment term of the invoice. Payment can be due upon receipt, a specified date, or in a set number of days.',
  )

export type InvoicePaymentTerm = typeof InvoicePaymentTermSchema.infer

export const TemplateMetadataSchema = type({
  'create_time?': DateTimeSchema.describe(
    'The date and time when the resource was created, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
  ),
  'created_by?': type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow(
      (data, ctx) => [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
    )
    .describe('The email address of the account that created the resource.'),
  'last_update_time?': DateTimeSchema.describe(
    'The date and time when the resource was last edited, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
  ),
  'last_updated_by?': type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow(
      (data, ctx) => [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
    )
    .describe('The email address of the account that last edited the resource.'),
}).describe('The audit metadata. Captures all template actions on create and update.')

export type TemplateMetadata = typeof TemplateMetadataSchema.infer

export const InvoiceCreationFlowSchema = type(
  "'MULTIPLE_RECIPIENTS_GROUP' | 'BATCH' | 'REGULAR_SINGLE'",
).describe(
  'The frequency at which the invoice is sent:<ul><li>Multiple recipient. Sent to multiple recipients.</li><li>Batch. Sent in a batch.</li><li>Regular single. Sent one time to a single recipient.</li></ul>',
)

export type InvoiceCreationFlow = typeof InvoiceCreationFlowSchema.infer

export const MetadataSchema = type(TemplateMetadataSchema)
  .and(
    type({
      'cancel_time?': DateTimeSchema.describe(
        'The date and time when the resource was canceled, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
      ),
      'cancelled_by?': type('string').describe('The actor who canceled the resource.'),
      'first_sent_time?': DateTimeSchema.describe(
        'The date and time when the resource was first sent, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
      ),
      'last_sent_time?': DateTimeSchema.describe(
        'The date and time when the resource was last sent, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
      ),
      'last_sent_by?': type('string').describe(
        'The email address of the account that last sent the resource.',
      ),
      'created_by_flow?': InvoiceCreationFlowSchema.describe(
        'The flow variation that created this invoice.',
      ),
      'recipient_view_url?': type('string.url').describe(
        'The URL for the invoice payer view hosted on paypal.com.',
      ),
      'invoicer_view_url?': type('string.url').describe(
        'The URL for the invoice merchant view hosted on paypal.com.',
      ),
    }),
  )
  .describe(
    'The audit metadata. Captures all invoicing actions on create, send, update, and cancel.',
  )

export type Metadata = typeof MetadataSchema.infer

export const InvoiceDetailSchema = type(DetailSchema)
  .and(
    type({
      'invoice_number?': type('string')
        .narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters'))
        .describe(
          'The invoice number. Default is the number that is auto-incremented number from the last number.',
        ),
      'invoice_date?': DateNoTimeSchema.describe(
        'The invoice date as specificed by the sender, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). Only UTC is supported in response. For example, *yyyy*-*MM*-*dd*T*z*.',
      ),
      'payment_term?': InvoicePaymentTermSchema.describe(
        'The payment due date for the invoice. Value is either but not both <code>term_type</code> or <code>due_date</code>.',
      ),
      'metadata?': MetadataSchema.describe(
        'The audit metadata. Captures all invoicing actions on create, send, update, and cancel.',
      ),
    }),
  )
  .describe(
    'The details of the invoice. Includes invoice number, date, payment terms, and audit metadata.',
  )

export type InvoiceDetail = typeof InvoiceDetailSchema.infer

export const PhoneDetailListSchema = type(PhoneDetailSchema)
  .array()
  .describe(
    "An array of invoicer's phone numbers. The invoicer can choose to hide the phone number on the invoice.",
  )

export type PhoneDetailList = typeof PhoneDetailListSchema.infer

export const InvoicerInfoSchema = type(ContactNameAddressSchema)
  .and(
    type({
      'email_address?': RestrictiveEmailAddressSchema.describe(
        "The invoicer email address, which must be listed in the user's PayPal profile. If you omit this value, notifications are sent from and to the primary email address but do not appear on the invoice.",
      ),
      'phones?': PhoneDetailListSchema,
      'website?': type('string.url')
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe("The invoicer's website."),
      'tax_id?': type('string')
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe("The invoicer's tax ID."),
      'additional_notes?': type('string')
        .narrow((data, ctx) => [...data].length <= 400 || ctx.mustBe('at most 400 characters'))
        .describe('Any additional information. Includes business hours.'),
      'logo_url?': type('string.url')
        .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
        .describe(
          'The full URL to an external logo image. The logo image must not be larger than 250 pixels wide by 90 pixels high.',
        ),
    }),
  )
  .describe('The invoicer business information that appears on the invoice.')

export type InvoicerInfo = typeof InvoicerInfoSchema.infer

export const RecipientInfoListSchema = type(type(RecipientInfoSchema).array())
  .and(type('0 <= unknown[] <= 100'))
  .describe(
    'The billing and shipping information. Includes name, email, address, phone and language.',
  )

export type RecipientInfoList = typeof RecipientInfoListSchema.infer

export const ItemListSchema = type(type(ItemSchema).array())
  .and(type('0 <= unknown[] <= 100'))
  .describe('An array of invoice line item information.')

export type ItemList = typeof ItemListSchema.infer

export const PaymentTypeSchema = type("'PAYPAL' | 'EXTERNAL'").describe(
  'The payment type. Can be PayPal or an external payment. Includes cash or a check.',
)

export type PaymentType = typeof PaymentTypeSchema.infer

export const PaymentMethodSchema = type(
  "'BANK_TRANSFER' | 'CASH' | 'CHECK' | 'CREDIT_CARD' | 'DEBIT_CARD' | 'PAYPAL' | 'WIRE_TRANSFER' | 'OTHER'",
).describe('The payment mode or method through which the invoicer can accept the payments.')

export type PaymentMethod = typeof PaymentMethodSchema.infer

export const PaymentDetailSchema = type({
  'type?': PaymentTypeSchema.describe(
    'The payment type in an invoicing flow which can be PayPal or an external cash or check payment.',
  ),
  'payment_id?': type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 22 || ctx.mustBe('at most 22 characters'))
    .describe('The ID for a PayPal payment transaction. Required for the `PAYPAL` payment type.'),
  'payment_date?': DateNoTimeSchema.describe(
    'The date when the invoice was paid, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). For example, *yyyy*-*MM*-*dd* *z*.',
  ),
  method: PaymentMethodSchema.describe(
    'The payment mode or method through which the invoicer can accept the payment.',
  ),
  'note?': type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
    .describe('A note associated with an external cash or check payment.'),
  'amount?': MoneySchema.describe(
    'The payment amount to record against the invoice. If you omit this parameter, the total invoice amount is marked as paid. This amount cannot exceed the amount due.',
  ),
  'shipping_info?': ContactNameAddressSchema.describe(
    "The recipient's shipping information. Includes the user's contact information, which includes name and address.",
  ),
}).describe(
  'The payment details of the invoice. Includes payment type, method, date, discount, and transaction type.',
)

export type PaymentDetail = typeof PaymentDetailSchema.infer

export const PaymentDetailListSchema = type(type(PaymentDetailSchema).array())
  .and(type('0 <= unknown[] <= 100'))
  .describe(
    'An array of payment details for the invoice. The payment details of the invoice like payment type, method, date, discount and transaction type.',
  )

export type PaymentDetailList = typeof PaymentDetailListSchema.infer

export const PaymentsSchema = type({
  'paid_amount?': MoneySchema.describe('The aggregated payment amounts against this invoice.'),
  'transactions?': PaymentDetailListSchema,
}).describe('An array of payments registered against the invoice.')

export type Payments = typeof PaymentsSchema.infer

export const RefundDetailSchema = type({
  'type?': PaymentTypeSchema.describe(
    'The PayPal refund type. Indicates whether the refund was paid through PayPal or externally in the invoicing flow. The record refund method supports the `EXTERNAL` refund type. The `PAYPAL` refund type is supported for backward compatibility.',
  ),
  'refund_id?': type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 22 || ctx.mustBe('at most 22 characters'))
    .describe('The ID for a PayPal payment transaction. Required for the `PAYPAL` payment type.'),
  'refund_date?': DateNoTimeSchema.describe(
    'The date when the invoice was refunded, in [Internet date format](https://tools.ietf.org/html/rfc3339#section-5.6). For example, `2014-02-27`.',
  ),
  'amount?': MoneySchema.describe(
    'The amount to record as refunded. If you omit the amount, the total invoice paid amount is recorded as refunded.',
  ),
  method: PaymentMethodSchema.describe(
    'The payment mode or method through which the invoicer can accept the payments.',
  ),
}).describe(
  'The refund details of the invoice. Includes the refund type, date, amount, and method.',
)

export type RefundDetail = typeof RefundDetailSchema.infer

export const RefundDetailListSchema = type(type(RefundDetailSchema).array())
  .and(type('0 <= unknown[] <= 100'))
  .describe(
    'An array of refund details for the invoice. Includes the refund type, date, amount, and method.',
  )

export type RefundDetailList = typeof RefundDetailListSchema.infer

export const RefundsSchema = type({
  'refund_amount?': MoneySchema.describe('The aggregated refund amounts.'),
  'transactions?': RefundDetailListSchema,
}).describe('The invoicing refund details. Includes the refund type, date, amount, and method.')

export type Refunds = typeof RefundsSchema.infer

export const LinkDescriptionSchema = type({
  href: type('string').describe(
    'The complete target URL. To make the related call, combine the method with this [URI Template-formatted](https://tools.ietf.org/html/rfc6570) link. For pre-processing, include the `$`, `(`, and `)` characters. The `href` is the key HATEOAS component that links a completed call with a subsequent call.',
  ),
  rel: type('string').describe(
    'The [link relation type](https://tools.ietf.org/html/rfc5988#section-4), which serves as an ID for a link that unambiguously describes the semantics of the link. See [Link Relations](https://www.iana.org/assignments/link-relations/link-relations.xhtml).',
  ),
  'method?': type(
    "'GET' | 'POST' | 'PUT' | 'DELETE' | 'HEAD' | 'CONNECT' | 'OPTIONS' | 'PATCH'",
  ).describe('The HTTP method required to make the related call.'),
}).describe('The request-related [HATEOAS link](/api/rest/responses/#hateoas-links) information.')

export type LinkDescription = typeof LinkDescriptionSchema.infer

export const LinkDescriptionListSchema = type(type(LinkDescriptionSchema).array())
  .and(type('0 <= unknown[] <= 2147483647'))
  .describe(
    'An array of request-related [HATEOAS links](/docs/api/reference/api-responses/#hateoas-links).',
  )

export type LinkDescriptionList = typeof LinkDescriptionListSchema.infer

export const InvoiceSchema = type({
  'id?': type('string')
    .and(/^[\s\S]*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
    .describe('The ID of the invoice.'),
  'parent_id?': type('string')
    .and(/^[\s\S]*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
    .describe(
      'The parent ID to an invoice that defines the group invoice to which the invoice is related.',
    ),
  'status?': InvoiceStatusSchema,
  detail: InvoiceDetailSchema.describe(
    'The details of the invoice. Includes the invoice number, date, payment terms, and audit metadata.',
  ),
  'invoicer?': InvoicerInfoSchema.describe(
    'The invoicer information. Includes the business name, email, address, phone, fax, tax ID, additional notes, and logo URL.',
  ),
  'primary_recipients?': RecipientInfoListSchema,
  'additional_recipients?': EmailAddressListSchema,
  'items?': ItemListSchema,
  'configuration?': ConfigurationSchema.describe(
    'The invoice configuration details. Includes partial payment, tip, and tax calculated after discount.',
  ),
  'amount?': AmountSummaryDetailSchema.describe(
    'The invoice amount summary of item total, discount, tax total and shipping..',
  ),
  'due_amount?': MoneySchema.describe(
    'The due amount, which is the balance amount outstanding after payments.',
  ),
  'gratuity?': MoneySchema.describe('The amount paid by the payer as gratuity to the invoicer.'),
  'payments?': PaymentsSchema.describe('List of payments registered against the invoice..'),
  'refunds?': RefundsSchema.describe(
    'List of refunds against this invoice. The invoicing refund details includes refund type, date, amount, and method.',
  ),
  'links?': LinkDescriptionListSchema,
}).describe(
  'The invoice details which includes all information of the invoice like items, billing information.',
)

export type Invoice = typeof InvoiceSchema.infer

export const InvoiceConnectionDetailsSchema = type({
  'id?': type('string')
    .and(/^[A-Za-z0-9\-]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('The ID of the invoice. This property supports Unicode.'),
  'connection_status?': ConnectionsListSchema,
}).describe('Returns invoice connection status with timestamp per invoice.')

export type InvoiceConnectionDetails = typeof InvoiceConnectionDetailsSchema.infer

export const InvoiceListSchema = type(type(InvoiceSchema).array())
  .and(type('0 <= unknown[] <= 100'))
  .describe('The list of invoices that match the search criteria.')

export type InvoiceList = typeof InvoiceListSchema.infer

export const InvoiceNumberSchema = type({
  'invoice_number?': type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters'))
    .describe(
      'The invoice number. If you omit this value, the default is the auto-incremented number from the last number.',
    ),
  'invoice_id?': type('string')
    .and(/^(INV2-)[A-Z0-9\-]{19}$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 24 || ctx.mustBe('at most 24 characters'))
    .describe('Resource Id.'),
}).describe('The invoice number.')

export type InvoiceNumber = typeof InvoiceNumberSchema.infer

export const InvoiceStatusListSchema = type(type(InvoiceStatusSchema).array())
  .and(type('0 <= unknown[] <= 5'))
  .describe('An array of status values.')

export type InvoiceStatusList = typeof InvoiceStatusListSchema.infer

export const InvoicesSchema = type({
  'total_pages?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
    'The total number of pages that are available for the search criteria. <blockquote><strong>Note:</strong> Clients MUST NOT assume that the value of total_pages is constant. The value MAY change from one request to the next</blockquote>',
  ),
  'total_items?': type('number.integer >= 0 & number.integer <= 2147483647').describe(
    'The total number of invoices that match the search criteria.<blockquote><strong>Note:</strong> Clients MUST NOT assume that the value of <code>total_items</code> is constant. The value MAY change from one request to the next.</blockquote>',
  ),
  'items?': InvoiceListSchema,
  'links?': LinkDescriptionListSchema,
}).describe(
  'An array of merchant invoices. Includes the total invoices count and [HATEOAS links](/docs/api/reference/api-responses/#hateoas-links) for navigation.',
)

export type Invoices = typeof InvoicesSchema.infer

export const InvoicesCancel400Schema = type({
  'details?': type(
    type(
      type({
        'issue?': "'INVALID_STRING_MAX_LENGTH'",
        'description?': "'Field value exceeded the maximum allowed number of characters.'",
      }),
    ).or(
      type({
        'issue?': "'INVALID_ARRAY_MAX_ITEMS'",
        'description?':
          "'Only maximum of 100 email address is supported in additional recipients.'",
      }),
    ),
  ).array(),
})

export type InvoicesCancel400 = typeof InvoicesCancel400Schema.infer

export const InvoicesCancel422Schema = type({
  'details?': type(
    type(
      type(
        type(
          type(
            type({
              'issue?': "'CANNOT_CANCEL_DRAFT_INVOICE'",
              'description?': "'Draft invoice cannot be canceled.'",
            }),
          ).or(
            type({
              'issue?': "'CANNOT_CANCEL_PAID_INVOICE'",
              'description?': "'Cannot cancel a paid or partially paid invoice.'",
            }),
          ),
        ).or(
          type({
            'issue?': "'CANNOT_CANCEL_REFUNDED_INVOICE'",
            'description?': "'Cannot cancel a refunded or partially refunded invoice.'",
          }),
        ),
      ).or(
        type({
          'issue?': "'CANNOT_CANCEL_SCHEDULED_INVOICE'",
          'description?': "'Cannot cancel a scheduled invoice.'",
        }),
      ),
    ).or(
      type({
        'issue?': "'INVOICE_CANCELED_ALREADY'",
        'description?': "'Invoice is already cancelled.'",
      }),
    ),
  ).array(),
})

export type InvoicesCancel422 = typeof InvoicesCancel422Schema.infer

export const InvoicesCreate400Schema = type({
  'details?': type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type(
                                              type(
                                                type(
                                                  type(
                                                    type(
                                                      type(
                                                        type(
                                                          type(
                                                            type(
                                                              type(
                                                                type(
                                                                  type(
                                                                    type(
                                                                      type(
                                                                        type(
                                                                          type(
                                                                            type(
                                                                              type(
                                                                                type(
                                                                                  type({
                                                                                    'issue?':
                                                                                      "'INVALID_STRING_MAX_LENGTH'",
                                                                                    'description?':
                                                                                      "'Address line2 length should be less than 300 characters.'",
                                                                                  }),
                                                                                ).or(
                                                                                  type({
                                                                                    'issue?':
                                                                                      "'INVALID_STRING_LENGTH'",
                                                                                    'description?':
                                                                                      "'National Number length should be between 1 and 14.'",
                                                                                  }),
                                                                                ),
                                                                              ).or(
                                                                                type({
                                                                                  'issue?':
                                                                                    "'INVALID_STRING_MAX_LENGTH'",
                                                                                  'description?':
                                                                                    "'Address line1 length should be less than 300 characters.'",
                                                                                }),
                                                                              ),
                                                                            ).or(
                                                                              type({
                                                                                'issue?':
                                                                                  "'INVALID_PARAMETER_SYNTAX'",
                                                                                'description?':
                                                                                  "'Country code is invalid.'",
                                                                              }),
                                                                            ),
                                                                          ).or(
                                                                            type({
                                                                              'issue?':
                                                                                "'INVALID_STRING_MAX_LENGTH'",
                                                                              'description?':
                                                                                "'Custom label length should be less than 50 characters.'",
                                                                            }),
                                                                          ),
                                                                        ).or(
                                                                          type({
                                                                            'issue?':
                                                                              "'INVALID_STRING_MAX_LENGTH'",
                                                                            'description?':
                                                                              "'Given name length should be less than 140 characters.'",
                                                                          }),
                                                                        ),
                                                                      ).or(
                                                                        type({
                                                                          'issue?':
                                                                            "'INVALID_STRING_LENGTH'",
                                                                          'description?':
                                                                            "'Language is invalid.'",
                                                                        }),
                                                                      ),
                                                                    ).or(
                                                                      type({
                                                                        'issue?':
                                                                          "'INVALID_STRING_MAX_LENGTH'",
                                                                        'description?':
                                                                          "'Admin area1 length should be less than 300 characters.'",
                                                                      }),
                                                                    ),
                                                                  ).or(
                                                                    type({
                                                                      'issue?':
                                                                        "'INVALID_STRING_LENGTH'",
                                                                      'description?':
                                                                        "'Item quantity length should be 1 and 14.'",
                                                                    }),
                                                                  ),
                                                                ).or(
                                                                  type({
                                                                    'issue?':
                                                                      "'INVALID_STRING_MAX_LENGTH'",
                                                                    'description?':
                                                                      "'Surname length should be less than 140 characters.'",
                                                                  }),
                                                                ),
                                                              ).or(
                                                                type({
                                                                  'issue?':
                                                                    "'INVALID_STRING_LENGTH'",
                                                                  'description?':
                                                                    "'Attachment reference url length should be between 1 and 2000.'",
                                                                }),
                                                              ),
                                                            ).or(
                                                              type({
                                                                'issue?': "'INVALID_STRING_LENGTH'",
                                                                'description?':
                                                                  "'Country code length should be 2 characters.'",
                                                              }),
                                                            ),
                                                          ).or(
                                                            type({
                                                              'issue?': "'INVALID_STRING_LENGTH'",
                                                              'description?':
                                                                "'Currency code length should be 3 characters.'",
                                                            }),
                                                          ),
                                                        ).or(
                                                          type({
                                                            'issue?': "'INVALID_STRING_MAX_LENGTH'",
                                                            'description?':
                                                              "'Business name length should be less than 300 characters.'",
                                                          }),
                                                        ),
                                                      ).or(
                                                        type({
                                                          'issue?': "'INVALID_STRING_MAX_LENGTH'",
                                                          'description?':
                                                            "'Minimum due amount length should be less than 32 characters.'",
                                                        }),
                                                      ),
                                                    ).or(
                                                      type({
                                                        'issue?': "'INVALID_STRING_LENGTH'",
                                                        'description?':
                                                          "'Attachment id length should be between 1 and 255.'",
                                                      }),
                                                    ),
                                                  ).or(
                                                    type({
                                                      'issue?': "'INVALID_STRING_MAX_LENGTH'",
                                                      'description?':
                                                        "'Admin area2 length should be less than 300 characters.'",
                                                    }),
                                                  ),
                                                ).or(
                                                  type({
                                                    'issue?': "'INVALID_STRING_MAX_LENGTH'",
                                                    'description?':
                                                      "'Tax name length should be less than 100.'",
                                                  }),
                                                ),
                                              ).or(
                                                type({
                                                  'issue?': "'INVALID_STRING_MAX_LENGTH'",
                                                  'description?':
                                                    "'Website url length should be less than 2048 characters.'",
                                                }),
                                              ),
                                            ).or(
                                              type({
                                                'issue?': "'INVALID_STRING_MAX_LENGTH'",
                                                'description?':
                                                  "'Postal code length should be less than 60 characters.'",
                                              }),
                                            ),
                                          ).or(
                                            type({
                                              'issue?': "'INVALID_PARAMETER_SYNTAX'",
                                              'description?': "'National Number is not valid.'",
                                            }),
                                          ),
                                        ).or(
                                          type({
                                            'issue?': "'INVALID_STRING_MAX_LENGTH'",
                                            'description?':
                                              "'Memo length should be less than 4000 characters.'",
                                          }),
                                        ),
                                      ).or(
                                        type({
                                          'issue?': "'INVALID_STRING_MAX_LENGTH'",
                                          'description?':
                                            "'Item name length should be less than 200 characters.'",
                                        }),
                                      ),
                                    ).or(
                                      type({
                                        'issue?': "'INVALID_STRING_LENGTH'",
                                        'description?':
                                          "'country code length should be between 1 and 3.'",
                                      }),
                                    ),
                                  ).or(
                                    type({
                                      'issue?': "'INVALID_STRING_MAX_LENGTH'",
                                      'description?':
                                        "'Template Id length should be less than 22 characters.'",
                                    }),
                                  ),
                                ).or(
                                  type({
                                    'issue?': "'INVALID_STRING_MAX_LENGTH'",
                                    'description?':
                                      "'Logo url length should be less than 4000 characters.'",
                                  }),
                                ),
                              ).or(
                                type({
                                  'issue?': "'INVALID_STRING_MAX_LENGTH'",
                                  'description?':
                                    "'Invoice note length should be less than 4000 characters.'",
                                }),
                              ),
                            ).or(
                              type({
                                'issue?': "'INVALID_STRING_MAX_LENGTH'",
                                'description?':
                                  "'Reference field length should be less than 120 characters.'",
                              }),
                            ),
                          ).or(
                            type({
                              'issue?': "'INVALID_PARAMETER_SYNTAX'",
                              'description?': "'Due date is invalid.'",
                            }),
                          ),
                        ).or(
                          type({
                            'issue?': "'INVALID_STRING_MAX_LENGTH'",
                            'description?':
                              "'Terms and Conditions length should be less than 4000 characters.'",
                          }),
                        ),
                      ).or(
                        type({
                          'issue?': "'INVALID_STRING_LENGTH'",
                          'description?': "'Email address length should be between 3 and 254.'",
                        }),
                      ),
                    ).or(
                      type({
                        'issue?': "'INVALID_STRING_MAX_LENGTH'",
                        'description?': "'Additional data length should be less than 4000.'",
                      }),
                    ),
                  ).or(
                    type({
                      'issue?': "'INVALID_STRING_MAX_LENGTH'",
                      'description?':
                        "'Additional information value length should be less than 40 characters.'",
                    }),
                  ),
                ).or(
                  type({
                    'issue?': "'INVALID_STRING_MAX_LENGTH'",
                    'description?': "'Tax id length should be less than 100 characters.'",
                  }),
                ),
              ).or(
                type({
                  'issue?': "'INVALID_PARAMETER_SYNTAX'",
                  'description?': "'Invoice date is invalid.'",
                }),
              ),
            ).or(
              type({
                'issue?': "'INVALID_STRING_LENGTH'",
                'description?': "'Invoice date is invalid.'",
              }),
            ),
          ).or(
            type({
              'issue?': "'INVALID_STRING_MAX_LENGTH'",
              'description?': "'Invoice number length should be less than 25 characters.'",
            }),
          ),
        ).or(
          type({
            'issue?': "'INVALID_PARAMETER_SYNTAX'",
            'description?': "'Item Date is invalid.'",
          }),
        ),
      ).or(
        type({
          'issue?': "'INVALID_STRING_MAX_LENGTH'",
          'description?': "'Item description length should be less than 1000 characters.'",
        }),
      ),
    ).or(
      type({
        'issue?': "'INVALID_STRING_MAX_LENGTH'",
        'description?': "'Shipping Tax name length should be less than 100 characters.'",
      }),
    ),
  ).array(),
})

export type InvoicesCreate400 = typeof InvoicesCreate400Schema.infer

export const InvoicesGenerateQrCode400Schema = type({
  'details?': type(
    type(
      type(
        type({
          'issue?': "'INVALID_INTEGER_MAX_VALUE'",
          'description?': "'Value exceeds max value.'",
        }),
      ).or(
        type({
          'issue?': "'INVALID_INTEGER_MIN_VALUE'",
          'description?': "'Value less than minimum value.'",
        }),
      ),
    ).or(
      type({
        'issue?': "'INVALID_PARAMETER_SYNTAX'",
        'description?': "'Value of the field does not conform to the expected format.'",
      }),
    ),
  ).array(),
})

export type InvoicesGenerateQrCode400 = typeof InvoicesGenerateQrCode400Schema.infer

export const InvoicesPayments400Schema = type({
  'details?': type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type({
                          'issue?': "'MISSING_REQUIRED_PARAMETER'",
                          'description?':
                            "'Payment method is missing. Please provide a valid payment method.'",
                        }),
                      ).or(
                        type({
                          'issue?': "'INVALID_PAYMENT_METHOD'",
                          'description?':
                            "'The value provided is not an acceptable method of payment.'",
                        }),
                      ),
                    ).or(
                      type({
                        'issue?': "'NOT_SUPPORTED'",
                        'description?': "'Currency code is not supported.'",
                      }),
                    ),
                  ).or(
                    type({
                      'issue?': "'INVALID_STRING_LENGTH'",
                      'description?': "'Currency code length should be 3 characters.'",
                    }),
                  ),
                ).or(
                  type({
                    'issue?': "'MISSING_REQUIRED_PARAMETER'",
                    'description?': "'Amount value is missing. Please provide a valid amount.'",
                  }),
                ),
              ).or(
                type({
                  'issue?': "'INVALID_STRING_MAX_LENGTH'",
                  'description?':
                    "'Amount value cannot be greater than the maximum limit of 32 characters length.'",
                }),
              ),
            ).or(
              type({
                'issue?': "'INVALID_PARAMETER_SYNTAX'",
                'description?': "'Amount value is invalid. Should be a numeric value.'",
              }),
            ),
          ).or(
            type({
              'issue?': "'VALUE_CANNOT_BE_ZERO'",
              'description?': "'Payment amount cannot be zero. Please provide a valid amount.'",
            }),
          ),
        ).or(
          type({
            'issue?': "'INVALID_DECIMAL_VALUE'",
            'description?':
              "'Payment amount value is invalid. Can have non-negative value with maximum 7 digits and upto 2 fractions.'",
          }),
        ),
      ).or(
        type({
          'issue?': "'INVALID_INTEGER_VALUE'",
          'description?':
            "'Payment amount value is invalid. Can have non-negative value with maximum 6 digits.'",
        }),
      ),
    ).or(
      type({
        'issue?': "'INVALID_PARAMETER_SYNTAX'",
        'description?': "'Date should be of format yyyy-mm-dd.'",
      }),
    ),
  ).array(),
})

export type InvoicesPayments400 = typeof InvoicesPayments400Schema.infer

export const InvoicesPayments422Schema = type({
  'details?': type(
    type(
      type(
        type({
          'issue?': "'PAYMENT_AMOUNT_GREATER_THAN_AMOUNT_DUE'",
          'description?': "'Payment amount is greater than the amount due.'",
        }),
      ).or(
        type({
          'issue?': "'INVALID_INVOICE_TYPE'",
          'description?': "'The invoice type is not valid for paying an invoice.'",
        }),
      ),
    ).or(
      type({
        'issue?': "'CANNOT_PROCESS_PAYMENTS'",
        'description?': "'Current invoice state does not support payment processing.'",
      }),
    ),
  ).array(),
})

export type InvoicesPayments422 = typeof InvoicesPayments422Schema.infer

export const InvoicesPaymentsDelete422Schema = type({
  'details?': type(
    type({
      'issue?': "'CANNOT_DELETE_EXTERNAL_PAYMENT'",
      'description?':
        "'The external payment cannot be deleted as the recorded refund cannot exceed the recored payment for an invoice.'",
    }),
  ).array(),
})

export type InvoicesPaymentsDelete422 = typeof InvoicesPaymentsDelete422Schema.infer

export const InvoicesRefunds400Schema = type({
  'details?': type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type({
                          'issue?': "'MISSING_REQUIRED_PARAMETER'",
                          'description?':
                            "'Payment method is missing. Please provide a valid payment method.'",
                        }),
                      ).or(
                        type({
                          'issue?': "'INVALID_REFUND_METHOD'",
                          'description?':
                            "'The value provided is not an acceptable method of refund.'",
                        }),
                      ),
                    ).or(
                      type({
                        'issue?': "'INVALID_PARAMETER_SYNTAX'",
                        'description?':
                          "'The value provided is not an acceptable method of refund.'",
                      }),
                    ),
                  ).or(
                    type({
                      'issue?': "'INVALID_STRING_LENGTH'",
                      'description?': "'Currency code length should be 3 characters.'",
                    }),
                  ),
                ).or(
                  type({
                    'issue?': "'NOT_SUPPORTED'",
                    'description?':
                      "'Currency code is not supported. Please provide a valid currency code.'",
                  }),
                ),
              ).or(
                type({
                  'issue?': "'MISSING_REQUIRED_PARAMETER'",
                  'description?': "'Amount value is missing. Please provide a valid amount.'",
                }),
              ),
            ).or(
              type({
                'issue?': "'INVALID_PARAMETER_SYNTAX'",
                'description?': "'Amount value is invalid. Should be a numeric value.'",
              }),
            ),
          ).or(
            type({
              'issue?': "'INVALID_STRING_MAX_LENGTH'",
              'description?':
                "'Amount value cannot be greater than the maximum limit of 32 characters length.'",
            }),
          ),
        ).or(
          type({
            'issue?': "'VALUE_CANNOT_BE_ZERO'",
            'description?': "'Refund amount cannot be zero.'",
          }),
        ),
      ).or(
        type({
          'issue?': "'INVALID_INTEGER_VALUE'",
          'description?':
            "'Refund amount value is invalid. Can have non-negative value with maximum 6 digits.'",
        }),
      ),
    ).or(
      type({
        'issue?': "'INVALID_DECIMAL_VALUE'",
        'description?':
          "'Refund amount value is invalid. Can have non-negative value with maximum 7 digits and upto 2 fractions.'",
      }),
    ),
  ).array(),
})

export type InvoicesRefunds400 = typeof InvoicesRefunds400Schema.infer

export const InvoicesRefunds422Schema = type({
  'details?': type(
    type(
      type({
        'issue?': "'INVALID_REFUND_AMOUNT'",
        'description?': "'Recorded refunds cannot exceed recorded payments.'",
      }),
    ).or(
      type({
        'issue?': "'CANNOT_PROCESS_REFUNDS'",
        'description?': "'Current invoice state does not support refunds.'",
      }),
    ),
  ).array(),
})

export type InvoicesRefunds422 = typeof InvoicesRefunds422Schema.infer

export const InvoicesRemind400Schema = type({
  'details?': type(
    type(
      type({
        'issue?': "'INVALID_STRING_MAX_LENGTH'",
        'description?': "'the value of a field is too long.'",
      }),
    ).or(
      type({
        'issue?': "'INVALID_ARRAY_MAX_ITEMS'",
        'description?':
          "'Only maximum of 100 email address is supported in additional recipients.'",
      }),
    ),
  ).array(),
})

export type InvoicesRemind400 = typeof InvoicesRemind400Schema.infer

export const InvoicesRemind422Schema = type({
  'details?': type(
    type({
      'issue?': "'CANNOT_REMIND_INVOICE'",
      'description?':
        "'You cannot remind an invoice which is in DRAFT status. Only UNPAID, SENT and PARTIALLY_PAID invoices can be reminded.'",
    }),
  ).array(),
})

export type InvoicesRemind422 = typeof InvoicesRemind422Schema.infer

export const InvoicesSearchInvoices400Schema = type({
  'details?': type(
    type(
      type(
        type(
          type(
            type(
              type(
                type({
                  'issue?': "'INVALID_INTEGER_MAX_VALUE'",
                  'description?': "'Value exceeds max value.'",
                }),
              ).or(
                type({
                  'issue?': "'INVALID_INTEGER_MIN_VALUE'",
                  'description?': "'Value less than minimum value.'",
                }),
              ),
            ).or(
              type({
                'issue?': "'INVALID_STRING_MAX_LENGTH'",
                'description?': "'the value of a field is too long.'",
              }),
            ),
          ).or(
            type({
              'issue?': "'INVALID_ARRAY_MAX_ITEMS'",
              'description?': "'the number of items in an array parameter is too large.'",
            }),
          ),
        ).or(
          type({
            'issue?': "'INVALID_STRING_LENGTH'",
            'description?': "'the value of a field is either too short or too long.'",
          }),
        ),
      ).or(
        type({
          'issue?': "'INVALID_STRING_MAX_LENGTH'",
          'description?': "'the value of a field is too long.'",
        }),
      ),
    ).or(
      type({
        'issue?': "'INVALID_PARAMETER_SYNTAX'",
        'description?': "'the value of a field does not conform to the expected format.'",
      }),
    ),
  ).array(),
})

export type InvoicesSearchInvoices400 = typeof InvoicesSearchInvoices400Schema.infer

export const InvoicesUpdate400Schema = type({
  'details?': type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type(
                                              type(
                                                type(
                                                  type(
                                                    type(
                                                      type(
                                                        type(
                                                          type(
                                                            type(
                                                              type(
                                                                type(
                                                                  type(
                                                                    type(
                                                                      type(
                                                                        type(
                                                                          type(
                                                                            type(
                                                                              type(
                                                                                type(
                                                                                  type({
                                                                                    'issue?':
                                                                                      "'INVALID_STRING_MAX_LENGTH'",
                                                                                    'description?':
                                                                                      "'Address line2 length should be less than 300 characters.'",
                                                                                  }),
                                                                                ).or(
                                                                                  type({
                                                                                    'issue?':
                                                                                      "'INVALID_STRING_LENGTH'",
                                                                                    'description?':
                                                                                      "'National Number length should be between 1 and 14.'",
                                                                                  }),
                                                                                ),
                                                                              ).or(
                                                                                type({
                                                                                  'issue?':
                                                                                    "'INVALID_STRING_MAX_LENGTH'",
                                                                                  'description?':
                                                                                    "'Address line1 length should be less than 300 characters.'",
                                                                                }),
                                                                              ),
                                                                            ).or(
                                                                              type({
                                                                                'issue?':
                                                                                  "'INVALID_PARAMETER_SYNTAX'",
                                                                                'description?':
                                                                                  "'Country code is invalid.'",
                                                                              }),
                                                                            ),
                                                                          ).or(
                                                                            type({
                                                                              'issue?':
                                                                                "'INVALID_STRING_MAX_LENGTH'",
                                                                              'description?':
                                                                                "'Custom label length should be less than 50 characters.'",
                                                                            }),
                                                                          ),
                                                                        ).or(
                                                                          type({
                                                                            'issue?':
                                                                              "'INVALID_STRING_MAX_LENGTH'",
                                                                            'description?':
                                                                              "'Given name length should be less than 140 characters.'",
                                                                          }),
                                                                        ),
                                                                      ).or(
                                                                        type({
                                                                          'issue?':
                                                                            "'INVALID_STRING_LENGTH'",
                                                                          'description?':
                                                                            "'Language is invalid.'",
                                                                        }),
                                                                      ),
                                                                    ).or(
                                                                      type({
                                                                        'issue?':
                                                                          "'INVALID_STRING_MAX_LENGTH'",
                                                                        'description?':
                                                                          "'Admin area1 length should be less than 300 characters.'",
                                                                      }),
                                                                    ),
                                                                  ).or(
                                                                    type({
                                                                      'issue?':
                                                                        "'INVALID_STRING_LENGTH'",
                                                                      'description?':
                                                                        "'Item quantity length should be 1 and 14.'",
                                                                    }),
                                                                  ),
                                                                ).or(
                                                                  type({
                                                                    'issue?':
                                                                      "'INVALID_STRING_MAX_LENGTH'",
                                                                    'description?':
                                                                      "'Surname length should be less than 140 characters.'",
                                                                  }),
                                                                ),
                                                              ).or(
                                                                type({
                                                                  'issue?':
                                                                    "'INVALID_STRING_LENGTH'",
                                                                  'description?':
                                                                    "'Attachment reference url length should be between 1 and 2000.'",
                                                                }),
                                                              ),
                                                            ).or(
                                                              type({
                                                                'issue?': "'INVALID_STRING_LENGTH'",
                                                                'description?':
                                                                  "'Country code length should be 2 characters.'",
                                                              }),
                                                            ),
                                                          ).or(
                                                            type({
                                                              'issue?': "'INVALID_STRING_LENGTH'",
                                                              'description?':
                                                                "'Currency code length should be 3 characters.'",
                                                            }),
                                                          ),
                                                        ).or(
                                                          type({
                                                            'issue?': "'INVALID_STRING_MAX_LENGTH'",
                                                            'description?':
                                                              "'Business name length should be less than 300 characters.'",
                                                          }),
                                                        ),
                                                      ).or(
                                                        type({
                                                          'issue?': "'INVALID_STRING_MAX_LENGTH'",
                                                          'description?':
                                                            "'Minimum due amount length should be less than 32 characters.'",
                                                        }),
                                                      ),
                                                    ).or(
                                                      type({
                                                        'issue?': "'INVALID_STRING_LENGTH'",
                                                        'description?':
                                                          "'Attachment id length should be between 1 and 255.'",
                                                      }),
                                                    ),
                                                  ).or(
                                                    type({
                                                      'issue?': "'INVALID_STRING_MAX_LENGTH'",
                                                      'description?':
                                                        "'Admin area2 length should be less than 300 characters.'",
                                                    }),
                                                  ),
                                                ).or(
                                                  type({
                                                    'issue?': "'INVALID_STRING_MAX_LENGTH'",
                                                    'description?':
                                                      "'Tax name length should be less than 100.'",
                                                  }),
                                                ),
                                              ).or(
                                                type({
                                                  'issue?': "'INVALID_STRING_MAX_LENGTH'",
                                                  'description?':
                                                    "'Website url length should be less than 2048 characters.'",
                                                }),
                                              ),
                                            ).or(
                                              type({
                                                'issue?': "'INVALID_STRING_MAX_LENGTH'",
                                                'description?':
                                                  "'Postal code length should be less than 60 characters.'",
                                              }),
                                            ),
                                          ).or(
                                            type({
                                              'issue?': "'INVALID_PARAMETER_SYNTAX'",
                                              'description?': "'National Number is not valid.'",
                                            }),
                                          ),
                                        ).or(
                                          type({
                                            'issue?': "'INVALID_STRING_MAX_LENGTH'",
                                            'description?':
                                              "'Memo length should be less than 4000 characters.'",
                                          }),
                                        ),
                                      ).or(
                                        type({
                                          'issue?': "'INVALID_STRING_MAX_LENGTH'",
                                          'description?':
                                            "'Item name length should be less than 200 characters.'",
                                        }),
                                      ),
                                    ).or(
                                      type({
                                        'issue?': "'INVALID_STRING_LENGTH'",
                                        'description?':
                                          "'country code length should be between 1 and 3.'",
                                      }),
                                    ),
                                  ).or(
                                    type({
                                      'issue?': "'INVALID_STRING_MAX_LENGTH'",
                                      'description?':
                                        "'Template Id length should be less than 22 characters.'",
                                    }),
                                  ),
                                ).or(
                                  type({
                                    'issue?': "'INVALID_STRING_MAX_LENGTH'",
                                    'description?':
                                      "'Logo url length should be less than 4000 characters.'",
                                  }),
                                ),
                              ).or(
                                type({
                                  'issue?': "'INVALID_STRING_MAX_LENGTH'",
                                  'description?':
                                    "'Invoice note length should be less than 4000 characters.'",
                                }),
                              ),
                            ).or(
                              type({
                                'issue?': "'INVALID_STRING_MAX_LENGTH'",
                                'description?':
                                  "'Reference field length should be less than 120 characters.'",
                              }),
                            ),
                          ).or(
                            type({
                              'issue?': "'INVALID_PARAMETER_SYNTAX'",
                              'description?': "'Due date is invalid.'",
                            }),
                          ),
                        ).or(
                          type({
                            'issue?': "'INVALID_STRING_MAX_LENGTH'",
                            'description?':
                              "'Terms and Conditions length should be less than 4000 characters.'",
                          }),
                        ),
                      ).or(
                        type({
                          'issue?': "'INVALID_STRING_LENGTH'",
                          'description?': "'Email address length should be between 3 and 254.'",
                        }),
                      ),
                    ).or(
                      type({
                        'issue?': "'INVALID_STRING_MAX_LENGTH'",
                        'description?': "'Additional data length should be less than 4000.'",
                      }),
                    ),
                  ).or(
                    type({
                      'issue?': "'INVALID_STRING_MAX_LENGTH'",
                      'description?':
                        "'Additional information value length should be less than 40 characters.'",
                    }),
                  ),
                ).or(
                  type({
                    'issue?': "'INVALID_STRING_MAX_LENGTH'",
                    'description?': "'Tax id length should be less than 100 characters.'",
                  }),
                ),
              ).or(
                type({
                  'issue?': "'INVALID_PARAMETER_SYNTAX'",
                  'description?': "'Invoice date is invalid.'",
                }),
              ),
            ).or(
              type({
                'issue?': "'INVALID_STRING_LENGTH'",
                'description?': "'Invoice date is invalid.'",
              }),
            ),
          ).or(
            type({
              'issue?': "'INVALID_STRING_MAX_LENGTH'",
              'description?': "'Invoice number length should be less than 25 characters.'",
            }),
          ),
        ).or(
          type({
            'issue?': "'INVALID_PARAMETER_SYNTAX'",
            'description?': "'Item Date is invalid.'",
          }),
        ),
      ).or(
        type({
          'issue?': "'INVALID_STRING_MAX_LENGTH'",
          'description?': "'Item description length should be less than 1000 characters.'",
        }),
      ),
    ).or(
      type({
        'issue?': "'INVALID_STRING_MAX_LENGTH'",
        'description?': "'Shipping Tax name length should be less than 100 characters.'",
      }),
    ),
  ).array(),
})

export type InvoicesUpdate400 = typeof InvoicesUpdate400Schema.infer

export const InvoicesUpdate422Schema = type({
  'details?': type(
    type(
      type({
        'issue?': "'USER_NOT_FOUND'",
        'description?': "'User is not associated with paypal based on invoicer email.'",
      }),
    ).or(
      type({
        'issue?': "'AUTH_FLOW_REQUIRED'",
        'description?': "'User is required to pass auth challenge'",
      }),
    ),
  ).array(),
})

export type InvoicesUpdate422 = typeof InvoicesUpdate422Schema.infer

export const NotificationSchema = type({
  'subject?': type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 4000 || ctx.mustBe('at most 4000 characters'))
    .describe(
      'The subject of the email that is sent as a notification to the recipient.<blockquote><strong>Note:</strong> User-provided values for this field will not be honored and the subject will always be defaulted to a system-defined value.</blockquote>',
    ),
  'note?': type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 4000 || ctx.mustBe('at most 4000 characters'))
    .describe(
      'A note to the payer.<blockquote><strong>Note:</strong> User-provided values for this field will not be honored and the note will always be defaulted to a system-defined value.</blockquote>',
    ),
  'send_to_invoicer?': type('boolean').describe(
    'Indicates whether to send a copy of the email to the merchant.',
  ),
  'send_to_recipient?': type('boolean').describe(
    'Indicates whether to send a copy of the email to the recipient.',
  ),
  'additional_recipients?': EmailAddressListSchema,
}).describe('The email or SMS notification to send to the invoicer or payer on sending an invoice.')

export type Notification = typeof NotificationSchema.infer

export const PaymentReferenceSchema = type({
  'payment_id?': type('string')
    .and(/^[0-9A-Za-z_-]+$/)
    .describe('The ID for the invoice payment.'),
}).describe('The reference to the payment detail.')

export type PaymentReference = typeof PaymentReferenceSchema.infer

export const QrConfigSchema = type({
  'width?': type('number.integer >= 150 & number.integer <= 500').describe(
    'The width, in pixels, of the QR code image. Value is from `150` to `500`.',
  ),
  'height?': type('number.integer >= 150 & number.integer <= 500').describe(
    'The height, in pixels, of the QR code image. Value is from `150` to `500`.',
  ),
  'action?': type('string')
    .and(/(?i)^(pay|details)$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 7 || ctx.mustBe('at most 7 characters'))
    .describe(
      'The type of URL for which to generate a QR code. Valid values are `pay` and `details`.',
    ),
}).describe('The configuration for a QR code.')

export type QrConfig = typeof QrConfigSchema.infer

export const RefundReferenceSchema = type({
  'refund_id?': type('string')
    .and(/^[0-9A-Za-z_-]+$/)
    .describe('The ID of the refund of an invoice payment.'),
}).describe('The reference to the refund payment detail.')

export type RefundReference = typeof RefundReferenceSchema.infer

export const SearchDataSchema = type({
  'recipient_email?': type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'))
    .describe('Filters the search by the email address.'),
  'recipient_first_name?': type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
    .describe('Filters the search by the recipient first name.'),
  'recipient_last_name?': type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
    .describe('Filters the search by the recipient last name.'),
  'recipient_business_name?': type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
    .describe('Filters the search by the recipient business name.'),
  'invoice_number?': type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters'))
    .describe('Filters the search by the invoice number.'),
  'status?': InvoiceStatusListSchema,
  'reference?': type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 120 || ctx.mustBe('at most 120 characters'))
    .describe('The reference data. Includes a Purchase Order (PO) number.'),
  'currency_code?': CurrencyCodeSchema.describe(
    'The [three-character ISO-4217 currency code](/docs/integration/direct/rest/currency-codes/) that identifies the currency.',
  ),
  'memo?': type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe('A private bookkeeping memo for the user.'),
  'total_amount_range?': AmountRangeSchema.describe('Filters the search by the total amount.'),
  'invoice_date_range?': DateRangeSchema.describe(
    'Filters the search by a date range for the invoice, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
  ),
  'due_date_range?': DateRangeSchema.describe(
    'Filters the search by a due date range for the invoice, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
  ),
  'payment_date_range?': DateTimeRangeSchema,
  'creation_date_range?': DateTimeRangeSchema.describe(
    'Filters the search by a creation date range for the invoice, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
  ),
  'archived?': type('boolean').describe(
    'Indicates whether to list merchant-archived invoices in the response. Value is:<ul><li><code>true</code>. Response lists only merchant-archived invoices.</li><li><code>false</code>. Response lists only unarchived invoices.</li><li><code>null</code>. Response lists all invoices.</li></ul>',
  ),
  'fields?': FieldsListSchema,
}).describe('The invoice search parameters.')

export type SearchData = typeof SearchDataSchema.infer

export const TemplateDetailSchema = type(DetailSchema)
  .and(
    type({
      'payment_term?': PaymentTermSchema.describe(
        'The payment due date for the invoice. Value is either but not both <code>term_type</code> or <code>due_date</code>.',
      ),
      'metadata?': TemplateMetadataSchema.describe(
        'The audit metadata. Captures all template actions on create and update.',
      ),
    }),
  )
  .describe(
    'The template-related details. Includes notes, terms and conditions, memo, and attachments.',
  )

export type TemplateDetail = typeof TemplateDetailSchema.infer

export const TemplateInfoSchema = type({
  'detail?': TemplateDetailSchema.describe(
    'The template-related details. Includes notes, terms and conditions, memo, and attachments.',
  ),
  'invoicer?': InvoicerInfoSchema.describe(
    'The invoicer information. Includes business name, email, address, phone, fax, tax ID, additional notes, and logo URL.',
  ),
  'primary_recipients?': DefinitionsRecipientInfoListSchema,
  'additional_recipients?': EmailAddressListSchema,
  'items?': DefinitionsItemListSchema,
  'configuration?': TemplateConfigurationSchema.describe(
    'The template configuration details. Includes tax information, tip, and partial payment.',
  ),
  'amount?': AmountSummaryDetailSchema.describe(
    'The invoice amount summary of the item total, discount, tax total, and shipping.',
  ),
  'due_amount?': MoneySchema.describe('The amount due for the invoice.'),
}).describe(
  'The template details. Includes invoicer business information, invoice recipients, items, and configuration.',
)

export type TemplateInfo = typeof TemplateInfoSchema.infer

export const TemplateItemFieldSchema = type(
  "'ITEMS_QUANTITY' | 'ITEMS_DESCRIPTION' | 'ITEMS_DATE' | 'ITEMS_DISCOUNT' | 'ITEMS_TAX'",
).describe('The field names for the invoice line items in the template.')

export type TemplateItemField = typeof TemplateItemFieldSchema.infer

export const TemplateDisplayPreferenceSchema = type({
  'hidden?': type('boolean').describe('Indicates whether to show or hide this field.'),
}).describe('The template display preference.')

export type TemplateDisplayPreference = typeof TemplateDisplayPreferenceSchema.infer

export const TemplateItemSettingSchema = type({
  'field_name?': TemplateItemFieldSchema.describe(
    'The field name in `template_data` for which to map corresponding display preferences.',
  ),
  'display_preference?': TemplateDisplayPreferenceSchema.describe('The display preference.'),
}).describe('The template item setting. Sets a template as the default template or edit template.')

export type TemplateItemSetting = typeof TemplateItemSettingSchema.infer

export const TemplateItemSettingListSchema = type(type(TemplateItemSettingSchema).array())
  .and(type('0 <= unknown[] <= 2147483647'))
  .describe('The template item headers display preference.')

export type TemplateItemSettingList = typeof TemplateItemSettingListSchema.infer

export const TemplateSubtotalFieldSchema = type("'DISCOUNT' | 'SHIPPING' | 'CUSTOM'").describe(
  'The field names in the template for discount, shipping, and custom amounts.',
)

export type TemplateSubtotalField = typeof TemplateSubtotalFieldSchema.infer

export const TemplateSubtotalSettingSchema = type({
  'field_name?': TemplateSubtotalFieldSchema.describe(
    'The field name in `template_data` for which to map corresponding display preferences.',
  ),
  'display_preference?': TemplateDisplayPreferenceSchema.describe('The display preference.'),
}).describe('The template subtotal setting. Includes the field name and display preference.')

export type TemplateSubtotalSetting = typeof TemplateSubtotalSettingSchema.infer

export const TemplateSubtotalSettingListSchema = type(type(TemplateSubtotalSettingSchema).array())
  .and(type('0 <= unknown[] <= 2147483647'))
  .describe('The template subtotal headers display preference.')

export type TemplateSubtotalSettingList = typeof TemplateSubtotalSettingListSchema.infer

export const TemplateSettingsSchema = type({
  'template_item_settings?': TemplateItemSettingListSchema,
  'template_subtotal_settings?': TemplateSubtotalSettingListSchema,
}).describe('The template settings. Sets a template as the default template or edit template.')

export type TemplateSettings = typeof TemplateSettingsSchema.infer

export const TemplateSchema = type({
  'id?': type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
    .describe('The ID of the template.'),
  'name?': type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe(
      'The template name.<blockquote><strong>Note:</strong> The template name must be unique.</blockquote>',
    ),
  'default_template?': type('boolean').describe(
    'Indicates whether this template is the default template. A invoicer can have one default template.',
  ),
  'template_info?': TemplateInfoSchema.describe(
    'The template details. Includes invoicer business information, invoice recipients, items, and configuration.',
  ),
  'settings?': TemplateSettingsSchema.describe(
    'The template settings. Describes which fields to show or hide when you create an invoice.',
  ),
  'unit_of_measure?': UnitOfMeasureSchema.describe(
    'The unit of measure for the template. Value is quantity, hours, or amount.',
  ),
  'standard_template?': type('boolean').describe(
    'Indicates whether this template is a invoicer-created custom template. The system generates non-custom templates.',
  ),
  'links?': LinkDescriptionListSchema,
}).describe('The template with invoice details to load with all captured fields.')

export type Template = typeof TemplateSchema.infer

export const TemplateListSchema = type(type(TemplateSchema).array())
  .and(type('0 <= unknown[] <= 2147483647'))
  .describe(
    'An array of details for each template. If `fields` is `none`, returns only the template name, ID, and default status.',
  )

export type TemplateList = typeof TemplateListSchema.infer

export const TemplatesDefinitionsPhoneDetailListSchema = type(type(PhoneDetailSchema).array())
  .and(type('0 <= unknown[] <= 2147483647'))
  .describe("An array of phone numbers in the user's PayPal profile.")

export type TemplatesDefinitionsPhoneDetailList =
  typeof TemplatesDefinitionsPhoneDetailListSchema.infer

export const TemplatesSchema = type({
  'addresses?': AddressPortableListSchema,
  'emails?': EmailAddressSchema.describe("An array of emails in the user's PayPal profile."),
  'phones?': TemplatesDefinitionsPhoneDetailListSchema,
  'templates?': TemplateListSchema,
  'links?': LinkDescriptionListSchema,
}).describe(
  "An array of merchant-created templates with associated details that include the emails, addresses, and phone numbers from the user's PayPal profile.",
)

export type Templates = typeof TemplatesSchema.infer

export const TemplatesCreate400Schema = type({
  'details?': type(
    type(
      type(
        type(
          type(
            type(
              type({
                'issue?': "'TEMPLATE_NAME_ALREADY_EXISTS'",
                'description?': "'Template name already exists.'",
              }),
            ).or(
              type({
                'issue?': "'INVALID_STRING_LENGTH'",
                'description?': "'Template name length should be between 1 and 500.'",
              }),
            ),
          ).or(
            type({
              'issue?': "'INVALID_STRING_LENGTH'",
              'description?': "'Currency code length should be 3 characters.'",
            }),
          ),
        ).or(
          type({
            'issue?': "'INVALID_STRING_LENGTH'",
            'description?': "'the value of a field is either too short or too long.'",
          }),
        ),
      ).or(
        type({
          'issue?': "'INVALID_STRING_MAX_LENGTH'",
          'description?': "'Value of the field is too long.'",
        }),
      ),
    ).or(
      type({
        'issue?': "'INVALID_PARAMETER_SYNTAX'",
        'description?': "'the value of a field does not conform to the expected format.'",
      }),
    ),
  ).array(),
})

export type TemplatesCreate400 = typeof TemplatesCreate400Schema.infer

export const TemplatesCreate422Schema = type({
  'details?': type(
    type({
      'issue?': "'CANNOT_CANCEL_DRAFT_INVOICE'",
      'description?': "'Cannot cancel a draft invoice.'",
    }),
  ).array(),
})

export type TemplatesCreate422 = typeof TemplatesCreate422Schema.infer

export const TemplatesDelete403Schema = type({
  'details?': type(
    type(
      type({
        'issue?': "'PERMISSION_DENIED'",
        'description?': "'The requested template is not associated with the requested user.'",
      }),
    ).or(
      type({
        'issue?': "'CANNOT_DELETE_GLOBAL_TEMPLATE'",
        'description?': "'Global templates cannot be deleted.'",
      }),
    ),
  ).array(),
})

export type TemplatesDelete403 = typeof TemplatesDelete403Schema.infer

export const TemplatesGet403Schema = type({
  'details?': type(
    type({
      'issue?': "'PERMISSION_DENIED'",
      'description?': "'The requested template is not associated with the requested user.'",
    }),
  ).array(),
})

export type TemplatesGet403 = typeof TemplatesGet403Schema.infer

export const TemplatesUpdate400Schema = type({
  'details?': type(
    type(
      type(
        type(
          type(
            type(
              type({
                'issue?': "'TEMPLATE_NAME_ALREADY_EXISTS'",
                'description?': "'Template name already exists.'",
              }),
            ).or(
              type({
                'issue?': "'INVALID_STRING_LENGTH'",
                'description?': "'Template name length should be between 1 and 500.'",
              }),
            ),
          ).or(
            type({
              'issue?': "'INVALID_STRING_LENGTH'",
              'description?': "'Currency code length should be 3 characters.'",
            }),
          ),
        ).or(
          type({
            'issue?': "'INVALID_STRING_LENGTH'",
            'description?': "'Value of the field is either too short or too long.'",
          }),
        ),
      ).or(
        type({
          'issue?': "'INVALID_STRING_MAX_LENGTH'",
          'description?': "'Value of the field is too long.'",
        }),
      ),
    ).or(
      type({
        'issue?': "'INVALID_PARAMETER_SYNTAX'",
        'description?': "'Value of the field does not conform to the expected format.'",
      }),
    ),
  ).array(),
})

export type TemplatesUpdate400 = typeof TemplatesUpdate400Schema.infer

export const PageParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to('number.integer >= 1 & number.integer <= 1000')
export const PageSizeParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to('number.integer >= 1 & number.integer <= 100')
export const TotalRequiredParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const FieldsParamsSchema = type('string')
  .and(/(?i)^(all|none)$/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow(
    (data, ctx) => [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
  )
export const InvoiceIdParamsSchema = type('string')
  .and(/^.*$/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow(
    (data, ctx) => [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
  )
export const TransactionIdParamsSchema = type('string')
  .and(/^.*$/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow(
    (data, ctx) => [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
  )
export const SendToRecipientParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const SendToInvoicerParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const TemplateIdParamsSchema = type('string')
  .and(/^.*$/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow(
    (data, ctx) => [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
  )
export const IdParamsSchema = type('string')
  .and(/^[0-9]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 24 || ctx.mustBe('at most 24 characters'))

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
  content: { 'application/json': { schema: ErrorDefaultSchema } },
}

export const getV2InvoicingInvoicesHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'total_required?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'fields?': type('string')
        .and(/(?i)^(all|none)$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
    })['~standard'],
  },
  response: { '~standard': InvoicesSchema['~standard'] },
})

export const postV2InvoicingInvoicesHandler = defineHandler({
  json: { '~standard': InvoiceSchema['~standard'] },
  response: { '~standard': InvoiceSchema['~standard'] },
})

export const postV2InvoicingInvoicesInvoiceIdSendHandler = defineHandler({
  param: {
    '~standard': type({
      invoice_id: type('string')
        .and(/^.*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
    })['~standard'],
  },
  json: { '~standard': NotificationSchema['~standard'] },
  response: { '~standard': LinkDescriptionSchema['~standard'] },
})

export const postV2InvoicingInvoicesInvoiceIdRemindHandler = defineHandler({
  param: {
    '~standard': type({
      invoice_id: type('string')
        .and(/^.*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
    })['~standard'],
  },
  json: { '~standard': NotificationSchema['~standard'] },
})

export const postV2InvoicingInvoicesInvoiceIdCancelHandler = defineHandler({
  param: {
    '~standard': type({
      invoice_id: type('string')
        .and(/^.*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
    })['~standard'],
  },
  json: { '~standard': NotificationSchema['~standard'] },
})

export const postV2InvoicingInvoicesInvoiceIdPaymentsHandler = defineHandler({
  param: {
    '~standard': type({
      invoice_id: type('string')
        .and(/^.*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
    })['~standard'],
  },
  json: { '~standard': PaymentDetailSchema['~standard'] },
  response: { '~standard': PaymentReferenceSchema['~standard'] },
})

export const deleteV2InvoicingInvoicesInvoiceIdPaymentsTransactionIdHandler = defineHandler({
  param: {
    '~standard': type({
      invoice_id: type('string')
        .and(/^.*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
      transaction_id: type('string')
        .and(/^.*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
    })['~standard'],
  },
})

export const postV2InvoicingInvoicesInvoiceIdRefundsHandler = defineHandler({
  param: {
    '~standard': type({
      invoice_id: type('string')
        .and(/^.*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
    })['~standard'],
  },
  json: { '~standard': RefundDetailSchema['~standard'] },
  response: { '~standard': RefundReferenceSchema['~standard'] },
})

export const deleteV2InvoicingInvoicesInvoiceIdRefundsTransactionIdHandler = defineHandler({
  param: {
    '~standard': type({
      invoice_id: type('string')
        .and(/^.*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
      transaction_id: type('string')
        .and(/^.*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
    })['~standard'],
  },
})

export const postV2InvoicingInvoicesInvoiceIdGenerateQrCodeHandler = defineHandler({
  param: {
    '~standard': type({
      invoice_id: type('string')
        .and(/^.*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
    })['~standard'],
  },
  json: { '~standard': QrConfigSchema['~standard'] },
})

export const postV2InvoicingGenerateNextInvoiceNumberHandler = defineHandler({
  json: { '~standard': FetchtypeSchema['~standard'] },
  response: { '~standard': InvoiceNumberSchema['~standard'] },
})

export const getV2InvoicingInvoicesInvoiceIdHandler = defineHandler({
  param: {
    '~standard': type({
      invoice_id: type('string')
        .and(/^.*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
    })['~standard'],
  },
  response: { '~standard': InvoiceSchema['~standard'] },
})

export const putV2InvoicingInvoicesInvoiceIdHandler = defineHandler({
  param: {
    '~standard': type({
      invoice_id: type('string')
        .and(/^.*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'send_to_recipient?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'send_to_invoicer?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': InvoiceSchema['~standard'] },
  response: { '~standard': InvoiceSchema['~standard'] },
})

export const deleteV2InvoicingInvoicesInvoiceIdHandler = defineHandler({
  param: {
    '~standard': type({
      invoice_id: type('string')
        .and(/^.*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
    })['~standard'],
  },
})

export const postV2InvoicingSearchInvoicesHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'total_required?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': SearchDataSchema['~standard'] },
  response: { '~standard': InvoicesSchema['~standard'] },
})

export const getV2InvoicingTemplatesHandler = defineHandler({
  query: {
    '~standard': type({
      'fields?': type('string')
        .and(/(?i)^(all|none)$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
    })['~standard'],
  },
  response: { '~standard': TemplatesSchema['~standard'] },
})

export const postV2InvoicingTemplatesHandler = defineHandler({
  json: { '~standard': TemplateSchema['~standard'] },
  response: { '~standard': TemplateSchema['~standard'] },
})

export const getV2InvoicingTemplatesTemplateIdHandler = defineHandler({
  param: {
    '~standard': type({
      template_id: type('string')
        .and(/^.*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
    })['~standard'],
  },
  response: { '~standard': TemplateSchema['~standard'] },
})

export const putV2InvoicingTemplatesTemplateIdHandler = defineHandler({
  param: {
    '~standard': type({
      template_id: type('string')
        .and(/^.*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
    })['~standard'],
  },
  json: { '~standard': TemplateSchema['~standard'] },
  response: { '~standard': TemplateSchema['~standard'] },
})

export const deleteV2InvoicingTemplatesTemplateIdHandler = defineHandler({
  param: {
    '~standard': type({
      template_id: type('string')
        .and(/^.*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
    })['~standard'],
  },
})

export const getV2InvoicingAccountingSyncMerchantConnectionsHandler = defineHandler({
  response: { '~standard': ConnectionsSchema['~standard'] },
})

export const getV2InvoicingAccountingSyncInvoicesIdConnectionsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[0-9]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 24 || ctx.mustBe('at most 24 characters')),
    })['~standard'],
  },
  response: { '~standard': InvoiceConnectionDetailsSchema['~standard'] },
})
