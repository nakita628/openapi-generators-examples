import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const GuidSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^[A-Za-z0-9-{}(),]*$/), v.minCodePoints(1), v.maxCodePoints(68)),
    v.description('A Globally Unique Identifier (GUID) value.'),
  ),
  v.metadata({ ref: 'guid' }),
)

export type Guid = v.InferOutput<typeof GuidSchema>

export const StandardHeaderSchemaSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(16000)),
    v.description(
      'Standard headers are generally less restrictive in structure due to historical precedent across browsers, etc. This is a common schema for use in defining most standard headers.',
    ),
  ),
  v.metadata({ ref: 'standard_header_schema' }),
)

export type StandardHeaderSchema = v.InferOutput<typeof StandardHeaderSchemaSchema>

export const CheckoutPaymentIntentSchema = v.pipe(
  v.pipe(
    v.picklist(['CAPTURE', 'AUTHORIZE']),
    v.description(
      'The intent to either capture payment immediately or authorize a payment for an order after order creation.',
    ),
  ),
  v.metadata({ ref: 'checkout_payment_intent' }),
)

export type CheckoutPaymentIntent = v.InferOutput<typeof CheckoutPaymentIntentSchema>

export const EmailSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^.*(?:[a-zA-Z0-9!#$%&'*+\/=?^_`{|}~-]+(?:\.[a-zA-Z0-9!#$%&'*+\/=?^_`{|}~-]+)*|(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21\x23-\x5b\x5d-\x7f]|\[\x01-\x09\x0b\x0c\x0e-\x7f])*")@(?:(?:[a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?\.)+[a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?|\[(?:(?:(2(5[0-5]|[0-4][0-9])|1[0-9][0-9]|[1-9]?[0-9]))\.){3}(?:(2(5[0-5]|[0-4][0-9])|1[0-9][0-9]|[1-9]?[0-9])|[a-zA-Z0-9-]*[a-zA-Z0-9]:(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21-\x5a\x53-\x7f]|\[\x01-\x09\x0b\x0c\x0e-\x7f])+)\]).*$/,
      ),
      v.minCodePoints(3),
      v.maxCodePoints(254),
    ),
    v.description(
      'The internationalized email address.<blockquote><strong>Note:</strong> Up to 64 characters are allowed before and 255 characters are allowed after the <code>@</code> sign. However, the generally accepted maximum length for an email address is 254 characters. The pattern verifies that an unquoted <code>@</code> sign exists.</blockquote>',
    ),
  ),
  v.metadata({ ref: 'email' }),
)

export type Email = v.InferOutput<typeof EmailSchema>

export const AccountIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^[2-9A-HJ-NP-Z]{13}$/), v.codePoints(13)),
    v.description('The account identifier for a PayPal account.'),
  ),
  v.metadata({ ref: 'account_id' }),
)

export type AccountId = v.InferOutput<typeof AccountIdSchema>

export const PayerBaseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        email_address: v.intersect([
          EmailSchema,
          v.pipe(v.any(), v.description('The email address of the payer.')),
        ]),
        payer_id: v.intersect([
          AccountIdSchema,
          v.pipe(
            v.any(),
            v.description('The PayPal-assigned ID for the payer.'),
            v.metadata({ readOnly: true }),
          ),
        ]),
      }),
    ),
    v.description(
      'The customer who approves and pays for the order. The customer is also known as the payer.',
    ),
  ),
  v.metadata({ ref: 'payer_base' }),
)

export type PayerBase = v.InferOutput<typeof PayerBaseSchema>

export const NameSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        prefix: v.pipe(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(140)),
          v.description("The prefix, or title, to the party's name."),
        ),
        given_name: v.pipe(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(140)),
          v.description("When the party is a person, the party's given, or first, name."),
        ),
        surname: v.pipe(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(140)),
          v.description(
            "When the party is a person, the party's surname or family name. Also known as the last name. Required when the party is a person. Use also to store multiple surnames including the matronymic, or mother's, surname.",
          ),
        ),
        middle_name: v.pipe(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(140)),
          v.description(
            "When the party is a person, the party's middle name. Use also to store multiple middle names including the patronymic, or father's, middle name.",
          ),
        ),
        suffix: v.pipe(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(140)),
          v.description("The suffix for the party's name."),
        ),
        full_name: v.pipe(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(300)),
          v.description("When the party is a person, the party's full name."),
        ),
      }),
    ),
    v.description('The name of the party.'),
  ),
  v.metadata({ ref: 'name' }),
)

export type Name = v.InferOutput<typeof NameSchema>

export const PhoneTypeSchema = v.pipe(
  v.pipe(v.picklist(['FAX', 'HOME', 'MOBILE', 'OTHER', 'PAGER']), v.description('The phone type.')),
  v.metadata({ ref: 'phone_type' }),
)

export type PhoneType = v.InferOutput<typeof PhoneTypeSchema>

export const PhoneNumberWithoutCountryCodeSchema = v.pipe(
  v.pipe(
    v.object({
      national_number: v.pipe(
        v.pipe(v.string(), v.regex(/^[0-9]{1,14}?$/), v.minCodePoints(1), v.maxCodePoints(14)),
        v.description(
          'The national number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). The combined length of the country calling code (CC) and the national number must not be greater than 15 digits. The national number consists of a national destination code (NDC) and subscriber number (SN).',
        ),
      ),
    }),
    v.description(
      'A structured representation of a phone number conforming to the international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en),requiring only the national_number field.',
    ),
  ),
  v.metadata({ ref: 'phone_number_without_country_code' }),
)

export type PhoneNumberWithoutCountryCode = v.InferOutput<
  typeof PhoneNumberWithoutCountryCodeSchema
>

export const PhoneWithTypeSchema = v.pipe(
  v.pipe(
    v.object({
      phone_type: v.optional(PhoneTypeSchema),
      phone_number: v.intersect([
        PhoneNumberWithoutCountryCodeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The phone number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). Supports only the `national_number` property.',
          ),
        ),
      ]),
    }),
    v.description('The phone information.'),
  ),
  v.metadata({ ref: 'phone_with_type' }),
)

export type PhoneWithType = v.InferOutput<typeof PhoneWithTypeSchema>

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

export const TaxInfoSchema = v.pipe(
  v.pipe(
    v.object({
      tax_id: v.pipe(
        v.pipe(v.string(), v.regex(/^.*([a-zA-Z0-9]).*$/), v.minCodePoints(1), v.maxCodePoints(14)),
        v.description("The customer's tax ID value."),
      ),
      tax_id_type: v.pipe(
        v.picklist(['BR_CPF', 'BR_CNPJ']),
        v.description("The customer's tax ID type."),
      ),
    }),
    v.description(
      'The tax ID of the customer. The customer is also known as the payer. Both `tax_id` and `tax_id_type` are required.',
    ),
  ),
  v.metadata({ ref: 'tax_info' }),
)

export type TaxInfo = v.InferOutput<typeof TaxInfoSchema>

export const CountryCodeSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^([A-Z]{2}|C2)$/), v.codePoints(2)),
    v.description(
      'The [2-character ISO 3166-1 code](/api/rest/reference/country-codes/) that identifies the country or region.<blockquote><strong>Note:</strong> The country code for Great Britain is <code>GB</code> and not <code>UK</code> as used in the top-level domain names for that country. Use the `C2` country code for China worldwide for comparable uncontrolled price (CUP) method, bank card, and cross-border transactions.</blockquote>',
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
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(300)),
          v.description(
            'The first line of the address, such as number and street, for example, `173 Drury Lane`. Needed for data entry, and Compliance and Risk checks. This field needs to pass the full address.',
          ),
        ),
      ),
      address_line_2: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(300)),
          v.description(
            'The second line of the address, for example, a suite or apartment number.',
          ),
        ),
      ),
      address_line_3: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(100)),
          v.description(
            'The third line of the address, if needed. Examples include a street complement for Brazil, direction text, such as `next to Walmart`, or a landmark in an Indian address.',
          ),
        ),
      ),
      admin_area_4: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(100)),
          v.description(
            'The neighborhood, ward, or district. This is smaller than `admin_area_level_3` or `sub_locality`. Value is:<ul><li>The postal sorting code that is used in Guernsey and many French territories, such as French Guiana.</li><li>The fine-grained administrative levels in China.</li></ul>',
          ),
        ),
      ),
      admin_area_3: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(100)),
          v.description(
            "The sub-locality, suburb, neighborhood, or district. This is smaller than `admin_area_level_2`. Value is:<ul><li>Brazil. Suburb, *bairro*, or neighborhood.</li><li>India. Sub-locality or district. Street name information isn't always available, but a sub-locality or district can be a very small area.</li></ul>",
          ),
        ),
      ),
      admin_area_2: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(120)),
          v.description('A city, town, or village. Smaller than `admin_area_level_1`.'),
        ),
      ),
      admin_area_1: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(300)),
          v.description(
            'The highest-level sub-division in a country, which is usually a province, state, or ISO-3166-2 subdivision. This data is formatted for postal delivery, for example, `CA` and not `California`. Value, by country, is:<ul><li>UK. A county.</li><li>US. A state.</li><li>Canada. A province.</li><li>Japan. A prefecture.</li><li>Switzerland. A *kanton*.</li></ul>',
          ),
        ),
      ),
      postal_code: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(60)),
          v.description(
            'The postal code, which is the ZIP code or equivalent. Typically required for countries with a postal code or an equivalent. See [postal code](https://en.wikipedia.org/wiki/Postal_code).',
          ),
        ),
      ),
      country_code: CountryCodeSchema,
      address_details: v.optional(
        v.pipe(
          v.partial(
            v.object({
              street_number: v.pipe(
                v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(100)),
                v.description('The street number.'),
              ),
              street_name: v.pipe(
                v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(100)),
                v.description('The street name. Just `Drury` in `Drury Lane`.'),
              ),
              street_type: v.pipe(
                v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(100)),
                v.description(
                  'The street type. For example, avenue, boulevard, road, or expressway.',
                ),
              ),
              delivery_service: v.pipe(
                v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(100)),
                v.description(
                  'The delivery service. Post office box, bag number, or post office name.',
                ),
              ),
              building_name: v.pipe(
                v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(100)),
                v.description(
                  'A named locations that represents the premise. Usually a building name or number or collection of buildings with a common name or number. For example, <code>Craven House</code>.',
                ),
              ),
              sub_building: v.pipe(
                v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(100)),
                v.description(
                  'The first-order entity below a named building or location that represents the sub-premise. Usually a single building within a collection of buildings with a common name. Can be a flat, story, floor, room, or apartment.',
                ),
              ),
            }),
          ),
          v.description(
            "The non-portable additional address details include fine-grain address information for Compliance, Risk, and other scenarios. This isn't portable with common third-party and open source applications. This can include data that is redundant with core fields. For example, `address_portable.address_line_1` is usually a combination of `address_details.street_number`, `street_name`, and `street_type`.",
          ),
        ),
      ),
    }),
    v.description(
      'The portable international postal address. Maps to [AddressValidationMetadata](https://github.com/googlei18n/libaddressinput/wiki/AddressValidationMetadata) and HTML 5.1 [Autofilling form controls: the autocomplete attribute](https://www.w3.org/TR/html51/sec-forms.html#autofilling-form-controls-the-autocomplete-attribute).',
    ),
  ),
  v.metadata({ ref: 'address_portable' }),
)

export type AddressPortable = v.InferOutput<typeof AddressPortableSchema>

export const CountryCode2Schema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^([A-Z]{2}|C2)$/), v.codePoints(2)),
    v.description(
      'The [two-character ISO 3166-1 code](/api/rest/reference/country-codes/) that identifies the country or region.<blockquote><strong>Note:</strong> The country code for Great Britain is <code>GB</code> and not <code>UK</code> as used in the top-level domain names for that country. Use the `C2` country code for China worldwide for comparable uncontrolled price (CUP) method, bank card, and cross-border transactions.</blockquote>',
    ),
  ),
  v.metadata({ ref: 'country_code-2' }),
)

export type CountryCode2 = v.InferOutput<typeof CountryCode2Schema>

export const PayerSchema = v.pipe(
  v.pipe(
    v.intersect([
      PayerBaseSchema,
      v.partial(
        v.object({
          name: v.intersect([
            NameSchema,
            v.pipe(
              v.custom<unknown>(
                (input) =>
                  !v.safeParse(v.union([v.any(), v.any(), v.any(), v.any(), v.any()]), input)
                    .success,
              ),
              v.description(
                'The name of the payer. Supports only the `given_name` and `surname` properties.',
              ),
            ),
          ]),
          phone: v.intersect([
            PhoneWithTypeSchema,
            v.pipe(
              v.any(),
              v.description(
                'The phone number of the customer. Available only when you enable the **Contact Telephone Number** option in the <a href="https://www.paypal.com/cgi-bin/customerprofileweb?cmd=_profile-website-payments">**Profile & Settings**</a> for the merchant\'s PayPal account. The `phone.phone_number` supports only `national_number`.',
              ),
            ),
          ]),
          birth_date: v.intersect([
            DateNoTimeSchema,
            v.pipe(v.any(), v.description('The birth date of the payer in `YYYY-MM-DD` format.')),
          ]),
          tax_info: v.intersect([
            TaxInfoSchema,
            v.pipe(
              v.any(),
              v.description(
                "The tax information of the payer. Required only for Brazilian payer's. Both `tax_id` and `tax_id_type` are required.",
              ),
            ),
          ]),
          address: v.intersect([
            AddressPortableSchema,
            v.pipe(
              v.custom<unknown>(
                (input) =>
                  !v.safeParse(v.union([v.any(), v.any(), v.any(), v.any()]), input).success,
              ),
              v.description(
                'The address of the payer. Supports only the `address_line_1`, `address_line_2`, `admin_area_1`, `admin_area_2`, `postal_code`, and `country_code` properties. Also referred to as the billing address of the customer.',
              ),
            ),
          ]),
        }),
      ),
    ]),
    v.description(
      'The customer who approves and pays for the order. The customer is also known as the payer.',
    ),
  ),
  v.metadata({ ref: 'payer' }),
)

export type Payer = v.InferOutput<typeof PayerSchema>

export const CurrencyCodeSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.codePoints(3)),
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
        v.pipe(
          v.string(),
          v.regex(/^((-?[0-9]+)|(-?([0-9]+)?[.][0-9]+))$/),
          v.minCodePoints(0),
          v.maxCodePoints(32),
        ),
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

export const DiscountWithBreakdownSchema = v.pipe(
  v.pipe(
    v.intersect([MoneySchema, v.object({})]),
    v.description(
      'The discount amount and currency code. For list of supported currencies and decimal precision, see the PayPal REST APIs <a href="/docs/integration/direct/rest/currency-codes/">Currency Codes</a>.',
    ),
  ),
  v.metadata({ ref: 'discount_with_breakdown' }),
)

export type DiscountWithBreakdown = v.InferOutput<typeof DiscountWithBreakdownSchema>

export const AmountBreakdownSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        item_total: v.intersect([
          MoneySchema,
          v.pipe(
            v.any(),
            v.description(
              'The subtotal for all items. Required if the request includes `purchase_units[].items[].unit_amount`. Must equal the sum of `(items[].unit_amount * items[].quantity)` for all items. <code>item_total.value</code> can not be a negative number.',
            ),
          ),
        ]),
        shipping: v.intersect([
          MoneySchema,
          v.pipe(
            v.any(),
            v.description(
              'The shipping fee for all items within a given `purchase_unit`. <code>shipping.value</code> can not be a negative number.',
            ),
          ),
        ]),
        handling: v.intersect([
          MoneySchema,
          v.pipe(
            v.any(),
            v.description(
              'The handling fee for all items within a given `purchase_unit`. <code>handling.value</code> can not be a negative number.',
            ),
          ),
        ]),
        tax_total: v.intersect([
          MoneySchema,
          v.pipe(
            v.any(),
            v.description(
              'The total tax for all items. Required if the request includes `purchase_units.items.tax`. Must equal the sum of `(items[].tax * items[].quantity)` for all items. <code>tax_total.value</code> can not be a negative number.',
            ),
          ),
        ]),
        insurance: v.intersect([
          MoneySchema,
          v.pipe(
            v.any(),
            v.description(
              'The insurance fee for all items within a given `purchase_unit`. <code>insurance.value</code> can not be a negative number.',
            ),
          ),
        ]),
        shipping_discount: v.intersect([
          MoneySchema,
          v.pipe(
            v.any(),
            v.description(
              'The shipping discount for all items within a given `purchase_unit`. <code>shipping_discount.value</code> can not be a negative number.',
            ),
          ),
        ]),
        discount: v.intersect([
          DiscountWithBreakdownSchema,
          v.pipe(
            v.any(),
            v.description(
              'The discount for all items within a given `purchase_unit`. <code>discount.value</code> can not be a negative number.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'The breakdown of the amount. Breakdown provides details such as total item amount, total tax amount, shipping, handling, insurance, and discounts, if any.',
    ),
  ),
  v.metadata({ ref: 'amount_breakdown' }),
)

export type AmountBreakdown = v.InferOutput<typeof AmountBreakdownSchema>

export const AmountWithBreakdownSchema = v.pipe(
  v.pipe(
    v.intersect([MoneySchema, v.partial(v.object({ breakdown: AmountBreakdownSchema }))]),
    v.description(
      'The total order amount with an optional breakdown that provides details, such as the total item amount, total tax amount, shipping, handling, insurance, and discounts, if any.<br/>If you specify `amount.breakdown`, the amount equals `item_total` plus `tax_total` plus `shipping` plus `handling` plus `insurance` minus `shipping_discount` minus discount.<br/>The amount must be a positive number. For listed of supported currencies and decimal precision, see the PayPal REST APIs <a href="/docs/integration/direct/rest/currency-codes/">Currency Codes</a>.',
    ),
  ),
  v.metadata({ ref: 'amount_with_breakdown' }),
)

export type AmountWithBreakdown = v.InferOutput<typeof AmountWithBreakdownSchema>

export const PayeeBaseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        email_address: v.intersect([
          EmailSchema,
          v.pipe(v.any(), v.description('The email address of merchant.')),
        ]),
        merchant_id: v.intersect([
          AccountIdSchema,
          v.pipe(v.any(), v.description('The encrypted PayPal account ID of the merchant.')),
        ]),
      }),
    ),
    v.description(
      'The details for the merchant who receives the funds and fulfills the order. The merchant is also known as the payee.',
    ),
  ),
  v.metadata({ ref: 'payee_base' }),
)

export type PayeeBase = v.InferOutput<typeof PayeeBaseSchema>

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

export const PayeeSchema = v.pipe(
  v.pipe(
    v.intersect([PayeeBaseSchema, v.object({})]),
    v.description(
      'The merchant who receives the funds and fulfills the order. The merchant is also known as the payee.',
    ),
  ),
  v.metadata({ ref: 'payee' }),
)

export type Payee = v.InferOutput<typeof PayeeSchema>

export const PlatformFeeSchema = v.pipe(
  v.pipe(
    v.object({
      amount: v.intersect([
        MoneySchema,
        v.pipe(v.any(), v.description('The fee for this transaction.')),
      ]),
      payee: v.optional(
        v.intersect([
          PayeeBaseSchema,
          v.pipe(v.any(), v.description('The recipient of the fee for this transaction.')),
        ]),
      ),
    }),
    v.description(
      'The platform or partner fee, commission, or brokerage fee that is associated with the transaction. Not a separate or isolated transaction leg from the external perspective. The platform fee is limited in scope and is always associated with the original payment for the purchase unit.',
    ),
  ),
  v.metadata({ ref: 'platform_fee' }),
)

export type PlatformFee = v.InferOutput<typeof PlatformFeeSchema>

export const DisbursementModeSchema = v.pipe(
  v.pipe(
    v.optional(v.picklist(['INSTANT', 'DELAYED']), 'INSTANT'),
    v.description('The funds that are held on behalf of the merchant.'),
  ),
  v.metadata({ ref: 'disbursement_mode' }),
)

export type DisbursementMode = v.InferOutput<typeof DisbursementModeSchema>

export const PaymentInstructionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        platform_fees: v.pipe(
          v.pipe(
            v.array(v.intersect([PlatformFeeSchema, v.any()])),
            v.minLength(0),
            v.maxLength(1),
          ),
          v.description(
            'An array of various fees, commissions, tips, or donations. This field is only applicable to merchants that been enabled for PayPal Complete Payments Platform for Marketplaces and Platforms capability.',
          ),
        ),
        disbursement_mode: v.intersect([
          DisbursementModeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The funds that are held payee by the marketplace/platform. This field is only applicable to merchants that been enabled for PayPal Complete Payments Platform for Marketplaces and Platforms capability.',
            ),
          ),
        ]),
        payee_pricing_tier_id: v.pipe(
          v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(20)),
          v.description(
            "This field is only enabled for selected merchants/partners to use and provides the ability to trigger a specific pricing rate/plan for a payment transaction. The list of eligible 'payee_pricing_tier_id' would be provided to you by your Account Manager. Specifying values other than the one provided to you by your account manager would result in an error.",
          ),
        ),
        payee_receivable_fx_rate_id: v.pipe(
          v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(4000)),
          v.description(
            'FX identifier generated returned by PayPal to be used for payment processing in order to honor FX rate (for eligible integrations) to be used when amount is settled/received into the payee account.',
          ),
        ),
      }),
    ),
    v.description(
      'Any additional payment instructions to be consider during payment processing. This processing instruction is applicable for Capturing an order or Authorizing an Order.',
    ),
  ),
  v.metadata({ ref: 'payment_instruction' }),
)

export type PaymentInstruction = v.InferOutput<typeof PaymentInstructionSchema>

export const UniversalProductCodeSchema = v.pipe(
  v.pipe(
    v.object({
      type: v.pipe(
        v.picklist(['UPC-A', 'UPC-B', 'UPC-C', 'UPC-D', 'UPC-E', 'UPC-2', 'UPC-5']),
        v.description('The Universal Product Code type.'),
      ),
      code: v.pipe(
        v.pipe(v.string(), v.regex(/^[0-9]{0,17}$/), v.minCodePoints(6), v.maxCodePoints(17)),
        v.description('The UPC product code of the item.'),
      ),
    }),
    v.description('The Universal Product Code of the item.'),
  ),
  v.metadata({ ref: 'universal_product_code' }),
)

export type UniversalProductCode = v.InferOutput<typeof UniversalProductCodeSchema>

export const PricingSchemeSchema = v.pipe(
  v.pipe(
    v.object({
      price: v.optional(
        v.intersect([
          MoneySchema,
          v.pipe(
            v.any(),
            v.description('The price the customer will be charged based on the pricing model'),
          ),
        ]),
      ),
      pricing_model: v.pipe(
        v.picklist(['FIXED', 'VARIABLE', 'AUTO_RELOAD']),
        v.description('The pricing model for the billing cycle.'),
      ),
      reload_threshold_amount: v.optional(
        v.intersect([
          MoneySchema,
          v.pipe(
            v.any(),
            v.description(
              'The threshold amount on which the reload charge would be triggered. This will be associated with the account-balance where if the account-balance goes below this amount then customer would incur reload charge.',
            ),
          ),
        ]),
      ),
    }),
    v.description('The pricing scheme details.'),
  ),
  v.metadata({ ref: 'pricing_scheme' }),
)

export type PricingScheme = v.InferOutput<typeof PricingSchemeSchema>

export const BillingCycleSchema = v.pipe(
  v.pipe(
    v.object({
      tenure_type: v.pipe(
        v.picklist(['REGULAR', 'TRIAL']),
        v.description(
          'The tenure type of the billing cycle identifies if the billing cycle is a trial(free or discounted) or regular billing cycle.',
        ),
      ),
      pricing_scheme: v.optional(
        v.intersect([
          PricingSchemeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The active pricing scheme for this billing cycle. A free trial billing cycle does not require a pricing scheme.',
            ),
          ),
        ]),
      ),
      total_cycles: v.pipe(
        v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(999)), 1),
        v.description(
          'The number of times this billing cycle gets executed. Trial billing cycles can only be executed a finite number of times (value between <code>1</code> and <code>999</code> for <code>total_cycles</code>). Regular billing cycles can be executed infinite times (value of <code>0</code> for <code>total_cycles</code>) or a finite number of times (value between <code>1</code> and <code>999</code> for <code>total_cycles</code>).',
        ),
      ),
      sequence: v.pipe(
        v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(3)), 1),
        v.description(
          'The order in which this cycle is to run among other billing cycles. For example, a trial billing cycle has a `sequence` of `1` while a regular billing cycle has a `sequence` of `2`, so that trial cycle runs before the regular cycle.',
        ),
      ),
      start_date: v.optional(
        v.intersect([
          DateNoTimeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The start date for the billing cycle, in YYYY-MM-DD. This field should be not be provided if the billing cycle starts at the time of checkout. When this field is not provided, the billing cycle amount will be included in any data validations confirming that the total provided by the merchant match the sum of individual items due at the time of checkout. Only one billing cycle (with sequence equal to 1) can have a no start date.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'The billing cycle providing details of the billing frequency, amount, duration and if the billing cycle is a free, discounted or regular billing cycle. The sequence of the billing cycle will be in the following order - free trial billing cycle(s), discounted trial billing cycle(s), regular billing cycle(s).',
    ),
  ),
  v.metadata({ ref: 'billing_cycle' }),
)

export type BillingCycle = v.InferOutput<typeof BillingCycleSchema>

export const OrderBillingPlanSchema = v.pipe(
  v.pipe(
    v.object({
      billing_cycles: v.pipe(
        v.pipe(v.array(BillingCycleSchema), v.minLength(1), v.maxLength(3)),
        v.description(
          'An array of billing cycles for trial billing and regular billing. A plan can have at most two trial cycles and only one regular cycle.',
        ),
      ),
      setup_fee: v.optional(
        v.intersect([
          MoneySchema,
          v.pipe(
            v.any(),
            v.description(
              'The setup fee for the recurring plan. Ensure its part of the item amount.',
            ),
          ),
        ]),
      ),
      name: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[A-Za-z0-9() +',.:-]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(127),
          ),
          v.description('Name of the recurring plan.'),
        ),
      ),
    }),
    v.description(
      'Metadata for merchant-managed recurring billing plans. Valid only during the saved payment method token or billing agreement creation.',
    ),
  ),
  v.metadata({ ref: 'order_billing_plan' }),
)

export type OrderBillingPlan = v.InferOutput<typeof OrderBillingPlanSchema>

export const ItemRequestSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(1), v.maxCodePoints(3000)),
        v.description(
          'The item name or title. <blockquote>This field supports up to 3000 characters, but <strong>any content beyond 127 characters (including spaces) will be truncated. The 127 character limit is reflected in the response</strong> representation of this field</blockquote>.',
        ),
      ),
      unit_amount: v.intersect([
        MoneySchema,
        v.pipe(
          v.any(),
          v.description(
            'The item price or rate per unit. If you specify <code>unit_amount</code>, <code>purchase_units[].amount.breakdown.item_total</code> is required. Must equal <code>unit_amount * quantity</code> for all items. <code>unit_amount.value</code> can not be a negative number.',
          ),
        ),
      ]),
      tax: v.optional(
        v.intersect([
          MoneySchema,
          v.pipe(
            v.any(),
            v.description(
              'The item tax for each unit. If <code>tax</code> is specified, <code>purchase_units[].amount.breakdown.tax_total</code> is required. Must equal <code>tax * quantity</code> for all items. <code>tax.value</code> can not be a negative number.',
            ),
          ),
        ]),
      ),
      quantity: v.pipe(
        v.pipe(v.string(), v.regex(/^[1-9][0-9]{0,9}$/), v.minCodePoints(0), v.maxCodePoints(10)),
        v.description('The item quantity. Must be a whole number.'),
      ),
      description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(4000)),
          v.description(
            '<blockquote>This field supports up to 4000 characters, but <strong>any content beyond 2048 characters (including spaces) will be truncated. The 2048 character limit is reflected in the response</strong> representation of this field</blockquote>.',
          ),
        ),
      ),
      sku: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(127)),
          v.description('The stock keeping unit (SKU) for the item.'),
        ),
      ),
      url: v.optional(
        v.pipe(
          v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2048)),
          v.description(
            'The URL to the item being purchased. Visible to buyer and used in buyer experiences.',
          ),
        ),
      ),
      category: v.optional(
        v.pipe(
          v.picklist(['DIGITAL_GOODS', 'PHYSICAL_GOODS', 'DONATION']),
          v.description('The item category type.'),
        ),
      ),
      image_url: v.optional(
        v.pipe(
          v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2048)),
          v.description(
            "The URL of the item's image. File type and size restrictions apply. An image that violates these restrictions will not be honored.",
          ),
        ),
      ),
      upc: v.optional(
        v.intersect([
          UniversalProductCodeSchema,
          v.pipe(v.any(), v.description('The Universal Product Code of the item.')),
        ]),
      ),
      billing_plan: v.optional(OrderBillingPlanSchema),
    }),
    v.description('The details for the items to be purchased.'),
  ),
  v.metadata({ ref: 'item_request' }),
)

export type ItemRequest = v.InferOutput<typeof ItemRequestSchema>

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

export const ShippingTypeSchema = v.pipe(
  v.pipe(
    v.optional(
      v.picklist(['SHIPPING', 'PICKUP', 'PICKUP_IN_STORE', 'PICKUP_FROM_PERSON']),
      'SHIPPING',
    ),
    v.description('A classification for the method of purchase fulfillment.'),
  ),
  v.metadata({ ref: 'shipping_type' }),
)

export type ShippingType = v.InferOutput<typeof ShippingTypeSchema>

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

export const ShippingOptionSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(
        v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(127)),
        v.description('A unique ID that identifies a payer-selected shipping option.'),
      ),
      label: v.pipe(
        v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(127)),
        v.description(
          "A description that the payer sees, which helps them choose an appropriate shipping option. For example, `Free Shipping`, `USPS Priority Shipping`, `Expédition prioritaire USPS`, or `USPS yōuxiān fā huò`. Localize this description to the payer's locale.",
        ),
      ),
      type: v.optional(
        v.intersect([
          ShippingTypeSchema,
          v.pipe(
            v.any(),
            v.description('A classification for the method of purchase fulfillment.'),
          ),
        ]),
      ),
      amount: v.optional(
        v.intersect([
          MoneySchema,
          v.pipe(v.any(), v.description('The shipping cost for the selected option.')),
        ]),
      ),
      selected: v.pipe(
        v.boolean(),
        v.description(
          'If the API request sets `selected = true`, it represents the shipping option that the payee or merchant expects to be pre-selected for the payer when they first view the `shipping.options` in the PayPal Checkout experience. As part of the response if a `shipping.option` contains `selected=true`, it represents the shipping option that the payer selected during the course of checkout with PayPal. Only one `shipping.option` can be set to `selected=true`.',
        ),
      ),
    }),
    v.description(
      'The options that the payee or merchant offers to the payer to ship or pick up their items.',
    ),
  ),
  v.metadata({ ref: 'shipping_option' }),
)

export type ShippingOption = v.InferOutput<typeof ShippingOptionSchema>

export const ShippingDetailSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.optional(
        v.intersect([
          NameSchema,
          v.pipe(
            v.custom<unknown>(
              (input) =>
                !v.safeParse(v.union([v.any(), v.any(), v.any(), v.any(), v.any(), v.any()]), input)
                  .success,
            ),
            v.description(
              'The name of the person to whom to ship the items. Supports only the `full_name` property.',
            ),
          ),
        ]),
      ),
      email_address: v.optional(
        v.intersect([
          EmailAddressSchema,
          v.pipe(
            v.any(),
            v.description(
              'The email address of the recipient of the shipped items, which may belong to either the payer, or an alternate contact, for delivery.',
            ),
          ),
        ]),
      ),
      phone_number: v.optional(
        v.intersect([
          PhoneSchema,
          v.pipe(
            v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
            v.description(
              'The phone number of the recipient of the shipped items, which may belong to either the payer, or an alternate contact, for delivery. [Format - canonical international [E.164 numbering plan](https://www.itu.int/rec/T-REC-E.164/en)]',
            ),
          ),
        ]),
      ),
      type: v.pipe(
        v.optional(
          v.picklist(['SHIPPING', 'PICKUP_IN_PERSON', 'PICKUP_IN_STORE', 'PICKUP_FROM_PERSON']),
          'SHIPPING',
        ),
        v.description(
          'A classification for the method of purchase fulfillment (e.g shipping, in-store pickup, etc). Either `type` or `options` may be present, but not both.',
        ),
      ),
      options: v.optional(
        v.pipe(
          v.pipe(
            v.array(
              v.intersect([
                ShippingOptionSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The option that the payee or merchant offers to the payer to ship or pick up their items.',
                  ),
                ),
              ]),
            ),
            v.minLength(0),
            v.maxLength(30),
          ),
          v.description(
            'An array of shipping options that the payee or merchant offers to the payer to ship or pick up their items.',
          ),
        ),
      ),
      address: v.optional(
        v.intersect([
          AddressPortableSchema,
          v.pipe(
            v.custom<unknown>(
              (input) => !v.safeParse(v.union([v.any(), v.any(), v.any(), v.any()]), input).success,
            ),
            v.description(
              'The address of the person to whom to ship the items. Supports only the `address_line_1`, `address_line_2`, `admin_area_1`, `admin_area_2`, `postal_code`, and `country_code` properties. `admin_area_1` is required for addresses located in Argentina, Brazil, China, Canada, India, Indonesia, Japan, Mexico, Thailand, and the United States.',
            ),
          ),
        ]),
      ),
    }),
    v.description('The shipping details.'),
  ),
  v.metadata({ ref: 'shipping_detail' }),
)

export type ShippingDetail = v.InferOutput<typeof ShippingDetailSchema>

export const Level2CardProcessingDataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        invoice_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[\w‘\-.,":;\!?]*$/),
            v.minCodePoints(1),
            v.maxCodePoints(127),
          ),
          v.description(
            'Use this field to pass a purchase identification value of up to 127 ASCII characters. The length of this field will be adjusted to meet network specifications (25chars for Visa and Mastercard, 17chars for Amex), and the original invoice ID will still be displayed in your existing reports.',
          ),
        ),
        tax_total: v.intersect([
          MoneySchema,
          v.pipe(
            v.any(),
            v.description(
              "Use this field to break down the amount of tax included in the total purchase amount. The value provided here will not add to the total purchase amount. The value can't be negative, and in most cases, it must be greater than zero in order to qualify for lower interchange rates. \n Value, by country, is:\n\n    UK. A county.\n    US. A state.\n    Canada. A province.\n    Japan. A prefecture.\n    Switzerland. A kanton.\n",
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'The level 2 card processing data collections. If your merchant account has been configured for Level 2 processing this field will be passed to the processor on your behalf. Please contact your PayPal Technical Account Manager to define level 2 data for your business.',
    ),
  ),
  v.metadata({ ref: 'level_2_card_processing_data' }),
)

export type Level2CardProcessingData = v.InferOutput<typeof Level2CardProcessingDataSchema>

export const ItemWithoutCategoryTaxOrAmountSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(1), v.maxCodePoints(127)),
        v.description('The item name or title.'),
      ),
      quantity: v.pipe(
        v.pipe(v.string(), v.regex(/^[1-9][0-9]{0,9}$/), v.minCodePoints(0), v.maxCodePoints(10)),
        v.description('The item quantity. Must be a whole number.'),
      ),
      description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(2048)),
          v.description('The detailed item description.'),
        ),
      ),
      sku: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(127)),
          v.description('The stock keeping unit (SKU) for the item.'),
        ),
      ),
      url: v.optional(
        v.pipe(
          v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2048)),
          v.description(
            'The URL to the item being purchased. Visible to buyer and used in buyer experiences.',
          ),
        ),
      ),
      image_url: v.optional(
        v.pipe(
          v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2048)),
          v.description(
            "The URL of the item's image. File type and size restrictions apply. An image that violates these restrictions will not be honored.",
          ),
        ),
      ),
      upc: v.optional(
        v.intersect([
          UniversalProductCodeSchema,
          v.pipe(v.any(), v.description('The Universal Product Code of the item.')),
        ]),
      ),
      billing_plan: v.optional(OrderBillingPlanSchema),
    }),
    v.description('The details for the items to be purchased.'),
  ),
  v.metadata({ ref: 'item_without_category_tax_or_amount' }),
)

export type ItemWithoutCategoryTaxOrAmount = v.InferOutput<
  typeof ItemWithoutCategoryTaxOrAmountSchema
>

export const LineItemSchema = v.pipe(
  v.pipe(
    v.intersect([
      ItemWithoutCategoryTaxOrAmountSchema,
      v.partial(
        v.object({
          unit_amount: v.intersect([
            MoneySchema,
            v.pipe(
              v.any(),
              v.description(
                'The item price or rate per unit. Must equal <code>unit_amount * quantity</code> for all items. <code>unit_amount.value</code> can not be a negative number.',
              ),
            ),
          ]),
          tax: v.intersect([
            MoneySchema,
            v.pipe(
              v.any(),
              v.description(
                'The item tax for each unit. Must equal <code>tax * quantity</code> for all items. <code>tax.value</code> can not be a negative number.',
              ),
            ),
          ]),
          commodity_code: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[a-zA-Z0-9_'.-]*$/),
              v.minCodePoints(1),
              v.maxCodePoints(12),
            ),
            v.description(
              'Code used to classify items purchased and track the total amount spent across various categories of products and services. Different corporate purchasing organizations may use different standards, but the United Nations Standard Products and Services Code (UNSPSC) is frequently used.',
            ),
          ),
          discount_amount: v.intersect([
            MoneySchema,
            v.pipe(
              v.any(),
              v.description(
                'Use this field to break down the discount amount included in the total purchase amount. The value provided here will not add to the total purchase amount. The value cannot be negative.',
              ),
            ),
          ]),
          total_amount: v.intersect([
            MoneySchema,
            v.pipe(
              v.any(),
              v.description(
                'The subtotal for all items. Must equal the sum of (items[].unit_amount * items[].quantity) for all items. item_total.value can not be a negative number.',
              ),
            ),
          ]),
          unit_of_measure: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[a-zA-Z0-9_'.-]*$/),
              v.minCodePoints(1),
              v.maxCodePoints(12),
            ),
            v.description(
              'Unit of measure is a standard used to express the magnitude of a quantity in international trade. Most commonly used (but not limited to) examples are: Acre (ACR), Ampere (AMP), Centigram (CGM), Centimetre (CMT), Cubic inch (INQ), Cubic metre (MTQ), Fluid ounce (OZA), Foot (FOT), Hour (HUR), Item (ITM), Kilogram (KGM), Kilometre (KMT), Kilowatt (KWT), Liquid gallon (GLL), Liter (LTR), Pounds (LBS), Square foot (FTK).',
            ),
          ),
        }),
      ),
    ]),
    v.description(
      'The line items for this purchase. If your merchant account has been configured for Level 3 processing this field will be passed to the processor on your behalf.',
    ),
  ),
  v.metadata({ ref: 'line_item' }),
)

export type LineItem = v.InferOutput<typeof LineItemSchema>

export const Level3CardProcessingDataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        shipping_amount: v.intersect([
          MoneySchema,
          v.pipe(
            v.any(),
            v.description(
              'Use this field to break down the shipping cost included in the total purchase amount. The value provided here will not add to the total purchase amount. The value cannot be negative.',
            ),
          ),
        ]),
        duty_amount: v.intersect([
          MoneySchema,
          v.pipe(
            v.any(),
            v.description(
              'Use this field to break down the duty amount included in the total purchase amount. The value provided here will not add to the total purchase amount. The value cannot be negative.',
            ),
          ),
        ]),
        discount_amount: v.intersect([
          MoneySchema,
          v.pipe(
            v.any(),
            v.description(
              'Use this field to break down the discount amount included in the total purchase amount. The value provided here will not add to the total purchase amount. The value cannot be negative.',
            ),
          ),
        ]),
        shipping_address: v.intersect([
          AddressPortableSchema,
          v.pipe(
            v.custom<unknown>(
              (input) => !v.safeParse(v.union([v.any(), v.any(), v.any(), v.any()]), input).success,
            ),
            v.description(
              'The address of the person to whom to ship the items. Supports only the `address_line_1`, `address_line_2`, `admin_area_1`, `admin_area_2`, `postal_code`, and `country_code` properties.',
            ),
          ),
        ]),
        ships_from_postal_code: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9_'.-]*$/),
            v.minCodePoints(1),
            v.maxCodePoints(60),
          ),
          v.description('Use this field to specify the postal code of the shipping location.'),
        ),
        line_items: v.pipe(
          v.pipe(v.array(v.intersect([LineItemSchema, v.any()])), v.minLength(1), v.maxLength(100)),
          v.description(
            'A list of the items that were purchased with this payment. If your merchant account has been configured for Level 3 processing this field will be passed to the processor on your behalf.',
          ),
        ),
      }),
    ),
    v.description(
      'The level 3 card processing data collections, If your merchant account has been configured for Level 3 processing this field will be passed to the processor on your behalf. Please contact your PayPal Technical Account Manager to define level 3 data for your business.',
    ),
  ),
  v.metadata({ ref: 'level_3_card_processing_data' }),
)

export type Level3CardProcessingData = v.InferOutput<typeof Level3CardProcessingDataSchema>

export const CardSupplementaryDataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        level_2: Level2CardProcessingDataSchema,
        level_3: Level3CardProcessingDataSchema,
      }),
    ),
    v.description(
      'Merchants and partners can add Level 2 and 3 data to payments to reduce risk and payment processing costs. For more information about processing payments, see <a href="https://developer.paypal.com/docs/checkout/advanced/processing/">checkout</a> or <a href="https://developer.paypal.com/docs/multiparty/checkout/advanced/processing/">multiparty checkout</a>.',
    ),
  ),
  v.metadata({ ref: 'card_supplementary_data' }),
)

export type CardSupplementaryData = v.InferOutput<typeof CardSupplementaryDataSchema>

export const IpAddressSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-zA-Z]|[a-zA-Z][a-zA-Z0-9\-]*[a-zA-Z0-9])\.)*([A-Za-z]|[A-Za-z][A-Za-z0-9\-]*[A-Za-z0-9])$|^\s*((([0-9A-Fa-f]{1,4}:){7}([0-9A-Fa-f]{1,4}|:))|(([0-9A-Fa-f]{1,4}:){6}(:[0-9A-Fa-f]{1,4}|((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3})|:))|(([0-9A-Fa-f]{1,4}:){5}(((:[0-9A-Fa-f]{1,4}){1,2})|:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3})|:))|(([0-9A-Fa-f]{1,4}:){4}(((:[0-9A-Fa-f]{1,4}){1,3})|((:[0-9A-Fa-f]{1,4})?:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(([0-9A-Fa-f]{1,4}:){3}(((:[0-9A-Fa-f]{1,4}){1,4})|((:[0-9A-Fa-f]{1,4}){0,2}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(([0-9A-Fa-f]{1,4}:){2}(((:[0-9A-Fa-f]{1,4}){1,5})|((:[0-9A-Fa-f]{1,4}){0,3}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(([0-9A-Fa-f]{1,4}:){1}(((:[0-9A-Fa-f]{1,4}){1,6})|((:[0-9A-Fa-f]{1,4}){0,4}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(:(((:[0-9A-Fa-f]{1,4}){1,7})|((:[0-9A-Fa-f]{1,4}){0,5}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:)))(%.+)?\s*$/,
      ),
      v.minCodePoints(7),
      v.maxCodePoints(39),
    ),
    v.description(
      'An Internet Protocol address (IP address). This address assigns a numerical label to each device that is connected to a computer network through the Internet Protocol. Supports IPv4 and IPv6 addresses.',
    ),
  ),
  v.metadata({ ref: 'ip_address' }),
)

export type IpAddress = v.InferOutput<typeof IpAddressSchema>

export const ParticipantMetadataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ip_address: v.intersect([
          IpAddressSchema,
          v.pipe(
            v.any(),
            v.description(
              "The consumer's IP address, which can be represented in either IPv4 or IPv6 format.",
            ),
          ),
        ]),
      }),
    ),
    v.description('Profile information of the sender or receiver.'),
  ),
  v.metadata({ ref: 'participant_metadata' }),
)

export type ParticipantMetadata = v.InferOutput<typeof ParticipantMetadataSchema>

export const RiskSupplementaryDataSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ customer: ParticipantMetadataSchema })),
    v.description(
      'Additional information necessary to evaluate the risk profile of a transaction.',
    ),
  ),
  v.metadata({ ref: 'risk_supplementary_data' }),
)

export type RiskSupplementaryData = v.InferOutput<typeof RiskSupplementaryDataSchema>

export const SupplementaryDataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        card: v.intersect([
          CardSupplementaryDataSchema,
          v.pipe(
            v.any(),
            v.description(
              'Merchants and partners can add Level 2 and 3 data to payments to reduce risk and payment processing costs. For more information about processing payments, see <a href="https://developer.paypal.com/docs/checkout/advanced/processing/">checkout</a> or <a href="https://developer.paypal.com/docs/multiparty/checkout/advanced/processing/">multiparty checkout</a>.',
            ),
          ),
        ]),
        risk: v.intersect([
          RiskSupplementaryDataSchema,
          v.pipe(
            v.any(),
            v.description(
              'Merchants and partners can add additional customer parameters that can help with better fraud protection and reduced risk for unbranded card payments.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Supplementary data about a payment. This object passes information that can be used to improve risk assessments and processing costs, for example, by providing Level 2 and Level 3 payment data.',
    ),
  ),
  v.metadata({ ref: 'supplementary_data' }),
)

export type SupplementaryData = v.InferOutput<typeof SupplementaryDataSchema>

export const PurchaseUnitRequestSchema = v.pipe(
  v.pipe(
    v.object({
      reference_id: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(1), v.maxCodePoints(256)),
          v.description(
            'The API caller-provided external ID for the purchase unit. Required for multiple purchase units when you must update the order through `PATCH`. If you omit this value and the order contains only one purchase unit, PayPal sets this value to `default`.',
          ),
        ),
      ),
      amount: v.intersect([
        AmountWithBreakdownSchema,
        v.pipe(
          v.any(),
          v.description(
            'The total order amount with an optional breakdown that provides details, such as the total item amount, total tax amount, shipping, handling, insurance, and discounts, if any.<br/>If you specify `amount.breakdown`, the amount equals `item_total` plus `tax_total` plus `shipping` plus `handling` plus `insurance` minus `shipping_discount` minus discount.<br/>The amount must be a positive number. The `amount.value` field supports up to 15 digits preceding the decimal. For a list of supported currencies, decimal precision, and maximum charge amount, see the PayPal REST APIs <a href="https://developer.paypal.com/api/rest/reference/currency-codes/">Currency Codes</a>.',
          ),
        ),
      ]),
      payee: v.optional(
        v.intersect([
          PayeeSchema,
          v.pipe(v.any(), v.description('The merchant who receives payment for this transaction.')),
        ]),
      ),
      payment_instruction: v.optional(PaymentInstructionSchema),
      description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(1), v.maxCodePoints(3000)),
          v.description(
            '<blockquote>This field supports up to 3,000 characters, but <strong>any content beyond 127 characters (including spaces) will be truncated. The 127 character limit is reflected in the response</strong> representation of this field.</blockquote>The purchase description. The maximum length of the character is dependent on the type of characters used. The character length is specified assuming a US ASCII character. Depending on type of character; (e.g. accented character, Japanese characters) the number of characters that that can be specified as input might not equal the permissible max length.',
          ),
        ),
      ),
      custom_id: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description(
            'The API caller-provided external ID. Used to reconcile client transactions with PayPal transactions. Appears in transaction and settlement reports but is not visible to the payer.',
          ),
        ),
      ),
      invoice_id: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(1), v.maxCodePoints(127)),
          v.description(
            "The API caller-provided external invoice number for this order. Appears in both the payer's transaction history and the emails that the payer receives. invoice_id values are required to be unique within each merchant account by default. Although the uniqueness validation is configurable, disabling this behavior will remove the account's ability to use invoice_id in other APIs as an identifier. It is highly recommended to keep a unique invoice_id for each Order.",
          ),
        ),
      ),
      soft_descriptor: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(1), v.maxCodePoints(1000)),
          v.description(
            '<blockquote>This field supports up to 127 characters, but <strong>any content beyond 22 characters (including spaces) will be truncated. The 22 character limit is reflected in the response</strong> representation of this field.</blockquote>The soft descriptor is the dynamic text used to construct the statement descriptor that appears on a payer\'s card statement.<br><br>If an Order is paid using the "PayPal Wallet", the statement descriptor will appear in following format on the payer\'s card statement: <code><var>PAYPAL_prefix</var>+(space)+<var>merchant_descriptor</var>+(space)+ <var>soft_descriptor</var></code><blockquote><strong>Note:</strong> The merchant descriptor is the descriptor of the merchant’s payment receiving preferences which can be seen by logging into the merchant account https://www.sandbox.paypal.com/businessprofile/settings/info/edit</blockquote>The <code>PAYPAL</code> prefix uses 8 characters. Only the first 22 characters will be displayed in the statement. <br>For example, if:<ul><li>The PayPal prefix toggle is <code>PAYPAL *</code>.</li><li>The merchant descriptor in the profile is <code>Janes Gift</code>.</li><li>The soft descriptor is <code>800-123-1234</code>.</li></ul>Then, the statement descriptor on the card is <code>PAYPAL * Janes Gift 80</code>.',
          ),
        ),
      ),
      items: v.optional(
        v.pipe(
          v.pipe(
            v.array(v.intersect([ItemRequestSchema, v.pipe(v.any(), v.description('The item.'))])),
            v.minLength(0),
            v.maxLength(32767),
          ),
          v.description('An array of items that the customer purchases from the merchant.'),
        ),
      ),
      shipping: v.optional(
        v.intersect([
          ShippingDetailSchema,
          v.pipe(
            v.any(),
            v.description('The name and address of the person to whom to ship the items.'),
          ),
        ]),
      ),
      supplementary_data: v.optional(
        v.intersect([
          SupplementaryDataSchema,
          v.pipe(v.any(), v.description('Contains Supplementary Data.')),
        ]),
      ),
    }),
    v.description(
      'The purchase unit request. Includes required information for the payment contract.',
    ),
  ),
  v.metadata({ ref: 'purchase_unit_request' }),
)

export type PurchaseUnitRequest = v.InferOutput<typeof PurchaseUnitRequestSchema>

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

export const UrlSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.url(), v.minCodePoints(0), v.maxCodePoints(2147483647)),
    v.description('Describes the URL.'),
  ),
  v.metadata({ ref: 'url' }),
)

export type Url = v.InferOutput<typeof UrlSchema>

export const ExperienceContextBaseSchema = v.pipe(
  v.pipe(
    v.object({
      brand_name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(127)),
          v.description(
            'The label that overrides the business name in the PayPal account on the PayPal site. The pattern is defined by an external party and supports Unicode.',
          ),
        ),
      ),
      locale: v.optional(
        v.intersect([
          LanguageSchema,
          v.pipe(
            v.any(),
            v.description(
              'The BCP 47-formatted locale of pages that the PayPal payment experience shows. PayPal supports a five-character code. For example, `da-DK`, `he-IL`, `id-ID`, `ja-JP`, `no-NO`, `pt-BR`, `ru-RU`, `sv-SE`, `th-TH`, `zh-CN`, `zh-HK`, or `zh-TW`.',
            ),
          ),
        ]),
      ),
      shipping_preference: v.pipe(
        v.optional(
          v.picklist(['GET_FROM_FILE', 'NO_SHIPPING', 'SET_PROVIDED_ADDRESS']),
          'GET_FROM_FILE',
        ),
        v.description('The location from which the shipping address is derived.'),
      ),
      return_url: v.optional(
        v.intersect([
          UrlSchema,
          v.pipe(
            v.any(),
            v.description(
              'The URL where the customer is redirected after the customer approves the payment.',
            ),
          ),
        ]),
      ),
      cancel_url: v.optional(
        v.intersect([
          UrlSchema,
          v.pipe(
            v.any(),
            v.description(
              'The URL where the customer is redirected after the customer cancels the payment.',
            ),
          ),
        ]),
      ),
    }),
    v.description('Customizes the payer experience during the approval process for the payment.'),
  ),
  v.metadata({ ref: 'experience_context_base' }),
)

export type ExperienceContextBase = v.InferOutput<typeof ExperienceContextBaseSchema>

export const InstrumentIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^[A-Za-z0-9-_.+=]+$/), v.minCodePoints(1), v.maxCodePoints(256)),
    v.description('The identifier of the instrument.'),
  ),
  v.metadata({ ref: 'instrument_id' }),
)

export type InstrumentId = v.InferOutput<typeof InstrumentIdSchema>

export const DateYearMonthSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^[0-9]{4}-(0[1-9]|1[0-2])$/), v.codePoints(7)),
    v.description(
      'The year and month, in ISO-8601 `YYYY-MM` date format. See [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
    ),
  ),
  v.metadata({ ref: 'date_year_month' }),
)

export type DateYearMonth = v.InferOutput<typeof DateYearMonthSchema>

export const CardBrandSchema = v.pipe(
  v.pipe(
    v.picklist([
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
    ]),
    v.description('The card network or brand. Applies to credit, debit, gift, and payment cards.'),
  ),
  v.metadata({ ref: 'card_brand' }),
)

export type CardBrand = v.InferOutput<typeof CardBrandSchema>

export const CardTypeSchema = v.pipe(
  v.pipe(
    v.picklist(['CREDIT', 'DEBIT', 'PREPAID', 'STORE', 'UNKNOWN']),
    v.description('Type of card. i.e Credit, Debit and so on.'),
  ),
  v.metadata({ ref: 'card_type' }),
)

export type CardType = v.InferOutput<typeof CardTypeSchema>

export const EciFlagSchema = v.pipe(
  v.pipe(
    v.picklist([
      'MASTERCARD_NON_3D_SECURE_TRANSACTION',
      'MASTERCARD_ATTEMPTED_AUTHENTICATION_TRANSACTION',
      'MASTERCARD_FULLY_AUTHENTICATED_TRANSACTION',
      'FULLY_AUTHENTICATED_TRANSACTION',
      'ATTEMPTED_AUTHENTICATION_TRANSACTION',
      'NON_3D_SECURE_TRANSACTION',
    ]),
    v.description(
      'Electronic Commerce Indicator (ECI). The ECI value is part of the 2 data elements that indicate the transaction was processed electronically. This should be passed on the authorization transaction to the Gateway/Processor.',
    ),
  ),
  v.metadata({ ref: 'eci_flag' }),
)

export type EciFlag = v.InferOutput<typeof EciFlagSchema>

export const EnrolledSchema = v.pipe(
  v.pipe(v.picklist(['Y', 'N', 'U', 'B']), v.description('Status of Authentication eligibility.')),
  v.metadata({ ref: 'enrolled' }),
)

export type Enrolled = v.InferOutput<typeof EnrolledSchema>

export const ParesStatusSchema = v.pipe(
  v.pipe(
    v.picklist(['Y', 'N', 'U', 'A', 'C', 'R', 'D', 'I']),
    v.description(
      "Transactions status result identifier. The outcome of the issuer's authentication.",
    ),
  ),
  v.metadata({ ref: 'pares_status' }),
)

export type ParesStatus = v.InferOutput<typeof ParesStatusSchema>

export const MerchantPartnerCustomerIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^[0-9a-zA-Z_-]+$/), v.minCodePoints(1), v.maxCodePoints(22)),
    v.description('The unique ID for a customer generated by PayPal.'),
  ),
  v.metadata({ ref: 'merchant_partner_customer_id' }),
)

export type MerchantPartnerCustomerId = v.InferOutput<typeof MerchantPartnerCustomerIdSchema>

export const CustomerSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: MerchantPartnerCustomerIdSchema,
        email_address: v.intersect([
          EmailSchema,
          v.pipe(
            v.any(),
            v.description(
              'Email address of the customer as provided to the merchant or on file with the merchant. Email Address is required if you are processing the transaction using PayPal Guest Processing which is offered to select partners and merchants.',
            ),
          ),
        ]),
        phone: v.intersect([
          PhoneWithTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The phone number of the customer as provided to the merchant or on file with the merchant. The `phone.phone_number` supports only `national_number`.',
            ),
          ),
        ]),
        name: v.intersect([
          NameSchema,
          v.pipe(
            v.custom<unknown>(
              (input) =>
                !v.safeParse(v.union([v.any(), v.any(), v.any(), v.any(), v.any()]), input).success,
            ),
            v.description(
              'The full name of the customer as provided to the merchant or on file with the merchant.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'This object represents a merchant’s customer, allowing them to store contact details, and track all payments associated with the same customer.',
    ),
  ),
  v.metadata({ ref: 'customer' }),
)

export type Customer = v.InferOutput<typeof CustomerSchema>

export const CardCustomerSchema = v.pipe(
  v.pipe(
    v.intersect([
      CustomerSchema,
      v.partial(
        v.object({
          merchant_customer_id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[0-9a-zA-Z-_.^*$@#]+$/),
              v.minCodePoints(1),
              v.maxCodePoints(64),
            ),
            v.description(
              'Merchants and partners may already have a data-store where their customer information is persisted. Use merchant_customer_id to associate the PayPal-generated customer.id to your representation of a customer.',
            ),
          ),
        }),
      ),
    ]),
    v.description("The details about a customer in PayPal's system of record."),
  ),
  v.metadata({ ref: 'card_customer' }),
)

export type CardCustomer = v.InferOutput<typeof CardCustomerSchema>

export const StoreInVaultInstructionSchema = v.pipe(
  v.pipe(
    v.literal('ON_SUCCESS'),
    v.description('Defines how and when the payment source gets vaulted.'),
  ),
  v.metadata({ ref: 'store_in_vault_instruction' }),
)

export type StoreInVaultInstruction = v.InferOutput<typeof StoreInVaultInstructionSchema>

export const VaultInstructionBaseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ store_in_vault: StoreInVaultInstructionSchema })),
    v.description(
      'Basic vault instruction specification that can be extended by specific payment sources that supports vaulting.',
    ),
  ),
  v.metadata({ ref: 'vault_instruction_base' }),
)

export type VaultInstructionBase = v.InferOutput<typeof VaultInstructionBaseSchema>

export const CardVerificationSchema = v.pipe(
  v.pipe(
    v.object({
      method: v.pipe(
        v.optional(
          v.picklist(['SCA_ALWAYS', 'SCA_WHEN_REQUIRED', '3D_SECURE', 'AVS_CVV']),
          'SCA_WHEN_REQUIRED',
        ),
        v.description('The method used for card verification.'),
      ),
    }),
    v.description(
      'The API caller can opt in to verify the card through PayPal offered verification services (e.g. Smart Dollar Auth, 3DS).',
    ),
  ),
  v.metadata({ ref: 'card_verification' }),
)

export type CardVerification = v.InferOutput<typeof CardVerificationSchema>

export const CardAttributesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        customer: CardCustomerSchema,
        vault: v.intersect([
          VaultInstructionBaseSchema,
          v.pipe(
            v.any(),
            v.description('Instruction to vault the card based on the specified strategy.'),
          ),
        ]),
        verification: v.intersect([
          CardVerificationSchema,
          v.pipe(
            v.any(),
            v.description(
              'Instruction to optionally verify the card based on the specified strategy.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Additional attributes associated with the use of this card.'),
  ),
  v.metadata({ ref: 'card_attributes' }),
)

export type CardAttributes = v.InferOutput<typeof CardAttributesSchema>

export const CardSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.intersect([
          InstrumentIdSchema,
          v.pipe(
            v.any(),
            v.description('The PayPal-generated ID for the card.'),
            v.metadata({ readOnly: true }),
          ),
        ]),
        name: v.pipe(
          v.pipe(v.string(), v.regex(/^.{1,300}$/), v.minCodePoints(1), v.maxCodePoints(300)),
          v.description("The card holder's name as it appears on the card."),
        ),
        number: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-9]{13,19}$/), v.minCodePoints(13), v.maxCodePoints(19)),
          v.description('The primary account number (PAN) for the payment card.'),
        ),
        expiry: v.intersect([
          DateYearMonthSchema,
          v.pipe(
            v.any(),
            v.description(
              'The card expiration year and month, in [Internet date format](https://tools.ietf.org/html/rfc3339#section-5.6) For example: 2028-04',
            ),
          ),
        ]),
        security_code: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-9]{3,4}$/), v.minCodePoints(3), v.maxCodePoints(4)),
          v.description(
            'The three- or four-digit security code of the card. Also known as the CVV, CVC, CVN, CVE, or CID. This parameter cannot be present in the request when `payment_initiator=MERCHANT`.',
          ),
        ),
        last_digits: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-9]{2,4}$/), v.minCodePoints(2), v.maxCodePoints(4)),
          v.description('The last digits of the payment card.'),
          v.metadata({ readOnly: true }),
        ),
        card_type: v.intersect([
          CardBrandSchema,
          v.pipe(
            v.any(),
            v.description(
              'The card brand or network. Typically used in the response. <b>DEPRECATED</b><br><table><tr><th>See</th></tr><tr><td>type</td></tr></table>',
            ),
            v.metadata({ deprecated: true, readOnly: true }),
          ),
        ]),
        type: v.intersect([
          CardTypeSchema,
          v.pipe(v.any(), v.description('The payment card type.')),
        ]),
        brand: v.intersect([
          CardBrandSchema,
          v.pipe(
            v.any(),
            v.description('The card brand or network. Typically used in the response.'),
          ),
        ]),
        billing_address: v.intersect([
          AddressPortableSchema,
          v.pipe(
            v.custom<unknown>(
              (input) => !v.safeParse(v.union([v.any(), v.any(), v.any(), v.any()]), input).success,
            ),
            v.description(
              'The billing address for this card. Supports only the `address_line_1`, `address_line_2`, `admin_area_1`, `admin_area_2`, `postal_code`, and `country_code` properties.',
            ),
          ),
        ]),
        attributes: v.intersect([
          CardAttributesSchema,
          v.pipe(
            v.any(),
            v.description('Additional attributes associated with the use of this card.'),
          ),
        ]),
      }),
    ),
    v.description('The payment card to use to fund a payment. Can be a credit or debit card.'),
  ),
  v.metadata({ ref: 'card' }),
)

export type Card = v.InferOutput<typeof CardSchema>

export const VaultIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^[0-9a-zA-Z_-]+$/), v.minCodePoints(1), v.maxCodePoints(255)),
    v.description(
      "The PayPal-generated ID for the vaulted payment source. This ID should be stored on the merchant's server so the saved payment source can be used for future transactions.",
    ),
  ),
  v.metadata({ ref: 'vault_id' }),
)

export type VaultId = v.InferOutput<typeof VaultIdSchema>

export const SingleUseTokenSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^[0-9a-zA-Z_-]+$/), v.minCodePoints(1), v.maxCodePoints(255)),
    v.description(
      'The PayPal-generated, short-lived, one-time-use token, used to communicate payment information to PayPal for transaction processing.',
    ),
  ),
  v.metadata({ ref: 'single_use_token' }),
)

export type SingleUseToken = v.InferOutput<typeof SingleUseTokenSchema>

export const PaymentInitiatorSchema = v.pipe(
  v.pipe(
    v.picklist(['CUSTOMER', 'MERCHANT']),
    v.description('The person or party who initiated or triggered the payment.'),
  ),
  v.metadata({ ref: 'payment_initiator' }),
)

export type PaymentInitiator = v.InferOutput<typeof PaymentInitiatorSchema>

export const StoredPaymentSourcePaymentTypeSchema = v.pipe(
  v.pipe(
    v.picklist(['ONE_TIME', 'RECURRING', 'UNSCHEDULED']),
    v.description('Indicates the type of the stored payment_source payment.'),
  ),
  v.metadata({ ref: 'stored_payment_source_payment_type' }),
)

export type StoredPaymentSourcePaymentType = v.InferOutput<
  typeof StoredPaymentSourcePaymentTypeSchema
>

export const StoredPaymentSourceUsageTypeSchema = v.pipe(
  v.pipe(
    v.optional(v.picklist(['FIRST', 'SUBSEQUENT', 'DERIVED']), 'DERIVED'),
    v.description(
      'Indicates if this is a `first` or `subsequent` payment using a stored payment source (also referred to as stored credential or card on file).',
    ),
  ),
  v.metadata({ ref: 'stored_payment_source_usage_type' }),
)

export type StoredPaymentSourceUsageType = v.InferOutput<typeof StoredPaymentSourceUsageTypeSchema>

export const NetworkTransactionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9-_@.:&+=*^'~#!$%()]+$/),
            v.minCodePoints(9),
            v.maxCodePoints(36),
          ),
          v.description(
            'Transaction reference id returned by the scheme. For Visa and Amex, this is the "Tran id" field in response. For MasterCard, this is the "BankNet reference id" field in response. For Discover, this is the "NRID" field in response. The pattern we expect for this field from Visa/Amex/CB/Discover is numeric, Mastercard/BNPP is alphanumeric and Paysecure is alphanumeric with special character -.',
          ),
        ),
        date: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-9]+$/), v.codePoints(4)),
          v.description(
            'The date that the transaction was authorized by the scheme. This field may not be returned for all networks. MasterCard refers to this field as "BankNet reference date". For some specific networks, such as MasterCard and Discover, this date field is mandatory when the `previous_network_transaction_reference_id` is passed.',
          ),
        ),
        network: v.intersect([
          CardBrandSchema,
          v.pipe(
            v.any(),
            v.description('Name of the card network through which the transaction was routed.'),
          ),
        ]),
        acquirer_reference_number: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]+$/), v.minCodePoints(1), v.maxCodePoints(36)),
          v.description(
            'Reference ID issued for the card transaction. This ID can be used to track the transaction across processors, card brands and issuing banks.',
          ),
        ),
      }),
    ),
    v.description('Reference values used by the card network to identify a transaction.'),
  ),
  v.metadata({ ref: 'network_transaction' }),
)

export type NetworkTransaction = v.InferOutput<typeof NetworkTransactionSchema>

export const NetworkTransactionReferenceSchema = v.pipe(
  v.pipe(
    NetworkTransactionSchema,
    v.description('Reference values used by the card network to identify a transaction.'),
  ),
  v.metadata({ ref: 'network_transaction_reference' }),
)

export type NetworkTransactionReference = v.InferOutput<typeof NetworkTransactionReferenceSchema>

export const CardStoredCredentialSchema = v.pipe(
  v.pipe(
    v.object({
      payment_initiator: PaymentInitiatorSchema,
      payment_type: StoredPaymentSourcePaymentTypeSchema,
      usage: v.optional(StoredPaymentSourceUsageTypeSchema),
      previous_network_transaction_reference: v.optional(NetworkTransactionReferenceSchema),
    }),
    v.description(
      'Provides additional details to process a payment using a `card` that has been stored or is intended to be stored (also referred to as stored_credential or card-on-file).<br/>Parameter compatibility:<br/><ul><li>`payment_type=ONE_TIME` is compatible only with `payment_initiator=CUSTOMER`.</li><li>`usage=FIRST` is compatible only with `payment_initiator=CUSTOMER`.</li><li>`previous_transaction_reference` or `previous_network_transaction_reference` is compatible only with `payment_initiator=MERCHANT`.</li><li>Only one of the parameters - `previous_transaction_reference` and `previous_network_transaction_reference` - can be present in the request.</li></ul>',
    ),
  ),
  v.metadata({ ref: 'card_stored_credential' }),
)

export type CardStoredCredential = v.InferOutput<typeof CardStoredCredentialSchema>

export const NetworkTokenRequestSchema = v.pipe(
  v.pipe(
    v.object({
      number: v.pipe(
        v.pipe(v.string(), v.regex(/^[0-9]{13,19}$/), v.minCodePoints(13), v.maxCodePoints(19)),
        v.description('Third party network token number.'),
      ),
      expiry: v.intersect([
        DateYearMonthSchema,
        v.pipe(
          v.any(),
          v.description(
            'The card expiration year and month, in [Internet date format](https://tools.ietf.org/html/rfc3339#section-5.6).',
          ),
        ),
      ]),
      cryptogram: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(28), v.maxCodePoints(32)),
          v.description(
            "An Encrypted one-time use value that's sent along with Network Token. This field is not required to be present for recurring transactions.",
          ),
        ),
      ),
      eci_flag: v.optional(EciFlagSchema),
      token_requestor_id: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[0-9A-Z_]+$/), v.minCodePoints(1), v.maxCodePoints(11)),
          v.description(
            'A TRID, or a Token Requestor ID, is an identifier used by merchants to request network tokens from card networks. A TRID is a precursor to obtaining a network token for a credit card primary account number (PAN), and will aid in enabling secure card on file (COF) payments and reducing fraud.',
          ),
        ),
      ),
    }),
    v.description('The Third Party Network token used to fund a payment.'),
  ),
  v.metadata({ ref: 'network_token_request' }),
)

export type NetworkTokenRequest = v.InferOutput<typeof NetworkTokenRequestSchema>

export const CardExperienceContextSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        return_url: v.intersect([
          UrlSchema,
          v.pipe(
            v.pipe(v.string(), v.url(), v.minCodePoints(10), v.maxCodePoints(4000)),
            v.description(
              'The URL where the customer will be redirected upon successfully completing the 3DS challenge.',
            ),
          ),
        ]),
        cancel_url: v.intersect([
          UrlSchema,
          v.pipe(
            v.pipe(v.string(), v.url(), v.minCodePoints(10), v.maxCodePoints(4000)),
            v.description(
              'The URL where the customer will be redirected upon cancelling the 3DS challenge.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Customizes the payer experience during the 3DS Approval for payment.'),
  ),
  v.metadata({ ref: 'card_experience_context' }),
)

export type CardExperienceContext = v.InferOutput<typeof CardExperienceContextSchema>

export const CardRequestSchema = v.pipe(
  v.pipe(
    v.intersect([
      v.intersect([
        CardSchema,
        v.custom<unknown>(
          (input) =>
            !v.safeParse(v.union([v.any(), v.any(), v.any(), v.any(), v.any()]), input).success,
        ),
      ]),
      v.partial(
        v.object({
          vault_id: v.intersect([
            VaultIdSchema,
            v.pipe(
              v.any(),
              v.description(
                "The PayPal-generated ID for the saved card payment source. Typically stored on the merchant's server.",
              ),
            ),
          ]),
          single_use_token: v.intersect([
            SingleUseTokenSchema,
            v.pipe(
              v.any(),
              v.description(
                'The PayPal-generated, short-lived, one-time-use token, used to communicate payment information to PayPal for transaction processing.',
              ),
            ),
          ]),
          stored_credential: CardStoredCredentialSchema,
          network_token: v.intersect([
            NetworkTokenRequestSchema,
            v.pipe(
              v.any(),
              v.description(
                'A 3rd party network token refers to a network token that the merchant provisions from and vaults with an external TSP (Token Service Provider) other than PayPal.',
              ),
            ),
          ]),
          experience_context: v.intersect([CardExperienceContextSchema, v.any()]),
        }),
      ),
    ]),
    v.description(
      'The payment card to use to fund a payment. Can be a credit or debit card.<blockquote><strong>Note:</strong> Passing card number, cvv and expiry directly via the API requires <a href="https://www.pcisecuritystandards.org/pci_security/completing_self_assessment"> PCI SAQ D compliance</a>. <br>*PayPal offers a mechanism by which you do not have to take on the <strong>PCI SAQ D</strong> burden by using hosted fields - refer to <a href="https://developer.paypal.com/docs/checkout/advanced/integrate/">this Integration Guide</a>*.</blockquote>',
    ),
  ),
  v.metadata({ ref: 'card_request' }),
)

export type CardRequest = v.InferOutput<typeof CardRequestSchema>

export const TokenSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(
        v.pipe(v.string(), v.regex(/^[0-9a-zA-Z_-]+$/), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('The PayPal-generated ID for the token.'),
      ),
      type: v.pipe(
        v.literal('BILLING_AGREEMENT'),
        v.description('The tokenization method that generated the ID.'),
      ),
    }),
    v.description('The tokenized payment source to fund a payment.'),
  ),
  v.metadata({ ref: 'token' }),
)

export type Token = v.InferOutput<typeof TokenSchema>

export const V3VaultInstructionBaseSchema = v.pipe(
  v.pipe(
    v.object({ store_in_vault: StoreInVaultInstructionSchema }),
    v.description(
      'Base vaulting specification. The object can be extended for specific use cases within each payment_source that supports vaulting.',
    ),
  ),
  v.metadata({ ref: 'v3_vault_instruction_base' }),
)

export type V3VaultInstructionBase = v.InferOutput<typeof V3VaultInstructionBaseSchema>

export const PayeePaymentMethodPreferenceSchema = v.pipe(
  v.pipe(
    v.optional(v.picklist(['UNRESTRICTED', 'IMMEDIATE_PAYMENT_REQUIRED']), 'UNRESTRICTED'),
    v.description('The merchant-preferred payment methods.'),
  ),
  v.metadata({ ref: 'payee_payment_method_preference' }),
)

export type PayeePaymentMethodPreference = v.InferOutput<typeof PayeePaymentMethodPreferenceSchema>

export const PaypalWalletCustomerSchema = v.pipe(
  v.pipe(
    v.intersect([
      CustomerSchema,
      v.partial(
        v.object({
          merchant_customer_id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[0-9a-zA-Z-_.^*$@#]+$/),
              v.minCodePoints(1),
              v.maxCodePoints(64),
            ),
            v.description(
              'Merchants and partners may already have a data-store where their customer information is persisted. Use merchant_customer_id to associate the PayPal-generated customer.id to your representation of a customer.',
            ),
          ),
        }),
      ),
    ]),
    v.description("The details about a customer in PayPal's system of record."),
  ),
  v.metadata({ ref: 'paypal_wallet_customer' }),
)

export type PaypalWalletCustomer = v.InferOutput<typeof PaypalWalletCustomerSchema>

export const AccountId2Schema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^[2-9A-HJ-NP-Z]{13}$/), v.codePoints(13)),
    v.description(
      'The PayPal payer ID, which is a masked version of the PayPal account number intended for use with third parties. The account number is reversibly encrypted and a proprietary variant of Base32 is used to encode the result.',
    ),
  ),
  v.metadata({ ref: 'account_id-2' }),
)

export type AccountId2 = v.InferOutput<typeof AccountId2Schema>

export const VaultPaypalWalletBaseSchema = v.pipe(
  v.pipe(
    v.intersect([
      VaultInstructionBaseSchema,
      v.object({
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(1), v.maxCodePoints(128)),
            v.description(
              'The description displayed to PayPal consumer on the approval flow for PayPal, as well as on the PayPal payment token management experience on PayPal.com.',
            ),
          ),
        ),
        usage_pattern: v.optional(
          v.pipe(
            v.picklist([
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
            ]),
            v.description('Expected business/pricing model for the billing agreement.'),
          ),
        ),
        shipping: v.optional(
          v.intersect([
            ShippingDetailSchema,
            v.pipe(
              v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
              v.description('The shipping address for the Payer.'),
            ),
          ]),
        ),
        usage_type: v.optional(
          v.pipe(
            v.picklist(['MERCHANT', 'PLATFORM']),
            v.description('The usage type associated with the PayPal payment token.'),
          ),
        ),
        customer_type: v.pipe(
          v.optional(v.picklist(['CONSUMER', 'BUSINESS']), 'CONSUMER'),
          v.description(
            'The customer type associated with the PayPal payment token. This is to indicate whether the customer acting on the merchant / platform is either a business or a consumer.',
          ),
        ),
        permit_multiple_payment_tokens: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Create multiple payment tokens for the same payer, merchant/platform combination. Use this when the customer has not logged in at merchant/platform. The payment token thus generated, can then also be used to create the customer account at merchant/platform. Use this also when multiple payment tokens are required for the same payer, different customer at merchant/platform. This helps to identify customers distinctly even though they may share the same PayPal account. This only applies to PayPal payment source.',
          ),
        ),
      }),
    ]),
    v.description(
      'Resource consolidating common request and response attributes for vaulting PayPal Wallet.',
    ),
  ),
  v.metadata({ ref: 'vault_paypal_wallet_base' }),
)

export type VaultPaypalWalletBase = v.InferOutput<typeof VaultPaypalWalletBaseSchema>

export const ChargePatternSchema = v.pipe(
  v.pipe(
    v.picklist([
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
    ]),
    v.description('Expected business/pricing model for the billing agreement.'),
  ),
  v.metadata({ ref: 'charge_pattern' }),
)

export type ChargePattern = v.InferOutput<typeof ChargePatternSchema>

export const PaypalWalletAttributesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        customer: PaypalWalletCustomerSchema,
        vault: v.intersect([
          VaultPaypalWalletBaseSchema,
          v.pipe(
            v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
            v.description(
              'Attributes used to provide the instructions during vaulting of the PayPal Wallet.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Additional attributes associated with the use of this PayPal Wallet.'),
  ),
  v.metadata({ ref: 'paypal_wallet_attributes' }),
)

export type PaypalWalletAttributes = v.InferOutput<typeof PaypalWalletAttributesSchema>

export const NativeAppContextSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        os_type: v.pipe(
          v.picklist(['ANDROID', 'IOS', 'OTHER']),
          v.description('Operating System type of the device that the buyer is using.'),
          v.metadata({ readOnly: true }),
        ),
        os_version: v.pipe(
          v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description('Operating System version of the device that the buyer is using.'),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description(
      "Merchant provided, buyer's native app preferences to app switch to the PayPal consumer app.",
    ),
  ),
  v.metadata({ ref: 'native_app_context' }),
)

export type NativeAppContext = v.InferOutput<typeof NativeAppContextSchema>

export const MobileWebContextSchema = v.pipe(
  v.pipe(
    v.object({
      return_flow: v.pipe(
        v.optional(v.picklist(['AUTO', 'MANUAL']), 'AUTO'),
        v.description(
          'Merchant preference on how the buyer can navigate back to merchant website post approving the transaction on the PayPal App.',
        ),
        v.metadata({ readOnly: true }),
      ),
      buyer_user_agent: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(512)),
          v.description(
            "User agent from the request originating from the buyer's device. This will be used to identify the buyer's operating system and browser versions. NOTE: Merchants must not alter or modify the buyer's device user agent.",
          ),
        ),
      ),
    }),
    v.description("Buyer's mobile web browser context to app switch to the PayPal consumer app."),
  ),
  v.metadata({ ref: 'mobile_web_context' }),
)

export type MobileWebContext = v.InferOutput<typeof MobileWebContextSchema>

export const AppSwitchContextSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ native_app: NativeAppContextSchema, mobile_web: MobileWebContextSchema })),
    v.description(
      "Merchant provided details of the native app or mobile web browser to facilitate buyer's app switch to the PayPal consumer app.",
    ),
  ),
  v.metadata({ ref: 'app_switch_context' }),
)

export type AppSwitchContext = v.InferOutput<typeof AppSwitchContextSchema>

export const BillingAgreementIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]+$/), v.minCodePoints(2), v.maxCodePoints(128)),
    v.description(
      'The PayPal billing agreement ID. References an approved recurring payment for goods or services.',
    ),
  ),
  v.metadata({ ref: 'billing_agreement_id' }),
)

export type BillingAgreementId = v.InferOutput<typeof BillingAgreementIdSchema>

export const CallbackConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      callback_events: v.pipe(
        v.pipe(
          v.array(
            v.pipe(
              v.picklist(['SHIPPING_ADDRESS', 'SHIPPING_OPTIONS']),
              v.description('CallBack event.'),
            ),
          ),
          v.minLength(1),
          v.maxLength(5),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description(
          'An array of callback events merchant can subscribe to for the corresponding callback url.',
        ),
      ),
      callback_url: v.pipe(
        v.pipe(v.string(), v.url(), v.minCodePoints(10), v.maxCodePoints(2040)),
        v.description(
          'Merchant provided CallBack url.PayPal/Venmo will use this url to call the merchant back when the events occur .PayPal/Venmo expects a secured url usually in the https format.merchant can append the cart id or other params part of the url as query or path params.',
        ),
      ),
    }),
    v.description('CallBack Configuration that the merchant can provide to PayPal/Venmo.'),
  ),
  v.metadata({ ref: 'callback_configuration' }),
)

export type CallbackConfiguration = v.InferOutput<typeof CallbackConfigurationSchema>

export const PaypalWalletExperienceContextSchema = v.pipe(
  v.pipe(
    v.object({
      brand_name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(127)),
          v.description(
            'The label that overrides the business name in the PayPal account on the PayPal site. The pattern is defined by an external party and supports Unicode.',
          ),
        ),
      ),
      locale: v.optional(
        v.intersect([
          LanguageSchema,
          v.pipe(
            v.any(),
            v.description(
              'The BCP 47-formatted locale of pages that the PayPal payment experience shows. PayPal supports a five-character code. For example, `da-DK`, `he-IL`, `id-ID`, `ja-JP`, `no-NO`, `pt-BR`, `ru-RU`, `sv-SE`, `th-TH`, `zh-CN`, `zh-HK`, or `zh-TW`.',
            ),
          ),
        ]),
      ),
      shipping_preference: v.pipe(
        v.optional(
          v.picklist(['GET_FROM_FILE', 'NO_SHIPPING', 'SET_PROVIDED_ADDRESS']),
          'GET_FROM_FILE',
        ),
        v.description('The location from which the shipping address is derived.'),
      ),
      contact_preference: v.pipe(
        v.optional(
          v.picklist(['NO_CONTACT_INFO', 'UPDATE_CONTACT_INFO', 'RETAIN_CONTACT_INFO']),
          'NO_CONTACT_INFO',
        ),
        v.description(
          "The preference to display the contact information (buyer’s shipping email & phone number) on PayPal's checkout for easy merchant-buyer communication.",
        ),
      ),
      return_url: v.optional(
        v.intersect([
          UrlSchema,
          v.pipe(
            v.any(),
            v.description(
              'The URL where the customer will be redirected upon approving a payment.',
            ),
          ),
        ]),
      ),
      cancel_url: v.optional(
        v.intersect([
          UrlSchema,
          v.pipe(
            v.any(),
            v.description(
              'The URL where the customer will be redirected upon cancelling the payment approval.',
            ),
          ),
        ]),
      ),
      app_switch_context: v.optional(
        v.intersect([
          AppSwitchContextSchema,
          v.pipe(
            v.any(),
            v.description(
              'Merchants can use this to switch buyers from their website/application to the PayPal consumer app to review and approve the transaction.',
            ),
          ),
        ]),
      ),
      landing_page: v.pipe(
        v.optional(
          v.picklist(['LOGIN', 'GUEST_CHECKOUT', 'NO_PREFERENCE', 'BILLING']),
          'NO_PREFERENCE',
        ),
        v.description('The type of landing page to show on the PayPal site for customer checkout.'),
      ),
      user_action: v.pipe(
        v.optional(v.picklist(['CONTINUE', 'PAY_NOW']), 'CONTINUE'),
        v.description(
          'Configures a <strong>Continue</strong> or <strong>Pay Now</strong> checkout flow.',
        ),
      ),
      payment_method_preference: v.pipe(
        v.optional(v.picklist(['UNRESTRICTED', 'IMMEDIATE_PAYMENT_REQUIRED']), 'UNRESTRICTED'),
        v.description('The merchant-preferred payment methods.'),
      ),
      order_update_callback_config: v.optional(
        v.intersect([
          CallbackConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              "Merchant provided Order Update callback configuration for PayPal Wallet.PayPal will call back merchant when the specified event occurs.we recommend merchants to pass both the shipping_options and shipping_address callback events. Not supported when `shipping.type` is specified or when 'application_context.shipping_preference' is set as 'NO_SHIPPING' or 'SET_PROVIDED_ADDRESS'.",
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'Customizes the payer experience during the approval process for payment with PayPal.<blockquote><strong>Note:</strong> Partners and Marketplaces might configure <code>brand_name</code> and <code>shipping_preference</code> during partner account setup, which overrides the request values.</blockquote>',
    ),
  ),
  v.metadata({ ref: 'paypal_wallet_experience_context' }),
)

export type PaypalWalletExperienceContext = v.InferOutput<
  typeof PaypalWalletExperienceContextSchema
>

export const PaypalWalletStoredCredentialSchema = v.pipe(
  v.pipe(
    v.object({
      payment_initiator: PaymentInitiatorSchema,
      charge_pattern: v.optional(
        v.intersect([
          ChargePatternSchema,
          v.pipe(
            v.any(),
            v.description(
              'DEPRECATED. Expected business/pricing model for the billing agreement, Please use usage_pattern instead. <b>DEPRECATED</b><br><table><tr><th>See</th></tr><tr><td>usage_pattern</td></tr></table>',
            ),
            v.metadata({ deprecated: true }),
          ),
        ]),
      ),
      usage_pattern: v.optional(ChargePatternSchema),
      usage: v.optional(StoredPaymentSourceUsageTypeSchema),
    }),
    v.description(
      'Provides additional details to process a payment using the PayPal wallet billing agreement or a vaulted payment method that has been stored or is intended to be stored.',
    ),
  ),
  v.metadata({ ref: 'paypal_wallet_stored_credential' }),
)

export type PaypalWalletStoredCredential = v.InferOutput<typeof PaypalWalletStoredCredentialSchema>

export const PaypalWalletSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        vault_id: v.intersect([
          VaultIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The PayPal-generated ID for the payment_source stored within the Vault.',
            ),
          ),
        ]),
        email_address: v.intersect([
          EmailSchema,
          v.pipe(v.any(), v.description('The email address of the PayPal account holder.')),
        ]),
        name: v.intersect([
          NameSchema,
          v.pipe(
            v.custom<unknown>(
              (input) =>
                !v.safeParse(v.union([v.any(), v.any(), v.any(), v.any(), v.any()]), input).success,
            ),
            v.description(
              'The name of the PayPal account holder. Supports only the `given_name` and `surname` properties.',
            ),
          ),
        ]),
        phone: v.intersect([
          PhoneWithTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The phone number of the customer. Available only when you enable the **Contact Telephone Number** option in the <a href="https://www.paypal.com/cgi-bin/customerprofileweb?cmd=_profile-website-payments">**Profile & Settings**</a> for the merchant\'s PayPal account. The `phone.phone_number` supports only `national_number`.',
            ),
          ),
        ]),
        birth_date: v.intersect([
          DateNoTimeSchema,
          v.pipe(
            v.any(),
            v.description('The birth date of the PayPal account holder in `YYYY-MM-DD` format.'),
          ),
        ]),
        tax_info: v.intersect([
          TaxInfoSchema,
          v.pipe(
            v.any(),
            v.description(
              "The tax information of the PayPal account holder. Required only for Brazilian PayPal account holder's. Both `tax_id` and `tax_id_type` are required.",
            ),
          ),
        ]),
        address: v.intersect([
          AddressPortableSchema,
          v.pipe(
            v.custom<unknown>(
              (input) => !v.safeParse(v.union([v.any(), v.any(), v.any(), v.any()]), input).success,
            ),
            v.description(
              'The address of the PayPal account holder. Supports only the `address_line_1`, `address_line_2`, `admin_area_1`, `admin_area_2`, `postal_code`, and `country_code` properties. Also referred to as the billing address of the customer.',
            ),
          ),
        ]),
        attributes: v.intersect([
          PaypalWalletAttributesSchema,
          v.pipe(
            v.any(),
            v.description('Additional attributes associated with the use of this wallet.'),
          ),
        ]),
        experience_context: PaypalWalletExperienceContextSchema,
        billing_agreement_id: BillingAgreementIdSchema,
        stored_credential: PaypalWalletStoredCredentialSchema,
      }),
    ),
    v.description('A resource that identifies a PayPal Wallet is used for payment.'),
  ),
  v.metadata({ ref: 'paypal_wallet' }),
)

export type PaypalWallet = v.InferOutput<typeof PaypalWalletSchema>

export const FullNameSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(3), v.maxCodePoints(300)),
    v.description('The full name representation like Mr J Smith.'),
  ),
  v.metadata({ ref: 'full_name' }),
)

export type FullName = v.InferOutput<typeof FullNameSchema>

export const BancontactRequestSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.intersect([
        FullNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the account holder associated with this payment method.'),
        ),
      ]),
      country_code: v.intersect([
        CountryCode2Schema,
        v.pipe(v.any(), v.description('The two-character ISO 3166-1 country code.')),
      ]),
      experience_context: v.optional(
        v.intersect([
          ExperienceContextBaseSchema,
          v.pipe(
            v.any(),
            v.description(
              'Customizes the payer experience during the approval process for the payment.',
            ),
          ),
        ]),
      ),
    }),
    v.description('Information needed to pay using Bancontact.'),
  ),
  v.metadata({ ref: 'bancontact_request' }),
)

export type BancontactRequest = v.InferOutput<typeof BancontactRequestSchema>

export const BlikExperienceContextSchema = v.pipe(
  v.pipe(
    v.intersect([
      ExperienceContextBaseSchema,
      v.partial(
        v.object({
          consumer_ip: v.intersect([
            IpAddressSchema,
            v.pipe(
              v.any(),
              v.description('The IP address of the consumer. It could be either IPv4 or IPv6.'),
            ),
          ]),
          consumer_user_agent: v.pipe(
            v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(256)),
            v.description(
              "The payer's User Agent. For example, Mozilla/5.0 (Macintosh; Intel Mac OS X x.y; rv:42.0).",
            ),
          ),
        }),
      ),
    ]),
    v.description(
      'Customizes the payer experience during the approval process for the BLIK payment.',
    ),
  ),
  v.metadata({ ref: 'blik_experience_context' }),
)

export type BlikExperienceContext = v.InferOutput<typeof BlikExperienceContextSchema>

export const BlikSeamlessSchema = v.pipe(
  v.pipe(
    v.object({
      auth_code: v.pipe(
        v.pipe(v.string(), v.regex(/^[0-9]{6}$/), v.codePoints(6)),
        v.description('The 6-digit code used to authenticate a consumer within BLIK.'),
      ),
    }),
    v.description('Information used to pay using BLIK level_0 flow.'),
  ),
  v.metadata({ ref: 'blik_seamless' }),
)

export type BlikSeamless = v.InferOutput<typeof BlikSeamlessSchema>

export const BlikOneClickSchema = v.pipe(
  v.pipe(
    v.object({
      auth_code: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[0-9]{6}$/), v.codePoints(6)),
          v.description('The 6-digit code used to authenticate a consumer within BLIK.'),
        ),
      ),
      consumer_reference: v.pipe(
        v.pipe(v.string(), v.regex(/^[ -~]{3,64}$/), v.minCodePoints(3), v.maxCodePoints(64)),
        v.description(
          'The merchant generated, unique reference serving as a primary identifier for accounts connected between Blik and a merchant.',
        ),
      ),
      alias_label: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[ -~]{8,35}$/), v.minCodePoints(8), v.maxCodePoints(35)),
          v.description(
            'A bank defined identifier used as a display name to allow the payer to differentiate between multiple registered bank accounts.',
          ),
        ),
      ),
      alias_key: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[0-9]+$/), v.minCodePoints(1), v.maxCodePoints(19)),
          v.description(
            'A Blik-defined identifier for a specific Blik-enabled bank account that is associated with a given merchant. Used only in conjunction with a Consumer Reference.',
          ),
        ),
      ),
    }),
    v.description('Information used to pay using BLIK one-click flow.'),
  ),
  v.metadata({ ref: 'blik_one_click' }),
)

export type BlikOneClick = v.InferOutput<typeof BlikOneClickSchema>

export const BlikRequestSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.intersect([
        FullNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the account holder associated with this payment method.'),
        ),
      ]),
      country_code: v.intersect([
        CountryCode2Schema,
        v.pipe(v.any(), v.description('The two-character ISO 3166-1 country code.')),
      ]),
      email: v.optional(
        v.intersect([
          EmailAddressSchema,
          v.pipe(
            v.any(),
            v.description(
              'The email address of the account holder associated with this payment method.',
            ),
          ),
        ]),
      ),
      experience_context: v.optional(
        v.intersect([
          BlikExperienceContextSchema,
          v.pipe(
            v.any(),
            v.description(
              'Customizes the payer experience during the approval process for the payment.',
            ),
          ),
        ]),
      ),
      level_0: v.optional(
        v.intersect([
          BlikSeamlessSchema,
          v.pipe(v.any(), v.description('The level_0 integration flow object.')),
        ]),
      ),
      one_click: v.optional(
        v.intersect([
          BlikOneClickSchema,
          v.pipe(v.any(), v.description('The one-click integration flow object.')),
        ]),
      ),
    }),
    v.description('Information needed to pay using BLIK.'),
  ),
  v.metadata({ ref: 'blik_request' }),
)

export type BlikRequest = v.InferOutput<typeof BlikRequestSchema>

export const EpsRequestSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.intersect([
        FullNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the account holder associated with this payment method.'),
        ),
      ]),
      country_code: v.intersect([
        CountryCode2Schema,
        v.pipe(v.any(), v.description('The two-character ISO 3166-1 country code.')),
      ]),
      experience_context: v.optional(
        v.intersect([
          ExperienceContextBaseSchema,
          v.pipe(
            v.any(),
            v.description(
              'Customizes the payer experience during the approval process for the payment.',
            ),
          ),
        ]),
      ),
    }),
    v.description('Information needed to pay using eps.'),
  ),
  v.metadata({ ref: 'eps_request' }),
)

export type EpsRequest = v.InferOutput<typeof EpsRequestSchema>

export const GiropayRequestSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.intersect([
        FullNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the account holder associated with this payment method.'),
        ),
      ]),
      country_code: v.intersect([
        CountryCode2Schema,
        v.pipe(v.any(), v.description('The two-character ISO 3166-1 country code.')),
      ]),
      experience_context: v.optional(
        v.intersect([
          ExperienceContextBaseSchema,
          v.pipe(
            v.any(),
            v.description(
              'Customizes the payer experience during the approval process for the payment.',
            ),
          ),
        ]),
      ),
    }),
    v.description('Information needed to pay using giropay.'),
  ),
  v.metadata({ ref: 'giropay_request' }),
)

export type GiropayRequest = v.InferOutput<typeof GiropayRequestSchema>

export const BicSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(/^[A-Z-a-z0-9]{4}[A-Z-a-z]{2}[A-Z-a-z0-9]{2}([A-Z-a-z0-9]{3})?$/),
      v.minCodePoints(8),
      v.maxCodePoints(11),
    ),
    v.description(
      'The business identification code (BIC). In payments systems, a BIC is used to identify a specific business, most commonly a bank.',
    ),
  ),
  v.metadata({ ref: 'bic' }),
)

export type Bic = v.InferOutput<typeof BicSchema>

export const IdealRequestSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.intersect([
        FullNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the account holder associated with this payment method.'),
        ),
      ]),
      country_code: v.intersect([
        CountryCode2Schema,
        v.pipe(v.any(), v.description('The two-character ISO 3166-1 country code.')),
      ]),
      bic: v.optional(
        v.intersect([
          BicSchema,
          v.pipe(v.any(), v.description('The bank identification code (BIC).')),
        ]),
      ),
      experience_context: v.optional(
        v.intersect([
          ExperienceContextBaseSchema,
          v.pipe(
            v.any(),
            v.description(
              'Customizes the payer experience during the approval process for the payment.',
            ),
          ),
        ]),
      ),
    }),
    v.description('Information needed to pay using iDEAL.'),
  ),
  v.metadata({ ref: 'ideal_request' }),
)

export type IdealRequest = v.InferOutput<typeof IdealRequestSchema>

export const MybankRequestSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.intersect([
        FullNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the account holder associated with this payment method.'),
        ),
      ]),
      country_code: v.intersect([
        CountryCode2Schema,
        v.pipe(v.any(), v.description('The two-character ISO 3166-1 country code.')),
      ]),
      experience_context: v.optional(
        v.intersect([
          ExperienceContextBaseSchema,
          v.pipe(
            v.any(),
            v.description(
              'Customizes the payer experience during the approval process for the payment.',
            ),
          ),
        ]),
      ),
    }),
    v.description('Information needed to pay using MyBank.'),
  ),
  v.metadata({ ref: 'mybank_request' }),
)

export type MybankRequest = v.InferOutput<typeof MybankRequestSchema>

export const P24RequestSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.intersect([
        FullNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the account holder associated with this payment method.'),
        ),
      ]),
      email: v.intersect([
        EmailAddressSchema,
        v.pipe(
          v.any(),
          v.description(
            'The email address of the account holder associated with this payment method.',
          ),
        ),
      ]),
      country_code: v.intersect([
        CountryCode2Schema,
        v.pipe(v.any(), v.description('The two-character ISO 3166-1 country code.')),
      ]),
      experience_context: v.optional(
        v.intersect([
          ExperienceContextBaseSchema,
          v.pipe(
            v.any(),
            v.description(
              'Customizes the payer experience during the approval process for the payment.',
            ),
          ),
        ]),
      ),
    }),
    v.description('Information needed to pay using P24 (Przelewy24).'),
  ),
  v.metadata({ ref: 'p24_request' }),
)

export type P24Request = v.InferOutput<typeof P24RequestSchema>

export const SofortRequestSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.intersect([
        FullNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the account holder associated with this payment method.'),
        ),
      ]),
      country_code: v.intersect([
        CountryCode2Schema,
        v.pipe(v.any(), v.description('The two-character ISO 3166-1 country code.')),
      ]),
      experience_context: v.optional(
        v.intersect([
          ExperienceContextBaseSchema,
          v.pipe(
            v.any(),
            v.description(
              'Customizes the payer experience during the approval process for the payment.',
            ),
          ),
        ]),
      ),
    }),
    v.description('Information needed to pay using Sofort.'),
  ),
  v.metadata({ ref: 'sofort_request' }),
)

export type SofortRequest = v.InferOutput<typeof SofortRequestSchema>

export const TrustlyRequestSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.intersect([
        FullNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the account holder associated with this payment method.'),
        ),
      ]),
      country_code: v.intersect([
        CountryCode2Schema,
        v.pipe(v.any(), v.description('The two-character ISO 3166-1 country code.')),
      ]),
      email: v.intersect([
        EmailAddressSchema,
        v.pipe(
          v.any(),
          v.description(
            'The email address of the account holder associated with this payment method.',
          ),
        ),
      ]),
      experience_context: v.optional(
        v.intersect([
          ExperienceContextBaseSchema,
          v.pipe(
            v.any(),
            v.description(
              'Customizes the payer experience during the approval process for the payment.',
            ),
          ),
        ]),
      ),
    }),
    v.description('Information needed to pay using Trustly.'),
  ),
  v.metadata({ ref: 'trustly_request' }),
)

export type TrustlyRequest = v.InferOutput<typeof TrustlyRequestSchema>

export const ApplePayPaymentDataSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        cryptogram: v.pipe(
          v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(2000)),
          v.description(
            'Online payment cryptogram, as defined by 3D Secure. The pattern is defined by an external party and supports Unicode.',
          ),
        ),
        eci_indicator: v.pipe(
          v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(256)),
          v.description(
            'ECI indicator, as defined by 3- Secure. The pattern is defined by an external party and supports Unicode.',
          ),
        ),
        emv_data: v.pipe(
          v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(2000)),
          v.description(
            'Encoded Apple Pay EMV Payment Structure used for payments in China. The pattern is defined by an external party and supports Unicode.',
          ),
        ),
        pin: v.pipe(
          v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(2000)),
          v.description(
            'Bank Key encrypted Apple Pay PIN. The pattern is defined by an external party and supports Unicode.',
          ),
        ),
      }),
    ),
    v.description(
      'Information about the decrypted apple pay payment data for the token like cryptogram, eci indicator.',
    ),
  ),
  v.metadata({ ref: 'apple_pay_payment_data' }),
)

export type ApplePayPaymentData = v.InferOutput<typeof ApplePayPaymentDataSchema>

export const ApplePayDecryptedTokenDataSchema = v.pipe(
  v.pipe(
    v.object({
      transaction_amount: v.optional(
        v.intersect([
          MoneySchema,
          v.pipe(
            v.any(),
            v.description(
              'The transaction amount for the payment that the payer has approved on apple platform.',
            ),
          ),
        ]),
      ),
      tokenized_card: v.intersect([
        CardSchema,
        v.pipe(
          v.custom<unknown>(
            (input) =>
              !v.safeParse(v.union([v.any(), v.any(), v.any(), v.any(), v.any()]), input).success,
          ),
          v.description('Apple Pay tokenized credit card used to pay.'),
        ),
      ]),
      device_manufacturer_id: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(2000)),
          v.description(
            'Apple Pay Hex-encoded device manufacturer identifier. The pattern is defined by an external party and supports Unicode.',
          ),
        ),
      ),
      payment_data_type: v.optional(
        v.pipe(
          v.picklist(['3DSECURE', 'EMV']),
          v.description(
            'Indicates the type of payment data passed, in case of Non China the payment data is 3DSECURE and for China it is EMV.',
          ),
        ),
      ),
      payment_data: v.optional(
        v.intersect([
          ApplePayPaymentDataSchema,
          v.pipe(
            v.any(),
            v.description(
              'Apple Pay payment data object which contains the cryptogram, eci_indicator and other data.',
            ),
          ),
        ]),
      ),
    }),
    v.description('Information about the Payment data obtained by decrypting Apple Pay token.'),
  ),
  v.metadata({ ref: 'apple_pay_decrypted_token_data' }),
)

export type ApplePayDecryptedTokenData = v.InferOutput<typeof ApplePayDecryptedTokenDataSchema>

export const ApplePayAttributesSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ customer: CustomerSchema, vault: V3VaultInstructionBaseSchema })),
    v.description('Additional attributes associated with apple pay.'),
  ),
  v.metadata({ ref: 'apple_pay_attributes' }),
)

export type ApplePayAttributes = v.InferOutput<typeof ApplePayAttributesSchema>

export const ApplePayExperienceContextSchema = v.pipe(
  v.pipe(
    v.object({
      return_url: v.intersect([
        UrlSchema,
        v.pipe(
          v.any(),
          v.description(
            'The URL where the customer is redirected after the customer approves the payment.',
          ),
        ),
      ]),
      cancel_url: v.intersect([
        UrlSchema,
        v.pipe(
          v.any(),
          v.description(
            'The URL where the customer is redirected after the customer cancels the payment.',
          ),
        ),
      ]),
    }),
    v.description('Customizes the payer experience during the approval process for the payment.'),
  ),
  v.metadata({ ref: 'apple_pay_experience_context' }),
)

export type ApplePayExperienceContext = v.InferOutput<typeof ApplePayExperienceContextSchema>

export const ApplePayRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(
          v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(250)),
          v.description(
            'ApplePay transaction identifier, this will be the unique identifier for this transaction provided by Apple. The pattern is defined by an external party and supports Unicode.',
          ),
        ),
        name: v.intersect([
          FullNameSchema,
          v.pipe(v.any(), v.description('Name on the account holder associated with apple pay.')),
        ]),
        email_address: v.intersect([
          EmailAddressSchema,
          v.pipe(
            v.any(),
            v.description('The email address of the account holder associated with apple pay.'),
          ),
        ]),
        phone_number: v.intersect([
          PhoneNumberWithoutCountryCodeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The phone number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). Supports only the `national_number` property.',
            ),
          ),
        ]),
        decrypted_token: v.intersect([
          ApplePayDecryptedTokenDataSchema,
          v.pipe(v.any(), v.description('The decrypted payload details for the apple pay token.')),
        ]),
        stored_credential: CardStoredCredentialSchema,
        vault_id: v.intersect([
          VaultIdSchema,
          v.pipe(
            v.any(),
            v.description(
              "The PayPal-generated ID for the saved apple pay payment_source. This ID should be stored on the merchant's server so the saved payment source can be used for future transactions.",
            ),
          ),
        ]),
        attributes: ApplePayAttributesSchema,
        experience_context: ApplePayExperienceContextSchema,
      }),
    ),
    v.description('Information needed to pay using ApplePay.'),
  ),
  v.metadata({ ref: 'apple_pay_request' }),
)

export type ApplePayRequest = v.InferOutput<typeof ApplePayRequestSchema>

export const PhoneWithNationalRequiredAndCountryCodeSchema = v.pipe(
  v.pipe(
    v.object({
      country_code: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[0-9]{1,3}?$/), v.minCodePoints(1), v.maxCodePoints(3)),
          v.description(
            'The country calling code (CC), in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). The combined length of the CC and the national number must not be greater than 15 digits. The national number consists of a national destination code (NDC) and subscriber number (SN).',
          ),
        ),
      ),
      national_number: v.pipe(
        v.pipe(v.string(), v.regex(/^[0-9]{1,14}?$/), v.minCodePoints(1), v.maxCodePoints(14)),
        v.description(
          'The national number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). The combined length of the country calling code (CC) and the national number must not be greater than 15 digits. The national number consists of a national destination code (NDC) and subscriber number (SN).',
        ),
      ),
    }),
    v.description(
      'A structured representation of a phone number conforming to the international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en),requiring the national_number field and optionally supporting the country_code.',
    ),
  ),
  v.metadata({ ref: 'phone_with_national_required_and_country_code' }),
)

export type PhoneWithNationalRequiredAndCountryCode = v.InferOutput<
  typeof PhoneWithNationalRequiredAndCountryCodeSchema
>

export const GooglePayCardSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(
          v.pipe(v.string(), v.regex(/^.{1,300}$/), v.minCodePoints(1), v.maxCodePoints(300)),
          v.description("The card holder's name as it appears on the card."),
        ),
        number: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-9]{13,19}$/), v.minCodePoints(13), v.maxCodePoints(19)),
          v.description('The primary account number (PAN) for the payment card.'),
        ),
        expiry: v.intersect([
          DateYearMonthSchema,
          v.pipe(
            v.any(),
            v.description(
              'The card expiration year and month, in [Internet date format](https://tools.ietf.org/html/rfc3339#section-5.6).',
            ),
          ),
        ]),
        last_digits: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-9]{2,4}$/), v.minCodePoints(2), v.maxCodePoints(4)),
          v.description('The last digits of the payment card.'),
          v.metadata({ readOnly: true }),
        ),
        type: v.intersect([
          CardTypeSchema,
          v.pipe(v.any(), v.description('The payment card type.')),
        ]),
        brand: v.intersect([
          CardBrandSchema,
          v.pipe(
            v.any(),
            v.description('The card brand or network. Typically used in the response.'),
          ),
        ]),
        billing_address: v.intersect([
          AddressPortableSchema,
          v.pipe(
            v.custom<unknown>(
              (input) => !v.safeParse(v.union([v.any(), v.any(), v.any(), v.any()]), input).success,
            ),
            v.description(
              'The billing address for this card. Supports only the `address_line_1`, `address_line_2`, `admin_area_1`, `admin_area_2`, `postal_code`, and `country_code` properties.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'The payment card used to fund a Google Pay payment. Can be a credit or debit card.',
    ),
  ),
  v.metadata({ ref: 'google_pay_card' }),
)

export type GooglePayCard = v.InferOutput<typeof GooglePayCardSchema>

export const GooglePayDecryptedTokenDataSchema = v.pipe(
  v.pipe(
    v.object({
      message_id: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(250)),
          v.description(
            'A unique ID that identifies the message in case it needs to be revoked or located at a later time.',
          ),
        ),
      ),
      message_expiration: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^\d{13}$/), v.codePoints(13)),
          v.description(
            "Date and time at which the message expires as UTC milliseconds since epoch. Integrators should reject any message that's expired.",
          ),
        ),
      ),
      payment_method: v.pipe(
        v.literal('CARD'),
        v.description('The type of the payment credential. Currently, only CARD is supported.'),
      ),
      card: v.pipe(
        v.intersect([GooglePayCardSchema, v.any()]),
        v.description('Google Pay tokenized credit card used to pay.'),
      ),
      authentication_method: v.pipe(
        v.picklist(['PAN_ONLY', 'CRYPTOGRAM_3DS']),
        v.description('Authentication Method which is used for the card transaction.'),
      ),
      cryptogram: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(1), v.maxCodePoints(2000)),
          v.description(
            'Base-64 cryptographic identifier used by card schemes to validate the token verification result. This is a conditionally required field if authentication_method is CRYPTOGRAM_3DS.',
          ),
        ),
      ),
      eci_indicator: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(256)),
          v.description(
            'Electronic Commerce Indicator may not always be present. It is only returned for tokens on the Visa card network. This value is passed through in the payment authorization request.',
          ),
        ),
      ),
    }),
    v.description(
      'Details shared by Google for the merchant to be shared with PayPal. This is required to process the transaction using the Google Pay payment method.',
    ),
  ),
  v.metadata({ ref: 'google_pay_decrypted_token_data' }),
)

export type GooglePayDecryptedTokenData = v.InferOutput<typeof GooglePayDecryptedTokenDataSchema>

export const AssuranceDetailsSchema = v.pipe(
  v.pipe(
    v.object({
      account_verified: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'If true, indicates that Cardholder possession validation has been performed on returned payment credential.',
        ),
      ),
      card_holder_authenticated: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'If true, indicates that identification and verifications (ID&V) was performed on the returned payment credential.If false, the same risk-based authentication can be performed as you would for card transactions. This risk-based authentication can include, but not limited to, step-up with 3D Secure protocol if applicable.',
        ),
      ),
    }),
    v.description(
      'Information about cardholder possession validation and cardholder identification and verifications (ID&V).',
    ),
  ),
  v.metadata({ ref: 'assurance_details' }),
)

export type AssuranceDetails = v.InferOutput<typeof AssuranceDetailsSchema>

export const GooglePayExperienceContextSchema = v.pipe(
  v.pipe(
    v.object({
      return_url: v.intersect([
        UrlSchema,
        v.pipe(
          v.any(),
          v.description(
            'The URL where the customer is redirected after the customer approves the payment.',
          ),
        ),
      ]),
      cancel_url: v.intersect([
        UrlSchema,
        v.pipe(
          v.any(),
          v.description(
            'The URL where the customer is redirected after the customer cancels the payment.',
          ),
        ),
      ]),
    }),
    v.description('Customizes the payer experience during the approval process for the payment.'),
  ),
  v.metadata({ ref: 'google_pay_experience_context' }),
)

export type GooglePayExperienceContext = v.InferOutput<typeof GooglePayExperienceContextSchema>

export const GooglePayRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.intersect([
          FullNameSchema,
          v.pipe(v.any(), v.description('Name on the account holder associated with Google Pay.')),
        ]),
        email_address: v.intersect([
          EmailAddressSchema,
          v.pipe(
            v.any(),
            v.description('The email address of the account holder associated with Google Pay.'),
          ),
        ]),
        phone_number: v.intersect([
          PhoneWithNationalRequiredAndCountryCodeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The phone number of account holder, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). Supports only the `national_number` property.',
            ),
          ),
        ]),
        card: v.intersect([
          GooglePayCardSchema,
          v.pipe(
            v.custom<unknown>(
              (input) => !v.safeParse(v.union([v.any(), v.any(), v.any()]), input).success,
            ),
            v.description('The payment card information.'),
          ),
        ]),
        decrypted_token: v.intersect([
          GooglePayDecryptedTokenDataSchema,
          v.pipe(v.any(), v.description('The decrypted payload details for the Google Pay token.')),
        ]),
        assurance_details: v.intersect([
          AssuranceDetailsSchema,
          v.pipe(
            v.any(),
            v.description(
              'Information about what validation has been performed on the returned payment credentials.',
            ),
          ),
        ]),
        experience_context: GooglePayExperienceContextSchema,
      }),
    ),
    v.description('Information needed to pay using Google Pay.'),
  ),
  v.metadata({ ref: 'google_pay_request' }),
)

export type GooglePayRequest = v.InferOutput<typeof GooglePayRequestSchema>

export const VenmoWalletExperienceContextSchema = v.pipe(
  v.pipe(
    v.object({
      brand_name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(127)),
          v.description(
            'The business name of the merchant. The pattern is defined by an external party and supports Unicode.',
          ),
        ),
      ),
      shipping_preference: v.pipe(
        v.optional(
          v.picklist(['GET_FROM_FILE', 'NO_SHIPPING', 'SET_PROVIDED_ADDRESS']),
          'GET_FROM_FILE',
        ),
        v.description('The location from which the shipping address is derived.'),
      ),
      order_update_callback_config: v.optional(
        v.intersect([
          CallbackConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              "Merchant provided Order Update callback configuration for Venmo Wallet.Venmo will call back merchant when the specified event occurs.we recommend merchants to pass both the shipping_options and shipping_address callback events. Not supported when `shipping.type` is specified or when 'application_context.shipping_preference' is set as 'NO_SHIPPING' or 'SET_PROVIDED_ADDRESS'.",
            ),
          ),
        ]),
      ),
      user_action: v.pipe(
        v.optional(v.picklist(['CONTINUE', 'PAY_NOW']), 'CONTINUE'),
        v.description(
          'Configures a <strong>Continue</strong> or <strong>Pay Now</strong> checkout flow.',
        ),
      ),
    }),
    v.description(
      'Customizes the buyer experience during the approval process for payment with Venmo.<blockquote><strong>Note:</strong> Partners and Marketplaces might configure <code>shipping_preference</code> during partner account setup, which overrides the request values.</blockquote>',
    ),
  ),
  v.metadata({ ref: 'venmo_wallet_experience_context' }),
)

export type VenmoWalletExperienceContext = v.InferOutput<typeof VenmoWalletExperienceContextSchema>

export const VenmoWalletCustomerSchema = v.pipe(
  v.pipe(
    v.intersect([CustomerSchema, v.object({})]),
    v.description(
      'This object represents a merchant’s customer, allowing them to store contact details, and track all payments associated with the same customer.',
    ),
  ),
  v.metadata({ ref: 'venmo_wallet_customer' }),
)

export type VenmoWalletCustomer = v.InferOutput<typeof VenmoWalletCustomerSchema>

export const VaultVenmoWalletBaseSchema = v.pipe(
  v.pipe(
    v.intersect([
      V3VaultInstructionBaseSchema,
      v.object({
        description: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[a-zA-Z0-9_'\-., :;\!?"]*$/),
              v.minCodePoints(1),
              v.maxCodePoints(128),
            ),
            v.description(
              'The description displayed to Venmo consumer on the approval flow for Venmo, as well as on the Venmo payment token management experience on Venmo.com.',
            ),
          ),
        ),
        usage_pattern: v.optional(
          v.pipe(
            v.picklist([
              'IMMEDIATE',
              'DEFERRED',
              'RECURRING_PREPAID',
              'RECURRING_POSTPAID',
              'THRESHOLD_PREPAID',
              'THRESHOLD_POSTPAID',
            ]),
            v.description('Expected business/pricing model for the billing agreement.'),
          ),
        ),
        usage_type: v.optional(
          v.pipe(
            v.picklist(['MERCHANT', 'PLATFORM']),
            v.description('The usage type associated with the Venmo payment token.'),
          ),
        ),
        customer_type: v.pipe(
          v.optional(v.picklist(['CONSUMER', 'BUSINESS']), 'CONSUMER'),
          v.description(
            'The customer type associated with the Venmo payment token. This is to indicate whether the customer acting on the merchant / platform is either a business or a consumer.',
          ),
        ),
        permit_multiple_payment_tokens: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Create multiple payment tokens for the same payer, merchant/platform combination. Use this when the customer has not logged in at merchant/platform. The payment token thus generated, can then also be used to create the customer account at merchant/platform. Use this also when multiple payment tokens are required for the same payer, different customer at merchant/platform. This helps to identify customers distinctly even though they may share the same Venmo account.',
          ),
        ),
      }),
    ]),
    v.description(
      'Resource consolidating common request and response attirbutes for vaulting Venmo Wallet.',
    ),
  ),
  v.metadata({ ref: 'vault_venmo_wallet_base' }),
)

export type VaultVenmoWalletBase = v.InferOutput<typeof VaultVenmoWalletBaseSchema>

export const VenmoWalletAttributesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        customer: VenmoWalletCustomerSchema,
        vault: v.intersect([
          VaultVenmoWalletBaseSchema,
          v.pipe(
            v.any(),
            v.description(
              'Attributes used to provide the instructions during vaulting of the Venmo Wallet.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Additional attributes associated with the use of this Venmo Wallet.'),
  ),
  v.metadata({ ref: 'venmo_wallet_attributes' }),
)

export type VenmoWalletAttributes = v.InferOutput<typeof VenmoWalletAttributesSchema>

export const VenmoWalletRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        vault_id: v.intersect([
          VaultIdSchema,
          v.pipe(
            v.any(),
            v.description(
              "The PayPal-generated ID for the saved Venmo wallet payment_source. This ID should be stored on the merchant's server so the saved payment source can be used for future transactions.",
            ),
          ),
        ]),
        email_address: v.intersect([
          EmailSchema,
          v.pipe(v.any(), v.description('The email address of the payer.')),
        ]),
        experience_context: VenmoWalletExperienceContextSchema,
        attributes: v.intersect([
          VenmoWalletAttributesSchema,
          v.pipe(
            v.any(),
            v.description('Additional attributes associated with the use of this wallet.'),
          ),
        ]),
      }),
    ),
    v.description('Information needed to pay using Venmo.'),
  ),
  v.metadata({ ref: 'venmo_wallet_request' }),
)

export type VenmoWalletRequest = v.InferOutput<typeof VenmoWalletRequestSchema>

export const CryptoAccountHolderNameSchema = v.pipe(
  v.pipe(
    v.object({
      prefix: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(1), v.maxCodePoints(140)),
          v.description("The prefix, or title, to the account holder's name."),
        ),
      ),
      given_name: v.pipe(
        v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(1), v.maxCodePoints(140)),
        v.description(
          "When the account holder is a person, the account holder's given, or first, name.",
        ),
      ),
      surname: v.pipe(
        v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(1), v.maxCodePoints(140)),
        v.description(
          "When the account holder is a person, the account holder's surname or family name. Also known as the last name. Required when the account holder is a person. Use also to store multiple surnames including the matronymic, or mother's, surname.",
        ),
      ),
      middle_name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(1), v.maxCodePoints(140)),
          v.description(
            "When the account holder is a person, the account holder's middle name. Use also to store multiple middle names including the patronymic, or father's, middle name.",
          ),
        ),
      ),
    }),
    v.description('Crypto account holder name.'),
  ),
  v.metadata({ ref: 'crypto_account_holder_name' }),
)

export type CryptoAccountHolderName = v.InferOutput<typeof CryptoAccountHolderNameSchema>

export const ExperienceContextBaseWithoutBrandShippingSchema = v.pipe(
  v.pipe(
    v.object({
      locale: v.optional(
        v.intersect([
          LanguageSchema,
          v.pipe(
            v.any(),
            v.description(
              'The BCP 47-formatted locale of pages that the PayPal payment experience shows. PayPal supports a five-character code. For example, `da-DK`, `he-IL`, `id-ID`, `ja-JP`, `no-NO`, `pt-BR`, `ru-RU`, `sv-SE`, `th-TH`, `zh-CN`, `zh-HK`, or `zh-TW`.',
            ),
          ),
        ]),
      ),
      return_url: v.intersect([
        UrlSchema,
        v.pipe(
          v.any(),
          v.description(
            'The URL where the customer is redirected after the customer approves the payment.',
          ),
        ),
      ]),
      cancel_url: v.intersect([
        UrlSchema,
        v.pipe(
          v.any(),
          v.description(
            'The URL where the customer is redirected after the customer cancels the payment.',
          ),
        ),
      ]),
    }),
    v.description('Customizes the payer experience during the approval process for the payment.'),
  ),
  v.metadata({ ref: 'experience_context_base_without_brand_shipping' }),
)

export type ExperienceContextBaseWithoutBrandShipping = v.InferOutput<
  typeof ExperienceContextBaseWithoutBrandShippingSchema
>

export const CryptoRequestSchema = v.pipe(
  v.pipe(
    v.object({
      country_code: v.intersect([
        CountryCodeSchema,
        v.pipe(v.any(), v.description('The two-character ISO 3166-1 purchase country code.')),
      ]),
      name: v.intersect([
        CryptoAccountHolderNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the account holder associated with Crypto wallet.'),
        ),
      ]),
      experience_context: v.intersect([
        ExperienceContextBaseWithoutBrandShippingSchema,
        v.pipe(
          v.any(),
          v.description(
            'Customizes the payer experience during the approval process for the payment.',
          ),
        ),
      ]),
    }),
    v.description('Crypto payment used to fund the transaction.'),
  ),
  v.metadata({ ref: 'crypto_request' }),
)

export type CryptoRequest = v.InferOutput<typeof CryptoRequestSchema>

export const PaymentSourceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        card: CardRequestSchema,
        token: TokenSchema,
        paypal: v.intersect([
          PaypalWalletSchema,
          v.pipe(
            v.any(),
            v.description(
              'Indicates that PayPal Wallet is the payment source. Main use of this selection is to provide additional instructions associated with this choice like vaulting.',
            ),
          ),
        ]),
        bancontact: v.intersect([
          BancontactRequestSchema,
          v.pipe(
            v.any(),
            v.description(
              'Bancontact is the most popular online payment in Belgium. [More Details](https://www.bancontact.com/).',
            ),
          ),
        ]),
        blik: v.intersect([
          BlikRequestSchema,
          v.pipe(
            v.any(),
            v.description(
              'BLIK is a mobile payment system, created by Polish Payment Standard in order to allow millions of users to pay in shops, payout cash in ATMs and make online purchases and payments. [More Details](https://blikmobile.pl/).',
            ),
          ),
        ]),
        eps: v.intersect([
          EpsRequestSchema,
          v.pipe(
            v.any(),
            v.description(
              'The eps transfer is an online payment method developed by many Austrian banks. [More Details](https://www.eps-ueberweisung.at/).',
            ),
          ),
        ]),
        giropay: v.intersect([
          GiropayRequestSchema,
          v.pipe(
            v.any(),
            v.description(
              'Giropay is an Internet payment System in Germany, based on online banking. [More Details](https://giropay.de/).',
            ),
          ),
        ]),
        ideal: v.intersect([
          IdealRequestSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Dutch payment method iDEAL is an online payment method that enables consumers to pay online through their own bank. [More Details](https://www.ideal.nl/).',
            ),
          ),
        ]),
        mybank: v.intersect([
          MybankRequestSchema,
          v.pipe(
            v.any(),
            v.description(
              'MyBank is an e-authorisation solution which enables safe digital payments and identity authentication through a consumer’s own online banking portal or mobile application. [More Details](https://www.mybank.eu/).',
            ),
          ),
        ]),
        p24: v.intersect([
          P24RequestSchema,
          v.pipe(
            v.any(),
            v.description(
              'P24 (Przelewy24) is a secure and fast online bank transfer service linked to all the major banks in Poland. [More Details](https://www.przelewy24.pl/).',
            ),
          ),
        ]),
        sofort: v.intersect([
          SofortRequestSchema,
          v.pipe(
            v.any(),
            v.description(
              'SOFORT Banking is a real-time bank transfer payment method that buyers use to transfer funds directly to merchants from their bank accounts. [More Details](https://www.klarna.com/sofort/).',
            ),
          ),
        ]),
        trustly: v.intersect([
          TrustlyRequestSchema,
          v.pipe(
            v.any(),
            v.description(
              'Trustly is a payment method that allows customers to shop and pay from their bank account. [More Details](https://www.trustly.net/).',
            ),
          ),
        ]),
        apple_pay: v.intersect([
          ApplePayRequestSchema,
          v.pipe(
            v.any(),
            v.description(
              'ApplePay payment source, allows buyer to pay using ApplePay, both on Web as well as on Native.',
            ),
          ),
        ]),
        google_pay: v.intersect([
          GooglePayRequestSchema,
          v.pipe(
            v.any(),
            v.description('Google Pay payment source, allows buyer to pay using Google Pay.'),
          ),
        ]),
        venmo: v.intersect([
          VenmoWalletRequestSchema,
          v.pipe(
            v.any(),
            v.description(
              'Information needed to indicate that Venmo is being used to fund the payment.',
            ),
          ),
        ]),
        crypto: v.intersect([
          CryptoRequestSchema,
          v.pipe(v.any(), v.description('Indicates that Crypto Wallet is the payment source.')),
        ]),
      }),
    ),
    v.description('The payment source definition.'),
  ),
  v.metadata({ ref: 'payment_source' }),
)

export type PaymentSource = v.InferOutput<typeof PaymentSourceSchema>

export const PaymentMethodSchema = v.pipe(
  v.pipe(
    v.object({
      payee_preferred: v.optional(PayeePaymentMethodPreferenceSchema),
      standard_entry_class_code: v.pipe(
        v.optional(v.picklist(['TEL', 'WEB', 'CCD', 'PPD']), 'WEB'),
        v.description(
          'NACHA (the regulatory body governing the ACH network) requires that API callers (merchants, partners) obtain the consumer’s explicit authorization before initiating a transaction. To stay compliant, you’ll need to make sure that you retain a compliant authorization for each transaction that you originate to the ACH Network using this API. ACH transactions are categorized (using SEC codes) by how you capture authorization from the Receiver (the person whose bank account is being debited or credited). PayPal supports the following SEC codes.',
        ),
      ),
    }),
    v.description('The customer and merchant payment preferences.'),
  ),
  v.metadata({ ref: 'payment_method' }),
)

export type PaymentMethod = v.InferOutput<typeof PaymentMethodSchema>

export const StoredPaymentSourceSchema = v.pipe(
  v.pipe(
    v.object({
      payment_initiator: PaymentInitiatorSchema,
      payment_type: StoredPaymentSourcePaymentTypeSchema,
      usage: v.optional(StoredPaymentSourceUsageTypeSchema),
      previous_network_transaction_reference: v.optional(NetworkTransactionReferenceSchema),
    }),
    v.description(
      'Provides additional details to process a payment using a `payment_source` that has been stored or is intended to be stored (also referred to as stored_credential or card-on-file).<br/>Parameter compatibility:<br/><ul><li>`payment_type=ONE_TIME` is compatible only with `payment_initiator=CUSTOMER`.</li><li>`usage=FIRST` is compatible only with `payment_initiator=CUSTOMER`.</li><li>`previous_transaction_reference` or `previous_network_transaction_reference` is compatible only with `payment_initiator=MERCHANT`.</li><li>Only one of the parameters - `previous_transaction_reference` and `previous_network_transaction_reference` - can be present in the request.</li></ul>',
    ),
  ),
  v.metadata({ ref: 'stored_payment_source' }),
)

export type StoredPaymentSource = v.InferOutput<typeof StoredPaymentSourceSchema>

export const OrderApplicationContextSchema = v.pipe(
  v.pipe(
    v.object({
      brand_name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(1), v.maxCodePoints(127)),
          v.description(
            'DEPRECATED. The label that overrides the business name in the PayPal account on the PayPal site. The fields in `application_context` are now available in the `experience_context` object under the `payment_source` which supports them (eg. `payment_source.paypal.experience_context.brand_name`). Please specify this field in the `experience_context` object instead of the `application_context` object.',
          ),
        ),
      ),
      locale: v.optional(
        v.intersect([
          LanguageSchema,
          v.pipe(
            v.any(),
            v.description(
              'DEPRECATED. The BCP 47-formatted locale of pages that the PayPal payment experience shows. PayPal supports a five-character code. For example, `da-DK`, `he-IL`, `id-ID`, `ja-JP`, `no-NO`, `pt-BR`, `ru-RU`, `sv-SE`, `th-TH`, `zh-CN`, `zh-HK`, or `zh-TW`.  The fields in `application_context` are now available in the `experience_context` object under the `payment_source` which supports them (eg. `payment_source.paypal.experience_context.locale`). Please specify this field in the `experience_context` object instead of the `application_context` object.',
            ),
          ),
        ]),
      ),
      landing_page: v.pipe(
        v.optional(v.picklist(['LOGIN', 'BILLING', 'NO_PREFERENCE']), 'NO_PREFERENCE'),
        v.description(
          'DEPRECATED. DEPRECATED. The type of landing page to show on the PayPal site for customer checkout.  The fields in `application_context` are now available in the `experience_context` object under the `payment_source` which supports them (eg. `payment_source.paypal.experience_context.landing_page`). Please specify this field in the `experience_context` object instead of the `application_context` object. <b>DEPRECATED</b><br><table><tr><th>See</th><th>Since Version</th></tr><tr><td>payment_source.paypal.experience_context.landing_page</td><td>2.9</td></tr></table>',
        ),
        v.metadata({ deprecated: true }),
      ),
      shipping_preference: v.pipe(
        v.optional(
          v.picklist(['GET_FROM_FILE', 'NO_SHIPPING', 'SET_PROVIDED_ADDRESS']),
          'GET_FROM_FILE',
        ),
        v.description(
          'DEPRECATED. DEPRECATED. The shipping preference:<ul><li>Displays the shipping address to the customer.</li><li>Enables the customer to choose an address on the PayPal site.</li><li>Restricts the customer from changing the address during the payment-approval process.</li></ul>.  The fields in `application_context` are now available in the `experience_context` object under the `payment_source` which supports them (eg. `payment_source.paypal.experience_context.shipping_preference`). Please specify this field in the `experience_context` object instead of the `application_context` object. <b>DEPRECATED</b><br><table><tr><th>See</th><th>Since Version</th></tr><tr><td>payment_source.paypal.experience_context.shipping_preference</td><td>2.9</td></tr></table>',
        ),
        v.metadata({ deprecated: true }),
      ),
      user_action: v.pipe(
        v.optional(v.picklist(['CONTINUE', 'PAY_NOW']), 'CONTINUE'),
        v.description(
          'DEPRECATED. Configures a <strong>Continue</strong> or <strong>Pay Now</strong> checkout flow.  The fields in `application_context` are now available in the `experience_context` object under the `payment_source` which supports them (eg. `payment_source.paypal.experience_context.user_action`). Please specify this field in the `experience_context` object instead of the `application_context` object.',
        ),
      ),
      payment_method: v.optional(
        v.intersect([
          PaymentMethodSchema,
          v.pipe(
            v.any(),
            v.description(
              'DEPRECATED. The customer and merchant payment preferences. The fields in `application_context` are now available in the `experience_context` object under the `payment_source` which supports them (eg. `payment_source.paypal.experience_context.payment_method_selected`). Please specify this field in the `experience_context` object instead of the `application_context` object..',
            ),
          ),
        ]),
      ),
      return_url: v.optional(
        v.pipe(
          v.pipe(v.string(), v.url(), v.minCodePoints(0), v.maxCodePoints(2147483647)),
          v.description(
            'DEPRECATED. The URL where the customer is redirected after the customer approves the payment. The fields in `application_context` are now available in the `experience_context` object under the `payment_source` which supports them (eg. `payment_source.paypal.experience_context.return_url`). Please specify this field in the `experience_context` object instead of the `application_context` object.',
          ),
        ),
      ),
      cancel_url: v.optional(
        v.pipe(
          v.pipe(v.string(), v.url(), v.minCodePoints(0), v.maxCodePoints(2147483647)),
          v.description(
            'DEPRECATED. The URL where the customer is redirected after the customer cancels the payment. The fields in `application_context` are now available in the `experience_context` object under the `payment_source` which supports them (eg. `payment_source.paypal.experience_context.cancel_url`). Please specify this field in the `experience_context` object instead of the `application_context` object.',
          ),
        ),
      ),
      stored_payment_source: v.optional(
        v.intersect([
          StoredPaymentSourceSchema,
          v.pipe(
            v.any(),
            v.description(
              'DEPRECATED. Provides additional details to process a payment using a `payment_source` that has been stored or is intended to be stored (also referred to as stored_credential or card-on-file).<br/>Parameter compatibility:<br/><ul><li>`payment_type=ONE_TIME` is compatible only with `payment_initiator=CUSTOMER`.</li><li>`usage=FIRST` is compatible only with `payment_initiator=CUSTOMER`.</li><li>`previous_transaction_reference` or `previous_network_transaction_reference` is compatible only with `payment_initiator=MERCHANT`.</li><li>Only one of the parameters - `previous_transaction_reference` and `previous_network_transaction_reference` - can be present in the request.</li></ul>.  The fields in `stored_payment_source` are now available in the `stored_credential` object under the `payment_source` which supports them (eg. `payment_source.card.stored_credential.payment_initiator`). Please specify this field in the `payment_source` object instead of the `application_context` object. <b>DEPRECATED</b><br><table><tr><th>See</th><th>Since Version</th></tr><tr><td>payment_source.card.stored_credential</td><td>2.9</td></tr></table>',
            ),
            v.metadata({ deprecated: true }),
          ),
        ]),
      ),
    }),
    v.description(
      'Customizes the payer experience during the approval process for the payment with PayPal.<blockquote><strong>Note:</strong> Partners and Marketplaces might configure <code>brand_name</code> and <code>shipping_preference</code> during partner account setup, which overrides the request values.</blockquote>',
    ),
  ),
  v.metadata({ ref: 'order_application_context' }),
)

export type OrderApplicationContext = v.InferOutput<typeof OrderApplicationContextSchema>

export const OrderRequestSchema = v.pipe(
  v.pipe(
    v.object({
      intent: CheckoutPaymentIntentSchema,
      payer: v.optional(
        v.intersect([
          PayerSchema,
          v.pipe(
            v.any(),
            v.description(
              'DEPRECATED. The customer is also known as the payer. The Payer object was intended to only be used with the `payment_source.paypal` object. In order to make this design more clear, the details in the `payer` object are now available under `payment_source.paypal`. Please use `payment_source.paypal`. <b>DEPRECATED</b><br><table><tr><th>See</th><th>Since Version</th></tr><tr><td>payment_source.paypal</td><td>2.9</td></tr></table>',
            ),
            v.metadata({ deprecated: true }),
          ),
        ]),
      ),
      purchase_units: v.pipe(
        v.pipe(
          v.array(
            v.intersect([
              PurchaseUnitRequestSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The purchase unit. Establishes a contract between a payer and the payee.',
                ),
              ),
            ]),
          ),
          v.minLength(1),
          v.maxLength(10),
        ),
        v.description(
          'An array of purchase units. Each purchase unit establishes a contract between a payer and the payee. Each purchase unit represents either a full or partial order that the payer intends to purchase from the payee.',
        ),
      ),
      payment_source: v.optional(PaymentSourceSchema),
      application_context: v.optional(
        v.intersect([
          OrderApplicationContextSchema,
          v.pipe(
            v.any(),
            v.description(
              'Customize the payer experience during the approval process for the payment with PayPal.',
            ),
          ),
        ]),
      ),
    }),
    v.description('The order request details.'),
  ),
  v.metadata({ ref: 'order_request' }),
)

export type OrderRequest = v.InferOutput<typeof OrderRequestSchema>

export const LinkSchemaSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        additionalItems: v.pipe(v.object({}), v.description('Any additional items.')),
        dependencies: v.pipe(v.object({}), v.description('The dependencies.')),
        items: v.pipe(v.object({}), v.description('An item.')),
        definitions: v.pipe(v.object({}), v.description('Definitions.')),
        patternProperties: v.pipe(v.object({}), v.description('The pattern properties.')),
        properties: v.pipe(v.object({}), v.description('The properties.')),
        allOf: v.pipe(
          v.pipe(
            v.array(
              v.pipe(
                v.object({}),
                v.description('A sub-schema against which the data must validate.'),
              ),
            ),
            v.minLength(0),
            v.maxLength(32767),
          ),
          v.description('An array of sub-schemas. The data must validate against all sub-schemas.'),
        ),
        anyOf: v.pipe(
          v.pipe(
            v.array(
              v.pipe(
                v.object({}),
                v.description('A sub-schema against which the data must validate.'),
              ),
            ),
            v.minLength(0),
            v.maxLength(32767),
          ),
          v.description(
            'An array of sub-schemas. The data must validate against one or more sub-schemas.',
          ),
        ),
        oneOf: v.pipe(
          v.pipe(
            v.array(
              v.pipe(
                v.object({}),
                v.description('A sub-schema against which the data must validate.'),
              ),
            ),
            v.minLength(0),
            v.maxLength(32767),
          ),
          v.description('An array of sub-schemas. The data must validate against one sub-schema.'),
        ),
        not: v.pipe(v.object({}), v.description('Not.')),
        links: v.pipe(
          v.pipe(
            v.array(v.pipe(v.object({}), v.description('A link.'), v.metadata({ readOnly: true }))),
            v.minLength(0),
            v.maxLength(32767),
          ),
          v.description('An array of links.'),
          v.metadata({ readOnly: true }),
        ),
        fragmentResolution: v.pipe(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(2147483647)),
          v.description('The fragment resolution.'),
        ),
        media: v.pipe(
          v.partial(
            v.object({
              type: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^[\S\s]*$/),
                  v.minCodePoints(0),
                  v.maxCodePoints(2147483647),
                ),
                v.description(
                  'The media type. See [Multipurpose Internet Mail Extensions (MIME) Part Two: Media Types](https://tools.ietf.org/html/rfc2046).',
                ),
              ),
              binaryEncoding: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^[\S\s]*$/),
                  v.minCodePoints(0),
                  v.maxCodePoints(2147483647),
                ),
                v.description(
                  'The content-encoding scheme. See [Multipurpose Internet Mail Extensions (MIME) Part One: Format of Internet Message Bodies](https://tools.ietf.org/html/rfc2045).',
                ),
              ),
            }),
          ),
          v.description('The media type and context-encoding scheme.'),
        ),
        pathStart: v.pipe(
          v.pipe(v.string(), v.url(), v.minCodePoints(0), v.maxCodePoints(2147483647)),
          v.description(
            "To apply this schema to the instances' URIs, start the URIs with this value.",
          ),
        ),
      }),
    ),
    v.description('The request data or link target.'),
  ),
  v.metadata({ ref: 'link_schema' }),
)

export type LinkSchema = v.InferOutput<typeof LinkSchemaSchema>

export const LinkDescriptionSchema = v.pipe(
  v.pipe(
    v.object({
      href: v.pipe(
        v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(2147483647)),
        v.description(
          'The complete target URL. To make the related call, combine the method with this [URI Template-formatted](https://tools.ietf.org/html/rfc6570) link. For pre-processing, include the `$`, `(`, and `)` characters. The `href` is the key HATEOAS component that links a completed call with a subsequent call.',
        ),
      ),
      rel: v.pipe(
        v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(2147483647)),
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
      title: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(2147483647)),
          v.description('The link title.'),
        ),
      ),
      mediaType: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(2147483647)),
          v.description(
            'The media type, as defined by [RFC 2046](https://www.ietf.org/rfc/rfc2046.txt). Describes the link target.',
          ),
        ),
      ),
      encType: v.pipe(
        v.optional(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(2147483647)),
          'application/json',
        ),
        v.description('The media type in which to submit the request data.'),
      ),
      schema: v.optional(
        v.intersect([
          LinkSchemaSchema,
          v.pipe(v.any(), v.description('The schema that describes the request data.')),
        ]),
      ),
      targetSchema: v.optional(
        v.intersect([
          LinkSchemaSchema,
          v.pipe(v.any(), v.description('The schema that describes the link target.')),
        ]),
      ),
    }),
    v.description(
      'The request-related [HATEOAS link](/api/rest/responses/#hateoas-links) information.',
    ),
  ),
  v.metadata({ ref: 'link_description' }),
)

export type LinkDescription = v.InferOutput<typeof LinkDescriptionSchema>

export const ErrorDetailsSchema = v.pipe(
  v.pipe(
    v.object({
      field: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(2147483647)),
          v.description(
            "The field that caused the error. If this field is in the body, set this value to the field's JSON pointer value. Required for client-side errors.",
          ),
        ),
      ),
      value: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(2147483647)),
          v.description('The value of the field that caused the error.'),
        ),
      ),
      location: v.pipe(
        v.optional(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(2147483647)),
          'body',
        ),
        v.description(
          'The location of the field that caused the error. Value is `body`, `path`, or `query`.',
        ),
      ),
      issue: v.pipe(
        v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(2147483647)),
        v.description('The unique, fine-grained application-level error code.'),
      ),
      links: v.optional(
        v.pipe(
          v.pipe(
            v.array(
              v.intersect([LinkDescriptionSchema, v.pipe(v.any(), v.metadata({ readOnly: true }))]),
            ),
            v.minLength(1),
            v.maxLength(4),
          ),
          v.description(
            'An array of request-related [HATEOAS links](/api/rest/responses/#hateoas-links) that are either relevant to the issue by providing additional information or offering potential resolutions.',
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(2147483647)),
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

export const ErrorSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(2147483647)),
        v.description('The human-readable, unique name of the error.'),
      ),
      message: v.pipe(
        v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(2147483647)),
        v.description('The message that describes the error.'),
      ),
      debug_id: v.pipe(
        v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(2147483647)),
        v.description('The PayPal internal ID. Used for correlation purposes.'),
      ),
      details: v.optional(
        v.pipe(
          v.pipe(
            v.array(v.intersect([ErrorDetailsSchema, v.any()])),
            v.minLength(0),
            v.maxLength(32767),
          ),
          v.description('An array of additional details about the error.'),
        ),
      ),
      links: v.optional(
        v.pipe(
          v.pipe(
            v.array(
              v.intersect([LinkDescriptionSchema, v.pipe(v.any(), v.metadata({ readOnly: true }))]),
            ),
            v.minLength(0),
            v.maxLength(32767),
          ),
          v.description(
            'An array of request-related [HATEOAS links](/api/rest/responses/#hateoas-links).',
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
    }),
    v.description('The error details.'),
  ),
  v.metadata({ ref: 'error' }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const ActivityTimestampsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        create_time: v.intersect([
          DateTimeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The date and time when the transaction occurred, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
            ),
            v.metadata({ readOnly: true }),
          ),
        ]),
        update_time: v.intersect([
          DateTimeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The date and time when the transaction was last updated, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
            ),
            v.metadata({ readOnly: true }),
          ),
        ]),
      }),
    ),
    v.description(
      'The date and time stamps that are common to authorized payment, captured payment, and refund transactions.',
    ),
  ),
  v.metadata({ ref: 'activity_timestamps' }),
)

export type ActivityTimestamps = v.InferOutput<typeof ActivityTimestampsSchema>

export const LiabilityShiftSchema = v.pipe(
  v.pipe(
    v.picklist(['NO', 'POSSIBLE', 'UNKNOWN']),
    v.description("Liability shift indicator. The outcome of the issuer's authentication."),
  ),
  v.metadata({ ref: 'liability_shift' }),
)

export type LiabilityShift = v.InferOutput<typeof LiabilityShiftSchema>

export const ThreeDSecureAuthenticationResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        authentication_status: v.intersect([
          ParesStatusSchema,
          v.pipe(v.any(), v.description("The outcome of the issuer's authentication.")),
        ]),
        enrollment_status: v.intersect([
          EnrolledSchema,
          v.pipe(v.any(), v.description('Status of authentication eligibility.')),
        ]),
      }),
    ),
    v.description('Results of 3D Secure Authentication.'),
  ),
  v.metadata({ ref: 'three_d_secure_authentication_response' }),
)

export type ThreeDSecureAuthenticationResponse = v.InferOutput<
  typeof ThreeDSecureAuthenticationResponseSchema
>

export const AuthenticationResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        liability_shift: LiabilityShiftSchema,
        three_d_secure: ThreeDSecureAuthenticationResponseSchema,
      }),
    ),
    v.description('Results of Authentication such as 3D Secure.'),
  ),
  v.metadata({ ref: 'authentication_response' }),
)

export type AuthenticationResponse = v.InferOutput<typeof AuthenticationResponseSchema>

export const VaultResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('The PayPal-generated ID for the saved payment source.'),
        ),
        status: v.pipe(
          v.picklist(['VAULTED', 'CREATED', 'APPROVED']),
          v.description('The vault status.'),
        ),
        customer: v.intersect([
          CustomerSchema,
          v.custom<unknown>((input) => !v.safeParse(v.union([v.any(), v.any()]), input).success),
        ]),
        links: v.pipe(
          v.pipe(
            v.array(
              v.intersect([
                LinkDescriptionSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'A request-related [HATEOAS link](/docs/api/reference/api-responses/#hateoas-links).',
                  ),
                ),
              ]),
            ),
            v.minLength(1),
            v.maxLength(10),
          ),
          v.description('An array of request-related HATEOAS links.'),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description('The details about a saved payment source.'),
  ),
  v.metadata({ ref: 'vault_response' }),
)

export type VaultResponse = v.InferOutput<typeof VaultResponseSchema>

export const CardVaultResponseSchema = v.pipe(
  v.pipe(
    v.intersect([
      v.intersect([
        VaultResponseSchema,
        v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
      ]),
      v.partial(v.object({ customer: CardCustomerSchema })),
    ]),
    v.description('The details about a saved Card payment source.'),
  ),
  v.metadata({ ref: 'card_vault_response' }),
)

export type CardVaultResponse = v.InferOutput<typeof CardVaultResponseSchema>

export const CardAttributesResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ vault: CardVaultResponseSchema })),
    v.description('Additional attributes associated with the use of this card.'),
  ),
  v.metadata({ ref: 'card_attributes_response' }),
)

export type CardAttributesResponse = v.InferOutput<typeof CardAttributesResponseSchema>

export const CardFromRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        expiry: v.intersect([
          DateYearMonthSchema,
          v.pipe(
            v.any(),
            v.description(
              'The card expiration year and month, in [Internet date format](https://tools.ietf.org/html/rfc3339#section-5.6).',
            ),
          ),
        ]),
        last_digits: v.pipe(
          v.pipe(v.string(), v.regex(/^.*[0-9]{2,}.*$/), v.minCodePoints(2), v.maxCodePoints(4)),
          v.description('The last digits of the payment card.'),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description('Representation of card details as received in the request.'),
  ),
  v.metadata({ ref: 'card_from_request' }),
)

export type CardFromRequest = v.InferOutput<typeof CardFromRequestSchema>

export const BinDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        bin: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-9]+$/), v.minCodePoints(1), v.maxCodePoints(25)),
          v.description(
            'The Bank Identification Number (BIN) signifies the number that is being used to identify the granular level details (except the PII information) of the card.',
          ),
        ),
        issuing_bank: v.pipe(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description('The issuer of the card instrument.'),
        ),
        bin_country_code: v.intersect([
          CountryCode2Schema,
          v.pipe(
            v.any(),
            v.description(
              'The [two-character ISO-3166-1 country code](/docs/integration/direct/rest/country-codes/) of the bank.',
            ),
          ),
        ]),
        products: v.pipe(
          v.pipe(
            v.array(
              v.pipe(
                v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(1), v.maxCodePoints(255)),
                v.description('This value provides the category of the BIN.'),
              ),
            ),
            v.minLength(1),
            v.maxLength(256),
          ),
          v.description(
            'The type of card product assigned to the BIN by the issuer. These values are defined by the issuer and may change over time. Some examples include: PREPAID_GIFT, CONSUMER, CORPORATE.',
          ),
        ),
      }),
    ),
    v.description('Bank Identification Number (BIN) details used to fund a payment.'),
  ),
  v.metadata({ ref: 'bin_details' }),
)

export type BinDetails = v.InferOutput<typeof BinDetailsSchema>

export const CardResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(2), v.maxCodePoints(300)),
          v.description("The card holder's name as it appears on the card."),
        ),
        last_digits: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^.*[0-9]{2,}.*$/),
            v.minCodePoints(0),
            v.maxCodePoints(2147483647),
          ),
          v.description('The last digits of the payment card.'),
          v.metadata({ readOnly: true }),
        ),
        brand: v.intersect([
          CardBrandSchema,
          v.pipe(
            v.any(),
            v.description('The card brand or network. Typically used in the response.'),
            v.metadata({ readOnly: true }),
          ),
        ]),
        available_networks: v.pipe(
          v.pipe(
            v.array(v.intersect([CardBrandSchema, v.any()])),
            v.minLength(1),
            v.maxLength(256),
          ),
          v.description('Array of brands or networks associated with the card.'),
          v.metadata({ readOnly: true }),
        ),
        type: v.intersect([
          CardTypeSchema,
          v.pipe(v.any(), v.description('The payment card type.')),
        ]),
        authentication_result: AuthenticationResponseSchema,
        attributes: CardAttributesResponseSchema,
        from_request: CardFromRequestSchema,
        expiry: v.intersect([
          DateYearMonthSchema,
          v.pipe(
            v.any(),
            v.description(
              'The card expiration year and month, in [Internet date format](https://tools.ietf.org/html/rfc3339#section-5.6).',
            ),
          ),
        ]),
        bin_details: v.intersect([
          BinDetailsSchema,
          v.pipe(
            v.any(),
            v.description('Bank Identification Number (BIN) details used to fund a payment.'),
          ),
        ]),
        stored_credential: CardStoredCredentialSchema,
      }),
    ),
    v.description('The payment card to use to fund a payment. Card can be a credit or debit card.'),
  ),
  v.metadata({ ref: 'card_response' }),
)

export type CardResponse = v.InferOutput<typeof CardResponseSchema>

export const Phone3Schema = v.pipe(
  v.pipe(
    v.object({
      national_number: v.pipe(
        v.pipe(v.string(), v.regex(/^[0-9]{1,14}?$/), v.minCodePoints(1), v.maxCodePoints(14)),
        v.description(
          'The national number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). The combined length of the country calling code (CC) and the national number must not be greater than 15 digits. The national number consists of a national destination code (NDC) and subscriber number (SN).',
        ),
      ),
    }),
    v.description(
      'The phone number in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en).',
    ),
  ),
  v.metadata({ ref: 'phone-3' }),
)

export type Phone3 = v.InferOutput<typeof Phone3Schema>

export const PaypalWalletVaultResponseSchema = v.pipe(
  v.pipe(
    v.intersect([
      v.intersect([
        VaultResponseSchema,
        v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
      ]),
      v.partial(v.object({ customer: PaypalWalletCustomerSchema })),
    ]),
    v.description('The details about a saved PayPal Wallet payment source.'),
  ),
  v.metadata({ ref: 'paypal_wallet_vault_response' }),
)

export type PaypalWalletVaultResponse = v.InferOutput<typeof PaypalWalletVaultResponseSchema>

export const CobrandedCardSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        labels: v.pipe(
          v.pipe(
            v.array(
              v.pipe(
                v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(1), v.maxCodePoints(256)),
                v.description('Label for the cobranded card.'),
              ),
            ),
            v.minLength(1),
            v.maxLength(25),
          ),
          v.description('Array of labels for the cobranded card.'),
        ),
        payee: v.intersect([
          PayeeBaseSchema,
          v.pipe(
            v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
            v.description('Merchant associated with the purchase.'),
          ),
        ]),
        amount: v.intersect([
          MoneySchema,
          v.pipe(v.any(), v.description('Amount that was charged to the cobranded card.')),
        ]),
      }),
    ),
    v.description('Details about the merchant cobranded card used for order purchase.'),
  ),
  v.metadata({ ref: 'cobranded_card' }),
)

export type CobrandedCard = v.InferOutput<typeof CobrandedCardSchema>

export const PaypalWalletAttributesResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        vault: PaypalWalletVaultResponseSchema,
        cobranded_cards: v.pipe(
          v.pipe(
            v.array(v.intersect([CobrandedCardSchema, v.any()])),
            v.minLength(0),
            v.maxLength(25),
          ),
          v.description(
            'An array of merchant cobranded cards used by buyer to complete an order. This array will be present if a merchant has onboarded their cobranded card with PayPal and provided corresponding label(s).',
          ),
        ),
      }),
    ),
    v.description('Additional attributes associated with the use of a PayPal Wallet.'),
  ),
  v.metadata({ ref: 'paypal_wallet_attributes_response' }),
)

export type PaypalWalletAttributesResponse = v.InferOutput<
  typeof PaypalWalletAttributesResponseSchema
>

export const PaypalWalletResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        email_address: v.intersect([
          EmailSchema,
          v.pipe(v.any(), v.description('The email address of the PayPal account holder.')),
        ]),
        account_id: v.intersect([
          AccountId2Schema,
          v.pipe(
            v.any(),
            v.description('The PayPal-assigned ID for the PayPal account holder.'),
            v.metadata({ readOnly: true }),
          ),
        ]),
        account_status: v.pipe(
          v.picklist(['VERIFIED', 'UNVERIFIED']),
          v.description(
            'The account status indicates whether the buyer has verified the financial details associated with their PayPal account.',
          ),
          v.metadata({ readOnly: true }),
        ),
        name: v.intersect([
          NameSchema,
          v.pipe(
            v.custom<unknown>(
              (input) =>
                !v.safeParse(v.union([v.any(), v.any(), v.any(), v.any(), v.any()]), input).success,
            ),
            v.description(
              'The name of the PayPal account holder. Supports only the `given_name` and `surname` properties.',
            ),
          ),
        ]),
        phone_type: PhoneTypeSchema,
        phone_number: v.intersect([
          Phone3Schema,
          v.pipe(
            v.any(),
            v.description(
              'The phone number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). Available only when you enable the **Contact Telephone Number** option in the <a href="https://www.paypal.com/cgi-bin/customerprofileweb?cmd=_profile-website-payments">**Profile & Settings**</a> for the merchant\'s PayPal account. Supports only the `national_number` property.',
            ),
          ),
        ]),
        birth_date: v.intersect([
          DateNoTimeSchema,
          v.pipe(
            v.any(),
            v.description('The birth date of the PayPal account holder in `YYYY-MM-DD` format.'),
          ),
        ]),
        business_name: v.pipe(
          v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(0), v.maxCodePoints(300)),
          v.description(
            'The business name of the PayPal account holder (populated for business accounts only)',
          ),
        ),
        tax_info: v.intersect([
          TaxInfoSchema,
          v.pipe(
            v.any(),
            v.description(
              "The tax information of the PayPal account holder. Required only for Brazilian PayPal account holder's. Both `tax_id` and `tax_id_type` are required.",
            ),
          ),
        ]),
        address: v.intersect([
          AddressPortableSchema,
          v.pipe(
            v.custom<unknown>(
              (input) => !v.safeParse(v.union([v.any(), v.any(), v.any(), v.any()]), input).success,
            ),
            v.description(
              'The address of the PayPal account holder. Supports only the `address_line_1`, `address_line_2`, `admin_area_1`, `admin_area_2`, `postal_code`, and `country_code` properties. Also referred to as the billing address of the customer.',
            ),
          ),
        ]),
        attributes: PaypalWalletAttributesResponseSchema,
        stored_credential: PaypalWalletStoredCredentialSchema,
        experience_status: v.pipe(
          v.picklist(['NOT_STARTED', 'IN_PROGRESS', 'CANCELED', 'APPROVED']),
          v.description(
            "This field indicates the status of PayPal's Checkout experience throughout the order lifecycle. The values reflect the current stage of the checkout process.",
          ),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description('The PayPal Wallet response.'),
  ),
  v.metadata({ ref: 'paypal_wallet_response' }),
)

export type PaypalWalletResponse = v.InferOutput<typeof PaypalWalletResponseSchema>

export const ApplePayCardResponseSchema = v.pipe(
  v.pipe(
    v.intersect([
      v.intersect([
        CardResponseSchema,
        v.custom<unknown>(
          (input) => !v.safeParse(v.union([v.any(), v.any(), v.any()]), input).success,
        ),
      ]),
      v.partial(
        v.object({
          name: v.pipe(
            v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(300)),
            v.description("The card holder's name as it appears on the card."),
          ),
          billing_address: v.intersect([
            AddressPortableSchema,
            v.pipe(
              v.custom<unknown>(
                (input) =>
                  !v.safeParse(v.union([v.any(), v.any(), v.any(), v.any()]), input).success,
              ),
              v.description(
                'The billing address for this card. Supports only the `address_line_1`, `address_line_2`, `admin_area_1`, `admin_area_2`, `postal_code`, and `country_code` properties.',
              ),
            ),
          ]),
          country_code: v.intersect([
            CountryCode2Schema,
            v.pipe(v.any(), v.description('The country where the card is issued.')),
          ]),
        }),
      ),
    ]),
    v.description('The Card from Apple Pay Wallet used to fund the payment.'),
  ),
  v.metadata({ ref: 'apple_pay_card_response' }),
)

export type ApplePayCardResponse = v.InferOutput<typeof ApplePayCardResponseSchema>

export const IbanLastCharsSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^.*[a-zA-Z0-9]{4}.*$/), v.minCodePoints(4), v.maxCodePoints(34)),
    v.description('The last characters of the IBAN used to pay.'),
  ),
  v.metadata({ ref: 'iban_last_chars' }),
)

export type IbanLastChars = v.InferOutput<typeof IbanLastCharsSchema>

export const BancontactSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.intersect([
          FullNameSchema,
          v.pipe(
            v.any(),
            v.description('The name of the account holder associated with this payment method.'),
          ),
        ]),
        country_code: v.intersect([
          CountryCode2Schema,
          v.pipe(v.any(), v.description('The two-character ISO 3166-1 country code.')),
        ]),
        bic: v.intersect([
          BicSchema,
          v.pipe(v.any(), v.description('The bank identification code (BIC).')),
        ]),
        iban_last_chars: IbanLastCharsSchema,
        card_last_digits: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-9]{4}$/), v.codePoints(4)),
          v.description('The last digits of the card used to fund the Bancontact payment.'),
        ),
      }),
    ),
    v.description('Information used to pay Bancontact.'),
  ),
  v.metadata({ ref: 'bancontact' }),
)

export type Bancontact = v.InferOutput<typeof BancontactSchema>

export const BlikOneClickResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        consumer_reference: v.pipe(
          v.pipe(v.string(), v.regex(/^[ -~]{3,64}$/), v.minCodePoints(3), v.maxCodePoints(64)),
          v.description(
            'The merchant generated, unique reference serving as a primary identifier for accounts connected between Blik and a merchant.',
          ),
        ),
      }),
    ),
    v.description('Information used to pay using BLIK one-click flow.'),
  ),
  v.metadata({ ref: 'blik_one_click_response' }),
)

export type BlikOneClickResponse = v.InferOutput<typeof BlikOneClickResponseSchema>

export const BlikSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.intersect([
          FullNameSchema,
          v.pipe(
            v.any(),
            v.description('The name of the account holder associated with this payment method.'),
          ),
        ]),
        country_code: v.intersect([
          CountryCode2Schema,
          v.pipe(v.any(), v.description('The two-character ISO 3166-1 country code.')),
        ]),
        email: v.intersect([
          EmailAddressSchema,
          v.pipe(
            v.any(),
            v.description(
              'The email address of the account holder associated with this payment method.',
            ),
          ),
        ]),
        one_click: v.intersect([
          BlikOneClickResponseSchema,
          v.pipe(v.any(), v.description('The one-click integration flow object.')),
        ]),
      }),
    ),
    v.description('Information used to pay using BLIK.'),
  ),
  v.metadata({ ref: 'blik' }),
)

export type Blik = v.InferOutput<typeof BlikSchema>

export const EpsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.intersect([
          FullNameSchema,
          v.pipe(
            v.any(),
            v.description('The name of the account holder associated with this payment method.'),
          ),
        ]),
        country_code: v.intersect([
          CountryCode2Schema,
          v.pipe(v.any(), v.description('The two-character ISO 3166-1 country code.')),
        ]),
        bic: v.intersect([
          BicSchema,
          v.pipe(v.any(), v.description('The bank identification code (BIC).')),
        ]),
      }),
    ),
    v.description('Information used to pay using eps.'),
  ),
  v.metadata({ ref: 'eps' }),
)

export type Eps = v.InferOutput<typeof EpsSchema>

export const GiropaySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.intersect([
          FullNameSchema,
          v.pipe(
            v.any(),
            v.description('The name of the account holder associated with this payment method.'),
          ),
        ]),
        country_code: v.intersect([
          CountryCode2Schema,
          v.pipe(v.any(), v.description('The two-character ISO 3166-1 country code.')),
        ]),
        bic: v.intersect([
          BicSchema,
          v.pipe(v.any(), v.description('The bank identification code (BIC).')),
        ]),
      }),
    ),
    v.description('Information needed to pay using giropay.'),
  ),
  v.metadata({ ref: 'giropay' }),
)

export type Giropay = v.InferOutput<typeof GiropaySchema>

export const IdealSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.intersect([
          FullNameSchema,
          v.pipe(
            v.any(),
            v.description('The name of the account holder associated with this payment method.'),
          ),
        ]),
        country_code: v.intersect([
          CountryCode2Schema,
          v.pipe(v.any(), v.description('The two-character ISO 3166-1 country code.')),
        ]),
        bic: v.intersect([
          BicSchema,
          v.pipe(v.any(), v.description('The bank identification code (BIC).')),
        ]),
        iban_last_chars: IbanLastCharsSchema,
      }),
    ),
    v.description('Information used to pay using iDEAL.'),
  ),
  v.metadata({ ref: 'ideal' }),
)

export type Ideal = v.InferOutput<typeof IdealSchema>

export const MybankSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.intersect([
          FullNameSchema,
          v.pipe(
            v.any(),
            v.description('The name of the account holder associated with this payment method.'),
          ),
        ]),
        country_code: v.intersect([
          CountryCode2Schema,
          v.pipe(v.any(), v.description('The two-character ISO 3166-1 country code.')),
        ]),
        bic: v.intersect([
          BicSchema,
          v.pipe(v.any(), v.description('The bank identification code (BIC).')),
        ]),
        iban_last_chars: IbanLastCharsSchema,
      }),
    ),
    v.description('Information used to pay using MyBank.'),
  ),
  v.metadata({ ref: 'mybank' }),
)

export type Mybank = v.InferOutput<typeof MybankSchema>

export const P24Schema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.intersect([
          FullNameSchema,
          v.pipe(
            v.any(),
            v.description('The name of the account holder associated with this payment method.'),
          ),
        ]),
        email: v.intersect([
          EmailAddressSchema,
          v.pipe(
            v.any(),
            v.description(
              'The email address of the account holder associated with this payment method.',
            ),
          ),
        ]),
        country_code: v.intersect([
          CountryCode2Schema,
          v.pipe(v.any(), v.description('The two-character ISO 3166-1 country code.')),
        ]),
        payment_descriptor: v.pipe(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(1), v.maxCodePoints(2000)),
          v.description('P24 generated payment description.'),
        ),
        method_id: v.pipe(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(1), v.maxCodePoints(300)),
          v.description('Numeric identifier of the payment scheme or bank used for the payment.'),
        ),
        method_description: v.pipe(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(1), v.maxCodePoints(2000)),
          v.description('Friendly name of the payment scheme or bank used for the payment.'),
        ),
      }),
    ),
    v.description('Information used to pay using P24(Przelewy24).'),
  ),
  v.metadata({ ref: 'p24' }),
)

export type P24 = v.InferOutput<typeof P24Schema>

export const SofortSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.intersect([
          FullNameSchema,
          v.pipe(
            v.any(),
            v.description('The name of the account holder associated with this payment method.'),
          ),
        ]),
        country_code: v.intersect([
          CountryCode2Schema,
          v.pipe(v.any(), v.description('The two-character ISO 3166-1 country code.')),
        ]),
        bic: v.intersect([
          BicSchema,
          v.pipe(v.any(), v.description('The bank identification code (BIC).')),
        ]),
        iban_last_chars: IbanLastCharsSchema,
      }),
    ),
    v.description('Information used to pay using Sofort.'),
  ),
  v.metadata({ ref: 'sofort' }),
)

export type Sofort = v.InferOutput<typeof SofortSchema>

export const TrustlySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.intersect([
          FullNameSchema,
          v.pipe(
            v.any(),
            v.description('The name of the account holder associated with this payment method.'),
          ),
        ]),
        country_code: v.intersect([
          CountryCode2Schema,
          v.pipe(v.any(), v.description('The two-character ISO 3166-1 country code.')),
        ]),
        email: v.intersect([
          EmailAddressSchema,
          v.pipe(
            v.any(),
            v.description(
              'The email address of the account holder associated with this payment method.',
            ),
          ),
        ]),
        bic: v.intersect([
          BicSchema,
          v.pipe(v.any(), v.description('The bank identification code (BIC).')),
        ]),
        iban_last_chars: IbanLastCharsSchema,
      }),
    ),
    v.description('Information needed to pay using Trustly.'),
  ),
  v.metadata({ ref: 'trustly' }),
)

export type Trustly = v.InferOutput<typeof TrustlySchema>

export const ApplePayAttributesResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ vault: VaultResponseSchema })),
    v.description('Additional attributes associated with the use of Apple Pay.'),
  ),
  v.metadata({ ref: 'apple_pay_attributes_response' }),
)

export type ApplePayAttributesResponse = v.InferOutput<typeof ApplePayAttributesResponseSchema>

export const ApplePaySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(
          v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(250)),
          v.description(
            'ApplePay transaction identifier, this will be the unique identifier for this transaction provided by Apple. The pattern is defined by an external party and supports Unicode.',
          ),
        ),
        token: v.pipe(
          v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(10000)),
          v.description(
            'Encrypted ApplePay token, containing card information. This token would be base64encoded. The pattern is defined by an external party and supports Unicode.',
          ),
        ),
        name: v.intersect([FullNameSchema, v.pipe(v.any(), v.description('Name on the wallet.'))]),
        email_address: v.intersect([
          EmailAddressSchema,
          v.pipe(
            v.any(),
            v.description(
              'The email address of the account holder associated with this payment method.',
            ),
          ),
        ]),
        phone_number: v.intersect([
          PhoneSchema,
          v.pipe(
            v.custom<unknown>((input) => !v.safeParse(v.union([v.any(), v.any()]), input).success),
            v.description(
              'The phone number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). Supports only the `national_number` property.',
            ),
          ),
        ]),
        card: v.intersect([
          ApplePayCardResponseSchema,
          v.pipe(v.any(), v.description('The payment card information.')),
        ]),
        attributes: v.intersect([
          ApplePayAttributesResponseSchema,
          v.pipe(v.any(), v.description('Additional attributes associated with apple pay.')),
        ]),
        stored_credential: CardStoredCredentialSchema,
      }),
    ),
    v.description('Information needed to pay using ApplePay.'),
  ),
  v.metadata({ ref: 'apple_pay' }),
)

export type ApplePay = v.InferOutput<typeof ApplePaySchema>

export const GooglePayCardResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(
          v.pipe(v.string(), v.regex(/^.{1,300}$/), v.minCodePoints(1), v.maxCodePoints(300)),
          v.description("The card holder's name as it appears on the card."),
        ),
        last_digits: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-9]{2,4}$/), v.minCodePoints(2), v.maxCodePoints(4)),
          v.description('The last digits of the payment card.'),
          v.metadata({ readOnly: true }),
        ),
        type: v.intersect([
          CardTypeSchema,
          v.pipe(v.any(), v.description('The payment card type.')),
        ]),
        brand: v.intersect([
          CardBrandSchema,
          v.pipe(
            v.any(),
            v.description('The card brand or network. Typically used in the response.'),
          ),
        ]),
        billing_address: v.intersect([
          AddressPortableSchema,
          v.pipe(
            v.custom<unknown>(
              (input) => !v.safeParse(v.union([v.any(), v.any(), v.any(), v.any()]), input).success,
            ),
            v.description(
              'The billing address for this card. Supports only the `address_line_1`, `address_line_2`, `admin_area_1`, `admin_area_2`, `postal_code`, and `country_code` properties.',
            ),
          ),
        ]),
        authentication_result: AuthenticationResponseSchema,
      }),
    ),
    v.description(
      'The payment card to use to fund a Google Pay payment response. Can be a credit or debit card.',
    ),
  ),
  v.metadata({ ref: 'google_pay_card_response' }),
)

export type GooglePayCardResponse = v.InferOutput<typeof GooglePayCardResponseSchema>

export const GooglePaySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.intersect([
          FullNameSchema,
          v.pipe(v.any(), v.description('Name on the account holder associated with Google Pay.')),
        ]),
        email_address: v.intersect([
          EmailAddressSchema,
          v.pipe(
            v.any(),
            v.description('The email address of the account holder associated with Google Pay.'),
          ),
        ]),
        phone_number: v.intersect([
          PhoneWithNationalRequiredAndCountryCodeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The phone number of account holder, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). Supports only the `national_number` property.',
            ),
          ),
        ]),
        card: v.intersect([
          GooglePayCardResponseSchema,
          v.pipe(
            v.any(),
            v.description('The Card from Google Pay Wallet used to fund the payment.'),
          ),
        ]),
      }),
    ),
    v.description('Google Pay Wallet payment data.'),
  ),
  v.metadata({ ref: 'google_pay' }),
)

export type GooglePay = v.InferOutput<typeof GooglePaySchema>

export const VenmoVaultResponseSchema = v.pipe(
  v.pipe(
    v.intersect([
      v.intersect([
        VaultResponseSchema,
        v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
      ]),
      v.partial(v.object({ customer: VenmoWalletCustomerSchema })),
    ]),
    v.description('The details about a saved venmo payment source.'),
  ),
  v.metadata({ ref: 'venmo_vault_response' }),
)

export type VenmoVaultResponse = v.InferOutput<typeof VenmoVaultResponseSchema>

export const VenmoWalletAttributesResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ vault: VenmoVaultResponseSchema })),
    v.description('Additional attributes associated with the use of a Venmo Wallet.'),
  ),
  v.metadata({ ref: 'venmo_wallet_attributes_response' }),
)

export type VenmoWalletAttributesResponse = v.InferOutput<
  typeof VenmoWalletAttributesResponseSchema
>

export const VenmoWalletResponseSchema = v.pipe(
  v.pipe(
    v.object({
      email_address: v.optional(
        v.intersect([
          EmailSchema,
          v.pipe(v.any(), v.description('The email address of the payer.')),
        ]),
      ),
      account_id: v.optional(
        v.intersect([
          AccountId2Schema,
          v.pipe(
            v.any(),
            v.description("This is an immutable system-generated id for a user's Venmo account."),
            v.metadata({ readOnly: true }),
          ),
        ]),
      ),
      user_name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]*$/), v.minCodePoints(1), v.maxCodePoints(50)),
          v.description('The Venmo user name chosen by the user, also know as a Venmo handle.'),
        ),
      ),
      name: v.optional(
        v.intersect([
          NameSchema,
          v.pipe(
            v.custom<unknown>(
              (input) =>
                !v.safeParse(v.union([v.any(), v.any(), v.any(), v.any(), v.any()]), input).success,
            ),
            v.description(
              'The name associated with the Venmo account. Supports only the `given_name` and `surname` properties.',
            ),
          ),
        ]),
      ),
      phone_number: v.optional(
        v.intersect([
          Phone3Schema,
          v.pipe(
            v.any(),
            v.description(
              'The phone number associated with the Venmo account, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). Supports only the `national_number` property.',
            ),
          ),
        ]),
      ),
      address: v.optional(
        v.intersect([
          AddressPortableSchema,
          v.pipe(
            v.custom<unknown>(
              (input) => !v.safeParse(v.union([v.any(), v.any(), v.any(), v.any()]), input).success,
            ),
            v.description(
              'The address of the payer. Supports only the `address_line_1`, `address_line_2`, `admin_area_1`, `admin_area_2`, `postal_code`, and `country_code` properties. Also referred to as the billing address of the customer.',
            ),
          ),
        ]),
      ),
      return_flow: v.pipe(
        v.optional(v.picklist(['AUTO', 'MANUAL']), 'AUTO'),
        v.description(
          'Merchant preference on how the buyer can navigate back to merchant website post approving the transaction on the Venmo App.',
        ),
        v.metadata({ readOnly: true }),
      ),
      attributes: v.optional(VenmoWalletAttributesResponseSchema),
    }),
    v.description('Venmo wallet response.'),
  ),
  v.metadata({ ref: 'venmo_wallet_response' }),
)

export type VenmoWalletResponse = v.InferOutput<typeof VenmoWalletResponseSchema>

export const CryptoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        country_code: v.intersect([
          CountryCodeSchema,
          v.pipe(v.any(), v.description('The two-character ISO 3166-1 purchase country code.')),
        ]),
        name: v.intersect([
          CryptoAccountHolderNameSchema,
          v.pipe(
            v.any(),
            v.description('The name of the account holder associated with Crypto wallet.'),
          ),
        ]),
        experience_context: v.intersect([
          ExperienceContextBaseSchema,
          v.pipe(
            v.custom<unknown>((input) => !v.safeParse(v.union([v.any(), v.any()]), input).success),
            v.description(
              'Customizes the payer experience during the approval process for the payment.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Pay With Crypto details response object.'),
  ),
  v.metadata({ ref: 'crypto' }),
)

export type Crypto = v.InferOutput<typeof CryptoSchema>

export const PaymentSourceResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        card: CardResponseSchema,
        paypal: PaypalWalletResponseSchema,
        bancontact: BancontactSchema,
        blik: BlikSchema,
        eps: EpsSchema,
        giropay: GiropaySchema,
        ideal: IdealSchema,
        mybank: MybankSchema,
        p24: P24Schema,
        sofort: SofortSchema,
        trustly: TrustlySchema,
        apple_pay: ApplePaySchema,
        google_pay: GooglePaySchema,
        venmo: VenmoWalletResponseSchema,
        crypto: CryptoSchema,
      }),
    ),
    v.description('The payment source used to fund the payment.'),
  ),
  v.metadata({ ref: 'payment_source_response' }),
)

export type PaymentSourceResponse = v.InferOutput<typeof PaymentSourceResponseSchema>

export const ItemSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(1), v.maxCodePoints(127)),
        v.description('The item name or title.'),
      ),
      unit_amount: v.intersect([
        MoneySchema,
        v.pipe(
          v.any(),
          v.description(
            'The item price or rate per unit. If you specify <code>unit_amount</code>, <code>purchase_units[].amount.breakdown.item_total</code> is required. Must equal <code>unit_amount * quantity</code> for all items. <code>unit_amount.value</code> can not be a negative number.',
          ),
        ),
      ]),
      tax: v.optional(
        v.intersect([
          MoneySchema,
          v.pipe(
            v.any(),
            v.description(
              'The item tax for each unit. If <code>tax</code> is specified, <code>purchase_units[].amount.breakdown.tax_total</code> is required. Must equal <code>tax * quantity</code> for all items. <code>tax.value</code> can not be a negative number.',
            ),
          ),
        ]),
      ),
      quantity: v.pipe(
        v.pipe(v.string(), v.regex(/^[1-9][0-9]{0,9}$/), v.minCodePoints(0), v.maxCodePoints(10)),
        v.description('The item quantity. Must be a whole number.'),
      ),
      description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(2048)),
          v.description('The detailed item description.'),
        ),
      ),
      sku: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(127)),
          v.description('The stock keeping unit (SKU) for the item.'),
        ),
      ),
      url: v.optional(
        v.pipe(
          v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2048)),
          v.description(
            'The URL to the item being purchased. Visible to buyer and used in buyer experiences.',
          ),
        ),
      ),
      category: v.optional(
        v.pipe(
          v.picklist(['DIGITAL_GOODS', 'PHYSICAL_GOODS', 'DONATION']),
          v.description('The item category type.'),
        ),
      ),
      image_url: v.optional(
        v.pipe(
          v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2048)),
          v.description(
            "The URL of the item's image. File type and size restrictions apply. An image that violates these restrictions will not be honored.",
          ),
        ),
      ),
      upc: v.optional(
        v.intersect([
          UniversalProductCodeSchema,
          v.pipe(v.any(), v.description('The Universal Product Code of the item.')),
        ]),
      ),
      billing_plan: v.optional(OrderBillingPlanSchema),
    }),
    v.description('The details for the items to be purchased.'),
  ),
  v.metadata({ ref: 'item' }),
)

export type Item = v.InferOutput<typeof ItemSchema>

export const TrackerStatusSchema = v.pipe(
  v.pipe(v.picklist(['CANCELLED', 'SHIPPED']), v.description('The status of the item shipment.')),
  v.metadata({ ref: 'tracker_status' }),
)

export type TrackerStatus = v.InferOutput<typeof TrackerStatusSchema>

export const TrackerItemSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(1), v.maxCodePoints(127)),
          v.description('The item name or title.'),
        ),
        quantity: v.pipe(
          v.pipe(v.string(), v.regex(/^[1-9][0-9]{0,9}$/), v.minCodePoints(1), v.maxCodePoints(10)),
          v.description('The item quantity. Must be a whole number.'),
        ),
        sku: v.pipe(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(1), v.maxCodePoints(127)),
          v.description(
            'The stock keeping unit (SKU) for the item. This can contain unicode characters.',
          ),
        ),
        url: v.pipe(
          v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2048)),
          v.description(
            'The URL to the item being purchased. Visible to buyer and used in buyer experiences.',
          ),
        ),
        image_url: v.pipe(
          v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2048)),
          v.description(
            "The URL of the item's image. File type and size restrictions apply. An image that violates these restrictions will not be honored.",
          ),
        ),
        upc: v.intersect([
          UniversalProductCodeSchema,
          v.pipe(v.any(), v.description('The Universal Product Code of the item.')),
        ]),
      }),
    ),
    v.description('The details of the items in the shipment.'),
  ),
  v.metadata({ ref: 'tracker_item' }),
)

export type TrackerItem = v.InferOutput<typeof TrackerItemSchema>

export const LinkSchema2Schema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        additionalItems: v.pipe(v.object({}), v.description('Any additional items.')),
        dependencies: v.pipe(v.object({}), v.description('Any Dependencies.')),
        items: v.pipe(v.object({}), v.description('An item.')),
        definitions: v.pipe(v.object({}), v.description('Definitions.')),
        patternProperties: v.pipe(v.object({}), v.description('The pattern properties.')),
        properties: v.pipe(v.object({}), v.description('Properties.')),
        allOf: v.pipe(
          v.pipe(
            v.array(
              v.pipe(
                v.object({}),
                v.description('A sub-schema against which the data must validate.'),
              ),
            ),
            v.minLength(0),
            v.maxLength(32767),
          ),
          v.description('An array of sub-schemas. The data must validate against all sub-schemas.'),
        ),
        anyOf: v.pipe(
          v.pipe(
            v.array(
              v.pipe(
                v.object({}),
                v.description('A sub-schema against which the data must validate.'),
              ),
            ),
            v.minLength(0),
            v.maxLength(32767),
          ),
          v.description(
            'An array of sub-schemas. The data must validate against one or more sub-schemas.',
          ),
        ),
        oneOf: v.pipe(
          v.pipe(
            v.array(
              v.pipe(
                v.object({}),
                v.description('A sub-schema against which the data must validate.'),
              ),
            ),
            v.minLength(0),
            v.maxLength(32767),
          ),
          v.description('An array of sub-schemas. The data must validate against one sub-schema.'),
        ),
        not: v.pipe(v.object({}), v.description('Not.')),
        links: v.pipe(
          v.pipe(
            v.array(v.pipe(v.object({}), v.description('A link.'), v.metadata({ readOnly: true }))),
            v.minLength(0),
            v.maxLength(32767),
          ),
          v.description('An array of links.'),
          v.metadata({ readOnly: true }),
        ),
        fragmentResolution: v.pipe(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(2147483647)),
          v.description('The fragment resolution.'),
        ),
        media: v.pipe(
          v.partial(
            v.object({
              type: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^[\S\s]*$/),
                  v.minCodePoints(0),
                  v.maxCodePoints(2147483647),
                ),
                v.description(
                  'The media type. See [Multipurpose Internet Mail Extensions (MIME) Part Two: Media Types](https://tools.ietf.org/html/rfc2046).',
                ),
              ),
              binaryEncoding: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^[\S\s]*$/),
                  v.minCodePoints(0),
                  v.maxCodePoints(2147483647),
                ),
                v.description(
                  'The content-encoding scheme. See [Multipurpose Internet Mail Extensions (MIME) Part One: Format of Internet Message Bodies](https://tools.ietf.org/html/rfc2045).',
                ),
              ),
            }),
          ),
          v.description('The media type and context-encoding scheme.'),
        ),
        pathStart: v.pipe(
          v.pipe(v.string(), v.url(), v.minCodePoints(0), v.maxCodePoints(2147483647)),
          v.description(
            "To apply this schema to the instances' URIs, start the URIs with this value.",
          ),
        ),
      }),
    ),
    v.description('The request data or link target.'),
  ),
  v.metadata({ ref: 'link_schema-2' }),
)

export type LinkSchema2 = v.InferOutput<typeof LinkSchema2Schema>

export const LinkDescription2Schema = v.pipe(
  v.pipe(
    v.object({
      href: v.pipe(
        v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(2147483647)),
        v.description(
          'The complete target URL. To make the related call, combine the method with this [URI Template-formatted](https://tools.ietf.org/html/rfc6570) link. For pre-processing, include the `$`, `(`, and `)` characters. The `href` is the key HATEOAS component that links a completed call with a subsequent call.',
        ),
      ),
      rel: v.pipe(
        v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(2147483647)),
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
      title: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(2147483647)),
          v.description('The link title.'),
        ),
      ),
      mediaType: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(2147483647)),
          v.description(
            'The media type, as defined by [RFC 2046](https://www.ietf.org/rfc/rfc2046.txt). Describes the link target.',
          ),
        ),
      ),
      encType: v.pipe(
        v.optional(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(2147483647)),
          'application/json',
        ),
        v.description('The media type in which to submit the request data.'),
      ),
      schema: v.optional(
        v.intersect([
          LinkSchema2Schema,
          v.pipe(v.any(), v.description('The schema that describes the request data.')),
        ]),
      ),
      targetSchema: v.optional(
        v.intersect([
          LinkSchema2Schema,
          v.pipe(v.any(), v.description('The schema that describes the link target.')),
        ]),
      ),
    }),
    v.description(
      'The request-related [HATEOAS link](/api/rest/responses/#hateoas-links) information.',
    ),
  ),
  v.metadata({ ref: 'link_description-2' }),
)

export type LinkDescription2 = v.InferOutput<typeof LinkDescription2Schema>

export const TrackerSchema = v.pipe(
  v.pipe(
    v.intersect([
      v.partial(
        v.object({
          id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[\S\s]*$/),
              v.minCodePoints(0),
              v.maxCodePoints(2147483647),
            ),
            v.description('The tracker id.'),
            v.metadata({ readOnly: true }),
          ),
          status: TrackerStatusSchema,
          items: v.pipe(
            v.pipe(
              v.array(
                v.intersect([
                  TrackerItemSchema,
                  v.pipe(v.any(), v.description('Items in a shipment.')),
                ]),
              ),
              v.minLength(0),
              v.maxLength(32767),
            ),
            v.description('An array of details of items in the shipment.'),
          ),
          links: v.pipe(
            v.pipe(
              v.array(
                v.intersect([
                  LinkDescription2Schema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A request-related [HATEOAS link](/api/rest/responses/#hateoas-links).',
                    ),
                  ),
                ]),
              ),
              v.minLength(0),
              v.maxLength(32767),
            ),
            v.description('An array of request-related HATEOAS links.'),
            v.metadata({ readOnly: true }),
          ),
        }),
      ),
      ActivityTimestampsSchema,
    ]),
    v.description('The tracking response on creation of tracker.'),
  ),
  v.metadata({ ref: 'tracker' }),
)

export type Tracker = v.InferOutput<typeof TrackerSchema>

export const ShippingWithTrackingDetailsSchema = v.pipe(
  v.pipe(
    v.intersect([
      ShippingDetailSchema,
      v.partial(
        v.object({
          phone_number: v.intersect([
            PhoneWithNationalRequiredAndCountryCodeSchema,
            v.pipe(
              v.any(),
              v.description(
                'The phone number of the recipient of the shipped items, which may belong to either the payer, or an alternate contact, for delivery.',
              ),
            ),
          ]),
          trackers: v.pipe(
            v.pipe(v.array(TrackerSchema), v.minLength(0), v.maxLength(32767)),
            v.description('An array of trackers for a transaction.'),
          ),
        }),
      ),
    ]),
    v.description('The order shipping details.'),
  ),
  v.metadata({ ref: 'shipping_with_tracking_details' }),
)

export type ShippingWithTrackingDetails = v.InferOutput<typeof ShippingWithTrackingDetailsSchema>

export const AuthorizationStatusDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        reason: v.pipe(
          v.picklist(['PENDING_REVIEW', 'DECLINED_BY_RISK_FRAUD_FILTERS']),
          v.description('The reason why the authorized status is `PENDING`.'),
        ),
      }),
    ),
    v.description('The details of the authorized payment status.'),
  ),
  v.metadata({ ref: 'authorization_status_details' }),
)

export type AuthorizationStatusDetails = v.InferOutput<typeof AuthorizationStatusDetailsSchema>

export const AuthorizationStatusSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        status: v.pipe(
          v.picklist(['CREATED', 'CAPTURED', 'DENIED', 'PARTIALLY_CAPTURED', 'VOIDED', 'PENDING']),
          v.description('The status for the authorized payment.'),
          v.metadata({ readOnly: true }),
        ),
        status_details: v.intersect([
          AuthorizationStatusDetailsSchema,
          v.pipe(
            v.any(),
            v.description('The details of the authorized order pending status.'),
            v.metadata({ readOnly: true }),
          ),
        ]),
      }),
    ),
    v.description('The status fields and status details for an authorized payment.'),
  ),
  v.metadata({ ref: 'authorization_status' }),
)

export type AuthorizationStatus = v.InferOutput<typeof AuthorizationStatusSchema>

export const SellerProtectionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        status: v.pipe(
          v.picklist(['ELIGIBLE', 'PARTIALLY_ELIGIBLE', 'NOT_ELIGIBLE']),
          v.description(
            'Indicates whether the transaction is eligible for seller protection. For information, see [PayPal Seller Protection for Merchants](https://www.paypal.com/us/webapps/mpp/security/seller-protection).',
          ),
          v.metadata({ readOnly: true }),
        ),
        dispute_categories: v.pipe(
          v.pipe(
            v.array(
              v.pipe(
                v.picklist(['ITEM_NOT_RECEIVED', 'UNAUTHORIZED_TRANSACTION']),
                v.description('The condition that is covered for the transaction.'),
              ),
            ),
            v.minLength(0),
            v.maxLength(32767),
          ),
          v.description('An array of conditions that are covered for the transaction.'),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description(
      'The level of protection offered as defined by [PayPal Seller Protection for Merchants](https://www.paypal.com/us/webapps/mpp/security/seller-protection).',
    ),
  ),
  v.metadata({ ref: 'seller_protection' }),
)

export type SellerProtection = v.InferOutput<typeof SellerProtectionSchema>

export const AuthorizationSchema = v.pipe(
  v.pipe(
    v.intersect([
      AuthorizationStatusSchema,
      v.partial(
        v.object({
          id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[\S\s]*$/),
              v.minCodePoints(0),
              v.maxCodePoints(2147483647),
            ),
            v.description('The PayPal-generated ID for the authorized payment.'),
            v.metadata({ readOnly: true }),
          ),
          amount: v.intersect([
            AmountWithBreakdownSchema,
            v.pipe(
              v.any(),
              v.description('The amount for this authorized payment.'),
              v.metadata({ readOnly: true }),
            ),
          ]),
          invoice_id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[\S\s]*$/),
              v.minCodePoints(0),
              v.maxCodePoints(2147483647),
            ),
            v.description(
              "The API caller-provided external invoice number for this order. Appears in both the payer's transaction history and the emails that the payer receives.",
            ),
            v.metadata({ readOnly: true }),
          ),
          custom_id: v.pipe(
            v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(255)),
            v.description(
              'The API caller-provided external ID. Used to reconcile API caller-initiated transactions with PayPal transactions. Appears in transaction and settlement reports.',
            ),
          ),
          network_transaction_reference: NetworkTransactionSchema,
          seller_protection: v.intersect([
            SellerProtectionSchema,
            v.pipe(v.any(), v.metadata({ readOnly: true })),
          ]),
          expiration_time: v.intersect([
            DateTimeSchema,
            v.pipe(
              v.any(),
              v.description(
                'The date and time when the authorized payment expires, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
              ),
              v.metadata({ readOnly: true }),
            ),
          ]),
          links: v.pipe(
            v.pipe(
              v.array(v.intersect([LinkDescription2Schema, v.any()])),
              v.minLength(0),
              v.maxLength(32767),
            ),
            v.description(
              'An array of related [HATEOAS links](/docs/api/reference/api-responses/#hateoas-links).',
            ),
            v.metadata({ readOnly: true }),
          ),
        }),
      ),
      ActivityTimestampsSchema,
    ]),
    v.description('The authorized payment transaction.'),
  ),
  v.metadata({ ref: 'authorization' }),
)

export type Authorization = v.InferOutput<typeof AuthorizationSchema>

export const ProcessorResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        avs_code: v.pipe(
          v.picklist([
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
          ]),
          v.description(
            'The address verification code for Visa, Discover, Mastercard, or American Express transactions.',
          ),
          v.metadata({ readOnly: true }),
        ),
        cvv_code: v.pipe(
          v.picklist([
            'E',
            'I',
            'M',
            'N',
            'P',
            'S',
            'U',
            'X',
            'All others',
            '0',
            '1',
            '2',
            '3',
            '4',
          ]),
          v.description(
            'The card verification value code for for Visa, Discover, Mastercard, or American Express.',
          ),
          v.metadata({ readOnly: true }),
        ),
        response_code: v.pipe(
          v.picklist([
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
          ]),
          v.description('Processor response code for the non-PayPal payment processor errors.'),
          v.metadata({ readOnly: true }),
        ),
        payment_advice_code: v.pipe(
          v.picklist([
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
          ]),
          v.description(
            'The declined payment transactions might have payment advice codes. The card networks, like Visa and Mastercard, return payment advice codes.',
          ),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description(
      'The processor response information for payment requests, such as direct credit card transactions.',
    ),
  ),
  v.metadata({ ref: 'processor_response' }),
)

export type ProcessorResponse = v.InferOutput<typeof ProcessorResponseSchema>

export const AuthorizationWithAdditionalDataSchema = v.pipe(
  v.pipe(
    v.intersect([
      AuthorizationSchema,
      v.partial(
        v.object({
          processor_response: v.intersect([
            ProcessorResponseSchema,
            v.pipe(
              v.any(),
              v.description('The processor response for card transactions.'),
              v.metadata({ readOnly: true }),
            ),
          ]),
        }),
      ),
    ]),
    v.description(
      'The authorization with additional payment details, such as risk assessment and processor response. These details are populated only for certain payment methods.',
    ),
  ),
  v.metadata({ ref: 'authorization_with_additional_data' }),
)

export type AuthorizationWithAdditionalData = v.InferOutput<
  typeof AuthorizationWithAdditionalDataSchema
>

export const CaptureStatusDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        reason: v.pipe(
          v.picklist([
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
          ]),
          v.description('The reason why the captured payment status is `PENDING` or `DENIED`.'),
        ),
      }),
    ),
    v.description('The details of the captured payment status.'),
  ),
  v.metadata({ ref: 'capture_status_details' }),
)

export type CaptureStatusDetails = v.InferOutput<typeof CaptureStatusDetailsSchema>

export const CaptureStatusSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        status: v.pipe(
          v.picklist([
            'COMPLETED',
            'DECLINED',
            'PARTIALLY_REFUNDED',
            'PENDING',
            'REFUNDED',
            'FAILED',
          ]),
          v.description('The status of the captured payment.'),
          v.metadata({ readOnly: true }),
        ),
        status_details: v.intersect([
          CaptureStatusDetailsSchema,
          v.pipe(
            v.any(),
            v.description('The details of the captured payment status.'),
            v.metadata({ readOnly: true }),
          ),
        ]),
      }),
    ),
    v.description('The status and status details of a captured payment.'),
  ),
  v.metadata({ ref: 'capture_status' }),
)

export type CaptureStatus = v.InferOutput<typeof CaptureStatusSchema>

export const ExchangeRateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        source_currency: v.intersect([
          CurrencyCodeSchema,
          v.pipe(v.any(), v.description('The source currency from which to convert an amount.')),
        ]),
        target_currency: v.intersect([
          CurrencyCodeSchema,
          v.pipe(v.any(), v.description('The target currency to which to convert an amount.')),
        ]),
        value: v.pipe(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(2147483647)),
          v.description(
            'The target currency amount. Equivalent to one unit of the source currency. Formatted as integer or decimal value with one to 15 digits to the right of the decimal point.',
          ),
        ),
      }),
    ),
    v.description(
      'The exchange rate that determines the amount to convert from one currency to another currency.',
    ),
    v.metadata({ readOnly: true }),
  ),
  v.metadata({ ref: 'exchange_rate' }),
)

export type ExchangeRate = v.InferOutput<typeof ExchangeRateSchema>

export const SellerReceivableBreakdownSchema = v.pipe(
  v.pipe(
    v.object({
      gross_amount: v.intersect([
        MoneySchema,
        v.pipe(
          v.any(),
          v.description('The amount for this captured payment in the currency of the transaction.'),
        ),
      ]),
      paypal_fee: v.optional(
        v.intersect([
          MoneySchema,
          v.pipe(
            v.any(),
            v.description(
              'The applicable fee for this captured payment in the currency of the transaction.',
            ),
          ),
        ]),
      ),
      paypal_fee_in_receivable_currency: v.optional(
        v.intersect([
          MoneySchema,
          v.pipe(
            v.any(),
            v.description(
              "The applicable fee for this captured payment in the receivable currency. Returned only in cases the fee is charged in the receivable currency. Example 'CNY'.",
            ),
          ),
        ]),
      ),
      net_amount: v.optional(
        v.intersect([
          MoneySchema,
          v.pipe(
            v.any(),
            v.description(
              'The net amount that the payee receives for this captured payment in their PayPal account. The net amount is computed as <code>gross_amount</code> minus the <code>paypal_fee</code> minus the <code>platform_fees</code>.',
            ),
          ),
        ]),
      ),
      receivable_amount: v.optional(
        v.intersect([
          MoneySchema,
          v.pipe(
            v.any(),
            v.description(
              "The net amount that is credited to the payee's PayPal account. Returned only when the currency of the captured payment is different from the currency of the PayPal account where the payee wants to credit the funds. The amount is computed as <code>net_amount</code> times <code>exchange_rate</code>.",
            ),
          ),
        ]),
      ),
      exchange_rate: v.optional(
        v.intersect([
          ExchangeRateSchema,
          v.pipe(
            v.any(),
            v.description(
              "The exchange rate that determines the amount that is credited to the payee's PayPal account. Returned when the currency of the captured payment is different from the currency of the PayPal account where the payee wants to credit the funds.",
            ),
          ),
        ]),
      ),
      platform_fees: v.optional(
        v.pipe(
          v.pipe(
            v.array(v.intersect([PlatformFeeSchema, v.any()])),
            v.minLength(0),
            v.maxLength(1),
          ),
          v.description(
            'An array of platform or partner fees, commissions, or brokerage fees that associated with the captured payment.',
          ),
        ),
      ),
    }),
    v.description(
      'The detailed breakdown of the capture activity. This is not available for transactions that are in pending state.',
    ),
  ),
  v.metadata({ ref: 'seller_receivable_breakdown' }),
)

export type SellerReceivableBreakdown = v.InferOutput<typeof SellerReceivableBreakdownSchema>

export const CaptureSchema = v.pipe(
  v.pipe(
    v.intersect([
      CaptureStatusSchema,
      v.object({
        id: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[\S\s]*$/),
              v.minCodePoints(0),
              v.maxCodePoints(2147483647),
            ),
            v.description('The PayPal-generated ID for the captured payment.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        amount: v.optional(
          v.intersect([
            AmountWithBreakdownSchema,
            v.pipe(
              v.any(),
              v.description('The amount for this captured payment.'),
              v.metadata({ readOnly: true }),
            ),
          ]),
        ),
        invoice_id: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[\S\s]*$/),
              v.minCodePoints(0),
              v.maxCodePoints(2147483647),
            ),
            v.description(
              "The API caller-provided external invoice number for this order. Appears in both the payer's transaction history and the emails that the payer receives.",
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        custom_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(255)),
            v.description(
              'The API caller-provided external ID. Used to reconcile API caller-initiated transactions with PayPal transactions. Appears in transaction and settlement reports.',
            ),
          ),
        ),
        network_transaction_reference: v.optional(NetworkTransactionSchema),
        seller_protection: v.optional(
          v.intersect([SellerProtectionSchema, v.pipe(v.any(), v.metadata({ readOnly: true }))]),
        ),
        final_capture: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Indicates whether you can make additional captures against the authorized payment. Set to `true` if you do not intend to capture additional payments against the authorization. Set to `false` if you intend to capture additional payments against the authorization.',
          ),
          v.metadata({ readOnly: true }),
        ),
        seller_receivable_breakdown: v.optional(
          v.intersect([
            SellerReceivableBreakdownSchema,
            v.pipe(v.any(), v.metadata({ readOnly: true })),
          ]),
        ),
        disbursement_mode: v.optional(DisbursementModeSchema),
        links: v.optional(
          v.pipe(
            v.pipe(
              v.array(v.intersect([LinkDescription2Schema, v.any()])),
              v.minLength(0),
              v.maxLength(32767),
            ),
            v.description(
              'An array of related [HATEOAS links](/docs/api/reference/api-responses/#hateoas-links).',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        processor_response: v.optional(
          v.intersect([
            ProcessorResponseSchema,
            v.pipe(
              v.any(),
              v.description(
                'An object that provides additional processor information for a direct credit card transaction.',
              ),
            ),
          ]),
        ),
      }),
      ActivityTimestampsSchema,
    ]),
    v.description('A captured payment.'),
  ),
  v.metadata({ ref: 'capture' }),
)

export type Capture = v.InferOutput<typeof CaptureSchema>

export const RefundStatusDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        reason: v.pipe(
          v.literal('ECHECK'),
          v.description('The reason why the refund has the `PENDING` or `FAILED` status.'),
        ),
      }),
    ),
    v.description('The details of the refund status.'),
  ),
  v.metadata({ ref: 'refund_status_details' }),
)

export type RefundStatusDetails = v.InferOutput<typeof RefundStatusDetailsSchema>

export const RefundStatusSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        status: v.pipe(
          v.picklist(['CANCELLED', 'FAILED', 'PENDING', 'COMPLETED']),
          v.description('The status of the refund.'),
          v.metadata({ readOnly: true }),
        ),
        status_details: v.intersect([
          RefundStatusDetailsSchema,
          v.pipe(
            v.any(),
            v.description('The details of the refund status.'),
            v.metadata({ readOnly: true }),
          ),
        ]),
      }),
    ),
    v.description('The refund status with details.'),
  ),
  v.metadata({ ref: 'refund_status' }),
)

export type RefundStatus = v.InferOutput<typeof RefundStatusSchema>

export const NetAmountBreakdownItemSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        payable_amount: v.intersect([
          MoneySchema,
          v.pipe(
            v.any(),
            v.description("The net amount debited from the merchant's PayPal account."),
            v.metadata({ readOnly: true }),
          ),
        ]),
        converted_amount: v.intersect([
          MoneySchema,
          v.pipe(
            v.any(),
            v.description('The converted payable amount.'),
            v.metadata({ readOnly: true }),
          ),
        ]),
        exchange_rate: v.intersect([
          ExchangeRateSchema,
          v.pipe(
            v.any(),
            v.description(
              "The exchange rate that determines the amount that was debited from the merchant's PayPal account.",
            ),
            v.metadata({ readOnly: true }),
          ),
        ]),
      }),
    ),
    v.description(
      'The net amount. Returned when the currency of the refund is different from the currency of the PayPal account where the merchant holds their funds.',
    ),
  ),
  v.metadata({ ref: 'net_amount_breakdown_item' }),
)

export type NetAmountBreakdownItem = v.InferOutput<typeof NetAmountBreakdownItemSchema>

export const RefundSchema = v.pipe(
  v.pipe(
    v.intersect([
      RefundStatusSchema,
      v.pipe(
        v.partial(
          v.object({
            id: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^[\S\s]*$/),
                v.minCodePoints(0),
                v.maxCodePoints(2147483647),
              ),
              v.description('The PayPal-generated ID for the refund.'),
              v.metadata({ readOnly: true }),
            ),
            amount: v.intersect([
              MoneySchema,
              v.pipe(
                v.any(),
                v.description('The amount that the payee refunded to the payer.'),
                v.metadata({ readOnly: true }),
              ),
            ]),
            invoice_id: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^[\S\s]*$/),
                v.minCodePoints(0),
                v.maxCodePoints(2147483647),
              ),
              v.description(
                "The API caller-provided external invoice number for this order. Appears in both the payer's transaction history and the emails that the payer receives.",
              ),
              v.metadata({ readOnly: true }),
            ),
            custom_id: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^[A-Za-z0-9-_.,]*$/),
                v.minCodePoints(1),
                v.maxCodePoints(255),
              ),
              v.description(
                'The API caller-provided external ID. Used to reconcile API caller-initiated transactions with PayPal transactions. Appears in transaction and settlement reports.',
              ),
            ),
            acquirer_reference_number: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^[a-zA-Z0-9]+$/),
                v.minCodePoints(1),
                v.maxCodePoints(36),
              ),
              v.description(
                'Reference ID issued for the card transaction. This ID can be used to track the transaction across processors, card brands and issuing banks.',
              ),
            ),
            note_to_payer: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^[\S\s]*$/),
                v.minCodePoints(0),
                v.maxCodePoints(2147483647),
              ),
              v.description(
                "The reason for the refund. Appears in both the payer's transaction history and the emails that the payer receives.",
              ),
              v.metadata({ readOnly: true }),
            ),
            seller_payable_breakdown: v.pipe(
              v.partial(
                v.object({
                  gross_amount: v.intersect([
                    MoneySchema,
                    v.pipe(
                      v.any(),
                      v.description('The amount that the payee refunded to the payer.'),
                      v.metadata({ readOnly: true }),
                    ),
                  ]),
                  paypal_fee: v.intersect([
                    MoneySchema,
                    v.pipe(
                      v.any(),
                      v.description(
                        'The PayPal fee that was refunded to the payer in the currency of the transaction. This fee might not match the PayPal fee that the payee paid when the payment was captured.',
                      ),
                      v.metadata({ readOnly: true }),
                    ),
                  ]),
                  paypal_fee_in_receivable_currency: v.intersect([
                    MoneySchema,
                    v.pipe(
                      v.any(),
                      v.description(
                        "The PayPal fee that was refunded to the payer in the receivable currency. Returned only in cases when the receivable currency is different from transaction currency. Example 'CNY'.",
                      ),
                      v.metadata({ readOnly: true }),
                    ),
                  ]),
                  net_amount: v.intersect([
                    MoneySchema,
                    v.pipe(
                      v.any(),
                      v.description(
                        "The net amount that the payee's account is debited in the transaction currency. The net amount is calculated as <code>gross_amount</code> minus <code>paypal_fee</code> minus <code>platform_fees</code>.",
                      ),
                      v.metadata({ readOnly: true }),
                    ),
                  ]),
                  net_amount_in_receivable_currency: v.intersect([
                    MoneySchema,
                    v.pipe(
                      v.any(),
                      v.description(
                        "The net amount that the payee's account is debited in the receivable currency. Returned only in cases when the receivable currency is different from transaction currency. Example 'CNY'.",
                      ),
                      v.metadata({ readOnly: true }),
                    ),
                  ]),
                  platform_fees: v.pipe(
                    v.pipe(
                      v.array(v.intersect([PlatformFeeSchema, v.any()])),
                      v.minLength(0),
                      v.maxLength(1),
                    ),
                    v.description(
                      'An array of platform or partner fees, commissions, or brokerage fees for the refund.',
                    ),
                  ),
                  net_amount_breakdown: v.pipe(
                    v.pipe(
                      v.array(v.intersect([NetAmountBreakdownItemSchema, v.any()])),
                      v.minLength(0),
                      v.maxLength(32767),
                    ),
                    v.description(
                      'An array of breakdown values for the net amount. Returned when the currency of the refund is different from the currency of the PayPal account where the payee holds their funds.',
                    ),
                    v.metadata({ readOnly: true }),
                  ),
                  total_refunded_amount: v.intersect([
                    MoneySchema,
                    v.pipe(
                      v.any(),
                      v.description(
                        'The total amount refunded from the original capture to date. For example, if a payer makes a $100 purchase and was refunded $20 a week ago and was refunded $30 in this refund, the `gross_amount` is $30 for this refund and the `total_refunded_amount` is $50.',
                      ),
                    ),
                  ]),
                }),
              ),
              v.description('The breakdown of the refund.'),
              v.metadata({ readOnly: true }),
            ),
            payer: v.intersect([
              PayeeBaseSchema,
              v.pipe(
                v.any(),
                v.description('The details associated with the merchant for this transaction.'),
                v.metadata({ readOnly: true }),
              ),
            ]),
            links: v.pipe(
              v.pipe(
                v.array(v.intersect([LinkDescription2Schema, v.any()])),
                v.minLength(0),
                v.maxLength(32767),
              ),
              v.description(
                'An array of related [HATEOAS links](/docs/api/reference/api-responses/#hateoas-links).',
              ),
              v.metadata({ readOnly: true }),
            ),
          }),
        ),
        v.description(
          'The detailed properties of the refund transaction, including identifiers, amounts, breakdowns, and associated metadata.',
        ),
      ),
      ActivityTimestampsSchema,
    ]),
    v.description('The refund information.'),
  ),
  v.metadata({ ref: 'refund' }),
)

export type Refund = v.InferOutput<typeof RefundSchema>

export const PaymentCollectionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        authorizations: v.pipe(
          v.pipe(
            v.array(
              v.intersect([
                AuthorizationWithAdditionalDataSchema,
                v.pipe(v.any(), v.description('The authorized payment for a purchase unit.')),
              ]),
            ),
            v.minLength(0),
            v.maxLength(32767),
          ),
          v.description(
            'An array of authorized payments for a purchase unit. A purchase unit can have zero or more authorized payments.',
          ),
        ),
        captures: v.pipe(
          v.pipe(
            v.array(
              v.intersect([
                CaptureSchema,
                v.pipe(v.any(), v.description('The captured payment for a purchase unit.')),
              ]),
            ),
            v.minLength(0),
            v.maxLength(32767),
          ),
          v.description(
            'An array of captured payments for a purchase unit. A purchase unit can have zero or more captured payments.',
          ),
        ),
        refunds: v.pipe(
          v.pipe(
            v.array(
              v.intersect([
                RefundSchema,
                v.pipe(v.any(), v.description('A refund for a purchase unit.')),
              ]),
            ),
            v.minLength(0),
            v.maxLength(32767),
          ),
          v.description(
            'An array of refunds for a purchase unit. A purchase unit can have zero or more refunds.',
          ),
        ),
      }),
    ),
    v.description(
      'The collection of payments, or transactions, for a purchase unit in an order. For example, authorized payments, captured payments, and refunds.',
    ),
  ),
  v.metadata({ ref: 'payment_collection' }),
)

export type PaymentCollection = v.InferOutput<typeof PaymentCollectionSchema>

export const PurchaseUnitSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        reference_id: v.pipe(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(1), v.maxCodePoints(256)),
          v.description(
            'The API caller-provided external ID for the purchase unit. Required for multiple purchase units when you must update the order through `PATCH`. If you omit this value and the order contains only one purchase unit, PayPal sets this value to `default`. <blockquote><strong>Note:</strong> If there are multiple purchase units, <code>reference_id</code> is required for each purchase unit.</blockquote>',
          ),
        ),
        amount: AmountWithBreakdownSchema,
        payee: v.intersect([
          PayeeSchema,
          v.pipe(v.any(), v.description('The merchant who receives payment for this transaction.')),
        ]),
        payment_instruction: PaymentInstructionSchema,
        description: v.pipe(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(1), v.maxCodePoints(127)),
          v.description('The purchase description.'),
        ),
        custom_id: v.pipe(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description(
            'The API caller-provided external ID. Used to reconcile API caller-initiated transactions with PayPal transactions. Appears in transaction and settlement reports.',
          ),
        ),
        invoice_id: v.pipe(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(1), v.maxCodePoints(127)),
          v.description('The API caller-provided external invoice ID for this order.'),
        ),
        id: v.pipe(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(1), v.maxCodePoints(19)),
          v.description(
            "The PayPal-generated ID for the purchase unit. This ID appears in both the payer's transaction history and the emails that the payer receives. In addition, this ID is available in transaction and settlement reports that merchants and API callers can use to reconcile transactions. This ID is only available when an order is saved by calling <code>v2/checkout/orders/id/save</code>.",
          ),
        ),
        soft_descriptor: v.pipe(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(1), v.maxCodePoints(22)),
          v.description(
            "The payment descriptor on account transactions on the customer's credit card statement, that PayPal sends to processors. The maximum length of the soft descriptor information that you can pass in the API field is 22 characters, in the following format:<code>22 - len(PAYPAL * (8)) - len(<var>Descriptor in Payment Receiving Preferences of Merchant account</var> + 1)</code>The PAYPAL prefix uses 8 characters.<br/><br/>The soft descriptor supports the following ASCII characters:<ul><li>Alphanumeric characters</li><li>Dashes</li><li>Asterisks</li><li>Periods (.)</li><li>Spaces</li></ul>For Wallet payments marketplace integrations:<ul><li>The merchant descriptor in the Payment Receiving Preferences must be the marketplace name.</li><li>You can't use the remaining space to show the customer service number.</li><li>The remaining spaces can be a combination of seller name and country.</li></ul><br/>For unbranded payments (Direct Card) marketplace integrations, use a combination of the seller name and phone number.",
          ),
        ),
        items: v.pipe(
          v.pipe(
            v.array(v.intersect([ItemSchema, v.pipe(v.any(), v.description('An item.'))])),
            v.minLength(0),
            v.maxLength(32767),
          ),
          v.description('An array of items that the customer purchases from the merchant.'),
        ),
        shipping: v.intersect([
          ShippingWithTrackingDetailsSchema,
          v.pipe(v.any(), v.description('The shipping address and method.')),
        ]),
        supplementary_data: v.intersect([
          SupplementaryDataSchema,
          v.pipe(
            v.any(),
            v.description(
              'Supplementary data about this payment. Merchants and partners can add Level 2 and 3 data to payments to reduce risk and payment processing costs. For more information about processing payments, see <a href="https://developer.paypal.com/docs/checkout/advanced/processing/">checkout</a> or <a href="https://developer.paypal.com/docs/multiparty/checkout/advanced/processing/">multiparty checkout</a>.',
            ),
          ),
        ]),
        payments: v.intersect([
          PaymentCollectionSchema,
          v.pipe(
            v.any(),
            v.description('The comprehensive history of payments for the purchase unit.'),
            v.metadata({ readOnly: true }),
          ),
        ]),
      }),
    ),
    v.description(
      'The purchase unit details. Used to capture required information for the payment contract.',
    ),
  ),
  v.metadata({ ref: 'purchase_unit' }),
)

export type PurchaseUnit = v.InferOutput<typeof PurchaseUnitSchema>

export const OrderStatusSchema = v.pipe(
  v.pipe(
    v.picklist(['CREATED', 'SAVED', 'APPROVED', 'VOIDED', 'COMPLETED', 'PAYER_ACTION_REQUIRED']),
    v.description('The order status.'),
  ),
  v.metadata({ ref: 'order_status' }),
)

export type OrderStatus = v.InferOutput<typeof OrderStatusSchema>

export const OrderSchema = v.pipe(
  v.pipe(
    v.intersect([
      v.intersect([ActivityTimestampsSchema, v.any()]),
      v.pipe(
        v.partial(
          v.object({
            id: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^[\S\s]*$/),
                v.minCodePoints(0),
                v.maxCodePoints(2147483647),
              ),
              v.description('The ID of the order.'),
              v.metadata({ readOnly: true }),
            ),
            payment_source: PaymentSourceResponseSchema,
            intent: CheckoutPaymentIntentSchema,
            payer: v.intersect([
              PayerSchema,
              v.pipe(
                v.any(),
                v.description(
                  'DEPRECATED. The customer is also known as the payer. The Payer object was intended to only be used with the `payment_source.paypal` object. In order to make this design more clear, the details in the `payer` object are now available under `payment_source.paypal`. Please use `payment_source.paypal`. <b>DEPRECATED</b><br><table><tr><th>See</th><th>Since Version</th></tr><tr><td>payment_source.paypal</td><td>2.9</td></tr></table>',
                ),
                v.metadata({ deprecated: true }),
              ),
            ]),
            purchase_units: v.pipe(
              v.pipe(
                v.array(
                  v.intersect([
                    PurchaseUnitSchema,
                    v.pipe(
                      v.any(),
                      v.description(
                        'A purchase unit. Establishes a contract between a customer and merchant.',
                      ),
                    ),
                  ]),
                ),
                v.minLength(1),
                v.maxLength(10),
              ),
              v.description(
                'An array of purchase units. Each purchase unit establishes a contract between a customer and merchant. Each purchase unit represents either a full or partial order that the customer intends to purchase from the merchant.',
              ),
            ),
            status: v.intersect([
              OrderStatusSchema,
              v.pipe(v.any(), v.metadata({ readOnly: true })),
            ]),
            links: v.pipe(
              v.pipe(
                v.array(
                  v.intersect([
                    LinkDescription2Schema,
                    v.pipe(
                      v.any(),
                      v.description(
                        'A request-related [HATEOAS link](/api/rest/responses/#hateoas-links). To complete payer approval, use the `approve` link with the `GET` method.',
                      ),
                    ),
                  ]),
                ),
                v.minLength(0),
                v.maxLength(32767),
              ),
              v.description(
                'An array of request-related HATEOAS links. To complete payer approval, use the `approve` link to redirect the payer. The API caller has 6 hours (default setting, this which can be changed by your account manager to 24/48/72 hours to accommodate your use case) from the time the order is created, to redirect your payer. Once redirected, the API caller has 6 hours for the payer to approve the order and either authorize or capture the order. If you are not using the PayPal JavaScript SDK to initiate PayPal Checkout (in context) ensure that you include `application_context.return_url` is specified or you will get "We\'re sorry, Things don\'t appear to be working at the moment" after the payer approves the payment.',
              ),
              v.metadata({ readOnly: true }),
            ),
          }),
        ),
        v.description('The order details.'),
      ),
    ]),
    v.description('The order details.'),
  ),
  v.metadata({ ref: 'order' }),
)

export type Order = v.InferOutput<typeof OrderSchema>

export const PatchSchema = v.pipe(
  v.pipe(
    v.object({
      op: v.pipe(
        v.picklist(['add', 'remove', 'replace', 'move', 'copy', 'test']),
        v.description('The operation.'),
      ),
      path: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(2147483647)),
          v.description(
            'The <a href="https://tools.ietf.org/html/rfc6901">JSON Pointer</a> to the target document location at which to complete the operation.',
          ),
        ),
      ),
      value: v.optional(
        v.pipe(
          v.any(),
          v.description(
            'The value to apply. The <code>remove</code>, <code>copy</code>, and <code>move</code> operations do not require a value. Since <a href="https://www.rfc-editor.org/rfc/rfc6902">JSON Patch</a> allows any type for <code>value</code>, the <code>type</code> property is not specified.',
          ),
        ),
      ),
      from: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(0), v.maxCodePoints(2147483647)),
          v.description(
            'The <a href="https://tools.ietf.org/html/rfc6901">JSON Pointer</a> to the target document location from which to move the value. Required for the <code>move</code> operation.',
          ),
        ),
      ),
    }),
    v.description('The JSON patch object to apply partial updates to resources.'),
  ),
  v.metadata({ ref: 'patch' }),
)

export type Patch = v.InferOutput<typeof PatchSchema>

export const PatchRequestSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(v.intersect([PatchSchema, v.any()])), v.minLength(0), v.maxLength(32767)),
    v.description('An array of JSON patch objects to apply partial updates to resources.'),
  ),
  v.metadata({ ref: 'patch_request' }),
)

export type PatchRequest = v.InferOutput<typeof PatchRequestSchema>

export const OrderConfirmApplicationContextSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        brand_name: v.pipe(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(1), v.maxCodePoints(127)),
          v.description(
            'Label to present to your payer as part of the PayPal hosted web experience.',
          ),
        ),
        locale: v.intersect([
          LanguageSchema,
          v.pipe(
            v.any(),
            v.description(
              'The BCP 47-formatted locale of pages that the PayPal payment experience shows. PayPal supports a five-character code. For example, `da-DK`, `he-IL`, `id-ID`, `ja-JP`, `no-NO`, `pt-BR`, `ru-RU`, `sv-SE`, `th-TH`, `zh-CN`, `zh-HK`, or `zh-TW`.',
            ),
          ),
        ]),
        return_url: v.pipe(
          v.pipe(v.string(), v.url(), v.minCodePoints(10), v.maxCodePoints(4000)),
          v.description(
            'The URL where the customer is redirected after the customer approves the payment.',
          ),
        ),
        cancel_url: v.pipe(
          v.pipe(v.string(), v.url(), v.minCodePoints(10), v.maxCodePoints(4000)),
          v.description(
            'The URL where the customer is redirected after the customer cancels the payment.',
          ),
        ),
        stored_payment_source: StoredPaymentSourceSchema,
      }),
    ),
    v.description('Customizes the payer confirmation experience.'),
  ),
  v.metadata({ ref: 'order_confirm_application_context' }),
)

export type OrderConfirmApplicationContext = v.InferOutput<
  typeof OrderConfirmApplicationContextSchema
>

export const ConfirmOrderRequestSchema = v.pipe(
  v.pipe(
    v.object({
      payment_source: PaymentSourceSchema,
      application_context: v.optional(OrderConfirmApplicationContextSchema),
    }),
    v.description(
      'Payer confirms the intent to pay for the Order using the provided payment source.',
    ),
  ),
  v.metadata({ ref: 'confirm_order_request' }),
)

export type ConfirmOrderRequest = v.InferOutput<typeof ConfirmOrderRequestSchema>

export const OrderAuthorizeRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        payment_source: v.intersect([
          PaymentSourceSchema,
          v.pipe(
            v.any(),
            v.description(
              'The source of payment for the order, which can be a token or a card. Use this object only if you have not redirected the user after order creation to approve the payment. In such cases, the user-selected payment method in the PayPal flow is implicitly used.',
            ),
          ),
        ]),
      }),
    ),
    v.description('The authorization of an order request.'),
  ),
  v.metadata({ ref: 'order_authorize_request' }),
)

export type OrderAuthorizeRequest = v.InferOutput<typeof OrderAuthorizeRequestSchema>

export const OrderAuthorizeResponseSchema = v.pipe(
  v.pipe(
    v.intersect([
      v.intersect([ActivityTimestampsSchema, v.any()]),
      v.pipe(
        v.partial(
          v.object({
            id: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^[\S\s]*$/),
                v.minCodePoints(0),
                v.maxCodePoints(2147483647),
              ),
              v.description('The ID of the order.'),
              v.metadata({ readOnly: true }),
            ),
            payment_source: v.intersect([
              PaymentSourceResponseSchema,
              v.custom<unknown>(
                (input) =>
                  !v.safeParse(
                    v.union([
                      v.any(),
                      v.any(),
                      v.any(),
                      v.any(),
                      v.any(),
                      v.any(),
                      v.any(),
                      v.any(),
                      v.any(),
                      v.any(),
                      v.any(),
                      v.any(),
                      v.any(),
                      v.any(),
                      v.any(),
                      v.any(),
                      v.any(),
                      v.any(),
                      v.any(),
                      v.any(),
                      v.any(),
                      v.any(),
                      v.any(),
                    ]),
                    input,
                  ).success,
              ),
            ]),
            intent: CheckoutPaymentIntentSchema,
            payer: PayerSchema,
            purchase_units: v.pipe(
              v.pipe(
                v.array(
                  v.intersect([
                    PurchaseUnitSchema,
                    v.pipe(
                      v.any(),
                      v.description(
                        'A purchase unit. Establishes a contract between a customer and merchant.',
                      ),
                    ),
                  ]),
                ),
                v.minLength(1),
                v.maxLength(10),
              ),
              v.description(
                'An array of purchase units. Each purchase unit establishes a contract between a customer and merchant. Each purchase unit represents either a full or partial order that the customer intends to purchase from the merchant.',
              ),
            ),
            status: v.intersect([
              OrderStatusSchema,
              v.pipe(v.any(), v.metadata({ readOnly: true })),
            ]),
            links: v.pipe(
              v.pipe(
                v.array(
                  v.intersect([
                    LinkDescription2Schema,
                    v.pipe(
                      v.any(),
                      v.description(
                        'A request-related [HATEOAS link](/api/rest/responses/#hateoas-links). To complete payer approval, use the `approve` link with the `GET` method.',
                      ),
                    ),
                  ]),
                ),
                v.minLength(0),
                v.maxLength(32767),
              ),
              v.description(
                'An array of request-related HATEOAS links. To complete payer approval, use the `approve` link to redirect the payer. The API caller has 6 hours (default setting, this which can be changed by your account manager to 24/48/72 hours to accommodate your use case) from the time the order is created, to redirect your payer. Once redirected, the API caller has 6 hours for the payer to approve the order and either authorize or capture the order. If you are not using the PayPal JavaScript SDK to initiate PayPal Checkout (in context) ensure that you include `application_context.return_url` is specified or you will get "We\'re sorry, Things don\'t appear to be working at the moment" after the payer approves the payment.',
              ),
              v.metadata({ readOnly: true }),
            ),
          }),
        ),
        v.description('The order authorize response.'),
      ),
    ]),
    v.description('The order authorize response.'),
  ),
  v.metadata({ ref: 'order_authorize_response' }),
)

export type OrderAuthorizeResponse = v.InferOutput<typeof OrderAuthorizeResponseSchema>

export const OrderCaptureRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        payment_source: v.intersect([
          PaymentSourceSchema,
          v.custom<unknown>(
            (input) =>
              !v.safeParse(
                v.union([
                  v.any(),
                  v.any(),
                  v.any(),
                  v.any(),
                  v.any(),
                  v.any(),
                  v.any(),
                  v.any(),
                  v.any(),
                  v.any(),
                  v.any(),
                  v.any(),
                  v.any(),
                  v.any(),
                  v.any(),
                  v.any(),
                  v.any(),
                  v.any(),
                  v.any(),
                  v.any(),
                  v.any(),
                  v.any(),
                  v.any(),
                  v.any(),
                  v.any(),
                  v.any(),
                  v.any(),
                  v.any(),
                  v.any(),
                  v.any(),
                  v.any(),
                  v.any(),
                  v.any(),
                  v.any(),
                  v.any(),
                  v.any(),
                  v.any(),
                  v.any(),
                  v.any(),
                ]),
                input,
              ).success,
          ),
        ]),
      }),
    ),
    v.description('Completes an capture payment for an order.'),
  ),
  v.metadata({ ref: 'order_capture_request' }),
)

export type OrderCaptureRequest = v.InferOutput<typeof OrderCaptureRequestSchema>

export const ShipmentCarrierSchema = v.pipe(
  v.pipe(
    v.picklist([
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
    ]),
    v.description(
      'The carrier for the shipment. Some carriers have a global version as well as local subsidiaries. The subsidiaries are repeated over many countries and might also have an entry in the global list. Choose the carrier for your country. If the carrier is not available for your country, choose the global version of the carrier. If your carrier name is not in the list, set `carrier` to `OTHER` and set carrier name in `carrier_name_other`. For allowed values, see <a href="/docs/tracking/reference/carriers/">Carriers</a>.',
    ),
  ),
  v.metadata({ ref: 'shipment_carrier' }),
)

export type ShipmentCarrier = v.InferOutput<typeof ShipmentCarrierSchema>

export const ShipmentTrackerSchema = v.pipe(
  v.pipe(
    v.object({
      tracking_number: v.pipe(
        v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(1), v.maxCodePoints(64)),
        v.description('The tracking number for the shipment. This property supports Unicode.'),
      ),
      carrier: ShipmentCarrierSchema,
      carrier_name_other: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[\S\s]*$/), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description(
            'The name of the carrier for the shipment. Provide this value only if the carrier parameter is OTHER. This property supports Unicode.',
          ),
        ),
      ),
    }),
    v.description('The tracking information for a shipment.'),
  ),
  v.metadata({ ref: 'shipment_tracker' }),
)

export type ShipmentTracker = v.InferOutput<typeof ShipmentTrackerSchema>

export const OrderTrackerRequestSchema = v.pipe(
  v.pipe(
    v.intersect([
      ShipmentTrackerSchema,
      v.pipe(
        v.object({
          capture_id: v.pipe(
            v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]*$/), v.minCodePoints(1), v.maxCodePoints(50)),
            v.description('The PayPal capture ID.'),
          ),
          notify_payer: v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              "If true, PayPal will send an email notification to the payer of the PayPal transaction. The email contains the tracking details provided through the Orders tracking API request. Independent of any value passed for `notify_payer`, the payer may receive tracking notifications within the PayPal app, based on the user's notification preferences.",
            ),
          ),
          items: v.optional(
            v.pipe(
              v.pipe(
                v.array(
                  v.intersect([
                    TrackerItemSchema,
                    v.pipe(v.any(), v.description('Items in a shipment.')),
                  ]),
                ),
                v.minLength(0),
                v.maxLength(32767),
              ),
              v.description('An array of details of items in the shipment.'),
            ),
          ),
        }),
        v.description('The tracking details of an order.'),
      ),
    ]),
    v.description('The tracking details of an order.'),
  ),
  v.metadata({ ref: 'order_tracker_request' }),
)

export type OrderTrackerRequest = v.InferOutput<typeof OrderTrackerRequestSchema>

export const OrderUpdateCallbackRequestSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[A-Z0-9-]+$/), v.minCodePoints(1), v.maxCodePoints(36)),
          v.description('The ID of the order.'),
          v.metadata({ readOnly: true }),
        ),
      ),
      shipping_address: v.optional(
        v.intersect([
          AddressPortableSchema,
          v.pipe(
            v.custom<unknown>(
              (input) =>
                !v.safeParse(v.union([v.any(), v.any(), v.any(), v.any(), v.any(), v.any()]), input)
                  .success,
            ),
            v.description(
              'Redacted shipping address to be used for shipping options and tax calculations.',
            ),
          ),
        ]),
      ),
      shipping_option: v.optional(
        v.intersect([
          ShippingOptionSchema,
          v.pipe(
            v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
            v.description('Buyer selected shipping option.'),
          ),
        ]),
      ),
      purchase_units: v.pipe(
        v.pipe(v.array(v.intersect([PurchaseUnitRequestSchema, v.any()])), v.length(1)),
        v.description(
          'An array of purchase units. At present only 1 purchase_unit is supported. Each purchase unit establishes a contract between a payer and the payee. Each purchase unit represents either a full or partial order that the payer intends to purchase from the payee.',
        ),
      ),
    }),
    v.description('Shipping Options Callback request. This will be implemented by the merchants.'),
  ),
  v.metadata({ ref: 'order_update_callback_request' }),
)

export type OrderUpdateCallbackRequest = v.InferOutput<typeof OrderUpdateCallbackRequestSchema>

export const OrderUpdateCallbackResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(
          v.pipe(v.string(), v.regex(/^[A-Z0-9-]+$/), v.minCodePoints(1), v.maxCodePoints(36)),
          v.description('The ID of the order.'),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description('Returns the updated shipping options for an order.'),
  ),
  v.metadata({ ref: 'order_update_callback_response' }),
)

export type OrderUpdateCallbackResponse = v.InferOutput<typeof OrderUpdateCallbackResponseSchema>

export const OrderUpdateCallbackErrorResponseDetailsSchema = v.pipe(
  v.pipe(
    v.object({
      field: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(0), v.maxCodePoints(256)),
          v.description(
            "The field that caused the error. If this field is in the body, set this value to the field's JSON pointer value. Required for client-side errors.",
          ),
        ),
      ),
      value: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(0), v.maxCodePoints(1024)),
          v.description('The value of the field that caused the error.'),
        ),
      ),
      issue: v.pipe(
        v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(0), v.maxCodePoints(256)),
        v.description('The unique, fine-grained application-level error code.'),
      ),
    }),
    v.description('The error details. Required for client-side `4XX` errors.'),
  ),
  v.metadata({ ref: 'order_update_callback_error_response_details' }),
)

export type OrderUpdateCallbackErrorResponseDetails = v.InferOutput<
  typeof OrderUpdateCallbackErrorResponseDetailsSchema
>

export const OrderUpdateCallbackErrorResponseSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(256)),
        v.description('The human-readable, unique name of the error.'),
      ),
      message: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(2048)),
          v.description('The message that describes the error.'),
        ),
      ),
      details: v.optional(
        v.pipe(
          v.pipe(
            v.array(OrderUpdateCallbackErrorResponseDetailsSchema),
            v.minLength(1),
            v.maxLength(100),
          ),
          v.description('An array of additional details about the error.'),
        ),
      ),
    }),
    v.description('The error details.'),
  ),
  v.metadata({ ref: 'order_update_callback_error_response' }),
)

export type OrderUpdateCallbackErrorResponse = v.InferOutput<
  typeof OrderUpdateCallbackErrorResponseSchema
>

export const PaypalClientMetadataIdParamsSchema = resolver(GuidSchema)
export const AuthorizationParamsSchema = resolver(StandardHeaderSchemaSchema)
export const PaypalAuthAssertionParamsSchema = resolver(
  v.pipe(
    v.pipe(v.string(), v.regex(/^.*$/), v.minCodePoints(1), v.maxCodePoints(10000)),
    v.description(
      'Header for an API client-provided JWT assertion that identifies the merchant. Establishing the consent to act-on-behalf of a merchant is a prerequisite for using this header.',
    ),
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
