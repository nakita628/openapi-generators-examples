import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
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

export const GuidSchema = Type.String({
  ref: 'guid',
  pattern: '^[A-Za-z0-9-{}(),]*$',
  minLength: 1,
  maxLength: 68,
  description: 'A Globally Unique Identifier (GUID) value.',
})

export type Guid = Static<typeof GuidSchema>

export const StandardHeaderSchemaSchema = Type.String({
  ref: 'standard_header_schema',
  pattern: '^.*$',
  minLength: 1,
  maxLength: 16000,
  description:
    'Standard headers are generally less restrictive in structure due to historical precedent across browsers, etc. This is a common schema for use in defining most standard headers.',
})

export type StandardHeaderSchema = Static<typeof StandardHeaderSchemaSchema>

export const CheckoutPaymentIntentSchema = Type.Union(
  [Type.Literal('CAPTURE'), Type.Literal('AUTHORIZE')],
  {
    ref: 'checkout_payment_intent',
    description:
      'The intent to either capture payment immediately or authorize a payment for an order after order creation.',
  },
)

export type CheckoutPaymentIntent = Static<typeof CheckoutPaymentIntentSchema>

export const EmailSchema = Type.String({
  ref: 'email',
  pattern:
    "^.*(?:[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+(?:\\.[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+)*|(?:[\\x01-\\x08\\x0b\\x0c\\x0e-\\x1f\\x21\\x23-\\x5b\\x5d-\\x7f]|\\[\\x01-\\x09\\x0b\\x0c\\x0e-\\x7f])*\")@(?:(?:[a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?\\.)+[a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?|\\[(?:(?:(2(5[0-5]|[0-4][0-9])|1[0-9][0-9]|[1-9]?[0-9]))\\.){3}(?:(2(5[0-5]|[0-4][0-9])|1[0-9][0-9]|[1-9]?[0-9])|[a-zA-Z0-9-]*[a-zA-Z0-9]:(?:[\\x01-\\x08\\x0b\\x0c\\x0e-\\x1f\\x21-\\x5a\\x53-\\x7f]|\\[\\x01-\\x09\\x0b\\x0c\\x0e-\\x7f])+)\\]).*$",
  minLength: 3,
  maxLength: 254,
  description:
    'The internationalized email address.<blockquote><strong>Note:</strong> Up to 64 characters are allowed before and 255 characters are allowed after the <code>@</code> sign. However, the generally accepted maximum length for an email address is 254 characters. The pattern verifies that an unquoted <code>@</code> sign exists.</blockquote>',
})

export type Email = Static<typeof EmailSchema>

export const AccountIdSchema = Type.String({
  ref: 'account_id',
  pattern: '^[2-9A-HJ-NP-Z]{13}$',
  minLength: 13,
  maxLength: 13,
  description: 'The account identifier for a PayPal account.',
})

export type AccountId = Static<typeof AccountIdSchema>

export const PayerBaseSchema = Type.Object(
  {
    email_address: Type.Optional(
      Type.Intersect([EmailSchema, Type.Any({ description: 'The email address of the payer.' })]),
    ),
    payer_id: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({ description: 'The PayPal-assigned ID for the payer.', readOnly: true }),
      ]),
    ),
  },
  {
    ref: 'payer_base',
    description:
      'The customer who approves and pays for the order. The customer is also known as the payer.',
  },
)

export type PayerBase = Static<typeof PayerBaseSchema>

export const NameSchema = Type.Object(
  {
    prefix: Type.Optional(
      Type.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 140,
        description: "The prefix, or title, to the party's name.",
      }),
    ),
    given_name: Type.Optional(
      Type.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 140,
        description: "When the party is a person, the party's given, or first, name.",
      }),
    ),
    surname: Type.Optional(
      Type.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 140,
        description:
          "When the party is a person, the party's surname or family name. Also known as the last name. Required when the party is a person. Use also to store multiple surnames including the matronymic, or mother's, surname.",
      }),
    ),
    middle_name: Type.Optional(
      Type.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 140,
        description:
          "When the party is a person, the party's middle name. Use also to store multiple middle names including the patronymic, or father's, middle name.",
      }),
    ),
    suffix: Type.Optional(
      Type.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 140,
        description: "The suffix for the party's name.",
      }),
    ),
    full_name: Type.Optional(
      Type.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 300,
        description: "When the party is a person, the party's full name.",
      }),
    ),
  },
  { ref: 'name', description: 'The name of the party.' },
)

export type Name = Static<typeof NameSchema>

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

export const PhoneNumberWithoutCountryCodeSchema = Type.Object(
  {
    national_number: Type.String({
      pattern: '^[0-9]{1,14}?$',
      minLength: 1,
      maxLength: 14,
      description:
        'The national number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). The combined length of the country calling code (CC) and the national number must not be greater than 15 digits. The national number consists of a national destination code (NDC) and subscriber number (SN).',
    }),
  },
  {
    ref: 'phone_number_without_country_code',
    description:
      'A structured representation of a phone number conforming to the international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en),requiring only the national_number field.',
  },
)

export type PhoneNumberWithoutCountryCode = Static<typeof PhoneNumberWithoutCountryCodeSchema>

export const PhoneWithTypeSchema = Type.Object(
  {
    phone_type: Type.Optional(PhoneTypeSchema),
    phone_number: Type.Intersect([
      PhoneNumberWithoutCountryCodeSchema,
      Type.Any({
        description:
          'The phone number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). Supports only the `national_number` property.',
      }),
    ]),
  },
  { ref: 'phone_with_type', description: 'The phone information.' },
)

export type PhoneWithType = Static<typeof PhoneWithTypeSchema>

export const DateNoTimeSchema = Type.String({
  ref: 'date_no_time',
  pattern: '^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])$',
  minLength: 10,
  maxLength: 10,
  description:
    'The stand-alone date, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). To represent special legal values, such as a date of birth, you should use dates with no associated time or time-zone data. Whenever possible, use the standard `date_time` type. This regular expression does not validate all dates. For example, February 31 is valid and nothing is known about leap years.',
})

export type DateNoTime = Static<typeof DateNoTimeSchema>

export const TaxInfoSchema = Type.Object(
  {
    tax_id: Type.String({
      pattern: '^.*([a-zA-Z0-9]).*$',
      minLength: 1,
      maxLength: 14,
      description: "The customer's tax ID value.",
    }),
    tax_id_type: Type.Union([Type.Literal('BR_CPF'), Type.Literal('BR_CNPJ')], {
      description: "The customer's tax ID type.",
    }),
  },
  {
    ref: 'tax_info',
    description:
      'The tax ID of the customer. The customer is also known as the payer. Both `tax_id` and `tax_id_type` are required.',
  },
)

export type TaxInfo = Static<typeof TaxInfoSchema>

export const CountryCodeSchema = Type.String({
  ref: 'country_code',
  pattern: '^([A-Z]{2}|C2)$',
  minLength: 2,
  maxLength: 2,
  description:
    'The [2-character ISO 3166-1 code](/api/rest/reference/country-codes/) that identifies the country or region.<blockquote><strong>Note:</strong> The country code for Great Britain is <code>GB</code> and not <code>UK</code> as used in the top-level domain names for that country. Use the `C2` country code for China worldwide for comparable uncontrolled price (CUP) method, bank card, and cross-border transactions.</blockquote>',
})

export type CountryCode = Static<typeof CountryCodeSchema>

export const AddressPortableSchema = Type.Object(
  {
    address_line_1: Type.Optional(
      Type.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 300,
        description:
          'The first line of the address, such as number and street, for example, `173 Drury Lane`. Needed for data entry, and Compliance and Risk checks. This field needs to pass the full address.',
      }),
    ),
    address_line_2: Type.Optional(
      Type.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 300,
        description: 'The second line of the address, for example, a suite or apartment number.',
      }),
    ),
    address_line_3: Type.Optional(
      Type.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 100,
        description:
          'The third line of the address, if needed. Examples include a street complement for Brazil, direction text, such as `next to Walmart`, or a landmark in an Indian address.',
      }),
    ),
    admin_area_4: Type.Optional(
      Type.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 100,
        description:
          'The neighborhood, ward, or district. This is smaller than `admin_area_level_3` or `sub_locality`. Value is:<ul><li>The postal sorting code that is used in Guernsey and many French territories, such as French Guiana.</li><li>The fine-grained administrative levels in China.</li></ul>',
      }),
    ),
    admin_area_3: Type.Optional(
      Type.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 100,
        description:
          "The sub-locality, suburb, neighborhood, or district. This is smaller than `admin_area_level_2`. Value is:<ul><li>Brazil. Suburb, *bairro*, or neighborhood.</li><li>India. Sub-locality or district. Street name information isn't always available, but a sub-locality or district can be a very small area.</li></ul>",
      }),
    ),
    admin_area_2: Type.Optional(
      Type.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 120,
        description: 'A city, town, or village. Smaller than `admin_area_level_1`.',
      }),
    ),
    admin_area_1: Type.Optional(
      Type.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 300,
        description:
          'The highest-level sub-division in a country, which is usually a province, state, or ISO-3166-2 subdivision. This data is formatted for postal delivery, for example, `CA` and not `California`. Value, by country, is:<ul><li>UK. A county.</li><li>US. A state.</li><li>Canada. A province.</li><li>Japan. A prefecture.</li><li>Switzerland. A *kanton*.</li></ul>',
      }),
    ),
    postal_code: Type.Optional(
      Type.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 60,
        description:
          'The postal code, which is the ZIP code or equivalent. Typically required for countries with a postal code or an equivalent. See [postal code](https://en.wikipedia.org/wiki/Postal_code).',
      }),
    ),
    country_code: CountryCodeSchema,
    address_details: Type.Optional(
      Type.Object(
        {
          street_number: Type.Optional(
            Type.String({
              pattern: '^[\\S\\s]*$',
              minLength: 0,
              maxLength: 100,
              description: 'The street number.',
            }),
          ),
          street_name: Type.Optional(
            Type.String({
              pattern: '^[\\S\\s]*$',
              minLength: 0,
              maxLength: 100,
              description: 'The street name. Just `Drury` in `Drury Lane`.',
            }),
          ),
          street_type: Type.Optional(
            Type.String({
              pattern: '^[\\S\\s]*$',
              minLength: 0,
              maxLength: 100,
              description: 'The street type. For example, avenue, boulevard, road, or expressway.',
            }),
          ),
          delivery_service: Type.Optional(
            Type.String({
              pattern: '^[\\S\\s]*$',
              minLength: 0,
              maxLength: 100,
              description:
                'The delivery service. Post office box, bag number, or post office name.',
            }),
          ),
          building_name: Type.Optional(
            Type.String({
              pattern: '^[\\S\\s]*$',
              minLength: 0,
              maxLength: 100,
              description:
                'A named locations that represents the premise. Usually a building name or number or collection of buildings with a common name or number. For example, <code>Craven House</code>.',
            }),
          ),
          sub_building: Type.Optional(
            Type.String({
              pattern: '^[\\S\\s]*$',
              minLength: 0,
              maxLength: 100,
              description:
                'The first-order entity below a named building or location that represents the sub-premise. Usually a single building within a collection of buildings with a common name. Can be a flat, story, floor, room, or apartment.',
            }),
          ),
        },
        {
          description:
            "The non-portable additional address details include fine-grain address information for Compliance, Risk, and other scenarios. This isn't portable with common third-party and open source applications. This can include data that is redundant with core fields. For example, `address_portable.address_line_1` is usually a combination of `address_details.street_number`, `street_name`, and `street_type`.",
        },
      ),
    ),
  },
  {
    ref: 'address_portable',
    description:
      'The portable international postal address. Maps to [AddressValidationMetadata](https://github.com/googlei18n/libaddressinput/wiki/AddressValidationMetadata) and HTML 5.1 [Autofilling form controls: the autocomplete attribute](https://www.w3.org/TR/html51/sec-forms.html#autofilling-form-controls-the-autocomplete-attribute).',
  },
)

export type AddressPortable = Static<typeof AddressPortableSchema>

export const CountryCode2Schema = Type.String({
  ref: 'country_code-2',
  pattern: '^([A-Z]{2}|C2)$',
  minLength: 2,
  maxLength: 2,
  description:
    'The [two-character ISO 3166-1 code](/api/rest/reference/country-codes/) that identifies the country or region.<blockquote><strong>Note:</strong> The country code for Great Britain is <code>GB</code> and not <code>UK</code> as used in the top-level domain names for that country. Use the `C2` country code for China worldwide for comparable uncontrolled price (CUP) method, bank card, and cross-border transactions.</blockquote>',
})

export type CountryCode2 = Static<typeof CountryCode2Schema>

// FIXME: JSON Schema `not` is not enforced by this generator; TypeBox v1 has no runtime `Type.Not` and `Value.Check` ignores the keyword (the schema is generated without it)
export const PayerSchema = Type.Intersect(
  [
    PayerBaseSchema,
    Type.Object({
      name: Type.Optional(
        Type.Intersect([
          NameSchema,
          Type.Any({
            description:
              'The name of the payer. Supports only the `given_name` and `surname` properties.',
          }),
        ]),
      ),
      phone: Type.Optional(
        Type.Intersect([
          PhoneWithTypeSchema,
          Type.Any({
            description:
              'The phone number of the customer. Available only when you enable the **Contact Telephone Number** option in the <a href="https://www.paypal.com/cgi-bin/customerprofileweb?cmd=_profile-website-payments">**Profile & Settings**</a> for the merchant\'s PayPal account. The `phone.phone_number` supports only `national_number`.',
          }),
        ]),
      ),
      birth_date: Type.Optional(
        Type.Intersect([
          DateNoTimeSchema,
          Type.Any({ description: 'The birth date of the payer in `YYYY-MM-DD` format.' }),
        ]),
      ),
      tax_info: Type.Optional(
        Type.Intersect([
          TaxInfoSchema,
          Type.Any({
            description:
              "The tax information of the payer. Required only for Brazilian payer's. Both `tax_id` and `tax_id_type` are required.",
          }),
        ]),
      ),
      address: Type.Optional(
        Type.Intersect([
          AddressPortableSchema,
          Type.Any({
            description:
              'The address of the payer. Supports only the `address_line_1`, `address_line_2`, `admin_area_1`, `admin_area_2`, `postal_code`, and `country_code` properties. Also referred to as the billing address of the customer.',
          }),
        ]),
      ),
    }),
  ],
  {
    ref: 'payer',
    description:
      'The customer who approves and pays for the order. The customer is also known as the payer.',
  },
)

export type Payer = Static<typeof PayerSchema>

export const CurrencyCodeSchema = Type.String({
  ref: 'currency_code',
  pattern: '^[\\S\\s]*$',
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
      minLength: 0,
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

export const DiscountWithBreakdownSchema = Type.Intersect([MoneySchema, Type.Object({})], {
  ref: 'discount_with_breakdown',
  description:
    'The discount amount and currency code. For list of supported currencies and decimal precision, see the PayPal REST APIs <a href="/docs/integration/direct/rest/currency-codes/">Currency Codes</a>.',
})

export type DiscountWithBreakdown = Static<typeof DiscountWithBreakdownSchema>

export const AmountBreakdownSchema = Type.Object(
  {
    item_total: Type.Optional(
      Type.Intersect([
        MoneySchema,
        Type.Any({
          description:
            'The subtotal for all items. Required if the request includes `purchase_units[].items[].unit_amount`. Must equal the sum of `(items[].unit_amount * items[].quantity)` for all items. <code>item_total.value</code> can not be a negative number.',
        }),
      ]),
    ),
    shipping: Type.Optional(
      Type.Intersect([
        MoneySchema,
        Type.Any({
          description:
            'The shipping fee for all items within a given `purchase_unit`. <code>shipping.value</code> can not be a negative number.',
        }),
      ]),
    ),
    handling: Type.Optional(
      Type.Intersect([
        MoneySchema,
        Type.Any({
          description:
            'The handling fee for all items within a given `purchase_unit`. <code>handling.value</code> can not be a negative number.',
        }),
      ]),
    ),
    tax_total: Type.Optional(
      Type.Intersect([
        MoneySchema,
        Type.Any({
          description:
            'The total tax for all items. Required if the request includes `purchase_units.items.tax`. Must equal the sum of `(items[].tax * items[].quantity)` for all items. <code>tax_total.value</code> can not be a negative number.',
        }),
      ]),
    ),
    insurance: Type.Optional(
      Type.Intersect([
        MoneySchema,
        Type.Any({
          description:
            'The insurance fee for all items within a given `purchase_unit`. <code>insurance.value</code> can not be a negative number.',
        }),
      ]),
    ),
    shipping_discount: Type.Optional(
      Type.Intersect([
        MoneySchema,
        Type.Any({
          description:
            'The shipping discount for all items within a given `purchase_unit`. <code>shipping_discount.value</code> can not be a negative number.',
        }),
      ]),
    ),
    discount: Type.Optional(
      Type.Intersect([
        DiscountWithBreakdownSchema,
        Type.Any({
          description:
            'The discount for all items within a given `purchase_unit`. <code>discount.value</code> can not be a negative number.',
        }),
      ]),
    ),
  },
  {
    ref: 'amount_breakdown',
    description:
      'The breakdown of the amount. Breakdown provides details such as total item amount, total tax amount, shipping, handling, insurance, and discounts, if any.',
  },
)

export type AmountBreakdown = Static<typeof AmountBreakdownSchema>

export const AmountWithBreakdownSchema = Type.Intersect(
  [MoneySchema, Type.Object({ breakdown: Type.Optional(AmountBreakdownSchema) })],
  {
    ref: 'amount_with_breakdown',
    description:
      'The total order amount with an optional breakdown that provides details, such as the total item amount, total tax amount, shipping, handling, insurance, and discounts, if any.<br/>If you specify `amount.breakdown`, the amount equals `item_total` plus `tax_total` plus `shipping` plus `handling` plus `insurance` minus `shipping_discount` minus discount.<br/>The amount must be a positive number. For listed of supported currencies and decimal precision, see the PayPal REST APIs <a href="/docs/integration/direct/rest/currency-codes/">Currency Codes</a>.',
  },
)

export type AmountWithBreakdown = Static<typeof AmountWithBreakdownSchema>

export const PayeeBaseSchema = Type.Object(
  {
    email_address: Type.Optional(
      Type.Intersect([EmailSchema, Type.Any({ description: 'The email address of merchant.' })]),
    ),
    merchant_id: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({ description: 'The encrypted PayPal account ID of the merchant.' }),
      ]),
    ),
  },
  {
    ref: 'payee_base',
    description:
      'The details for the merchant who receives the funds and fulfills the order. The merchant is also known as the payee.',
  },
)

export type PayeeBase = Static<typeof PayeeBaseSchema>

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

export const PayeeSchema = Type.Intersect([PayeeBaseSchema, Type.Object({})], {
  ref: 'payee',
  description:
    'The merchant who receives the funds and fulfills the order. The merchant is also known as the payee.',
})

export type Payee = Static<typeof PayeeSchema>

export const PlatformFeeSchema = Type.Object(
  {
    amount: Type.Intersect([
      MoneySchema,
      Type.Any({ description: 'The fee for this transaction.' }),
    ]),
    payee: Type.Optional(
      Type.Intersect([
        PayeeBaseSchema,
        Type.Any({ description: 'The recipient of the fee for this transaction.' }),
      ]),
    ),
  },
  {
    ref: 'platform_fee',
    description:
      'The platform or partner fee, commission, or brokerage fee that is associated with the transaction. Not a separate or isolated transaction leg from the external perspective. The platform fee is limited in scope and is always associated with the original payment for the purchase unit.',
  },
)

export type PlatformFee = Static<typeof PlatformFeeSchema>

export const DisbursementModeSchema = Type.Optional(
  Type.Union([Type.Literal('INSTANT'), Type.Literal('DELAYED')], {
    ref: 'disbursement_mode',
    description: 'The funds that are held on behalf of the merchant.',
    default: 'INSTANT',
  }),
)

export type DisbursementMode = Static<typeof DisbursementModeSchema>

export const PaymentInstructionSchema = Type.Object(
  {
    platform_fees: Type.Optional(
      Type.Array(Type.Intersect([PlatformFeeSchema, Type.Any()]), {
        minItems: 0,
        maxItems: 1,
        description:
          'An array of various fees, commissions, tips, or donations. This field is only applicable to merchants that been enabled for PayPal Complete Payments Platform for Marketplaces and Platforms capability.',
      }),
    ),
    disbursement_mode: Type.Optional(
      Type.Intersect([
        DisbursementModeSchema,
        Type.Any({
          description:
            'The funds that are held payee by the marketplace/platform. This field is only applicable to merchants that been enabled for PayPal Complete Payments Platform for Marketplaces and Platforms capability.',
        }),
      ]),
    ),
    payee_pricing_tier_id: Type.Optional(
      Type.String({
        pattern: '^.*$',
        minLength: 1,
        maxLength: 20,
        description:
          "This field is only enabled for selected merchants/partners to use and provides the ability to trigger a specific pricing rate/plan for a payment transaction. The list of eligible 'payee_pricing_tier_id' would be provided to you by your Account Manager. Specifying values other than the one provided to you by your account manager would result in an error.",
      }),
    ),
    payee_receivable_fx_rate_id: Type.Optional(
      Type.String({
        pattern: '^.*$',
        minLength: 1,
        maxLength: 4000,
        description:
          'FX identifier generated returned by PayPal to be used for payment processing in order to honor FX rate (for eligible integrations) to be used when amount is settled/received into the payee account.',
      }),
    ),
  },
  {
    ref: 'payment_instruction',
    description:
      'Any additional payment instructions to be consider during payment processing. This processing instruction is applicable for Capturing an order or Authorizing an Order.',
  },
)

export type PaymentInstruction = Static<typeof PaymentInstructionSchema>

export const UniversalProductCodeSchema = Type.Object(
  {
    type: Type.Union(
      [
        Type.Literal('UPC-A'),
        Type.Literal('UPC-B'),
        Type.Literal('UPC-C'),
        Type.Literal('UPC-D'),
        Type.Literal('UPC-E'),
        Type.Literal('UPC-2'),
        Type.Literal('UPC-5'),
      ],
      { description: 'The Universal Product Code type.' },
    ),
    code: Type.String({
      pattern: '^[0-9]{0,17}$',
      minLength: 6,
      maxLength: 17,
      description: 'The UPC product code of the item.',
    }),
  },
  { ref: 'universal_product_code', description: 'The Universal Product Code of the item.' },
)

export type UniversalProductCode = Static<typeof UniversalProductCodeSchema>

export const PricingSchemeSchema = Type.Object(
  {
    price: Type.Optional(
      Type.Intersect([
        MoneySchema,
        Type.Any({
          description: 'The price the customer will be charged based on the pricing model',
        }),
      ]),
    ),
    pricing_model: Type.Union(
      [Type.Literal('FIXED'), Type.Literal('VARIABLE'), Type.Literal('AUTO_RELOAD')],
      { description: 'The pricing model for the billing cycle.' },
    ),
    reload_threshold_amount: Type.Optional(
      Type.Intersect([
        MoneySchema,
        Type.Any({
          description:
            'The threshold amount on which the reload charge would be triggered. This will be associated with the account-balance where if the account-balance goes below this amount then customer would incur reload charge.',
        }),
      ]),
    ),
  },
  { ref: 'pricing_scheme', description: 'The pricing scheme details.' },
)

export type PricingScheme = Static<typeof PricingSchemeSchema>

export const BillingCycleSchema = Type.Object(
  {
    tenure_type: Type.Union([Type.Literal('REGULAR'), Type.Literal('TRIAL')], {
      description:
        'The tenure type of the billing cycle identifies if the billing cycle is a trial(free or discounted) or regular billing cycle.',
    }),
    pricing_scheme: Type.Optional(
      Type.Intersect([
        PricingSchemeSchema,
        Type.Any({
          description:
            'The active pricing scheme for this billing cycle. A free trial billing cycle does not require a pricing scheme.',
        }),
      ]),
    ),
    total_cycles: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 999,
        description:
          'The number of times this billing cycle gets executed. Trial billing cycles can only be executed a finite number of times (value between <code>1</code> and <code>999</code> for <code>total_cycles</code>). Regular billing cycles can be executed infinite times (value of <code>0</code> for <code>total_cycles</code>) or a finite number of times (value between <code>1</code> and <code>999</code> for <code>total_cycles</code>).',
        default: 1,
      }),
    ),
    sequence: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 3,
        description:
          'The order in which this cycle is to run among other billing cycles. For example, a trial billing cycle has a `sequence` of `1` while a regular billing cycle has a `sequence` of `2`, so that trial cycle runs before the regular cycle.',
        default: 1,
      }),
    ),
    start_date: Type.Optional(
      Type.Intersect([
        DateNoTimeSchema,
        Type.Any({
          description:
            'The start date for the billing cycle, in YYYY-MM-DD. This field should be not be provided if the billing cycle starts at the time of checkout. When this field is not provided, the billing cycle amount will be included in any data validations confirming that the total provided by the merchant match the sum of individual items due at the time of checkout. Only one billing cycle (with sequence equal to 1) can have a no start date.',
        }),
      ]),
    ),
  },
  {
    ref: 'billing_cycle',
    description:
      'The billing cycle providing details of the billing frequency, amount, duration and if the billing cycle is a free, discounted or regular billing cycle. The sequence of the billing cycle will be in the following order - free trial billing cycle(s), discounted trial billing cycle(s), regular billing cycle(s).',
  },
)

export type BillingCycle = Static<typeof BillingCycleSchema>

export const OrderBillingPlanSchema = Type.Object(
  {
    billing_cycles: Type.Array(BillingCycleSchema, {
      minItems: 1,
      maxItems: 3,
      description:
        'An array of billing cycles for trial billing and regular billing. A plan can have at most two trial cycles and only one regular cycle.',
    }),
    setup_fee: Type.Optional(
      Type.Intersect([
        MoneySchema,
        Type.Any({
          description: 'The setup fee for the recurring plan. Ensure its part of the item amount.',
        }),
      ]),
    ),
    name: Type.Optional(
      Type.String({
        pattern: "^[A-Za-z0-9() +',.:-]+$",
        minLength: 1,
        maxLength: 127,
        description: 'Name of the recurring plan.',
      }),
    ),
  },
  {
    ref: 'order_billing_plan',
    description:
      'Metadata for merchant-managed recurring billing plans. Valid only during the saved payment method token or billing agreement creation.',
  },
)

export type OrderBillingPlan = Static<typeof OrderBillingPlanSchema>

export const ItemRequestSchema = Type.Object(
  {
    name: Type.String({
      pattern: '^[\\S\\s]*$',
      minLength: 1,
      maxLength: 3000,
      description:
        'The item name or title. <blockquote>This field supports up to 3000 characters, but <strong>any content beyond 127 characters (including spaces) will be truncated. The 127 character limit is reflected in the response</strong> representation of this field</blockquote>.',
    }),
    unit_amount: Type.Intersect([
      MoneySchema,
      Type.Any({
        description:
          'The item price or rate per unit. If you specify <code>unit_amount</code>, <code>purchase_units[].amount.breakdown.item_total</code> is required. Must equal <code>unit_amount * quantity</code> for all items. <code>unit_amount.value</code> can not be a negative number.',
      }),
    ]),
    tax: Type.Optional(
      Type.Intersect([
        MoneySchema,
        Type.Any({
          description:
            'The item tax for each unit. If <code>tax</code> is specified, <code>purchase_units[].amount.breakdown.tax_total</code> is required. Must equal <code>tax * quantity</code> for all items. <code>tax.value</code> can not be a negative number.',
        }),
      ]),
    ),
    quantity: Type.String({
      pattern: '^[1-9][0-9]{0,9}$',
      minLength: 0,
      maxLength: 10,
      description: 'The item quantity. Must be a whole number.',
    }),
    description: Type.Optional(
      Type.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 4000,
        description:
          '<blockquote>This field supports up to 4000 characters, but <strong>any content beyond 2048 characters (including spaces) will be truncated. The 2048 character limit is reflected in the response</strong> representation of this field</blockquote>.',
      }),
    ),
    sku: Type.Optional(
      Type.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 127,
        description: 'The stock keeping unit (SKU) for the item.',
      }),
    ),
    url: Type.Optional(
      Type.String({
        format: 'uri',
        minLength: 1,
        maxLength: 2048,
        description:
          'The URL to the item being purchased. Visible to buyer and used in buyer experiences.',
      }),
    ),
    category: Type.Optional(
      Type.Union(
        [Type.Literal('DIGITAL_GOODS'), Type.Literal('PHYSICAL_GOODS'), Type.Literal('DONATION')],
        { description: 'The item category type.' },
      ),
    ),
    image_url: Type.Optional(
      Type.String({
        format: 'uri',
        minLength: 1,
        maxLength: 2048,
        description:
          "The URL of the item's image. File type and size restrictions apply. An image that violates these restrictions will not be honored.",
      }),
    ),
    upc: Type.Optional(
      Type.Intersect([
        UniversalProductCodeSchema,
        Type.Any({ description: 'The Universal Product Code of the item.' }),
      ]),
    ),
    billing_plan: Type.Optional(OrderBillingPlanSchema),
  },
  { ref: 'item_request', description: 'The details for the items to be purchased.' },
)

export type ItemRequest = Static<typeof ItemRequestSchema>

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

export const ShippingTypeSchema = Type.Optional(
  Type.Union(
    [
      Type.Literal('SHIPPING'),
      Type.Literal('PICKUP'),
      Type.Literal('PICKUP_IN_STORE'),
      Type.Literal('PICKUP_FROM_PERSON'),
    ],
    {
      ref: 'shipping_type',
      description: 'A classification for the method of purchase fulfillment.',
      default: 'SHIPPING',
    },
  ),
)

export type ShippingType = Static<typeof ShippingTypeSchema>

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

export const ShippingOptionSchema = Type.Object(
  {
    id: Type.String({
      pattern: '^[\\S\\s]*$',
      minLength: 0,
      maxLength: 127,
      description: 'A unique ID that identifies a payer-selected shipping option.',
    }),
    label: Type.String({
      pattern: '^[\\S\\s]*$',
      minLength: 0,
      maxLength: 127,
      description:
        "A description that the payer sees, which helps them choose an appropriate shipping option. For example, `Free Shipping`, `USPS Priority Shipping`, `Expédition prioritaire USPS`, or `USPS yōuxiān fā huò`. Localize this description to the payer's locale.",
    }),
    type: Type.Optional(
      Type.Intersect([
        ShippingTypeSchema,
        Type.Any({ description: 'A classification for the method of purchase fulfillment.' }),
      ]),
    ),
    amount: Type.Optional(
      Type.Intersect([
        MoneySchema,
        Type.Any({ description: 'The shipping cost for the selected option.' }),
      ]),
    ),
    selected: Type.Boolean({
      description:
        'If the API request sets `selected = true`, it represents the shipping option that the payee or merchant expects to be pre-selected for the payer when they first view the `shipping.options` in the PayPal Checkout experience. As part of the response if a `shipping.option` contains `selected=true`, it represents the shipping option that the payer selected during the course of checkout with PayPal. Only one `shipping.option` can be set to `selected=true`.',
    }),
  },
  {
    ref: 'shipping_option',
    description:
      'The options that the payee or merchant offers to the payer to ship or pick up their items.',
  },
)

export type ShippingOption = Static<typeof ShippingOptionSchema>

// FIXME: JSON Schema `not` is not enforced by this generator; TypeBox v1 has no runtime `Type.Not` and `Value.Check` ignores the keyword (the schema is generated without it)
export const ShippingDetailSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        NameSchema,
        Type.Any({
          description:
            'The name of the person to whom to ship the items. Supports only the `full_name` property.',
        }),
      ]),
    ),
    email_address: Type.Optional(
      Type.Intersect([
        EmailAddressSchema,
        Type.Any({
          description:
            'The email address of the recipient of the shipped items, which may belong to either the payer, or an alternate contact, for delivery.',
        }),
      ]),
    ),
    phone_number: Type.Optional(
      Type.Intersect([
        PhoneSchema,
        Type.Any({
          description:
            'The phone number of the recipient of the shipped items, which may belong to either the payer, or an alternate contact, for delivery. [Format - canonical international [E.164 numbering plan](https://www.itu.int/rec/T-REC-E.164/en)]',
        }),
      ]),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('SHIPPING'),
          Type.Literal('PICKUP_IN_PERSON'),
          Type.Literal('PICKUP_IN_STORE'),
          Type.Literal('PICKUP_FROM_PERSON'),
        ],
        {
          description:
            'A classification for the method of purchase fulfillment (e.g shipping, in-store pickup, etc). Either `type` or `options` may be present, but not both.',
          default: 'SHIPPING',
        },
      ),
    ),
    options: Type.Optional(
      Type.Array(
        Type.Intersect([
          ShippingOptionSchema,
          Type.Any({
            description:
              'The option that the payee or merchant offers to the payer to ship or pick up their items.',
          }),
        ]),
        {
          minItems: 0,
          maxItems: 30,
          description:
            'An array of shipping options that the payee or merchant offers to the payer to ship or pick up their items.',
        },
      ),
    ),
    address: Type.Optional(
      Type.Intersect([
        AddressPortableSchema,
        Type.Any({
          description:
            'The address of the person to whom to ship the items. Supports only the `address_line_1`, `address_line_2`, `admin_area_1`, `admin_area_2`, `postal_code`, and `country_code` properties. `admin_area_1` is required for addresses located in Argentina, Brazil, China, Canada, India, Indonesia, Japan, Mexico, Thailand, and the United States.',
        }),
      ]),
    ),
  },
  { ref: 'shipping_detail', description: 'The shipping details.' },
)

export type ShippingDetail = Static<typeof ShippingDetailSchema>

export const Level2CardProcessingDataSchema = Type.Object(
  {
    invoice_id: Type.Optional(
      Type.String({
        pattern: '^[\\w‘\\-.,":;\\!?]*$',
        minLength: 1,
        maxLength: 127,
        description:
          'Use this field to pass a purchase identification value of up to 127 ASCII characters. The length of this field will be adjusted to meet network specifications (25chars for Visa and Mastercard, 17chars for Amex), and the original invoice ID will still be displayed in your existing reports.',
      }),
    ),
    tax_total: Type.Optional(
      Type.Intersect([
        MoneySchema,
        Type.Any({
          description:
            "Use this field to break down the amount of tax included in the total purchase amount. The value provided here will not add to the total purchase amount. The value can't be negative, and in most cases, it must be greater than zero in order to qualify for lower interchange rates. \n Value, by country, is:\n\n    UK. A county.\n    US. A state.\n    Canada. A province.\n    Japan. A prefecture.\n    Switzerland. A kanton.\n",
        }),
      ]),
    ),
  },
  {
    ref: 'level_2_card_processing_data',
    description:
      'The level 2 card processing data collections. If your merchant account has been configured for Level 2 processing this field will be passed to the processor on your behalf. Please contact your PayPal Technical Account Manager to define level 2 data for your business.',
  },
)

export type Level2CardProcessingData = Static<typeof Level2CardProcessingDataSchema>

export const ItemWithoutCategoryTaxOrAmountSchema = Type.Object(
  {
    name: Type.String({
      pattern: '^[\\S\\s]*$',
      minLength: 1,
      maxLength: 127,
      description: 'The item name or title.',
    }),
    quantity: Type.String({
      pattern: '^[1-9][0-9]{0,9}$',
      minLength: 0,
      maxLength: 10,
      description: 'The item quantity. Must be a whole number.',
    }),
    description: Type.Optional(
      Type.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 2048,
        description: 'The detailed item description.',
      }),
    ),
    sku: Type.Optional(
      Type.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 127,
        description: 'The stock keeping unit (SKU) for the item.',
      }),
    ),
    url: Type.Optional(
      Type.String({
        format: 'uri',
        minLength: 1,
        maxLength: 2048,
        description:
          'The URL to the item being purchased. Visible to buyer and used in buyer experiences.',
      }),
    ),
    image_url: Type.Optional(
      Type.String({
        format: 'uri',
        minLength: 1,
        maxLength: 2048,
        description:
          "The URL of the item's image. File type and size restrictions apply. An image that violates these restrictions will not be honored.",
      }),
    ),
    upc: Type.Optional(
      Type.Intersect([
        UniversalProductCodeSchema,
        Type.Any({ description: 'The Universal Product Code of the item.' }),
      ]),
    ),
    billing_plan: Type.Optional(OrderBillingPlanSchema),
  },
  {
    ref: 'item_without_category_tax_or_amount',
    description: 'The details for the items to be purchased.',
  },
)

export type ItemWithoutCategoryTaxOrAmount = Static<typeof ItemWithoutCategoryTaxOrAmountSchema>

export const LineItemSchema = Type.Intersect(
  [
    ItemWithoutCategoryTaxOrAmountSchema,
    Type.Object({
      unit_amount: Type.Optional(
        Type.Intersect([
          MoneySchema,
          Type.Any({
            description:
              'The item price or rate per unit. Must equal <code>unit_amount * quantity</code> for all items. <code>unit_amount.value</code> can not be a negative number.',
          }),
        ]),
      ),
      tax: Type.Optional(
        Type.Intersect([
          MoneySchema,
          Type.Any({
            description:
              'The item tax for each unit. Must equal <code>tax * quantity</code> for all items. <code>tax.value</code> can not be a negative number.',
          }),
        ]),
      ),
      commodity_code: Type.Optional(
        Type.String({
          pattern: "^[a-zA-Z0-9_'.-]*$",
          minLength: 1,
          maxLength: 12,
          description:
            'Code used to classify items purchased and track the total amount spent across various categories of products and services. Different corporate purchasing organizations may use different standards, but the United Nations Standard Products and Services Code (UNSPSC) is frequently used.',
        }),
      ),
      discount_amount: Type.Optional(
        Type.Intersect([
          MoneySchema,
          Type.Any({
            description:
              'Use this field to break down the discount amount included in the total purchase amount. The value provided here will not add to the total purchase amount. The value cannot be negative.',
          }),
        ]),
      ),
      total_amount: Type.Optional(
        Type.Intersect([
          MoneySchema,
          Type.Any({
            description:
              'The subtotal for all items. Must equal the sum of (items[].unit_amount * items[].quantity) for all items. item_total.value can not be a negative number.',
          }),
        ]),
      ),
      unit_of_measure: Type.Optional(
        Type.String({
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
    ref: 'line_item',
    description:
      'The line items for this purchase. If your merchant account has been configured for Level 3 processing this field will be passed to the processor on your behalf.',
  },
)

export type LineItem = Static<typeof LineItemSchema>

// FIXME: JSON Schema `not` is not enforced by this generator; TypeBox v1 has no runtime `Type.Not` and `Value.Check` ignores the keyword (the schema is generated without it)
export const Level3CardProcessingDataSchema = Type.Object(
  {
    shipping_amount: Type.Optional(
      Type.Intersect([
        MoneySchema,
        Type.Any({
          description:
            'Use this field to break down the shipping cost included in the total purchase amount. The value provided here will not add to the total purchase amount. The value cannot be negative.',
        }),
      ]),
    ),
    duty_amount: Type.Optional(
      Type.Intersect([
        MoneySchema,
        Type.Any({
          description:
            'Use this field to break down the duty amount included in the total purchase amount. The value provided here will not add to the total purchase amount. The value cannot be negative.',
        }),
      ]),
    ),
    discount_amount: Type.Optional(
      Type.Intersect([
        MoneySchema,
        Type.Any({
          description:
            'Use this field to break down the discount amount included in the total purchase amount. The value provided here will not add to the total purchase amount. The value cannot be negative.',
        }),
      ]),
    ),
    shipping_address: Type.Optional(
      Type.Intersect([
        AddressPortableSchema,
        Type.Any({
          description:
            'The address of the person to whom to ship the items. Supports only the `address_line_1`, `address_line_2`, `admin_area_1`, `admin_area_2`, `postal_code`, and `country_code` properties.',
        }),
      ]),
    ),
    ships_from_postal_code: Type.Optional(
      Type.String({
        pattern: "^[a-zA-Z0-9_'.-]*$",
        minLength: 1,
        maxLength: 60,
        description: 'Use this field to specify the postal code of the shipping location.',
      }),
    ),
    line_items: Type.Optional(
      Type.Array(Type.Intersect([LineItemSchema, Type.Any()]), {
        minItems: 1,
        maxItems: 100,
        description:
          'A list of the items that were purchased with this payment. If your merchant account has been configured for Level 3 processing this field will be passed to the processor on your behalf.',
      }),
    ),
  },
  {
    ref: 'level_3_card_processing_data',
    description:
      'The level 3 card processing data collections, If your merchant account has been configured for Level 3 processing this field will be passed to the processor on your behalf. Please contact your PayPal Technical Account Manager to define level 3 data for your business.',
  },
)

export type Level3CardProcessingData = Static<typeof Level3CardProcessingDataSchema>

export const CardSupplementaryDataSchema = Type.Object(
  {
    level_2: Type.Optional(Level2CardProcessingDataSchema),
    level_3: Type.Optional(Level3CardProcessingDataSchema),
  },
  {
    ref: 'card_supplementary_data',
    description:
      'Merchants and partners can add Level 2 and 3 data to payments to reduce risk and payment processing costs. For more information about processing payments, see <a href="https://developer.paypal.com/docs/checkout/advanced/processing/">checkout</a> or <a href="https://developer.paypal.com/docs/multiparty/checkout/advanced/processing/">multiparty checkout</a>.',
  },
)

export type CardSupplementaryData = Static<typeof CardSupplementaryDataSchema>

export const IpAddressSchema = Type.String({
  ref: 'ip_address',
  pattern:
    '^(([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-zA-Z]|[a-zA-Z][a-zA-Z0-9\\-]*[a-zA-Z0-9])\\.)*([A-Za-z]|[A-Za-z][A-Za-z0-9\\-]*[A-Za-z0-9])$|^\\s*((([0-9A-Fa-f]{1,4}:){7}([0-9A-Fa-f]{1,4}|:))|(([0-9A-Fa-f]{1,4}:){6}(:[0-9A-Fa-f]{1,4}|((25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)(\\.(25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)){3})|:))|(([0-9A-Fa-f]{1,4}:){5}(((:[0-9A-Fa-f]{1,4}){1,2})|:((25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)(\\.(25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)){3})|:))|(([0-9A-Fa-f]{1,4}:){4}(((:[0-9A-Fa-f]{1,4}){1,3})|((:[0-9A-Fa-f]{1,4})?:((25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)(\\.(25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)){3}))|:))|(([0-9A-Fa-f]{1,4}:){3}(((:[0-9A-Fa-f]{1,4}){1,4})|((:[0-9A-Fa-f]{1,4}){0,2}:((25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)(\\.(25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)){3}))|:))|(([0-9A-Fa-f]{1,4}:){2}(((:[0-9A-Fa-f]{1,4}){1,5})|((:[0-9A-Fa-f]{1,4}){0,3}:((25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)(\\.(25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)){3}))|:))|(([0-9A-Fa-f]{1,4}:){1}(((:[0-9A-Fa-f]{1,4}){1,6})|((:[0-9A-Fa-f]{1,4}){0,4}:((25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)(\\.(25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)){3}))|:))|(:(((:[0-9A-Fa-f]{1,4}){1,7})|((:[0-9A-Fa-f]{1,4}){0,5}:((25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)(\\.(25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)){3}))|:)))(%.+)?\\s*$',
  minLength: 7,
  maxLength: 39,
  description:
    'An Internet Protocol address (IP address). This address assigns a numerical label to each device that is connected to a computer network through the Internet Protocol. Supports IPv4 and IPv6 addresses.',
})

export type IpAddress = Static<typeof IpAddressSchema>

export const ParticipantMetadataSchema = Type.Object(
  {
    ip_address: Type.Optional(
      Type.Intersect([
        IpAddressSchema,
        Type.Any({
          description:
            "The consumer's IP address, which can be represented in either IPv4 or IPv6 format.",
        }),
      ]),
    ),
  },
  { ref: 'participant_metadata', description: 'Profile information of the sender or receiver.' },
)

export type ParticipantMetadata = Static<typeof ParticipantMetadataSchema>

export const RiskSupplementaryDataSchema = Type.Object(
  { customer: Type.Optional(ParticipantMetadataSchema) },
  {
    ref: 'risk_supplementary_data',
    description: 'Additional information necessary to evaluate the risk profile of a transaction.',
  },
)

export type RiskSupplementaryData = Static<typeof RiskSupplementaryDataSchema>

export const SupplementaryDataSchema = Type.Object(
  {
    card: Type.Optional(
      Type.Intersect([
        CardSupplementaryDataSchema,
        Type.Any({
          description:
            'Merchants and partners can add Level 2 and 3 data to payments to reduce risk and payment processing costs. For more information about processing payments, see <a href="https://developer.paypal.com/docs/checkout/advanced/processing/">checkout</a> or <a href="https://developer.paypal.com/docs/multiparty/checkout/advanced/processing/">multiparty checkout</a>.',
        }),
      ]),
    ),
    risk: Type.Optional(
      Type.Intersect([
        RiskSupplementaryDataSchema,
        Type.Any({
          description:
            'Merchants and partners can add additional customer parameters that can help with better fraud protection and reduced risk for unbranded card payments.',
        }),
      ]),
    ),
  },
  {
    ref: 'supplementary_data',
    description:
      'Supplementary data about a payment. This object passes information that can be used to improve risk assessments and processing costs, for example, by providing Level 2 and Level 3 payment data.',
  },
)

export type SupplementaryData = Static<typeof SupplementaryDataSchema>

export const PurchaseUnitRequestSchema = Type.Object(
  {
    reference_id: Type.Optional(
      Type.String({
        pattern: '^[\\S\\s]*$',
        minLength: 1,
        maxLength: 256,
        description:
          'The API caller-provided external ID for the purchase unit. Required for multiple purchase units when you must update the order through `PATCH`. If you omit this value and the order contains only one purchase unit, PayPal sets this value to `default`.',
      }),
    ),
    amount: Type.Intersect([
      AmountWithBreakdownSchema,
      Type.Any({
        description:
          'The total order amount with an optional breakdown that provides details, such as the total item amount, total tax amount, shipping, handling, insurance, and discounts, if any.<br/>If you specify `amount.breakdown`, the amount equals `item_total` plus `tax_total` plus `shipping` plus `handling` plus `insurance` minus `shipping_discount` minus discount.<br/>The amount must be a positive number. The `amount.value` field supports up to 15 digits preceding the decimal. For a list of supported currencies, decimal precision, and maximum charge amount, see the PayPal REST APIs <a href="https://developer.paypal.com/api/rest/reference/currency-codes/">Currency Codes</a>.',
      }),
    ]),
    payee: Type.Optional(
      Type.Intersect([
        PayeeSchema,
        Type.Any({ description: 'The merchant who receives payment for this transaction.' }),
      ]),
    ),
    payment_instruction: Type.Optional(PaymentInstructionSchema),
    description: Type.Optional(
      Type.String({
        pattern: '^[\\S\\s]*$',
        minLength: 1,
        maxLength: 3000,
        description:
          '<blockquote>This field supports up to 3,000 characters, but <strong>any content beyond 127 characters (including spaces) will be truncated. The 127 character limit is reflected in the response</strong> representation of this field.</blockquote>The purchase description. The maximum length of the character is dependent on the type of characters used. The character length is specified assuming a US ASCII character. Depending on type of character; (e.g. accented character, Japanese characters) the number of characters that that can be specified as input might not equal the permissible max length.',
      }),
    ),
    custom_id: Type.Optional(
      Type.String({
        pattern: '^[\\S\\s]*$',
        minLength: 1,
        maxLength: 255,
        description:
          'The API caller-provided external ID. Used to reconcile client transactions with PayPal transactions. Appears in transaction and settlement reports but is not visible to the payer.',
      }),
    ),
    invoice_id: Type.Optional(
      Type.String({
        pattern: '^[\\S\\s]*$',
        minLength: 1,
        maxLength: 127,
        description:
          "The API caller-provided external invoice number for this order. Appears in both the payer's transaction history and the emails that the payer receives. invoice_id values are required to be unique within each merchant account by default. Although the uniqueness validation is configurable, disabling this behavior will remove the account's ability to use invoice_id in other APIs as an identifier. It is highly recommended to keep a unique invoice_id for each Order.",
      }),
    ),
    soft_descriptor: Type.Optional(
      Type.String({
        pattern: '^[\\S\\s]*$',
        minLength: 1,
        maxLength: 1000,
        description:
          '<blockquote>This field supports up to 127 characters, but <strong>any content beyond 22 characters (including spaces) will be truncated. The 22 character limit is reflected in the response</strong> representation of this field.</blockquote>The soft descriptor is the dynamic text used to construct the statement descriptor that appears on a payer\'s card statement.<br><br>If an Order is paid using the "PayPal Wallet", the statement descriptor will appear in following format on the payer\'s card statement: <code><var>PAYPAL_prefix</var>+(space)+<var>merchant_descriptor</var>+(space)+ <var>soft_descriptor</var></code><blockquote><strong>Note:</strong> The merchant descriptor is the descriptor of the merchant’s payment receiving preferences which can be seen by logging into the merchant account https://www.sandbox.paypal.com/businessprofile/settings/info/edit</blockquote>The <code>PAYPAL</code> prefix uses 8 characters. Only the first 22 characters will be displayed in the statement. <br>For example, if:<ul><li>The PayPal prefix toggle is <code>PAYPAL *</code>.</li><li>The merchant descriptor in the profile is <code>Janes Gift</code>.</li><li>The soft descriptor is <code>800-123-1234</code>.</li></ul>Then, the statement descriptor on the card is <code>PAYPAL * Janes Gift 80</code>.',
      }),
    ),
    items: Type.Optional(
      Type.Array(Type.Intersect([ItemRequestSchema, Type.Any({ description: 'The item.' })]), {
        minItems: 0,
        maxItems: 32767,
        description: 'An array of items that the customer purchases from the merchant.',
      }),
    ),
    shipping: Type.Optional(
      Type.Intersect([
        ShippingDetailSchema,
        Type.Any({ description: 'The name and address of the person to whom to ship the items.' }),
      ]),
    ),
    supplementary_data: Type.Optional(
      Type.Intersect([
        SupplementaryDataSchema,
        Type.Any({ description: 'Contains Supplementary Data.' }),
      ]),
    ),
  },
  {
    ref: 'purchase_unit_request',
    description:
      'The purchase unit request. Includes required information for the payment contract.',
  },
)

export type PurchaseUnitRequest = Static<typeof PurchaseUnitRequestSchema>

export const LanguageSchema = Type.String({
  ref: 'language',
  pattern: '^[a-z]{2}(?:-[A-Z][a-z]{3})?(?:-(?:[A-Z]{2}|[0-9]{3}))?$',
  minLength: 2,
  maxLength: 10,
  description:
    'The [language tag](https://tools.ietf.org/html/bcp47#section-2) for the language in which to localize the error-related strings, such as messages, issues, and suggested actions. The tag is made up of the [ISO 639-2 language code](https://www.loc.gov/standards/iso639-2/php/code_list.php), the optional [ISO-15924 script tag](https://www.unicode.org/iso15924/codelists.html), and the [ISO-3166 alpha-2 country code](/api/rest/reference/country-codes/) or [M49 region code](https://unstats.un.org/unsd/methodology/m49/).',
})

export type Language = Static<typeof LanguageSchema>

export const UrlSchema = Type.String({
  ref: 'url',
  format: 'uri',
  minLength: 0,
  maxLength: 2147483647,
  description: 'Describes the URL.',
})

export type Url = Static<typeof UrlSchema>

export const ExperienceContextBaseSchema = Type.Object(
  {
    brand_name: Type.Optional(
      Type.String({
        pattern: '^.*$',
        minLength: 1,
        maxLength: 127,
        description:
          'The label that overrides the business name in the PayPal account on the PayPal site. The pattern is defined by an external party and supports Unicode.',
      }),
    ),
    locale: Type.Optional(
      Type.Intersect([
        LanguageSchema,
        Type.Any({
          description:
            'The BCP 47-formatted locale of pages that the PayPal payment experience shows. PayPal supports a five-character code. For example, `da-DK`, `he-IL`, `id-ID`, `ja-JP`, `no-NO`, `pt-BR`, `ru-RU`, `sv-SE`, `th-TH`, `zh-CN`, `zh-HK`, or `zh-TW`.',
        }),
      ]),
    ),
    shipping_preference: Type.Optional(
      Type.Union(
        [
          Type.Literal('GET_FROM_FILE'),
          Type.Literal('NO_SHIPPING'),
          Type.Literal('SET_PROVIDED_ADDRESS'),
        ],
        {
          description: 'The location from which the shipping address is derived.',
          default: 'GET_FROM_FILE',
        },
      ),
    ),
    return_url: Type.Optional(
      Type.Intersect([
        UrlSchema,
        Type.Any({
          description:
            'The URL where the customer is redirected after the customer approves the payment.',
        }),
      ]),
    ),
    cancel_url: Type.Optional(
      Type.Intersect([
        UrlSchema,
        Type.Any({
          description:
            'The URL where the customer is redirected after the customer cancels the payment.',
        }),
      ]),
    ),
  },
  {
    ref: 'experience_context_base',
    description: 'Customizes the payer experience during the approval process for the payment.',
  },
)

export type ExperienceContextBase = Static<typeof ExperienceContextBaseSchema>

export const InstrumentIdSchema = Type.String({
  ref: 'instrument_id',
  pattern: '^[A-Za-z0-9-_.+=]+$',
  minLength: 1,
  maxLength: 256,
  description: 'The identifier of the instrument.',
})

export type InstrumentId = Static<typeof InstrumentIdSchema>

export const DateYearMonthSchema = Type.String({
  ref: 'date_year_month',
  pattern: '^[0-9]{4}-(0[1-9]|1[0-2])$',
  minLength: 7,
  maxLength: 7,
  description:
    'The year and month, in ISO-8601 `YYYY-MM` date format. See [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
})

export type DateYearMonth = Static<typeof DateYearMonthSchema>

export const CardBrandSchema = Type.Union(
  [
    Type.Literal('VISA'),
    Type.Literal('MASTERCARD'),
    Type.Literal('DISCOVER'),
    Type.Literal('AMEX'),
    Type.Literal('SOLO'),
    Type.Literal('JCB'),
    Type.Literal('STAR'),
    Type.Literal('DELTA'),
    Type.Literal('SWITCH'),
    Type.Literal('MAESTRO'),
    Type.Literal('CB_NATIONALE'),
    Type.Literal('CONFIGOGA'),
    Type.Literal('CONFIDIS'),
    Type.Literal('ELECTRON'),
    Type.Literal('CETELEM'),
    Type.Literal('CHINA_UNION_PAY'),
    Type.Literal('DINERS'),
    Type.Literal('ELO'),
    Type.Literal('HIPER'),
    Type.Literal('HIPERCARD'),
    Type.Literal('RUPAY'),
    Type.Literal('GE'),
    Type.Literal('SYNCHRONY'),
    Type.Literal('EFTPOS'),
    Type.Literal('CARTE_BANCAIRE'),
    Type.Literal('STAR_ACCESS'),
    Type.Literal('PULSE'),
    Type.Literal('NYCE'),
    Type.Literal('ACCEL'),
    Type.Literal('UNKNOWN'),
  ],
  {
    ref: 'card_brand',
    description: 'The card network or brand. Applies to credit, debit, gift, and payment cards.',
  },
)

export type CardBrand = Static<typeof CardBrandSchema>

export const CardTypeSchema = Type.Union(
  [
    Type.Literal('CREDIT'),
    Type.Literal('DEBIT'),
    Type.Literal('PREPAID'),
    Type.Literal('STORE'),
    Type.Literal('UNKNOWN'),
  ],
  { ref: 'card_type', description: 'Type of card. i.e Credit, Debit and so on.' },
)

export type CardType = Static<typeof CardTypeSchema>

export const EciFlagSchema = Type.Union(
  [
    Type.Literal('MASTERCARD_NON_3D_SECURE_TRANSACTION'),
    Type.Literal('MASTERCARD_ATTEMPTED_AUTHENTICATION_TRANSACTION'),
    Type.Literal('MASTERCARD_FULLY_AUTHENTICATED_TRANSACTION'),
    Type.Literal('FULLY_AUTHENTICATED_TRANSACTION'),
    Type.Literal('ATTEMPTED_AUTHENTICATION_TRANSACTION'),
    Type.Literal('NON_3D_SECURE_TRANSACTION'),
  ],
  {
    ref: 'eci_flag',
    description:
      'Electronic Commerce Indicator (ECI). The ECI value is part of the 2 data elements that indicate the transaction was processed electronically. This should be passed on the authorization transaction to the Gateway/Processor.',
  },
)

export type EciFlag = Static<typeof EciFlagSchema>

export const EnrolledSchema = Type.Union(
  [Type.Literal('Y'), Type.Literal('N'), Type.Literal('U'), Type.Literal('B')],
  { ref: 'enrolled', description: 'Status of Authentication eligibility.' },
)

export type Enrolled = Static<typeof EnrolledSchema>

export const ParesStatusSchema = Type.Union(
  [
    Type.Literal('Y'),
    Type.Literal('N'),
    Type.Literal('U'),
    Type.Literal('A'),
    Type.Literal('C'),
    Type.Literal('R'),
    Type.Literal('D'),
    Type.Literal('I'),
  ],
  {
    ref: 'pares_status',
    description:
      "Transactions status result identifier. The outcome of the issuer's authentication.",
  },
)

export type ParesStatus = Static<typeof ParesStatusSchema>

export const MerchantPartnerCustomerIdSchema = Type.String({
  ref: 'merchant_partner_customer_id',
  pattern: '^[0-9a-zA-Z_-]+$',
  minLength: 1,
  maxLength: 22,
  description: 'The unique ID for a customer generated by PayPal.',
})

export type MerchantPartnerCustomerId = Static<typeof MerchantPartnerCustomerIdSchema>

// FIXME: JSON Schema `not` is not enforced by this generator; TypeBox v1 has no runtime `Type.Not` and `Value.Check` ignores the keyword (the schema is generated without it)
export const CustomerSchema = Type.Object(
  {
    id: Type.Optional(MerchantPartnerCustomerIdSchema),
    email_address: Type.Optional(
      Type.Intersect([
        EmailSchema,
        Type.Any({
          description:
            'Email address of the customer as provided to the merchant or on file with the merchant. Email Address is required if you are processing the transaction using PayPal Guest Processing which is offered to select partners and merchants.',
        }),
      ]),
    ),
    phone: Type.Optional(
      Type.Intersect([
        PhoneWithTypeSchema,
        Type.Any({
          description:
            'The phone number of the customer as provided to the merchant or on file with the merchant. The `phone.phone_number` supports only `national_number`.',
        }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([
        NameSchema,
        Type.Any({
          description:
            'The full name of the customer as provided to the merchant or on file with the merchant.',
        }),
      ]),
    ),
  },
  {
    ref: 'customer',
    description:
      'This object represents a merchant’s customer, allowing them to store contact details, and track all payments associated with the same customer.',
  },
)

export type Customer = Static<typeof CustomerSchema>

export const CardCustomerSchema = Type.Intersect(
  [
    CustomerSchema,
    Type.Object({
      merchant_customer_id: Type.Optional(
        Type.String({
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
    ref: 'card_customer',
    description: "The details about a customer in PayPal's system of record.",
  },
)

export type CardCustomer = Static<typeof CardCustomerSchema>

export const StoreInVaultInstructionSchema = Type.Literal('ON_SUCCESS', {
  ref: 'store_in_vault_instruction',
  description: 'Defines how and when the payment source gets vaulted.',
})

export type StoreInVaultInstruction = Static<typeof StoreInVaultInstructionSchema>

export const VaultInstructionBaseSchema = Type.Object(
  { store_in_vault: Type.Optional(StoreInVaultInstructionSchema) },
  {
    ref: 'vault_instruction_base',
    description:
      'Basic vault instruction specification that can be extended by specific payment sources that supports vaulting.',
  },
)

export type VaultInstructionBase = Static<typeof VaultInstructionBaseSchema>

export const CardVerificationSchema = Type.Object(
  {
    method: Type.Optional(
      Type.Union(
        [
          Type.Literal('SCA_ALWAYS'),
          Type.Literal('SCA_WHEN_REQUIRED'),
          Type.Literal('3D_SECURE'),
          Type.Literal('AVS_CVV'),
        ],
        { description: 'The method used for card verification.', default: 'SCA_WHEN_REQUIRED' },
      ),
    ),
  },
  {
    ref: 'card_verification',
    description:
      'The API caller can opt in to verify the card through PayPal offered verification services (e.g. Smart Dollar Auth, 3DS).',
  },
)

export type CardVerification = Static<typeof CardVerificationSchema>

export const CardAttributesSchema = Type.Object(
  {
    customer: Type.Optional(CardCustomerSchema),
    vault: Type.Optional(
      Type.Intersect([
        VaultInstructionBaseSchema,
        Type.Any({ description: 'Instruction to vault the card based on the specified strategy.' }),
      ]),
    ),
    verification: Type.Optional(
      Type.Intersect([
        CardVerificationSchema,
        Type.Any({
          description: 'Instruction to optionally verify the card based on the specified strategy.',
        }),
      ]),
    ),
  },
  {
    ref: 'card_attributes',
    description: 'Additional attributes associated with the use of this card.',
  },
)

export type CardAttributes = Static<typeof CardAttributesSchema>

// FIXME: JSON Schema `not` is not enforced by this generator; TypeBox v1 has no runtime `Type.Not` and `Value.Check` ignores the keyword (the schema is generated without it)
export const CardSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Intersect([
        InstrumentIdSchema,
        Type.Any({ description: 'The PayPal-generated ID for the card.', readOnly: true }),
      ]),
    ),
    name: Type.Optional(
      Type.String({
        pattern: '^.{1,300}$',
        minLength: 1,
        maxLength: 300,
        description: "The card holder's name as it appears on the card.",
      }),
    ),
    number: Type.Optional(
      Type.String({
        pattern: '^[0-9]{13,19}$',
        minLength: 13,
        maxLength: 19,
        description: 'The primary account number (PAN) for the payment card.',
      }),
    ),
    expiry: Type.Optional(
      Type.Intersect([
        DateYearMonthSchema,
        Type.Any({
          description:
            'The card expiration year and month, in [Internet date format](https://tools.ietf.org/html/rfc3339#section-5.6) For example: 2028-04',
        }),
      ]),
    ),
    security_code: Type.Optional(
      Type.String({
        pattern: '^[0-9]{3,4}$',
        minLength: 3,
        maxLength: 4,
        description:
          'The three- or four-digit security code of the card. Also known as the CVV, CVC, CVN, CVE, or CID. This parameter cannot be present in the request when `payment_initiator=MERCHANT`.',
      }),
    ),
    last_digits: Type.Optional(
      Type.String({
        pattern: '^[0-9]{2,4}$',
        minLength: 2,
        maxLength: 4,
        description: 'The last digits of the payment card.',
        readOnly: true,
      }),
    ),
    card_type: Type.Optional(
      Type.Intersect([
        CardBrandSchema,
        Type.Any({
          description:
            'The card brand or network. Typically used in the response. <b>DEPRECATED</b><br><table><tr><th>See</th></tr><tr><td>type</td></tr></table>',
          deprecated: true,
          readOnly: true,
        }),
      ]),
    ),
    type: Type.Optional(
      Type.Intersect([CardTypeSchema, Type.Any({ description: 'The payment card type.' })]),
    ),
    brand: Type.Optional(
      Type.Intersect([
        CardBrandSchema,
        Type.Any({ description: 'The card brand or network. Typically used in the response.' }),
      ]),
    ),
    billing_address: Type.Optional(
      Type.Intersect([
        AddressPortableSchema,
        Type.Any({
          description:
            'The billing address for this card. Supports only the `address_line_1`, `address_line_2`, `admin_area_1`, `admin_area_2`, `postal_code`, and `country_code` properties.',
        }),
      ]),
    ),
    attributes: Type.Optional(
      Type.Intersect([
        CardAttributesSchema,
        Type.Any({ description: 'Additional attributes associated with the use of this card.' }),
      ]),
    ),
  },
  {
    ref: 'card',
    description: 'The payment card to use to fund a payment. Can be a credit or debit card.',
  },
)

export type Card = Static<typeof CardSchema>

export const VaultIdSchema = Type.String({
  ref: 'vault_id',
  pattern: '^[0-9a-zA-Z_-]+$',
  minLength: 1,
  maxLength: 255,
  description:
    "The PayPal-generated ID for the vaulted payment source. This ID should be stored on the merchant's server so the saved payment source can be used for future transactions.",
})

export type VaultId = Static<typeof VaultIdSchema>

export const SingleUseTokenSchema = Type.String({
  ref: 'single_use_token',
  pattern: '^[0-9a-zA-Z_-]+$',
  minLength: 1,
  maxLength: 255,
  description:
    'The PayPal-generated, short-lived, one-time-use token, used to communicate payment information to PayPal for transaction processing.',
})

export type SingleUseToken = Static<typeof SingleUseTokenSchema>

export const PaymentInitiatorSchema = Type.Union(
  [Type.Literal('CUSTOMER'), Type.Literal('MERCHANT')],
  {
    ref: 'payment_initiator',
    description: 'The person or party who initiated or triggered the payment.',
  },
)

export type PaymentInitiator = Static<typeof PaymentInitiatorSchema>

export const StoredPaymentSourcePaymentTypeSchema = Type.Union(
  [Type.Literal('ONE_TIME'), Type.Literal('RECURRING'), Type.Literal('UNSCHEDULED')],
  {
    ref: 'stored_payment_source_payment_type',
    description: 'Indicates the type of the stored payment_source payment.',
  },
)

export type StoredPaymentSourcePaymentType = Static<typeof StoredPaymentSourcePaymentTypeSchema>

export const StoredPaymentSourceUsageTypeSchema = Type.Optional(
  Type.Union([Type.Literal('FIRST'), Type.Literal('SUBSEQUENT'), Type.Literal('DERIVED')], {
    ref: 'stored_payment_source_usage_type',
    description:
      'Indicates if this is a `first` or `subsequent` payment using a stored payment source (also referred to as stored credential or card on file).',
    default: 'DERIVED',
  }),
)

export type StoredPaymentSourceUsageType = Static<typeof StoredPaymentSourceUsageTypeSchema>

export const NetworkTransactionSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        pattern: "^[a-zA-Z0-9-_@.:&+=*^'~#!$%()]+$",
        minLength: 9,
        maxLength: 36,
        description:
          'Transaction reference id returned by the scheme. For Visa and Amex, this is the "Tran id" field in response. For MasterCard, this is the "BankNet reference id" field in response. For Discover, this is the "NRID" field in response. The pattern we expect for this field from Visa/Amex/CB/Discover is numeric, Mastercard/BNPP is alphanumeric and Paysecure is alphanumeric with special character -.',
      }),
    ),
    date: Type.Optional(
      Type.String({
        pattern: '^[0-9]+$',
        minLength: 4,
        maxLength: 4,
        description:
          'The date that the transaction was authorized by the scheme. This field may not be returned for all networks. MasterCard refers to this field as "BankNet reference date". For some specific networks, such as MasterCard and Discover, this date field is mandatory when the `previous_network_transaction_reference_id` is passed.',
      }),
    ),
    network: Type.Optional(
      Type.Intersect([
        CardBrandSchema,
        Type.Any({
          description: 'Name of the card network through which the transaction was routed.',
        }),
      ]),
    ),
    acquirer_reference_number: Type.Optional(
      Type.String({
        pattern: '^[a-zA-Z0-9]+$',
        minLength: 1,
        maxLength: 36,
        description:
          'Reference ID issued for the card transaction. This ID can be used to track the transaction across processors, card brands and issuing banks.',
      }),
    ),
  },
  {
    ref: 'network_transaction',
    description: 'Reference values used by the card network to identify a transaction.',
  },
)

export type NetworkTransaction = Static<typeof NetworkTransactionSchema>

export const NetworkTransactionReferenceSchema = NetworkTransactionSchema

export type NetworkTransactionReference = Static<typeof NetworkTransactionReferenceSchema>

export const CardStoredCredentialSchema = Type.Object(
  {
    payment_initiator: PaymentInitiatorSchema,
    payment_type: StoredPaymentSourcePaymentTypeSchema,
    usage: Type.Optional(StoredPaymentSourceUsageTypeSchema),
    previous_network_transaction_reference: Type.Optional(NetworkTransactionReferenceSchema),
  },
  {
    ref: 'card_stored_credential',
    description:
      'Provides additional details to process a payment using a `card` that has been stored or is intended to be stored (also referred to as stored_credential or card-on-file).<br/>Parameter compatibility:<br/><ul><li>`payment_type=ONE_TIME` is compatible only with `payment_initiator=CUSTOMER`.</li><li>`usage=FIRST` is compatible only with `payment_initiator=CUSTOMER`.</li><li>`previous_transaction_reference` or `previous_network_transaction_reference` is compatible only with `payment_initiator=MERCHANT`.</li><li>Only one of the parameters - `previous_transaction_reference` and `previous_network_transaction_reference` - can be present in the request.</li></ul>',
  },
)

export type CardStoredCredential = Static<typeof CardStoredCredentialSchema>

export const NetworkTokenRequestSchema = Type.Object(
  {
    number: Type.String({
      pattern: '^[0-9]{13,19}$',
      minLength: 13,
      maxLength: 19,
      description: 'Third party network token number.',
    }),
    expiry: Type.Intersect([
      DateYearMonthSchema,
      Type.Any({
        description:
          'The card expiration year and month, in [Internet date format](https://tools.ietf.org/html/rfc3339#section-5.6).',
      }),
    ]),
    cryptogram: Type.Optional(
      Type.String({
        pattern: '^.*$',
        minLength: 28,
        maxLength: 32,
        description:
          "An Encrypted one-time use value that's sent along with Network Token. This field is not required to be present for recurring transactions.",
      }),
    ),
    eci_flag: Type.Optional(EciFlagSchema),
    token_requestor_id: Type.Optional(
      Type.String({
        pattern: '^[0-9A-Z_]+$',
        minLength: 1,
        maxLength: 11,
        description:
          'A TRID, or a Token Requestor ID, is an identifier used by merchants to request network tokens from card networks. A TRID is a precursor to obtaining a network token for a credit card primary account number (PAN), and will aid in enabling secure card on file (COF) payments and reducing fraud.',
      }),
    ),
  },
  {
    ref: 'network_token_request',
    description: 'The Third Party Network token used to fund a payment.',
  },
)

export type NetworkTokenRequest = Static<typeof NetworkTokenRequestSchema>

export const CardExperienceContextSchema = Type.Object(
  {
    return_url: Type.Optional(
      Type.Intersect([
        UrlSchema,
        Type.String({
          format: 'uri',
          minLength: 10,
          maxLength: 4000,
          description:
            'The URL where the customer will be redirected upon successfully completing the 3DS challenge.',
        }),
      ]),
    ),
    cancel_url: Type.Optional(
      Type.Intersect([
        UrlSchema,
        Type.String({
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
    ref: 'card_experience_context',
    description: 'Customizes the payer experience during the 3DS Approval for payment.',
  },
)

export type CardExperienceContext = Static<typeof CardExperienceContextSchema>

// FIXME: JSON Schema `not` is not enforced by this generator; TypeBox v1 has no runtime `Type.Not` and `Value.Check` ignores the keyword (the schema is generated without it)
export const CardRequestSchema = Type.Intersect(
  [
    Type.Intersect([CardSchema, Type.Any()]),
    Type.Object({
      vault_id: Type.Optional(
        Type.Intersect([
          VaultIdSchema,
          Type.Any({
            description:
              "The PayPal-generated ID for the saved card payment source. Typically stored on the merchant's server.",
          }),
        ]),
      ),
      single_use_token: Type.Optional(
        Type.Intersect([
          SingleUseTokenSchema,
          Type.Any({
            description:
              'The PayPal-generated, short-lived, one-time-use token, used to communicate payment information to PayPal for transaction processing.',
          }),
        ]),
      ),
      stored_credential: Type.Optional(CardStoredCredentialSchema),
      network_token: Type.Optional(
        Type.Intersect([
          NetworkTokenRequestSchema,
          Type.Any({
            description:
              'A 3rd party network token refers to a network token that the merchant provisions from and vaults with an external TSP (Token Service Provider) other than PayPal.',
          }),
        ]),
      ),
      experience_context: Type.Optional(Type.Intersect([CardExperienceContextSchema, Type.Any()])),
    }),
  ],
  {
    ref: 'card_request',
    description:
      'The payment card to use to fund a payment. Can be a credit or debit card.<blockquote><strong>Note:</strong> Passing card number, cvv and expiry directly via the API requires <a href="https://www.pcisecuritystandards.org/pci_security/completing_self_assessment"> PCI SAQ D compliance</a>. <br>*PayPal offers a mechanism by which you do not have to take on the <strong>PCI SAQ D</strong> burden by using hosted fields - refer to <a href="https://developer.paypal.com/docs/checkout/advanced/integrate/">this Integration Guide</a>*.</blockquote>',
  },
)

export type CardRequest = Static<typeof CardRequestSchema>

export const TokenSchema = Type.Object(
  {
    id: Type.String({
      pattern: '^[0-9a-zA-Z_-]+$',
      minLength: 1,
      maxLength: 255,
      description: 'The PayPal-generated ID for the token.',
    }),
    type: Type.Literal('BILLING_AGREEMENT', {
      description: 'The tokenization method that generated the ID.',
    }),
  },
  { ref: 'token', description: 'The tokenized payment source to fund a payment.' },
)

export type Token = Static<typeof TokenSchema>

export const V3VaultInstructionBaseSchema = Type.Object(
  { store_in_vault: StoreInVaultInstructionSchema },
  {
    ref: 'v3_vault_instruction_base',
    description:
      'Base vaulting specification. The object can be extended for specific use cases within each payment_source that supports vaulting.',
  },
)

export type V3VaultInstructionBase = Static<typeof V3VaultInstructionBaseSchema>

export const PayeePaymentMethodPreferenceSchema = Type.Optional(
  Type.Union([Type.Literal('UNRESTRICTED'), Type.Literal('IMMEDIATE_PAYMENT_REQUIRED')], {
    ref: 'payee_payment_method_preference',
    description: 'The merchant-preferred payment methods.',
    default: 'UNRESTRICTED',
  }),
)

export type PayeePaymentMethodPreference = Static<typeof PayeePaymentMethodPreferenceSchema>

export const PaypalWalletCustomerSchema = Type.Intersect(
  [
    CustomerSchema,
    Type.Object({
      merchant_customer_id: Type.Optional(
        Type.String({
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
    ref: 'paypal_wallet_customer',
    description: "The details about a customer in PayPal's system of record.",
  },
)

export type PaypalWalletCustomer = Static<typeof PaypalWalletCustomerSchema>

export const AccountId2Schema = Type.String({
  ref: 'account_id-2',
  pattern: '^[2-9A-HJ-NP-Z]{13}$',
  minLength: 13,
  maxLength: 13,
  description:
    'The PayPal payer ID, which is a masked version of the PayPal account number intended for use with third parties. The account number is reversibly encrypted and a proprietary variant of Base32 is used to encode the result.',
})

export type AccountId2 = Static<typeof AccountId2Schema>

// FIXME: JSON Schema `not` is not enforced by this generator; TypeBox v1 has no runtime `Type.Not` and `Value.Check` ignores the keyword (the schema is generated without it)
export const VaultPaypalWalletBaseSchema = Type.Intersect(
  [
    VaultInstructionBaseSchema,
    Type.Object({
      description: Type.Optional(
        Type.String({
          pattern: '^[\\S\\s]*$',
          minLength: 1,
          maxLength: 128,
          description:
            'The description displayed to PayPal consumer on the approval flow for PayPal, as well as on the PayPal payment token management experience on PayPal.com.',
        }),
      ),
      usage_pattern: Type.Optional(
        Type.Union(
          [
            Type.Literal('IMMEDIATE'),
            Type.Literal('DEFERRED'),
            Type.Literal('RECURRING_PREPAID'),
            Type.Literal('RECURRING_POSTPAID'),
            Type.Literal('THRESHOLD_PREPAID'),
            Type.Literal('THRESHOLD_POSTPAID'),
            Type.Literal('SUBSCRIPTION_PREPAID'),
            Type.Literal('SUBSCRIPTION_POSTPAID'),
            Type.Literal('UNSCHEDULED_PREPAID'),
            Type.Literal('UNSCHEDULED_POSTPAID'),
            Type.Literal('INSTALLMENT_PREPAID'),
            Type.Literal('INSTALLMENT_POSTPAID'),
          ],
          { description: 'Expected business/pricing model for the billing agreement.' },
        ),
      ),
      shipping: Type.Optional(
        Type.Intersect([
          ShippingDetailSchema,
          Type.Any({ description: 'The shipping address for the Payer.' }),
        ]),
      ),
      usage_type: Type.Optional(
        Type.Union([Type.Literal('MERCHANT'), Type.Literal('PLATFORM')], {
          description: 'The usage type associated with the PayPal payment token.',
        }),
      ),
      customer_type: Type.Optional(
        Type.Union([Type.Literal('CONSUMER'), Type.Literal('BUSINESS')], {
          description:
            'The customer type associated with the PayPal payment token. This is to indicate whether the customer acting on the merchant / platform is either a business or a consumer.',
          default: 'CONSUMER',
        }),
      ),
      permit_multiple_payment_tokens: Type.Optional(
        Type.Boolean({
          description:
            'Create multiple payment tokens for the same payer, merchant/platform combination. Use this when the customer has not logged in at merchant/platform. The payment token thus generated, can then also be used to create the customer account at merchant/platform. Use this also when multiple payment tokens are required for the same payer, different customer at merchant/platform. This helps to identify customers distinctly even though they may share the same PayPal account. This only applies to PayPal payment source.',
          default: false,
        }),
      ),
    }),
  ],
  {
    ref: 'vault_paypal_wallet_base',
    description:
      'Resource consolidating common request and response attributes for vaulting PayPal Wallet.',
  },
)

export type VaultPaypalWalletBase = Static<typeof VaultPaypalWalletBaseSchema>

export const ChargePatternSchema = Type.Union(
  [
    Type.Literal('IMMEDIATE'),
    Type.Literal('DEFERRED'),
    Type.Literal('RECURRING_PREPAID'),
    Type.Literal('RECURRING_POSTPAID'),
    Type.Literal('THRESHOLD_PREPAID'),
    Type.Literal('THRESHOLD_POSTPAID'),
    Type.Literal('SUBSCRIPTION_PREPAID'),
    Type.Literal('SUBSCRIPTION_POSTPAID'),
    Type.Literal('UNSCHEDULED_PREPAID'),
    Type.Literal('UNSCHEDULED_POSTPAID'),
    Type.Literal('INSTALLMENT_PREPAID'),
    Type.Literal('INSTALLMENT_POSTPAID'),
  ],
  {
    ref: 'charge_pattern',
    description: 'Expected business/pricing model for the billing agreement.',
  },
)

export type ChargePattern = Static<typeof ChargePatternSchema>

// FIXME: JSON Schema `not` is not enforced by this generator; TypeBox v1 has no runtime `Type.Not` and `Value.Check` ignores the keyword (the schema is generated without it)
export const PaypalWalletAttributesSchema = Type.Object(
  {
    customer: Type.Optional(PaypalWalletCustomerSchema),
    vault: Type.Optional(
      Type.Intersect([
        VaultPaypalWalletBaseSchema,
        Type.Any({
          description:
            'Attributes used to provide the instructions during vaulting of the PayPal Wallet.',
        }),
      ]),
    ),
  },
  {
    ref: 'paypal_wallet_attributes',
    description: 'Additional attributes associated with the use of this PayPal Wallet.',
  },
)

export type PaypalWalletAttributes = Static<typeof PaypalWalletAttributesSchema>

export const NativeAppContextSchema = Type.Object(
  {
    os_type: Type.Optional(
      Type.Union([Type.Literal('ANDROID'), Type.Literal('IOS'), Type.Literal('OTHER')], {
        description: 'Operating System type of the device that the buyer is using.',
        readOnly: true,
      }),
    ),
    os_version: Type.Optional(
      Type.String({
        pattern: '^.*$',
        minLength: 1,
        maxLength: 64,
        description: 'Operating System version of the device that the buyer is using.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'native_app_context',
    description:
      "Merchant provided, buyer's native app preferences to app switch to the PayPal consumer app.",
  },
)

export type NativeAppContext = Static<typeof NativeAppContextSchema>

export const MobileWebContextSchema = Type.Object(
  {
    return_flow: Type.Optional(
      Type.Union([Type.Literal('AUTO'), Type.Literal('MANUAL')], {
        description:
          'Merchant preference on how the buyer can navigate back to merchant website post approving the transaction on the PayPal App.',
        readOnly: true,
        default: 'AUTO',
      }),
    ),
    buyer_user_agent: Type.Optional(
      Type.String({
        pattern: '^.*$',
        minLength: 1,
        maxLength: 512,
        description:
          "User agent from the request originating from the buyer's device. This will be used to identify the buyer's operating system and browser versions. NOTE: Merchants must not alter or modify the buyer's device user agent.",
      }),
    ),
  },
  {
    ref: 'mobile_web_context',
    description: "Buyer's mobile web browser context to app switch to the PayPal consumer app.",
  },
)

export type MobileWebContext = Static<typeof MobileWebContextSchema>

export const AppSwitchContextSchema = Type.Object(
  {
    native_app: Type.Optional(NativeAppContextSchema),
    mobile_web: Type.Optional(MobileWebContextSchema),
  },
  {
    ref: 'app_switch_context',
    description:
      "Merchant provided details of the native app or mobile web browser to facilitate buyer's app switch to the PayPal consumer app.",
  },
)

export type AppSwitchContext = Static<typeof AppSwitchContextSchema>

export const BillingAgreementIdSchema = Type.String({
  ref: 'billing_agreement_id',
  pattern: '^[a-zA-Z0-9-]+$',
  minLength: 2,
  maxLength: 128,
  description:
    'The PayPal billing agreement ID. References an approved recurring payment for goods or services.',
})

export type BillingAgreementId = Static<typeof BillingAgreementIdSchema>

export const CallbackConfigurationSchema = Type.Object(
  {
    callback_events: Type.Array(
      Type.Union([Type.Literal('SHIPPING_ADDRESS'), Type.Literal('SHIPPING_OPTIONS')], {
        description: 'CallBack event.',
      }),
      {
        minItems: 1,
        maxItems: 5,
        uniqueItems: true,
        description:
          'An array of callback events merchant can subscribe to for the corresponding callback url.',
      },
    ),
    callback_url: Type.String({
      format: 'uri',
      minLength: 10,
      maxLength: 2040,
      description:
        'Merchant provided CallBack url.PayPal/Venmo will use this url to call the merchant back when the events occur .PayPal/Venmo expects a secured url usually in the https format.merchant can append the cart id or other params part of the url as query or path params.',
    }),
  },
  {
    ref: 'callback_configuration',
    description: 'CallBack Configuration that the merchant can provide to PayPal/Venmo.',
  },
)

export type CallbackConfiguration = Static<typeof CallbackConfigurationSchema>

export const PaypalWalletExperienceContextSchema = Type.Object(
  {
    brand_name: Type.Optional(
      Type.String({
        pattern: '^.*$',
        minLength: 1,
        maxLength: 127,
        description:
          'The label that overrides the business name in the PayPal account on the PayPal site. The pattern is defined by an external party and supports Unicode.',
      }),
    ),
    locale: Type.Optional(
      Type.Intersect([
        LanguageSchema,
        Type.Any({
          description:
            'The BCP 47-formatted locale of pages that the PayPal payment experience shows. PayPal supports a five-character code. For example, `da-DK`, `he-IL`, `id-ID`, `ja-JP`, `no-NO`, `pt-BR`, `ru-RU`, `sv-SE`, `th-TH`, `zh-CN`, `zh-HK`, or `zh-TW`.',
        }),
      ]),
    ),
    shipping_preference: Type.Optional(
      Type.Union(
        [
          Type.Literal('GET_FROM_FILE'),
          Type.Literal('NO_SHIPPING'),
          Type.Literal('SET_PROVIDED_ADDRESS'),
        ],
        {
          description: 'The location from which the shipping address is derived.',
          default: 'GET_FROM_FILE',
        },
      ),
    ),
    contact_preference: Type.Optional(
      Type.Union(
        [
          Type.Literal('NO_CONTACT_INFO'),
          Type.Literal('UPDATE_CONTACT_INFO'),
          Type.Literal('RETAIN_CONTACT_INFO'),
        ],
        {
          description:
            "The preference to display the contact information (buyer’s shipping email & phone number) on PayPal's checkout for easy merchant-buyer communication.",
          default: 'NO_CONTACT_INFO',
        },
      ),
    ),
    return_url: Type.Optional(
      Type.Intersect([
        UrlSchema,
        Type.Any({
          description: 'The URL where the customer will be redirected upon approving a payment.',
        }),
      ]),
    ),
    cancel_url: Type.Optional(
      Type.Intersect([
        UrlSchema,
        Type.Any({
          description:
            'The URL where the customer will be redirected upon cancelling the payment approval.',
        }),
      ]),
    ),
    app_switch_context: Type.Optional(
      Type.Intersect([
        AppSwitchContextSchema,
        Type.Any({
          description:
            'Merchants can use this to switch buyers from their website/application to the PayPal consumer app to review and approve the transaction.',
        }),
      ]),
    ),
    landing_page: Type.Optional(
      Type.Union(
        [
          Type.Literal('LOGIN'),
          Type.Literal('GUEST_CHECKOUT'),
          Type.Literal('NO_PREFERENCE'),
          Type.Literal('BILLING'),
        ],
        {
          description: 'The type of landing page to show on the PayPal site for customer checkout.',
          default: 'NO_PREFERENCE',
        },
      ),
    ),
    user_action: Type.Optional(
      Type.Union([Type.Literal('CONTINUE'), Type.Literal('PAY_NOW')], {
        description:
          'Configures a <strong>Continue</strong> or <strong>Pay Now</strong> checkout flow.',
        default: 'CONTINUE',
      }),
    ),
    payment_method_preference: Type.Optional(
      Type.Union([Type.Literal('UNRESTRICTED'), Type.Literal('IMMEDIATE_PAYMENT_REQUIRED')], {
        description: 'The merchant-preferred payment methods.',
        default: 'UNRESTRICTED',
      }),
    ),
    order_update_callback_config: Type.Optional(
      Type.Intersect([
        CallbackConfigurationSchema,
        Type.Any({
          description:
            "Merchant provided Order Update callback configuration for PayPal Wallet.PayPal will call back merchant when the specified event occurs.we recommend merchants to pass both the shipping_options and shipping_address callback events. Not supported when `shipping.type` is specified or when 'application_context.shipping_preference' is set as 'NO_SHIPPING' or 'SET_PROVIDED_ADDRESS'.",
        }),
      ]),
    ),
  },
  {
    ref: 'paypal_wallet_experience_context',
    description:
      'Customizes the payer experience during the approval process for payment with PayPal.<blockquote><strong>Note:</strong> Partners and Marketplaces might configure <code>brand_name</code> and <code>shipping_preference</code> during partner account setup, which overrides the request values.</blockquote>',
  },
)

export type PaypalWalletExperienceContext = Static<typeof PaypalWalletExperienceContextSchema>

export const PaypalWalletStoredCredentialSchema = Type.Object(
  {
    payment_initiator: PaymentInitiatorSchema,
    charge_pattern: Type.Optional(
      Type.Intersect([
        ChargePatternSchema,
        Type.Any({
          description:
            'DEPRECATED. Expected business/pricing model for the billing agreement, Please use usage_pattern instead. <b>DEPRECATED</b><br><table><tr><th>See</th></tr><tr><td>usage_pattern</td></tr></table>',
          deprecated: true,
        }),
      ]),
    ),
    usage_pattern: Type.Optional(ChargePatternSchema),
    usage: Type.Optional(StoredPaymentSourceUsageTypeSchema),
  },
  {
    ref: 'paypal_wallet_stored_credential',
    description:
      'Provides additional details to process a payment using the PayPal wallet billing agreement or a vaulted payment method that has been stored or is intended to be stored.',
  },
)

export type PaypalWalletStoredCredential = Static<typeof PaypalWalletStoredCredentialSchema>

// FIXME: JSON Schema `not` is not enforced by this generator; TypeBox v1 has no runtime `Type.Not` and `Value.Check` ignores the keyword (the schema is generated without it)
export const PaypalWalletSchema = Type.Object(
  {
    vault_id: Type.Optional(
      Type.Intersect([
        VaultIdSchema,
        Type.Any({
          description: 'The PayPal-generated ID for the payment_source stored within the Vault.',
        }),
      ]),
    ),
    email_address: Type.Optional(
      Type.Intersect([
        EmailSchema,
        Type.Any({ description: 'The email address of the PayPal account holder.' }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([
        NameSchema,
        Type.Any({
          description:
            'The name of the PayPal account holder. Supports only the `given_name` and `surname` properties.',
        }),
      ]),
    ),
    phone: Type.Optional(
      Type.Intersect([
        PhoneWithTypeSchema,
        Type.Any({
          description:
            'The phone number of the customer. Available only when you enable the **Contact Telephone Number** option in the <a href="https://www.paypal.com/cgi-bin/customerprofileweb?cmd=_profile-website-payments">**Profile & Settings**</a> for the merchant\'s PayPal account. The `phone.phone_number` supports only `national_number`.',
        }),
      ]),
    ),
    birth_date: Type.Optional(
      Type.Intersect([
        DateNoTimeSchema,
        Type.Any({
          description: 'The birth date of the PayPal account holder in `YYYY-MM-DD` format.',
        }),
      ]),
    ),
    tax_info: Type.Optional(
      Type.Intersect([
        TaxInfoSchema,
        Type.Any({
          description:
            "The tax information of the PayPal account holder. Required only for Brazilian PayPal account holder's. Both `tax_id` and `tax_id_type` are required.",
        }),
      ]),
    ),
    address: Type.Optional(
      Type.Intersect([
        AddressPortableSchema,
        Type.Any({
          description:
            'The address of the PayPal account holder. Supports only the `address_line_1`, `address_line_2`, `admin_area_1`, `admin_area_2`, `postal_code`, and `country_code` properties. Also referred to as the billing address of the customer.',
        }),
      ]),
    ),
    attributes: Type.Optional(
      Type.Intersect([
        PaypalWalletAttributesSchema,
        Type.Any({ description: 'Additional attributes associated with the use of this wallet.' }),
      ]),
    ),
    experience_context: Type.Optional(PaypalWalletExperienceContextSchema),
    billing_agreement_id: Type.Optional(BillingAgreementIdSchema),
    stored_credential: Type.Optional(PaypalWalletStoredCredentialSchema),
  },
  {
    ref: 'paypal_wallet',
    description: 'A resource that identifies a PayPal Wallet is used for payment.',
  },
)

export type PaypalWallet = Static<typeof PaypalWalletSchema>

export const FullNameSchema = Type.String({
  ref: 'full_name',
  pattern: '^[\\S\\s]*$',
  minLength: 3,
  maxLength: 300,
  description: 'The full name representation like Mr J Smith.',
})

export type FullName = Static<typeof FullNameSchema>

export const BancontactRequestSchema = Type.Object(
  {
    name: Type.Intersect([
      FullNameSchema,
      Type.Any({
        description: 'The name of the account holder associated with this payment method.',
      }),
    ]),
    country_code: Type.Intersect([
      CountryCode2Schema,
      Type.Any({ description: 'The two-character ISO 3166-1 country code.' }),
    ]),
    experience_context: Type.Optional(
      Type.Intersect([
        ExperienceContextBaseSchema,
        Type.Any({
          description:
            'Customizes the payer experience during the approval process for the payment.',
        }),
      ]),
    ),
  },
  { ref: 'bancontact_request', description: 'Information needed to pay using Bancontact.' },
)

export type BancontactRequest = Static<typeof BancontactRequestSchema>

export const BlikExperienceContextSchema = Type.Intersect(
  [
    ExperienceContextBaseSchema,
    Type.Object({
      consumer_ip: Type.Optional(
        Type.Intersect([
          IpAddressSchema,
          Type.Any({
            description: 'The IP address of the consumer. It could be either IPv4 or IPv6.',
          }),
        ]),
      ),
      consumer_user_agent: Type.Optional(
        Type.String({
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
    ref: 'blik_experience_context',
    description:
      'Customizes the payer experience during the approval process for the BLIK payment.',
  },
)

export type BlikExperienceContext = Static<typeof BlikExperienceContextSchema>

export const BlikSeamlessSchema = Type.Object(
  {
    auth_code: Type.String({
      pattern: '^[0-9]{6}$',
      minLength: 6,
      maxLength: 6,
      description: 'The 6-digit code used to authenticate a consumer within BLIK.',
    }),
  },
  { ref: 'blik_seamless', description: 'Information used to pay using BLIK level_0 flow.' },
)

export type BlikSeamless = Static<typeof BlikSeamlessSchema>

export const BlikOneClickSchema = Type.Object(
  {
    auth_code: Type.Optional(
      Type.String({
        pattern: '^[0-9]{6}$',
        minLength: 6,
        maxLength: 6,
        description: 'The 6-digit code used to authenticate a consumer within BLIK.',
      }),
    ),
    consumer_reference: Type.String({
      pattern: '^[ -~]{3,64}$',
      minLength: 3,
      maxLength: 64,
      description:
        'The merchant generated, unique reference serving as a primary identifier for accounts connected between Blik and a merchant.',
    }),
    alias_label: Type.Optional(
      Type.String({
        pattern: '^[ -~]{8,35}$',
        minLength: 8,
        maxLength: 35,
        description:
          'A bank defined identifier used as a display name to allow the payer to differentiate between multiple registered bank accounts.',
      }),
    ),
    alias_key: Type.Optional(
      Type.String({
        pattern: '^[0-9]+$',
        minLength: 1,
        maxLength: 19,
        description:
          'A Blik-defined identifier for a specific Blik-enabled bank account that is associated with a given merchant. Used only in conjunction with a Consumer Reference.',
      }),
    ),
  },
  { ref: 'blik_one_click', description: 'Information used to pay using BLIK one-click flow.' },
)

export type BlikOneClick = Static<typeof BlikOneClickSchema>

export const BlikRequestSchema = Type.Object(
  {
    name: Type.Intersect([
      FullNameSchema,
      Type.Any({
        description: 'The name of the account holder associated with this payment method.',
      }),
    ]),
    country_code: Type.Intersect([
      CountryCode2Schema,
      Type.Any({ description: 'The two-character ISO 3166-1 country code.' }),
    ]),
    email: Type.Optional(
      Type.Intersect([
        EmailAddressSchema,
        Type.Any({
          description:
            'The email address of the account holder associated with this payment method.',
        }),
      ]),
    ),
    experience_context: Type.Optional(
      Type.Intersect([
        BlikExperienceContextSchema,
        Type.Any({
          description:
            'Customizes the payer experience during the approval process for the payment.',
        }),
      ]),
    ),
    level_0: Type.Optional(
      Type.Intersect([
        BlikSeamlessSchema,
        Type.Any({ description: 'The level_0 integration flow object.' }),
      ]),
    ),
    one_click: Type.Optional(
      Type.Intersect([
        BlikOneClickSchema,
        Type.Any({ description: 'The one-click integration flow object.' }),
      ]),
    ),
  },
  { ref: 'blik_request', description: 'Information needed to pay using BLIK.' },
)

export type BlikRequest = Static<typeof BlikRequestSchema>

export const EpsRequestSchema = Type.Object(
  {
    name: Type.Intersect([
      FullNameSchema,
      Type.Any({
        description: 'The name of the account holder associated with this payment method.',
      }),
    ]),
    country_code: Type.Intersect([
      CountryCode2Schema,
      Type.Any({ description: 'The two-character ISO 3166-1 country code.' }),
    ]),
    experience_context: Type.Optional(
      Type.Intersect([
        ExperienceContextBaseSchema,
        Type.Any({
          description:
            'Customizes the payer experience during the approval process for the payment.',
        }),
      ]),
    ),
  },
  { ref: 'eps_request', description: 'Information needed to pay using eps.' },
)

export type EpsRequest = Static<typeof EpsRequestSchema>

export const GiropayRequestSchema = Type.Object(
  {
    name: Type.Intersect([
      FullNameSchema,
      Type.Any({
        description: 'The name of the account holder associated with this payment method.',
      }),
    ]),
    country_code: Type.Intersect([
      CountryCode2Schema,
      Type.Any({ description: 'The two-character ISO 3166-1 country code.' }),
    ]),
    experience_context: Type.Optional(
      Type.Intersect([
        ExperienceContextBaseSchema,
        Type.Any({
          description:
            'Customizes the payer experience during the approval process for the payment.',
        }),
      ]),
    ),
  },
  { ref: 'giropay_request', description: 'Information needed to pay using giropay.' },
)

export type GiropayRequest = Static<typeof GiropayRequestSchema>

export const BicSchema = Type.String({
  ref: 'bic',
  pattern: '^[A-Z-a-z0-9]{4}[A-Z-a-z]{2}[A-Z-a-z0-9]{2}([A-Z-a-z0-9]{3})?$',
  minLength: 8,
  maxLength: 11,
  description:
    'The business identification code (BIC). In payments systems, a BIC is used to identify a specific business, most commonly a bank.',
})

export type Bic = Static<typeof BicSchema>

export const IdealRequestSchema = Type.Object(
  {
    name: Type.Intersect([
      FullNameSchema,
      Type.Any({
        description: 'The name of the account holder associated with this payment method.',
      }),
    ]),
    country_code: Type.Intersect([
      CountryCode2Schema,
      Type.Any({ description: 'The two-character ISO 3166-1 country code.' }),
    ]),
    bic: Type.Optional(
      Type.Intersect([BicSchema, Type.Any({ description: 'The bank identification code (BIC).' })]),
    ),
    experience_context: Type.Optional(
      Type.Intersect([
        ExperienceContextBaseSchema,
        Type.Any({
          description:
            'Customizes the payer experience during the approval process for the payment.',
        }),
      ]),
    ),
  },
  { ref: 'ideal_request', description: 'Information needed to pay using iDEAL.' },
)

export type IdealRequest = Static<typeof IdealRequestSchema>

export const MybankRequestSchema = Type.Object(
  {
    name: Type.Intersect([
      FullNameSchema,
      Type.Any({
        description: 'The name of the account holder associated with this payment method.',
      }),
    ]),
    country_code: Type.Intersect([
      CountryCode2Schema,
      Type.Any({ description: 'The two-character ISO 3166-1 country code.' }),
    ]),
    experience_context: Type.Optional(
      Type.Intersect([
        ExperienceContextBaseSchema,
        Type.Any({
          description:
            'Customizes the payer experience during the approval process for the payment.',
        }),
      ]),
    ),
  },
  { ref: 'mybank_request', description: 'Information needed to pay using MyBank.' },
)

export type MybankRequest = Static<typeof MybankRequestSchema>

export const P24RequestSchema = Type.Object(
  {
    name: Type.Intersect([
      FullNameSchema,
      Type.Any({
        description: 'The name of the account holder associated with this payment method.',
      }),
    ]),
    email: Type.Intersect([
      EmailAddressSchema,
      Type.Any({
        description: 'The email address of the account holder associated with this payment method.',
      }),
    ]),
    country_code: Type.Intersect([
      CountryCode2Schema,
      Type.Any({ description: 'The two-character ISO 3166-1 country code.' }),
    ]),
    experience_context: Type.Optional(
      Type.Intersect([
        ExperienceContextBaseSchema,
        Type.Any({
          description:
            'Customizes the payer experience during the approval process for the payment.',
        }),
      ]),
    ),
  },
  { ref: 'p24_request', description: 'Information needed to pay using P24 (Przelewy24).' },
)

export type P24Request = Static<typeof P24RequestSchema>

export const SofortRequestSchema = Type.Object(
  {
    name: Type.Intersect([
      FullNameSchema,
      Type.Any({
        description: 'The name of the account holder associated with this payment method.',
      }),
    ]),
    country_code: Type.Intersect([
      CountryCode2Schema,
      Type.Any({ description: 'The two-character ISO 3166-1 country code.' }),
    ]),
    experience_context: Type.Optional(
      Type.Intersect([
        ExperienceContextBaseSchema,
        Type.Any({
          description:
            'Customizes the payer experience during the approval process for the payment.',
        }),
      ]),
    ),
  },
  { ref: 'sofort_request', description: 'Information needed to pay using Sofort.' },
)

export type SofortRequest = Static<typeof SofortRequestSchema>

export const TrustlyRequestSchema = Type.Object(
  {
    name: Type.Intersect([
      FullNameSchema,
      Type.Any({
        description: 'The name of the account holder associated with this payment method.',
      }),
    ]),
    country_code: Type.Intersect([
      CountryCode2Schema,
      Type.Any({ description: 'The two-character ISO 3166-1 country code.' }),
    ]),
    email: Type.Intersect([
      EmailAddressSchema,
      Type.Any({
        description: 'The email address of the account holder associated with this payment method.',
      }),
    ]),
    experience_context: Type.Optional(
      Type.Intersect([
        ExperienceContextBaseSchema,
        Type.Any({
          description:
            'Customizes the payer experience during the approval process for the payment.',
        }),
      ]),
    ),
  },
  { ref: 'trustly_request', description: 'Information needed to pay using Trustly.' },
)

export type TrustlyRequest = Static<typeof TrustlyRequestSchema>

export const ApplePayPaymentDataSchema = Type.Object(
  {
    cryptogram: Type.Optional(
      Type.String({
        pattern: '^.*$',
        minLength: 1,
        maxLength: 2000,
        description:
          'Online payment cryptogram, as defined by 3D Secure. The pattern is defined by an external party and supports Unicode.',
      }),
    ),
    eci_indicator: Type.Optional(
      Type.String({
        pattern: '^.*$',
        minLength: 1,
        maxLength: 256,
        description:
          'ECI indicator, as defined by 3- Secure. The pattern is defined by an external party and supports Unicode.',
      }),
    ),
    emv_data: Type.Optional(
      Type.String({
        pattern: '^.*$',
        minLength: 1,
        maxLength: 2000,
        description:
          'Encoded Apple Pay EMV Payment Structure used for payments in China. The pattern is defined by an external party and supports Unicode.',
      }),
    ),
    pin: Type.Optional(
      Type.String({
        pattern: '^.*$',
        minLength: 1,
        maxLength: 2000,
        description:
          'Bank Key encrypted Apple Pay PIN. The pattern is defined by an external party and supports Unicode.',
      }),
    ),
  },
  {
    ref: 'apple_pay_payment_data',
    description:
      'Information about the decrypted apple pay payment data for the token like cryptogram, eci indicator.',
  },
)

export type ApplePayPaymentData = Static<typeof ApplePayPaymentDataSchema>

// FIXME: JSON Schema `not` is not enforced by this generator; TypeBox v1 has no runtime `Type.Not` and `Value.Check` ignores the keyword (the schema is generated without it)
export const ApplePayDecryptedTokenDataSchema = Type.Object(
  {
    transaction_amount: Type.Optional(
      Type.Intersect([
        MoneySchema,
        Type.Any({
          description:
            'The transaction amount for the payment that the payer has approved on apple platform.',
        }),
      ]),
    ),
    tokenized_card: Type.Intersect([
      CardSchema,
      Type.Any({ description: 'Apple Pay tokenized credit card used to pay.' }),
    ]),
    device_manufacturer_id: Type.Optional(
      Type.String({
        pattern: '^.*$',
        minLength: 1,
        maxLength: 2000,
        description:
          'Apple Pay Hex-encoded device manufacturer identifier. The pattern is defined by an external party and supports Unicode.',
      }),
    ),
    payment_data_type: Type.Optional(
      Type.Union([Type.Literal('3DSECURE'), Type.Literal('EMV')], {
        description:
          'Indicates the type of payment data passed, in case of Non China the payment data is 3DSECURE and for China it is EMV.',
      }),
    ),
    payment_data: Type.Optional(
      Type.Intersect([
        ApplePayPaymentDataSchema,
        Type.Any({
          description:
            'Apple Pay payment data object which contains the cryptogram, eci_indicator and other data.',
        }),
      ]),
    ),
  },
  {
    ref: 'apple_pay_decrypted_token_data',
    description: 'Information about the Payment data obtained by decrypting Apple Pay token.',
  },
)

export type ApplePayDecryptedTokenData = Static<typeof ApplePayDecryptedTokenDataSchema>

export const ApplePayAttributesSchema = Type.Object(
  { customer: Type.Optional(CustomerSchema), vault: Type.Optional(V3VaultInstructionBaseSchema) },
  { ref: 'apple_pay_attributes', description: 'Additional attributes associated with apple pay.' },
)

export type ApplePayAttributes = Static<typeof ApplePayAttributesSchema>

export const ApplePayExperienceContextSchema = Type.Object(
  {
    return_url: Type.Intersect([
      UrlSchema,
      Type.Any({
        description:
          'The URL where the customer is redirected after the customer approves the payment.',
      }),
    ]),
    cancel_url: Type.Intersect([
      UrlSchema,
      Type.Any({
        description:
          'The URL where the customer is redirected after the customer cancels the payment.',
      }),
    ]),
  },
  {
    ref: 'apple_pay_experience_context',
    description: 'Customizes the payer experience during the approval process for the payment.',
  },
)

export type ApplePayExperienceContext = Static<typeof ApplePayExperienceContextSchema>

export const ApplePayRequestSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        pattern: '^.*$',
        minLength: 1,
        maxLength: 250,
        description:
          'ApplePay transaction identifier, this will be the unique identifier for this transaction provided by Apple. The pattern is defined by an external party and supports Unicode.',
      }),
    ),
    name: Type.Optional(
      Type.Intersect([
        FullNameSchema,
        Type.Any({ description: 'Name on the account holder associated with apple pay.' }),
      ]),
    ),
    email_address: Type.Optional(
      Type.Intersect([
        EmailAddressSchema,
        Type.Any({
          description: 'The email address of the account holder associated with apple pay.',
        }),
      ]),
    ),
    phone_number: Type.Optional(
      Type.Intersect([
        PhoneNumberWithoutCountryCodeSchema,
        Type.Any({
          description:
            'The phone number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). Supports only the `national_number` property.',
        }),
      ]),
    ),
    decrypted_token: Type.Optional(
      Type.Intersect([
        ApplePayDecryptedTokenDataSchema,
        Type.Any({ description: 'The decrypted payload details for the apple pay token.' }),
      ]),
    ),
    stored_credential: Type.Optional(CardStoredCredentialSchema),
    vault_id: Type.Optional(
      Type.Intersect([
        VaultIdSchema,
        Type.Any({
          description:
            "The PayPal-generated ID for the saved apple pay payment_source. This ID should be stored on the merchant's server so the saved payment source can be used for future transactions.",
        }),
      ]),
    ),
    attributes: Type.Optional(ApplePayAttributesSchema),
    experience_context: Type.Optional(ApplePayExperienceContextSchema),
  },
  { ref: 'apple_pay_request', description: 'Information needed to pay using ApplePay.' },
)

export type ApplePayRequest = Static<typeof ApplePayRequestSchema>

export const PhoneWithNationalRequiredAndCountryCodeSchema = Type.Object(
  {
    country_code: Type.Optional(
      Type.String({
        pattern: '^[0-9]{1,3}?$',
        minLength: 1,
        maxLength: 3,
        description:
          'The country calling code (CC), in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). The combined length of the CC and the national number must not be greater than 15 digits. The national number consists of a national destination code (NDC) and subscriber number (SN).',
      }),
    ),
    national_number: Type.String({
      pattern: '^[0-9]{1,14}?$',
      minLength: 1,
      maxLength: 14,
      description:
        'The national number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). The combined length of the country calling code (CC) and the national number must not be greater than 15 digits. The national number consists of a national destination code (NDC) and subscriber number (SN).',
    }),
  },
  {
    ref: 'phone_with_national_required_and_country_code',
    description:
      'A structured representation of a phone number conforming to the international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en),requiring the national_number field and optionally supporting the country_code.',
  },
)

export type PhoneWithNationalRequiredAndCountryCode = Static<
  typeof PhoneWithNationalRequiredAndCountryCodeSchema
>

// FIXME: JSON Schema `not` is not enforced by this generator; TypeBox v1 has no runtime `Type.Not` and `Value.Check` ignores the keyword (the schema is generated without it)
export const GooglePayCardSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        pattern: '^.{1,300}$',
        minLength: 1,
        maxLength: 300,
        description: "The card holder's name as it appears on the card.",
      }),
    ),
    number: Type.Optional(
      Type.String({
        pattern: '^[0-9]{13,19}$',
        minLength: 13,
        maxLength: 19,
        description: 'The primary account number (PAN) for the payment card.',
      }),
    ),
    expiry: Type.Optional(
      Type.Intersect([
        DateYearMonthSchema,
        Type.Any({
          description:
            'The card expiration year and month, in [Internet date format](https://tools.ietf.org/html/rfc3339#section-5.6).',
        }),
      ]),
    ),
    last_digits: Type.Optional(
      Type.String({
        pattern: '^[0-9]{2,4}$',
        minLength: 2,
        maxLength: 4,
        description: 'The last digits of the payment card.',
        readOnly: true,
      }),
    ),
    type: Type.Optional(
      Type.Intersect([CardTypeSchema, Type.Any({ description: 'The payment card type.' })]),
    ),
    brand: Type.Optional(
      Type.Intersect([
        CardBrandSchema,
        Type.Any({ description: 'The card brand or network. Typically used in the response.' }),
      ]),
    ),
    billing_address: Type.Optional(
      Type.Intersect([
        AddressPortableSchema,
        Type.Any({
          description:
            'The billing address for this card. Supports only the `address_line_1`, `address_line_2`, `admin_area_1`, `admin_area_2`, `postal_code`, and `country_code` properties.',
        }),
      ]),
    ),
  },
  {
    ref: 'google_pay_card',
    description:
      'The payment card used to fund a Google Pay payment. Can be a credit or debit card.',
  },
)

export type GooglePayCard = Static<typeof GooglePayCardSchema>

export const GooglePayDecryptedTokenDataSchema = Type.Object(
  {
    message_id: Type.Optional(
      Type.String({
        pattern: '^.*$',
        minLength: 1,
        maxLength: 250,
        description:
          'A unique ID that identifies the message in case it needs to be revoked or located at a later time.',
      }),
    ),
    message_expiration: Type.Optional(
      Type.String({
        pattern: '^\\d{13}$',
        minLength: 13,
        maxLength: 13,
        description:
          "Date and time at which the message expires as UTC milliseconds since epoch. Integrators should reject any message that's expired.",
      }),
    ),
    payment_method: Type.Literal('CARD', {
      description: 'The type of the payment credential. Currently, only CARD is supported.',
    }),
    card: Type.Intersect([GooglePayCardSchema, Type.Any()], {
      description: 'Google Pay tokenized credit card used to pay.',
    }),
    authentication_method: Type.Union([Type.Literal('PAN_ONLY'), Type.Literal('CRYPTOGRAM_3DS')], {
      description: 'Authentication Method which is used for the card transaction.',
    }),
    cryptogram: Type.Optional(
      Type.String({
        pattern: '^[\\S\\s]*$',
        minLength: 1,
        maxLength: 2000,
        description:
          'Base-64 cryptographic identifier used by card schemes to validate the token verification result. This is a conditionally required field if authentication_method is CRYPTOGRAM_3DS.',
      }),
    ),
    eci_indicator: Type.Optional(
      Type.String({
        pattern: '^.*$',
        minLength: 1,
        maxLength: 256,
        description:
          'Electronic Commerce Indicator may not always be present. It is only returned for tokens on the Visa card network. This value is passed through in the payment authorization request.',
      }),
    ),
  },
  {
    ref: 'google_pay_decrypted_token_data',
    description:
      'Details shared by Google for the merchant to be shared with PayPal. This is required to process the transaction using the Google Pay payment method.',
  },
)

export type GooglePayDecryptedTokenData = Static<typeof GooglePayDecryptedTokenDataSchema>

export const AssuranceDetailsSchema = Type.Object(
  {
    account_verified: Type.Optional(
      Type.Boolean({
        description:
          'If true, indicates that Cardholder possession validation has been performed on returned payment credential.',
        default: false,
      }),
    ),
    card_holder_authenticated: Type.Optional(
      Type.Boolean({
        description:
          'If true, indicates that identification and verifications (ID&V) was performed on the returned payment credential.If false, the same risk-based authentication can be performed as you would for card transactions. This risk-based authentication can include, but not limited to, step-up with 3D Secure protocol if applicable.',
        default: false,
      }),
    ),
  },
  {
    ref: 'assurance_details',
    description:
      'Information about cardholder possession validation and cardholder identification and verifications (ID&V).',
  },
)

export type AssuranceDetails = Static<typeof AssuranceDetailsSchema>

export const GooglePayExperienceContextSchema = Type.Object(
  {
    return_url: Type.Intersect([
      UrlSchema,
      Type.Any({
        description:
          'The URL where the customer is redirected after the customer approves the payment.',
      }),
    ]),
    cancel_url: Type.Intersect([
      UrlSchema,
      Type.Any({
        description:
          'The URL where the customer is redirected after the customer cancels the payment.',
      }),
    ]),
  },
  {
    ref: 'google_pay_experience_context',
    description: 'Customizes the payer experience during the approval process for the payment.',
  },
)

export type GooglePayExperienceContext = Static<typeof GooglePayExperienceContextSchema>

// FIXME: JSON Schema `not` is not enforced by this generator; TypeBox v1 has no runtime `Type.Not` and `Value.Check` ignores the keyword (the schema is generated without it)
export const GooglePayRequestSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        FullNameSchema,
        Type.Any({ description: 'Name on the account holder associated with Google Pay.' }),
      ]),
    ),
    email_address: Type.Optional(
      Type.Intersect([
        EmailAddressSchema,
        Type.Any({
          description: 'The email address of the account holder associated with Google Pay.',
        }),
      ]),
    ),
    phone_number: Type.Optional(
      Type.Intersect([
        PhoneWithNationalRequiredAndCountryCodeSchema,
        Type.Any({
          description:
            'The phone number of account holder, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). Supports only the `national_number` property.',
        }),
      ]),
    ),
    card: Type.Optional(
      Type.Intersect([
        GooglePayCardSchema,
        Type.Any({ description: 'The payment card information.' }),
      ]),
    ),
    decrypted_token: Type.Optional(
      Type.Intersect([
        GooglePayDecryptedTokenDataSchema,
        Type.Any({ description: 'The decrypted payload details for the Google Pay token.' }),
      ]),
    ),
    assurance_details: Type.Optional(
      Type.Intersect([
        AssuranceDetailsSchema,
        Type.Any({
          description:
            'Information about what validation has been performed on the returned payment credentials.',
        }),
      ]),
    ),
    experience_context: Type.Optional(GooglePayExperienceContextSchema),
  },
  { ref: 'google_pay_request', description: 'Information needed to pay using Google Pay.' },
)

export type GooglePayRequest = Static<typeof GooglePayRequestSchema>

export const VenmoWalletExperienceContextSchema = Type.Object(
  {
    brand_name: Type.Optional(
      Type.String({
        pattern: '^.*$',
        minLength: 1,
        maxLength: 127,
        description:
          'The business name of the merchant. The pattern is defined by an external party and supports Unicode.',
      }),
    ),
    shipping_preference: Type.Optional(
      Type.Union(
        [
          Type.Literal('GET_FROM_FILE'),
          Type.Literal('NO_SHIPPING'),
          Type.Literal('SET_PROVIDED_ADDRESS'),
        ],
        {
          description: 'The location from which the shipping address is derived.',
          default: 'GET_FROM_FILE',
        },
      ),
    ),
    order_update_callback_config: Type.Optional(
      Type.Intersect([
        CallbackConfigurationSchema,
        Type.Any({
          description:
            "Merchant provided Order Update callback configuration for Venmo Wallet.Venmo will call back merchant when the specified event occurs.we recommend merchants to pass both the shipping_options and shipping_address callback events. Not supported when `shipping.type` is specified or when 'application_context.shipping_preference' is set as 'NO_SHIPPING' or 'SET_PROVIDED_ADDRESS'.",
        }),
      ]),
    ),
    user_action: Type.Optional(
      Type.Union([Type.Literal('CONTINUE'), Type.Literal('PAY_NOW')], {
        description:
          'Configures a <strong>Continue</strong> or <strong>Pay Now</strong> checkout flow.',
        default: 'CONTINUE',
      }),
    ),
  },
  {
    ref: 'venmo_wallet_experience_context',
    description:
      'Customizes the buyer experience during the approval process for payment with Venmo.<blockquote><strong>Note:</strong> Partners and Marketplaces might configure <code>shipping_preference</code> during partner account setup, which overrides the request values.</blockquote>',
  },
)

export type VenmoWalletExperienceContext = Static<typeof VenmoWalletExperienceContextSchema>

export const VenmoWalletCustomerSchema = Type.Intersect([CustomerSchema, Type.Object({})], {
  ref: 'venmo_wallet_customer',
  description:
    'This object represents a merchant’s customer, allowing them to store contact details, and track all payments associated with the same customer.',
})

export type VenmoWalletCustomer = Static<typeof VenmoWalletCustomerSchema>

export const VaultVenmoWalletBaseSchema = Type.Intersect(
  [
    V3VaultInstructionBaseSchema,
    Type.Object({
      description: Type.Optional(
        Type.String({
          pattern: '^[a-zA-Z0-9_\'\\-., :;\\!?"]*$',
          minLength: 1,
          maxLength: 128,
          description:
            'The description displayed to Venmo consumer on the approval flow for Venmo, as well as on the Venmo payment token management experience on Venmo.com.',
        }),
      ),
      usage_pattern: Type.Optional(
        Type.Union(
          [
            Type.Literal('IMMEDIATE'),
            Type.Literal('DEFERRED'),
            Type.Literal('RECURRING_PREPAID'),
            Type.Literal('RECURRING_POSTPAID'),
            Type.Literal('THRESHOLD_PREPAID'),
            Type.Literal('THRESHOLD_POSTPAID'),
          ],
          { description: 'Expected business/pricing model for the billing agreement.' },
        ),
      ),
      usage_type: Type.Optional(
        Type.Union([Type.Literal('MERCHANT'), Type.Literal('PLATFORM')], {
          description: 'The usage type associated with the Venmo payment token.',
        }),
      ),
      customer_type: Type.Optional(
        Type.Union([Type.Literal('CONSUMER'), Type.Literal('BUSINESS')], {
          description:
            'The customer type associated with the Venmo payment token. This is to indicate whether the customer acting on the merchant / platform is either a business or a consumer.',
          default: 'CONSUMER',
        }),
      ),
      permit_multiple_payment_tokens: Type.Optional(
        Type.Boolean({
          description:
            'Create multiple payment tokens for the same payer, merchant/platform combination. Use this when the customer has not logged in at merchant/platform. The payment token thus generated, can then also be used to create the customer account at merchant/platform. Use this also when multiple payment tokens are required for the same payer, different customer at merchant/platform. This helps to identify customers distinctly even though they may share the same Venmo account.',
          default: false,
        }),
      ),
    }),
  ],
  {
    ref: 'vault_venmo_wallet_base',
    description:
      'Resource consolidating common request and response attirbutes for vaulting Venmo Wallet.',
  },
)

export type VaultVenmoWalletBase = Static<typeof VaultVenmoWalletBaseSchema>

export const VenmoWalletAttributesSchema = Type.Object(
  {
    customer: Type.Optional(VenmoWalletCustomerSchema),
    vault: Type.Optional(
      Type.Intersect([
        VaultVenmoWalletBaseSchema,
        Type.Any({
          description:
            'Attributes used to provide the instructions during vaulting of the Venmo Wallet.',
        }),
      ]),
    ),
  },
  {
    ref: 'venmo_wallet_attributes',
    description: 'Additional attributes associated with the use of this Venmo Wallet.',
  },
)

export type VenmoWalletAttributes = Static<typeof VenmoWalletAttributesSchema>

export const VenmoWalletRequestSchema = Type.Object(
  {
    vault_id: Type.Optional(
      Type.Intersect([
        VaultIdSchema,
        Type.Any({
          description:
            "The PayPal-generated ID for the saved Venmo wallet payment_source. This ID should be stored on the merchant's server so the saved payment source can be used for future transactions.",
        }),
      ]),
    ),
    email_address: Type.Optional(
      Type.Intersect([EmailSchema, Type.Any({ description: 'The email address of the payer.' })]),
    ),
    experience_context: Type.Optional(VenmoWalletExperienceContextSchema),
    attributes: Type.Optional(
      Type.Intersect([
        VenmoWalletAttributesSchema,
        Type.Any({ description: 'Additional attributes associated with the use of this wallet.' }),
      ]),
    ),
  },
  { ref: 'venmo_wallet_request', description: 'Information needed to pay using Venmo.' },
)

export type VenmoWalletRequest = Static<typeof VenmoWalletRequestSchema>

export const CryptoAccountHolderNameSchema = Type.Object(
  {
    prefix: Type.Optional(
      Type.String({
        pattern: '^[\\S\\s]*$',
        minLength: 1,
        maxLength: 140,
        description: "The prefix, or title, to the account holder's name.",
      }),
    ),
    given_name: Type.String({
      pattern: '^[\\S\\s]*$',
      minLength: 1,
      maxLength: 140,
      description:
        "When the account holder is a person, the account holder's given, or first, name.",
    }),
    surname: Type.String({
      pattern: '^[\\S\\s]*$',
      minLength: 1,
      maxLength: 140,
      description:
        "When the account holder is a person, the account holder's surname or family name. Also known as the last name. Required when the account holder is a person. Use also to store multiple surnames including the matronymic, or mother's, surname.",
    }),
    middle_name: Type.Optional(
      Type.String({
        pattern: '^[\\S\\s]*$',
        minLength: 1,
        maxLength: 140,
        description:
          "When the account holder is a person, the account holder's middle name. Use also to store multiple middle names including the patronymic, or father's, middle name.",
      }),
    ),
  },
  { ref: 'crypto_account_holder_name', description: 'Crypto account holder name.' },
)

export type CryptoAccountHolderName = Static<typeof CryptoAccountHolderNameSchema>

export const ExperienceContextBaseWithoutBrandShippingSchema = Type.Object(
  {
    locale: Type.Optional(
      Type.Intersect([
        LanguageSchema,
        Type.Any({
          description:
            'The BCP 47-formatted locale of pages that the PayPal payment experience shows. PayPal supports a five-character code. For example, `da-DK`, `he-IL`, `id-ID`, `ja-JP`, `no-NO`, `pt-BR`, `ru-RU`, `sv-SE`, `th-TH`, `zh-CN`, `zh-HK`, or `zh-TW`.',
        }),
      ]),
    ),
    return_url: Type.Intersect([
      UrlSchema,
      Type.Any({
        description:
          'The URL where the customer is redirected after the customer approves the payment.',
      }),
    ]),
    cancel_url: Type.Intersect([
      UrlSchema,
      Type.Any({
        description:
          'The URL where the customer is redirected after the customer cancels the payment.',
      }),
    ]),
  },
  {
    ref: 'experience_context_base_without_brand_shipping',
    description: 'Customizes the payer experience during the approval process for the payment.',
  },
)

export type ExperienceContextBaseWithoutBrandShipping = Static<
  typeof ExperienceContextBaseWithoutBrandShippingSchema
>

export const CryptoRequestSchema = Type.Object(
  {
    country_code: Type.Intersect([
      CountryCodeSchema,
      Type.Any({ description: 'The two-character ISO 3166-1 purchase country code.' }),
    ]),
    name: Type.Intersect([
      CryptoAccountHolderNameSchema,
      Type.Any({ description: 'The name of the account holder associated with Crypto wallet.' }),
    ]),
    experience_context: Type.Intersect([
      ExperienceContextBaseWithoutBrandShippingSchema,
      Type.Any({
        description: 'Customizes the payer experience during the approval process for the payment.',
      }),
    ]),
  },
  { ref: 'crypto_request', description: 'Crypto payment used to fund the transaction.' },
)

export type CryptoRequest = Static<typeof CryptoRequestSchema>

export const PaymentSourceSchema = Type.Object(
  {
    card: Type.Optional(CardRequestSchema),
    token: Type.Optional(TokenSchema),
    paypal: Type.Optional(
      Type.Intersect([
        PaypalWalletSchema,
        Type.Any({
          description:
            'Indicates that PayPal Wallet is the payment source. Main use of this selection is to provide additional instructions associated with this choice like vaulting.',
        }),
      ]),
    ),
    bancontact: Type.Optional(
      Type.Intersect([
        BancontactRequestSchema,
        Type.Any({
          description:
            'Bancontact is the most popular online payment in Belgium. [More Details](https://www.bancontact.com/).',
        }),
      ]),
    ),
    blik: Type.Optional(
      Type.Intersect([
        BlikRequestSchema,
        Type.Any({
          description:
            'BLIK is a mobile payment system, created by Polish Payment Standard in order to allow millions of users to pay in shops, payout cash in ATMs and make online purchases and payments. [More Details](https://blikmobile.pl/).',
        }),
      ]),
    ),
    eps: Type.Optional(
      Type.Intersect([
        EpsRequestSchema,
        Type.Any({
          description:
            'The eps transfer is an online payment method developed by many Austrian banks. [More Details](https://www.eps-ueberweisung.at/).',
        }),
      ]),
    ),
    giropay: Type.Optional(
      Type.Intersect([
        GiropayRequestSchema,
        Type.Any({
          description:
            'Giropay is an Internet payment System in Germany, based on online banking. [More Details](https://giropay.de/).',
        }),
      ]),
    ),
    ideal: Type.Optional(
      Type.Intersect([
        IdealRequestSchema,
        Type.Any({
          description:
            'The Dutch payment method iDEAL is an online payment method that enables consumers to pay online through their own bank. [More Details](https://www.ideal.nl/).',
        }),
      ]),
    ),
    mybank: Type.Optional(
      Type.Intersect([
        MybankRequestSchema,
        Type.Any({
          description:
            'MyBank is an e-authorisation solution which enables safe digital payments and identity authentication through a consumer’s own online banking portal or mobile application. [More Details](https://www.mybank.eu/).',
        }),
      ]),
    ),
    p24: Type.Optional(
      Type.Intersect([
        P24RequestSchema,
        Type.Any({
          description:
            'P24 (Przelewy24) is a secure and fast online bank transfer service linked to all the major banks in Poland. [More Details](https://www.przelewy24.pl/).',
        }),
      ]),
    ),
    sofort: Type.Optional(
      Type.Intersect([
        SofortRequestSchema,
        Type.Any({
          description:
            'SOFORT Banking is a real-time bank transfer payment method that buyers use to transfer funds directly to merchants from their bank accounts. [More Details](https://www.klarna.com/sofort/).',
        }),
      ]),
    ),
    trustly: Type.Optional(
      Type.Intersect([
        TrustlyRequestSchema,
        Type.Any({
          description:
            'Trustly is a payment method that allows customers to shop and pay from their bank account. [More Details](https://www.trustly.net/).',
        }),
      ]),
    ),
    apple_pay: Type.Optional(
      Type.Intersect([
        ApplePayRequestSchema,
        Type.Any({
          description:
            'ApplePay payment source, allows buyer to pay using ApplePay, both on Web as well as on Native.',
        }),
      ]),
    ),
    google_pay: Type.Optional(
      Type.Intersect([
        GooglePayRequestSchema,
        Type.Any({
          description: 'Google Pay payment source, allows buyer to pay using Google Pay.',
        }),
      ]),
    ),
    venmo: Type.Optional(
      Type.Intersect([
        VenmoWalletRequestSchema,
        Type.Any({
          description:
            'Information needed to indicate that Venmo is being used to fund the payment.',
        }),
      ]),
    ),
    crypto: Type.Optional(
      Type.Intersect([
        CryptoRequestSchema,
        Type.Any({ description: 'Indicates that Crypto Wallet is the payment source.' }),
      ]),
    ),
  },
  { ref: 'payment_source', description: 'The payment source definition.' },
)

export type PaymentSource = Static<typeof PaymentSourceSchema>

export const PaymentMethodSchema = Type.Object(
  {
    payee_preferred: Type.Optional(PayeePaymentMethodPreferenceSchema),
    standard_entry_class_code: Type.Optional(
      Type.Union(
        [Type.Literal('TEL'), Type.Literal('WEB'), Type.Literal('CCD'), Type.Literal('PPD')],
        {
          description:
            'NACHA (the regulatory body governing the ACH network) requires that API callers (merchants, partners) obtain the consumer’s explicit authorization before initiating a transaction. To stay compliant, you’ll need to make sure that you retain a compliant authorization for each transaction that you originate to the ACH Network using this API. ACH transactions are categorized (using SEC codes) by how you capture authorization from the Receiver (the person whose bank account is being debited or credited). PayPal supports the following SEC codes.',
          default: 'WEB',
        },
      ),
    ),
  },
  { ref: 'payment_method', description: 'The customer and merchant payment preferences.' },
)

export type PaymentMethod = Static<typeof PaymentMethodSchema>

export const StoredPaymentSourceSchema = Type.Object(
  {
    payment_initiator: PaymentInitiatorSchema,
    payment_type: StoredPaymentSourcePaymentTypeSchema,
    usage: Type.Optional(StoredPaymentSourceUsageTypeSchema),
    previous_network_transaction_reference: Type.Optional(NetworkTransactionReferenceSchema),
  },
  {
    ref: 'stored_payment_source',
    description:
      'Provides additional details to process a payment using a `payment_source` that has been stored or is intended to be stored (also referred to as stored_credential or card-on-file).<br/>Parameter compatibility:<br/><ul><li>`payment_type=ONE_TIME` is compatible only with `payment_initiator=CUSTOMER`.</li><li>`usage=FIRST` is compatible only with `payment_initiator=CUSTOMER`.</li><li>`previous_transaction_reference` or `previous_network_transaction_reference` is compatible only with `payment_initiator=MERCHANT`.</li><li>Only one of the parameters - `previous_transaction_reference` and `previous_network_transaction_reference` - can be present in the request.</li></ul>',
  },
)

export type StoredPaymentSource = Static<typeof StoredPaymentSourceSchema>

export const OrderApplicationContextSchema = Type.Object(
  {
    brand_name: Type.Optional(
      Type.String({
        pattern: '^[\\S\\s]*$',
        minLength: 1,
        maxLength: 127,
        description:
          'DEPRECATED. The label that overrides the business name in the PayPal account on the PayPal site. The fields in `application_context` are now available in the `experience_context` object under the `payment_source` which supports them (eg. `payment_source.paypal.experience_context.brand_name`). Please specify this field in the `experience_context` object instead of the `application_context` object.',
      }),
    ),
    locale: Type.Optional(
      Type.Intersect([
        LanguageSchema,
        Type.Any({
          description:
            'DEPRECATED. The BCP 47-formatted locale of pages that the PayPal payment experience shows. PayPal supports a five-character code. For example, `da-DK`, `he-IL`, `id-ID`, `ja-JP`, `no-NO`, `pt-BR`, `ru-RU`, `sv-SE`, `th-TH`, `zh-CN`, `zh-HK`, or `zh-TW`.  The fields in `application_context` are now available in the `experience_context` object under the `payment_source` which supports them (eg. `payment_source.paypal.experience_context.locale`). Please specify this field in the `experience_context` object instead of the `application_context` object.',
        }),
      ]),
    ),
    landing_page: Type.Optional(
      Type.Union([Type.Literal('LOGIN'), Type.Literal('BILLING'), Type.Literal('NO_PREFERENCE')], {
        description:
          'DEPRECATED. DEPRECATED. The type of landing page to show on the PayPal site for customer checkout.  The fields in `application_context` are now available in the `experience_context` object under the `payment_source` which supports them (eg. `payment_source.paypal.experience_context.landing_page`). Please specify this field in the `experience_context` object instead of the `application_context` object. <b>DEPRECATED</b><br><table><tr><th>See</th><th>Since Version</th></tr><tr><td>payment_source.paypal.experience_context.landing_page</td><td>2.9</td></tr></table>',
        deprecated: true,
        default: 'NO_PREFERENCE',
      }),
    ),
    shipping_preference: Type.Optional(
      Type.Union(
        [
          Type.Literal('GET_FROM_FILE'),
          Type.Literal('NO_SHIPPING'),
          Type.Literal('SET_PROVIDED_ADDRESS'),
        ],
        {
          description:
            'DEPRECATED. DEPRECATED. The shipping preference:<ul><li>Displays the shipping address to the customer.</li><li>Enables the customer to choose an address on the PayPal site.</li><li>Restricts the customer from changing the address during the payment-approval process.</li></ul>.  The fields in `application_context` are now available in the `experience_context` object under the `payment_source` which supports them (eg. `payment_source.paypal.experience_context.shipping_preference`). Please specify this field in the `experience_context` object instead of the `application_context` object. <b>DEPRECATED</b><br><table><tr><th>See</th><th>Since Version</th></tr><tr><td>payment_source.paypal.experience_context.shipping_preference</td><td>2.9</td></tr></table>',
          deprecated: true,
          default: 'GET_FROM_FILE',
        },
      ),
    ),
    user_action: Type.Optional(
      Type.Union([Type.Literal('CONTINUE'), Type.Literal('PAY_NOW')], {
        description:
          'DEPRECATED. Configures a <strong>Continue</strong> or <strong>Pay Now</strong> checkout flow.  The fields in `application_context` are now available in the `experience_context` object under the `payment_source` which supports them (eg. `payment_source.paypal.experience_context.user_action`). Please specify this field in the `experience_context` object instead of the `application_context` object.',
        default: 'CONTINUE',
      }),
    ),
    payment_method: Type.Optional(
      Type.Intersect([
        PaymentMethodSchema,
        Type.Any({
          description:
            'DEPRECATED. The customer and merchant payment preferences. The fields in `application_context` are now available in the `experience_context` object under the `payment_source` which supports them (eg. `payment_source.paypal.experience_context.payment_method_selected`). Please specify this field in the `experience_context` object instead of the `application_context` object..',
        }),
      ]),
    ),
    return_url: Type.Optional(
      Type.String({
        format: 'uri',
        minLength: 0,
        maxLength: 2147483647,
        description:
          'DEPRECATED. The URL where the customer is redirected after the customer approves the payment. The fields in `application_context` are now available in the `experience_context` object under the `payment_source` which supports them (eg. `payment_source.paypal.experience_context.return_url`). Please specify this field in the `experience_context` object instead of the `application_context` object.',
      }),
    ),
    cancel_url: Type.Optional(
      Type.String({
        format: 'uri',
        minLength: 0,
        maxLength: 2147483647,
        description:
          'DEPRECATED. The URL where the customer is redirected after the customer cancels the payment. The fields in `application_context` are now available in the `experience_context` object under the `payment_source` which supports them (eg. `payment_source.paypal.experience_context.cancel_url`). Please specify this field in the `experience_context` object instead of the `application_context` object.',
      }),
    ),
    stored_payment_source: Type.Optional(
      Type.Intersect([
        StoredPaymentSourceSchema,
        Type.Any({
          description:
            'DEPRECATED. Provides additional details to process a payment using a `payment_source` that has been stored or is intended to be stored (also referred to as stored_credential or card-on-file).<br/>Parameter compatibility:<br/><ul><li>`payment_type=ONE_TIME` is compatible only with `payment_initiator=CUSTOMER`.</li><li>`usage=FIRST` is compatible only with `payment_initiator=CUSTOMER`.</li><li>`previous_transaction_reference` or `previous_network_transaction_reference` is compatible only with `payment_initiator=MERCHANT`.</li><li>Only one of the parameters - `previous_transaction_reference` and `previous_network_transaction_reference` - can be present in the request.</li></ul>.  The fields in `stored_payment_source` are now available in the `stored_credential` object under the `payment_source` which supports them (eg. `payment_source.card.stored_credential.payment_initiator`). Please specify this field in the `payment_source` object instead of the `application_context` object. <b>DEPRECATED</b><br><table><tr><th>See</th><th>Since Version</th></tr><tr><td>payment_source.card.stored_credential</td><td>2.9</td></tr></table>',
          deprecated: true,
        }),
      ]),
    ),
  },
  {
    ref: 'order_application_context',
    description:
      'Customizes the payer experience during the approval process for the payment with PayPal.<blockquote><strong>Note:</strong> Partners and Marketplaces might configure <code>brand_name</code> and <code>shipping_preference</code> during partner account setup, which overrides the request values.</blockquote>',
  },
)

export type OrderApplicationContext = Static<typeof OrderApplicationContextSchema>

export const OrderRequestSchema = Type.Object(
  {
    intent: CheckoutPaymentIntentSchema,
    payer: Type.Optional(
      Type.Intersect([
        PayerSchema,
        Type.Any({
          description:
            'DEPRECATED. The customer is also known as the payer. The Payer object was intended to only be used with the `payment_source.paypal` object. In order to make this design more clear, the details in the `payer` object are now available under `payment_source.paypal`. Please use `payment_source.paypal`. <b>DEPRECATED</b><br><table><tr><th>See</th><th>Since Version</th></tr><tr><td>payment_source.paypal</td><td>2.9</td></tr></table>',
          deprecated: true,
        }),
      ]),
    ),
    purchase_units: Type.Array(
      Type.Intersect([
        PurchaseUnitRequestSchema,
        Type.Any({
          description: 'The purchase unit. Establishes a contract between a payer and the payee.',
        }),
      ]),
      {
        minItems: 1,
        maxItems: 10,
        description:
          'An array of purchase units. Each purchase unit establishes a contract between a payer and the payee. Each purchase unit represents either a full or partial order that the payer intends to purchase from the payee.',
      },
    ),
    payment_source: Type.Optional(PaymentSourceSchema),
    application_context: Type.Optional(
      Type.Intersect([
        OrderApplicationContextSchema,
        Type.Any({
          description:
            'Customize the payer experience during the approval process for the payment with PayPal.',
        }),
      ]),
    ),
  },
  { ref: 'order_request', description: 'The order request details.' },
)

export type OrderRequest = Static<typeof OrderRequestSchema>

// FIXME: JSON Schema `not` is not enforced by this generator; TypeBox v1 has no runtime `Type.Not` and `Value.Check` ignores the keyword (the schema is generated without it)
export const LinkSchemaSchema = Type.Object(
  {
    additionalItems: Type.Optional(Type.Object({}, { description: 'Any additional items.' })),
    dependencies: Type.Optional(Type.Object({}, { description: 'The dependencies.' })),
    items: Type.Optional(Type.Object({}, { description: 'An item.' })),
    definitions: Type.Optional(Type.Object({}, { description: 'Definitions.' })),
    patternProperties: Type.Optional(Type.Object({}, { description: 'The pattern properties.' })),
    properties: Type.Optional(Type.Object({}, { description: 'The properties.' })),
    allOf: Type.Optional(
      Type.Array(
        Type.Object({}, { description: 'A sub-schema against which the data must validate.' }),
        {
          minItems: 0,
          maxItems: 32767,
          description: 'An array of sub-schemas. The data must validate against all sub-schemas.',
        },
      ),
    ),
    anyOf: Type.Optional(
      Type.Array(
        Type.Object({}, { description: 'A sub-schema against which the data must validate.' }),
        {
          minItems: 0,
          maxItems: 32767,
          description:
            'An array of sub-schemas. The data must validate against one or more sub-schemas.',
        },
      ),
    ),
    oneOf: Type.Optional(
      Type.Array(
        Type.Object({}, { description: 'A sub-schema against which the data must validate.' }),
        {
          minItems: 0,
          maxItems: 32767,
          description: 'An array of sub-schemas. The data must validate against one sub-schema.',
        },
      ),
    ),
    not: Type.Optional(Type.Object({}, { description: 'Not.' })),
    links: Type.Optional(
      Type.Array(Type.Object({}, { description: 'A link.', readOnly: true }), {
        minItems: 0,
        maxItems: 32767,
        description: 'An array of links.',
        readOnly: true,
      }),
    ),
    fragmentResolution: Type.Optional(
      Type.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 2147483647,
        description: 'The fragment resolution.',
      }),
    ),
    media: Type.Optional(
      Type.Object(
        {
          type: Type.Optional(
            Type.String({
              pattern: '^[\\S\\s]*$',
              minLength: 0,
              maxLength: 2147483647,
              description:
                'The media type. See [Multipurpose Internet Mail Extensions (MIME) Part Two: Media Types](https://tools.ietf.org/html/rfc2046).',
            }),
          ),
          binaryEncoding: Type.Optional(
            Type.String({
              pattern: '^[\\S\\s]*$',
              minLength: 0,
              maxLength: 2147483647,
              description:
                'The content-encoding scheme. See [Multipurpose Internet Mail Extensions (MIME) Part One: Format of Internet Message Bodies](https://tools.ietf.org/html/rfc2045).',
            }),
          ),
        },
        { description: 'The media type and context-encoding scheme.' },
      ),
    ),
    pathStart: Type.Optional(
      Type.String({
        format: 'uri',
        minLength: 0,
        maxLength: 2147483647,
        description: "To apply this schema to the instances' URIs, start the URIs with this value.",
      }),
    ),
  },
  { ref: 'link_schema', description: 'The request data or link target.' },
)

export type LinkSchema = Static<typeof LinkSchemaSchema>

export const LinkDescriptionSchema = Type.Object(
  {
    href: Type.String({
      pattern: '^[\\S\\s]*$',
      minLength: 0,
      maxLength: 2147483647,
      description:
        'The complete target URL. To make the related call, combine the method with this [URI Template-formatted](https://tools.ietf.org/html/rfc6570) link. For pre-processing, include the `$`, `(`, and `)` characters. The `href` is the key HATEOAS component that links a completed call with a subsequent call.',
    }),
    rel: Type.String({
      pattern: '^[\\S\\s]*$',
      minLength: 0,
      maxLength: 2147483647,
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
    title: Type.Optional(
      Type.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 2147483647,
        description: 'The link title.',
      }),
    ),
    mediaType: Type.Optional(
      Type.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 2147483647,
        description:
          'The media type, as defined by [RFC 2046](https://www.ietf.org/rfc/rfc2046.txt). Describes the link target.',
      }),
    ),
    encType: Type.Optional(
      Type.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 2147483647,
        description: 'The media type in which to submit the request data.',
        default: 'application/json',
      }),
    ),
    schema: Type.Optional(
      Type.Intersect([
        LinkSchemaSchema,
        Type.Any({ description: 'The schema that describes the request data.' }),
      ]),
    ),
    targetSchema: Type.Optional(
      Type.Intersect([
        LinkSchemaSchema,
        Type.Any({ description: 'The schema that describes the link target.' }),
      ]),
    ),
  },
  {
    ref: 'link_description',
    description:
      'The request-related [HATEOAS link](/api/rest/responses/#hateoas-links) information.',
  },
)

export type LinkDescription = Static<typeof LinkDescriptionSchema>

export const ErrorDetailsSchema = Type.Object(
  {
    field: Type.Optional(
      Type.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 2147483647,
        description:
          "The field that caused the error. If this field is in the body, set this value to the field's JSON pointer value. Required for client-side errors.",
      }),
    ),
    value: Type.Optional(
      Type.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 2147483647,
        description: 'The value of the field that caused the error.',
      }),
    ),
    location: Type.Optional(
      Type.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 2147483647,
        description:
          'The location of the field that caused the error. Value is `body`, `path`, or `query`.',
        default: 'body',
      }),
    ),
    issue: Type.String({
      pattern: '^[\\S\\s]*$',
      minLength: 0,
      maxLength: 2147483647,
      description: 'The unique, fine-grained application-level error code.',
    }),
    links: Type.Optional(
      Type.Array(Type.Intersect([LinkDescriptionSchema, Type.Any({ readOnly: true })]), {
        minItems: 1,
        maxItems: 4,
        description:
          'An array of request-related [HATEOAS links](/api/rest/responses/#hateoas-links) that are either relevant to the issue by providing additional information or offering potential resolutions.',
        readOnly: true,
      }),
    ),
    description: Type.Optional(
      Type.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 2147483647,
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

export const ErrorSchema = Type.Object(
  {
    name: Type.String({
      pattern: '^[\\S\\s]*$',
      minLength: 0,
      maxLength: 2147483647,
      description: 'The human-readable, unique name of the error.',
    }),
    message: Type.String({
      pattern: '^[\\S\\s]*$',
      minLength: 0,
      maxLength: 2147483647,
      description: 'The message that describes the error.',
    }),
    debug_id: Type.String({
      pattern: '^[\\S\\s]*$',
      minLength: 0,
      maxLength: 2147483647,
      description: 'The PayPal internal ID. Used for correlation purposes.',
    }),
    details: Type.Optional(
      Type.Array(Type.Intersect([ErrorDetailsSchema, Type.Any()]), {
        minItems: 0,
        maxItems: 32767,
        description: 'An array of additional details about the error.',
      }),
    ),
    links: Type.Optional(
      Type.Array(Type.Intersect([LinkDescriptionSchema, Type.Any({ readOnly: true })]), {
        minItems: 0,
        maxItems: 32767,
        description:
          'An array of request-related [HATEOAS links](/api/rest/responses/#hateoas-links).',
        readOnly: true,
      }),
    ),
  },
  { ref: 'error', description: 'The error details.' },
)

export type Error = Static<typeof ErrorSchema>

export const ActivityTimestampsSchema = Type.Object(
  {
    create_time: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description:
            'The date and time when the transaction occurred, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
          readOnly: true,
        }),
      ]),
    ),
    update_time: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description:
            'The date and time when the transaction was last updated, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
          readOnly: true,
        }),
      ]),
    ),
  },
  {
    ref: 'activity_timestamps',
    description:
      'The date and time stamps that are common to authorized payment, captured payment, and refund transactions.',
  },
)

export type ActivityTimestamps = Static<typeof ActivityTimestampsSchema>

export const LiabilityShiftSchema = Type.Union(
  [Type.Literal('NO'), Type.Literal('POSSIBLE'), Type.Literal('UNKNOWN')],
  {
    ref: 'liability_shift',
    description: "Liability shift indicator. The outcome of the issuer's authentication.",
  },
)

export type LiabilityShift = Static<typeof LiabilityShiftSchema>

export const ThreeDSecureAuthenticationResponseSchema = Type.Object(
  {
    authentication_status: Type.Optional(
      Type.Intersect([
        ParesStatusSchema,
        Type.Any({ description: "The outcome of the issuer's authentication." }),
      ]),
    ),
    enrollment_status: Type.Optional(
      Type.Intersect([
        EnrolledSchema,
        Type.Any({ description: 'Status of authentication eligibility.' }),
      ]),
    ),
  },
  {
    ref: 'three_d_secure_authentication_response',
    description: 'Results of 3D Secure Authentication.',
  },
)

export type ThreeDSecureAuthenticationResponse = Static<
  typeof ThreeDSecureAuthenticationResponseSchema
>

export const AuthenticationResponseSchema = Type.Object(
  {
    liability_shift: Type.Optional(LiabilityShiftSchema),
    three_d_secure: Type.Optional(ThreeDSecureAuthenticationResponseSchema),
  },
  { ref: 'authentication_response', description: 'Results of Authentication such as 3D Secure.' },
)

export type AuthenticationResponse = Static<typeof AuthenticationResponseSchema>

// FIXME: JSON Schema `not` is not enforced by this generator; TypeBox v1 has no runtime `Type.Not` and `Value.Check` ignores the keyword (the schema is generated without it)
export const VaultResponseSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        pattern: '^[\\S\\s]*$',
        minLength: 1,
        maxLength: 255,
        description: 'The PayPal-generated ID for the saved payment source.',
      }),
    ),
    status: Type.Optional(
      Type.Union([Type.Literal('VAULTED'), Type.Literal('CREATED'), Type.Literal('APPROVED')], {
        description: 'The vault status.',
      }),
    ),
    customer: Type.Optional(Type.Intersect([CustomerSchema, Type.Any()])),
    links: Type.Optional(
      Type.Array(
        Type.Intersect([
          LinkDescriptionSchema,
          Type.Any({
            description:
              'A request-related [HATEOAS link](/docs/api/reference/api-responses/#hateoas-links).',
          }),
        ]),
        {
          minItems: 1,
          maxItems: 10,
          description: 'An array of request-related HATEOAS links.',
          readOnly: true,
        },
      ),
    ),
  },
  { ref: 'vault_response', description: 'The details about a saved payment source.' },
)

export type VaultResponse = Static<typeof VaultResponseSchema>

// FIXME: JSON Schema `not` is not enforced by this generator; TypeBox v1 has no runtime `Type.Not` and `Value.Check` ignores the keyword (the schema is generated without it)
export const CardVaultResponseSchema = Type.Intersect(
  [
    Type.Intersect([VaultResponseSchema, Type.Any()]),
    Type.Object({ customer: Type.Optional(CardCustomerSchema) }),
  ],
  { ref: 'card_vault_response', description: 'The details about a saved Card payment source.' },
)

export type CardVaultResponse = Static<typeof CardVaultResponseSchema>

export const CardAttributesResponseSchema = Type.Object(
  { vault: Type.Optional(CardVaultResponseSchema) },
  {
    ref: 'card_attributes_response',
    description: 'Additional attributes associated with the use of this card.',
  },
)

export type CardAttributesResponse = Static<typeof CardAttributesResponseSchema>

export const CardFromRequestSchema = Type.Object(
  {
    expiry: Type.Optional(
      Type.Intersect([
        DateYearMonthSchema,
        Type.Any({
          description:
            'The card expiration year and month, in [Internet date format](https://tools.ietf.org/html/rfc3339#section-5.6).',
        }),
      ]),
    ),
    last_digits: Type.Optional(
      Type.String({
        pattern: '^.*[0-9]{2,}.*$',
        minLength: 2,
        maxLength: 4,
        description: 'The last digits of the payment card.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'card_from_request',
    description: 'Representation of card details as received in the request.',
  },
)

export type CardFromRequest = Static<typeof CardFromRequestSchema>

export const BinDetailsSchema = Type.Object(
  {
    bin: Type.Optional(
      Type.String({
        pattern: '^[0-9]+$',
        minLength: 1,
        maxLength: 25,
        description:
          'The Bank Identification Number (BIN) signifies the number that is being used to identify the granular level details (except the PII information) of the card.',
      }),
    ),
    issuing_bank: Type.Optional(
      Type.String({
        pattern: '^[\\S\\s]*$',
        minLength: 1,
        maxLength: 64,
        description: 'The issuer of the card instrument.',
      }),
    ),
    bin_country_code: Type.Optional(
      Type.Intersect([
        CountryCode2Schema,
        Type.Any({
          description:
            'The [two-character ISO-3166-1 country code](/docs/integration/direct/rest/country-codes/) of the bank.',
        }),
      ]),
    ),
    products: Type.Optional(
      Type.Array(
        Type.String({
          pattern: '^[\\S\\s]*$',
          minLength: 1,
          maxLength: 255,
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
    ref: 'bin_details',
    description: 'Bank Identification Number (BIN) details used to fund a payment.',
  },
)

export type BinDetails = Static<typeof BinDetailsSchema>

export const CardResponseSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        pattern: '^[\\S\\s]*$',
        minLength: 2,
        maxLength: 300,
        description: "The card holder's name as it appears on the card.",
      }),
    ),
    last_digits: Type.Optional(
      Type.String({
        pattern: '^.*[0-9]{2,}.*$',
        minLength: 0,
        maxLength: 2147483647,
        description: 'The last digits of the payment card.',
        readOnly: true,
      }),
    ),
    brand: Type.Optional(
      Type.Intersect([
        CardBrandSchema,
        Type.Any({
          description: 'The card brand or network. Typically used in the response.',
          readOnly: true,
        }),
      ]),
    ),
    available_networks: Type.Optional(
      Type.Array(Type.Intersect([CardBrandSchema, Type.Any()]), {
        minItems: 1,
        maxItems: 256,
        description: 'Array of brands or networks associated with the card.',
        readOnly: true,
      }),
    ),
    type: Type.Optional(
      Type.Intersect([CardTypeSchema, Type.Any({ description: 'The payment card type.' })]),
    ),
    authentication_result: Type.Optional(AuthenticationResponseSchema),
    attributes: Type.Optional(CardAttributesResponseSchema),
    from_request: Type.Optional(CardFromRequestSchema),
    expiry: Type.Optional(
      Type.Intersect([
        DateYearMonthSchema,
        Type.Any({
          description:
            'The card expiration year and month, in [Internet date format](https://tools.ietf.org/html/rfc3339#section-5.6).',
        }),
      ]),
    ),
    bin_details: Type.Optional(
      Type.Intersect([
        BinDetailsSchema,
        Type.Any({
          description: 'Bank Identification Number (BIN) details used to fund a payment.',
        }),
      ]),
    ),
    stored_credential: Type.Optional(CardStoredCredentialSchema),
  },
  {
    ref: 'card_response',
    description: 'The payment card to use to fund a payment. Card can be a credit or debit card.',
  },
)

export type CardResponse = Static<typeof CardResponseSchema>

export const Phone3Schema = Type.Object(
  {
    national_number: Type.String({
      pattern: '^[0-9]{1,14}?$',
      minLength: 1,
      maxLength: 14,
      description:
        'The national number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). The combined length of the country calling code (CC) and the national number must not be greater than 15 digits. The national number consists of a national destination code (NDC) and subscriber number (SN).',
    }),
  },
  {
    ref: 'phone-3',
    description:
      'The phone number in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en).',
  },
)

export type Phone3 = Static<typeof Phone3Schema>

// FIXME: JSON Schema `not` is not enforced by this generator; TypeBox v1 has no runtime `Type.Not` and `Value.Check` ignores the keyword (the schema is generated without it)
export const PaypalWalletVaultResponseSchema = Type.Intersect(
  [
    Type.Intersect([VaultResponseSchema, Type.Any()]),
    Type.Object({ customer: Type.Optional(PaypalWalletCustomerSchema) }),
  ],
  {
    ref: 'paypal_wallet_vault_response',
    description: 'The details about a saved PayPal Wallet payment source.',
  },
)

export type PaypalWalletVaultResponse = Static<typeof PaypalWalletVaultResponseSchema>

// FIXME: JSON Schema `not` is not enforced by this generator; TypeBox v1 has no runtime `Type.Not` and `Value.Check` ignores the keyword (the schema is generated without it)
export const CobrandedCardSchema = Type.Object(
  {
    labels: Type.Optional(
      Type.Array(
        Type.String({
          pattern: '^[\\S\\s]*$',
          minLength: 1,
          maxLength: 256,
          description: 'Label for the cobranded card.',
        }),
        { minItems: 1, maxItems: 25, description: 'Array of labels for the cobranded card.' },
      ),
    ),
    payee: Type.Optional(
      Type.Intersect([
        PayeeBaseSchema,
        Type.Any({ description: 'Merchant associated with the purchase.' }),
      ]),
    ),
    amount: Type.Optional(
      Type.Intersect([
        MoneySchema,
        Type.Any({ description: 'Amount that was charged to the cobranded card.' }),
      ]),
    ),
  },
  {
    ref: 'cobranded_card',
    description: 'Details about the merchant cobranded card used for order purchase.',
  },
)

export type CobrandedCard = Static<typeof CobrandedCardSchema>

export const PaypalWalletAttributesResponseSchema = Type.Object(
  {
    vault: Type.Optional(PaypalWalletVaultResponseSchema),
    cobranded_cards: Type.Optional(
      Type.Array(Type.Intersect([CobrandedCardSchema, Type.Any()]), {
        minItems: 0,
        maxItems: 25,
        description:
          'An array of merchant cobranded cards used by buyer to complete an order. This array will be present if a merchant has onboarded their cobranded card with PayPal and provided corresponding label(s).',
      }),
    ),
  },
  {
    ref: 'paypal_wallet_attributes_response',
    description: 'Additional attributes associated with the use of a PayPal Wallet.',
  },
)

export type PaypalWalletAttributesResponse = Static<typeof PaypalWalletAttributesResponseSchema>

// FIXME: JSON Schema `not` is not enforced by this generator; TypeBox v1 has no runtime `Type.Not` and `Value.Check` ignores the keyword (the schema is generated without it)
export const PaypalWalletResponseSchema = Type.Object(
  {
    email_address: Type.Optional(
      Type.Intersect([
        EmailSchema,
        Type.Any({ description: 'The email address of the PayPal account holder.' }),
      ]),
    ),
    account_id: Type.Optional(
      Type.Intersect([
        AccountId2Schema,
        Type.Any({
          description: 'The PayPal-assigned ID for the PayPal account holder.',
          readOnly: true,
        }),
      ]),
    ),
    account_status: Type.Optional(
      Type.Union([Type.Literal('VERIFIED'), Type.Literal('UNVERIFIED')], {
        description:
          'The account status indicates whether the buyer has verified the financial details associated with their PayPal account.',
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.Intersect([
        NameSchema,
        Type.Any({
          description:
            'The name of the PayPal account holder. Supports only the `given_name` and `surname` properties.',
        }),
      ]),
    ),
    phone_type: Type.Optional(PhoneTypeSchema),
    phone_number: Type.Optional(
      Type.Intersect([
        Phone3Schema,
        Type.Any({
          description:
            'The phone number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). Available only when you enable the **Contact Telephone Number** option in the <a href="https://www.paypal.com/cgi-bin/customerprofileweb?cmd=_profile-website-payments">**Profile & Settings**</a> for the merchant\'s PayPal account. Supports only the `national_number` property.',
        }),
      ]),
    ),
    birth_date: Type.Optional(
      Type.Intersect([
        DateNoTimeSchema,
        Type.Any({
          description: 'The birth date of the PayPal account holder in `YYYY-MM-DD` format.',
        }),
      ]),
    ),
    business_name: Type.Optional(
      Type.String({
        pattern: '^.*$',
        minLength: 0,
        maxLength: 300,
        description:
          'The business name of the PayPal account holder (populated for business accounts only)',
      }),
    ),
    tax_info: Type.Optional(
      Type.Intersect([
        TaxInfoSchema,
        Type.Any({
          description:
            "The tax information of the PayPal account holder. Required only for Brazilian PayPal account holder's. Both `tax_id` and `tax_id_type` are required.",
        }),
      ]),
    ),
    address: Type.Optional(
      Type.Intersect([
        AddressPortableSchema,
        Type.Any({
          description:
            'The address of the PayPal account holder. Supports only the `address_line_1`, `address_line_2`, `admin_area_1`, `admin_area_2`, `postal_code`, and `country_code` properties. Also referred to as the billing address of the customer.',
        }),
      ]),
    ),
    attributes: Type.Optional(PaypalWalletAttributesResponseSchema),
    stored_credential: Type.Optional(PaypalWalletStoredCredentialSchema),
    experience_status: Type.Optional(
      Type.Union(
        [
          Type.Literal('NOT_STARTED'),
          Type.Literal('IN_PROGRESS'),
          Type.Literal('CANCELED'),
          Type.Literal('APPROVED'),
        ],
        {
          description:
            "This field indicates the status of PayPal's Checkout experience throughout the order lifecycle. The values reflect the current stage of the checkout process.",
          readOnly: true,
        },
      ),
    ),
  },
  { ref: 'paypal_wallet_response', description: 'The PayPal Wallet response.' },
)

export type PaypalWalletResponse = Static<typeof PaypalWalletResponseSchema>

// FIXME: JSON Schema `not` is not enforced by this generator; TypeBox v1 has no runtime `Type.Not` and `Value.Check` ignores the keyword (the schema is generated without it)
export const ApplePayCardResponseSchema = Type.Intersect(
  [
    Type.Intersect([CardResponseSchema, Type.Any()]),
    Type.Object({
      name: Type.Optional(
        Type.String({
          pattern: '^[\\S\\s]*$',
          minLength: 0,
          maxLength: 300,
          description: "The card holder's name as it appears on the card.",
        }),
      ),
      billing_address: Type.Optional(
        Type.Intersect([
          AddressPortableSchema,
          Type.Any({
            description:
              'The billing address for this card. Supports only the `address_line_1`, `address_line_2`, `admin_area_1`, `admin_area_2`, `postal_code`, and `country_code` properties.',
          }),
        ]),
      ),
      country_code: Type.Optional(
        Type.Intersect([
          CountryCode2Schema,
          Type.Any({ description: 'The country where the card is issued.' }),
        ]),
      ),
    }),
  ],
  {
    ref: 'apple_pay_card_response',
    description: 'The Card from Apple Pay Wallet used to fund the payment.',
  },
)

export type ApplePayCardResponse = Static<typeof ApplePayCardResponseSchema>

export const IbanLastCharsSchema = Type.String({
  ref: 'iban_last_chars',
  pattern: '^.*[a-zA-Z0-9]{4}.*$',
  minLength: 4,
  maxLength: 34,
  description: 'The last characters of the IBAN used to pay.',
})

export type IbanLastChars = Static<typeof IbanLastCharsSchema>

export const BancontactSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        FullNameSchema,
        Type.Any({
          description: 'The name of the account holder associated with this payment method.',
        }),
      ]),
    ),
    country_code: Type.Optional(
      Type.Intersect([
        CountryCode2Schema,
        Type.Any({ description: 'The two-character ISO 3166-1 country code.' }),
      ]),
    ),
    bic: Type.Optional(
      Type.Intersect([BicSchema, Type.Any({ description: 'The bank identification code (BIC).' })]),
    ),
    iban_last_chars: Type.Optional(IbanLastCharsSchema),
    card_last_digits: Type.Optional(
      Type.String({
        pattern: '^[0-9]{4}$',
        minLength: 4,
        maxLength: 4,
        description: 'The last digits of the card used to fund the Bancontact payment.',
      }),
    ),
  },
  { ref: 'bancontact', description: 'Information used to pay Bancontact.' },
)

export type Bancontact = Static<typeof BancontactSchema>

export const BlikOneClickResponseSchema = Type.Object(
  {
    consumer_reference: Type.Optional(
      Type.String({
        pattern: '^[ -~]{3,64}$',
        minLength: 3,
        maxLength: 64,
        description:
          'The merchant generated, unique reference serving as a primary identifier for accounts connected between Blik and a merchant.',
      }),
    ),
  },
  {
    ref: 'blik_one_click_response',
    description: 'Information used to pay using BLIK one-click flow.',
  },
)

export type BlikOneClickResponse = Static<typeof BlikOneClickResponseSchema>

export const BlikSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        FullNameSchema,
        Type.Any({
          description: 'The name of the account holder associated with this payment method.',
        }),
      ]),
    ),
    country_code: Type.Optional(
      Type.Intersect([
        CountryCode2Schema,
        Type.Any({ description: 'The two-character ISO 3166-1 country code.' }),
      ]),
    ),
    email: Type.Optional(
      Type.Intersect([
        EmailAddressSchema,
        Type.Any({
          description:
            'The email address of the account holder associated with this payment method.',
        }),
      ]),
    ),
    one_click: Type.Optional(
      Type.Intersect([
        BlikOneClickResponseSchema,
        Type.Any({ description: 'The one-click integration flow object.' }),
      ]),
    ),
  },
  { ref: 'blik', description: 'Information used to pay using BLIK.' },
)

export type Blik = Static<typeof BlikSchema>

export const EpsSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        FullNameSchema,
        Type.Any({
          description: 'The name of the account holder associated with this payment method.',
        }),
      ]),
    ),
    country_code: Type.Optional(
      Type.Intersect([
        CountryCode2Schema,
        Type.Any({ description: 'The two-character ISO 3166-1 country code.' }),
      ]),
    ),
    bic: Type.Optional(
      Type.Intersect([BicSchema, Type.Any({ description: 'The bank identification code (BIC).' })]),
    ),
  },
  { ref: 'eps', description: 'Information used to pay using eps.' },
)

export type Eps = Static<typeof EpsSchema>

export const GiropaySchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        FullNameSchema,
        Type.Any({
          description: 'The name of the account holder associated with this payment method.',
        }),
      ]),
    ),
    country_code: Type.Optional(
      Type.Intersect([
        CountryCode2Schema,
        Type.Any({ description: 'The two-character ISO 3166-1 country code.' }),
      ]),
    ),
    bic: Type.Optional(
      Type.Intersect([BicSchema, Type.Any({ description: 'The bank identification code (BIC).' })]),
    ),
  },
  { ref: 'giropay', description: 'Information needed to pay using giropay.' },
)

export type Giropay = Static<typeof GiropaySchema>

export const IdealSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        FullNameSchema,
        Type.Any({
          description: 'The name of the account holder associated with this payment method.',
        }),
      ]),
    ),
    country_code: Type.Optional(
      Type.Intersect([
        CountryCode2Schema,
        Type.Any({ description: 'The two-character ISO 3166-1 country code.' }),
      ]),
    ),
    bic: Type.Optional(
      Type.Intersect([BicSchema, Type.Any({ description: 'The bank identification code (BIC).' })]),
    ),
    iban_last_chars: Type.Optional(IbanLastCharsSchema),
  },
  { ref: 'ideal', description: 'Information used to pay using iDEAL.' },
)

export type Ideal = Static<typeof IdealSchema>

export const MybankSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        FullNameSchema,
        Type.Any({
          description: 'The name of the account holder associated with this payment method.',
        }),
      ]),
    ),
    country_code: Type.Optional(
      Type.Intersect([
        CountryCode2Schema,
        Type.Any({ description: 'The two-character ISO 3166-1 country code.' }),
      ]),
    ),
    bic: Type.Optional(
      Type.Intersect([BicSchema, Type.Any({ description: 'The bank identification code (BIC).' })]),
    ),
    iban_last_chars: Type.Optional(IbanLastCharsSchema),
  },
  { ref: 'mybank', description: 'Information used to pay using MyBank.' },
)

export type Mybank = Static<typeof MybankSchema>

export const P24Schema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        FullNameSchema,
        Type.Any({
          description: 'The name of the account holder associated with this payment method.',
        }),
      ]),
    ),
    email: Type.Optional(
      Type.Intersect([
        EmailAddressSchema,
        Type.Any({
          description:
            'The email address of the account holder associated with this payment method.',
        }),
      ]),
    ),
    country_code: Type.Optional(
      Type.Intersect([
        CountryCode2Schema,
        Type.Any({ description: 'The two-character ISO 3166-1 country code.' }),
      ]),
    ),
    payment_descriptor: Type.Optional(
      Type.String({
        pattern: '^[\\S\\s]*$',
        minLength: 1,
        maxLength: 2000,
        description: 'P24 generated payment description.',
      }),
    ),
    method_id: Type.Optional(
      Type.String({
        pattern: '^[\\S\\s]*$',
        minLength: 1,
        maxLength: 300,
        description: 'Numeric identifier of the payment scheme or bank used for the payment.',
      }),
    ),
    method_description: Type.Optional(
      Type.String({
        pattern: '^[\\S\\s]*$',
        minLength: 1,
        maxLength: 2000,
        description: 'Friendly name of the payment scheme or bank used for the payment.',
      }),
    ),
  },
  { ref: 'p24', description: 'Information used to pay using P24(Przelewy24).' },
)

export type P24 = Static<typeof P24Schema>

export const SofortSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        FullNameSchema,
        Type.Any({
          description: 'The name of the account holder associated with this payment method.',
        }),
      ]),
    ),
    country_code: Type.Optional(
      Type.Intersect([
        CountryCode2Schema,
        Type.Any({ description: 'The two-character ISO 3166-1 country code.' }),
      ]),
    ),
    bic: Type.Optional(
      Type.Intersect([BicSchema, Type.Any({ description: 'The bank identification code (BIC).' })]),
    ),
    iban_last_chars: Type.Optional(IbanLastCharsSchema),
  },
  { ref: 'sofort', description: 'Information used to pay using Sofort.' },
)

export type Sofort = Static<typeof SofortSchema>

export const TrustlySchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        FullNameSchema,
        Type.Any({
          description: 'The name of the account holder associated with this payment method.',
        }),
      ]),
    ),
    country_code: Type.Optional(
      Type.Intersect([
        CountryCode2Schema,
        Type.Any({ description: 'The two-character ISO 3166-1 country code.' }),
      ]),
    ),
    email: Type.Optional(
      Type.Intersect([
        EmailAddressSchema,
        Type.Any({
          description:
            'The email address of the account holder associated with this payment method.',
        }),
      ]),
    ),
    bic: Type.Optional(
      Type.Intersect([BicSchema, Type.Any({ description: 'The bank identification code (BIC).' })]),
    ),
    iban_last_chars: Type.Optional(IbanLastCharsSchema),
  },
  { ref: 'trustly', description: 'Information needed to pay using Trustly.' },
)

export type Trustly = Static<typeof TrustlySchema>

export const ApplePayAttributesResponseSchema = Type.Object(
  { vault: Type.Optional(VaultResponseSchema) },
  {
    ref: 'apple_pay_attributes_response',
    description: 'Additional attributes associated with the use of Apple Pay.',
  },
)

export type ApplePayAttributesResponse = Static<typeof ApplePayAttributesResponseSchema>

// FIXME: JSON Schema `not` is not enforced by this generator; TypeBox v1 has no runtime `Type.Not` and `Value.Check` ignores the keyword (the schema is generated without it)
export const ApplePaySchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        pattern: '^.*$',
        minLength: 1,
        maxLength: 250,
        description:
          'ApplePay transaction identifier, this will be the unique identifier for this transaction provided by Apple. The pattern is defined by an external party and supports Unicode.',
      }),
    ),
    token: Type.Optional(
      Type.String({
        pattern: '^.*$',
        minLength: 1,
        maxLength: 10000,
        description:
          'Encrypted ApplePay token, containing card information. This token would be base64encoded. The pattern is defined by an external party and supports Unicode.',
      }),
    ),
    name: Type.Optional(
      Type.Intersect([FullNameSchema, Type.Any({ description: 'Name on the wallet.' })]),
    ),
    email_address: Type.Optional(
      Type.Intersect([
        EmailAddressSchema,
        Type.Any({
          description:
            'The email address of the account holder associated with this payment method.',
        }),
      ]),
    ),
    phone_number: Type.Optional(
      Type.Intersect([
        PhoneSchema,
        Type.Any({
          description:
            'The phone number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). Supports only the `national_number` property.',
        }),
      ]),
    ),
    card: Type.Optional(
      Type.Intersect([
        ApplePayCardResponseSchema,
        Type.Any({ description: 'The payment card information.' }),
      ]),
    ),
    attributes: Type.Optional(
      Type.Intersect([
        ApplePayAttributesResponseSchema,
        Type.Any({ description: 'Additional attributes associated with apple pay.' }),
      ]),
    ),
    stored_credential: Type.Optional(CardStoredCredentialSchema),
  },
  { ref: 'apple_pay', description: 'Information needed to pay using ApplePay.' },
)

export type ApplePay = Static<typeof ApplePaySchema>

// FIXME: JSON Schema `not` is not enforced by this generator; TypeBox v1 has no runtime `Type.Not` and `Value.Check` ignores the keyword (the schema is generated without it)
export const GooglePayCardResponseSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        pattern: '^.{1,300}$',
        minLength: 1,
        maxLength: 300,
        description: "The card holder's name as it appears on the card.",
      }),
    ),
    last_digits: Type.Optional(
      Type.String({
        pattern: '^[0-9]{2,4}$',
        minLength: 2,
        maxLength: 4,
        description: 'The last digits of the payment card.',
        readOnly: true,
      }),
    ),
    type: Type.Optional(
      Type.Intersect([CardTypeSchema, Type.Any({ description: 'The payment card type.' })]),
    ),
    brand: Type.Optional(
      Type.Intersect([
        CardBrandSchema,
        Type.Any({ description: 'The card brand or network. Typically used in the response.' }),
      ]),
    ),
    billing_address: Type.Optional(
      Type.Intersect([
        AddressPortableSchema,
        Type.Any({
          description:
            'The billing address for this card. Supports only the `address_line_1`, `address_line_2`, `admin_area_1`, `admin_area_2`, `postal_code`, and `country_code` properties.',
        }),
      ]),
    ),
    authentication_result: Type.Optional(AuthenticationResponseSchema),
  },
  {
    ref: 'google_pay_card_response',
    description:
      'The payment card to use to fund a Google Pay payment response. Can be a credit or debit card.',
  },
)

export type GooglePayCardResponse = Static<typeof GooglePayCardResponseSchema>

export const GooglePaySchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        FullNameSchema,
        Type.Any({ description: 'Name on the account holder associated with Google Pay.' }),
      ]),
    ),
    email_address: Type.Optional(
      Type.Intersect([
        EmailAddressSchema,
        Type.Any({
          description: 'The email address of the account holder associated with Google Pay.',
        }),
      ]),
    ),
    phone_number: Type.Optional(
      Type.Intersect([
        PhoneWithNationalRequiredAndCountryCodeSchema,
        Type.Any({
          description:
            'The phone number of account holder, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). Supports only the `national_number` property.',
        }),
      ]),
    ),
    card: Type.Optional(
      Type.Intersect([
        GooglePayCardResponseSchema,
        Type.Any({ description: 'The Card from Google Pay Wallet used to fund the payment.' }),
      ]),
    ),
  },
  { ref: 'google_pay', description: 'Google Pay Wallet payment data.' },
)

export type GooglePay = Static<typeof GooglePaySchema>

// FIXME: JSON Schema `not` is not enforced by this generator; TypeBox v1 has no runtime `Type.Not` and `Value.Check` ignores the keyword (the schema is generated without it)
export const VenmoVaultResponseSchema = Type.Intersect(
  [
    Type.Intersect([VaultResponseSchema, Type.Any()]),
    Type.Object({ customer: Type.Optional(VenmoWalletCustomerSchema) }),
  ],
  { ref: 'venmo_vault_response', description: 'The details about a saved venmo payment source.' },
)

export type VenmoVaultResponse = Static<typeof VenmoVaultResponseSchema>

export const VenmoWalletAttributesResponseSchema = Type.Object(
  { vault: Type.Optional(VenmoVaultResponseSchema) },
  {
    ref: 'venmo_wallet_attributes_response',
    description: 'Additional attributes associated with the use of a Venmo Wallet.',
  },
)

export type VenmoWalletAttributesResponse = Static<typeof VenmoWalletAttributesResponseSchema>

// FIXME: JSON Schema `not` is not enforced by this generator; TypeBox v1 has no runtime `Type.Not` and `Value.Check` ignores the keyword (the schema is generated without it)
export const VenmoWalletResponseSchema = Type.Object(
  {
    email_address: Type.Optional(
      Type.Intersect([EmailSchema, Type.Any({ description: 'The email address of the payer.' })]),
    ),
    account_id: Type.Optional(
      Type.Intersect([
        AccountId2Schema,
        Type.Any({
          description: "This is an immutable system-generated id for a user's Venmo account.",
          readOnly: true,
        }),
      ]),
    ),
    user_name: Type.Optional(
      Type.String({
        pattern: '^[-a-zA-Z0-9_]*$',
        minLength: 1,
        maxLength: 50,
        description: 'The Venmo user name chosen by the user, also know as a Venmo handle.',
      }),
    ),
    name: Type.Optional(
      Type.Intersect([
        NameSchema,
        Type.Any({
          description:
            'The name associated with the Venmo account. Supports only the `given_name` and `surname` properties.',
        }),
      ]),
    ),
    phone_number: Type.Optional(
      Type.Intersect([
        Phone3Schema,
        Type.Any({
          description:
            'The phone number associated with the Venmo account, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). Supports only the `national_number` property.',
        }),
      ]),
    ),
    address: Type.Optional(
      Type.Intersect([
        AddressPortableSchema,
        Type.Any({
          description:
            'The address of the payer. Supports only the `address_line_1`, `address_line_2`, `admin_area_1`, `admin_area_2`, `postal_code`, and `country_code` properties. Also referred to as the billing address of the customer.',
        }),
      ]),
    ),
    return_flow: Type.Optional(
      Type.Union([Type.Literal('AUTO'), Type.Literal('MANUAL')], {
        description:
          'Merchant preference on how the buyer can navigate back to merchant website post approving the transaction on the Venmo App.',
        readOnly: true,
        default: 'AUTO',
      }),
    ),
    attributes: Type.Optional(VenmoWalletAttributesResponseSchema),
  },
  { ref: 'venmo_wallet_response', description: 'Venmo wallet response.' },
)

export type VenmoWalletResponse = Static<typeof VenmoWalletResponseSchema>

// FIXME: JSON Schema `not` is not enforced by this generator; TypeBox v1 has no runtime `Type.Not` and `Value.Check` ignores the keyword (the schema is generated without it)
export const CryptoSchema = Type.Object(
  {
    country_code: Type.Optional(
      Type.Intersect([
        CountryCodeSchema,
        Type.Any({ description: 'The two-character ISO 3166-1 purchase country code.' }),
      ]),
    ),
    name: Type.Optional(
      Type.Intersect([
        CryptoAccountHolderNameSchema,
        Type.Any({ description: 'The name of the account holder associated with Crypto wallet.' }),
      ]),
    ),
    experience_context: Type.Optional(
      Type.Intersect([
        ExperienceContextBaseSchema,
        Type.Any({
          description:
            'Customizes the payer experience during the approval process for the payment.',
        }),
      ]),
    ),
  },
  { ref: 'crypto', description: 'Pay With Crypto details response object.' },
)

export type Crypto = Static<typeof CryptoSchema>

export const PaymentSourceResponseSchema = Type.Object(
  {
    card: Type.Optional(CardResponseSchema),
    paypal: Type.Optional(PaypalWalletResponseSchema),
    bancontact: Type.Optional(BancontactSchema),
    blik: Type.Optional(BlikSchema),
    eps: Type.Optional(EpsSchema),
    giropay: Type.Optional(GiropaySchema),
    ideal: Type.Optional(IdealSchema),
    mybank: Type.Optional(MybankSchema),
    p24: Type.Optional(P24Schema),
    sofort: Type.Optional(SofortSchema),
    trustly: Type.Optional(TrustlySchema),
    apple_pay: Type.Optional(ApplePaySchema),
    google_pay: Type.Optional(GooglePaySchema),
    venmo: Type.Optional(VenmoWalletResponseSchema),
    crypto: Type.Optional(CryptoSchema),
  },
  { ref: 'payment_source_response', description: 'The payment source used to fund the payment.' },
)

export type PaymentSourceResponse = Static<typeof PaymentSourceResponseSchema>

export const ItemSchema = Type.Object(
  {
    name: Type.String({
      pattern: '^[\\S\\s]*$',
      minLength: 1,
      maxLength: 127,
      description: 'The item name or title.',
    }),
    unit_amount: Type.Intersect([
      MoneySchema,
      Type.Any({
        description:
          'The item price or rate per unit. If you specify <code>unit_amount</code>, <code>purchase_units[].amount.breakdown.item_total</code> is required. Must equal <code>unit_amount * quantity</code> for all items. <code>unit_amount.value</code> can not be a negative number.',
      }),
    ]),
    tax: Type.Optional(
      Type.Intersect([
        MoneySchema,
        Type.Any({
          description:
            'The item tax for each unit. If <code>tax</code> is specified, <code>purchase_units[].amount.breakdown.tax_total</code> is required. Must equal <code>tax * quantity</code> for all items. <code>tax.value</code> can not be a negative number.',
        }),
      ]),
    ),
    quantity: Type.String({
      pattern: '^[1-9][0-9]{0,9}$',
      minLength: 0,
      maxLength: 10,
      description: 'The item quantity. Must be a whole number.',
    }),
    description: Type.Optional(
      Type.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 2048,
        description: 'The detailed item description.',
      }),
    ),
    sku: Type.Optional(
      Type.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 127,
        description: 'The stock keeping unit (SKU) for the item.',
      }),
    ),
    url: Type.Optional(
      Type.String({
        format: 'uri',
        minLength: 1,
        maxLength: 2048,
        description:
          'The URL to the item being purchased. Visible to buyer and used in buyer experiences.',
      }),
    ),
    category: Type.Optional(
      Type.Union(
        [Type.Literal('DIGITAL_GOODS'), Type.Literal('PHYSICAL_GOODS'), Type.Literal('DONATION')],
        { description: 'The item category type.' },
      ),
    ),
    image_url: Type.Optional(
      Type.String({
        format: 'uri',
        minLength: 1,
        maxLength: 2048,
        description:
          "The URL of the item's image. File type and size restrictions apply. An image that violates these restrictions will not be honored.",
      }),
    ),
    upc: Type.Optional(
      Type.Intersect([
        UniversalProductCodeSchema,
        Type.Any({ description: 'The Universal Product Code of the item.' }),
      ]),
    ),
    billing_plan: Type.Optional(OrderBillingPlanSchema),
  },
  { ref: 'item', description: 'The details for the items to be purchased.' },
)

export type Item = Static<typeof ItemSchema>

export const TrackerStatusSchema = Type.Union(
  [Type.Literal('CANCELLED'), Type.Literal('SHIPPED')],
  { ref: 'tracker_status', description: 'The status of the item shipment.' },
)

export type TrackerStatus = Static<typeof TrackerStatusSchema>

export const TrackerItemSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        pattern: '^[\\S\\s]*$',
        minLength: 1,
        maxLength: 127,
        description: 'The item name or title.',
      }),
    ),
    quantity: Type.Optional(
      Type.String({
        pattern: '^[1-9][0-9]{0,9}$',
        minLength: 1,
        maxLength: 10,
        description: 'The item quantity. Must be a whole number.',
      }),
    ),
    sku: Type.Optional(
      Type.String({
        pattern: '^[\\S\\s]*$',
        minLength: 1,
        maxLength: 127,
        description:
          'The stock keeping unit (SKU) for the item. This can contain unicode characters.',
      }),
    ),
    url: Type.Optional(
      Type.String({
        format: 'uri',
        minLength: 1,
        maxLength: 2048,
        description:
          'The URL to the item being purchased. Visible to buyer and used in buyer experiences.',
      }),
    ),
    image_url: Type.Optional(
      Type.String({
        format: 'uri',
        minLength: 1,
        maxLength: 2048,
        description:
          "The URL of the item's image. File type and size restrictions apply. An image that violates these restrictions will not be honored.",
      }),
    ),
    upc: Type.Optional(
      Type.Intersect([
        UniversalProductCodeSchema,
        Type.Any({ description: 'The Universal Product Code of the item.' }),
      ]),
    ),
  },
  { ref: 'tracker_item', description: 'The details of the items in the shipment.' },
)

export type TrackerItem = Static<typeof TrackerItemSchema>

// FIXME: JSON Schema `not` is not enforced by this generator; TypeBox v1 has no runtime `Type.Not` and `Value.Check` ignores the keyword (the schema is generated without it)
export const LinkSchema2Schema = Type.Object(
  {
    additionalItems: Type.Optional(Type.Object({}, { description: 'Any additional items.' })),
    dependencies: Type.Optional(Type.Object({}, { description: 'Any Dependencies.' })),
    items: Type.Optional(Type.Object({}, { description: 'An item.' })),
    definitions: Type.Optional(Type.Object({}, { description: 'Definitions.' })),
    patternProperties: Type.Optional(Type.Object({}, { description: 'The pattern properties.' })),
    properties: Type.Optional(Type.Object({}, { description: 'Properties.' })),
    allOf: Type.Optional(
      Type.Array(
        Type.Object({}, { description: 'A sub-schema against which the data must validate.' }),
        {
          minItems: 0,
          maxItems: 32767,
          description: 'An array of sub-schemas. The data must validate against all sub-schemas.',
        },
      ),
    ),
    anyOf: Type.Optional(
      Type.Array(
        Type.Object({}, { description: 'A sub-schema against which the data must validate.' }),
        {
          minItems: 0,
          maxItems: 32767,
          description:
            'An array of sub-schemas. The data must validate against one or more sub-schemas.',
        },
      ),
    ),
    oneOf: Type.Optional(
      Type.Array(
        Type.Object({}, { description: 'A sub-schema against which the data must validate.' }),
        {
          minItems: 0,
          maxItems: 32767,
          description: 'An array of sub-schemas. The data must validate against one sub-schema.',
        },
      ),
    ),
    not: Type.Optional(Type.Object({}, { description: 'Not.' })),
    links: Type.Optional(
      Type.Array(Type.Object({}, { description: 'A link.', readOnly: true }), {
        minItems: 0,
        maxItems: 32767,
        description: 'An array of links.',
        readOnly: true,
      }),
    ),
    fragmentResolution: Type.Optional(
      Type.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 2147483647,
        description: 'The fragment resolution.',
      }),
    ),
    media: Type.Optional(
      Type.Object(
        {
          type: Type.Optional(
            Type.String({
              pattern: '^[\\S\\s]*$',
              minLength: 0,
              maxLength: 2147483647,
              description:
                'The media type. See [Multipurpose Internet Mail Extensions (MIME) Part Two: Media Types](https://tools.ietf.org/html/rfc2046).',
            }),
          ),
          binaryEncoding: Type.Optional(
            Type.String({
              pattern: '^[\\S\\s]*$',
              minLength: 0,
              maxLength: 2147483647,
              description:
                'The content-encoding scheme. See [Multipurpose Internet Mail Extensions (MIME) Part One: Format of Internet Message Bodies](https://tools.ietf.org/html/rfc2045).',
            }),
          ),
        },
        { description: 'The media type and context-encoding scheme.' },
      ),
    ),
    pathStart: Type.Optional(
      Type.String({
        format: 'uri',
        minLength: 0,
        maxLength: 2147483647,
        description: "To apply this schema to the instances' URIs, start the URIs with this value.",
      }),
    ),
  },
  { ref: 'link_schema-2', description: 'The request data or link target.' },
)

export type LinkSchema2 = Static<typeof LinkSchema2Schema>

export const LinkDescription2Schema = Type.Object(
  {
    href: Type.String({
      pattern: '^[\\S\\s]*$',
      minLength: 0,
      maxLength: 2147483647,
      description:
        'The complete target URL. To make the related call, combine the method with this [URI Template-formatted](https://tools.ietf.org/html/rfc6570) link. For pre-processing, include the `$`, `(`, and `)` characters. The `href` is the key HATEOAS component that links a completed call with a subsequent call.',
    }),
    rel: Type.String({
      pattern: '^[\\S\\s]*$',
      minLength: 0,
      maxLength: 2147483647,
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
    title: Type.Optional(
      Type.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 2147483647,
        description: 'The link title.',
      }),
    ),
    mediaType: Type.Optional(
      Type.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 2147483647,
        description:
          'The media type, as defined by [RFC 2046](https://www.ietf.org/rfc/rfc2046.txt). Describes the link target.',
      }),
    ),
    encType: Type.Optional(
      Type.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 2147483647,
        description: 'The media type in which to submit the request data.',
        default: 'application/json',
      }),
    ),
    schema: Type.Optional(
      Type.Intersect([
        LinkSchema2Schema,
        Type.Any({ description: 'The schema that describes the request data.' }),
      ]),
    ),
    targetSchema: Type.Optional(
      Type.Intersect([
        LinkSchema2Schema,
        Type.Any({ description: 'The schema that describes the link target.' }),
      ]),
    ),
  },
  {
    ref: 'link_description-2',
    description:
      'The request-related [HATEOAS link](/api/rest/responses/#hateoas-links) information.',
  },
)

export type LinkDescription2 = Static<typeof LinkDescription2Schema>

export const TrackerSchema = Type.Intersect(
  [
    Type.Object({
      id: Type.Optional(
        Type.String({
          pattern: '^[\\S\\s]*$',
          minLength: 0,
          maxLength: 2147483647,
          description: 'The tracker id.',
          readOnly: true,
        }),
      ),
      status: Type.Optional(TrackerStatusSchema),
      items: Type.Optional(
        Type.Array(
          Type.Intersect([TrackerItemSchema, Type.Any({ description: 'Items in a shipment.' })]),
          {
            minItems: 0,
            maxItems: 32767,
            description: 'An array of details of items in the shipment.',
          },
        ),
      ),
      links: Type.Optional(
        Type.Array(
          Type.Intersect([
            LinkDescription2Schema,
            Type.Any({
              description: 'A request-related [HATEOAS link](/api/rest/responses/#hateoas-links).',
            }),
          ]),
          {
            minItems: 0,
            maxItems: 32767,
            description: 'An array of request-related HATEOAS links.',
            readOnly: true,
          },
        ),
      ),
    }),
    ActivityTimestampsSchema,
  ],
  { ref: 'tracker', description: 'The tracking response on creation of tracker.' },
)

export type Tracker = Static<typeof TrackerSchema>

export const ShippingWithTrackingDetailsSchema = Type.Intersect(
  [
    ShippingDetailSchema,
    Type.Object({
      phone_number: Type.Optional(
        Type.Intersect([
          PhoneWithNationalRequiredAndCountryCodeSchema,
          Type.Any({
            description:
              'The phone number of the recipient of the shipped items, which may belong to either the payer, or an alternate contact, for delivery.',
          }),
        ]),
      ),
      trackers: Type.Optional(
        Type.Array(TrackerSchema, {
          minItems: 0,
          maxItems: 32767,
          description: 'An array of trackers for a transaction.',
        }),
      ),
    }),
  ],
  { ref: 'shipping_with_tracking_details', description: 'The order shipping details.' },
)

export type ShippingWithTrackingDetails = Static<typeof ShippingWithTrackingDetailsSchema>

export const AuthorizationStatusDetailsSchema = Type.Object(
  {
    reason: Type.Optional(
      Type.Union([Type.Literal('PENDING_REVIEW'), Type.Literal('DECLINED_BY_RISK_FRAUD_FILTERS')], {
        description: 'The reason why the authorized status is `PENDING`.',
      }),
    ),
  },
  {
    ref: 'authorization_status_details',
    description: 'The details of the authorized payment status.',
  },
)

export type AuthorizationStatusDetails = Static<typeof AuthorizationStatusDetailsSchema>

export const AuthorizationStatusSchema = Type.Object(
  {
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('CREATED'),
          Type.Literal('CAPTURED'),
          Type.Literal('DENIED'),
          Type.Literal('PARTIALLY_CAPTURED'),
          Type.Literal('VOIDED'),
          Type.Literal('PENDING'),
        ],
        { description: 'The status for the authorized payment.', readOnly: true },
      ),
    ),
    status_details: Type.Optional(
      Type.Intersect([
        AuthorizationStatusDetailsSchema,
        Type.Any({
          description: 'The details of the authorized order pending status.',
          readOnly: true,
        }),
      ]),
    ),
  },
  {
    ref: 'authorization_status',
    description: 'The status fields and status details for an authorized payment.',
  },
)

export type AuthorizationStatus = Static<typeof AuthorizationStatusSchema>

export const SellerProtectionSchema = Type.Object(
  {
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('ELIGIBLE'),
          Type.Literal('PARTIALLY_ELIGIBLE'),
          Type.Literal('NOT_ELIGIBLE'),
        ],
        {
          description:
            'Indicates whether the transaction is eligible for seller protection. For information, see [PayPal Seller Protection for Merchants](https://www.paypal.com/us/webapps/mpp/security/seller-protection).',
          readOnly: true,
        },
      ),
    ),
    dispute_categories: Type.Optional(
      Type.Array(
        Type.Union([Type.Literal('ITEM_NOT_RECEIVED'), Type.Literal('UNAUTHORIZED_TRANSACTION')], {
          description: 'The condition that is covered for the transaction.',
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
    ref: 'seller_protection',
    description:
      'The level of protection offered as defined by [PayPal Seller Protection for Merchants](https://www.paypal.com/us/webapps/mpp/security/seller-protection).',
  },
)

export type SellerProtection = Static<typeof SellerProtectionSchema>

export const AuthorizationSchema = Type.Intersect(
  [
    AuthorizationStatusSchema,
    Type.Object({
      id: Type.Optional(
        Type.String({
          pattern: '^[\\S\\s]*$',
          minLength: 0,
          maxLength: 2147483647,
          description: 'The PayPal-generated ID for the authorized payment.',
          readOnly: true,
        }),
      ),
      amount: Type.Optional(
        Type.Intersect([
          AmountWithBreakdownSchema,
          Type.Any({ description: 'The amount for this authorized payment.', readOnly: true }),
        ]),
      ),
      invoice_id: Type.Optional(
        Type.String({
          pattern: '^[\\S\\s]*$',
          minLength: 0,
          maxLength: 2147483647,
          description:
            "The API caller-provided external invoice number for this order. Appears in both the payer's transaction history and the emails that the payer receives.",
          readOnly: true,
        }),
      ),
      custom_id: Type.Optional(
        Type.String({
          pattern: '^[\\S\\s]*$',
          minLength: 0,
          maxLength: 255,
          description:
            'The API caller-provided external ID. Used to reconcile API caller-initiated transactions with PayPal transactions. Appears in transaction and settlement reports.',
        }),
      ),
      network_transaction_reference: Type.Optional(NetworkTransactionSchema),
      seller_protection: Type.Optional(
        Type.Intersect([SellerProtectionSchema, Type.Any({ readOnly: true })]),
      ),
      expiration_time: Type.Optional(
        Type.Intersect([
          DateTimeSchema,
          Type.Any({
            description:
              'The date and time when the authorized payment expires, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
            readOnly: true,
          }),
        ]),
      ),
      links: Type.Optional(
        Type.Array(Type.Intersect([LinkDescription2Schema, Type.Any()]), {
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
  { ref: 'authorization', description: 'The authorized payment transaction.' },
)

export type Authorization = Static<typeof AuthorizationSchema>

export const ProcessorResponseSchema = Type.Object(
  {
    avs_code: Type.Optional(
      Type.Union(
        [
          Type.Literal('A'),
          Type.Literal('B'),
          Type.Literal('C'),
          Type.Literal('D'),
          Type.Literal('E'),
          Type.Literal('F'),
          Type.Literal('G'),
          Type.Literal('I'),
          Type.Literal('M'),
          Type.Literal('N'),
          Type.Literal('P'),
          Type.Literal('R'),
          Type.Literal('S'),
          Type.Literal('U'),
          Type.Literal('W'),
          Type.Literal('X'),
          Type.Literal('Y'),
          Type.Literal('Z'),
          Type.Literal('Null'),
          Type.Literal('0'),
          Type.Literal('1'),
          Type.Literal('2'),
          Type.Literal('3'),
          Type.Literal('4'),
        ],
        {
          description:
            'The address verification code for Visa, Discover, Mastercard, or American Express transactions.',
          readOnly: true,
        },
      ),
    ),
    cvv_code: Type.Optional(
      Type.Union(
        [
          Type.Literal('E'),
          Type.Literal('I'),
          Type.Literal('M'),
          Type.Literal('N'),
          Type.Literal('P'),
          Type.Literal('S'),
          Type.Literal('U'),
          Type.Literal('X'),
          Type.Literal('All others'),
          Type.Literal('0'),
          Type.Literal('1'),
          Type.Literal('2'),
          Type.Literal('3'),
          Type.Literal('4'),
        ],
        {
          description:
            'The card verification value code for for Visa, Discover, Mastercard, or American Express.',
          readOnly: true,
        },
      ),
    ),
    response_code: Type.Optional(
      Type.Union(
        [
          Type.Literal('0000'),
          Type.Literal('00N7'),
          Type.Literal('0100'),
          Type.Literal('0390'),
          Type.Literal('0500'),
          Type.Literal('0580'),
          Type.Literal('0800'),
          Type.Literal('0880'),
          Type.Literal('0890'),
          Type.Literal('0960'),
          Type.Literal('0R00'),
          Type.Literal('1000'),
          Type.Literal('10BR'),
          Type.Literal('1300'),
          Type.Literal('1310'),
          Type.Literal('1312'),
          Type.Literal('1317'),
          Type.Literal('1320'),
          Type.Literal('1330'),
          Type.Literal('1335'),
          Type.Literal('1340'),
          Type.Literal('1350'),
          Type.Literal('1352'),
          Type.Literal('1360'),
          Type.Literal('1370'),
          Type.Literal('1380'),
          Type.Literal('1382'),
          Type.Literal('1384'),
          Type.Literal('1390'),
          Type.Literal('1393'),
          Type.Literal('5100'),
          Type.Literal('5110'),
          Type.Literal('5120'),
          Type.Literal('5130'),
          Type.Literal('5135'),
          Type.Literal('5140'),
          Type.Literal('5150'),
          Type.Literal('5160'),
          Type.Literal('5170'),
          Type.Literal('5180'),
          Type.Literal('5190'),
          Type.Literal('5200'),
          Type.Literal('5210'),
          Type.Literal('5400'),
          Type.Literal('5500'),
          Type.Literal('5650'),
          Type.Literal('5700'),
          Type.Literal('5710'),
          Type.Literal('5800'),
          Type.Literal('5900'),
          Type.Literal('5910'),
          Type.Literal('5920'),
          Type.Literal('5930'),
          Type.Literal('5950'),
          Type.Literal('6300'),
          Type.Literal('7600'),
          Type.Literal('7700'),
          Type.Literal('7710'),
          Type.Literal('7800'),
          Type.Literal('7900'),
          Type.Literal('8000'),
          Type.Literal('8010'),
          Type.Literal('8020'),
          Type.Literal('8030'),
          Type.Literal('8100'),
          Type.Literal('8110'),
          Type.Literal('8220'),
          Type.Literal('9100'),
          Type.Literal('9500'),
          Type.Literal('9510'),
          Type.Literal('9520'),
          Type.Literal('9530'),
          Type.Literal('9540'),
          Type.Literal('9600'),
          Type.Literal('PCNR'),
          Type.Literal('PCVV'),
          Type.Literal('PP06'),
          Type.Literal('PPRN'),
          Type.Literal('PPAD'),
          Type.Literal('PPAB'),
          Type.Literal('PPAE'),
          Type.Literal('PPAG'),
          Type.Literal('PPAI'),
          Type.Literal('PPAR'),
          Type.Literal('PPAU'),
          Type.Literal('PPAV'),
          Type.Literal('PPAX'),
          Type.Literal('PPBG'),
          Type.Literal('PPC2'),
          Type.Literal('PPCE'),
          Type.Literal('PPCO'),
          Type.Literal('PPCR'),
          Type.Literal('PPCT'),
          Type.Literal('PPCU'),
          Type.Literal('PPD3'),
          Type.Literal('PPDC'),
          Type.Literal('PPDI'),
          Type.Literal('PPDV'),
          Type.Literal('PPDT'),
          Type.Literal('PPEF'),
          Type.Literal('PPEL'),
          Type.Literal('PPER'),
          Type.Literal('PPEX'),
          Type.Literal('PPFE'),
          Type.Literal('PPFI'),
          Type.Literal('PPFR'),
          Type.Literal('PPFV'),
          Type.Literal('PPGR'),
          Type.Literal('PPH1'),
          Type.Literal('PPIF'),
          Type.Literal('PPII'),
          Type.Literal('PPIM'),
          Type.Literal('PPIT'),
          Type.Literal('PPLR'),
          Type.Literal('PPLS'),
          Type.Literal('PPMB'),
          Type.Literal('PPMC'),
          Type.Literal('PPMD'),
          Type.Literal('PPNC'),
          Type.Literal('PPNL'),
          Type.Literal('PPNM'),
          Type.Literal('PPNT'),
          Type.Literal('PPPH'),
          Type.Literal('PPPI'),
          Type.Literal('PPPM'),
          Type.Literal('PPQC'),
          Type.Literal('PPRE'),
          Type.Literal('PPRF'),
          Type.Literal('PPRR'),
          Type.Literal('PPS0'),
          Type.Literal('PPS1'),
          Type.Literal('PPS2'),
          Type.Literal('PPS3'),
          Type.Literal('PPS4'),
          Type.Literal('PPS5'),
          Type.Literal('PPS6'),
          Type.Literal('PPSC'),
          Type.Literal('PPSD'),
          Type.Literal('PPSE'),
          Type.Literal('PPTE'),
          Type.Literal('PPTF'),
          Type.Literal('PPTI'),
          Type.Literal('PPTR'),
          Type.Literal('PPTT'),
          Type.Literal('PPTV'),
          Type.Literal('PPUA'),
          Type.Literal('PPUC'),
          Type.Literal('PPUE'),
          Type.Literal('PPUI'),
          Type.Literal('PPUP'),
          Type.Literal('PPUR'),
          Type.Literal('PPVC'),
          Type.Literal('PPVE'),
          Type.Literal('PPVT'),
        ],
        {
          description: 'Processor response code for the non-PayPal payment processor errors.',
          readOnly: true,
        },
      ),
    ),
    payment_advice_code: Type.Optional(
      Type.Union(
        [
          Type.Literal('01'),
          Type.Literal('02'),
          Type.Literal('03'),
          Type.Literal('04'),
          Type.Literal('21'),
          Type.Literal('22'),
          Type.Literal('24'),
          Type.Literal('25'),
          Type.Literal('26'),
          Type.Literal('27'),
          Type.Literal('28'),
          Type.Literal('29'),
          Type.Literal('30'),
          Type.Literal('40'),
          Type.Literal('43'),
        ],
        {
          description:
            'The declined payment transactions might have payment advice codes. The card networks, like Visa and Mastercard, return payment advice codes.',
          readOnly: true,
        },
      ),
    ),
  },
  {
    ref: 'processor_response',
    description:
      'The processor response information for payment requests, such as direct credit card transactions.',
  },
)

export type ProcessorResponse = Static<typeof ProcessorResponseSchema>

export const AuthorizationWithAdditionalDataSchema = Type.Intersect(
  [
    AuthorizationSchema,
    Type.Object({
      processor_response: Type.Optional(
        Type.Intersect([
          ProcessorResponseSchema,
          Type.Any({
            description: 'The processor response for card transactions.',
            readOnly: true,
          }),
        ]),
      ),
    }),
  ],
  {
    ref: 'authorization_with_additional_data',
    description:
      'The authorization with additional payment details, such as risk assessment and processor response. These details are populated only for certain payment methods.',
  },
)

export type AuthorizationWithAdditionalData = Static<typeof AuthorizationWithAdditionalDataSchema>

export const CaptureStatusDetailsSchema = Type.Object(
  {
    reason: Type.Optional(
      Type.Union(
        [
          Type.Literal('BUYER_COMPLAINT'),
          Type.Literal('CHARGEBACK'),
          Type.Literal('ECHECK'),
          Type.Literal('INTERNATIONAL_WITHDRAWAL'),
          Type.Literal('OTHER'),
          Type.Literal('PENDING_REVIEW'),
          Type.Literal('RECEIVING_PREFERENCE_MANDATES_MANUAL_ACTION'),
          Type.Literal('REFUNDED'),
          Type.Literal('TRANSACTION_APPROVED_AWAITING_FUNDING'),
          Type.Literal('UNILATERAL'),
          Type.Literal('VERIFICATION_REQUIRED'),
          Type.Literal('DECLINED_BY_RISK_FRAUD_FILTERS'),
        ],
        { description: 'The reason why the captured payment status is `PENDING` or `DENIED`.' },
      ),
    ),
  },
  { ref: 'capture_status_details', description: 'The details of the captured payment status.' },
)

export type CaptureStatusDetails = Static<typeof CaptureStatusDetailsSchema>

export const CaptureStatusSchema = Type.Object(
  {
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('COMPLETED'),
          Type.Literal('DECLINED'),
          Type.Literal('PARTIALLY_REFUNDED'),
          Type.Literal('PENDING'),
          Type.Literal('REFUNDED'),
          Type.Literal('FAILED'),
        ],
        { description: 'The status of the captured payment.', readOnly: true },
      ),
    ),
    status_details: Type.Optional(
      Type.Intersect([
        CaptureStatusDetailsSchema,
        Type.Any({ description: 'The details of the captured payment status.', readOnly: true }),
      ]),
    ),
  },
  { ref: 'capture_status', description: 'The status and status details of a captured payment.' },
)

export type CaptureStatus = Static<typeof CaptureStatusSchema>

export const ExchangeRateSchema = Type.Object(
  {
    source_currency: Type.Optional(
      Type.Intersect([
        CurrencyCodeSchema,
        Type.Any({ description: 'The source currency from which to convert an amount.' }),
      ]),
    ),
    target_currency: Type.Optional(
      Type.Intersect([
        CurrencyCodeSchema,
        Type.Any({ description: 'The target currency to which to convert an amount.' }),
      ]),
    ),
    value: Type.Optional(
      Type.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 2147483647,
        description:
          'The target currency amount. Equivalent to one unit of the source currency. Formatted as integer or decimal value with one to 15 digits to the right of the decimal point.',
      }),
    ),
  },
  {
    ref: 'exchange_rate',
    description:
      'The exchange rate that determines the amount to convert from one currency to another currency.',
    readOnly: true,
  },
)

export type ExchangeRate = Static<typeof ExchangeRateSchema>

export const SellerReceivableBreakdownSchema = Type.Object(
  {
    gross_amount: Type.Intersect([
      MoneySchema,
      Type.Any({
        description: 'The amount for this captured payment in the currency of the transaction.',
      }),
    ]),
    paypal_fee: Type.Optional(
      Type.Intersect([
        MoneySchema,
        Type.Any({
          description:
            'The applicable fee for this captured payment in the currency of the transaction.',
        }),
      ]),
    ),
    paypal_fee_in_receivable_currency: Type.Optional(
      Type.Intersect([
        MoneySchema,
        Type.Any({
          description:
            "The applicable fee for this captured payment in the receivable currency. Returned only in cases the fee is charged in the receivable currency. Example 'CNY'.",
        }),
      ]),
    ),
    net_amount: Type.Optional(
      Type.Intersect([
        MoneySchema,
        Type.Any({
          description:
            'The net amount that the payee receives for this captured payment in their PayPal account. The net amount is computed as <code>gross_amount</code> minus the <code>paypal_fee</code> minus the <code>platform_fees</code>.',
        }),
      ]),
    ),
    receivable_amount: Type.Optional(
      Type.Intersect([
        MoneySchema,
        Type.Any({
          description:
            "The net amount that is credited to the payee's PayPal account. Returned only when the currency of the captured payment is different from the currency of the PayPal account where the payee wants to credit the funds. The amount is computed as <code>net_amount</code> times <code>exchange_rate</code>.",
        }),
      ]),
    ),
    exchange_rate: Type.Optional(
      Type.Intersect([
        ExchangeRateSchema,
        Type.Any({
          description:
            "The exchange rate that determines the amount that is credited to the payee's PayPal account. Returned when the currency of the captured payment is different from the currency of the PayPal account where the payee wants to credit the funds.",
        }),
      ]),
    ),
    platform_fees: Type.Optional(
      Type.Array(Type.Intersect([PlatformFeeSchema, Type.Any()]), {
        minItems: 0,
        maxItems: 1,
        description:
          'An array of platform or partner fees, commissions, or brokerage fees that associated with the captured payment.',
      }),
    ),
  },
  {
    ref: 'seller_receivable_breakdown',
    description:
      'The detailed breakdown of the capture activity. This is not available for transactions that are in pending state.',
  },
)

export type SellerReceivableBreakdown = Static<typeof SellerReceivableBreakdownSchema>

export const CaptureSchema = Type.Intersect(
  [
    CaptureStatusSchema,
    Type.Object({
      id: Type.Optional(
        Type.String({
          pattern: '^[\\S\\s]*$',
          minLength: 0,
          maxLength: 2147483647,
          description: 'The PayPal-generated ID for the captured payment.',
          readOnly: true,
        }),
      ),
      amount: Type.Optional(
        Type.Intersect([
          AmountWithBreakdownSchema,
          Type.Any({ description: 'The amount for this captured payment.', readOnly: true }),
        ]),
      ),
      invoice_id: Type.Optional(
        Type.String({
          pattern: '^[\\S\\s]*$',
          minLength: 0,
          maxLength: 2147483647,
          description:
            "The API caller-provided external invoice number for this order. Appears in both the payer's transaction history and the emails that the payer receives.",
          readOnly: true,
        }),
      ),
      custom_id: Type.Optional(
        Type.String({
          pattern: '^[\\S\\s]*$',
          minLength: 0,
          maxLength: 255,
          description:
            'The API caller-provided external ID. Used to reconcile API caller-initiated transactions with PayPal transactions. Appears in transaction and settlement reports.',
        }),
      ),
      network_transaction_reference: Type.Optional(NetworkTransactionSchema),
      seller_protection: Type.Optional(
        Type.Intersect([SellerProtectionSchema, Type.Any({ readOnly: true })]),
      ),
      final_capture: Type.Optional(
        Type.Boolean({
          description:
            'Indicates whether you can make additional captures against the authorized payment. Set to `true` if you do not intend to capture additional payments against the authorization. Set to `false` if you intend to capture additional payments against the authorization.',
          readOnly: true,
          default: false,
        }),
      ),
      seller_receivable_breakdown: Type.Optional(
        Type.Intersect([SellerReceivableBreakdownSchema, Type.Any({ readOnly: true })]),
      ),
      disbursement_mode: Type.Optional(DisbursementModeSchema),
      links: Type.Optional(
        Type.Array(Type.Intersect([LinkDescription2Schema, Type.Any()]), {
          minItems: 0,
          maxItems: 32767,
          description:
            'An array of related [HATEOAS links](/docs/api/reference/api-responses/#hateoas-links).',
          readOnly: true,
        }),
      ),
      processor_response: Type.Optional(
        Type.Intersect([
          ProcessorResponseSchema,
          Type.Any({
            description:
              'An object that provides additional processor information for a direct credit card transaction.',
          }),
        ]),
      ),
    }),
    ActivityTimestampsSchema,
  ],
  { ref: 'capture', description: 'A captured payment.' },
)

export type Capture = Static<typeof CaptureSchema>

export const RefundStatusDetailsSchema = Type.Object(
  {
    reason: Type.Optional(
      Type.Literal('ECHECK', {
        description: 'The reason why the refund has the `PENDING` or `FAILED` status.',
      }),
    ),
  },
  { ref: 'refund_status_details', description: 'The details of the refund status.' },
)

export type RefundStatusDetails = Static<typeof RefundStatusDetailsSchema>

export const RefundStatusSchema = Type.Object(
  {
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('CANCELLED'),
          Type.Literal('FAILED'),
          Type.Literal('PENDING'),
          Type.Literal('COMPLETED'),
        ],
        { description: 'The status of the refund.', readOnly: true },
      ),
    ),
    status_details: Type.Optional(
      Type.Intersect([
        RefundStatusDetailsSchema,
        Type.Any({ description: 'The details of the refund status.', readOnly: true }),
      ]),
    ),
  },
  { ref: 'refund_status', description: 'The refund status with details.' },
)

export type RefundStatus = Static<typeof RefundStatusSchema>

export const NetAmountBreakdownItemSchema = Type.Object(
  {
    payable_amount: Type.Optional(
      Type.Intersect([
        MoneySchema,
        Type.Any({
          description: "The net amount debited from the merchant's PayPal account.",
          readOnly: true,
        }),
      ]),
    ),
    converted_amount: Type.Optional(
      Type.Intersect([
        MoneySchema,
        Type.Any({ description: 'The converted payable amount.', readOnly: true }),
      ]),
    ),
    exchange_rate: Type.Optional(
      Type.Intersect([
        ExchangeRateSchema,
        Type.Any({
          description:
            "The exchange rate that determines the amount that was debited from the merchant's PayPal account.",
          readOnly: true,
        }),
      ]),
    ),
  },
  {
    ref: 'net_amount_breakdown_item',
    description:
      'The net amount. Returned when the currency of the refund is different from the currency of the PayPal account where the merchant holds their funds.',
  },
)

export type NetAmountBreakdownItem = Static<typeof NetAmountBreakdownItemSchema>

export const RefundSchema = Type.Intersect(
  [
    RefundStatusSchema,
    Type.Object(
      {
        id: Type.Optional(
          Type.String({
            pattern: '^[\\S\\s]*$',
            minLength: 0,
            maxLength: 2147483647,
            description: 'The PayPal-generated ID for the refund.',
            readOnly: true,
          }),
        ),
        amount: Type.Optional(
          Type.Intersect([
            MoneySchema,
            Type.Any({
              description: 'The amount that the payee refunded to the payer.',
              readOnly: true,
            }),
          ]),
        ),
        invoice_id: Type.Optional(
          Type.String({
            pattern: '^[\\S\\s]*$',
            minLength: 0,
            maxLength: 2147483647,
            description:
              "The API caller-provided external invoice number for this order. Appears in both the payer's transaction history and the emails that the payer receives.",
            readOnly: true,
          }),
        ),
        custom_id: Type.Optional(
          Type.String({
            pattern: '^[A-Za-z0-9-_.,]*$',
            minLength: 1,
            maxLength: 255,
            description:
              'The API caller-provided external ID. Used to reconcile API caller-initiated transactions with PayPal transactions. Appears in transaction and settlement reports.',
          }),
        ),
        acquirer_reference_number: Type.Optional(
          Type.String({
            pattern: '^[a-zA-Z0-9]+$',
            minLength: 1,
            maxLength: 36,
            description:
              'Reference ID issued for the card transaction. This ID can be used to track the transaction across processors, card brands and issuing banks.',
          }),
        ),
        note_to_payer: Type.Optional(
          Type.String({
            pattern: '^[\\S\\s]*$',
            minLength: 0,
            maxLength: 2147483647,
            description:
              "The reason for the refund. Appears in both the payer's transaction history and the emails that the payer receives.",
            readOnly: true,
          }),
        ),
        seller_payable_breakdown: Type.Optional(
          Type.Object(
            {
              gross_amount: Type.Optional(
                Type.Intersect([
                  MoneySchema,
                  Type.Any({
                    description: 'The amount that the payee refunded to the payer.',
                    readOnly: true,
                  }),
                ]),
              ),
              paypal_fee: Type.Optional(
                Type.Intersect([
                  MoneySchema,
                  Type.Any({
                    description:
                      'The PayPal fee that was refunded to the payer in the currency of the transaction. This fee might not match the PayPal fee that the payee paid when the payment was captured.',
                    readOnly: true,
                  }),
                ]),
              ),
              paypal_fee_in_receivable_currency: Type.Optional(
                Type.Intersect([
                  MoneySchema,
                  Type.Any({
                    description:
                      "The PayPal fee that was refunded to the payer in the receivable currency. Returned only in cases when the receivable currency is different from transaction currency. Example 'CNY'.",
                    readOnly: true,
                  }),
                ]),
              ),
              net_amount: Type.Optional(
                Type.Intersect([
                  MoneySchema,
                  Type.Any({
                    description:
                      "The net amount that the payee's account is debited in the transaction currency. The net amount is calculated as <code>gross_amount</code> minus <code>paypal_fee</code> minus <code>platform_fees</code>.",
                    readOnly: true,
                  }),
                ]),
              ),
              net_amount_in_receivable_currency: Type.Optional(
                Type.Intersect([
                  MoneySchema,
                  Type.Any({
                    description:
                      "The net amount that the payee's account is debited in the receivable currency. Returned only in cases when the receivable currency is different from transaction currency. Example 'CNY'.",
                    readOnly: true,
                  }),
                ]),
              ),
              platform_fees: Type.Optional(
                Type.Array(Type.Intersect([PlatformFeeSchema, Type.Any()]), {
                  minItems: 0,
                  maxItems: 1,
                  description:
                    'An array of platform or partner fees, commissions, or brokerage fees for the refund.',
                }),
              ),
              net_amount_breakdown: Type.Optional(
                Type.Array(Type.Intersect([NetAmountBreakdownItemSchema, Type.Any()]), {
                  minItems: 0,
                  maxItems: 32767,
                  description:
                    'An array of breakdown values for the net amount. Returned when the currency of the refund is different from the currency of the PayPal account where the payee holds their funds.',
                  readOnly: true,
                }),
              ),
              total_refunded_amount: Type.Optional(
                Type.Intersect([
                  MoneySchema,
                  Type.Any({
                    description:
                      'The total amount refunded from the original capture to date. For example, if a payer makes a $100 purchase and was refunded $20 a week ago and was refunded $30 in this refund, the `gross_amount` is $30 for this refund and the `total_refunded_amount` is $50.',
                  }),
                ]),
              ),
            },
            { description: 'The breakdown of the refund.', readOnly: true },
          ),
        ),
        payer: Type.Optional(
          Type.Intersect([
            PayeeBaseSchema,
            Type.Any({
              description: 'The details associated with the merchant for this transaction.',
              readOnly: true,
            }),
          ]),
        ),
        links: Type.Optional(
          Type.Array(Type.Intersect([LinkDescription2Schema, Type.Any()]), {
            minItems: 0,
            maxItems: 32767,
            description:
              'An array of related [HATEOAS links](/docs/api/reference/api-responses/#hateoas-links).',
            readOnly: true,
          }),
        ),
      },
      {
        description:
          'The detailed properties of the refund transaction, including identifiers, amounts, breakdowns, and associated metadata.',
      },
    ),
    ActivityTimestampsSchema,
  ],
  { ref: 'refund', description: 'The refund information.' },
)

export type Refund = Static<typeof RefundSchema>

export const PaymentCollectionSchema = Type.Object(
  {
    authorizations: Type.Optional(
      Type.Array(
        Type.Intersect([
          AuthorizationWithAdditionalDataSchema,
          Type.Any({ description: 'The authorized payment for a purchase unit.' }),
        ]),
        {
          minItems: 0,
          maxItems: 32767,
          description:
            'An array of authorized payments for a purchase unit. A purchase unit can have zero or more authorized payments.',
        },
      ),
    ),
    captures: Type.Optional(
      Type.Array(
        Type.Intersect([
          CaptureSchema,
          Type.Any({ description: 'The captured payment for a purchase unit.' }),
        ]),
        {
          minItems: 0,
          maxItems: 32767,
          description:
            'An array of captured payments for a purchase unit. A purchase unit can have zero or more captured payments.',
        },
      ),
    ),
    refunds: Type.Optional(
      Type.Array(
        Type.Intersect([RefundSchema, Type.Any({ description: 'A refund for a purchase unit.' })]),
        {
          minItems: 0,
          maxItems: 32767,
          description:
            'An array of refunds for a purchase unit. A purchase unit can have zero or more refunds.',
        },
      ),
    ),
  },
  {
    ref: 'payment_collection',
    description:
      'The collection of payments, or transactions, for a purchase unit in an order. For example, authorized payments, captured payments, and refunds.',
  },
)

export type PaymentCollection = Static<typeof PaymentCollectionSchema>

export const PurchaseUnitSchema = Type.Object(
  {
    reference_id: Type.Optional(
      Type.String({
        pattern: '^[\\S\\s]*$',
        minLength: 1,
        maxLength: 256,
        description:
          'The API caller-provided external ID for the purchase unit. Required for multiple purchase units when you must update the order through `PATCH`. If you omit this value and the order contains only one purchase unit, PayPal sets this value to `default`. <blockquote><strong>Note:</strong> If there are multiple purchase units, <code>reference_id</code> is required for each purchase unit.</blockquote>',
      }),
    ),
    amount: Type.Optional(AmountWithBreakdownSchema),
    payee: Type.Optional(
      Type.Intersect([
        PayeeSchema,
        Type.Any({ description: 'The merchant who receives payment for this transaction.' }),
      ]),
    ),
    payment_instruction: Type.Optional(PaymentInstructionSchema),
    description: Type.Optional(
      Type.String({
        pattern: '^[\\S\\s]*$',
        minLength: 1,
        maxLength: 127,
        description: 'The purchase description.',
      }),
    ),
    custom_id: Type.Optional(
      Type.String({
        pattern: '^[\\S\\s]*$',
        minLength: 1,
        maxLength: 255,
        description:
          'The API caller-provided external ID. Used to reconcile API caller-initiated transactions with PayPal transactions. Appears in transaction and settlement reports.',
      }),
    ),
    invoice_id: Type.Optional(
      Type.String({
        pattern: '^[\\S\\s]*$',
        minLength: 1,
        maxLength: 127,
        description: 'The API caller-provided external invoice ID for this order.',
      }),
    ),
    id: Type.Optional(
      Type.String({
        pattern: '^[\\S\\s]*$',
        minLength: 1,
        maxLength: 19,
        description:
          "The PayPal-generated ID for the purchase unit. This ID appears in both the payer's transaction history and the emails that the payer receives. In addition, this ID is available in transaction and settlement reports that merchants and API callers can use to reconcile transactions. This ID is only available when an order is saved by calling <code>v2/checkout/orders/id/save</code>.",
      }),
    ),
    soft_descriptor: Type.Optional(
      Type.String({
        pattern: '^[\\S\\s]*$',
        minLength: 1,
        maxLength: 22,
        description:
          "The payment descriptor on account transactions on the customer's credit card statement, that PayPal sends to processors. The maximum length of the soft descriptor information that you can pass in the API field is 22 characters, in the following format:<code>22 - len(PAYPAL * (8)) - len(<var>Descriptor in Payment Receiving Preferences of Merchant account</var> + 1)</code>The PAYPAL prefix uses 8 characters.<br/><br/>The soft descriptor supports the following ASCII characters:<ul><li>Alphanumeric characters</li><li>Dashes</li><li>Asterisks</li><li>Periods (.)</li><li>Spaces</li></ul>For Wallet payments marketplace integrations:<ul><li>The merchant descriptor in the Payment Receiving Preferences must be the marketplace name.</li><li>You can't use the remaining space to show the customer service number.</li><li>The remaining spaces can be a combination of seller name and country.</li></ul><br/>For unbranded payments (Direct Card) marketplace integrations, use a combination of the seller name and phone number.",
      }),
    ),
    items: Type.Optional(
      Type.Array(Type.Intersect([ItemSchema, Type.Any({ description: 'An item.' })]), {
        minItems: 0,
        maxItems: 32767,
        description: 'An array of items that the customer purchases from the merchant.',
      }),
    ),
    shipping: Type.Optional(
      Type.Intersect([
        ShippingWithTrackingDetailsSchema,
        Type.Any({ description: 'The shipping address and method.' }),
      ]),
    ),
    supplementary_data: Type.Optional(
      Type.Intersect([
        SupplementaryDataSchema,
        Type.Any({
          description:
            'Supplementary data about this payment. Merchants and partners can add Level 2 and 3 data to payments to reduce risk and payment processing costs. For more information about processing payments, see <a href="https://developer.paypal.com/docs/checkout/advanced/processing/">checkout</a> or <a href="https://developer.paypal.com/docs/multiparty/checkout/advanced/processing/">multiparty checkout</a>.',
        }),
      ]),
    ),
    payments: Type.Optional(
      Type.Intersect([
        PaymentCollectionSchema,
        Type.Any({
          description: 'The comprehensive history of payments for the purchase unit.',
          readOnly: true,
        }),
      ]),
    ),
  },
  {
    ref: 'purchase_unit',
    description:
      'The purchase unit details. Used to capture required information for the payment contract.',
  },
)

export type PurchaseUnit = Static<typeof PurchaseUnitSchema>

export const OrderStatusSchema = Type.Union(
  [
    Type.Literal('CREATED'),
    Type.Literal('SAVED'),
    Type.Literal('APPROVED'),
    Type.Literal('VOIDED'),
    Type.Literal('COMPLETED'),
    Type.Literal('PAYER_ACTION_REQUIRED'),
  ],
  { ref: 'order_status', description: 'The order status.' },
)

export type OrderStatus = Static<typeof OrderStatusSchema>

export const OrderSchema = Type.Intersect(
  [
    Type.Intersect([ActivityTimestampsSchema, Type.Any()]),
    Type.Object(
      {
        id: Type.Optional(
          Type.String({
            pattern: '^[\\S\\s]*$',
            minLength: 0,
            maxLength: 2147483647,
            description: 'The ID of the order.',
            readOnly: true,
          }),
        ),
        payment_source: Type.Optional(PaymentSourceResponseSchema),
        intent: Type.Optional(CheckoutPaymentIntentSchema),
        payer: Type.Optional(
          Type.Intersect([
            PayerSchema,
            Type.Any({
              description:
                'DEPRECATED. The customer is also known as the payer. The Payer object was intended to only be used with the `payment_source.paypal` object. In order to make this design more clear, the details in the `payer` object are now available under `payment_source.paypal`. Please use `payment_source.paypal`. <b>DEPRECATED</b><br><table><tr><th>See</th><th>Since Version</th></tr><tr><td>payment_source.paypal</td><td>2.9</td></tr></table>',
              deprecated: true,
            }),
          ]),
        ),
        purchase_units: Type.Optional(
          Type.Array(
            Type.Intersect([
              PurchaseUnitSchema,
              Type.Any({
                description:
                  'A purchase unit. Establishes a contract between a customer and merchant.',
              }),
            ]),
            {
              minItems: 1,
              maxItems: 10,
              description:
                'An array of purchase units. Each purchase unit establishes a contract between a customer and merchant. Each purchase unit represents either a full or partial order that the customer intends to purchase from the merchant.',
            },
          ),
        ),
        status: Type.Optional(Type.Intersect([OrderStatusSchema, Type.Any({ readOnly: true })])),
        links: Type.Optional(
          Type.Array(
            Type.Intersect([
              LinkDescription2Schema,
              Type.Any({
                description:
                  'A request-related [HATEOAS link](/api/rest/responses/#hateoas-links). To complete payer approval, use the `approve` link with the `GET` method.',
              }),
            ]),
            {
              minItems: 0,
              maxItems: 32767,
              description:
                'An array of request-related HATEOAS links. To complete payer approval, use the `approve` link to redirect the payer. The API caller has 6 hours (default setting, this which can be changed by your account manager to 24/48/72 hours to accommodate your use case) from the time the order is created, to redirect your payer. Once redirected, the API caller has 6 hours for the payer to approve the order and either authorize or capture the order. If you are not using the PayPal JavaScript SDK to initiate PayPal Checkout (in context) ensure that you include `application_context.return_url` is specified or you will get "We\'re sorry, Things don\'t appear to be working at the moment" after the payer approves the payment.',
              readOnly: true,
            },
          ),
        ),
      },
      { description: 'The order details.' },
    ),
  ],
  { ref: 'order', description: 'The order details.' },
)

export type Order = Static<typeof OrderSchema>

export const PatchSchema = Type.Object(
  {
    op: Type.Union(
      [
        Type.Literal('add'),
        Type.Literal('remove'),
        Type.Literal('replace'),
        Type.Literal('move'),
        Type.Literal('copy'),
        Type.Literal('test'),
      ],
      { description: 'The operation.' },
    ),
    path: Type.Optional(
      Type.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 2147483647,
        description:
          'The <a href="https://tools.ietf.org/html/rfc6901">JSON Pointer</a> to the target document location at which to complete the operation.',
      }),
    ),
    value: Type.Optional(
      Type.Any({
        description:
          'The value to apply. The <code>remove</code>, <code>copy</code>, and <code>move</code> operations do not require a value. Since <a href="https://www.rfc-editor.org/rfc/rfc6902">JSON Patch</a> allows any type for <code>value</code>, the <code>type</code> property is not specified.',
      }),
    ),
    from: Type.Optional(
      Type.String({
        pattern: '^[\\S\\s]*$',
        minLength: 0,
        maxLength: 2147483647,
        description:
          'The <a href="https://tools.ietf.org/html/rfc6901">JSON Pointer</a> to the target document location from which to move the value. Required for the <code>move</code> operation.',
      }),
    ),
  },
  { ref: 'patch', description: 'The JSON patch object to apply partial updates to resources.' },
)

export type Patch = Static<typeof PatchSchema>

export const PatchRequestSchema = Type.Array(Type.Intersect([PatchSchema, Type.Any()]), {
  ref: 'patch_request',
  minItems: 0,
  maxItems: 32767,
  description: 'An array of JSON patch objects to apply partial updates to resources.',
})

export type PatchRequest = Static<typeof PatchRequestSchema>

export const OrderConfirmApplicationContextSchema = Type.Object(
  {
    brand_name: Type.Optional(
      Type.String({
        pattern: '^[\\S\\s]*$',
        minLength: 1,
        maxLength: 127,
        description: 'Label to present to your payer as part of the PayPal hosted web experience.',
      }),
    ),
    locale: Type.Optional(
      Type.Intersect([
        LanguageSchema,
        Type.Any({
          description:
            'The BCP 47-formatted locale of pages that the PayPal payment experience shows. PayPal supports a five-character code. For example, `da-DK`, `he-IL`, `id-ID`, `ja-JP`, `no-NO`, `pt-BR`, `ru-RU`, `sv-SE`, `th-TH`, `zh-CN`, `zh-HK`, or `zh-TW`.',
        }),
      ]),
    ),
    return_url: Type.Optional(
      Type.String({
        format: 'uri',
        minLength: 10,
        maxLength: 4000,
        description:
          'The URL where the customer is redirected after the customer approves the payment.',
      }),
    ),
    cancel_url: Type.Optional(
      Type.String({
        format: 'uri',
        minLength: 10,
        maxLength: 4000,
        description:
          'The URL where the customer is redirected after the customer cancels the payment.',
      }),
    ),
    stored_payment_source: Type.Optional(StoredPaymentSourceSchema),
  },
  {
    ref: 'order_confirm_application_context',
    description: 'Customizes the payer confirmation experience.',
  },
)

export type OrderConfirmApplicationContext = Static<typeof OrderConfirmApplicationContextSchema>

export const ConfirmOrderRequestSchema = Type.Object(
  {
    payment_source: PaymentSourceSchema,
    application_context: Type.Optional(OrderConfirmApplicationContextSchema),
  },
  {
    ref: 'confirm_order_request',
    description:
      'Payer confirms the intent to pay for the Order using the provided payment source.',
  },
)

export type ConfirmOrderRequest = Static<typeof ConfirmOrderRequestSchema>

export const OrderAuthorizeRequestSchema = Type.Object(
  {
    payment_source: Type.Optional(
      Type.Intersect([
        PaymentSourceSchema,
        Type.Any({
          description:
            'The source of payment for the order, which can be a token or a card. Use this object only if you have not redirected the user after order creation to approve the payment. In such cases, the user-selected payment method in the PayPal flow is implicitly used.',
        }),
      ]),
    ),
  },
  { ref: 'order_authorize_request', description: 'The authorization of an order request.' },
)

export type OrderAuthorizeRequest = Static<typeof OrderAuthorizeRequestSchema>

// FIXME: JSON Schema `not` is not enforced by this generator; TypeBox v1 has no runtime `Type.Not` and `Value.Check` ignores the keyword (the schema is generated without it)
export const OrderAuthorizeResponseSchema = Type.Intersect(
  [
    Type.Intersect([ActivityTimestampsSchema, Type.Any()]),
    Type.Object(
      {
        id: Type.Optional(
          Type.String({
            pattern: '^[\\S\\s]*$',
            minLength: 0,
            maxLength: 2147483647,
            description: 'The ID of the order.',
            readOnly: true,
          }),
        ),
        payment_source: Type.Optional(Type.Intersect([PaymentSourceResponseSchema, Type.Any()])),
        intent: Type.Optional(CheckoutPaymentIntentSchema),
        payer: Type.Optional(PayerSchema),
        purchase_units: Type.Optional(
          Type.Array(
            Type.Intersect([
              PurchaseUnitSchema,
              Type.Any({
                description:
                  'A purchase unit. Establishes a contract between a customer and merchant.',
              }),
            ]),
            {
              minItems: 1,
              maxItems: 10,
              description:
                'An array of purchase units. Each purchase unit establishes a contract between a customer and merchant. Each purchase unit represents either a full or partial order that the customer intends to purchase from the merchant.',
            },
          ),
        ),
        status: Type.Optional(Type.Intersect([OrderStatusSchema, Type.Any({ readOnly: true })])),
        links: Type.Optional(
          Type.Array(
            Type.Intersect([
              LinkDescription2Schema,
              Type.Any({
                description:
                  'A request-related [HATEOAS link](/api/rest/responses/#hateoas-links). To complete payer approval, use the `approve` link with the `GET` method.',
              }),
            ]),
            {
              minItems: 0,
              maxItems: 32767,
              description:
                'An array of request-related HATEOAS links. To complete payer approval, use the `approve` link to redirect the payer. The API caller has 6 hours (default setting, this which can be changed by your account manager to 24/48/72 hours to accommodate your use case) from the time the order is created, to redirect your payer. Once redirected, the API caller has 6 hours for the payer to approve the order and either authorize or capture the order. If you are not using the PayPal JavaScript SDK to initiate PayPal Checkout (in context) ensure that you include `application_context.return_url` is specified or you will get "We\'re sorry, Things don\'t appear to be working at the moment" after the payer approves the payment.',
              readOnly: true,
            },
          ),
        ),
      },
      { description: 'The order authorize response.' },
    ),
  ],
  { ref: 'order_authorize_response', description: 'The order authorize response.' },
)

export type OrderAuthorizeResponse = Static<typeof OrderAuthorizeResponseSchema>

// FIXME: JSON Schema `not` is not enforced by this generator; TypeBox v1 has no runtime `Type.Not` and `Value.Check` ignores the keyword (the schema is generated without it)
export const OrderCaptureRequestSchema = Type.Object(
  { payment_source: Type.Optional(Type.Intersect([PaymentSourceSchema, Type.Any()])) },
  { ref: 'order_capture_request', description: 'Completes an capture payment for an order.' },
)

export type OrderCaptureRequest = Static<typeof OrderCaptureRequestSchema>

export const ShipmentCarrierSchema = Type.Union(
  [
    Type.Literal('DPD_RU'),
    Type.Literal('BG_BULGARIAN_POST'),
    Type.Literal('KR_KOREA_POST'),
    Type.Literal('ZA_COURIERIT'),
    Type.Literal('FR_EXAPAQ'),
    Type.Literal('ARE_EMIRATES_POST'),
    Type.Literal('GAC'),
    Type.Literal('GEIS'),
    Type.Literal('SF_EX'),
    Type.Literal('PAGO'),
    Type.Literal('MYHERMES'),
    Type.Literal('DIAMOND_EUROGISTICS'),
    Type.Literal('CORPORATECOURIERS_WEBHOOK'),
    Type.Literal('BOND'),
    Type.Literal('OMNIPARCEL'),
    Type.Literal('SK_POSTA'),
    Type.Literal('PUROLATOR'),
    Type.Literal('FETCHR_WEBHOOK'),
    Type.Literal('THEDELIVERYGROUP'),
    Type.Literal('CELLO_SQUARE'),
    Type.Literal('TARRIVE'),
    Type.Literal('COLLIVERY'),
    Type.Literal('MAINFREIGHT'),
    Type.Literal('IND_FIRSTFLIGHT'),
    Type.Literal('ACSWORLDWIDE'),
    Type.Literal('AMSTAN'),
    Type.Literal('OKAYPARCEL'),
    Type.Literal('ENVIALIA_REFERENCE'),
    Type.Literal('SEUR_ES'),
    Type.Literal('CONTINENTAL'),
    Type.Literal('FDSEXPRESS'),
    Type.Literal('AMAZON_FBA_SWISHIP'),
    Type.Literal('WYNGS'),
    Type.Literal('DHL_ACTIVE_TRACING'),
    Type.Literal('ZYLLEM'),
    Type.Literal('RUSTON'),
    Type.Literal('XPOST'),
    Type.Literal('CORREOS_ES'),
    Type.Literal('DHL_FR'),
    Type.Literal('PAN_ASIA'),
    Type.Literal('BRT_IT'),
    Type.Literal('SRE_KOREA'),
    Type.Literal('SPEEDEE'),
    Type.Literal('TNT_UK'),
    Type.Literal('VENIPAK'),
    Type.Literal('SHREENANDANCOURIER'),
    Type.Literal('CROSHOT'),
    Type.Literal('NIPOST_NG'),
    Type.Literal('EPST_GLBL'),
    Type.Literal('NEWGISTICS'),
    Type.Literal('POST_SLOVENIA'),
    Type.Literal('JERSEY_POST'),
    Type.Literal('BOMBINOEXP'),
    Type.Literal('WMG'),
    Type.Literal('XQ_EXPRESS'),
    Type.Literal('FURDECO'),
    Type.Literal('LHT_EXPRESS'),
    Type.Literal('SOUTH_AFRICAN_POST_OFFICE'),
    Type.Literal('SPOTON'),
    Type.Literal('DIMERCO'),
    Type.Literal('CYPRUS_POST_CYP'),
    Type.Literal('ABCUSTOM'),
    Type.Literal('IND_DELIVREE'),
    Type.Literal('CN_BESTEXPRESS'),
    Type.Literal('DX_SFTP'),
    Type.Literal('PICKUPP_MYS'),
    Type.Literal('FMX'),
    Type.Literal('HELLMANN'),
    Type.Literal('SHIP_IT_ASIA'),
    Type.Literal('KERRY_ECOMMERCE'),
    Type.Literal('FRETERAPIDO'),
    Type.Literal('PITNEY_BOWES'),
    Type.Literal('XPRESSEN_DK'),
    Type.Literal('SEUR_SP_API'),
    Type.Literal('DELIVERYONTIME'),
    Type.Literal('JINSUNG'),
    Type.Literal('TRANS_KARGO'),
    Type.Literal('SWISHIP_DE'),
    Type.Literal('IVOY_WEBHOOK'),
    Type.Literal('AIRMEE_WEBHOOK'),
    Type.Literal('DHL_BENELUX'),
    Type.Literal('FIRSTMILE'),
    Type.Literal('FASTWAY_IR'),
    Type.Literal('HH_EXP'),
    Type.Literal('MYS_MYPOST_ONLINE'),
    Type.Literal('TNT_NL'),
    Type.Literal('TIPSA'),
    Type.Literal('TAQBIN_MY'),
    Type.Literal('KGMHUB'),
    Type.Literal('INTEXPRESS'),
    Type.Literal('OVERSE_EXP'),
    Type.Literal('ONECLICK'),
    Type.Literal('ROADRUNNER_FREIGHT'),
    Type.Literal('GLS_CROTIA'),
    Type.Literal('MRW_FTP'),
    Type.Literal('BLUEX'),
    Type.Literal('DYLT'),
    Type.Literal('DPD_IR'),
    Type.Literal('SIN_GLBL'),
    Type.Literal('TUFFNELLS_REFERENCE'),
    Type.Literal('CJPACKET'),
    Type.Literal('MILKMAN'),
    Type.Literal('ASIGNA'),
    Type.Literal('ONEWORLDEXPRESS'),
    Type.Literal('ROYAL_MAIL'),
    Type.Literal('VIA_EXPRESS'),
    Type.Literal('TIGFREIGHT'),
    Type.Literal('ZTO_EXPRESS'),
    Type.Literal('TWO_GO'),
    Type.Literal('IML'),
    Type.Literal('INTEL_VALLEY'),
    Type.Literal('EFS'),
    Type.Literal('UK_UK_MAIL'),
    Type.Literal('RAM'),
    Type.Literal('ALLIEDEXPRESS'),
    Type.Literal('APC_OVERNIGHT'),
    Type.Literal('SHIPPIT'),
    Type.Literal('TFM'),
    Type.Literal('M_XPRESS'),
    Type.Literal('HDB_BOX'),
    Type.Literal('CLEVY_LINKS'),
    Type.Literal('IBEONE'),
    Type.Literal('FIEGE_NL'),
    Type.Literal('KWE_GLOBAL'),
    Type.Literal('CTC_EXPRESS'),
    Type.Literal('AMAZON'),
    Type.Literal('MORE_LINK'),
    Type.Literal('JX'),
    Type.Literal('EASY_MAIL'),
    Type.Literal('ADUIEPYLE'),
    Type.Literal('GB_PANTHER'),
    Type.Literal('EXPRESSSALE'),
    Type.Literal('SG_DETRACK'),
    Type.Literal('TRUNKRS_WEBHOOK'),
    Type.Literal('MATDESPATCH'),
    Type.Literal('DICOM'),
    Type.Literal('MBW'),
    Type.Literal('KHM_CAMBODIA_POST'),
    Type.Literal('SINOTRANS'),
    Type.Literal('BRT_IT_PARCELID'),
    Type.Literal('DHL_SUPPLY_CHAIN'),
    Type.Literal('DHL_PL'),
    Type.Literal('TOPYOU'),
    Type.Literal('PALEXPRESS'),
    Type.Literal('DHL_SG'),
    Type.Literal('CN_WEDO'),
    Type.Literal('FULFILLME'),
    Type.Literal('DPD_DELISTRACK'),
    Type.Literal('UPS_REFERENCE'),
    Type.Literal('CARIBOU'),
    Type.Literal('LOCUS_WEBHOOK'),
    Type.Literal('DSV'),
    Type.Literal('P2P_TRC'),
    Type.Literal('DIRECTPARCELS'),
    Type.Literal('NOVA_POSHTA_INT'),
    Type.Literal('FEDEX_POLAND'),
    Type.Literal('CN_JCEX'),
    Type.Literal('FAR_INTERNATIONAL'),
    Type.Literal('IDEXPRESS'),
    Type.Literal('GANGBAO'),
    Type.Literal('NEWAY'),
    Type.Literal('POSTNL_INT_3_S'),
    Type.Literal('RPX_ID'),
    Type.Literal('DESIGNERTRANSPORT_WEBHOOK'),
    Type.Literal('GLS_SLOVEN'),
    Type.Literal('PARCELLED_IN'),
    Type.Literal('GSI_EXPRESS'),
    Type.Literal('CON_WAY'),
    Type.Literal('BROUWER_TRANSPORT'),
    Type.Literal('CPEX'),
    Type.Literal('ISRAEL_POST'),
    Type.Literal('DTDC_IN'),
    Type.Literal('PTT_POST'),
    Type.Literal('XDE_WEBHOOK'),
    Type.Literal('TOLOS'),
    Type.Literal('GIAO_HANG'),
    Type.Literal('GEODIS_ESPACE'),
    Type.Literal('MAGYAR_HU'),
    Type.Literal('DOORDASH_WEBHOOK'),
    Type.Literal('TIKI_ID'),
    Type.Literal('CJ_HK_INTERNATIONAL'),
    Type.Literal('STAR_TRACK_EXPRESS'),
    Type.Literal('HELTHJEM'),
    Type.Literal('SFB2C'),
    Type.Literal('FREIGHTQUOTE'),
    Type.Literal('LANDMARK_GLOBAL_REFERENCE'),
    Type.Literal('PARCEL2GO'),
    Type.Literal('DELNEXT'),
    Type.Literal('RCL'),
    Type.Literal('CGS_EXPRESS'),
    Type.Literal('HK_POST'),
    Type.Literal('SAP_EXPRESS'),
    Type.Literal('PARCELPOST_SG'),
    Type.Literal('HERMES'),
    Type.Literal('IND_SAFEEXPRESS'),
    Type.Literal('TOPHATTEREXPRESS'),
    Type.Literal('MGLOBAL'),
    Type.Literal('AVERITT'),
    Type.Literal('LEADER'),
    Type.Literal('_2EBOX'),
    Type.Literal('SG_SPEEDPOST'),
    Type.Literal('DBSCHENKER_SE'),
    Type.Literal('ISR_POST_DOMESTIC'),
    Type.Literal('BESTWAYPARCEL'),
    Type.Literal('ASENDIA_DE'),
    Type.Literal('NIGHTLINE_UK'),
    Type.Literal('TAQBIN_SG'),
    Type.Literal('TCK_EXPRESS'),
    Type.Literal('ENDEAVOUR_DELIVERY'),
    Type.Literal('NANJINGWOYUAN'),
    Type.Literal('HEPPNER_FR'),
    Type.Literal('EMPS_CN'),
    Type.Literal('FONSEN'),
    Type.Literal('PICKRR'),
    Type.Literal('APC_OVERNIGHT_CONNUM'),
    Type.Literal('STAR_TRACK_NEXT_FLIGHT'),
    Type.Literal('DAJIN'),
    Type.Literal('UPS_FREIGHT'),
    Type.Literal('POSTA_PLUS'),
    Type.Literal('CEVA'),
    Type.Literal('ANSERX'),
    Type.Literal('JS_EXPRESS'),
    Type.Literal('PADTF'),
    Type.Literal('UPS_MAIL_INNOVATIONS'),
    Type.Literal('SYPOST'),
    Type.Literal('AMAZON_SHIP_MCF'),
    Type.Literal('YUSEN'),
    Type.Literal('BRING'),
    Type.Literal('SDA_IT'),
    Type.Literal('GBA'),
    Type.Literal('NEWEGGEXPRESS'),
    Type.Literal('SPEEDCOURIERS_GR'),
    Type.Literal('FORRUN'),
    Type.Literal('PICKUP'),
    Type.Literal('ECMS'),
    Type.Literal('INTELIPOST'),
    Type.Literal('FLASHEXPRESS'),
    Type.Literal('CN_STO'),
    Type.Literal('SEKO_SFTP'),
    Type.Literal('HOME_DELIVERY_SOLUTIONS'),
    Type.Literal('DPD_HGRY'),
    Type.Literal('KERRYTTC_VN'),
    Type.Literal('JOYING_BOX'),
    Type.Literal('TOTAL_EXPRESS'),
    Type.Literal('ZJS_EXPRESS'),
    Type.Literal('STARKEN'),
    Type.Literal('DEMANDSHIP'),
    Type.Literal('CN_DPEX'),
    Type.Literal('AUPOST_CN'),
    Type.Literal('LOGISTERS'),
    Type.Literal('GOGLOBALPOST'),
    Type.Literal('GLS_CZ'),
    Type.Literal('PAACK_WEBHOOK'),
    Type.Literal('GRAB_WEBHOOK'),
    Type.Literal('PARCELPOINT'),
    Type.Literal('ICUMULUS'),
    Type.Literal('DAIGLOBALTRACK'),
    Type.Literal('GLOBAL_IPARCEL'),
    Type.Literal('YURTICI_KARGO'),
    Type.Literal('CN_PAYPAL_PACKAGE'),
    Type.Literal('PARCEL_2_POST'),
    Type.Literal('GLS_IT'),
    Type.Literal('PIL_LOGISTICS'),
    Type.Literal('HEPPNER'),
    Type.Literal('GENERAL_OVERNIGHT'),
    Type.Literal('HAPPY2POINT'),
    Type.Literal('CHITCHATS'),
    Type.Literal('SMOOTH'),
    Type.Literal('CLE_LOGISTICS'),
    Type.Literal('FIEGE'),
    Type.Literal('MX_CARGO'),
    Type.Literal('ZIINGFINALMILE'),
    Type.Literal('DAYTON_FREIGHT'),
    Type.Literal('TCS'),
    Type.Literal('AEX'),
    Type.Literal('HERMES_DE'),
    Type.Literal('ROUTIFIC_WEBHOOK'),
    Type.Literal('GLOBAVEND'),
    Type.Literal('CJ_LOGISTICS'),
    Type.Literal('PALLET_NETWORK'),
    Type.Literal('RAF_PH'),
    Type.Literal('UK_XDP'),
    Type.Literal('PAPER_EXPRESS'),
    Type.Literal('LA_POSTE_SUIVI'),
    Type.Literal('PAQUETEXPRESS'),
    Type.Literal('LIEFERY'),
    Type.Literal('STRECK_TRANSPORT'),
    Type.Literal('PONY_EXPRESS'),
    Type.Literal('ALWAYS_EXPRESS'),
    Type.Literal('GBS_BROKER'),
    Type.Literal('CITYLINK_MY'),
    Type.Literal('ALLJOY'),
    Type.Literal('YODEL'),
    Type.Literal('YODEL_DIR'),
    Type.Literal('STONE3PL'),
    Type.Literal('PARCELPAL_WEBHOOK'),
    Type.Literal('DHL_ECOMERCE_ASA'),
    Type.Literal('SIMPLYPOST'),
    Type.Literal('KY_EXPRESS'),
    Type.Literal('SHENZHEN'),
    Type.Literal('US_LASERSHIP'),
    Type.Literal('UC_EXPRE'),
    Type.Literal('DIDADI'),
    Type.Literal('CJ_KR'),
    Type.Literal('DBSCHENKER_B2B'),
    Type.Literal('MXE'),
    Type.Literal('CAE_DELIVERS'),
    Type.Literal('PFCEXPRESS'),
    Type.Literal('WHISTL'),
    Type.Literal('WEPOST'),
    Type.Literal('DHL_PARCEL_ES'),
    Type.Literal('DDEXPRESS'),
    Type.Literal('ARAMEX_AU'),
    Type.Literal('BNEED'),
    Type.Literal('HK_TGX'),
    Type.Literal('LATVIJAS_PASTS'),
    Type.Literal('VIAEUROPE'),
    Type.Literal('CORREO_UY'),
    Type.Literal('CHRONOPOST_FR'),
    Type.Literal('J_NET'),
    Type.Literal('_6LS'),
    Type.Literal('BLR_BELPOST'),
    Type.Literal('BIRDSYSTEM'),
    Type.Literal('DOBROPOST'),
    Type.Literal('WAHANA_ID'),
    Type.Literal('WEASHIP'),
    Type.Literal('SONICTL'),
    Type.Literal('KWT'),
    Type.Literal('AFLLOG_FTP'),
    Type.Literal('SKYNET_WORLDWIDE'),
    Type.Literal('NOVA_POSHTA'),
    Type.Literal('SEINO'),
    Type.Literal('SZENDEX'),
    Type.Literal('BPOST_INT'),
    Type.Literal('DBSCHENKER_SV'),
    Type.Literal('AO_DEUTSCHLAND'),
    Type.Literal('EU_FLEET_SOLUTIONS'),
    Type.Literal('PCFCORP'),
    Type.Literal('LINKBRIDGE'),
    Type.Literal('PRIMAMULTICIPTA'),
    Type.Literal('COUREX'),
    Type.Literal('ZAJIL_EXPRESS'),
    Type.Literal('COLLECTCO'),
    Type.Literal('JTEXPRESS'),
    Type.Literal('FEDEX_UK'),
    Type.Literal('USHIP'),
    Type.Literal('PIXSELL'),
    Type.Literal('SHIPTOR'),
    Type.Literal('CDEK'),
    Type.Literal('VNM_VIETTELPOST'),
    Type.Literal('CJ_CENTURY'),
    Type.Literal('GSO'),
    Type.Literal('VIWO'),
    Type.Literal('SKYBOX'),
    Type.Literal('KERRYTJ'),
    Type.Literal('NTLOGISTICS_VN'),
    Type.Literal('SDH_SCM'),
    Type.Literal('ZINC'),
    Type.Literal('DPE_SOUTH_AFRC'),
    Type.Literal('CESKA_CZ'),
    Type.Literal('ACS_GR'),
    Type.Literal('DEALERSEND'),
    Type.Literal('JOCOM'),
    Type.Literal('CSE'),
    Type.Literal('TFORCE_FINALMILE'),
    Type.Literal('SHIP_GATE'),
    Type.Literal('SHIPTER'),
    Type.Literal('NATIONAL_SAMEDAY'),
    Type.Literal('YUNEXPRESS'),
    Type.Literal('CAINIAO'),
    Type.Literal('DMS_MATRIX'),
    Type.Literal('DIRECTLOG'),
    Type.Literal('ASENDIA_US'),
    Type.Literal('_3JMSLOGISTICS'),
    Type.Literal('LICCARDI_EXPRESS'),
    Type.Literal('SKY_POSTAL'),
    Type.Literal('CNWANGTONG'),
    Type.Literal('POSTNORD_LOGISTICS_DK'),
    Type.Literal('LOGISTIKA'),
    Type.Literal('CELERITAS'),
    Type.Literal('PRESSIODE'),
    Type.Literal('SHREE_MARUTI'),
    Type.Literal('LOGISTICSWORLDWIDE_HK'),
    Type.Literal('EFEX'),
    Type.Literal('LOTTE'),
    Type.Literal('LONESTAR'),
    Type.Literal('APRISAEXPRESS'),
    Type.Literal('BEL_RS'),
    Type.Literal('OSM_WORLDWIDE'),
    Type.Literal('WESTGATE_GL'),
    Type.Literal('FASTRACK'),
    Type.Literal('DTD_EXPR'),
    Type.Literal('ALFATREX'),
    Type.Literal('PROMEDDELIVERY'),
    Type.Literal('THABIT_LOGISTICS'),
    Type.Literal('HCT_LOGISTICS'),
    Type.Literal('CARRY_FLAP'),
    Type.Literal('US_OLD_DOMINION'),
    Type.Literal('ANICAM_BOX'),
    Type.Literal('WANBEXPRESS'),
    Type.Literal('AN_POST'),
    Type.Literal('DPD_LOCAL'),
    Type.Literal('STALLIONEXPRESS'),
    Type.Literal('RAIDEREX'),
    Type.Literal('SHOPFANS'),
    Type.Literal('KYUNGDONG_PARCEL'),
    Type.Literal('CHAMPION_LOGISTICS'),
    Type.Literal('PICKUPP_SGP'),
    Type.Literal('MORNING_EXPRESS'),
    Type.Literal('NACEX'),
    Type.Literal('THENILE_WEBHOOK'),
    Type.Literal('HOLISOL'),
    Type.Literal('LBCEXPRESS_FTP'),
    Type.Literal('KURASI'),
    Type.Literal('USF_REDDAWAY'),
    Type.Literal('APG'),
    Type.Literal('CN_BOXC'),
    Type.Literal('ECOSCOOTING'),
    Type.Literal('MAINWAY'),
    Type.Literal('PAPERFLY'),
    Type.Literal('HOUNDEXPRESS'),
    Type.Literal('BOX_BERRY'),
    Type.Literal('EP_BOX'),
    Type.Literal('PLUS_LOG_UK'),
    Type.Literal('FULFILLA'),
    Type.Literal('ASE'),
    Type.Literal('MAIL_PLUS'),
    Type.Literal('XPO_LOGISTICS'),
    Type.Literal('WNDIRECT'),
    Type.Literal('CLOUDWISH_ASIA'),
    Type.Literal('ZELERIS'),
    Type.Literal('GIO_EXPRESS'),
    Type.Literal('OCS_WORLDWIDE'),
    Type.Literal('ARK_LOGISTICS'),
    Type.Literal('AQUILINE'),
    Type.Literal('PILOT_FREIGHT'),
    Type.Literal('QWINTRY'),
    Type.Literal('DANSKE_FRAGT'),
    Type.Literal('CARRIERS'),
    Type.Literal('AIR_CANADA_GLOBAL'),
    Type.Literal('PRESIDENT_TRANS'),
    Type.Literal('STEPFORWARDFS'),
    Type.Literal('SKYNET_UK'),
    Type.Literal('PITTOHIO'),
    Type.Literal('CORREOS_EXPRESS'),
    Type.Literal('RL_US'),
    Type.Literal('DESTINY'),
    Type.Literal('UK_YODEL'),
    Type.Literal('COMET_TECH'),
    Type.Literal('DHL_PARCEL_RU'),
    Type.Literal('TNT_REFR'),
    Type.Literal('SHREE_ANJANI_COURIER'),
    Type.Literal('MIKROPAKKET_BE'),
    Type.Literal('ETS_EXPRESS'),
    Type.Literal('COLIS_PRIVE'),
    Type.Literal('CN_YUNDA'),
    Type.Literal('AAA_COOPER'),
    Type.Literal('ROCKET_PARCEL'),
    Type.Literal('_360LION'),
    Type.Literal('PANDU'),
    Type.Literal('PROFESSIONAL_COURIERS'),
    Type.Literal('FLYTEXPRESS'),
    Type.Literal('LOGISTICSWORLDWIDE_MY'),
    Type.Literal('CORREOS_DE_ESPANA'),
    Type.Literal('IMX'),
    Type.Literal('FOUR_PX_EXPRESS'),
    Type.Literal('XPRESSBEES'),
    Type.Literal('PICKUPP_VNM'),
    Type.Literal('STARTRACK_EXPRESS'),
    Type.Literal('FR_COLISSIMO'),
    Type.Literal('NACEX_SPAIN_REFERENCE'),
    Type.Literal('DHL_SUPPLY_CHAIN_AU'),
    Type.Literal('ESHIPPING'),
    Type.Literal('SHREETIRUPATI'),
    Type.Literal('HX_EXPRESS'),
    Type.Literal('INDOPAKET'),
    Type.Literal('CN_17POST'),
    Type.Literal('K1_EXPRESS'),
    Type.Literal('CJ_GLS'),
    Type.Literal('MYS_GDEX'),
    Type.Literal('NATIONEX'),
    Type.Literal('ANJUN'),
    Type.Literal('FARGOOD'),
    Type.Literal('SMG_EXPRESS'),
    Type.Literal('RZYEXPRESS'),
    Type.Literal('SEFL'),
    Type.Literal('TNT_CLICK_IT'),
    Type.Literal('HDB'),
    Type.Literal('HIPSHIPPER'),
    Type.Literal('RPXLOGISTICS'),
    Type.Literal('KUEHNE'),
    Type.Literal('IT_NEXIVE'),
    Type.Literal('PTS'),
    Type.Literal('SWISS_POST_FTP'),
    Type.Literal('FASTRK_SERV'),
    Type.Literal('_4_72'),
    Type.Literal('US_YRC'),
    Type.Literal('POSTNL_INTL_3S'),
    Type.Literal('ELIAN_POST'),
    Type.Literal('CUBYN'),
    Type.Literal('SAU_SAUDI_POST'),
    Type.Literal('ABXEXPRESS_MY'),
    Type.Literal('HUAHAN_EXPRESS'),
    Type.Literal('ZES_EXPRESS'),
    Type.Literal('ZEPTO_EXPRESS'),
    Type.Literal('SKYNET_ZA'),
    Type.Literal('ZEEK_2_DOOR'),
    Type.Literal('BLINKLASTMILE'),
    Type.Literal('POSTA_UKR'),
    Type.Literal('CHROBINSON'),
    Type.Literal('CN_POST56'),
    Type.Literal('COURANT_PLUS'),
    Type.Literal('SCUDEX_EXPRESS'),
    Type.Literal('SHIPENTEGRA'),
    Type.Literal('B_TWO_C_EUROPE'),
    Type.Literal('COPE'),
    Type.Literal('IND_GATI'),
    Type.Literal('CN_WISHPOST'),
    Type.Literal('NACEX_ES'),
    Type.Literal('TAQBIN_HK'),
    Type.Literal('GLOBALTRANZ'),
    Type.Literal('HKD'),
    Type.Literal('BJSHOMEDELIVERY'),
    Type.Literal('OMNIVA'),
    Type.Literal('SUTTON'),
    Type.Literal('PANTHER_REFERENCE'),
    Type.Literal('SFCSERVICE'),
    Type.Literal('LTL'),
    Type.Literal('PARKNPARCEL'),
    Type.Literal('SPRING_GDS'),
    Type.Literal('ECEXPRESS'),
    Type.Literal('INTERPARCEL_AU'),
    Type.Literal('AGILITY'),
    Type.Literal('XL_EXPRESS'),
    Type.Literal('ADERONLINE'),
    Type.Literal('DIRECTCOURIERS'),
    Type.Literal('PLANZER'),
    Type.Literal('SENDING'),
    Type.Literal('NINJAVAN_WB'),
    Type.Literal('NATIONWIDE_MY'),
    Type.Literal('SENDIT'),
    Type.Literal('GB_ARROW'),
    Type.Literal('IND_GOJAVAS'),
    Type.Literal('KPOST'),
    Type.Literal('DHL_FREIGHT'),
    Type.Literal('BLUECARE'),
    Type.Literal('JINDOUYUN'),
    Type.Literal('TRACKON'),
    Type.Literal('GB_TUFFNELLS'),
    Type.Literal('TRUMPCARD'),
    Type.Literal('ETOTAL'),
    Type.Literal('SFPLUS_WEBHOOK'),
    Type.Literal('SEKOLOGISTICS'),
    Type.Literal('HERMES_2MANN_HANDLING'),
    Type.Literal('DPD_LOCAL_REF'),
    Type.Literal('UDS'),
    Type.Literal('ZA_SPECIALISED_FREIGHT'),
    Type.Literal('THA_KERRY'),
    Type.Literal('PRT_INT_SEUR'),
    Type.Literal('BRA_CORREIOS'),
    Type.Literal('NZ_NZ_POST'),
    Type.Literal('CN_EQUICK'),
    Type.Literal('MYS_EMS'),
    Type.Literal('GB_NORSK'),
    Type.Literal('ESP_MRW'),
    Type.Literal('ESP_PACKLINK'),
    Type.Literal('KANGAROO_MY'),
    Type.Literal('RPX'),
    Type.Literal('XDP_UK_REFERENCE'),
    Type.Literal('NINJAVAN_MY'),
    Type.Literal('ADICIONAL'),
    Type.Literal('ROADBULL'),
    Type.Literal('YAKIT'),
    Type.Literal('MAILAMERICAS'),
    Type.Literal('MIKROPAKKET'),
    Type.Literal('DYNALOGIC'),
    Type.Literal('DHL_ES'),
    Type.Literal('DHL_PARCEL_NL'),
    Type.Literal('DHL_GLOBAL_MAIL_ASIA'),
    Type.Literal('DAWN_WING'),
    Type.Literal('GENIKI_GR'),
    Type.Literal('HERMESWORLD_UK'),
    Type.Literal('ALPHAFAST'),
    Type.Literal('BUYLOGIC'),
    Type.Literal('EKART'),
    Type.Literal('MEX_SENDA'),
    Type.Literal('SFC_LOGISTICS'),
    Type.Literal('POST_SERBIA'),
    Type.Literal('IND_DELHIVERY'),
    Type.Literal('DE_DPD_DELISTRACK'),
    Type.Literal('RPD2MAN'),
    Type.Literal('CN_SF_EXPRESS'),
    Type.Literal('YANWEN'),
    Type.Literal('MYS_SKYNET'),
    Type.Literal('CORREOS_DE_MEXICO'),
    Type.Literal('CBL_LOGISTICA'),
    Type.Literal('MEX_ESTAFETA'),
    Type.Literal('AU_AUSTRIAN_POST'),
    Type.Literal('RINCOS'),
    Type.Literal('NLD_DHL'),
    Type.Literal('RUSSIAN_POST'),
    Type.Literal('COURIERS_PLEASE'),
    Type.Literal('POSTNORD_LOGISTICS'),
    Type.Literal('FEDEX'),
    Type.Literal('DPE_EXPRESS'),
    Type.Literal('DPD'),
    Type.Literal('ADSONE'),
    Type.Literal('IDN_JNE'),
    Type.Literal('THECOURIERGUY'),
    Type.Literal('CNEXPS'),
    Type.Literal('PRT_CHRONOPOST'),
    Type.Literal('LANDMARK_GLOBAL'),
    Type.Literal('IT_DHL_ECOMMERCE'),
    Type.Literal('ESP_NACEX'),
    Type.Literal('PRT_CTT'),
    Type.Literal('BE_KIALA'),
    Type.Literal('ASENDIA_UK'),
    Type.Literal('GLOBAL_TNT'),
    Type.Literal('POSTUR_IS'),
    Type.Literal('EPARCEL_KR'),
    Type.Literal('INPOST_PACZKOMATY'),
    Type.Literal('IT_POSTE_ITALIA'),
    Type.Literal('BE_BPOST'),
    Type.Literal('PL_POCZTA_POLSKA'),
    Type.Literal('MYS_MYS_POST'),
    Type.Literal('SG_SG_POST'),
    Type.Literal('THA_THAILAND_POST'),
    Type.Literal('LEXSHIP'),
    Type.Literal('FASTWAY_NZ'),
    Type.Literal('DHL_AU'),
    Type.Literal('COSTMETICSNOW'),
    Type.Literal('PFLOGISTICS'),
    Type.Literal('LOOMIS_EXPRESS'),
    Type.Literal('GLS_ITALY'),
    Type.Literal('LINE'),
    Type.Literal('GEL_EXPRESS'),
    Type.Literal('HUODULL'),
    Type.Literal('NINJAVAN_SG'),
    Type.Literal('JANIO'),
    Type.Literal('AO_COURIER'),
    Type.Literal('BRT_IT_SENDER_REF'),
    Type.Literal('SAILPOST'),
    Type.Literal('LALAMOVE'),
    Type.Literal('NEWZEALAND_COURIERS'),
    Type.Literal('ETOMARS'),
    Type.Literal('VIRTRANSPORT'),
    Type.Literal('WIZMO'),
    Type.Literal('PALLETWAYS'),
    Type.Literal('I_DIKA'),
    Type.Literal('CFL_LOGISTICS'),
    Type.Literal('GEMWORLDWIDE'),
    Type.Literal('GLOBAL_EXPRESS'),
    Type.Literal('LOGISTYX_TRANSGROUP'),
    Type.Literal('WESTBANK_COURIER'),
    Type.Literal('ARCO_SPEDIZIONI'),
    Type.Literal('YDH_EXPRESS'),
    Type.Literal('PARCELINKLOGISTICS'),
    Type.Literal('CNDEXPRESS'),
    Type.Literal('NOX_NIGHT_TIME_EXPRESS'),
    Type.Literal('AERONET'),
    Type.Literal('LTIANEXP'),
    Type.Literal('INTEGRA2_FTP'),
    Type.Literal('PARCELONE'),
    Type.Literal('NOX_NACHTEXPRESS'),
    Type.Literal('CN_CHINA_POST_EMS'),
    Type.Literal('CHUKOU1'),
    Type.Literal('GLS_SLOV'),
    Type.Literal('ORANGE_DS'),
    Type.Literal('JOOM_LOGIS'),
    Type.Literal('AUS_STARTRACK'),
    Type.Literal('DHL'),
    Type.Literal('GB_APC'),
    Type.Literal('BONDSCOURIERS'),
    Type.Literal('JPN_JAPAN_POST'),
    Type.Literal('USPS'),
    Type.Literal('WINIT'),
    Type.Literal('ARG_OCA'),
    Type.Literal('TW_TAIWAN_POST'),
    Type.Literal('DMM_NETWORK'),
    Type.Literal('TNT'),
    Type.Literal('BH_POSTA'),
    Type.Literal('SWE_POSTNORD'),
    Type.Literal('CA_CANADA_POST'),
    Type.Literal('WISELOADS'),
    Type.Literal('ASENDIA_HK'),
    Type.Literal('NLD_GLS'),
    Type.Literal('MEX_REDPACK'),
    Type.Literal('JET_SHIP'),
    Type.Literal('DE_DHL_EXPRESS'),
    Type.Literal('NINJAVAN_THAI'),
    Type.Literal('RABEN_GROUP'),
    Type.Literal('ESP_ASM'),
    Type.Literal('HRV_HRVATSKA'),
    Type.Literal('GLOBAL_ESTES'),
    Type.Literal('LTU_LIETUVOS'),
    Type.Literal('BEL_DHL'),
    Type.Literal('AU_AU_POST'),
    Type.Literal('SPEEDEXCOURIER'),
    Type.Literal('FR_COLIS'),
    Type.Literal('ARAMEX'),
    Type.Literal('DPEX'),
    Type.Literal('MYS_AIRPAK'),
    Type.Literal('CUCKOOEXPRESS'),
    Type.Literal('DPD_POLAND'),
    Type.Literal('NLD_POSTNL'),
    Type.Literal('NIM_EXPRESS'),
    Type.Literal('QUANTIUM'),
    Type.Literal('SENDLE'),
    Type.Literal('ESP_REDUR'),
    Type.Literal('MATKAHUOLTO'),
    Type.Literal('CPACKET'),
    Type.Literal('POSTI'),
    Type.Literal('HUNTER_EXPRESS'),
    Type.Literal('CHOIR_EXP'),
    Type.Literal('LEGION_EXPRESS'),
    Type.Literal('AUSTRIAN_POST_EXPRESS'),
    Type.Literal('GRUPO'),
    Type.Literal('POSTA_RO'),
    Type.Literal('INTERPARCEL_UK'),
    Type.Literal('GLOBAL_ABF'),
    Type.Literal('POSTEN_NORGE'),
    Type.Literal('XPERT_DELIVERY'),
    Type.Literal('DHL_REFR'),
    Type.Literal('DHL_HK'),
    Type.Literal('SKYNET_UAE'),
    Type.Literal('GOJEK'),
    Type.Literal('YODEL_INTNL'),
    Type.Literal('JANCO'),
    Type.Literal('YTO'),
    Type.Literal('WISE_EXPRESS'),
    Type.Literal('JTEXPRESS_VN'),
    Type.Literal('FEDEX_INTL_MLSERV'),
    Type.Literal('VAMOX'),
    Type.Literal('AMS_GRP'),
    Type.Literal('DHL_JP'),
    Type.Literal('HRPARCEL'),
    Type.Literal('GESWL'),
    Type.Literal('BLUESTAR'),
    Type.Literal('CDEK_TR'),
    Type.Literal('DESCARTES'),
    Type.Literal('DELTEC_UK'),
    Type.Literal('DTDC_EXPRESS'),
    Type.Literal('TOURLINE'),
    Type.Literal('BH_WORLDWIDE'),
    Type.Literal('OCS'),
    Type.Literal('YINGNUO_LOGISTICS'),
    Type.Literal('UPS'),
    Type.Literal('TOLL'),
    Type.Literal('PRT_SEUR'),
    Type.Literal('DTDC_AU'),
    Type.Literal('THA_DYNAMIC_LOGISTICS'),
    Type.Literal('UBI_LOGISTICS'),
    Type.Literal('FEDEX_CROSSBORDER'),
    Type.Literal('A1POST'),
    Type.Literal('TAZMANIAN_FREIGHT'),
    Type.Literal('CJ_INT_MY'),
    Type.Literal('SAIA_FREIGHT'),
    Type.Literal('SG_QXPRESS'),
    Type.Literal('NHANS_SOLUTIONS'),
    Type.Literal('DPD_FR'),
    Type.Literal('COORDINADORA'),
    Type.Literal('ANDREANI'),
    Type.Literal('DOORA'),
    Type.Literal('INTERPARCEL_NZ'),
    Type.Literal('PHL_JAMEXPRESS'),
    Type.Literal('BEL_BELGIUM_POST'),
    Type.Literal('US_APC'),
    Type.Literal('IDN_POS'),
    Type.Literal('FR_MONDIAL'),
    Type.Literal('DE_DHL'),
    Type.Literal('HK_RPX'),
    Type.Literal('DHL_PIECEID'),
    Type.Literal('VNPOST_EMS'),
    Type.Literal('RRDONNELLEY'),
    Type.Literal('DPD_DE'),
    Type.Literal('DELCART_IN'),
    Type.Literal('IMEXGLOBALSOLUTIONS'),
    Type.Literal('ACOMMERCE'),
    Type.Literal('EURODIS'),
    Type.Literal('CANPAR'),
    Type.Literal('GLS'),
    Type.Literal('IND_ECOM'),
    Type.Literal('ESP_ENVIALIA'),
    Type.Literal('DHL_UK'),
    Type.Literal('SMSA_EXPRESS'),
    Type.Literal('TNT_FR'),
    Type.Literal('DEX_I'),
    Type.Literal('BUDBEE_WEBHOOK'),
    Type.Literal('COPA_COURIER'),
    Type.Literal('VNM_VIETNAM_POST'),
    Type.Literal('DPD_HK'),
    Type.Literal('TOLL_NZ'),
    Type.Literal('ECHO'),
    Type.Literal('FEDEX_FR'),
    Type.Literal('BORDEREXPRESS'),
    Type.Literal('MAILPLUS_JPN'),
    Type.Literal('TNT_UK_REFR'),
    Type.Literal('KEC'),
    Type.Literal('DPD_RO'),
    Type.Literal('TNT_JP'),
    Type.Literal('TH_CJ'),
    Type.Literal('EC_CN'),
    Type.Literal('FASTWAY_UK'),
    Type.Literal('FASTWAY_US'),
    Type.Literal('GLS_DE'),
    Type.Literal('GLS_ES'),
    Type.Literal('GLS_FR'),
    Type.Literal('MONDIAL_BE'),
    Type.Literal('SGT_IT'),
    Type.Literal('TNT_CN'),
    Type.Literal('TNT_DE'),
    Type.Literal('TNT_ES'),
    Type.Literal('TNT_PL'),
    Type.Literal('PARCELFORCE'),
    Type.Literal('SWISS_POST'),
    Type.Literal('TOLL_IPEC'),
    Type.Literal('AIR_21'),
    Type.Literal('AIRSPEED'),
    Type.Literal('BERT'),
    Type.Literal('BLUEDART'),
    Type.Literal('COLLECTPLUS'),
    Type.Literal('COURIERPLUS'),
    Type.Literal('COURIER_POST'),
    Type.Literal('DHL_GLOBAL_MAIL'),
    Type.Literal('DPD_UK'),
    Type.Literal('DELTEC_DE'),
    Type.Literal('DEUTSCHE_DE'),
    Type.Literal('DOTZOT'),
    Type.Literal('ELTA_GR'),
    Type.Literal('EMS_CN'),
    Type.Literal('ECARGO'),
    Type.Literal('ENSENDA'),
    Type.Literal('FERCAM_IT'),
    Type.Literal('FASTWAY_ZA'),
    Type.Literal('FASTWAY_AU'),
    Type.Literal('FIRST_LOGISITCS'),
    Type.Literal('GEODIS'),
    Type.Literal('GLOBEGISTICS'),
    Type.Literal('GREYHOUND'),
    Type.Literal('JETSHIP_MY'),
    Type.Literal('LION_PARCEL'),
    Type.Literal('AEROFLASH'),
    Type.Literal('ONTRAC'),
    Type.Literal('SAGAWA'),
    Type.Literal('SIODEMKA'),
    Type.Literal('STARTRACK'),
    Type.Literal('TNT_AU'),
    Type.Literal('TNT_IT'),
    Type.Literal('TRANSMISSION'),
    Type.Literal('YAMATO'),
    Type.Literal('DHL_IT'),
    Type.Literal('DHL_AT'),
    Type.Literal('LOGISTICSWORLDWIDE_KR'),
    Type.Literal('GLS_SPAIN'),
    Type.Literal('AMAZON_UK_API'),
    Type.Literal('DPD_FR_REFERENCE'),
    Type.Literal('DHLPARCEL_UK'),
    Type.Literal('MEGASAVE'),
    Type.Literal('QUALITYPOST'),
    Type.Literal('IDS_LOGISTICS'),
    Type.Literal('JOYINGBOX'),
    Type.Literal('PANTHER_ORDER_NUMBER'),
    Type.Literal('WATKINS_SHEPARD'),
    Type.Literal('FASTTRACK'),
    Type.Literal('UP_EXPRESS'),
    Type.Literal('ELOGISTICA'),
    Type.Literal('ECOURIER'),
    Type.Literal('CJ_PHILIPPINES'),
    Type.Literal('SPEEDEX'),
    Type.Literal('ORANGECONNEX'),
    Type.Literal('TECOR'),
    Type.Literal('SAEE'),
    Type.Literal('GLS_ITALY_FTP'),
    Type.Literal('DELIVERE'),
    Type.Literal('YYCOM'),
    Type.Literal('ADICIONAL_PT'),
    Type.Literal('DKSH'),
    Type.Literal('NIPPON_EXPRESS_FTP'),
    Type.Literal('GOLS'),
    Type.Literal('FUJEXP'),
    Type.Literal('QTRACK'),
    Type.Literal('OMLOGISTICS_API'),
    Type.Literal('GDPHARM'),
    Type.Literal('MISUMI_CN'),
    Type.Literal('AIR_CANADA'),
    Type.Literal('CITY56_WEBHOOK'),
    Type.Literal('SAGAWA_API'),
    Type.Literal('KEDAEX'),
    Type.Literal('PGEON_API'),
    Type.Literal('WEWORLDEXPRESS'),
    Type.Literal('JT_LOGISTICS'),
    Type.Literal('TRUSK'),
    Type.Literal('VIAXPRESS'),
    Type.Literal('DHL_SUPPLYCHAIN_ID'),
    Type.Literal('ZUELLIGPHARMA_SFTP'),
    Type.Literal('MEEST'),
    Type.Literal('TOLL_PRIORITY'),
    Type.Literal('MOTHERSHIP_API'),
    Type.Literal('CAPITAL'),
    Type.Literal('EUROPAKET_API'),
    Type.Literal('HFD'),
    Type.Literal('TOURLINE_REFERENCE'),
    Type.Literal('GIO_ECOURIER'),
    Type.Literal('CN_LOGISTICS'),
    Type.Literal('PANDION'),
    Type.Literal('BPOST_API'),
    Type.Literal('PASSPORTSHIPPING'),
    Type.Literal('PAKAJO'),
    Type.Literal('DACHSER'),
    Type.Literal('YUSEN_SFTP'),
    Type.Literal('SHYPLITE'),
    Type.Literal('XYY'),
    Type.Literal('MWD'),
    Type.Literal('FAXECARGO'),
    Type.Literal('MAZET'),
    Type.Literal('FIRST_LOGISTICS_API'),
    Type.Literal('SPRINT_PACK'),
    Type.Literal('HERMES_DE_FTP'),
    Type.Literal('CONCISE'),
    Type.Literal('KERRY_EXPRESS_TW_API'),
    Type.Literal('EWE'),
    Type.Literal('FASTDESPATCH'),
    Type.Literal('ABCUSTOM_SFTP'),
    Type.Literal('CHAZKI'),
    Type.Literal('SHIPPIE'),
    Type.Literal('GEODIS_API'),
    Type.Literal('NAQEL_EXPRESS'),
    Type.Literal('PAPA_WEBHOOK'),
    Type.Literal('FORWARDAIR'),
    Type.Literal('DIALOGO_LOGISTICA_API'),
    Type.Literal('LALAMOVE_API'),
    Type.Literal('TOMYDOOR'),
    Type.Literal('KRONOS_WEBHOOK'),
    Type.Literal('JTCARGO'),
    Type.Literal('T_CAT'),
    Type.Literal('CONCISE_WEBHOOK'),
    Type.Literal('TELEPORT_WEBHOOK'),
    Type.Literal('CUSTOMCO_API'),
    Type.Literal('SPX_TH'),
    Type.Literal('BOLLORE_LOGISTICS'),
    Type.Literal('CLICKLINK_SFTP'),
    Type.Literal('M3LOGISTICS'),
    Type.Literal('VNPOST_API'),
    Type.Literal('AXLEHIRE_FTP'),
    Type.Literal('SHADOWFAX'),
    Type.Literal('MYHERMES_UK_API'),
    Type.Literal('DAIICHI'),
    Type.Literal('MENSAJEROSURBANOS_API'),
    Type.Literal('POLARSPEED'),
    Type.Literal('IDEXPRESS_ID'),
    Type.Literal('PAYO'),
    Type.Literal('WHISTL_SFTP'),
    Type.Literal('INTEX_DE'),
    Type.Literal('TRANS2U'),
    Type.Literal('PRODUCTCAREGROUP_SFTP'),
    Type.Literal('BIGSMART'),
    Type.Literal('EXPEDITORS_API_REF'),
    Type.Literal('AITWORLDWIDE_API'),
    Type.Literal('WORLDCOURIER'),
    Type.Literal('QUIQUP'),
    Type.Literal('AGEDISS_SFTP'),
    Type.Literal('ANDREANI_API'),
    Type.Literal('CRLEXPRESS'),
    Type.Literal('SMARTCAT'),
    Type.Literal('CROSSFLIGHT'),
    Type.Literal('PROCARRIER'),
    Type.Literal('DHL_REFERENCE_API'),
    Type.Literal('SEINO_API'),
    Type.Literal('WSPEXPRESS'),
    Type.Literal('KRONOS'),
    Type.Literal('TOTAL_EXPRESS_API'),
    Type.Literal('PARCLL'),
    Type.Literal('XPEDIGO'),
    Type.Literal('STAR_TRACK_WEBHOOK'),
    Type.Literal('GPOST'),
    Type.Literal('UCS'),
    Type.Literal('DMFGROUP'),
    Type.Literal('COORDINADORA_API'),
    Type.Literal('MARKEN'),
    Type.Literal('NTL'),
    Type.Literal('REDJEPAKKETJE'),
    Type.Literal('ALLIED_EXPRESS_FTP'),
    Type.Literal('MONDIALRELAY_ES'),
    Type.Literal('NAEKO_FTP'),
    Type.Literal('MHI'),
    Type.Literal('SHIPPIFY'),
    Type.Literal('MALCA_AMIT_API'),
    Type.Literal('JTEXPRESS_SG_API'),
    Type.Literal('DACHSER_WEB'),
    Type.Literal('FLIGHTLG'),
    Type.Literal('CAGO'),
    Type.Literal('COM1EXPRESS'),
    Type.Literal('TONAMI_FTP'),
    Type.Literal('PACKFLEET'),
    Type.Literal('PUROLATOR_INTERNATIONAL'),
    Type.Literal('WINESHIPPING_WEBHOOK'),
    Type.Literal('DHL_ES_SFTP'),
    Type.Literal('PCHOME_API'),
    Type.Literal('CESKAPOSTA_API'),
    Type.Literal('GORUSH'),
    Type.Literal('HOMERUNNER'),
    Type.Literal('AMAZON_ORDER'),
    Type.Literal('EFWNOW_API'),
    Type.Literal('CBL_LOGISTICA_API'),
    Type.Literal('NIMBUSPOST'),
    Type.Literal('LOGWIN_LOGISTICS'),
    Type.Literal('NOWLOG_API'),
    Type.Literal('DPD_NL'),
    Type.Literal('GODEPENDABLE'),
    Type.Literal('ESDEX'),
    Type.Literal('LOGISYSTEMS_SFTP'),
    Type.Literal('EXPEDITORS'),
    Type.Literal('SNTGLOBAL_API'),
    Type.Literal('SHIPX'),
    Type.Literal('QINTL_API'),
    Type.Literal('PACKS'),
    Type.Literal('POSTNL_INTERNATIONAL'),
    Type.Literal('AMAZON_EMAIL_PUSH'),
    Type.Literal('DHL_API'),
    Type.Literal('SPX'),
    Type.Literal('AXLEHIRE'),
    Type.Literal('ICSCOURIER'),
    Type.Literal('DIALOGO_LOGISTICA'),
    Type.Literal('SHUNBANG_EXPRESS'),
    Type.Literal('TCS_API'),
    Type.Literal('SF_EXPRESS_CN'),
    Type.Literal('PACKETA'),
    Type.Literal('SIC_TELIWAY'),
    Type.Literal('MONDIALRELAY_FR'),
    Type.Literal('INTIME_FTP'),
    Type.Literal('JD_EXPRESS'),
    Type.Literal('FASTBOX'),
    Type.Literal('PATHEON'),
    Type.Literal('INDIA_POST'),
    Type.Literal('TIPSA_REF'),
    Type.Literal('ECOFREIGHT'),
    Type.Literal('VOX'),
    Type.Literal('DIRECTFREIGHT_AU_REF'),
    Type.Literal('BESTTRANSPORT_SFTP'),
    Type.Literal('AUSTRALIA_POST_API'),
    Type.Literal('FRAGILEPAK_SFTP'),
    Type.Literal('FLIPXP'),
    Type.Literal('VALUE_WEBHOOK'),
    Type.Literal('DAESHIN'),
    Type.Literal('SHERPA'),
    Type.Literal('MWD_API'),
    Type.Literal('SMARTKARGO'),
    Type.Literal('DNJ_EXPRESS'),
    Type.Literal('GOPEOPLE'),
    Type.Literal('MYSENDLE_API'),
    Type.Literal('ARAMEX_API'),
    Type.Literal('PIDGE'),
    Type.Literal('THAIPARCELS'),
    Type.Literal('PANTHER_REFERENCE_API'),
    Type.Literal('POSTAPLUS'),
    Type.Literal('BUFFALO'),
    Type.Literal('U_ENVIOS'),
    Type.Literal('ELITE_CO'),
    Type.Literal('ROCHE_INTERNAL_SFTP'),
    Type.Literal('DBSCHENKER_ICELAND'),
    Type.Literal('TNT_FR_REFERENCE'),
    Type.Literal('NEWGISTICSAPI'),
    Type.Literal('GLOVO'),
    Type.Literal('GWLOGIS_API'),
    Type.Literal('SPREETAIL_API'),
    Type.Literal('MOOVA'),
    Type.Literal('PLYCONGROUP'),
    Type.Literal('USPS_WEBHOOK'),
    Type.Literal('REIMAGINEDELIVERY'),
    Type.Literal('EDF_FTP'),
    Type.Literal('DAO365'),
    Type.Literal('BIOCAIR_FTP'),
    Type.Literal('RANSA_WEBHOOK'),
    Type.Literal('SHIPXPRES'),
    Type.Literal('COURANT_PLUS_API'),
    Type.Literal('SHIPA'),
    Type.Literal('HOMELOGISTICS'),
    Type.Literal('DX'),
    Type.Literal('POSTE_ITALIANE_PACCOCELERE'),
    Type.Literal('TOLL_WEBHOOK'),
    Type.Literal('LCTBR_API'),
    Type.Literal('DX_FREIGHT'),
    Type.Literal('DHL_SFTP'),
    Type.Literal('SHIPROCKET'),
    Type.Literal('UBER_WEBHOOK'),
    Type.Literal('STATOVERNIGHT'),
    Type.Literal('BURD'),
    Type.Literal('FASTSHIP'),
    Type.Literal('IBVENTURE_WEBHOOK'),
    Type.Literal('GATI_KWE_API'),
    Type.Literal('CRYOPDP_FTP'),
    Type.Literal('HUBBED'),
    Type.Literal('TIPSA_API'),
    Type.Literal('ARASKARGO'),
    Type.Literal('THIJS_NL'),
    Type.Literal('ATSHEALTHCARE_REFERENCE'),
    Type.Literal('99MINUTOS'),
    Type.Literal('HELLENIC_POST'),
    Type.Literal('HSM_GLOBAL'),
    Type.Literal('MNX'),
    Type.Literal('NMTRANSFER'),
    Type.Literal('LOGYSTO'),
    Type.Literal('INDIA_POST_INT'),
    Type.Literal('AMAZON_FBA_SWISHIP_IN'),
    Type.Literal('SRT_TRANSPORT'),
    Type.Literal('BOMI'),
    Type.Literal('DELIVERR_SFTP'),
    Type.Literal('HSDEXPRESS'),
    Type.Literal('SIMPLETIRE_WEBHOOK'),
    Type.Literal('HUNTER_EXPRESS_SFTP'),
    Type.Literal('UPS_API'),
    Type.Literal('WOOYOUNG_LOGISTICS_SFTP'),
    Type.Literal('PHSE_API'),
    Type.Literal('WISH_EMAIL_PUSH'),
    Type.Literal('NORTHLINE'),
    Type.Literal('MEDAFRICA'),
    Type.Literal('DPD_AT_SFTP'),
    Type.Literal('ANTERAJA'),
    Type.Literal('DHL_GLOBAL_FORWARDING_API'),
    Type.Literal('LBCEXPRESS_API'),
    Type.Literal('SIMSGLOBAL'),
    Type.Literal('CDLDELIVERS'),
    Type.Literal('TYP'),
    Type.Literal('TESTING_COURIER_WEBHOOK'),
    Type.Literal('PANDAGO_API'),
    Type.Literal('ROYAL_MAIL_FTP'),
    Type.Literal('THUNDEREXPRESS'),
    Type.Literal('SECRETLAB_WEBHOOK'),
    Type.Literal('SETEL'),
    Type.Literal('JD_WORLDWIDE'),
    Type.Literal('DPD_RU_API'),
    Type.Literal('ARGENTS_WEBHOOK'),
    Type.Literal('POSTONE'),
    Type.Literal('TUSKLOGISTICS'),
    Type.Literal('RHENUS_UK_API'),
    Type.Literal('TAQBIN_SG_API'),
    Type.Literal('INNTRALOG_SFTP'),
    Type.Literal('DAYROSS'),
    Type.Literal('CORREOSEXPRESS_API'),
    Type.Literal('INTERNATIONAL_SEUR_API'),
    Type.Literal('YODEL_API'),
    Type.Literal('HEROEXPRESS'),
    Type.Literal('DHL_SUPPLYCHAIN_IN'),
    Type.Literal('URGENT_CARGUS'),
    Type.Literal('FRONTDOORCORP'),
    Type.Literal('JTEXPRESS_PH'),
    Type.Literal('PARCELSTARS_WEBHOOK'),
    Type.Literal('DPD_SK_SFTP'),
    Type.Literal('MOVIANTO'),
    Type.Literal('OZEPARTS_SHIPPING'),
    Type.Literal('KARGOMKOLAY'),
    Type.Literal('TRUNKRS'),
    Type.Literal('OMNIRPS_WEBHOOK'),
    Type.Literal('CHILEXPRESS'),
    Type.Literal('TESTING_COURIER'),
    Type.Literal('JNE_API'),
    Type.Literal('BJSHOMEDELIVERY_FTP'),
    Type.Literal('DEXPRESS_WEBHOOK'),
    Type.Literal('USPS_API'),
    Type.Literal('TRANSVIRTUAL'),
    Type.Literal('SOLISTICA_API'),
    Type.Literal('CHIENVENTURE_WEBHOOK'),
    Type.Literal('DPD_UK_SFTP'),
    Type.Literal('INPOST_UK'),
    Type.Literal('JAVIT'),
    Type.Literal('ZTO_DOMESTIC'),
    Type.Literal('DHL_GT_API'),
    Type.Literal('CEVA_TRACKING'),
    Type.Literal('KOMON_EXPRESS'),
    Type.Literal('EASTWESTCOURIER_FTP'),
    Type.Literal('DANNIAO'),
    Type.Literal('SPECTRAN'),
    Type.Literal('DELIVER_IT'),
    Type.Literal('RELAISCOLIS'),
    Type.Literal('GLS_SPAIN_API'),
    Type.Literal('POSTPLUS'),
    Type.Literal('AIRTERRA'),
    Type.Literal('GIO_ECOURIER_API'),
    Type.Literal('DPD_CH_SFTP'),
    Type.Literal('FEDEX_API'),
    Type.Literal('INTERSMARTTRANS'),
    Type.Literal('HERMES_UK_SFTP'),
    Type.Literal('EXELOT_FTP'),
    Type.Literal('DHL_PA_API'),
    Type.Literal('VIRTRANSPORT_SFTP'),
    Type.Literal('WORLDNET'),
    Type.Literal('INSTABOX_WEBHOOK'),
    Type.Literal('KNG'),
    Type.Literal('FLASHEXPRESS_WEBHOOK'),
    Type.Literal('MAGYAR_POSTA_API'),
    Type.Literal('WESHIP_API'),
    Type.Literal('OHI_WEBHOOK'),
    Type.Literal('MUDITA'),
    Type.Literal('BLUEDART_API'),
    Type.Literal('T_CAT_API'),
    Type.Literal('ADS'),
    Type.Literal('HERMES_IT'),
    Type.Literal('FITZMARK_API'),
    Type.Literal('POSTI_API'),
    Type.Literal('SMSA_EXPRESS_WEBHOOK'),
    Type.Literal('TAMERGROUP_WEBHOOK'),
    Type.Literal('LIVRAPIDE'),
    Type.Literal('NIPPON_EXPRESS'),
    Type.Literal('BETTERTRUCKS'),
    Type.Literal('FAN'),
    Type.Literal('PB_USPSFLATS_FTP'),
    Type.Literal('PARCELRIGHT'),
    Type.Literal('ITHINKLOGISTICS'),
    Type.Literal('KERRY_EXPRESS_TH_WEBHOOK'),
    Type.Literal('ECOUTIER'),
    Type.Literal('SHOWL'),
    Type.Literal('BRT_IT_API'),
    Type.Literal('RIXONHK_API'),
    Type.Literal('DBSCHENKER_API'),
    Type.Literal('ILYANGLOGIS'),
    Type.Literal('MAIL_BOX_ETC'),
    Type.Literal('WESHIP'),
    Type.Literal('DHL_GLOBAL_MAIL_API'),
    Type.Literal('ACTIVOS24_API'),
    Type.Literal('ATSHEALTHCARE'),
    Type.Literal('LUWJISTIK'),
    Type.Literal('GW_WORLD'),
    Type.Literal('FAIRSENDEN_API'),
    Type.Literal('SERVIP_WEBHOOK'),
    Type.Literal('SWISHIP'),
    Type.Literal('TANET'),
    Type.Literal('HOTSIN_CARGO'),
    Type.Literal('DIREX'),
    Type.Literal('HUANTONG'),
    Type.Literal('IMILE_API'),
    Type.Literal('AUEXPRESS'),
    Type.Literal('NYTLOGISTICS'),
    Type.Literal('DSV_REFERENCE'),
    Type.Literal('NOVOFARMA_WEBHOOK'),
    Type.Literal('AITWORLDWIDE_SFTP'),
    Type.Literal('SHOPOLIVE'),
    Type.Literal('FNF_ZA'),
    Type.Literal('DHL_ECOMMERCE_GC'),
    Type.Literal('FETCHR'),
    Type.Literal('STARLINKS_API'),
    Type.Literal('YYEXPRESS'),
    Type.Literal('SERVIENTREGA'),
    Type.Literal('HANJIN'),
    Type.Literal('SPANISH_SEUR_FTP'),
    Type.Literal('DX_B2B_CONNUM'),
    Type.Literal('HELTHJEM_API'),
    Type.Literal('INEXPOST'),
    Type.Literal('A2B_BA'),
    Type.Literal('RHENUS_GROUP'),
    Type.Literal('SBERLOGISTICS_RU'),
    Type.Literal('MALCA_AMIT'),
    Type.Literal('PPL'),
    Type.Literal('OSM_WORLDWIDE_SFTP'),
    Type.Literal('ACILOGISTIX'),
    Type.Literal('OPTIMACOURIER'),
    Type.Literal('NOVA_POSHTA_API'),
    Type.Literal('LOGGI'),
    Type.Literal('YIFAN'),
    Type.Literal('MYDYNALOGIC'),
    Type.Literal('MORNINGLOBAL'),
    Type.Literal('CONCISE_API'),
    Type.Literal('FXTRAN'),
    Type.Literal('DELIVERYOURPARCEL_ZA'),
    Type.Literal('UPARCEL'),
    Type.Literal('MOBI_BR'),
    Type.Literal('LOGINEXT_WEBHOOK'),
    Type.Literal('EMS'),
    Type.Literal('SPEEDY'),
    Type.Literal('ZOOM_RED'),
    Type.Literal('NAVLUNGO'),
    Type.Literal('CASTLEPARCELS'),
    Type.Literal('WEEE'),
    Type.Literal('PACKALY'),
    Type.Literal('YUNHUIPOST'),
    Type.Literal('YOUPARCEL'),
    Type.Literal('LEMAN'),
    Type.Literal('MOOVIN'),
    Type.Literal('URB_IT'),
    Type.Literal('MULTIENTREGAPANAMA'),
    Type.Literal('JUSDASR'),
    Type.Literal('DISCOUNTPOST'),
    Type.Literal('RHENUS_UK'),
    Type.Literal('SWISHIP_JP'),
    Type.Literal('GLS_US'),
    Type.Literal('SMTL'),
    Type.Literal('EMEGA'),
    Type.Literal('EXPRESSONE_SV'),
    Type.Literal('HEPSIJET'),
    Type.Literal('WELIVERY'),
    Type.Literal('BRINGER'),
    Type.Literal('EASYROUTES'),
    Type.Literal('MRW'),
    Type.Literal('RPM'),
    Type.Literal('DPD_PRT'),
    Type.Literal('GLS_ROMANIA'),
    Type.Literal('LMPARCEL'),
    Type.Literal('GTAGSM'),
    Type.Literal('DOMINO'),
    Type.Literal('ESHIPPER'),
    Type.Literal('TRANSPAK'),
    Type.Literal('XINDUS'),
    Type.Literal('AOYUE'),
    Type.Literal('EASYPARCEL'),
    Type.Literal('EXPRESSONE'),
    Type.Literal('SENDEO_KARGO'),
    Type.Literal('SPEEDAF'),
    Type.Literal('ETOWER'),
    Type.Literal('GCX'),
    Type.Literal('NINJAVAN_VN'),
    Type.Literal('ALLEGRO'),
    Type.Literal('JUMPPOINT'),
    Type.Literal('SHIPGLOBAL_US'),
    Type.Literal('KINISI'),
    Type.Literal('OAKH'),
    Type.Literal('AWEST'),
    Type.Literal('BARSAN'),
    Type.Literal('ENERGOLOGISTIC'),
    Type.Literal('MADROOEX'),
    Type.Literal('GOBOLT'),
    Type.Literal('SWISS_UNIVERSAL_EXPRESS'),
    Type.Literal('IORDIRECT'),
    Type.Literal('XMSZM'),
    Type.Literal('GLS_HUN'),
    Type.Literal('SENDY'),
    Type.Literal('BRAUNSEXPRESS'),
    Type.Literal('GRANDSLAMEXPRESS'),
    Type.Literal('XGS'),
    Type.Literal('OTSCHILE'),
    Type.Literal('PACK_UP'),
    Type.Literal('PARCELSTARS'),
    Type.Literal('TEAMEXPRESSLLC'),
    Type.Literal('ASYADEXPRESS'),
    Type.Literal('TDN'),
    Type.Literal('EARLYBIRD'),
    Type.Literal('CACESA'),
    Type.Literal('PARCELJET'),
    Type.Literal('MNG_KARGO'),
    Type.Literal('SUPERPACKLINE'),
    Type.Literal('SPEEDX'),
    Type.Literal('VESYL'),
    Type.Literal('SKYKING'),
    Type.Literal('DIRMENSAJERIA'),
    Type.Literal('NETLOGIXGROUP'),
    Type.Literal('ZYOU'),
    Type.Literal('JAWAR'),
    Type.Literal('AGSYSTEMS'),
    Type.Literal('GPS'),
    Type.Literal('PTT_KARGO'),
    Type.Literal('MAERGO'),
    Type.Literal('ARIHANTCOURIER'),
    Type.Literal('VTFE'),
    Type.Literal('YUNANT'),
    Type.Literal('URBIFY'),
    Type.Literal('PACK_MAN'),
    Type.Literal('LIEFERGRUN'),
    Type.Literal('OBIBOX'),
    Type.Literal('PAIKEDA'),
    Type.Literal('SCOTTY'),
    Type.Literal('INTELCOM_CA'),
    Type.Literal('SWE'),
    Type.Literal('ASENDIA'),
    Type.Literal('DPD_AT'),
    Type.Literal('RELAY'),
    Type.Literal('ATA'),
    Type.Literal('SKYEXPRESS_INTERNATIONAL'),
    Type.Literal('SURAT_KARGO'),
    Type.Literal('SGLINK'),
    Type.Literal('FLEETOPTICSINC'),
    Type.Literal('SHOPLINE'),
    Type.Literal('PIGGYSHIP'),
    Type.Literal('LOGOIX'),
    Type.Literal('KOLAY_GELSIN'),
    Type.Literal('ASSOCIATED_COURIERS'),
    Type.Literal('UPS_CHECKER'),
    Type.Literal('WINESHIPPING'),
    Type.Literal('SPEDISCI'),
    Type.Literal('FOURKITES'),
    Type.Literal('ETONAS'),
    Type.Literal('FINMILE'),
    Type.Literal('UNIUNI'),
    Type.Literal('RODONAVES'),
    Type.Literal('INPOST_IT'),
    Type.Literal('TFORCE_FREIGHT'),
    Type.Literal('RICHMOM'),
    Type.Literal('FRANCO'),
    Type.Literal('ECPARCEL'),
    Type.Literal('FEDEX_CHINA'),
    Type.Literal('GOFO_EXPRESS'),
    Type.Literal('SHIPBOB'),
    Type.Literal('JERSEYPOST_ATLAS'),
    Type.Literal('CORETRAILS'),
    Type.Literal('RHENUS_ITALY'),
    Type.Literal('JADLOG'),
    Type.Literal('JITSU'),
    Type.Literal('YANWEN_EXPRESS'),
    Type.Literal('DASHLINK'),
    Type.Literal('SEINO_SUPER_EXPRESS'),
    Type.Literal('FLOSHIP'),
    Type.Literal('METROSCG'),
    Type.Literal('SENDPARCEL'),
    Type.Literal('P2P'),
    Type.Literal('CN_EXPRESS'),
    Type.Literal('CIRROTRACK'),
    Type.Literal('LAND_LOGISTICS'),
    Type.Literal('VEHO'),
    Type.Literal('MEDLINE'),
    Type.Literal('VDTRACK'),
    Type.Literal('SINO_SCM'),
    Type.Literal('3PE_EXPRESS'),
    Type.Literal('SWIFTX'),
    Type.Literal('SFYDEXPRESS'),
    Type.Literal('TOPTRANS'),
    Type.Literal('OTHER'),
  ],
  {
    ref: 'shipment_carrier',
    description:
      'The carrier for the shipment. Some carriers have a global version as well as local subsidiaries. The subsidiaries are repeated over many countries and might also have an entry in the global list. Choose the carrier for your country. If the carrier is not available for your country, choose the global version of the carrier. If your carrier name is not in the list, set `carrier` to `OTHER` and set carrier name in `carrier_name_other`. For allowed values, see <a href="/docs/tracking/reference/carriers/">Carriers</a>.',
  },
)

export type ShipmentCarrier = Static<typeof ShipmentCarrierSchema>

export const ShipmentTrackerSchema = Type.Object(
  {
    tracking_number: Type.String({
      pattern: '^[\\S\\s]*$',
      minLength: 1,
      maxLength: 64,
      description: 'The tracking number for the shipment. This property supports Unicode.',
    }),
    carrier: ShipmentCarrierSchema,
    carrier_name_other: Type.Optional(
      Type.String({
        pattern: '^[\\S\\s]*$',
        minLength: 1,
        maxLength: 64,
        description:
          'The name of the carrier for the shipment. Provide this value only if the carrier parameter is OTHER. This property supports Unicode.',
      }),
    ),
  },
  { ref: 'shipment_tracker', description: 'The tracking information for a shipment.' },
)

export type ShipmentTracker = Static<typeof ShipmentTrackerSchema>

export const OrderTrackerRequestSchema = Type.Intersect(
  [
    ShipmentTrackerSchema,
    Type.Object(
      {
        capture_id: Type.String({
          pattern: '^[a-zA-Z0-9]*$',
          minLength: 1,
          maxLength: 50,
          description: 'The PayPal capture ID.',
        }),
        notify_payer: Type.Optional(
          Type.Boolean({
            description:
              "If true, PayPal will send an email notification to the payer of the PayPal transaction. The email contains the tracking details provided through the Orders tracking API request. Independent of any value passed for `notify_payer`, the payer may receive tracking notifications within the PayPal app, based on the user's notification preferences.",
            default: false,
          }),
        ),
        items: Type.Optional(
          Type.Array(
            Type.Intersect([TrackerItemSchema, Type.Any({ description: 'Items in a shipment.' })]),
            {
              minItems: 0,
              maxItems: 32767,
              description: 'An array of details of items in the shipment.',
            },
          ),
        ),
      },
      { description: 'The tracking details of an order.' },
    ),
  ],
  { ref: 'order_tracker_request', description: 'The tracking details of an order.' },
)

export type OrderTrackerRequest = Static<typeof OrderTrackerRequestSchema>

// FIXME: JSON Schema `not` is not enforced by this generator; TypeBox v1 has no runtime `Type.Not` and `Value.Check` ignores the keyword (the schema is generated without it)
export const OrderUpdateCallbackRequestSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        pattern: '^[A-Z0-9-]+$',
        minLength: 1,
        maxLength: 36,
        description: 'The ID of the order.',
        readOnly: true,
      }),
    ),
    shipping_address: Type.Optional(
      Type.Intersect([
        AddressPortableSchema,
        Type.Any({
          description:
            'Redacted shipping address to be used for shipping options and tax calculations.',
        }),
      ]),
    ),
    shipping_option: Type.Optional(
      Type.Intersect([
        ShippingOptionSchema,
        Type.Any({ description: 'Buyer selected shipping option.' }),
      ]),
    ),
    purchase_units: Type.Array(Type.Intersect([PurchaseUnitRequestSchema, Type.Any()]), {
      minItems: 1,
      maxItems: 1,
      description:
        'An array of purchase units. At present only 1 purchase_unit is supported. Each purchase unit establishes a contract between a payer and the payee. Each purchase unit represents either a full or partial order that the payer intends to purchase from the payee.',
    }),
  },
  {
    ref: 'order_update_callback_request',
    description: 'Shipping Options Callback request. This will be implemented by the merchants.',
  },
)

export type OrderUpdateCallbackRequest = Static<typeof OrderUpdateCallbackRequestSchema>

export const OrderUpdateCallbackResponseSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        pattern: '^[A-Z0-9-]+$',
        minLength: 1,
        maxLength: 36,
        description: 'The ID of the order.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'order_update_callback_response',
    description: 'Returns the updated shipping options for an order.',
  },
)

export type OrderUpdateCallbackResponse = Static<typeof OrderUpdateCallbackResponseSchema>

export const OrderUpdateCallbackErrorResponseDetailsSchema = Type.Object(
  {
    field: Type.Optional(
      Type.String({
        pattern: '^.*$',
        minLength: 0,
        maxLength: 256,
        description:
          "The field that caused the error. If this field is in the body, set this value to the field's JSON pointer value. Required for client-side errors.",
      }),
    ),
    value: Type.Optional(
      Type.String({
        pattern: '^.*$',
        minLength: 0,
        maxLength: 1024,
        description: 'The value of the field that caused the error.',
      }),
    ),
    issue: Type.String({
      pattern: '^.*$',
      minLength: 0,
      maxLength: 256,
      description: 'The unique, fine-grained application-level error code.',
    }),
  },
  {
    ref: 'order_update_callback_error_response_details',
    description: 'The error details. Required for client-side `4XX` errors.',
  },
)

export type OrderUpdateCallbackErrorResponseDetails = Static<
  typeof OrderUpdateCallbackErrorResponseDetailsSchema
>

export const OrderUpdateCallbackErrorResponseSchema = Type.Object(
  {
    name: Type.String({
      pattern: '^.*$',
      minLength: 1,
      maxLength: 256,
      description: 'The human-readable, unique name of the error.',
    }),
    message: Type.Optional(
      Type.String({
        pattern: '^.*$',
        minLength: 1,
        maxLength: 2048,
        description: 'The message that describes the error.',
      }),
    ),
    details: Type.Optional(
      Type.Array(OrderUpdateCallbackErrorResponseDetailsSchema, {
        minItems: 1,
        maxItems: 100,
        description: 'An array of additional details about the error.',
      }),
    ),
  },
  { ref: 'order_update_callback_error_response', description: 'The error details.' },
)

export type OrderUpdateCallbackErrorResponse = Static<typeof OrderUpdateCallbackErrorResponseSchema>

export const PaypalClientMetadataIdParamsSchema = resolver(toStandardSchemaV1(GuidSchema))
export const AuthorizationParamsSchema = resolver(toStandardSchemaV1(StandardHeaderSchemaSchema))
export const PaypalAuthAssertionParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({
      pattern: '^.*$',
      minLength: 1,
      maxLength: 10000,
      description:
        'Header for an API client-provided JWT assertion that identifies the merchant. Establishing the consent to act-on-behalf of a merchant is a prerequisite for using this header.',
    }),
  ),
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
      schema: resolver(toStandardSchemaV1(ErrorSchema)),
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
      schema: resolver(toStandardSchemaV1(ErrorSchema)),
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
      schema: resolver(toStandardSchemaV1(ErrorSchema)),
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
      schema: resolver(toStandardSchemaV1(ErrorSchema)),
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
      schema: resolver(toStandardSchemaV1(ErrorSchema)),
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
