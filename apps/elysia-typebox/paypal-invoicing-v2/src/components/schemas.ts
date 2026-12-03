import { t } from 'elysia'

export const _400Schema = t.Object({
  details: t.Optional(
    t.Array(
      t.Union([
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_INTEGER_MAX_VALUE')),
            description: t.Optional(t.Literal('Value exceeds max value.')),
          },
          { title: 'INVALID_INTEGER_MAX_VALUE' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_INTEGER_MIN_VALUE')),
            description: t.Optional(t.Literal('Value less than minimum value.')),
          },
          { title: 'INVALID_INTEGER_MIN_VALUE' },
        ),
      ]),
    ),
  ),
})

export const _403Schema = t.Object({
  details: t.Optional(
    t.Array(
      t.Object(
        {
          issue: t.Optional(t.Literal('PERMISSION_DENIED')),
          description: t.Optional(
            t.Literal('The requested invoice is not associated with the requested user.'),
          ),
        },
        { title: 'PERMISSION_DENIED' },
      ),
    ),
  ),
})

export const _422Schema = t.Object({
  details: t.Optional(
    t.Array(
      t.Object(
        {
          issue: t.Optional(t.Literal('USER_NOT_FOUND')),
          description: t.Optional(
            t.Literal('User is not associated with paypal based on invoicer email.'),
          ),
        },
        { title: 'USER_NOT_FOUND' },
      ),
    ),
  ),
})

export const AddressDetailsSchema = t.Object(
  {
    street_number: t.Optional(t.String({ maxLength: 100, description: 'The street number.' })),
    street_name: t.Optional(
      t.String({ maxLength: 100, description: 'The street name. Just `Drury` in `Drury Lane`.' }),
    ),
    street_type: t.Optional(
      t.String({
        maxLength: 100,
        description: 'The street type. For example, avenue, boulevard, road, or expressway.',
      }),
    ),
    delivery_service: t.Optional(
      t.String({
        maxLength: 100,
        description: 'The delivery service. Post office box, bag number, or post office name.',
      }),
    ),
    building_name: t.Optional(
      t.String({
        maxLength: 100,
        description:
          'A named locations that represents the premise. Usually a building name or number or collection of buildings with a common name or number. For example, <code>Craven House</code>.',
      }),
    ),
    sub_building: t.Optional(
      t.String({
        maxLength: 100,
        description:
          'The first-order entity below a named building or location that represents the sub-premises. Usually a single building within a collection of buildings with a common name. Can be a flat, story, floor, room, or apartment.',
      }),
    ),
  },
  {
    title: 'Address Details',
    description:
      'The non-portable additional address details that are sometimes needed for compliance, risk, or other scenarios where fine-grain address information might be needed. Not portable with common third party and open source. Redundant with core fields.<br/>For example, `address_portable.address_line_1` is usually a combination of `address_details.street_number`, `street_name`, and `street_type`.',
  },
)

export const CountryCodeSchema = t.String({
  pattern: '^([A-Z]{2}|C2)$',
  minLength: 2,
  maxLength: 2,
  description:
    'The [two-character ISO 3166-1 code](/api/rest/reference/country-codes/) that identifies the country or region.<blockquote><strong>Note:</strong> The country code for Great Britain is <code>GB</code> and not <code>UK</code> as used in the top-level domain names for that country. Use the `C2` country code for China worldwide for comparable uncontrolled price (CUP) method, bank card, and cross-border transactions.</blockquote>',
})

export const AddressPortableSchema = t.Object(
  {
    address_line_1: t.Optional(
      t.String({
        maxLength: 300,
        description:
          'The first line of the address. For example, number or street. For example, `173 Drury Lane`. Required for data entry and compliance and risk checks. Must contain the full address.',
      }),
    ),
    address_line_2: t.Optional(
      t.String({
        maxLength: 300,
        description: 'The second line of the address. For example, suite or apartment number.',
      }),
    ),
    address_line_3: t.Optional(
      t.String({
        maxLength: 100,
        description:
          'The third line of the address, if needed. For example, a street complement for Brazil, direction text, such as `next to Walmart`, or a landmark in an Indian address.',
      }),
    ),
    admin_area_4: t.Optional(
      t.String({
        maxLength: 100,
        description:
          'The neighborhood, ward, or district. Smaller than `admin_area_level_3` or `sub_locality`. Value is:<ul><li>The postal sorting code for Guernsey and many French territories, such as French Guiana.</li><li>The fine-grained administrative levels in China.</li></ul>',
      }),
    ),
    admin_area_3: t.Optional(
      t.String({
        maxLength: 100,
        description:
          'A sub-locality, suburb, neighborhood, or district. Smaller than `admin_area_level_2`. Value is:<ul><li>Brazil. Suburb, bairro, or neighborhood.</li><li>India. Sub-locality or district. Street name information is not always available but a sub-locality or district can be a very small area.</li></ul>',
      }),
    ),
    admin_area_2: t.Optional(
      t.String({
        maxLength: 120,
        description: 'A city, town, or village. Smaller than `admin_area_level_1`.',
      }),
    ),
    admin_area_1: t.Optional(
      t.String({
        maxLength: 300,
        description:
          'The highest level sub-division in a country, which is usually a province, state, or ISO-3166-2 subdivision. Format for postal delivery. For example, `CA` and not `California`. Value, by country, is:<ul><li>UK. A county.</li><li>US. A state.</li><li>Canada. A province.</li><li>Japan. A prefecture.</li><li>Switzerland. A kanton.</li></ul>',
      }),
    ),
    postal_code: t.Optional(
      t.String({
        maxLength: 60,
        description:
          'The postal code, which is the zip code or equivalent. Typically required for countries with a postal code or an equivalent. See [postal code](https://en.wikipedia.org/wiki/Postal_code).',
      }),
    ),
    country_code: CountryCodeSchema,
    address_details: t.Optional(AddressDetailsSchema),
  },
  {
    title: 'Portable Postal Address (Medium-Grained)',
    description:
      'The portable international postal address. Maps to [AddressValidationMetadata](https://github.com/googlei18n/libaddressinput/wiki/AddressValidationMetadata) and HTML 5.1 [Autofilling form controls: the autocomplete attribute](https://www.w3.org/TR/html51/sec-forms.html#autofilling-form-controls-the-autocomplete-attribute).',
  },
)

export const AddressPortableListSchema = t.Array(AddressPortableSchema, {
  minItems: 0,
  maxItems: 2147483647,
  description: "An array of addresses in the user's PayPal profile.",
  readOnly: true,
})

export const PercentageSchema = t.String({
  pattern: '^((-?[0-9]+)|(-?([0-9]+)?[.][0-9]+))$',
  description:
    'The percentage, as a fixed-point, signed decimal number. For example, define a 19.99% interest rate as `19.99`.',
})

export const CurrencyCodeSchema = t.String({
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

export const DiscountSchema = t.Object(
  { percent: t.Optional(PercentageSchema), amount: t.Optional(MoneySchema) },
  {
    title: 'Discount',
    description:
      'The discount as a percent or amount at invoice level. The invoice discount amount is subtracted from the item total.',
  },
)

export const AggregatedDiscountSchema = t.Object(
  { invoice_discount: t.Optional(DiscountSchema), item_discount: t.Optional(MoneySchema) },
  {
    title: 'Aggregated Discount',
    description:
      'The discount. Can be an item- or invoice-level discount, or both. Can be applied as a percent or amount. If you provide both amount and percent, amount takes precedent.',
  },
)

export const AmountRangeSchema = t.Object(
  { lower_amount: MoneySchema, upper_amount: MoneySchema },
  { title: 'Amount Range', description: 'The amount range.' },
)

export const TaxSchema = t.Object(
  {
    name: t.String({
      pattern: '^[\\s\\S]*$',
      minLength: 0,
      maxLength: 100,
      description: 'The name of the tax applied on the invoice items.',
    }),
    percent: PercentageSchema,
    amount: t.ReadonlyOptional(MoneySchema),
    tax_note: t.Optional(
      t.String({
        pattern: '^[\\s\\S]*$',
        minLength: 0,
        maxLength: 40,
        description: 'The tax note used to track the tax related data.',
      }),
    ),
  },
  {
    title: 'Tax',
    description:
      'The tax information. Includes the tax name and tax rate of invoice items. The tax amount is added to the item total.',
  },
)

export const ShippingCostSchema = t.Object(
  { amount: t.Optional(MoneySchema), tax: t.Optional(TaxSchema) },
  {
    title: 'Shipping Cost',
    description: 'The shipping fee for all items. Includes tax on shipping.',
  },
)

export const CustomAmountSchema = t.Object(
  {
    label: t.String({
      pattern: '^[\\S\\s]*$',
      minLength: 0,
      maxLength: 50,
      description: 'The label to the custom amount of the invoice.',
    }),
    amount: t.Optional(MoneySchema),
  },
  {
    title: 'Custom Amount',
    description:
      'The custom amount to apply to an invoice. If you include a label, you must include a custom amount.',
  },
)

export const AmountWithBreakdownSchema = t.Object(
  {
    item_total: t.Optional(MoneySchema),
    discount: t.Optional(AggregatedDiscountSchema),
    tax_total: t.Optional(MoneySchema),
    shipping: t.Optional(ShippingCostSchema),
    custom: t.Optional(CustomAmountSchema),
  },
  {
    title: 'Amount with Breakdown',
    description:
      'The breakdown of the amount. Includes total item amount, total tax amount, custom amount, and shipping and discounts, if any.',
  },
)

export const AmountSummaryDetailSchema = t.Object(
  {
    currency_code: t.Optional(CurrencyCodeSchema),
    value: t.Optional(
      t.String({
        pattern: '^((-?[0-9]+)|(-?([0-9]+)?[.][0-9]+))$',
        minLength: 0,
        maxLength: 32,
        description:
          'The value, which might be:<ul><li>An integer for currencies like `JPY` that are not typically fractional.</li><li>A decimal fraction for currencies like `TND` that are subdivided into thousandths.</li></ul>For the required number of decimal places for a currency code, see [Currency Codes](/docs/integration/direct/rest/currency-codes/).',
      }),
    ),
    breakdown: t.Optional(AmountWithBreakdownSchema),
  },
  {
    title: 'Invoice Amount Summary',
    description: 'The invoice amount summary of item total, discount, tax total, and shipping.',
  },
)

export const BusinessNameSchema = t.Object(
  {
    business_name: t.Optional(
      t.String({ maxLength: 300, description: 'Required. The business name of the party.' }),
    ),
  },
  { title: 'Business Name', description: 'The business name of the party.' },
)

export const NameSchema = t.Object(
  {
    prefix: t.Optional(
      t.String({ maxLength: 140, description: "The prefix, or title, to the party's name." }),
    ),
    given_name: t.Optional(
      t.String({
        maxLength: 140,
        description: "When the party is a person, the party's given, or first, name.",
      }),
    ),
    surname: t.Optional(
      t.String({
        maxLength: 140,
        description:
          "When the party is a person, the party's surname or family name. Also known as the last name. Required when the party is a person. Use also to store multiple surnames including the matronymic, or mother's, surname.",
      }),
    ),
    middle_name: t.Optional(
      t.String({
        maxLength: 140,
        description:
          "When the party is a person, the party's middle name. Use also to store multiple middle names including the patronymic, or father's, middle name.",
      }),
    ),
    suffix: t.Optional(
      t.String({ maxLength: 140, description: "The suffix for the party's name." }),
    ),
    alternate_full_name: t.Optional(
      t.String({
        maxLength: 300,
        description:
          "DEPRECATED. The party's alternate name. Can be a business name, nickname, or any other name that cannot be split into first, last name. Required when the party is a business.",
      }),
    ),
    full_name: t.Optional(
      t.String({
        maxLength: 300,
        description: "When the party is a person, the party's full name.",
      }),
    ),
  },
  { title: 'Name', description: 'The name of the party.' },
)

export const ContactNameAddressSchema = t.Intersect(
  [
    BusinessNameSchema,
    t.Object({ name: t.Optional(NameSchema), address: t.Optional(AddressPortableSchema) }),
  ],
  {
    title: 'Contact Information',
    description: 'The contact information of the user. Includes name and address.',
  },
)

export const RestrictiveEmailAddressSchema = t.String({
  pattern:
    "^(?!\\.)(?:[A-Za-z0-9!#$&'*\\/=?^`{|}~_%+-]|\\.(?!\\.)){1,64}(?<!\\.)@(?:[A-Za-z0-9-]|\\.(?!\\.))+\\.[a-zA-Z]{2,}$",
  minLength: 3,
  maxLength: 254,
  description:
    "The internationalized email address with more restrictive rules. This version restricts the local-part to a dot-atom as defined in https://www.ietf.org/rfc/rfc5322.txt. It does not allow for a quoted-string or an obs-local-part. <ul><li>Allows alphanumeric and RFC-allowed special characters, !#$%&'*+-/=?^_`{|}~</li><li>Ensures that the local part does not start with dot (.), have consecutive dots, or end with dot. Ensures that the domain part does not have consecutive dots.</li><li>Ensures that the local part does not exceed 64 characters.</li></ul><blockquote><strong>Note:</strong> Up to 64 characters are allowed before and 255 characters are allowed after the <code>@</code> sign. However, the generally accepted maximum length for an email address is 254 characters. The pattern verifies that an unquoted <code>@</code> sign exists.</blockquote>",
})

export const PhoneSchema = t.Object(
  {
    country_code: t.String({
      pattern: '^[0-9]{1,3}?$',
      minLength: 1,
      maxLength: 3,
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
      'The phone number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en).',
  },
)

export const PhoneTypeSchema = t.UnionEnum(['FAX', 'HOME', 'MOBILE', 'OTHER', 'PAGER'], {
  title: 'Phone Type',
  description: 'The phone type.',
  default: undefined,
})

export const PhoneDetailSchema = t.Intersect(
  [PhoneSchema, t.Object({ phone_type: t.Optional(PhoneTypeSchema) })],
  { title: 'Phone Detail', description: 'The phone details. Includes the phone number and type.' },
)

export const DefinitionsPhoneDetailListSchema = t.Array(PhoneDetailSchema, {
  description: "The invoice recipient's phone numbers. Extension number is not supported.",
})

export const LanguageSchema = t.String({
  pattern: '^[a-z]{2}(?:-[A-Z][a-z]{3})?(?:-(?:[A-Z]{2}|[0-9]{3}))?$',
  minLength: 2,
  maxLength: 10,
  description:
    'The [language tag](https://tools.ietf.org/html/bcp47#section-2) for the language in which to localize the error-related strings, such as messages, issues, and suggested actions. The tag is made up of the [ISO 639-2 language code](https://www.loc.gov/standards/iso639-2/php/code_list.php), the optional [ISO-15924 script tag](https://www.unicode.org/iso15924/codelists.html), and the [ISO-3166 alpha-2 country code](/api/rest/reference/country-codes/) or [M49 region code](https://unstats.un.org/unsd/methodology/m49/).',
})

export const BillingInfoSchema = t.Intersect(
  [
    ContactNameAddressSchema,
    t.Object({
      email_address: t.Optional(RestrictiveEmailAddressSchema),
      phones: t.Optional(DefinitionsPhoneDetailListSchema),
      additional_info: t.Optional(
        t.String({ maxLength: 40, description: 'Any additional information about the recipient.' }),
      ),
      language: t.Optional(LanguageSchema),
    }),
  ],
  {
    title: 'Billing Information',
    description:
      'The billing information of the invoice recipient. Includes name, address, email, phone, and language.',
  },
)

export const PartialPaymentSchema = t.Object(
  {
    allow_partial_payment: t.Optional(
      t.Boolean({
        description:
          'Indicates whether the invoice allows a partial payment. If `false`, the invoice must be paid in full. If `true`, the invoice allows partial payments.<blockquote><strong>Note:</strong> This feature is not available for users in `India`, `Brazil`, or `Israel`.</blockquote>',
        default: false,
      }),
    ),
    minimum_amount_due: t.Optional(MoneySchema),
  },
  {
    title: 'Partial Payment',
    description:
      'The partial payment details. Includes the minimum amount that the invoicer expects from the payer.',
  },
)

export const TemplateConfigurationSchema = t.Object(
  {
    tax_calculated_after_discount: t.Optional(
      t.Boolean({
        description:
          'Indicates whether the tax is calculated before or after a discount. If `false`, the tax is calculated before a discount. If `true`, the tax is calculated after a discount.',
        default: true,
      }),
    ),
    tax_inclusive: t.Optional(
      t.Boolean({ description: 'Indicates whether the unit price includes tax.', default: false }),
    ),
    allow_tip: t.Optional(
      t.Boolean({
        description:
          'Indicates whether the invoice enables the customer to enter a tip amount during payment. If `true`, the invoice shows a tip amount field so that the customer can enter a tip amount. If `false`, the invoice does not show a tip amount field.<blockquote><strong>Note:</strong> This feature is not available for users in `Hong Kong`, `Taiwan`, `India`, or `Japan`.</blockquote>',
        default: false,
      }),
    ),
    partial_payment: t.Optional(PartialPaymentSchema),
    has_conditional_rule: t.Optional(
      t.Boolean({
        description:
          'Indicates whether conditional pricing rules are applied to the invoice. If `true`, pricing rules (such as discounts or surcharges based on specific conditions) are applied. If `false`, no conditional pricing rules are applied.',
        default: false,
      }),
    ),
  },
  {
    title: 'Template Configuration',
    description:
      'The template configuration details. Includes tax information, tip, and partial payment.',
  },
)

export const ConfigurationSchema = t.Intersect(
  [
    TemplateConfigurationSchema,
    t.Object({
      template_id: t.Optional(
        t.String({
          maxLength: 30,
          description:
            "The template ID. The template determines the layout of the invoice. Includes which fields to show and hide.<blockquote><strong>Note:</strong> This is an optional field. If you wish to customize the invoice layout using a specific template, provide a valid template ID here. You can either use an existing template ID or create a new template via the create template API and then use the newly created template's ID.</blockquote>",
          default: 'PayPal system template',
        }),
      ),
    }),
  ],
  {
    title: 'Configuration',
    description:
      'The invoice configuration details. Includes partial payment, tip, and tax calculated after discount.',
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

export const ConnectionSchema = t.Object(
  {
    platform_name: t.Optional(
      t.String({
        pattern: '^.*$',
        minLength: 1,
        maxLength: 64,
        description:
          'The name of the platform. This property supports Unicode. The pattern is not provided because the value is defined by an external party.',
      }),
    ),
    last_sync_time: t.Optional(DateTimeSchema),
    last_sync_status: t.Optional(
      t.UnionEnum(['IN_PROGRESS', 'SUCCESS', 'FAILED'], {
        description: 'The status of the last sync. This property supports Unicode.',
        default: undefined,
      }),
    ),
  },
  {
    title: 'Connections',
    description: 'This lists last sync status and connection platform name.',
  },
)

export const ConnectionListSchema = t.Array(ConnectionSchema, {
  minItems: 1,
  maxItems: 1000,
  description: 'An array of connection-level details.',
})

export const ConnectionsSchema = t.Object(
  { connections: t.Optional(ConnectionListSchema) },
  {
    title: 'Connections',
    description:
      'This object contains an array of connection details. It is used to load sync status for a user.',
  },
)

export const ConnectionsListSchema = t.Array(ConnectionsSchema, {
  minItems: 1,
  maxItems: 1000,
  description: 'An array of connection-level details.',
})

export const DateNoTimeSchema = t.String({
  pattern: '^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])$',
  minLength: 10,
  maxLength: 10,
  description:
    'The stand-alone date, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). To represent special legal values, such as a date of birth, you should use dates with no associated time or time-zone data. Whenever possible, use the standard `date_time` type. This regular expression does not validate all dates. For example, February 31 is valid and nothing is known about leap years.',
})

export const DateRangeSchema = t.Object(
  { start: DateNoTimeSchema, end: DateNoTimeSchema },
  {
    title: 'Date Range',
    description:
      'The date range. Filters invoices by creation date, invoice date, due date, and payment date.',
  },
)

export const DateTimeRangeSchema = t.Object(
  { start: DateTimeSchema, end: DateTimeSchema },
  {
    title: 'Date and Time Range',
    description:
      'The date and time range. Filters invoices by creation date, invoice date, due date, and payment date.',
  },
)

export const UnitOfMeasureSchema = t.UnionEnum(['QUANTITY', 'HOURS', 'AMOUNT'], {
  description: 'The unit of measure for the invoiced item.',
  default: undefined,
})

export const ItemSchema = t.Object(
  {
    id: t.ReadonlyOptional(
      t.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 22,
        description: 'The ID of the invoice line item.',
        readOnly: true,
      }),
    ),
    name: t.String({
      pattern: '^[\\S\\s]*$',
      minLength: 0,
      maxLength: 200,
      description: 'The item name for the invoice line item.',
    }),
    description: t.Optional(
      t.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 1000,
        description: 'The item description for the invoice line item.',
      }),
    ),
    quantity: t.String({
      pattern: '\\d+(.\\d{1,5})?$',
      minLength: 0,
      maxLength: 14,
      description:
        'The quantity of the item that the invoicer provides to the payer. Value is from `-1000000` to `1000000`. Supports up to five decimal places.',
    }),
    unit_amount: MoneySchema,
    tax: t.Optional(TaxSchema),
    item_date: t.Optional(DateNoTimeSchema),
    discount: t.Optional(DiscountSchema),
    unit_of_measure: t.Optional(UnitOfMeasureSchema),
  },
  {
    title: 'Invoice Item',
    description:
      'An array of invoice line item information. The maximum items for an invoice is `100`.',
  },
)

export const DefinitionsItemListSchema = t.Array(ItemSchema, {
  minItems: 0,
  maxItems: 100,
  description: 'An array of invoice line-item information.',
})

export const RecipientInfoSchema = t.Object(
  {
    billing_info: t.Optional(BillingInfoSchema),
    shipping_info: t.Optional(ContactNameAddressSchema),
  },
  {
    title: 'Recipient Information',
    description:
      'The billing and shipping information. Includes name, email, address, phone, and language.',
  },
)

export const DefinitionsRecipientInfoListSchema = t.Array(RecipientInfoSchema, {
  minItems: 0,
  maxItems: 100,
  description:
    'The billing and shipping information. Includes name, email, address, phone, and language.',
})

export const FileReferenceSchema = t.Object(
  {
    id: t.Optional(
      t.String({ minLength: 1, maxLength: 255, description: 'The ID of the referenced file.' }),
    ),
    reference_url: t.Optional(
      t.String({
        format: 'uri',
        minLength: 1,
        maxLength: 2000,
        description: 'The reference URL for the file.',
      }),
    ),
    content_type: t.Optional(
      t.String({
        description:
          'The [Internet Assigned Numbers Authority (IANA) media type of the file](https://www.iana.org/assignments/media-types/media-types.xhtml).',
      }),
    ),
    create_time: t.Optional(DateTimeSchema),
    size: t.Optional(
      t.String({ pattern: '^[0-9]+$', description: 'The size of the file, in bytes.' }),
    ),
  },
  {
    title: 'File Reference',
    description:
      'The file reference. Can be a file in PayPal MediaServ, PayPal DMS, or other custom store.',
  },
)

export const FileReferenceListSchema = t.Array(FileReferenceSchema, {
  minItems: 0,
  maxItems: 2147483647,
  description: 'An array of PayPal IDs for the files that are attached to an invoice.',
})

export const DetailSchema = t.Object(
  {
    reference: t.Optional(
      t.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 120,
        description: 'The reference data. Includes a Purchase Order (PO) number.',
      }),
    ),
    currency_code: CurrencyCodeSchema,
    note: t.Optional(
      t.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 4000,
        description:
          'A note to the invoice recipient. Also appears on the invoice notification email.',
      }),
    ),
    terms_and_conditions: t.Optional(
      t.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 4000,
        description:
          'The general terms of the invoice. Can include return or cancellation policy and other terms and conditions.',
      }),
    ),
    memo: t.Optional(
      t.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 500,
        description: 'A private bookkeeping memo for the user.',
      }),
    ),
    attachments: t.Optional(FileReferenceListSchema),
  },
  {
    title: 'Invoice_Detail',
    description: 'The details of the invoice like notes, terms and conditions, memo, attachments.',
  },
)

export const EmailAddressSchema = t.String({
  pattern:
    '^(?:[A-Za-z0-9!#$%&\'*+/=?^_`{|}~-]+(?:\\.[A-Za-z0-9!#$%&\'*+/=?^_`{|}~-]+)*|"(?:[\\x01-\\x08\\x0b\\x0c\\x0e-\\x1f\\x21\\x23-\\x5b\\x5d-\\x7f]|\\\\[\\x01-\\x09\\x0b\\x0c\\x0e-\\x7f])*")@(?:(?:[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?\\.)+[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?|\\[(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?|[A-Za-z0-9-]*[A-Za-z0-9]:(?:[\\x01-\\x08\\x0b\\x0c\\x0e-\\x1f\\x21-\\x5a\\x53-\\x7f]|\\\\[\\x01-\\x09\\x0b\\x0c\\x0e-\\x7f])+)\\])$',
  minLength: 3,
  maxLength: 254,
  description:
    'The internationalized email address.<blockquote><strong>Note:</strong> Up to 64 characters are allowed before and 255 characters are allowed after the <code>@</code> sign. However, the generally accepted maximum length for an email address is 254 characters. The pattern verifies that an unquoted <code>@</code> sign exists.</blockquote>',
})

export const EmailAddressListSchema = t.Array(EmailAddressSchema, {
  minItems: 0,
  maxItems: 100,
  description:
    'An array of one or more CC: emails to which notifications are sent. If you omit this parameter, a notification is sent to all CC: email addresses that are part of the invoice.<blockquote><strong>Note:</strong> Valid values are email addresses in the `additional_recipients` value associated with the invoice.</blockquote>',
})

export const ErrorLocationSchema = t.UnionEnum(['body', 'path', 'query'], {
  description:
    'The location of the field that caused the error. Value is `body`, `path`, or `query`.',
  default: 'body',
})

export const ErrorDetailsSchema = t.Object(
  {
    field: t.Optional(
      t.String({
        description:
          "The field that caused the error. If this field is in the body, set this value to the field's JSON pointer value. Required for client-side errors.",
      }),
    ),
    value: t.Optional(t.String({ description: 'The value of the field that caused the error.' })),
    location: t.Optional(ErrorLocationSchema),
    issue: t.String({ description: 'The unique, fine-grained application-level error code.' }),
    description: t.Optional(
      t.String({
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

export const ErrorLinkDescriptionSchema = t.Object(
  {
    href: t.String({
      pattern: '^.*$',
      minLength: 0,
      maxLength: 20000,
      description:
        'The complete target URL. To make the related call, combine the method with this [URI Template-formatted](https://tools.ietf.org/html/rfc6570) link. For pre-processing, include the `$`, `(`, and `)` characters. The `href` is the key HATEOAS component that links a completed call with a subsequent call.',
    }),
    rel: t.String({
      pattern: '^.*$',
      minLength: 0,
      maxLength: 100,
      description:
        'The [link relation type](https://tools.ietf.org/html/rfc5988#section-4), which serves as an ID for a link that unambiguously describes the semantics of the link. See [Link Relations](https://www.iana.org/assignments/link-relations/link-relations.xhtml).',
    }),
    method: t.Optional(
      t.UnionEnum(['GET', 'POST', 'PUT', 'DELETE', 'PATCH'], {
        description: 'The HTTP method required to make the related call.',
        default: undefined,
      }),
    ),
  },
  {
    title: 'Link Description',
    description:
      'The request-related [HATEOAS link](/api/rest/responses/#hateoas-links) information.',
  },
)

export const Error400Schema = t.Object(
  {
    name: t.Optional(t.Literal('INVALID_REQUEST')),
    message: t.Optional(
      t.Literal('Request is not well-formed, syntactically incorrect, or violates schema.'),
    ),
    details: t.Optional(t.Array(ErrorDetailsSchema)),
    debug_id: t.Optional(
      t.String({ description: 'The PayPal internal ID. Used for correlation purposes.' }),
    ),
    links: t.Optional(
      t.Array(ErrorLinkDescriptionSchema, {
        minItems: 0,
        maxItems: 10000,
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
    ),
  },
  {
    title: 'Bad Request Error',
    description: 'Request is not well-formed, syntactically incorrect, or violates schema.',
  },
)

export const Error401Schema = t.Object(
  {
    name: t.Optional(t.Literal('AUTHENTICATION_FAILURE')),
    message: t.Optional(
      t.Literal(
        'Authentication failed due to missing authorization header, or invalid authentication credentials.',
      ),
    ),
    details: t.Optional(t.Array(ErrorDetailsSchema)),
    debug_id: t.Optional(
      t.String({ description: 'The PayPal internal ID. Used for correlation purposes.' }),
    ),
    links: t.Optional(
      t.Array(ErrorLinkDescriptionSchema, {
        minItems: 0,
        maxItems: 10000,
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
    ),
  },
  {
    title: 'Unauthorized Error',
    description:
      'Authentication failed due to missing Authorization header, or invalid authentication credentials.',
  },
)

export const Error403Schema = t.Object(
  {
    name: t.Optional(t.Literal('NOT_AUTHORIZED')),
    message: t.Optional(t.Literal('Authorization failed due to insufficient permissions.')),
    details: t.Optional(t.Array(ErrorDetailsSchema)),
    debug_id: t.Optional(
      t.String({ description: 'The PayPal internal ID. Used for correlation purposes.' }),
    ),
    links: t.Optional(
      t.Array(ErrorLinkDescriptionSchema, {
        minItems: 0,
        maxItems: 10000,
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
    ),
  },
  {
    title: 'Not Authorized Error',
    description:
      'The client is not authorized to access this resource, although it may have valid credentials. ',
  },
)

export const Error404Schema = t.Object(
  {
    name: t.Optional(t.Literal('RESOURCE_NOT_FOUND')),
    message: t.Optional(t.Literal('The specified resource does not exist.')),
    details: t.Optional(t.Array(ErrorDetailsSchema)),
    debug_id: t.Optional(
      t.String({ description: 'The PayPal internal ID. Used for correlation purposes.' }),
    ),
    links: t.Optional(
      t.Array(ErrorLinkDescriptionSchema, {
        minItems: 0,
        maxItems: 10000,
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
    ),
  },
  {
    title: 'Not found Error',
    description:
      'The server has not found anything matching the request URI. This either means that the URI is incorrect or the resource is not available.',
  },
)

export const Error409Schema = t.Object(
  {
    name: t.Optional(t.Literal('RESOURCE_CONFLICT')),
    message: t.Optional(
      t.Literal('The server has detected a conflict while processing this request.'),
    ),
    details: t.Optional(t.Array(ErrorDetailsSchema)),
    debug_id: t.Optional(
      t.String({ description: 'The PayPal internal ID. Used for correlation purposes.' }),
    ),
    links: t.Optional(
      t.Array(ErrorLinkDescriptionSchema, {
        minItems: 0,
        maxItems: 10000,
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
    ),
  },
  {
    title: 'Resource Conflict Error',
    description: 'The server has detected a conflict while processing this request.',
  },
)

export const Error415Schema = t.Object(
  {
    name: t.Optional(t.Literal('UNSUPPORTED_MEDIA_TYPE')),
    message: t.Optional(t.Literal("The server does not support the request payload's media type.")),
    details: t.Optional(t.Array(ErrorDetailsSchema)),
    debug_id: t.Optional(
      t.String({ description: 'The PayPal internal ID. Used for correlation purposes.' }),
    ),
    links: t.Optional(
      t.Array(ErrorLinkDescriptionSchema, {
        minItems: 0,
        maxItems: 10000,
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
    ),
  },
  {
    title: 'Unsupported Media Type Error',
    description: "The server does not support the request payload's media type.",
  },
)

export const Error422Schema = t.Object(
  {
    name: t.Optional(t.Literal('UNPROCESSABLE_ENTITY')),
    message: t.Optional(
      t.Literal(
        'The requested action could not be performed, semantically incorrect, or failed business validation.',
      ),
    ),
    details: t.Optional(t.Array(ErrorDetailsSchema)),
    debug_id: t.Optional(
      t.String({ description: 'The PayPal internal ID. Used for correlation purposes.' }),
    ),
    links: t.Optional(
      t.Array(ErrorLinkDescriptionSchema, {
        minItems: 0,
        maxItems: 10000,
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
    ),
  },
  {
    title: 'Unprocessable Entity Error',
    description:
      'The requested action cannot be performed and may require interaction with APIs or processes outside of the current request. This is distinct from a 500 response in that there are no systemic problems limiting the API from performing the request.',
  },
)

export const Error500Schema = t.Object(
  {
    name: t.Optional(t.Literal('INTERNAL_SERVER_ERROR')),
    message: t.Optional(t.Literal('An internal server error occurred.')),
    debug_id: t.Optional(
      t.String({ description: 'The PayPal internal ID. Used for correlation purposes.' }),
    ),
    links: t.Optional(
      t.Array(ErrorLinkDescriptionSchema, {
        minItems: 0,
        maxItems: 10000,
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
    ),
  },
  {
    example: {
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
    title: 'Internal Server Error',
    description:
      'This is either a system or application error, and generally indicates that although the client appeared to provide a correct request, something unexpected has gone wrong on the server.',
  },
)

export const Error503Schema = t.Object(
  {
    name: t.Optional(t.Literal('SERVICE_UNAVAILABLE')),
    message: t.Optional(t.Literal('Service Unavailable.')),
    debug_id: t.Optional(
      t.String({ description: 'The PayPal internal ID. Used for correlation purposes.' }),
    ),
    links: t.Optional(
      t.Array(ErrorLinkDescriptionSchema, {
        minItems: 0,
        maxItems: 10000,
        description:
          'An array of request-related [HATEOAS links](https://en.wikipedia.org/wiki/HATEOAS).',
      }),
    ),
  },
  {
    example: {
      name: 'SERVICE_UNAVAILABLE',
      message: 'Service Unavailable.',
      debug_id: '90957fca61718',
      information_link:
        'https://developer.paypal.com/docs/api/orders/v2/#error-SERVICE_UNAVAILABLE',
    },
    title: 'Service Unavailable Error',
    description:
      'The server is temporarily unable to handle the request, for example, because of planned maintenance or downtime.',
  },
)

export const ErrorDefaultSchema = t.Union(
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
  { description: 'The default error response.' },
)

export const FetchtypeSchema = t.Object(
  {
    fetch_id: t.Optional(
      t.Boolean({ description: 'Optional to decide the number or ID.', default: 'false' }),
    ),
  },
  { title: 'Fetch Type', description: 'Is the fetch type invoice number or id.' },
)

export const FieldsSchema = t.String({
  pattern: '^[\\S\\s]*$',
  minLength: 0,
  maxLength: 2147483647,
  description: 'The name of the field.',
})

export const FieldsListSchema = t.Array(FieldsSchema, {
  minItems: 0,
  maxItems: 5,
  description:
    'A CSV file of fields to return for the user, if available. Because the invoice object can be very large, field filtering is required. Valid collection fields are <code>items</code>, <code>payments</code>, <code>refunds</code>, <code>additional_recipients_info</code>, and <code>attachments</code>.',
})

export const InvoiceStatusSchema = t.UnionEnum(
  [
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
  ],
  { title: 'Invoice Status', description: 'The status of the invoice.', default: undefined },
)

export const PaymentTermTypeSchema = t.UnionEnum(
  [
    'DUE_ON_RECEIPT',
    'DUE_ON_DATE_SPECIFIED',
    'NET_10',
    'NET_15',
    'NET_30',
    'NET_45',
    'NET_60',
    'NET_90',
    'NO_DUE_DATE',
  ],
  {
    title: 'Payment Term Type',
    description:
      'The payment term. Payment can be due upon receipt, a specified date, or in a set number of days.',
    default: undefined,
  },
)

export const PaymentTermSchema = t.Object(
  { term_type: t.Optional(PaymentTermTypeSchema) },
  {
    title: 'Payment Term',
    description:
      'The payment term of the invoice. Payment can be due upon receipt, a specified date, or in a set number of days.',
  },
)

export const InvoicePaymentTermSchema = t.Intersect(
  [PaymentTermSchema, t.Object({ due_date: t.Optional(DateNoTimeSchema) })],
  {
    title: 'Invoice Payment Term',
    description:
      'The payment term of the invoice. Payment can be due upon receipt, a specified date, or in a set number of days.',
  },
)

export const TemplateMetadataSchema = t.Object(
  {
    create_time: t.ReadonlyOptional(DateTimeSchema),
    created_by: t.ReadonlyOptional(
      t.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 2147483647,
        description: 'The email address of the account that created the resource.',
        readOnly: true,
      }),
    ),
    last_update_time: t.ReadonlyOptional(DateTimeSchema),
    last_updated_by: t.ReadonlyOptional(
      t.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 2147483647,
        description: 'The email address of the account that last edited the resource.',
        readOnly: true,
      }),
    ),
  },
  {
    title: 'Template Metadata',
    description: 'The audit metadata. Captures all template actions on create and update.',
  },
)

export const InvoiceCreationFlowSchema = t.UnionEnum(
  ['MULTIPLE_RECIPIENTS_GROUP', 'BATCH', 'REGULAR_SINGLE'],
  {
    title: 'Invoice Creation Flow',
    description:
      'The frequency at which the invoice is sent:<ul><li>Multiple recipient. Sent to multiple recipients.</li><li>Batch. Sent in a batch.</li><li>Regular single. Sent one time to a single recipient.</li></ul>',
    default: undefined,
  },
)

export const MetadataSchema = t.Intersect(
  [
    TemplateMetadataSchema,
    t.Object({
      cancel_time: t.ReadonlyOptional(DateTimeSchema),
      cancelled_by: t.ReadonlyOptional(
        t.String({ description: 'The actor who canceled the resource.', readOnly: true }),
      ),
      first_sent_time: t.ReadonlyOptional(DateTimeSchema),
      last_sent_time: t.ReadonlyOptional(DateTimeSchema),
      last_sent_by: t.ReadonlyOptional(
        t.String({
          description: 'The email address of the account that last sent the resource.',
          readOnly: true,
        }),
      ),
      created_by_flow: t.ReadonlyOptional(InvoiceCreationFlowSchema),
      recipient_view_url: t.ReadonlyOptional(
        t.String({
          format: 'uri',
          description: 'The URL for the invoice payer view hosted on paypal.com.',
          readOnly: true,
        }),
      ),
      invoicer_view_url: t.ReadonlyOptional(
        t.String({
          format: 'uri',
          description: 'The URL for the invoice merchant view hosted on paypal.com.',
          readOnly: true,
        }),
      ),
    }),
  ],
  {
    title: 'Metadata',
    description:
      'The audit metadata. Captures all invoicing actions on create, send, update, and cancel.',
  },
)

export const InvoiceDetailSchema = t.Intersect(
  [
    DetailSchema,
    t.Object({
      invoice_number: t.Optional(
        t.String({
          maxLength: 25,
          description:
            'The invoice number. Default is the number that is auto-incremented number from the last number.',
        }),
      ),
      invoice_date: t.Optional(DateNoTimeSchema),
      payment_term: t.Optional(InvoicePaymentTermSchema),
      metadata: t.ReadonlyOptional(MetadataSchema),
    }),
  ],
  {
    title: 'Invoice Detail',
    description:
      'The details of the invoice. Includes invoice number, date, payment terms, and audit metadata.',
  },
)

export const PhoneDetailListSchema = t.Array(PhoneDetailSchema, {
  description:
    "An array of invoicer's phone numbers. The invoicer can choose to hide the phone number on the invoice.",
})

export const InvoicerInfoSchema = t.Intersect(
  [
    ContactNameAddressSchema,
    t.Object({
      email_address: t.Optional(RestrictiveEmailAddressSchema),
      phones: t.Optional(PhoneDetailListSchema),
      website: t.Optional(
        t.String({ format: 'uri', maxLength: 2048, description: "The invoicer's website." }),
      ),
      tax_id: t.Optional(t.String({ maxLength: 100, description: "The invoicer's tax ID." })),
      additional_notes: t.Optional(
        t.String({
          maxLength: 400,
          description: 'Any additional information. Includes business hours.',
        }),
      ),
      logo_url: t.Optional(
        t.String({
          format: 'uri',
          maxLength: 2000,
          description:
            'The full URL to an external logo image. The logo image must not be larger than 250 pixels wide by 90 pixels high.',
        }),
      ),
    }),
  ],
  {
    title: 'Invoicer Information',
    description: 'The invoicer business information that appears on the invoice.',
  },
)

export const RecipientInfoListSchema = t.Array(RecipientInfoSchema, {
  minItems: 0,
  maxItems: 100,
  description:
    'The billing and shipping information. Includes name, email, address, phone and language.',
})

export const ItemListSchema = t.Array(ItemSchema, {
  minItems: 0,
  maxItems: 100,
  description: 'An array of invoice line item information.',
})

export const PaymentTypeSchema = t.UnionEnum(['PAYPAL', 'EXTERNAL'], {
  title: 'Payment Type',
  description: 'The payment type. Can be PayPal or an external payment. Includes cash or a check.',
  default: undefined,
})

export const PaymentMethodSchema = t.UnionEnum(
  [
    'BANK_TRANSFER',
    'CASH',
    'CHECK',
    'CREDIT_CARD',
    'DEBIT_CARD',
    'PAYPAL',
    'WIRE_TRANSFER',
    'OTHER',
  ],
  {
    title: 'Payment Method',
    description: 'The payment mode or method through which the invoicer can accept the payments.',
    default: undefined,
  },
)

export const PaymentDetailSchema = t.Object(
  {
    type: t.ReadonlyOptional(PaymentTypeSchema),
    payment_id: t.Optional(
      t.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 22,
        description:
          'The ID for a PayPal payment transaction. Required for the `PAYPAL` payment type.',
      }),
    ),
    payment_date: t.Optional(DateNoTimeSchema),
    method: PaymentMethodSchema,
    note: t.Optional(
      t.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 2000,
        description: 'A note associated with an external cash or check payment.',
      }),
    ),
    amount: t.Optional(MoneySchema),
    shipping_info: t.Optional(ContactNameAddressSchema),
  },
  {
    title: 'Payment Detail',
    description:
      'The payment details of the invoice. Includes payment type, method, date, discount, and transaction type.',
  },
)

export const PaymentDetailListSchema = t.Array(PaymentDetailSchema, {
  minItems: 0,
  maxItems: 100,
  description:
    'An array of payment details for the invoice. The payment details of the invoice like payment type, method, date, discount and transaction type.',
  readOnly: true,
})

export const PaymentsSchema = t.Object(
  {
    paid_amount: t.ReadonlyOptional(MoneySchema),
    transactions: t.Optional(PaymentDetailListSchema),
  },
  { title: 'Payments', description: 'An array of payments registered against the invoice.' },
)

export const RefundDetailSchema = t.Object(
  {
    type: t.ReadonlyOptional(PaymentTypeSchema),
    refund_id: t.ReadonlyOptional(
      t.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 22,
        description:
          'The ID for a PayPal payment transaction. Required for the `PAYPAL` payment type.',
        readOnly: true,
      }),
    ),
    refund_date: t.Optional(DateNoTimeSchema),
    amount: t.Optional(MoneySchema),
    method: PaymentMethodSchema,
  },
  {
    title: 'Refund Detail',
    description:
      'The refund details of the invoice. Includes the refund type, date, amount, and method.',
  },
)

export const RefundDetailListSchema = t.Array(RefundDetailSchema, {
  minItems: 0,
  maxItems: 100,
  description:
    'An array of refund details for the invoice. Includes the refund type, date, amount, and method.',
  readOnly: true,
})

export const RefundsSchema = t.Object(
  {
    refund_amount: t.ReadonlyOptional(MoneySchema),
    transactions: t.Optional(RefundDetailListSchema),
  },
  {
    title: 'Refunds',
    description:
      'The invoicing refund details. Includes the refund type, date, amount, and method.',
  },
)

export const LinkDescriptionSchema = t.Object(
  {
    href: t.String({
      description:
        'The complete target URL. To make the related call, combine the method with this [URI Template-formatted](https://tools.ietf.org/html/rfc6570) link. For pre-processing, include the `$`, `(`, and `)` characters. The `href` is the key HATEOAS component that links a completed call with a subsequent call.',
    }),
    rel: t.String({
      description:
        'The [link relation type](https://tools.ietf.org/html/rfc5988#section-4), which serves as an ID for a link that unambiguously describes the semantics of the link. See [Link Relations](https://www.iana.org/assignments/link-relations/link-relations.xhtml).',
    }),
    method: t.Optional(
      t.UnionEnum(['GET', 'POST', 'PUT', 'DELETE', 'HEAD', 'CONNECT', 'OPTIONS', 'PATCH'], {
        description: 'The HTTP method required to make the related call.',
        default: undefined,
      }),
    ),
  },
  {
    title: 'Link Description',
    description:
      'The request-related [HATEOAS link](/api/rest/responses/#hateoas-links) information.',
  },
)

export const LinkDescriptionListSchema = t.Array(LinkDescriptionSchema, {
  minItems: 0,
  maxItems: 2147483647,
  description:
    'An array of request-related [HATEOAS links](/docs/api/reference/api-responses/#hateoas-links).',
  readOnly: true,
})

export const InvoiceSchema = t.Object(
  {
    id: t.ReadonlyOptional(
      t.String({
        pattern: '^[\\s\\S]*$',
        minLength: 0,
        maxLength: 30,
        description: 'The ID of the invoice.',
        readOnly: true,
      }),
    ),
    parent_id: t.ReadonlyOptional(
      t.String({
        pattern: '^[\\s\\S]*$',
        minLength: 0,
        maxLength: 30,
        description:
          'The parent ID to an invoice that defines the group invoice to which the invoice is related.',
        readOnly: true,
      }),
    ),
    status: t.ReadonlyOptional(InvoiceStatusSchema),
    detail: InvoiceDetailSchema,
    invoicer: t.Optional(InvoicerInfoSchema),
    primary_recipients: t.Optional(RecipientInfoListSchema),
    additional_recipients: t.Optional(EmailAddressListSchema),
    items: t.Optional(ItemListSchema),
    configuration: t.Optional(ConfigurationSchema),
    amount: t.Optional(AmountSummaryDetailSchema),
    due_amount: t.ReadonlyOptional(MoneySchema),
    gratuity: t.ReadonlyOptional(MoneySchema),
    payments: t.Optional(PaymentsSchema),
    refunds: t.Optional(RefundsSchema),
    links: t.Optional(LinkDescriptionListSchema),
  },
  {
    title: 'Invoice',
    description:
      'The invoice details which includes all information of the invoice like items, billing information.',
  },
)

export const InvoiceConnectionDetailsSchema = t.Object(
  {
    id: t.Optional(
      t.String({
        pattern: '^[A-Za-z0-9\\-]+$',
        minLength: 1,
        maxLength: 64,
        description: 'The ID of the invoice. This property supports Unicode.',
      }),
    ),
    connection_status: t.Optional(ConnectionsListSchema),
  },
  {
    title: 'Invoice Connection Details',
    description: 'Returns invoice connection status with timestamp per invoice.',
  },
)

export const InvoiceListSchema = t.Array(InvoiceSchema, {
  minItems: 0,
  maxItems: 100,
  description: 'The list of invoices that match the search criteria.',
  readOnly: true,
})

export const InvoiceNumberSchema = t.Object(
  {
    invoice_number: t.ReadonlyOptional(
      t.String({
        pattern: '^[\\S\\s]*$',
        minLength: 1,
        maxLength: 25,
        description:
          'The invoice number. If you omit this value, the default is the auto-incremented number from the last number.',
        readOnly: true,
      }),
    ),
    invoice_id: t.ReadonlyOptional(
      t.String({
        pattern: '^(INV2-)[A-Z0-9\\-]{19}$',
        minLength: 1,
        maxLength: 24,
        description: 'Resource Id.',
        readOnly: true,
      }),
    ),
  },
  { title: 'Invoice Number', description: 'The invoice number.' },
)

export const InvoiceStatusListSchema = t.Array(InvoiceStatusSchema, {
  minItems: 0,
  maxItems: 5,
  description: 'An array of status values.',
})

export const InvoicesSchema = t.Object(
  {
    total_pages: t.ReadonlyOptional(
      t.Integer({
        minimum: 0,
        maximum: 2147483647,
        description:
          'The total number of pages that are available for the search criteria. <blockquote><strong>Note:</strong> Clients MUST NOT assume that the value of total_pages is constant. The value MAY change from one request to the next</blockquote>',
        readOnly: true,
      }),
    ),
    total_items: t.ReadonlyOptional(
      t.Integer({
        minimum: 0,
        maximum: 2147483647,
        description:
          'The total number of invoices that match the search criteria.<blockquote><strong>Note:</strong> Clients MUST NOT assume that the value of <code>total_items</code> is constant. The value MAY change from one request to the next.</blockquote>',
        readOnly: true,
      }),
    ),
    items: t.Optional(InvoiceListSchema),
    links: t.Optional(LinkDescriptionListSchema),
  },
  {
    title: 'Invoices',
    description:
      'An array of merchant invoices. Includes the total invoices count and [HATEOAS links](/docs/api/reference/api-responses/#hateoas-links) for navigation.',
  },
)

export const InvoicesCancel400Schema = t.Object({
  details: t.Optional(
    t.Array(
      t.Union([
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_STRING_MAX_LENGTH')),
            description: t.Optional(
              t.Literal('Field value exceeded the maximum allowed number of characters.'),
            ),
          },
          { title: 'INVALID_STRING_MAX_LENGTH' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_ARRAY_MAX_ITEMS')),
            description: t.Optional(
              t.Literal('Only maximum of 100 email address is supported in additional recipients.'),
            ),
          },
          { title: 'INVALID_ARRAY_MAX_ITEMS' },
        ),
      ]),
    ),
  ),
})

export const InvoicesCancel422Schema = t.Object({
  details: t.Optional(
    t.Array(
      t.Union([
        t.Object(
          {
            issue: t.Optional(t.Literal('CANNOT_CANCEL_DRAFT_INVOICE')),
            description: t.Optional(t.Literal('Draft invoice cannot be canceled.')),
          },
          { title: 'CANNOT_CANCEL_DRAFT_INVOICE' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('CANNOT_CANCEL_PAID_INVOICE')),
            description: t.Optional(t.Literal('Cannot cancel a paid or partially paid invoice.')),
          },
          { title: 'CANNOT_CANCEL_PAID_INVOICE' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('CANNOT_CANCEL_REFUNDED_INVOICE')),
            description: t.Optional(
              t.Literal('Cannot cancel a refunded or partially refunded invoice.'),
            ),
          },
          { title: 'CANNOT_CANCEL_REFUNDED_INVOICE' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('CANNOT_CANCEL_SCHEDULED_INVOICE')),
            description: t.Optional(t.Literal('Cannot cancel a scheduled invoice.')),
          },
          { title: 'CANNOT_CANCEL_SCHEDULED_INVOICE' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVOICE_CANCELED_ALREADY')),
            description: t.Optional(t.Literal('Invoice is already cancelled.')),
          },
          { title: 'INVOICE_CANCELED_ALREADY' },
        ),
      ]),
    ),
  ),
})

export const InvoicesCreate400Schema = t.Object({
  details: t.Optional(
    t.Array(
      t.Union([
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_STRING_MAX_LENGTH')),
            description: t.Optional(
              t.Literal('Address line2 length should be less than 300 characters.'),
            ),
          },
          { title: 'INVALID_STRING_MAX_LENGTH' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_STRING_LENGTH')),
            description: t.Optional(
              t.Literal('National Number length should be between 1 and 14.'),
            ),
          },
          { title: 'INVALID_STRING_LENGTH' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_STRING_MAX_LENGTH')),
            description: t.Optional(
              t.Literal('Address line1 length should be less than 300 characters.'),
            ),
          },
          { title: 'INVALID_STRING_MAX_LENGTH' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_PARAMETER_SYNTAX')),
            description: t.Optional(t.Literal('Country code is invalid.')),
          },
          { title: 'INVALID_PARAMETER_SYNTAX' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_STRING_MAX_LENGTH')),
            description: t.Optional(
              t.Literal('Custom label length should be less than 50 characters.'),
            ),
          },
          { title: 'INVALID_STRING_MAX_LENGTH' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_STRING_MAX_LENGTH')),
            description: t.Optional(
              t.Literal('Given name length should be less than 140 characters.'),
            ),
          },
          { title: 'INVALID_STRING_MAX_LENGTH' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_STRING_LENGTH')),
            description: t.Optional(t.Literal('Language is invalid.')),
          },
          { title: 'INVALID_STRING_LENGTH' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_STRING_MAX_LENGTH')),
            description: t.Optional(
              t.Literal('Admin area1 length should be less than 300 characters.'),
            ),
          },
          { title: 'INVALID_STRING_MAX_LENGTH' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_STRING_LENGTH')),
            description: t.Optional(t.Literal('Item quantity length should be 1 and 14.')),
          },
          { title: 'INVALID_STRING_LENGTH' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_STRING_MAX_LENGTH')),
            description: t.Optional(
              t.Literal('Surname length should be less than 140 characters.'),
            ),
          },
          { title: 'INVALID_STRING_MAX_LENGTH' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_STRING_LENGTH')),
            description: t.Optional(
              t.Literal('Attachment reference url length should be between 1 and 2000.'),
            ),
          },
          { title: 'INVALID_STRING_LENGTH' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_STRING_LENGTH')),
            description: t.Optional(t.Literal('Country code length should be 2 characters.')),
          },
          { title: 'INVALID_STRING_LENGTH' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_STRING_LENGTH')),
            description: t.Optional(t.Literal('Currency code length should be 3 characters.')),
          },
          { title: 'INVALID_STRING_LENGTH' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_STRING_MAX_LENGTH')),
            description: t.Optional(
              t.Literal('Business name length should be less than 300 characters.'),
            ),
          },
          { title: 'INVALID_STRING_MAX_LENGTH' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_STRING_MAX_LENGTH')),
            description: t.Optional(
              t.Literal('Minimum due amount length should be less than 32 characters.'),
            ),
          },
          { title: 'INVALID_STRING_MAX_LENGTH' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_STRING_LENGTH')),
            description: t.Optional(t.Literal('Attachment id length should be between 1 and 255.')),
          },
          { title: 'INVALID_STRING_LENGTH' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_STRING_MAX_LENGTH')),
            description: t.Optional(
              t.Literal('Admin area2 length should be less than 300 characters.'),
            ),
          },
          { title: 'INVALID_STRING_MAX_LENGTH' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_STRING_MAX_LENGTH')),
            description: t.Optional(t.Literal('Tax name length should be less than 100.')),
          },
          { title: 'INVALID_STRING_MAX_LENGTH' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_STRING_MAX_LENGTH')),
            description: t.Optional(
              t.Literal('Website url length should be less than 2048 characters.'),
            ),
          },
          { title: 'INVALID_STRING_MAX_LENGTH' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_STRING_MAX_LENGTH')),
            description: t.Optional(
              t.Literal('Postal code length should be less than 60 characters.'),
            ),
          },
          { title: 'INVALID_STRING_MAX_LENGTH' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_PARAMETER_SYNTAX')),
            description: t.Optional(t.Literal('National Number is not valid.')),
          },
          { title: 'INVALID_PARAMETER_SYNTAX' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_STRING_MAX_LENGTH')),
            description: t.Optional(t.Literal('Memo length should be less than 4000 characters.')),
          },
          { title: 'INVALID_STRING_MAX_LENGTH' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_STRING_MAX_LENGTH')),
            description: t.Optional(
              t.Literal('Item name length should be less than 200 characters.'),
            ),
          },
          { title: 'INVALID_STRING_MAX_LENGTH' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_STRING_LENGTH')),
            description: t.Optional(t.Literal('country code length should be between 1 and 3.')),
          },
          { title: 'INVALID_STRING_LENGTH' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_STRING_MAX_LENGTH')),
            description: t.Optional(
              t.Literal('Template Id length should be less than 22 characters.'),
            ),
          },
          { title: 'INVALID_STRING_MAX_LENGTH' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_STRING_MAX_LENGTH')),
            description: t.Optional(
              t.Literal('Logo url length should be less than 4000 characters.'),
            ),
          },
          { title: 'INVALID_STRING_MAX_LENGTH' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_STRING_MAX_LENGTH')),
            description: t.Optional(
              t.Literal('Invoice note length should be less than 4000 characters.'),
            ),
          },
          { title: 'INVALID_STRING_MAX_LENGTH' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_STRING_MAX_LENGTH')),
            description: t.Optional(
              t.Literal('Reference field length should be less than 120 characters.'),
            ),
          },
          { title: 'INVALID_STRING_MAX_LENGTH' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_PARAMETER_SYNTAX')),
            description: t.Optional(t.Literal('Due date is invalid.')),
          },
          { title: 'INVALID_PARAMETER_SYNTAX' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_STRING_MAX_LENGTH')),
            description: t.Optional(
              t.Literal('Terms and Conditions length should be less than 4000 characters.'),
            ),
          },
          { title: 'INVALID_STRING_MAX_LENGTH' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_STRING_LENGTH')),
            description: t.Optional(t.Literal('Email address length should be between 3 and 254.')),
          },
          { title: 'INVALID_STRING_LENGTH' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_STRING_MAX_LENGTH')),
            description: t.Optional(t.Literal('Additional data length should be less than 4000.')),
          },
          { title: 'INVALID_STRING_MAX_LENGTH' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_STRING_MAX_LENGTH')),
            description: t.Optional(
              t.Literal('Additional information value length should be less than 40 characters.'),
            ),
          },
          { title: 'INVALID_STRING_MAX_LENGTH' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_STRING_MAX_LENGTH')),
            description: t.Optional(t.Literal('Tax id length should be less than 100 characters.')),
          },
          { title: 'INVALID_STRING_MAX_LENGTH' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_PARAMETER_SYNTAX')),
            description: t.Optional(t.Literal('Invoice date is invalid.')),
          },
          { title: 'INVALID_PARAMETER_SYNTAX' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_STRING_LENGTH')),
            description: t.Optional(t.Literal('Invoice date is invalid.')),
          },
          { title: 'INVALID_STRING_LENGTH' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_STRING_MAX_LENGTH')),
            description: t.Optional(
              t.Literal('Invoice number length should be less than 25 characters.'),
            ),
          },
          { title: 'INVALID_STRING_MAX_LENGTH' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_PARAMETER_SYNTAX')),
            description: t.Optional(t.Literal('Item Date is invalid.')),
          },
          { title: 'INVALID_PARAMETER_SYNTAX' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_STRING_MAX_LENGTH')),
            description: t.Optional(
              t.Literal('Item description length should be less than 1000 characters.'),
            ),
          },
          { title: 'INVALID_STRING_MAX_LENGTH' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_STRING_MAX_LENGTH')),
            description: t.Optional(
              t.Literal('Shipping Tax name length should be less than 100 characters.'),
            ),
          },
          { title: 'INVALID_STRING_MAX_LENGTH' },
        ),
      ]),
    ),
  ),
})

export const InvoicesGenerateQrCode400Schema = t.Object({
  details: t.Optional(
    t.Array(
      t.Union([
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_INTEGER_MAX_VALUE')),
            description: t.Optional(t.Literal('Value exceeds max value.')),
          },
          { title: 'INVALID_INTEGER_MAX_VALUE' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_INTEGER_MIN_VALUE')),
            description: t.Optional(t.Literal('Value less than minimum value.')),
          },
          { title: 'INVALID_INTEGER_MIN_VALUE' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_PARAMETER_SYNTAX')),
            description: t.Optional(
              t.Literal('Value of the field does not conform to the expected format.'),
            ),
          },
          { title: 'INVALID_PARAMETER_SYNTAX' },
        ),
      ]),
    ),
  ),
})

export const InvoicesPayments400Schema = t.Object({
  details: t.Optional(
    t.Array(
      t.Union([
        t.Object(
          {
            issue: t.Optional(t.Literal('MISSING_REQUIRED_PARAMETER')),
            description: t.Optional(
              t.Literal('Payment method is missing. Please provide a valid payment method.'),
            ),
          },
          { title: 'MISSING_REQUIRED_PARAMETER' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_PAYMENT_METHOD')),
            description: t.Optional(
              t.Literal('The value provided is not an acceptable method of payment.'),
            ),
          },
          { title: 'INVALID_PAYMENT_METHOD' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('NOT_SUPPORTED')),
            description: t.Optional(t.Literal('Currency code is not supported.')),
          },
          { title: 'NOT_SUPPORTED' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_STRING_LENGTH')),
            description: t.Optional(t.Literal('Currency code length should be 3 characters.')),
          },
          { title: 'INVALID_STRING_LENGTH' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('MISSING_REQUIRED_PARAMETER')),
            description: t.Optional(
              t.Literal('Amount value is missing. Please provide a valid amount.'),
            ),
          },
          { title: 'MISSING_REQUIRED_PARAMETER' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_STRING_MAX_LENGTH')),
            description: t.Optional(
              t.Literal(
                'Amount value cannot be greater than the maximum limit of 32 characters length.',
              ),
            ),
          },
          { title: 'INVALID_STRING_MAX_LENGTH' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_PARAMETER_SYNTAX')),
            description: t.Optional(
              t.Literal('Amount value is invalid. Should be a numeric value.'),
            ),
          },
          { title: 'INVALID_PARAMETER_SYNTAX' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('VALUE_CANNOT_BE_ZERO')),
            description: t.Optional(
              t.Literal('Payment amount cannot be zero. Please provide a valid amount.'),
            ),
          },
          { title: 'VALUE_CANNOT_BE_ZERO' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_DECIMAL_VALUE')),
            description: t.Optional(
              t.Literal(
                'Payment amount value is invalid. Can have non-negative value with maximum 7 digits and upto 2 fractions.',
              ),
            ),
          },
          { title: 'INVALID_DECIMAL_VALUE' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_INTEGER_VALUE')),
            description: t.Optional(
              t.Literal(
                'Payment amount value is invalid. Can have non-negative value with maximum 6 digits.',
              ),
            ),
          },
          { title: 'INVALID_INTEGER_VALUE' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_PARAMETER_SYNTAX')),
            description: t.Optional(t.Literal('Date should be of format yyyy-mm-dd.')),
          },
          { title: 'INVALID_PARAMETER_SYNTAX' },
        ),
      ]),
    ),
  ),
})

export const InvoicesPayments422Schema = t.Object({
  details: t.Optional(
    t.Array(
      t.Union([
        t.Object(
          {
            issue: t.Optional(t.Literal('PAYMENT_AMOUNT_GREATER_THAN_AMOUNT_DUE')),
            description: t.Optional(t.Literal('Payment amount is greater than the amount due.')),
          },
          { title: 'PAYMENT_AMOUNT_GREATER_THAN_AMOUNT_DUE' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_INVOICE_TYPE')),
            description: t.Optional(
              t.Literal('The invoice type is not valid for paying an invoice.'),
            ),
          },
          { title: 'INVALID_INVOICE_TYPE' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('CANNOT_PROCESS_PAYMENTS')),
            description: t.Optional(
              t.Literal('Current invoice state does not support payment processing.'),
            ),
          },
          { title: 'CANNOT_PROCESS_PAYMENTS' },
        ),
      ]),
    ),
  ),
})

export const InvoicesPaymentsDelete422Schema = t.Object({
  details: t.Optional(
    t.Array(
      t.Object(
        {
          issue: t.Optional(t.Literal('CANNOT_DELETE_EXTERNAL_PAYMENT')),
          description: t.Optional(
            t.Literal(
              'The external payment cannot be deleted as the recorded refund cannot exceed the recored payment for an invoice.',
            ),
          ),
        },
        { title: 'CANNOT_DELETE_EXTERNAL_PAYMENT' },
      ),
    ),
  ),
})

export const InvoicesRefunds400Schema = t.Object({
  details: t.Optional(
    t.Array(
      t.Union([
        t.Object(
          {
            issue: t.Optional(t.Literal('MISSING_REQUIRED_PARAMETER')),
            description: t.Optional(
              t.Literal('Payment method is missing. Please provide a valid payment method.'),
            ),
          },
          { title: 'MISSING_REQUIRED_PARAMETER' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_REFUND_METHOD')),
            description: t.Optional(
              t.Literal('The value provided is not an acceptable method of refund.'),
            ),
          },
          { title: 'INVALID_REFUND_METHOD' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_PARAMETER_SYNTAX')),
            description: t.Optional(
              t.Literal('The value provided is not an acceptable method of refund.'),
            ),
          },
          { title: 'INVALID_PARAMETER_SYNTAX' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_STRING_LENGTH')),
            description: t.Optional(t.Literal('Currency code length should be 3 characters.')),
          },
          { title: 'INVALID_STRING_LENGTH' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('NOT_SUPPORTED')),
            description: t.Optional(
              t.Literal('Currency code is not supported. Please provide a valid currency code.'),
            ),
          },
          { title: 'NOT_SUPPORTED' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('MISSING_REQUIRED_PARAMETER')),
            description: t.Optional(
              t.Literal('Amount value is missing. Please provide a valid amount.'),
            ),
          },
          { title: 'MISSING_REQUIRED_PARAMETER' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_PARAMETER_SYNTAX')),
            description: t.Optional(
              t.Literal('Amount value is invalid. Should be a numeric value.'),
            ),
          },
          { title: 'INVALID_PARAMETER_SYNTAX' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_STRING_MAX_LENGTH')),
            description: t.Optional(
              t.Literal(
                'Amount value cannot be greater than the maximum limit of 32 characters length.',
              ),
            ),
          },
          { title: 'INVALID_STRING_MAX_LENGTH' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('VALUE_CANNOT_BE_ZERO')),
            description: t.Optional(t.Literal('Refund amount cannot be zero.')),
          },
          { title: 'VALUE_CANNOT_BE_ZERO' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_INTEGER_VALUE')),
            description: t.Optional(
              t.Literal(
                'Refund amount value is invalid. Can have non-negative value with maximum 6 digits.',
              ),
            ),
          },
          { title: 'INVALID_INTEGER_VALUE' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_DECIMAL_VALUE')),
            description: t.Optional(
              t.Literal(
                'Refund amount value is invalid. Can have non-negative value with maximum 7 digits and upto 2 fractions.',
              ),
            ),
          },
          { title: 'INVALID_DECIMAL_VALUE' },
        ),
      ]),
    ),
  ),
})

export const InvoicesRefunds422Schema = t.Object({
  details: t.Optional(
    t.Array(
      t.Union([
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_REFUND_AMOUNT')),
            description: t.Optional(t.Literal('Recorded refunds cannot exceed recorded payments.')),
          },
          { title: 'INVALID_REFUND_AMOUNT' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('CANNOT_PROCESS_REFUNDS')),
            description: t.Optional(t.Literal('Current invoice state does not support refunds.')),
          },
          { title: 'CANNOT_PROCESS_REFUNDS' },
        ),
      ]),
    ),
  ),
})

export const InvoicesRemind400Schema = t.Object({
  details: t.Optional(
    t.Array(
      t.Union([
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_STRING_MAX_LENGTH')),
            description: t.Optional(t.Literal('the value of a field is too long.')),
          },
          { title: 'INVALID_STRING_MAX_LENGTH' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_ARRAY_MAX_ITEMS')),
            description: t.Optional(
              t.Literal('Only maximum of 100 email address is supported in additional recipients.'),
            ),
          },
          { title: 'INVALID_ARRAY_MAX_ITEMS' },
        ),
      ]),
    ),
  ),
})

export const InvoicesRemind422Schema = t.Object({
  details: t.Optional(
    t.Array(
      t.Object(
        {
          issue: t.Optional(t.Literal('CANNOT_REMIND_INVOICE')),
          description: t.Optional(
            t.Literal(
              'You cannot remind an invoice which is in DRAFT status. Only UNPAID, SENT and PARTIALLY_PAID invoices can be reminded.',
            ),
          ),
        },
        { title: 'CANNOT_REMIND_INVOICE' },
      ),
    ),
  ),
})

export const InvoicesSearchInvoices400Schema = t.Object({
  details: t.Optional(
    t.Array(
      t.Union([
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_INTEGER_MAX_VALUE')),
            description: t.Optional(t.Literal('Value exceeds max value.')),
          },
          { title: 'INVALID_INTEGER_MAX_VALUE' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_INTEGER_MIN_VALUE')),
            description: t.Optional(t.Literal('Value less than minimum value.')),
          },
          { title: 'INVALID_INTEGER_MIN_VALUE' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_STRING_MAX_LENGTH')),
            description: t.Optional(t.Literal('the value of a field is too long.')),
          },
          { title: 'INVALID_STRING_MAX_LENGTH' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_ARRAY_MAX_ITEMS')),
            description: t.Optional(
              t.Literal('the number of items in an array parameter is too large.'),
            ),
          },
          { title: 'INVALID_ARRAY_MAX_ITEMS' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_STRING_LENGTH')),
            description: t.Optional(
              t.Literal('the value of a field is either too short or too long.'),
            ),
          },
          { title: 'INVALID_STRING_LENGTH' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_STRING_MAX_LENGTH')),
            description: t.Optional(t.Literal('the value of a field is too long.')),
          },
          { title: 'INVALID_STRING_MAX_LENGTH' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_PARAMETER_SYNTAX')),
            description: t.Optional(
              t.Literal('the value of a field does not conform to the expected format.'),
            ),
          },
          { title: 'INVALID_PARAMETER_SYNTAX' },
        ),
      ]),
    ),
  ),
})

export const InvoicesUpdate400Schema = t.Object({
  details: t.Optional(
    t.Array(
      t.Union([
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_STRING_MAX_LENGTH')),
            description: t.Optional(
              t.Literal('Address line2 length should be less than 300 characters.'),
            ),
          },
          { title: 'INVALID_STRING_MAX_LENGTH' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_STRING_LENGTH')),
            description: t.Optional(
              t.Literal('National Number length should be between 1 and 14.'),
            ),
          },
          { title: 'INVALID_STRING_LENGTH' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_STRING_MAX_LENGTH')),
            description: t.Optional(
              t.Literal('Address line1 length should be less than 300 characters.'),
            ),
          },
          { title: 'INVALID_STRING_MAX_LENGTH' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_PARAMETER_SYNTAX')),
            description: t.Optional(t.Literal('Country code is invalid.')),
          },
          { title: 'INVALID_PARAMETER_SYNTAX' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_STRING_MAX_LENGTH')),
            description: t.Optional(
              t.Literal('Custom label length should be less than 50 characters.'),
            ),
          },
          { title: 'INVALID_STRING_MAX_LENGTH' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_STRING_MAX_LENGTH')),
            description: t.Optional(
              t.Literal('Given name length should be less than 140 characters.'),
            ),
          },
          { title: 'INVALID_STRING_MAX_LENGTH' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_STRING_LENGTH')),
            description: t.Optional(t.Literal('Language is invalid.')),
          },
          { title: 'INVALID_STRING_LENGTH' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_STRING_MAX_LENGTH')),
            description: t.Optional(
              t.Literal('Admin area1 length should be less than 300 characters.'),
            ),
          },
          { title: 'INVALID_STRING_MAX_LENGTH' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_STRING_LENGTH')),
            description: t.Optional(t.Literal('Item quantity length should be 1 and 14.')),
          },
          { title: 'INVALID_STRING_LENGTH' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_STRING_MAX_LENGTH')),
            description: t.Optional(
              t.Literal('Surname length should be less than 140 characters.'),
            ),
          },
          { title: 'INVALID_STRING_MAX_LENGTH' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_STRING_LENGTH')),
            description: t.Optional(
              t.Literal('Attachment reference url length should be between 1 and 2000.'),
            ),
          },
          { title: 'INVALID_STRING_LENGTH' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_STRING_LENGTH')),
            description: t.Optional(t.Literal('Country code length should be 2 characters.')),
          },
          { title: 'INVALID_STRING_LENGTH' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_STRING_LENGTH')),
            description: t.Optional(t.Literal('Currency code length should be 3 characters.')),
          },
          { title: 'INVALID_STRING_LENGTH' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_STRING_MAX_LENGTH')),
            description: t.Optional(
              t.Literal('Business name length should be less than 300 characters.'),
            ),
          },
          { title: 'INVALID_STRING_MAX_LENGTH' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_STRING_MAX_LENGTH')),
            description: t.Optional(
              t.Literal('Minimum due amount length should be less than 32 characters.'),
            ),
          },
          { title: 'INVALID_STRING_MAX_LENGTH' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_STRING_LENGTH')),
            description: t.Optional(t.Literal('Attachment id length should be between 1 and 255.')),
          },
          { title: 'INVALID_STRING_LENGTH' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_STRING_MAX_LENGTH')),
            description: t.Optional(
              t.Literal('Admin area2 length should be less than 300 characters.'),
            ),
          },
          { title: 'INVALID_STRING_MAX_LENGTH' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_STRING_MAX_LENGTH')),
            description: t.Optional(t.Literal('Tax name length should be less than 100.')),
          },
          { title: 'INVALID_STRING_MAX_LENGTH' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_STRING_MAX_LENGTH')),
            description: t.Optional(
              t.Literal('Website url length should be less than 2048 characters.'),
            ),
          },
          { title: 'INVALID_STRING_MAX_LENGTH' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_STRING_MAX_LENGTH')),
            description: t.Optional(
              t.Literal('Postal code length should be less than 60 characters.'),
            ),
          },
          { title: 'INVALID_STRING_MAX_LENGTH' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_PARAMETER_SYNTAX')),
            description: t.Optional(t.Literal('National Number is not valid.')),
          },
          { title: 'INVALID_PARAMETER_SYNTAX' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_STRING_MAX_LENGTH')),
            description: t.Optional(t.Literal('Memo length should be less than 4000 characters.')),
          },
          { title: 'INVALID_STRING_MAX_LENGTH' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_STRING_MAX_LENGTH')),
            description: t.Optional(
              t.Literal('Item name length should be less than 200 characters.'),
            ),
          },
          { title: 'INVALID_STRING_MAX_LENGTH' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_STRING_LENGTH')),
            description: t.Optional(t.Literal('country code length should be between 1 and 3.')),
          },
          { title: 'INVALID_STRING_LENGTH' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_STRING_MAX_LENGTH')),
            description: t.Optional(
              t.Literal('Template Id length should be less than 22 characters.'),
            ),
          },
          { title: 'INVALID_STRING_MAX_LENGTH' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_STRING_MAX_LENGTH')),
            description: t.Optional(
              t.Literal('Logo url length should be less than 4000 characters.'),
            ),
          },
          { title: 'INVALID_STRING_MAX_LENGTH' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_STRING_MAX_LENGTH')),
            description: t.Optional(
              t.Literal('Invoice note length should be less than 4000 characters.'),
            ),
          },
          { title: 'INVALID_STRING_MAX_LENGTH' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_STRING_MAX_LENGTH')),
            description: t.Optional(
              t.Literal('Reference field length should be less than 120 characters.'),
            ),
          },
          { title: 'INVALID_STRING_MAX_LENGTH' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_PARAMETER_SYNTAX')),
            description: t.Optional(t.Literal('Due date is invalid.')),
          },
          { title: 'INVALID_PARAMETER_SYNTAX' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_STRING_MAX_LENGTH')),
            description: t.Optional(
              t.Literal('Terms and Conditions length should be less than 4000 characters.'),
            ),
          },
          { title: 'INVALID_STRING_MAX_LENGTH' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_STRING_LENGTH')),
            description: t.Optional(t.Literal('Email address length should be between 3 and 254.')),
          },
          { title: 'INVALID_STRING_LENGTH' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_STRING_MAX_LENGTH')),
            description: t.Optional(t.Literal('Additional data length should be less than 4000.')),
          },
          { title: 'INVALID_STRING_MAX_LENGTH' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_STRING_MAX_LENGTH')),
            description: t.Optional(
              t.Literal('Additional information value length should be less than 40 characters.'),
            ),
          },
          { title: 'INVALID_STRING_MAX_LENGTH' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_STRING_MAX_LENGTH')),
            description: t.Optional(t.Literal('Tax id length should be less than 100 characters.')),
          },
          { title: 'INVALID_STRING_MAX_LENGTH' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_PARAMETER_SYNTAX')),
            description: t.Optional(t.Literal('Invoice date is invalid.')),
          },
          { title: 'INVALID_PARAMETER_SYNTAX' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_STRING_LENGTH')),
            description: t.Optional(t.Literal('Invoice date is invalid.')),
          },
          { title: 'INVALID_STRING_LENGTH' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_STRING_MAX_LENGTH')),
            description: t.Optional(
              t.Literal('Invoice number length should be less than 25 characters.'),
            ),
          },
          { title: 'INVALID_STRING_MAX_LENGTH' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_PARAMETER_SYNTAX')),
            description: t.Optional(t.Literal('Item Date is invalid.')),
          },
          { title: 'INVALID_PARAMETER_SYNTAX' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_STRING_MAX_LENGTH')),
            description: t.Optional(
              t.Literal('Item description length should be less than 1000 characters.'),
            ),
          },
          { title: 'INVALID_STRING_MAX_LENGTH' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_STRING_MAX_LENGTH')),
            description: t.Optional(
              t.Literal('Shipping Tax name length should be less than 100 characters.'),
            ),
          },
          { title: 'INVALID_STRING_MAX_LENGTH' },
        ),
      ]),
    ),
  ),
})

export const InvoicesUpdate422Schema = t.Object({
  details: t.Optional(
    t.Array(
      t.Union([
        t.Object(
          {
            issue: t.Optional(t.Literal('USER_NOT_FOUND')),
            description: t.Optional(
              t.Literal('User is not associated with paypal based on invoicer email.'),
            ),
          },
          { title: 'USER_NOT_FOUND' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('AUTH_FLOW_REQUIRED')),
            description: t.Optional(t.Literal('User is required to pass auth challenge')),
          },
          { title: 'AUTH_FLOW_REQUIRED' },
        ),
      ]),
    ),
  ),
})

export const NotificationSchema = t.Object(
  {
    subject: t.Optional(
      t.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 4000,
        description:
          'The subject of the email that is sent as a notification to the recipient.<blockquote><strong>Note:</strong> User-provided values for this field will not be honored and the subject will always be defaulted to a system-defined value.</blockquote>',
      }),
    ),
    note: t.Optional(
      t.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 4000,
        description:
          'A note to the payer.<blockquote><strong>Note:</strong> User-provided values for this field will not be honored and the note will always be defaulted to a system-defined value.</blockquote>',
      }),
    ),
    send_to_invoicer: t.Optional(
      t.Boolean({
        description: 'Indicates whether to send a copy of the email to the merchant.',
        default: false,
      }),
    ),
    send_to_recipient: t.Optional(
      t.Boolean({
        description: 'Indicates whether to send a copy of the email to the recipient.',
        default: true,
      }),
    ),
    additional_recipients: t.Optional(EmailAddressListSchema),
  },
  {
    title: 'Notification',
    description:
      'The email or SMS notification to send to the invoicer or payer on sending an invoice.',
  },
)

export const PaymentReferenceSchema = t.Object(
  {
    payment_id: t.ReadonlyOptional(
      t.String({
        pattern: '^[0-9A-Za-z_-]+$',
        minLength: '1',
        maxLength: '22',
        description: 'The ID for the invoice payment.',
        readOnly: true,
      }),
    ),
  },
  { title: 'Payment Reference', description: 'The reference to the payment detail.' },
)

export const QrConfigSchema = t.Object(
  {
    width: t.Optional(
      t.Integer({
        minimum: 150,
        maximum: 500,
        description: 'The width, in pixels, of the QR code image. Value is from `150` to `500`.',
        default: 500,
      }),
    ),
    height: t.Optional(
      t.Integer({
        minimum: 150,
        maximum: 500,
        description: 'The height, in pixels, of the QR code image. Value is from `150` to `500`.',
        default: 500,
      }),
    ),
    action: t.Optional(
      t.String({
        pattern: '(?i)^(pay|details)$',
        minLength: 0,
        maxLength: 7,
        description:
          'The type of URL for which to generate a QR code. Valid values are `pay` and `details`.',
        default: 'pay',
      }),
    ),
  },
  { title: 'QR Configuration', description: 'The configuration for a QR code.' },
)

export const RefundReferenceSchema = t.Object(
  {
    refund_id: t.ReadonlyOptional(
      t.String({
        pattern: '^[0-9A-Za-z_-]+$',
        minLength: '1',
        maxLength: '22',
        description: 'The ID of the refund of an invoice payment.',
        readOnly: true,
      }),
    ),
  },
  { title: 'Refund Payment Reference', description: 'The reference to the refund payment detail.' },
)

export const SearchDataSchema = t.Object(
  {
    recipient_email: t.Optional(
      t.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 254,
        description: 'Filters the search by the email address.',
      }),
    ),
    recipient_first_name: t.Optional(
      t.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 140,
        description: 'Filters the search by the recipient first name.',
      }),
    ),
    recipient_last_name: t.Optional(
      t.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 140,
        description: 'Filters the search by the recipient last name.',
      }),
    ),
    recipient_business_name: t.Optional(
      t.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 300,
        description: 'Filters the search by the recipient business name.',
      }),
    ),
    invoice_number: t.Optional(
      t.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 25,
        description: 'Filters the search by the invoice number.',
      }),
    ),
    status: t.Optional(InvoiceStatusListSchema),
    reference: t.Optional(
      t.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 120,
        description: 'The reference data. Includes a Purchase Order (PO) number.',
      }),
    ),
    currency_code: t.Optional(CurrencyCodeSchema),
    memo: t.Optional(
      t.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 500,
        description: 'A private bookkeeping memo for the user.',
      }),
    ),
    total_amount_range: t.Optional(AmountRangeSchema),
    invoice_date_range: t.Optional(DateRangeSchema),
    due_date_range: t.Optional(DateRangeSchema),
    payment_date_range: t.Optional(DateTimeRangeSchema),
    creation_date_range: t.Optional(DateTimeRangeSchema),
    archived: t.Optional(
      t.Boolean({
        description:
          'Indicates whether to list merchant-archived invoices in the response. Value is:<ul><li><code>true</code>. Response lists only merchant-archived invoices.</li><li><code>false</code>. Response lists only unarchived invoices.</li><li><code>null</code>. Response lists all invoices.</li></ul>',
      }),
    ),
    fields: t.Optional(FieldsListSchema),
  },
  { title: 'Search Data', description: 'The invoice search parameters.' },
)

export const TemplateDetailSchema = t.Intersect(
  [
    DetailSchema,
    t.Object({
      payment_term: t.Optional(PaymentTermSchema),
      metadata: t.Optional(TemplateMetadataSchema),
    }),
  ],
  {
    title: 'Template Detail',
    description:
      'The template-related details. Includes notes, terms and conditions, memo, and attachments.',
  },
)

export const TemplateInfoSchema = t.Object(
  {
    detail: t.Optional(TemplateDetailSchema),
    invoicer: t.Optional(InvoicerInfoSchema),
    primary_recipients: t.Optional(DefinitionsRecipientInfoListSchema),
    additional_recipients: t.Optional(EmailAddressListSchema),
    items: t.Optional(DefinitionsItemListSchema),
    configuration: t.Optional(TemplateConfigurationSchema),
    amount: t.Optional(AmountSummaryDetailSchema),
    due_amount: t.ReadonlyOptional(MoneySchema),
  },
  {
    title: 'Template Information',
    description:
      'The template details. Includes invoicer business information, invoice recipients, items, and configuration.',
  },
)

export const TemplateItemFieldSchema = t.UnionEnum(
  ['ITEMS_QUANTITY', 'ITEMS_DESCRIPTION', 'ITEMS_DATE', 'ITEMS_DISCOUNT', 'ITEMS_TAX'],
  {
    title: 'Template Item Field',
    description: 'The field names for the invoice line items in the template.',
    default: undefined,
  },
)

export const TemplateDisplayPreferenceSchema = t.Object(
  {
    hidden: t.Optional(
      t.Boolean({ description: 'Indicates whether to show or hide this field.', default: false }),
    ),
  },
  { title: 'Template Display Preference', description: 'The template display preference.' },
)

export const TemplateItemSettingSchema = t.Object(
  {
    field_name: t.Optional(TemplateItemFieldSchema),
    display_preference: t.Optional(TemplateDisplayPreferenceSchema),
  },
  {
    title: 'Template Item Setting',
    description:
      'The template item setting. Sets a template as the default template or edit template.',
  },
)

export const TemplateItemSettingListSchema = t.Array(TemplateItemSettingSchema, {
  minItems: 0,
  maxItems: 2147483647,
  description: 'The template item headers display preference.',
})

export const TemplateSubtotalFieldSchema = t.UnionEnum(['DISCOUNT', 'SHIPPING', 'CUSTOM'], {
  title: 'Template Subtotal Field',
  description: 'The field names in the template for discount, shipping, and custom amounts.',
  default: undefined,
})

export const TemplateSubtotalSettingSchema = t.Object(
  {
    field_name: t.Optional(TemplateSubtotalFieldSchema),
    display_preference: t.Optional(TemplateDisplayPreferenceSchema),
  },
  {
    title: 'Template Subtotal Setting',
    description: 'The template subtotal setting. Includes the field name and display preference.',
  },
)

export const TemplateSubtotalSettingListSchema = t.Array(TemplateSubtotalSettingSchema, {
  minItems: 0,
  maxItems: 2147483647,
  description: 'The template subtotal headers display preference.',
})

export const TemplateSettingsSchema = t.Object(
  {
    template_item_settings: t.Optional(TemplateItemSettingListSchema),
    template_subtotal_settings: t.Optional(TemplateSubtotalSettingListSchema),
  },
  {
    title: 'Template Settings',
    description: 'The template settings. Sets a template as the default template or edit template.',
  },
)

export const TemplateSchema = t.Object(
  {
    id: t.ReadonlyOptional(
      t.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 30,
        description: 'The ID of the template.',
        readOnly: true,
      }),
    ),
    name: t.Optional(
      t.String({
        pattern: '^[\\S\\s]*$',
        minLength: 1,
        maxLength: 500,
        description:
          'The template name.<blockquote><strong>Note:</strong> The template name must be unique.</blockquote>',
      }),
    ),
    default_template: t.Optional(
      t.Boolean({
        description:
          'Indicates whether this template is the default template. A invoicer can have one default template.',
      }),
    ),
    template_info: t.Optional(TemplateInfoSchema),
    settings: t.Optional(TemplateSettingsSchema),
    unit_of_measure: t.Optional(UnitOfMeasureSchema),
    standard_template: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Indicates whether this template is a invoicer-created custom template. The system generates non-custom templates.',
        readOnly: true,
      }),
    ),
    links: t.Optional(LinkDescriptionListSchema),
  },
  {
    title: 'Template',
    description: 'The template with invoice details to load with all captured fields.',
  },
)

export const TemplateListSchema = t.Array(TemplateSchema, {
  minItems: 0,
  maxItems: 2147483647,
  description:
    'An array of details for each template. If `fields` is `none`, returns only the template name, ID, and default status.',
})

export const TemplatesDefinitionsPhoneDetailListSchema = t.Array(PhoneDetailSchema, {
  minItems: 0,
  maxItems: 2147483647,
  description: "An array of phone numbers in the user's PayPal profile.",
})

export const TemplatesSchema = t.Object(
  {
    addresses: t.Optional(AddressPortableListSchema),
    emails: t.ReadonlyOptional(EmailAddressSchema),
    phones: t.Optional(TemplatesDefinitionsPhoneDetailListSchema),
    templates: t.Optional(TemplateListSchema),
    links: t.Optional(LinkDescriptionListSchema),
  },
  {
    title: 'Templates',
    description:
      "An array of merchant-created templates with associated details that include the emails, addresses, and phone numbers from the user's PayPal profile.",
  },
)

export const TemplatesCreate400Schema = t.Object({
  details: t.Optional(
    t.Array(
      t.Union([
        t.Object(
          {
            issue: t.Optional(t.Literal('TEMPLATE_NAME_ALREADY_EXISTS')),
            description: t.Optional(t.Literal('Template name already exists.')),
          },
          { title: 'TEMPLATE_NAME_ALREADY_EXISTS' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_STRING_LENGTH')),
            description: t.Optional(t.Literal('Template name length should be between 1 and 500.')),
          },
          { title: 'INVALID_STRING_LENGTH' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_STRING_LENGTH')),
            description: t.Optional(t.Literal('Currency code length should be 3 characters.')),
          },
          { title: 'INVALID_STRING_LENGTH' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_STRING_LENGTH')),
            description: t.Optional(
              t.Literal('the value of a field is either too short or too long.'),
            ),
          },
          { title: 'INVALID_STRING_LENGTH' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_STRING_MAX_LENGTH')),
            description: t.Optional(t.Literal('Value of the field is too long.')),
          },
          { title: 'INVALID_STRING_MAX_LENGTH' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_PARAMETER_SYNTAX')),
            description: t.Optional(
              t.Literal('the value of a field does not conform to the expected format.'),
            ),
          },
          { title: 'INVALID_PARAMETER_SYNTAX' },
        ),
      ]),
    ),
  ),
})

export const TemplatesCreate422Schema = t.Object({
  details: t.Optional(
    t.Array(
      t.Object(
        {
          issue: t.Optional(t.Literal('CANNOT_CANCEL_DRAFT_INVOICE')),
          description: t.Optional(t.Literal('Cannot cancel a draft invoice.')),
        },
        { title: 'CANNOT_CANCEL_DRAFT_INVOICE' },
      ),
    ),
  ),
})

export const TemplatesDelete403Schema = t.Object({
  details: t.Optional(
    t.Array(
      t.Union([
        t.Object(
          {
            issue: t.Optional(t.Literal('PERMISSION_DENIED')),
            description: t.Optional(
              t.Literal('The requested template is not associated with the requested user.'),
            ),
          },
          { title: 'PERMISSION_DENIED' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('CANNOT_DELETE_GLOBAL_TEMPLATE')),
            description: t.Optional(t.Literal('Global templates cannot be deleted.')),
          },
          { title: 'CANNOT_DELETE_GLOBAL_TEMPLATE' },
        ),
      ]),
    ),
  ),
})

export const TemplatesGet403Schema = t.Object({
  details: t.Optional(
    t.Array(
      t.Object(
        {
          issue: t.Optional(t.Literal('PERMISSION_DENIED')),
          description: t.Optional(
            t.Literal('The requested template is not associated with the requested user.'),
          ),
        },
        { title: 'PERMISSION_DENIED' },
      ),
    ),
  ),
})

export const TemplatesUpdate400Schema = t.Object({
  details: t.Optional(
    t.Array(
      t.Union([
        t.Object(
          {
            issue: t.Optional(t.Literal('TEMPLATE_NAME_ALREADY_EXISTS')),
            description: t.Optional(t.Literal('Template name already exists.')),
          },
          { title: 'TEMPLATE_NAME_ALREADY_EXISTS' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_STRING_LENGTH')),
            description: t.Optional(t.Literal('Template name length should be between 1 and 500.')),
          },
          { title: 'INVALID_STRING_LENGTH' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_STRING_LENGTH')),
            description: t.Optional(t.Literal('Currency code length should be 3 characters.')),
          },
          { title: 'INVALID_STRING_LENGTH' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_STRING_LENGTH')),
            description: t.Optional(
              t.Literal('Value of the field is either too short or too long.'),
            ),
          },
          { title: 'INVALID_STRING_LENGTH' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_STRING_MAX_LENGTH')),
            description: t.Optional(t.Literal('Value of the field is too long.')),
          },
          { title: 'INVALID_STRING_MAX_LENGTH' },
        ),
        t.Object(
          {
            issue: t.Optional(t.Literal('INVALID_PARAMETER_SYNTAX')),
            description: t.Optional(
              t.Literal('Value of the field does not conform to the expected format.'),
            ),
          },
          { title: 'INVALID_PARAMETER_SYNTAX' },
        ),
      ]),
    ),
  ),
})
