import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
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

export const _400Schema = Type.Object(
  {
    details: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_INTEGER_MAX_VALUE')),
            description: Type.Optional(Type.Literal('Value exceeds max value.')),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_INTEGER_MIN_VALUE')),
            description: Type.Optional(Type.Literal('Value less than minimum value.')),
          }),
        ]),
      ),
    ),
  },
  { ref: '400' },
)

export type _400 = Static<typeof _400Schema>

export const _403Schema = Type.Object(
  {
    details: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Object({
            issue: Type.Optional(Type.Literal('PERMISSION_DENIED')),
            description: Type.Optional(
              Type.Literal('The requested invoice is not associated with the requested user.'),
            ),
          }),
        ]),
      ),
    ),
  },
  { ref: '403' },
)

export type _403 = Static<typeof _403Schema>

export const _422Schema = Type.Object(
  {
    details: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Object({
            issue: Type.Optional(Type.Literal('USER_NOT_FOUND')),
            description: Type.Optional(
              Type.Literal('User is not associated with paypal based on invoicer email.'),
            ),
          }),
        ]),
      ),
    ),
  },
  { ref: '422' },
)

export type _422 = Static<typeof _422Schema>

export const AddressDetailsSchema = Type.Object(
  {
    street_number: Type.Optional(
      Type.String({ maxLength: 100, description: 'The street number.' }),
    ),
    street_name: Type.Optional(
      Type.String({
        maxLength: 100,
        description: 'The street name. Just `Drury` in `Drury Lane`.',
      }),
    ),
    street_type: Type.Optional(
      Type.String({
        maxLength: 100,
        description: 'The street type. For example, avenue, boulevard, road, or expressway.',
      }),
    ),
    delivery_service: Type.Optional(
      Type.String({
        maxLength: 100,
        description: 'The delivery service. Post office box, bag number, or post office name.',
      }),
    ),
    building_name: Type.Optional(
      Type.String({
        maxLength: 100,
        description:
          'A named locations that represents the premise. Usually a building name or number or collection of buildings with a common name or number. For example, <code>Craven House</code>.',
      }),
    ),
    sub_building: Type.Optional(
      Type.String({
        maxLength: 100,
        description:
          'The first-order entity below a named building or location that represents the sub-premises. Usually a single building within a collection of buildings with a common name. Can be a flat, story, floor, room, or apartment.',
      }),
    ),
  },
  {
    ref: 'address_details',
    description:
      'The non-portable additional address details that are sometimes needed for compliance, risk, or other scenarios where fine-grain address information might be needed. Not portable with common third party and open source. Redundant with core fields.<br/>For example, `address_portable.address_line_1` is usually a combination of `address_details.street_number`, `street_name`, and `street_type`.',
  },
)

export type AddressDetails = Static<typeof AddressDetailsSchema>

export const CountryCodeSchema = Type.String({
  ref: 'country_code',
  pattern: '^([A-Z]{2}|C2)$',
  minLength: 2,
  maxLength: 2,
  description:
    'The [two-character ISO 3166-1 code](/api/rest/reference/country-codes/) that identifies the country or region.<blockquote><strong>Note:</strong> The country code for Great Britain is <code>GB</code> and not <code>UK</code> as used in the top-level domain names for that country. Use the `C2` country code for China worldwide for comparable uncontrolled price (CUP) method, bank card, and cross-border transactions.</blockquote>',
})

export type CountryCode = Static<typeof CountryCodeSchema>

export const AddressPortableSchema = Type.Object(
  {
    address_line_1: Type.Optional(
      Type.String({
        maxLength: 300,
        description:
          'The first line of the address. For example, number or street. For example, `173 Drury Lane`. Required for data entry and compliance and risk checks. Must contain the full address.',
      }),
    ),
    address_line_2: Type.Optional(
      Type.String({
        maxLength: 300,
        description: 'The second line of the address. For example, suite or apartment number.',
      }),
    ),
    address_line_3: Type.Optional(
      Type.String({
        maxLength: 100,
        description:
          'The third line of the address, if needed. For example, a street complement for Brazil, direction text, such as `next to Walmart`, or a landmark in an Indian address.',
      }),
    ),
    admin_area_4: Type.Optional(
      Type.String({
        maxLength: 100,
        description:
          'The neighborhood, ward, or district. Smaller than `admin_area_level_3` or `sub_locality`. Value is:<ul><li>The postal sorting code for Guernsey and many French territories, such as French Guiana.</li><li>The fine-grained administrative levels in China.</li></ul>',
      }),
    ),
    admin_area_3: Type.Optional(
      Type.String({
        maxLength: 100,
        description:
          'A sub-locality, suburb, neighborhood, or district. Smaller than `admin_area_level_2`. Value is:<ul><li>Brazil. Suburb, bairro, or neighborhood.</li><li>India. Sub-locality or district. Street name information is not always available but a sub-locality or district can be a very small area.</li></ul>',
      }),
    ),
    admin_area_2: Type.Optional(
      Type.String({
        maxLength: 120,
        description: 'A city, town, or village. Smaller than `admin_area_level_1`.',
      }),
    ),
    admin_area_1: Type.Optional(
      Type.String({
        maxLength: 300,
        description:
          'The highest level sub-division in a country, which is usually a province, state, or ISO-3166-2 subdivision. Format for postal delivery. For example, `CA` and not `California`. Value, by country, is:<ul><li>UK. A county.</li><li>US. A state.</li><li>Canada. A province.</li><li>Japan. A prefecture.</li><li>Switzerland. A kanton.</li></ul>',
      }),
    ),
    postal_code: Type.Optional(
      Type.String({
        maxLength: 60,
        description:
          'The postal code, which is the zip code or equivalent. Typically required for countries with a postal code or an equivalent. See [postal code](https://en.wikipedia.org/wiki/Postal_code).',
      }),
    ),
    country_code: CountryCodeSchema,
    address_details: Type.Optional(AddressDetailsSchema),
  },
  {
    ref: 'address_portable',
    description:
      'The portable international postal address. Maps to [AddressValidationMetadata](https://github.com/googlei18n/libaddressinput/wiki/AddressValidationMetadata) and HTML 5.1 [Autofilling form controls: the autocomplete attribute](https://www.w3.org/TR/html51/sec-forms.html#autofilling-form-controls-the-autocomplete-attribute).',
  },
)

export type AddressPortable = Static<typeof AddressPortableSchema>

export const AddressPortableListSchema = Type.Array(AddressPortableSchema, {
  ref: 'address_portable_list',
  minItems: 0,
  maxItems: 2147483647,
  description: "An array of addresses in the user's PayPal profile.",
  readOnly: true,
})

export type AddressPortableList = Static<typeof AddressPortableListSchema>

export const PercentageSchema = Type.String({
  ref: 'percentage',
  pattern: '^((-?[0-9]+)|(-?([0-9]+)?[.][0-9]+))$',
  description:
    'The percentage, as a fixed-point, signed decimal number. For example, define a 19.99% interest rate as `19.99`.',
})

export type Percentage = Static<typeof PercentageSchema>

export const CurrencyCodeSchema = Type.String({
  ref: 'currency_code',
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

export const DiscountSchema = Type.Object(
  { percent: Type.Optional(PercentageSchema), amount: Type.Optional(MoneySchema) },
  {
    ref: 'discount',
    description:
      'The discount as a percent or amount at invoice level. The invoice discount amount is subtracted from the item total.',
  },
)

export type Discount = Static<typeof DiscountSchema>

export const AggregatedDiscountSchema = Type.Object(
  { invoice_discount: Type.Optional(DiscountSchema), item_discount: Type.Optional(MoneySchema) },
  {
    ref: 'aggregated_discount',
    description:
      'The discount. Can be an item- or invoice-level discount, or both. Can be applied as a percent or amount. If you provide both amount and percent, amount takes precedent.',
  },
)

export type AggregatedDiscount = Static<typeof AggregatedDiscountSchema>

export const AmountRangeSchema = Type.Object(
  { lower_amount: MoneySchema, upper_amount: MoneySchema },
  { ref: 'amount_range', description: 'The amount range.' },
)

export type AmountRange = Static<typeof AmountRangeSchema>

export const TaxSchema = Type.Object(
  {
    name: Type.String({
      pattern: '^[\\s\\S]*$',
      minLength: 0,
      maxLength: 100,
      description: 'The name of the tax applied on the invoice items.',
    }),
    percent: PercentageSchema,
    amount: Type.Optional(MoneySchema),
    tax_note: Type.Optional(
      Type.String({
        pattern: '^[\\s\\S]*$',
        minLength: 0,
        maxLength: 40,
        description: 'The tax note used to track the tax related data.',
      }),
    ),
  },
  {
    ref: 'tax',
    description:
      'The tax information. Includes the tax name and tax rate of invoice items. The tax amount is added to the item total.',
  },
)

export type Tax = Static<typeof TaxSchema>

export const ShippingCostSchema = Type.Object(
  { amount: Type.Optional(MoneySchema), tax: Type.Optional(TaxSchema) },
  {
    ref: 'shipping_cost',
    description: 'The shipping fee for all items. Includes tax on shipping.',
  },
)

export type ShippingCost = Static<typeof ShippingCostSchema>

export const CustomAmountSchema = Type.Object(
  {
    label: Type.String({
      pattern: '^[\\S\\s]*$',
      minLength: 0,
      maxLength: 50,
      description: 'The label to the custom amount of the invoice.',
    }),
    amount: Type.Optional(MoneySchema),
  },
  {
    ref: 'custom_amount',
    description:
      'The custom amount to apply to an invoice. If you include a label, you must include a custom amount.',
  },
)

export type CustomAmount = Static<typeof CustomAmountSchema>

export const AmountWithBreakdownSchema = Type.Object(
  {
    item_total: Type.Optional(MoneySchema),
    discount: Type.Optional(AggregatedDiscountSchema),
    tax_total: Type.Optional(MoneySchema),
    shipping: Type.Optional(ShippingCostSchema),
    custom: Type.Optional(CustomAmountSchema),
  },
  {
    ref: 'amount_with_breakdown',
    description:
      'The breakdown of the amount. Includes total item amount, total tax amount, custom amount, and shipping and discounts, if any.',
  },
)

export type AmountWithBreakdown = Static<typeof AmountWithBreakdownSchema>

export const AmountSummaryDetailSchema = Type.Object(
  {
    currency_code: Type.Optional(CurrencyCodeSchema),
    value: Type.Optional(
      Type.String({
        pattern: '^((-?[0-9]+)|(-?([0-9]+)?[.][0-9]+))$',
        minLength: 0,
        maxLength: 32,
        description:
          'The value, which might be:<ul><li>An integer for currencies like `JPY` that are not typically fractional.</li><li>A decimal fraction for currencies like `TND` that are subdivided into thousandths.</li></ul>For the required number of decimal places for a currency code, see [Currency Codes](/docs/integration/direct/rest/currency-codes/).',
      }),
    ),
    breakdown: Type.Optional(AmountWithBreakdownSchema),
  },
  {
    ref: 'amount_summary_detail',
    description: 'The invoice amount summary of item total, discount, tax total, and shipping.',
  },
)

export type AmountSummaryDetail = Static<typeof AmountSummaryDetailSchema>

export const BusinessNameSchema = Type.Object(
  {
    business_name: Type.Optional(
      Type.String({ maxLength: 300, description: 'Required. The business name of the party.' }),
    ),
  },
  { ref: 'business_name', description: 'The business name of the party.' },
)

export type BusinessName = Static<typeof BusinessNameSchema>

export const NameSchema = Type.Object(
  {
    prefix: Type.Optional(
      Type.String({ maxLength: 140, description: "The prefix, or title, to the party's name." }),
    ),
    given_name: Type.Optional(
      Type.String({
        maxLength: 140,
        description: "When the party is a person, the party's given, or first, name.",
      }),
    ),
    surname: Type.Optional(
      Type.String({
        maxLength: 140,
        description:
          "When the party is a person, the party's surname or family name. Also known as the last name. Required when the party is a person. Use also to store multiple surnames including the matronymic, or mother's, surname.",
      }),
    ),
    middle_name: Type.Optional(
      Type.String({
        maxLength: 140,
        description:
          "When the party is a person, the party's middle name. Use also to store multiple middle names including the patronymic, or father's, middle name.",
      }),
    ),
    suffix: Type.Optional(
      Type.String({ maxLength: 140, description: "The suffix for the party's name." }),
    ),
    alternate_full_name: Type.Optional(
      Type.String({
        maxLength: 300,
        description:
          "DEPRECATED. The party's alternate name. Can be a business name, nickname, or any other name that cannot be split into first, last name. Required when the party is a business.",
      }),
    ),
    full_name: Type.Optional(
      Type.String({
        maxLength: 300,
        description: "When the party is a person, the party's full name.",
      }),
    ),
  },
  { ref: 'name', description: 'The name of the party.' },
)

export type Name = Static<typeof NameSchema>

export const ContactNameAddressSchema = Type.Intersect(
  [
    BusinessNameSchema,
    Type.Object({ name: Type.Optional(NameSchema), address: Type.Optional(AddressPortableSchema) }),
  ],
  {
    ref: 'contact_name_address',
    description: 'The contact information of the user. Includes name and address.',
  },
)

export type ContactNameAddress = Static<typeof ContactNameAddressSchema>

export const RestrictiveEmailAddressSchema = Type.String({
  ref: 'restrictive_email_address',
  pattern:
    "^(?!\\.)(?:[A-Za-z0-9!#$&'*\\/=?^`{|}~_%+-]|\\.(?!\\.)){1,64}(?<!\\.)@(?:[A-Za-z0-9-]|\\.(?!\\.))+\\.[a-zA-Z]{2,}$",
  minLength: 3,
  maxLength: 254,
  description:
    "The internationalized email address with more restrictive rules. This version restricts the local-part to a dot-atom as defined in https://www.ietf.org/rfc/rfc5322.txt. It does not allow for a quoted-string or an obs-local-part. <ul><li>Allows alphanumeric and RFC-allowed special characters, !#$%&'*+-/=?^_`{|}~</li><li>Ensures that the local part does not start with dot (.), have consecutive dots, or end with dot. Ensures that the domain part does not have consecutive dots.</li><li>Ensures that the local part does not exceed 64 characters.</li></ul><blockquote><strong>Note:</strong> Up to 64 characters are allowed before and 255 characters are allowed after the <code>@</code> sign. However, the generally accepted maximum length for an email address is 254 characters. The pattern verifies that an unquoted <code>@</code> sign exists.</blockquote>",
})

export type RestrictiveEmailAddress = Static<typeof RestrictiveEmailAddressSchema>

export const PhoneSchema = Type.Object(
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
    ref: 'phone',
    description:
      'The phone number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en).',
  },
)

export type Phone = Static<typeof PhoneSchema>

export const PhoneTypeSchema = Type.Union(
  [
    Type.Literal('FAX'),
    Type.Literal('HOME'),
    Type.Literal('MOBILE'),
    Type.Literal('OTHER'),
    Type.Literal('PAGER'),
  ],
  { ref: 'phone_type', description: 'The phone type.' },
)

export type PhoneType = Static<typeof PhoneTypeSchema>

export const PhoneDetailSchema = Type.Intersect(
  [PhoneSchema, Type.Object({ phone_type: Type.Optional(PhoneTypeSchema) })],
  { ref: 'phone_detail', description: 'The phone details. Includes the phone number and type.' },
)

export type PhoneDetail = Static<typeof PhoneDetailSchema>

export const DefinitionsPhoneDetailListSchema = Type.Array(PhoneDetailSchema, {
  ref: 'definitions-phone_detail_list',
  description: "The invoice recipient's phone numbers. Extension number is not supported.",
})

export type DefinitionsPhoneDetailList = Static<typeof DefinitionsPhoneDetailListSchema>

export const LanguageSchema = Type.String({
  ref: 'language',
  pattern: '^[a-z]{2}(?:-[A-Z][a-z]{3})?(?:-(?:[A-Z]{2}|[0-9]{3}))?$',
  minLength: 2,
  maxLength: 10,
  description:
    'The [language tag](https://tools.ietf.org/html/bcp47#section-2) for the language in which to localize the error-related strings, such as messages, issues, and suggested actions. The tag is made up of the [ISO 639-2 language code](https://www.loc.gov/standards/iso639-2/php/code_list.php), the optional [ISO-15924 script tag](https://www.unicode.org/iso15924/codelists.html), and the [ISO-3166 alpha-2 country code](/api/rest/reference/country-codes/) or [M49 region code](https://unstats.un.org/unsd/methodology/m49/).',
})

export type Language = Static<typeof LanguageSchema>

export const BillingInfoSchema = Type.Intersect(
  [
    ContactNameAddressSchema,
    Type.Object({
      email_address: Type.Optional(RestrictiveEmailAddressSchema),
      phones: Type.Optional(DefinitionsPhoneDetailListSchema),
      additional_info: Type.Optional(
        Type.String({
          maxLength: 40,
          description: 'Any additional information about the recipient.',
        }),
      ),
      language: Type.Optional(LanguageSchema),
    }),
  ],
  {
    ref: 'billing_info',
    description:
      'The billing information of the invoice recipient. Includes name, address, email, phone, and language.',
  },
)

export type BillingInfo = Static<typeof BillingInfoSchema>

export const PartialPaymentSchema = Type.Object(
  {
    allow_partial_payment: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether the invoice allows a partial payment. If `false`, the invoice must be paid in full. If `true`, the invoice allows partial payments.<blockquote><strong>Note:</strong> This feature is not available for users in `India`, `Brazil`, or `Israel`.</blockquote>',
        default: false,
      }),
    ),
    minimum_amount_due: Type.Optional(MoneySchema),
  },
  {
    ref: 'partial_payment',
    description:
      'The partial payment details. Includes the minimum amount that the invoicer expects from the payer.',
  },
)

export type PartialPayment = Static<typeof PartialPaymentSchema>

export const TemplateConfigurationSchema = Type.Object(
  {
    tax_calculated_after_discount: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether the tax is calculated before or after a discount. If `false`, the tax is calculated before a discount. If `true`, the tax is calculated after a discount.',
        default: true,
      }),
    ),
    tax_inclusive: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether the unit price includes tax.',
        default: false,
      }),
    ),
    allow_tip: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether the invoice enables the customer to enter a tip amount during payment. If `true`, the invoice shows a tip amount field so that the customer can enter a tip amount. If `false`, the invoice does not show a tip amount field.<blockquote><strong>Note:</strong> This feature is not available for users in `Hong Kong`, `Taiwan`, `India`, or `Japan`.</blockquote>',
        default: false,
      }),
    ),
    partial_payment: Type.Optional(PartialPaymentSchema),
    has_conditional_rule: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether conditional pricing rules are applied to the invoice. If `true`, pricing rules (such as discounts or surcharges based on specific conditions) are applied. If `false`, no conditional pricing rules are applied.',
        default: false,
      }),
    ),
  },
  {
    ref: 'template_configuration',
    description:
      'The template configuration details. Includes tax information, tip, and partial payment.',
  },
)

export type TemplateConfiguration = Static<typeof TemplateConfigurationSchema>

export const ConfigurationSchema = Type.Intersect(
  [
    TemplateConfigurationSchema,
    Type.Object({
      template_id: Type.Optional(
        Type.String({
          maxLength: 30,
          description:
            "The template ID. The template determines the layout of the invoice. Includes which fields to show and hide.<blockquote><strong>Note:</strong> This is an optional field. If you wish to customize the invoice layout using a specific template, provide a valid template ID here. You can either use an existing template ID or create a new template via the create template API and then use the newly created template's ID.</blockquote>",
          default: 'PayPal system template',
        }),
      ),
    }),
  ],
  {
    ref: 'configuration',
    description:
      'The invoice configuration details. Includes partial payment, tip, and tax calculated after discount.',
  },
)

export type Configuration = Static<typeof ConfigurationSchema>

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

export const ConnectionSchema = Type.Object(
  {
    platform_name: Type.Optional(
      Type.String({
        pattern: '^.*$',
        minLength: 1,
        maxLength: 64,
        description:
          'The name of the platform. This property supports Unicode. The pattern is not provided because the value is defined by an external party.',
      }),
    ),
    last_sync_time: Type.Optional(DateTimeSchema),
    last_sync_status: Type.Optional(
      Type.Union([Type.Literal('IN_PROGRESS'), Type.Literal('SUCCESS'), Type.Literal('FAILED')], {
        description: 'The status of the last sync. This property supports Unicode.',
      }),
    ),
  },
  { ref: 'connection', description: 'This lists last sync status and connection platform name.' },
)

export type Connection = Static<typeof ConnectionSchema>

export const ConnectionListSchema = Type.Array(ConnectionSchema, {
  ref: 'connection_list',
  minItems: 1,
  maxItems: 1000,
  description: 'An array of connection-level details.',
})

export type ConnectionList = Static<typeof ConnectionListSchema>

export const ConnectionsSchema = Type.Object(
  { connections: Type.Optional(ConnectionListSchema) },
  {
    ref: 'connections',
    description:
      'This object contains an array of connection details. It is used to load sync status for a user.',
  },
)

export type Connections = Static<typeof ConnectionsSchema>

export const ConnectionsListSchema = Type.Array(ConnectionsSchema, {
  ref: 'connections_list',
  minItems: 1,
  maxItems: 1000,
  description: 'An array of connection-level details.',
})

export type ConnectionsList = Static<typeof ConnectionsListSchema>

export const DateNoTimeSchema = Type.String({
  ref: 'date_no_time',
  pattern: '^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])$',
  minLength: 10,
  maxLength: 10,
  description:
    'The stand-alone date, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). To represent special legal values, such as a date of birth, you should use dates with no associated time or time-zone data. Whenever possible, use the standard `date_time` type. This regular expression does not validate all dates. For example, February 31 is valid and nothing is known about leap years.',
})

export type DateNoTime = Static<typeof DateNoTimeSchema>

export const DateRangeSchema = Type.Object(
  { start: DateNoTimeSchema, end: DateNoTimeSchema },
  {
    ref: 'date_range',
    description:
      'The date range. Filters invoices by creation date, invoice date, due date, and payment date.',
  },
)

export type DateRange = Static<typeof DateRangeSchema>

export const DateTimeRangeSchema = Type.Object(
  { start: DateTimeSchema, end: DateTimeSchema },
  {
    ref: 'date_time_range',
    description:
      'The date and time range. Filters invoices by creation date, invoice date, due date, and payment date.',
  },
)

export type DateTimeRange = Static<typeof DateTimeRangeSchema>

export const UnitOfMeasureSchema = Type.Union(
  [Type.Literal('QUANTITY'), Type.Literal('HOURS'), Type.Literal('AMOUNT')],
  { ref: 'unit_of_measure', description: 'The unit of measure for the invoiced item.' },
)

export type UnitOfMeasure = Static<typeof UnitOfMeasureSchema>

export const ItemSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 22,
        description: 'The ID of the invoice line item.',
        readOnly: true,
      }),
    ),
    name: Type.String({
      pattern: '^[\\S\\s]*$',
      minLength: 0,
      maxLength: 200,
      description: 'The item name for the invoice line item.',
    }),
    description: Type.Optional(
      Type.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 1000,
        description: 'The item description for the invoice line item.',
      }),
    ),
    quantity: Type.String({
      pattern: '\\d+(.\\d{1,5})?$',
      minLength: 0,
      maxLength: 14,
      description:
        'The quantity of the item that the invoicer provides to the payer. Value is from `-1000000` to `1000000`. Supports up to five decimal places.',
    }),
    unit_amount: MoneySchema,
    tax: Type.Optional(TaxSchema),
    item_date: Type.Optional(DateNoTimeSchema),
    discount: Type.Optional(DiscountSchema),
    unit_of_measure: Type.Optional(UnitOfMeasureSchema),
  },
  {
    ref: 'item',
    description:
      'An array of invoice line item information. The maximum items for an invoice is `100`.',
  },
)

export type Item = Static<typeof ItemSchema>

export const DefinitionsItemListSchema = Type.Array(ItemSchema, {
  ref: 'definitions-item_list',
  minItems: 0,
  maxItems: 100,
  description: 'An array of invoice line-item information.',
})

export type DefinitionsItemList = Static<typeof DefinitionsItemListSchema>

export const RecipientInfoSchema = Type.Object(
  {
    billing_info: Type.Optional(BillingInfoSchema),
    shipping_info: Type.Optional(ContactNameAddressSchema),
  },
  {
    ref: 'recipient_info',
    description:
      'The billing and shipping information. Includes name, email, address, phone, and language.',
  },
)

export type RecipientInfo = Static<typeof RecipientInfoSchema>

export const DefinitionsRecipientInfoListSchema = Type.Array(RecipientInfoSchema, {
  ref: 'definitions-recipient_info_list',
  minItems: 0,
  maxItems: 100,
  description:
    'The billing and shipping information. Includes name, email, address, phone, and language.',
})

export type DefinitionsRecipientInfoList = Static<typeof DefinitionsRecipientInfoListSchema>

export const FileReferenceSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({ minLength: 1, maxLength: 255, description: 'The ID of the referenced file.' }),
    ),
    reference_url: Type.Optional(
      Type.String({
        format: 'uri',
        minLength: 1,
        maxLength: 2000,
        description: 'The reference URL for the file.',
      }),
    ),
    content_type: Type.Optional(
      Type.String({
        description:
          'The [Internet Assigned Numbers Authority (IANA) media type of the file](https://www.iana.org/assignments/media-types/media-types.xhtml).',
      }),
    ),
    create_time: Type.Optional(DateTimeSchema),
    size: Type.Optional(
      Type.String({ pattern: '^[0-9]+$', description: 'The size of the file, in bytes.' }),
    ),
  },
  {
    ref: 'file_reference',
    description:
      'The file reference. Can be a file in PayPal MediaServ, PayPal DMS, or other custom store.',
  },
)

export type FileReference = Static<typeof FileReferenceSchema>

export const FileReferenceListSchema = Type.Array(FileReferenceSchema, {
  ref: 'file_reference_list',
  minItems: 0,
  maxItems: 2147483647,
  description: 'An array of PayPal IDs for the files that are attached to an invoice.',
})

export type FileReferenceList = Static<typeof FileReferenceListSchema>

export const DetailSchema = Type.Object(
  {
    reference: Type.Optional(
      Type.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 120,
        description: 'The reference data. Includes a Purchase Order (PO) number.',
      }),
    ),
    currency_code: CurrencyCodeSchema,
    note: Type.Optional(
      Type.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 4000,
        description:
          'A note to the invoice recipient. Also appears on the invoice notification email.',
      }),
    ),
    terms_and_conditions: Type.Optional(
      Type.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 4000,
        description:
          'The general terms of the invoice. Can include return or cancellation policy and other terms and conditions.',
      }),
    ),
    memo: Type.Optional(
      Type.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 500,
        description: 'A private bookkeeping memo for the user.',
      }),
    ),
    attachments: Type.Optional(FileReferenceListSchema),
  },
  {
    ref: 'detail',
    description: 'The details of the invoice like notes, terms and conditions, memo, attachments.',
  },
)

export type Detail = Static<typeof DetailSchema>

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

export const EmailAddressListSchema = Type.Array(EmailAddressSchema, {
  ref: 'email_address_list',
  minItems: 0,
  maxItems: 100,
  description:
    'An array of one or more CC: emails to which notifications are sent. If you omit this parameter, a notification is sent to all CC: email addresses that are part of the invoice.<blockquote><strong>Note:</strong> Valid values are email addresses in the `additional_recipients` value associated with the invoice.</blockquote>',
})

export type EmailAddressList = Static<typeof EmailAddressListSchema>

export const ErrorLocationSchema = Type.Optional(
  Type.Union([Type.Literal('body'), Type.Literal('path'), Type.Literal('query')], {
    ref: 'error_location',
    description:
      'The location of the field that caused the error. Value is `body`, `path`, or `query`.',
    default: 'body',
  }),
)

export type ErrorLocation = Static<typeof ErrorLocationSchema>

export const ErrorDetailsSchema = Type.Object(
  {
    field: Type.Optional(
      Type.String({
        description:
          "The field that caused the error. If this field is in the body, set this value to the field's JSON pointer value. Required for client-side errors.",
      }),
    ),
    value: Type.Optional(
      Type.String({ description: 'The value of the field that caused the error.' }),
    ),
    location: Type.Optional(ErrorLocationSchema),
    issue: Type.String({ description: 'The unique, fine-grained application-level error code.' }),
    description: Type.Optional(
      Type.String({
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

export const ErrorLinkDescriptionSchema = Type.Object(
  {
    href: Type.String({
      pattern: '^.*$',
      minLength: 0,
      maxLength: 20000,
      description:
        'The complete target URL. To make the related call, combine the method with this [URI Template-formatted](https://tools.ietf.org/html/rfc6570) link. For pre-processing, include the `$`, `(`, and `)` characters. The `href` is the key HATEOAS component that links a completed call with a subsequent call.',
    }),
    rel: Type.String({
      pattern: '^.*$',
      minLength: 0,
      maxLength: 100,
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
          Type.Literal('PATCH'),
        ],
        { description: 'The HTTP method required to make the related call.' },
      ),
    ),
  },
  {
    ref: 'error_link_description',
    description:
      'The request-related [HATEOAS link](/api/rest/responses/#hateoas-links) information.',
  },
)

export type ErrorLinkDescription = Static<typeof ErrorLinkDescriptionSchema>

export const Error400Schema = Type.Object(
  {
    name: Type.Optional(Type.Literal('INVALID_REQUEST')),
    message: Type.Optional(
      Type.Literal('Request is not well-formed, syntactically incorrect, or violates schema.'),
    ),
    details: Type.Optional(Type.Array(ErrorDetailsSchema)),
    debug_id: Type.Optional(
      Type.String({ description: 'The PayPal internal ID. Used for correlation purposes.' }),
    ),
    links: Type.Optional(
      Type.Array(ErrorLinkDescriptionSchema, {
        minItems: 0,
        maxItems: 10000,
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
    ),
  },
  {
    ref: 'error_400',
    description: 'Request is not well-formed, syntactically incorrect, or violates schema.',
  },
)

export type Error400 = Static<typeof Error400Schema>

export const Error401Schema = Type.Object(
  {
    name: Type.Optional(Type.Literal('AUTHENTICATION_FAILURE')),
    message: Type.Optional(
      Type.Literal(
        'Authentication failed due to missing authorization header, or invalid authentication credentials.',
      ),
    ),
    details: Type.Optional(Type.Array(ErrorDetailsSchema)),
    debug_id: Type.Optional(
      Type.String({ description: 'The PayPal internal ID. Used for correlation purposes.' }),
    ),
    links: Type.Optional(
      Type.Array(ErrorLinkDescriptionSchema, {
        minItems: 0,
        maxItems: 10000,
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
    ),
  },
  {
    ref: 'error_401',
    description:
      'Authentication failed due to missing Authorization header, or invalid authentication credentials.',
  },
)

export type Error401 = Static<typeof Error401Schema>

export const Error403Schema = Type.Object(
  {
    name: Type.Optional(Type.Literal('NOT_AUTHORIZED')),
    message: Type.Optional(Type.Literal('Authorization failed due to insufficient permissions.')),
    details: Type.Optional(Type.Array(ErrorDetailsSchema)),
    debug_id: Type.Optional(
      Type.String({ description: 'The PayPal internal ID. Used for correlation purposes.' }),
    ),
    links: Type.Optional(
      Type.Array(ErrorLinkDescriptionSchema, {
        minItems: 0,
        maxItems: 10000,
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
    ),
  },
  {
    ref: 'error_403',
    description:
      'The client is not authorized to access this resource, although it may have valid credentials. ',
  },
)

export type Error403 = Static<typeof Error403Schema>

export const Error404Schema = Type.Object(
  {
    name: Type.Optional(Type.Literal('RESOURCE_NOT_FOUND')),
    message: Type.Optional(Type.Literal('The specified resource does not exist.')),
    details: Type.Optional(Type.Array(ErrorDetailsSchema)),
    debug_id: Type.Optional(
      Type.String({ description: 'The PayPal internal ID. Used for correlation purposes.' }),
    ),
    links: Type.Optional(
      Type.Array(ErrorLinkDescriptionSchema, {
        minItems: 0,
        maxItems: 10000,
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
    ),
  },
  {
    ref: 'error_404',
    description:
      'The server has not found anything matching the request URI. This either means that the URI is incorrect or the resource is not available.',
  },
)

export type Error404 = Static<typeof Error404Schema>

export const Error409Schema = Type.Object(
  {
    name: Type.Optional(Type.Literal('RESOURCE_CONFLICT')),
    message: Type.Optional(
      Type.Literal('The server has detected a conflict while processing this request.'),
    ),
    details: Type.Optional(Type.Array(ErrorDetailsSchema)),
    debug_id: Type.Optional(
      Type.String({ description: 'The PayPal internal ID. Used for correlation purposes.' }),
    ),
    links: Type.Optional(
      Type.Array(ErrorLinkDescriptionSchema, {
        minItems: 0,
        maxItems: 10000,
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
    ),
  },
  {
    ref: 'error_409',
    description: 'The server has detected a conflict while processing this request.',
  },
)

export type Error409 = Static<typeof Error409Schema>

export const Error415Schema = Type.Object(
  {
    name: Type.Optional(Type.Literal('UNSUPPORTED_MEDIA_TYPE')),
    message: Type.Optional(
      Type.Literal("The server does not support the request payload's media type."),
    ),
    details: Type.Optional(Type.Array(ErrorDetailsSchema)),
    debug_id: Type.Optional(
      Type.String({ description: 'The PayPal internal ID. Used for correlation purposes.' }),
    ),
    links: Type.Optional(
      Type.Array(ErrorLinkDescriptionSchema, {
        minItems: 0,
        maxItems: 10000,
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
    ),
  },
  {
    ref: 'error_415',
    description: "The server does not support the request payload's media type.",
  },
)

export type Error415 = Static<typeof Error415Schema>

export const Error422Schema = Type.Object(
  {
    name: Type.Optional(Type.Literal('UNPROCESSABLE_ENTITY')),
    message: Type.Optional(
      Type.Literal(
        'The requested action could not be performed, semantically incorrect, or failed business validation.',
      ),
    ),
    details: Type.Optional(Type.Array(ErrorDetailsSchema)),
    debug_id: Type.Optional(
      Type.String({ description: 'The PayPal internal ID. Used for correlation purposes.' }),
    ),
    links: Type.Optional(
      Type.Array(ErrorLinkDescriptionSchema, {
        minItems: 0,
        maxItems: 10000,
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
    ),
  },
  {
    ref: 'error_422',
    description:
      'The requested action cannot be performed and may require interaction with APIs or processes outside of the current request. This is distinct from a 500 response in that there are no systemic problems limiting the API from performing the request.',
  },
)

export type Error422 = Static<typeof Error422Schema>

export const Error500Schema = Type.Object(
  {
    name: Type.Optional(Type.Literal('INTERNAL_SERVER_ERROR')),
    message: Type.Optional(Type.Literal('An internal server error occurred.')),
    debug_id: Type.Optional(
      Type.String({ description: 'The PayPal internal ID. Used for correlation purposes.' }),
    ),
    links: Type.Optional(
      Type.Array(ErrorLinkDescriptionSchema, {
        minItems: 0,
        maxItems: 10000,
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
    ),
  },
  {
    ref: 'error_500',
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
  },
)

export type Error500 = Static<typeof Error500Schema>

export const Error503Schema = Type.Object(
  {
    name: Type.Optional(Type.Literal('SERVICE_UNAVAILABLE')),
    message: Type.Optional(Type.Literal('Service Unavailable.')),
    debug_id: Type.Optional(
      Type.String({ description: 'The PayPal internal ID. Used for correlation purposes.' }),
    ),
    links: Type.Optional(
      Type.Array(ErrorLinkDescriptionSchema, {
        minItems: 0,
        maxItems: 10000,
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
    ),
  },
  {
    ref: 'error_503',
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
  },
)

export type Error503 = Static<typeof Error503Schema>

export const ErrorDefaultSchema = Type.Union(
  [
    Error400Schema,
    Error401Schema,
    Error403Schema,
    Error404Schema,
    Error409Schema,
    Error415Schema,
    Error422Schema,
    Error500Schema,
    Error503Schema,
  ],
  { ref: 'error_default', description: 'The default error response.' },
)

export type ErrorDefault = Static<typeof ErrorDefaultSchema>

export const FetchtypeSchema = Type.Object(
  {
    fetch_id: Type.Optional(
      Type.Boolean({ description: 'Optional to decide the number or ID.', default: false }),
    ),
  },
  { ref: 'fetchtype', description: 'Is the fetch type invoice number or id.' },
)

export type Fetchtype = Static<typeof FetchtypeSchema>

export const FieldsSchema = Type.String({
  ref: 'fields',
  pattern: '^[\\S\\s]*$',
  minLength: 0,
  maxLength: 2147483647,
  description: 'The name of the field.',
})

export type Fields = Static<typeof FieldsSchema>

export const FieldsListSchema = Type.Array(FieldsSchema, {
  ref: 'fields_list',
  minItems: 0,
  maxItems: 5,
  description:
    'A CSV file of fields to return for the user, if available. Because the invoice object can be very large, field filtering is required. Valid collection fields are <code>items</code>, <code>payments</code>, <code>refunds</code>, <code>additional_recipients_info</code>, and <code>attachments</code>.',
})

export type FieldsList = Static<typeof FieldsListSchema>

export const InvoiceStatusSchema = Type.Union(
  [
    Type.Literal('DRAFT'),
    Type.Literal('SENT'),
    Type.Literal('SCHEDULED'),
    Type.Literal('PAID'),
    Type.Literal('MARKED_AS_PAID'),
    Type.Literal('CANCELLED'),
    Type.Literal('REFUNDED'),
    Type.Literal('PARTIALLY_PAID'),
    Type.Literal('PARTIALLY_REFUNDED'),
    Type.Literal('MARKED_AS_REFUNDED'),
    Type.Literal('UNPAID'),
    Type.Literal('PAYMENT_PENDING'),
    Type.Literal('AUTO_CANCELLED'),
    Type.Literal('PAID_EXTERNAL'),
    Type.Literal('REFUNDED_EXTERNAL'),
    Type.Literal('SHARED'),
  ],
  { ref: 'invoice_status', description: 'The status of the invoice.' },
)

export type InvoiceStatus = Static<typeof InvoiceStatusSchema>

export const PaymentTermTypeSchema = Type.Union(
  [
    Type.Literal('DUE_ON_RECEIPT'),
    Type.Literal('DUE_ON_DATE_SPECIFIED'),
    Type.Literal('NET_10'),
    Type.Literal('NET_15'),
    Type.Literal('NET_30'),
    Type.Literal('NET_45'),
    Type.Literal('NET_60'),
    Type.Literal('NET_90'),
    Type.Literal('NO_DUE_DATE'),
  ],
  {
    ref: 'payment_term_type',
    description:
      'The payment term. Payment can be due upon receipt, a specified date, or in a set number of days.',
  },
)

export type PaymentTermType = Static<typeof PaymentTermTypeSchema>

export const PaymentTermSchema = Type.Object(
  { term_type: Type.Optional(PaymentTermTypeSchema) },
  {
    ref: 'payment_term',
    description:
      'The payment term of the invoice. Payment can be due upon receipt, a specified date, or in a set number of days.',
  },
)

export type PaymentTerm = Static<typeof PaymentTermSchema>

export const InvoicePaymentTermSchema = Type.Intersect(
  [PaymentTermSchema, Type.Object({ due_date: Type.Optional(DateNoTimeSchema) })],
  {
    ref: 'invoice_payment_term',
    description:
      'The payment term of the invoice. Payment can be due upon receipt, a specified date, or in a set number of days.',
  },
)

export type InvoicePaymentTerm = Static<typeof InvoicePaymentTermSchema>

export const TemplateMetadataSchema = Type.Object(
  {
    create_time: Type.Optional(DateTimeSchema),
    created_by: Type.Optional(
      Type.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 2147483647,
        description: 'The email address of the account that created the resource.',
        readOnly: true,
      }),
    ),
    last_update_time: Type.Optional(DateTimeSchema),
    last_updated_by: Type.Optional(
      Type.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 2147483647,
        description: 'The email address of the account that last edited the resource.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'template_metadata',
    description: 'The audit metadata. Captures all template actions on create and update.',
  },
)

export type TemplateMetadata = Static<typeof TemplateMetadataSchema>

export const InvoiceCreationFlowSchema = Type.Union(
  [
    Type.Literal('MULTIPLE_RECIPIENTS_GROUP'),
    Type.Literal('BATCH'),
    Type.Literal('REGULAR_SINGLE'),
  ],
  {
    ref: 'invoice_creation_flow',
    description:
      'The frequency at which the invoice is sent:<ul><li>Multiple recipient. Sent to multiple recipients.</li><li>Batch. Sent in a batch.</li><li>Regular single. Sent one time to a single recipient.</li></ul>',
  },
)

export type InvoiceCreationFlow = Static<typeof InvoiceCreationFlowSchema>

export const MetadataSchema = Type.Intersect(
  [
    TemplateMetadataSchema,
    Type.Object({
      cancel_time: Type.Optional(DateTimeSchema),
      cancelled_by: Type.Optional(
        Type.String({ description: 'The actor who canceled the resource.', readOnly: true }),
      ),
      first_sent_time: Type.Optional(DateTimeSchema),
      last_sent_time: Type.Optional(DateTimeSchema),
      last_sent_by: Type.Optional(
        Type.String({
          description: 'The email address of the account that last sent the resource.',
          readOnly: true,
        }),
      ),
      created_by_flow: Type.Optional(InvoiceCreationFlowSchema),
      recipient_view_url: Type.Optional(
        Type.String({
          format: 'uri',
          description: 'The URL for the invoice payer view hosted on paypal.com.',
          readOnly: true,
        }),
      ),
      invoicer_view_url: Type.Optional(
        Type.String({
          format: 'uri',
          description: 'The URL for the invoice merchant view hosted on paypal.com.',
          readOnly: true,
        }),
      ),
    }),
  ],
  {
    ref: 'metadata',
    description:
      'The audit metadata. Captures all invoicing actions on create, send, update, and cancel.',
  },
)

export type Metadata = Static<typeof MetadataSchema>

export const InvoiceDetailSchema = Type.Intersect(
  [
    DetailSchema,
    Type.Object({
      invoice_number: Type.Optional(
        Type.String({
          maxLength: 25,
          description:
            'The invoice number. Default is the number that is auto-incremented number from the last number.',
        }),
      ),
      invoice_date: Type.Optional(DateNoTimeSchema),
      payment_term: Type.Optional(InvoicePaymentTermSchema),
      metadata: Type.Optional(MetadataSchema),
    }),
  ],
  {
    ref: 'invoice_detail',
    description:
      'The details of the invoice. Includes invoice number, date, payment terms, and audit metadata.',
  },
)

export type InvoiceDetail = Static<typeof InvoiceDetailSchema>

export const PhoneDetailListSchema = Type.Array(PhoneDetailSchema, {
  ref: 'phone_detail_list',
  description:
    "An array of invoicer's phone numbers. The invoicer can choose to hide the phone number on the invoice.",
})

export type PhoneDetailList = Static<typeof PhoneDetailListSchema>

export const InvoicerInfoSchema = Type.Intersect(
  [
    ContactNameAddressSchema,
    Type.Object({
      email_address: Type.Optional(RestrictiveEmailAddressSchema),
      phones: Type.Optional(PhoneDetailListSchema),
      website: Type.Optional(
        Type.String({ format: 'uri', maxLength: 2048, description: "The invoicer's website." }),
      ),
      tax_id: Type.Optional(Type.String({ maxLength: 100, description: "The invoicer's tax ID." })),
      additional_notes: Type.Optional(
        Type.String({
          maxLength: 400,
          description: 'Any additional information. Includes business hours.',
        }),
      ),
      logo_url: Type.Optional(
        Type.String({
          format: 'uri',
          maxLength: 2000,
          description:
            'The full URL to an external logo image. The logo image must not be larger than 250 pixels wide by 90 pixels high.',
        }),
      ),
    }),
  ],
  {
    ref: 'invoicer_info',
    description: 'The invoicer business information that appears on the invoice.',
  },
)

export type InvoicerInfo = Static<typeof InvoicerInfoSchema>

export const RecipientInfoListSchema = Type.Array(RecipientInfoSchema, {
  ref: 'recipient_info_list',
  minItems: 0,
  maxItems: 100,
  description:
    'The billing and shipping information. Includes name, email, address, phone and language.',
})

export type RecipientInfoList = Static<typeof RecipientInfoListSchema>

export const ItemListSchema = Type.Array(ItemSchema, {
  ref: 'item_list',
  minItems: 0,
  maxItems: 100,
  description: 'An array of invoice line item information.',
})

export type ItemList = Static<typeof ItemListSchema>

export const PaymentTypeSchema = Type.Union([Type.Literal('PAYPAL'), Type.Literal('EXTERNAL')], {
  ref: 'payment_type',
  description: 'The payment type. Can be PayPal or an external payment. Includes cash or a check.',
})

export type PaymentType = Static<typeof PaymentTypeSchema>

export const PaymentMethodSchema = Type.Union(
  [
    Type.Literal('BANK_TRANSFER'),
    Type.Literal('CASH'),
    Type.Literal('CHECK'),
    Type.Literal('CREDIT_CARD'),
    Type.Literal('DEBIT_CARD'),
    Type.Literal('PAYPAL'),
    Type.Literal('WIRE_TRANSFER'),
    Type.Literal('OTHER'),
  ],
  {
    ref: 'payment_method',
    description: 'The payment mode or method through which the invoicer can accept the payments.',
  },
)

export type PaymentMethod = Static<typeof PaymentMethodSchema>

export const PaymentDetailSchema = Type.Object(
  {
    type: Type.Optional(PaymentTypeSchema),
    payment_id: Type.Optional(
      Type.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 22,
        description:
          'The ID for a PayPal payment transaction. Required for the `PAYPAL` payment type.',
      }),
    ),
    payment_date: Type.Optional(DateNoTimeSchema),
    method: PaymentMethodSchema,
    note: Type.Optional(
      Type.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 2000,
        description: 'A note associated with an external cash or check payment.',
      }),
    ),
    amount: Type.Optional(MoneySchema),
    shipping_info: Type.Optional(ContactNameAddressSchema),
  },
  {
    ref: 'payment_detail',
    description:
      'The payment details of the invoice. Includes payment type, method, date, discount, and transaction type.',
  },
)

export type PaymentDetail = Static<typeof PaymentDetailSchema>

export const PaymentDetailListSchema = Type.Array(PaymentDetailSchema, {
  ref: 'payment_detail_list',
  minItems: 0,
  maxItems: 100,
  description:
    'An array of payment details for the invoice. The payment details of the invoice like payment type, method, date, discount and transaction type.',
  readOnly: true,
})

export type PaymentDetailList = Static<typeof PaymentDetailListSchema>

export const PaymentsSchema = Type.Object(
  { paid_amount: Type.Optional(MoneySchema), transactions: Type.Optional(PaymentDetailListSchema) },
  { ref: 'payments', description: 'An array of payments registered against the invoice.' },
)

export type Payments = Static<typeof PaymentsSchema>

export const RefundDetailSchema = Type.Object(
  {
    type: Type.Optional(PaymentTypeSchema),
    refund_id: Type.Optional(
      Type.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 22,
        description:
          'The ID for a PayPal payment transaction. Required for the `PAYPAL` payment type.',
        readOnly: true,
      }),
    ),
    refund_date: Type.Optional(DateNoTimeSchema),
    amount: Type.Optional(MoneySchema),
    method: PaymentMethodSchema,
  },
  {
    ref: 'refund_detail',
    description:
      'The refund details of the invoice. Includes the refund type, date, amount, and method.',
  },
)

export type RefundDetail = Static<typeof RefundDetailSchema>

export const RefundDetailListSchema = Type.Array(RefundDetailSchema, {
  ref: 'refund_detail_list',
  minItems: 0,
  maxItems: 100,
  description:
    'An array of refund details for the invoice. Includes the refund type, date, amount, and method.',
  readOnly: true,
})

export type RefundDetailList = Static<typeof RefundDetailListSchema>

export const RefundsSchema = Type.Object(
  {
    refund_amount: Type.Optional(MoneySchema),
    transactions: Type.Optional(RefundDetailListSchema),
  },
  {
    ref: 'refunds',
    description:
      'The invoicing refund details. Includes the refund type, date, amount, and method.',
  },
)

export type Refunds = Static<typeof RefundsSchema>

export const LinkDescriptionSchema = Type.Object(
  {
    href: Type.String({
      description:
        'The complete target URL. To make the related call, combine the method with this [URI Template-formatted](https://tools.ietf.org/html/rfc6570) link. For pre-processing, include the `$`, `(`, and `)` characters. The `href` is the key HATEOAS component that links a completed call with a subsequent call.',
    }),
    rel: Type.String({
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
  },
  {
    ref: 'link_description',
    description:
      'The request-related [HATEOAS link](/api/rest/responses/#hateoas-links) information.',
  },
)

export type LinkDescription = Static<typeof LinkDescriptionSchema>

export const LinkDescriptionListSchema = Type.Array(LinkDescriptionSchema, {
  ref: 'link_description_list',
  minItems: 0,
  maxItems: 2147483647,
  description:
    'An array of request-related [HATEOAS links](/docs/api/reference/api-responses/#hateoas-links).',
  readOnly: true,
})

export type LinkDescriptionList = Static<typeof LinkDescriptionListSchema>

export const InvoiceSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        pattern: '^[\\s\\S]*$',
        minLength: 0,
        maxLength: 30,
        description: 'The ID of the invoice.',
        readOnly: true,
      }),
    ),
    parent_id: Type.Optional(
      Type.String({
        pattern: '^[\\s\\S]*$',
        minLength: 0,
        maxLength: 30,
        description:
          'The parent ID to an invoice that defines the group invoice to which the invoice is related.',
        readOnly: true,
      }),
    ),
    status: Type.Optional(InvoiceStatusSchema),
    detail: InvoiceDetailSchema,
    invoicer: Type.Optional(InvoicerInfoSchema),
    primary_recipients: Type.Optional(RecipientInfoListSchema),
    additional_recipients: Type.Optional(EmailAddressListSchema),
    items: Type.Optional(ItemListSchema),
    configuration: Type.Optional(ConfigurationSchema),
    amount: Type.Optional(AmountSummaryDetailSchema),
    due_amount: Type.Optional(MoneySchema),
    gratuity: Type.Optional(MoneySchema),
    payments: Type.Optional(PaymentsSchema),
    refunds: Type.Optional(RefundsSchema),
    links: Type.Optional(LinkDescriptionListSchema),
  },
  {
    ref: 'invoice',
    description:
      'The invoice details which includes all information of the invoice like items, billing information.',
  },
)

export type Invoice = Static<typeof InvoiceSchema>

export const InvoiceConnectionDetailsSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        pattern: '^[A-Za-z0-9\\-]+$',
        minLength: 1,
        maxLength: 64,
        description: 'The ID of the invoice. This property supports Unicode.',
      }),
    ),
    connection_status: Type.Optional(ConnectionsListSchema),
  },
  {
    ref: 'invoice_connection_details',
    description: 'Returns invoice connection status with timestamp per invoice.',
  },
)

export type InvoiceConnectionDetails = Static<typeof InvoiceConnectionDetailsSchema>

export const InvoiceListSchema = Type.Array(InvoiceSchema, {
  ref: 'invoice_list',
  minItems: 0,
  maxItems: 100,
  description: 'The list of invoices that match the search criteria.',
  readOnly: true,
})

export type InvoiceList = Static<typeof InvoiceListSchema>

export const InvoiceNumberSchema = Type.Object(
  {
    invoice_number: Type.Optional(
      Type.String({
        pattern: '^[\\S\\s]*$',
        minLength: 1,
        maxLength: 25,
        description:
          'The invoice number. If you omit this value, the default is the auto-incremented number from the last number.',
        readOnly: true,
      }),
    ),
    invoice_id: Type.Optional(
      Type.String({
        pattern: '^(INV2-)[A-Z0-9\\-]{19}$',
        minLength: 1,
        maxLength: 24,
        description: 'Resource Id.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'invoice_number', description: 'The invoice number.' },
)

export type InvoiceNumber = Static<typeof InvoiceNumberSchema>

export const InvoiceStatusListSchema = Type.Array(InvoiceStatusSchema, {
  ref: 'invoice_status_list',
  minItems: 0,
  maxItems: 5,
  description: 'An array of status values.',
})

export type InvoiceStatusList = Static<typeof InvoiceStatusListSchema>

export const InvoicesSchema = Type.Object(
  {
    total_pages: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 2147483647,
        description:
          'The total number of pages that are available for the search criteria. <blockquote><strong>Note:</strong> Clients MUST NOT assume that the value of total_pages is constant. The value MAY change from one request to the next</blockquote>',
        readOnly: true,
      }),
    ),
    total_items: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 2147483647,
        description:
          'The total number of invoices that match the search criteria.<blockquote><strong>Note:</strong> Clients MUST NOT assume that the value of <code>total_items</code> is constant. The value MAY change from one request to the next.</blockquote>',
        readOnly: true,
      }),
    ),
    items: Type.Optional(InvoiceListSchema),
    links: Type.Optional(LinkDescriptionListSchema),
  },
  {
    ref: 'invoices',
    description:
      'An array of merchant invoices. Includes the total invoices count and [HATEOAS links](/docs/api/reference/api-responses/#hateoas-links) for navigation.',
  },
)

export type Invoices = Static<typeof InvoicesSchema>

export const InvoicesCancel400Schema = Type.Object(
  {
    details: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_STRING_MAX_LENGTH')),
            description: Type.Optional(
              Type.Literal('Field value exceeded the maximum allowed number of characters.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_ARRAY_MAX_ITEMS')),
            description: Type.Optional(
              Type.Literal(
                'Only maximum of 100 email address is supported in additional recipients.',
              ),
            ),
          }),
        ]),
      ),
    ),
  },
  { ref: 'invoices.cancel-400' },
)

export type InvoicesCancel400 = Static<typeof InvoicesCancel400Schema>

export const InvoicesCancel422Schema = Type.Object(
  {
    details: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Object({
            issue: Type.Optional(Type.Literal('CANNOT_CANCEL_DRAFT_INVOICE')),
            description: Type.Optional(Type.Literal('Draft invoice cannot be canceled.')),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('CANNOT_CANCEL_PAID_INVOICE')),
            description: Type.Optional(
              Type.Literal('Cannot cancel a paid or partially paid invoice.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('CANNOT_CANCEL_REFUNDED_INVOICE')),
            description: Type.Optional(
              Type.Literal('Cannot cancel a refunded or partially refunded invoice.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('CANNOT_CANCEL_SCHEDULED_INVOICE')),
            description: Type.Optional(Type.Literal('Cannot cancel a scheduled invoice.')),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVOICE_CANCELED_ALREADY')),
            description: Type.Optional(Type.Literal('Invoice is already cancelled.')),
          }),
        ]),
      ),
    ),
  },
  { ref: 'invoices.cancel-422' },
)

export type InvoicesCancel422 = Static<typeof InvoicesCancel422Schema>

export const InvoicesCreate400Schema = Type.Object(
  {
    details: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_STRING_MAX_LENGTH')),
            description: Type.Optional(
              Type.Literal('Address line2 length should be less than 300 characters.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_STRING_LENGTH')),
            description: Type.Optional(
              Type.Literal('National Number length should be between 1 and 14.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_STRING_MAX_LENGTH')),
            description: Type.Optional(
              Type.Literal('Address line1 length should be less than 300 characters.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_PARAMETER_SYNTAX')),
            description: Type.Optional(Type.Literal('Country code is invalid.')),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_STRING_MAX_LENGTH')),
            description: Type.Optional(
              Type.Literal('Custom label length should be less than 50 characters.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_STRING_MAX_LENGTH')),
            description: Type.Optional(
              Type.Literal('Given name length should be less than 140 characters.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_STRING_LENGTH')),
            description: Type.Optional(Type.Literal('Language is invalid.')),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_STRING_MAX_LENGTH')),
            description: Type.Optional(
              Type.Literal('Admin area1 length should be less than 300 characters.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_STRING_LENGTH')),
            description: Type.Optional(Type.Literal('Item quantity length should be 1 and 14.')),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_STRING_MAX_LENGTH')),
            description: Type.Optional(
              Type.Literal('Surname length should be less than 140 characters.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_STRING_LENGTH')),
            description: Type.Optional(
              Type.Literal('Attachment reference url length should be between 1 and 2000.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_STRING_LENGTH')),
            description: Type.Optional(Type.Literal('Country code length should be 2 characters.')),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_STRING_LENGTH')),
            description: Type.Optional(
              Type.Literal('Currency code length should be 3 characters.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_STRING_MAX_LENGTH')),
            description: Type.Optional(
              Type.Literal('Business name length should be less than 300 characters.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_STRING_MAX_LENGTH')),
            description: Type.Optional(
              Type.Literal('Minimum due amount length should be less than 32 characters.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_STRING_LENGTH')),
            description: Type.Optional(
              Type.Literal('Attachment id length should be between 1 and 255.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_STRING_MAX_LENGTH')),
            description: Type.Optional(
              Type.Literal('Admin area2 length should be less than 300 characters.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_STRING_MAX_LENGTH')),
            description: Type.Optional(Type.Literal('Tax name length should be less than 100.')),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_STRING_MAX_LENGTH')),
            description: Type.Optional(
              Type.Literal('Website url length should be less than 2048 characters.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_STRING_MAX_LENGTH')),
            description: Type.Optional(
              Type.Literal('Postal code length should be less than 60 characters.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_PARAMETER_SYNTAX')),
            description: Type.Optional(Type.Literal('National Number is not valid.')),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_STRING_MAX_LENGTH')),
            description: Type.Optional(
              Type.Literal('Memo length should be less than 4000 characters.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_STRING_MAX_LENGTH')),
            description: Type.Optional(
              Type.Literal('Item name length should be less than 200 characters.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_STRING_LENGTH')),
            description: Type.Optional(
              Type.Literal('country code length should be between 1 and 3.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_STRING_MAX_LENGTH')),
            description: Type.Optional(
              Type.Literal('Template Id length should be less than 22 characters.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_STRING_MAX_LENGTH')),
            description: Type.Optional(
              Type.Literal('Logo url length should be less than 4000 characters.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_STRING_MAX_LENGTH')),
            description: Type.Optional(
              Type.Literal('Invoice note length should be less than 4000 characters.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_STRING_MAX_LENGTH')),
            description: Type.Optional(
              Type.Literal('Reference field length should be less than 120 characters.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_PARAMETER_SYNTAX')),
            description: Type.Optional(Type.Literal('Due date is invalid.')),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_STRING_MAX_LENGTH')),
            description: Type.Optional(
              Type.Literal('Terms and Conditions length should be less than 4000 characters.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_STRING_LENGTH')),
            description: Type.Optional(
              Type.Literal('Email address length should be between 3 and 254.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_STRING_MAX_LENGTH')),
            description: Type.Optional(
              Type.Literal('Additional data length should be less than 4000.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_STRING_MAX_LENGTH')),
            description: Type.Optional(
              Type.Literal(
                'Additional information value length should be less than 40 characters.',
              ),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_STRING_MAX_LENGTH')),
            description: Type.Optional(
              Type.Literal('Tax id length should be less than 100 characters.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_PARAMETER_SYNTAX')),
            description: Type.Optional(Type.Literal('Invoice date is invalid.')),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_STRING_LENGTH')),
            description: Type.Optional(Type.Literal('Invoice date is invalid.')),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_STRING_MAX_LENGTH')),
            description: Type.Optional(
              Type.Literal('Invoice number length should be less than 25 characters.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_PARAMETER_SYNTAX')),
            description: Type.Optional(Type.Literal('Item Date is invalid.')),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_STRING_MAX_LENGTH')),
            description: Type.Optional(
              Type.Literal('Item description length should be less than 1000 characters.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_STRING_MAX_LENGTH')),
            description: Type.Optional(
              Type.Literal('Shipping Tax name length should be less than 100 characters.'),
            ),
          }),
        ]),
      ),
    ),
  },
  { ref: 'invoices.create-400' },
)

export type InvoicesCreate400 = Static<typeof InvoicesCreate400Schema>

export const InvoicesGenerateQrCode400Schema = Type.Object(
  {
    details: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_INTEGER_MAX_VALUE')),
            description: Type.Optional(Type.Literal('Value exceeds max value.')),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_INTEGER_MIN_VALUE')),
            description: Type.Optional(Type.Literal('Value less than minimum value.')),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_PARAMETER_SYNTAX')),
            description: Type.Optional(
              Type.Literal('Value of the field does not conform to the expected format.'),
            ),
          }),
        ]),
      ),
    ),
  },
  { ref: 'invoices.generate-qr-code-400' },
)

export type InvoicesGenerateQrCode400 = Static<typeof InvoicesGenerateQrCode400Schema>

export const InvoicesPayments400Schema = Type.Object(
  {
    details: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Object({
            issue: Type.Optional(Type.Literal('MISSING_REQUIRED_PARAMETER')),
            description: Type.Optional(
              Type.Literal('Payment method is missing. Please provide a valid payment method.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_PAYMENT_METHOD')),
            description: Type.Optional(
              Type.Literal('The value provided is not an acceptable method of payment.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('NOT_SUPPORTED')),
            description: Type.Optional(Type.Literal('Currency code is not supported.')),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_STRING_LENGTH')),
            description: Type.Optional(
              Type.Literal('Currency code length should be 3 characters.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('MISSING_REQUIRED_PARAMETER')),
            description: Type.Optional(
              Type.Literal('Amount value is missing. Please provide a valid amount.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_STRING_MAX_LENGTH')),
            description: Type.Optional(
              Type.Literal(
                'Amount value cannot be greater than the maximum limit of 32 characters length.',
              ),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_PARAMETER_SYNTAX')),
            description: Type.Optional(
              Type.Literal('Amount value is invalid. Should be a numeric value.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('VALUE_CANNOT_BE_ZERO')),
            description: Type.Optional(
              Type.Literal('Payment amount cannot be zero. Please provide a valid amount.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_DECIMAL_VALUE')),
            description: Type.Optional(
              Type.Literal(
                'Payment amount value is invalid. Can have non-negative value with maximum 7 digits and upto 2 fractions.',
              ),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_INTEGER_VALUE')),
            description: Type.Optional(
              Type.Literal(
                'Payment amount value is invalid. Can have non-negative value with maximum 6 digits.',
              ),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_PARAMETER_SYNTAX')),
            description: Type.Optional(Type.Literal('Date should be of format yyyy-mm-dd.')),
          }),
        ]),
      ),
    ),
  },
  { ref: 'invoices.payments-400' },
)

export type InvoicesPayments400 = Static<typeof InvoicesPayments400Schema>

export const InvoicesPayments422Schema = Type.Object(
  {
    details: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Object({
            issue: Type.Optional(Type.Literal('PAYMENT_AMOUNT_GREATER_THAN_AMOUNT_DUE')),
            description: Type.Optional(
              Type.Literal('Payment amount is greater than the amount due.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_INVOICE_TYPE')),
            description: Type.Optional(
              Type.Literal('The invoice type is not valid for paying an invoice.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('CANNOT_PROCESS_PAYMENTS')),
            description: Type.Optional(
              Type.Literal('Current invoice state does not support payment processing.'),
            ),
          }),
        ]),
      ),
    ),
  },
  { ref: 'invoices.payments-422' },
)

export type InvoicesPayments422 = Static<typeof InvoicesPayments422Schema>

export const InvoicesPaymentsDelete422Schema = Type.Object(
  {
    details: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Object({
            issue: Type.Optional(Type.Literal('CANNOT_DELETE_EXTERNAL_PAYMENT')),
            description: Type.Optional(
              Type.Literal(
                'The external payment cannot be deleted as the recorded refund cannot exceed the recored payment for an invoice.',
              ),
            ),
          }),
        ]),
      ),
    ),
  },
  { ref: 'invoices.payments-delete-422' },
)

export type InvoicesPaymentsDelete422 = Static<typeof InvoicesPaymentsDelete422Schema>

export const InvoicesRefunds400Schema = Type.Object(
  {
    details: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Object({
            issue: Type.Optional(Type.Literal('MISSING_REQUIRED_PARAMETER')),
            description: Type.Optional(
              Type.Literal('Payment method is missing. Please provide a valid payment method.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_REFUND_METHOD')),
            description: Type.Optional(
              Type.Literal('The value provided is not an acceptable method of refund.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_PARAMETER_SYNTAX')),
            description: Type.Optional(
              Type.Literal('The value provided is not an acceptable method of refund.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_STRING_LENGTH')),
            description: Type.Optional(
              Type.Literal('Currency code length should be 3 characters.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('NOT_SUPPORTED')),
            description: Type.Optional(
              Type.Literal('Currency code is not supported. Please provide a valid currency code.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('MISSING_REQUIRED_PARAMETER')),
            description: Type.Optional(
              Type.Literal('Amount value is missing. Please provide a valid amount.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_PARAMETER_SYNTAX')),
            description: Type.Optional(
              Type.Literal('Amount value is invalid. Should be a numeric value.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_STRING_MAX_LENGTH')),
            description: Type.Optional(
              Type.Literal(
                'Amount value cannot be greater than the maximum limit of 32 characters length.',
              ),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('VALUE_CANNOT_BE_ZERO')),
            description: Type.Optional(Type.Literal('Refund amount cannot be zero.')),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_INTEGER_VALUE')),
            description: Type.Optional(
              Type.Literal(
                'Refund amount value is invalid. Can have non-negative value with maximum 6 digits.',
              ),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_DECIMAL_VALUE')),
            description: Type.Optional(
              Type.Literal(
                'Refund amount value is invalid. Can have non-negative value with maximum 7 digits and upto 2 fractions.',
              ),
            ),
          }),
        ]),
      ),
    ),
  },
  { ref: 'invoices.refunds-400' },
)

export type InvoicesRefunds400 = Static<typeof InvoicesRefunds400Schema>

export const InvoicesRefunds422Schema = Type.Object(
  {
    details: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_REFUND_AMOUNT')),
            description: Type.Optional(
              Type.Literal('Recorded refunds cannot exceed recorded payments.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('CANNOT_PROCESS_REFUNDS')),
            description: Type.Optional(
              Type.Literal('Current invoice state does not support refunds.'),
            ),
          }),
        ]),
      ),
    ),
  },
  { ref: 'invoices.refunds-422' },
)

export type InvoicesRefunds422 = Static<typeof InvoicesRefunds422Schema>

export const InvoicesRemind400Schema = Type.Object(
  {
    details: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_STRING_MAX_LENGTH')),
            description: Type.Optional(Type.Literal('the value of a field is too long.')),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_ARRAY_MAX_ITEMS')),
            description: Type.Optional(
              Type.Literal(
                'Only maximum of 100 email address is supported in additional recipients.',
              ),
            ),
          }),
        ]),
      ),
    ),
  },
  { ref: 'invoices.remind-400' },
)

export type InvoicesRemind400 = Static<typeof InvoicesRemind400Schema>

export const InvoicesRemind422Schema = Type.Object(
  {
    details: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Object({
            issue: Type.Optional(Type.Literal('CANNOT_REMIND_INVOICE')),
            description: Type.Optional(
              Type.Literal(
                'You cannot remind an invoice which is in DRAFT status. Only UNPAID, SENT and PARTIALLY_PAID invoices can be reminded.',
              ),
            ),
          }),
        ]),
      ),
    ),
  },
  { ref: 'invoices.remind-422' },
)

export type InvoicesRemind422 = Static<typeof InvoicesRemind422Schema>

export const InvoicesSearchInvoices400Schema = Type.Object(
  {
    details: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_INTEGER_MAX_VALUE')),
            description: Type.Optional(Type.Literal('Value exceeds max value.')),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_INTEGER_MIN_VALUE')),
            description: Type.Optional(Type.Literal('Value less than minimum value.')),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_STRING_MAX_LENGTH')),
            description: Type.Optional(Type.Literal('the value of a field is too long.')),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_ARRAY_MAX_ITEMS')),
            description: Type.Optional(
              Type.Literal('the number of items in an array parameter is too large.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_STRING_LENGTH')),
            description: Type.Optional(
              Type.Literal('the value of a field is either too short or too long.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_STRING_MAX_LENGTH')),
            description: Type.Optional(Type.Literal('the value of a field is too long.')),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_PARAMETER_SYNTAX')),
            description: Type.Optional(
              Type.Literal('the value of a field does not conform to the expected format.'),
            ),
          }),
        ]),
      ),
    ),
  },
  { ref: 'invoices.search-invoices-400' },
)

export type InvoicesSearchInvoices400 = Static<typeof InvoicesSearchInvoices400Schema>

export const InvoicesUpdate400Schema = Type.Object(
  {
    details: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_STRING_MAX_LENGTH')),
            description: Type.Optional(
              Type.Literal('Address line2 length should be less than 300 characters.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_STRING_LENGTH')),
            description: Type.Optional(
              Type.Literal('National Number length should be between 1 and 14.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_STRING_MAX_LENGTH')),
            description: Type.Optional(
              Type.Literal('Address line1 length should be less than 300 characters.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_PARAMETER_SYNTAX')),
            description: Type.Optional(Type.Literal('Country code is invalid.')),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_STRING_MAX_LENGTH')),
            description: Type.Optional(
              Type.Literal('Custom label length should be less than 50 characters.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_STRING_MAX_LENGTH')),
            description: Type.Optional(
              Type.Literal('Given name length should be less than 140 characters.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_STRING_LENGTH')),
            description: Type.Optional(Type.Literal('Language is invalid.')),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_STRING_MAX_LENGTH')),
            description: Type.Optional(
              Type.Literal('Admin area1 length should be less than 300 characters.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_STRING_LENGTH')),
            description: Type.Optional(Type.Literal('Item quantity length should be 1 and 14.')),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_STRING_MAX_LENGTH')),
            description: Type.Optional(
              Type.Literal('Surname length should be less than 140 characters.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_STRING_LENGTH')),
            description: Type.Optional(
              Type.Literal('Attachment reference url length should be between 1 and 2000.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_STRING_LENGTH')),
            description: Type.Optional(Type.Literal('Country code length should be 2 characters.')),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_STRING_LENGTH')),
            description: Type.Optional(
              Type.Literal('Currency code length should be 3 characters.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_STRING_MAX_LENGTH')),
            description: Type.Optional(
              Type.Literal('Business name length should be less than 300 characters.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_STRING_MAX_LENGTH')),
            description: Type.Optional(
              Type.Literal('Minimum due amount length should be less than 32 characters.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_STRING_LENGTH')),
            description: Type.Optional(
              Type.Literal('Attachment id length should be between 1 and 255.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_STRING_MAX_LENGTH')),
            description: Type.Optional(
              Type.Literal('Admin area2 length should be less than 300 characters.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_STRING_MAX_LENGTH')),
            description: Type.Optional(Type.Literal('Tax name length should be less than 100.')),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_STRING_MAX_LENGTH')),
            description: Type.Optional(
              Type.Literal('Website url length should be less than 2048 characters.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_STRING_MAX_LENGTH')),
            description: Type.Optional(
              Type.Literal('Postal code length should be less than 60 characters.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_PARAMETER_SYNTAX')),
            description: Type.Optional(Type.Literal('National Number is not valid.')),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_STRING_MAX_LENGTH')),
            description: Type.Optional(
              Type.Literal('Memo length should be less than 4000 characters.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_STRING_MAX_LENGTH')),
            description: Type.Optional(
              Type.Literal('Item name length should be less than 200 characters.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_STRING_LENGTH')),
            description: Type.Optional(
              Type.Literal('country code length should be between 1 and 3.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_STRING_MAX_LENGTH')),
            description: Type.Optional(
              Type.Literal('Template Id length should be less than 22 characters.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_STRING_MAX_LENGTH')),
            description: Type.Optional(
              Type.Literal('Logo url length should be less than 4000 characters.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_STRING_MAX_LENGTH')),
            description: Type.Optional(
              Type.Literal('Invoice note length should be less than 4000 characters.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_STRING_MAX_LENGTH')),
            description: Type.Optional(
              Type.Literal('Reference field length should be less than 120 characters.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_PARAMETER_SYNTAX')),
            description: Type.Optional(Type.Literal('Due date is invalid.')),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_STRING_MAX_LENGTH')),
            description: Type.Optional(
              Type.Literal('Terms and Conditions length should be less than 4000 characters.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_STRING_LENGTH')),
            description: Type.Optional(
              Type.Literal('Email address length should be between 3 and 254.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_STRING_MAX_LENGTH')),
            description: Type.Optional(
              Type.Literal('Additional data length should be less than 4000.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_STRING_MAX_LENGTH')),
            description: Type.Optional(
              Type.Literal(
                'Additional information value length should be less than 40 characters.',
              ),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_STRING_MAX_LENGTH')),
            description: Type.Optional(
              Type.Literal('Tax id length should be less than 100 characters.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_PARAMETER_SYNTAX')),
            description: Type.Optional(Type.Literal('Invoice date is invalid.')),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_STRING_LENGTH')),
            description: Type.Optional(Type.Literal('Invoice date is invalid.')),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_STRING_MAX_LENGTH')),
            description: Type.Optional(
              Type.Literal('Invoice number length should be less than 25 characters.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_PARAMETER_SYNTAX')),
            description: Type.Optional(Type.Literal('Item Date is invalid.')),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_STRING_MAX_LENGTH')),
            description: Type.Optional(
              Type.Literal('Item description length should be less than 1000 characters.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_STRING_MAX_LENGTH')),
            description: Type.Optional(
              Type.Literal('Shipping Tax name length should be less than 100 characters.'),
            ),
          }),
        ]),
      ),
    ),
  },
  { ref: 'invoices.update-400' },
)

export type InvoicesUpdate400 = Static<typeof InvoicesUpdate400Schema>

export const InvoicesUpdate422Schema = Type.Object(
  {
    details: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Object({
            issue: Type.Optional(Type.Literal('USER_NOT_FOUND')),
            description: Type.Optional(
              Type.Literal('User is not associated with paypal based on invoicer email.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('AUTH_FLOW_REQUIRED')),
            description: Type.Optional(Type.Literal('User is required to pass auth challenge')),
          }),
        ]),
      ),
    ),
  },
  { ref: 'invoices.update-422' },
)

export type InvoicesUpdate422 = Static<typeof InvoicesUpdate422Schema>

export const NotificationSchema = Type.Object(
  {
    subject: Type.Optional(
      Type.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 4000,
        description:
          'The subject of the email that is sent as a notification to the recipient.<blockquote><strong>Note:</strong> User-provided values for this field will not be honored and the subject will always be defaulted to a system-defined value.</blockquote>',
      }),
    ),
    note: Type.Optional(
      Type.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 4000,
        description:
          'A note to the payer.<blockquote><strong>Note:</strong> User-provided values for this field will not be honored and the note will always be defaulted to a system-defined value.</blockquote>',
      }),
    ),
    send_to_invoicer: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether to send a copy of the email to the merchant.',
        default: false,
      }),
    ),
    send_to_recipient: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether to send a copy of the email to the recipient.',
        default: true,
      }),
    ),
    additional_recipients: Type.Optional(EmailAddressListSchema),
  },
  {
    ref: 'notification',
    description:
      'The email or SMS notification to send to the invoicer or payer on sending an invoice.',
  },
)

export type Notification = Static<typeof NotificationSchema>

export const PaymentReferenceSchema = Type.Object(
  {
    payment_id: Type.Optional(
      Type.String({
        pattern: '^[0-9A-Za-z_-]+$',
        description: 'The ID for the invoice payment.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'payment_reference', description: 'The reference to the payment detail.' },
)

export type PaymentReference = Static<typeof PaymentReferenceSchema>

export const QrConfigSchema = Type.Object(
  {
    width: Type.Optional(
      Type.Integer({
        minimum: 150,
        maximum: 500,
        description: 'The width, in pixels, of the QR code image. Value is from `150` to `500`.',
        default: 500,
      }),
    ),
    height: Type.Optional(
      Type.Integer({
        minimum: 150,
        maximum: 500,
        description: 'The height, in pixels, of the QR code image. Value is from `150` to `500`.',
        default: 500,
      }),
    ),
    action: Type.Optional(
      Type.String({
        pattern: '(?i)^(pay|details)$',
        minLength: 0,
        maxLength: 7,
        description:
          'The type of URL for which to generate a QR code. Valid values are `pay` and `details`.',
        default: 'pay',
      }),
    ),
  },
  { ref: 'qr_config', description: 'The configuration for a QR code.' },
)

export type QrConfig = Static<typeof QrConfigSchema>

export const RefundReferenceSchema = Type.Object(
  {
    refund_id: Type.Optional(
      Type.String({
        pattern: '^[0-9A-Za-z_-]+$',
        description: 'The ID of the refund of an invoice payment.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'refund_reference', description: 'The reference to the refund payment detail.' },
)

export type RefundReference = Static<typeof RefundReferenceSchema>

export const SearchDataSchema = Type.Object(
  {
    recipient_email: Type.Optional(
      Type.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 254,
        description: 'Filters the search by the email address.',
      }),
    ),
    recipient_first_name: Type.Optional(
      Type.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 140,
        description: 'Filters the search by the recipient first name.',
      }),
    ),
    recipient_last_name: Type.Optional(
      Type.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 140,
        description: 'Filters the search by the recipient last name.',
      }),
    ),
    recipient_business_name: Type.Optional(
      Type.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 300,
        description: 'Filters the search by the recipient business name.',
      }),
    ),
    invoice_number: Type.Optional(
      Type.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 25,
        description: 'Filters the search by the invoice number.',
      }),
    ),
    status: Type.Optional(InvoiceStatusListSchema),
    reference: Type.Optional(
      Type.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 120,
        description: 'The reference data. Includes a Purchase Order (PO) number.',
      }),
    ),
    currency_code: Type.Optional(CurrencyCodeSchema),
    memo: Type.Optional(
      Type.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 500,
        description: 'A private bookkeeping memo for the user.',
      }),
    ),
    total_amount_range: Type.Optional(AmountRangeSchema),
    invoice_date_range: Type.Optional(DateRangeSchema),
    due_date_range: Type.Optional(DateRangeSchema),
    payment_date_range: Type.Optional(DateTimeRangeSchema),
    creation_date_range: Type.Optional(DateTimeRangeSchema),
    archived: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether to list merchant-archived invoices in the response. Value is:<ul><li><code>true</code>. Response lists only merchant-archived invoices.</li><li><code>false</code>. Response lists only unarchived invoices.</li><li><code>null</code>. Response lists all invoices.</li></ul>',
      }),
    ),
    fields: Type.Optional(FieldsListSchema),
  },
  { ref: 'search_data', description: 'The invoice search parameters.' },
)

export type SearchData = Static<typeof SearchDataSchema>

export const TemplateDetailSchema = Type.Intersect(
  [
    DetailSchema,
    Type.Object({
      payment_term: Type.Optional(PaymentTermSchema),
      metadata: Type.Optional(TemplateMetadataSchema),
    }),
  ],
  {
    ref: 'template_detail',
    description:
      'The template-related details. Includes notes, terms and conditions, memo, and attachments.',
  },
)

export type TemplateDetail = Static<typeof TemplateDetailSchema>

export const TemplateInfoSchema = Type.Object(
  {
    detail: Type.Optional(TemplateDetailSchema),
    invoicer: Type.Optional(InvoicerInfoSchema),
    primary_recipients: Type.Optional(DefinitionsRecipientInfoListSchema),
    additional_recipients: Type.Optional(EmailAddressListSchema),
    items: Type.Optional(DefinitionsItemListSchema),
    configuration: Type.Optional(TemplateConfigurationSchema),
    amount: Type.Optional(AmountSummaryDetailSchema),
    due_amount: Type.Optional(MoneySchema),
  },
  {
    ref: 'template_info',
    description:
      'The template details. Includes invoicer business information, invoice recipients, items, and configuration.',
  },
)

export type TemplateInfo = Static<typeof TemplateInfoSchema>

export const TemplateItemFieldSchema = Type.Union(
  [
    Type.Literal('ITEMS_QUANTITY'),
    Type.Literal('ITEMS_DESCRIPTION'),
    Type.Literal('ITEMS_DATE'),
    Type.Literal('ITEMS_DISCOUNT'),
    Type.Literal('ITEMS_TAX'),
  ],
  {
    ref: 'template_item_field',
    description: 'The field names for the invoice line items in the template.',
  },
)

export type TemplateItemField = Static<typeof TemplateItemFieldSchema>

export const TemplateDisplayPreferenceSchema = Type.Object(
  {
    hidden: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether to show or hide this field.',
        default: false,
      }),
    ),
  },
  { ref: 'template_display_preference', description: 'The template display preference.' },
)

export type TemplateDisplayPreference = Static<typeof TemplateDisplayPreferenceSchema>

export const TemplateItemSettingSchema = Type.Object(
  {
    field_name: Type.Optional(TemplateItemFieldSchema),
    display_preference: Type.Optional(TemplateDisplayPreferenceSchema),
  },
  {
    ref: 'template_item_setting',
    description:
      'The template item setting. Sets a template as the default template or edit template.',
  },
)

export type TemplateItemSetting = Static<typeof TemplateItemSettingSchema>

export const TemplateItemSettingListSchema = Type.Array(TemplateItemSettingSchema, {
  ref: 'template_item_setting_list',
  minItems: 0,
  maxItems: 2147483647,
  description: 'The template item headers display preference.',
})

export type TemplateItemSettingList = Static<typeof TemplateItemSettingListSchema>

export const TemplateSubtotalFieldSchema = Type.Union(
  [Type.Literal('DISCOUNT'), Type.Literal('SHIPPING'), Type.Literal('CUSTOM')],
  {
    ref: 'template_subtotal_field',
    description: 'The field names in the template for discount, shipping, and custom amounts.',
  },
)

export type TemplateSubtotalField = Static<typeof TemplateSubtotalFieldSchema>

export const TemplateSubtotalSettingSchema = Type.Object(
  {
    field_name: Type.Optional(TemplateSubtotalFieldSchema),
    display_preference: Type.Optional(TemplateDisplayPreferenceSchema),
  },
  {
    ref: 'template_subtotal_setting',
    description: 'The template subtotal setting. Includes the field name and display preference.',
  },
)

export type TemplateSubtotalSetting = Static<typeof TemplateSubtotalSettingSchema>

export const TemplateSubtotalSettingListSchema = Type.Array(TemplateSubtotalSettingSchema, {
  ref: 'template_subtotal_setting_list',
  minItems: 0,
  maxItems: 2147483647,
  description: 'The template subtotal headers display preference.',
})

export type TemplateSubtotalSettingList = Static<typeof TemplateSubtotalSettingListSchema>

export const TemplateSettingsSchema = Type.Object(
  {
    template_item_settings: Type.Optional(TemplateItemSettingListSchema),
    template_subtotal_settings: Type.Optional(TemplateSubtotalSettingListSchema),
  },
  {
    ref: 'template_settings',
    description: 'The template settings. Sets a template as the default template or edit template.',
  },
)

export type TemplateSettings = Static<typeof TemplateSettingsSchema>

export const TemplateSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 30,
        description: 'The ID of the template.',
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        pattern: '^[\\S\\s]*$',
        minLength: 1,
        maxLength: 500,
        description:
          'The template name.<blockquote><strong>Note:</strong> The template name must be unique.</blockquote>',
      }),
    ),
    default_template: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether this template is the default template. A invoicer can have one default template.',
      }),
    ),
    template_info: Type.Optional(TemplateInfoSchema),
    settings: Type.Optional(TemplateSettingsSchema),
    unit_of_measure: Type.Optional(UnitOfMeasureSchema),
    standard_template: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether this template is a invoicer-created custom template. The system generates non-custom templates.',
        readOnly: true,
      }),
    ),
    links: Type.Optional(LinkDescriptionListSchema),
  },
  {
    ref: 'template',
    description: 'The template with invoice details to load with all captured fields.',
  },
)

export type Template = Static<typeof TemplateSchema>

export const TemplateListSchema = Type.Array(TemplateSchema, {
  ref: 'template_list',
  minItems: 0,
  maxItems: 2147483647,
  description:
    'An array of details for each template. If `fields` is `none`, returns only the template name, ID, and default status.',
})

export type TemplateList = Static<typeof TemplateListSchema>

export const TemplatesDefinitionsPhoneDetailListSchema = Type.Array(PhoneDetailSchema, {
  ref: 'templates_definitions-phone_detail_list',
  minItems: 0,
  maxItems: 2147483647,
  description: "An array of phone numbers in the user's PayPal profile.",
})

export type TemplatesDefinitionsPhoneDetailList = Static<
  typeof TemplatesDefinitionsPhoneDetailListSchema
>

export const TemplatesSchema = Type.Object(
  {
    addresses: Type.Optional(AddressPortableListSchema),
    emails: Type.Optional(EmailAddressSchema),
    phones: Type.Optional(TemplatesDefinitionsPhoneDetailListSchema),
    templates: Type.Optional(TemplateListSchema),
    links: Type.Optional(LinkDescriptionListSchema),
  },
  {
    ref: 'templates',
    description:
      "An array of merchant-created templates with associated details that include the emails, addresses, and phone numbers from the user's PayPal profile.",
  },
)

export type Templates = Static<typeof TemplatesSchema>

export const TemplatesCreate400Schema = Type.Object(
  {
    details: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Object({
            issue: Type.Optional(Type.Literal('TEMPLATE_NAME_ALREADY_EXISTS')),
            description: Type.Optional(Type.Literal('Template name already exists.')),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_STRING_LENGTH')),
            description: Type.Optional(
              Type.Literal('Template name length should be between 1 and 500.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_STRING_LENGTH')),
            description: Type.Optional(
              Type.Literal('Currency code length should be 3 characters.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_STRING_LENGTH')),
            description: Type.Optional(
              Type.Literal('the value of a field is either too short or too long.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_STRING_MAX_LENGTH')),
            description: Type.Optional(Type.Literal('Value of the field is too long.')),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_PARAMETER_SYNTAX')),
            description: Type.Optional(
              Type.Literal('the value of a field does not conform to the expected format.'),
            ),
          }),
        ]),
      ),
    ),
  },
  { ref: 'templates.create-400' },
)

export type TemplatesCreate400 = Static<typeof TemplatesCreate400Schema>

export const TemplatesCreate422Schema = Type.Object(
  {
    details: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Object({
            issue: Type.Optional(Type.Literal('CANNOT_CANCEL_DRAFT_INVOICE')),
            description: Type.Optional(Type.Literal('Cannot cancel a draft invoice.')),
          }),
        ]),
      ),
    ),
  },
  { ref: 'templates.create-422' },
)

export type TemplatesCreate422 = Static<typeof TemplatesCreate422Schema>

export const TemplatesDelete403Schema = Type.Object(
  {
    details: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Object({
            issue: Type.Optional(Type.Literal('PERMISSION_DENIED')),
            description: Type.Optional(
              Type.Literal('The requested template is not associated with the requested user.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('CANNOT_DELETE_GLOBAL_TEMPLATE')),
            description: Type.Optional(Type.Literal('Global templates cannot be deleted.')),
          }),
        ]),
      ),
    ),
  },
  { ref: 'templates.delete-403' },
)

export type TemplatesDelete403 = Static<typeof TemplatesDelete403Schema>

export const TemplatesGet403Schema = Type.Object(
  {
    details: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Object({
            issue: Type.Optional(Type.Literal('PERMISSION_DENIED')),
            description: Type.Optional(
              Type.Literal('The requested template is not associated with the requested user.'),
            ),
          }),
        ]),
      ),
    ),
  },
  { ref: 'templates.get-403' },
)

export type TemplatesGet403 = Static<typeof TemplatesGet403Schema>

export const TemplatesUpdate400Schema = Type.Object(
  {
    details: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Object({
            issue: Type.Optional(Type.Literal('TEMPLATE_NAME_ALREADY_EXISTS')),
            description: Type.Optional(Type.Literal('Template name already exists.')),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_STRING_LENGTH')),
            description: Type.Optional(
              Type.Literal('Template name length should be between 1 and 500.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_STRING_LENGTH')),
            description: Type.Optional(
              Type.Literal('Currency code length should be 3 characters.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_STRING_LENGTH')),
            description: Type.Optional(
              Type.Literal('Value of the field is either too short or too long.'),
            ),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_STRING_MAX_LENGTH')),
            description: Type.Optional(Type.Literal('Value of the field is too long.')),
          }),
          Type.Object({
            issue: Type.Optional(Type.Literal('INVALID_PARAMETER_SYNTAX')),
            description: Type.Optional(
              Type.Literal('Value of the field does not conform to the expected format.'),
            ),
          }),
        ]),
      ),
    ),
  },
  { ref: 'templates.update-400' },
)

export type TemplatesUpdate400 = Static<typeof TemplatesUpdate400Schema>

export const PageParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) >= 1,
            () => 'must be >= 1',
          ),
          (value) => Number(value) <= 1000,
          () => 'must be <= 1000',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const PageSizeParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) >= 1,
            () => 'must be >= 1',
          ),
          (value) => Number(value) <= 100,
          () => 'must be <= 100',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const TotalRequiredParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.String({
          pattern:
            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          default: 'false',
        }),
      )
        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
        .Encode((value) => (value ? 'true' : 'false')),
    ),
  ),
)
export const FieldsParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Type.String({
        pattern: '(?i)^(all|none)$',
        minLength: 0,
        maxLength: 2147483647,
        default: 'all',
      }),
    ),
  ),
)
export const InvoiceIdParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ pattern: '^.*$', minLength: 0, maxLength: 2147483647 })),
)
export const TransactionIdParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ pattern: '^.*$', minLength: 0, maxLength: 2147483647 })),
)
export const SendToRecipientParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.String({
          pattern:
            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          default: 'true',
        }),
      )
        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
        .Encode((value) => (value ? 'true' : 'false')),
    ),
  ),
)
export const SendToInvoicerParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.String({
          pattern:
            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          default: 'true',
        }),
      )
        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
        .Encode((value) => (value ? 'true' : 'false')),
    ),
  ),
)
export const TemplateIdParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ pattern: '^.*$', minLength: 0, maxLength: 2147483647 })),
)
export const IdParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ pattern: '^[0-9]+$', minLength: 1, maxLength: 24 })),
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
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorDefaultSchema)) } },
}
