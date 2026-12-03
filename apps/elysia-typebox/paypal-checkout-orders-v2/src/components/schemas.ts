import { t } from 'elysia'

export const GuidSchema = t.String({
  pattern: '^[A-Za-z0-9-{}(),]*$',
  minLength: 1,
  maxLength: 68,
  title: 'GUID',
  description: 'A Globally Unique Identifier (GUID) value.',
})

export const StandardHeaderSchemaSchema = t.String({
  pattern: '^.*$',
  minLength: 1,
  maxLength: 16000,
  title: 'Schema Object for standard headers',
  description:
    'Standard headers are generally less restrictive in structure due to historical precedent across browsers, etc. This is a common schema for use in defining most standard headers.',
})

export const CheckoutPaymentIntentSchema = t.UnionEnum(['CAPTURE', 'AUTHORIZE'], {
  title: 'checkout_payment_intent',
  description:
    'The intent to either capture payment immediately or authorize a payment for an order after order creation.',
  default: undefined,
})

export const EmailSchema = t.String({
  pattern:
    "^.*(?:[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+(?:\\.[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+)*|(?:[\\x01-\\x08\\x0b\\x0c\\x0e-\\x1f\\x21\\x23-\\x5b\\x5d-\\x7f]|\\[\\x01-\\x09\\x0b\\x0c\\x0e-\\x7f])*\")@(?:(?:[a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?\\.)+[a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?|\\[(?:(?:(2(5[0-5]|[0-4][0-9])|1[0-9][0-9]|[1-9]?[0-9]))\\.){3}(?:(2(5[0-5]|[0-4][0-9])|1[0-9][0-9]|[1-9]?[0-9])|[a-zA-Z0-9-]*[a-zA-Z0-9]:(?:[\\x01-\\x08\\x0b\\x0c\\x0e-\\x1f\\x21-\\x5a\\x53-\\x7f]|\\[\\x01-\\x09\\x0b\\x0c\\x0e-\\x7f])+)\\]).*$",
  minLength: 3,
  maxLength: 254,
  title: 'email',
  description:
    'The internationalized email address.<blockquote><strong>Note:</strong> Up to 64 characters are allowed before and 255 characters are allowed after the <code>@</code> sign. However, the generally accepted maximum length for an email address is 254 characters. The pattern verifies that an unquoted <code>@</code> sign exists.</blockquote>',
})

export const AccountIdSchema = t.String({
  pattern: '^[2-9A-HJ-NP-Z]{13}$',
  minLength: 13,
  maxLength: 13,
  title: 'PayPal Account Identifier',
  description: 'The account identifier for a PayPal account.',
})

export const PayerBaseSchema = t.Object(
  {
    email_address: t.Optional(t.Intersect([EmailSchema, t.Unknown()])),
    payer_id: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
  },
  {
    title: 'payer_base',
    description:
      'The customer who approves and pays for the order. The customer is also known as the payer.',
  },
)

export const NameSchema = t.Object(
  {
    prefix: t.Optional(
      t.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 140,
        description: "The prefix, or title, to the party's name.",
      }),
    ),
    given_name: t.Optional(
      t.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 140,
        description: "When the party is a person, the party's given, or first, name.",
      }),
    ),
    surname: t.Optional(
      t.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 140,
        description:
          "When the party is a person, the party's surname or family name. Also known as the last name. Required when the party is a person. Use also to store multiple surnames including the matronymic, or mother's, surname.",
      }),
    ),
    middle_name: t.Optional(
      t.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 140,
        description:
          "When the party is a person, the party's middle name. Use also to store multiple middle names including the patronymic, or father's, middle name.",
      }),
    ),
    suffix: t.Optional(
      t.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 140,
        description: "The suffix for the party's name.",
      }),
    ),
    full_name: t.Optional(
      t.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 300,
        description: "When the party is a person, the party's full name.",
      }),
    ),
  },
  { title: 'Name', description: 'The name of the party.' },
)

export const PhoneTypeSchema = t.UnionEnum(['FAX', 'HOME', 'MOBILE', 'OTHER', 'PAGER'], {
  title: 'Phone Type',
  description: 'The phone type.',
  default: undefined,
})

export const PhoneNumberWithoutCountryCodeSchema = t.Object(
  {
    national_number: t.String({
      pattern: '^[0-9]{1,14}?$',
      minLength: 1,
      maxLength: 14,
      description:
        'The national number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). The combined length of the country calling code (CC) and the national number must not be greater than 15 digits. The national number consists of a national destination code (NDC) and subscriber number (SN).',
    }),
  },
  {
    title: 'Phone Number Format Requiring National Number Excluding Country Code',
    description:
      'A structured representation of a phone number conforming to the international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en),requiring only the national_number field.',
  },
)

export const PhoneWithTypeSchema = t.Object(
  {
    phone_type: t.Optional(PhoneTypeSchema),
    phone_number: t.Intersect([PhoneNumberWithoutCountryCodeSchema, t.Unknown()]),
  },
  { title: 'phone_with_type', description: 'The phone information.' },
)

export const DateNoTimeSchema = t.String({
  pattern: '^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])$',
  minLength: 10,
  maxLength: 10,
  description:
    'The stand-alone date, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). To represent special legal values, such as a date of birth, you should use dates with no associated time or time-zone data. Whenever possible, use the standard `date_time` type. This regular expression does not validate all dates. For example, February 31 is valid and nothing is known about leap years.',
})

export const TaxInfoSchema = t.Object(
  {
    tax_id: t.String({
      pattern: '^.*([a-zA-Z0-9]).*$',
      minLength: 1,
      maxLength: 14,
      description: "The customer's tax ID value.",
    }),
    tax_id_type: t.UnionEnum(['BR_CPF', 'BR_CNPJ'], {
      description: "The customer's tax ID type.",
      default: undefined,
    }),
  },
  {
    title: 'tax_info',
    description:
      'The tax ID of the customer. The customer is also known as the payer. Both `tax_id` and `tax_id_type` are required.',
  },
)

export const CountryCodeSchema = t.String({
  pattern: '^([A-Z]{2}|C2)$',
  minLength: 2,
  maxLength: 2,
  description:
    'The [2-character ISO 3166-1 code](/api/rest/reference/country-codes/) that identifies the country or region.<blockquote><strong>Note:</strong> The country code for Great Britain is <code>GB</code> and not <code>UK</code> as used in the top-level domain names for that country. Use the `C2` country code for China worldwide for comparable uncontrolled price (CUP) method, bank card, and cross-border transactions.</blockquote>',
})

export const AddressPortableSchema = t.Object(
  {
    address_line_1: t.Optional(
      t.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 300,
        description:
          'The first line of the address, such as number and street, for example, `173 Drury Lane`. Needed for data entry, and Compliance and Risk checks. This field needs to pass the full address.',
      }),
    ),
    address_line_2: t.Optional(
      t.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 300,
        description: 'The second line of the address, for example, a suite or apartment number.',
      }),
    ),
    address_line_3: t.Optional(
      t.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 100,
        description:
          'The third line of the address, if needed. Examples include a street complement for Brazil, direction text, such as `next to Walmart`, or a landmark in an Indian address.',
      }),
    ),
    admin_area_4: t.Optional(
      t.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 100,
        description:
          'The neighborhood, ward, or district. This is smaller than `admin_area_level_3` or `sub_locality`. Value is:<ul><li>The postal sorting code that is used in Guernsey and many French territories, such as French Guiana.</li><li>The fine-grained administrative levels in China.</li></ul>',
      }),
    ),
    admin_area_3: t.Optional(
      t.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 100,
        description:
          "The sub-locality, suburb, neighborhood, or district. This is smaller than `admin_area_level_2`. Value is:<ul><li>Brazil. Suburb, *bairro*, or neighborhood.</li><li>India. Sub-locality or district. Street name information isn't always available, but a sub-locality or district can be a very small area.</li></ul>",
      }),
    ),
    admin_area_2: t.Optional(
      t.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 120,
        description: 'A city, town, or village. Smaller than `admin_area_level_1`.',
      }),
    ),
    admin_area_1: t.Optional(
      t.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 300,
        description:
          'The highest-level sub-division in a country, which is usually a province, state, or ISO-3166-2 subdivision. This data is formatted for postal delivery, for example, `CA` and not `California`. Value, by country, is:<ul><li>UK. A county.</li><li>US. A state.</li><li>Canada. A province.</li><li>Japan. A prefecture.</li><li>Switzerland. A *kanton*.</li></ul>',
      }),
    ),
    postal_code: t.Optional(
      t.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 60,
        description:
          'The postal code, which is the ZIP code or equivalent. Typically required for countries with a postal code or an equivalent. See [postal code](https://en.wikipedia.org/wiki/Postal_code).',
      }),
    ),
    country_code: CountryCodeSchema,
    address_details: t.Optional(
      t.Object(
        {
          street_number: t.Optional(
            t.String({
              pattern: '^[\\S\\s]*$',
              minLength: 0,
              maxLength: 100,
              description: 'The street number.',
            }),
          ),
          street_name: t.Optional(
            t.String({
              pattern: '^[\\S\\s]*$',
              minLength: 0,
              maxLength: 100,
              description: 'The street name. Just `Drury` in `Drury Lane`.',
            }),
          ),
          street_type: t.Optional(
            t.String({
              pattern: '^[\\S\\s]*$',
              minLength: 0,
              maxLength: 100,
              description: 'The street type. For example, avenue, boulevard, road, or expressway.',
            }),
          ),
          delivery_service: t.Optional(
            t.String({
              pattern: '^[\\S\\s]*$',
              minLength: 0,
              maxLength: 100,
              description:
                'The delivery service. Post office box, bag number, or post office name.',
            }),
          ),
          building_name: t.Optional(
            t.String({
              pattern: '^[\\S\\s]*$',
              minLength: 0,
              maxLength: 100,
              description:
                'A named locations that represents the premise. Usually a building name or number or collection of buildings with a common name or number. For example, <code>Craven House</code>.',
            }),
          ),
          sub_building: t.Optional(
            t.String({
              pattern: '^[\\S\\s]*$',
              minLength: 0,
              maxLength: 100,
              description:
                'The first-order entity below a named building or location that represents the sub-premise. Usually a single building within a collection of buildings with a common name. Can be a flat, story, floor, room, or apartment.',
            }),
          ),
        },
        {
          title: 'Address Details',
          description:
            "The non-portable additional address details include fine-grain address information for Compliance, Risk, and other scenarios. This isn't portable with common third-party and open source applications. This can include data that is redundant with core fields. For example, `address_portable.address_line_1` is usually a combination of `address_details.street_number`, `street_name`, and `street_type`.",
        },
      ),
    ),
  },
  {
    title: 'Portable Postal Address (Medium-Grained)',
    description:
      'The portable international postal address. Maps to [AddressValidationMetadata](https://github.com/googlei18n/libaddressinput/wiki/AddressValidationMetadata) and HTML 5.1 [Autofilling form controls: the autocomplete attribute](https://www.w3.org/TR/html51/sec-forms.html#autofilling-form-controls-the-autocomplete-attribute).',
  },
)

export const CountryCode2Schema = t.String({
  pattern: '^([A-Z]{2}|C2)$',
  minLength: 2,
  maxLength: 2,
  description:
    'The [two-character ISO 3166-1 code](/api/rest/reference/country-codes/) that identifies the country or region.<blockquote><strong>Note:</strong> The country code for Great Britain is <code>GB</code> and not <code>UK</code> as used in the top-level domain names for that country. Use the `C2` country code for China worldwide for comparable uncontrolled price (CUP) method, bank card, and cross-border transactions.</blockquote>',
})

export const PayerSchema = t.Intersect(
  [
    PayerBaseSchema,
    t.Object({
      name: t.Optional(
        t.Intersect([
          NameSchema,
          t.Not(t.Union([t.Unknown(), t.Unknown(), t.Unknown(), t.Unknown(), t.Unknown()]), {
            description:
              'The name of the payer. Supports only the `given_name` and `surname` properties.',
          }),
        ]),
      ),
      phone: t.Optional(t.Intersect([PhoneWithTypeSchema, t.Unknown()])),
      birth_date: t.Optional(t.Intersect([DateNoTimeSchema, t.Unknown()])),
      tax_info: t.Optional(t.Intersect([TaxInfoSchema, t.Unknown()])),
      address: t.Optional(
        t.Intersect([
          AddressPortableSchema,
          t.Not(t.Union([t.Unknown(), t.Unknown(), t.Unknown(), t.Unknown()]), {
            description:
              'The address of the payer. Supports only the `address_line_1`, `address_line_2`, `admin_area_1`, `admin_area_2`, `postal_code`, and `country_code` properties. Also referred to as the billing address of the customer.',
          }),
        ]),
      ),
    }),
  ],
  {
    title: 'payer',
    description:
      'The customer who approves and pays for the order. The customer is also known as the payer.',
  },
)

export const CurrencyCodeSchema = t.String({
  pattern: '^[\\S\\s]*$',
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
      minLength: 0,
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

export const DiscountWithBreakdownSchema = t.Intersect([MoneySchema, t.Object({})], {
  title: 'discount_with_breakdown',
  description:
    'The discount amount and currency code. For list of supported currencies and decimal precision, see the PayPal REST APIs <a href="/docs/integration/direct/rest/currency-codes/">Currency Codes</a>.',
})

export const AmountBreakdownSchema = t.Object(
  {
    item_total: t.Optional(t.Intersect([MoneySchema, t.Unknown()])),
    shipping: t.Optional(t.Intersect([MoneySchema, t.Unknown()])),
    handling: t.Optional(t.Intersect([MoneySchema, t.Unknown()])),
    tax_total: t.Optional(t.Intersect([MoneySchema, t.Unknown()])),
    insurance: t.Optional(t.Intersect([MoneySchema, t.Unknown()])),
    shipping_discount: t.Optional(t.Intersect([MoneySchema, t.Unknown()])),
    discount: t.Optional(t.Intersect([DiscountWithBreakdownSchema, t.Unknown()])),
  },
  {
    title: 'amount_breakdown',
    description:
      'The breakdown of the amount. Breakdown provides details such as total item amount, total tax amount, shipping, handling, insurance, and discounts, if any.',
  },
)

export const AmountWithBreakdownSchema = t.Intersect(
  [MoneySchema, t.Object({ breakdown: t.Optional(AmountBreakdownSchema) })],
  {
    title: 'amount_with_breakdown',
    description:
      'The total order amount with an optional breakdown that provides details, such as the total item amount, total tax amount, shipping, handling, insurance, and discounts, if any.<br/>If you specify `amount.breakdown`, the amount equals `item_total` plus `tax_total` plus `shipping` plus `handling` plus `insurance` minus `shipping_discount` minus discount.<br/>The amount must be a positive number. For listed of supported currencies and decimal precision, see the PayPal REST APIs <a href="/docs/integration/direct/rest/currency-codes/">Currency Codes</a>.',
  },
)

export const PayeeBaseSchema = t.Object(
  {
    email_address: t.Optional(t.Intersect([EmailSchema, t.Unknown()])),
    merchant_id: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
  },
  {
    title: 'payee_base',
    description:
      'The details for the merchant who receives the funds and fulfills the order. The merchant is also known as the payee.',
  },
)

export const PhoneSchema = t.Object(
  {
    country_code: t.String({
      pattern: '^[0-9]{1,3}?$',
      minLength: 1,
      maxLength: 3,
      title: 'country_calling_code',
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

export const PayeeSchema = t.Intersect([PayeeBaseSchema, t.Object({})], {
  title: 'payee',
  description:
    'The merchant who receives the funds and fulfills the order. The merchant is also known as the payee.',
})

export const PlatformFeeSchema = t.Object(
  {
    amount: t.Intersect([MoneySchema, t.Unknown()]),
    payee: t.Optional(t.Intersect([PayeeBaseSchema, t.Unknown()])),
  },
  {
    title: 'platform_fee',
    description:
      'The platform or partner fee, commission, or brokerage fee that is associated with the transaction. Not a separate or isolated transaction leg from the external perspective. The platform fee is limited in scope and is always associated with the original payment for the purchase unit.',
  },
)

export const DisbursementModeSchema = t.UnionEnum(['INSTANT', 'DELAYED'], {
  title: 'disbursement_mode',
  description: 'The funds that are held on behalf of the merchant.',
  default: 'INSTANT',
})

export const PaymentInstructionSchema = t.Object(
  {
    platform_fees: t.Optional(
      t.Array(t.Intersect([PlatformFeeSchema, t.Unknown()]), {
        minItems: 0,
        maxItems: 1,
        description:
          'An array of various fees, commissions, tips, or donations. This field is only applicable to merchants that been enabled for PayPal Complete Payments Platform for Marketplaces and Platforms capability.',
      }),
    ),
    disbursement_mode: t.Optional(t.Intersect([DisbursementModeSchema, t.Unknown()])),
    payee_pricing_tier_id: t.Optional(
      t.String({
        pattern: '^.*$',
        minLength: 1,
        maxLength: 20,
        description:
          "This field is only enabled for selected merchants/partners to use and provides the ability to trigger a specific pricing rate/plan for a payment transaction. The list of eligible 'payee_pricing_tier_id' would be provided to you by your Account Manager. Specifying values other than the one provided to you by your account manager would result in an error.",
      }),
    ),
    payee_receivable_fx_rate_id: t.Optional(
      t.String({
        pattern: '^.*$',
        minLength: 1,
        maxLength: 4000,
        description:
          'FX identifier generated returned by PayPal to be used for payment processing in order to honor FX rate (for eligible integrations) to be used when amount is settled/received into the payee account.',
      }),
    ),
  },
  {
    title: 'payment_instruction',
    description:
      'Any additional payment instructions to be consider during payment processing. This processing instruction is applicable for Capturing an order or Authorizing an Order.',
  },
)

export const UniversalProductCodeSchema = t.Object(
  {
    type: t.UnionEnum(['UPC-A', 'UPC-B', 'UPC-C', 'UPC-D', 'UPC-E', 'UPC-2', 'UPC-5'], {
      title: 'Universal Product Code Type',
      description: 'The Universal Product Code type.',
      default: undefined,
    }),
    code: t.String({
      pattern: '^[0-9]{0,17}$',
      minLength: 6,
      maxLength: 17,
      description: 'The UPC product code of the item.',
    }),
  },
  { title: 'universal_product_code', description: 'The Universal Product Code of the item.' },
)

export const PricingSchemeSchema = t.Object(
  {
    price: t.Optional(t.Intersect([MoneySchema, t.Unknown()])),
    pricing_model: t.UnionEnum(['FIXED', 'VARIABLE', 'AUTO_RELOAD'], {
      description: 'The pricing model for the billing cycle.',
      default: undefined,
    }),
    reload_threshold_amount: t.Optional(t.Intersect([MoneySchema, t.Unknown()])),
  },
  { title: 'pricing_scheme', description: 'The pricing scheme details.' },
)

export const BillingCycleSchema = t.Object(
  {
    tenure_type: t.UnionEnum(['REGULAR', 'TRIAL'], {
      description:
        'The tenure type of the billing cycle identifies if the billing cycle is a trial(free or discounted) or regular billing cycle.',
      default: undefined,
    }),
    pricing_scheme: t.Optional(t.Intersect([PricingSchemeSchema, t.Unknown()])),
    total_cycles: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 999,
        description:
          'The number of times this billing cycle gets executed. Trial billing cycles can only be executed a finite number of times (value between <code>1</code> and <code>999</code> for <code>total_cycles</code>). Regular billing cycles can be executed infinite times (value of <code>0</code> for <code>total_cycles</code>) or a finite number of times (value between <code>1</code> and <code>999</code> for <code>total_cycles</code>).',
        default: 1,
      }),
    ),
    sequence: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 3,
        description:
          'The order in which this cycle is to run among other billing cycles. For example, a trial billing cycle has a `sequence` of `1` while a regular billing cycle has a `sequence` of `2`, so that trial cycle runs before the regular cycle.',
        default: 1,
      }),
    ),
    start_date: t.Optional(t.Intersect([DateNoTimeSchema, t.Unknown()])),
  },
  {
    title: 'billing_cycle',
    description:
      'The billing cycle providing details of the billing frequency, amount, duration and if the billing cycle is a free, discounted or regular billing cycle. The sequence of the billing cycle will be in the following order - free trial billing cycle(s), discounted trial billing cycle(s), regular billing cycle(s).',
  },
)

export const OrderBillingPlanSchema = t.Object(
  {
    billing_cycles: t.Array(BillingCycleSchema, {
      minItems: 1,
      maxItems: 3,
      description:
        'An array of billing cycles for trial billing and regular billing. A plan can have at most two trial cycles and only one regular cycle.',
    }),
    setup_fee: t.Optional(t.Intersect([MoneySchema, t.Unknown()])),
    name: t.Optional(
      t.String({
        pattern: "^[A-Za-z0-9() +',.:-]+$",
        minLength: 1,
        maxLength: 127,
        description: 'Name of the recurring plan.',
      }),
    ),
  },
  {
    title: 'order_billing_plan',
    description:
      'Metadata for merchant-managed recurring billing plans. Valid only during the saved payment method token or billing agreement creation.',
  },
)

export const ItemRequestSchema = t.Object(
  {
    name: t.String({
      pattern: '^[\\S\\s]*$',
      minLength: 1,
      maxLength: 3000,
      description:
        'The item name or title. <blockquote>This field supports up to 3000 characters, but <strong>any content beyond 127 characters (including spaces) will be truncated. The 127 character limit is reflected in the response</strong> representation of this field</blockquote>.',
    }),
    unit_amount: t.Intersect([MoneySchema, t.Unknown()]),
    tax: t.Optional(t.Intersect([MoneySchema, t.Unknown()])),
    quantity: t.String({
      pattern: '^[1-9][0-9]{0,9}$',
      minLength: 0,
      maxLength: 10,
      description: 'The item quantity. Must be a whole number.',
    }),
    description: t.Optional(
      t.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 4000,
        description:
          '<blockquote>This field supports up to 4000 characters, but <strong>any content beyond 2048 characters (including spaces) will be truncated. The 2048 character limit is reflected in the response</strong> representation of this field</blockquote>.',
      }),
    ),
    sku: t.Optional(
      t.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 127,
        description: 'The stock keeping unit (SKU) for the item.',
      }),
    ),
    url: t.Optional(
      t.String({
        format: 'uri',
        minLength: 1,
        maxLength: 2048,
        description:
          'The URL to the item being purchased. Visible to buyer and used in buyer experiences.',
      }),
    ),
    category: t.Optional(
      t.UnionEnum(['DIGITAL_GOODS', 'PHYSICAL_GOODS', 'DONATION'], {
        description: 'The item category type.',
        default: undefined,
      }),
    ),
    image_url: t.Optional(
      t.String({
        format: 'uri',
        minLength: 1,
        maxLength: 2048,
        description:
          "The URL of the item's image. File type and size restrictions apply. An image that violates these restrictions will not be honored.",
      }),
    ),
    upc: t.Optional(t.Intersect([UniversalProductCodeSchema, t.Unknown()])),
    billing_plan: t.Optional(OrderBillingPlanSchema),
  },
  { title: 'item_request', description: 'The details for the items to be purchased.' },
)

export const EmailAddressSchema = t.String({
  pattern:
    '^(?:[A-Za-z0-9!#$%&\'*+/=?^_`{|}~-]+(?:\\.[A-Za-z0-9!#$%&\'*+/=?^_`{|}~-]+)*|"(?:[\\x01-\\x08\\x0b\\x0c\\x0e-\\x1f\\x21\\x23-\\x5b\\x5d-\\x7f]|\\\\[\\x01-\\x09\\x0b\\x0c\\x0e-\\x7f])*")@(?:(?:[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?\\.)+[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?|\\[(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?|[A-Za-z0-9-]*[A-Za-z0-9]:(?:[\\x01-\\x08\\x0b\\x0c\\x0e-\\x1f\\x21-\\x5a\\x53-\\x7f]|\\\\[\\x01-\\x09\\x0b\\x0c\\x0e-\\x7f])+)\\])$',
  minLength: 3,
  maxLength: 254,
  description:
    'The internationalized email address.<blockquote><strong>Note:</strong> Up to 64 characters are allowed before and 255 characters are allowed after the <code>@</code> sign. However, the generally accepted maximum length for an email address is 254 characters. The pattern verifies that an unquoted <code>@</code> sign exists.</blockquote>',
})

export const ShippingTypeSchema = t.UnionEnum(
  ['SHIPPING', 'PICKUP', 'PICKUP_IN_STORE', 'PICKUP_FROM_PERSON'],
  {
    title: 'shipping_type',
    description: 'A classification for the method of purchase fulfillment.',
    default: 'SHIPPING',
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

export const ShippingOptionSchema = t.Object(
  {
    id: t.String({
      pattern: '^[\\S\\s]*$',
      minLength: 0,
      maxLength: 127,
      description: 'A unique ID that identifies a payer-selected shipping option.',
    }),
    label: t.String({
      pattern: '^[\\S\\s]*$',
      minLength: 0,
      maxLength: 127,
      description:
        "A description that the payer sees, which helps them choose an appropriate shipping option. For example, `Free Shipping`, `USPS Priority Shipping`, `Expédition prioritaire USPS`, or `USPS yōuxiān fā huò`. Localize this description to the payer's locale.",
    }),
    type: t.Optional(t.Intersect([ShippingTypeSchema, t.Unknown()])),
    amount: t.Optional(t.Intersect([MoneySchema, t.Unknown()])),
    selected: t.Boolean({
      description:
        'If the API request sets `selected = true`, it represents the shipping option that the payee or merchant expects to be pre-selected for the payer when they first view the `shipping.options` in the PayPal Checkout experience. As part of the response if a `shipping.option` contains `selected=true`, it represents the shipping option that the payer selected during the course of checkout with PayPal. Only one `shipping.option` can be set to `selected=true`.',
    }),
  },
  {
    title: 'shipping_option',
    description:
      'The options that the payee or merchant offers to the payer to ship or pick up their items.',
  },
)

export const ShippingDetailSchema = t.Object(
  {
    name: t.Optional(
      t.Intersect([
        NameSchema,
        t.Not(
          t.Union([t.Unknown(), t.Unknown(), t.Unknown(), t.Unknown(), t.Unknown(), t.Unknown()]),
          {
            description:
              'The name of the person to whom to ship the items. Supports only the `full_name` property.',
          },
        ),
      ]),
    ),
    email_address: t.Optional(t.Intersect([EmailAddressSchema, t.Unknown()])),
    phone_number: t.Optional(
      t.Intersect([
        PhoneSchema,
        t.Not(t.Unknown(), {
          description:
            'The phone number of the recipient of the shipped items, which may belong to either the payer, or an alternate contact, for delivery. [Format - canonical international [E.164 numbering plan](https://www.itu.int/rec/T-REC-E.164/en)]',
        }),
      ]),
    ),
    type: t.Optional(
      t.UnionEnum(['SHIPPING', 'PICKUP_IN_PERSON', 'PICKUP_IN_STORE', 'PICKUP_FROM_PERSON'], {
        title: 'Fulfillment Type',
        description:
          'A classification for the method of purchase fulfillment (e.g shipping, in-store pickup, etc). Either `type` or `options` may be present, but not both.',
        default: 'SHIPPING',
      }),
    ),
    options: t.Optional(
      t.Array(t.Intersect([ShippingOptionSchema, t.Unknown()]), {
        minItems: 0,
        maxItems: 30,
        description:
          'An array of shipping options that the payee or merchant offers to the payer to ship or pick up their items.',
      }),
    ),
    address: t.Optional(
      t.Intersect([
        AddressPortableSchema,
        t.Not(t.Union([t.Unknown(), t.Unknown(), t.Unknown(), t.Unknown()]), {
          description:
            'The address of the person to whom to ship the items. Supports only the `address_line_1`, `address_line_2`, `admin_area_1`, `admin_area_2`, `postal_code`, and `country_code` properties. `admin_area_1` is required for addresses located in Argentina, Brazil, China, Canada, India, Indonesia, Japan, Mexico, Thailand, and the United States.',
        }),
      ]),
    ),
  },
  { title: 'shipping_detail', description: 'The shipping details.' },
)

export const Level2CardProcessingDataSchema = t.Object(
  {
    invoice_id: t.Optional(
      t.String({
        pattern: '^[\\w‘\\-.,":;\\!?]*$',
        minLength: 1,
        maxLength: 127,
        description:
          'Use this field to pass a purchase identification value of up to 127 ASCII characters. The length of this field will be adjusted to meet network specifications (25chars for Visa and Mastercard, 17chars for Amex), and the original invoice ID will still be displayed in your existing reports.',
      }),
    ),
    tax_total: t.Optional(t.Intersect([MoneySchema, t.Unknown()])),
  },
  {
    title: 'level_2',
    description:
      'The level 2 card processing data collections. If your merchant account has been configured for Level 2 processing this field will be passed to the processor on your behalf. Please contact your PayPal Technical Account Manager to define level 2 data for your business.',
  },
)

export const ItemWithoutCategoryTaxOrAmountSchema = t.Object(
  {
    name: t.String({
      pattern: '^[\\S\\s]*$',
      minLength: 1,
      maxLength: 127,
      description: 'The item name or title.',
    }),
    quantity: t.String({
      pattern: '^[1-9][0-9]{0,9}$',
      minLength: 0,
      maxLength: 10,
      description: 'The item quantity. Must be a whole number.',
    }),
    description: t.Optional(
      t.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 2048,
        description: 'The detailed item description.',
      }),
    ),
    sku: t.Optional(
      t.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 127,
        description: 'The stock keeping unit (SKU) for the item.',
      }),
    ),
    url: t.Optional(
      t.String({
        format: 'uri',
        minLength: 1,
        maxLength: 2048,
        description:
          'The URL to the item being purchased. Visible to buyer and used in buyer experiences.',
      }),
    ),
    image_url: t.Optional(
      t.String({
        format: 'uri',
        minLength: 1,
        maxLength: 2048,
        description:
          "The URL of the item's image. File type and size restrictions apply. An image that violates these restrictions will not be honored.",
      }),
    ),
    upc: t.Optional(t.Intersect([UniversalProductCodeSchema, t.Unknown()])),
    billing_plan: t.Optional(OrderBillingPlanSchema),
  },
  { title: 'item', description: 'The details for the items to be purchased.' },
)

export const LineItemSchema = t.Intersect(
  [
    ItemWithoutCategoryTaxOrAmountSchema,
    t.Object({
      unit_amount: t.Optional(t.Intersect([MoneySchema, t.Unknown()])),
      tax: t.Optional(t.Intersect([MoneySchema, t.Unknown()])),
      commodity_code: t.Optional(
        t.String({
          pattern: "^[a-zA-Z0-9_'.-]*$",
          minLength: 1,
          maxLength: 12,
          description:
            'Code used to classify items purchased and track the total amount spent across various categories of products and services. Different corporate purchasing organizations may use different standards, but the United Nations Standard Products and Services Code (UNSPSC) is frequently used.',
        }),
      ),
      discount_amount: t.Optional(t.Intersect([MoneySchema, t.Unknown()])),
      total_amount: t.Optional(t.Intersect([MoneySchema, t.Unknown()])),
      unit_of_measure: t.Optional(
        t.String({
          pattern: "^[a-zA-Z0-9_'.-]*$",
          minLength: 1,
          maxLength: 12,
          description:
            'Unit of measure is a standard used to express the magnitude of a quantity in international trade. Most commonly used (but not limited to) examples are: Acre (ACR), Ampere (AMP), Centigram (CGM), Centimetre (CMT), Cubic inch (INQ), Cubic metre (MTQ), Fluid ounce (OZA), Foot (FOT), Hour (HUR), Item (ITM), Kilogram (KGM), Kilometre (KMT), Kilowatt (KWT), Liquid gallon (GLL), Liter (LTR), Pounds (LBS), Square foot (FTK).',
        }),
      ),
    }),
  ],
  {
    title: 'line_item',
    description:
      'The line items for this purchase. If your merchant account has been configured for Level 3 processing this field will be passed to the processor on your behalf.',
  },
)

export const Level3CardProcessingDataSchema = t.Object(
  {
    shipping_amount: t.Optional(t.Intersect([MoneySchema, t.Unknown()])),
    duty_amount: t.Optional(t.Intersect([MoneySchema, t.Unknown()])),
    discount_amount: t.Optional(t.Intersect([MoneySchema, t.Unknown()])),
    shipping_address: t.Optional(
      t.Intersect([
        AddressPortableSchema,
        t.Not(t.Union([t.Unknown(), t.Unknown(), t.Unknown(), t.Unknown()]), {
          description:
            'The address of the person to whom to ship the items. Supports only the `address_line_1`, `address_line_2`, `admin_area_1`, `admin_area_2`, `postal_code`, and `country_code` properties.',
        }),
      ]),
    ),
    ships_from_postal_code: t.Optional(
      t.String({
        pattern: "^[a-zA-Z0-9_'.-]*$",
        minLength: 1,
        maxLength: 60,
        description: 'Use this field to specify the postal code of the shipping location.',
      }),
    ),
    line_items: t.Optional(
      t.Array(t.Intersect([LineItemSchema, t.Unknown()]), {
        minItems: 1,
        maxItems: 100,
        description:
          'A list of the items that were purchased with this payment. If your merchant account has been configured for Level 3 processing this field will be passed to the processor on your behalf.',
      }),
    ),
  },
  {
    title: 'level_3',
    description:
      'The level 3 card processing data collections, If your merchant account has been configured for Level 3 processing this field will be passed to the processor on your behalf. Please contact your PayPal Technical Account Manager to define level 3 data for your business.',
  },
)

export const CardSupplementaryDataSchema = t.Object(
  {
    level_2: t.Optional(Level2CardProcessingDataSchema),
    level_3: t.Optional(Level3CardProcessingDataSchema),
  },
  {
    title: 'card_supplementary_data',
    description:
      'Merchants and partners can add Level 2 and 3 data to payments to reduce risk and payment processing costs. For more information about processing payments, see <a href="https://developer.paypal.com/docs/checkout/advanced/processing/">checkout</a> or <a href="https://developer.paypal.com/docs/multiparty/checkout/advanced/processing/">multiparty checkout</a>.',
  },
)

export const IpAddressSchema = t.String({
  pattern:
    '^(([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-zA-Z]|[a-zA-Z][a-zA-Z0-9\\-]*[a-zA-Z0-9])\\.)*([A-Za-z]|[A-Za-z][A-Za-z0-9\\-]*[A-Za-z0-9])$|^\\s*((([0-9A-Fa-f]{1,4}:){7}([0-9A-Fa-f]{1,4}|:))|(([0-9A-Fa-f]{1,4}:){6}(:[0-9A-Fa-f]{1,4}|((25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)(\\.(25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)){3})|:))|(([0-9A-Fa-f]{1,4}:){5}(((:[0-9A-Fa-f]{1,4}){1,2})|:((25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)(\\.(25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)){3})|:))|(([0-9A-Fa-f]{1,4}:){4}(((:[0-9A-Fa-f]{1,4}){1,3})|((:[0-9A-Fa-f]{1,4})?:((25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)(\\.(25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)){3}))|:))|(([0-9A-Fa-f]{1,4}:){3}(((:[0-9A-Fa-f]{1,4}){1,4})|((:[0-9A-Fa-f]{1,4}){0,2}:((25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)(\\.(25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)){3}))|:))|(([0-9A-Fa-f]{1,4}:){2}(((:[0-9A-Fa-f]{1,4}){1,5})|((:[0-9A-Fa-f]{1,4}){0,3}:((25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)(\\.(25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)){3}))|:))|(([0-9A-Fa-f]{1,4}:){1}(((:[0-9A-Fa-f]{1,4}){1,6})|((:[0-9A-Fa-f]{1,4}){0,4}:((25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)(\\.(25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)){3}))|:))|(:(((:[0-9A-Fa-f]{1,4}){1,7})|((:[0-9A-Fa-f]{1,4}){0,5}:((25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)(\\.(25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)){3}))|:)))(%.+)?\\s*$',
  minLength: 7,
  maxLength: 39,
  title: 'IP Address',
  description:
    'An Internet Protocol address (IP address). This address assigns a numerical label to each device that is connected to a computer network through the Internet Protocol. Supports IPv4 and IPv6 addresses.',
})

export const ParticipantMetadataSchema = t.Object(
  { ip_address: t.Optional(t.Intersect([IpAddressSchema, t.Unknown()])) },
  { title: 'participant_metadata', description: 'Profile information of the sender or receiver.' },
)

export const RiskSupplementaryDataSchema = t.Object(
  { customer: t.Optional(ParticipantMetadataSchema) },
  {
    title: 'risk_supplementary_data',
    description: 'Additional information necessary to evaluate the risk profile of a transaction.',
  },
)

export const SupplementaryDataSchema = t.Object(
  {
    card: t.Optional(t.Intersect([CardSupplementaryDataSchema, t.Unknown()])),
    risk: t.Optional(t.Intersect([RiskSupplementaryDataSchema, t.Unknown()])),
  },
  {
    title: 'supplementary_data',
    description:
      'Supplementary data about a payment. This object passes information that can be used to improve risk assessments and processing costs, for example, by providing Level 2 and Level 3 payment data.',
  },
)

export const PurchaseUnitRequestSchema = t.Object(
  {
    reference_id: t.Optional(
      t.String({
        pattern: '^[\\S\\s]*$',
        minLength: 1,
        maxLength: 256,
        description:
          'The API caller-provided external ID for the purchase unit. Required for multiple purchase units when you must update the order through `PATCH`. If you omit this value and the order contains only one purchase unit, PayPal sets this value to `default`.',
      }),
    ),
    amount: t.Intersect([AmountWithBreakdownSchema, t.Unknown()]),
    payee: t.Optional(t.Intersect([PayeeSchema, t.Unknown()])),
    payment_instruction: t.Optional(PaymentInstructionSchema),
    description: t.Optional(
      t.String({
        pattern: '^[\\S\\s]*$',
        minLength: 1,
        maxLength: 3000,
        description:
          '<blockquote>This field supports up to 3,000 characters, but <strong>any content beyond 127 characters (including spaces) will be truncated. The 127 character limit is reflected in the response</strong> representation of this field.</blockquote>The purchase description. The maximum length of the character is dependent on the type of characters used. The character length is specified assuming a US ASCII character. Depending on type of character; (e.g. accented character, Japanese characters) the number of characters that that can be specified as input might not equal the permissible max length.',
      }),
    ),
    custom_id: t.Optional(
      t.String({
        pattern: '^[\\S\\s]*$',
        minLength: 1,
        maxLength: 255,
        description:
          'The API caller-provided external ID. Used to reconcile client transactions with PayPal transactions. Appears in transaction and settlement reports but is not visible to the payer.',
      }),
    ),
    invoice_id: t.Optional(
      t.String({
        pattern: '^[\\S\\s]*$',
        minLength: 1,
        maxLength: 127,
        description:
          "The API caller-provided external invoice number for this order. Appears in both the payer's transaction history and the emails that the payer receives. invoice_id values are required to be unique within each merchant account by default. Although the uniqueness validation is configurable, disabling this behavior will remove the account's ability to use invoice_id in other APIs as an identifier. It is highly recommended to keep a unique invoice_id for each Order.",
      }),
    ),
    soft_descriptor: t.Optional(
      t.String({
        pattern: '^[\\S\\s]*$',
        minLength: 1,
        maxLength: 1000,
        description:
          '<blockquote>This field supports up to 127 characters, but <strong>any content beyond 22 characters (including spaces) will be truncated. The 22 character limit is reflected in the response</strong> representation of this field.</blockquote>The soft descriptor is the dynamic text used to construct the statement descriptor that appears on a payer\'s card statement.<br><br>If an Order is paid using the "PayPal Wallet", the statement descriptor will appear in following format on the payer\'s card statement: <code><var>PAYPAL_prefix</var>+(space)+<var>merchant_descriptor</var>+(space)+ <var>soft_descriptor</var></code><blockquote><strong>Note:</strong> The merchant descriptor is the descriptor of the merchant’s payment receiving preferences which can be seen by logging into the merchant account https://www.sandbox.paypal.com/businessprofile/settings/info/edit</blockquote>The <code>PAYPAL</code> prefix uses 8 characters. Only the first 22 characters will be displayed in the statement. <br>For example, if:<ul><li>The PayPal prefix toggle is <code>PAYPAL *</code>.</li><li>The merchant descriptor in the profile is <code>Janes Gift</code>.</li><li>The soft descriptor is <code>800-123-1234</code>.</li></ul>Then, the statement descriptor on the card is <code>PAYPAL * Janes Gift 80</code>.',
      }),
    ),
    items: t.Optional(
      t.Array(t.Intersect([ItemRequestSchema, t.Unknown()]), {
        minItems: 0,
        maxItems: 32767,
        description: 'An array of items that the customer purchases from the merchant.',
      }),
    ),
    shipping: t.Optional(t.Intersect([ShippingDetailSchema, t.Unknown()])),
    supplementary_data: t.Optional(t.Intersect([SupplementaryDataSchema, t.Unknown()])),
  },
  {
    title: 'Purchase Unit Request',
    description:
      'The purchase unit request. Includes required information for the payment contract.',
  },
)

export const LanguageSchema = t.String({
  pattern: '^[a-z]{2}(?:-[A-Z][a-z]{3})?(?:-(?:[A-Z]{2}|[0-9]{3}))?$',
  minLength: 2,
  maxLength: 10,
  description:
    'The [language tag](https://tools.ietf.org/html/bcp47#section-2) for the language in which to localize the error-related strings, such as messages, issues, and suggested actions. The tag is made up of the [ISO 639-2 language code](https://www.loc.gov/standards/iso639-2/php/code_list.php), the optional [ISO-15924 script tag](https://www.unicode.org/iso15924/codelists.html), and the [ISO-3166 alpha-2 country code](/api/rest/reference/country-codes/) or [M49 region code](https://unstats.un.org/unsd/methodology/m49/).',
})

export const UrlSchema = t.String({
  format: 'uri',
  minLength: 0,
  maxLength: 2147483647,
  description: 'Describes the URL.',
})

export const ExperienceContextBaseSchema = t.Object(
  {
    brand_name: t.Optional(
      t.String({
        pattern: '^.*$',
        minLength: 1,
        maxLength: 127,
        description:
          'The label that overrides the business name in the PayPal account on the PayPal site. The pattern is defined by an external party and supports Unicode.',
      }),
    ),
    locale: t.Optional(t.Intersect([LanguageSchema, t.Unknown()])),
    shipping_preference: t.Optional(
      t.UnionEnum(['GET_FROM_FILE', 'NO_SHIPPING', 'SET_PROVIDED_ADDRESS'], {
        description: 'The location from which the shipping address is derived.',
        default: 'GET_FROM_FILE',
      }),
    ),
    return_url: t.Optional(t.Intersect([UrlSchema, t.Unknown()])),
    cancel_url: t.Optional(t.Intersect([UrlSchema, t.Unknown()])),
  },
  {
    title: 'experience_context_base',
    description: 'Customizes the payer experience during the approval process for the payment.',
  },
)

export const InstrumentIdSchema = t.String({
  pattern: '^[A-Za-z0-9-_.+=]+$',
  minLength: 1,
  maxLength: 256,
  description: 'The identifier of the instrument.',
})

export const DateYearMonthSchema = t.String({
  pattern: '^[0-9]{4}-(0[1-9]|1[0-2])$',
  minLength: 7,
  maxLength: 7,
  description:
    'The year and month, in ISO-8601 `YYYY-MM` date format. See [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
})

export const CardBrandSchema = t.UnionEnum(
  [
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
  ],
  {
    title: 'card_brand',
    description: 'The card network or brand. Applies to credit, debit, gift, and payment cards.',
    default: undefined,
  },
)

export const CardTypeSchema = t.UnionEnum(['CREDIT', 'DEBIT', 'PREPAID', 'STORE', 'UNKNOWN'], {
  title: 'card_type',
  description: 'Type of card. i.e Credit, Debit and so on.',
  default: undefined,
})

export const EciFlagSchema = t.UnionEnum(
  [
    'MASTERCARD_NON_3D_SECURE_TRANSACTION',
    'MASTERCARD_ATTEMPTED_AUTHENTICATION_TRANSACTION',
    'MASTERCARD_FULLY_AUTHENTICATED_TRANSACTION',
    'FULLY_AUTHENTICATED_TRANSACTION',
    'ATTEMPTED_AUTHENTICATION_TRANSACTION',
    'NON_3D_SECURE_TRANSACTION',
  ],
  {
    description:
      'Electronic Commerce Indicator (ECI). The ECI value is part of the 2 data elements that indicate the transaction was processed electronically. This should be passed on the authorization transaction to the Gateway/Processor.',
    default: undefined,
  },
)

export const EnrolledSchema = t.UnionEnum(['Y', 'N', 'U', 'B'], {
  description: 'Status of Authentication eligibility.',
  default: undefined,
})

export const ParesStatusSchema = t.UnionEnum(['Y', 'N', 'U', 'A', 'C', 'R', 'D', 'I'], {
  description: "Transactions status result identifier. The outcome of the issuer's authentication.",
  default: undefined,
})

export const MerchantPartnerCustomerIdSchema = t.String({
  pattern: '^[0-9a-zA-Z_-]+$',
  minLength: 1,
  maxLength: 22,
  title: 'merchant_partner_customer_id',
  description: 'The unique ID for a customer generated by PayPal.',
})

export const CustomerSchema = t.Object(
  {
    id: t.Optional(MerchantPartnerCustomerIdSchema),
    email_address: t.Optional(t.Intersect([EmailSchema, t.Unknown()])),
    phone: t.Optional(t.Intersect([PhoneWithTypeSchema, t.Unknown()])),
    name: t.Optional(
      t.Intersect([
        NameSchema,
        t.Not(t.Union([t.Unknown(), t.Unknown(), t.Unknown(), t.Unknown(), t.Unknown()]), {
          description:
            'The full name of the customer as provided to the merchant or on file with the merchant.',
        }),
      ]),
    ),
  },
  {
    title: 'customer',
    description:
      'This object represents a merchant’s customer, allowing them to store contact details, and track all payments associated with the same customer.',
  },
)

export const CardCustomerSchema = t.Intersect(
  [
    CustomerSchema,
    t.Object({
      merchant_customer_id: t.Optional(
        t.String({
          pattern: '^[0-9a-zA-Z-_.^*$@#]+$',
          minLength: 1,
          maxLength: 64,
          description:
            'Merchants and partners may already have a data-store where their customer information is persisted. Use merchant_customer_id to associate the PayPal-generated customer.id to your representation of a customer.',
        }),
      ),
    }),
  ],
  {
    title: 'card_customer',
    description: "The details about a customer in PayPal's system of record.",
  },
)

export const StoreInVaultInstructionSchema = t.Literal('ON_SUCCESS', {
  title: 'store_in_vault_instruction',
  description: 'Defines how and when the payment source gets vaulted.',
})

export const VaultInstructionBaseSchema = t.Object(
  { store_in_vault: t.Optional(StoreInVaultInstructionSchema) },
  {
    title: 'vault_instruction_base',
    description:
      'Basic vault instruction specification that can be extended by specific payment sources that supports vaulting.',
  },
)

export const CardVerificationSchema = t.Object(
  {
    method: t.Optional(
      t.UnionEnum(['SCA_ALWAYS', 'SCA_WHEN_REQUIRED', '3D_SECURE', 'AVS_CVV'], {
        title: 'card_verification',
        description: 'The method used for card verification.',
        default: 'SCA_WHEN_REQUIRED',
      }),
    ),
  },
  {
    title: 'Card Verification',
    description:
      'The API caller can opt in to verify the card through PayPal offered verification services (e.g. Smart Dollar Auth, 3DS).',
  },
)

export const CardAttributesSchema = t.Object(
  {
    customer: t.Optional(CardCustomerSchema),
    vault: t.Optional(t.Intersect([VaultInstructionBaseSchema, t.Unknown()])),
    verification: t.Optional(t.Intersect([CardVerificationSchema, t.Unknown()])),
  },
  {
    title: 'card_attributes',
    description: 'Additional attributes associated with the use of this card.',
  },
)

export const CardSchema = t.Object(
  {
    id: t.Optional(t.Intersect([InstrumentIdSchema, t.Unknown()])),
    name: t.Optional(
      t.String({
        pattern: '^.{1,300}$',
        minLength: 1,
        maxLength: 300,
        description: "The card holder's name as it appears on the card.",
      }),
    ),
    number: t.Optional(
      t.String({
        pattern: '^[0-9]{13,19}$',
        minLength: 13,
        maxLength: 19,
        description: 'The primary account number (PAN) for the payment card.',
      }),
    ),
    expiry: t.Optional(t.Intersect([DateYearMonthSchema, t.Unknown()])),
    security_code: t.Optional(
      t.String({
        pattern: '^[0-9]{3,4}$',
        minLength: 3,
        maxLength: 4,
        description:
          'The three- or four-digit security code of the card. Also known as the CVV, CVC, CVN, CVE, or CID. This parameter cannot be present in the request when `payment_initiator=MERCHANT`.',
      }),
    ),
    last_digits: t.ReadonlyOptional(
      t.String({
        pattern: '^[0-9]{2,4}$',
        minLength: 2,
        maxLength: 4,
        description: 'The last digits of the payment card.',
        readOnly: true,
      }),
    ),
    card_type: t.Optional(t.Intersect([CardBrandSchema, t.Unknown()])),
    type: t.Optional(t.Intersect([CardTypeSchema, t.Unknown()])),
    brand: t.Optional(t.Intersect([CardBrandSchema, t.Unknown()])),
    billing_address: t.Optional(
      t.Intersect([
        AddressPortableSchema,
        t.Not(t.Union([t.Unknown(), t.Unknown(), t.Unknown(), t.Unknown()]), {
          description:
            'The billing address for this card. Supports only the `address_line_1`, `address_line_2`, `admin_area_1`, `admin_area_2`, `postal_code`, and `country_code` properties.',
        }),
      ]),
    ),
    attributes: t.Optional(t.Intersect([CardAttributesSchema, t.Unknown()])),
  },
  {
    title: 'card',
    description: 'The payment card to use to fund a payment. Can be a credit or debit card.',
  },
)

export const VaultIdSchema = t.String({
  pattern: '^[0-9a-zA-Z_-]+$',
  minLength: 1,
  maxLength: 255,
  title: 'vault_id',
  description:
    "The PayPal-generated ID for the vaulted payment source. This ID should be stored on the merchant's server so the saved payment source can be used for future transactions.",
})

export const SingleUseTokenSchema = t.String({
  pattern: '^[0-9a-zA-Z_-]+$',
  minLength: 1,
  maxLength: 255,
  title: 'single_use_token',
  description:
    'The PayPal-generated, short-lived, one-time-use token, used to communicate payment information to PayPal for transaction processing.',
})

export const PaymentInitiatorSchema = t.UnionEnum(['CUSTOMER', 'MERCHANT'], {
  title: 'payment_initiator',
  description: 'The person or party who initiated or triggered the payment.',
  default: undefined,
})

export const StoredPaymentSourcePaymentTypeSchema = t.UnionEnum(
  ['ONE_TIME', 'RECURRING', 'UNSCHEDULED'],
  {
    title: 'stored_payment_source_payment_type',
    description: 'Indicates the type of the stored payment_source payment.',
    default: undefined,
  },
)

export const StoredPaymentSourceUsageTypeSchema = t.UnionEnum(['FIRST', 'SUBSEQUENT', 'DERIVED'], {
  title: 'stored_payment_source_usage_type',
  description:
    'Indicates if this is a `first` or `subsequent` payment using a stored payment source (also referred to as stored credential or card on file).',
  default: 'DERIVED',
})

export const NetworkTransactionSchema = t.Object(
  {
    id: t.Optional(
      t.String({
        pattern: "^[a-zA-Z0-9-_@.:&+=*^'~#!$%()]+$",
        minLength: 9,
        maxLength: 36,
        description:
          'Transaction reference id returned by the scheme. For Visa and Amex, this is the "Tran id" field in response. For MasterCard, this is the "BankNet reference id" field in response. For Discover, this is the "NRID" field in response. The pattern we expect for this field from Visa/Amex/CB/Discover is numeric, Mastercard/BNPP is alphanumeric and Paysecure is alphanumeric with special character -.',
      }),
    ),
    date: t.Optional(
      t.String({
        pattern: '^[0-9]+$',
        minLength: 4,
        maxLength: 4,
        description:
          'The date that the transaction was authorized by the scheme. This field may not be returned for all networks. MasterCard refers to this field as "BankNet reference date". For some specific networks, such as MasterCard and Discover, this date field is mandatory when the `previous_network_transaction_reference_id` is passed.',
      }),
    ),
    network: t.Optional(t.Intersect([CardBrandSchema, t.Unknown()])),
    acquirer_reference_number: t.Optional(
      t.String({
        pattern: '^[a-zA-Z0-9]+$',
        minLength: 1,
        maxLength: 36,
        description:
          'Reference ID issued for the card transaction. This ID can be used to track the transaction across processors, card brands and issuing banks.',
      }),
    ),
  },
  {
    title: 'network_transaction',
    description: 'Reference values used by the card network to identify a transaction.',
  },
)

export const NetworkTransactionReferenceSchema = NetworkTransactionSchema

export const CardStoredCredentialSchema = t.Object(
  {
    payment_initiator: PaymentInitiatorSchema,
    payment_type: StoredPaymentSourcePaymentTypeSchema,
    usage: t.Optional(StoredPaymentSourceUsageTypeSchema),
    previous_network_transaction_reference: t.Optional(NetworkTransactionReferenceSchema),
  },
  {
    title: 'card_stored_credential',
    description:
      'Provides additional details to process a payment using a `card` that has been stored or is intended to be stored (also referred to as stored_credential or card-on-file).<br/>Parameter compatibility:<br/><ul><li>`payment_type=ONE_TIME` is compatible only with `payment_initiator=CUSTOMER`.</li><li>`usage=FIRST` is compatible only with `payment_initiator=CUSTOMER`.</li><li>`previous_transaction_reference` or `previous_network_transaction_reference` is compatible only with `payment_initiator=MERCHANT`.</li><li>Only one of the parameters - `previous_transaction_reference` and `previous_network_transaction_reference` - can be present in the request.</li></ul>',
  },
)

export const NetworkTokenRequestSchema = t.Object(
  {
    number: t.String({
      pattern: '^[0-9]{13,19}$',
      minLength: 13,
      maxLength: 19,
      description: 'Third party network token number.',
    }),
    expiry: t.Intersect([DateYearMonthSchema, t.Unknown()]),
    cryptogram: t.Optional(
      t.String({
        pattern: '^.*$',
        minLength: 28,
        maxLength: 32,
        description:
          "An Encrypted one-time use value that's sent along with Network Token. This field is not required to be present for recurring transactions.",
      }),
    ),
    eci_flag: t.Optional(EciFlagSchema),
    token_requestor_id: t.Optional(
      t.String({
        pattern: '^[0-9A-Z_]+$',
        minLength: 1,
        maxLength: 11,
        description:
          'A TRID, or a Token Requestor ID, is an identifier used by merchants to request network tokens from card networks. A TRID is a precursor to obtaining a network token for a credit card primary account number (PAN), and will aid in enabling secure card on file (COF) payments and reducing fraud.',
      }),
    ),
  },
  { title: 'network_token', description: 'The Third Party Network token used to fund a payment.' },
)

export const CardExperienceContextSchema = t.Object(
  {
    return_url: t.Optional(
      t.Intersect([
        UrlSchema,
        t.String({
          format: 'uri',
          minLength: 10,
          maxLength: 4000,
          description:
            'The URL where the customer will be redirected upon successfully completing the 3DS challenge.',
        }),
      ]),
    ),
    cancel_url: t.Optional(
      t.Intersect([
        UrlSchema,
        t.String({
          format: 'uri',
          minLength: 10,
          maxLength: 4000,
          description:
            'The URL where the customer will be redirected upon cancelling the 3DS challenge.',
        }),
      ]),
    ),
  },
  {
    title: 'card_experience_context',
    description: 'Customizes the payer experience during the 3DS Approval for payment.',
  },
)

export const CardRequestSchema = t.Intersect(
  [
    t.Intersect([
      CardSchema,
      t.Not(t.Union([t.Unknown(), t.Unknown(), t.Unknown(), t.Unknown(), t.Unknown()])),
    ]),
    t.Object({
      vault_id: t.Optional(t.Intersect([VaultIdSchema, t.Unknown()])),
      single_use_token: t.Optional(t.Intersect([SingleUseTokenSchema, t.Unknown()])),
      stored_credential: t.Optional(CardStoredCredentialSchema),
      network_token: t.Optional(t.Intersect([NetworkTokenRequestSchema, t.Unknown()])),
      experience_context: t.Optional(t.Intersect([CardExperienceContextSchema, t.Unknown()])),
    }),
  ],
  {
    title: 'card_request',
    description:
      'The payment card to use to fund a payment. Can be a credit or debit card.<blockquote><strong>Note:</strong> Passing card number, cvv and expiry directly via the API requires <a href="https://www.pcisecuritystandards.org/pci_security/completing_self_assessment"> PCI SAQ D compliance</a>. <br>*PayPal offers a mechanism by which you do not have to take on the <strong>PCI SAQ D</strong> burden by using hosted fields - refer to <a href="https://developer.paypal.com/docs/checkout/advanced/integrate/">this Integration Guide</a>*.</blockquote>',
  },
)

export const TokenSchema = t.Object(
  {
    id: t.String({
      pattern: '^[0-9a-zA-Z_-]+$',
      minLength: 1,
      maxLength: 255,
      description: 'The PayPal-generated ID for the token.',
    }),
    type: t.Literal('BILLING_AGREEMENT', {
      description: 'The tokenization method that generated the ID.',
    }),
  },
  { title: 'token', description: 'The tokenized payment source to fund a payment.' },
)

export const V3VaultInstructionBaseSchema = t.Object(
  { store_in_vault: StoreInVaultInstructionSchema },
  {
    title: 'v3_vault_instruction_base',
    description:
      'Base vaulting specification. The object can be extended for specific use cases within each payment_source that supports vaulting.',
  },
)

export const PayeePaymentMethodPreferenceSchema = t.UnionEnum(
  ['UNRESTRICTED', 'IMMEDIATE_PAYMENT_REQUIRED'],
  {
    title: 'payee_payment_method_preference',
    description: 'The merchant-preferred payment methods.',
    default: 'UNRESTRICTED',
  },
)

export const PaypalWalletCustomerSchema = t.Intersect(
  [
    CustomerSchema,
    t.Object({
      merchant_customer_id: t.Optional(
        t.String({
          pattern: '^[0-9a-zA-Z-_.^*$@#]+$',
          minLength: 1,
          maxLength: 64,
          description:
            'Merchants and partners may already have a data-store where their customer information is persisted. Use merchant_customer_id to associate the PayPal-generated customer.id to your representation of a customer.',
        }),
      ),
    }),
  ],
  {
    title: 'paypal_wallet_customer',
    description: "The details about a customer in PayPal's system of record.",
  },
)

export const AccountId2Schema = t.String({
  pattern: '^[2-9A-HJ-NP-Z]{13}$',
  minLength: 13,
  maxLength: 13,
  description:
    'The PayPal payer ID, which is a masked version of the PayPal account number intended for use with third parties. The account number is reversibly encrypted and a proprietary variant of Base32 is used to encode the result.',
})

export const VaultPaypalWalletBaseSchema = t.Intersect(
  [
    VaultInstructionBaseSchema,
    t.Object({
      description: t.Optional(
        t.String({
          pattern: '^[\\S\\s]*$',
          minLength: 1,
          maxLength: 128,
          description:
            'The description displayed to PayPal consumer on the approval flow for PayPal, as well as on the PayPal payment token management experience on PayPal.com.',
        }),
      ),
      usage_pattern: t.Optional(
        t.UnionEnum(
          [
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
          ],
          {
            title: 'PayPal Payment Token Usage Pattern',
            description: 'Expected business/pricing model for the billing agreement.',
            default: undefined,
          },
        ),
      ),
      shipping: t.Optional(
        t.Intersect([
          ShippingDetailSchema,
          t.Not(t.Unknown(), { description: 'The shipping address for the Payer.' }),
        ]),
      ),
      usage_type: t.Optional(
        t.UnionEnum(['MERCHANT', 'PLATFORM'], {
          title: 'PayPal Payment Token Usage Type',
          description: 'The usage type associated with the PayPal payment token.',
          default: undefined,
        }),
      ),
      customer_type: t.Optional(
        t.UnionEnum(['CONSUMER', 'BUSINESS'], {
          title: 'PayPal Payment Token Customer Type',
          description:
            'The customer type associated with the PayPal payment token. This is to indicate whether the customer acting on the merchant / platform is either a business or a consumer.',
          default: 'CONSUMER',
        }),
      ),
      permit_multiple_payment_tokens: t.Optional(
        t.Boolean({
          description:
            'Create multiple payment tokens for the same payer, merchant/platform combination. Use this when the customer has not logged in at merchant/platform. The payment token thus generated, can then also be used to create the customer account at merchant/platform. Use this also when multiple payment tokens are required for the same payer, different customer at merchant/platform. This helps to identify customers distinctly even though they may share the same PayPal account. This only applies to PayPal payment source.',
          default: false,
        }),
      ),
    }),
  ],
  {
    title: 'vault_paypal_wallet_base',
    description:
      'Resource consolidating common request and response attributes for vaulting PayPal Wallet.',
  },
)

export const ChargePatternSchema = t.UnionEnum(
  [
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
  ],
  { description: 'Expected business/pricing model for the billing agreement.', default: undefined },
)

export const PaypalWalletAttributesSchema = t.Object(
  {
    customer: t.Optional(PaypalWalletCustomerSchema),
    vault: t.Optional(
      t.Intersect([
        VaultPaypalWalletBaseSchema,
        t.Not(t.Unknown(), {
          description:
            'Attributes used to provide the instructions during vaulting of the PayPal Wallet.',
        }),
      ]),
    ),
  },
  {
    title: 'paypal_wallet_attributes',
    description: 'Additional attributes associated with the use of this PayPal Wallet.',
  },
)

export const NativeAppContextSchema = t.Object(
  {
    os_type: t.ReadonlyOptional(
      t.UnionEnum(['ANDROID', 'IOS', 'OTHER'], {
        description: 'Operating System type of the device that the buyer is using.',
        readOnly: true,
        default: undefined,
      }),
    ),
    os_version: t.ReadonlyOptional(
      t.String({
        pattern: '^.*$',
        minLength: 1,
        maxLength: 64,
        description: 'Operating System version of the device that the buyer is using.',
        readOnly: true,
      }),
    ),
  },
  {
    title: 'App Switch Preferences on Native App',
    description:
      "Merchant provided, buyer's native app preferences to app switch to the PayPal consumer app.",
  },
)

export const MobileWebContextSchema = t.Object(
  {
    return_flow: t.ReadonlyOptional(
      t.UnionEnum(['AUTO', 'MANUAL'], {
        description:
          'Merchant preference on how the buyer can navigate back to merchant website post approving the transaction on the PayPal App.',
        default: 'AUTO',
        readOnly: true,
      }),
    ),
    buyer_user_agent: t.Optional(
      t.String({
        pattern: '^.*$',
        minLength: 1,
        maxLength: 512,
        description:
          "User agent from the request originating from the buyer's device. This will be used to identify the buyer's operating system and browser versions. NOTE: Merchants must not alter or modify the buyer's device user agent.",
      }),
    ),
  },
  {
    title: 'Mobile Web App Switch Context',
    description: "Buyer's mobile web browser context to app switch to the PayPal consumer app.",
  },
)

export const AppSwitchContextSchema = t.Object(
  {
    native_app: t.Optional(NativeAppContextSchema),
    mobile_web: t.Optional(MobileWebContextSchema),
  },
  {
    title: 'Merchant App Switch Details & Preferences',
    description:
      "Merchant provided details of the native app or mobile web browser to facilitate buyer's app switch to the PayPal consumer app.",
  },
)

export const BillingAgreementIdSchema = t.String({
  pattern: '^[a-zA-Z0-9-]+$',
  minLength: 2,
  maxLength: 128,
  title: 'billing_agreement_id',
  description:
    'The PayPal billing agreement ID. References an approved recurring payment for goods or services.',
})

export const CallbackConfigurationSchema = t.Object(
  {
    callback_events: t.Array(
      t.UnionEnum(['SHIPPING_ADDRESS', 'SHIPPING_OPTIONS'], {
        title: 'callback events',
        description: 'CallBack event.',
        default: undefined,
      }),
      {
        minItems: 1,
        maxItems: 5,
        uniqueItems: true,
        description:
          'An array of callback events merchant can subscribe to for the corresponding callback url.',
      },
    ),
    callback_url: t.String({
      format: 'uri',
      minLength: 10,
      maxLength: 2040,
      description:
        'Merchant provided CallBack url.PayPal/Venmo will use this url to call the merchant back when the events occur .PayPal/Venmo expects a secured url usually in the https format.merchant can append the cart id or other params part of the url as query or path params.',
    }),
  },
  {
    title: 'callback_configuration',
    description: 'CallBack Configuration that the merchant can provide to PayPal/Venmo.',
  },
)

export const PaypalWalletExperienceContextSchema = t.Object(
  {
    brand_name: t.Optional(
      t.String({
        pattern: '^.*$',
        minLength: 1,
        maxLength: 127,
        description:
          'The label that overrides the business name in the PayPal account on the PayPal site. The pattern is defined by an external party and supports Unicode.',
      }),
    ),
    locale: t.Optional(t.Intersect([LanguageSchema, t.Unknown()])),
    shipping_preference: t.Optional(
      t.UnionEnum(['GET_FROM_FILE', 'NO_SHIPPING', 'SET_PROVIDED_ADDRESS'], {
        description: 'The location from which the shipping address is derived.',
        default: 'GET_FROM_FILE',
      }),
    ),
    contact_preference: t.Optional(
      t.UnionEnum(['NO_CONTACT_INFO', 'UPDATE_CONTACT_INFO', 'RETAIN_CONTACT_INFO'], {
        description:
          "The preference to display the contact information (buyer’s shipping email & phone number) on PayPal's checkout for easy merchant-buyer communication.",
        default: 'NO_CONTACT_INFO',
      }),
    ),
    return_url: t.Optional(t.Intersect([UrlSchema, t.Unknown()])),
    cancel_url: t.Optional(t.Intersect([UrlSchema, t.Unknown()])),
    app_switch_context: t.Optional(t.Intersect([AppSwitchContextSchema, t.Unknown()])),
    landing_page: t.Optional(
      t.UnionEnum(['LOGIN', 'GUEST_CHECKOUT', 'NO_PREFERENCE', 'BILLING'], {
        description: 'The type of landing page to show on the PayPal site for customer checkout.',
        default: 'NO_PREFERENCE',
      }),
    ),
    user_action: t.Optional(
      t.UnionEnum(['CONTINUE', 'PAY_NOW'], {
        description:
          'Configures a <strong>Continue</strong> or <strong>Pay Now</strong> checkout flow.',
        default: 'CONTINUE',
      }),
    ),
    payment_method_preference: t.Optional(
      t.UnionEnum(['UNRESTRICTED', 'IMMEDIATE_PAYMENT_REQUIRED'], {
        description: 'The merchant-preferred payment methods.',
        default: 'UNRESTRICTED',
      }),
    ),
    order_update_callback_config: t.Optional(
      t.Intersect([CallbackConfigurationSchema, t.Unknown()]),
    ),
  },
  {
    title: 'paypal_wallet_experience_context',
    description:
      'Customizes the payer experience during the approval process for payment with PayPal.<blockquote><strong>Note:</strong> Partners and Marketplaces might configure <code>brand_name</code> and <code>shipping_preference</code> during partner account setup, which overrides the request values.</blockquote>',
  },
)

export const PaypalWalletStoredCredentialSchema = t.Object(
  {
    payment_initiator: PaymentInitiatorSchema,
    charge_pattern: t.Optional(t.Intersect([ChargePatternSchema, t.Unknown()])),
    usage_pattern: t.Optional(ChargePatternSchema),
    usage: t.Optional(StoredPaymentSourceUsageTypeSchema),
  },
  {
    title: 'paypal_wallet_stored_credential',
    description:
      'Provides additional details to process a payment using the PayPal wallet billing agreement or a vaulted payment method that has been stored or is intended to be stored.',
  },
)

export const PaypalWalletSchema = t.Object(
  {
    vault_id: t.Optional(t.Intersect([VaultIdSchema, t.Unknown()])),
    email_address: t.Optional(t.Intersect([EmailSchema, t.Unknown()])),
    name: t.Optional(
      t.Intersect([
        NameSchema,
        t.Not(t.Union([t.Unknown(), t.Unknown(), t.Unknown(), t.Unknown(), t.Unknown()]), {
          description:
            'The name of the PayPal account holder. Supports only the `given_name` and `surname` properties.',
        }),
      ]),
    ),
    phone: t.Optional(t.Intersect([PhoneWithTypeSchema, t.Unknown()])),
    birth_date: t.Optional(t.Intersect([DateNoTimeSchema, t.Unknown()])),
    tax_info: t.Optional(t.Intersect([TaxInfoSchema, t.Unknown()])),
    address: t.Optional(
      t.Intersect([
        AddressPortableSchema,
        t.Not(t.Union([t.Unknown(), t.Unknown(), t.Unknown(), t.Unknown()]), {
          description:
            'The address of the PayPal account holder. Supports only the `address_line_1`, `address_line_2`, `admin_area_1`, `admin_area_2`, `postal_code`, and `country_code` properties. Also referred to as the billing address of the customer.',
        }),
      ]),
    ),
    attributes: t.Optional(t.Intersect([PaypalWalletAttributesSchema, t.Unknown()])),
    experience_context: t.Optional(PaypalWalletExperienceContextSchema),
    billing_agreement_id: t.Optional(BillingAgreementIdSchema),
    stored_credential: t.Optional(PaypalWalletStoredCredentialSchema),
  },
  {
    title: 'paypal_wallet',
    description: 'A resource that identifies a PayPal Wallet is used for payment.',
  },
)

export const FullNameSchema = t.String({
  pattern: '^[\\S\\s]*$',
  minLength: 3,
  maxLength: 300,
  title: 'name',
  description: 'The full name representation like Mr J Smith.',
})

export const BancontactRequestSchema = t.Object(
  {
    name: t.Intersect([FullNameSchema, t.Unknown()]),
    country_code: t.Intersect([CountryCode2Schema, t.Unknown()]),
    experience_context: t.Optional(t.Intersect([ExperienceContextBaseSchema, t.Unknown()])),
  },
  { title: 'bancontact_request', description: 'Information needed to pay using Bancontact.' },
)

export const BlikExperienceContextSchema = t.Intersect(
  [
    ExperienceContextBaseSchema,
    t.Object({
      consumer_ip: t.Optional(t.Intersect([IpAddressSchema, t.Unknown()])),
      consumer_user_agent: t.Optional(
        t.String({
          pattern: '^.*$',
          minLength: 1,
          maxLength: 256,
          description:
            "The payer's User Agent. For example, Mozilla/5.0 (Macintosh; Intel Mac OS X x.y; rv:42.0).",
        }),
      ),
    }),
  ],
  {
    title: 'blik_experience_context',
    description:
      'Customizes the payer experience during the approval process for the BLIK payment.',
  },
)

export const BlikSeamlessSchema = t.Object(
  {
    auth_code: t.String({
      pattern: '^[0-9]{6}$',
      minLength: 6,
      maxLength: 6,
      description: 'The 6-digit code used to authenticate a consumer within BLIK.',
    }),
  },
  { title: 'blik_level_0', description: 'Information used to pay using BLIK level_0 flow.' },
)

export const BlikOneClickSchema = t.Object(
  {
    auth_code: t.Optional(
      t.String({
        pattern: '^[0-9]{6}$',
        minLength: 6,
        maxLength: 6,
        description: 'The 6-digit code used to authenticate a consumer within BLIK.',
      }),
    ),
    consumer_reference: t.String({
      pattern: '^[ -~]{3,64}$',
      minLength: 3,
      maxLength: 64,
      description:
        'The merchant generated, unique reference serving as a primary identifier for accounts connected between Blik and a merchant.',
    }),
    alias_label: t.Optional(
      t.String({
        pattern: '^[ -~]{8,35}$',
        minLength: 8,
        maxLength: 35,
        description:
          'A bank defined identifier used as a display name to allow the payer to differentiate between multiple registered bank accounts.',
      }),
    ),
    alias_key: t.Optional(
      t.String({
        pattern: '^[0-9]+$',
        minLength: 1,
        maxLength: 19,
        description:
          'A Blik-defined identifier for a specific Blik-enabled bank account that is associated with a given merchant. Used only in conjunction with a Consumer Reference.',
      }),
    ),
  },
  { title: 'blik_one_click', description: 'Information used to pay using BLIK one-click flow.' },
)

export const BlikRequestSchema = t.Object(
  {
    name: t.Intersect([FullNameSchema, t.Unknown()]),
    country_code: t.Intersect([CountryCode2Schema, t.Unknown()]),
    email: t.Optional(t.Intersect([EmailAddressSchema, t.Unknown()])),
    experience_context: t.Optional(t.Intersect([BlikExperienceContextSchema, t.Unknown()])),
    level_0: t.Optional(t.Intersect([BlikSeamlessSchema, t.Unknown()])),
    one_click: t.Optional(t.Intersect([BlikOneClickSchema, t.Unknown()])),
  },
  { title: 'blik_request', description: 'Information needed to pay using BLIK.' },
)

export const EpsRequestSchema = t.Object(
  {
    name: t.Intersect([FullNameSchema, t.Unknown()]),
    country_code: t.Intersect([CountryCode2Schema, t.Unknown()]),
    experience_context: t.Optional(t.Intersect([ExperienceContextBaseSchema, t.Unknown()])),
  },
  { title: 'eps_request', description: 'Information needed to pay using eps.' },
)

export const GiropayRequestSchema = t.Object(
  {
    name: t.Intersect([FullNameSchema, t.Unknown()]),
    country_code: t.Intersect([CountryCode2Schema, t.Unknown()]),
    experience_context: t.Optional(t.Intersect([ExperienceContextBaseSchema, t.Unknown()])),
  },
  { title: 'giropay_request', description: 'Information needed to pay using giropay.' },
)

export const BicSchema = t.String({
  pattern: '^[A-Z-a-z0-9]{4}[A-Z-a-z]{2}[A-Z-a-z0-9]{2}([A-Z-a-z0-9]{3})?$',
  minLength: 8,
  maxLength: 11,
  title: 'BIC',
  description:
    'The business identification code (BIC). In payments systems, a BIC is used to identify a specific business, most commonly a bank.',
})

export const IdealRequestSchema = t.Object(
  {
    name: t.Intersect([FullNameSchema, t.Unknown()]),
    country_code: t.Intersect([CountryCode2Schema, t.Unknown()]),
    bic: t.Optional(t.Intersect([BicSchema, t.Unknown()])),
    experience_context: t.Optional(t.Intersect([ExperienceContextBaseSchema, t.Unknown()])),
  },
  { title: 'ideal_request', description: 'Information needed to pay using iDEAL.' },
)

export const MybankRequestSchema = t.Object(
  {
    name: t.Intersect([FullNameSchema, t.Unknown()]),
    country_code: t.Intersect([CountryCode2Schema, t.Unknown()]),
    experience_context: t.Optional(t.Intersect([ExperienceContextBaseSchema, t.Unknown()])),
  },
  { title: 'mybank_request', description: 'Information needed to pay using MyBank.' },
)

export const P24RequestSchema = t.Object(
  {
    name: t.Intersect([FullNameSchema, t.Unknown()]),
    email: t.Intersect([EmailAddressSchema, t.Unknown()]),
    country_code: t.Intersect([CountryCode2Schema, t.Unknown()]),
    experience_context: t.Optional(t.Intersect([ExperienceContextBaseSchema, t.Unknown()])),
  },
  { title: 'p24_request', description: 'Information needed to pay using P24 (Przelewy24).' },
)

export const SofortRequestSchema = t.Object(
  {
    name: t.Intersect([FullNameSchema, t.Unknown()]),
    country_code: t.Intersect([CountryCode2Schema, t.Unknown()]),
    experience_context: t.Optional(t.Intersect([ExperienceContextBaseSchema, t.Unknown()])),
  },
  { title: 'sofort_request', description: 'Information needed to pay using Sofort.' },
)

export const TrustlyRequestSchema = t.Object(
  {
    name: t.Intersect([FullNameSchema, t.Unknown()]),
    country_code: t.Intersect([CountryCode2Schema, t.Unknown()]),
    email: t.Intersect([EmailAddressSchema, t.Unknown()]),
    experience_context: t.Optional(t.Intersect([ExperienceContextBaseSchema, t.Unknown()])),
  },
  { title: 'trustly_request', description: 'Information needed to pay using Trustly.' },
)

export const ApplePayPaymentDataSchema = t.Object(
  {
    cryptogram: t.Optional(
      t.String({
        pattern: '^.*$',
        minLength: 1,
        maxLength: 2000,
        description:
          'Online payment cryptogram, as defined by 3D Secure. The pattern is defined by an external party and supports Unicode.',
      }),
    ),
    eci_indicator: t.Optional(
      t.String({
        pattern: '^.*$',
        minLength: 1,
        maxLength: 256,
        description:
          'ECI indicator, as defined by 3- Secure. The pattern is defined by an external party and supports Unicode.',
      }),
    ),
    emv_data: t.Optional(
      t.String({
        pattern: '^.*$',
        minLength: 1,
        maxLength: 2000,
        description:
          'Encoded Apple Pay EMV Payment Structure used for payments in China. The pattern is defined by an external party and supports Unicode.',
      }),
    ),
    pin: t.Optional(
      t.String({
        pattern: '^.*$',
        minLength: 1,
        maxLength: 2000,
        description:
          'Bank Key encrypted Apple Pay PIN. The pattern is defined by an external party and supports Unicode.',
      }),
    ),
  },
  {
    title: 'apple_pay_payment_data',
    description:
      'Information about the decrypted apple pay payment data for the token like cryptogram, eci indicator.',
  },
)

export const ApplePayDecryptedTokenDataSchema = t.Object(
  {
    transaction_amount: t.Optional(t.Intersect([MoneySchema, t.Unknown()])),
    tokenized_card: t.Intersect([
      CardSchema,
      t.Not(t.Union([t.Unknown(), t.Unknown(), t.Unknown(), t.Unknown(), t.Unknown()]), {
        description: 'Apple Pay tokenized credit card used to pay.',
      }),
    ]),
    device_manufacturer_id: t.Optional(
      t.String({
        pattern: '^.*$',
        minLength: 1,
        maxLength: 2000,
        description:
          'Apple Pay Hex-encoded device manufacturer identifier. The pattern is defined by an external party and supports Unicode.',
      }),
    ),
    payment_data_type: t.Optional(
      t.UnionEnum(['3DSECURE', 'EMV'], {
        description:
          'Indicates the type of payment data passed, in case of Non China the payment data is 3DSECURE and for China it is EMV.',
        default: undefined,
      }),
    ),
    payment_data: t.Optional(t.Intersect([ApplePayPaymentDataSchema, t.Unknown()])),
  },
  {
    title: 'apple_pay_decrypted_token_data',
    description: 'Information about the Payment data obtained by decrypting Apple Pay token.',
  },
)

export const ApplePayAttributesSchema = t.Object(
  { customer: t.Optional(CustomerSchema), vault: t.Optional(V3VaultInstructionBaseSchema) },
  {
    title: 'apple_pay_attributes',
    description: 'Additional attributes associated with apple pay.',
  },
)

export const ApplePayExperienceContextSchema = t.Object(
  {
    return_url: t.Intersect([UrlSchema, t.Unknown()]),
    cancel_url: t.Intersect([UrlSchema, t.Unknown()]),
  },
  {
    title: 'apple_pay_experience_context',
    description: 'Customizes the payer experience during the approval process for the payment.',
  },
)

export const ApplePayRequestSchema = t.Object(
  {
    id: t.Optional(
      t.String({
        pattern: '^.*$',
        minLength: 1,
        maxLength: 250,
        description:
          'ApplePay transaction identifier, this will be the unique identifier for this transaction provided by Apple. The pattern is defined by an external party and supports Unicode.',
      }),
    ),
    name: t.Optional(t.Intersect([FullNameSchema, t.Unknown()])),
    email_address: t.Optional(t.Intersect([EmailAddressSchema, t.Unknown()])),
    phone_number: t.Optional(t.Intersect([PhoneNumberWithoutCountryCodeSchema, t.Unknown()])),
    decrypted_token: t.Optional(t.Intersect([ApplePayDecryptedTokenDataSchema, t.Unknown()])),
    stored_credential: t.Optional(CardStoredCredentialSchema),
    vault_id: t.Optional(t.Intersect([VaultIdSchema, t.Unknown()])),
    attributes: t.Optional(ApplePayAttributesSchema),
    experience_context: t.Optional(ApplePayExperienceContextSchema),
  },
  { title: 'apple_pay_request', description: 'Information needed to pay using ApplePay.' },
)

export const PhoneWithNationalRequiredAndCountryCodeSchema = t.Object(
  {
    country_code: t.Optional(
      t.String({
        pattern: '^[0-9]{1,3}?$',
        minLength: 1,
        maxLength: 3,
        title: 'country_calling_code',
        description:
          'The country calling code (CC), in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). The combined length of the CC and the national number must not be greater than 15 digits. The national number consists of a national destination code (NDC) and subscriber number (SN).',
      }),
    ),
    national_number: t.String({
      pattern: '^[0-9]{1,14}?$',
      minLength: 1,
      maxLength: 14,
      description:
        'The national number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). The combined length of the country calling code (CC) and the national number must not be greater than 15 digits. The national number consists of a national destination code (NDC) and subscriber number (SN).',
    }),
  },
  {
    title: 'Phone Number Schema with Required National Number and Optional Country Code',
    description:
      'A structured representation of a phone number conforming to the international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en),requiring the national_number field and optionally supporting the country_code.',
  },
)

export const GooglePayCardSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        pattern: '^.{1,300}$',
        minLength: 1,
        maxLength: 300,
        description: "The card holder's name as it appears on the card.",
      }),
    ),
    number: t.Optional(
      t.String({
        pattern: '^[0-9]{13,19}$',
        minLength: 13,
        maxLength: 19,
        description: 'The primary account number (PAN) for the payment card.',
      }),
    ),
    expiry: t.Optional(t.Intersect([DateYearMonthSchema, t.Unknown()])),
    last_digits: t.ReadonlyOptional(
      t.String({
        pattern: '^[0-9]{2,4}$',
        minLength: 2,
        maxLength: 4,
        description: 'The last digits of the payment card.',
        readOnly: true,
      }),
    ),
    type: t.Optional(t.Intersect([CardTypeSchema, t.Unknown()])),
    brand: t.Optional(t.Intersect([CardBrandSchema, t.Unknown()])),
    billing_address: t.Optional(
      t.Intersect([
        AddressPortableSchema,
        t.Not(t.Union([t.Unknown(), t.Unknown(), t.Unknown(), t.Unknown()]), {
          description:
            'The billing address for this card. Supports only the `address_line_1`, `address_line_2`, `admin_area_1`, `admin_area_2`, `postal_code`, and `country_code` properties.',
        }),
      ]),
    ),
  },
  {
    title: 'google_pay_card',
    description:
      'The payment card used to fund a Google Pay payment. Can be a credit or debit card.',
  },
)

export const GooglePayDecryptedTokenDataSchema = t.Object(
  {
    message_id: t.Optional(
      t.String({
        pattern: '^.*$',
        minLength: 1,
        maxLength: 250,
        description:
          'A unique ID that identifies the message in case it needs to be revoked or located at a later time.',
      }),
    ),
    message_expiration: t.Optional(
      t.String({
        pattern: '^\\d{13}$',
        minLength: 13,
        maxLength: 13,
        description:
          "Date and time at which the message expires as UTC milliseconds since epoch. Integrators should reject any message that's expired.",
      }),
    ),
    payment_method: t.Literal('CARD', {
      description: 'The type of the payment credential. Currently, only CARD is supported.',
    }),
    card: t.Intersect([GooglePayCardSchema, t.Unknown()], {
      description: 'Google Pay tokenized credit card used to pay.',
    }),
    authentication_method: t.UnionEnum(['PAN_ONLY', 'CRYPTOGRAM_3DS'], {
      description: 'Authentication Method which is used for the card transaction.',
      default: undefined,
    }),
    cryptogram: t.Optional(
      t.String({
        pattern: '^[\\S\\s]*$',
        minLength: 1,
        maxLength: 2000,
        description:
          'Base-64 cryptographic identifier used by card schemes to validate the token verification result. This is a conditionally required field if authentication_method is CRYPTOGRAM_3DS.',
      }),
    ),
    eci_indicator: t.Optional(
      t.String({
        pattern: '^.*$',
        minLength: 1,
        maxLength: 256,
        description:
          'Electronic Commerce Indicator may not always be present. It is only returned for tokens on the Visa card network. This value is passed through in the payment authorization request.',
      }),
    ),
  },
  {
    title: 'google_pay_decrypted_token_data',
    description:
      'Details shared by Google for the merchant to be shared with PayPal. This is required to process the transaction using the Google Pay payment method.',
  },
)

export const AssuranceDetailsSchema = t.Object(
  {
    account_verified: t.Optional(
      t.Boolean({
        description:
          'If true, indicates that Cardholder possession validation has been performed on returned payment credential.',
        default: false,
      }),
    ),
    card_holder_authenticated: t.Optional(
      t.Boolean({
        description:
          'If true, indicates that identification and verifications (ID&V) was performed on the returned payment credential.If false, the same risk-based authentication can be performed as you would for card transactions. This risk-based authentication can include, but not limited to, step-up with 3D Secure protocol if applicable.',
        default: false,
      }),
    ),
  },
  {
    title: 'assurance_details',
    description:
      'Information about cardholder possession validation and cardholder identification and verifications (ID&V).',
  },
)

export const GooglePayExperienceContextSchema = t.Object(
  {
    return_url: t.Intersect([UrlSchema, t.Unknown()]),
    cancel_url: t.Intersect([UrlSchema, t.Unknown()]),
  },
  {
    title: 'google_pay_experience_context',
    description: 'Customizes the payer experience during the approval process for the payment.',
  },
)

export const GooglePayRequestSchema = t.Object(
  {
    name: t.Optional(t.Intersect([FullNameSchema, t.Unknown()])),
    email_address: t.Optional(t.Intersect([EmailAddressSchema, t.Unknown()])),
    phone_number: t.Optional(
      t.Intersect([PhoneWithNationalRequiredAndCountryCodeSchema, t.Unknown()]),
    ),
    card: t.Optional(
      t.Intersect([
        GooglePayCardSchema,
        t.Not(t.Union([t.Unknown(), t.Unknown(), t.Unknown()]), {
          description: 'The payment card information.',
        }),
      ]),
    ),
    decrypted_token: t.Optional(t.Intersect([GooglePayDecryptedTokenDataSchema, t.Unknown()])),
    assurance_details: t.Optional(t.Intersect([AssuranceDetailsSchema, t.Unknown()])),
    experience_context: t.Optional(GooglePayExperienceContextSchema),
  },
  { title: 'google_pay_request', description: 'Information needed to pay using Google Pay.' },
)

export const VenmoWalletExperienceContextSchema = t.Object(
  {
    brand_name: t.Optional(
      t.String({
        pattern: '^.*$',
        minLength: 1,
        maxLength: 127,
        description:
          'The business name of the merchant. The pattern is defined by an external party and supports Unicode.',
      }),
    ),
    shipping_preference: t.Optional(
      t.UnionEnum(['GET_FROM_FILE', 'NO_SHIPPING', 'SET_PROVIDED_ADDRESS'], {
        description: 'The location from which the shipping address is derived.',
        default: 'GET_FROM_FILE',
      }),
    ),
    order_update_callback_config: t.Optional(
      t.Intersect([CallbackConfigurationSchema, t.Unknown()]),
    ),
    user_action: t.Optional(
      t.UnionEnum(['CONTINUE', 'PAY_NOW'], {
        description:
          'Configures a <strong>Continue</strong> or <strong>Pay Now</strong> checkout flow.',
        default: 'CONTINUE',
      }),
    ),
  },
  {
    title: 'venmo_wallet_experience_context',
    description:
      'Customizes the buyer experience during the approval process for payment with Venmo.<blockquote><strong>Note:</strong> Partners and Marketplaces might configure <code>shipping_preference</code> during partner account setup, which overrides the request values.</blockquote>',
  },
)

export const VenmoWalletCustomerSchema = t.Intersect([CustomerSchema, t.Object({})], {
  title: 'venmo_wallet_customer',
  description:
    'This object represents a merchant’s customer, allowing them to store contact details, and track all payments associated with the same customer.',
})

export const VaultVenmoWalletBaseSchema = t.Intersect(
  [
    V3VaultInstructionBaseSchema,
    t.Object({
      description: t.Optional(
        t.String({
          pattern: '^[a-zA-Z0-9_\'\\-., :;\\!?"]*$',
          minLength: 1,
          maxLength: 128,
          description:
            'The description displayed to Venmo consumer on the approval flow for Venmo, as well as on the Venmo payment token management experience on Venmo.com.',
        }),
      ),
      usage_pattern: t.Optional(
        t.UnionEnum(
          [
            'IMMEDIATE',
            'DEFERRED',
            'RECURRING_PREPAID',
            'RECURRING_POSTPAID',
            'THRESHOLD_PREPAID',
            'THRESHOLD_POSTPAID',
          ],
          {
            title: 'Venmo Payment Token Usage Pattern',
            description: 'Expected business/pricing model for the billing agreement.',
            default: undefined,
          },
        ),
      ),
      usage_type: t.Optional(
        t.UnionEnum(['MERCHANT', 'PLATFORM'], {
          title: 'Venmo Payment Token Usage Type',
          description: 'The usage type associated with the Venmo payment token.',
          default: undefined,
        }),
      ),
      customer_type: t.Optional(
        t.UnionEnum(['CONSUMER', 'BUSINESS'], {
          title: 'Venmo Payment Token Customer Type',
          description:
            'The customer type associated with the Venmo payment token. This is to indicate whether the customer acting on the merchant / platform is either a business or a consumer.',
          default: 'CONSUMER',
        }),
      ),
      permit_multiple_payment_tokens: t.Optional(
        t.Boolean({
          description:
            'Create multiple payment tokens for the same payer, merchant/platform combination. Use this when the customer has not logged in at merchant/platform. The payment token thus generated, can then also be used to create the customer account at merchant/platform. Use this also when multiple payment tokens are required for the same payer, different customer at merchant/platform. This helps to identify customers distinctly even though they may share the same Venmo account.',
          default: false,
        }),
      ),
    }),
  ],
  {
    title: 'vault_Venmo_wallet_base',
    description:
      'Resource consolidating common request and response attirbutes for vaulting Venmo Wallet.',
  },
)

export const VenmoWalletAttributesSchema = t.Object(
  {
    customer: t.Optional(VenmoWalletCustomerSchema),
    vault: t.Optional(t.Intersect([VaultVenmoWalletBaseSchema, t.Unknown()])),
  },
  {
    title: 'venmo_wallet_attributes',
    description: 'Additional attributes associated with the use of this Venmo Wallet.',
  },
)

export const VenmoWalletRequestSchema = t.Object(
  {
    vault_id: t.Optional(t.Intersect([VaultIdSchema, t.Unknown()])),
    email_address: t.Optional(t.Intersect([EmailSchema, t.Unknown()])),
    experience_context: t.Optional(VenmoWalletExperienceContextSchema),
    attributes: t.Optional(t.Intersect([VenmoWalletAttributesSchema, t.Unknown()])),
  },
  { title: 'venmo_wallet_request', description: 'Information needed to pay using Venmo.' },
)

export const CryptoAccountHolderNameSchema = t.Object(
  {
    prefix: t.Optional(
      t.String({
        pattern: '^[\\S\\s]*$',
        minLength: 1,
        maxLength: 140,
        description: "The prefix, or title, to the account holder's name.",
      }),
    ),
    given_name: t.String({
      pattern: '^[\\S\\s]*$',
      minLength: 1,
      maxLength: 140,
      description:
        "When the account holder is a person, the account holder's given, or first, name.",
    }),
    surname: t.String({
      pattern: '^[\\S\\s]*$',
      minLength: 1,
      maxLength: 140,
      description:
        "When the account holder is a person, the account holder's surname or family name. Also known as the last name. Required when the account holder is a person. Use also to store multiple surnames including the matronymic, or mother's, surname.",
    }),
    middle_name: t.Optional(
      t.String({
        pattern: '^[\\S\\s]*$',
        minLength: 1,
        maxLength: 140,
        description:
          "When the account holder is a person, the account holder's middle name. Use also to store multiple middle names including the patronymic, or father's, middle name.",
      }),
    ),
  },
  { title: 'crypto_account_holder_name', description: 'Crypto account holder name.' },
)

export const ExperienceContextBaseWithoutBrandShippingSchema = t.Object(
  {
    locale: t.Optional(t.Intersect([LanguageSchema, t.Unknown()])),
    return_url: t.Intersect([UrlSchema, t.Unknown()]),
    cancel_url: t.Intersect([UrlSchema, t.Unknown()]),
  },
  {
    title: 'experience_context_base',
    description: 'Customizes the payer experience during the approval process for the payment.',
  },
)

export const CryptoRequestSchema = t.Object(
  {
    country_code: t.Intersect([CountryCodeSchema, t.Unknown()]),
    name: t.Intersect([CryptoAccountHolderNameSchema, t.Unknown()]),
    experience_context: t.Intersect([ExperienceContextBaseWithoutBrandShippingSchema, t.Unknown()]),
  },
  { title: 'crypto_request', description: 'Crypto payment used to fund the transaction.' },
)

export const PaymentSourceSchema = t.Object(
  {
    card: t.Optional(CardRequestSchema),
    token: t.Optional(TokenSchema),
    paypal: t.Optional(t.Intersect([PaypalWalletSchema, t.Unknown()])),
    bancontact: t.Optional(t.Intersect([BancontactRequestSchema, t.Unknown()])),
    blik: t.Optional(t.Intersect([BlikRequestSchema, t.Unknown()])),
    eps: t.Optional(t.Intersect([EpsRequestSchema, t.Unknown()])),
    giropay: t.Optional(t.Intersect([GiropayRequestSchema, t.Unknown()])),
    ideal: t.Optional(t.Intersect([IdealRequestSchema, t.Unknown()])),
    mybank: t.Optional(t.Intersect([MybankRequestSchema, t.Unknown()])),
    p24: t.Optional(t.Intersect([P24RequestSchema, t.Unknown()])),
    sofort: t.Optional(t.Intersect([SofortRequestSchema, t.Unknown()])),
    trustly: t.Optional(t.Intersect([TrustlyRequestSchema, t.Unknown()])),
    apple_pay: t.Optional(t.Intersect([ApplePayRequestSchema, t.Unknown()])),
    google_pay: t.Optional(t.Intersect([GooglePayRequestSchema, t.Unknown()])),
    venmo: t.Optional(t.Intersect([VenmoWalletRequestSchema, t.Unknown()])),
    crypto: t.Optional(t.Intersect([CryptoRequestSchema, t.Unknown()])),
  },
  { title: 'payment_source', description: 'The payment source definition.' },
)

export const PaymentMethodSchema = t.Object(
  {
    payee_preferred: t.Optional(PayeePaymentMethodPreferenceSchema),
    standard_entry_class_code: t.Optional(
      t.UnionEnum(['TEL', 'WEB', 'CCD', 'PPD'], {
        description:
          'NACHA (the regulatory body governing the ACH network) requires that API callers (merchants, partners) obtain the consumer’s explicit authorization before initiating a transaction. To stay compliant, you’ll need to make sure that you retain a compliant authorization for each transaction that you originate to the ACH Network using this API. ACH transactions are categorized (using SEC codes) by how you capture authorization from the Receiver (the person whose bank account is being debited or credited). PayPal supports the following SEC codes.',
        default: 'WEB',
      }),
    ),
  },
  { title: 'payment_method', description: 'The customer and merchant payment preferences.' },
)

export const StoredPaymentSourceSchema = t.Object(
  {
    payment_initiator: PaymentInitiatorSchema,
    payment_type: StoredPaymentSourcePaymentTypeSchema,
    usage: t.Optional(StoredPaymentSourceUsageTypeSchema),
    previous_network_transaction_reference: t.Optional(NetworkTransactionReferenceSchema),
  },
  {
    title: 'stored_payment_source',
    description:
      'Provides additional details to process a payment using a `payment_source` that has been stored or is intended to be stored (also referred to as stored_credential or card-on-file).<br/>Parameter compatibility:<br/><ul><li>`payment_type=ONE_TIME` is compatible only with `payment_initiator=CUSTOMER`.</li><li>`usage=FIRST` is compatible only with `payment_initiator=CUSTOMER`.</li><li>`previous_transaction_reference` or `previous_network_transaction_reference` is compatible only with `payment_initiator=MERCHANT`.</li><li>Only one of the parameters - `previous_transaction_reference` and `previous_network_transaction_reference` - can be present in the request.</li></ul>',
  },
)

export const OrderApplicationContextSchema = t.Object(
  {
    brand_name: t.Optional(
      t.String({
        pattern: '^[\\S\\s]*$',
        minLength: 1,
        maxLength: 127,
        description:
          'DEPRECATED. The label that overrides the business name in the PayPal account on the PayPal site. The fields in `application_context` are now available in the `experience_context` object under the `payment_source` which supports them (eg. `payment_source.paypal.experience_context.brand_name`). Please specify this field in the `experience_context` object instead of the `application_context` object.',
      }),
    ),
    locale: t.Optional(t.Intersect([LanguageSchema, t.Unknown()])),
    landing_page: t.Optional(
      t.UnionEnum(['LOGIN', 'BILLING', 'NO_PREFERENCE'], {
        title: 'Order Application Context Landing Page',
        description:
          'DEPRECATED. DEPRECATED. The type of landing page to show on the PayPal site for customer checkout.  The fields in `application_context` are now available in the `experience_context` object under the `payment_source` which supports them (eg. `payment_source.paypal.experience_context.landing_page`). Please specify this field in the `experience_context` object instead of the `application_context` object. <b>DEPRECATED</b><br><table><tr><th>See</th><th>Since Version</th></tr><tr><td>payment_source.paypal.experience_context.landing_page</td><td>2.9</td></tr></table>',
        default: 'NO_PREFERENCE',
        deprecated: true,
      }),
    ),
    shipping_preference: t.Optional(
      t.UnionEnum(['GET_FROM_FILE', 'NO_SHIPPING', 'SET_PROVIDED_ADDRESS'], {
        title: 'Order Application Context Shipping Preference',
        description:
          'DEPRECATED. DEPRECATED. The shipping preference:<ul><li>Displays the shipping address to the customer.</li><li>Enables the customer to choose an address on the PayPal site.</li><li>Restricts the customer from changing the address during the payment-approval process.</li></ul>.  The fields in `application_context` are now available in the `experience_context` object under the `payment_source` which supports them (eg. `payment_source.paypal.experience_context.shipping_preference`). Please specify this field in the `experience_context` object instead of the `application_context` object. <b>DEPRECATED</b><br><table><tr><th>See</th><th>Since Version</th></tr><tr><td>payment_source.paypal.experience_context.shipping_preference</td><td>2.9</td></tr></table>',
        default: 'GET_FROM_FILE',
        deprecated: true,
      }),
    ),
    user_action: t.Optional(
      t.UnionEnum(['CONTINUE', 'PAY_NOW'], {
        description:
          'DEPRECATED. Configures a <strong>Continue</strong> or <strong>Pay Now</strong> checkout flow.  The fields in `application_context` are now available in the `experience_context` object under the `payment_source` which supports them (eg. `payment_source.paypal.experience_context.user_action`). Please specify this field in the `experience_context` object instead of the `application_context` object.',
        default: 'CONTINUE',
      }),
    ),
    payment_method: t.Optional(t.Intersect([PaymentMethodSchema, t.Unknown()])),
    return_url: t.Optional(
      t.String({
        format: 'uri',
        minLength: 0,
        maxLength: 2147483647,
        description:
          'DEPRECATED. The URL where the customer is redirected after the customer approves the payment. The fields in `application_context` are now available in the `experience_context` object under the `payment_source` which supports them (eg. `payment_source.paypal.experience_context.return_url`). Please specify this field in the `experience_context` object instead of the `application_context` object.',
      }),
    ),
    cancel_url: t.Optional(
      t.String({
        format: 'uri',
        minLength: 0,
        maxLength: 2147483647,
        description:
          'DEPRECATED. The URL where the customer is redirected after the customer cancels the payment. The fields in `application_context` are now available in the `experience_context` object under the `payment_source` which supports them (eg. `payment_source.paypal.experience_context.cancel_url`). Please specify this field in the `experience_context` object instead of the `application_context` object.',
      }),
    ),
    stored_payment_source: t.Optional(t.Intersect([StoredPaymentSourceSchema, t.Unknown()])),
  },
  {
    title: 'application_context',
    description:
      'Customizes the payer experience during the approval process for the payment with PayPal.<blockquote><strong>Note:</strong> Partners and Marketplaces might configure <code>brand_name</code> and <code>shipping_preference</code> during partner account setup, which overrides the request values.</blockquote>',
  },
)

export const OrderRequestSchema = t.Object(
  {
    intent: CheckoutPaymentIntentSchema,
    payer: t.Optional(t.Intersect([PayerSchema, t.Unknown()])),
    purchase_units: t.Array(t.Intersect([PurchaseUnitRequestSchema, t.Unknown()]), {
      minItems: 1,
      maxItems: 10,
      description:
        'An array of purchase units. Each purchase unit establishes a contract between a payer and the payee. Each purchase unit represents either a full or partial order that the payer intends to purchase from the payee.',
    }),
    payment_source: t.Optional(PaymentSourceSchema),
    application_context: t.Optional(t.Intersect([OrderApplicationContextSchema, t.Unknown()])),
  },
  { title: 'Order Request', description: 'The order request details.' },
)

export const LinkSchemaSchema = t.Object(
  {
    additionalItems: t.Optional(
      t.Object({}, { title: 'additional_items', description: 'Any additional items.' }),
    ),
    dependencies: t.Optional(
      t.Object({}, { title: 'Dependencies', description: 'The dependencies.' }),
    ),
    items: t.Optional(t.Object({}, { title: 'Items', description: 'An item.' })),
    definitions: t.Optional(t.Object({}, { title: 'Definitions', description: 'Definitions.' })),
    patternProperties: t.Optional(
      t.Object({}, { title: 'pattern_properties', description: 'The pattern properties.' }),
    ),
    properties: t.Optional(t.Object({}, { title: 'Properties', description: 'The properties.' })),
    allOf: t.Optional(
      t.Array(
        t.Object(
          {},
          {
            title: 'all_of_item',
            description: 'A sub-schema against which the data must validate.',
          },
        ),
        {
          minItems: 0,
          maxItems: 32767,
          title: 'all_of',
          description: 'An array of sub-schemas. The data must validate against all sub-schemas.',
        },
      ),
    ),
    anyOf: t.Optional(
      t.Array(
        t.Object(
          {},
          {
            title: 'any_of_item',
            description: 'A sub-schema against which the data must validate.',
          },
        ),
        {
          minItems: 0,
          maxItems: 32767,
          title: 'any_of',
          description:
            'An array of sub-schemas. The data must validate against one or more sub-schemas.',
        },
      ),
    ),
    oneOf: t.Optional(
      t.Array(
        t.Object(
          {},
          {
            title: 'one_of_item',
            description: 'A sub-schema against which the data must validate.',
          },
        ),
        {
          minItems: 0,
          maxItems: 32767,
          title: 'one_of',
          description: 'An array of sub-schemas. The data must validate against one sub-schema.',
        },
      ),
    ),
    not: t.Optional(t.Object({}, { title: 'Not', description: 'Not.' })),
    links: t.ReadonlyOptional(
      t.Array(t.Object({}, { title: 'link', description: 'A link.', readOnly: true }), {
        minItems: 0,
        maxItems: 32767,
        description: 'An array of links.',
        readOnly: true,
      }),
    ),
    fragmentResolution: t.Optional(
      t.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 2147483647,
        title: 'fragment_resolution',
        description: 'The fragment resolution.',
      }),
    ),
    media: t.Optional(
      t.Object(
        {
          type: t.Optional(
            t.String({
              pattern: '^[\\S\\s]*$',
              minLength: 0,
              maxLength: 2147483647,
              description:
                'The media type. See [Multipurpose Internet Mail Extensions (MIME) Part Two: Media Types](https://tools.ietf.org/html/rfc2046).',
            }),
          ),
          binaryEncoding: t.Optional(
            t.String({
              pattern: '^[\\S\\s]*$',
              minLength: 0,
              maxLength: 2147483647,
              title: 'binary_encoding',
              description:
                'The content-encoding scheme. See [Multipurpose Internet Mail Extensions (MIME) Part One: Format of Internet Message Bodies](https://tools.ietf.org/html/rfc2045).',
            }),
          ),
        },
        { title: 'Media', description: 'The media type and context-encoding scheme.' },
      ),
    ),
    pathStart: t.Optional(
      t.String({
        format: 'uri',
        minLength: 0,
        maxLength: 2147483647,
        title: 'path_start',
        description: "To apply this schema to the instances' URIs, start the URIs with this value.",
      }),
    ),
  },
  { title: 'Link Schema', description: 'The request data or link target.' },
)

export const LinkDescriptionSchema = t.Object(
  {
    href: t.String({
      pattern: '^[\\S\\s]*$',
      minLength: 0,
      maxLength: 2147483647,
      description:
        'The complete target URL. To make the related call, combine the method with this [URI Template-formatted](https://tools.ietf.org/html/rfc6570) link. For pre-processing, include the `$`, `(`, and `)` characters. The `href` is the key HATEOAS component that links a completed call with a subsequent call.',
    }),
    rel: t.String({
      pattern: '^[\\S\\s]*$',
      minLength: 0,
      maxLength: 2147483647,
      description:
        'The [link relation type](https://tools.ietf.org/html/rfc5988#section-4), which serves as an ID for a link that unambiguously describes the semantics of the link. See [Link Relations](https://www.iana.org/assignments/link-relations/link-relations.xhtml).',
    }),
    method: t.Optional(
      t.UnionEnum(['GET', 'POST', 'PUT', 'DELETE', 'HEAD', 'CONNECT', 'OPTIONS', 'PATCH'], {
        description: 'The HTTP method required to make the related call.',
        default: undefined,
      }),
    ),
    title: t.Optional(
      t.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 2147483647,
        description: 'The link title.',
      }),
    ),
    mediaType: t.Optional(
      t.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 2147483647,
        title: 'media_type',
        description:
          'The media type, as defined by [RFC 2046](https://www.ietf.org/rfc/rfc2046.txt). Describes the link target.',
      }),
    ),
    encType: t.Optional(
      t.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 2147483647,
        title: 'enc_type',
        description: 'The media type in which to submit the request data.',
        default: 'application/json',
      }),
    ),
    schema: t.Optional(t.Intersect([LinkSchemaSchema, t.Unknown()])),
    targetSchema: t.Optional(t.Intersect([LinkSchemaSchema, t.Unknown()])),
  },
  {
    title: 'Link Description',
    description:
      'The request-related [HATEOAS link](/api/rest/responses/#hateoas-links) information.',
  },
)

export const ErrorDetailsSchema = t.Object(
  {
    field: t.Optional(
      t.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 2147483647,
        description:
          "The field that caused the error. If this field is in the body, set this value to the field's JSON pointer value. Required for client-side errors.",
      }),
    ),
    value: t.Optional(
      t.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 2147483647,
        description: 'The value of the field that caused the error.',
      }),
    ),
    location: t.Optional(
      t.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 2147483647,
        description:
          'The location of the field that caused the error. Value is `body`, `path`, or `query`.',
        default: 'body',
      }),
    ),
    issue: t.String({
      pattern: '^[\\S\\s]*$',
      minLength: 0,
      maxLength: 2147483647,
      description: 'The unique, fine-grained application-level error code.',
    }),
    links: t.ReadonlyOptional(
      t.Array(t.Intersect([LinkDescriptionSchema, t.Unknown()]), {
        minItems: 1,
        maxItems: 4,
        description:
          'An array of request-related [HATEOAS links](/api/rest/responses/#hateoas-links) that are either relevant to the issue by providing additional information or offering potential resolutions.',
        readOnly: true,
      }),
    ),
    description: t.Optional(
      t.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 2147483647,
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

export const ErrorSchema = t.Object(
  {
    name: t.String({
      pattern: '^[\\S\\s]*$',
      minLength: 0,
      maxLength: 2147483647,
      description: 'The human-readable, unique name of the error.',
    }),
    message: t.String({
      pattern: '^[\\S\\s]*$',
      minLength: 0,
      maxLength: 2147483647,
      description: 'The message that describes the error.',
    }),
    debug_id: t.String({
      pattern: '^[\\S\\s]*$',
      minLength: 0,
      maxLength: 2147483647,
      description: 'The PayPal internal ID. Used for correlation purposes.',
    }),
    details: t.Optional(
      t.Array(t.Intersect([ErrorDetailsSchema, t.Unknown()]), {
        minItems: 0,
        maxItems: 32767,
        description: 'An array of additional details about the error.',
      }),
    ),
    links: t.ReadonlyOptional(
      t.Array(t.Intersect([LinkDescriptionSchema, t.Unknown()]), {
        minItems: 0,
        maxItems: 32767,
        description:
          'An array of request-related [HATEOAS links](/api/rest/responses/#hateoas-links).',
        readOnly: true,
      }),
    ),
  },
  { title: 'Error', description: 'The error details.' },
)

export const ActivityTimestampsSchema = t.Object(
  {
    create_time: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    update_time: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
  },
  {
    title: 'activity_timestamps',
    description:
      'The date and time stamps that are common to authorized payment, captured payment, and refund transactions.',
  },
)

export const LiabilityShiftSchema = t.UnionEnum(['NO', 'POSSIBLE', 'UNKNOWN'], {
  title: 'liability_shift',
  description: "Liability shift indicator. The outcome of the issuer's authentication.",
  default: undefined,
})

export const ThreeDSecureAuthenticationResponseSchema = t.Object(
  {
    authentication_status: t.Optional(t.Intersect([ParesStatusSchema, t.Unknown()])),
    enrollment_status: t.Optional(t.Intersect([EnrolledSchema, t.Unknown()])),
  },
  {
    title: 'three_d_secure_authentication_response',
    description: 'Results of 3D Secure Authentication.',
  },
)

export const AuthenticationResponseSchema = t.Object(
  {
    liability_shift: t.Optional(LiabilityShiftSchema),
    three_d_secure: t.Optional(ThreeDSecureAuthenticationResponseSchema),
  },
  { title: 'authentication_response', description: 'Results of Authentication such as 3D Secure.' },
)

export const VaultResponseSchema = t.Object(
  {
    id: t.Optional(
      t.String({
        pattern: '^[\\S\\s]*$',
        minLength: 1,
        maxLength: 255,
        description: 'The PayPal-generated ID for the saved payment source.',
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['VAULTED', 'CREATED', 'APPROVED'], {
        title: 'Vault Status',
        description: 'The vault status.',
        default: undefined,
      }),
    ),
    customer: t.Optional(t.Intersect([CustomerSchema, t.Not(t.Union([t.Unknown(), t.Unknown()]))])),
    links: t.ReadonlyOptional(
      t.Array(t.Intersect([LinkDescriptionSchema, t.Unknown()]), {
        minItems: 1,
        maxItems: 10,
        description: 'An array of request-related HATEOAS links.',
        readOnly: true,
      }),
    ),
  },
  { title: 'vault_response', description: 'The details about a saved payment source.' },
)

export const CardVaultResponseSchema = t.Intersect(
  [
    t.Intersect([VaultResponseSchema, t.Not(t.Unknown())]),
    t.Object({ customer: t.Optional(CardCustomerSchema) }),
  ],
  { title: 'card_vault_response', description: 'The details about a saved Card payment source.' },
)

export const CardAttributesResponseSchema = t.Object(
  { vault: t.Optional(CardVaultResponseSchema) },
  {
    title: 'card_attributes_response',
    description: 'Additional attributes associated with the use of this card.',
  },
)

export const CardFromRequestSchema = t.Object(
  {
    expiry: t.Optional(t.Intersect([DateYearMonthSchema, t.Unknown()])),
    last_digits: t.ReadonlyOptional(
      t.String({
        pattern: '^.*[0-9]{2,}.*$',
        minLength: 2,
        maxLength: 4,
        description: 'The last digits of the payment card.',
        readOnly: true,
      }),
    ),
  },
  {
    title: 'card_from_request',
    description: 'Representation of card details as received in the request.',
  },
)

export const BinDetailsSchema = t.Object(
  {
    bin: t.Optional(
      t.String({
        pattern: '^[0-9]+$',
        minLength: 1,
        maxLength: 25,
        description:
          'The Bank Identification Number (BIN) signifies the number that is being used to identify the granular level details (except the PII information) of the card.',
      }),
    ),
    issuing_bank: t.Optional(
      t.String({
        pattern: '^[\\S\\s]*$',
        minLength: 1,
        maxLength: 64,
        description: 'The issuer of the card instrument.',
      }),
    ),
    bin_country_code: t.Optional(t.Intersect([CountryCode2Schema, t.Unknown()])),
    products: t.Optional(
      t.Array(
        t.String({
          pattern: '^[\\S\\s]*$',
          minLength: 1,
          maxLength: 255,
          title: 'products',
          description: 'This value provides the category of the BIN.',
        }),
        {
          minItems: 1,
          maxItems: 256,
          description:
            'The type of card product assigned to the BIN by the issuer. These values are defined by the issuer and may change over time. Some examples include: PREPAID_GIFT, CONSUMER, CORPORATE.',
        },
      ),
    ),
  },
  {
    title: 'bin_details',
    description: 'Bank Identification Number (BIN) details used to fund a payment.',
  },
)

export const CardResponseSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        pattern: '^[\\S\\s]*$',
        minLength: 2,
        maxLength: 300,
        description: "The card holder's name as it appears on the card.",
      }),
    ),
    last_digits: t.ReadonlyOptional(
      t.String({
        pattern: '^.*[0-9]{2,}.*$',
        minLength: 0,
        maxLength: 2147483647,
        description: 'The last digits of the payment card.',
        readOnly: true,
      }),
    ),
    brand: t.Optional(t.Intersect([CardBrandSchema, t.Unknown()])),
    available_networks: t.ReadonlyOptional(
      t.Array(t.Intersect([CardBrandSchema, t.Unknown()]), {
        minItems: 1,
        maxItems: 256,
        description: 'Array of brands or networks associated with the card.',
        readOnly: true,
      }),
    ),
    type: t.Optional(t.Intersect([CardTypeSchema, t.Unknown()])),
    authentication_result: t.Optional(AuthenticationResponseSchema),
    attributes: t.Optional(CardAttributesResponseSchema),
    from_request: t.Optional(CardFromRequestSchema),
    expiry: t.Optional(t.Intersect([DateYearMonthSchema, t.Unknown()])),
    bin_details: t.Optional(t.Intersect([BinDetailsSchema, t.Unknown()])),
    stored_credential: t.Optional(CardStoredCredentialSchema),
  },
  {
    title: 'card_response',
    description: 'The payment card to use to fund a payment. Card can be a credit or debit card.',
  },
)

export const Phone3Schema = t.Object(
  {
    national_number: t.String({
      pattern: '^[0-9]{1,14}?$',
      minLength: 1,
      maxLength: 14,
      description:
        'The national number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). The combined length of the country calling code (CC) and the national number must not be greater than 15 digits. The national number consists of a national destination code (NDC) and subscriber number (SN).',
    }),
  },
  {
    title: 'Phone Number',
    description:
      'The phone number in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en).',
  },
)

export const PaypalWalletVaultResponseSchema = t.Intersect(
  [
    t.Intersect([VaultResponseSchema, t.Not(t.Unknown())]),
    t.Object({ customer: t.Optional(PaypalWalletCustomerSchema) }),
  ],
  {
    title: 'paypal_wallet_vault_response',
    description: 'The details about a saved PayPal Wallet payment source.',
  },
)

export const CobrandedCardSchema = t.Object(
  {
    labels: t.Optional(
      t.Array(
        t.String({
          pattern: '^[\\S\\s]*$',
          minLength: 1,
          maxLength: 256,
          title: 'label',
          description: 'Label for the cobranded card.',
        }),
        { minItems: 1, maxItems: 25, description: 'Array of labels for the cobranded card.' },
      ),
    ),
    payee: t.Optional(
      t.Intersect([
        PayeeBaseSchema,
        t.Not(t.Unknown(), {
          title: 'payee',
          description: 'Merchant associated with the purchase.',
        }),
      ]),
    ),
    amount: t.Optional(t.Intersect([MoneySchema, t.Unknown()])),
  },
  {
    title: 'cobranded_card',
    description: 'Details about the merchant cobranded card used for order purchase.',
  },
)

export const PaypalWalletAttributesResponseSchema = t.Object(
  {
    vault: t.Optional(PaypalWalletVaultResponseSchema),
    cobranded_cards: t.Optional(
      t.Array(t.Intersect([CobrandedCardSchema, t.Unknown()]), {
        minItems: 0,
        maxItems: 25,
        description:
          'An array of merchant cobranded cards used by buyer to complete an order. This array will be present if a merchant has onboarded their cobranded card with PayPal and provided corresponding label(s).',
      }),
    ),
  },
  {
    title: 'paypal_wallet_attributes_response',
    description: 'Additional attributes associated with the use of a PayPal Wallet.',
  },
)

export const PaypalWalletResponseSchema = t.Object(
  {
    email_address: t.Optional(t.Intersect([EmailSchema, t.Unknown()])),
    account_id: t.Optional(t.Intersect([AccountId2Schema, t.Unknown()])),
    account_status: t.ReadonlyOptional(
      t.UnionEnum(['VERIFIED', 'UNVERIFIED'], {
        description:
          'The account status indicates whether the buyer has verified the financial details associated with their PayPal account.',
        readOnly: true,
        default: undefined,
      }),
    ),
    name: t.Optional(
      t.Intersect([
        NameSchema,
        t.Not(t.Union([t.Unknown(), t.Unknown(), t.Unknown(), t.Unknown(), t.Unknown()]), {
          description:
            'The name of the PayPal account holder. Supports only the `given_name` and `surname` properties.',
        }),
      ]),
    ),
    phone_type: t.Optional(PhoneTypeSchema),
    phone_number: t.Optional(t.Intersect([Phone3Schema, t.Unknown()])),
    birth_date: t.Optional(t.Intersect([DateNoTimeSchema, t.Unknown()])),
    business_name: t.Optional(
      t.String({
        pattern: '^.*$',
        minLength: 0,
        maxLength: 300,
        description:
          'The business name of the PayPal account holder (populated for business accounts only)',
      }),
    ),
    tax_info: t.Optional(t.Intersect([TaxInfoSchema, t.Unknown()])),
    address: t.Optional(
      t.Intersect([
        AddressPortableSchema,
        t.Not(t.Union([t.Unknown(), t.Unknown(), t.Unknown(), t.Unknown()]), {
          description:
            'The address of the PayPal account holder. Supports only the `address_line_1`, `address_line_2`, `admin_area_1`, `admin_area_2`, `postal_code`, and `country_code` properties. Also referred to as the billing address of the customer.',
        }),
      ]),
    ),
    attributes: t.Optional(PaypalWalletAttributesResponseSchema),
    stored_credential: t.Optional(PaypalWalletStoredCredentialSchema),
    experience_status: t.ReadonlyOptional(
      t.UnionEnum(['NOT_STARTED', 'IN_PROGRESS', 'CANCELED', 'APPROVED'], {
        description:
          "This field indicates the status of PayPal's Checkout experience throughout the order lifecycle. The values reflect the current stage of the checkout process.",
        readOnly: true,
        default: undefined,
      }),
    ),
  },
  { title: 'paypal_wallet_response', description: 'The PayPal Wallet response.' },
)

export const ApplePayCardResponseSchema = t.Intersect(
  [
    t.Intersect([CardResponseSchema, t.Not(t.Union([t.Unknown(), t.Unknown(), t.Unknown()]))]),
    t.Object({
      name: t.Optional(
        t.String({
          pattern: '^[\\S\\s]*$',
          minLength: 0,
          maxLength: 300,
          description: "The card holder's name as it appears on the card.",
        }),
      ),
      billing_address: t.Optional(
        t.Intersect([
          AddressPortableSchema,
          t.Not(t.Union([t.Unknown(), t.Unknown(), t.Unknown(), t.Unknown()]), {
            description:
              'The billing address for this card. Supports only the `address_line_1`, `address_line_2`, `admin_area_1`, `admin_area_2`, `postal_code`, and `country_code` properties.',
          }),
        ]),
      ),
      country_code: t.Optional(t.Intersect([CountryCode2Schema, t.Unknown()])),
    }),
  ],
  {
    title: 'apple_pay_card_response',
    description: 'The Card from Apple Pay Wallet used to fund the payment.',
  },
)

export const IbanLastCharsSchema = t.String({
  pattern: '^.*[a-zA-Z0-9]{4}.*$',
  minLength: 4,
  maxLength: 34,
  title: 'iban_last_chars',
  description: 'The last characters of the IBAN used to pay.',
})

export const BancontactSchema = t.Object(
  {
    name: t.Optional(t.Intersect([FullNameSchema, t.Unknown()])),
    country_code: t.Optional(t.Intersect([CountryCode2Schema, t.Unknown()])),
    bic: t.Optional(t.Intersect([BicSchema, t.Unknown()])),
    iban_last_chars: t.Optional(IbanLastCharsSchema),
    card_last_digits: t.Optional(
      t.String({
        pattern: '^[0-9]{4}$',
        minLength: 4,
        maxLength: 4,
        description: 'The last digits of the card used to fund the Bancontact payment.',
      }),
    ),
  },
  { title: 'bancontact', description: 'Information used to pay Bancontact.' },
)

export const BlikOneClickResponseSchema = t.Object(
  {
    consumer_reference: t.Optional(
      t.String({
        pattern: '^[ -~]{3,64}$',
        minLength: 3,
        maxLength: 64,
        description:
          'The merchant generated, unique reference serving as a primary identifier for accounts connected between Blik and a merchant.',
      }),
    ),
  },
  {
    title: 'blik_one_click_response',
    description: 'Information used to pay using BLIK one-click flow.',
  },
)

export const BlikSchema = t.Object(
  {
    name: t.Optional(t.Intersect([FullNameSchema, t.Unknown()])),
    country_code: t.Optional(t.Intersect([CountryCode2Schema, t.Unknown()])),
    email: t.Optional(t.Intersect([EmailAddressSchema, t.Unknown()])),
    one_click: t.Optional(t.Intersect([BlikOneClickResponseSchema, t.Unknown()])),
  },
  { title: 'blik', description: 'Information used to pay using BLIK.' },
)

export const EpsSchema = t.Object(
  {
    name: t.Optional(t.Intersect([FullNameSchema, t.Unknown()])),
    country_code: t.Optional(t.Intersect([CountryCode2Schema, t.Unknown()])),
    bic: t.Optional(t.Intersect([BicSchema, t.Unknown()])),
  },
  { title: 'eps', description: 'Information used to pay using eps.' },
)

export const GiropaySchema = t.Object(
  {
    name: t.Optional(t.Intersect([FullNameSchema, t.Unknown()])),
    country_code: t.Optional(t.Intersect([CountryCode2Schema, t.Unknown()])),
    bic: t.Optional(t.Intersect([BicSchema, t.Unknown()])),
  },
  { title: 'giropay', description: 'Information needed to pay using giropay.' },
)

export const IdealSchema = t.Object(
  {
    name: t.Optional(t.Intersect([FullNameSchema, t.Unknown()])),
    country_code: t.Optional(t.Intersect([CountryCode2Schema, t.Unknown()])),
    bic: t.Optional(t.Intersect([BicSchema, t.Unknown()])),
    iban_last_chars: t.Optional(IbanLastCharsSchema),
  },
  { title: 'ideal', description: 'Information used to pay using iDEAL.' },
)

export const MybankSchema = t.Object(
  {
    name: t.Optional(t.Intersect([FullNameSchema, t.Unknown()])),
    country_code: t.Optional(t.Intersect([CountryCode2Schema, t.Unknown()])),
    bic: t.Optional(t.Intersect([BicSchema, t.Unknown()])),
    iban_last_chars: t.Optional(IbanLastCharsSchema),
  },
  { title: 'mybank', description: 'Information used to pay using MyBank.' },
)

export const P24Schema = t.Object(
  {
    name: t.Optional(t.Intersect([FullNameSchema, t.Unknown()])),
    email: t.Optional(t.Intersect([EmailAddressSchema, t.Unknown()])),
    country_code: t.Optional(t.Intersect([CountryCode2Schema, t.Unknown()])),
    payment_descriptor: t.Optional(
      t.String({
        pattern: '^[\\S\\s]*$',
        minLength: 1,
        maxLength: 2000,
        description: 'P24 generated payment description.',
      }),
    ),
    method_id: t.Optional(
      t.String({
        pattern: '^[\\S\\s]*$',
        minLength: 1,
        maxLength: 300,
        description: 'Numeric identifier of the payment scheme or bank used for the payment.',
      }),
    ),
    method_description: t.Optional(
      t.String({
        pattern: '^[\\S\\s]*$',
        minLength: 1,
        maxLength: 2000,
        description: 'Friendly name of the payment scheme or bank used for the payment.',
      }),
    ),
  },
  { title: 'p24', description: 'Information used to pay using P24(Przelewy24).' },
)

export const SofortSchema = t.Object(
  {
    name: t.Optional(t.Intersect([FullNameSchema, t.Unknown()])),
    country_code: t.Optional(t.Intersect([CountryCode2Schema, t.Unknown()])),
    bic: t.Optional(t.Intersect([BicSchema, t.Unknown()])),
    iban_last_chars: t.Optional(IbanLastCharsSchema),
  },
  { title: 'sofort', description: 'Information used to pay using Sofort.' },
)

export const TrustlySchema = t.Object(
  {
    name: t.Optional(t.Intersect([FullNameSchema, t.Unknown()])),
    country_code: t.Optional(t.Intersect([CountryCode2Schema, t.Unknown()])),
    email: t.Optional(t.Intersect([EmailAddressSchema, t.Unknown()])),
    bic: t.Optional(t.Intersect([BicSchema, t.Unknown()])),
    iban_last_chars: t.Optional(IbanLastCharsSchema),
  },
  { title: 'trustly', description: 'Information needed to pay using Trustly.' },
)

export const ApplePayAttributesResponseSchema = t.Object(
  { vault: t.Optional(VaultResponseSchema) },
  {
    title: 'apple_pay_attributes_response',
    description: 'Additional attributes associated with the use of Apple Pay.',
  },
)

export const ApplePaySchema = t.Object(
  {
    id: t.Optional(
      t.String({
        pattern: '^.*$',
        minLength: 1,
        maxLength: 250,
        description:
          'ApplePay transaction identifier, this will be the unique identifier for this transaction provided by Apple. The pattern is defined by an external party and supports Unicode.',
      }),
    ),
    token: t.Optional(
      t.String({
        pattern: '^.*$',
        minLength: 1,
        maxLength: 10000,
        description:
          'Encrypted ApplePay token, containing card information. This token would be base64encoded. The pattern is defined by an external party and supports Unicode.',
      }),
    ),
    name: t.Optional(t.Intersect([FullNameSchema, t.Unknown()])),
    email_address: t.Optional(t.Intersect([EmailAddressSchema, t.Unknown()])),
    phone_number: t.Optional(
      t.Intersect([
        PhoneSchema,
        t.Not(t.Union([t.Unknown(), t.Unknown()]), {
          description:
            'The phone number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). Supports only the `national_number` property.',
        }),
      ]),
    ),
    card: t.Optional(t.Intersect([ApplePayCardResponseSchema, t.Unknown()])),
    attributes: t.Optional(t.Intersect([ApplePayAttributesResponseSchema, t.Unknown()])),
    stored_credential: t.Optional(CardStoredCredentialSchema),
  },
  { title: 'apple_pay', description: 'Information needed to pay using ApplePay.' },
)

export const GooglePayCardResponseSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        pattern: '^.{1,300}$',
        minLength: 1,
        maxLength: 300,
        description: "The card holder's name as it appears on the card.",
      }),
    ),
    last_digits: t.ReadonlyOptional(
      t.String({
        pattern: '^[0-9]{2,4}$',
        minLength: 2,
        maxLength: 4,
        description: 'The last digits of the payment card.',
        readOnly: true,
      }),
    ),
    type: t.Optional(t.Intersect([CardTypeSchema, t.Unknown()])),
    brand: t.Optional(t.Intersect([CardBrandSchema, t.Unknown()])),
    billing_address: t.Optional(
      t.Intersect([
        AddressPortableSchema,
        t.Not(t.Union([t.Unknown(), t.Unknown(), t.Unknown(), t.Unknown()]), {
          description:
            'The billing address for this card. Supports only the `address_line_1`, `address_line_2`, `admin_area_1`, `admin_area_2`, `postal_code`, and `country_code` properties.',
        }),
      ]),
    ),
    authentication_result: t.Optional(AuthenticationResponseSchema),
  },
  {
    title: 'google_pay_card_response',
    description:
      'The payment card to use to fund a Google Pay payment response. Can be a credit or debit card.',
  },
)

export const GooglePaySchema = t.Object(
  {
    name: t.Optional(t.Intersect([FullNameSchema, t.Unknown()])),
    email_address: t.Optional(t.Intersect([EmailAddressSchema, t.Unknown()])),
    phone_number: t.Optional(
      t.Intersect([PhoneWithNationalRequiredAndCountryCodeSchema, t.Unknown()]),
    ),
    card: t.Optional(t.Intersect([GooglePayCardResponseSchema, t.Unknown()])),
  },
  { title: 'google_pay', description: 'Google Pay Wallet payment data.' },
)

export const VenmoVaultResponseSchema = t.Intersect(
  [
    t.Intersect([VaultResponseSchema, t.Not(t.Unknown())]),
    t.Object({ customer: t.Optional(VenmoWalletCustomerSchema) }),
  ],
  { title: 'venmo_vault_response', description: 'The details about a saved venmo payment source.' },
)

export const VenmoWalletAttributesResponseSchema = t.Object(
  { vault: t.Optional(VenmoVaultResponseSchema) },
  {
    title: 'venmo_wallet_attributes_response',
    description: 'Additional attributes associated with the use of a Venmo Wallet.',
  },
)

export const VenmoWalletResponseSchema = t.Object(
  {
    email_address: t.Optional(t.Intersect([EmailSchema, t.Unknown()])),
    account_id: t.Optional(t.Intersect([AccountId2Schema, t.Unknown()])),
    user_name: t.Optional(
      t.String({
        pattern: '^[-a-zA-Z0-9_]*$',
        minLength: 1,
        maxLength: 50,
        description: 'The Venmo user name chosen by the user, also know as a Venmo handle.',
      }),
    ),
    name: t.Optional(
      t.Intersect([
        NameSchema,
        t.Not(t.Union([t.Unknown(), t.Unknown(), t.Unknown(), t.Unknown(), t.Unknown()]), {
          description:
            'The name associated with the Venmo account. Supports only the `given_name` and `surname` properties.',
        }),
      ]),
    ),
    phone_number: t.Optional(t.Intersect([Phone3Schema, t.Unknown()])),
    address: t.Optional(
      t.Intersect([
        AddressPortableSchema,
        t.Not(t.Union([t.Unknown(), t.Unknown(), t.Unknown(), t.Unknown()]), {
          description:
            'The address of the payer. Supports only the `address_line_1`, `address_line_2`, `admin_area_1`, `admin_area_2`, `postal_code`, and `country_code` properties. Also referred to as the billing address of the customer.',
        }),
      ]),
    ),
    return_flow: t.ReadonlyOptional(
      t.UnionEnum(['AUTO', 'MANUAL'], {
        description:
          'Merchant preference on how the buyer can navigate back to merchant website post approving the transaction on the Venmo App.',
        default: 'AUTO',
        readOnly: true,
      }),
    ),
    attributes: t.Optional(VenmoWalletAttributesResponseSchema),
  },
  { title: 'venmo_wallet_response', description: 'Venmo wallet response.' },
)

export const CryptoSchema = t.Object(
  {
    country_code: t.Optional(t.Intersect([CountryCodeSchema, t.Unknown()])),
    name: t.Optional(t.Intersect([CryptoAccountHolderNameSchema, t.Unknown()])),
    experience_context: t.Optional(
      t.Intersect([
        ExperienceContextBaseSchema,
        t.Not(t.Union([t.Unknown(), t.Unknown()]), {
          description:
            'Customizes the payer experience during the approval process for the payment.',
        }),
      ]),
    ),
  },
  { title: 'crypto', description: 'Pay With Crypto details response object.' },
)

export const PaymentSourceResponseSchema = t.Object(
  {
    card: t.Optional(CardResponseSchema),
    paypal: t.Optional(PaypalWalletResponseSchema),
    bancontact: t.Optional(BancontactSchema),
    blik: t.Optional(BlikSchema),
    eps: t.Optional(EpsSchema),
    giropay: t.Optional(GiropaySchema),
    ideal: t.Optional(IdealSchema),
    mybank: t.Optional(MybankSchema),
    p24: t.Optional(P24Schema),
    sofort: t.Optional(SofortSchema),
    trustly: t.Optional(TrustlySchema),
    apple_pay: t.Optional(ApplePaySchema),
    google_pay: t.Optional(GooglePaySchema),
    venmo: t.Optional(VenmoWalletResponseSchema),
    crypto: t.Optional(CryptoSchema),
  },
  { title: 'payment_source_response', description: 'The payment source used to fund the payment.' },
)

export const ItemSchema = t.Object(
  {
    name: t.String({
      pattern: '^[\\S\\s]*$',
      minLength: 1,
      maxLength: 127,
      description: 'The item name or title.',
    }),
    unit_amount: t.Intersect([MoneySchema, t.Unknown()]),
    tax: t.Optional(t.Intersect([MoneySchema, t.Unknown()])),
    quantity: t.String({
      pattern: '^[1-9][0-9]{0,9}$',
      minLength: 0,
      maxLength: 10,
      description: 'The item quantity. Must be a whole number.',
    }),
    description: t.Optional(
      t.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 2048,
        description: 'The detailed item description.',
      }),
    ),
    sku: t.Optional(
      t.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 127,
        description: 'The stock keeping unit (SKU) for the item.',
      }),
    ),
    url: t.Optional(
      t.String({
        format: 'uri',
        minLength: 1,
        maxLength: 2048,
        description:
          'The URL to the item being purchased. Visible to buyer and used in buyer experiences.',
      }),
    ),
    category: t.Optional(
      t.UnionEnum(['DIGITAL_GOODS', 'PHYSICAL_GOODS', 'DONATION'], {
        description: 'The item category type.',
        default: undefined,
      }),
    ),
    image_url: t.Optional(
      t.String({
        format: 'uri',
        minLength: 1,
        maxLength: 2048,
        description:
          "The URL of the item's image. File type and size restrictions apply. An image that violates these restrictions will not be honored.",
      }),
    ),
    upc: t.Optional(t.Intersect([UniversalProductCodeSchema, t.Unknown()])),
    billing_plan: t.Optional(OrderBillingPlanSchema),
  },
  { title: 'item', description: 'The details for the items to be purchased.' },
)

export const TrackerStatusSchema = t.UnionEnum(['CANCELLED', 'SHIPPED'], {
  title: 'Tracker Status',
  description: 'The status of the item shipment.',
  default: undefined,
})

export const TrackerItemSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        pattern: '^[\\S\\s]*$',
        minLength: 1,
        maxLength: 127,
        description: 'The item name or title.',
      }),
    ),
    quantity: t.Optional(
      t.String({
        pattern: '^[1-9][0-9]{0,9}$',
        minLength: 1,
        maxLength: 10,
        description: 'The item quantity. Must be a whole number.',
      }),
    ),
    sku: t.Optional(
      t.String({
        pattern: '^[\\S\\s]*$',
        minLength: 1,
        maxLength: 127,
        description:
          'The stock keeping unit (SKU) for the item. This can contain unicode characters.',
      }),
    ),
    url: t.Optional(
      t.String({
        format: 'uri',
        minLength: 1,
        maxLength: 2048,
        description:
          'The URL to the item being purchased. Visible to buyer and used in buyer experiences.',
      }),
    ),
    image_url: t.Optional(
      t.String({
        format: 'uri',
        minLength: 1,
        maxLength: 2048,
        description:
          "The URL of the item's image. File type and size restrictions apply. An image that violates these restrictions will not be honored.",
      }),
    ),
    upc: t.Optional(t.Intersect([UniversalProductCodeSchema, t.Unknown()])),
  },
  { title: 'tracker_item', description: 'The details of the items in the shipment.' },
)

export const LinkSchema2Schema = t.Object(
  {
    additionalItems: t.Optional(
      t.Object({}, { title: 'additional_items', description: 'Any additional items.' }),
    ),
    dependencies: t.Optional(
      t.Object({}, { title: 'Dependencies', description: 'Any Dependencies.' }),
    ),
    items: t.Optional(t.Object({}, { title: 'Items', description: 'An item.' })),
    definitions: t.Optional(t.Object({}, { title: 'Definitions', description: 'Definitions.' })),
    patternProperties: t.Optional(
      t.Object({}, { title: 'pattern_properties', description: 'The pattern properties.' }),
    ),
    properties: t.Optional(t.Object({}, { title: 'Properties', description: 'Properties.' })),
    allOf: t.Optional(
      t.Array(
        t.Object(
          {},
          {
            title: 'all_of_item',
            description: 'A sub-schema against which the data must validate.',
          },
        ),
        {
          minItems: 0,
          maxItems: 32767,
          title: 'all_of',
          description: 'An array of sub-schemas. The data must validate against all sub-schemas.',
        },
      ),
    ),
    anyOf: t.Optional(
      t.Array(
        t.Object(
          {},
          {
            title: 'any_of_item',
            description: 'A sub-schema against which the data must validate.',
          },
        ),
        {
          minItems: 0,
          maxItems: 32767,
          title: 'any_of',
          description:
            'An array of sub-schemas. The data must validate against one or more sub-schemas.',
        },
      ),
    ),
    oneOf: t.Optional(
      t.Array(
        t.Object(
          {},
          {
            title: 'one_of_item',
            description: 'A sub-schema against which the data must validate.',
          },
        ),
        {
          minItems: 0,
          maxItems: 32767,
          title: 'one_of',
          description: 'An array of sub-schemas. The data must validate against one sub-schema.',
        },
      ),
    ),
    not: t.Optional(t.Object({}, { title: 'Not', description: 'Not.' })),
    links: t.ReadonlyOptional(
      t.Array(t.Object({}, { title: 'link', description: 'A link.', readOnly: true }), {
        minItems: 0,
        maxItems: 32767,
        description: 'An array of links.',
        readOnly: true,
      }),
    ),
    fragmentResolution: t.Optional(
      t.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 2147483647,
        title: 'fragment_resolution',
        description: 'The fragment resolution.',
      }),
    ),
    media: t.Optional(
      t.Object(
        {
          type: t.Optional(
            t.String({
              pattern: '^[\\S\\s]*$',
              minLength: 0,
              maxLength: 2147483647,
              description:
                'The media type. See [Multipurpose Internet Mail Extensions (MIME) Part Two: Media Types](https://tools.ietf.org/html/rfc2046).',
            }),
          ),
          binaryEncoding: t.Optional(
            t.String({
              pattern: '^[\\S\\s]*$',
              minLength: 0,
              maxLength: 2147483647,
              title: 'binary_encoding',
              description:
                'The content-encoding scheme. See [Multipurpose Internet Mail Extensions (MIME) Part One: Format of Internet Message Bodies](https://tools.ietf.org/html/rfc2045).',
            }),
          ),
        },
        { title: 'Media', description: 'The media type and context-encoding scheme.' },
      ),
    ),
    pathStart: t.Optional(
      t.String({
        format: 'uri',
        minLength: 0,
        maxLength: 2147483647,
        title: 'path_start',
        description: "To apply this schema to the instances' URIs, start the URIs with this value.",
      }),
    ),
  },
  { title: 'Link Schema', description: 'The request data or link target.' },
)

export const LinkDescription2Schema = t.Object(
  {
    href: t.String({
      pattern: '^[\\S\\s]*$',
      minLength: 0,
      maxLength: 2147483647,
      description:
        'The complete target URL. To make the related call, combine the method with this [URI Template-formatted](https://tools.ietf.org/html/rfc6570) link. For pre-processing, include the `$`, `(`, and `)` characters. The `href` is the key HATEOAS component that links a completed call with a subsequent call.',
    }),
    rel: t.String({
      pattern: '^[\\S\\s]*$',
      minLength: 0,
      maxLength: 2147483647,
      description:
        'The [link relation type](https://tools.ietf.org/html/rfc5988#section-4), which serves as an ID for a link that unambiguously describes the semantics of the link. See [Link Relations](https://www.iana.org/assignments/link-relations/link-relations.xhtml).',
    }),
    method: t.Optional(
      t.UnionEnum(['GET', 'POST', 'PUT', 'DELETE', 'HEAD', 'CONNECT', 'OPTIONS', 'PATCH'], {
        description: 'The HTTP method required to make the related call.',
        default: undefined,
      }),
    ),
    title: t.Optional(
      t.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 2147483647,
        description: 'The link title.',
      }),
    ),
    mediaType: t.Optional(
      t.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 2147483647,
        title: 'media_type',
        description:
          'The media type, as defined by [RFC 2046](https://www.ietf.org/rfc/rfc2046.txt). Describes the link target.',
      }),
    ),
    encType: t.Optional(
      t.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 2147483647,
        title: 'enc_type',
        description: 'The media type in which to submit the request data.',
        default: 'application/json',
      }),
    ),
    schema: t.Optional(t.Intersect([LinkSchema2Schema, t.Unknown()])),
    targetSchema: t.Optional(t.Intersect([LinkSchema2Schema, t.Unknown()])),
  },
  {
    title: 'Link Description',
    description:
      'The request-related [HATEOAS link](/api/rest/responses/#hateoas-links) information.',
  },
)

export const TrackerSchema = t.Intersect(
  [
    t.Object({
      id: t.ReadonlyOptional(
        t.String({
          pattern: '^[\\S\\s]*$',
          minLength: 0,
          maxLength: 2147483647,
          description: 'The tracker id.',
          readOnly: true,
        }),
      ),
      status: t.Optional(TrackerStatusSchema),
      items: t.Optional(
        t.Array(t.Intersect([TrackerItemSchema, t.Unknown()]), {
          minItems: 0,
          maxItems: 32767,
          description: 'An array of details of items in the shipment.',
        }),
      ),
      links: t.ReadonlyOptional(
        t.Array(t.Intersect([LinkDescription2Schema, t.Unknown()]), {
          minItems: 0,
          maxItems: 32767,
          description: 'An array of request-related HATEOAS links.',
          readOnly: true,
        }),
      ),
    }),
    ActivityTimestampsSchema,
  ],
  { title: 'tracker', description: 'The tracking response on creation of tracker.' },
)

export const ShippingWithTrackingDetailsSchema = t.Intersect(
  [
    ShippingDetailSchema,
    t.Object({
      phone_number: t.Optional(
        t.Intersect([PhoneWithNationalRequiredAndCountryCodeSchema, t.Unknown()]),
      ),
      trackers: t.Optional(
        t.Array(TrackerSchema, {
          minItems: 0,
          maxItems: 32767,
          description: 'An array of trackers for a transaction.',
        }),
      ),
    }),
  ],
  { title: 'shipping_with_tracking_details', description: 'The order shipping details.' },
)

export const AuthorizationStatusDetailsSchema = t.Object(
  {
    reason: t.Optional(
      t.UnionEnum(['PENDING_REVIEW', 'DECLINED_BY_RISK_FRAUD_FILTERS'], {
        title: 'Authorization Incomplete Reason',
        description: 'The reason why the authorized status is `PENDING`.',
        default: undefined,
      }),
    ),
  },
  {
    title: 'authorization_status_details',
    description: 'The details of the authorized payment status.',
  },
)

export const AuthorizationStatusSchema = t.Object(
  {
    status: t.ReadonlyOptional(
      t.UnionEnum(['CREATED', 'CAPTURED', 'DENIED', 'PARTIALLY_CAPTURED', 'VOIDED', 'PENDING'], {
        title: 'Authorization Status',
        description: 'The status for the authorized payment.',
        readOnly: true,
        default: undefined,
      }),
    ),
    status_details: t.Optional(t.Intersect([AuthorizationStatusDetailsSchema, t.Unknown()])),
  },
  {
    title: 'authorization_status',
    description: 'The status fields and status details for an authorized payment.',
  },
)

export const SellerProtectionSchema = t.Object(
  {
    status: t.ReadonlyOptional(
      t.UnionEnum(['ELIGIBLE', 'PARTIALLY_ELIGIBLE', 'NOT_ELIGIBLE'], {
        title: 'Seller Protection Status',
        description:
          'Indicates whether the transaction is eligible for seller protection. For information, see [PayPal Seller Protection for Merchants](https://www.paypal.com/us/webapps/mpp/security/seller-protection).',
        readOnly: true,
        default: undefined,
      }),
    ),
    dispute_categories: t.ReadonlyOptional(
      t.Array(
        t.UnionEnum(['ITEM_NOT_RECEIVED', 'UNAUTHORIZED_TRANSACTION'], {
          title: 'dispute_category',
          description: 'The condition that is covered for the transaction.',
          default: undefined,
        }),
        {
          minItems: 0,
          maxItems: 32767,
          description: 'An array of conditions that are covered for the transaction.',
          readOnly: true,
        },
      ),
    ),
  },
  {
    title: 'seller_protection',
    description:
      'The level of protection offered as defined by [PayPal Seller Protection for Merchants](https://www.paypal.com/us/webapps/mpp/security/seller-protection).',
  },
)

export const AuthorizationSchema = t.Intersect(
  [
    AuthorizationStatusSchema,
    t.Object({
      id: t.ReadonlyOptional(
        t.String({
          pattern: '^[\\S\\s]*$',
          minLength: 0,
          maxLength: 2147483647,
          description: 'The PayPal-generated ID for the authorized payment.',
          readOnly: true,
        }),
      ),
      amount: t.Optional(t.Intersect([AmountWithBreakdownSchema, t.Unknown()])),
      invoice_id: t.ReadonlyOptional(
        t.String({
          pattern: '^[\\S\\s]*$',
          minLength: 0,
          maxLength: 2147483647,
          description:
            "The API caller-provided external invoice number for this order. Appears in both the payer's transaction history and the emails that the payer receives.",
          readOnly: true,
        }),
      ),
      custom_id: t.Optional(
        t.String({
          pattern: '^[\\S\\s]*$',
          minLength: 0,
          maxLength: 255,
          description:
            'The API caller-provided external ID. Used to reconcile API caller-initiated transactions with PayPal transactions. Appears in transaction and settlement reports.',
        }),
      ),
      network_transaction_reference: t.Optional(NetworkTransactionSchema),
      seller_protection: t.Optional(t.Intersect([SellerProtectionSchema, t.Unknown()])),
      expiration_time: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
      links: t.ReadonlyOptional(
        t.Array(t.Intersect([LinkDescription2Schema, t.Unknown()]), {
          minItems: 0,
          maxItems: 32767,
          description:
            'An array of related [HATEOAS links](/docs/api/reference/api-responses/#hateoas-links).',
          readOnly: true,
        }),
      ),
    }),
    ActivityTimestampsSchema,
  ],
  { title: 'authorization', description: 'The authorized payment transaction.' },
)

export const ProcessorResponseSchema = t.Object(
  {
    avs_code: t.ReadonlyOptional(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            'The address verification code for Visa, Discover, Mastercard, or American Express transactions.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    cvv_code: t.ReadonlyOptional(
      t.UnionEnum(['E', 'I', 'M', 'N', 'P', 'S', 'U', 'X', 'All others', '0', '1', '2', '3', '4'], {
        description:
          'The card verification value code for for Visa, Discover, Mastercard, or American Express.',
        readOnly: true,
        default: undefined,
      }),
    ),
    response_code: t.ReadonlyOptional(
      t.UnionEnum(
        [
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
        ],
        {
          description: 'Processor response code for the non-PayPal payment processor errors.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    payment_advice_code: t.ReadonlyOptional(
      t.UnionEnum(
        ['01', '02', '03', '04', '21', '22', '24', '25', '26', '27', '28', '29', '30', '40', '43'],
        {
          description:
            'The declined payment transactions might have payment advice codes. The card networks, like Visa and Mastercard, return payment advice codes.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
  },
  {
    title: 'processor_response',
    description:
      'The processor response information for payment requests, such as direct credit card transactions.',
  },
)

export const AuthorizationWithAdditionalDataSchema = t.Intersect(
  [
    AuthorizationSchema,
    t.Object({
      processor_response: t.Optional(t.Intersect([ProcessorResponseSchema, t.Unknown()])),
    }),
  ],
  {
    title: 'authorization_with_additional_data',
    description:
      'The authorization with additional payment details, such as risk assessment and processor response. These details are populated only for certain payment methods.',
  },
)

export const CaptureStatusDetailsSchema = t.Object(
  {
    reason: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          title: 'Capture Incomplete Reason',
          description: 'The reason why the captured payment status is `PENDING` or `DENIED`.',
          default: undefined,
        },
      ),
    ),
  },
  { title: 'capture_status_details', description: 'The details of the captured payment status.' },
)

export const CaptureStatusSchema = t.Object(
  {
    status: t.ReadonlyOptional(
      t.UnionEnum(
        ['COMPLETED', 'DECLINED', 'PARTIALLY_REFUNDED', 'PENDING', 'REFUNDED', 'FAILED'],
        {
          title: 'Capture Status',
          description: 'The status of the captured payment.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    status_details: t.Optional(t.Intersect([CaptureStatusDetailsSchema, t.Unknown()])),
  },
  { title: 'capture_status', description: 'The status and status details of a captured payment.' },
)

export const ExchangeRateSchema = t.Object(
  {
    source_currency: t.Optional(t.Intersect([CurrencyCodeSchema, t.Unknown()])),
    target_currency: t.Optional(t.Intersect([CurrencyCodeSchema, t.Unknown()])),
    value: t.Optional(
      t.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 2147483647,
        description:
          'The target currency amount. Equivalent to one unit of the source currency. Formatted as integer or decimal value with one to 15 digits to the right of the decimal point.',
      }),
    ),
  },
  {
    title: 'exchange_rate',
    description:
      'The exchange rate that determines the amount to convert from one currency to another currency.',
    readOnly: true,
  },
)

export const SellerReceivableBreakdownSchema = t.Object(
  {
    gross_amount: t.Intersect([MoneySchema, t.Unknown()]),
    paypal_fee: t.Optional(t.Intersect([MoneySchema, t.Unknown()])),
    paypal_fee_in_receivable_currency: t.Optional(t.Intersect([MoneySchema, t.Unknown()])),
    net_amount: t.Optional(t.Intersect([MoneySchema, t.Unknown()])),
    receivable_amount: t.Optional(t.Intersect([MoneySchema, t.Unknown()])),
    exchange_rate: t.Optional(t.Intersect([ExchangeRateSchema, t.Unknown()])),
    platform_fees: t.Optional(
      t.Array(t.Intersect([PlatformFeeSchema, t.Unknown()]), {
        minItems: 0,
        maxItems: 1,
        description:
          'An array of platform or partner fees, commissions, or brokerage fees that associated with the captured payment.',
      }),
    ),
  },
  {
    title: 'Seller Receivable Breakdown',
    description:
      'The detailed breakdown of the capture activity. This is not available for transactions that are in pending state.',
  },
)

export const CaptureSchema = t.Intersect(
  [
    CaptureStatusSchema,
    t.Object({
      id: t.ReadonlyOptional(
        t.String({
          pattern: '^[\\S\\s]*$',
          minLength: 0,
          maxLength: 2147483647,
          description: 'The PayPal-generated ID for the captured payment.',
          readOnly: true,
        }),
      ),
      amount: t.Optional(t.Intersect([AmountWithBreakdownSchema, t.Unknown()])),
      invoice_id: t.ReadonlyOptional(
        t.String({
          pattern: '^[\\S\\s]*$',
          minLength: 0,
          maxLength: 2147483647,
          description:
            "The API caller-provided external invoice number for this order. Appears in both the payer's transaction history and the emails that the payer receives.",
          readOnly: true,
        }),
      ),
      custom_id: t.Optional(
        t.String({
          pattern: '^[\\S\\s]*$',
          minLength: 0,
          maxLength: 255,
          description:
            'The API caller-provided external ID. Used to reconcile API caller-initiated transactions with PayPal transactions. Appears in transaction and settlement reports.',
        }),
      ),
      network_transaction_reference: t.Optional(NetworkTransactionSchema),
      seller_protection: t.Optional(t.Intersect([SellerProtectionSchema, t.Unknown()])),
      final_capture: t.ReadonlyOptional(
        t.Boolean({
          description:
            'Indicates whether you can make additional captures against the authorized payment. Set to `true` if you do not intend to capture additional payments against the authorization. Set to `false` if you intend to capture additional payments against the authorization.',
          default: false,
          readOnly: true,
        }),
      ),
      seller_receivable_breakdown: t.Optional(
        t.Intersect([SellerReceivableBreakdownSchema, t.Unknown()]),
      ),
      disbursement_mode: t.Optional(DisbursementModeSchema),
      links: t.ReadonlyOptional(
        t.Array(t.Intersect([LinkDescription2Schema, t.Unknown()]), {
          minItems: 0,
          maxItems: 32767,
          description:
            'An array of related [HATEOAS links](/docs/api/reference/api-responses/#hateoas-links).',
          readOnly: true,
        }),
      ),
      processor_response: t.Optional(t.Intersect([ProcessorResponseSchema, t.Unknown()])),
    }),
    ActivityTimestampsSchema,
  ],
  { title: 'capture', description: 'A captured payment.' },
)

export const RefundStatusDetailsSchema = t.Object(
  {
    reason: t.Optional(
      t.Literal('ECHECK', {
        title: 'Refund Incomplete Reason',
        description: 'The reason why the refund has the `PENDING` or `FAILED` status.',
      }),
    ),
  },
  { title: 'refund_status_details', description: 'The details of the refund status.' },
)

export const RefundStatusSchema = t.Object(
  {
    status: t.ReadonlyOptional(
      t.UnionEnum(['CANCELLED', 'FAILED', 'PENDING', 'COMPLETED'], {
        title: 'Refund Status With Details',
        description: 'The status of the refund.',
        readOnly: true,
        default: undefined,
      }),
    ),
    status_details: t.Optional(t.Intersect([RefundStatusDetailsSchema, t.Unknown()])),
  },
  { title: 'refund_status', description: 'The refund status with details.' },
)

export const NetAmountBreakdownItemSchema = t.Object(
  {
    payable_amount: t.Optional(t.Intersect([MoneySchema, t.Unknown()])),
    converted_amount: t.Optional(t.Intersect([MoneySchema, t.Unknown()])),
    exchange_rate: t.Optional(t.Intersect([ExchangeRateSchema, t.Unknown()])),
  },
  {
    title: 'net_amount_breakdown',
    description:
      'The net amount. Returned when the currency of the refund is different from the currency of the PayPal account where the merchant holds their funds.',
  },
)

export const RefundSchema = t.Intersect(
  [
    RefundStatusSchema,
    t.Object(
      {
        id: t.ReadonlyOptional(
          t.String({
            pattern: '^[\\S\\s]*$',
            minLength: 0,
            maxLength: 2147483647,
            description: 'The PayPal-generated ID for the refund.',
            readOnly: true,
          }),
        ),
        amount: t.Optional(t.Intersect([MoneySchema, t.Unknown()])),
        invoice_id: t.ReadonlyOptional(
          t.String({
            pattern: '^[\\S\\s]*$',
            minLength: 0,
            maxLength: 2147483647,
            description:
              "The API caller-provided external invoice number for this order. Appears in both the payer's transaction history and the emails that the payer receives.",
            readOnly: true,
          }),
        ),
        custom_id: t.Optional(
          t.String({
            pattern: '^[A-Za-z0-9-_.,]*$',
            minLength: 1,
            maxLength: 255,
            description:
              'The API caller-provided external ID. Used to reconcile API caller-initiated transactions with PayPal transactions. Appears in transaction and settlement reports.',
          }),
        ),
        acquirer_reference_number: t.Optional(
          t.String({
            pattern: '^[a-zA-Z0-9]+$',
            minLength: 1,
            maxLength: 36,
            description:
              'Reference ID issued for the card transaction. This ID can be used to track the transaction across processors, card brands and issuing banks.',
          }),
        ),
        note_to_payer: t.ReadonlyOptional(
          t.String({
            pattern: '^[\\S\\s]*$',
            minLength: 0,
            maxLength: 2147483647,
            description:
              "The reason for the refund. Appears in both the payer's transaction history and the emails that the payer receives.",
            readOnly: true,
          }),
        ),
        seller_payable_breakdown: t.ReadonlyOptional(
          t.Object(
            {
              gross_amount: t.Optional(t.Intersect([MoneySchema, t.Unknown()])),
              paypal_fee: t.Optional(t.Intersect([MoneySchema, t.Unknown()])),
              paypal_fee_in_receivable_currency: t.Optional(
                t.Intersect([MoneySchema, t.Unknown()]),
              ),
              net_amount: t.Optional(t.Intersect([MoneySchema, t.Unknown()])),
              net_amount_in_receivable_currency: t.Optional(
                t.Intersect([MoneySchema, t.Unknown()]),
              ),
              platform_fees: t.Optional(
                t.Array(t.Intersect([PlatformFeeSchema, t.Unknown()]), {
                  minItems: 0,
                  maxItems: 1,
                  description:
                    'An array of platform or partner fees, commissions, or brokerage fees for the refund.',
                }),
              ),
              net_amount_breakdown: t.ReadonlyOptional(
                t.Array(t.Intersect([NetAmountBreakdownItemSchema, t.Unknown()]), {
                  minItems: 0,
                  maxItems: 32767,
                  description:
                    'An array of breakdown values for the net amount. Returned when the currency of the refund is different from the currency of the PayPal account where the payee holds their funds.',
                  readOnly: true,
                }),
              ),
              total_refunded_amount: t.Optional(t.Intersect([MoneySchema, t.Unknown()])),
            },
            {
              title: 'Seller Payable Breakdown',
              description: 'The breakdown of the refund.',
              readOnly: true,
            },
          ),
        ),
        payer: t.Optional(t.Intersect([PayeeBaseSchema, t.Unknown()])),
        links: t.ReadonlyOptional(
          t.Array(t.Intersect([LinkDescription2Schema, t.Unknown()]), {
            minItems: 0,
            maxItems: 32767,
            description:
              'An array of related [HATEOAS links](/docs/api/reference/api-responses/#hateoas-links).',
            readOnly: true,
          }),
        ),
      },
      {
        title: 'Refund Properties',
        description:
          'The detailed properties of the refund transaction, including identifiers, amounts, breakdowns, and associated metadata.',
      },
    ),
    ActivityTimestampsSchema,
  ],
  { title: 'refund', description: 'The refund information.' },
)

export const PaymentCollectionSchema = t.Object(
  {
    authorizations: t.Optional(
      t.Array(t.Intersect([AuthorizationWithAdditionalDataSchema, t.Unknown()]), {
        minItems: 0,
        maxItems: 32767,
        description:
          'An array of authorized payments for a purchase unit. A purchase unit can have zero or more authorized payments.',
      }),
    ),
    captures: t.Optional(
      t.Array(t.Intersect([CaptureSchema, t.Unknown()]), {
        minItems: 0,
        maxItems: 32767,
        description:
          'An array of captured payments for a purchase unit. A purchase unit can have zero or more captured payments.',
      }),
    ),
    refunds: t.Optional(
      t.Array(t.Intersect([RefundSchema, t.Unknown()]), {
        minItems: 0,
        maxItems: 32767,
        description:
          'An array of refunds for a purchase unit. A purchase unit can have zero or more refunds.',
      }),
    ),
  },
  {
    title: 'Payment Collection',
    description:
      'The collection of payments, or transactions, for a purchase unit in an order. For example, authorized payments, captured payments, and refunds.',
  },
)

export const PurchaseUnitSchema = t.Object(
  {
    reference_id: t.Optional(
      t.String({
        pattern: '^[\\S\\s]*$',
        minLength: 1,
        maxLength: 256,
        description:
          'The API caller-provided external ID for the purchase unit. Required for multiple purchase units when you must update the order through `PATCH`. If you omit this value and the order contains only one purchase unit, PayPal sets this value to `default`. <blockquote><strong>Note:</strong> If there are multiple purchase units, <code>reference_id</code> is required for each purchase unit.</blockquote>',
      }),
    ),
    amount: t.Optional(AmountWithBreakdownSchema),
    payee: t.Optional(t.Intersect([PayeeSchema, t.Unknown()])),
    payment_instruction: t.Optional(PaymentInstructionSchema),
    description: t.Optional(
      t.String({
        pattern: '^[\\S\\s]*$',
        minLength: 1,
        maxLength: 127,
        description: 'The purchase description.',
      }),
    ),
    custom_id: t.Optional(
      t.String({
        pattern: '^[\\S\\s]*$',
        minLength: 1,
        maxLength: 255,
        description:
          'The API caller-provided external ID. Used to reconcile API caller-initiated transactions with PayPal transactions. Appears in transaction and settlement reports.',
      }),
    ),
    invoice_id: t.Optional(
      t.String({
        pattern: '^[\\S\\s]*$',
        minLength: 1,
        maxLength: 127,
        description: 'The API caller-provided external invoice ID for this order.',
      }),
    ),
    id: t.Optional(
      t.String({
        pattern: '^[\\S\\s]*$',
        minLength: 1,
        maxLength: 19,
        description:
          "The PayPal-generated ID for the purchase unit. This ID appears in both the payer's transaction history and the emails that the payer receives. In addition, this ID is available in transaction and settlement reports that merchants and API callers can use to reconcile transactions. This ID is only available when an order is saved by calling <code>v2/checkout/orders/id/save</code>.",
      }),
    ),
    soft_descriptor: t.Optional(
      t.String({
        pattern: '^[\\S\\s]*$',
        minLength: 1,
        maxLength: 22,
        description:
          "The payment descriptor on account transactions on the customer's credit card statement, that PayPal sends to processors. The maximum length of the soft descriptor information that you can pass in the API field is 22 characters, in the following format:<code>22 - len(PAYPAL * (8)) - len(<var>Descriptor in Payment Receiving Preferences of Merchant account</var> + 1)</code>The PAYPAL prefix uses 8 characters.<br/><br/>The soft descriptor supports the following ASCII characters:<ul><li>Alphanumeric characters</li><li>Dashes</li><li>Asterisks</li><li>Periods (.)</li><li>Spaces</li></ul>For Wallet payments marketplace integrations:<ul><li>The merchant descriptor in the Payment Receiving Preferences must be the marketplace name.</li><li>You can't use the remaining space to show the customer service number.</li><li>The remaining spaces can be a combination of seller name and country.</li></ul><br/>For unbranded payments (Direct Card) marketplace integrations, use a combination of the seller name and phone number.",
      }),
    ),
    items: t.Optional(
      t.Array(t.Intersect([ItemSchema, t.Unknown()]), {
        minItems: 0,
        maxItems: 32767,
        description: 'An array of items that the customer purchases from the merchant.',
      }),
    ),
    shipping: t.Optional(t.Intersect([ShippingWithTrackingDetailsSchema, t.Unknown()])),
    supplementary_data: t.Optional(t.Intersect([SupplementaryDataSchema, t.Unknown()])),
    payments: t.Optional(t.Intersect([PaymentCollectionSchema, t.Unknown()])),
  },
  {
    title: 'Purchase Unit',
    description:
      'The purchase unit details. Used to capture required information for the payment contract.',
  },
)

export const OrderStatusSchema = t.UnionEnum(
  ['CREATED', 'SAVED', 'APPROVED', 'VOIDED', 'COMPLETED', 'PAYER_ACTION_REQUIRED'],
  { title: 'Order Status', description: 'The order status.', default: undefined },
)

export const OrderSchema = t.Intersect(
  [
    t.Intersect([ActivityTimestampsSchema, t.Unknown()]),
    t.Object(
      {
        id: t.ReadonlyOptional(
          t.String({
            pattern: '^[\\S\\s]*$',
            minLength: 0,
            maxLength: 2147483647,
            description: 'The ID of the order.',
            readOnly: true,
          }),
        ),
        payment_source: t.Optional(PaymentSourceResponseSchema),
        intent: t.Optional(CheckoutPaymentIntentSchema),
        payer: t.Optional(t.Intersect([PayerSchema, t.Unknown()])),
        purchase_units: t.Optional(
          t.Array(t.Intersect([PurchaseUnitSchema, t.Unknown()]), {
            minItems: 1,
            maxItems: 10,
            description:
              'An array of purchase units. Each purchase unit establishes a contract between a customer and merchant. Each purchase unit represents either a full or partial order that the customer intends to purchase from the merchant.',
          }),
        ),
        status: t.Optional(t.Intersect([OrderStatusSchema, t.Unknown()])),
        links: t.ReadonlyOptional(
          t.Array(t.Intersect([LinkDescription2Schema, t.Unknown()]), {
            minItems: 0,
            maxItems: 32767,
            description:
              'An array of request-related HATEOAS links. To complete payer approval, use the `approve` link to redirect the payer. The API caller has 6 hours (default setting, this which can be changed by your account manager to 24/48/72 hours to accommodate your use case) from the time the order is created, to redirect your payer. Once redirected, the API caller has 6 hours for the payer to approve the order and either authorize or capture the order. If you are not using the PayPal JavaScript SDK to initiate PayPal Checkout (in context) ensure that you include `application_context.return_url` is specified or you will get "We\'re sorry, Things don\'t appear to be working at the moment" after the payer approves the payment.',
            readOnly: true,
          }),
        ),
      },
      { title: 'Order', description: 'The order details.' },
    ),
  ],
  { title: 'Order', description: 'The order details.' },
)

export const PatchSchema = t.Object(
  {
    op: t.UnionEnum(['add', 'remove', 'replace', 'move', 'copy', 'test'], {
      description: 'The operation.',
      default: undefined,
    }),
    path: t.Optional(
      t.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 2147483647,
        description:
          'The <a href="https://tools.ietf.org/html/rfc6901">JSON Pointer</a> to the target document location at which to complete the operation.',
      }),
    ),
    value: t.Optional(t.Unknown()),
    from: t.Optional(
      t.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 2147483647,
        description:
          'The <a href="https://tools.ietf.org/html/rfc6901">JSON Pointer</a> to the target document location from which to move the value. Required for the <code>move</code> operation.',
      }),
    ),
  },
  { title: 'Patch', description: 'The JSON patch object to apply partial updates to resources.' },
)

export const PatchRequestSchema = t.Array(t.Intersect([PatchSchema, t.Unknown()]), {
  minItems: 0,
  maxItems: 32767,
  title: 'Patch Request',
  description: 'An array of JSON patch objects to apply partial updates to resources.',
})

export const OrderConfirmApplicationContextSchema = t.Object(
  {
    brand_name: t.Optional(
      t.String({
        pattern: '^[\\S\\s]*$',
        minLength: 1,
        maxLength: 127,
        description: 'Label to present to your payer as part of the PayPal hosted web experience.',
      }),
    ),
    locale: t.Optional(t.Intersect([LanguageSchema, t.Unknown()])),
    return_url: t.Optional(
      t.String({
        format: 'uri',
        minLength: 10,
        maxLength: 4000,
        description:
          'The URL where the customer is redirected after the customer approves the payment.',
      }),
    ),
    cancel_url: t.Optional(
      t.String({
        format: 'uri',
        minLength: 10,
        maxLength: 4000,
        description:
          'The URL where the customer is redirected after the customer cancels the payment.',
      }),
    ),
    stored_payment_source: t.Optional(StoredPaymentSourceSchema),
  },
  {
    title: 'Order Confirm Application Context',
    description: 'Customizes the payer confirmation experience.',
  },
)

export const ConfirmOrderRequestSchema = t.Object(
  {
    payment_source: PaymentSourceSchema,
    application_context: t.Optional(OrderConfirmApplicationContextSchema),
  },
  {
    title: 'confirm_order_request',
    description:
      'Payer confirms the intent to pay for the Order using the provided payment source.',
  },
)

export const OrderAuthorizeRequestSchema = t.Object(
  { payment_source: t.Optional(t.Intersect([PaymentSourceSchema, t.Unknown()])) },
  { title: 'Order Authorize Request', description: 'The authorization of an order request.' },
)

export const OrderAuthorizeResponseSchema = t.Intersect(
  [
    t.Intersect([ActivityTimestampsSchema, t.Unknown()]),
    t.Object(
      {
        id: t.ReadonlyOptional(
          t.String({
            pattern: '^[\\S\\s]*$',
            minLength: 0,
            maxLength: 2147483647,
            description: 'The ID of the order.',
            readOnly: true,
          }),
        ),
        payment_source: t.Optional(
          t.Intersect([
            PaymentSourceResponseSchema,
            t.Not(
              t.Union([
                t.Unknown(),
                t.Unknown(),
                t.Unknown(),
                t.Unknown(),
                t.Unknown(),
                t.Unknown(),
                t.Unknown(),
                t.Unknown(),
                t.Unknown(),
                t.Unknown(),
                t.Unknown(),
                t.Unknown(),
                t.Unknown(),
                t.Unknown(),
                t.Unknown(),
                t.Unknown(),
                t.Unknown(),
                t.Unknown(),
                t.Unknown(),
                t.Unknown(),
                t.Unknown(),
                t.Unknown(),
                t.Unknown(),
              ]),
            ),
          ]),
        ),
        intent: t.Optional(CheckoutPaymentIntentSchema),
        payer: t.Optional(PayerSchema),
        purchase_units: t.Optional(
          t.Array(t.Intersect([PurchaseUnitSchema, t.Unknown()]), {
            minItems: 1,
            maxItems: 10,
            description:
              'An array of purchase units. Each purchase unit establishes a contract between a customer and merchant. Each purchase unit represents either a full or partial order that the customer intends to purchase from the merchant.',
          }),
        ),
        status: t.Optional(t.Intersect([OrderStatusSchema, t.Unknown()])),
        links: t.ReadonlyOptional(
          t.Array(t.Intersect([LinkDescription2Schema, t.Unknown()]), {
            minItems: 0,
            maxItems: 32767,
            description:
              'An array of request-related HATEOAS links. To complete payer approval, use the `approve` link to redirect the payer. The API caller has 6 hours (default setting, this which can be changed by your account manager to 24/48/72 hours to accommodate your use case) from the time the order is created, to redirect your payer. Once redirected, the API caller has 6 hours for the payer to approve the order and either authorize or capture the order. If you are not using the PayPal JavaScript SDK to initiate PayPal Checkout (in context) ensure that you include `application_context.return_url` is specified or you will get "We\'re sorry, Things don\'t appear to be working at the moment" after the payer approves the payment.',
            readOnly: true,
          }),
        ),
      },
      { title: 'Order Authorize Response', description: 'The order authorize response.' },
    ),
  ],
  { title: 'Order Authorize Response', description: 'The order authorize response.' },
)

export const OrderCaptureRequestSchema = t.Object(
  {
    payment_source: t.Optional(
      t.Intersect([
        PaymentSourceSchema,
        t.Not(
          t.Union([
            t.Unknown(),
            t.Unknown(),
            t.Unknown(),
            t.Unknown(),
            t.Unknown(),
            t.Unknown(),
            t.Unknown(),
            t.Unknown(),
            t.Unknown(),
            t.Unknown(),
            t.Unknown(),
            t.Unknown(),
            t.Unknown(),
            t.Unknown(),
            t.Unknown(),
            t.Unknown(),
            t.Unknown(),
            t.Unknown(),
            t.Unknown(),
            t.Unknown(),
            t.Unknown(),
            t.Unknown(),
            t.Unknown(),
            t.Unknown(),
            t.Unknown(),
            t.Unknown(),
            t.Unknown(),
            t.Unknown(),
            t.Unknown(),
            t.Unknown(),
            t.Unknown(),
            t.Unknown(),
            t.Unknown(),
            t.Unknown(),
            t.Unknown(),
            t.Unknown(),
            t.Unknown(),
            t.Unknown(),
            t.Unknown(),
          ]),
        ),
      ]),
    ),
  },
  { title: 'Order Capture Request', description: 'Completes an capture payment for an order.' },
)

export const ShipmentCarrierSchema = t.UnionEnum(
  [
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
  ],
  {
    title: 'carrier',
    description:
      'The carrier for the shipment. Some carriers have a global version as well as local subsidiaries. The subsidiaries are repeated over many countries and might also have an entry in the global list. Choose the carrier for your country. If the carrier is not available for your country, choose the global version of the carrier. If your carrier name is not in the list, set `carrier` to `OTHER` and set carrier name in `carrier_name_other`. For allowed values, see <a href="/docs/tracking/reference/carriers/">Carriers</a>.',
    default: undefined,
  },
)

export const ShipmentTrackerSchema = t.Object(
  {
    tracking_number: t.String({
      pattern: '^[\\S\\s]*$',
      minLength: 1,
      maxLength: 64,
      description: 'The tracking number for the shipment. This property supports Unicode.',
    }),
    carrier: ShipmentCarrierSchema,
    carrier_name_other: t.Optional(
      t.String({
        pattern: '^[\\S\\s]*$',
        minLength: 1,
        maxLength: 64,
        description:
          'The name of the carrier for the shipment. Provide this value only if the carrier parameter is OTHER. This property supports Unicode.',
      }),
    ),
  },
  { title: 'tracker', description: 'The tracking information for a shipment.' },
)

export const OrderTrackerRequestSchema = t.Intersect(
  [
    ShipmentTrackerSchema,
    t.Object(
      {
        capture_id: t.String({
          pattern: '^[a-zA-Z0-9]*$',
          minLength: 1,
          maxLength: 50,
          description: 'The PayPal capture ID.',
        }),
        notify_payer: t.Optional(
          t.Boolean({
            description:
              "If true, PayPal will send an email notification to the payer of the PayPal transaction. The email contains the tracking details provided through the Orders tracking API request. Independent of any value passed for `notify_payer`, the payer may receive tracking notifications within the PayPal app, based on the user's notification preferences.",
            default: false,
          }),
        ),
        items: t.Optional(
          t.Array(t.Intersect([TrackerItemSchema, t.Unknown()]), {
            minItems: 0,
            maxItems: 32767,
            description: 'An array of details of items in the shipment.',
          }),
        ),
      },
      { title: 'tracker_request', description: 'The tracking details of an order.' },
    ),
  ],
  { title: 'tracker_request', description: 'The tracking details of an order.' },
)

export const OrderUpdateCallbackRequestSchema = t.Object(
  {
    id: t.ReadonlyOptional(
      t.String({
        pattern: '^[A-Z0-9-]+$',
        minLength: 1,
        maxLength: 36,
        description: 'The ID of the order.',
        readOnly: true,
      }),
    ),
    shipping_address: t.Optional(
      t.Intersect([
        AddressPortableSchema,
        t.Not(
          t.Union([t.Unknown(), t.Unknown(), t.Unknown(), t.Unknown(), t.Unknown(), t.Unknown()]),
          {
            description:
              'Redacted shipping address to be used for shipping options and tax calculations.',
          },
        ),
      ]),
    ),
    shipping_option: t.Optional(
      t.Intersect([
        ShippingOptionSchema,
        t.Not(t.Unknown(), { description: 'Buyer selected shipping option.' }),
      ]),
    ),
    purchase_units: t.Array(t.Intersect([PurchaseUnitRequestSchema, t.Unknown()]), {
      minItems: 1,
      maxItems: 1,
      description:
        'An array of purchase units. At present only 1 purchase_unit is supported. Each purchase unit establishes a contract between a payer and the payee. Each purchase unit represents either a full or partial order that the payer intends to purchase from the payee.',
    }),
  },
  {
    title: 'OrderUpdateCallbackRequest',
    description: 'Shipping Options Callback request. This will be implemented by the merchants.',
  },
)

export const OrderUpdateCallbackResponseSchema = t.Object(
  {
    id: t.ReadonlyOptional(
      t.String({
        pattern: '^[A-Z0-9-]+$',
        minLength: 1,
        maxLength: 36,
        description: 'The ID of the order.',
        readOnly: true,
      }),
    ),
  },
  {
    title: 'OrderUpdateCallbackResponse',
    description: 'Returns the updated shipping options for an order.',
  },
)

export const OrderUpdateCallbackErrorResponseDetailsSchema = t.Object(
  {
    field: t.Optional(
      t.String({
        pattern: '^.*$',
        minLength: 0,
        maxLength: 256,
        description:
          "The field that caused the error. If this field is in the body, set this value to the field's JSON pointer value. Required for client-side errors.",
      }),
    ),
    value: t.Optional(
      t.String({
        pattern: '^.*$',
        minLength: 0,
        maxLength: 1024,
        description: 'The value of the field that caused the error.',
      }),
    ),
    issue: t.String({
      pattern: '^.*$',
      minLength: 0,
      maxLength: 256,
      description: 'The unique, fine-grained application-level error code.',
    }),
  },
  {
    title: 'OrderUpdateCallbackErrorResponseDetails',
    description: 'The error details. Required for client-side `4XX` errors.',
  },
)

export const OrderUpdateCallbackErrorResponseSchema = t.Object(
  {
    name: t.String({
      pattern: '^.*$',
      minLength: 1,
      maxLength: 256,
      description: 'The human-readable, unique name of the error.',
    }),
    message: t.Optional(
      t.String({
        pattern: '^.*$',
        minLength: 1,
        maxLength: 2048,
        description: 'The message that describes the error.',
      }),
    ),
    details: t.Optional(
      t.Array(OrderUpdateCallbackErrorResponseDetailsSchema, {
        minItems: 1,
        maxItems: 100,
        description: 'An array of additional details about the error.',
      }),
    ),
  },
  { title: 'OrderUpdateCallbackErrorResponse', description: 'The error details.' },
)
