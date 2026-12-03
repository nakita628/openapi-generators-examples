import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const _400Schema = v.pipe(
  v.partial(
    v.object({
      details: v.array(
        v.union([
          v.partial(
            v.object({
              issue: v.literal('INVALID_INTEGER_MAX_VALUE'),
              description: v.literal('Value exceeds max value.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_INTEGER_MIN_VALUE'),
              description: v.literal('Value less than minimum value.'),
            }),
          ),
        ]),
      ),
    }),
  ),
  v.metadata({ ref: '400' }),
)

export type _400 = v.InferOutput<typeof _400Schema>

export const _403Schema = v.pipe(
  v.partial(
    v.object({
      details: v.array(
        v.union([
          v.partial(
            v.object({
              issue: v.literal('PERMISSION_DENIED'),
              description: v.literal(
                'The requested invoice is not associated with the requested user.',
              ),
            }),
          ),
        ]),
      ),
    }),
  ),
  v.metadata({ ref: '403' }),
)

export type _403 = v.InferOutput<typeof _403Schema>

export const _422Schema = v.pipe(
  v.partial(
    v.object({
      details: v.array(
        v.union([
          v.partial(
            v.object({
              issue: v.literal('USER_NOT_FOUND'),
              description: v.literal('User is not associated with paypal based on invoicer email.'),
            }),
          ),
        ]),
      ),
    }),
  ),
  v.metadata({ ref: '422' }),
)

export type _422 = v.InferOutput<typeof _422Schema>

export const AddressDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        street_number: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(100)),
          v.description('The street number.'),
        ),
        street_name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(100)),
          v.description('The street name. Just `Drury` in `Drury Lane`.'),
        ),
        street_type: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(100)),
          v.description('The street type. For example, avenue, boulevard, road, or expressway.'),
        ),
        delivery_service: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(100)),
          v.description('The delivery service. Post office box, bag number, or post office name.'),
        ),
        building_name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(100)),
          v.description(
            'A named locations that represents the premise. Usually a building name or number or collection of buildings with a common name or number. For example, <code>Craven House</code>.',
          ),
        ),
        sub_building: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(100)),
          v.description(
            'The first-order entity below a named building or location that represents the sub-premises. Usually a single building within a collection of buildings with a common name. Can be a flat, story, floor, room, or apartment.',
          ),
        ),
      }),
    ),
    v.description(
      'The non-portable additional address details that are sometimes needed for compliance, risk, or other scenarios where fine-grain address information might be needed. Not portable with common third party and open source. Redundant with core fields.<br/>For example, `address_portable.address_line_1` is usually a combination of `address_details.street_number`, `street_name`, and `street_type`.',
    ),
  ),
  v.metadata({ ref: 'address_details' }),
)

export type AddressDetails = v.InferOutput<typeof AddressDetailsSchema>

export const CountryCodeSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^([A-Z]{2}|C2)$/), v.codePoints(2)),
    v.description(
      'The [two-character ISO 3166-1 code](/api/rest/reference/country-codes/) that identifies the country or region.<blockquote><strong>Note:</strong> The country code for Great Britain is <code>GB</code> and not <code>UK</code> as used in the top-level domain names for that country. Use the `C2` country code for China worldwide for comparable uncontrolled price (CUP) method, bank card, and cross-border transactions.</blockquote>',
    ),
  ),
  v.metadata({ ref: 'country_code' }),
)

export type CountryCode = v.InferOutput<typeof CountryCodeSchema>

export const AddressPortableSchema = v.pipe(
  v.pipe(
    v.object({
      address_line_1: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(300)),
          v.description(
            'The first line of the address. For example, number or street. For example, `173 Drury Lane`. Required for data entry and compliance and risk checks. Must contain the full address.',
          ),
        ),
      ),
      address_line_2: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(300)),
          v.description('The second line of the address. For example, suite or apartment number.'),
        ),
      ),
      address_line_3: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(100)),
          v.description(
            'The third line of the address, if needed. For example, a street complement for Brazil, direction text, such as `next to Walmart`, or a landmark in an Indian address.',
          ),
        ),
      ),
      admin_area_4: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(100)),
          v.description(
            'The neighborhood, ward, or district. Smaller than `admin_area_level_3` or `sub_locality`. Value is:<ul><li>The postal sorting code for Guernsey and many French territories, such as French Guiana.</li><li>The fine-grained administrative levels in China.</li></ul>',
          ),
        ),
      ),
      admin_area_3: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(100)),
          v.description(
            'A sub-locality, suburb, neighborhood, or district. Smaller than `admin_area_level_2`. Value is:<ul><li>Brazil. Suburb, bairro, or neighborhood.</li><li>India. Sub-locality or district. Street name information is not always available but a sub-locality or district can be a very small area.</li></ul>',
          ),
        ),
      ),
      admin_area_2: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(120)),
          v.description('A city, town, or village. Smaller than `admin_area_level_1`.'),
        ),
      ),
      admin_area_1: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(300)),
          v.description(
            'The highest level sub-division in a country, which is usually a province, state, or ISO-3166-2 subdivision. Format for postal delivery. For example, `CA` and not `California`. Value, by country, is:<ul><li>UK. A county.</li><li>US. A state.</li><li>Canada. A province.</li><li>Japan. A prefecture.</li><li>Switzerland. A kanton.</li></ul>',
          ),
        ),
      ),
      postal_code: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(60)),
          v.description(
            'The postal code, which is the zip code or equivalent. Typically required for countries with a postal code or an equivalent. See [postal code](https://en.wikipedia.org/wiki/Postal_code).',
          ),
        ),
      ),
      country_code: CountryCodeSchema,
      address_details: v.optional(AddressDetailsSchema),
    }),
    v.description(
      'The portable international postal address. Maps to [AddressValidationMetadata](https://github.com/googlei18n/libaddressinput/wiki/AddressValidationMetadata) and HTML 5.1 [Autofilling form controls: the autocomplete attribute](https://www.w3.org/TR/html51/sec-forms.html#autofilling-form-controls-the-autocomplete-attribute).',
    ),
  ),
  v.metadata({ ref: 'address_portable' }),
)

export type AddressPortable = v.InferOutput<typeof AddressPortableSchema>

export const AddressPortableListSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(AddressPortableSchema), v.minLength(0), v.maxLength(2147483647)),
    v.description("An array of addresses in the user's PayPal profile."),
    v.metadata({ readOnly: true }),
  ),
  v.metadata({ ref: 'address_portable_list' }),
)

export type AddressPortableList = v.InferOutput<typeof AddressPortableListSchema>

export const PercentageSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^((-?[0-9]+)|(-?([0-9]+)?[.][0-9]+))$/)),
    v.description(
      'The percentage, as a fixed-point, signed decimal number. For example, define a 19.99% interest rate as `19.99`.',
    ),
  ),
  v.metadata({ ref: 'percentage' }),
)

export type Percentage = v.InferOutput<typeof PercentageSchema>

export const CurrencyCodeSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.codePoints(3)),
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
        v.pipe(v.string(), v.regex(/^((-?[0-9]+)|(-?([0-9]+)?[.][0-9]+))$/), v.maxCodePoints(32)),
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

export const DiscountSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        percent: v.pipe(
          PercentageSchema,
          v.description(
            'The discount as a percentage value. Value is from `0` to `100`. Supports up to five decimal places.',
          ),
        ),
        amount: v.pipe(
          MoneySchema,
          v.description(
            'The invoice level discount amount. Value is from `0` to `1000000`. Supports up to two decimal places.',
          ),
        ),
      }),
    ),
    v.description(
      'The discount as a percent or amount at invoice level. The invoice discount amount is subtracted from the item total.',
    ),
  ),
  v.metadata({ ref: 'discount' }),
)

export type Discount = v.InferOutput<typeof DiscountSchema>

export const AggregatedDiscountSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        invoice_discount: v.pipe(
          DiscountSchema,
          v.description(
            'The discount as a percent or amount at invoice level. The invoice discount amount is subtracted from the item total.',
          ),
        ),
        item_discount: v.pipe(
          MoneySchema,
          v.description(
            'The discount as a percent or amount at item level. The item discount amount is subtracted from each item amount.',
          ),
        ),
      }),
    ),
    v.description(
      'The discount. Can be an item- or invoice-level discount, or both. Can be applied as a percent or amount. If you provide both amount and percent, amount takes precedent.',
    ),
  ),
  v.metadata({ ref: 'aggregated_discount' }),
)

export type AggregatedDiscount = v.InferOutput<typeof AggregatedDiscountSchema>

export const AmountRangeSchema = v.pipe(
  v.pipe(
    v.object({
      lower_amount: v.pipe(MoneySchema, v.description('The lower limit of the amount range.')),
      upper_amount: v.pipe(MoneySchema, v.description('The upper limit of the amount range.')),
    }),
    v.description('The amount range.'),
  ),
  v.metadata({ ref: 'amount_range' }),
)

export type AmountRange = v.InferOutput<typeof AmountRangeSchema>

export const TaxSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.pipe(v.string(), v.regex(/^[\s\S]*$/), v.minCodePoints(0), v.maxCodePoints(100)),
        v.description('The name of the tax applied on the invoice items.'),
      ),
      percent: v.pipe(
        PercentageSchema,
        v.description(
          'The tax rate. Value is from `0` to `100`. Supports up to five decimal places.',
        ),
      ),
      amount: v.optional(
        v.pipe(
          MoneySchema,
          v.description('The calculated tax amount. The tax amount is added to the item total.'),
          v.metadata({ readOnly: true }),
        ),
      ),
      tax_note: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[\s\S]*$/), v.minCodePoints(0), v.maxCodePoints(40)),
          v.description('The tax note used to track the tax related data.'),
        ),
      ),
    }),
    v.description(
      'The tax information. Includes the tax name and tax rate of invoice items. The tax amount is added to the item total.',
    ),
  ),
  v.metadata({ ref: 'tax' }),
)

export type Tax = v.InferOutput<typeof TaxSchema>

export const ShippingCostSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        amount: v.pipe(
          MoneySchema,
          v.description(
            'The shipping amount. Value is from `0` to `1000000`. Supports up to two decimal places.',
          ),
        ),
        tax: v.pipe(TaxSchema, v.description('The tax associated with the shipping.')),
      }),
    ),
    v.description('The shipping fee for all items. Includes tax on shipping.'),
  ),
  v.metadata({ ref: 'shipping_cost' }),
)

export type ShippingCost = v.InferOutput<typeof ShippingCostSchema>

export const CustomAmountSchema = v.pipe(
  v.pipe(
    v.object({
      label: v.pipe(
        v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(50)),
        v.description('The label to the custom amount of the invoice.'),
      ),
      amount: v.optional(
        v.pipe(
          MoneySchema,
          v.description(
            'The custom amount value. Value is from `-1000000` to `1000000`. Supports up to two decimal places.',
          ),
        ),
      ),
    }),
    v.description(
      'The custom amount to apply to an invoice. If you include a label, you must include a custom amount.',
    ),
  ),
  v.metadata({ ref: 'custom_amount' }),
)

export type CustomAmount = v.InferOutput<typeof CustomAmountSchema>

export const AmountWithBreakdownSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        item_total: v.pipe(
          MoneySchema,
          v.description(
            'The subtotal for all items. Must equal the sum of (`items[].unit_amount` * `items[].quantity`) for all items.',
          ),
        ),
        discount: v.pipe(
          AggregatedDiscountSchema,
          v.description(
            'The discount can be at the item or invoice level, or both. Can be applied as a percent or amount. If you provide both amount and percent, amount takes precedent.',
          ),
        ),
        tax_total: v.pipe(
          MoneySchema,
          v.description('The aggregated amount of the item and shipping taxes.'),
        ),
        shipping: v.pipe(
          ShippingCostSchema,
          v.description('The shipping fee for all items. Includes tax on shipping.'),
        ),
        custom: v.pipe(
          CustomAmountSchema,
          v.description(
            'The custom amount to apply to an invoice. If you include a label, you must include the custom amount.',
          ),
        ),
      }),
    ),
    v.description(
      'The breakdown of the amount. Includes total item amount, total tax amount, custom amount, and shipping and discounts, if any.',
    ),
  ),
  v.metadata({ ref: 'amount_with_breakdown' }),
)

export type AmountWithBreakdown = v.InferOutput<typeof AmountWithBreakdownSchema>

export const AmountSummaryDetailSchema = v.pipe(
  v.pipe(
    v.partial(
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
            'The value, which might be:<ul><li>An integer for currencies like `JPY` that are not typically fractional.</li><li>A decimal fraction for currencies like `TND` that are subdivided into thousandths.</li></ul>For the required number of decimal places for a currency code, see [Currency Codes](/docs/integration/direct/rest/currency-codes/).',
          ),
        ),
        breakdown: v.pipe(
          AmountWithBreakdownSchema,
          v.description(
            'The breakdown of the amount. Breakdown provides details such as total item amount, total tax amount, custom amount, shipping and discounts, if any.',
          ),
        ),
      }),
    ),
    v.description('The invoice amount summary of item total, discount, tax total, and shipping.'),
  ),
  v.metadata({ ref: 'amount_summary_detail' }),
)

export type AmountSummaryDetail = v.InferOutput<typeof AmountSummaryDetailSchema>

export const BusinessNameSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        business_name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(300)),
          v.description('Required. The business name of the party.'),
        ),
      }),
    ),
    v.description('The business name of the party.'),
  ),
  v.metadata({ ref: 'business_name' }),
)

export type BusinessName = v.InferOutput<typeof BusinessNameSchema>

export const NameSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        prefix: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(140)),
          v.description("The prefix, or title, to the party's name."),
        ),
        given_name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(140)),
          v.description("When the party is a person, the party's given, or first, name."),
        ),
        surname: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(140)),
          v.description(
            "When the party is a person, the party's surname or family name. Also known as the last name. Required when the party is a person. Use also to store multiple surnames including the matronymic, or mother's, surname.",
          ),
        ),
        middle_name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(140)),
          v.description(
            "When the party is a person, the party's middle name. Use also to store multiple middle names including the patronymic, or father's, middle name.",
          ),
        ),
        suffix: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(140)),
          v.description("The suffix for the party's name."),
        ),
        alternate_full_name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(300)),
          v.description(
            "DEPRECATED. The party's alternate name. Can be a business name, nickname, or any other name that cannot be split into first, last name. Required when the party is a business.",
          ),
        ),
        full_name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(300)),
          v.description("When the party is a person, the party's full name."),
        ),
      }),
    ),
    v.description('The name of the party.'),
  ),
  v.metadata({ ref: 'name' }),
)

export type Name = v.InferOutput<typeof NameSchema>

export const ContactNameAddressSchema = v.pipe(
  v.pipe(
    v.intersect([
      BusinessNameSchema,
      v.partial(
        v.object({
          name: v.pipe(NameSchema, v.description('The first and Last name of the recipient.')),
          address: v.pipe(AddressPortableSchema, v.description('The address of the recipient.')),
        }),
      ),
    ]),
    v.description('The contact information of the user. Includes name and address.'),
  ),
  v.metadata({ ref: 'contact_name_address' }),
)

export type ContactNameAddress = v.InferOutput<typeof ContactNameAddressSchema>

export const RestrictiveEmailAddressSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?!\.)(?:[A-Za-z0-9!#$&'*\/=?^`{|}~_%+-]|\.(?!\.)){1,64}(?<!\.)@(?:[A-Za-z0-9-]|\.(?!\.))+\.[a-zA-Z]{2,}$/,
      ),
      v.minCodePoints(3),
      v.maxCodePoints(254),
    ),
    v.description(
      "The internationalized email address with more restrictive rules. This version restricts the local-part to a dot-atom as defined in https://www.ietf.org/rfc/rfc5322.txt. It does not allow for a quoted-string or an obs-local-part. <ul><li>Allows alphanumeric and RFC-allowed special characters, !#$%&'*+-/=?^_`{|}~</li><li>Ensures that the local part does not start with dot (.), have consecutive dots, or end with dot. Ensures that the domain part does not have consecutive dots.</li><li>Ensures that the local part does not exceed 64 characters.</li></ul><blockquote><strong>Note:</strong> Up to 64 characters are allowed before and 255 characters are allowed after the <code>@</code> sign. However, the generally accepted maximum length for an email address is 254 characters. The pattern verifies that an unquoted <code>@</code> sign exists.</blockquote>",
    ),
  ),
  v.metadata({ ref: 'restrictive_email_address' }),
)

export type RestrictiveEmailAddress = v.InferOutput<typeof RestrictiveEmailAddressSchema>

export const PhoneSchema = v.pipe(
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
      'The phone number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en).',
    ),
  ),
  v.metadata({ ref: 'phone' }),
)

export type Phone = v.InferOutput<typeof PhoneSchema>

export const PhoneTypeSchema = v.pipe(
  v.pipe(v.picklist(['FAX', 'HOME', 'MOBILE', 'OTHER', 'PAGER']), v.description('The phone type.')),
  v.metadata({ ref: 'phone_type' }),
)

export type PhoneType = v.InferOutput<typeof PhoneTypeSchema>

export const PhoneDetailSchema = v.pipe(
  v.pipe(
    v.intersect([PhoneSchema, v.partial(v.object({ phone_type: PhoneTypeSchema }))]),
    v.description('The phone details. Includes the phone number and type.'),
  ),
  v.metadata({ ref: 'phone_detail' }),
)

export type PhoneDetail = v.InferOutput<typeof PhoneDetailSchema>

export const DefinitionsPhoneDetailListSchema = v.pipe(
  v.pipe(
    v.array(PhoneDetailSchema),
    v.description("The invoice recipient's phone numbers. Extension number is not supported."),
  ),
  v.metadata({ ref: 'definitions-phone_detail_list' }),
)

export type DefinitionsPhoneDetailList = v.InferOutput<typeof DefinitionsPhoneDetailListSchema>

export const LanguageSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(/^[a-z]{2}(?:-[A-Z][a-z]{3})?(?:-(?:[A-Z]{2}|[0-9]{3}))?$/),
      v.minCodePoints(2),
      v.maxCodePoints(10),
    ),
    v.description(
      'The [language tag](https://tools.ietf.org/html/bcp47#section-2) for the language in which to localize the error-related strings, such as messages, issues, and suggested actions. The tag is made up of the [ISO 639-2 language code](https://www.loc.gov/standards/iso639-2/php/code_list.php), the optional [ISO-15924 script tag](https://www.unicode.org/iso15924/codelists.html), and the [ISO-3166 alpha-2 country code](/api/rest/reference/country-codes/) or [M49 region code](https://unstats.un.org/unsd/methodology/m49/).',
    ),
  ),
  v.metadata({ ref: 'language' }),
)

export type Language = v.InferOutput<typeof LanguageSchema>

export const BillingInfoSchema = v.pipe(
  v.pipe(
    v.intersect([
      ContactNameAddressSchema,
      v.partial(
        v.object({
          email_address: v.pipe(
            RestrictiveEmailAddressSchema,
            v.description(
              'The invoice recipient email address. If you omit this value, the invoice is payable and a notification email is not sent.',
            ),
          ),
          phones: DefinitionsPhoneDetailListSchema,
          additional_info: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(40)),
            v.description('Any additional information about the recipient.'),
          ),
          language: v.pipe(
            LanguageSchema,
            v.description(
              "The language in which to show the invoice recipient's email message. Used only when the recipient does not have a PayPal account. If you omit the language and the recipient does not have a PayPal account, the email message is sent in the language of the merchant's PayPal account.",
            ),
          ),
        }),
      ),
    ]),
    v.description(
      'The billing information of the invoice recipient. Includes name, address, email, phone, and language.',
    ),
  ),
  v.metadata({ ref: 'billing_info' }),
)

export type BillingInfo = v.InferOutput<typeof BillingInfoSchema>

export const PartialPaymentSchema = v.pipe(
  v.pipe(
    v.object({
      allow_partial_payment: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'Indicates whether the invoice allows a partial payment. If `false`, the invoice must be paid in full. If `true`, the invoice allows partial payments.<blockquote><strong>Note:</strong> This feature is not available for users in `India`, `Brazil`, or `Israel`.</blockquote>',
        ),
      ),
      minimum_amount_due: v.optional(
        v.pipe(
          MoneySchema,
          v.description(
            'The minimum amount allowed for a partial payment. Valid only when `allow_partial_payment` is `true`.',
          ),
        ),
      ),
    }),
    v.description(
      'The partial payment details. Includes the minimum amount that the invoicer expects from the payer.',
    ),
  ),
  v.metadata({ ref: 'partial_payment' }),
)

export type PartialPayment = v.InferOutput<typeof PartialPaymentSchema>

export const TemplateConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      tax_calculated_after_discount: v.pipe(
        v.optional(v.boolean(), true),
        v.description(
          'Indicates whether the tax is calculated before or after a discount. If `false`, the tax is calculated before a discount. If `true`, the tax is calculated after a discount.',
        ),
      ),
      tax_inclusive: v.pipe(
        v.optional(v.boolean(), false),
        v.description('Indicates whether the unit price includes tax.'),
      ),
      allow_tip: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'Indicates whether the invoice enables the customer to enter a tip amount during payment. If `true`, the invoice shows a tip amount field so that the customer can enter a tip amount. If `false`, the invoice does not show a tip amount field.<blockquote><strong>Note:</strong> This feature is not available for users in `Hong Kong`, `Taiwan`, `India`, or `Japan`.</blockquote>',
        ),
      ),
      partial_payment: v.optional(
        v.pipe(
          PartialPaymentSchema,
          v.description(
            'The partial payment details. Includes the minimum amount that the invoicer wants the payer to pay.',
          ),
        ),
      ),
      has_conditional_rule: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'Indicates whether conditional pricing rules are applied to the invoice. If `true`, pricing rules (such as discounts or surcharges based on specific conditions) are applied. If `false`, no conditional pricing rules are applied.',
        ),
      ),
    }),
    v.description(
      'The template configuration details. Includes tax information, tip, and partial payment.',
    ),
  ),
  v.metadata({ ref: 'template_configuration' }),
)

export type TemplateConfiguration = v.InferOutput<typeof TemplateConfigurationSchema>

export const ConfigurationSchema = v.pipe(
  v.pipe(
    v.intersect([
      TemplateConfigurationSchema,
      v.object({
        template_id: v.pipe(
          v.optional(v.pipe(v.string(), v.maxCodePoints(30)), 'PayPal system template'),
          v.description(
            "The template ID. The template determines the layout of the invoice. Includes which fields to show and hide.<blockquote><strong>Note:</strong> This is an optional field. If you wish to customize the invoice layout using a specific template, provide a valid template ID here. You can either use an existing template ID or create a new template via the create template API and then use the newly created template's ID.</blockquote>",
          ),
        ),
      }),
    ]),
    v.description(
      'The invoice configuration details. Includes partial payment, tip, and tax calculated after discount.',
    ),
  ),
  v.metadata({ ref: 'configuration' }),
)

export type Configuration = v.InferOutput<typeof ConfigurationSchema>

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

export const ConnectionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        platform_name: v.pipe(
          v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description(
            'The name of the platform. This property supports Unicode. The pattern is not provided because the value is defined by an external party.',
          ),
        ),
        last_sync_time: v.pipe(
          DateTimeSchema,
          v.description(
            'The date and time when the resource is last synced with the accounting platform. This property supports Unicode.',
          ),
        ),
        last_sync_status: v.pipe(
          v.picklist(['IN_PROGRESS', 'SUCCESS', 'FAILED']),
          v.description('The status of the last sync. This property supports Unicode.'),
        ),
      }),
    ),
    v.description('This lists last sync status and connection platform name.'),
  ),
  v.metadata({ ref: 'connection' }),
)

export type Connection = v.InferOutput<typeof ConnectionSchema>

export const ConnectionListSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(ConnectionSchema), v.minLength(1), v.maxLength(1000)),
    v.description('An array of connection-level details.'),
  ),
  v.metadata({ ref: 'connection_list' }),
)

export type ConnectionList = v.InferOutput<typeof ConnectionListSchema>

export const ConnectionsSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ connections: ConnectionListSchema })),
    v.description(
      'This object contains an array of connection details. It is used to load sync status for a user.',
    ),
  ),
  v.metadata({ ref: 'connections' }),
)

export type Connections = v.InferOutput<typeof ConnectionsSchema>

export const ConnectionsListSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(ConnectionsSchema), v.minLength(1), v.maxLength(1000)),
    v.description('An array of connection-level details.'),
  ),
  v.metadata({ ref: 'connections_list' }),
)

export type ConnectionsList = v.InferOutput<typeof ConnectionsListSchema>

export const DateNoTimeSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(/^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])$/),
      v.codePoints(10),
    ),
    v.description(
      'The stand-alone date, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). To represent special legal values, such as a date of birth, you should use dates with no associated time or time-zone data. Whenever possible, use the standard `date_time` type. This regular expression does not validate all dates. For example, February 31 is valid and nothing is known about leap years.',
    ),
  ),
  v.metadata({ ref: 'date_no_time' }),
)

export type DateNoTime = v.InferOutput<typeof DateNoTimeSchema>

export const DateRangeSchema = v.pipe(
  v.pipe(
    v.object({
      start: v.pipe(
        DateNoTimeSchema,
        v.description(
          'The start date of the range. Filters invoices by creation date, invoice date, due date, and payment date.',
        ),
      ),
      end: v.pipe(
        DateNoTimeSchema,
        v.description(
          'The end date of the range. Filters invoices by creation date, invoice date, due date, and payment date.',
        ),
      ),
    }),
    v.description(
      'The date range. Filters invoices by creation date, invoice date, due date, and payment date.',
    ),
  ),
  v.metadata({ ref: 'date_range' }),
)

export type DateRange = v.InferOutput<typeof DateRangeSchema>

export const DateTimeRangeSchema = v.pipe(
  v.pipe(
    v.object({
      start: v.pipe(
        DateTimeSchema,
        v.description(
          'The start date of the range. Filters invoices by creation date, invoice date, due date, and payment date.',
        ),
      ),
      end: v.pipe(
        DateTimeSchema,
        v.description(
          'The end date of the range. Filters invoices by creation date, invoice date, due date, and payment date. <blockquote><strong>Note: The regular expression provides guidance but does not reject all invalid dates.</strong></blockquote><br/>Minimum length: 20.<br/>Maximum length: 64<br/>Pattern: <code>^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$</code>',
        ),
      ),
    }),
    v.description(
      'The date and time range. Filters invoices by creation date, invoice date, due date, and payment date.',
    ),
  ),
  v.metadata({ ref: 'date_time_range' }),
)

export type DateTimeRange = v.InferOutput<typeof DateTimeRangeSchema>

export const UnitOfMeasureSchema = v.pipe(
  v.pipe(
    v.picklist(['QUANTITY', 'HOURS', 'AMOUNT']),
    v.description('The unit of measure for the invoiced item.'),
  ),
  v.metadata({ ref: 'unit_of_measure' }),
)

export type UnitOfMeasure = v.InferOutput<typeof UnitOfMeasureSchema>

export const ItemSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(22)),
          v.description('The ID of the invoice line item.'),
          v.metadata({ readOnly: true }),
        ),
      ),
      name: v.pipe(
        v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(200)),
        v.description('The item name for the invoice line item.'),
      ),
      description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(1000)),
          v.description('The item description for the invoice line item.'),
        ),
      ),
      quantity: v.pipe(
        v.pipe(v.string(), v.regex(/\d+(.\d{1,5})?$/), v.minCodePoints(0), v.maxCodePoints(14)),
        v.description(
          'The quantity of the item that the invoicer provides to the payer. Value is from `-1000000` to `1000000`. Supports up to five decimal places.',
        ),
      ),
      unit_amount: v.pipe(
        MoneySchema,
        v.description(
          'The unit price of the item. This does not include tax and discount. Value is from `-1000000` to `1000000`. Supports up to two decimal places.',
        ),
      ),
      tax: v.optional(
        v.pipe(
          TaxSchema,
          v.description(
            'The tax associated with the item. The tax amount is added to the item total. Value is from `0` to `100`. Supports up to five decimal places.',
          ),
        ),
      ),
      item_date: v.optional(
        v.pipe(
          DateNoTimeSchema,
          v.description(
            'The date when the item or service was provided, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). For example, *yyyy*-*MM*-*dd*T*z*.',
          ),
        ),
      ),
      discount: v.optional(
        v.pipe(
          DiscountSchema,
          v.description(
            'Discount as a percent or amount at invoice level. The invoice discount amount is subtracted from the item total.',
          ),
        ),
      ),
      unit_of_measure: v.optional(
        v.pipe(
          UnitOfMeasureSchema,
          v.description(
            'The unit of measure for the invoiced item. For `AMOUNT` the `unit_amount` and `quantity` are not shown on the invoice.<blockquote><strong>Note:</strong> If your specify different `unit_of_measure` values for the same invoice, the invoice uses the first value.</blockquote>',
          ),
        ),
      ),
    }),
    v.description(
      'An array of invoice line item information. The maximum items for an invoice is `100`.',
    ),
  ),
  v.metadata({ ref: 'item' }),
)

export type Item = v.InferOutput<typeof ItemSchema>

export const DefinitionsItemListSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(ItemSchema), v.minLength(0), v.maxLength(100)),
    v.description('An array of invoice line-item information.'),
  ),
  v.metadata({ ref: 'definitions-item_list' }),
)

export type DefinitionsItemList = v.InferOutput<typeof DefinitionsItemListSchema>

export const RecipientInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        billing_info: v.pipe(
          BillingInfoSchema,
          v.description(
            'The billing information for the invoice recipient. Includes name, address, email, phone, and language.',
          ),
        ),
        shipping_info: v.pipe(
          ContactNameAddressSchema,
          v.description(
            "The recipient's shipping information. Includes the user's contact information, which includes name and address.",
          ),
        ),
      }),
    ),
    v.description(
      'The billing and shipping information. Includes name, email, address, phone, and language.',
    ),
  ),
  v.metadata({ ref: 'recipient_info' }),
)

export type RecipientInfo = v.InferOutput<typeof RecipientInfoSchema>

export const DefinitionsRecipientInfoListSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(RecipientInfoSchema), v.minLength(0), v.maxLength(100)),
    v.description(
      'The billing and shipping information. Includes name, email, address, phone, and language.',
    ),
  ),
  v.metadata({ ref: 'definitions-recipient_info_list' }),
)

export type DefinitionsRecipientInfoList = v.InferOutput<typeof DefinitionsRecipientInfoListSchema>

export const FileReferenceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('The ID of the referenced file.'),
        ),
        reference_url: v.pipe(
          v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2000)),
          v.description('The reference URL for the file.'),
        ),
        content_type: v.pipe(
          v.string(),
          v.description(
            'The [Internet Assigned Numbers Authority (IANA) media type of the file](https://www.iana.org/assignments/media-types/media-types.xhtml).',
          ),
        ),
        create_time: v.pipe(
          DateTimeSchema,
          v.description(
            'The date and time when the file was created, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
          ),
        ),
        size: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-9]+$/)),
          v.description('The size of the file, in bytes.'),
        ),
      }),
    ),
    v.description(
      'The file reference. Can be a file in PayPal MediaServ, PayPal DMS, or other custom store.',
    ),
  ),
  v.metadata({ ref: 'file_reference' }),
)

export type FileReference = v.InferOutput<typeof FileReferenceSchema>

export const FileReferenceListSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(FileReferenceSchema), v.minLength(0), v.maxLength(2147483647)),
    v.description('An array of PayPal IDs for the files that are attached to an invoice.'),
  ),
  v.metadata({ ref: 'file_reference_list' }),
)

export type FileReferenceList = v.InferOutput<typeof FileReferenceListSchema>

export const DetailSchema = v.pipe(
  v.pipe(
    v.object({
      reference: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(120)),
          v.description('The reference data. Includes a Purchase Order (PO) number.'),
        ),
      ),
      currency_code: v.pipe(
        CurrencyCodeSchema,
        v.description(
          'The [three-character ISO-4217 currency code](/docs/integration/direct/rest/currency-codes/) that identifies the currency.',
        ),
      ),
      note: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(4000)),
          v.description(
            'A note to the invoice recipient. Also appears on the invoice notification email.',
          ),
        ),
      ),
      terms_and_conditions: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(4000)),
          v.description(
            'The general terms of the invoice. Can include return or cancellation policy and other terms and conditions.',
          ),
        ),
      ),
      memo: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(500)),
          v.description('A private bookkeeping memo for the user.'),
        ),
      ),
      attachments: v.optional(FileReferenceListSchema),
    }),
    v.description(
      'The details of the invoice like notes, terms and conditions, memo, attachments.',
    ),
  ),
  v.metadata({ ref: 'detail' }),
)

export type Detail = v.InferOutput<typeof DetailSchema>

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

export const EmailAddressListSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(EmailAddressSchema), v.minLength(0), v.maxLength(100)),
    v.description(
      'An array of one or more CC: emails to which notifications are sent. If you omit this parameter, a notification is sent to all CC: email addresses that are part of the invoice.<blockquote><strong>Note:</strong> Valid values are email addresses in the `additional_recipients` value associated with the invoice.</blockquote>',
    ),
  ),
  v.metadata({ ref: 'email_address_list' }),
)

export type EmailAddressList = v.InferOutput<typeof EmailAddressListSchema>

export const ErrorLocationSchema = v.pipe(
  v.pipe(
    v.optional(v.picklist(['body', 'path', 'query']), 'body'),
    v.description(
      'The location of the field that caused the error. Value is `body`, `path`, or `query`.',
    ),
  ),
  v.metadata({ ref: 'error_location' }),
)

export type ErrorLocation = v.InferOutput<typeof ErrorLocationSchema>

export const ErrorDetailsSchema = v.pipe(
  v.pipe(
    v.object({
      field: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "The field that caused the error. If this field is in the body, set this value to the field's JSON pointer value. Required for client-side errors.",
          ),
        ),
      ),
      value: v.optional(
        v.pipe(v.string(), v.description('The value of the field that caused the error.')),
      ),
      location: v.optional(ErrorLocationSchema),
      issue: v.pipe(
        v.string(),
        v.description('The unique, fine-grained application-level error code.'),
      ),
      description: v.optional(
        v.pipe(
          v.string(),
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

export const ErrorLinkDescriptionSchema = v.pipe(
  v.pipe(
    v.object({
      href: v.pipe(
        v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(0), v.maxCodePoints(20000)),
        v.description(
          'The complete target URL. To make the related call, combine the method with this [URI Template-formatted](https://tools.ietf.org/html/rfc6570) link. For pre-processing, include the `$`, `(`, and `)` characters. The `href` is the key HATEOAS component that links a completed call with a subsequent call.',
        ),
      ),
      rel: v.pipe(
        v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(0), v.maxCodePoints(100)),
        v.description(
          'The [link relation type](https://tools.ietf.org/html/rfc5988#section-4), which serves as an ID for a link that unambiguously describes the semantics of the link. See [Link Relations](https://www.iana.org/assignments/link-relations/link-relations.xhtml).',
        ),
      ),
      method: v.optional(
        v.pipe(
          v.picklist(['GET', 'POST', 'PUT', 'DELETE', 'PATCH']),
          v.description('The HTTP method required to make the related call.'),
        ),
      ),
    }),
    v.description(
      'The request-related [HATEOAS link](/api/rest/responses/#hateoas-links) information.',
    ),
  ),
  v.metadata({ ref: 'error_link_description' }),
)

export type ErrorLinkDescription = v.InferOutput<typeof ErrorLinkDescriptionSchema>

export const Error400Schema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.literal('INVALID_REQUEST'),
        message: v.literal(
          'Request is not well-formed, syntactically incorrect, or violates schema.',
        ),
        details: v.array(ErrorDetailsSchema),
        debug_id: v.pipe(
          v.string(),
          v.description('The PayPal internal ID. Used for correlation purposes.'),
        ),
        links: v.pipe(
          v.pipe(v.array(ErrorLinkDescriptionSchema), v.minLength(0), v.maxLength(10000)),
          v.description(
            'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
          ),
        ),
      }),
    ),
    v.description('Request is not well-formed, syntactically incorrect, or violates schema.'),
  ),
  v.metadata({ ref: 'error_400' }),
)

export type Error400 = v.InferOutput<typeof Error400Schema>

export const Error401Schema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.literal('AUTHENTICATION_FAILURE'),
        message: v.literal(
          'Authentication failed due to missing authorization header, or invalid authentication credentials.',
        ),
        details: v.array(ErrorDetailsSchema),
        debug_id: v.pipe(
          v.string(),
          v.description('The PayPal internal ID. Used for correlation purposes.'),
        ),
        links: v.pipe(
          v.pipe(v.array(ErrorLinkDescriptionSchema), v.minLength(0), v.maxLength(10000)),
          v.description(
            'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
          ),
        ),
      }),
    ),
    v.description(
      'Authentication failed due to missing Authorization header, or invalid authentication credentials.',
    ),
  ),
  v.metadata({ ref: 'error_401' }),
)

export type Error401 = v.InferOutput<typeof Error401Schema>

export const Error403Schema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.literal('NOT_AUTHORIZED'),
        message: v.literal('Authorization failed due to insufficient permissions.'),
        details: v.array(ErrorDetailsSchema),
        debug_id: v.pipe(
          v.string(),
          v.description('The PayPal internal ID. Used for correlation purposes.'),
        ),
        links: v.pipe(
          v.pipe(v.array(ErrorLinkDescriptionSchema), v.minLength(0), v.maxLength(10000)),
          v.description(
            'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
          ),
        ),
      }),
    ),
    v.description(
      'The client is not authorized to access this resource, although it may have valid credentials. ',
    ),
  ),
  v.metadata({ ref: 'error_403' }),
)

export type Error403 = v.InferOutput<typeof Error403Schema>

export const Error404Schema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.literal('RESOURCE_NOT_FOUND'),
        message: v.literal('The specified resource does not exist.'),
        details: v.array(ErrorDetailsSchema),
        debug_id: v.pipe(
          v.string(),
          v.description('The PayPal internal ID. Used for correlation purposes.'),
        ),
        links: v.pipe(
          v.pipe(v.array(ErrorLinkDescriptionSchema), v.minLength(0), v.maxLength(10000)),
          v.description(
            'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
          ),
        ),
      }),
    ),
    v.description(
      'The server has not found anything matching the request URI. This either means that the URI is incorrect or the resource is not available.',
    ),
  ),
  v.metadata({ ref: 'error_404' }),
)

export type Error404 = v.InferOutput<typeof Error404Schema>

export const Error409Schema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.literal('RESOURCE_CONFLICT'),
        message: v.literal('The server has detected a conflict while processing this request.'),
        details: v.array(ErrorDetailsSchema),
        debug_id: v.pipe(
          v.string(),
          v.description('The PayPal internal ID. Used for correlation purposes.'),
        ),
        links: v.pipe(
          v.pipe(v.array(ErrorLinkDescriptionSchema), v.minLength(0), v.maxLength(10000)),
          v.description(
            'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
          ),
        ),
      }),
    ),
    v.description('The server has detected a conflict while processing this request.'),
  ),
  v.metadata({ ref: 'error_409' }),
)

export type Error409 = v.InferOutput<typeof Error409Schema>

export const Error415Schema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.literal('UNSUPPORTED_MEDIA_TYPE'),
        message: v.literal("The server does not support the request payload's media type."),
        details: v.array(ErrorDetailsSchema),
        debug_id: v.pipe(
          v.string(),
          v.description('The PayPal internal ID. Used for correlation purposes.'),
        ),
        links: v.pipe(
          v.pipe(v.array(ErrorLinkDescriptionSchema), v.minLength(0), v.maxLength(10000)),
          v.description(
            'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
          ),
        ),
      }),
    ),
    v.description("The server does not support the request payload's media type."),
  ),
  v.metadata({ ref: 'error_415' }),
)

export type Error415 = v.InferOutput<typeof Error415Schema>

export const Error422Schema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.literal('UNPROCESSABLE_ENTITY'),
        message: v.literal(
          'The requested action could not be performed, semantically incorrect, or failed business validation.',
        ),
        details: v.array(ErrorDetailsSchema),
        debug_id: v.pipe(
          v.string(),
          v.description('The PayPal internal ID. Used for correlation purposes.'),
        ),
        links: v.pipe(
          v.pipe(v.array(ErrorLinkDescriptionSchema), v.minLength(0), v.maxLength(10000)),
          v.description(
            'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
          ),
        ),
      }),
    ),
    v.description(
      'The requested action cannot be performed and may require interaction with APIs or processes outside of the current request. This is distinct from a 500 response in that there are no systemic problems limiting the API from performing the request.',
    ),
  ),
  v.metadata({ ref: 'error_422' }),
)

export type Error422 = v.InferOutput<typeof Error422Schema>

export const Error500Schema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.literal('INTERNAL_SERVER_ERROR'),
        message: v.literal('An internal server error occurred.'),
        debug_id: v.pipe(
          v.string(),
          v.description('The PayPal internal ID. Used for correlation purposes.'),
        ),
        links: v.pipe(
          v.pipe(v.array(ErrorLinkDescriptionSchema), v.minLength(0), v.maxLength(10000)),
          v.description(
            'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
          ),
        ),
      }),
    ),
    v.description(
      'This is either a system or application error, and generally indicates that although the client appeared to provide a correct request, something unexpected has gone wrong on the server.',
    ),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'error_500' }),
)

export type Error500 = v.InferOutput<typeof Error500Schema>

export const Error503Schema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.literal('SERVICE_UNAVAILABLE'),
        message: v.literal('Service Unavailable.'),
        debug_id: v.pipe(
          v.string(),
          v.description('The PayPal internal ID. Used for correlation purposes.'),
        ),
        links: v.pipe(
          v.pipe(v.array(ErrorLinkDescriptionSchema), v.minLength(0), v.maxLength(10000)),
          v.description(
            'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
          ),
        ),
      }),
    ),
    v.description(
      'The server is temporarily unable to handle the request, for example, because of planned maintenance or downtime.',
    ),
    v.metadata({
      examples: [
        {
          name: 'SERVICE_UNAVAILABLE',
          message: 'Service Unavailable.',
          debug_id: '90957fca61718',
          information_link:
            'https://developer.paypal.com/docs/api/orders/v2/#error-SERVICE_UNAVAILABLE',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'error_503' }),
)

export type Error503 = v.InferOutput<typeof Error503Schema>

export const ErrorDefaultSchema = v.pipe(
  v.pipe(
    v.union([
      Error400Schema,
      Error401Schema,
      Error403Schema,
      Error404Schema,
      Error409Schema,
      Error415Schema,
      Error422Schema,
      Error500Schema,
      Error503Schema,
    ]),
    v.description('The default error response.'),
  ),
  v.metadata({ ref: 'error_default' }),
)

export type ErrorDefault = v.InferOutput<typeof ErrorDefaultSchema>

export const FetchtypeSchema = v.pipe(
  v.pipe(
    v.object({
      fetch_id: v.pipe(
        v.optional(v.boolean(), false),
        v.description('Optional to decide the number or ID.'),
      ),
    }),
    v.description('Is the fetch type invoice number or id.'),
  ),
  v.metadata({ ref: 'fetchtype' }),
)

export type Fetchtype = v.InferOutput<typeof FetchtypeSchema>

export const FieldsSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(2147483647)),
    v.description('The name of the field.'),
  ),
  v.metadata({ ref: 'fields' }),
)

export type Fields = v.InferOutput<typeof FieldsSchema>

export const FieldsListSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(FieldsSchema), v.minLength(0), v.maxLength(5)),
    v.description(
      'A CSV file of fields to return for the user, if available. Because the invoice object can be very large, field filtering is required. Valid collection fields are <code>items</code>, <code>payments</code>, <code>refunds</code>, <code>additional_recipients_info</code>, and <code>attachments</code>.',
    ),
  ),
  v.metadata({ ref: 'fields_list' }),
)

export type FieldsList = v.InferOutput<typeof FieldsListSchema>

export const InvoiceStatusSchema = v.pipe(
  v.pipe(
    v.picklist([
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
    ]),
    v.description('The status of the invoice.'),
  ),
  v.metadata({ ref: 'invoice_status' }),
)

export type InvoiceStatus = v.InferOutput<typeof InvoiceStatusSchema>

export const PaymentTermTypeSchema = v.pipe(
  v.pipe(
    v.picklist([
      'DUE_ON_RECEIPT',
      'DUE_ON_DATE_SPECIFIED',
      'NET_10',
      'NET_15',
      'NET_30',
      'NET_45',
      'NET_60',
      'NET_90',
      'NO_DUE_DATE',
    ]),
    v.description(
      'The payment term. Payment can be due upon receipt, a specified date, or in a set number of days.',
    ),
  ),
  v.metadata({ ref: 'payment_term_type' }),
)

export type PaymentTermType = v.InferOutput<typeof PaymentTermTypeSchema>

export const PaymentTermSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        term_type: v.pipe(
          PaymentTermTypeSchema,
          v.description(
            'The payment term. Payment can be due upon receipt, a specified date, or in a set number of days.',
          ),
        ),
      }),
    ),
    v.description(
      'The payment term of the invoice. Payment can be due upon receipt, a specified date, or in a set number of days.',
    ),
  ),
  v.metadata({ ref: 'payment_term' }),
)

export type PaymentTerm = v.InferOutput<typeof PaymentTermSchema>

export const InvoicePaymentTermSchema = v.pipe(
  v.pipe(
    v.intersect([
      PaymentTermSchema,
      v.partial(
        v.object({
          due_date: v.pipe(
            DateNoTimeSchema,
            v.description(
              'The date when the invoice payment is due, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). For example, *yyyy*-*MM*-*dd*T*z*.',
            ),
          ),
        }),
      ),
    ]),
    v.description(
      'The payment term of the invoice. Payment can be due upon receipt, a specified date, or in a set number of days.',
    ),
  ),
  v.metadata({ ref: 'invoice_payment_term' }),
)

export type InvoicePaymentTerm = v.InferOutput<typeof InvoicePaymentTermSchema>

export const TemplateMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        create_time: v.pipe(
          DateTimeSchema,
          v.description(
            'The date and time when the resource was created, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
          ),
          v.metadata({ readOnly: true }),
        ),
        created_by: v.pipe(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(2147483647)),
          v.description('The email address of the account that created the resource.'),
          v.metadata({ readOnly: true }),
        ),
        last_update_time: v.pipe(
          DateTimeSchema,
          v.description(
            'The date and time when the resource was last edited, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
          ),
          v.metadata({ readOnly: true }),
        ),
        last_updated_by: v.pipe(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(2147483647)),
          v.description('The email address of the account that last edited the resource.'),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description('The audit metadata. Captures all template actions on create and update.'),
  ),
  v.metadata({ ref: 'template_metadata' }),
)

export type TemplateMetadata = v.InferOutput<typeof TemplateMetadataSchema>

export const InvoiceCreationFlowSchema = v.pipe(
  v.pipe(
    v.picklist(['MULTIPLE_RECIPIENTS_GROUP', 'BATCH', 'REGULAR_SINGLE']),
    v.description(
      'The frequency at which the invoice is sent:<ul><li>Multiple recipient. Sent to multiple recipients.</li><li>Batch. Sent in a batch.</li><li>Regular single. Sent one time to a single recipient.</li></ul>',
    ),
  ),
  v.metadata({ ref: 'invoice_creation_flow' }),
)

export type InvoiceCreationFlow = v.InferOutput<typeof InvoiceCreationFlowSchema>

export const MetadataSchema = v.pipe(
  v.pipe(
    v.intersect([
      TemplateMetadataSchema,
      v.partial(
        v.object({
          cancel_time: v.pipe(
            DateTimeSchema,
            v.description(
              'The date and time when the resource was canceled, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
            ),
            v.metadata({ readOnly: true }),
          ),
          cancelled_by: v.pipe(
            v.string(),
            v.description('The actor who canceled the resource.'),
            v.metadata({ readOnly: true }),
          ),
          first_sent_time: v.pipe(
            DateTimeSchema,
            v.description(
              'The date and time when the resource was first sent, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
            ),
            v.metadata({ readOnly: true }),
          ),
          last_sent_time: v.pipe(
            DateTimeSchema,
            v.description(
              'The date and time when the resource was last sent, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
            ),
            v.metadata({ readOnly: true }),
          ),
          last_sent_by: v.pipe(
            v.string(),
            v.description('The email address of the account that last sent the resource.'),
            v.metadata({ readOnly: true }),
          ),
          created_by_flow: v.pipe(
            InvoiceCreationFlowSchema,
            v.description('The flow variation that created this invoice.'),
            v.metadata({ readOnly: true }),
          ),
          recipient_view_url: v.pipe(
            v.pipe(v.string(), v.url()),
            v.description('The URL for the invoice payer view hosted on paypal.com.'),
            v.metadata({ readOnly: true }),
          ),
          invoicer_view_url: v.pipe(
            v.pipe(v.string(), v.url()),
            v.description('The URL for the invoice merchant view hosted on paypal.com.'),
            v.metadata({ readOnly: true }),
          ),
        }),
      ),
    ]),
    v.description(
      'The audit metadata. Captures all invoicing actions on create, send, update, and cancel.',
    ),
  ),
  v.metadata({ ref: 'metadata' }),
)

export type Metadata = v.InferOutput<typeof MetadataSchema>

export const InvoiceDetailSchema = v.pipe(
  v.pipe(
    v.intersect([
      DetailSchema,
      v.partial(
        v.object({
          invoice_number: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(25)),
            v.description(
              'The invoice number. Default is the number that is auto-incremented number from the last number.',
            ),
          ),
          invoice_date: v.pipe(
            DateNoTimeSchema,
            v.description(
              'The invoice date as specificed by the sender, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). Only UTC is supported in response. For example, *yyyy*-*MM*-*dd*T*z*.',
            ),
          ),
          payment_term: v.pipe(
            InvoicePaymentTermSchema,
            v.description(
              'The payment due date for the invoice. Value is either but not both <code>term_type</code> or <code>due_date</code>.',
            ),
          ),
          metadata: v.pipe(
            MetadataSchema,
            v.description(
              'The audit metadata. Captures all invoicing actions on create, send, update, and cancel.',
            ),
            v.metadata({ readOnly: true }),
          ),
        }),
      ),
    ]),
    v.description(
      'The details of the invoice. Includes invoice number, date, payment terms, and audit metadata.',
    ),
  ),
  v.metadata({ ref: 'invoice_detail' }),
)

export type InvoiceDetail = v.InferOutput<typeof InvoiceDetailSchema>

export const PhoneDetailListSchema = v.pipe(
  v.pipe(
    v.array(PhoneDetailSchema),
    v.description(
      "An array of invoicer's phone numbers. The invoicer can choose to hide the phone number on the invoice.",
    ),
  ),
  v.metadata({ ref: 'phone_detail_list' }),
)

export type PhoneDetailList = v.InferOutput<typeof PhoneDetailListSchema>

export const InvoicerInfoSchema = v.pipe(
  v.pipe(
    v.intersect([
      ContactNameAddressSchema,
      v.partial(
        v.object({
          email_address: v.pipe(
            RestrictiveEmailAddressSchema,
            v.description(
              "The invoicer email address, which must be listed in the user's PayPal profile. If you omit this value, notifications are sent from and to the primary email address but do not appear on the invoice.",
            ),
          ),
          phones: PhoneDetailListSchema,
          website: v.pipe(
            v.pipe(v.string(), v.url(), v.maxCodePoints(2048)),
            v.description("The invoicer's website."),
          ),
          tax_id: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(100)),
            v.description("The invoicer's tax ID."),
          ),
          additional_notes: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(400)),
            v.description('Any additional information. Includes business hours.'),
          ),
          logo_url: v.pipe(
            v.pipe(v.string(), v.url(), v.maxCodePoints(2000)),
            v.description(
              'The full URL to an external logo image. The logo image must not be larger than 250 pixels wide by 90 pixels high.',
            ),
          ),
        }),
      ),
    ]),
    v.description('The invoicer business information that appears on the invoice.'),
  ),
  v.metadata({ ref: 'invoicer_info' }),
)

export type InvoicerInfo = v.InferOutput<typeof InvoicerInfoSchema>

export const RecipientInfoListSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(RecipientInfoSchema), v.minLength(0), v.maxLength(100)),
    v.description(
      'The billing and shipping information. Includes name, email, address, phone and language.',
    ),
  ),
  v.metadata({ ref: 'recipient_info_list' }),
)

export type RecipientInfoList = v.InferOutput<typeof RecipientInfoListSchema>

export const ItemListSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(ItemSchema), v.minLength(0), v.maxLength(100)),
    v.description('An array of invoice line item information.'),
  ),
  v.metadata({ ref: 'item_list' }),
)

export type ItemList = v.InferOutput<typeof ItemListSchema>

export const PaymentTypeSchema = v.pipe(
  v.pipe(
    v.picklist(['PAYPAL', 'EXTERNAL']),
    v.description(
      'The payment type. Can be PayPal or an external payment. Includes cash or a check.',
    ),
  ),
  v.metadata({ ref: 'payment_type' }),
)

export type PaymentType = v.InferOutput<typeof PaymentTypeSchema>

export const PaymentMethodSchema = v.pipe(
  v.pipe(
    v.picklist([
      'BANK_TRANSFER',
      'CASH',
      'CHECK',
      'CREDIT_CARD',
      'DEBIT_CARD',
      'PAYPAL',
      'WIRE_TRANSFER',
      'OTHER',
    ]),
    v.description('The payment mode or method through which the invoicer can accept the payments.'),
  ),
  v.metadata({ ref: 'payment_method' }),
)

export type PaymentMethod = v.InferOutput<typeof PaymentMethodSchema>

export const PaymentDetailSchema = v.pipe(
  v.pipe(
    v.object({
      type: v.optional(
        v.pipe(
          PaymentTypeSchema,
          v.description(
            'The payment type in an invoicing flow which can be PayPal or an external cash or check payment.',
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      payment_id: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(22)),
          v.description(
            'The ID for a PayPal payment transaction. Required for the `PAYPAL` payment type.',
          ),
        ),
      ),
      payment_date: v.optional(
        v.pipe(
          DateNoTimeSchema,
          v.description(
            'The date when the invoice was paid, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). For example, *yyyy*-*MM*-*dd* *z*.',
          ),
        ),
      ),
      method: v.pipe(
        PaymentMethodSchema,
        v.description(
          'The payment mode or method through which the invoicer can accept the payment.',
        ),
      ),
      note: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(2000)),
          v.description('A note associated with an external cash or check payment.'),
        ),
      ),
      amount: v.optional(
        v.pipe(
          MoneySchema,
          v.description(
            'The payment amount to record against the invoice. If you omit this parameter, the total invoice amount is marked as paid. This amount cannot exceed the amount due.',
          ),
        ),
      ),
      shipping_info: v.optional(
        v.pipe(
          ContactNameAddressSchema,
          v.description(
            "The recipient's shipping information. Includes the user's contact information, which includes name and address.",
          ),
        ),
      ),
    }),
    v.description(
      'The payment details of the invoice. Includes payment type, method, date, discount, and transaction type.',
    ),
  ),
  v.metadata({ ref: 'payment_detail' }),
)

export type PaymentDetail = v.InferOutput<typeof PaymentDetailSchema>

export const PaymentDetailListSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(PaymentDetailSchema), v.minLength(0), v.maxLength(100)),
    v.description(
      'An array of payment details for the invoice. The payment details of the invoice like payment type, method, date, discount and transaction type.',
    ),
    v.metadata({ readOnly: true }),
  ),
  v.metadata({ ref: 'payment_detail_list' }),
)

export type PaymentDetailList = v.InferOutput<typeof PaymentDetailListSchema>

export const PaymentsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        paid_amount: v.pipe(
          MoneySchema,
          v.description('The aggregated payment amounts against this invoice.'),
          v.metadata({ readOnly: true }),
        ),
        transactions: PaymentDetailListSchema,
      }),
    ),
    v.description('An array of payments registered against the invoice.'),
  ),
  v.metadata({ ref: 'payments' }),
)

export type Payments = v.InferOutput<typeof PaymentsSchema>

export const RefundDetailSchema = v.pipe(
  v.pipe(
    v.object({
      type: v.optional(
        v.pipe(
          PaymentTypeSchema,
          v.description(
            'The PayPal refund type. Indicates whether the refund was paid through PayPal or externally in the invoicing flow. The record refund method supports the `EXTERNAL` refund type. The `PAYPAL` refund type is supported for backward compatibility.',
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      refund_id: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(22)),
          v.description(
            'The ID for a PayPal payment transaction. Required for the `PAYPAL` payment type.',
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      refund_date: v.optional(
        v.pipe(
          DateNoTimeSchema,
          v.description(
            'The date when the invoice was refunded, in [Internet date format](https://tools.ietf.org/html/rfc3339#section-5.6). For example, `2014-02-27`.',
          ),
        ),
      ),
      amount: v.optional(
        v.pipe(
          MoneySchema,
          v.description(
            'The amount to record as refunded. If you omit the amount, the total invoice paid amount is recorded as refunded.',
          ),
        ),
      ),
      method: v.pipe(
        PaymentMethodSchema,
        v.description(
          'The payment mode or method through which the invoicer can accept the payments.',
        ),
      ),
    }),
    v.description(
      'The refund details of the invoice. Includes the refund type, date, amount, and method.',
    ),
  ),
  v.metadata({ ref: 'refund_detail' }),
)

export type RefundDetail = v.InferOutput<typeof RefundDetailSchema>

export const RefundDetailListSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(RefundDetailSchema), v.minLength(0), v.maxLength(100)),
    v.description(
      'An array of refund details for the invoice. Includes the refund type, date, amount, and method.',
    ),
    v.metadata({ readOnly: true }),
  ),
  v.metadata({ ref: 'refund_detail_list' }),
)

export type RefundDetailList = v.InferOutput<typeof RefundDetailListSchema>

export const RefundsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        refund_amount: v.pipe(
          MoneySchema,
          v.description('The aggregated refund amounts.'),
          v.metadata({ readOnly: true }),
        ),
        transactions: RefundDetailListSchema,
      }),
    ),
    v.description(
      'The invoicing refund details. Includes the refund type, date, amount, and method.',
    ),
  ),
  v.metadata({ ref: 'refunds' }),
)

export type Refunds = v.InferOutput<typeof RefundsSchema>

export const LinkDescriptionSchema = v.pipe(
  v.pipe(
    v.object({
      href: v.pipe(
        v.string(),
        v.description(
          'The complete target URL. To make the related call, combine the method with this [URI Template-formatted](https://tools.ietf.org/html/rfc6570) link. For pre-processing, include the `$`, `(`, and `)` characters. The `href` is the key HATEOAS component that links a completed call with a subsequent call.',
        ),
      ),
      rel: v.pipe(
        v.string(),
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
    }),
    v.description(
      'The request-related [HATEOAS link](/api/rest/responses/#hateoas-links) information.',
    ),
  ),
  v.metadata({ ref: 'link_description' }),
)

export type LinkDescription = v.InferOutput<typeof LinkDescriptionSchema>

export const LinkDescriptionListSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(LinkDescriptionSchema), v.minLength(0), v.maxLength(2147483647)),
    v.description(
      'An array of request-related [HATEOAS links](/docs/api/reference/api-responses/#hateoas-links).',
    ),
    v.metadata({ readOnly: true }),
  ),
  v.metadata({ ref: 'link_description_list' }),
)

export type LinkDescriptionList = v.InferOutput<typeof LinkDescriptionListSchema>

export const InvoiceSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[\s\S]*$/), v.minCodePoints(0), v.maxCodePoints(30)),
          v.description('The ID of the invoice.'),
          v.metadata({ readOnly: true }),
        ),
      ),
      parent_id: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[\s\S]*$/), v.minCodePoints(0), v.maxCodePoints(30)),
          v.description(
            'The parent ID to an invoice that defines the group invoice to which the invoice is related.',
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      status: v.optional(v.pipe(InvoiceStatusSchema, v.metadata({ readOnly: true }))),
      detail: v.pipe(
        InvoiceDetailSchema,
        v.description(
          'The details of the invoice. Includes the invoice number, date, payment terms, and audit metadata.',
        ),
      ),
      invoicer: v.optional(
        v.pipe(
          InvoicerInfoSchema,
          v.description(
            'The invoicer information. Includes the business name, email, address, phone, fax, tax ID, additional notes, and logo URL.',
          ),
        ),
      ),
      primary_recipients: v.optional(RecipientInfoListSchema),
      additional_recipients: v.optional(EmailAddressListSchema),
      items: v.optional(ItemListSchema),
      configuration: v.optional(
        v.pipe(
          ConfigurationSchema,
          v.description(
            'The invoice configuration details. Includes partial payment, tip, and tax calculated after discount.',
          ),
        ),
      ),
      amount: v.optional(
        v.pipe(
          AmountSummaryDetailSchema,
          v.description(
            'The invoice amount summary of item total, discount, tax total and shipping..',
          ),
        ),
      ),
      due_amount: v.optional(
        v.pipe(
          MoneySchema,
          v.description('The due amount, which is the balance amount outstanding after payments.'),
          v.metadata({ readOnly: true }),
        ),
      ),
      gratuity: v.optional(
        v.pipe(
          MoneySchema,
          v.description('The amount paid by the payer as gratuity to the invoicer.'),
          v.metadata({ readOnly: true }),
        ),
      ),
      payments: v.optional(
        v.pipe(PaymentsSchema, v.description('List of payments registered against the invoice..')),
      ),
      refunds: v.optional(
        v.pipe(
          RefundsSchema,
          v.description(
            'List of refunds against this invoice. The invoicing refund details includes refund type, date, amount, and method.',
          ),
        ),
      ),
      links: v.optional(LinkDescriptionListSchema),
    }),
    v.description(
      'The invoice details which includes all information of the invoice like items, billing information.',
    ),
  ),
  v.metadata({ ref: 'invoice' }),
)

export type Invoice = v.InferOutput<typeof InvoiceSchema>

export const InvoiceConnectionDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(
          v.pipe(v.string(), v.regex(/^[A-Za-z0-9\-]+$/), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description('The ID of the invoice. This property supports Unicode.'),
        ),
        connection_status: ConnectionsListSchema,
      }),
    ),
    v.description('Returns invoice connection status with timestamp per invoice.'),
  ),
  v.metadata({ ref: 'invoice_connection_details' }),
)

export type InvoiceConnectionDetails = v.InferOutput<typeof InvoiceConnectionDetailsSchema>

export const InvoiceListSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(InvoiceSchema), v.minLength(0), v.maxLength(100)),
    v.description('The list of invoices that match the search criteria.'),
    v.metadata({ readOnly: true }),
  ),
  v.metadata({ ref: 'invoice_list' }),
)

export type InvoiceList = v.InferOutput<typeof InvoiceListSchema>

export const InvoiceNumberSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        invoice_number: v.pipe(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(1), v.maxCodePoints(25)),
          v.description(
            'The invoice number. If you omit this value, the default is the auto-incremented number from the last number.',
          ),
          v.metadata({ readOnly: true }),
        ),
        invoice_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(INV2-)[A-Z0-9\-]{19}$/),
            v.minCodePoints(1),
            v.maxCodePoints(24),
          ),
          v.description('Resource Id.'),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description('The invoice number.'),
  ),
  v.metadata({ ref: 'invoice_number' }),
)

export type InvoiceNumber = v.InferOutput<typeof InvoiceNumberSchema>

export const InvoiceStatusListSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(InvoiceStatusSchema), v.minLength(0), v.maxLength(5)),
    v.description('An array of status values.'),
  ),
  v.metadata({ ref: 'invoice_status_list' }),
)

export type InvoiceStatusList = v.InferOutput<typeof InvoiceStatusListSchema>

export const InvoicesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        total_pages: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
          v.description(
            'The total number of pages that are available for the search criteria. <blockquote><strong>Note:</strong> Clients MUST NOT assume that the value of total_pages is constant. The value MAY change from one request to the next</blockquote>',
          ),
          v.metadata({ readOnly: true }),
        ),
        total_items: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
          v.description(
            'The total number of invoices that match the search criteria.<blockquote><strong>Note:</strong> Clients MUST NOT assume that the value of <code>total_items</code> is constant. The value MAY change from one request to the next.</blockquote>',
          ),
          v.metadata({ readOnly: true }),
        ),
        items: InvoiceListSchema,
        links: LinkDescriptionListSchema,
      }),
    ),
    v.description(
      'An array of merchant invoices. Includes the total invoices count and [HATEOAS links](/docs/api/reference/api-responses/#hateoas-links) for navigation.',
    ),
  ),
  v.metadata({ ref: 'invoices' }),
)

export type Invoices = v.InferOutput<typeof InvoicesSchema>

export const InvoicesCancel400Schema = v.pipe(
  v.partial(
    v.object({
      details: v.array(
        v.union([
          v.partial(
            v.object({
              issue: v.literal('INVALID_STRING_MAX_LENGTH'),
              description: v.literal(
                'Field value exceeded the maximum allowed number of characters.',
              ),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_ARRAY_MAX_ITEMS'),
              description: v.literal(
                'Only maximum of 100 email address is supported in additional recipients.',
              ),
            }),
          ),
        ]),
      ),
    }),
  ),
  v.metadata({ ref: 'invoices.cancel-400' }),
)

export type InvoicesCancel400 = v.InferOutput<typeof InvoicesCancel400Schema>

export const InvoicesCancel422Schema = v.pipe(
  v.partial(
    v.object({
      details: v.array(
        v.union([
          v.partial(
            v.object({
              issue: v.literal('CANNOT_CANCEL_DRAFT_INVOICE'),
              description: v.literal('Draft invoice cannot be canceled.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('CANNOT_CANCEL_PAID_INVOICE'),
              description: v.literal('Cannot cancel a paid or partially paid invoice.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('CANNOT_CANCEL_REFUNDED_INVOICE'),
              description: v.literal('Cannot cancel a refunded or partially refunded invoice.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('CANNOT_CANCEL_SCHEDULED_INVOICE'),
              description: v.literal('Cannot cancel a scheduled invoice.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVOICE_CANCELED_ALREADY'),
              description: v.literal('Invoice is already cancelled.'),
            }),
          ),
        ]),
      ),
    }),
  ),
  v.metadata({ ref: 'invoices.cancel-422' }),
)

export type InvoicesCancel422 = v.InferOutput<typeof InvoicesCancel422Schema>

export const InvoicesCreate400Schema = v.pipe(
  v.partial(
    v.object({
      details: v.array(
        v.union([
          v.partial(
            v.object({
              issue: v.literal('INVALID_STRING_MAX_LENGTH'),
              description: v.literal('Address line2 length should be less than 300 characters.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_STRING_LENGTH'),
              description: v.literal('National Number length should be between 1 and 14.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_STRING_MAX_LENGTH'),
              description: v.literal('Address line1 length should be less than 300 characters.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_PARAMETER_SYNTAX'),
              description: v.literal('Country code is invalid.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_STRING_MAX_LENGTH'),
              description: v.literal('Custom label length should be less than 50 characters.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_STRING_MAX_LENGTH'),
              description: v.literal('Given name length should be less than 140 characters.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_STRING_LENGTH'),
              description: v.literal('Language is invalid.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_STRING_MAX_LENGTH'),
              description: v.literal('Admin area1 length should be less than 300 characters.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_STRING_LENGTH'),
              description: v.literal('Item quantity length should be 1 and 14.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_STRING_MAX_LENGTH'),
              description: v.literal('Surname length should be less than 140 characters.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_STRING_LENGTH'),
              description: v.literal(
                'Attachment reference url length should be between 1 and 2000.',
              ),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_STRING_LENGTH'),
              description: v.literal('Country code length should be 2 characters.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_STRING_LENGTH'),
              description: v.literal('Currency code length should be 3 characters.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_STRING_MAX_LENGTH'),
              description: v.literal('Business name length should be less than 300 characters.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_STRING_MAX_LENGTH'),
              description: v.literal(
                'Minimum due amount length should be less than 32 characters.',
              ),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_STRING_LENGTH'),
              description: v.literal('Attachment id length should be between 1 and 255.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_STRING_MAX_LENGTH'),
              description: v.literal('Admin area2 length should be less than 300 characters.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_STRING_MAX_LENGTH'),
              description: v.literal('Tax name length should be less than 100.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_STRING_MAX_LENGTH'),
              description: v.literal('Website url length should be less than 2048 characters.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_STRING_MAX_LENGTH'),
              description: v.literal('Postal code length should be less than 60 characters.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_PARAMETER_SYNTAX'),
              description: v.literal('National Number is not valid.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_STRING_MAX_LENGTH'),
              description: v.literal('Memo length should be less than 4000 characters.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_STRING_MAX_LENGTH'),
              description: v.literal('Item name length should be less than 200 characters.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_STRING_LENGTH'),
              description: v.literal('country code length should be between 1 and 3.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_STRING_MAX_LENGTH'),
              description: v.literal('Template Id length should be less than 22 characters.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_STRING_MAX_LENGTH'),
              description: v.literal('Logo url length should be less than 4000 characters.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_STRING_MAX_LENGTH'),
              description: v.literal('Invoice note length should be less than 4000 characters.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_STRING_MAX_LENGTH'),
              description: v.literal('Reference field length should be less than 120 characters.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_PARAMETER_SYNTAX'),
              description: v.literal('Due date is invalid.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_STRING_MAX_LENGTH'),
              description: v.literal(
                'Terms and Conditions length should be less than 4000 characters.',
              ),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_STRING_LENGTH'),
              description: v.literal('Email address length should be between 3 and 254.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_STRING_MAX_LENGTH'),
              description: v.literal('Additional data length should be less than 4000.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_STRING_MAX_LENGTH'),
              description: v.literal(
                'Additional information value length should be less than 40 characters.',
              ),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_STRING_MAX_LENGTH'),
              description: v.literal('Tax id length should be less than 100 characters.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_PARAMETER_SYNTAX'),
              description: v.literal('Invoice date is invalid.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_STRING_LENGTH'),
              description: v.literal('Invoice date is invalid.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_STRING_MAX_LENGTH'),
              description: v.literal('Invoice number length should be less than 25 characters.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_PARAMETER_SYNTAX'),
              description: v.literal('Item Date is invalid.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_STRING_MAX_LENGTH'),
              description: v.literal(
                'Item description length should be less than 1000 characters.',
              ),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_STRING_MAX_LENGTH'),
              description: v.literal(
                'Shipping Tax name length should be less than 100 characters.',
              ),
            }),
          ),
        ]),
      ),
    }),
  ),
  v.metadata({ ref: 'invoices.create-400' }),
)

export type InvoicesCreate400 = v.InferOutput<typeof InvoicesCreate400Schema>

export const InvoicesGenerateQrCode400Schema = v.pipe(
  v.partial(
    v.object({
      details: v.array(
        v.union([
          v.partial(
            v.object({
              issue: v.literal('INVALID_INTEGER_MAX_VALUE'),
              description: v.literal('Value exceeds max value.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_INTEGER_MIN_VALUE'),
              description: v.literal('Value less than minimum value.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_PARAMETER_SYNTAX'),
              description: v.literal('Value of the field does not conform to the expected format.'),
            }),
          ),
        ]),
      ),
    }),
  ),
  v.metadata({ ref: 'invoices.generate-qr-code-400' }),
)

export type InvoicesGenerateQrCode400 = v.InferOutput<typeof InvoicesGenerateQrCode400Schema>

export const InvoicesPayments400Schema = v.pipe(
  v.partial(
    v.object({
      details: v.array(
        v.union([
          v.partial(
            v.object({
              issue: v.literal('MISSING_REQUIRED_PARAMETER'),
              description: v.literal(
                'Payment method is missing. Please provide a valid payment method.',
              ),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_PAYMENT_METHOD'),
              description: v.literal('The value provided is not an acceptable method of payment.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('NOT_SUPPORTED'),
              description: v.literal('Currency code is not supported.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_STRING_LENGTH'),
              description: v.literal('Currency code length should be 3 characters.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('MISSING_REQUIRED_PARAMETER'),
              description: v.literal('Amount value is missing. Please provide a valid amount.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_STRING_MAX_LENGTH'),
              description: v.literal(
                'Amount value cannot be greater than the maximum limit of 32 characters length.',
              ),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_PARAMETER_SYNTAX'),
              description: v.literal('Amount value is invalid. Should be a numeric value.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('VALUE_CANNOT_BE_ZERO'),
              description: v.literal(
                'Payment amount cannot be zero. Please provide a valid amount.',
              ),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_DECIMAL_VALUE'),
              description: v.literal(
                'Payment amount value is invalid. Can have non-negative value with maximum 7 digits and upto 2 fractions.',
              ),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_INTEGER_VALUE'),
              description: v.literal(
                'Payment amount value is invalid. Can have non-negative value with maximum 6 digits.',
              ),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_PARAMETER_SYNTAX'),
              description: v.literal('Date should be of format yyyy-mm-dd.'),
            }),
          ),
        ]),
      ),
    }),
  ),
  v.metadata({ ref: 'invoices.payments-400' }),
)

export type InvoicesPayments400 = v.InferOutput<typeof InvoicesPayments400Schema>

export const InvoicesPayments422Schema = v.pipe(
  v.partial(
    v.object({
      details: v.array(
        v.union([
          v.partial(
            v.object({
              issue: v.literal('PAYMENT_AMOUNT_GREATER_THAN_AMOUNT_DUE'),
              description: v.literal('Payment amount is greater than the amount due.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_INVOICE_TYPE'),
              description: v.literal('The invoice type is not valid for paying an invoice.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('CANNOT_PROCESS_PAYMENTS'),
              description: v.literal('Current invoice state does not support payment processing.'),
            }),
          ),
        ]),
      ),
    }),
  ),
  v.metadata({ ref: 'invoices.payments-422' }),
)

export type InvoicesPayments422 = v.InferOutput<typeof InvoicesPayments422Schema>

export const InvoicesPaymentsDelete422Schema = v.pipe(
  v.partial(
    v.object({
      details: v.array(
        v.union([
          v.partial(
            v.object({
              issue: v.literal('CANNOT_DELETE_EXTERNAL_PAYMENT'),
              description: v.literal(
                'The external payment cannot be deleted as the recorded refund cannot exceed the recored payment for an invoice.',
              ),
            }),
          ),
        ]),
      ),
    }),
  ),
  v.metadata({ ref: 'invoices.payments-delete-422' }),
)

export type InvoicesPaymentsDelete422 = v.InferOutput<typeof InvoicesPaymentsDelete422Schema>

export const InvoicesRefunds400Schema = v.pipe(
  v.partial(
    v.object({
      details: v.array(
        v.union([
          v.partial(
            v.object({
              issue: v.literal('MISSING_REQUIRED_PARAMETER'),
              description: v.literal(
                'Payment method is missing. Please provide a valid payment method.',
              ),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_REFUND_METHOD'),
              description: v.literal('The value provided is not an acceptable method of refund.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_PARAMETER_SYNTAX'),
              description: v.literal('The value provided is not an acceptable method of refund.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_STRING_LENGTH'),
              description: v.literal('Currency code length should be 3 characters.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('NOT_SUPPORTED'),
              description: v.literal(
                'Currency code is not supported. Please provide a valid currency code.',
              ),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('MISSING_REQUIRED_PARAMETER'),
              description: v.literal('Amount value is missing. Please provide a valid amount.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_PARAMETER_SYNTAX'),
              description: v.literal('Amount value is invalid. Should be a numeric value.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_STRING_MAX_LENGTH'),
              description: v.literal(
                'Amount value cannot be greater than the maximum limit of 32 characters length.',
              ),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('VALUE_CANNOT_BE_ZERO'),
              description: v.literal('Refund amount cannot be zero.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_INTEGER_VALUE'),
              description: v.literal(
                'Refund amount value is invalid. Can have non-negative value with maximum 6 digits.',
              ),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_DECIMAL_VALUE'),
              description: v.literal(
                'Refund amount value is invalid. Can have non-negative value with maximum 7 digits and upto 2 fractions.',
              ),
            }),
          ),
        ]),
      ),
    }),
  ),
  v.metadata({ ref: 'invoices.refunds-400' }),
)

export type InvoicesRefunds400 = v.InferOutput<typeof InvoicesRefunds400Schema>

export const InvoicesRefunds422Schema = v.pipe(
  v.partial(
    v.object({
      details: v.array(
        v.union([
          v.partial(
            v.object({
              issue: v.literal('INVALID_REFUND_AMOUNT'),
              description: v.literal('Recorded refunds cannot exceed recorded payments.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('CANNOT_PROCESS_REFUNDS'),
              description: v.literal('Current invoice state does not support refunds.'),
            }),
          ),
        ]),
      ),
    }),
  ),
  v.metadata({ ref: 'invoices.refunds-422' }),
)

export type InvoicesRefunds422 = v.InferOutput<typeof InvoicesRefunds422Schema>

export const InvoicesRemind400Schema = v.pipe(
  v.partial(
    v.object({
      details: v.array(
        v.union([
          v.partial(
            v.object({
              issue: v.literal('INVALID_STRING_MAX_LENGTH'),
              description: v.literal('the value of a field is too long.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_ARRAY_MAX_ITEMS'),
              description: v.literal(
                'Only maximum of 100 email address is supported in additional recipients.',
              ),
            }),
          ),
        ]),
      ),
    }),
  ),
  v.metadata({ ref: 'invoices.remind-400' }),
)

export type InvoicesRemind400 = v.InferOutput<typeof InvoicesRemind400Schema>

export const InvoicesRemind422Schema = v.pipe(
  v.partial(
    v.object({
      details: v.array(
        v.union([
          v.partial(
            v.object({
              issue: v.literal('CANNOT_REMIND_INVOICE'),
              description: v.literal(
                'You cannot remind an invoice which is in DRAFT status. Only UNPAID, SENT and PARTIALLY_PAID invoices can be reminded.',
              ),
            }),
          ),
        ]),
      ),
    }),
  ),
  v.metadata({ ref: 'invoices.remind-422' }),
)

export type InvoicesRemind422 = v.InferOutput<typeof InvoicesRemind422Schema>

export const InvoicesSearchInvoices400Schema = v.pipe(
  v.partial(
    v.object({
      details: v.array(
        v.union([
          v.partial(
            v.object({
              issue: v.literal('INVALID_INTEGER_MAX_VALUE'),
              description: v.literal('Value exceeds max value.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_INTEGER_MIN_VALUE'),
              description: v.literal('Value less than minimum value.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_STRING_MAX_LENGTH'),
              description: v.literal('the value of a field is too long.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_ARRAY_MAX_ITEMS'),
              description: v.literal('the number of items in an array parameter is too large.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_STRING_LENGTH'),
              description: v.literal('the value of a field is either too short or too long.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_STRING_MAX_LENGTH'),
              description: v.literal('the value of a field is too long.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_PARAMETER_SYNTAX'),
              description: v.literal(
                'the value of a field does not conform to the expected format.',
              ),
            }),
          ),
        ]),
      ),
    }),
  ),
  v.metadata({ ref: 'invoices.search-invoices-400' }),
)

export type InvoicesSearchInvoices400 = v.InferOutput<typeof InvoicesSearchInvoices400Schema>

export const InvoicesUpdate400Schema = v.pipe(
  v.partial(
    v.object({
      details: v.array(
        v.union([
          v.partial(
            v.object({
              issue: v.literal('INVALID_STRING_MAX_LENGTH'),
              description: v.literal('Address line2 length should be less than 300 characters.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_STRING_LENGTH'),
              description: v.literal('National Number length should be between 1 and 14.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_STRING_MAX_LENGTH'),
              description: v.literal('Address line1 length should be less than 300 characters.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_PARAMETER_SYNTAX'),
              description: v.literal('Country code is invalid.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_STRING_MAX_LENGTH'),
              description: v.literal('Custom label length should be less than 50 characters.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_STRING_MAX_LENGTH'),
              description: v.literal('Given name length should be less than 140 characters.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_STRING_LENGTH'),
              description: v.literal('Language is invalid.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_STRING_MAX_LENGTH'),
              description: v.literal('Admin area1 length should be less than 300 characters.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_STRING_LENGTH'),
              description: v.literal('Item quantity length should be 1 and 14.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_STRING_MAX_LENGTH'),
              description: v.literal('Surname length should be less than 140 characters.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_STRING_LENGTH'),
              description: v.literal(
                'Attachment reference url length should be between 1 and 2000.',
              ),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_STRING_LENGTH'),
              description: v.literal('Country code length should be 2 characters.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_STRING_LENGTH'),
              description: v.literal('Currency code length should be 3 characters.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_STRING_MAX_LENGTH'),
              description: v.literal('Business name length should be less than 300 characters.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_STRING_MAX_LENGTH'),
              description: v.literal(
                'Minimum due amount length should be less than 32 characters.',
              ),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_STRING_LENGTH'),
              description: v.literal('Attachment id length should be between 1 and 255.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_STRING_MAX_LENGTH'),
              description: v.literal('Admin area2 length should be less than 300 characters.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_STRING_MAX_LENGTH'),
              description: v.literal('Tax name length should be less than 100.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_STRING_MAX_LENGTH'),
              description: v.literal('Website url length should be less than 2048 characters.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_STRING_MAX_LENGTH'),
              description: v.literal('Postal code length should be less than 60 characters.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_PARAMETER_SYNTAX'),
              description: v.literal('National Number is not valid.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_STRING_MAX_LENGTH'),
              description: v.literal('Memo length should be less than 4000 characters.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_STRING_MAX_LENGTH'),
              description: v.literal('Item name length should be less than 200 characters.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_STRING_LENGTH'),
              description: v.literal('country code length should be between 1 and 3.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_STRING_MAX_LENGTH'),
              description: v.literal('Template Id length should be less than 22 characters.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_STRING_MAX_LENGTH'),
              description: v.literal('Logo url length should be less than 4000 characters.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_STRING_MAX_LENGTH'),
              description: v.literal('Invoice note length should be less than 4000 characters.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_STRING_MAX_LENGTH'),
              description: v.literal('Reference field length should be less than 120 characters.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_PARAMETER_SYNTAX'),
              description: v.literal('Due date is invalid.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_STRING_MAX_LENGTH'),
              description: v.literal(
                'Terms and Conditions length should be less than 4000 characters.',
              ),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_STRING_LENGTH'),
              description: v.literal('Email address length should be between 3 and 254.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_STRING_MAX_LENGTH'),
              description: v.literal('Additional data length should be less than 4000.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_STRING_MAX_LENGTH'),
              description: v.literal(
                'Additional information value length should be less than 40 characters.',
              ),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_STRING_MAX_LENGTH'),
              description: v.literal('Tax id length should be less than 100 characters.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_PARAMETER_SYNTAX'),
              description: v.literal('Invoice date is invalid.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_STRING_LENGTH'),
              description: v.literal('Invoice date is invalid.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_STRING_MAX_LENGTH'),
              description: v.literal('Invoice number length should be less than 25 characters.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_PARAMETER_SYNTAX'),
              description: v.literal('Item Date is invalid.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_STRING_MAX_LENGTH'),
              description: v.literal(
                'Item description length should be less than 1000 characters.',
              ),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_STRING_MAX_LENGTH'),
              description: v.literal(
                'Shipping Tax name length should be less than 100 characters.',
              ),
            }),
          ),
        ]),
      ),
    }),
  ),
  v.metadata({ ref: 'invoices.update-400' }),
)

export type InvoicesUpdate400 = v.InferOutput<typeof InvoicesUpdate400Schema>

export const InvoicesUpdate422Schema = v.pipe(
  v.partial(
    v.object({
      details: v.array(
        v.union([
          v.partial(
            v.object({
              issue: v.literal('USER_NOT_FOUND'),
              description: v.literal('User is not associated with paypal based on invoicer email.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('AUTH_FLOW_REQUIRED'),
              description: v.literal('User is required to pass auth challenge'),
            }),
          ),
        ]),
      ),
    }),
  ),
  v.metadata({ ref: 'invoices.update-422' }),
)

export type InvoicesUpdate422 = v.InferOutput<typeof InvoicesUpdate422Schema>

export const NotificationSchema = v.pipe(
  v.pipe(
    v.object({
      subject: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(4000)),
          v.description(
            'The subject of the email that is sent as a notification to the recipient.<blockquote><strong>Note:</strong> User-provided values for this field will not be honored and the subject will always be defaulted to a system-defined value.</blockquote>',
          ),
        ),
      ),
      note: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(4000)),
          v.description(
            'A note to the payer.<blockquote><strong>Note:</strong> User-provided values for this field will not be honored and the note will always be defaulted to a system-defined value.</blockquote>',
          ),
        ),
      ),
      send_to_invoicer: v.pipe(
        v.optional(v.boolean(), false),
        v.description('Indicates whether to send a copy of the email to the merchant.'),
      ),
      send_to_recipient: v.pipe(
        v.optional(v.boolean(), true),
        v.description('Indicates whether to send a copy of the email to the recipient.'),
      ),
      additional_recipients: v.optional(EmailAddressListSchema),
    }),
    v.description(
      'The email or SMS notification to send to the invoicer or payer on sending an invoice.',
    ),
  ),
  v.metadata({ ref: 'notification' }),
)

export type Notification = v.InferOutput<typeof NotificationSchema>

export const PaymentReferenceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        payment_id: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-9A-Za-z_-]+$/)),
          v.description('The ID for the invoice payment.'),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description('The reference to the payment detail.'),
  ),
  v.metadata({ ref: 'payment_reference' }),
)

export type PaymentReference = v.InferOutput<typeof PaymentReferenceSchema>

export const QrConfigSchema = v.pipe(
  v.pipe(
    v.object({
      width: v.pipe(
        v.optional(v.pipe(v.number(), v.integer(), v.minValue(150), v.maxValue(500)), 500),
        v.description('The width, in pixels, of the QR code image. Value is from `150` to `500`.'),
      ),
      height: v.pipe(
        v.optional(v.pipe(v.number(), v.integer(), v.minValue(150), v.maxValue(500)), 500),
        v.description('The height, in pixels, of the QR code image. Value is from `150` to `500`.'),
      ),
      action: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/(?i)^(pay|details)$/),
            v.minCodePoints(0),
            v.maxCodePoints(7),
          ),
          'pay',
        ),
        v.description(
          'The type of URL for which to generate a QR code. Valid values are `pay` and `details`.',
        ),
      ),
    }),
    v.description('The configuration for a QR code.'),
  ),
  v.metadata({ ref: 'qr_config' }),
)

export type QrConfig = v.InferOutput<typeof QrConfigSchema>

export const RefundReferenceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        refund_id: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-9A-Za-z_-]+$/)),
          v.description('The ID of the refund of an invoice payment.'),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description('The reference to the refund payment detail.'),
  ),
  v.metadata({ ref: 'refund_reference' }),
)

export type RefundReference = v.InferOutput<typeof RefundReferenceSchema>

export const SearchDataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        recipient_email: v.pipe(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(254)),
          v.description('Filters the search by the email address.'),
        ),
        recipient_first_name: v.pipe(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(140)),
          v.description('Filters the search by the recipient first name.'),
        ),
        recipient_last_name: v.pipe(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(140)),
          v.description('Filters the search by the recipient last name.'),
        ),
        recipient_business_name: v.pipe(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(300)),
          v.description('Filters the search by the recipient business name.'),
        ),
        invoice_number: v.pipe(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(25)),
          v.description('Filters the search by the invoice number.'),
        ),
        status: InvoiceStatusListSchema,
        reference: v.pipe(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(120)),
          v.description('The reference data. Includes a Purchase Order (PO) number.'),
        ),
        currency_code: v.pipe(
          CurrencyCodeSchema,
          v.description(
            'The [three-character ISO-4217 currency code](/docs/integration/direct/rest/currency-codes/) that identifies the currency.',
          ),
        ),
        memo: v.pipe(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(500)),
          v.description('A private bookkeeping memo for the user.'),
        ),
        total_amount_range: v.pipe(
          AmountRangeSchema,
          v.description('Filters the search by the total amount.'),
        ),
        invoice_date_range: v.pipe(
          DateRangeSchema,
          v.description(
            'Filters the search by a date range for the invoice, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
          ),
        ),
        due_date_range: v.pipe(
          DateRangeSchema,
          v.description(
            'Filters the search by a due date range for the invoice, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
          ),
        ),
        payment_date_range: DateTimeRangeSchema,
        creation_date_range: v.pipe(
          DateTimeRangeSchema,
          v.description(
            'Filters the search by a creation date range for the invoice, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
          ),
        ),
        archived: v.pipe(
          v.boolean(),
          v.description(
            'Indicates whether to list merchant-archived invoices in the response. Value is:<ul><li><code>true</code>. Response lists only merchant-archived invoices.</li><li><code>false</code>. Response lists only unarchived invoices.</li><li><code>null</code>. Response lists all invoices.</li></ul>',
          ),
        ),
        fields: FieldsListSchema,
      }),
    ),
    v.description('The invoice search parameters.'),
  ),
  v.metadata({ ref: 'search_data' }),
)

export type SearchData = v.InferOutput<typeof SearchDataSchema>

export const TemplateDetailSchema = v.pipe(
  v.pipe(
    v.intersect([
      DetailSchema,
      v.partial(
        v.object({
          payment_term: v.pipe(
            PaymentTermSchema,
            v.description(
              'The payment due date for the invoice. Value is either but not both <code>term_type</code> or <code>due_date</code>.',
            ),
          ),
          metadata: v.pipe(
            TemplateMetadataSchema,
            v.description(
              'The audit metadata. Captures all template actions on create and update.',
            ),
          ),
        }),
      ),
    ]),
    v.description(
      'The template-related details. Includes notes, terms and conditions, memo, and attachments.',
    ),
  ),
  v.metadata({ ref: 'template_detail' }),
)

export type TemplateDetail = v.InferOutput<typeof TemplateDetailSchema>

export const TemplateInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        detail: v.pipe(
          TemplateDetailSchema,
          v.description(
            'The template-related details. Includes notes, terms and conditions, memo, and attachments.',
          ),
        ),
        invoicer: v.pipe(
          InvoicerInfoSchema,
          v.description(
            'The invoicer information. Includes business name, email, address, phone, fax, tax ID, additional notes, and logo URL.',
          ),
        ),
        primary_recipients: DefinitionsRecipientInfoListSchema,
        additional_recipients: EmailAddressListSchema,
        items: DefinitionsItemListSchema,
        configuration: v.pipe(
          TemplateConfigurationSchema,
          v.description(
            'The template configuration details. Includes tax information, tip, and partial payment.',
          ),
        ),
        amount: v.pipe(
          AmountSummaryDetailSchema,
          v.description(
            'The invoice amount summary of the item total, discount, tax total, and shipping.',
          ),
        ),
        due_amount: v.pipe(
          MoneySchema,
          v.description('The amount due for the invoice.'),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description(
      'The template details. Includes invoicer business information, invoice recipients, items, and configuration.',
    ),
  ),
  v.metadata({ ref: 'template_info' }),
)

export type TemplateInfo = v.InferOutput<typeof TemplateInfoSchema>

export const TemplateItemFieldSchema = v.pipe(
  v.pipe(
    v.picklist([
      'ITEMS_QUANTITY',
      'ITEMS_DESCRIPTION',
      'ITEMS_DATE',
      'ITEMS_DISCOUNT',
      'ITEMS_TAX',
    ]),
    v.description('The field names for the invoice line items in the template.'),
  ),
  v.metadata({ ref: 'template_item_field' }),
)

export type TemplateItemField = v.InferOutput<typeof TemplateItemFieldSchema>

export const TemplateDisplayPreferenceSchema = v.pipe(
  v.pipe(
    v.object({
      hidden: v.pipe(
        v.optional(v.boolean(), false),
        v.description('Indicates whether to show or hide this field.'),
      ),
    }),
    v.description('The template display preference.'),
  ),
  v.metadata({ ref: 'template_display_preference' }),
)

export type TemplateDisplayPreference = v.InferOutput<typeof TemplateDisplayPreferenceSchema>

export const TemplateItemSettingSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        field_name: v.pipe(
          TemplateItemFieldSchema,
          v.description(
            'The field name in `template_data` for which to map corresponding display preferences.',
          ),
        ),
        display_preference: v.pipe(
          TemplateDisplayPreferenceSchema,
          v.description('The display preference.'),
        ),
      }),
    ),
    v.description(
      'The template item setting. Sets a template as the default template or edit template.',
    ),
  ),
  v.metadata({ ref: 'template_item_setting' }),
)

export type TemplateItemSetting = v.InferOutput<typeof TemplateItemSettingSchema>

export const TemplateItemSettingListSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(TemplateItemSettingSchema), v.minLength(0), v.maxLength(2147483647)),
    v.description('The template item headers display preference.'),
  ),
  v.metadata({ ref: 'template_item_setting_list' }),
)

export type TemplateItemSettingList = v.InferOutput<typeof TemplateItemSettingListSchema>

export const TemplateSubtotalFieldSchema = v.pipe(
  v.pipe(
    v.picklist(['DISCOUNT', 'SHIPPING', 'CUSTOM']),
    v.description('The field names in the template for discount, shipping, and custom amounts.'),
  ),
  v.metadata({ ref: 'template_subtotal_field' }),
)

export type TemplateSubtotalField = v.InferOutput<typeof TemplateSubtotalFieldSchema>

export const TemplateSubtotalSettingSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        field_name: v.pipe(
          TemplateSubtotalFieldSchema,
          v.description(
            'The field name in `template_data` for which to map corresponding display preferences.',
          ),
        ),
        display_preference: v.pipe(
          TemplateDisplayPreferenceSchema,
          v.description('The display preference.'),
        ),
      }),
    ),
    v.description('The template subtotal setting. Includes the field name and display preference.'),
  ),
  v.metadata({ ref: 'template_subtotal_setting' }),
)

export type TemplateSubtotalSetting = v.InferOutput<typeof TemplateSubtotalSettingSchema>

export const TemplateSubtotalSettingListSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(TemplateSubtotalSettingSchema), v.minLength(0), v.maxLength(2147483647)),
    v.description('The template subtotal headers display preference.'),
  ),
  v.metadata({ ref: 'template_subtotal_setting_list' }),
)

export type TemplateSubtotalSettingList = v.InferOutput<typeof TemplateSubtotalSettingListSchema>

export const TemplateSettingsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        template_item_settings: TemplateItemSettingListSchema,
        template_subtotal_settings: TemplateSubtotalSettingListSchema,
      }),
    ),
    v.description(
      'The template settings. Sets a template as the default template or edit template.',
    ),
  ),
  v.metadata({ ref: 'template_settings' }),
)

export type TemplateSettings = v.InferOutput<typeof TemplateSettingsSchema>

export const TemplateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(30)),
          v.description('The ID of the template.'),
          v.metadata({ readOnly: true }),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(1), v.maxCodePoints(500)),
          v.description(
            'The template name.<blockquote><strong>Note:</strong> The template name must be unique.</blockquote>',
          ),
        ),
        default_template: v.pipe(
          v.boolean(),
          v.description(
            'Indicates whether this template is the default template. A invoicer can have one default template.',
          ),
        ),
        template_info: v.pipe(
          TemplateInfoSchema,
          v.description(
            'The template details. Includes invoicer business information, invoice recipients, items, and configuration.',
          ),
        ),
        settings: v.pipe(
          TemplateSettingsSchema,
          v.description(
            'The template settings. Describes which fields to show or hide when you create an invoice.',
          ),
        ),
        unit_of_measure: v.pipe(
          UnitOfMeasureSchema,
          v.description(
            'The unit of measure for the template. Value is quantity, hours, or amount.',
          ),
        ),
        standard_template: v.pipe(
          v.boolean(),
          v.description(
            'Indicates whether this template is a invoicer-created custom template. The system generates non-custom templates.',
          ),
          v.metadata({ readOnly: true }),
        ),
        links: LinkDescriptionListSchema,
      }),
    ),
    v.description('The template with invoice details to load with all captured fields.'),
  ),
  v.metadata({ ref: 'template' }),
)

export type Template = v.InferOutput<typeof TemplateSchema>

export const TemplateListSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(TemplateSchema), v.minLength(0), v.maxLength(2147483647)),
    v.description(
      'An array of details for each template. If `fields` is `none`, returns only the template name, ID, and default status.',
    ),
  ),
  v.metadata({ ref: 'template_list' }),
)

export type TemplateList = v.InferOutput<typeof TemplateListSchema>

export const TemplatesDefinitionsPhoneDetailListSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(PhoneDetailSchema), v.minLength(0), v.maxLength(2147483647)),
    v.description("An array of phone numbers in the user's PayPal profile."),
  ),
  v.metadata({ ref: 'templates_definitions-phone_detail_list' }),
)

export type TemplatesDefinitionsPhoneDetailList = v.InferOutput<
  typeof TemplatesDefinitionsPhoneDetailListSchema
>

export const TemplatesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        addresses: AddressPortableListSchema,
        emails: v.pipe(
          EmailAddressSchema,
          v.description("An array of emails in the user's PayPal profile."),
          v.metadata({ readOnly: true }),
        ),
        phones: TemplatesDefinitionsPhoneDetailListSchema,
        templates: TemplateListSchema,
        links: LinkDescriptionListSchema,
      }),
    ),
    v.description(
      "An array of merchant-created templates with associated details that include the emails, addresses, and phone numbers from the user's PayPal profile.",
    ),
  ),
  v.metadata({ ref: 'templates' }),
)

export type Templates = v.InferOutput<typeof TemplatesSchema>

export const TemplatesCreate400Schema = v.pipe(
  v.partial(
    v.object({
      details: v.array(
        v.union([
          v.partial(
            v.object({
              issue: v.literal('TEMPLATE_NAME_ALREADY_EXISTS'),
              description: v.literal('Template name already exists.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_STRING_LENGTH'),
              description: v.literal('Template name length should be between 1 and 500.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_STRING_LENGTH'),
              description: v.literal('Currency code length should be 3 characters.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_STRING_LENGTH'),
              description: v.literal('the value of a field is either too short or too long.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_STRING_MAX_LENGTH'),
              description: v.literal('Value of the field is too long.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_PARAMETER_SYNTAX'),
              description: v.literal(
                'the value of a field does not conform to the expected format.',
              ),
            }),
          ),
        ]),
      ),
    }),
  ),
  v.metadata({ ref: 'templates.create-400' }),
)

export type TemplatesCreate400 = v.InferOutput<typeof TemplatesCreate400Schema>

export const TemplatesCreate422Schema = v.pipe(
  v.partial(
    v.object({
      details: v.array(
        v.union([
          v.partial(
            v.object({
              issue: v.literal('CANNOT_CANCEL_DRAFT_INVOICE'),
              description: v.literal('Cannot cancel a draft invoice.'),
            }),
          ),
        ]),
      ),
    }),
  ),
  v.metadata({ ref: 'templates.create-422' }),
)

export type TemplatesCreate422 = v.InferOutput<typeof TemplatesCreate422Schema>

export const TemplatesDelete403Schema = v.pipe(
  v.partial(
    v.object({
      details: v.array(
        v.union([
          v.partial(
            v.object({
              issue: v.literal('PERMISSION_DENIED'),
              description: v.literal(
                'The requested template is not associated with the requested user.',
              ),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('CANNOT_DELETE_GLOBAL_TEMPLATE'),
              description: v.literal('Global templates cannot be deleted.'),
            }),
          ),
        ]),
      ),
    }),
  ),
  v.metadata({ ref: 'templates.delete-403' }),
)

export type TemplatesDelete403 = v.InferOutput<typeof TemplatesDelete403Schema>

export const TemplatesGet403Schema = v.pipe(
  v.partial(
    v.object({
      details: v.array(
        v.union([
          v.partial(
            v.object({
              issue: v.literal('PERMISSION_DENIED'),
              description: v.literal(
                'The requested template is not associated with the requested user.',
              ),
            }),
          ),
        ]),
      ),
    }),
  ),
  v.metadata({ ref: 'templates.get-403' }),
)

export type TemplatesGet403 = v.InferOutput<typeof TemplatesGet403Schema>

export const TemplatesUpdate400Schema = v.pipe(
  v.partial(
    v.object({
      details: v.array(
        v.union([
          v.partial(
            v.object({
              issue: v.literal('TEMPLATE_NAME_ALREADY_EXISTS'),
              description: v.literal('Template name already exists.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_STRING_LENGTH'),
              description: v.literal('Template name length should be between 1 and 500.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_STRING_LENGTH'),
              description: v.literal('Currency code length should be 3 characters.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_STRING_LENGTH'),
              description: v.literal('Value of the field is either too short or too long.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_STRING_MAX_LENGTH'),
              description: v.literal('Value of the field is too long.'),
            }),
          ),
          v.partial(
            v.object({
              issue: v.literal('INVALID_PARAMETER_SYNTAX'),
              description: v.literal('Value of the field does not conform to the expected format.'),
            }),
          ),
        ]),
      ),
    }),
  ),
  v.metadata({ ref: 'templates.update-400' }),
)

export type TemplatesUpdate400 = v.InferOutput<typeof TemplatesUpdate400Schema>

export const PageParamsSchema = resolver(
  v.pipe(
    v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(1000),
      ),
      '1',
    ),
    v.metadata({ default: 1 }),
  ),
)
export const PageSizeParamsSchema = resolver(
  v.pipe(
    v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
      '20',
    ),
    v.metadata({ default: 20 }),
  ),
)
export const TotalRequiredParamsSchema = resolver(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
    'false',
  ),
)
export const FieldsParamsSchema = resolver(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/(?i)^(all|none)$/),
      v.minCodePoints(0),
      v.maxCodePoints(2147483647),
    ),
    'all',
  ),
)
export const InvoiceIdParamsSchema = resolver(
  v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(0), v.maxCodePoints(2147483647)),
)
export const TransactionIdParamsSchema = resolver(
  v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(0), v.maxCodePoints(2147483647)),
)
export const SendToRecipientParamsSchema = resolver(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
    'true',
  ),
)
export const SendToInvoicerParamsSchema = resolver(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
    'true',
  ),
)
export const TemplateIdParamsSchema = resolver(
  v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(0), v.maxCodePoints(2147483647)),
)
export const IdParamsSchema = resolver(
  v.pipe(v.string(), v.regex(/^[0-9]+$/), v.minCodePoints(1), v.maxCodePoints(24)),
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
