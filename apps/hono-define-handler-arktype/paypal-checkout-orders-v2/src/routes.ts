import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const GuidSchema = type('string')
  .and(/^[A-Za-z0-9-{}(),]*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 68 || ctx.mustBe('at most 68 characters'))
  .describe('A Globally Unique Identifier (GUID) value.')

export type Guid = typeof GuidSchema.infer

export const StandardHeaderSchemaSchema = type('string')
  .and(/^.*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 16000 || ctx.mustBe('at most 16000 characters'))
  .describe(
    'Standard headers are generally less restrictive in structure due to historical precedent across browsers, etc. This is a common schema for use in defining most standard headers.',
  )

export type StandardHeaderSchema = typeof StandardHeaderSchemaSchema.infer

export const CheckoutPaymentIntentSchema = type("'CAPTURE' | 'AUTHORIZE'").describe(
  'The intent to either capture payment immediately or authorize a payment for an order after order creation.',
)

export type CheckoutPaymentIntent = typeof CheckoutPaymentIntentSchema.infer

export const EmailSchema = type('string')
  .and(
    /^.*(?:[a-zA-Z0-9!#$%&'*+\/=?^_`{|}~-]+(?:\.[a-zA-Z0-9!#$%&'*+\/=?^_`{|}~-]+)*|(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21\x23-\x5b\x5d-\x7f]|\[\x01-\x09\x0b\x0c\x0e-\x7f])*")@(?:(?:[a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?\.)+[a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?|\[(?:(?:(2(5[0-5]|[0-4][0-9])|1[0-9][0-9]|[1-9]?[0-9]))\.){3}(?:(2(5[0-5]|[0-4][0-9])|1[0-9][0-9]|[1-9]?[0-9])|[a-zA-Z0-9-]*[a-zA-Z0-9]:(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21-\x5a\x53-\x7f]|\[\x01-\x09\x0b\x0c\x0e-\x7f])+)\]).*$/,
  )
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'))
  .describe(
    'The internationalized email address.<blockquote><strong>Note:</strong> Up to 64 characters are allowed before and 255 characters are allowed after the <code>@</code> sign. However, the generally accepted maximum length for an email address is 254 characters. The pattern verifies that an unquoted <code>@</code> sign exists.</blockquote>',
  )

export type Email = typeof EmailSchema.infer

export const AccountIdSchema = type('string')
  .and(/^[2-9A-HJ-NP-Z]{13}$/)
  .narrow((data, ctx) => [...data].length === 13 || ctx.mustBe('exactly 13 characters'))
  .describe('The account identifier for a PayPal account.')

export type AccountId = typeof AccountIdSchema.infer

export const PayerBaseSchema = type({
  'email_address?': type(EmailSchema).and(
    type('unknown').describe('The email address of the payer.'),
  ),
  'payer_id?': type(AccountIdSchema).and(
    type('unknown').describe('The PayPal-assigned ID for the payer.'),
  ),
}).describe(
  'The customer who approves and pays for the order. The customer is also known as the payer.',
)

export type PayerBase = typeof PayerBaseSchema.infer

export const NameSchema = type({
  'prefix?': type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
    .describe("The prefix, or title, to the party's name."),
  'given_name?': type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
    .describe("When the party is a person, the party's given, or first, name."),
  'surname?': type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
    .describe(
      "When the party is a person, the party's surname or family name. Also known as the last name. Required when the party is a person. Use also to store multiple surnames including the matronymic, or mother's, surname.",
    ),
  'middle_name?': type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
    .describe(
      "When the party is a person, the party's middle name. Use also to store multiple middle names including the patronymic, or father's, middle name.",
    ),
  'suffix?': type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
    .describe("The suffix for the party's name."),
  'full_name?': type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
    .describe("When the party is a person, the party's full name."),
}).describe('The name of the party.')

export type Name = typeof NameSchema.infer

export const PhoneTypeSchema = type("'FAX' | 'HOME' | 'MOBILE' | 'OTHER' | 'PAGER'").describe(
  'The phone type.',
)

export type PhoneType = typeof PhoneTypeSchema.infer

export const PhoneNumberWithoutCountryCodeSchema = type({
  national_number: type('string')
    .and(/^[0-9]{1,14}?$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 14 || ctx.mustBe('at most 14 characters'))
    .describe(
      'The national number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). The combined length of the country calling code (CC) and the national number must not be greater than 15 digits. The national number consists of a national destination code (NDC) and subscriber number (SN).',
    ),
}).describe(
  'A structured representation of a phone number conforming to the international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en),requiring only the national_number field.',
)

export type PhoneNumberWithoutCountryCode = typeof PhoneNumberWithoutCountryCodeSchema.infer

export const PhoneWithTypeSchema = type({
  'phone_type?': PhoneTypeSchema,
  phone_number: type(PhoneNumberWithoutCountryCodeSchema).and(
    type('unknown').describe(
      'The phone number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). Supports only the `national_number` property.',
    ),
  ),
}).describe('The phone information.')

export type PhoneWithType = typeof PhoneWithTypeSchema.infer

export const DateNoTimeSchema = type('string')
  .and(/^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])$/)
  .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters'))
  .describe(
    'The stand-alone date, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). To represent special legal values, such as a date of birth, you should use dates with no associated time or time-zone data. Whenever possible, use the standard `date_time` type. This regular expression does not validate all dates. For example, February 31 is valid and nothing is known about leap years.',
  )

export type DateNoTime = typeof DateNoTimeSchema.infer

export const TaxInfoSchema = type({
  tax_id: type('string')
    .and(/^.*([a-zA-Z0-9]).*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 14 || ctx.mustBe('at most 14 characters'))
    .describe("The customer's tax ID value."),
  tax_id_type: type("'BR_CPF' | 'BR_CNPJ'").describe("The customer's tax ID type."),
}).describe(
  'The tax ID of the customer. The customer is also known as the payer. Both `tax_id` and `tax_id_type` are required.',
)

export type TaxInfo = typeof TaxInfoSchema.infer

export const CountryCodeSchema = type('string')
  .and(/^([A-Z]{2}|C2)$/)
  .narrow((data, ctx) => [...data].length === 2 || ctx.mustBe('exactly 2 characters'))
  .describe(
    'The [2-character ISO 3166-1 code](/api/rest/reference/country-codes/) that identifies the country or region.<blockquote><strong>Note:</strong> The country code for Great Britain is <code>GB</code> and not <code>UK</code> as used in the top-level domain names for that country. Use the `C2` country code for China worldwide for comparable uncontrolled price (CUP) method, bank card, and cross-border transactions.</blockquote>',
  )

export type CountryCode = typeof CountryCodeSchema.infer

export const AddressPortableSchema = type({
  'address_line_1?': type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
    .describe(
      'The first line of the address, such as number and street, for example, `173 Drury Lane`. Needed for data entry, and Compliance and Risk checks. This field needs to pass the full address.',
    ),
  'address_line_2?': type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
    .describe('The second line of the address, for example, a suite or apartment number.'),
  'address_line_3?': type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe(
      'The third line of the address, if needed. Examples include a street complement for Brazil, direction text, such as `next to Walmart`, or a landmark in an Indian address.',
    ),
  'admin_area_4?': type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe(
      'The neighborhood, ward, or district. This is smaller than `admin_area_level_3` or `sub_locality`. Value is:<ul><li>The postal sorting code that is used in Guernsey and many French territories, such as French Guiana.</li><li>The fine-grained administrative levels in China.</li></ul>',
    ),
  'admin_area_3?': type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe(
      "The sub-locality, suburb, neighborhood, or district. This is smaller than `admin_area_level_2`. Value is:<ul><li>Brazil. Suburb, *bairro*, or neighborhood.</li><li>India. Sub-locality or district. Street name information isn't always available, but a sub-locality or district can be a very small area.</li></ul>",
    ),
  'admin_area_2?': type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 120 || ctx.mustBe('at most 120 characters'))
    .describe('A city, town, or village. Smaller than `admin_area_level_1`.'),
  'admin_area_1?': type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
    .describe(
      'The highest-level sub-division in a country, which is usually a province, state, or ISO-3166-2 subdivision. This data is formatted for postal delivery, for example, `CA` and not `California`. Value, by country, is:<ul><li>UK. A county.</li><li>US. A state.</li><li>Canada. A province.</li><li>Japan. A prefecture.</li><li>Switzerland. A *kanton*.</li></ul>',
    ),
  'postal_code?': type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters'))
    .describe(
      'The postal code, which is the ZIP code or equivalent. Typically required for countries with a postal code or an equivalent. See [postal code](https://en.wikipedia.org/wiki/Postal_code).',
    ),
  country_code: CountryCodeSchema,
  'address_details?': type({
    'street_number?': type('string')
      .and(/^[\S\s]*$/)
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
      .describe('The street number.'),
    'street_name?': type('string')
      .and(/^[\S\s]*$/)
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
      .describe('The street name. Just `Drury` in `Drury Lane`.'),
    'street_type?': type('string')
      .and(/^[\S\s]*$/)
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
      .describe('The street type. For example, avenue, boulevard, road, or expressway.'),
    'delivery_service?': type('string')
      .and(/^[\S\s]*$/)
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
      .describe('The delivery service. Post office box, bag number, or post office name.'),
    'building_name?': type('string')
      .and(/^[\S\s]*$/)
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
      .describe(
        'A named locations that represents the premise. Usually a building name or number or collection of buildings with a common name or number. For example, <code>Craven House</code>.',
      ),
    'sub_building?': type('string')
      .and(/^[\S\s]*$/)
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
      .describe(
        'The first-order entity below a named building or location that represents the sub-premise. Usually a single building within a collection of buildings with a common name. Can be a flat, story, floor, room, or apartment.',
      ),
  }).describe(
    "The non-portable additional address details include fine-grain address information for Compliance, Risk, and other scenarios. This isn't portable with common third-party and open source applications. This can include data that is redundant with core fields. For example, `address_portable.address_line_1` is usually a combination of `address_details.street_number`, `street_name`, and `street_type`.",
  ),
}).describe(
  'The portable international postal address. Maps to [AddressValidationMetadata](https://github.com/googlei18n/libaddressinput/wiki/AddressValidationMetadata) and HTML 5.1 [Autofilling form controls: the autocomplete attribute](https://www.w3.org/TR/html51/sec-forms.html#autofilling-form-controls-the-autocomplete-attribute).',
)

export type AddressPortable = typeof AddressPortableSchema.infer

export const CountryCode2Schema = type('string')
  .and(/^([A-Z]{2}|C2)$/)
  .narrow((data, ctx) => [...data].length === 2 || ctx.mustBe('exactly 2 characters'))
  .describe(
    'The [two-character ISO 3166-1 code](/api/rest/reference/country-codes/) that identifies the country or region.<blockquote><strong>Note:</strong> The country code for Great Britain is <code>GB</code> and not <code>UK</code> as used in the top-level domain names for that country. Use the `C2` country code for China worldwide for comparable uncontrolled price (CUP) method, bank card, and cross-border transactions.</blockquote>',
  )

export type CountryCode2 = typeof CountryCode2Schema.infer

export const PayerSchema = type(PayerBaseSchema)
  .and(
    type({
      'name?': type(NameSchema).and(
        type('unknown').describe(
          'The name of the payer. Supports only the `given_name` and `surname` properties.',
        ),
      ),
      'phone?': type(PhoneWithTypeSchema).and(
        type('unknown').describe(
          'The phone number of the customer. Available only when you enable the **Contact Telephone Number** option in the <a href="https://www.paypal.com/cgi-bin/customerprofileweb?cmd=_profile-website-payments">**Profile & Settings**</a> for the merchant\'s PayPal account. The `phone.phone_number` supports only `national_number`.',
        ),
      ),
      'birth_date?': type(DateNoTimeSchema).and(
        type('unknown').describe('The birth date of the payer in `YYYY-MM-DD` format.'),
      ),
      'tax_info?': type(TaxInfoSchema).and(
        type('unknown').describe(
          "The tax information of the payer. Required only for Brazilian payer's. Both `tax_id` and `tax_id_type` are required.",
        ),
      ),
      'address?': type(AddressPortableSchema).and(
        type('unknown').describe(
          'The address of the payer. Supports only the `address_line_1`, `address_line_2`, `admin_area_1`, `admin_area_2`, `postal_code`, and `country_code` properties. Also referred to as the billing address of the customer.',
        ),
      ),
    }),
  )
  .describe(
    'The customer who approves and pays for the order. The customer is also known as the payer.',
  )

export type Payer = typeof PayerSchema.infer

export const CurrencyCodeSchema = type('string')
  .and(/^[\S\s]*$/)
  .narrow((data, ctx) => [...data].length === 3 || ctx.mustBe('exactly 3 characters'))
  .describe(
    'The [three-character ISO-4217 currency code](/api/rest/reference/currency-codes/) that identifies the currency.',
  )

export type CurrencyCode = typeof CurrencyCodeSchema.infer

export const MoneySchema = type({
  currency_code: CurrencyCodeSchema,
  value: type('string')
    .and(/^((-?[0-9]+)|(-?([0-9]+)?[.][0-9]+))$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
    .describe(
      'The value, which might be:<ul><li>An integer for currencies like `JPY` that are not typically fractional.</li><li>A decimal fraction for currencies like `TND` that are subdivided into thousandths.</li></ul>For the required number of decimal places for a currency code, see [Currency Codes](/api/rest/reference/currency-codes/).',
    ),
}).describe(
  'The currency and amount for a financial transaction, such as a balance or payment due.',
)

export type Money = typeof MoneySchema.infer

export const DiscountWithBreakdownSchema = type(MoneySchema)
  .and(type({}))
  .describe(
    'The discount amount and currency code. For list of supported currencies and decimal precision, see the PayPal REST APIs <a href="/docs/integration/direct/rest/currency-codes/">Currency Codes</a>.',
  )

export type DiscountWithBreakdown = typeof DiscountWithBreakdownSchema.infer

export const AmountBreakdownSchema = type({
  'item_total?': type(MoneySchema).and(
    type('unknown').describe(
      'The subtotal for all items. Required if the request includes `purchase_units[].items[].unit_amount`. Must equal the sum of `(items[].unit_amount * items[].quantity)` for all items. <code>item_total.value</code> can not be a negative number.',
    ),
  ),
  'shipping?': type(MoneySchema).and(
    type('unknown').describe(
      'The shipping fee for all items within a given `purchase_unit`. <code>shipping.value</code> can not be a negative number.',
    ),
  ),
  'handling?': type(MoneySchema).and(
    type('unknown').describe(
      'The handling fee for all items within a given `purchase_unit`. <code>handling.value</code> can not be a negative number.',
    ),
  ),
  'tax_total?': type(MoneySchema).and(
    type('unknown').describe(
      'The total tax for all items. Required if the request includes `purchase_units.items.tax`. Must equal the sum of `(items[].tax * items[].quantity)` for all items. <code>tax_total.value</code> can not be a negative number.',
    ),
  ),
  'insurance?': type(MoneySchema).and(
    type('unknown').describe(
      'The insurance fee for all items within a given `purchase_unit`. <code>insurance.value</code> can not be a negative number.',
    ),
  ),
  'shipping_discount?': type(MoneySchema).and(
    type('unknown').describe(
      'The shipping discount for all items within a given `purchase_unit`. <code>shipping_discount.value</code> can not be a negative number.',
    ),
  ),
  'discount?': type(DiscountWithBreakdownSchema).and(
    type('unknown').describe(
      'The discount for all items within a given `purchase_unit`. <code>discount.value</code> can not be a negative number.',
    ),
  ),
}).describe(
  'The breakdown of the amount. Breakdown provides details such as total item amount, total tax amount, shipping, handling, insurance, and discounts, if any.',
)

export type AmountBreakdown = typeof AmountBreakdownSchema.infer

export const AmountWithBreakdownSchema = type(MoneySchema)
  .and(type({ 'breakdown?': AmountBreakdownSchema }))
  .describe(
    'The total order amount with an optional breakdown that provides details, such as the total item amount, total tax amount, shipping, handling, insurance, and discounts, if any.<br/>If you specify `amount.breakdown`, the amount equals `item_total` plus `tax_total` plus `shipping` plus `handling` plus `insurance` minus `shipping_discount` minus discount.<br/>The amount must be a positive number. For listed of supported currencies and decimal precision, see the PayPal REST APIs <a href="/docs/integration/direct/rest/currency-codes/">Currency Codes</a>.',
  )

export type AmountWithBreakdown = typeof AmountWithBreakdownSchema.infer

export const PayeeBaseSchema = type({
  'email_address?': type(EmailSchema).and(
    type('unknown').describe('The email address of merchant.'),
  ),
  'merchant_id?': type(AccountIdSchema).and(
    type('unknown').describe('The encrypted PayPal account ID of the merchant.'),
  ),
}).describe(
  'The details for the merchant who receives the funds and fulfills the order. The merchant is also known as the payee.',
)

export type PayeeBase = typeof PayeeBaseSchema.infer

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

export const PayeeSchema = type(PayeeBaseSchema)
  .and(type({}))
  .describe(
    'The merchant who receives the funds and fulfills the order. The merchant is also known as the payee.',
  )

export type Payee = typeof PayeeSchema.infer

export const PlatformFeeSchema = type({
  amount: type(MoneySchema).and(type('unknown').describe('The fee for this transaction.')),
  'payee?': type(PayeeBaseSchema).and(
    type('unknown').describe('The recipient of the fee for this transaction.'),
  ),
}).describe(
  'The platform or partner fee, commission, or brokerage fee that is associated with the transaction. Not a separate or isolated transaction leg from the external perspective. The platform fee is limited in scope and is always associated with the original payment for the purchase unit.',
)

export type PlatformFee = typeof PlatformFeeSchema.infer

export const DisbursementModeSchema = type("'INSTANT' | 'DELAYED'").describe(
  'The funds that are held on behalf of the merchant.',
)

export type DisbursementMode = typeof DisbursementModeSchema.infer

export const PaymentInstructionSchema = type({
  'platform_fees?': type(type(type(PlatformFeeSchema).and('unknown')).array())
    .and(type('0 <= unknown[] <= 1'))
    .describe(
      'An array of various fees, commissions, tips, or donations. This field is only applicable to merchants that been enabled for PayPal Complete Payments Platform for Marketplaces and Platforms capability.',
    ),
  'disbursement_mode?': type(DisbursementModeSchema).and(
    type('unknown').describe(
      'The funds that are held payee by the marketplace/platform. This field is only applicable to merchants that been enabled for PayPal Complete Payments Platform for Marketplaces and Platforms capability.',
    ),
  ),
  'payee_pricing_tier_id?': type('string')
    .and(/^.*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
    .describe(
      "This field is only enabled for selected merchants/partners to use and provides the ability to trigger a specific pricing rate/plan for a payment transaction. The list of eligible 'payee_pricing_tier_id' would be provided to you by your Account Manager. Specifying values other than the one provided to you by your account manager would result in an error.",
    ),
  'payee_receivable_fx_rate_id?': type('string')
    .and(/^.*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 4000 || ctx.mustBe('at most 4000 characters'))
    .describe(
      'FX identifier generated returned by PayPal to be used for payment processing in order to honor FX rate (for eligible integrations) to be used when amount is settled/received into the payee account.',
    ),
}).describe(
  'Any additional payment instructions to be consider during payment processing. This processing instruction is applicable for Capturing an order or Authorizing an Order.',
)

export type PaymentInstruction = typeof PaymentInstructionSchema.infer

export const UniversalProductCodeSchema = type({
  type: type("'UPC-A' | 'UPC-B' | 'UPC-C' | 'UPC-D' | 'UPC-E' | 'UPC-2' | 'UPC-5'").describe(
    'The Universal Product Code type.',
  ),
  code: type('string')
    .and(/^[0-9]{0,17}$/)
    .narrow((data, ctx) => [...data].length >= 6 || ctx.mustBe('at least 6 characters'))
    .narrow((data, ctx) => [...data].length <= 17 || ctx.mustBe('at most 17 characters'))
    .describe('The UPC product code of the item.'),
}).describe('The Universal Product Code of the item.')

export type UniversalProductCode = typeof UniversalProductCodeSchema.infer

export const PricingSchemeSchema = type({
  'price?': type(MoneySchema).and(
    type('unknown').describe('The price the customer will be charged based on the pricing model'),
  ),
  pricing_model: type("'FIXED' | 'VARIABLE' | 'AUTO_RELOAD'").describe(
    'The pricing model for the billing cycle.',
  ),
  'reload_threshold_amount?': type(MoneySchema).and(
    type('unknown').describe(
      'The threshold amount on which the reload charge would be triggered. This will be associated with the account-balance where if the account-balance goes below this amount then customer would incur reload charge.',
    ),
  ),
}).describe('The pricing scheme details.')

export type PricingScheme = typeof PricingSchemeSchema.infer

export const BillingCycleSchema = type({
  tenure_type: type("'REGULAR' | 'TRIAL'").describe(
    'The tenure type of the billing cycle identifies if the billing cycle is a trial(free or discounted) or regular billing cycle.',
  ),
  'pricing_scheme?': type(PricingSchemeSchema).and(
    type('unknown').describe(
      'The active pricing scheme for this billing cycle. A free trial billing cycle does not require a pricing scheme.',
    ),
  ),
  'total_cycles?': type('number.integer >= 0 & number.integer <= 999').describe(
    'The number of times this billing cycle gets executed. Trial billing cycles can only be executed a finite number of times (value between <code>1</code> and <code>999</code> for <code>total_cycles</code>). Regular billing cycles can be executed infinite times (value of <code>0</code> for <code>total_cycles</code>) or a finite number of times (value between <code>1</code> and <code>999</code> for <code>total_cycles</code>).',
  ),
  'sequence?': type('number.integer >= 1 & number.integer <= 3').describe(
    'The order in which this cycle is to run among other billing cycles. For example, a trial billing cycle has a `sequence` of `1` while a regular billing cycle has a `sequence` of `2`, so that trial cycle runs before the regular cycle.',
  ),
  'start_date?': type(DateNoTimeSchema).and(
    type('unknown').describe(
      'The start date for the billing cycle, in YYYY-MM-DD. This field should be not be provided if the billing cycle starts at the time of checkout. When this field is not provided, the billing cycle amount will be included in any data validations confirming that the total provided by the merchant match the sum of individual items due at the time of checkout. Only one billing cycle (with sequence equal to 1) can have a no start date.',
    ),
  ),
}).describe(
  'The billing cycle providing details of the billing frequency, amount, duration and if the billing cycle is a free, discounted or regular billing cycle. The sequence of the billing cycle will be in the following order - free trial billing cycle(s), discounted trial billing cycle(s), regular billing cycle(s).',
)

export type BillingCycle = typeof BillingCycleSchema.infer

export const OrderBillingPlanSchema = type({
  billing_cycles: type(type(BillingCycleSchema).array())
    .and(type('1 <= unknown[] <= 3'))
    .describe(
      'An array of billing cycles for trial billing and regular billing. A plan can have at most two trial cycles and only one regular cycle.',
    ),
  'setup_fee?': type(MoneySchema).and(
    type('unknown').describe(
      'The setup fee for the recurring plan. Ensure its part of the item amount.',
    ),
  ),
  'name?': type('string')
    .and(/^[A-Za-z0-9() +',.:-]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 127 || ctx.mustBe('at most 127 characters'))
    .describe('Name of the recurring plan.'),
}).describe(
  'Metadata for merchant-managed recurring billing plans. Valid only during the saved payment method token or billing agreement creation.',
)

export type OrderBillingPlan = typeof OrderBillingPlanSchema.infer

export const ItemRequestSchema = type({
  name: type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 3000 || ctx.mustBe('at most 3000 characters'))
    .describe(
      'The item name or title. <blockquote>This field supports up to 3000 characters, but <strong>any content beyond 127 characters (including spaces) will be truncated. The 127 character limit is reflected in the response</strong> representation of this field</blockquote>.',
    ),
  unit_amount: type(MoneySchema).and(
    type('unknown').describe(
      'The item price or rate per unit. If you specify <code>unit_amount</code>, <code>purchase_units[].amount.breakdown.item_total</code> is required. Must equal <code>unit_amount * quantity</code> for all items. <code>unit_amount.value</code> can not be a negative number.',
    ),
  ),
  'tax?': type(MoneySchema).and(
    type('unknown').describe(
      'The item tax for each unit. If <code>tax</code> is specified, <code>purchase_units[].amount.breakdown.tax_total</code> is required. Must equal <code>tax * quantity</code> for all items. <code>tax.value</code> can not be a negative number.',
    ),
  ),
  quantity: type('string')
    .and(/^[1-9][0-9]{0,9}$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
    .describe('The item quantity. Must be a whole number.'),
  'description?': type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 4000 || ctx.mustBe('at most 4000 characters'))
    .describe(
      '<blockquote>This field supports up to 4000 characters, but <strong>any content beyond 2048 characters (including spaces) will be truncated. The 2048 character limit is reflected in the response</strong> representation of this field</blockquote>.',
    ),
  'sku?': type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 127 || ctx.mustBe('at most 127 characters'))
    .describe('The stock keeping unit (SKU) for the item.'),
  'url?': type('string.url')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
    .describe(
      'The URL to the item being purchased. Visible to buyer and used in buyer experiences.',
    ),
  'category?': type("'DIGITAL_GOODS' | 'PHYSICAL_GOODS' | 'DONATION'").describe(
    'The item category type.',
  ),
  'image_url?': type('string.url')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
    .describe(
      "The URL of the item's image. File type and size restrictions apply. An image that violates these restrictions will not be honored.",
    ),
  'upc?': type(UniversalProductCodeSchema).and(
    type('unknown').describe('The Universal Product Code of the item.'),
  ),
  'billing_plan?': OrderBillingPlanSchema,
}).describe('The details for the items to be purchased.')

export type ItemRequest = typeof ItemRequestSchema.infer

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

export const ShippingTypeSchema = type(
  "'SHIPPING' | 'PICKUP' | 'PICKUP_IN_STORE' | 'PICKUP_FROM_PERSON'",
).describe('A classification for the method of purchase fulfillment.')

export type ShippingType = typeof ShippingTypeSchema.infer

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

export const ShippingOptionSchema = type({
  id: type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 127 || ctx.mustBe('at most 127 characters'))
    .describe('A unique ID that identifies a payer-selected shipping option.'),
  label: type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 127 || ctx.mustBe('at most 127 characters'))
    .describe(
      "A description that the payer sees, which helps them choose an appropriate shipping option. For example, `Free Shipping`, `USPS Priority Shipping`, `Expédition prioritaire USPS`, or `USPS yōuxiān fā huò`. Localize this description to the payer's locale.",
    ),
  'type?': type(ShippingTypeSchema).and(
    type('unknown').describe('A classification for the method of purchase fulfillment.'),
  ),
  'amount?': type(MoneySchema).and(
    type('unknown').describe('The shipping cost for the selected option.'),
  ),
  selected: type('boolean').describe(
    'If the API request sets `selected = true`, it represents the shipping option that the payee or merchant expects to be pre-selected for the payer when they first view the `shipping.options` in the PayPal Checkout experience. As part of the response if a `shipping.option` contains `selected=true`, it represents the shipping option that the payer selected during the course of checkout with PayPal. Only one `shipping.option` can be set to `selected=true`.',
  ),
}).describe(
  'The options that the payee or merchant offers to the payer to ship or pick up their items.',
)

export type ShippingOption = typeof ShippingOptionSchema.infer

export const ShippingDetailSchema = type({
  'name?': type(NameSchema).and(
    type('unknown').describe(
      'The name of the person to whom to ship the items. Supports only the `full_name` property.',
    ),
  ),
  'email_address?': type(EmailAddressSchema).and(
    type('unknown').describe(
      'The email address of the recipient of the shipped items, which may belong to either the payer, or an alternate contact, for delivery.',
    ),
  ),
  'phone_number?': type(PhoneSchema).and(
    type('unknown').describe(
      'The phone number of the recipient of the shipped items, which may belong to either the payer, or an alternate contact, for delivery. [Format - canonical international [E.164 numbering plan](https://www.itu.int/rec/T-REC-E.164/en)]',
    ),
  ),
  'type?': type(
    "'SHIPPING' | 'PICKUP_IN_PERSON' | 'PICKUP_IN_STORE' | 'PICKUP_FROM_PERSON'",
  ).describe(
    'A classification for the method of purchase fulfillment (e.g shipping, in-store pickup, etc). Either `type` or `options` may be present, but not both.',
  ),
  'options?': type(
    type(
      type(ShippingOptionSchema).and(
        type('unknown').describe(
          'The option that the payee or merchant offers to the payer to ship or pick up their items.',
        ),
      ),
    ).array(),
  )
    .and(type('0 <= unknown[] <= 30'))
    .describe(
      'An array of shipping options that the payee or merchant offers to the payer to ship or pick up their items.',
    ),
  'address?': type(AddressPortableSchema).and(
    type('unknown').describe(
      'The address of the person to whom to ship the items. Supports only the `address_line_1`, `address_line_2`, `admin_area_1`, `admin_area_2`, `postal_code`, and `country_code` properties. `admin_area_1` is required for addresses located in Argentina, Brazil, China, Canada, India, Indonesia, Japan, Mexico, Thailand, and the United States.',
    ),
  ),
}).describe('The shipping details.')

export type ShippingDetail = typeof ShippingDetailSchema.infer

export const Level2CardProcessingDataSchema = type({
  'invoice_id?': type('string')
    .and(/^[\w‘\-.,":;\!?]*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 127 || ctx.mustBe('at most 127 characters'))
    .describe(
      'Use this field to pass a purchase identification value of up to 127 ASCII characters. The length of this field will be adjusted to meet network specifications (25chars for Visa and Mastercard, 17chars for Amex), and the original invoice ID will still be displayed in your existing reports.',
    ),
  'tax_total?': type(MoneySchema).and(
    type('unknown').describe(
      "Use this field to break down the amount of tax included in the total purchase amount. The value provided here will not add to the total purchase amount. The value can't be negative, and in most cases, it must be greater than zero in order to qualify for lower interchange rates. \n Value, by country, is:\n\n    UK. A county.\n    US. A state.\n    Canada. A province.\n    Japan. A prefecture.\n    Switzerland. A kanton.\n",
    ),
  ),
}).describe(
  'The level 2 card processing data collections. If your merchant account has been configured for Level 2 processing this field will be passed to the processor on your behalf. Please contact your PayPal Technical Account Manager to define level 2 data for your business.',
)

export type Level2CardProcessingData = typeof Level2CardProcessingDataSchema.infer

export const ItemWithoutCategoryTaxOrAmountSchema = type({
  name: type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 127 || ctx.mustBe('at most 127 characters'))
    .describe('The item name or title.'),
  quantity: type('string')
    .and(/^[1-9][0-9]{0,9}$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
    .describe('The item quantity. Must be a whole number.'),
  'description?': type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
    .describe('The detailed item description.'),
  'sku?': type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 127 || ctx.mustBe('at most 127 characters'))
    .describe('The stock keeping unit (SKU) for the item.'),
  'url?': type('string.url')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
    .describe(
      'The URL to the item being purchased. Visible to buyer and used in buyer experiences.',
    ),
  'image_url?': type('string.url')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
    .describe(
      "The URL of the item's image. File type and size restrictions apply. An image that violates these restrictions will not be honored.",
    ),
  'upc?': type(UniversalProductCodeSchema).and(
    type('unknown').describe('The Universal Product Code of the item.'),
  ),
  'billing_plan?': OrderBillingPlanSchema,
}).describe('The details for the items to be purchased.')

export type ItemWithoutCategoryTaxOrAmount = typeof ItemWithoutCategoryTaxOrAmountSchema.infer

export const LineItemSchema = type(ItemWithoutCategoryTaxOrAmountSchema)
  .and(
    type({
      'unit_amount?': type(MoneySchema).and(
        type('unknown').describe(
          'The item price or rate per unit. Must equal <code>unit_amount * quantity</code> for all items. <code>unit_amount.value</code> can not be a negative number.',
        ),
      ),
      'tax?': type(MoneySchema).and(
        type('unknown').describe(
          'The item tax for each unit. Must equal <code>tax * quantity</code> for all items. <code>tax.value</code> can not be a negative number.',
        ),
      ),
      'commodity_code?': type('string')
        .and(/^[a-zA-Z0-9_'.-]*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 12 || ctx.mustBe('at most 12 characters'))
        .describe(
          'Code used to classify items purchased and track the total amount spent across various categories of products and services. Different corporate purchasing organizations may use different standards, but the United Nations Standard Products and Services Code (UNSPSC) is frequently used.',
        ),
      'discount_amount?': type(MoneySchema).and(
        type('unknown').describe(
          'Use this field to break down the discount amount included in the total purchase amount. The value provided here will not add to the total purchase amount. The value cannot be negative.',
        ),
      ),
      'total_amount?': type(MoneySchema).and(
        type('unknown').describe(
          'The subtotal for all items. Must equal the sum of (items[].unit_amount * items[].quantity) for all items. item_total.value can not be a negative number.',
        ),
      ),
      'unit_of_measure?': type('string')
        .and(/^[a-zA-Z0-9_'.-]*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 12 || ctx.mustBe('at most 12 characters'))
        .describe(
          'Unit of measure is a standard used to express the magnitude of a quantity in international trade. Most commonly used (but not limited to) examples are: Acre (ACR), Ampere (AMP), Centigram (CGM), Centimetre (CMT), Cubic inch (INQ), Cubic metre (MTQ), Fluid ounce (OZA), Foot (FOT), Hour (HUR), Item (ITM), Kilogram (KGM), Kilometre (KMT), Kilowatt (KWT), Liquid gallon (GLL), Liter (LTR), Pounds (LBS), Square foot (FTK).',
        ),
    }),
  )
  .describe(
    'The line items for this purchase. If your merchant account has been configured for Level 3 processing this field will be passed to the processor on your behalf.',
  )

export type LineItem = typeof LineItemSchema.infer

export const Level3CardProcessingDataSchema = type({
  'shipping_amount?': type(MoneySchema).and(
    type('unknown').describe(
      'Use this field to break down the shipping cost included in the total purchase amount. The value provided here will not add to the total purchase amount. The value cannot be negative.',
    ),
  ),
  'duty_amount?': type(MoneySchema).and(
    type('unknown').describe(
      'Use this field to break down the duty amount included in the total purchase amount. The value provided here will not add to the total purchase amount. The value cannot be negative.',
    ),
  ),
  'discount_amount?': type(MoneySchema).and(
    type('unknown').describe(
      'Use this field to break down the discount amount included in the total purchase amount. The value provided here will not add to the total purchase amount. The value cannot be negative.',
    ),
  ),
  'shipping_address?': type(AddressPortableSchema).and(
    type('unknown').describe(
      'The address of the person to whom to ship the items. Supports only the `address_line_1`, `address_line_2`, `admin_area_1`, `admin_area_2`, `postal_code`, and `country_code` properties.',
    ),
  ),
  'ships_from_postal_code?': type('string')
    .and(/^[a-zA-Z0-9_'.-]*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters'))
    .describe('Use this field to specify the postal code of the shipping location.'),
  'line_items?': type(type(type(LineItemSchema).and('unknown')).array())
    .and(type('1 <= unknown[] <= 100'))
    .describe(
      'A list of the items that were purchased with this payment. If your merchant account has been configured for Level 3 processing this field will be passed to the processor on your behalf.',
    ),
}).describe(
  'The level 3 card processing data collections, If your merchant account has been configured for Level 3 processing this field will be passed to the processor on your behalf. Please contact your PayPal Technical Account Manager to define level 3 data for your business.',
)

export type Level3CardProcessingData = typeof Level3CardProcessingDataSchema.infer

export const CardSupplementaryDataSchema = type({
  'level_2?': Level2CardProcessingDataSchema,
  'level_3?': Level3CardProcessingDataSchema,
}).describe(
  'Merchants and partners can add Level 2 and 3 data to payments to reduce risk and payment processing costs. For more information about processing payments, see <a href="https://developer.paypal.com/docs/checkout/advanced/processing/">checkout</a> or <a href="https://developer.paypal.com/docs/multiparty/checkout/advanced/processing/">multiparty checkout</a>.',
)

export type CardSupplementaryData = typeof CardSupplementaryDataSchema.infer

export const IpAddressSchema = type('string')
  .and(
    /^(([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-zA-Z]|[a-zA-Z][a-zA-Z0-9\-]*[a-zA-Z0-9])\.)*([A-Za-z]|[A-Za-z][A-Za-z0-9\-]*[A-Za-z0-9])$|^\s*((([0-9A-Fa-f]{1,4}:){7}([0-9A-Fa-f]{1,4}|:))|(([0-9A-Fa-f]{1,4}:){6}(:[0-9A-Fa-f]{1,4}|((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3})|:))|(([0-9A-Fa-f]{1,4}:){5}(((:[0-9A-Fa-f]{1,4}){1,2})|:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3})|:))|(([0-9A-Fa-f]{1,4}:){4}(((:[0-9A-Fa-f]{1,4}){1,3})|((:[0-9A-Fa-f]{1,4})?:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(([0-9A-Fa-f]{1,4}:){3}(((:[0-9A-Fa-f]{1,4}){1,4})|((:[0-9A-Fa-f]{1,4}){0,2}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(([0-9A-Fa-f]{1,4}:){2}(((:[0-9A-Fa-f]{1,4}){1,5})|((:[0-9A-Fa-f]{1,4}){0,3}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(([0-9A-Fa-f]{1,4}:){1}(((:[0-9A-Fa-f]{1,4}){1,6})|((:[0-9A-Fa-f]{1,4}){0,4}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(:(((:[0-9A-Fa-f]{1,4}){1,7})|((:[0-9A-Fa-f]{1,4}){0,5}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:)))(%.+)?\s*$/,
  )
  .narrow((data, ctx) => [...data].length >= 7 || ctx.mustBe('at least 7 characters'))
  .narrow((data, ctx) => [...data].length <= 39 || ctx.mustBe('at most 39 characters'))
  .describe(
    'An Internet Protocol address (IP address). This address assigns a numerical label to each device that is connected to a computer network through the Internet Protocol. Supports IPv4 and IPv6 addresses.',
  )

export type IpAddress = typeof IpAddressSchema.infer

export const ParticipantMetadataSchema = type({
  'ip_address?': type(IpAddressSchema).and(
    type('unknown').describe(
      "The consumer's IP address, which can be represented in either IPv4 or IPv6 format.",
    ),
  ),
}).describe('Profile information of the sender or receiver.')

export type ParticipantMetadata = typeof ParticipantMetadataSchema.infer

export const RiskSupplementaryDataSchema = type({
  'customer?': ParticipantMetadataSchema,
}).describe('Additional information necessary to evaluate the risk profile of a transaction.')

export type RiskSupplementaryData = typeof RiskSupplementaryDataSchema.infer

export const SupplementaryDataSchema = type({
  'card?': type(CardSupplementaryDataSchema).and(
    type('unknown').describe(
      'Merchants and partners can add Level 2 and 3 data to payments to reduce risk and payment processing costs. For more information about processing payments, see <a href="https://developer.paypal.com/docs/checkout/advanced/processing/">checkout</a> or <a href="https://developer.paypal.com/docs/multiparty/checkout/advanced/processing/">multiparty checkout</a>.',
    ),
  ),
  'risk?': type(RiskSupplementaryDataSchema).and(
    type('unknown').describe(
      'Merchants and partners can add additional customer parameters that can help with better fraud protection and reduced risk for unbranded card payments.',
    ),
  ),
}).describe(
  'Supplementary data about a payment. This object passes information that can be used to improve risk assessments and processing costs, for example, by providing Level 2 and Level 3 payment data.',
)

export type SupplementaryData = typeof SupplementaryDataSchema.infer

export const PurchaseUnitRequestSchema = type({
  'reference_id?': type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe(
      'The API caller-provided external ID for the purchase unit. Required for multiple purchase units when you must update the order through `PATCH`. If you omit this value and the order contains only one purchase unit, PayPal sets this value to `default`.',
    ),
  amount: type(AmountWithBreakdownSchema).and(
    type('unknown').describe(
      'The total order amount with an optional breakdown that provides details, such as the total item amount, total tax amount, shipping, handling, insurance, and discounts, if any.<br/>If you specify `amount.breakdown`, the amount equals `item_total` plus `tax_total` plus `shipping` plus `handling` plus `insurance` minus `shipping_discount` minus discount.<br/>The amount must be a positive number. The `amount.value` field supports up to 15 digits preceding the decimal. For a list of supported currencies, decimal precision, and maximum charge amount, see the PayPal REST APIs <a href="https://developer.paypal.com/api/rest/reference/currency-codes/">Currency Codes</a>.',
    ),
  ),
  'payee?': type(PayeeSchema).and(
    type('unknown').describe('The merchant who receives payment for this transaction.'),
  ),
  'payment_instruction?': PaymentInstructionSchema,
  'description?': type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 3000 || ctx.mustBe('at most 3000 characters'))
    .describe(
      '<blockquote>This field supports up to 3,000 characters, but <strong>any content beyond 127 characters (including spaces) will be truncated. The 127 character limit is reflected in the response</strong> representation of this field.</blockquote>The purchase description. The maximum length of the character is dependent on the type of characters used. The character length is specified assuming a US ASCII character. Depending on type of character; (e.g. accented character, Japanese characters) the number of characters that that can be specified as input might not equal the permissible max length.',
    ),
  'custom_id?': type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      'The API caller-provided external ID. Used to reconcile client transactions with PayPal transactions. Appears in transaction and settlement reports but is not visible to the payer.',
    ),
  'invoice_id?': type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 127 || ctx.mustBe('at most 127 characters'))
    .describe(
      "The API caller-provided external invoice number for this order. Appears in both the payer's transaction history and the emails that the payer receives. invoice_id values are required to be unique within each merchant account by default. Although the uniqueness validation is configurable, disabling this behavior will remove the account's ability to use invoice_id in other APIs as an identifier. It is highly recommended to keep a unique invoice_id for each Order.",
    ),
  'soft_descriptor?': type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
    .describe(
      '<blockquote>This field supports up to 127 characters, but <strong>any content beyond 22 characters (including spaces) will be truncated. The 22 character limit is reflected in the response</strong> representation of this field.</blockquote>The soft descriptor is the dynamic text used to construct the statement descriptor that appears on a payer\'s card statement.<br><br>If an Order is paid using the "PayPal Wallet", the statement descriptor will appear in following format on the payer\'s card statement: <code><var>PAYPAL_prefix</var>+(space)+<var>merchant_descriptor</var>+(space)+ <var>soft_descriptor</var></code><blockquote><strong>Note:</strong> The merchant descriptor is the descriptor of the merchant’s payment receiving preferences which can be seen by logging into the merchant account https://www.sandbox.paypal.com/businessprofile/settings/info/edit</blockquote>The <code>PAYPAL</code> prefix uses 8 characters. Only the first 22 characters will be displayed in the statement. <br>For example, if:<ul><li>The PayPal prefix toggle is <code>PAYPAL *</code>.</li><li>The merchant descriptor in the profile is <code>Janes Gift</code>.</li><li>The soft descriptor is <code>800-123-1234</code>.</li></ul>Then, the statement descriptor on the card is <code>PAYPAL * Janes Gift 80</code>.',
    ),
  'items?': type(type(type(ItemRequestSchema).and(type('unknown').describe('The item.'))).array())
    .and(type('0 <= unknown[] <= 32767'))
    .describe('An array of items that the customer purchases from the merchant.'),
  'shipping?': type(ShippingDetailSchema).and(
    type('unknown').describe('The name and address of the person to whom to ship the items.'),
  ),
  'supplementary_data?': type(SupplementaryDataSchema).and(
    type('unknown').describe('Contains Supplementary Data.'),
  ),
}).describe('The purchase unit request. Includes required information for the payment contract.')

export type PurchaseUnitRequest = typeof PurchaseUnitRequestSchema.infer

export const LanguageSchema = type('string')
  .and(/^[a-z]{2}(?:-[A-Z][a-z]{3})?(?:-(?:[A-Z]{2}|[0-9]{3}))?$/)
  .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
  .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
  .describe(
    'The [language tag](https://tools.ietf.org/html/bcp47#section-2) for the language in which to localize the error-related strings, such as messages, issues, and suggested actions. The tag is made up of the [ISO 639-2 language code](https://www.loc.gov/standards/iso639-2/php/code_list.php), the optional [ISO-15924 script tag](https://www.unicode.org/iso15924/codelists.html), and the [ISO-3166 alpha-2 country code](/api/rest/reference/country-codes/) or [M49 region code](https://unstats.un.org/unsd/methodology/m49/).',
  )

export type Language = typeof LanguageSchema.infer

export const UrlSchema = type('string.url')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow(
    (data, ctx) => [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
  )
  .describe('Describes the URL.')

export type Url = typeof UrlSchema.infer

export const ExperienceContextBaseSchema = type({
  'brand_name?': type('string')
    .and(/^.*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 127 || ctx.mustBe('at most 127 characters'))
    .describe(
      'The label that overrides the business name in the PayPal account on the PayPal site. The pattern is defined by an external party and supports Unicode.',
    ),
  'locale?': type(LanguageSchema).and(
    type('unknown').describe(
      'The BCP 47-formatted locale of pages that the PayPal payment experience shows. PayPal supports a five-character code. For example, `da-DK`, `he-IL`, `id-ID`, `ja-JP`, `no-NO`, `pt-BR`, `ru-RU`, `sv-SE`, `th-TH`, `zh-CN`, `zh-HK`, or `zh-TW`.',
    ),
  ),
  'shipping_preference?': type("'GET_FROM_FILE' | 'NO_SHIPPING' | 'SET_PROVIDED_ADDRESS'").describe(
    'The location from which the shipping address is derived.',
  ),
  'return_url?': type(UrlSchema).and(
    type('unknown').describe(
      'The URL where the customer is redirected after the customer approves the payment.',
    ),
  ),
  'cancel_url?': type(UrlSchema).and(
    type('unknown').describe(
      'The URL where the customer is redirected after the customer cancels the payment.',
    ),
  ),
}).describe('Customizes the payer experience during the approval process for the payment.')

export type ExperienceContextBase = typeof ExperienceContextBaseSchema.infer

export const InstrumentIdSchema = type('string')
  .and(/^[A-Za-z0-9-_.+=]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .describe('The identifier of the instrument.')

export type InstrumentId = typeof InstrumentIdSchema.infer

export const DateYearMonthSchema = type('string')
  .and(/^[0-9]{4}-(0[1-9]|1[0-2])$/)
  .narrow((data, ctx) => [...data].length === 7 || ctx.mustBe('exactly 7 characters'))
  .describe(
    'The year and month, in ISO-8601 `YYYY-MM` date format. See [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
  )

export type DateYearMonth = typeof DateYearMonthSchema.infer

export const CardBrandSchema = type
  .enumerated(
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
  )
  .describe('The card network or brand. Applies to credit, debit, gift, and payment cards.')

export type CardBrand = typeof CardBrandSchema.infer

export const CardTypeSchema = type("'CREDIT' | 'DEBIT' | 'PREPAID' | 'STORE' | 'UNKNOWN'").describe(
  'Type of card. i.e Credit, Debit and so on.',
)

export type CardType = typeof CardTypeSchema.infer

export const EciFlagSchema = type(
  "'MASTERCARD_NON_3D_SECURE_TRANSACTION' | 'MASTERCARD_ATTEMPTED_AUTHENTICATION_TRANSACTION' | 'MASTERCARD_FULLY_AUTHENTICATED_TRANSACTION' | 'FULLY_AUTHENTICATED_TRANSACTION' | 'ATTEMPTED_AUTHENTICATION_TRANSACTION' | 'NON_3D_SECURE_TRANSACTION'",
).describe(
  'Electronic Commerce Indicator (ECI). The ECI value is part of the 2 data elements that indicate the transaction was processed electronically. This should be passed on the authorization transaction to the Gateway/Processor.',
)

export type EciFlag = typeof EciFlagSchema.infer

export const EnrolledSchema = type("'Y' | 'N' | 'U' | 'B'").describe(
  'Status of Authentication eligibility.',
)

export type Enrolled = typeof EnrolledSchema.infer

export const ParesStatusSchema = type("'Y' | 'N' | 'U' | 'A' | 'C' | 'R' | 'D' | 'I'").describe(
  "Transactions status result identifier. The outcome of the issuer's authentication.",
)

export type ParesStatus = typeof ParesStatusSchema.infer

export const MerchantPartnerCustomerIdSchema = type('string')
  .and(/^[0-9a-zA-Z_-]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 22 || ctx.mustBe('at most 22 characters'))
  .describe('The unique ID for a customer generated by PayPal.')

export type MerchantPartnerCustomerId = typeof MerchantPartnerCustomerIdSchema.infer

export const CustomerSchema = type({
  'id?': MerchantPartnerCustomerIdSchema,
  'email_address?': type(EmailSchema).and(
    type('unknown').describe(
      'Email address of the customer as provided to the merchant or on file with the merchant. Email Address is required if you are processing the transaction using PayPal Guest Processing which is offered to select partners and merchants.',
    ),
  ),
  'phone?': type(PhoneWithTypeSchema).and(
    type('unknown').describe(
      'The phone number of the customer as provided to the merchant or on file with the merchant. The `phone.phone_number` supports only `national_number`.',
    ),
  ),
  'name?': type(NameSchema).and(
    type('unknown').describe(
      'The full name of the customer as provided to the merchant or on file with the merchant.',
    ),
  ),
}).describe(
  'This object represents a merchant’s customer, allowing them to store contact details, and track all payments associated with the same customer.',
)

export type Customer = typeof CustomerSchema.infer

export const CardCustomerSchema = type(CustomerSchema)
  .and(
    type({
      'merchant_customer_id?': type('string')
        .and(/^[0-9a-zA-Z-_.^*$@#]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          'Merchants and partners may already have a data-store where their customer information is persisted. Use merchant_customer_id to associate the PayPal-generated customer.id to your representation of a customer.',
        ),
    }),
  )
  .describe("The details about a customer in PayPal's system of record.")

export type CardCustomer = typeof CardCustomerSchema.infer

export const StoreInVaultInstructionSchema = type("'ON_SUCCESS'").describe(
  'Defines how and when the payment source gets vaulted.',
)

export type StoreInVaultInstruction = typeof StoreInVaultInstructionSchema.infer

export const VaultInstructionBaseSchema = type({
  'store_in_vault?': StoreInVaultInstructionSchema,
}).describe(
  'Basic vault instruction specification that can be extended by specific payment sources that supports vaulting.',
)

export type VaultInstructionBase = typeof VaultInstructionBaseSchema.infer

export const CardVerificationSchema = type({
  'method?': type("'SCA_ALWAYS' | 'SCA_WHEN_REQUIRED' | '3D_SECURE' | 'AVS_CVV'").describe(
    'The method used for card verification.',
  ),
}).describe(
  'The API caller can opt in to verify the card through PayPal offered verification services (e.g. Smart Dollar Auth, 3DS).',
)

export type CardVerification = typeof CardVerificationSchema.infer

export const CardAttributesSchema = type({
  'customer?': CardCustomerSchema,
  'vault?': type(VaultInstructionBaseSchema).and(
    type('unknown').describe('Instruction to vault the card based on the specified strategy.'),
  ),
  'verification?': type(CardVerificationSchema).and(
    type('unknown').describe(
      'Instruction to optionally verify the card based on the specified strategy.',
    ),
  ),
}).describe('Additional attributes associated with the use of this card.')

export type CardAttributes = typeof CardAttributesSchema.infer

export const CardSchema = type({
  'id?': type(InstrumentIdSchema).and(
    type('unknown').describe('The PayPal-generated ID for the card.'),
  ),
  'name?': type('string')
    .and(/^.{1,300}$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
    .describe("The card holder's name as it appears on the card."),
  'number?': type('string')
    .and(/^[0-9]{13,19}$/)
    .narrow((data, ctx) => [...data].length >= 13 || ctx.mustBe('at least 13 characters'))
    .narrow((data, ctx) => [...data].length <= 19 || ctx.mustBe('at most 19 characters'))
    .describe('The primary account number (PAN) for the payment card.'),
  'expiry?': type(DateYearMonthSchema).and(
    type('unknown').describe(
      'The card expiration year and month, in [Internet date format](https://tools.ietf.org/html/rfc3339#section-5.6) For example: 2028-04',
    ),
  ),
  'security_code?': type('string')
    .and(/^[0-9]{3,4}$/)
    .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
    .narrow((data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'))
    .describe(
      'The three- or four-digit security code of the card. Also known as the CVV, CVC, CVN, CVE, or CID. This parameter cannot be present in the request when `payment_initiator=MERCHANT`.',
    ),
  'last_digits?': type('string')
    .and(/^[0-9]{2,4}$/)
    .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
    .narrow((data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'))
    .describe('The last digits of the payment card.'),
  'card_type?': type(CardBrandSchema).and(
    type('unknown').describe(
      'The card brand or network. Typically used in the response. <b>DEPRECATED</b><br><table><tr><th>See</th></tr><tr><td>type</td></tr></table>',
    ),
  ),
  'type?': type(CardTypeSchema).and(type('unknown').describe('The payment card type.')),
  'brand?': type(CardBrandSchema).and(
    type('unknown').describe('The card brand or network. Typically used in the response.'),
  ),
  'billing_address?': type(AddressPortableSchema).and(
    type('unknown').describe(
      'The billing address for this card. Supports only the `address_line_1`, `address_line_2`, `admin_area_1`, `admin_area_2`, `postal_code`, and `country_code` properties.',
    ),
  ),
  'attributes?': type(CardAttributesSchema).and(
    type('unknown').describe('Additional attributes associated with the use of this card.'),
  ),
}).describe('The payment card to use to fund a payment. Can be a credit or debit card.')

export type Card = typeof CardSchema.infer

export const VaultIdSchema = type('string')
  .and(/^[0-9a-zA-Z_-]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .describe(
    "The PayPal-generated ID for the vaulted payment source. This ID should be stored on the merchant's server so the saved payment source can be used for future transactions.",
  )

export type VaultId = typeof VaultIdSchema.infer

export const SingleUseTokenSchema = type('string')
  .and(/^[0-9a-zA-Z_-]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .describe(
    'The PayPal-generated, short-lived, one-time-use token, used to communicate payment information to PayPal for transaction processing.',
  )

export type SingleUseToken = typeof SingleUseTokenSchema.infer

export const PaymentInitiatorSchema = type("'CUSTOMER' | 'MERCHANT'").describe(
  'The person or party who initiated or triggered the payment.',
)

export type PaymentInitiator = typeof PaymentInitiatorSchema.infer

export const StoredPaymentSourcePaymentTypeSchema = type(
  "'ONE_TIME' | 'RECURRING' | 'UNSCHEDULED'",
).describe('Indicates the type of the stored payment_source payment.')

export type StoredPaymentSourcePaymentType = typeof StoredPaymentSourcePaymentTypeSchema.infer

export const StoredPaymentSourceUsageTypeSchema = type(
  "'FIRST' | 'SUBSEQUENT' | 'DERIVED'",
).describe(
  'Indicates if this is a `first` or `subsequent` payment using a stored payment source (also referred to as stored credential or card on file).',
)

export type StoredPaymentSourceUsageType = typeof StoredPaymentSourceUsageTypeSchema.infer

export const NetworkTransactionSchema = type({
  'id?': type('string')
    .and(/^[a-zA-Z0-9-_@.:&+=*^'~#!$%()]+$/)
    .narrow((data, ctx) => [...data].length >= 9 || ctx.mustBe('at least 9 characters'))
    .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
    .describe(
      'Transaction reference id returned by the scheme. For Visa and Amex, this is the "Tran id" field in response. For MasterCard, this is the "BankNet reference id" field in response. For Discover, this is the "NRID" field in response. The pattern we expect for this field from Visa/Amex/CB/Discover is numeric, Mastercard/BNPP is alphanumeric and Paysecure is alphanumeric with special character -.',
    ),
  'date?': type('string')
    .and(/^[0-9]+$/)
    .narrow((data, ctx) => [...data].length === 4 || ctx.mustBe('exactly 4 characters'))
    .describe(
      'The date that the transaction was authorized by the scheme. This field may not be returned for all networks. MasterCard refers to this field as "BankNet reference date". For some specific networks, such as MasterCard and Discover, this date field is mandatory when the `previous_network_transaction_reference_id` is passed.',
    ),
  'network?': type(CardBrandSchema).and(
    type('unknown').describe('Name of the card network through which the transaction was routed.'),
  ),
  'acquirer_reference_number?': type('string')
    .and(/^[a-zA-Z0-9]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
    .describe(
      'Reference ID issued for the card transaction. This ID can be used to track the transaction across processors, card brands and issuing banks.',
    ),
}).describe('Reference values used by the card network to identify a transaction.')

export type NetworkTransaction = typeof NetworkTransactionSchema.infer

export const NetworkTransactionReferenceSchema = NetworkTransactionSchema.describe(
  'Reference values used by the card network to identify a transaction.',
)

export type NetworkTransactionReference = typeof NetworkTransactionReferenceSchema.infer

export const CardStoredCredentialSchema = type({
  payment_initiator: PaymentInitiatorSchema,
  payment_type: StoredPaymentSourcePaymentTypeSchema,
  'usage?': StoredPaymentSourceUsageTypeSchema,
  'previous_network_transaction_reference?': NetworkTransactionReferenceSchema,
}).describe(
  'Provides additional details to process a payment using a `card` that has been stored or is intended to be stored (also referred to as stored_credential or card-on-file).<br/>Parameter compatibility:<br/><ul><li>`payment_type=ONE_TIME` is compatible only with `payment_initiator=CUSTOMER`.</li><li>`usage=FIRST` is compatible only with `payment_initiator=CUSTOMER`.</li><li>`previous_transaction_reference` or `previous_network_transaction_reference` is compatible only with `payment_initiator=MERCHANT`.</li><li>Only one of the parameters - `previous_transaction_reference` and `previous_network_transaction_reference` - can be present in the request.</li></ul>',
)

export type CardStoredCredential = typeof CardStoredCredentialSchema.infer

export const NetworkTokenRequestSchema = type({
  number: type('string')
    .and(/^[0-9]{13,19}$/)
    .narrow((data, ctx) => [...data].length >= 13 || ctx.mustBe('at least 13 characters'))
    .narrow((data, ctx) => [...data].length <= 19 || ctx.mustBe('at most 19 characters'))
    .describe('Third party network token number.'),
  expiry: type(DateYearMonthSchema).and(
    type('unknown').describe(
      'The card expiration year and month, in [Internet date format](https://tools.ietf.org/html/rfc3339#section-5.6).',
    ),
  ),
  'cryptogram?': type('string')
    .and(/^.*$/)
    .narrow((data, ctx) => [...data].length >= 28 || ctx.mustBe('at least 28 characters'))
    .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
    .describe(
      "An Encrypted one-time use value that's sent along with Network Token. This field is not required to be present for recurring transactions.",
    ),
  'eci_flag?': EciFlagSchema,
  'token_requestor_id?': type('string')
    .and(/^[0-9A-Z_]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 11 || ctx.mustBe('at most 11 characters'))
    .describe(
      'A TRID, or a Token Requestor ID, is an identifier used by merchants to request network tokens from card networks. A TRID is a precursor to obtaining a network token for a credit card primary account number (PAN), and will aid in enabling secure card on file (COF) payments and reducing fraud.',
    ),
}).describe('The Third Party Network token used to fund a payment.')

export type NetworkTokenRequest = typeof NetworkTokenRequestSchema.infer

export const CardExperienceContextSchema = type({
  'return_url?': type(UrlSchema).and(
    type('string.url')
      .narrow((data, ctx) => [...data].length >= 10 || ctx.mustBe('at least 10 characters'))
      .narrow((data, ctx) => [...data].length <= 4000 || ctx.mustBe('at most 4000 characters'))
      .describe(
        'The URL where the customer will be redirected upon successfully completing the 3DS challenge.',
      ),
  ),
  'cancel_url?': type(UrlSchema).and(
    type('string.url')
      .narrow((data, ctx) => [...data].length >= 10 || ctx.mustBe('at least 10 characters'))
      .narrow((data, ctx) => [...data].length <= 4000 || ctx.mustBe('at most 4000 characters'))
      .describe('The URL where the customer will be redirected upon cancelling the 3DS challenge.'),
  ),
}).describe('Customizes the payer experience during the 3DS Approval for payment.')

export type CardExperienceContext = typeof CardExperienceContextSchema.infer

export const CardRequestSchema = type(type(CardSchema).and('unknown'))
  .and(
    type({
      'vault_id?': type(VaultIdSchema).and(
        type('unknown').describe(
          "The PayPal-generated ID for the saved card payment source. Typically stored on the merchant's server.",
        ),
      ),
      'single_use_token?': type(SingleUseTokenSchema).and(
        type('unknown').describe(
          'The PayPal-generated, short-lived, one-time-use token, used to communicate payment information to PayPal for transaction processing.',
        ),
      ),
      'stored_credential?': CardStoredCredentialSchema,
      'network_token?': type(NetworkTokenRequestSchema).and(
        type('unknown').describe(
          'A 3rd party network token refers to a network token that the merchant provisions from and vaults with an external TSP (Token Service Provider) other than PayPal.',
        ),
      ),
      'experience_context?': type(CardExperienceContextSchema).and('unknown'),
    }),
  )
  .describe(
    'The payment card to use to fund a payment. Can be a credit or debit card.<blockquote><strong>Note:</strong> Passing card number, cvv and expiry directly via the API requires <a href="https://www.pcisecuritystandards.org/pci_security/completing_self_assessment"> PCI SAQ D compliance</a>. <br>*PayPal offers a mechanism by which you do not have to take on the <strong>PCI SAQ D</strong> burden by using hosted fields - refer to <a href="https://developer.paypal.com/docs/checkout/advanced/integrate/">this Integration Guide</a>*.</blockquote>',
  )

export type CardRequest = typeof CardRequestSchema.infer

export const TokenSchema = type({
  id: type('string')
    .and(/^[0-9a-zA-Z_-]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The PayPal-generated ID for the token.'),
  type: type("'BILLING_AGREEMENT'").describe('The tokenization method that generated the ID.'),
}).describe('The tokenized payment source to fund a payment.')

export type Token = typeof TokenSchema.infer

export const V3VaultInstructionBaseSchema = type({
  store_in_vault: StoreInVaultInstructionSchema,
}).describe(
  'Base vaulting specification. The object can be extended for specific use cases within each payment_source that supports vaulting.',
)

export type V3VaultInstructionBase = typeof V3VaultInstructionBaseSchema.infer

export const PayeePaymentMethodPreferenceSchema = type(
  "'UNRESTRICTED' | 'IMMEDIATE_PAYMENT_REQUIRED'",
).describe('The merchant-preferred payment methods.')

export type PayeePaymentMethodPreference = typeof PayeePaymentMethodPreferenceSchema.infer

export const PaypalWalletCustomerSchema = type(CustomerSchema)
  .and(
    type({
      'merchant_customer_id?': type('string')
        .and(/^[0-9a-zA-Z-_.^*$@#]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          'Merchants and partners may already have a data-store where their customer information is persisted. Use merchant_customer_id to associate the PayPal-generated customer.id to your representation of a customer.',
        ),
    }),
  )
  .describe("The details about a customer in PayPal's system of record.")

export type PaypalWalletCustomer = typeof PaypalWalletCustomerSchema.infer

export const AccountId2Schema = type('string')
  .and(/^[2-9A-HJ-NP-Z]{13}$/)
  .narrow((data, ctx) => [...data].length === 13 || ctx.mustBe('exactly 13 characters'))
  .describe(
    'The PayPal payer ID, which is a masked version of the PayPal account number intended for use with third parties. The account number is reversibly encrypted and a proprietary variant of Base32 is used to encode the result.',
  )

export type AccountId2 = typeof AccountId2Schema.infer

export const VaultPaypalWalletBaseSchema = type(VaultInstructionBaseSchema)
  .and(
    type({
      'description?': type('string')
        .and(/^[\S\s]*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe(
          'The description displayed to PayPal consumer on the approval flow for PayPal, as well as on the PayPal payment token management experience on PayPal.com.',
        ),
      'usage_pattern?': type(
        "'IMMEDIATE' | 'DEFERRED' | 'RECURRING_PREPAID' | 'RECURRING_POSTPAID' | 'THRESHOLD_PREPAID' | 'THRESHOLD_POSTPAID' | 'SUBSCRIPTION_PREPAID' | 'SUBSCRIPTION_POSTPAID' | 'UNSCHEDULED_PREPAID' | 'UNSCHEDULED_POSTPAID' | 'INSTALLMENT_PREPAID' | 'INSTALLMENT_POSTPAID'",
      ).describe('Expected business/pricing model for the billing agreement.'),
      'shipping?': type(ShippingDetailSchema).and(
        type('unknown').describe('The shipping address for the Payer.'),
      ),
      'usage_type?': type("'MERCHANT' | 'PLATFORM'").describe(
        'The usage type associated with the PayPal payment token.',
      ),
      'customer_type?': type("'CONSUMER' | 'BUSINESS'").describe(
        'The customer type associated with the PayPal payment token. This is to indicate whether the customer acting on the merchant / platform is either a business or a consumer.',
      ),
      'permit_multiple_payment_tokens?': type('boolean').describe(
        'Create multiple payment tokens for the same payer, merchant/platform combination. Use this when the customer has not logged in at merchant/platform. The payment token thus generated, can then also be used to create the customer account at merchant/platform. Use this also when multiple payment tokens are required for the same payer, different customer at merchant/platform. This helps to identify customers distinctly even though they may share the same PayPal account. This only applies to PayPal payment source.',
      ),
    }),
  )
  .describe(
    'Resource consolidating common request and response attributes for vaulting PayPal Wallet.',
  )

export type VaultPaypalWalletBase = typeof VaultPaypalWalletBaseSchema.infer

export const ChargePatternSchema = type(
  "'IMMEDIATE' | 'DEFERRED' | 'RECURRING_PREPAID' | 'RECURRING_POSTPAID' | 'THRESHOLD_PREPAID' | 'THRESHOLD_POSTPAID' | 'SUBSCRIPTION_PREPAID' | 'SUBSCRIPTION_POSTPAID' | 'UNSCHEDULED_PREPAID' | 'UNSCHEDULED_POSTPAID' | 'INSTALLMENT_PREPAID' | 'INSTALLMENT_POSTPAID'",
).describe('Expected business/pricing model for the billing agreement.')

export type ChargePattern = typeof ChargePatternSchema.infer

export const PaypalWalletAttributesSchema = type({
  'customer?': PaypalWalletCustomerSchema,
  'vault?': type(VaultPaypalWalletBaseSchema).and(
    type('unknown').describe(
      'Attributes used to provide the instructions during vaulting of the PayPal Wallet.',
    ),
  ),
}).describe('Additional attributes associated with the use of this PayPal Wallet.')

export type PaypalWalletAttributes = typeof PaypalWalletAttributesSchema.infer

export const NativeAppContextSchema = type({
  'os_type?': type("'ANDROID' | 'IOS' | 'OTHER'").describe(
    'Operating System type of the device that the buyer is using.',
  ),
  'os_version?': type('string')
    .and(/^.*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('Operating System version of the device that the buyer is using.'),
}).describe(
  "Merchant provided, buyer's native app preferences to app switch to the PayPal consumer app.",
)

export type NativeAppContext = typeof NativeAppContextSchema.infer

export const MobileWebContextSchema = type({
  'return_flow?': type("'AUTO' | 'MANUAL'").describe(
    'Merchant preference on how the buyer can navigate back to merchant website post approving the transaction on the PayPal App.',
  ),
  'buyer_user_agent?': type('string')
    .and(/^.*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
    .describe(
      "User agent from the request originating from the buyer's device. This will be used to identify the buyer's operating system and browser versions. NOTE: Merchants must not alter or modify the buyer's device user agent.",
    ),
}).describe("Buyer's mobile web browser context to app switch to the PayPal consumer app.")

export type MobileWebContext = typeof MobileWebContextSchema.infer

export const AppSwitchContextSchema = type({
  'native_app?': NativeAppContextSchema,
  'mobile_web?': MobileWebContextSchema,
}).describe(
  "Merchant provided details of the native app or mobile web browser to facilitate buyer's app switch to the PayPal consumer app.",
)

export type AppSwitchContext = typeof AppSwitchContextSchema.infer

export const BillingAgreementIdSchema = type('string')
  .and(/^[a-zA-Z0-9-]+$/)
  .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .describe(
    'The PayPal billing agreement ID. References an approved recurring payment for goods or services.',
  )

export type BillingAgreementId = typeof BillingAgreementIdSchema.infer

export const CallbackConfigurationSchema = type({
  callback_events: type(
    type(type("'SHIPPING_ADDRESS' | 'SHIPPING_OPTIONS'").describe('CallBack event.')).array(),
  )
    .and(type('1 <= unknown[] <= 5'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe(
      'An array of callback events merchant can subscribe to for the corresponding callback url.',
    ),
  callback_url: type('string.url')
    .narrow((data, ctx) => [...data].length >= 10 || ctx.mustBe('at least 10 characters'))
    .narrow((data, ctx) => [...data].length <= 2040 || ctx.mustBe('at most 2040 characters'))
    .describe(
      'Merchant provided CallBack url.PayPal/Venmo will use this url to call the merchant back when the events occur .PayPal/Venmo expects a secured url usually in the https format.merchant can append the cart id or other params part of the url as query or path params.',
    ),
}).describe('CallBack Configuration that the merchant can provide to PayPal/Venmo.')

export type CallbackConfiguration = typeof CallbackConfigurationSchema.infer

export const PaypalWalletExperienceContextSchema = type({
  'brand_name?': type('string')
    .and(/^.*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 127 || ctx.mustBe('at most 127 characters'))
    .describe(
      'The label that overrides the business name in the PayPal account on the PayPal site. The pattern is defined by an external party and supports Unicode.',
    ),
  'locale?': type(LanguageSchema).and(
    type('unknown').describe(
      'The BCP 47-formatted locale of pages that the PayPal payment experience shows. PayPal supports a five-character code. For example, `da-DK`, `he-IL`, `id-ID`, `ja-JP`, `no-NO`, `pt-BR`, `ru-RU`, `sv-SE`, `th-TH`, `zh-CN`, `zh-HK`, or `zh-TW`.',
    ),
  ),
  'shipping_preference?': type("'GET_FROM_FILE' | 'NO_SHIPPING' | 'SET_PROVIDED_ADDRESS'").describe(
    'The location from which the shipping address is derived.',
  ),
  'contact_preference?': type(
    "'NO_CONTACT_INFO' | 'UPDATE_CONTACT_INFO' | 'RETAIN_CONTACT_INFO'",
  ).describe(
    "The preference to display the contact information (buyer’s shipping email & phone number) on PayPal's checkout for easy merchant-buyer communication.",
  ),
  'return_url?': type(UrlSchema).and(
    type('unknown').describe(
      'The URL where the customer will be redirected upon approving a payment.',
    ),
  ),
  'cancel_url?': type(UrlSchema).and(
    type('unknown').describe(
      'The URL where the customer will be redirected upon cancelling the payment approval.',
    ),
  ),
  'app_switch_context?': type(AppSwitchContextSchema).and(
    type('unknown').describe(
      'Merchants can use this to switch buyers from their website/application to the PayPal consumer app to review and approve the transaction.',
    ),
  ),
  'landing_page?': type("'LOGIN' | 'GUEST_CHECKOUT' | 'NO_PREFERENCE' | 'BILLING'").describe(
    'The type of landing page to show on the PayPal site for customer checkout.',
  ),
  'user_action?': type("'CONTINUE' | 'PAY_NOW'").describe(
    'Configures a <strong>Continue</strong> or <strong>Pay Now</strong> checkout flow.',
  ),
  'payment_method_preference?': type("'UNRESTRICTED' | 'IMMEDIATE_PAYMENT_REQUIRED'").describe(
    'The merchant-preferred payment methods.',
  ),
  'order_update_callback_config?': type(CallbackConfigurationSchema).and(
    type('unknown').describe(
      "Merchant provided Order Update callback configuration for PayPal Wallet.PayPal will call back merchant when the specified event occurs.we recommend merchants to pass both the shipping_options and shipping_address callback events. Not supported when `shipping.type` is specified or when 'application_context.shipping_preference' is set as 'NO_SHIPPING' or 'SET_PROVIDED_ADDRESS'.",
    ),
  ),
}).describe(
  'Customizes the payer experience during the approval process for payment with PayPal.<blockquote><strong>Note:</strong> Partners and Marketplaces might configure <code>brand_name</code> and <code>shipping_preference</code> during partner account setup, which overrides the request values.</blockquote>',
)

export type PaypalWalletExperienceContext = typeof PaypalWalletExperienceContextSchema.infer

export const PaypalWalletStoredCredentialSchema = type({
  payment_initiator: PaymentInitiatorSchema,
  'charge_pattern?': type(ChargePatternSchema).and(
    type('unknown').describe(
      'DEPRECATED. Expected business/pricing model for the billing agreement, Please use usage_pattern instead. <b>DEPRECATED</b><br><table><tr><th>See</th></tr><tr><td>usage_pattern</td></tr></table>',
    ),
  ),
  'usage_pattern?': ChargePatternSchema,
  'usage?': StoredPaymentSourceUsageTypeSchema,
}).describe(
  'Provides additional details to process a payment using the PayPal wallet billing agreement or a vaulted payment method that has been stored or is intended to be stored.',
)

export type PaypalWalletStoredCredential = typeof PaypalWalletStoredCredentialSchema.infer

export const PaypalWalletSchema = type({
  'vault_id?': type(VaultIdSchema).and(
    type('unknown').describe(
      'The PayPal-generated ID for the payment_source stored within the Vault.',
    ),
  ),
  'email_address?': type(EmailSchema).and(
    type('unknown').describe('The email address of the PayPal account holder.'),
  ),
  'name?': type(NameSchema).and(
    type('unknown').describe(
      'The name of the PayPal account holder. Supports only the `given_name` and `surname` properties.',
    ),
  ),
  'phone?': type(PhoneWithTypeSchema).and(
    type('unknown').describe(
      'The phone number of the customer. Available only when you enable the **Contact Telephone Number** option in the <a href="https://www.paypal.com/cgi-bin/customerprofileweb?cmd=_profile-website-payments">**Profile & Settings**</a> for the merchant\'s PayPal account. The `phone.phone_number` supports only `national_number`.',
    ),
  ),
  'birth_date?': type(DateNoTimeSchema).and(
    type('unknown').describe('The birth date of the PayPal account holder in `YYYY-MM-DD` format.'),
  ),
  'tax_info?': type(TaxInfoSchema).and(
    type('unknown').describe(
      "The tax information of the PayPal account holder. Required only for Brazilian PayPal account holder's. Both `tax_id` and `tax_id_type` are required.",
    ),
  ),
  'address?': type(AddressPortableSchema).and(
    type('unknown').describe(
      'The address of the PayPal account holder. Supports only the `address_line_1`, `address_line_2`, `admin_area_1`, `admin_area_2`, `postal_code`, and `country_code` properties. Also referred to as the billing address of the customer.',
    ),
  ),
  'attributes?': type(PaypalWalletAttributesSchema).and(
    type('unknown').describe('Additional attributes associated with the use of this wallet.'),
  ),
  'experience_context?': PaypalWalletExperienceContextSchema,
  'billing_agreement_id?': BillingAgreementIdSchema,
  'stored_credential?': PaypalWalletStoredCredentialSchema,
}).describe('A resource that identifies a PayPal Wallet is used for payment.')

export type PaypalWallet = typeof PaypalWalletSchema.infer

export const FullNameSchema = type('string')
  .and(/^[\S\s]*$/)
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
  .describe('The full name representation like Mr J Smith.')

export type FullName = typeof FullNameSchema.infer

export const BancontactRequestSchema = type({
  name: type(FullNameSchema).and(
    type('unknown').describe('The name of the account holder associated with this payment method.'),
  ),
  country_code: type(CountryCode2Schema).and(
    type('unknown').describe('The two-character ISO 3166-1 country code.'),
  ),
  'experience_context?': type(ExperienceContextBaseSchema).and(
    type('unknown').describe(
      'Customizes the payer experience during the approval process for the payment.',
    ),
  ),
}).describe('Information needed to pay using Bancontact.')

export type BancontactRequest = typeof BancontactRequestSchema.infer

export const BlikExperienceContextSchema = type(ExperienceContextBaseSchema)
  .and(
    type({
      'consumer_ip?': type(IpAddressSchema).and(
        type('unknown').describe(
          'The IP address of the consumer. It could be either IPv4 or IPv6.',
        ),
      ),
      'consumer_user_agent?': type('string')
        .and(/^.*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe(
          "The payer's User Agent. For example, Mozilla/5.0 (Macintosh; Intel Mac OS X x.y; rv:42.0).",
        ),
    }),
  )
  .describe('Customizes the payer experience during the approval process for the BLIK payment.')

export type BlikExperienceContext = typeof BlikExperienceContextSchema.infer

export const BlikSeamlessSchema = type({
  auth_code: type('string')
    .and(/^[0-9]{6}$/)
    .narrow((data, ctx) => [...data].length === 6 || ctx.mustBe('exactly 6 characters'))
    .describe('The 6-digit code used to authenticate a consumer within BLIK.'),
}).describe('Information used to pay using BLIK level_0 flow.')

export type BlikSeamless = typeof BlikSeamlessSchema.infer

export const BlikOneClickSchema = type({
  'auth_code?': type('string')
    .and(/^[0-9]{6}$/)
    .narrow((data, ctx) => [...data].length === 6 || ctx.mustBe('exactly 6 characters'))
    .describe('The 6-digit code used to authenticate a consumer within BLIK.'),
  consumer_reference: type('string')
    .and(/^[ -~]{3,64}$/)
    .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      'The merchant generated, unique reference serving as a primary identifier for accounts connected between Blik and a merchant.',
    ),
  'alias_label?': type('string')
    .and(/^[ -~]{8,35}$/)
    .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
    .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
    .describe(
      'A bank defined identifier used as a display name to allow the payer to differentiate between multiple registered bank accounts.',
    ),
  'alias_key?': type('string')
    .and(/^[0-9]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 19 || ctx.mustBe('at most 19 characters'))
    .describe(
      'A Blik-defined identifier for a specific Blik-enabled bank account that is associated with a given merchant. Used only in conjunction with a Consumer Reference.',
    ),
}).describe('Information used to pay using BLIK one-click flow.')

export type BlikOneClick = typeof BlikOneClickSchema.infer

export const BlikRequestSchema = type({
  name: type(FullNameSchema).and(
    type('unknown').describe('The name of the account holder associated with this payment method.'),
  ),
  country_code: type(CountryCode2Schema).and(
    type('unknown').describe('The two-character ISO 3166-1 country code.'),
  ),
  'email?': type(EmailAddressSchema).and(
    type('unknown').describe(
      'The email address of the account holder associated with this payment method.',
    ),
  ),
  'experience_context?': type(BlikExperienceContextSchema).and(
    type('unknown').describe(
      'Customizes the payer experience during the approval process for the payment.',
    ),
  ),
  'level_0?': type(BlikSeamlessSchema).and(
    type('unknown').describe('The level_0 integration flow object.'),
  ),
  'one_click?': type(BlikOneClickSchema).and(
    type('unknown').describe('The one-click integration flow object.'),
  ),
}).describe('Information needed to pay using BLIK.')

export type BlikRequest = typeof BlikRequestSchema.infer

export const EpsRequestSchema = type({
  name: type(FullNameSchema).and(
    type('unknown').describe('The name of the account holder associated with this payment method.'),
  ),
  country_code: type(CountryCode2Schema).and(
    type('unknown').describe('The two-character ISO 3166-1 country code.'),
  ),
  'experience_context?': type(ExperienceContextBaseSchema).and(
    type('unknown').describe(
      'Customizes the payer experience during the approval process for the payment.',
    ),
  ),
}).describe('Information needed to pay using eps.')

export type EpsRequest = typeof EpsRequestSchema.infer

export const GiropayRequestSchema = type({
  name: type(FullNameSchema).and(
    type('unknown').describe('The name of the account holder associated with this payment method.'),
  ),
  country_code: type(CountryCode2Schema).and(
    type('unknown').describe('The two-character ISO 3166-1 country code.'),
  ),
  'experience_context?': type(ExperienceContextBaseSchema).and(
    type('unknown').describe(
      'Customizes the payer experience during the approval process for the payment.',
    ),
  ),
}).describe('Information needed to pay using giropay.')

export type GiropayRequest = typeof GiropayRequestSchema.infer

export const BicSchema = type('string')
  .and(/^[A-Z-a-z0-9]{4}[A-Z-a-z]{2}[A-Z-a-z0-9]{2}([A-Z-a-z0-9]{3})?$/)
  .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
  .narrow((data, ctx) => [...data].length <= 11 || ctx.mustBe('at most 11 characters'))
  .describe(
    'The business identification code (BIC). In payments systems, a BIC is used to identify a specific business, most commonly a bank.',
  )

export type Bic = typeof BicSchema.infer

export const IdealRequestSchema = type({
  name: type(FullNameSchema).and(
    type('unknown').describe('The name of the account holder associated with this payment method.'),
  ),
  country_code: type(CountryCode2Schema).and(
    type('unknown').describe('The two-character ISO 3166-1 country code.'),
  ),
  'bic?': type(BicSchema).and(type('unknown').describe('The bank identification code (BIC).')),
  'experience_context?': type(ExperienceContextBaseSchema).and(
    type('unknown').describe(
      'Customizes the payer experience during the approval process for the payment.',
    ),
  ),
}).describe('Information needed to pay using iDEAL.')

export type IdealRequest = typeof IdealRequestSchema.infer

export const MybankRequestSchema = type({
  name: type(FullNameSchema).and(
    type('unknown').describe('The name of the account holder associated with this payment method.'),
  ),
  country_code: type(CountryCode2Schema).and(
    type('unknown').describe('The two-character ISO 3166-1 country code.'),
  ),
  'experience_context?': type(ExperienceContextBaseSchema).and(
    type('unknown').describe(
      'Customizes the payer experience during the approval process for the payment.',
    ),
  ),
}).describe('Information needed to pay using MyBank.')

export type MybankRequest = typeof MybankRequestSchema.infer

export const P24RequestSchema = type({
  name: type(FullNameSchema).and(
    type('unknown').describe('The name of the account holder associated with this payment method.'),
  ),
  email: type(EmailAddressSchema).and(
    type('unknown').describe(
      'The email address of the account holder associated with this payment method.',
    ),
  ),
  country_code: type(CountryCode2Schema).and(
    type('unknown').describe('The two-character ISO 3166-1 country code.'),
  ),
  'experience_context?': type(ExperienceContextBaseSchema).and(
    type('unknown').describe(
      'Customizes the payer experience during the approval process for the payment.',
    ),
  ),
}).describe('Information needed to pay using P24 (Przelewy24).')

export type P24Request = typeof P24RequestSchema.infer

export const SofortRequestSchema = type({
  name: type(FullNameSchema).and(
    type('unknown').describe('The name of the account holder associated with this payment method.'),
  ),
  country_code: type(CountryCode2Schema).and(
    type('unknown').describe('The two-character ISO 3166-1 country code.'),
  ),
  'experience_context?': type(ExperienceContextBaseSchema).and(
    type('unknown').describe(
      'Customizes the payer experience during the approval process for the payment.',
    ),
  ),
}).describe('Information needed to pay using Sofort.')

export type SofortRequest = typeof SofortRequestSchema.infer

export const TrustlyRequestSchema = type({
  name: type(FullNameSchema).and(
    type('unknown').describe('The name of the account holder associated with this payment method.'),
  ),
  country_code: type(CountryCode2Schema).and(
    type('unknown').describe('The two-character ISO 3166-1 country code.'),
  ),
  email: type(EmailAddressSchema).and(
    type('unknown').describe(
      'The email address of the account holder associated with this payment method.',
    ),
  ),
  'experience_context?': type(ExperienceContextBaseSchema).and(
    type('unknown').describe(
      'Customizes the payer experience during the approval process for the payment.',
    ),
  ),
}).describe('Information needed to pay using Trustly.')

export type TrustlyRequest = typeof TrustlyRequestSchema.infer

export const ApplePayPaymentDataSchema = type({
  'cryptogram?': type('string')
    .and(/^.*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
    .describe(
      'Online payment cryptogram, as defined by 3D Secure. The pattern is defined by an external party and supports Unicode.',
    ),
  'eci_indicator?': type('string')
    .and(/^.*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe(
      'ECI indicator, as defined by 3- Secure. The pattern is defined by an external party and supports Unicode.',
    ),
  'emv_data?': type('string')
    .and(/^.*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
    .describe(
      'Encoded Apple Pay EMV Payment Structure used for payments in China. The pattern is defined by an external party and supports Unicode.',
    ),
  'pin?': type('string')
    .and(/^.*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
    .describe(
      'Bank Key encrypted Apple Pay PIN. The pattern is defined by an external party and supports Unicode.',
    ),
}).describe(
  'Information about the decrypted apple pay payment data for the token like cryptogram, eci indicator.',
)

export type ApplePayPaymentData = typeof ApplePayPaymentDataSchema.infer

export const ApplePayDecryptedTokenDataSchema = type({
  'transaction_amount?': type(MoneySchema).and(
    type('unknown').describe(
      'The transaction amount for the payment that the payer has approved on apple platform.',
    ),
  ),
  tokenized_card: type(CardSchema).and(
    type('unknown').describe('Apple Pay tokenized credit card used to pay.'),
  ),
  'device_manufacturer_id?': type('string')
    .and(/^.*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
    .describe(
      'Apple Pay Hex-encoded device manufacturer identifier. The pattern is defined by an external party and supports Unicode.',
    ),
  'payment_data_type?': type("'3DSECURE' | 'EMV'").describe(
    'Indicates the type of payment data passed, in case of Non China the payment data is 3DSECURE and for China it is EMV.',
  ),
  'payment_data?': type(ApplePayPaymentDataSchema).and(
    type('unknown').describe(
      'Apple Pay payment data object which contains the cryptogram, eci_indicator and other data.',
    ),
  ),
}).describe('Information about the Payment data obtained by decrypting Apple Pay token.')

export type ApplePayDecryptedTokenData = typeof ApplePayDecryptedTokenDataSchema.infer

export const ApplePayAttributesSchema = type({
  'customer?': CustomerSchema,
  'vault?': V3VaultInstructionBaseSchema,
}).describe('Additional attributes associated with apple pay.')

export type ApplePayAttributes = typeof ApplePayAttributesSchema.infer

export const ApplePayExperienceContextSchema = type({
  return_url: type(UrlSchema).and(
    type('unknown').describe(
      'The URL where the customer is redirected after the customer approves the payment.',
    ),
  ),
  cancel_url: type(UrlSchema).and(
    type('unknown').describe(
      'The URL where the customer is redirected after the customer cancels the payment.',
    ),
  ),
}).describe('Customizes the payer experience during the approval process for the payment.')

export type ApplePayExperienceContext = typeof ApplePayExperienceContextSchema.infer

export const ApplePayRequestSchema = type({
  'id?': type('string')
    .and(/^.*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))
    .describe(
      'ApplePay transaction identifier, this will be the unique identifier for this transaction provided by Apple. The pattern is defined by an external party and supports Unicode.',
    ),
  'name?': type(FullNameSchema).and(
    type('unknown').describe('Name on the account holder associated with apple pay.'),
  ),
  'email_address?': type(EmailAddressSchema).and(
    type('unknown').describe('The email address of the account holder associated with apple pay.'),
  ),
  'phone_number?': type(PhoneNumberWithoutCountryCodeSchema).and(
    type('unknown').describe(
      'The phone number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). Supports only the `national_number` property.',
    ),
  ),
  'decrypted_token?': type(ApplePayDecryptedTokenDataSchema).and(
    type('unknown').describe('The decrypted payload details for the apple pay token.'),
  ),
  'stored_credential?': CardStoredCredentialSchema,
  'vault_id?': type(VaultIdSchema).and(
    type('unknown').describe(
      "The PayPal-generated ID for the saved apple pay payment_source. This ID should be stored on the merchant's server so the saved payment source can be used for future transactions.",
    ),
  ),
  'attributes?': ApplePayAttributesSchema,
  'experience_context?': ApplePayExperienceContextSchema,
}).describe('Information needed to pay using ApplePay.')

export type ApplePayRequest = typeof ApplePayRequestSchema.infer

export const PhoneWithNationalRequiredAndCountryCodeSchema = type({
  'country_code?': type('string')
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
}).describe(
  'A structured representation of a phone number conforming to the international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en),requiring the national_number field and optionally supporting the country_code.',
)

export type PhoneWithNationalRequiredAndCountryCode =
  typeof PhoneWithNationalRequiredAndCountryCodeSchema.infer

export const GooglePayCardSchema = type({
  'name?': type('string')
    .and(/^.{1,300}$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
    .describe("The card holder's name as it appears on the card."),
  'number?': type('string')
    .and(/^[0-9]{13,19}$/)
    .narrow((data, ctx) => [...data].length >= 13 || ctx.mustBe('at least 13 characters'))
    .narrow((data, ctx) => [...data].length <= 19 || ctx.mustBe('at most 19 characters'))
    .describe('The primary account number (PAN) for the payment card.'),
  'expiry?': type(DateYearMonthSchema).and(
    type('unknown').describe(
      'The card expiration year and month, in [Internet date format](https://tools.ietf.org/html/rfc3339#section-5.6).',
    ),
  ),
  'last_digits?': type('string')
    .and(/^[0-9]{2,4}$/)
    .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
    .narrow((data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'))
    .describe('The last digits of the payment card.'),
  'type?': type(CardTypeSchema).and(type('unknown').describe('The payment card type.')),
  'brand?': type(CardBrandSchema).and(
    type('unknown').describe('The card brand or network. Typically used in the response.'),
  ),
  'billing_address?': type(AddressPortableSchema).and(
    type('unknown').describe(
      'The billing address for this card. Supports only the `address_line_1`, `address_line_2`, `admin_area_1`, `admin_area_2`, `postal_code`, and `country_code` properties.',
    ),
  ),
}).describe('The payment card used to fund a Google Pay payment. Can be a credit or debit card.')

export type GooglePayCard = typeof GooglePayCardSchema.infer

export const GooglePayDecryptedTokenDataSchema = type({
  'message_id?': type('string')
    .and(/^.*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))
    .describe(
      'A unique ID that identifies the message in case it needs to be revoked or located at a later time.',
    ),
  'message_expiration?': type('string')
    .and(/^\d{13}$/)
    .narrow((data, ctx) => [...data].length === 13 || ctx.mustBe('exactly 13 characters'))
    .describe(
      "Date and time at which the message expires as UTC milliseconds since epoch. Integrators should reject any message that's expired.",
    ),
  payment_method: type("'CARD'").describe(
    'The type of the payment credential. Currently, only CARD is supported.',
  ),
  card: type(GooglePayCardSchema)
    .and('unknown')
    .describe('Google Pay tokenized credit card used to pay.'),
  authentication_method: type("'PAN_ONLY' | 'CRYPTOGRAM_3DS'").describe(
    'Authentication Method which is used for the card transaction.',
  ),
  'cryptogram?': type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
    .describe(
      'Base-64 cryptographic identifier used by card schemes to validate the token verification result. This is a conditionally required field if authentication_method is CRYPTOGRAM_3DS.',
    ),
  'eci_indicator?': type('string')
    .and(/^.*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe(
      'Electronic Commerce Indicator may not always be present. It is only returned for tokens on the Visa card network. This value is passed through in the payment authorization request.',
    ),
}).describe(
  'Details shared by Google for the merchant to be shared with PayPal. This is required to process the transaction using the Google Pay payment method.',
)

export type GooglePayDecryptedTokenData = typeof GooglePayDecryptedTokenDataSchema.infer

export const AssuranceDetailsSchema = type({
  'account_verified?': type('boolean').describe(
    'If true, indicates that Cardholder possession validation has been performed on returned payment credential.',
  ),
  'card_holder_authenticated?': type('boolean').describe(
    'If true, indicates that identification and verifications (ID&V) was performed on the returned payment credential.If false, the same risk-based authentication can be performed as you would for card transactions. This risk-based authentication can include, but not limited to, step-up with 3D Secure protocol if applicable.',
  ),
}).describe(
  'Information about cardholder possession validation and cardholder identification and verifications (ID&V).',
)

export type AssuranceDetails = typeof AssuranceDetailsSchema.infer

export const GooglePayExperienceContextSchema = type({
  return_url: type(UrlSchema).and(
    type('unknown').describe(
      'The URL where the customer is redirected after the customer approves the payment.',
    ),
  ),
  cancel_url: type(UrlSchema).and(
    type('unknown').describe(
      'The URL where the customer is redirected after the customer cancels the payment.',
    ),
  ),
}).describe('Customizes the payer experience during the approval process for the payment.')

export type GooglePayExperienceContext = typeof GooglePayExperienceContextSchema.infer

export const GooglePayRequestSchema = type({
  'name?': type(FullNameSchema).and(
    type('unknown').describe('Name on the account holder associated with Google Pay.'),
  ),
  'email_address?': type(EmailAddressSchema).and(
    type('unknown').describe('The email address of the account holder associated with Google Pay.'),
  ),
  'phone_number?': type(PhoneWithNationalRequiredAndCountryCodeSchema).and(
    type('unknown').describe(
      'The phone number of account holder, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). Supports only the `national_number` property.',
    ),
  ),
  'card?': type(GooglePayCardSchema).and(type('unknown').describe('The payment card information.')),
  'decrypted_token?': type(GooglePayDecryptedTokenDataSchema).and(
    type('unknown').describe('The decrypted payload details for the Google Pay token.'),
  ),
  'assurance_details?': type(AssuranceDetailsSchema).and(
    type('unknown').describe(
      'Information about what validation has been performed on the returned payment credentials.',
    ),
  ),
  'experience_context?': GooglePayExperienceContextSchema,
}).describe('Information needed to pay using Google Pay.')

export type GooglePayRequest = typeof GooglePayRequestSchema.infer

export const VenmoWalletExperienceContextSchema = type({
  'brand_name?': type('string')
    .and(/^.*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 127 || ctx.mustBe('at most 127 characters'))
    .describe(
      'The business name of the merchant. The pattern is defined by an external party and supports Unicode.',
    ),
  'shipping_preference?': type("'GET_FROM_FILE' | 'NO_SHIPPING' | 'SET_PROVIDED_ADDRESS'").describe(
    'The location from which the shipping address is derived.',
  ),
  'order_update_callback_config?': type(CallbackConfigurationSchema).and(
    type('unknown').describe(
      "Merchant provided Order Update callback configuration for Venmo Wallet.Venmo will call back merchant when the specified event occurs.we recommend merchants to pass both the shipping_options and shipping_address callback events. Not supported when `shipping.type` is specified or when 'application_context.shipping_preference' is set as 'NO_SHIPPING' or 'SET_PROVIDED_ADDRESS'.",
    ),
  ),
  'user_action?': type("'CONTINUE' | 'PAY_NOW'").describe(
    'Configures a <strong>Continue</strong> or <strong>Pay Now</strong> checkout flow.',
  ),
}).describe(
  'Customizes the buyer experience during the approval process for payment with Venmo.<blockquote><strong>Note:</strong> Partners and Marketplaces might configure <code>shipping_preference</code> during partner account setup, which overrides the request values.</blockquote>',
)

export type VenmoWalletExperienceContext = typeof VenmoWalletExperienceContextSchema.infer

export const VenmoWalletCustomerSchema = type(CustomerSchema)
  .and(type({}))
  .describe(
    'This object represents a merchant’s customer, allowing them to store contact details, and track all payments associated with the same customer.',
  )

export type VenmoWalletCustomer = typeof VenmoWalletCustomerSchema.infer

export const VaultVenmoWalletBaseSchema = type(V3VaultInstructionBaseSchema)
  .and(
    type({
      'description?': type('string')
        .and(/^[a-zA-Z0-9_'\-., :;\!?"]*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe(
          'The description displayed to Venmo consumer on the approval flow for Venmo, as well as on the Venmo payment token management experience on Venmo.com.',
        ),
      'usage_pattern?': type(
        "'IMMEDIATE' | 'DEFERRED' | 'RECURRING_PREPAID' | 'RECURRING_POSTPAID' | 'THRESHOLD_PREPAID' | 'THRESHOLD_POSTPAID'",
      ).describe('Expected business/pricing model for the billing agreement.'),
      'usage_type?': type("'MERCHANT' | 'PLATFORM'").describe(
        'The usage type associated with the Venmo payment token.',
      ),
      'customer_type?': type("'CONSUMER' | 'BUSINESS'").describe(
        'The customer type associated with the Venmo payment token. This is to indicate whether the customer acting on the merchant / platform is either a business or a consumer.',
      ),
      'permit_multiple_payment_tokens?': type('boolean').describe(
        'Create multiple payment tokens for the same payer, merchant/platform combination. Use this when the customer has not logged in at merchant/platform. The payment token thus generated, can then also be used to create the customer account at merchant/platform. Use this also when multiple payment tokens are required for the same payer, different customer at merchant/platform. This helps to identify customers distinctly even though they may share the same Venmo account.',
      ),
    }),
  )
  .describe(
    'Resource consolidating common request and response attirbutes for vaulting Venmo Wallet.',
  )

export type VaultVenmoWalletBase = typeof VaultVenmoWalletBaseSchema.infer

export const VenmoWalletAttributesSchema = type({
  'customer?': VenmoWalletCustomerSchema,
  'vault?': type(VaultVenmoWalletBaseSchema).and(
    type('unknown').describe(
      'Attributes used to provide the instructions during vaulting of the Venmo Wallet.',
    ),
  ),
}).describe('Additional attributes associated with the use of this Venmo Wallet.')

export type VenmoWalletAttributes = typeof VenmoWalletAttributesSchema.infer

export const VenmoWalletRequestSchema = type({
  'vault_id?': type(VaultIdSchema).and(
    type('unknown').describe(
      "The PayPal-generated ID for the saved Venmo wallet payment_source. This ID should be stored on the merchant's server so the saved payment source can be used for future transactions.",
    ),
  ),
  'email_address?': type(EmailSchema).and(
    type('unknown').describe('The email address of the payer.'),
  ),
  'experience_context?': VenmoWalletExperienceContextSchema,
  'attributes?': type(VenmoWalletAttributesSchema).and(
    type('unknown').describe('Additional attributes associated with the use of this wallet.'),
  ),
}).describe('Information needed to pay using Venmo.')

export type VenmoWalletRequest = typeof VenmoWalletRequestSchema.infer

export const CryptoAccountHolderNameSchema = type({
  'prefix?': type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
    .describe("The prefix, or title, to the account holder's name."),
  given_name: type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
    .describe("When the account holder is a person, the account holder's given, or first, name."),
  surname: type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
    .describe(
      "When the account holder is a person, the account holder's surname or family name. Also known as the last name. Required when the account holder is a person. Use also to store multiple surnames including the matronymic, or mother's, surname.",
    ),
  'middle_name?': type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
    .describe(
      "When the account holder is a person, the account holder's middle name. Use also to store multiple middle names including the patronymic, or father's, middle name.",
    ),
}).describe('Crypto account holder name.')

export type CryptoAccountHolderName = typeof CryptoAccountHolderNameSchema.infer

export const ExperienceContextBaseWithoutBrandShippingSchema = type({
  'locale?': type(LanguageSchema).and(
    type('unknown').describe(
      'The BCP 47-formatted locale of pages that the PayPal payment experience shows. PayPal supports a five-character code. For example, `da-DK`, `he-IL`, `id-ID`, `ja-JP`, `no-NO`, `pt-BR`, `ru-RU`, `sv-SE`, `th-TH`, `zh-CN`, `zh-HK`, or `zh-TW`.',
    ),
  ),
  return_url: type(UrlSchema).and(
    type('unknown').describe(
      'The URL where the customer is redirected after the customer approves the payment.',
    ),
  ),
  cancel_url: type(UrlSchema).and(
    type('unknown').describe(
      'The URL where the customer is redirected after the customer cancels the payment.',
    ),
  ),
}).describe('Customizes the payer experience during the approval process for the payment.')

export type ExperienceContextBaseWithoutBrandShipping =
  typeof ExperienceContextBaseWithoutBrandShippingSchema.infer

export const CryptoRequestSchema = type({
  country_code: type(CountryCodeSchema).and(
    type('unknown').describe('The two-character ISO 3166-1 purchase country code.'),
  ),
  name: type(CryptoAccountHolderNameSchema).and(
    type('unknown').describe('The name of the account holder associated with Crypto wallet.'),
  ),
  experience_context: type(ExperienceContextBaseWithoutBrandShippingSchema).and(
    type('unknown').describe(
      'Customizes the payer experience during the approval process for the payment.',
    ),
  ),
}).describe('Crypto payment used to fund the transaction.')

export type CryptoRequest = typeof CryptoRequestSchema.infer

export const PaymentSourceSchema = type({
  'card?': CardRequestSchema,
  'token?': TokenSchema,
  'paypal?': type(PaypalWalletSchema).and(
    type('unknown').describe(
      'Indicates that PayPal Wallet is the payment source. Main use of this selection is to provide additional instructions associated with this choice like vaulting.',
    ),
  ),
  'bancontact?': type(BancontactRequestSchema).and(
    type('unknown').describe(
      'Bancontact is the most popular online payment in Belgium. [More Details](https://www.bancontact.com/).',
    ),
  ),
  'blik?': type(BlikRequestSchema).and(
    type('unknown').describe(
      'BLIK is a mobile payment system, created by Polish Payment Standard in order to allow millions of users to pay in shops, payout cash in ATMs and make online purchases and payments. [More Details](https://blikmobile.pl/).',
    ),
  ),
  'eps?': type(EpsRequestSchema).and(
    type('unknown').describe(
      'The eps transfer is an online payment method developed by many Austrian banks. [More Details](https://www.eps-ueberweisung.at/).',
    ),
  ),
  'giropay?': type(GiropayRequestSchema).and(
    type('unknown').describe(
      'Giropay is an Internet payment System in Germany, based on online banking. [More Details](https://giropay.de/).',
    ),
  ),
  'ideal?': type(IdealRequestSchema).and(
    type('unknown').describe(
      'The Dutch payment method iDEAL is an online payment method that enables consumers to pay online through their own bank. [More Details](https://www.ideal.nl/).',
    ),
  ),
  'mybank?': type(MybankRequestSchema).and(
    type('unknown').describe(
      'MyBank is an e-authorisation solution which enables safe digital payments and identity authentication through a consumer’s own online banking portal or mobile application. [More Details](https://www.mybank.eu/).',
    ),
  ),
  'p24?': type(P24RequestSchema).and(
    type('unknown').describe(
      'P24 (Przelewy24) is a secure and fast online bank transfer service linked to all the major banks in Poland. [More Details](https://www.przelewy24.pl/).',
    ),
  ),
  'sofort?': type(SofortRequestSchema).and(
    type('unknown').describe(
      'SOFORT Banking is a real-time bank transfer payment method that buyers use to transfer funds directly to merchants from their bank accounts. [More Details](https://www.klarna.com/sofort/).',
    ),
  ),
  'trustly?': type(TrustlyRequestSchema).and(
    type('unknown').describe(
      'Trustly is a payment method that allows customers to shop and pay from their bank account. [More Details](https://www.trustly.net/).',
    ),
  ),
  'apple_pay?': type(ApplePayRequestSchema).and(
    type('unknown').describe(
      'ApplePay payment source, allows buyer to pay using ApplePay, both on Web as well as on Native.',
    ),
  ),
  'google_pay?': type(GooglePayRequestSchema).and(
    type('unknown').describe('Google Pay payment source, allows buyer to pay using Google Pay.'),
  ),
  'venmo?': type(VenmoWalletRequestSchema).and(
    type('unknown').describe(
      'Information needed to indicate that Venmo is being used to fund the payment.',
    ),
  ),
  'crypto?': type(CryptoRequestSchema).and(
    type('unknown').describe('Indicates that Crypto Wallet is the payment source.'),
  ),
}).describe('The payment source definition.')

export type PaymentSource = typeof PaymentSourceSchema.infer

export const PaymentMethodSchema = type({
  'payee_preferred?': PayeePaymentMethodPreferenceSchema,
  'standard_entry_class_code?': type("'TEL' | 'WEB' | 'CCD' | 'PPD'").describe(
    'NACHA (the regulatory body governing the ACH network) requires that API callers (merchants, partners) obtain the consumer’s explicit authorization before initiating a transaction. To stay compliant, you’ll need to make sure that you retain a compliant authorization for each transaction that you originate to the ACH Network using this API. ACH transactions are categorized (using SEC codes) by how you capture authorization from the Receiver (the person whose bank account is being debited or credited). PayPal supports the following SEC codes.',
  ),
}).describe('The customer and merchant payment preferences.')

export type PaymentMethod = typeof PaymentMethodSchema.infer

export const StoredPaymentSourceSchema = type({
  payment_initiator: PaymentInitiatorSchema,
  payment_type: StoredPaymentSourcePaymentTypeSchema,
  'usage?': StoredPaymentSourceUsageTypeSchema,
  'previous_network_transaction_reference?': NetworkTransactionReferenceSchema,
}).describe(
  'Provides additional details to process a payment using a `payment_source` that has been stored or is intended to be stored (also referred to as stored_credential or card-on-file).<br/>Parameter compatibility:<br/><ul><li>`payment_type=ONE_TIME` is compatible only with `payment_initiator=CUSTOMER`.</li><li>`usage=FIRST` is compatible only with `payment_initiator=CUSTOMER`.</li><li>`previous_transaction_reference` or `previous_network_transaction_reference` is compatible only with `payment_initiator=MERCHANT`.</li><li>Only one of the parameters - `previous_transaction_reference` and `previous_network_transaction_reference` - can be present in the request.</li></ul>',
)

export type StoredPaymentSource = typeof StoredPaymentSourceSchema.infer

export const OrderApplicationContextSchema = type({
  'brand_name?': type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 127 || ctx.mustBe('at most 127 characters'))
    .describe(
      'DEPRECATED. The label that overrides the business name in the PayPal account on the PayPal site. The fields in `application_context` are now available in the `experience_context` object under the `payment_source` which supports them (eg. `payment_source.paypal.experience_context.brand_name`). Please specify this field in the `experience_context` object instead of the `application_context` object.',
    ),
  'locale?': type(LanguageSchema).and(
    type('unknown').describe(
      'DEPRECATED. The BCP 47-formatted locale of pages that the PayPal payment experience shows. PayPal supports a five-character code. For example, `da-DK`, `he-IL`, `id-ID`, `ja-JP`, `no-NO`, `pt-BR`, `ru-RU`, `sv-SE`, `th-TH`, `zh-CN`, `zh-HK`, or `zh-TW`.  The fields in `application_context` are now available in the `experience_context` object under the `payment_source` which supports them (eg. `payment_source.paypal.experience_context.locale`). Please specify this field in the `experience_context` object instead of the `application_context` object.',
    ),
  ),
  'landing_page?': type("'LOGIN' | 'BILLING' | 'NO_PREFERENCE'").describe(
    'DEPRECATED. DEPRECATED. The type of landing page to show on the PayPal site for customer checkout.  The fields in `application_context` are now available in the `experience_context` object under the `payment_source` which supports them (eg. `payment_source.paypal.experience_context.landing_page`). Please specify this field in the `experience_context` object instead of the `application_context` object. <b>DEPRECATED</b><br><table><tr><th>See</th><th>Since Version</th></tr><tr><td>payment_source.paypal.experience_context.landing_page</td><td>2.9</td></tr></table>',
  ),
  'shipping_preference?': type("'GET_FROM_FILE' | 'NO_SHIPPING' | 'SET_PROVIDED_ADDRESS'").describe(
    'DEPRECATED. DEPRECATED. The shipping preference:<ul><li>Displays the shipping address to the customer.</li><li>Enables the customer to choose an address on the PayPal site.</li><li>Restricts the customer from changing the address during the payment-approval process.</li></ul>.  The fields in `application_context` are now available in the `experience_context` object under the `payment_source` which supports them (eg. `payment_source.paypal.experience_context.shipping_preference`). Please specify this field in the `experience_context` object instead of the `application_context` object. <b>DEPRECATED</b><br><table><tr><th>See</th><th>Since Version</th></tr><tr><td>payment_source.paypal.experience_context.shipping_preference</td><td>2.9</td></tr></table>',
  ),
  'user_action?': type("'CONTINUE' | 'PAY_NOW'").describe(
    'DEPRECATED. Configures a <strong>Continue</strong> or <strong>Pay Now</strong> checkout flow.  The fields in `application_context` are now available in the `experience_context` object under the `payment_source` which supports them (eg. `payment_source.paypal.experience_context.user_action`). Please specify this field in the `experience_context` object instead of the `application_context` object.',
  ),
  'payment_method?': type(PaymentMethodSchema).and(
    type('unknown').describe(
      'DEPRECATED. The customer and merchant payment preferences. The fields in `application_context` are now available in the `experience_context` object under the `payment_source` which supports them (eg. `payment_source.paypal.experience_context.payment_method_selected`). Please specify this field in the `experience_context` object instead of the `application_context` object..',
    ),
  ),
  'return_url?': type('string.url')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow(
      (data, ctx) => [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
    )
    .describe(
      'DEPRECATED. The URL where the customer is redirected after the customer approves the payment. The fields in `application_context` are now available in the `experience_context` object under the `payment_source` which supports them (eg. `payment_source.paypal.experience_context.return_url`). Please specify this field in the `experience_context` object instead of the `application_context` object.',
    ),
  'cancel_url?': type('string.url')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow(
      (data, ctx) => [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
    )
    .describe(
      'DEPRECATED. The URL where the customer is redirected after the customer cancels the payment. The fields in `application_context` are now available in the `experience_context` object under the `payment_source` which supports them (eg. `payment_source.paypal.experience_context.cancel_url`). Please specify this field in the `experience_context` object instead of the `application_context` object.',
    ),
  'stored_payment_source?': type(StoredPaymentSourceSchema).and(
    type('unknown').describe(
      'DEPRECATED. Provides additional details to process a payment using a `payment_source` that has been stored or is intended to be stored (also referred to as stored_credential or card-on-file).<br/>Parameter compatibility:<br/><ul><li>`payment_type=ONE_TIME` is compatible only with `payment_initiator=CUSTOMER`.</li><li>`usage=FIRST` is compatible only with `payment_initiator=CUSTOMER`.</li><li>`previous_transaction_reference` or `previous_network_transaction_reference` is compatible only with `payment_initiator=MERCHANT`.</li><li>Only one of the parameters - `previous_transaction_reference` and `previous_network_transaction_reference` - can be present in the request.</li></ul>.  The fields in `stored_payment_source` are now available in the `stored_credential` object under the `payment_source` which supports them (eg. `payment_source.card.stored_credential.payment_initiator`). Please specify this field in the `payment_source` object instead of the `application_context` object. <b>DEPRECATED</b><br><table><tr><th>See</th><th>Since Version</th></tr><tr><td>payment_source.card.stored_credential</td><td>2.9</td></tr></table>',
    ),
  ),
}).describe(
  'Customizes the payer experience during the approval process for the payment with PayPal.<blockquote><strong>Note:</strong> Partners and Marketplaces might configure <code>brand_name</code> and <code>shipping_preference</code> during partner account setup, which overrides the request values.</blockquote>',
)

export type OrderApplicationContext = typeof OrderApplicationContextSchema.infer

export const OrderRequestSchema = type({
  intent: CheckoutPaymentIntentSchema,
  'payer?': type(PayerSchema).and(
    type('unknown').describe(
      'DEPRECATED. The customer is also known as the payer. The Payer object was intended to only be used with the `payment_source.paypal` object. In order to make this design more clear, the details in the `payer` object are now available under `payment_source.paypal`. Please use `payment_source.paypal`. <b>DEPRECATED</b><br><table><tr><th>See</th><th>Since Version</th></tr><tr><td>payment_source.paypal</td><td>2.9</td></tr></table>',
    ),
  ),
  purchase_units: type(
    type(
      type(PurchaseUnitRequestSchema).and(
        type('unknown').describe(
          'The purchase unit. Establishes a contract between a payer and the payee.',
        ),
      ),
    ).array(),
  )
    .and(type('1 <= unknown[] <= 10'))
    .describe(
      'An array of purchase units. Each purchase unit establishes a contract between a payer and the payee. Each purchase unit represents either a full or partial order that the payer intends to purchase from the payee.',
    ),
  'payment_source?': PaymentSourceSchema,
  'application_context?': type(OrderApplicationContextSchema).and(
    type('unknown').describe(
      'Customize the payer experience during the approval process for the payment with PayPal.',
    ),
  ),
}).describe('The order request details.')

export type OrderRequest = typeof OrderRequestSchema.infer

export const LinkSchemaSchema = type({
  'additionalItems?': type({}).describe('Any additional items.'),
  'dependencies?': type({}).describe('The dependencies.'),
  'items?': type({}).describe('An item.'),
  'definitions?': type({}).describe('Definitions.'),
  'patternProperties?': type({}).describe('The pattern properties.'),
  'properties?': type({}).describe('The properties.'),
  'allOf?': type(
    type(type({}).describe('A sub-schema against which the data must validate.')).array(),
  )
    .and(type('0 <= unknown[] <= 32767'))
    .describe('An array of sub-schemas. The data must validate against all sub-schemas.'),
  'anyOf?': type(
    type(type({}).describe('A sub-schema against which the data must validate.')).array(),
  )
    .and(type('0 <= unknown[] <= 32767'))
    .describe('An array of sub-schemas. The data must validate against one or more sub-schemas.'),
  'oneOf?': type(
    type(type({}).describe('A sub-schema against which the data must validate.')).array(),
  )
    .and(type('0 <= unknown[] <= 32767'))
    .describe('An array of sub-schemas. The data must validate against one sub-schema.'),
  'not?': type({}).describe('Not.'),
  'links?': type(type(type({}).describe('A link.')).array())
    .and(type('0 <= unknown[] <= 32767'))
    .describe('An array of links.'),
  'fragmentResolution?': type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow(
      (data, ctx) => [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
    )
    .describe('The fragment resolution.'),
  'media?': type({
    'type?': type('string')
      .and(/^[\S\s]*$/)
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow(
        (data, ctx) =>
          [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
      )
      .describe(
        'The media type. See [Multipurpose Internet Mail Extensions (MIME) Part Two: Media Types](https://tools.ietf.org/html/rfc2046).',
      ),
    'binaryEncoding?': type('string')
      .and(/^[\S\s]*$/)
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow(
        (data, ctx) =>
          [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
      )
      .describe(
        'The content-encoding scheme. See [Multipurpose Internet Mail Extensions (MIME) Part One: Format of Internet Message Bodies](https://tools.ietf.org/html/rfc2045).',
      ),
  }).describe('The media type and context-encoding scheme.'),
  'pathStart?': type('string.url')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow(
      (data, ctx) => [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
    )
    .describe("To apply this schema to the instances' URIs, start the URIs with this value."),
}).describe('The request data or link target.')

export type LinkSchema = typeof LinkSchemaSchema.infer

export const LinkDescriptionSchema = type({
  href: type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow(
      (data, ctx) => [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
    )
    .describe(
      'The complete target URL. To make the related call, combine the method with this [URI Template-formatted](https://tools.ietf.org/html/rfc6570) link. For pre-processing, include the `$`, `(`, and `)` characters. The `href` is the key HATEOAS component that links a completed call with a subsequent call.',
    ),
  rel: type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow(
      (data, ctx) => [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
    )
    .describe(
      'The [link relation type](https://tools.ietf.org/html/rfc5988#section-4), which serves as an ID for a link that unambiguously describes the semantics of the link. See [Link Relations](https://www.iana.org/assignments/link-relations/link-relations.xhtml).',
    ),
  'method?': type(
    "'GET' | 'POST' | 'PUT' | 'DELETE' | 'HEAD' | 'CONNECT' | 'OPTIONS' | 'PATCH'",
  ).describe('The HTTP method required to make the related call.'),
  'title?': type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow(
      (data, ctx) => [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
    )
    .describe('The link title.'),
  'mediaType?': type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow(
      (data, ctx) => [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
    )
    .describe(
      'The media type, as defined by [RFC 2046](https://www.ietf.org/rfc/rfc2046.txt). Describes the link target.',
    ),
  'encType?': type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow(
      (data, ctx) => [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
    )
    .describe('The media type in which to submit the request data.'),
  'schema?': type(LinkSchemaSchema).and(
    type('unknown').describe('The schema that describes the request data.'),
  ),
  'targetSchema?': type(LinkSchemaSchema).and(
    type('unknown').describe('The schema that describes the link target.'),
  ),
}).describe('The request-related [HATEOAS link](/api/rest/responses/#hateoas-links) information.')

export type LinkDescription = typeof LinkDescriptionSchema.infer

export const ErrorDetailsSchema = type({
  'field?': type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow(
      (data, ctx) => [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
    )
    .describe(
      "The field that caused the error. If this field is in the body, set this value to the field's JSON pointer value. Required for client-side errors.",
    ),
  'value?': type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow(
      (data, ctx) => [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
    )
    .describe('The value of the field that caused the error.'),
  'location?': type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow(
      (data, ctx) => [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
    )
    .describe(
      'The location of the field that caused the error. Value is `body`, `path`, or `query`.',
    ),
  issue: type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow(
      (data, ctx) => [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
    )
    .describe('The unique, fine-grained application-level error code.'),
  'links?': type(type(type(LinkDescriptionSchema).and('unknown')).array())
    .and(type('1 <= unknown[] <= 4'))
    .describe(
      'An array of request-related [HATEOAS links](/api/rest/responses/#hateoas-links) that are either relevant to the issue by providing additional information or offering potential resolutions.',
    ),
  'description?': type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow(
      (data, ctx) => [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
    )
    .describe(
      'The human-readable description for an issue. The description can change over the lifetime of an API, so clients must not depend on this value.',
    ),
}).describe('The error details. Required for client-side `4XX` errors.')

export type ErrorDetails = typeof ErrorDetailsSchema.infer

export const ErrorSchema = type({
  name: type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow(
      (data, ctx) => [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
    )
    .describe('The human-readable, unique name of the error.'),
  message: type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow(
      (data, ctx) => [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
    )
    .describe('The message that describes the error.'),
  debug_id: type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow(
      (data, ctx) => [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
    )
    .describe('The PayPal internal ID. Used for correlation purposes.'),
  'details?': type(type(type(ErrorDetailsSchema).and('unknown')).array())
    .and(type('0 <= unknown[] <= 32767'))
    .describe('An array of additional details about the error.'),
  'links?': type(type(type(LinkDescriptionSchema).and('unknown')).array())
    .and(type('0 <= unknown[] <= 32767'))
    .describe('An array of request-related [HATEOAS links](/api/rest/responses/#hateoas-links).'),
}).describe('The error details.')

export type Error = typeof ErrorSchema.infer

export const ActivityTimestampsSchema = type({
  'create_time?': type(DateTimeSchema).and(
    type('unknown').describe(
      'The date and time when the transaction occurred, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
    ),
  ),
  'update_time?': type(DateTimeSchema).and(
    type('unknown').describe(
      'The date and time when the transaction was last updated, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
    ),
  ),
}).describe(
  'The date and time stamps that are common to authorized payment, captured payment, and refund transactions.',
)

export type ActivityTimestamps = typeof ActivityTimestampsSchema.infer

export const LiabilityShiftSchema = type("'NO' | 'POSSIBLE' | 'UNKNOWN'").describe(
  "Liability shift indicator. The outcome of the issuer's authentication.",
)

export type LiabilityShift = typeof LiabilityShiftSchema.infer

export const ThreeDSecureAuthenticationResponseSchema = type({
  'authentication_status?': type(ParesStatusSchema).and(
    type('unknown').describe("The outcome of the issuer's authentication."),
  ),
  'enrollment_status?': type(EnrolledSchema).and(
    type('unknown').describe('Status of authentication eligibility.'),
  ),
}).describe('Results of 3D Secure Authentication.')

export type ThreeDSecureAuthenticationResponse =
  typeof ThreeDSecureAuthenticationResponseSchema.infer

export const AuthenticationResponseSchema = type({
  'liability_shift?': LiabilityShiftSchema,
  'three_d_secure?': ThreeDSecureAuthenticationResponseSchema,
}).describe('Results of Authentication such as 3D Secure.')

export type AuthenticationResponse = typeof AuthenticationResponseSchema.infer

export const VaultResponseSchema = type({
  'id?': type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The PayPal-generated ID for the saved payment source.'),
  'status?': type("'VAULTED' | 'CREATED' | 'APPROVED'").describe('The vault status.'),
  'customer?': type(CustomerSchema).and('unknown'),
  'links?': type(
    type(
      type(LinkDescriptionSchema).and(
        type('unknown').describe(
          'A request-related [HATEOAS link](/docs/api/reference/api-responses/#hateoas-links).',
        ),
      ),
    ).array(),
  )
    .and(type('1 <= unknown[] <= 10'))
    .describe('An array of request-related HATEOAS links.'),
}).describe('The details about a saved payment source.')

export type VaultResponse = typeof VaultResponseSchema.infer

export const CardVaultResponseSchema = type(type(VaultResponseSchema).and('unknown'))
  .and(type({ 'customer?': CardCustomerSchema }))
  .describe('The details about a saved Card payment source.')

export type CardVaultResponse = typeof CardVaultResponseSchema.infer

export const CardAttributesResponseSchema = type({ 'vault?': CardVaultResponseSchema }).describe(
  'Additional attributes associated with the use of this card.',
)

export type CardAttributesResponse = typeof CardAttributesResponseSchema.infer

export const CardFromRequestSchema = type({
  'expiry?': type(DateYearMonthSchema).and(
    type('unknown').describe(
      'The card expiration year and month, in [Internet date format](https://tools.ietf.org/html/rfc3339#section-5.6).',
    ),
  ),
  'last_digits?': type('string')
    .and(/^.*[0-9]{2,}.*$/)
    .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
    .narrow((data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'))
    .describe('The last digits of the payment card.'),
}).describe('Representation of card details as received in the request.')

export type CardFromRequest = typeof CardFromRequestSchema.infer

export const BinDetailsSchema = type({
  'bin?': type('string')
    .and(/^[0-9]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters'))
    .describe(
      'The Bank Identification Number (BIN) signifies the number that is being used to identify the granular level details (except the PII information) of the card.',
    ),
  'issuing_bank?': type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('The issuer of the card instrument.'),
  'bin_country_code?': type(CountryCode2Schema).and(
    type('unknown').describe(
      'The [two-character ISO-3166-1 country code](/docs/integration/direct/rest/country-codes/) of the bank.',
    ),
  ),
  'products?': type(
    type(
      type('string')
        .and(/^[\S\s]*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('This value provides the category of the BIN.'),
    ).array(),
  )
    .and(type('1 <= unknown[] <= 256'))
    .describe(
      'The type of card product assigned to the BIN by the issuer. These values are defined by the issuer and may change over time. Some examples include: PREPAID_GIFT, CONSUMER, CORPORATE.',
    ),
}).describe('Bank Identification Number (BIN) details used to fund a payment.')

export type BinDetails = typeof BinDetailsSchema.infer

export const CardResponseSchema = type({
  'name?': type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
    .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
    .describe("The card holder's name as it appears on the card."),
  'last_digits?': type('string')
    .and(/^.*[0-9]{2,}.*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow(
      (data, ctx) => [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
    )
    .describe('The last digits of the payment card.'),
  'brand?': type(CardBrandSchema).and(
    type('unknown').describe('The card brand or network. Typically used in the response.'),
  ),
  'available_networks?': type(type(type(CardBrandSchema).and('unknown')).array())
    .and(type('1 <= unknown[] <= 256'))
    .describe('Array of brands or networks associated with the card.'),
  'type?': type(CardTypeSchema).and(type('unknown').describe('The payment card type.')),
  'authentication_result?': AuthenticationResponseSchema,
  'attributes?': CardAttributesResponseSchema,
  'from_request?': CardFromRequestSchema,
  'expiry?': type(DateYearMonthSchema).and(
    type('unknown').describe(
      'The card expiration year and month, in [Internet date format](https://tools.ietf.org/html/rfc3339#section-5.6).',
    ),
  ),
  'bin_details?': type(BinDetailsSchema).and(
    type('unknown').describe('Bank Identification Number (BIN) details used to fund a payment.'),
  ),
  'stored_credential?': CardStoredCredentialSchema,
}).describe('The payment card to use to fund a payment. Card can be a credit or debit card.')

export type CardResponse = typeof CardResponseSchema.infer

export const Phone3Schema = type({
  national_number: type('string')
    .and(/^[0-9]{1,14}?$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 14 || ctx.mustBe('at most 14 characters'))
    .describe(
      'The national number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). The combined length of the country calling code (CC) and the national number must not be greater than 15 digits. The national number consists of a national destination code (NDC) and subscriber number (SN).',
    ),
}).describe(
  'The phone number in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en).',
)

export type Phone3 = typeof Phone3Schema.infer

export const PaypalWalletVaultResponseSchema = type(type(VaultResponseSchema).and('unknown'))
  .and(type({ 'customer?': PaypalWalletCustomerSchema }))
  .describe('The details about a saved PayPal Wallet payment source.')

export type PaypalWalletVaultResponse = typeof PaypalWalletVaultResponseSchema.infer

export const CobrandedCardSchema = type({
  'labels?': type(
    type(
      type('string')
        .and(/^[\S\s]*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('Label for the cobranded card.'),
    ).array(),
  )
    .and(type('1 <= unknown[] <= 25'))
    .describe('Array of labels for the cobranded card.'),
  'payee?': type(PayeeBaseSchema).and(
    type('unknown').describe('Merchant associated with the purchase.'),
  ),
  'amount?': type(MoneySchema).and(
    type('unknown').describe('Amount that was charged to the cobranded card.'),
  ),
}).describe('Details about the merchant cobranded card used for order purchase.')

export type CobrandedCard = typeof CobrandedCardSchema.infer

export const PaypalWalletAttributesResponseSchema = type({
  'vault?': PaypalWalletVaultResponseSchema,
  'cobranded_cards?': type(type(type(CobrandedCardSchema).and('unknown')).array())
    .and(type('0 <= unknown[] <= 25'))
    .describe(
      'An array of merchant cobranded cards used by buyer to complete an order. This array will be present if a merchant has onboarded their cobranded card with PayPal and provided corresponding label(s).',
    ),
}).describe('Additional attributes associated with the use of a PayPal Wallet.')

export type PaypalWalletAttributesResponse = typeof PaypalWalletAttributesResponseSchema.infer

export const PaypalWalletResponseSchema = type({
  'email_address?': type(EmailSchema).and(
    type('unknown').describe('The email address of the PayPal account holder.'),
  ),
  'account_id?': type(AccountId2Schema).and(
    type('unknown').describe('The PayPal-assigned ID for the PayPal account holder.'),
  ),
  'account_status?': type("'VERIFIED' | 'UNVERIFIED'").describe(
    'The account status indicates whether the buyer has verified the financial details associated with their PayPal account.',
  ),
  'name?': type(NameSchema).and(
    type('unknown').describe(
      'The name of the PayPal account holder. Supports only the `given_name` and `surname` properties.',
    ),
  ),
  'phone_type?': PhoneTypeSchema,
  'phone_number?': type(Phone3Schema).and(
    type('unknown').describe(
      'The phone number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). Available only when you enable the **Contact Telephone Number** option in the <a href="https://www.paypal.com/cgi-bin/customerprofileweb?cmd=_profile-website-payments">**Profile & Settings**</a> for the merchant\'s PayPal account. Supports only the `national_number` property.',
    ),
  ),
  'birth_date?': type(DateNoTimeSchema).and(
    type('unknown').describe('The birth date of the PayPal account holder in `YYYY-MM-DD` format.'),
  ),
  'business_name?': type('string')
    .and(/^.*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
    .describe(
      'The business name of the PayPal account holder (populated for business accounts only)',
    ),
  'tax_info?': type(TaxInfoSchema).and(
    type('unknown').describe(
      "The tax information of the PayPal account holder. Required only for Brazilian PayPal account holder's. Both `tax_id` and `tax_id_type` are required.",
    ),
  ),
  'address?': type(AddressPortableSchema).and(
    type('unknown').describe(
      'The address of the PayPal account holder. Supports only the `address_line_1`, `address_line_2`, `admin_area_1`, `admin_area_2`, `postal_code`, and `country_code` properties. Also referred to as the billing address of the customer.',
    ),
  ),
  'attributes?': PaypalWalletAttributesResponseSchema,
  'stored_credential?': PaypalWalletStoredCredentialSchema,
  'experience_status?': type("'NOT_STARTED' | 'IN_PROGRESS' | 'CANCELED' | 'APPROVED'").describe(
    "This field indicates the status of PayPal's Checkout experience throughout the order lifecycle. The values reflect the current stage of the checkout process.",
  ),
}).describe('The PayPal Wallet response.')

export type PaypalWalletResponse = typeof PaypalWalletResponseSchema.infer

export const ApplePayCardResponseSchema = type(type(CardResponseSchema).and('unknown'))
  .and(
    type({
      'name?': type('string')
        .and(/^[\S\s]*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
        .describe("The card holder's name as it appears on the card."),
      'billing_address?': type(AddressPortableSchema).and(
        type('unknown').describe(
          'The billing address for this card. Supports only the `address_line_1`, `address_line_2`, `admin_area_1`, `admin_area_2`, `postal_code`, and `country_code` properties.',
        ),
      ),
      'country_code?': type(CountryCode2Schema).and(
        type('unknown').describe('The country where the card is issued.'),
      ),
    }),
  )
  .describe('The Card from Apple Pay Wallet used to fund the payment.')

export type ApplePayCardResponse = typeof ApplePayCardResponseSchema.infer

export const IbanLastCharsSchema = type('string')
  .and(/^.*[a-zA-Z0-9]{4}.*$/)
  .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
  .narrow((data, ctx) => [...data].length <= 34 || ctx.mustBe('at most 34 characters'))
  .describe('The last characters of the IBAN used to pay.')

export type IbanLastChars = typeof IbanLastCharsSchema.infer

export const BancontactSchema = type({
  'name?': type(FullNameSchema).and(
    type('unknown').describe('The name of the account holder associated with this payment method.'),
  ),
  'country_code?': type(CountryCode2Schema).and(
    type('unknown').describe('The two-character ISO 3166-1 country code.'),
  ),
  'bic?': type(BicSchema).and(type('unknown').describe('The bank identification code (BIC).')),
  'iban_last_chars?': IbanLastCharsSchema,
  'card_last_digits?': type('string')
    .and(/^[0-9]{4}$/)
    .narrow((data, ctx) => [...data].length === 4 || ctx.mustBe('exactly 4 characters'))
    .describe('The last digits of the card used to fund the Bancontact payment.'),
}).describe('Information used to pay Bancontact.')

export type Bancontact = typeof BancontactSchema.infer

export const BlikOneClickResponseSchema = type({
  'consumer_reference?': type('string')
    .and(/^[ -~]{3,64}$/)
    .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      'The merchant generated, unique reference serving as a primary identifier for accounts connected between Blik and a merchant.',
    ),
}).describe('Information used to pay using BLIK one-click flow.')

export type BlikOneClickResponse = typeof BlikOneClickResponseSchema.infer

export const BlikSchema = type({
  'name?': type(FullNameSchema).and(
    type('unknown').describe('The name of the account holder associated with this payment method.'),
  ),
  'country_code?': type(CountryCode2Schema).and(
    type('unknown').describe('The two-character ISO 3166-1 country code.'),
  ),
  'email?': type(EmailAddressSchema).and(
    type('unknown').describe(
      'The email address of the account holder associated with this payment method.',
    ),
  ),
  'one_click?': type(BlikOneClickResponseSchema).and(
    type('unknown').describe('The one-click integration flow object.'),
  ),
}).describe('Information used to pay using BLIK.')

export type Blik = typeof BlikSchema.infer

export const EpsSchema = type({
  'name?': type(FullNameSchema).and(
    type('unknown').describe('The name of the account holder associated with this payment method.'),
  ),
  'country_code?': type(CountryCode2Schema).and(
    type('unknown').describe('The two-character ISO 3166-1 country code.'),
  ),
  'bic?': type(BicSchema).and(type('unknown').describe('The bank identification code (BIC).')),
}).describe('Information used to pay using eps.')

export type Eps = typeof EpsSchema.infer

export const GiropaySchema = type({
  'name?': type(FullNameSchema).and(
    type('unknown').describe('The name of the account holder associated with this payment method.'),
  ),
  'country_code?': type(CountryCode2Schema).and(
    type('unknown').describe('The two-character ISO 3166-1 country code.'),
  ),
  'bic?': type(BicSchema).and(type('unknown').describe('The bank identification code (BIC).')),
}).describe('Information needed to pay using giropay.')

export type Giropay = typeof GiropaySchema.infer

export const IdealSchema = type({
  'name?': type(FullNameSchema).and(
    type('unknown').describe('The name of the account holder associated with this payment method.'),
  ),
  'country_code?': type(CountryCode2Schema).and(
    type('unknown').describe('The two-character ISO 3166-1 country code.'),
  ),
  'bic?': type(BicSchema).and(type('unknown').describe('The bank identification code (BIC).')),
  'iban_last_chars?': IbanLastCharsSchema,
}).describe('Information used to pay using iDEAL.')

export type Ideal = typeof IdealSchema.infer

export const MybankSchema = type({
  'name?': type(FullNameSchema).and(
    type('unknown').describe('The name of the account holder associated with this payment method.'),
  ),
  'country_code?': type(CountryCode2Schema).and(
    type('unknown').describe('The two-character ISO 3166-1 country code.'),
  ),
  'bic?': type(BicSchema).and(type('unknown').describe('The bank identification code (BIC).')),
  'iban_last_chars?': IbanLastCharsSchema,
}).describe('Information used to pay using MyBank.')

export type Mybank = typeof MybankSchema.infer

export const P24Schema = type({
  'name?': type(FullNameSchema).and(
    type('unknown').describe('The name of the account holder associated with this payment method.'),
  ),
  'email?': type(EmailAddressSchema).and(
    type('unknown').describe(
      'The email address of the account holder associated with this payment method.',
    ),
  ),
  'country_code?': type(CountryCode2Schema).and(
    type('unknown').describe('The two-character ISO 3166-1 country code.'),
  ),
  'payment_descriptor?': type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
    .describe('P24 generated payment description.'),
  'method_id?': type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
    .describe('Numeric identifier of the payment scheme or bank used for the payment.'),
  'method_description?': type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
    .describe('Friendly name of the payment scheme or bank used for the payment.'),
}).describe('Information used to pay using P24(Przelewy24).')

export type P24 = typeof P24Schema.infer

export const SofortSchema = type({
  'name?': type(FullNameSchema).and(
    type('unknown').describe('The name of the account holder associated with this payment method.'),
  ),
  'country_code?': type(CountryCode2Schema).and(
    type('unknown').describe('The two-character ISO 3166-1 country code.'),
  ),
  'bic?': type(BicSchema).and(type('unknown').describe('The bank identification code (BIC).')),
  'iban_last_chars?': IbanLastCharsSchema,
}).describe('Information used to pay using Sofort.')

export type Sofort = typeof SofortSchema.infer

export const TrustlySchema = type({
  'name?': type(FullNameSchema).and(
    type('unknown').describe('The name of the account holder associated with this payment method.'),
  ),
  'country_code?': type(CountryCode2Schema).and(
    type('unknown').describe('The two-character ISO 3166-1 country code.'),
  ),
  'email?': type(EmailAddressSchema).and(
    type('unknown').describe(
      'The email address of the account holder associated with this payment method.',
    ),
  ),
  'bic?': type(BicSchema).and(type('unknown').describe('The bank identification code (BIC).')),
  'iban_last_chars?': IbanLastCharsSchema,
}).describe('Information needed to pay using Trustly.')

export type Trustly = typeof TrustlySchema.infer

export const ApplePayAttributesResponseSchema = type({ 'vault?': VaultResponseSchema }).describe(
  'Additional attributes associated with the use of Apple Pay.',
)

export type ApplePayAttributesResponse = typeof ApplePayAttributesResponseSchema.infer

export const ApplePaySchema = type({
  'id?': type('string')
    .and(/^.*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))
    .describe(
      'ApplePay transaction identifier, this will be the unique identifier for this transaction provided by Apple. The pattern is defined by an external party and supports Unicode.',
    ),
  'token?': type('string')
    .and(/^.*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'))
    .describe(
      'Encrypted ApplePay token, containing card information. This token would be base64encoded. The pattern is defined by an external party and supports Unicode.',
    ),
  'name?': type(FullNameSchema).and(type('unknown').describe('Name on the wallet.')),
  'email_address?': type(EmailAddressSchema).and(
    type('unknown').describe(
      'The email address of the account holder associated with this payment method.',
    ),
  ),
  'phone_number?': type(PhoneSchema).and(
    type('unknown').describe(
      'The phone number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). Supports only the `national_number` property.',
    ),
  ),
  'card?': type(ApplePayCardResponseSchema).and(
    type('unknown').describe('The payment card information.'),
  ),
  'attributes?': type(ApplePayAttributesResponseSchema).and(
    type('unknown').describe('Additional attributes associated with apple pay.'),
  ),
  'stored_credential?': CardStoredCredentialSchema,
}).describe('Information needed to pay using ApplePay.')

export type ApplePay = typeof ApplePaySchema.infer

export const GooglePayCardResponseSchema = type({
  'name?': type('string')
    .and(/^.{1,300}$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
    .describe("The card holder's name as it appears on the card."),
  'last_digits?': type('string')
    .and(/^[0-9]{2,4}$/)
    .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
    .narrow((data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'))
    .describe('The last digits of the payment card.'),
  'type?': type(CardTypeSchema).and(type('unknown').describe('The payment card type.')),
  'brand?': type(CardBrandSchema).and(
    type('unknown').describe('The card brand or network. Typically used in the response.'),
  ),
  'billing_address?': type(AddressPortableSchema).and(
    type('unknown').describe(
      'The billing address for this card. Supports only the `address_line_1`, `address_line_2`, `admin_area_1`, `admin_area_2`, `postal_code`, and `country_code` properties.',
    ),
  ),
  'authentication_result?': AuthenticationResponseSchema,
}).describe(
  'The payment card to use to fund a Google Pay payment response. Can be a credit or debit card.',
)

export type GooglePayCardResponse = typeof GooglePayCardResponseSchema.infer

export const GooglePaySchema = type({
  'name?': type(FullNameSchema).and(
    type('unknown').describe('Name on the account holder associated with Google Pay.'),
  ),
  'email_address?': type(EmailAddressSchema).and(
    type('unknown').describe('The email address of the account holder associated with Google Pay.'),
  ),
  'phone_number?': type(PhoneWithNationalRequiredAndCountryCodeSchema).and(
    type('unknown').describe(
      'The phone number of account holder, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). Supports only the `national_number` property.',
    ),
  ),
  'card?': type(GooglePayCardResponseSchema).and(
    type('unknown').describe('The Card from Google Pay Wallet used to fund the payment.'),
  ),
}).describe('Google Pay Wallet payment data.')

export type GooglePay = typeof GooglePaySchema.infer

export const VenmoVaultResponseSchema = type(type(VaultResponseSchema).and('unknown'))
  .and(type({ 'customer?': VenmoWalletCustomerSchema }))
  .describe('The details about a saved venmo payment source.')

export type VenmoVaultResponse = typeof VenmoVaultResponseSchema.infer

export const VenmoWalletAttributesResponseSchema = type({
  'vault?': VenmoVaultResponseSchema,
}).describe('Additional attributes associated with the use of a Venmo Wallet.')

export type VenmoWalletAttributesResponse = typeof VenmoWalletAttributesResponseSchema.infer

export const VenmoWalletResponseSchema = type({
  'email_address?': type(EmailSchema).and(
    type('unknown').describe('The email address of the payer.'),
  ),
  'account_id?': type(AccountId2Schema).and(
    type('unknown').describe(
      "This is an immutable system-generated id for a user's Venmo account.",
    ),
  ),
  'user_name?': type('string')
    .and(/^[-a-zA-Z0-9_]*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('The Venmo user name chosen by the user, also know as a Venmo handle.'),
  'name?': type(NameSchema).and(
    type('unknown').describe(
      'The name associated with the Venmo account. Supports only the `given_name` and `surname` properties.',
    ),
  ),
  'phone_number?': type(Phone3Schema).and(
    type('unknown').describe(
      'The phone number associated with the Venmo account, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). Supports only the `national_number` property.',
    ),
  ),
  'address?': type(AddressPortableSchema).and(
    type('unknown').describe(
      'The address of the payer. Supports only the `address_line_1`, `address_line_2`, `admin_area_1`, `admin_area_2`, `postal_code`, and `country_code` properties. Also referred to as the billing address of the customer.',
    ),
  ),
  'return_flow?': type("'AUTO' | 'MANUAL'").describe(
    'Merchant preference on how the buyer can navigate back to merchant website post approving the transaction on the Venmo App.',
  ),
  'attributes?': VenmoWalletAttributesResponseSchema,
}).describe('Venmo wallet response.')

export type VenmoWalletResponse = typeof VenmoWalletResponseSchema.infer

export const CryptoSchema = type({
  'country_code?': type(CountryCodeSchema).and(
    type('unknown').describe('The two-character ISO 3166-1 purchase country code.'),
  ),
  'name?': type(CryptoAccountHolderNameSchema).and(
    type('unknown').describe('The name of the account holder associated with Crypto wallet.'),
  ),
  'experience_context?': type(ExperienceContextBaseSchema).and(
    type('unknown').describe(
      'Customizes the payer experience during the approval process for the payment.',
    ),
  ),
}).describe('Pay With Crypto details response object.')

export type Crypto = typeof CryptoSchema.infer

export const PaymentSourceResponseSchema = type({
  'card?': CardResponseSchema,
  'paypal?': PaypalWalletResponseSchema,
  'bancontact?': BancontactSchema,
  'blik?': BlikSchema,
  'eps?': EpsSchema,
  'giropay?': GiropaySchema,
  'ideal?': IdealSchema,
  'mybank?': MybankSchema,
  'p24?': P24Schema,
  'sofort?': SofortSchema,
  'trustly?': TrustlySchema,
  'apple_pay?': ApplePaySchema,
  'google_pay?': GooglePaySchema,
  'venmo?': VenmoWalletResponseSchema,
  'crypto?': CryptoSchema,
}).describe('The payment source used to fund the payment.')

export type PaymentSourceResponse = typeof PaymentSourceResponseSchema.infer

export const ItemSchema = type({
  name: type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 127 || ctx.mustBe('at most 127 characters'))
    .describe('The item name or title.'),
  unit_amount: type(MoneySchema).and(
    type('unknown').describe(
      'The item price or rate per unit. If you specify <code>unit_amount</code>, <code>purchase_units[].amount.breakdown.item_total</code> is required. Must equal <code>unit_amount * quantity</code> for all items. <code>unit_amount.value</code> can not be a negative number.',
    ),
  ),
  'tax?': type(MoneySchema).and(
    type('unknown').describe(
      'The item tax for each unit. If <code>tax</code> is specified, <code>purchase_units[].amount.breakdown.tax_total</code> is required. Must equal <code>tax * quantity</code> for all items. <code>tax.value</code> can not be a negative number.',
    ),
  ),
  quantity: type('string')
    .and(/^[1-9][0-9]{0,9}$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
    .describe('The item quantity. Must be a whole number.'),
  'description?': type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
    .describe('The detailed item description.'),
  'sku?': type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 127 || ctx.mustBe('at most 127 characters'))
    .describe('The stock keeping unit (SKU) for the item.'),
  'url?': type('string.url')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
    .describe(
      'The URL to the item being purchased. Visible to buyer and used in buyer experiences.',
    ),
  'category?': type("'DIGITAL_GOODS' | 'PHYSICAL_GOODS' | 'DONATION'").describe(
    'The item category type.',
  ),
  'image_url?': type('string.url')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
    .describe(
      "The URL of the item's image. File type and size restrictions apply. An image that violates these restrictions will not be honored.",
    ),
  'upc?': type(UniversalProductCodeSchema).and(
    type('unknown').describe('The Universal Product Code of the item.'),
  ),
  'billing_plan?': OrderBillingPlanSchema,
}).describe('The details for the items to be purchased.')

export type Item = typeof ItemSchema.infer

export const TrackerStatusSchema = type("'CANCELLED' | 'SHIPPED'").describe(
  'The status of the item shipment.',
)

export type TrackerStatus = typeof TrackerStatusSchema.infer

export const TrackerItemSchema = type({
  'name?': type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 127 || ctx.mustBe('at most 127 characters'))
    .describe('The item name or title.'),
  'quantity?': type('string')
    .and(/^[1-9][0-9]{0,9}$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
    .describe('The item quantity. Must be a whole number.'),
  'sku?': type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 127 || ctx.mustBe('at most 127 characters'))
    .describe('The stock keeping unit (SKU) for the item. This can contain unicode characters.'),
  'url?': type('string.url')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
    .describe(
      'The URL to the item being purchased. Visible to buyer and used in buyer experiences.',
    ),
  'image_url?': type('string.url')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
    .describe(
      "The URL of the item's image. File type and size restrictions apply. An image that violates these restrictions will not be honored.",
    ),
  'upc?': type(UniversalProductCodeSchema).and(
    type('unknown').describe('The Universal Product Code of the item.'),
  ),
}).describe('The details of the items in the shipment.')

export type TrackerItem = typeof TrackerItemSchema.infer

export const LinkSchema2Schema = type({
  'additionalItems?': type({}).describe('Any additional items.'),
  'dependencies?': type({}).describe('Any Dependencies.'),
  'items?': type({}).describe('An item.'),
  'definitions?': type({}).describe('Definitions.'),
  'patternProperties?': type({}).describe('The pattern properties.'),
  'properties?': type({}).describe('Properties.'),
  'allOf?': type(
    type(type({}).describe('A sub-schema against which the data must validate.')).array(),
  )
    .and(type('0 <= unknown[] <= 32767'))
    .describe('An array of sub-schemas. The data must validate against all sub-schemas.'),
  'anyOf?': type(
    type(type({}).describe('A sub-schema against which the data must validate.')).array(),
  )
    .and(type('0 <= unknown[] <= 32767'))
    .describe('An array of sub-schemas. The data must validate against one or more sub-schemas.'),
  'oneOf?': type(
    type(type({}).describe('A sub-schema against which the data must validate.')).array(),
  )
    .and(type('0 <= unknown[] <= 32767'))
    .describe('An array of sub-schemas. The data must validate against one sub-schema.'),
  'not?': type({}).describe('Not.'),
  'links?': type(type(type({}).describe('A link.')).array())
    .and(type('0 <= unknown[] <= 32767'))
    .describe('An array of links.'),
  'fragmentResolution?': type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow(
      (data, ctx) => [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
    )
    .describe('The fragment resolution.'),
  'media?': type({
    'type?': type('string')
      .and(/^[\S\s]*$/)
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow(
        (data, ctx) =>
          [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
      )
      .describe(
        'The media type. See [Multipurpose Internet Mail Extensions (MIME) Part Two: Media Types](https://tools.ietf.org/html/rfc2046).',
      ),
    'binaryEncoding?': type('string')
      .and(/^[\S\s]*$/)
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow(
        (data, ctx) =>
          [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
      )
      .describe(
        'The content-encoding scheme. See [Multipurpose Internet Mail Extensions (MIME) Part One: Format of Internet Message Bodies](https://tools.ietf.org/html/rfc2045).',
      ),
  }).describe('The media type and context-encoding scheme.'),
  'pathStart?': type('string.url')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow(
      (data, ctx) => [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
    )
    .describe("To apply this schema to the instances' URIs, start the URIs with this value."),
}).describe('The request data or link target.')

export type LinkSchema2 = typeof LinkSchema2Schema.infer

export const LinkDescription2Schema = type({
  href: type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow(
      (data, ctx) => [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
    )
    .describe(
      'The complete target URL. To make the related call, combine the method with this [URI Template-formatted](https://tools.ietf.org/html/rfc6570) link. For pre-processing, include the `$`, `(`, and `)` characters. The `href` is the key HATEOAS component that links a completed call with a subsequent call.',
    ),
  rel: type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow(
      (data, ctx) => [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
    )
    .describe(
      'The [link relation type](https://tools.ietf.org/html/rfc5988#section-4), which serves as an ID for a link that unambiguously describes the semantics of the link. See [Link Relations](https://www.iana.org/assignments/link-relations/link-relations.xhtml).',
    ),
  'method?': type(
    "'GET' | 'POST' | 'PUT' | 'DELETE' | 'HEAD' | 'CONNECT' | 'OPTIONS' | 'PATCH'",
  ).describe('The HTTP method required to make the related call.'),
  'title?': type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow(
      (data, ctx) => [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
    )
    .describe('The link title.'),
  'mediaType?': type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow(
      (data, ctx) => [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
    )
    .describe(
      'The media type, as defined by [RFC 2046](https://www.ietf.org/rfc/rfc2046.txt). Describes the link target.',
    ),
  'encType?': type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow(
      (data, ctx) => [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
    )
    .describe('The media type in which to submit the request data.'),
  'schema?': type(LinkSchema2Schema).and(
    type('unknown').describe('The schema that describes the request data.'),
  ),
  'targetSchema?': type(LinkSchema2Schema).and(
    type('unknown').describe('The schema that describes the link target.'),
  ),
}).describe('The request-related [HATEOAS link](/api/rest/responses/#hateoas-links) information.')

export type LinkDescription2 = typeof LinkDescription2Schema.infer

export const TrackerSchema = type(
  type({
    'id?': type('string')
      .and(/^[\S\s]*$/)
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow(
        (data, ctx) =>
          [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
      )
      .describe('The tracker id.'),
    'status?': TrackerStatusSchema,
    'items?': type(
      type(type(TrackerItemSchema).and(type('unknown').describe('Items in a shipment.'))).array(),
    )
      .and(type('0 <= unknown[] <= 32767'))
      .describe('An array of details of items in the shipment.'),
    'links?': type(
      type(
        type(LinkDescription2Schema).and(
          type('unknown').describe(
            'A request-related [HATEOAS link](/api/rest/responses/#hateoas-links).',
          ),
        ),
      ).array(),
    )
      .and(type('0 <= unknown[] <= 32767'))
      .describe('An array of request-related HATEOAS links.'),
  }),
)
  .and(ActivityTimestampsSchema)
  .describe('The tracking response on creation of tracker.')

export type Tracker = typeof TrackerSchema.infer

export const ShippingWithTrackingDetailsSchema = type(ShippingDetailSchema)
  .and(
    type({
      'phone_number?': type(PhoneWithNationalRequiredAndCountryCodeSchema).and(
        type('unknown').describe(
          'The phone number of the recipient of the shipped items, which may belong to either the payer, or an alternate contact, for delivery.',
        ),
      ),
      'trackers?': type(type(TrackerSchema).array())
        .and(type('0 <= unknown[] <= 32767'))
        .describe('An array of trackers for a transaction.'),
    }),
  )
  .describe('The order shipping details.')

export type ShippingWithTrackingDetails = typeof ShippingWithTrackingDetailsSchema.infer

export const AuthorizationStatusDetailsSchema = type({
  'reason?': type("'PENDING_REVIEW' | 'DECLINED_BY_RISK_FRAUD_FILTERS'").describe(
    'The reason why the authorized status is `PENDING`.',
  ),
}).describe('The details of the authorized payment status.')

export type AuthorizationStatusDetails = typeof AuthorizationStatusDetailsSchema.infer

export const AuthorizationStatusSchema = type({
  'status?': type(
    "'CREATED' | 'CAPTURED' | 'DENIED' | 'PARTIALLY_CAPTURED' | 'VOIDED' | 'PENDING'",
  ).describe('The status for the authorized payment.'),
  'status_details?': type(AuthorizationStatusDetailsSchema).and(
    type('unknown').describe('The details of the authorized order pending status.'),
  ),
}).describe('The status fields and status details for an authorized payment.')

export type AuthorizationStatus = typeof AuthorizationStatusSchema.infer

export const SellerProtectionSchema = type({
  'status?': type("'ELIGIBLE' | 'PARTIALLY_ELIGIBLE' | 'NOT_ELIGIBLE'").describe(
    'Indicates whether the transaction is eligible for seller protection. For information, see [PayPal Seller Protection for Merchants](https://www.paypal.com/us/webapps/mpp/security/seller-protection).',
  ),
  'dispute_categories?': type(
    type(
      type("'ITEM_NOT_RECEIVED' | 'UNAUTHORIZED_TRANSACTION'").describe(
        'The condition that is covered for the transaction.',
      ),
    ).array(),
  )
    .and(type('0 <= unknown[] <= 32767'))
    .describe('An array of conditions that are covered for the transaction.'),
}).describe(
  'The level of protection offered as defined by [PayPal Seller Protection for Merchants](https://www.paypal.com/us/webapps/mpp/security/seller-protection).',
)

export type SellerProtection = typeof SellerProtectionSchema.infer

export const AuthorizationSchema = type(
  type(AuthorizationStatusSchema).and(
    type({
      'id?': type('string')
        .and(/^[\S\s]*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        )
        .describe('The PayPal-generated ID for the authorized payment.'),
      'amount?': type(AmountWithBreakdownSchema).and(
        type('unknown').describe('The amount for this authorized payment.'),
      ),
      'invoice_id?': type('string')
        .and(/^[\S\s]*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        )
        .describe(
          "The API caller-provided external invoice number for this order. Appears in both the payer's transaction history and the emails that the payer receives.",
        ),
      'custom_id?': type('string')
        .and(/^[\S\s]*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          'The API caller-provided external ID. Used to reconcile API caller-initiated transactions with PayPal transactions. Appears in transaction and settlement reports.',
        ),
      'network_transaction_reference?': NetworkTransactionSchema,
      'seller_protection?': type(SellerProtectionSchema).and('unknown'),
      'expiration_time?': type(DateTimeSchema).and(
        type('unknown').describe(
          'The date and time when the authorized payment expires, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
        ),
      ),
      'links?': type(type(type(LinkDescription2Schema).and('unknown')).array())
        .and(type('0 <= unknown[] <= 32767'))
        .describe(
          'An array of related [HATEOAS links](/docs/api/reference/api-responses/#hateoas-links).',
        ),
    }),
  ),
)
  .and(ActivityTimestampsSchema)
  .describe('The authorized payment transaction.')

export type Authorization = typeof AuthorizationSchema.infer

export const ProcessorResponseSchema = type({
  'avs_code?': type
    .enumerated(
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
    )
    .describe(
      'The address verification code for Visa, Discover, Mastercard, or American Express transactions.',
    ),
  'cvv_code?': type(
    "'E' | 'I' | 'M' | 'N' | 'P' | 'S' | 'U' | 'X' | 'All others' | '0' | '1' | '2' | '3' | '4'",
  ).describe(
    'The card verification value code for for Visa, Discover, Mastercard, or American Express.',
  ),
  'response_code?': type
    .enumerated(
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
    )
    .describe('Processor response code for the non-PayPal payment processor errors.'),
  'payment_advice_code?': type(
    "'01' | '02' | '03' | '04' | '21' | '22' | '24' | '25' | '26' | '27' | '28' | '29' | '30' | '40' | '43'",
  ).describe(
    'The declined payment transactions might have payment advice codes. The card networks, like Visa and Mastercard, return payment advice codes.',
  ),
}).describe(
  'The processor response information for payment requests, such as direct credit card transactions.',
)

export type ProcessorResponse = typeof ProcessorResponseSchema.infer

export const AuthorizationWithAdditionalDataSchema = type(AuthorizationSchema)
  .and(
    type({
      'processor_response?': type(ProcessorResponseSchema).and(
        type('unknown').describe('The processor response for card transactions.'),
      ),
    }),
  )
  .describe(
    'The authorization with additional payment details, such as risk assessment and processor response. These details are populated only for certain payment methods.',
  )

export type AuthorizationWithAdditionalData = typeof AuthorizationWithAdditionalDataSchema.infer

export const CaptureStatusDetailsSchema = type({
  'reason?': type(
    "'BUYER_COMPLAINT' | 'CHARGEBACK' | 'ECHECK' | 'INTERNATIONAL_WITHDRAWAL' | 'OTHER' | 'PENDING_REVIEW' | 'RECEIVING_PREFERENCE_MANDATES_MANUAL_ACTION' | 'REFUNDED' | 'TRANSACTION_APPROVED_AWAITING_FUNDING' | 'UNILATERAL' | 'VERIFICATION_REQUIRED' | 'DECLINED_BY_RISK_FRAUD_FILTERS'",
  ).describe('The reason why the captured payment status is `PENDING` or `DENIED`.'),
}).describe('The details of the captured payment status.')

export type CaptureStatusDetails = typeof CaptureStatusDetailsSchema.infer

export const CaptureStatusSchema = type({
  'status?': type(
    "'COMPLETED' | 'DECLINED' | 'PARTIALLY_REFUNDED' | 'PENDING' | 'REFUNDED' | 'FAILED'",
  ).describe('The status of the captured payment.'),
  'status_details?': type(CaptureStatusDetailsSchema).and(
    type('unknown').describe('The details of the captured payment status.'),
  ),
}).describe('The status and status details of a captured payment.')

export type CaptureStatus = typeof CaptureStatusSchema.infer

export const ExchangeRateSchema = type({
  'source_currency?': type(CurrencyCodeSchema).and(
    type('unknown').describe('The source currency from which to convert an amount.'),
  ),
  'target_currency?': type(CurrencyCodeSchema).and(
    type('unknown').describe('The target currency to which to convert an amount.'),
  ),
  'value?': type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow(
      (data, ctx) => [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
    )
    .describe(
      'The target currency amount. Equivalent to one unit of the source currency. Formatted as integer or decimal value with one to 15 digits to the right of the decimal point.',
    ),
}).describe(
  'The exchange rate that determines the amount to convert from one currency to another currency.',
)

export type ExchangeRate = typeof ExchangeRateSchema.infer

export const SellerReceivableBreakdownSchema = type({
  gross_amount: type(MoneySchema).and(
    type('unknown').describe(
      'The amount for this captured payment in the currency of the transaction.',
    ),
  ),
  'paypal_fee?': type(MoneySchema).and(
    type('unknown').describe(
      'The applicable fee for this captured payment in the currency of the transaction.',
    ),
  ),
  'paypal_fee_in_receivable_currency?': type(MoneySchema).and(
    type('unknown').describe(
      "The applicable fee for this captured payment in the receivable currency. Returned only in cases the fee is charged in the receivable currency. Example 'CNY'.",
    ),
  ),
  'net_amount?': type(MoneySchema).and(
    type('unknown').describe(
      'The net amount that the payee receives for this captured payment in their PayPal account. The net amount is computed as <code>gross_amount</code> minus the <code>paypal_fee</code> minus the <code>platform_fees</code>.',
    ),
  ),
  'receivable_amount?': type(MoneySchema).and(
    type('unknown').describe(
      "The net amount that is credited to the payee's PayPal account. Returned only when the currency of the captured payment is different from the currency of the PayPal account where the payee wants to credit the funds. The amount is computed as <code>net_amount</code> times <code>exchange_rate</code>.",
    ),
  ),
  'exchange_rate?': type(ExchangeRateSchema).and(
    type('unknown').describe(
      "The exchange rate that determines the amount that is credited to the payee's PayPal account. Returned when the currency of the captured payment is different from the currency of the PayPal account where the payee wants to credit the funds.",
    ),
  ),
  'platform_fees?': type(type(type(PlatformFeeSchema).and('unknown')).array())
    .and(type('0 <= unknown[] <= 1'))
    .describe(
      'An array of platform or partner fees, commissions, or brokerage fees that associated with the captured payment.',
    ),
}).describe(
  'The detailed breakdown of the capture activity. This is not available for transactions that are in pending state.',
)

export type SellerReceivableBreakdown = typeof SellerReceivableBreakdownSchema.infer

export const CaptureSchema = type(
  type(CaptureStatusSchema).and(
    type({
      'id?': type('string')
        .and(/^[\S\s]*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        )
        .describe('The PayPal-generated ID for the captured payment.'),
      'amount?': type(AmountWithBreakdownSchema).and(
        type('unknown').describe('The amount for this captured payment.'),
      ),
      'invoice_id?': type('string')
        .and(/^[\S\s]*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        )
        .describe(
          "The API caller-provided external invoice number for this order. Appears in both the payer's transaction history and the emails that the payer receives.",
        ),
      'custom_id?': type('string')
        .and(/^[\S\s]*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          'The API caller-provided external ID. Used to reconcile API caller-initiated transactions with PayPal transactions. Appears in transaction and settlement reports.',
        ),
      'network_transaction_reference?': NetworkTransactionSchema,
      'seller_protection?': type(SellerProtectionSchema).and('unknown'),
      'final_capture?': type('boolean').describe(
        'Indicates whether you can make additional captures against the authorized payment. Set to `true` if you do not intend to capture additional payments against the authorization. Set to `false` if you intend to capture additional payments against the authorization.',
      ),
      'seller_receivable_breakdown?': type(SellerReceivableBreakdownSchema).and('unknown'),
      'disbursement_mode?': DisbursementModeSchema,
      'links?': type(type(type(LinkDescription2Schema).and('unknown')).array())
        .and(type('0 <= unknown[] <= 32767'))
        .describe(
          'An array of related [HATEOAS links](/docs/api/reference/api-responses/#hateoas-links).',
        ),
      'processor_response?': type(ProcessorResponseSchema).and(
        type('unknown').describe(
          'An object that provides additional processor information for a direct credit card transaction.',
        ),
      ),
    }),
  ),
)
  .and(ActivityTimestampsSchema)
  .describe('A captured payment.')

export type Capture = typeof CaptureSchema.infer

export const RefundStatusDetailsSchema = type({
  'reason?': type("'ECHECK'").describe(
    'The reason why the refund has the `PENDING` or `FAILED` status.',
  ),
}).describe('The details of the refund status.')

export type RefundStatusDetails = typeof RefundStatusDetailsSchema.infer

export const RefundStatusSchema = type({
  'status?': type("'CANCELLED' | 'FAILED' | 'PENDING' | 'COMPLETED'").describe(
    'The status of the refund.',
  ),
  'status_details?': type(RefundStatusDetailsSchema).and(
    type('unknown').describe('The details of the refund status.'),
  ),
}).describe('The refund status with details.')

export type RefundStatus = typeof RefundStatusSchema.infer

export const NetAmountBreakdownItemSchema = type({
  'payable_amount?': type(MoneySchema).and(
    type('unknown').describe("The net amount debited from the merchant's PayPal account."),
  ),
  'converted_amount?': type(MoneySchema).and(
    type('unknown').describe('The converted payable amount.'),
  ),
  'exchange_rate?': type(ExchangeRateSchema).and(
    type('unknown').describe(
      "The exchange rate that determines the amount that was debited from the merchant's PayPal account.",
    ),
  ),
}).describe(
  'The net amount. Returned when the currency of the refund is different from the currency of the PayPal account where the merchant holds their funds.',
)

export type NetAmountBreakdownItem = typeof NetAmountBreakdownItemSchema.infer

export const RefundSchema = type(
  type(RefundStatusSchema).and(
    type({
      'id?': type('string')
        .and(/^[\S\s]*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        )
        .describe('The PayPal-generated ID for the refund.'),
      'amount?': type(MoneySchema).and(
        type('unknown').describe('The amount that the payee refunded to the payer.'),
      ),
      'invoice_id?': type('string')
        .and(/^[\S\s]*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        )
        .describe(
          "The API caller-provided external invoice number for this order. Appears in both the payer's transaction history and the emails that the payer receives.",
        ),
      'custom_id?': type('string')
        .and(/^[A-Za-z0-9-_.,]*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          'The API caller-provided external ID. Used to reconcile API caller-initiated transactions with PayPal transactions. Appears in transaction and settlement reports.',
        ),
      'acquirer_reference_number?': type('string')
        .and(/^[a-zA-Z0-9]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
        .describe(
          'Reference ID issued for the card transaction. This ID can be used to track the transaction across processors, card brands and issuing banks.',
        ),
      'note_to_payer?': type('string')
        .and(/^[\S\s]*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        )
        .describe(
          "The reason for the refund. Appears in both the payer's transaction history and the emails that the payer receives.",
        ),
      'seller_payable_breakdown?': type({
        'gross_amount?': type(MoneySchema).and(
          type('unknown').describe('The amount that the payee refunded to the payer.'),
        ),
        'paypal_fee?': type(MoneySchema).and(
          type('unknown').describe(
            'The PayPal fee that was refunded to the payer in the currency of the transaction. This fee might not match the PayPal fee that the payee paid when the payment was captured.',
          ),
        ),
        'paypal_fee_in_receivable_currency?': type(MoneySchema).and(
          type('unknown').describe(
            "The PayPal fee that was refunded to the payer in the receivable currency. Returned only in cases when the receivable currency is different from transaction currency. Example 'CNY'.",
          ),
        ),
        'net_amount?': type(MoneySchema).and(
          type('unknown').describe(
            "The net amount that the payee's account is debited in the transaction currency. The net amount is calculated as <code>gross_amount</code> minus <code>paypal_fee</code> minus <code>platform_fees</code>.",
          ),
        ),
        'net_amount_in_receivable_currency?': type(MoneySchema).and(
          type('unknown').describe(
            "The net amount that the payee's account is debited in the receivable currency. Returned only in cases when the receivable currency is different from transaction currency. Example 'CNY'.",
          ),
        ),
        'platform_fees?': type(type(type(PlatformFeeSchema).and('unknown')).array())
          .and(type('0 <= unknown[] <= 1'))
          .describe(
            'An array of platform or partner fees, commissions, or brokerage fees for the refund.',
          ),
        'net_amount_breakdown?': type(
          type(type(NetAmountBreakdownItemSchema).and('unknown')).array(),
        )
          .and(type('0 <= unknown[] <= 32767'))
          .describe(
            'An array of breakdown values for the net amount. Returned when the currency of the refund is different from the currency of the PayPal account where the payee holds their funds.',
          ),
        'total_refunded_amount?': type(MoneySchema).and(
          type('unknown').describe(
            'The total amount refunded from the original capture to date. For example, if a payer makes a $100 purchase and was refunded $20 a week ago and was refunded $30 in this refund, the `gross_amount` is $30 for this refund and the `total_refunded_amount` is $50.',
          ),
        ),
      }).describe('The breakdown of the refund.'),
      'payer?': type(PayeeBaseSchema).and(
        type('unknown').describe('The details associated with the merchant for this transaction.'),
      ),
      'links?': type(type(type(LinkDescription2Schema).and('unknown')).array())
        .and(type('0 <= unknown[] <= 32767'))
        .describe(
          'An array of related [HATEOAS links](/docs/api/reference/api-responses/#hateoas-links).',
        ),
    }).describe(
      'The detailed properties of the refund transaction, including identifiers, amounts, breakdowns, and associated metadata.',
    ),
  ),
)
  .and(ActivityTimestampsSchema)
  .describe('The refund information.')

export type Refund = typeof RefundSchema.infer

export const PaymentCollectionSchema = type({
  'authorizations?': type(
    type(
      type(AuthorizationWithAdditionalDataSchema).and(
        type('unknown').describe('The authorized payment for a purchase unit.'),
      ),
    ).array(),
  )
    .and(type('0 <= unknown[] <= 32767'))
    .describe(
      'An array of authorized payments for a purchase unit. A purchase unit can have zero or more authorized payments.',
    ),
  'captures?': type(
    type(
      type(CaptureSchema).and(
        type('unknown').describe('The captured payment for a purchase unit.'),
      ),
    ).array(),
  )
    .and(type('0 <= unknown[] <= 32767'))
    .describe(
      'An array of captured payments for a purchase unit. A purchase unit can have zero or more captured payments.',
    ),
  'refunds?': type(
    type(type(RefundSchema).and(type('unknown').describe('A refund for a purchase unit.'))).array(),
  )
    .and(type('0 <= unknown[] <= 32767'))
    .describe(
      'An array of refunds for a purchase unit. A purchase unit can have zero or more refunds.',
    ),
}).describe(
  'The collection of payments, or transactions, for a purchase unit in an order. For example, authorized payments, captured payments, and refunds.',
)

export type PaymentCollection = typeof PaymentCollectionSchema.infer

export const PurchaseUnitSchema = type({
  'reference_id?': type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe(
      'The API caller-provided external ID for the purchase unit. Required for multiple purchase units when you must update the order through `PATCH`. If you omit this value and the order contains only one purchase unit, PayPal sets this value to `default`. <blockquote><strong>Note:</strong> If there are multiple purchase units, <code>reference_id</code> is required for each purchase unit.</blockquote>',
    ),
  'amount?': AmountWithBreakdownSchema,
  'payee?': type(PayeeSchema).and(
    type('unknown').describe('The merchant who receives payment for this transaction.'),
  ),
  'payment_instruction?': PaymentInstructionSchema,
  'description?': type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 127 || ctx.mustBe('at most 127 characters'))
    .describe('The purchase description.'),
  'custom_id?': type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      'The API caller-provided external ID. Used to reconcile API caller-initiated transactions with PayPal transactions. Appears in transaction and settlement reports.',
    ),
  'invoice_id?': type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 127 || ctx.mustBe('at most 127 characters'))
    .describe('The API caller-provided external invoice ID for this order.'),
  'id?': type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 19 || ctx.mustBe('at most 19 characters'))
    .describe(
      "The PayPal-generated ID for the purchase unit. This ID appears in both the payer's transaction history and the emails that the payer receives. In addition, this ID is available in transaction and settlement reports that merchants and API callers can use to reconcile transactions. This ID is only available when an order is saved by calling <code>v2/checkout/orders/id/save</code>.",
    ),
  'soft_descriptor?': type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 22 || ctx.mustBe('at most 22 characters'))
    .describe(
      "The payment descriptor on account transactions on the customer's credit card statement, that PayPal sends to processors. The maximum length of the soft descriptor information that you can pass in the API field is 22 characters, in the following format:<code>22 - len(PAYPAL * (8)) - len(<var>Descriptor in Payment Receiving Preferences of Merchant account</var> + 1)</code>The PAYPAL prefix uses 8 characters.<br/><br/>The soft descriptor supports the following ASCII characters:<ul><li>Alphanumeric characters</li><li>Dashes</li><li>Asterisks</li><li>Periods (.)</li><li>Spaces</li></ul>For Wallet payments marketplace integrations:<ul><li>The merchant descriptor in the Payment Receiving Preferences must be the marketplace name.</li><li>You can't use the remaining space to show the customer service number.</li><li>The remaining spaces can be a combination of seller name and country.</li></ul><br/>For unbranded payments (Direct Card) marketplace integrations, use a combination of the seller name and phone number.",
    ),
  'items?': type(type(type(ItemSchema).and(type('unknown').describe('An item.'))).array())
    .and(type('0 <= unknown[] <= 32767'))
    .describe('An array of items that the customer purchases from the merchant.'),
  'shipping?': type(ShippingWithTrackingDetailsSchema).and(
    type('unknown').describe('The shipping address and method.'),
  ),
  'supplementary_data?': type(SupplementaryDataSchema).and(
    type('unknown').describe(
      'Supplementary data about this payment. Merchants and partners can add Level 2 and 3 data to payments to reduce risk and payment processing costs. For more information about processing payments, see <a href="https://developer.paypal.com/docs/checkout/advanced/processing/">checkout</a> or <a href="https://developer.paypal.com/docs/multiparty/checkout/advanced/processing/">multiparty checkout</a>.',
    ),
  ),
  'payments?': type(PaymentCollectionSchema).and(
    type('unknown').describe('The comprehensive history of payments for the purchase unit.'),
  ),
}).describe(
  'The purchase unit details. Used to capture required information for the payment contract.',
)

export type PurchaseUnit = typeof PurchaseUnitSchema.infer

export const OrderStatusSchema = type(
  "'CREATED' | 'SAVED' | 'APPROVED' | 'VOIDED' | 'COMPLETED' | 'PAYER_ACTION_REQUIRED'",
).describe('The order status.')

export type OrderStatus = typeof OrderStatusSchema.infer

export const OrderSchema = type(type(ActivityTimestampsSchema).and('unknown'))
  .and(
    type({
      'id?': type('string')
        .and(/^[\S\s]*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        )
        .describe('The ID of the order.'),
      'payment_source?': PaymentSourceResponseSchema,
      'intent?': CheckoutPaymentIntentSchema,
      'payer?': type(PayerSchema).and(
        type('unknown').describe(
          'DEPRECATED. The customer is also known as the payer. The Payer object was intended to only be used with the `payment_source.paypal` object. In order to make this design more clear, the details in the `payer` object are now available under `payment_source.paypal`. Please use `payment_source.paypal`. <b>DEPRECATED</b><br><table><tr><th>See</th><th>Since Version</th></tr><tr><td>payment_source.paypal</td><td>2.9</td></tr></table>',
        ),
      ),
      'purchase_units?': type(
        type(
          type(PurchaseUnitSchema).and(
            type('unknown').describe(
              'A purchase unit. Establishes a contract between a customer and merchant.',
            ),
          ),
        ).array(),
      )
        .and(type('1 <= unknown[] <= 10'))
        .describe(
          'An array of purchase units. Each purchase unit establishes a contract between a customer and merchant. Each purchase unit represents either a full or partial order that the customer intends to purchase from the merchant.',
        ),
      'status?': type(OrderStatusSchema).and('unknown'),
      'links?': type(
        type(
          type(LinkDescription2Schema).and(
            type('unknown').describe(
              'A request-related [HATEOAS link](/api/rest/responses/#hateoas-links). To complete payer approval, use the `approve` link with the `GET` method.',
            ),
          ),
        ).array(),
      )
        .and(type('0 <= unknown[] <= 32767'))
        .describe(
          'An array of request-related HATEOAS links. To complete payer approval, use the `approve` link to redirect the payer. The API caller has 6 hours (default setting, this which can be changed by your account manager to 24/48/72 hours to accommodate your use case) from the time the order is created, to redirect your payer. Once redirected, the API caller has 6 hours for the payer to approve the order and either authorize or capture the order. If you are not using the PayPal JavaScript SDK to initiate PayPal Checkout (in context) ensure that you include `application_context.return_url` is specified or you will get "We\'re sorry, Things don\'t appear to be working at the moment" after the payer approves the payment.',
        ),
    }).describe('The order details.'),
  )
  .describe('The order details.')

export type Order = typeof OrderSchema.infer

export const PatchSchema = type({
  op: type("'add' | 'remove' | 'replace' | 'move' | 'copy' | 'test'").describe('The operation.'),
  'path?': type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow(
      (data, ctx) => [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
    )
    .describe(
      'The <a href="https://tools.ietf.org/html/rfc6901">JSON Pointer</a> to the target document location at which to complete the operation.',
    ),
  'value?': type('unknown').describe(
    'The value to apply. The <code>remove</code>, <code>copy</code>, and <code>move</code> operations do not require a value. Since <a href="https://www.rfc-editor.org/rfc/rfc6902">JSON Patch</a> allows any type for <code>value</code>, the <code>type</code> property is not specified.',
  ),
  'from?': type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow(
      (data, ctx) => [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
    )
    .describe(
      'The <a href="https://tools.ietf.org/html/rfc6901">JSON Pointer</a> to the target document location from which to move the value. Required for the <code>move</code> operation.',
    ),
}).describe('The JSON patch object to apply partial updates to resources.')

export type Patch = typeof PatchSchema.infer

export const PatchRequestSchema = type(type(type(PatchSchema).and('unknown')).array())
  .and(type('0 <= unknown[] <= 32767'))
  .describe('An array of JSON patch objects to apply partial updates to resources.')

export type PatchRequest = typeof PatchRequestSchema.infer

export const OrderConfirmApplicationContextSchema = type({
  'brand_name?': type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 127 || ctx.mustBe('at most 127 characters'))
    .describe('Label to present to your payer as part of the PayPal hosted web experience.'),
  'locale?': type(LanguageSchema).and(
    type('unknown').describe(
      'The BCP 47-formatted locale of pages that the PayPal payment experience shows. PayPal supports a five-character code. For example, `da-DK`, `he-IL`, `id-ID`, `ja-JP`, `no-NO`, `pt-BR`, `ru-RU`, `sv-SE`, `th-TH`, `zh-CN`, `zh-HK`, or `zh-TW`.',
    ),
  ),
  'return_url?': type('string.url')
    .narrow((data, ctx) => [...data].length >= 10 || ctx.mustBe('at least 10 characters'))
    .narrow((data, ctx) => [...data].length <= 4000 || ctx.mustBe('at most 4000 characters'))
    .describe('The URL where the customer is redirected after the customer approves the payment.'),
  'cancel_url?': type('string.url')
    .narrow((data, ctx) => [...data].length >= 10 || ctx.mustBe('at least 10 characters'))
    .narrow((data, ctx) => [...data].length <= 4000 || ctx.mustBe('at most 4000 characters'))
    .describe('The URL where the customer is redirected after the customer cancels the payment.'),
  'stored_payment_source?': StoredPaymentSourceSchema,
}).describe('Customizes the payer confirmation experience.')

export type OrderConfirmApplicationContext = typeof OrderConfirmApplicationContextSchema.infer

export const ConfirmOrderRequestSchema = type({
  payment_source: PaymentSourceSchema,
  'application_context?': OrderConfirmApplicationContextSchema,
}).describe('Payer confirms the intent to pay for the Order using the provided payment source.')

export type ConfirmOrderRequest = typeof ConfirmOrderRequestSchema.infer

export const OrderAuthorizeRequestSchema = type({
  'payment_source?': type(PaymentSourceSchema).and(
    type('unknown').describe(
      'The source of payment for the order, which can be a token or a card. Use this object only if you have not redirected the user after order creation to approve the payment. In such cases, the user-selected payment method in the PayPal flow is implicitly used.',
    ),
  ),
}).describe('The authorization of an order request.')

export type OrderAuthorizeRequest = typeof OrderAuthorizeRequestSchema.infer

export const OrderAuthorizeResponseSchema = type(type(ActivityTimestampsSchema).and('unknown'))
  .and(
    type({
      'id?': type('string')
        .and(/^[\S\s]*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        )
        .describe('The ID of the order.'),
      'payment_source?': type(PaymentSourceResponseSchema).and('unknown'),
      'intent?': CheckoutPaymentIntentSchema,
      'payer?': PayerSchema,
      'purchase_units?': type(
        type(
          type(PurchaseUnitSchema).and(
            type('unknown').describe(
              'A purchase unit. Establishes a contract between a customer and merchant.',
            ),
          ),
        ).array(),
      )
        .and(type('1 <= unknown[] <= 10'))
        .describe(
          'An array of purchase units. Each purchase unit establishes a contract between a customer and merchant. Each purchase unit represents either a full or partial order that the customer intends to purchase from the merchant.',
        ),
      'status?': type(OrderStatusSchema).and('unknown'),
      'links?': type(
        type(
          type(LinkDescription2Schema).and(
            type('unknown').describe(
              'A request-related [HATEOAS link](/api/rest/responses/#hateoas-links). To complete payer approval, use the `approve` link with the `GET` method.',
            ),
          ),
        ).array(),
      )
        .and(type('0 <= unknown[] <= 32767'))
        .describe(
          'An array of request-related HATEOAS links. To complete payer approval, use the `approve` link to redirect the payer. The API caller has 6 hours (default setting, this which can be changed by your account manager to 24/48/72 hours to accommodate your use case) from the time the order is created, to redirect your payer. Once redirected, the API caller has 6 hours for the payer to approve the order and either authorize or capture the order. If you are not using the PayPal JavaScript SDK to initiate PayPal Checkout (in context) ensure that you include `application_context.return_url` is specified or you will get "We\'re sorry, Things don\'t appear to be working at the moment" after the payer approves the payment.',
        ),
    }).describe('The order authorize response.'),
  )
  .describe('The order authorize response.')

export type OrderAuthorizeResponse = typeof OrderAuthorizeResponseSchema.infer

export const OrderCaptureRequestSchema = type({
  'payment_source?': type(PaymentSourceSchema).and('unknown'),
}).describe('Completes an capture payment for an order.')

export type OrderCaptureRequest = typeof OrderCaptureRequestSchema.infer

export const ShipmentCarrierSchema = type
  .enumerated(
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
  )
  .describe(
    'The carrier for the shipment. Some carriers have a global version as well as local subsidiaries. The subsidiaries are repeated over many countries and might also have an entry in the global list. Choose the carrier for your country. If the carrier is not available for your country, choose the global version of the carrier. If your carrier name is not in the list, set `carrier` to `OTHER` and set carrier name in `carrier_name_other`. For allowed values, see <a href="/docs/tracking/reference/carriers/">Carriers</a>.',
  )

export type ShipmentCarrier = typeof ShipmentCarrierSchema.infer

export const ShipmentTrackerSchema = type({
  tracking_number: type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('The tracking number for the shipment. This property supports Unicode.'),
  carrier: ShipmentCarrierSchema,
  'carrier_name_other?': type('string')
    .and(/^[\S\s]*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      'The name of the carrier for the shipment. Provide this value only if the carrier parameter is OTHER. This property supports Unicode.',
    ),
}).describe('The tracking information for a shipment.')

export type ShipmentTracker = typeof ShipmentTrackerSchema.infer

export const OrderTrackerRequestSchema = type(ShipmentTrackerSchema)
  .and(
    type({
      capture_id: type('string')
        .and(/^[a-zA-Z0-9]*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe('The PayPal capture ID.'),
      'notify_payer?': type('boolean').describe(
        "If true, PayPal will send an email notification to the payer of the PayPal transaction. The email contains the tracking details provided through the Orders tracking API request. Independent of any value passed for `notify_payer`, the payer may receive tracking notifications within the PayPal app, based on the user's notification preferences.",
      ),
      'items?': type(
        type(type(TrackerItemSchema).and(type('unknown').describe('Items in a shipment.'))).array(),
      )
        .and(type('0 <= unknown[] <= 32767'))
        .describe('An array of details of items in the shipment.'),
    }).describe('The tracking details of an order.'),
  )
  .describe('The tracking details of an order.')

export type OrderTrackerRequest = typeof OrderTrackerRequestSchema.infer

export const OrderUpdateCallbackRequestSchema = type({
  'id?': type('string')
    .and(/^[A-Z0-9-]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
    .describe('The ID of the order.'),
  'shipping_address?': type(AddressPortableSchema).and(
    type('unknown').describe(
      'Redacted shipping address to be used for shipping options and tax calculations.',
    ),
  ),
  'shipping_option?': type(ShippingOptionSchema).and(
    type('unknown').describe('Buyer selected shipping option.'),
  ),
  purchase_units: type(type(type(PurchaseUnitRequestSchema).and('unknown')).array())
    .and(type('unknown[] == 1'))
    .describe(
      'An array of purchase units. At present only 1 purchase_unit is supported. Each purchase unit establishes a contract between a payer and the payee. Each purchase unit represents either a full or partial order that the payer intends to purchase from the payee.',
    ),
}).describe('Shipping Options Callback request. This will be implemented by the merchants.')

export type OrderUpdateCallbackRequest = typeof OrderUpdateCallbackRequestSchema.infer

export const OrderUpdateCallbackResponseSchema = type({
  'id?': type('string')
    .and(/^[A-Z0-9-]+$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
    .describe('The ID of the order.'),
}).describe('Returns the updated shipping options for an order.')

export type OrderUpdateCallbackResponse = typeof OrderUpdateCallbackResponseSchema.infer

export const OrderUpdateCallbackErrorResponseDetailsSchema = type({
  'field?': type('string')
    .and(/^.*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe(
      "The field that caused the error. If this field is in the body, set this value to the field's JSON pointer value. Required for client-side errors.",
    ),
  'value?': type('string')
    .and(/^.*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
    .describe('The value of the field that caused the error.'),
  issue: type('string')
    .and(/^.*$/)
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe('The unique, fine-grained application-level error code.'),
}).describe('The error details. Required for client-side `4XX` errors.')

export type OrderUpdateCallbackErrorResponseDetails =
  typeof OrderUpdateCallbackErrorResponseDetailsSchema.infer

export const OrderUpdateCallbackErrorResponseSchema = type({
  name: type('string')
    .and(/^.*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe('The human-readable, unique name of the error.'),
  'message?': type('string')
    .and(/^.*$/)
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
    .describe('The message that describes the error.'),
  'details?': type(type(OrderUpdateCallbackErrorResponseDetailsSchema).array())
    .and(type('1 <= unknown[] <= 100'))
    .describe('An array of additional details about the error.'),
}).describe('The error details.')

export type OrderUpdateCallbackErrorResponse = typeof OrderUpdateCallbackErrorResponseSchema.infer

export const PaypalClientMetadataIdParamsSchema = GuidSchema
export const AuthorizationParamsSchema = StandardHeaderSchemaSchema
export const PaypalAuthAssertionParamsSchema = type('string')
  .and(/^.*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'))
  .describe(
    'Header for an API client-provided JWT assertion that identifies the merchant. Establishing the consent to act-on-behalf of a merchant is a prerequisite for using this header.',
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
export const _204ResponseResponse = { description: 'No Content.' }

export const postV2CheckoutOrdersHandler = defineHandler({
  header: {
    '~standard': type({
      'paypal-request-id?': type('string')
        .and(/^[\S\s]*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 108 || ctx.mustBe('at most 108 characters')),
      'paypal-partner-attribution-id?': type('string')
        .and(/^[\S\s]*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
      'paypal-client-metadata-id?': GuidSchema,
      'prefer?': type('string')
        .and(/^[a-zA-Z=,-]*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters')),
      'authorization?': StandardHeaderSchemaSchema,
      'paypal-auth-assertion?': type('string')
        .and(/^.*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'))
        .describe(
          'Header for an API client-provided JWT assertion that identifies the merchant. Establishing the consent to act-on-behalf of a merchant is a prerequisite for using this header.',
        ),
    })['~standard'],
  },
  json: { '~standard': OrderRequestSchema['~standard'] },
  response: { '~standard': OrderSchema['~standard'] },
})

export const getV2CheckoutOrdersIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[A-Z0-9]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'fields?': type('string')
        .and(/^[a-z_]*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'authorization?': StandardHeaderSchemaSchema,
      'paypal-auth-assertion?': type('string')
        .and(/^.*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'))
        .describe(
          'Header for an API client-provided JWT assertion that identifies the merchant. Establishing the consent to act-on-behalf of a merchant is a prerequisite for using this header.',
        ),
    })['~standard'],
  },
  response: { '~standard': OrderSchema['~standard'] },
})

export const patchV2CheckoutOrdersIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[A-Z0-9]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'authorization?': StandardHeaderSchemaSchema,
      'paypal-auth-assertion?': type('string')
        .and(/^.*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'))
        .describe(
          'Header for an API client-provided JWT assertion that identifies the merchant. Establishing the consent to act-on-behalf of a merchant is a prerequisite for using this header.',
        ),
    })['~standard'],
  },
  json: { '~standard': PatchRequestSchema['~standard'] },
})

export const postV2CheckoutOrdersIdConfirmPaymentSourceHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[A-Z0-9]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'paypal-client-metadata-id?': GuidSchema,
      'authorization?': StandardHeaderSchemaSchema,
      'paypal-auth-assertion?': type('string')
        .and(/^.*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'))
        .describe(
          'Header for an API client-provided JWT assertion that identifies the merchant. Establishing the consent to act-on-behalf of a merchant is a prerequisite for using this header.',
        ),
      'prefer?': type('string')
        .and(/^[a-zA-Z=]*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters')),
    })['~standard'],
  },
  json: { '~standard': ConfirmOrderRequestSchema['~standard'] },
  response: { '~standard': OrderSchema['~standard'] },
})

export const postV2CheckoutOrdersIdAuthorizeHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[A-Z0-9]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'paypal-request-id?': type('string')
        .and(/^[\S\s]*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 108 || ctx.mustBe('at most 108 characters')),
      'prefer?': type('string')
        .and(/^[a-zA-Z=,-]*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters')),
      'paypal-client-metadata-id?': GuidSchema,
      'authorization?': StandardHeaderSchemaSchema,
      'paypal-auth-assertion?': type('string')
        .and(/^.*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'))
        .describe(
          'Header for an API client-provided JWT assertion that identifies the merchant. Establishing the consent to act-on-behalf of a merchant is a prerequisite for using this header.',
        ),
    })['~standard'],
  },
  json: { '~standard': OrderAuthorizeRequestSchema['~standard'] },
  response: { '~standard': OrderAuthorizeResponseSchema['~standard'] },
})

export const postV2CheckoutOrdersIdCaptureHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[A-Z0-9]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'paypal-request-id?': type('string')
        .and(/^[\S\s]*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 108 || ctx.mustBe('at most 108 characters')),
      'prefer?': type('string')
        .and(/^[a-zA-Z=,-]*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters')),
      'paypal-client-metadata-id?': GuidSchema,
      'authorization?': StandardHeaderSchemaSchema,
      'paypal-auth-assertion?': type('string')
        .and(/^.*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'))
        .describe(
          'Header for an API client-provided JWT assertion that identifies the merchant. Establishing the consent to act-on-behalf of a merchant is a prerequisite for using this header.',
        ),
    })['~standard'],
  },
  json: { '~standard': OrderCaptureRequestSchema['~standard'] },
  response: { '~standard': OrderSchema['~standard'] },
})

export const postV2CheckoutOrdersIdTrackHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[A-Z0-9]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'authorization?': StandardHeaderSchemaSchema,
      'paypal-auth-assertion?': type('string')
        .and(/^.*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'))
        .describe(
          'Header for an API client-provided JWT assertion that identifies the merchant. Establishing the consent to act-on-behalf of a merchant is a prerequisite for using this header.',
        ),
    })['~standard'],
  },
  json: { '~standard': OrderTrackerRequestSchema['~standard'] },
  response: { '~standard': OrderSchema['~standard'] },
})

export const patchV2CheckoutOrdersIdTrackersTrackerIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[A-Z0-9]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
      tracker_id: type('string')
        .and(/^[A-Z0-9]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'authorization?': StandardHeaderSchemaSchema,
      'paypal-auth-assertion?': type('string')
        .and(/^.*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'))
        .describe(
          'Header for an API client-provided JWT assertion that identifies the merchant. Establishing the consent to act-on-behalf of a merchant is a prerequisite for using this header.',
        ),
    })['~standard'],
  },
  json: { '~standard': PatchRequestSchema['~standard'] },
})

export const postV2CheckoutOrdersOrderUpdateCallbackHandler = defineHandler({
  header: { '~standard': type({ 'authorization?': StandardHeaderSchemaSchema })['~standard'] },
  json: { '~standard': OrderUpdateCallbackRequestSchema['~standard'] },
  response: { '~standard': OrderUpdateCallbackResponseSchema['~standard'] },
})
