import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const _400Schema = Schema.Struct({
  details: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_INTEGER_MAX_VALUE')),
          description: Schema.optionalKey(Schema.Literal('Value exceeds max value.')),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_INTEGER_MIN_VALUE')),
          description: Schema.optionalKey(Schema.Literal('Value less than minimum value.')),
        }),
      ]),
    ),
  ),
})

export type _400 = Schema.Schema.Type<typeof _400Schema>

export const _403Schema = Schema.Struct({
  details: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('PERMISSION_DENIED')),
          description: Schema.optionalKey(
            Schema.Literal('The requested invoice is not associated with the requested user.'),
          ),
        }),
      ]),
    ),
  ),
})

export type _403 = Schema.Schema.Type<typeof _403Schema>

export const _422Schema = Schema.Struct({
  details: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('USER_NOT_FOUND')),
          description: Schema.optionalKey(
            Schema.Literal('User is not associated with paypal based on invoicer email.'),
          ),
        }),
      ]),
    ),
  ),
})

export type _422 = Schema.Schema.Type<typeof _422Schema>

export const AddressDetailsSchema = Schema.Struct({
  street_number: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ).annotate({ description: 'The street number.' }),
  ),
  street_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ).annotate({ description: 'The street name. Just `Drury` in `Drury Lane`.' }),
  ),
  street_type: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ).annotate({
      description: 'The street type. For example, avenue, boulevard, road, or expressway.',
    }),
  ),
  delivery_service: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ).annotate({
      description: 'The delivery service. Post office box, bag number, or post office name.',
    }),
  ),
  building_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ).annotate({
      description:
        'A named locations that represents the premise. Usually a building name or number or collection of buildings with a common name or number. For example, <code>Craven House</code>.',
    }),
  ),
  sub_building: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ).annotate({
      description:
        'The first-order entity below a named building or location that represents the sub-premises. Usually a single building within a collection of buildings with a common name. Can be a flat, story, floor, room, or apartment.',
    }),
  ),
}).annotate({
  description:
    'The non-portable additional address details that are sometimes needed for compliance, risk, or other scenarios where fine-grain address information might be needed. Not portable with common third party and open source. Redundant with core fields.<br/>For example, `address_portable.address_line_1` is usually a combination of `address_details.street_number`, `street_name`, and `street_type`.',
})

export type AddressDetails = Schema.Schema.Type<typeof AddressDetailsSchema>

export const CountryCodeSchema = Schema.String.check(
  Schema.isPattern(/^([A-Z]{2}|C2)$/),
  Schema.makeFilter((input) => [...input].length === 2, { expected: 'a string of 2 characters' }),
).annotate({
  description:
    'The [two-character ISO 3166-1 code](/api/rest/reference/country-codes/) that identifies the country or region.<blockquote><strong>Note:</strong> The country code for Great Britain is <code>GB</code> and not <code>UK</code> as used in the top-level domain names for that country. Use the `C2` country code for China worldwide for comparable uncontrolled price (CUP) method, bank card, and cross-border transactions.</blockquote>',
})

export type CountryCode = Schema.Schema.Type<typeof CountryCodeSchema>

export const AddressPortableSchema = Schema.Struct({
  address_line_1: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 300, {
        expected: 'a string of at most 300 characters',
      }),
    ).annotate({
      description:
        'The first line of the address. For example, number or street. For example, `173 Drury Lane`. Required for data entry and compliance and risk checks. Must contain the full address.',
    }),
  ),
  address_line_2: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 300, {
        expected: 'a string of at most 300 characters',
      }),
    ).annotate({
      description: 'The second line of the address. For example, suite or apartment number.',
    }),
  ),
  address_line_3: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ).annotate({
      description:
        'The third line of the address, if needed. For example, a street complement for Brazil, direction text, such as `next to Walmart`, or a landmark in an Indian address.',
    }),
  ),
  admin_area_4: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ).annotate({
      description:
        'The neighborhood, ward, or district. Smaller than `admin_area_level_3` or `sub_locality`. Value is:<ul><li>The postal sorting code for Guernsey and many French territories, such as French Guiana.</li><li>The fine-grained administrative levels in China.</li></ul>',
    }),
  ),
  admin_area_3: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ).annotate({
      description:
        'A sub-locality, suburb, neighborhood, or district. Smaller than `admin_area_level_2`. Value is:<ul><li>Brazil. Suburb, bairro, or neighborhood.</li><li>India. Sub-locality or district. Street name information is not always available but a sub-locality or district can be a very small area.</li></ul>',
    }),
  ),
  admin_area_2: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 120, {
        expected: 'a string of at most 120 characters',
      }),
    ).annotate({ description: 'A city, town, or village. Smaller than `admin_area_level_1`.' }),
  ),
  admin_area_1: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 300, {
        expected: 'a string of at most 300 characters',
      }),
    ).annotate({
      description:
        'The highest level sub-division in a country, which is usually a province, state, or ISO-3166-2 subdivision. Format for postal delivery. For example, `CA` and not `California`. Value, by country, is:<ul><li>UK. A county.</li><li>US. A state.</li><li>Canada. A province.</li><li>Japan. A prefecture.</li><li>Switzerland. A kanton.</li></ul>',
    }),
  ),
  postal_code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 60, {
        expected: 'a string of at most 60 characters',
      }),
    ).annotate({
      description:
        'The postal code, which is the zip code or equivalent. Typically required for countries with a postal code or an equivalent. See [postal code](https://en.wikipedia.org/wiki/Postal_code).',
    }),
  ),
  country_code: CountryCodeSchema,
  address_details: Schema.optionalKey(AddressDetailsSchema),
}).annotate({
  description:
    'The portable international postal address. Maps to [AddressValidationMetadata](https://github.com/googlei18n/libaddressinput/wiki/AddressValidationMetadata) and HTML 5.1 [Autofilling form controls: the autocomplete attribute](https://www.w3.org/TR/html51/sec-forms.html#autofilling-form-controls-the-autocomplete-attribute).',
})

export type AddressPortable = Schema.Schema.Type<typeof AddressPortableSchema>

export const AddressPortableListSchema = Schema.Array(AddressPortableSchema)
  .check(Schema.isMinLength(0), Schema.isMaxLength(2147483647))
  .annotate({ description: "An array of addresses in the user's PayPal profile.", readOnly: true })

export type AddressPortableList = Schema.Schema.Type<typeof AddressPortableListSchema>

export const PercentageSchema = Schema.String.check(
  Schema.isPattern(/^((-?[0-9]+)|(-?([0-9]+)?[.][0-9]+))$/),
).annotate({
  description:
    'The percentage, as a fixed-point, signed decimal number. For example, define a 19.99% interest rate as `19.99`.',
})

export type Percentage = Schema.Schema.Type<typeof PercentageSchema>

export const CurrencyCodeSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length === 3, { expected: 'a string of 3 characters' }),
).annotate({
  description:
    'The [three-character ISO-4217 currency code](/api/rest/reference/currency-codes/) that identifies the currency.',
})

export type CurrencyCode = Schema.Schema.Type<typeof CurrencyCodeSchema>

export const MoneySchema = Schema.Struct({
  currency_code: CurrencyCodeSchema,
  value: Schema.String.check(
    Schema.isPattern(/^((-?[0-9]+)|(-?([0-9]+)?[.][0-9]+))$/),
    Schema.makeFilter((input) => [...input].length <= 32, {
      expected: 'a string of at most 32 characters',
    }),
  ).annotate({
    description:
      'The value, which might be:<ul><li>An integer for currencies like `JPY` that are not typically fractional.</li><li>A decimal fraction for currencies like `TND` that are subdivided into thousandths.</li></ul>For the required number of decimal places for a currency code, see [Currency Codes](/api/rest/reference/currency-codes/).',
  }),
}).annotate({
  description:
    'The currency and amount for a financial transaction, such as a balance or payment due.',
})

export type Money = Schema.Schema.Type<typeof MoneySchema>

export const DiscountSchema = Schema.Struct({
  percent: Schema.optionalKey(
    PercentageSchema.annotate({
      description:
        'The discount as a percentage value. Value is from `0` to `100`. Supports up to five decimal places.',
    }),
  ),
  amount: Schema.optionalKey(
    MoneySchema.annotate({
      description:
        'The invoice level discount amount. Value is from `0` to `1000000`. Supports up to two decimal places.',
    }),
  ),
}).annotate({
  description:
    'The discount as a percent or amount at invoice level. The invoice discount amount is subtracted from the item total.',
})

export type Discount = Schema.Schema.Type<typeof DiscountSchema>

export const AggregatedDiscountSchema = Schema.Struct({
  invoice_discount: Schema.optionalKey(
    DiscountSchema.annotate({
      description:
        'The discount as a percent or amount at invoice level. The invoice discount amount is subtracted from the item total.',
    }),
  ),
  item_discount: Schema.optionalKey(
    MoneySchema.annotate({
      description:
        'The discount as a percent or amount at item level. The item discount amount is subtracted from each item amount.',
    }),
  ),
}).annotate({
  description:
    'The discount. Can be an item- or invoice-level discount, or both. Can be applied as a percent or amount. If you provide both amount and percent, amount takes precedent.',
})

export type AggregatedDiscount = Schema.Schema.Type<typeof AggregatedDiscountSchema>

export const AmountRangeSchema = Schema.Struct({
  lower_amount: MoneySchema.annotate({ description: 'The lower limit of the amount range.' }),
  upper_amount: MoneySchema.annotate({ description: 'The upper limit of the amount range.' }),
}).annotate({ description: 'The amount range.' })

export type AmountRange = Schema.Schema.Type<typeof AmountRangeSchema>

export const TaxSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.isPattern(/^[\s\S]*$/),
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ).annotate({ description: 'The name of the tax applied on the invoice items.' }),
  percent: PercentageSchema.annotate({
    description: 'The tax rate. Value is from `0` to `100`. Supports up to five decimal places.',
  }),
  amount: Schema.optionalKey(
    MoneySchema.annotate({
      description: 'The calculated tax amount. The tax amount is added to the item total.',
      readOnly: true,
    }),
  ),
  tax_note: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[\s\S]*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 40, {
        expected: 'a string of at most 40 characters',
      }),
    ).annotate({ description: 'The tax note used to track the tax related data.' }),
  ),
}).annotate({
  description:
    'The tax information. Includes the tax name and tax rate of invoice items. The tax amount is added to the item total.',
})

export type Tax = Schema.Schema.Type<typeof TaxSchema>

export const ShippingCostSchema = Schema.Struct({
  amount: Schema.optionalKey(
    MoneySchema.annotate({
      description:
        'The shipping amount. Value is from `0` to `1000000`. Supports up to two decimal places.',
    }),
  ),
  tax: Schema.optionalKey(
    TaxSchema.annotate({ description: 'The tax associated with the shipping.' }),
  ),
}).annotate({ description: 'The shipping fee for all items. Includes tax on shipping.' })

export type ShippingCost = Schema.Schema.Type<typeof ShippingCostSchema>

export const CustomAmountSchema = Schema.Struct({
  label: Schema.String.check(
    Schema.isPattern(/^[\S\s]*$/),
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 50, {
      expected: 'a string of at most 50 characters',
    }),
  ).annotate({ description: 'The label to the custom amount of the invoice.' }),
  amount: Schema.optionalKey(
    MoneySchema.annotate({
      description:
        'The custom amount value. Value is from `-1000000` to `1000000`. Supports up to two decimal places.',
    }),
  ),
}).annotate({
  description:
    'The custom amount to apply to an invoice. If you include a label, you must include a custom amount.',
})

export type CustomAmount = Schema.Schema.Type<typeof CustomAmountSchema>

export const AmountWithBreakdownSchema = Schema.Struct({
  item_total: Schema.optionalKey(
    MoneySchema.annotate({
      description:
        'The subtotal for all items. Must equal the sum of (`items[].unit_amount` * `items[].quantity`) for all items.',
    }),
  ),
  discount: Schema.optionalKey(
    AggregatedDiscountSchema.annotate({
      description:
        'The discount can be at the item or invoice level, or both. Can be applied as a percent or amount. If you provide both amount and percent, amount takes precedent.',
    }),
  ),
  tax_total: Schema.optionalKey(
    MoneySchema.annotate({ description: 'The aggregated amount of the item and shipping taxes.' }),
  ),
  shipping: Schema.optionalKey(
    ShippingCostSchema.annotate({
      description: 'The shipping fee for all items. Includes tax on shipping.',
    }),
  ),
  custom: Schema.optionalKey(
    CustomAmountSchema.annotate({
      description:
        'The custom amount to apply to an invoice. If you include a label, you must include the custom amount.',
    }),
  ),
}).annotate({
  description:
    'The breakdown of the amount. Includes total item amount, total tax amount, custom amount, and shipping and discounts, if any.',
})

export type AmountWithBreakdown = Schema.Schema.Type<typeof AmountWithBreakdownSchema>

export const AmountSummaryDetailSchema = Schema.Struct({
  currency_code: Schema.optionalKey(CurrencyCodeSchema),
  value: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^((-?[0-9]+)|(-?([0-9]+)?[.][0-9]+))$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 32, {
        expected: 'a string of at most 32 characters',
      }),
    ).annotate({
      description:
        'The value, which might be:<ul><li>An integer for currencies like `JPY` that are not typically fractional.</li><li>A decimal fraction for currencies like `TND` that are subdivided into thousandths.</li></ul>For the required number of decimal places for a currency code, see [Currency Codes](/docs/integration/direct/rest/currency-codes/).',
    }),
  ),
  breakdown: Schema.optionalKey(
    AmountWithBreakdownSchema.annotate({
      description:
        'The breakdown of the amount. Breakdown provides details such as total item amount, total tax amount, custom amount, shipping and discounts, if any.',
    }),
  ),
}).annotate({
  description: 'The invoice amount summary of item total, discount, tax total, and shipping.',
})

export type AmountSummaryDetail = Schema.Schema.Type<typeof AmountSummaryDetailSchema>

export const BusinessNameSchema = Schema.Struct({
  business_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 300, {
        expected: 'a string of at most 300 characters',
      }),
    ).annotate({ description: 'Required. The business name of the party.' }),
  ),
}).annotate({ description: 'The business name of the party.' })

export type BusinessName = Schema.Schema.Type<typeof BusinessNameSchema>

export const NameSchema = Schema.Struct({
  prefix: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 140, {
        expected: 'a string of at most 140 characters',
      }),
    ).annotate({ description: "The prefix, or title, to the party's name." }),
  ),
  given_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 140, {
        expected: 'a string of at most 140 characters',
      }),
    ).annotate({ description: "When the party is a person, the party's given, or first, name." }),
  ),
  surname: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 140, {
        expected: 'a string of at most 140 characters',
      }),
    ).annotate({
      description:
        "When the party is a person, the party's surname or family name. Also known as the last name. Required when the party is a person. Use also to store multiple surnames including the matronymic, or mother's, surname.",
    }),
  ),
  middle_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 140, {
        expected: 'a string of at most 140 characters',
      }),
    ).annotate({
      description:
        "When the party is a person, the party's middle name. Use also to store multiple middle names including the patronymic, or father's, middle name.",
    }),
  ),
  suffix: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 140, {
        expected: 'a string of at most 140 characters',
      }),
    ).annotate({ description: "The suffix for the party's name." }),
  ),
  alternate_full_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 300, {
        expected: 'a string of at most 300 characters',
      }),
    ).annotate({
      description:
        "DEPRECATED. The party's alternate name. Can be a business name, nickname, or any other name that cannot be split into first, last name. Required when the party is a business.",
    }),
  ),
  full_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 300, {
        expected: 'a string of at most 300 characters',
      }),
    ).annotate({ description: "When the party is a person, the party's full name." }),
  ),
}).annotate({ description: 'The name of the party.' })

export type Name = Schema.Schema.Type<typeof NameSchema>

export const ContactNameAddressSchema = (() => {
  const M0 = BusinessNameSchema
  const M1 = Schema.Struct({
    name: Schema.optionalKey(
      NameSchema.annotate({ description: 'The first and Last name of the recipient.' }),
    ),
    address: Schema.optionalKey(
      AddressPortableSchema.annotate({ description: 'The address of the recipient.' }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'The contact information of the user. Includes name and address.' })

export type ContactNameAddress = Schema.Schema.Type<typeof ContactNameAddressSchema>

export const RestrictiveEmailAddressSchema = Schema.String.check(
  Schema.isPattern(
    /^(?!\.)(?:[A-Za-z0-9!#$&'*\/=?^`{|}~_%+-]|\.(?!\.)){1,64}(?<!\.)@(?:[A-Za-z0-9-]|\.(?!\.))+\.[a-zA-Z]{2,}$/,
  ),
  Schema.makeFilter((input) => [...input].length >= 3, {
    expected: 'a string of at least 3 characters',
  }),
  Schema.makeFilter((input) => [...input].length <= 254, {
    expected: 'a string of at most 254 characters',
  }),
).annotate({
  description:
    "The internationalized email address with more restrictive rules. This version restricts the local-part to a dot-atom as defined in https://www.ietf.org/rfc/rfc5322.txt. It does not allow for a quoted-string or an obs-local-part. <ul><li>Allows alphanumeric and RFC-allowed special characters, !#$%&'*+-/=?^_`{|}~</li><li>Ensures that the local part does not start with dot (.), have consecutive dots, or end with dot. Ensures that the domain part does not have consecutive dots.</li><li>Ensures that the local part does not exceed 64 characters.</li></ul><blockquote><strong>Note:</strong> Up to 64 characters are allowed before and 255 characters are allowed after the <code>@</code> sign. However, the generally accepted maximum length for an email address is 254 characters. The pattern verifies that an unquoted <code>@</code> sign exists.</blockquote>",
})

export type RestrictiveEmailAddress = Schema.Schema.Type<typeof RestrictiveEmailAddressSchema>

export const PhoneSchema = Schema.Struct({
  country_code: Schema.String.check(
    Schema.isPattern(/^[0-9]{1,3}?$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 3, {
      expected: 'a string of at most 3 characters',
    }),
  ).annotate({
    description:
      'The country calling code (CC), in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). The combined length of the CC and the national number must not be greater than 15 digits. The national number consists of a national destination code (NDC) and subscriber number (SN).',
  }),
  national_number: Schema.String.check(
    Schema.isPattern(/^[0-9]{1,14}?$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 14, {
      expected: 'a string of at most 14 characters',
    }),
  ).annotate({
    description:
      'The national number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). The combined length of the country calling code (CC) and the national number must not be greater than 15 digits. The national number consists of a national destination code (NDC) and subscriber number (SN).',
  }),
  extension_number: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[0-9]{1,15}?$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 15, {
        expected: 'a string of at most 15 characters',
      }),
    ).annotate({ description: 'The extension number.' }),
  ),
}).annotate({
  description:
    'The phone number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en).',
})

export type Phone = Schema.Schema.Type<typeof PhoneSchema>

export const PhoneTypeSchema = Schema.Literals([
  'FAX',
  'HOME',
  'MOBILE',
  'OTHER',
  'PAGER',
]).annotate({ description: 'The phone type.' })

export type PhoneType = Schema.Schema.Type<typeof PhoneTypeSchema>

export const PhoneDetailSchema = (() => {
  const M0 = PhoneSchema
  const M1 = Schema.Struct({ phone_type: Schema.optionalKey(PhoneTypeSchema) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'The phone details. Includes the phone number and type.' })

export type PhoneDetail = Schema.Schema.Type<typeof PhoneDetailSchema>

export const DefinitionsPhoneDetailListSchema = Schema.Array(PhoneDetailSchema).annotate({
  description: "The invoice recipient's phone numbers. Extension number is not supported.",
})

export type DefinitionsPhoneDetailList = Schema.Schema.Type<typeof DefinitionsPhoneDetailListSchema>

export const LanguageSchema = Schema.String.check(
  Schema.isPattern(/^[a-z]{2}(?:-[A-Z][a-z]{3})?(?:-(?:[A-Z]{2}|[0-9]{3}))?$/),
  Schema.makeFilter((input) => [...input].length >= 2, {
    expected: 'a string of at least 2 characters',
  }),
  Schema.makeFilter((input) => [...input].length <= 10, {
    expected: 'a string of at most 10 characters',
  }),
).annotate({
  description:
    'The [language tag](https://tools.ietf.org/html/bcp47#section-2) for the language in which to localize the error-related strings, such as messages, issues, and suggested actions. The tag is made up of the [ISO 639-2 language code](https://www.loc.gov/standards/iso639-2/php/code_list.php), the optional [ISO-15924 script tag](https://www.unicode.org/iso15924/codelists.html), and the [ISO-3166 alpha-2 country code](/api/rest/reference/country-codes/) or [M49 region code](https://unstats.un.org/unsd/methodology/m49/).',
})

export type Language = Schema.Schema.Type<typeof LanguageSchema>

export const BillingInfoSchema = (() => {
  const M0 = ContactNameAddressSchema
  const M1 = Schema.Struct({
    email_address: Schema.optionalKey(
      RestrictiveEmailAddressSchema.annotate({
        description:
          'The invoice recipient email address. If you omit this value, the invoice is payable and a notification email is not sent.',
      }),
    ),
    phones: Schema.optionalKey(DefinitionsPhoneDetailListSchema),
    additional_info: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 40, {
          expected: 'a string of at most 40 characters',
        }),
      ).annotate({ description: 'Any additional information about the recipient.' }),
    ),
    language: Schema.optionalKey(
      LanguageSchema.annotate({
        description:
          "The language in which to show the invoice recipient's email message. Used only when the recipient does not have a PayPal account. If you omit the language and the recipient does not have a PayPal account, the email message is sent in the language of the merchant's PayPal account.",
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({
  description:
    'The billing information of the invoice recipient. Includes name, address, email, phone, and language.',
})

export type BillingInfo = Schema.Schema.Type<typeof BillingInfoSchema>

export const PartialPaymentSchema = Schema.Struct({
  allow_partial_payment: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'Indicates whether the invoice allows a partial payment. If `false`, the invoice must be paid in full. If `true`, the invoice allows partial payments.<blockquote><strong>Note:</strong> This feature is not available for users in `India`, `Brazil`, or `Israel`.</blockquote>',
  }),
  minimum_amount_due: Schema.optionalKey(
    MoneySchema.annotate({
      description:
        'The minimum amount allowed for a partial payment. Valid only when `allow_partial_payment` is `true`.',
    }),
  ),
}).annotate({
  description:
    'The partial payment details. Includes the minimum amount that the invoicer expects from the payer.',
})

export type PartialPayment = Schema.Schema.Type<typeof PartialPaymentSchema>

export const TemplateConfigurationSchema = Schema.Struct({
  tax_calculated_after_discount: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(true)),
  ).annotate({
    description:
      'Indicates whether the tax is calculated before or after a discount. If `false`, the tax is calculated before a discount. If `true`, the tax is calculated after a discount.',
  }),
  tax_inclusive: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Indicates whether the unit price includes tax.',
  }),
  allow_tip: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Indicates whether the invoice enables the customer to enter a tip amount during payment. If `true`, the invoice shows a tip amount field so that the customer can enter a tip amount. If `false`, the invoice does not show a tip amount field.<blockquote><strong>Note:</strong> This feature is not available for users in `Hong Kong`, `Taiwan`, `India`, or `Japan`.</blockquote>',
  }),
  partial_payment: Schema.optionalKey(
    PartialPaymentSchema.annotate({
      description:
        'The partial payment details. Includes the minimum amount that the invoicer wants the payer to pay.',
    }),
  ),
  has_conditional_rule: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'Indicates whether conditional pricing rules are applied to the invoice. If `true`, pricing rules (such as discounts or surcharges based on specific conditions) are applied. If `false`, no conditional pricing rules are applied.',
  }),
}).annotate({
  description:
    'The template configuration details. Includes tax information, tip, and partial payment.',
})

export type TemplateConfiguration = Schema.Schema.Type<typeof TemplateConfigurationSchema>

export const ConfigurationSchema = (() => {
  const M0 = TemplateConfigurationSchema
  const M1 = Schema.Struct({
    template_id: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 30, {
        expected: 'a string of at most 30 characters',
      }),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed('PayPal system template')))
      .annotate({
        description:
          "The template ID. The template determines the layout of the invoice. Includes which fields to show and hide.<blockquote><strong>Note:</strong> This is an optional field. If you wish to customize the invoice layout using a specific template, provide a valid template ID here. You can either use an existing template ID or create a new template via the create template API and then use the newly created template's ID.</blockquote>",
      }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({
  description:
    'The invoice configuration details. Includes partial payment, tip, and tax calculated after discount.',
})

export type Configuration = Schema.Schema.Type<typeof ConfigurationSchema>

export const DateTimeSchema = Schema.String.check(
  Schema.isPattern(
    /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
  ),
  Schema.makeFilter((input) => [...input].length >= 20, {
    expected: 'a string of at least 20 characters',
  }),
  Schema.makeFilter((input) => [...input].length <= 64, {
    expected: 'a string of at most 64 characters',
  }),
).annotate({
  description:
    'The date and time, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). Seconds are required while fractional seconds are optional.<blockquote><strong>Note:</strong> The regular expression provides guidance but does not reject all invalid dates.</blockquote>',
})

export type DateTime = Schema.Schema.Type<typeof DateTimeSchema>

export const ConnectionSchema = Schema.Struct({
  platform_name: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^.*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({
      description:
        'The name of the platform. This property supports Unicode. The pattern is not provided because the value is defined by an external party.',
    }),
  ),
  last_sync_time: Schema.optionalKey(
    DateTimeSchema.annotate({
      description:
        'The date and time when the resource is last synced with the accounting platform. This property supports Unicode.',
    }),
  ),
  last_sync_status: Schema.optionalKey(
    Schema.Literals(['IN_PROGRESS', 'SUCCESS', 'FAILED']).annotate({
      description: 'The status of the last sync. This property supports Unicode.',
    }),
  ),
}).annotate({ description: 'This lists last sync status and connection platform name.' })

export type Connection = Schema.Schema.Type<typeof ConnectionSchema>

export const ConnectionListSchema = Schema.Array(ConnectionSchema)
  .check(Schema.isMinLength(1), Schema.isMaxLength(1000))
  .annotate({ description: 'An array of connection-level details.' })

export type ConnectionList = Schema.Schema.Type<typeof ConnectionListSchema>

export const ConnectionsSchema = Schema.Struct({
  connections: Schema.optionalKey(ConnectionListSchema),
}).annotate({
  description:
    'This object contains an array of connection details. It is used to load sync status for a user.',
})

export type Connections = Schema.Schema.Type<typeof ConnectionsSchema>

export const ConnectionsListSchema = Schema.Array(ConnectionsSchema)
  .check(Schema.isMinLength(1), Schema.isMaxLength(1000))
  .annotate({ description: 'An array of connection-level details.' })

export type ConnectionsList = Schema.Schema.Type<typeof ConnectionsListSchema>

export const DateNoTimeSchema = Schema.String.check(
  Schema.isPattern(/^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])$/),
  Schema.makeFilter((input) => [...input].length === 10, { expected: 'a string of 10 characters' }),
).annotate({
  description:
    'The stand-alone date, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). To represent special legal values, such as a date of birth, you should use dates with no associated time or time-zone data. Whenever possible, use the standard `date_time` type. This regular expression does not validate all dates. For example, February 31 is valid and nothing is known about leap years.',
})

export type DateNoTime = Schema.Schema.Type<typeof DateNoTimeSchema>

export const DateRangeSchema = Schema.Struct({
  start: DateNoTimeSchema.annotate({
    description:
      'The start date of the range. Filters invoices by creation date, invoice date, due date, and payment date.',
  }),
  end: DateNoTimeSchema.annotate({
    description:
      'The end date of the range. Filters invoices by creation date, invoice date, due date, and payment date.',
  }),
}).annotate({
  description:
    'The date range. Filters invoices by creation date, invoice date, due date, and payment date.',
})

export type DateRange = Schema.Schema.Type<typeof DateRangeSchema>

export const DateTimeRangeSchema = Schema.Struct({
  start: DateTimeSchema.annotate({
    description:
      'The start date of the range. Filters invoices by creation date, invoice date, due date, and payment date.',
  }),
  end: DateTimeSchema.annotate({
    description:
      'The end date of the range. Filters invoices by creation date, invoice date, due date, and payment date. <blockquote><strong>Note: The regular expression provides guidance but does not reject all invalid dates.</strong></blockquote><br/>Minimum length: 20.<br/>Maximum length: 64<br/>Pattern: <code>^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$</code>',
  }),
}).annotate({
  description:
    'The date and time range. Filters invoices by creation date, invoice date, due date, and payment date.',
})

export type DateTimeRange = Schema.Schema.Type<typeof DateTimeRangeSchema>

export const UnitOfMeasureSchema = Schema.Literals(['QUANTITY', 'HOURS', 'AMOUNT']).annotate({
  description: 'The unit of measure for the invoiced item.',
})

export type UnitOfMeasure = Schema.Schema.Type<typeof UnitOfMeasureSchema>

export const ItemSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[\S\s]*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 22, {
        expected: 'a string of at most 22 characters',
      }),
    ).annotate({ description: 'The ID of the invoice line item.', readOnly: true }),
  ),
  name: Schema.String.check(
    Schema.isPattern(/^[\S\s]*$/),
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The item name for the invoice line item.' }),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[\S\s]*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 1000, {
        expected: 'a string of at most 1000 characters',
      }),
    ).annotate({ description: 'The item description for the invoice line item.' }),
  ),
  quantity: Schema.String.check(
    Schema.isPattern(/\d+(.\d{1,5})?$/),
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 14, {
      expected: 'a string of at most 14 characters',
    }),
  ).annotate({
    description:
      'The quantity of the item that the invoicer provides to the payer. Value is from `-1000000` to `1000000`. Supports up to five decimal places.',
  }),
  unit_amount: MoneySchema.annotate({
    description:
      'The unit price of the item. This does not include tax and discount. Value is from `-1000000` to `1000000`. Supports up to two decimal places.',
  }),
  tax: Schema.optionalKey(
    TaxSchema.annotate({
      description:
        'The tax associated with the item. The tax amount is added to the item total. Value is from `0` to `100`. Supports up to five decimal places.',
    }),
  ),
  item_date: Schema.optionalKey(
    DateNoTimeSchema.annotate({
      description:
        'The date when the item or service was provided, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). For example, *yyyy*-*MM*-*dd*T*z*.',
    }),
  ),
  discount: Schema.optionalKey(
    DiscountSchema.annotate({
      description:
        'Discount as a percent or amount at invoice level. The invoice discount amount is subtracted from the item total.',
    }),
  ),
  unit_of_measure: Schema.optionalKey(
    UnitOfMeasureSchema.annotate({
      description:
        'The unit of measure for the invoiced item. For `AMOUNT` the `unit_amount` and `quantity` are not shown on the invoice.<blockquote><strong>Note:</strong> If your specify different `unit_of_measure` values for the same invoice, the invoice uses the first value.</blockquote>',
    }),
  ),
}).annotate({
  description:
    'An array of invoice line item information. The maximum items for an invoice is `100`.',
})

export type Item = Schema.Schema.Type<typeof ItemSchema>

export const DefinitionsItemListSchema = Schema.Array(ItemSchema)
  .check(Schema.isMinLength(0), Schema.isMaxLength(100))
  .annotate({ description: 'An array of invoice line-item information.' })

export type DefinitionsItemList = Schema.Schema.Type<typeof DefinitionsItemListSchema>

export const RecipientInfoSchema = Schema.Struct({
  billing_info: Schema.optionalKey(
    BillingInfoSchema.annotate({
      description:
        'The billing information for the invoice recipient. Includes name, address, email, phone, and language.',
    }),
  ),
  shipping_info: Schema.optionalKey(
    ContactNameAddressSchema.annotate({
      description:
        "The recipient's shipping information. Includes the user's contact information, which includes name and address.",
    }),
  ),
}).annotate({
  description:
    'The billing and shipping information. Includes name, email, address, phone, and language.',
})

export type RecipientInfo = Schema.Schema.Type<typeof RecipientInfoSchema>

export const DefinitionsRecipientInfoListSchema = Schema.Array(RecipientInfoSchema)
  .check(Schema.isMinLength(0), Schema.isMaxLength(100))
  .annotate({
    description:
      'The billing and shipping information. Includes name, email, address, phone, and language.',
  })

export type DefinitionsRecipientInfoList = Schema.Schema.Type<
  typeof DefinitionsRecipientInfoListSchema
>

export const FileReferenceSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'The ID of the referenced file.' }),
  ),
  reference_url: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2000, {
        expected: 'a string of at most 2000 characters',
      }),
    ).annotate({ description: 'The reference URL for the file.' }),
  ),
  content_type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The [Internet Assigned Numbers Authority (IANA) media type of the file](https://www.iana.org/assignments/media-types/media-types.xhtml).',
    }),
  ),
  create_time: Schema.optionalKey(
    DateTimeSchema.annotate({
      description:
        'The date and time when the file was created, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
    }),
  ),
  size: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
      description: 'The size of the file, in bytes.',
    }),
  ),
}).annotate({
  description:
    'The file reference. Can be a file in PayPal MediaServ, PayPal DMS, or other custom store.',
})

export type FileReference = Schema.Schema.Type<typeof FileReferenceSchema>

export const FileReferenceListSchema = Schema.Array(FileReferenceSchema)
  .check(Schema.isMinLength(0), Schema.isMaxLength(2147483647))
  .annotate({
    description: 'An array of PayPal IDs for the files that are attached to an invoice.',
  })

export type FileReferenceList = Schema.Schema.Type<typeof FileReferenceListSchema>

export const DetailSchema = Schema.Struct({
  reference: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[\S\s]*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 120, {
        expected: 'a string of at most 120 characters',
      }),
    ).annotate({ description: 'The reference data. Includes a Purchase Order (PO) number.' }),
  ),
  currency_code: CurrencyCodeSchema.annotate({
    description:
      'The [three-character ISO-4217 currency code](/docs/integration/direct/rest/currency-codes/) that identifies the currency.',
  }),
  note: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[\S\s]*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 4000, {
        expected: 'a string of at most 4000 characters',
      }),
    ).annotate({
      description:
        'A note to the invoice recipient. Also appears on the invoice notification email.',
    }),
  ),
  terms_and_conditions: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[\S\s]*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 4000, {
        expected: 'a string of at most 4000 characters',
      }),
    ).annotate({
      description:
        'The general terms of the invoice. Can include return or cancellation policy and other terms and conditions.',
    }),
  ),
  memo: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[\S\s]*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ).annotate({ description: 'A private bookkeeping memo for the user.' }),
  ),
  attachments: Schema.optionalKey(FileReferenceListSchema),
}).annotate({
  description: 'The details of the invoice like notes, terms and conditions, memo, attachments.',
})

export type Detail = Schema.Schema.Type<typeof DetailSchema>

export const EmailAddressSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:[A-Za-z0-9!#$%&'*+\/=?^_`{|}~-]+(?:\.[A-Za-z0-9!#$%&'*+\/=?^_`{|}~-]+)*|"(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21\x23-\x5b\x5d-\x7f]|\\[\x01-\x09\x0b\x0c\x0e-\x7f])*")@(?:(?:[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?\.)+[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?|\[(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?|[A-Za-z0-9-]*[A-Za-z0-9]:(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21-\x5a\x53-\x7f]|\\[\x01-\x09\x0b\x0c\x0e-\x7f])+)\])$/,
  ),
  Schema.makeFilter((input) => [...input].length >= 3, {
    expected: 'a string of at least 3 characters',
  }),
  Schema.makeFilter((input) => [...input].length <= 254, {
    expected: 'a string of at most 254 characters',
  }),
).annotate({
  description:
    'The internationalized email address.<blockquote><strong>Note:</strong> Up to 64 characters are allowed before and 255 characters are allowed after the <code>@</code> sign. However, the generally accepted maximum length for an email address is 254 characters. The pattern verifies that an unquoted <code>@</code> sign exists.</blockquote>',
})

export type EmailAddress = Schema.Schema.Type<typeof EmailAddressSchema>

export const EmailAddressListSchema = Schema.Array(EmailAddressSchema)
  .check(Schema.isMinLength(0), Schema.isMaxLength(100))
  .annotate({
    description:
      'An array of one or more CC: emails to which notifications are sent. If you omit this parameter, a notification is sent to all CC: email addresses that are part of the invoice.<blockquote><strong>Note:</strong> Valid values are email addresses in the `additional_recipients` value associated with the invoice.</blockquote>',
  })

export type EmailAddressList = Schema.Schema.Type<typeof EmailAddressListSchema>

export const ErrorLocationSchema = Schema.Literals(['body', 'path', 'query'])
  .pipe(Schema.withDecodingDefault(Effect.succeed('body')))
  .annotate({
    description:
      'The location of the field that caused the error. Value is `body`, `path`, or `query`.',
  })

export type ErrorLocation = Schema.Schema.Type<typeof ErrorLocationSchema>

export const ErrorDetailsSchema = Schema.Struct({
  field: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The field that caused the error. If this field is in the body, set this value to the field's JSON pointer value. Required for client-side errors.",
    }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'The value of the field that caused the error.' }),
  ),
  location: Schema.optionalKey(ErrorLocationSchema),
  issue: Schema.String.annotate({
    description: 'The unique, fine-grained application-level error code.',
  }),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The human-readable description for an issue. The description can change over the lifetime of an API, so clients must not depend on this value.',
    }),
  ),
}).annotate({ description: 'The error details. Required for client-side `4XX` errors.' })

export type ErrorDetails = Schema.Schema.Type<typeof ErrorDetailsSchema>

export const ErrorLinkDescriptionSchema = Schema.Struct({
  href: Schema.String.check(
    Schema.isPattern(/^.*$/),
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 20000, {
      expected: 'a string of at most 20000 characters',
    }),
  ).annotate({
    description:
      'The complete target URL. To make the related call, combine the method with this [URI Template-formatted](https://tools.ietf.org/html/rfc6570) link. For pre-processing, include the `$`, `(`, and `)` characters. The `href` is the key HATEOAS component that links a completed call with a subsequent call.',
  }),
  rel: Schema.String.check(
    Schema.isPattern(/^.*$/),
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ).annotate({
    description:
      'The [link relation type](https://tools.ietf.org/html/rfc5988#section-4), which serves as an ID for a link that unambiguously describes the semantics of the link. See [Link Relations](https://www.iana.org/assignments/link-relations/link-relations.xhtml).',
  }),
  method: Schema.optionalKey(
    Schema.Literals(['GET', 'POST', 'PUT', 'DELETE', 'PATCH']).annotate({
      description: 'The HTTP method required to make the related call.',
    }),
  ),
}).annotate({
  description:
    'The request-related [HATEOAS link](/api/rest/responses/#hateoas-links) information.',
})

export type ErrorLinkDescription = Schema.Schema.Type<typeof ErrorLinkDescriptionSchema>

export const Error400Schema = Schema.Struct({
  name: Schema.optionalKey(Schema.Literal('INVALID_REQUEST')),
  message: Schema.optionalKey(
    Schema.Literal('Request is not well-formed, syntactically incorrect, or violates schema.'),
  ),
  details: Schema.optionalKey(Schema.Array(ErrorDetailsSchema)),
  debug_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The PayPal internal ID. Used for correlation purposes.',
    }),
  ),
  links: Schema.optionalKey(
    Schema.Array(ErrorLinkDescriptionSchema)
      .check(Schema.isMinLength(0), Schema.isMaxLength(10000))
      .annotate({
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
  ),
}).annotate({
  description: 'Request is not well-formed, syntactically incorrect, or violates schema.',
})

export type Error400 = Schema.Schema.Type<typeof Error400Schema>

export const Error401Schema = Schema.Struct({
  name: Schema.optionalKey(Schema.Literal('AUTHENTICATION_FAILURE')),
  message: Schema.optionalKey(
    Schema.Literal(
      'Authentication failed due to missing authorization header, or invalid authentication credentials.',
    ),
  ),
  details: Schema.optionalKey(Schema.Array(ErrorDetailsSchema)),
  debug_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The PayPal internal ID. Used for correlation purposes.',
    }),
  ),
  links: Schema.optionalKey(
    Schema.Array(ErrorLinkDescriptionSchema)
      .check(Schema.isMinLength(0), Schema.isMaxLength(10000))
      .annotate({
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
  ),
}).annotate({
  description:
    'Authentication failed due to missing Authorization header, or invalid authentication credentials.',
})

export type Error401 = Schema.Schema.Type<typeof Error401Schema>

export const Error403Schema = Schema.Struct({
  name: Schema.optionalKey(Schema.Literal('NOT_AUTHORIZED')),
  message: Schema.optionalKey(
    Schema.Literal('Authorization failed due to insufficient permissions.'),
  ),
  details: Schema.optionalKey(Schema.Array(ErrorDetailsSchema)),
  debug_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The PayPal internal ID. Used for correlation purposes.',
    }),
  ),
  links: Schema.optionalKey(
    Schema.Array(ErrorLinkDescriptionSchema)
      .check(Schema.isMinLength(0), Schema.isMaxLength(10000))
      .annotate({
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
  ),
}).annotate({
  description:
    'The client is not authorized to access this resource, although it may have valid credentials. ',
})

export type Error403 = Schema.Schema.Type<typeof Error403Schema>

export const Error404Schema = Schema.Struct({
  name: Schema.optionalKey(Schema.Literal('RESOURCE_NOT_FOUND')),
  message: Schema.optionalKey(Schema.Literal('The specified resource does not exist.')),
  details: Schema.optionalKey(Schema.Array(ErrorDetailsSchema)),
  debug_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The PayPal internal ID. Used for correlation purposes.',
    }),
  ),
  links: Schema.optionalKey(
    Schema.Array(ErrorLinkDescriptionSchema)
      .check(Schema.isMinLength(0), Schema.isMaxLength(10000))
      .annotate({
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
  ),
}).annotate({
  description:
    'The server has not found anything matching the request URI. This either means that the URI is incorrect or the resource is not available.',
})

export type Error404 = Schema.Schema.Type<typeof Error404Schema>

export const Error409Schema = Schema.Struct({
  name: Schema.optionalKey(Schema.Literal('RESOURCE_CONFLICT')),
  message: Schema.optionalKey(
    Schema.Literal('The server has detected a conflict while processing this request.'),
  ),
  details: Schema.optionalKey(Schema.Array(ErrorDetailsSchema)),
  debug_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The PayPal internal ID. Used for correlation purposes.',
    }),
  ),
  links: Schema.optionalKey(
    Schema.Array(ErrorLinkDescriptionSchema)
      .check(Schema.isMinLength(0), Schema.isMaxLength(10000))
      .annotate({
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
  ),
}).annotate({ description: 'The server has detected a conflict while processing this request.' })

export type Error409 = Schema.Schema.Type<typeof Error409Schema>

export const Error415Schema = Schema.Struct({
  name: Schema.optionalKey(Schema.Literal('UNSUPPORTED_MEDIA_TYPE')),
  message: Schema.optionalKey(
    Schema.Literal("The server does not support the request payload's media type."),
  ),
  details: Schema.optionalKey(Schema.Array(ErrorDetailsSchema)),
  debug_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The PayPal internal ID. Used for correlation purposes.',
    }),
  ),
  links: Schema.optionalKey(
    Schema.Array(ErrorLinkDescriptionSchema)
      .check(Schema.isMinLength(0), Schema.isMaxLength(10000))
      .annotate({
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
  ),
}).annotate({ description: "The server does not support the request payload's media type." })

export type Error415 = Schema.Schema.Type<typeof Error415Schema>

export const Error422Schema = Schema.Struct({
  name: Schema.optionalKey(Schema.Literal('UNPROCESSABLE_ENTITY')),
  message: Schema.optionalKey(
    Schema.Literal(
      'The requested action could not be performed, semantically incorrect, or failed business validation.',
    ),
  ),
  details: Schema.optionalKey(Schema.Array(ErrorDetailsSchema)),
  debug_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The PayPal internal ID. Used for correlation purposes.',
    }),
  ),
  links: Schema.optionalKey(
    Schema.Array(ErrorLinkDescriptionSchema)
      .check(Schema.isMinLength(0), Schema.isMaxLength(10000))
      .annotate({
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
  ),
}).annotate({
  description:
    'The requested action cannot be performed and may require interaction with APIs or processes outside of the current request. This is distinct from a 500 response in that there are no systemic problems limiting the API from performing the request.',
})

export type Error422 = Schema.Schema.Type<typeof Error422Schema>

export const Error500Schema = Schema.Struct({
  name: Schema.optionalKey(Schema.Literal('INTERNAL_SERVER_ERROR')),
  message: Schema.optionalKey(Schema.Literal('An internal server error occurred.')),
  debug_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The PayPal internal ID. Used for correlation purposes.',
    }),
  ),
  links: Schema.optionalKey(
    Schema.Array(ErrorLinkDescriptionSchema)
      .check(Schema.isMinLength(0), Schema.isMaxLength(10000))
      .annotate({
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
  ),
}).annotate({
  description:
    'This is either a system or application error, and generally indicates that although the client appeared to provide a correct request, something unexpected has gone wrong on the server.',
  jsonSchemaExamples: [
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

export type Error500 = Schema.Schema.Type<typeof Error500Schema>

export const Error503Schema = Schema.Struct({
  name: Schema.optionalKey(Schema.Literal('SERVICE_UNAVAILABLE')),
  message: Schema.optionalKey(Schema.Literal('Service Unavailable.')),
  debug_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The PayPal internal ID. Used for correlation purposes.',
    }),
  ),
  links: Schema.optionalKey(
    Schema.Array(ErrorLinkDescriptionSchema)
      .check(Schema.isMinLength(0), Schema.isMaxLength(10000))
      .annotate({
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
  ),
}).annotate({
  description:
    'The server is temporarily unable to handle the request, for example, because of planned maintenance or downtime.',
  jsonSchemaExamples: [
    {
      name: 'SERVICE_UNAVAILABLE',
      message: 'Service Unavailable.',
      debug_id: '90957fca61718',
      information_link:
        'https://developer.paypal.com/docs/api/orders/v2/#error-SERVICE_UNAVAILABLE',
    },
  ],
})

export type Error503 = Schema.Schema.Type<typeof Error503Schema>

export const ErrorDefaultSchema = Schema.Union([
  Error400Schema,
  Error401Schema,
  Error403Schema,
  Error404Schema,
  Error409Schema,
  Error415Schema,
  Error422Schema,
  Error500Schema,
  Error503Schema,
]).annotate({ description: 'The default error response.' })

export type ErrorDefault = Schema.Schema.Type<typeof ErrorDefaultSchema>

export const FetchtypeSchema = Schema.Struct({
  fetch_id: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Optional to decide the number or ID.',
  }),
}).annotate({ description: 'Is the fetch type invoice number or id.' })

export type Fetchtype = Schema.Schema.Type<typeof FetchtypeSchema>

export const FieldsSchema = Schema.String.check(
  Schema.isPattern(/^[\S\s]*$/),
  Schema.makeFilter((input) => [...input].length >= 0, {
    expected: 'a string of at least 0 characters',
  }),
  Schema.makeFilter((input) => [...input].length <= 2147483647, {
    expected: 'a string of at most 2147483647 characters',
  }),
).annotate({ description: 'The name of the field.' })

export type Fields = Schema.Schema.Type<typeof FieldsSchema>

export const FieldsListSchema = Schema.Array(FieldsSchema)
  .check(Schema.isMinLength(0), Schema.isMaxLength(5))
  .annotate({
    description:
      'A CSV file of fields to return for the user, if available. Because the invoice object can be very large, field filtering is required. Valid collection fields are <code>items</code>, <code>payments</code>, <code>refunds</code>, <code>additional_recipients_info</code>, and <code>attachments</code>.',
  })

export type FieldsList = Schema.Schema.Type<typeof FieldsListSchema>

export const InvoiceStatusSchema = Schema.Literals([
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
]).annotate({ description: 'The status of the invoice.' })

export type InvoiceStatus = Schema.Schema.Type<typeof InvoiceStatusSchema>

export const PaymentTermTypeSchema = Schema.Literals([
  'DUE_ON_RECEIPT',
  'DUE_ON_DATE_SPECIFIED',
  'NET_10',
  'NET_15',
  'NET_30',
  'NET_45',
  'NET_60',
  'NET_90',
  'NO_DUE_DATE',
]).annotate({
  description:
    'The payment term. Payment can be due upon receipt, a specified date, or in a set number of days.',
})

export type PaymentTermType = Schema.Schema.Type<typeof PaymentTermTypeSchema>

export const PaymentTermSchema = Schema.Struct({
  term_type: Schema.optionalKey(
    PaymentTermTypeSchema.annotate({
      description:
        'The payment term. Payment can be due upon receipt, a specified date, or in a set number of days.',
    }),
  ),
}).annotate({
  description:
    'The payment term of the invoice. Payment can be due upon receipt, a specified date, or in a set number of days.',
})

export type PaymentTerm = Schema.Schema.Type<typeof PaymentTermSchema>

export const InvoicePaymentTermSchema = (() => {
  const M0 = PaymentTermSchema
  const M1 = Schema.Struct({
    due_date: Schema.optionalKey(
      DateNoTimeSchema.annotate({
        description:
          'The date when the invoice payment is due, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). For example, *yyyy*-*MM*-*dd*T*z*.',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({
  description:
    'The payment term of the invoice. Payment can be due upon receipt, a specified date, or in a set number of days.',
})

export type InvoicePaymentTerm = Schema.Schema.Type<typeof InvoicePaymentTermSchema>

export const TemplateMetadataSchema = Schema.Struct({
  create_time: Schema.optionalKey(
    DateTimeSchema.annotate({
      description:
        'The date and time when the resource was created, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
      readOnly: true,
    }),
  ),
  created_by: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[\S\s]*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 2147483647, {
        expected: 'a string of at most 2147483647 characters',
      }),
    ).annotate({
      description: 'The email address of the account that created the resource.',
      readOnly: true,
    }),
  ),
  last_update_time: Schema.optionalKey(
    DateTimeSchema.annotate({
      description:
        'The date and time when the resource was last edited, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
      readOnly: true,
    }),
  ),
  last_updated_by: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[\S\s]*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 2147483647, {
        expected: 'a string of at most 2147483647 characters',
      }),
    ).annotate({
      description: 'The email address of the account that last edited the resource.',
      readOnly: true,
    }),
  ),
}).annotate({
  description: 'The audit metadata. Captures all template actions on create and update.',
})

export type TemplateMetadata = Schema.Schema.Type<typeof TemplateMetadataSchema>

export const InvoiceCreationFlowSchema = Schema.Literals([
  'MULTIPLE_RECIPIENTS_GROUP',
  'BATCH',
  'REGULAR_SINGLE',
]).annotate({
  description:
    'The frequency at which the invoice is sent:<ul><li>Multiple recipient. Sent to multiple recipients.</li><li>Batch. Sent in a batch.</li><li>Regular single. Sent one time to a single recipient.</li></ul>',
})

export type InvoiceCreationFlow = Schema.Schema.Type<typeof InvoiceCreationFlowSchema>

export const MetadataSchema = (() => {
  const M0 = TemplateMetadataSchema
  const M1 = Schema.Struct({
    cancel_time: Schema.optionalKey(
      DateTimeSchema.annotate({
        description:
          'The date and time when the resource was canceled, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
        readOnly: true,
      }),
    ),
    cancelled_by: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The actor who canceled the resource.',
        readOnly: true,
      }),
    ),
    first_sent_time: Schema.optionalKey(
      DateTimeSchema.annotate({
        description:
          'The date and time when the resource was first sent, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
        readOnly: true,
      }),
    ),
    last_sent_time: Schema.optionalKey(
      DateTimeSchema.annotate({
        description:
          'The date and time when the resource was last sent, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
        readOnly: true,
      }),
    ),
    last_sent_by: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The email address of the account that last sent the resource.',
        readOnly: true,
      }),
    ),
    created_by_flow: Schema.optionalKey(
      InvoiceCreationFlowSchema.annotate({
        description: 'The flow variation that created this invoice.',
        readOnly: true,
      }),
    ),
    recipient_view_url: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'The URL for the invoice payer view hosted on paypal.com.',
        readOnly: true,
      }),
    ),
    invoicer_view_url: Schema.optionalKey(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'The URL for the invoice merchant view hosted on paypal.com.',
        readOnly: true,
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({
  description:
    'The audit metadata. Captures all invoicing actions on create, send, update, and cancel.',
})

export type Metadata = Schema.Schema.Type<typeof MetadataSchema>

export const InvoiceDetailSchema = (() => {
  const M0 = DetailSchema
  const M1 = Schema.Struct({
    invoice_number: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 25, {
          expected: 'a string of at most 25 characters',
        }),
      ).annotate({
        description:
          'The invoice number. Default is the number that is auto-incremented number from the last number.',
      }),
    ),
    invoice_date: Schema.optionalKey(
      DateNoTimeSchema.annotate({
        description:
          'The invoice date as specificed by the sender, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). Only UTC is supported in response. For example, *yyyy*-*MM*-*dd*T*z*.',
      }),
    ),
    payment_term: Schema.optionalKey(
      InvoicePaymentTermSchema.annotate({
        description:
          'The payment due date for the invoice. Value is either but not both <code>term_type</code> or <code>due_date</code>.',
      }),
    ),
    metadata: Schema.optionalKey(
      MetadataSchema.annotate({
        description:
          'The audit metadata. Captures all invoicing actions on create, send, update, and cancel.',
        readOnly: true,
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({
  description:
    'The details of the invoice. Includes invoice number, date, payment terms, and audit metadata.',
})

export type InvoiceDetail = Schema.Schema.Type<typeof InvoiceDetailSchema>

export const PhoneDetailListSchema = Schema.Array(PhoneDetailSchema).annotate({
  description:
    "An array of invoicer's phone numbers. The invoicer can choose to hide the phone number on the invoice.",
})

export type PhoneDetailList = Schema.Schema.Type<typeof PhoneDetailListSchema>

export const InvoicerInfoSchema = (() => {
  const M0 = ContactNameAddressSchema
  const M1 = Schema.Struct({
    email_address: Schema.optionalKey(
      RestrictiveEmailAddressSchema.annotate({
        description:
          "The invoicer email address, which must be listed in the user's PayPal profile. If you omit this value, notifications are sent from and to the primary email address but do not appear on the invoice.",
      }),
    ),
    phones: Schema.optionalKey(PhoneDetailListSchema),
    website: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => URL.canParse(input)),
        Schema.makeFilter((input) => [...input].length <= 2048, {
          expected: 'a string of at most 2048 characters',
        }),
      ).annotate({ description: "The invoicer's website." }),
    ),
    tax_id: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ).annotate({ description: "The invoicer's tax ID." }),
    ),
    additional_notes: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 400, {
          expected: 'a string of at most 400 characters',
        }),
      ).annotate({ description: 'Any additional information. Includes business hours.' }),
    ),
    logo_url: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => URL.canParse(input)),
        Schema.makeFilter((input) => [...input].length <= 2000, {
          expected: 'a string of at most 2000 characters',
        }),
      ).annotate({
        description:
          'The full URL to an external logo image. The logo image must not be larger than 250 pixels wide by 90 pixels high.',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'The invoicer business information that appears on the invoice.' })

export type InvoicerInfo = Schema.Schema.Type<typeof InvoicerInfoSchema>

export const RecipientInfoListSchema = Schema.Array(RecipientInfoSchema)
  .check(Schema.isMinLength(0), Schema.isMaxLength(100))
  .annotate({
    description:
      'The billing and shipping information. Includes name, email, address, phone and language.',
  })

export type RecipientInfoList = Schema.Schema.Type<typeof RecipientInfoListSchema>

export const ItemListSchema = Schema.Array(ItemSchema)
  .check(Schema.isMinLength(0), Schema.isMaxLength(100))
  .annotate({ description: 'An array of invoice line item information.' })

export type ItemList = Schema.Schema.Type<typeof ItemListSchema>

export const PaymentTypeSchema = Schema.Literals(['PAYPAL', 'EXTERNAL']).annotate({
  description: 'The payment type. Can be PayPal or an external payment. Includes cash or a check.',
})

export type PaymentType = Schema.Schema.Type<typeof PaymentTypeSchema>

export const PaymentMethodSchema = Schema.Literals([
  'BANK_TRANSFER',
  'CASH',
  'CHECK',
  'CREDIT_CARD',
  'DEBIT_CARD',
  'PAYPAL',
  'WIRE_TRANSFER',
  'OTHER',
]).annotate({
  description: 'The payment mode or method through which the invoicer can accept the payments.',
})

export type PaymentMethod = Schema.Schema.Type<typeof PaymentMethodSchema>

export const PaymentDetailSchema = Schema.Struct({
  type: Schema.optionalKey(
    PaymentTypeSchema.annotate({
      description:
        'The payment type in an invoicing flow which can be PayPal or an external cash or check payment.',
      readOnly: true,
    }),
  ),
  payment_id: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[\S\s]*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 22, {
        expected: 'a string of at most 22 characters',
      }),
    ).annotate({
      description:
        'The ID for a PayPal payment transaction. Required for the `PAYPAL` payment type.',
    }),
  ),
  payment_date: Schema.optionalKey(
    DateNoTimeSchema.annotate({
      description:
        'The date when the invoice was paid, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). For example, *yyyy*-*MM*-*dd* *z*.',
    }),
  ),
  method: PaymentMethodSchema.annotate({
    description: 'The payment mode or method through which the invoicer can accept the payment.',
  }),
  note: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[\S\s]*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 2000, {
        expected: 'a string of at most 2000 characters',
      }),
    ).annotate({ description: 'A note associated with an external cash or check payment.' }),
  ),
  amount: Schema.optionalKey(
    MoneySchema.annotate({
      description:
        'The payment amount to record against the invoice. If you omit this parameter, the total invoice amount is marked as paid. This amount cannot exceed the amount due.',
    }),
  ),
  shipping_info: Schema.optionalKey(
    ContactNameAddressSchema.annotate({
      description:
        "The recipient's shipping information. Includes the user's contact information, which includes name and address.",
    }),
  ),
}).annotate({
  description:
    'The payment details of the invoice. Includes payment type, method, date, discount, and transaction type.',
})

export type PaymentDetail = Schema.Schema.Type<typeof PaymentDetailSchema>

export const PaymentDetailListSchema = Schema.Array(PaymentDetailSchema)
  .check(Schema.isMinLength(0), Schema.isMaxLength(100))
  .annotate({
    description:
      'An array of payment details for the invoice. The payment details of the invoice like payment type, method, date, discount and transaction type.',
    readOnly: true,
  })

export type PaymentDetailList = Schema.Schema.Type<typeof PaymentDetailListSchema>

export const PaymentsSchema = Schema.Struct({
  paid_amount: Schema.optionalKey(
    MoneySchema.annotate({
      description: 'The aggregated payment amounts against this invoice.',
      readOnly: true,
    }),
  ),
  transactions: Schema.optionalKey(PaymentDetailListSchema),
}).annotate({ description: 'An array of payments registered against the invoice.' })

export type Payments = Schema.Schema.Type<typeof PaymentsSchema>

export const RefundDetailSchema = Schema.Struct({
  type: Schema.optionalKey(
    PaymentTypeSchema.annotate({
      description:
        'The PayPal refund type. Indicates whether the refund was paid through PayPal or externally in the invoicing flow. The record refund method supports the `EXTERNAL` refund type. The `PAYPAL` refund type is supported for backward compatibility.',
      readOnly: true,
    }),
  ),
  refund_id: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[\S\s]*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 22, {
        expected: 'a string of at most 22 characters',
      }),
    ).annotate({
      description:
        'The ID for a PayPal payment transaction. Required for the `PAYPAL` payment type.',
      readOnly: true,
    }),
  ),
  refund_date: Schema.optionalKey(
    DateNoTimeSchema.annotate({
      description:
        'The date when the invoice was refunded, in [Internet date format](https://tools.ietf.org/html/rfc3339#section-5.6). For example, `2014-02-27`.',
    }),
  ),
  amount: Schema.optionalKey(
    MoneySchema.annotate({
      description:
        'The amount to record as refunded. If you omit the amount, the total invoice paid amount is recorded as refunded.',
    }),
  ),
  method: PaymentMethodSchema.annotate({
    description: 'The payment mode or method through which the invoicer can accept the payments.',
  }),
}).annotate({
  description:
    'The refund details of the invoice. Includes the refund type, date, amount, and method.',
})

export type RefundDetail = Schema.Schema.Type<typeof RefundDetailSchema>

export const RefundDetailListSchema = Schema.Array(RefundDetailSchema)
  .check(Schema.isMinLength(0), Schema.isMaxLength(100))
  .annotate({
    description:
      'An array of refund details for the invoice. Includes the refund type, date, amount, and method.',
    readOnly: true,
  })

export type RefundDetailList = Schema.Schema.Type<typeof RefundDetailListSchema>

export const RefundsSchema = Schema.Struct({
  refund_amount: Schema.optionalKey(
    MoneySchema.annotate({ description: 'The aggregated refund amounts.', readOnly: true }),
  ),
  transactions: Schema.optionalKey(RefundDetailListSchema),
}).annotate({
  description: 'The invoicing refund details. Includes the refund type, date, amount, and method.',
})

export type Refunds = Schema.Schema.Type<typeof RefundsSchema>

export const LinkDescriptionSchema = Schema.Struct({
  href: Schema.String.annotate({
    description:
      'The complete target URL. To make the related call, combine the method with this [URI Template-formatted](https://tools.ietf.org/html/rfc6570) link. For pre-processing, include the `$`, `(`, and `)` characters. The `href` is the key HATEOAS component that links a completed call with a subsequent call.',
  }),
  rel: Schema.String.annotate({
    description:
      'The [link relation type](https://tools.ietf.org/html/rfc5988#section-4), which serves as an ID for a link that unambiguously describes the semantics of the link. See [Link Relations](https://www.iana.org/assignments/link-relations/link-relations.xhtml).',
  }),
  method: Schema.optionalKey(
    Schema.Literals([
      'GET',
      'POST',
      'PUT',
      'DELETE',
      'HEAD',
      'CONNECT',
      'OPTIONS',
      'PATCH',
    ]).annotate({ description: 'The HTTP method required to make the related call.' }),
  ),
}).annotate({
  description:
    'The request-related [HATEOAS link](/api/rest/responses/#hateoas-links) information.',
})

export type LinkDescription = Schema.Schema.Type<typeof LinkDescriptionSchema>

export const LinkDescriptionListSchema = Schema.Array(LinkDescriptionSchema)
  .check(Schema.isMinLength(0), Schema.isMaxLength(2147483647))
  .annotate({
    description:
      'An array of request-related [HATEOAS links](/docs/api/reference/api-responses/#hateoas-links).',
    readOnly: true,
  })

export type LinkDescriptionList = Schema.Schema.Type<typeof LinkDescriptionListSchema>

export const InvoiceSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[\s\S]*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 30, {
        expected: 'a string of at most 30 characters',
      }),
    ).annotate({ description: 'The ID of the invoice.', readOnly: true }),
  ),
  parent_id: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[\s\S]*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 30, {
        expected: 'a string of at most 30 characters',
      }),
    ).annotate({
      description:
        'The parent ID to an invoice that defines the group invoice to which the invoice is related.',
      readOnly: true,
    }),
  ),
  status: Schema.optionalKey(InvoiceStatusSchema.annotate({ readOnly: true })),
  detail: InvoiceDetailSchema.annotate({
    description:
      'The details of the invoice. Includes the invoice number, date, payment terms, and audit metadata.',
  }),
  invoicer: Schema.optionalKey(
    InvoicerInfoSchema.annotate({
      description:
        'The invoicer information. Includes the business name, email, address, phone, fax, tax ID, additional notes, and logo URL.',
    }),
  ),
  primary_recipients: Schema.optionalKey(RecipientInfoListSchema),
  additional_recipients: Schema.optionalKey(EmailAddressListSchema),
  items: Schema.optionalKey(ItemListSchema),
  configuration: Schema.optionalKey(
    ConfigurationSchema.annotate({
      description:
        'The invoice configuration details. Includes partial payment, tip, and tax calculated after discount.',
    }),
  ),
  amount: Schema.optionalKey(
    AmountSummaryDetailSchema.annotate({
      description: 'The invoice amount summary of item total, discount, tax total and shipping..',
    }),
  ),
  due_amount: Schema.optionalKey(
    MoneySchema.annotate({
      description: 'The due amount, which is the balance amount outstanding after payments.',
      readOnly: true,
    }),
  ),
  gratuity: Schema.optionalKey(
    MoneySchema.annotate({
      description: 'The amount paid by the payer as gratuity to the invoicer.',
      readOnly: true,
    }),
  ),
  payments: Schema.optionalKey(
    PaymentsSchema.annotate({ description: 'List of payments registered against the invoice..' }),
  ),
  refunds: Schema.optionalKey(
    RefundsSchema.annotate({
      description:
        'List of refunds against this invoice. The invoicing refund details includes refund type, date, amount, and method.',
    }),
  ),
  links: Schema.optionalKey(LinkDescriptionListSchema),
}).annotate({
  description:
    'The invoice details which includes all information of the invoice like items, billing information.',
})

export type Invoice = Schema.Schema.Type<typeof InvoiceSchema>

export const InvoiceConnectionDetailsSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[A-Za-z0-9\-]+$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({ description: 'The ID of the invoice. This property supports Unicode.' }),
  ),
  connection_status: Schema.optionalKey(ConnectionsListSchema),
}).annotate({ description: 'Returns invoice connection status with timestamp per invoice.' })

export type InvoiceConnectionDetails = Schema.Schema.Type<typeof InvoiceConnectionDetailsSchema>

export const InvoiceListSchema = Schema.Array(InvoiceSchema)
  .check(Schema.isMinLength(0), Schema.isMaxLength(100))
  .annotate({ description: 'The list of invoices that match the search criteria.', readOnly: true })

export type InvoiceList = Schema.Schema.Type<typeof InvoiceListSchema>

export const InvoiceNumberSchema = Schema.Struct({
  invoice_number: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[\S\s]*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 25, {
        expected: 'a string of at most 25 characters',
      }),
    ).annotate({
      description:
        'The invoice number. If you omit this value, the default is the auto-incremented number from the last number.',
      readOnly: true,
    }),
  ),
  invoice_id: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^(INV2-)[A-Z0-9\-]{19}$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 24, {
        expected: 'a string of at most 24 characters',
      }),
    ).annotate({ description: 'Resource Id.', readOnly: true }),
  ),
}).annotate({ description: 'The invoice number.' })

export type InvoiceNumber = Schema.Schema.Type<typeof InvoiceNumberSchema>

export const InvoiceStatusListSchema = Schema.Array(InvoiceStatusSchema)
  .check(Schema.isMinLength(0), Schema.isMaxLength(5))
  .annotate({ description: 'An array of status values.' })

export type InvoiceStatusList = Schema.Schema.Type<typeof InvoiceStatusListSchema>

export const InvoicesSchema = Schema.Struct({
  total_pages: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(2147483647),
    ).annotate({
      description:
        'The total number of pages that are available for the search criteria. <blockquote><strong>Note:</strong> Clients MUST NOT assume that the value of total_pages is constant. The value MAY change from one request to the next</blockquote>',
      readOnly: true,
    }),
  ),
  total_items: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(2147483647),
    ).annotate({
      description:
        'The total number of invoices that match the search criteria.<blockquote><strong>Note:</strong> Clients MUST NOT assume that the value of <code>total_items</code> is constant. The value MAY change from one request to the next.</blockquote>',
      readOnly: true,
    }),
  ),
  items: Schema.optionalKey(InvoiceListSchema),
  links: Schema.optionalKey(LinkDescriptionListSchema),
}).annotate({
  description:
    'An array of merchant invoices. Includes the total invoices count and [HATEOAS links](/docs/api/reference/api-responses/#hateoas-links) for navigation.',
})

export type Invoices = Schema.Schema.Type<typeof InvoicesSchema>

export const InvoicesCancel400Schema = Schema.Struct({
  details: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_STRING_MAX_LENGTH')),
          description: Schema.optionalKey(
            Schema.Literal('Field value exceeded the maximum allowed number of characters.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_ARRAY_MAX_ITEMS')),
          description: Schema.optionalKey(
            Schema.Literal(
              'Only maximum of 100 email address is supported in additional recipients.',
            ),
          ),
        }),
      ]),
    ),
  ),
})

export type InvoicesCancel400 = Schema.Schema.Type<typeof InvoicesCancel400Schema>

export const InvoicesCancel422Schema = Schema.Struct({
  details: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('CANNOT_CANCEL_DRAFT_INVOICE')),
          description: Schema.optionalKey(Schema.Literal('Draft invoice cannot be canceled.')),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('CANNOT_CANCEL_PAID_INVOICE')),
          description: Schema.optionalKey(
            Schema.Literal('Cannot cancel a paid or partially paid invoice.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('CANNOT_CANCEL_REFUNDED_INVOICE')),
          description: Schema.optionalKey(
            Schema.Literal('Cannot cancel a refunded or partially refunded invoice.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('CANNOT_CANCEL_SCHEDULED_INVOICE')),
          description: Schema.optionalKey(Schema.Literal('Cannot cancel a scheduled invoice.')),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVOICE_CANCELED_ALREADY')),
          description: Schema.optionalKey(Schema.Literal('Invoice is already cancelled.')),
        }),
      ]),
    ),
  ),
})

export type InvoicesCancel422 = Schema.Schema.Type<typeof InvoicesCancel422Schema>

export const InvoicesCreate400Schema = Schema.Struct({
  details: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_STRING_MAX_LENGTH')),
          description: Schema.optionalKey(
            Schema.Literal('Address line2 length should be less than 300 characters.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_STRING_LENGTH')),
          description: Schema.optionalKey(
            Schema.Literal('National Number length should be between 1 and 14.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_STRING_MAX_LENGTH')),
          description: Schema.optionalKey(
            Schema.Literal('Address line1 length should be less than 300 characters.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_PARAMETER_SYNTAX')),
          description: Schema.optionalKey(Schema.Literal('Country code is invalid.')),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_STRING_MAX_LENGTH')),
          description: Schema.optionalKey(
            Schema.Literal('Custom label length should be less than 50 characters.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_STRING_MAX_LENGTH')),
          description: Schema.optionalKey(
            Schema.Literal('Given name length should be less than 140 characters.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_STRING_LENGTH')),
          description: Schema.optionalKey(Schema.Literal('Language is invalid.')),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_STRING_MAX_LENGTH')),
          description: Schema.optionalKey(
            Schema.Literal('Admin area1 length should be less than 300 characters.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_STRING_LENGTH')),
          description: Schema.optionalKey(
            Schema.Literal('Item quantity length should be 1 and 14.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_STRING_MAX_LENGTH')),
          description: Schema.optionalKey(
            Schema.Literal('Surname length should be less than 140 characters.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_STRING_LENGTH')),
          description: Schema.optionalKey(
            Schema.Literal('Attachment reference url length should be between 1 and 2000.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_STRING_LENGTH')),
          description: Schema.optionalKey(
            Schema.Literal('Country code length should be 2 characters.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_STRING_LENGTH')),
          description: Schema.optionalKey(
            Schema.Literal('Currency code length should be 3 characters.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_STRING_MAX_LENGTH')),
          description: Schema.optionalKey(
            Schema.Literal('Business name length should be less than 300 characters.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_STRING_MAX_LENGTH')),
          description: Schema.optionalKey(
            Schema.Literal('Minimum due amount length should be less than 32 characters.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_STRING_LENGTH')),
          description: Schema.optionalKey(
            Schema.Literal('Attachment id length should be between 1 and 255.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_STRING_MAX_LENGTH')),
          description: Schema.optionalKey(
            Schema.Literal('Admin area2 length should be less than 300 characters.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_STRING_MAX_LENGTH')),
          description: Schema.optionalKey(
            Schema.Literal('Tax name length should be less than 100.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_STRING_MAX_LENGTH')),
          description: Schema.optionalKey(
            Schema.Literal('Website url length should be less than 2048 characters.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_STRING_MAX_LENGTH')),
          description: Schema.optionalKey(
            Schema.Literal('Postal code length should be less than 60 characters.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_PARAMETER_SYNTAX')),
          description: Schema.optionalKey(Schema.Literal('National Number is not valid.')),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_STRING_MAX_LENGTH')),
          description: Schema.optionalKey(
            Schema.Literal('Memo length should be less than 4000 characters.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_STRING_MAX_LENGTH')),
          description: Schema.optionalKey(
            Schema.Literal('Item name length should be less than 200 characters.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_STRING_LENGTH')),
          description: Schema.optionalKey(
            Schema.Literal('country code length should be between 1 and 3.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_STRING_MAX_LENGTH')),
          description: Schema.optionalKey(
            Schema.Literal('Template Id length should be less than 22 characters.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_STRING_MAX_LENGTH')),
          description: Schema.optionalKey(
            Schema.Literal('Logo url length should be less than 4000 characters.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_STRING_MAX_LENGTH')),
          description: Schema.optionalKey(
            Schema.Literal('Invoice note length should be less than 4000 characters.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_STRING_MAX_LENGTH')),
          description: Schema.optionalKey(
            Schema.Literal('Reference field length should be less than 120 characters.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_PARAMETER_SYNTAX')),
          description: Schema.optionalKey(Schema.Literal('Due date is invalid.')),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_STRING_MAX_LENGTH')),
          description: Schema.optionalKey(
            Schema.Literal('Terms and Conditions length should be less than 4000 characters.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_STRING_LENGTH')),
          description: Schema.optionalKey(
            Schema.Literal('Email address length should be between 3 and 254.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_STRING_MAX_LENGTH')),
          description: Schema.optionalKey(
            Schema.Literal('Additional data length should be less than 4000.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_STRING_MAX_LENGTH')),
          description: Schema.optionalKey(
            Schema.Literal(
              'Additional information value length should be less than 40 characters.',
            ),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_STRING_MAX_LENGTH')),
          description: Schema.optionalKey(
            Schema.Literal('Tax id length should be less than 100 characters.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_PARAMETER_SYNTAX')),
          description: Schema.optionalKey(Schema.Literal('Invoice date is invalid.')),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_STRING_LENGTH')),
          description: Schema.optionalKey(Schema.Literal('Invoice date is invalid.')),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_STRING_MAX_LENGTH')),
          description: Schema.optionalKey(
            Schema.Literal('Invoice number length should be less than 25 characters.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_PARAMETER_SYNTAX')),
          description: Schema.optionalKey(Schema.Literal('Item Date is invalid.')),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_STRING_MAX_LENGTH')),
          description: Schema.optionalKey(
            Schema.Literal('Item description length should be less than 1000 characters.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_STRING_MAX_LENGTH')),
          description: Schema.optionalKey(
            Schema.Literal('Shipping Tax name length should be less than 100 characters.'),
          ),
        }),
      ]),
    ),
  ),
})

export type InvoicesCreate400 = Schema.Schema.Type<typeof InvoicesCreate400Schema>

export const InvoicesGenerateQrCode400Schema = Schema.Struct({
  details: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_INTEGER_MAX_VALUE')),
          description: Schema.optionalKey(Schema.Literal('Value exceeds max value.')),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_INTEGER_MIN_VALUE')),
          description: Schema.optionalKey(Schema.Literal('Value less than minimum value.')),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_PARAMETER_SYNTAX')),
          description: Schema.optionalKey(
            Schema.Literal('Value of the field does not conform to the expected format.'),
          ),
        }),
      ]),
    ),
  ),
})

export type InvoicesGenerateQrCode400 = Schema.Schema.Type<typeof InvoicesGenerateQrCode400Schema>

export const InvoicesPayments400Schema = Schema.Struct({
  details: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('MISSING_REQUIRED_PARAMETER')),
          description: Schema.optionalKey(
            Schema.Literal('Payment method is missing. Please provide a valid payment method.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_PAYMENT_METHOD')),
          description: Schema.optionalKey(
            Schema.Literal('The value provided is not an acceptable method of payment.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('NOT_SUPPORTED')),
          description: Schema.optionalKey(Schema.Literal('Currency code is not supported.')),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_STRING_LENGTH')),
          description: Schema.optionalKey(
            Schema.Literal('Currency code length should be 3 characters.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('MISSING_REQUIRED_PARAMETER')),
          description: Schema.optionalKey(
            Schema.Literal('Amount value is missing. Please provide a valid amount.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_STRING_MAX_LENGTH')),
          description: Schema.optionalKey(
            Schema.Literal(
              'Amount value cannot be greater than the maximum limit of 32 characters length.',
            ),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_PARAMETER_SYNTAX')),
          description: Schema.optionalKey(
            Schema.Literal('Amount value is invalid. Should be a numeric value.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('VALUE_CANNOT_BE_ZERO')),
          description: Schema.optionalKey(
            Schema.Literal('Payment amount cannot be zero. Please provide a valid amount.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_DECIMAL_VALUE')),
          description: Schema.optionalKey(
            Schema.Literal(
              'Payment amount value is invalid. Can have non-negative value with maximum 7 digits and upto 2 fractions.',
            ),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_INTEGER_VALUE')),
          description: Schema.optionalKey(
            Schema.Literal(
              'Payment amount value is invalid. Can have non-negative value with maximum 6 digits.',
            ),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_PARAMETER_SYNTAX')),
          description: Schema.optionalKey(Schema.Literal('Date should be of format yyyy-mm-dd.')),
        }),
      ]),
    ),
  ),
})

export type InvoicesPayments400 = Schema.Schema.Type<typeof InvoicesPayments400Schema>

export const InvoicesPayments422Schema = Schema.Struct({
  details: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('PAYMENT_AMOUNT_GREATER_THAN_AMOUNT_DUE')),
          description: Schema.optionalKey(
            Schema.Literal('Payment amount is greater than the amount due.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_INVOICE_TYPE')),
          description: Schema.optionalKey(
            Schema.Literal('The invoice type is not valid for paying an invoice.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('CANNOT_PROCESS_PAYMENTS')),
          description: Schema.optionalKey(
            Schema.Literal('Current invoice state does not support payment processing.'),
          ),
        }),
      ]),
    ),
  ),
})

export type InvoicesPayments422 = Schema.Schema.Type<typeof InvoicesPayments422Schema>

export const InvoicesPaymentsDelete422Schema = Schema.Struct({
  details: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('CANNOT_DELETE_EXTERNAL_PAYMENT')),
          description: Schema.optionalKey(
            Schema.Literal(
              'The external payment cannot be deleted as the recorded refund cannot exceed the recored payment for an invoice.',
            ),
          ),
        }),
      ]),
    ),
  ),
})

export type InvoicesPaymentsDelete422 = Schema.Schema.Type<typeof InvoicesPaymentsDelete422Schema>

export const InvoicesRefunds400Schema = Schema.Struct({
  details: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('MISSING_REQUIRED_PARAMETER')),
          description: Schema.optionalKey(
            Schema.Literal('Payment method is missing. Please provide a valid payment method.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_REFUND_METHOD')),
          description: Schema.optionalKey(
            Schema.Literal('The value provided is not an acceptable method of refund.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_PARAMETER_SYNTAX')),
          description: Schema.optionalKey(
            Schema.Literal('The value provided is not an acceptable method of refund.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_STRING_LENGTH')),
          description: Schema.optionalKey(
            Schema.Literal('Currency code length should be 3 characters.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('NOT_SUPPORTED')),
          description: Schema.optionalKey(
            Schema.Literal('Currency code is not supported. Please provide a valid currency code.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('MISSING_REQUIRED_PARAMETER')),
          description: Schema.optionalKey(
            Schema.Literal('Amount value is missing. Please provide a valid amount.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_PARAMETER_SYNTAX')),
          description: Schema.optionalKey(
            Schema.Literal('Amount value is invalid. Should be a numeric value.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_STRING_MAX_LENGTH')),
          description: Schema.optionalKey(
            Schema.Literal(
              'Amount value cannot be greater than the maximum limit of 32 characters length.',
            ),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('VALUE_CANNOT_BE_ZERO')),
          description: Schema.optionalKey(Schema.Literal('Refund amount cannot be zero.')),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_INTEGER_VALUE')),
          description: Schema.optionalKey(
            Schema.Literal(
              'Refund amount value is invalid. Can have non-negative value with maximum 6 digits.',
            ),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_DECIMAL_VALUE')),
          description: Schema.optionalKey(
            Schema.Literal(
              'Refund amount value is invalid. Can have non-negative value with maximum 7 digits and upto 2 fractions.',
            ),
          ),
        }),
      ]),
    ),
  ),
})

export type InvoicesRefunds400 = Schema.Schema.Type<typeof InvoicesRefunds400Schema>

export const InvoicesRefunds422Schema = Schema.Struct({
  details: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_REFUND_AMOUNT')),
          description: Schema.optionalKey(
            Schema.Literal('Recorded refunds cannot exceed recorded payments.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('CANNOT_PROCESS_REFUNDS')),
          description: Schema.optionalKey(
            Schema.Literal('Current invoice state does not support refunds.'),
          ),
        }),
      ]),
    ),
  ),
})

export type InvoicesRefunds422 = Schema.Schema.Type<typeof InvoicesRefunds422Schema>

export const InvoicesRemind400Schema = Schema.Struct({
  details: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_STRING_MAX_LENGTH')),
          description: Schema.optionalKey(Schema.Literal('the value of a field is too long.')),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_ARRAY_MAX_ITEMS')),
          description: Schema.optionalKey(
            Schema.Literal(
              'Only maximum of 100 email address is supported in additional recipients.',
            ),
          ),
        }),
      ]),
    ),
  ),
})

export type InvoicesRemind400 = Schema.Schema.Type<typeof InvoicesRemind400Schema>

export const InvoicesRemind422Schema = Schema.Struct({
  details: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('CANNOT_REMIND_INVOICE')),
          description: Schema.optionalKey(
            Schema.Literal(
              'You cannot remind an invoice which is in DRAFT status. Only UNPAID, SENT and PARTIALLY_PAID invoices can be reminded.',
            ),
          ),
        }),
      ]),
    ),
  ),
})

export type InvoicesRemind422 = Schema.Schema.Type<typeof InvoicesRemind422Schema>

export const InvoicesSearchInvoices400Schema = Schema.Struct({
  details: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_INTEGER_MAX_VALUE')),
          description: Schema.optionalKey(Schema.Literal('Value exceeds max value.')),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_INTEGER_MIN_VALUE')),
          description: Schema.optionalKey(Schema.Literal('Value less than minimum value.')),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_STRING_MAX_LENGTH')),
          description: Schema.optionalKey(Schema.Literal('the value of a field is too long.')),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_ARRAY_MAX_ITEMS')),
          description: Schema.optionalKey(
            Schema.Literal('the number of items in an array parameter is too large.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_STRING_LENGTH')),
          description: Schema.optionalKey(
            Schema.Literal('the value of a field is either too short or too long.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_STRING_MAX_LENGTH')),
          description: Schema.optionalKey(Schema.Literal('the value of a field is too long.')),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_PARAMETER_SYNTAX')),
          description: Schema.optionalKey(
            Schema.Literal('the value of a field does not conform to the expected format.'),
          ),
        }),
      ]),
    ),
  ),
})

export type InvoicesSearchInvoices400 = Schema.Schema.Type<typeof InvoicesSearchInvoices400Schema>

export const InvoicesUpdate400Schema = Schema.Struct({
  details: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_STRING_MAX_LENGTH')),
          description: Schema.optionalKey(
            Schema.Literal('Address line2 length should be less than 300 characters.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_STRING_LENGTH')),
          description: Schema.optionalKey(
            Schema.Literal('National Number length should be between 1 and 14.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_STRING_MAX_LENGTH')),
          description: Schema.optionalKey(
            Schema.Literal('Address line1 length should be less than 300 characters.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_PARAMETER_SYNTAX')),
          description: Schema.optionalKey(Schema.Literal('Country code is invalid.')),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_STRING_MAX_LENGTH')),
          description: Schema.optionalKey(
            Schema.Literal('Custom label length should be less than 50 characters.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_STRING_MAX_LENGTH')),
          description: Schema.optionalKey(
            Schema.Literal('Given name length should be less than 140 characters.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_STRING_LENGTH')),
          description: Schema.optionalKey(Schema.Literal('Language is invalid.')),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_STRING_MAX_LENGTH')),
          description: Schema.optionalKey(
            Schema.Literal('Admin area1 length should be less than 300 characters.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_STRING_LENGTH')),
          description: Schema.optionalKey(
            Schema.Literal('Item quantity length should be 1 and 14.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_STRING_MAX_LENGTH')),
          description: Schema.optionalKey(
            Schema.Literal('Surname length should be less than 140 characters.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_STRING_LENGTH')),
          description: Schema.optionalKey(
            Schema.Literal('Attachment reference url length should be between 1 and 2000.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_STRING_LENGTH')),
          description: Schema.optionalKey(
            Schema.Literal('Country code length should be 2 characters.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_STRING_LENGTH')),
          description: Schema.optionalKey(
            Schema.Literal('Currency code length should be 3 characters.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_STRING_MAX_LENGTH')),
          description: Schema.optionalKey(
            Schema.Literal('Business name length should be less than 300 characters.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_STRING_MAX_LENGTH')),
          description: Schema.optionalKey(
            Schema.Literal('Minimum due amount length should be less than 32 characters.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_STRING_LENGTH')),
          description: Schema.optionalKey(
            Schema.Literal('Attachment id length should be between 1 and 255.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_STRING_MAX_LENGTH')),
          description: Schema.optionalKey(
            Schema.Literal('Admin area2 length should be less than 300 characters.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_STRING_MAX_LENGTH')),
          description: Schema.optionalKey(
            Schema.Literal('Tax name length should be less than 100.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_STRING_MAX_LENGTH')),
          description: Schema.optionalKey(
            Schema.Literal('Website url length should be less than 2048 characters.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_STRING_MAX_LENGTH')),
          description: Schema.optionalKey(
            Schema.Literal('Postal code length should be less than 60 characters.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_PARAMETER_SYNTAX')),
          description: Schema.optionalKey(Schema.Literal('National Number is not valid.')),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_STRING_MAX_LENGTH')),
          description: Schema.optionalKey(
            Schema.Literal('Memo length should be less than 4000 characters.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_STRING_MAX_LENGTH')),
          description: Schema.optionalKey(
            Schema.Literal('Item name length should be less than 200 characters.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_STRING_LENGTH')),
          description: Schema.optionalKey(
            Schema.Literal('country code length should be between 1 and 3.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_STRING_MAX_LENGTH')),
          description: Schema.optionalKey(
            Schema.Literal('Template Id length should be less than 22 characters.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_STRING_MAX_LENGTH')),
          description: Schema.optionalKey(
            Schema.Literal('Logo url length should be less than 4000 characters.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_STRING_MAX_LENGTH')),
          description: Schema.optionalKey(
            Schema.Literal('Invoice note length should be less than 4000 characters.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_STRING_MAX_LENGTH')),
          description: Schema.optionalKey(
            Schema.Literal('Reference field length should be less than 120 characters.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_PARAMETER_SYNTAX')),
          description: Schema.optionalKey(Schema.Literal('Due date is invalid.')),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_STRING_MAX_LENGTH')),
          description: Schema.optionalKey(
            Schema.Literal('Terms and Conditions length should be less than 4000 characters.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_STRING_LENGTH')),
          description: Schema.optionalKey(
            Schema.Literal('Email address length should be between 3 and 254.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_STRING_MAX_LENGTH')),
          description: Schema.optionalKey(
            Schema.Literal('Additional data length should be less than 4000.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_STRING_MAX_LENGTH')),
          description: Schema.optionalKey(
            Schema.Literal(
              'Additional information value length should be less than 40 characters.',
            ),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_STRING_MAX_LENGTH')),
          description: Schema.optionalKey(
            Schema.Literal('Tax id length should be less than 100 characters.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_PARAMETER_SYNTAX')),
          description: Schema.optionalKey(Schema.Literal('Invoice date is invalid.')),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_STRING_LENGTH')),
          description: Schema.optionalKey(Schema.Literal('Invoice date is invalid.')),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_STRING_MAX_LENGTH')),
          description: Schema.optionalKey(
            Schema.Literal('Invoice number length should be less than 25 characters.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_PARAMETER_SYNTAX')),
          description: Schema.optionalKey(Schema.Literal('Item Date is invalid.')),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_STRING_MAX_LENGTH')),
          description: Schema.optionalKey(
            Schema.Literal('Item description length should be less than 1000 characters.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_STRING_MAX_LENGTH')),
          description: Schema.optionalKey(
            Schema.Literal('Shipping Tax name length should be less than 100 characters.'),
          ),
        }),
      ]),
    ),
  ),
})

export type InvoicesUpdate400 = Schema.Schema.Type<typeof InvoicesUpdate400Schema>

export const InvoicesUpdate422Schema = Schema.Struct({
  details: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('USER_NOT_FOUND')),
          description: Schema.optionalKey(
            Schema.Literal('User is not associated with paypal based on invoicer email.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('AUTH_FLOW_REQUIRED')),
          description: Schema.optionalKey(
            Schema.Literal('User is required to pass auth challenge'),
          ),
        }),
      ]),
    ),
  ),
})

export type InvoicesUpdate422 = Schema.Schema.Type<typeof InvoicesUpdate422Schema>

export const NotificationSchema = Schema.Struct({
  subject: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[\S\s]*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 4000, {
        expected: 'a string of at most 4000 characters',
      }),
    ).annotate({
      description:
        'The subject of the email that is sent as a notification to the recipient.<blockquote><strong>Note:</strong> User-provided values for this field will not be honored and the subject will always be defaulted to a system-defined value.</blockquote>',
    }),
  ),
  note: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[\S\s]*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 4000, {
        expected: 'a string of at most 4000 characters',
      }),
    ).annotate({
      description:
        'A note to the payer.<blockquote><strong>Note:</strong> User-provided values for this field will not be honored and the note will always be defaulted to a system-defined value.</blockquote>',
    }),
  ),
  send_to_invoicer: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
    { description: 'Indicates whether to send a copy of the email to the merchant.' },
  ),
  send_to_recipient: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate(
    { description: 'Indicates whether to send a copy of the email to the recipient.' },
  ),
  additional_recipients: Schema.optionalKey(EmailAddressListSchema),
}).annotate({
  description:
    'The email or SMS notification to send to the invoicer or payer on sending an invoice.',
})

export type Notification = Schema.Schema.Type<typeof NotificationSchema>

export const PaymentReferenceSchema = Schema.Struct({
  payment_id: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[0-9A-Za-z_-]+$/)).annotate({
      description: 'The ID for the invoice payment.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'The reference to the payment detail.' })

export type PaymentReference = Schema.Schema.Type<typeof PaymentReferenceSchema>

export const QrConfigSchema = Schema.Struct({
  width: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(150),
    Schema.isLessThanOrEqualTo(500),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(500)))
    .annotate({
      description: 'The width, in pixels, of the QR code image. Value is from `150` to `500`.',
    }),
  height: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(150),
    Schema.isLessThanOrEqualTo(500),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(500)))
    .annotate({
      description: 'The height, in pixels, of the QR code image. Value is from `150` to `500`.',
    }),
  action: Schema.String.check(
    Schema.isPattern(/(?i)^(pay|details)$/),
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 7, {
      expected: 'a string of at most 7 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('pay')))
    .annotate({
      description:
        'The type of URL for which to generate a QR code. Valid values are `pay` and `details`.',
    }),
}).annotate({ description: 'The configuration for a QR code.' })

export type QrConfig = Schema.Schema.Type<typeof QrConfigSchema>

export const RefundReferenceSchema = Schema.Struct({
  refund_id: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[0-9A-Za-z_-]+$/)).annotate({
      description: 'The ID of the refund of an invoice payment.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'The reference to the refund payment detail.' })

export type RefundReference = Schema.Schema.Type<typeof RefundReferenceSchema>

export const SearchDataSchema = Schema.Struct({
  recipient_email: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[\S\s]*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 254, {
        expected: 'a string of at most 254 characters',
      }),
    ).annotate({ description: 'Filters the search by the email address.' }),
  ),
  recipient_first_name: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[\S\s]*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 140, {
        expected: 'a string of at most 140 characters',
      }),
    ).annotate({ description: 'Filters the search by the recipient first name.' }),
  ),
  recipient_last_name: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[\S\s]*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 140, {
        expected: 'a string of at most 140 characters',
      }),
    ).annotate({ description: 'Filters the search by the recipient last name.' }),
  ),
  recipient_business_name: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[\S\s]*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 300, {
        expected: 'a string of at most 300 characters',
      }),
    ).annotate({ description: 'Filters the search by the recipient business name.' }),
  ),
  invoice_number: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[\S\s]*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 25, {
        expected: 'a string of at most 25 characters',
      }),
    ).annotate({ description: 'Filters the search by the invoice number.' }),
  ),
  status: Schema.optionalKey(InvoiceStatusListSchema),
  reference: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[\S\s]*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 120, {
        expected: 'a string of at most 120 characters',
      }),
    ).annotate({ description: 'The reference data. Includes a Purchase Order (PO) number.' }),
  ),
  currency_code: Schema.optionalKey(
    CurrencyCodeSchema.annotate({
      description:
        'The [three-character ISO-4217 currency code](/docs/integration/direct/rest/currency-codes/) that identifies the currency.',
    }),
  ),
  memo: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[\S\s]*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ).annotate({ description: 'A private bookkeeping memo for the user.' }),
  ),
  total_amount_range: Schema.optionalKey(
    AmountRangeSchema.annotate({ description: 'Filters the search by the total amount.' }),
  ),
  invoice_date_range: Schema.optionalKey(
    DateRangeSchema.annotate({
      description:
        'Filters the search by a date range for the invoice, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
    }),
  ),
  due_date_range: Schema.optionalKey(
    DateRangeSchema.annotate({
      description:
        'Filters the search by a due date range for the invoice, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
    }),
  ),
  payment_date_range: Schema.optionalKey(DateTimeRangeSchema),
  creation_date_range: Schema.optionalKey(
    DateTimeRangeSchema.annotate({
      description:
        'Filters the search by a creation date range for the invoice, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
    }),
  ),
  archived: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates whether to list merchant-archived invoices in the response. Value is:<ul><li><code>true</code>. Response lists only merchant-archived invoices.</li><li><code>false</code>. Response lists only unarchived invoices.</li><li><code>null</code>. Response lists all invoices.</li></ul>',
    }),
  ),
  fields: Schema.optionalKey(FieldsListSchema),
}).annotate({ description: 'The invoice search parameters.' })

export type SearchData = Schema.Schema.Type<typeof SearchDataSchema>

export const TemplateDetailSchema = (() => {
  const M0 = DetailSchema
  const M1 = Schema.Struct({
    payment_term: Schema.optionalKey(
      PaymentTermSchema.annotate({
        description:
          'The payment due date for the invoice. Value is either but not both <code>term_type</code> or <code>due_date</code>.',
      }),
    ),
    metadata: Schema.optionalKey(
      TemplateMetadataSchema.annotate({
        description: 'The audit metadata. Captures all template actions on create and update.',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({
  description:
    'The template-related details. Includes notes, terms and conditions, memo, and attachments.',
})

export type TemplateDetail = Schema.Schema.Type<typeof TemplateDetailSchema>

export const TemplateInfoSchema = Schema.Struct({
  detail: Schema.optionalKey(
    TemplateDetailSchema.annotate({
      description:
        'The template-related details. Includes notes, terms and conditions, memo, and attachments.',
    }),
  ),
  invoicer: Schema.optionalKey(
    InvoicerInfoSchema.annotate({
      description:
        'The invoicer information. Includes business name, email, address, phone, fax, tax ID, additional notes, and logo URL.',
    }),
  ),
  primary_recipients: Schema.optionalKey(DefinitionsRecipientInfoListSchema),
  additional_recipients: Schema.optionalKey(EmailAddressListSchema),
  items: Schema.optionalKey(DefinitionsItemListSchema),
  configuration: Schema.optionalKey(
    TemplateConfigurationSchema.annotate({
      description:
        'The template configuration details. Includes tax information, tip, and partial payment.',
    }),
  ),
  amount: Schema.optionalKey(
    AmountSummaryDetailSchema.annotate({
      description:
        'The invoice amount summary of the item total, discount, tax total, and shipping.',
    }),
  ),
  due_amount: Schema.optionalKey(
    MoneySchema.annotate({ description: 'The amount due for the invoice.', readOnly: true }),
  ),
}).annotate({
  description:
    'The template details. Includes invoicer business information, invoice recipients, items, and configuration.',
})

export type TemplateInfo = Schema.Schema.Type<typeof TemplateInfoSchema>

export const TemplateItemFieldSchema = Schema.Literals([
  'ITEMS_QUANTITY',
  'ITEMS_DESCRIPTION',
  'ITEMS_DATE',
  'ITEMS_DISCOUNT',
  'ITEMS_TAX',
]).annotate({ description: 'The field names for the invoice line items in the template.' })

export type TemplateItemField = Schema.Schema.Type<typeof TemplateItemFieldSchema>

export const TemplateDisplayPreferenceSchema = Schema.Struct({
  hidden: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Indicates whether to show or hide this field.',
  }),
}).annotate({ description: 'The template display preference.' })

export type TemplateDisplayPreference = Schema.Schema.Type<typeof TemplateDisplayPreferenceSchema>

export const TemplateItemSettingSchema = Schema.Struct({
  field_name: Schema.optionalKey(
    TemplateItemFieldSchema.annotate({
      description:
        'The field name in `template_data` for which to map corresponding display preferences.',
    }),
  ),
  display_preference: Schema.optionalKey(
    TemplateDisplayPreferenceSchema.annotate({ description: 'The display preference.' }),
  ),
}).annotate({
  description:
    'The template item setting. Sets a template as the default template or edit template.',
})

export type TemplateItemSetting = Schema.Schema.Type<typeof TemplateItemSettingSchema>

export const TemplateItemSettingListSchema = Schema.Array(TemplateItemSettingSchema)
  .check(Schema.isMinLength(0), Schema.isMaxLength(2147483647))
  .annotate({ description: 'The template item headers display preference.' })

export type TemplateItemSettingList = Schema.Schema.Type<typeof TemplateItemSettingListSchema>

export const TemplateSubtotalFieldSchema = Schema.Literals([
  'DISCOUNT',
  'SHIPPING',
  'CUSTOM',
]).annotate({
  description: 'The field names in the template for discount, shipping, and custom amounts.',
})

export type TemplateSubtotalField = Schema.Schema.Type<typeof TemplateSubtotalFieldSchema>

export const TemplateSubtotalSettingSchema = Schema.Struct({
  field_name: Schema.optionalKey(
    TemplateSubtotalFieldSchema.annotate({
      description:
        'The field name in `template_data` for which to map corresponding display preferences.',
    }),
  ),
  display_preference: Schema.optionalKey(
    TemplateDisplayPreferenceSchema.annotate({ description: 'The display preference.' }),
  ),
}).annotate({
  description: 'The template subtotal setting. Includes the field name and display preference.',
})

export type TemplateSubtotalSetting = Schema.Schema.Type<typeof TemplateSubtotalSettingSchema>

export const TemplateSubtotalSettingListSchema = Schema.Array(TemplateSubtotalSettingSchema)
  .check(Schema.isMinLength(0), Schema.isMaxLength(2147483647))
  .annotate({ description: 'The template subtotal headers display preference.' })

export type TemplateSubtotalSettingList = Schema.Schema.Type<
  typeof TemplateSubtotalSettingListSchema
>

export const TemplateSettingsSchema = Schema.Struct({
  template_item_settings: Schema.optionalKey(TemplateItemSettingListSchema),
  template_subtotal_settings: Schema.optionalKey(TemplateSubtotalSettingListSchema),
}).annotate({
  description: 'The template settings. Sets a template as the default template or edit template.',
})

export type TemplateSettings = Schema.Schema.Type<typeof TemplateSettingsSchema>

export const TemplateSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[\S\s]*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 30, {
        expected: 'a string of at most 30 characters',
      }),
    ).annotate({ description: 'The ID of the template.', readOnly: true }),
  ),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[\S\s]*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ).annotate({
      description:
        'The template name.<blockquote><strong>Note:</strong> The template name must be unique.</blockquote>',
    }),
  ),
  default_template: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates whether this template is the default template. A invoicer can have one default template.',
    }),
  ),
  template_info: Schema.optionalKey(
    TemplateInfoSchema.annotate({
      description:
        'The template details. Includes invoicer business information, invoice recipients, items, and configuration.',
    }),
  ),
  settings: Schema.optionalKey(
    TemplateSettingsSchema.annotate({
      description:
        'The template settings. Describes which fields to show or hide when you create an invoice.',
    }),
  ),
  unit_of_measure: Schema.optionalKey(
    UnitOfMeasureSchema.annotate({
      description: 'The unit of measure for the template. Value is quantity, hours, or amount.',
    }),
  ),
  standard_template: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates whether this template is a invoicer-created custom template. The system generates non-custom templates.',
      readOnly: true,
    }),
  ),
  links: Schema.optionalKey(LinkDescriptionListSchema),
}).annotate({ description: 'The template with invoice details to load with all captured fields.' })

export type Template = Schema.Schema.Type<typeof TemplateSchema>

export const TemplateListSchema = Schema.Array(TemplateSchema)
  .check(Schema.isMinLength(0), Schema.isMaxLength(2147483647))
  .annotate({
    description:
      'An array of details for each template. If `fields` is `none`, returns only the template name, ID, and default status.',
  })

export type TemplateList = Schema.Schema.Type<typeof TemplateListSchema>

export const TemplatesDefinitionsPhoneDetailListSchema = Schema.Array(PhoneDetailSchema)
  .check(Schema.isMinLength(0), Schema.isMaxLength(2147483647))
  .annotate({ description: "An array of phone numbers in the user's PayPal profile." })

export type TemplatesDefinitionsPhoneDetailList = Schema.Schema.Type<
  typeof TemplatesDefinitionsPhoneDetailListSchema
>

export const TemplatesSchema = Schema.Struct({
  addresses: Schema.optionalKey(AddressPortableListSchema),
  emails: Schema.optionalKey(
    EmailAddressSchema.annotate({
      description: "An array of emails in the user's PayPal profile.",
      readOnly: true,
    }),
  ),
  phones: Schema.optionalKey(TemplatesDefinitionsPhoneDetailListSchema),
  templates: Schema.optionalKey(TemplateListSchema),
  links: Schema.optionalKey(LinkDescriptionListSchema),
}).annotate({
  description:
    "An array of merchant-created templates with associated details that include the emails, addresses, and phone numbers from the user's PayPal profile.",
})

export type Templates = Schema.Schema.Type<typeof TemplatesSchema>

export const TemplatesCreate400Schema = Schema.Struct({
  details: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('TEMPLATE_NAME_ALREADY_EXISTS')),
          description: Schema.optionalKey(Schema.Literal('Template name already exists.')),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_STRING_LENGTH')),
          description: Schema.optionalKey(
            Schema.Literal('Template name length should be between 1 and 500.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_STRING_LENGTH')),
          description: Schema.optionalKey(
            Schema.Literal('Currency code length should be 3 characters.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_STRING_LENGTH')),
          description: Schema.optionalKey(
            Schema.Literal('the value of a field is either too short or too long.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_STRING_MAX_LENGTH')),
          description: Schema.optionalKey(Schema.Literal('Value of the field is too long.')),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_PARAMETER_SYNTAX')),
          description: Schema.optionalKey(
            Schema.Literal('the value of a field does not conform to the expected format.'),
          ),
        }),
      ]),
    ),
  ),
})

export type TemplatesCreate400 = Schema.Schema.Type<typeof TemplatesCreate400Schema>

export const TemplatesCreate422Schema = Schema.Struct({
  details: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('CANNOT_CANCEL_DRAFT_INVOICE')),
          description: Schema.optionalKey(Schema.Literal('Cannot cancel a draft invoice.')),
        }),
      ]),
    ),
  ),
})

export type TemplatesCreate422 = Schema.Schema.Type<typeof TemplatesCreate422Schema>

export const TemplatesDelete403Schema = Schema.Struct({
  details: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('PERMISSION_DENIED')),
          description: Schema.optionalKey(
            Schema.Literal('The requested template is not associated with the requested user.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('CANNOT_DELETE_GLOBAL_TEMPLATE')),
          description: Schema.optionalKey(Schema.Literal('Global templates cannot be deleted.')),
        }),
      ]),
    ),
  ),
})

export type TemplatesDelete403 = Schema.Schema.Type<typeof TemplatesDelete403Schema>

export const TemplatesGet403Schema = Schema.Struct({
  details: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('PERMISSION_DENIED')),
          description: Schema.optionalKey(
            Schema.Literal('The requested template is not associated with the requested user.'),
          ),
        }),
      ]),
    ),
  ),
})

export type TemplatesGet403 = Schema.Schema.Type<typeof TemplatesGet403Schema>

export const TemplatesUpdate400Schema = Schema.Struct({
  details: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('TEMPLATE_NAME_ALREADY_EXISTS')),
          description: Schema.optionalKey(Schema.Literal('Template name already exists.')),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_STRING_LENGTH')),
          description: Schema.optionalKey(
            Schema.Literal('Template name length should be between 1 and 500.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_STRING_LENGTH')),
          description: Schema.optionalKey(
            Schema.Literal('Currency code length should be 3 characters.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_STRING_LENGTH')),
          description: Schema.optionalKey(
            Schema.Literal('Value of the field is either too short or too long.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_STRING_MAX_LENGTH')),
          description: Schema.optionalKey(Schema.Literal('Value of the field is too long.')),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_PARAMETER_SYNTAX')),
          description: Schema.optionalKey(
            Schema.Literal('Value of the field does not conform to the expected format.'),
          ),
        }),
      ]),
    ),
  ),
})

export type TemplatesUpdate400 = Schema.Schema.Type<typeof TemplatesUpdate400Schema>

export const PageParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
export const PageSizeParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(20)))
export const TotalRequiredParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
)
  .pipe(
    Schema.decodeTo(
      Schema.Boolean,
      SchemaTransformation.transform({
        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
        encode: (output) => (output ? 'true' : 'false'),
      }),
    ),
  )
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
export const FieldsParamsSchema = Schema.String.check(
  Schema.isPattern(/(?i)^(all|none)$/),
  Schema.makeFilter((input) => [...input].length >= 0, {
    expected: 'a string of at least 0 characters',
  }),
  Schema.makeFilter((input) => [...input].length <= 2147483647, {
    expected: 'a string of at most 2147483647 characters',
  }),
).pipe(Schema.withDecodingDefaultType(Effect.succeed('all')))
export const InvoiceIdParamsSchema = Schema.String.check(
  Schema.isPattern(/^.*$/),
  Schema.makeFilter((input) => [...input].length >= 0, {
    expected: 'a string of at least 0 characters',
  }),
  Schema.makeFilter((input) => [...input].length <= 2147483647, {
    expected: 'a string of at most 2147483647 characters',
  }),
)
export const TransactionIdParamsSchema = Schema.String.check(
  Schema.isPattern(/^.*$/),
  Schema.makeFilter((input) => [...input].length >= 0, {
    expected: 'a string of at least 0 characters',
  }),
  Schema.makeFilter((input) => [...input].length <= 2147483647, {
    expected: 'a string of at most 2147483647 characters',
  }),
)
export const SendToRecipientParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
)
  .pipe(
    Schema.decodeTo(
      Schema.Boolean,
      SchemaTransformation.transform({
        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
        encode: (output) => (output ? 'true' : 'false'),
      }),
    ),
  )
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
export const SendToInvoicerParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
)
  .pipe(
    Schema.decodeTo(
      Schema.Boolean,
      SchemaTransformation.transform({
        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
        encode: (output) => (output ? 'true' : 'false'),
      }),
    ),
  )
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
export const TemplateIdParamsSchema = Schema.String.check(
  Schema.isPattern(/^.*$/),
  Schema.makeFilter((input) => [...input].length >= 0, {
    expected: 'a string of at least 0 characters',
  }),
  Schema.makeFilter((input) => [...input].length <= 2147483647, {
    expected: 'a string of at most 2147483647 characters',
  }),
)
export const IdParamsSchema = Schema.String.check(
  Schema.isPattern(/^[0-9]+$/),
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 24, {
    expected: 'a string of at most 24 characters',
  }),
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
  content: { 'application/json': { schema: ErrorDefaultSchema } },
}

export const getV2InvoicingInvoicesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
      total_required: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      fields: Schema.String.check(
        Schema.isPattern(/(?i)^(all|none)$/),
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 2147483647, {
          expected: 'a string of at most 2147483647 characters',
        }),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(InvoicesSchema),
})

export const postV2InvoicingInvoicesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(InvoiceSchema),
  response: Schema.toStandardSchemaV1(InvoiceSchema),
})

export const postV2InvoicingInvoicesInvoiceIdSendHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      invoice_id: Schema.String.check(
        Schema.isPattern(/^.*$/),
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 2147483647, {
          expected: 'a string of at most 2147483647 characters',
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(NotificationSchema),
  response: Schema.toStandardSchemaV1(LinkDescriptionSchema),
})

export const postV2InvoicingInvoicesInvoiceIdRemindHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      invoice_id: Schema.String.check(
        Schema.isPattern(/^.*$/),
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 2147483647, {
          expected: 'a string of at most 2147483647 characters',
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(NotificationSchema),
})

export const postV2InvoicingInvoicesInvoiceIdCancelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      invoice_id: Schema.String.check(
        Schema.isPattern(/^.*$/),
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 2147483647, {
          expected: 'a string of at most 2147483647 characters',
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(NotificationSchema),
})

export const postV2InvoicingInvoicesInvoiceIdPaymentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      invoice_id: Schema.String.check(
        Schema.isPattern(/^.*$/),
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 2147483647, {
          expected: 'a string of at most 2147483647 characters',
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(PaymentDetailSchema),
  response: Schema.toStandardSchemaV1(PaymentReferenceSchema),
})

export const deleteV2InvoicingInvoicesInvoiceIdPaymentsTransactionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      invoice_id: Schema.String.check(
        Schema.isPattern(/^.*$/),
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 2147483647, {
          expected: 'a string of at most 2147483647 characters',
        }),
      ),
      transaction_id: Schema.String.check(
        Schema.isPattern(/^.*$/),
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 2147483647, {
          expected: 'a string of at most 2147483647 characters',
        }),
      ),
    }),
  ),
})

export const postV2InvoicingInvoicesInvoiceIdRefundsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      invoice_id: Schema.String.check(
        Schema.isPattern(/^.*$/),
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 2147483647, {
          expected: 'a string of at most 2147483647 characters',
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(RefundDetailSchema),
  response: Schema.toStandardSchemaV1(RefundReferenceSchema),
})

export const deleteV2InvoicingInvoicesInvoiceIdRefundsTransactionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      invoice_id: Schema.String.check(
        Schema.isPattern(/^.*$/),
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 2147483647, {
          expected: 'a string of at most 2147483647 characters',
        }),
      ),
      transaction_id: Schema.String.check(
        Schema.isPattern(/^.*$/),
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 2147483647, {
          expected: 'a string of at most 2147483647 characters',
        }),
      ),
    }),
  ),
})

export const postV2InvoicingInvoicesInvoiceIdGenerateQrCodeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      invoice_id: Schema.String.check(
        Schema.isPattern(/^.*$/),
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 2147483647, {
          expected: 'a string of at most 2147483647 characters',
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(QrConfigSchema),
})

export const postV2InvoicingGenerateNextInvoiceNumberHandler = defineHandler({
  json: Schema.toStandardSchemaV1(FetchtypeSchema),
  response: Schema.toStandardSchemaV1(InvoiceNumberSchema),
})

export const getV2InvoicingInvoicesInvoiceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      invoice_id: Schema.String.check(
        Schema.isPattern(/^.*$/),
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 2147483647, {
          expected: 'a string of at most 2147483647 characters',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(InvoiceSchema),
})

export const putV2InvoicingInvoicesInvoiceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      invoice_id: Schema.String.check(
        Schema.isPattern(/^.*$/),
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 2147483647, {
          expected: 'a string of at most 2147483647 characters',
        }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      send_to_recipient: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      send_to_invoicer: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  json: Schema.toStandardSchemaV1(InvoiceSchema),
  response: Schema.toStandardSchemaV1(InvoiceSchema),
})

export const deleteV2InvoicingInvoicesInvoiceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      invoice_id: Schema.String.check(
        Schema.isPattern(/^.*$/),
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 2147483647, {
          expected: 'a string of at most 2147483647 characters',
        }),
      ),
    }),
  ),
})

export const postV2InvoicingSearchInvoicesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
      total_required: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  json: Schema.toStandardSchemaV1(SearchDataSchema),
  response: Schema.toStandardSchemaV1(InvoicesSchema),
})

export const getV2InvoicingTemplatesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.String.check(
        Schema.isPattern(/(?i)^(all|none)$/),
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 2147483647, {
          expected: 'a string of at most 2147483647 characters',
        }),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
    }),
  ),
  response: Schema.toStandardSchemaV1(TemplatesSchema),
})

export const postV2InvoicingTemplatesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(TemplateSchema),
  response: Schema.toStandardSchemaV1(TemplateSchema),
})

export const getV2InvoicingTemplatesTemplateIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      template_id: Schema.String.check(
        Schema.isPattern(/^.*$/),
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 2147483647, {
          expected: 'a string of at most 2147483647 characters',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(TemplateSchema),
})

export const putV2InvoicingTemplatesTemplateIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      template_id: Schema.String.check(
        Schema.isPattern(/^.*$/),
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 2147483647, {
          expected: 'a string of at most 2147483647 characters',
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(TemplateSchema),
  response: Schema.toStandardSchemaV1(TemplateSchema),
})

export const deleteV2InvoicingTemplatesTemplateIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      template_id: Schema.String.check(
        Schema.isPattern(/^.*$/),
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 2147483647, {
          expected: 'a string of at most 2147483647 characters',
        }),
      ),
    }),
  ),
})

export const getV2InvoicingAccountingSyncMerchantConnectionsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ConnectionsSchema),
})

export const getV2InvoicingAccountingSyncInvoicesIdConnectionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[0-9]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 24, {
          expected: 'a string of at most 24 characters',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(InvoiceConnectionDetailsSchema),
})
