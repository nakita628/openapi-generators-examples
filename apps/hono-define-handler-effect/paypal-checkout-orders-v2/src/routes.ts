import { defineHandler } from 'hono/factory'
import { Effect, Schema } from 'effect'

export const GuidSchema = Schema.String.check(
  Schema.isPattern(/^[A-Za-z0-9-{}(),]*$/),
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 68, {
    expected: 'a string of at most 68 characters',
  }),
).annotate({ description: 'A Globally Unique Identifier (GUID) value.' })

export type Guid = Schema.Schema.Type<typeof GuidSchema>

export const StandardHeaderSchemaSchema = Schema.String.check(
  Schema.isPattern(/^.*$/),
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 16000, {
    expected: 'a string of at most 16000 characters',
  }),
).annotate({
  description:
    'Standard headers are generally less restrictive in structure due to historical precedent across browsers, etc. This is a common schema for use in defining most standard headers.',
})

export type StandardHeaderSchema = Schema.Schema.Type<typeof StandardHeaderSchemaSchema>

export const CheckoutPaymentIntentSchema = Schema.Literals(['CAPTURE', 'AUTHORIZE']).annotate({
  description:
    'The intent to either capture payment immediately or authorize a payment for an order after order creation.',
})

export type CheckoutPaymentIntent = Schema.Schema.Type<typeof CheckoutPaymentIntentSchema>

export const EmailSchema = Schema.String.check(
  Schema.isPattern(
    /^.*(?:[a-zA-Z0-9!#$%&'*+\/=?^_`{|}~-]+(?:\.[a-zA-Z0-9!#$%&'*+\/=?^_`{|}~-]+)*|(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21\x23-\x5b\x5d-\x7f]|\[\x01-\x09\x0b\x0c\x0e-\x7f])*")@(?:(?:[a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?\.)+[a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?|\[(?:(?:(2(5[0-5]|[0-4][0-9])|1[0-9][0-9]|[1-9]?[0-9]))\.){3}(?:(2(5[0-5]|[0-4][0-9])|1[0-9][0-9]|[1-9]?[0-9])|[a-zA-Z0-9-]*[a-zA-Z0-9]:(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21-\x5a\x53-\x7f]|\[\x01-\x09\x0b\x0c\x0e-\x7f])+)\]).*$/,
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

export type Email = Schema.Schema.Type<typeof EmailSchema>

export const AccountIdSchema = Schema.String.check(
  Schema.isPattern(/^[2-9A-HJ-NP-Z]{13}$/),
  Schema.makeFilter((input) => [...input].length === 13, { expected: 'a string of 13 characters' }),
).annotate({ description: 'The account identifier for a PayPal account.' })

export type AccountId = Schema.Schema.Type<typeof AccountIdSchema>

export const PayerBaseSchema = Schema.Struct({
  email_address: Schema.optionalKey(
    (() => {
      const M0 = EmailSchema
      const M1 = Schema.Unknown.annotate({ description: 'The email address of the payer.' })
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
    })(),
  ),
  payer_id: Schema.optionalKey(
    (() => {
      const M0 = AccountIdSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The PayPal-assigned ID for the payer.',
        readOnly: true,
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
    })(),
  ),
}).annotate({
  description:
    'The customer who approves and pays for the order. The customer is also known as the payer.',
})

export type PayerBase = Schema.Schema.Type<typeof PayerBaseSchema>

export const NameSchema = Schema.Struct({
  prefix: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[\S\s]*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 140, {
        expected: 'a string of at most 140 characters',
      }),
    ).annotate({ description: "The prefix, or title, to the party's name." }),
  ),
  given_name: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[\S\s]*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 140, {
        expected: 'a string of at most 140 characters',
      }),
    ).annotate({ description: "When the party is a person, the party's given, or first, name." }),
  ),
  surname: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[\S\s]*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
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
      Schema.isPattern(/^[\S\s]*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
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
      Schema.isPattern(/^[\S\s]*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 140, {
        expected: 'a string of at most 140 characters',
      }),
    ).annotate({ description: "The suffix for the party's name." }),
  ),
  full_name: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[\S\s]*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 300, {
        expected: 'a string of at most 300 characters',
      }),
    ).annotate({ description: "When the party is a person, the party's full name." }),
  ),
}).annotate({ description: 'The name of the party.' })

export type Name = Schema.Schema.Type<typeof NameSchema>

export const PhoneTypeSchema = Schema.Literals([
  'FAX',
  'HOME',
  'MOBILE',
  'OTHER',
  'PAGER',
]).annotate({ description: 'The phone type.' })

export type PhoneType = Schema.Schema.Type<typeof PhoneTypeSchema>

export const PhoneNumberWithoutCountryCodeSchema = Schema.Struct({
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
}).annotate({
  description:
    'A structured representation of a phone number conforming to the international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en),requiring only the national_number field.',
})

export type PhoneNumberWithoutCountryCode = Schema.Schema.Type<
  typeof PhoneNumberWithoutCountryCodeSchema
>

export const PhoneWithTypeSchema = Schema.Struct({
  phone_type: Schema.optionalKey(PhoneTypeSchema),
  phone_number: (() => {
    const M0 = PhoneNumberWithoutCountryCodeSchema
    const M1 = Schema.Unknown.annotate({
      description:
        'The phone number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). Supports only the `national_number` property.',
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
  })(),
}).annotate({ description: 'The phone information.' })

export type PhoneWithType = Schema.Schema.Type<typeof PhoneWithTypeSchema>

export const DateNoTimeSchema = Schema.String.check(
  Schema.isPattern(/^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])$/),
  Schema.makeFilter((input) => [...input].length === 10, { expected: 'a string of 10 characters' }),
).annotate({
  description:
    'The stand-alone date, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). To represent special legal values, such as a date of birth, you should use dates with no associated time or time-zone data. Whenever possible, use the standard `date_time` type. This regular expression does not validate all dates. For example, February 31 is valid and nothing is known about leap years.',
})

export type DateNoTime = Schema.Schema.Type<typeof DateNoTimeSchema>

export const TaxInfoSchema = Schema.Struct({
  tax_id: Schema.String.check(
    Schema.isPattern(/^.*([a-zA-Z0-9]).*$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 14, {
      expected: 'a string of at most 14 characters',
    }),
  ).annotate({ description: "The customer's tax ID value." }),
  tax_id_type: Schema.Literals(['BR_CPF', 'BR_CNPJ']).annotate({
    description: "The customer's tax ID type.",
  }),
}).annotate({
  description:
    'The tax ID of the customer. The customer is also known as the payer. Both `tax_id` and `tax_id_type` are required.',
})

export type TaxInfo = Schema.Schema.Type<typeof TaxInfoSchema>

export const CountryCodeSchema = Schema.String.check(
  Schema.isPattern(/^([A-Z]{2}|C2)$/),
  Schema.makeFilter((input) => [...input].length === 2, { expected: 'a string of 2 characters' }),
).annotate({
  description:
    'The [2-character ISO 3166-1 code](/api/rest/reference/country-codes/) that identifies the country or region.<blockquote><strong>Note:</strong> The country code for Great Britain is <code>GB</code> and not <code>UK</code> as used in the top-level domain names for that country. Use the `C2` country code for China worldwide for comparable uncontrolled price (CUP) method, bank card, and cross-border transactions.</blockquote>',
})

export type CountryCode = Schema.Schema.Type<typeof CountryCodeSchema>

export const AddressPortableSchema = Schema.Struct({
  address_line_1: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[\S\s]*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 300, {
        expected: 'a string of at most 300 characters',
      }),
    ).annotate({
      description:
        'The first line of the address, such as number and street, for example, `173 Drury Lane`. Needed for data entry, and Compliance and Risk checks. This field needs to pass the full address.',
    }),
  ),
  address_line_2: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[\S\s]*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 300, {
        expected: 'a string of at most 300 characters',
      }),
    ).annotate({
      description: 'The second line of the address, for example, a suite or apartment number.',
    }),
  ),
  address_line_3: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[\S\s]*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ).annotate({
      description:
        'The third line of the address, if needed. Examples include a street complement for Brazil, direction text, such as `next to Walmart`, or a landmark in an Indian address.',
    }),
  ),
  admin_area_4: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[\S\s]*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ).annotate({
      description:
        'The neighborhood, ward, or district. This is smaller than `admin_area_level_3` or `sub_locality`. Value is:<ul><li>The postal sorting code that is used in Guernsey and many French territories, such as French Guiana.</li><li>The fine-grained administrative levels in China.</li></ul>',
    }),
  ),
  admin_area_3: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[\S\s]*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ).annotate({
      description:
        "The sub-locality, suburb, neighborhood, or district. This is smaller than `admin_area_level_2`. Value is:<ul><li>Brazil. Suburb, *bairro*, or neighborhood.</li><li>India. Sub-locality or district. Street name information isn't always available, but a sub-locality or district can be a very small area.</li></ul>",
    }),
  ),
  admin_area_2: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[\S\s]*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 120, {
        expected: 'a string of at most 120 characters',
      }),
    ).annotate({ description: 'A city, town, or village. Smaller than `admin_area_level_1`.' }),
  ),
  admin_area_1: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[\S\s]*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 300, {
        expected: 'a string of at most 300 characters',
      }),
    ).annotate({
      description:
        'The highest-level sub-division in a country, which is usually a province, state, or ISO-3166-2 subdivision. This data is formatted for postal delivery, for example, `CA` and not `California`. Value, by country, is:<ul><li>UK. A county.</li><li>US. A state.</li><li>Canada. A province.</li><li>Japan. A prefecture.</li><li>Switzerland. A *kanton*.</li></ul>',
    }),
  ),
  postal_code: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[\S\s]*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 60, {
        expected: 'a string of at most 60 characters',
      }),
    ).annotate({
      description:
        'The postal code, which is the ZIP code or equivalent. Typically required for countries with a postal code or an equivalent. See [postal code](https://en.wikipedia.org/wiki/Postal_code).',
    }),
  ),
  country_code: CountryCodeSchema,
  address_details: Schema.optionalKey(
    Schema.Struct({
      street_number: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^[\S\s]*$/),
          Schema.makeFilter((input) => [...input].length >= 0, {
            expected: 'a string of at least 0 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 100, {
            expected: 'a string of at most 100 characters',
          }),
        ).annotate({ description: 'The street number.' }),
      ),
      street_name: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^[\S\s]*$/),
          Schema.makeFilter((input) => [...input].length >= 0, {
            expected: 'a string of at least 0 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 100, {
            expected: 'a string of at most 100 characters',
          }),
        ).annotate({ description: 'The street name. Just `Drury` in `Drury Lane`.' }),
      ),
      street_type: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^[\S\s]*$/),
          Schema.makeFilter((input) => [...input].length >= 0, {
            expected: 'a string of at least 0 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 100, {
            expected: 'a string of at most 100 characters',
          }),
        ).annotate({
          description: 'The street type. For example, avenue, boulevard, road, or expressway.',
        }),
      ),
      delivery_service: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^[\S\s]*$/),
          Schema.makeFilter((input) => [...input].length >= 0, {
            expected: 'a string of at least 0 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 100, {
            expected: 'a string of at most 100 characters',
          }),
        ).annotate({
          description: 'The delivery service. Post office box, bag number, or post office name.',
        }),
      ),
      building_name: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^[\S\s]*$/),
          Schema.makeFilter((input) => [...input].length >= 0, {
            expected: 'a string of at least 0 characters',
          }),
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
          Schema.isPattern(/^[\S\s]*$/),
          Schema.makeFilter((input) => [...input].length >= 0, {
            expected: 'a string of at least 0 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 100, {
            expected: 'a string of at most 100 characters',
          }),
        ).annotate({
          description:
            'The first-order entity below a named building or location that represents the sub-premise. Usually a single building within a collection of buildings with a common name. Can be a flat, story, floor, room, or apartment.',
        }),
      ),
    }).annotate({
      description:
        "The non-portable additional address details include fine-grain address information for Compliance, Risk, and other scenarios. This isn't portable with common third-party and open source applications. This can include data that is redundant with core fields. For example, `address_portable.address_line_1` is usually a combination of `address_details.street_number`, `street_name`, and `street_type`.",
    }),
  ),
}).annotate({
  description:
    'The portable international postal address. Maps to [AddressValidationMetadata](https://github.com/googlei18n/libaddressinput/wiki/AddressValidationMetadata) and HTML 5.1 [Autofilling form controls: the autocomplete attribute](https://www.w3.org/TR/html51/sec-forms.html#autofilling-form-controls-the-autocomplete-attribute).',
})

export type AddressPortable = Schema.Schema.Type<typeof AddressPortableSchema>

export const CountryCode2Schema = Schema.String.check(
  Schema.isPattern(/^([A-Z]{2}|C2)$/),
  Schema.makeFilter((input) => [...input].length === 2, { expected: 'a string of 2 characters' }),
).annotate({
  description:
    'The [two-character ISO 3166-1 code](/api/rest/reference/country-codes/) that identifies the country or region.<blockquote><strong>Note:</strong> The country code for Great Britain is <code>GB</code> and not <code>UK</code> as used in the top-level domain names for that country. Use the `C2` country code for China worldwide for comparable uncontrolled price (CUP) method, bank card, and cross-border transactions.</blockquote>',
})

export type CountryCode2 = Schema.Schema.Type<typeof CountryCode2Schema>

export const PayerSchema = (() => {
  const M0 = PayerBaseSchema
  const M1 = Schema.Struct({
    name: Schema.optionalKey(
      (() => {
        const M0 = NameSchema
        const M1 = Schema.Unknown.annotate({
          description:
            'The name of the payer. Supports only the `given_name` and `surname` properties.',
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
      })(),
    ),
    phone: Schema.optionalKey(
      (() => {
        const M0 = PhoneWithTypeSchema
        const M1 = Schema.Unknown.annotate({
          description:
            'The phone number of the customer. Available only when you enable the **Contact Telephone Number** option in the <a href="https://www.paypal.com/cgi-bin/customerprofileweb?cmd=_profile-website-payments">**Profile & Settings**</a> for the merchant\'s PayPal account. The `phone.phone_number` supports only `national_number`.',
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
      })(),
    ),
    birth_date: Schema.optionalKey(
      (() => {
        const M0 = DateNoTimeSchema
        const M1 = Schema.Unknown.annotate({
          description: 'The birth date of the payer in `YYYY-MM-DD` format.',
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
      })(),
    ),
    tax_info: Schema.optionalKey(
      (() => {
        const M0 = TaxInfoSchema
        const M1 = Schema.Unknown.annotate({
          description:
            "The tax information of the payer. Required only for Brazilian payer's. Both `tax_id` and `tax_id_type` are required.",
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
      })(),
    ),
    address: Schema.optionalKey(
      (() => {
        const M0 = AddressPortableSchema
        const M1 = Schema.Unknown.annotate({
          description:
            'The address of the payer. Supports only the `address_line_1`, `address_line_2`, `admin_area_1`, `admin_area_2`, `postal_code`, and `country_code` properties. Also referred to as the billing address of the customer.',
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
      })(),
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
    'The customer who approves and pays for the order. The customer is also known as the payer.',
})

export type Payer = Schema.Schema.Type<typeof PayerSchema>

export const CurrencyCodeSchema = Schema.String.check(
  Schema.isPattern(/^[\S\s]*$/),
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
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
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

export const DiscountWithBreakdownSchema = (() => {
  const M0 = MoneySchema
  const M1 = Schema.Struct({})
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
    'The discount amount and currency code. For list of supported currencies and decimal precision, see the PayPal REST APIs <a href="/docs/integration/direct/rest/currency-codes/">Currency Codes</a>.',
})

export type DiscountWithBreakdown = Schema.Schema.Type<typeof DiscountWithBreakdownSchema>

export const AmountBreakdownSchema = Schema.Struct({
  item_total: Schema.optionalKey(
    (() => {
      const M0 = MoneySchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The subtotal for all items. Required if the request includes `purchase_units[].items[].unit_amount`. Must equal the sum of `(items[].unit_amount * items[].quantity)` for all items. <code>item_total.value</code> can not be a negative number.',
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
    })(),
  ),
  shipping: Schema.optionalKey(
    (() => {
      const M0 = MoneySchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The shipping fee for all items within a given `purchase_unit`. <code>shipping.value</code> can not be a negative number.',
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
    })(),
  ),
  handling: Schema.optionalKey(
    (() => {
      const M0 = MoneySchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The handling fee for all items within a given `purchase_unit`. <code>handling.value</code> can not be a negative number.',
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
    })(),
  ),
  tax_total: Schema.optionalKey(
    (() => {
      const M0 = MoneySchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The total tax for all items. Required if the request includes `purchase_units.items.tax`. Must equal the sum of `(items[].tax * items[].quantity)` for all items. <code>tax_total.value</code> can not be a negative number.',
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
    })(),
  ),
  insurance: Schema.optionalKey(
    (() => {
      const M0 = MoneySchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The insurance fee for all items within a given `purchase_unit`. <code>insurance.value</code> can not be a negative number.',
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
    })(),
  ),
  shipping_discount: Schema.optionalKey(
    (() => {
      const M0 = MoneySchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The shipping discount for all items within a given `purchase_unit`. <code>shipping_discount.value</code> can not be a negative number.',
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
    })(),
  ),
  discount: Schema.optionalKey(
    (() => {
      const M0 = DiscountWithBreakdownSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The discount for all items within a given `purchase_unit`. <code>discount.value</code> can not be a negative number.',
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
    })(),
  ),
}).annotate({
  description:
    'The breakdown of the amount. Breakdown provides details such as total item amount, total tax amount, shipping, handling, insurance, and discounts, if any.',
})

export type AmountBreakdown = Schema.Schema.Type<typeof AmountBreakdownSchema>

export const AmountWithBreakdownSchema = (() => {
  const M0 = MoneySchema
  const M1 = Schema.Struct({ breakdown: Schema.optionalKey(AmountBreakdownSchema) })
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
    'The total order amount with an optional breakdown that provides details, such as the total item amount, total tax amount, shipping, handling, insurance, and discounts, if any.<br/>If you specify `amount.breakdown`, the amount equals `item_total` plus `tax_total` plus `shipping` plus `handling` plus `insurance` minus `shipping_discount` minus discount.<br/>The amount must be a positive number. For listed of supported currencies and decimal precision, see the PayPal REST APIs <a href="/docs/integration/direct/rest/currency-codes/">Currency Codes</a>.',
})

export type AmountWithBreakdown = Schema.Schema.Type<typeof AmountWithBreakdownSchema>

export const PayeeBaseSchema = Schema.Struct({
  email_address: Schema.optionalKey(
    (() => {
      const M0 = EmailSchema
      const M1 = Schema.Unknown.annotate({ description: 'The email address of merchant.' })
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
    })(),
  ),
  merchant_id: Schema.optionalKey(
    (() => {
      const M0 = AccountIdSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The encrypted PayPal account ID of the merchant.',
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
    })(),
  ),
}).annotate({
  description:
    'The details for the merchant who receives the funds and fulfills the order. The merchant is also known as the payee.',
})

export type PayeeBase = Schema.Schema.Type<typeof PayeeBaseSchema>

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

export const PayeeSchema = (() => {
  const M0 = PayeeBaseSchema
  const M1 = Schema.Struct({})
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
    'The merchant who receives the funds and fulfills the order. The merchant is also known as the payee.',
})

export type Payee = Schema.Schema.Type<typeof PayeeSchema>

export const PlatformFeeSchema = Schema.Struct({
  amount: (() => {
    const M0 = MoneySchema
    const M1 = Schema.Unknown.annotate({ description: 'The fee for this transaction.' })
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
  })(),
  payee: Schema.optionalKey(
    (() => {
      const M0 = PayeeBaseSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The recipient of the fee for this transaction.',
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
    })(),
  ),
}).annotate({
  description:
    'The platform or partner fee, commission, or brokerage fee that is associated with the transaction. Not a separate or isolated transaction leg from the external perspective. The platform fee is limited in scope and is always associated with the original payment for the purchase unit.',
})

export type PlatformFee = Schema.Schema.Type<typeof PlatformFeeSchema>

export const DisbursementModeSchema = Schema.Literals(['INSTANT', 'DELAYED'])
  .pipe(Schema.withDecodingDefault(Effect.succeed('INSTANT')))
  .annotate({ description: 'The funds that are held on behalf of the merchant.' })

export type DisbursementMode = Schema.Schema.Type<typeof DisbursementModeSchema>

export const PaymentInstructionSchema = Schema.Struct({
  platform_fees: Schema.optionalKey(
    Schema.Array(
      (() => {
        const M0 = PlatformFeeSchema
        const M1 = Schema.Unknown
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
      })(),
    )
      .check(Schema.isMinLength(0), Schema.isMaxLength(1))
      .annotate({
        description:
          'An array of various fees, commissions, tips, or donations. This field is only applicable to merchants that been enabled for PayPal Complete Payments Platform for Marketplaces and Platforms capability.',
      }),
  ),
  disbursement_mode: Schema.optionalKey(
    (() => {
      const M0 = DisbursementModeSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The funds that are held payee by the marketplace/platform. This field is only applicable to merchants that been enabled for PayPal Complete Payments Platform for Marketplaces and Platforms capability.',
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
    })(),
  ),
  payee_pricing_tier_id: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^.*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 20, {
        expected: 'a string of at most 20 characters',
      }),
    ).annotate({
      description:
        "This field is only enabled for selected merchants/partners to use and provides the ability to trigger a specific pricing rate/plan for a payment transaction. The list of eligible 'payee_pricing_tier_id' would be provided to you by your Account Manager. Specifying values other than the one provided to you by your account manager would result in an error.",
    }),
  ),
  payee_receivable_fx_rate_id: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^.*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 4000, {
        expected: 'a string of at most 4000 characters',
      }),
    ).annotate({
      description:
        'FX identifier generated returned by PayPal to be used for payment processing in order to honor FX rate (for eligible integrations) to be used when amount is settled/received into the payee account.',
    }),
  ),
}).annotate({
  description:
    'Any additional payment instructions to be consider during payment processing. This processing instruction is applicable for Capturing an order or Authorizing an Order.',
})

export type PaymentInstruction = Schema.Schema.Type<typeof PaymentInstructionSchema>

export const UniversalProductCodeSchema = Schema.Struct({
  type: Schema.Literals(['UPC-A', 'UPC-B', 'UPC-C', 'UPC-D', 'UPC-E', 'UPC-2', 'UPC-5']).annotate({
    description: 'The Universal Product Code type.',
  }),
  code: Schema.String.check(
    Schema.isPattern(/^[0-9]{0,17}$/),
    Schema.makeFilter((input) => [...input].length >= 6, {
      expected: 'a string of at least 6 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 17, {
      expected: 'a string of at most 17 characters',
    }),
  ).annotate({ description: 'The UPC product code of the item.' }),
}).annotate({ description: 'The Universal Product Code of the item.' })

export type UniversalProductCode = Schema.Schema.Type<typeof UniversalProductCodeSchema>

export const PricingSchemeSchema = Schema.Struct({
  price: Schema.optionalKey(
    (() => {
      const M0 = MoneySchema
      const M1 = Schema.Unknown.annotate({
        description: 'The price the customer will be charged based on the pricing model',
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
    })(),
  ),
  pricing_model: Schema.Literals(['FIXED', 'VARIABLE', 'AUTO_RELOAD']).annotate({
    description: 'The pricing model for the billing cycle.',
  }),
  reload_threshold_amount: Schema.optionalKey(
    (() => {
      const M0 = MoneySchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The threshold amount on which the reload charge would be triggered. This will be associated with the account-balance where if the account-balance goes below this amount then customer would incur reload charge.',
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
    })(),
  ),
}).annotate({ description: 'The pricing scheme details.' })

export type PricingScheme = Schema.Schema.Type<typeof PricingSchemeSchema>

export const BillingCycleSchema = Schema.Struct({
  tenure_type: Schema.Literals(['REGULAR', 'TRIAL']).annotate({
    description:
      'The tenure type of the billing cycle identifies if the billing cycle is a trial(free or discounted) or regular billing cycle.',
  }),
  pricing_scheme: Schema.optionalKey(
    (() => {
      const M0 = PricingSchemeSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The active pricing scheme for this billing cycle. A free trial billing cycle does not require a pricing scheme.',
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
    })(),
  ),
  total_cycles: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(999),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
    .annotate({
      description:
        'The number of times this billing cycle gets executed. Trial billing cycles can only be executed a finite number of times (value between <code>1</code> and <code>999</code> for <code>total_cycles</code>). Regular billing cycles can be executed infinite times (value of <code>0</code> for <code>total_cycles</code>) or a finite number of times (value between <code>1</code> and <code>999</code> for <code>total_cycles</code>).',
    }),
  sequence: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(3),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
    .annotate({
      description:
        'The order in which this cycle is to run among other billing cycles. For example, a trial billing cycle has a `sequence` of `1` while a regular billing cycle has a `sequence` of `2`, so that trial cycle runs before the regular cycle.',
    }),
  start_date: Schema.optionalKey(
    (() => {
      const M0 = DateNoTimeSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The start date for the billing cycle, in YYYY-MM-DD. This field should be not be provided if the billing cycle starts at the time of checkout. When this field is not provided, the billing cycle amount will be included in any data validations confirming that the total provided by the merchant match the sum of individual items due at the time of checkout. Only one billing cycle (with sequence equal to 1) can have a no start date.',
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
    })(),
  ),
}).annotate({
  description:
    'The billing cycle providing details of the billing frequency, amount, duration and if the billing cycle is a free, discounted or regular billing cycle. The sequence of the billing cycle will be in the following order - free trial billing cycle(s), discounted trial billing cycle(s), regular billing cycle(s).',
})

export type BillingCycle = Schema.Schema.Type<typeof BillingCycleSchema>

export const OrderBillingPlanSchema = Schema.Struct({
  billing_cycles: Schema.Array(BillingCycleSchema)
    .check(Schema.isMinLength(1), Schema.isMaxLength(3))
    .annotate({
      description:
        'An array of billing cycles for trial billing and regular billing. A plan can have at most two trial cycles and only one regular cycle.',
    }),
  setup_fee: Schema.optionalKey(
    (() => {
      const M0 = MoneySchema
      const M1 = Schema.Unknown.annotate({
        description: 'The setup fee for the recurring plan. Ensure its part of the item amount.',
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
    })(),
  ),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[A-Za-z0-9() +',.:-]+$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 127, {
        expected: 'a string of at most 127 characters',
      }),
    ).annotate({ description: 'Name of the recurring plan.' }),
  ),
}).annotate({
  description:
    'Metadata for merchant-managed recurring billing plans. Valid only during the saved payment method token or billing agreement creation.',
})

export type OrderBillingPlan = Schema.Schema.Type<typeof OrderBillingPlanSchema>

export const ItemRequestSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.isPattern(/^[\S\s]*$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 3000, {
      expected: 'a string of at most 3000 characters',
    }),
  ).annotate({
    description:
      'The item name or title. <blockquote>This field supports up to 3000 characters, but <strong>any content beyond 127 characters (including spaces) will be truncated. The 127 character limit is reflected in the response</strong> representation of this field</blockquote>.',
  }),
  unit_amount: (() => {
    const M0 = MoneySchema
    const M1 = Schema.Unknown.annotate({
      description:
        'The item price or rate per unit. If you specify <code>unit_amount</code>, <code>purchase_units[].amount.breakdown.item_total</code> is required. Must equal <code>unit_amount * quantity</code> for all items. <code>unit_amount.value</code> can not be a negative number.',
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
  })(),
  tax: Schema.optionalKey(
    (() => {
      const M0 = MoneySchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The item tax for each unit. If <code>tax</code> is specified, <code>purchase_units[].amount.breakdown.tax_total</code> is required. Must equal <code>tax * quantity</code> for all items. <code>tax.value</code> can not be a negative number.',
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
    })(),
  ),
  quantity: Schema.String.check(
    Schema.isPattern(/^[1-9][0-9]{0,9}$/),
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 10, {
      expected: 'a string of at most 10 characters',
    }),
  ).annotate({ description: 'The item quantity. Must be a whole number.' }),
  description: Schema.optionalKey(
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
        '<blockquote>This field supports up to 4000 characters, but <strong>any content beyond 2048 characters (including spaces) will be truncated. The 2048 character limit is reflected in the response</strong> representation of this field</blockquote>.',
    }),
  ),
  sku: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[\S\s]*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 127, {
        expected: 'a string of at most 127 characters',
      }),
    ).annotate({ description: 'The stock keeping unit (SKU) for the item.' }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2048, {
        expected: 'a string of at most 2048 characters',
      }),
    ).annotate({
      description:
        'The URL to the item being purchased. Visible to buyer and used in buyer experiences.',
    }),
  ),
  category: Schema.optionalKey(
    Schema.Literals(['DIGITAL_GOODS', 'PHYSICAL_GOODS', 'DONATION']).annotate({
      description: 'The item category type.',
    }),
  ),
  image_url: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2048, {
        expected: 'a string of at most 2048 characters',
      }),
    ).annotate({
      description:
        "The URL of the item's image. File type and size restrictions apply. An image that violates these restrictions will not be honored.",
    }),
  ),
  upc: Schema.optionalKey(
    (() => {
      const M0 = UniversalProductCodeSchema
      const M1 = Schema.Unknown.annotate({ description: 'The Universal Product Code of the item.' })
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
    })(),
  ),
  billing_plan: Schema.optionalKey(OrderBillingPlanSchema),
}).annotate({ description: 'The details for the items to be purchased.' })

export type ItemRequest = Schema.Schema.Type<typeof ItemRequestSchema>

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

export const ShippingTypeSchema = Schema.Literals([
  'SHIPPING',
  'PICKUP',
  'PICKUP_IN_STORE',
  'PICKUP_FROM_PERSON',
])
  .pipe(Schema.withDecodingDefault(Effect.succeed('SHIPPING')))
  .annotate({ description: 'A classification for the method of purchase fulfillment.' })

export type ShippingType = Schema.Schema.Type<typeof ShippingTypeSchema>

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

export const ShippingOptionSchema = Schema.Struct({
  id: Schema.String.check(
    Schema.isPattern(/^[\S\s]*$/),
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 127, {
      expected: 'a string of at most 127 characters',
    }),
  ).annotate({ description: 'A unique ID that identifies a payer-selected shipping option.' }),
  label: Schema.String.check(
    Schema.isPattern(/^[\S\s]*$/),
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 127, {
      expected: 'a string of at most 127 characters',
    }),
  ).annotate({
    description:
      "A description that the payer sees, which helps them choose an appropriate shipping option. For example, `Free Shipping`, `USPS Priority Shipping`, `Expédition prioritaire USPS`, or `USPS yōuxiān fā huò`. Localize this description to the payer's locale.",
  }),
  type: Schema.optionalKey(
    (() => {
      const M0 = ShippingTypeSchema
      const M1 = Schema.Unknown.annotate({
        description: 'A classification for the method of purchase fulfillment.',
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
    })(),
  ),
  amount: Schema.optionalKey(
    (() => {
      const M0 = MoneySchema
      const M1 = Schema.Unknown.annotate({
        description: 'The shipping cost for the selected option.',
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
    })(),
  ),
  selected: Schema.Boolean.annotate({
    description:
      'If the API request sets `selected = true`, it represents the shipping option that the payee or merchant expects to be pre-selected for the payer when they first view the `shipping.options` in the PayPal Checkout experience. As part of the response if a `shipping.option` contains `selected=true`, it represents the shipping option that the payer selected during the course of checkout with PayPal. Only one `shipping.option` can be set to `selected=true`.',
  }),
}).annotate({
  description:
    'The options that the payee or merchant offers to the payer to ship or pick up their items.',
})

export type ShippingOption = Schema.Schema.Type<typeof ShippingOptionSchema>

export const ShippingDetailSchema = Schema.Struct({
  name: Schema.optionalKey(
    (() => {
      const M0 = NameSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The name of the person to whom to ship the items. Supports only the `full_name` property.',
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
    })(),
  ),
  email_address: Schema.optionalKey(
    (() => {
      const M0 = EmailAddressSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The email address of the recipient of the shipped items, which may belong to either the payer, or an alternate contact, for delivery.',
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
    })(),
  ),
  phone_number: Schema.optionalKey(
    (() => {
      const M0 = PhoneSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The phone number of the recipient of the shipped items, which may belong to either the payer, or an alternate contact, for delivery. [Format - canonical international [E.164 numbering plan](https://www.itu.int/rec/T-REC-E.164/en)]',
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
    })(),
  ),
  type: Schema.Literals(['SHIPPING', 'PICKUP_IN_PERSON', 'PICKUP_IN_STORE', 'PICKUP_FROM_PERSON'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('SHIPPING')))
    .annotate({
      description:
        'A classification for the method of purchase fulfillment (e.g shipping, in-store pickup, etc). Either `type` or `options` may be present, but not both.',
    }),
  options: Schema.optionalKey(
    Schema.Array(
      (() => {
        const M0 = ShippingOptionSchema
        const M1 = Schema.Unknown.annotate({
          description:
            'The option that the payee or merchant offers to the payer to ship or pick up their items.',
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
      })(),
    )
      .check(Schema.isMinLength(0), Schema.isMaxLength(30))
      .annotate({
        description:
          'An array of shipping options that the payee or merchant offers to the payer to ship or pick up their items.',
      }),
  ),
  address: Schema.optionalKey(
    (() => {
      const M0 = AddressPortableSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The address of the person to whom to ship the items. Supports only the `address_line_1`, `address_line_2`, `admin_area_1`, `admin_area_2`, `postal_code`, and `country_code` properties. `admin_area_1` is required for addresses located in Argentina, Brazil, China, Canada, India, Indonesia, Japan, Mexico, Thailand, and the United States.',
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
    })(),
  ),
}).annotate({ description: 'The shipping details.' })

export type ShippingDetail = Schema.Schema.Type<typeof ShippingDetailSchema>

export const Level2CardProcessingDataSchema = Schema.Struct({
  invoice_id: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[\w‘\-.,":;\!?]*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 127, {
        expected: 'a string of at most 127 characters',
      }),
    ).annotate({
      description:
        'Use this field to pass a purchase identification value of up to 127 ASCII characters. The length of this field will be adjusted to meet network specifications (25chars for Visa and Mastercard, 17chars for Amex), and the original invoice ID will still be displayed in your existing reports.',
    }),
  ),
  tax_total: Schema.optionalKey(
    (() => {
      const M0 = MoneySchema
      const M1 = Schema.Unknown.annotate({
        description:
          "Use this field to break down the amount of tax included in the total purchase amount. The value provided here will not add to the total purchase amount. The value can't be negative, and in most cases, it must be greater than zero in order to qualify for lower interchange rates. \n Value, by country, is:\n\n    UK. A county.\n    US. A state.\n    Canada. A province.\n    Japan. A prefecture.\n    Switzerland. A kanton.\n",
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
    })(),
  ),
}).annotate({
  description:
    'The level 2 card processing data collections. If your merchant account has been configured for Level 2 processing this field will be passed to the processor on your behalf. Please contact your PayPal Technical Account Manager to define level 2 data for your business.',
})

export type Level2CardProcessingData = Schema.Schema.Type<typeof Level2CardProcessingDataSchema>

export const ItemWithoutCategoryTaxOrAmountSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.isPattern(/^[\S\s]*$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 127, {
      expected: 'a string of at most 127 characters',
    }),
  ).annotate({ description: 'The item name or title.' }),
  quantity: Schema.String.check(
    Schema.isPattern(/^[1-9][0-9]{0,9}$/),
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 10, {
      expected: 'a string of at most 10 characters',
    }),
  ).annotate({ description: 'The item quantity. Must be a whole number.' }),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[\S\s]*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 2048, {
        expected: 'a string of at most 2048 characters',
      }),
    ).annotate({ description: 'The detailed item description.' }),
  ),
  sku: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[\S\s]*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 127, {
        expected: 'a string of at most 127 characters',
      }),
    ).annotate({ description: 'The stock keeping unit (SKU) for the item.' }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2048, {
        expected: 'a string of at most 2048 characters',
      }),
    ).annotate({
      description:
        'The URL to the item being purchased. Visible to buyer and used in buyer experiences.',
    }),
  ),
  image_url: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2048, {
        expected: 'a string of at most 2048 characters',
      }),
    ).annotate({
      description:
        "The URL of the item's image. File type and size restrictions apply. An image that violates these restrictions will not be honored.",
    }),
  ),
  upc: Schema.optionalKey(
    (() => {
      const M0 = UniversalProductCodeSchema
      const M1 = Schema.Unknown.annotate({ description: 'The Universal Product Code of the item.' })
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
    })(),
  ),
  billing_plan: Schema.optionalKey(OrderBillingPlanSchema),
}).annotate({ description: 'The details for the items to be purchased.' })

export type ItemWithoutCategoryTaxOrAmount = Schema.Schema.Type<
  typeof ItemWithoutCategoryTaxOrAmountSchema
>

export const LineItemSchema = (() => {
  const M0 = ItemWithoutCategoryTaxOrAmountSchema
  const M1 = Schema.Struct({
    unit_amount: Schema.optionalKey(
      (() => {
        const M0 = MoneySchema
        const M1 = Schema.Unknown.annotate({
          description:
            'The item price or rate per unit. Must equal <code>unit_amount * quantity</code> for all items. <code>unit_amount.value</code> can not be a negative number.',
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
      })(),
    ),
    tax: Schema.optionalKey(
      (() => {
        const M0 = MoneySchema
        const M1 = Schema.Unknown.annotate({
          description:
            'The item tax for each unit. Must equal <code>tax * quantity</code> for all items. <code>tax.value</code> can not be a negative number.',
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
      })(),
    ),
    commodity_code: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9_'.-]*$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 12, {
          expected: 'a string of at most 12 characters',
        }),
      ).annotate({
        description:
          'Code used to classify items purchased and track the total amount spent across various categories of products and services. Different corporate purchasing organizations may use different standards, but the United Nations Standard Products and Services Code (UNSPSC) is frequently used.',
      }),
    ),
    discount_amount: Schema.optionalKey(
      (() => {
        const M0 = MoneySchema
        const M1 = Schema.Unknown.annotate({
          description:
            'Use this field to break down the discount amount included in the total purchase amount. The value provided here will not add to the total purchase amount. The value cannot be negative.',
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
      })(),
    ),
    total_amount: Schema.optionalKey(
      (() => {
        const M0 = MoneySchema
        const M1 = Schema.Unknown.annotate({
          description:
            'The subtotal for all items. Must equal the sum of (items[].unit_amount * items[].quantity) for all items. item_total.value can not be a negative number.',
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
      })(),
    ),
    unit_of_measure: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9_'.-]*$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 12, {
          expected: 'a string of at most 12 characters',
        }),
      ).annotate({
        description:
          'Unit of measure is a standard used to express the magnitude of a quantity in international trade. Most commonly used (but not limited to) examples are: Acre (ACR), Ampere (AMP), Centigram (CGM), Centimetre (CMT), Cubic inch (INQ), Cubic metre (MTQ), Fluid ounce (OZA), Foot (FOT), Hour (HUR), Item (ITM), Kilogram (KGM), Kilometre (KMT), Kilowatt (KWT), Liquid gallon (GLL), Liter (LTR), Pounds (LBS), Square foot (FTK).',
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
    'The line items for this purchase. If your merchant account has been configured for Level 3 processing this field will be passed to the processor on your behalf.',
})

export type LineItem = Schema.Schema.Type<typeof LineItemSchema>

export const Level3CardProcessingDataSchema = Schema.Struct({
  shipping_amount: Schema.optionalKey(
    (() => {
      const M0 = MoneySchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Use this field to break down the shipping cost included in the total purchase amount. The value provided here will not add to the total purchase amount. The value cannot be negative.',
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
    })(),
  ),
  duty_amount: Schema.optionalKey(
    (() => {
      const M0 = MoneySchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Use this field to break down the duty amount included in the total purchase amount. The value provided here will not add to the total purchase amount. The value cannot be negative.',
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
    })(),
  ),
  discount_amount: Schema.optionalKey(
    (() => {
      const M0 = MoneySchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Use this field to break down the discount amount included in the total purchase amount. The value provided here will not add to the total purchase amount. The value cannot be negative.',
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
    })(),
  ),
  shipping_address: Schema.optionalKey(
    (() => {
      const M0 = AddressPortableSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The address of the person to whom to ship the items. Supports only the `address_line_1`, `address_line_2`, `admin_area_1`, `admin_area_2`, `postal_code`, and `country_code` properties.',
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
    })(),
  ),
  ships_from_postal_code: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9_'.-]*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 60, {
        expected: 'a string of at most 60 characters',
      }),
    ).annotate({
      description: 'Use this field to specify the postal code of the shipping location.',
    }),
  ),
  line_items: Schema.optionalKey(
    Schema.Array(
      (() => {
        const M0 = LineItemSchema
        const M1 = Schema.Unknown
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
      })(),
    )
      .check(Schema.isMinLength(1), Schema.isMaxLength(100))
      .annotate({
        description:
          'A list of the items that were purchased with this payment. If your merchant account has been configured for Level 3 processing this field will be passed to the processor on your behalf.',
      }),
  ),
}).annotate({
  description:
    'The level 3 card processing data collections, If your merchant account has been configured for Level 3 processing this field will be passed to the processor on your behalf. Please contact your PayPal Technical Account Manager to define level 3 data for your business.',
})

export type Level3CardProcessingData = Schema.Schema.Type<typeof Level3CardProcessingDataSchema>

export const CardSupplementaryDataSchema = Schema.Struct({
  level_2: Schema.optionalKey(Level2CardProcessingDataSchema),
  level_3: Schema.optionalKey(Level3CardProcessingDataSchema),
}).annotate({
  description:
    'Merchants and partners can add Level 2 and 3 data to payments to reduce risk and payment processing costs. For more information about processing payments, see <a href="https://developer.paypal.com/docs/checkout/advanced/processing/">checkout</a> or <a href="https://developer.paypal.com/docs/multiparty/checkout/advanced/processing/">multiparty checkout</a>.',
})

export type CardSupplementaryData = Schema.Schema.Type<typeof CardSupplementaryDataSchema>

export const IpAddressSchema = Schema.String.check(
  Schema.isPattern(
    /^(([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-zA-Z]|[a-zA-Z][a-zA-Z0-9\-]*[a-zA-Z0-9])\.)*([A-Za-z]|[A-Za-z][A-Za-z0-9\-]*[A-Za-z0-9])$|^\s*((([0-9A-Fa-f]{1,4}:){7}([0-9A-Fa-f]{1,4}|:))|(([0-9A-Fa-f]{1,4}:){6}(:[0-9A-Fa-f]{1,4}|((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3})|:))|(([0-9A-Fa-f]{1,4}:){5}(((:[0-9A-Fa-f]{1,4}){1,2})|:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3})|:))|(([0-9A-Fa-f]{1,4}:){4}(((:[0-9A-Fa-f]{1,4}){1,3})|((:[0-9A-Fa-f]{1,4})?:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(([0-9A-Fa-f]{1,4}:){3}(((:[0-9A-Fa-f]{1,4}){1,4})|((:[0-9A-Fa-f]{1,4}){0,2}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(([0-9A-Fa-f]{1,4}:){2}(((:[0-9A-Fa-f]{1,4}){1,5})|((:[0-9A-Fa-f]{1,4}){0,3}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(([0-9A-Fa-f]{1,4}:){1}(((:[0-9A-Fa-f]{1,4}){1,6})|((:[0-9A-Fa-f]{1,4}){0,4}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(:(((:[0-9A-Fa-f]{1,4}){1,7})|((:[0-9A-Fa-f]{1,4}){0,5}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:)))(%.+)?\s*$/,
  ),
  Schema.makeFilter((input) => [...input].length >= 7, {
    expected: 'a string of at least 7 characters',
  }),
  Schema.makeFilter((input) => [...input].length <= 39, {
    expected: 'a string of at most 39 characters',
  }),
).annotate({
  description:
    'An Internet Protocol address (IP address). This address assigns a numerical label to each device that is connected to a computer network through the Internet Protocol. Supports IPv4 and IPv6 addresses.',
})

export type IpAddress = Schema.Schema.Type<typeof IpAddressSchema>

export const ParticipantMetadataSchema = Schema.Struct({
  ip_address: Schema.optionalKey(
    (() => {
      const M0 = IpAddressSchema
      const M1 = Schema.Unknown.annotate({
        description:
          "The consumer's IP address, which can be represented in either IPv4 or IPv6 format.",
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
    })(),
  ),
}).annotate({ description: 'Profile information of the sender or receiver.' })

export type ParticipantMetadata = Schema.Schema.Type<typeof ParticipantMetadataSchema>

export const RiskSupplementaryDataSchema = Schema.Struct({
  customer: Schema.optionalKey(ParticipantMetadataSchema),
}).annotate({
  description: 'Additional information necessary to evaluate the risk profile of a transaction.',
})

export type RiskSupplementaryData = Schema.Schema.Type<typeof RiskSupplementaryDataSchema>

export const SupplementaryDataSchema = Schema.Struct({
  card: Schema.optionalKey(
    (() => {
      const M0 = CardSupplementaryDataSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Merchants and partners can add Level 2 and 3 data to payments to reduce risk and payment processing costs. For more information about processing payments, see <a href="https://developer.paypal.com/docs/checkout/advanced/processing/">checkout</a> or <a href="https://developer.paypal.com/docs/multiparty/checkout/advanced/processing/">multiparty checkout</a>.',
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
    })(),
  ),
  risk: Schema.optionalKey(
    (() => {
      const M0 = RiskSupplementaryDataSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Merchants and partners can add additional customer parameters that can help with better fraud protection and reduced risk for unbranded card payments.',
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
    })(),
  ),
}).annotate({
  description:
    'Supplementary data about a payment. This object passes information that can be used to improve risk assessments and processing costs, for example, by providing Level 2 and Level 3 payment data.',
})

export type SupplementaryData = Schema.Schema.Type<typeof SupplementaryDataSchema>

export const PurchaseUnitRequestSchema = Schema.Struct({
  reference_id: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[\S\s]*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 256, {
        expected: 'a string of at most 256 characters',
      }),
    ).annotate({
      description:
        'The API caller-provided external ID for the purchase unit. Required for multiple purchase units when you must update the order through `PATCH`. If you omit this value and the order contains only one purchase unit, PayPal sets this value to `default`.',
    }),
  ),
  amount: (() => {
    const M0 = AmountWithBreakdownSchema
    const M1 = Schema.Unknown.annotate({
      description:
        'The total order amount with an optional breakdown that provides details, such as the total item amount, total tax amount, shipping, handling, insurance, and discounts, if any.<br/>If you specify `amount.breakdown`, the amount equals `item_total` plus `tax_total` plus `shipping` plus `handling` plus `insurance` minus `shipping_discount` minus discount.<br/>The amount must be a positive number. The `amount.value` field supports up to 15 digits preceding the decimal. For a list of supported currencies, decimal precision, and maximum charge amount, see the PayPal REST APIs <a href="https://developer.paypal.com/api/rest/reference/currency-codes/">Currency Codes</a>.',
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
  })(),
  payee: Schema.optionalKey(
    (() => {
      const M0 = PayeeSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The merchant who receives payment for this transaction.',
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
    })(),
  ),
  payment_instruction: Schema.optionalKey(PaymentInstructionSchema),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[\S\s]*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 3000, {
        expected: 'a string of at most 3000 characters',
      }),
    ).annotate({
      description:
        '<blockquote>This field supports up to 3,000 characters, but <strong>any content beyond 127 characters (including spaces) will be truncated. The 127 character limit is reflected in the response</strong> representation of this field.</blockquote>The purchase description. The maximum length of the character is dependent on the type of characters used. The character length is specified assuming a US ASCII character. Depending on type of character; (e.g. accented character, Japanese characters) the number of characters that that can be specified as input might not equal the permissible max length.',
    }),
  ),
  custom_id: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[\S\s]*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        'The API caller-provided external ID. Used to reconcile client transactions with PayPal transactions. Appears in transaction and settlement reports but is not visible to the payer.',
    }),
  ),
  invoice_id: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[\S\s]*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 127, {
        expected: 'a string of at most 127 characters',
      }),
    ).annotate({
      description:
        "The API caller-provided external invoice number for this order. Appears in both the payer's transaction history and the emails that the payer receives. invoice_id values are required to be unique within each merchant account by default. Although the uniqueness validation is configurable, disabling this behavior will remove the account's ability to use invoice_id in other APIs as an identifier. It is highly recommended to keep a unique invoice_id for each Order.",
    }),
  ),
  soft_descriptor: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[\S\s]*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 1000, {
        expected: 'a string of at most 1000 characters',
      }),
    ).annotate({
      description:
        '<blockquote>This field supports up to 127 characters, but <strong>any content beyond 22 characters (including spaces) will be truncated. The 22 character limit is reflected in the response</strong> representation of this field.</blockquote>The soft descriptor is the dynamic text used to construct the statement descriptor that appears on a payer\'s card statement.<br><br>If an Order is paid using the "PayPal Wallet", the statement descriptor will appear in following format on the payer\'s card statement: <code><var>PAYPAL_prefix</var>+(space)+<var>merchant_descriptor</var>+(space)+ <var>soft_descriptor</var></code><blockquote><strong>Note:</strong> The merchant descriptor is the descriptor of the merchant’s payment receiving preferences which can be seen by logging into the merchant account https://www.sandbox.paypal.com/businessprofile/settings/info/edit</blockquote>The <code>PAYPAL</code> prefix uses 8 characters. Only the first 22 characters will be displayed in the statement. <br>For example, if:<ul><li>The PayPal prefix toggle is <code>PAYPAL *</code>.</li><li>The merchant descriptor in the profile is <code>Janes Gift</code>.</li><li>The soft descriptor is <code>800-123-1234</code>.</li></ul>Then, the statement descriptor on the card is <code>PAYPAL * Janes Gift 80</code>.',
    }),
  ),
  items: Schema.optionalKey(
    Schema.Array(
      (() => {
        const M0 = ItemRequestSchema
        const M1 = Schema.Unknown.annotate({ description: 'The item.' })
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
      })(),
    )
      .check(Schema.isMinLength(0), Schema.isMaxLength(32767))
      .annotate({
        description: 'An array of items that the customer purchases from the merchant.',
      }),
  ),
  shipping: Schema.optionalKey(
    (() => {
      const M0 = ShippingDetailSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The name and address of the person to whom to ship the items.',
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
    })(),
  ),
  supplementary_data: Schema.optionalKey(
    (() => {
      const M0 = SupplementaryDataSchema
      const M1 = Schema.Unknown.annotate({ description: 'Contains Supplementary Data.' })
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
    })(),
  ),
}).annotate({
  description: 'The purchase unit request. Includes required information for the payment contract.',
})

export type PurchaseUnitRequest = Schema.Schema.Type<typeof PurchaseUnitRequestSchema>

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

export const UrlSchema = Schema.String.check(
  Schema.makeFilter((input) => URL.canParse(input)),
  Schema.makeFilter((input) => [...input].length >= 0, {
    expected: 'a string of at least 0 characters',
  }),
  Schema.makeFilter((input) => [...input].length <= 2147483647, {
    expected: 'a string of at most 2147483647 characters',
  }),
).annotate({ description: 'Describes the URL.' })

export type Url = Schema.Schema.Type<typeof UrlSchema>

export const ExperienceContextBaseSchema = Schema.Struct({
  brand_name: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^.*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 127, {
        expected: 'a string of at most 127 characters',
      }),
    ).annotate({
      description:
        'The label that overrides the business name in the PayPal account on the PayPal site. The pattern is defined by an external party and supports Unicode.',
    }),
  ),
  locale: Schema.optionalKey(
    (() => {
      const M0 = LanguageSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The BCP 47-formatted locale of pages that the PayPal payment experience shows. PayPal supports a five-character code. For example, `da-DK`, `he-IL`, `id-ID`, `ja-JP`, `no-NO`, `pt-BR`, `ru-RU`, `sv-SE`, `th-TH`, `zh-CN`, `zh-HK`, or `zh-TW`.',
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
    })(),
  ),
  shipping_preference: Schema.Literals(['GET_FROM_FILE', 'NO_SHIPPING', 'SET_PROVIDED_ADDRESS'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('GET_FROM_FILE')))
    .annotate({ description: 'The location from which the shipping address is derived.' }),
  return_url: Schema.optionalKey(
    (() => {
      const M0 = UrlSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The URL where the customer is redirected after the customer approves the payment.',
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
    })(),
  ),
  cancel_url: Schema.optionalKey(
    (() => {
      const M0 = UrlSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The URL where the customer is redirected after the customer cancels the payment.',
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
    })(),
  ),
}).annotate({
  description: 'Customizes the payer experience during the approval process for the payment.',
})

export type ExperienceContextBase = Schema.Schema.Type<typeof ExperienceContextBaseSchema>

export const InstrumentIdSchema = Schema.String.check(
  Schema.isPattern(/^[A-Za-z0-9-_.+=]+$/),
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 256, {
    expected: 'a string of at most 256 characters',
  }),
).annotate({ description: 'The identifier of the instrument.' })

export type InstrumentId = Schema.Schema.Type<typeof InstrumentIdSchema>

export const DateYearMonthSchema = Schema.String.check(
  Schema.isPattern(/^[0-9]{4}-(0[1-9]|1[0-2])$/),
  Schema.makeFilter((input) => [...input].length === 7, { expected: 'a string of 7 characters' }),
).annotate({
  description:
    'The year and month, in ISO-8601 `YYYY-MM` date format. See [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
})

export type DateYearMonth = Schema.Schema.Type<typeof DateYearMonthSchema>

export const CardBrandSchema = Schema.Literals([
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
]).annotate({
  description: 'The card network or brand. Applies to credit, debit, gift, and payment cards.',
})

export type CardBrand = Schema.Schema.Type<typeof CardBrandSchema>

export const CardTypeSchema = Schema.Literals([
  'CREDIT',
  'DEBIT',
  'PREPAID',
  'STORE',
  'UNKNOWN',
]).annotate({ description: 'Type of card. i.e Credit, Debit and so on.' })

export type CardType = Schema.Schema.Type<typeof CardTypeSchema>

export const EciFlagSchema = Schema.Literals([
  'MASTERCARD_NON_3D_SECURE_TRANSACTION',
  'MASTERCARD_ATTEMPTED_AUTHENTICATION_TRANSACTION',
  'MASTERCARD_FULLY_AUTHENTICATED_TRANSACTION',
  'FULLY_AUTHENTICATED_TRANSACTION',
  'ATTEMPTED_AUTHENTICATION_TRANSACTION',
  'NON_3D_SECURE_TRANSACTION',
]).annotate({
  description:
    'Electronic Commerce Indicator (ECI). The ECI value is part of the 2 data elements that indicate the transaction was processed electronically. This should be passed on the authorization transaction to the Gateway/Processor.',
})

export type EciFlag = Schema.Schema.Type<typeof EciFlagSchema>

export const EnrolledSchema = Schema.Literals(['Y', 'N', 'U', 'B']).annotate({
  description: 'Status of Authentication eligibility.',
})

export type Enrolled = Schema.Schema.Type<typeof EnrolledSchema>

export const ParesStatusSchema = Schema.Literals(['Y', 'N', 'U', 'A', 'C', 'R', 'D', 'I']).annotate(
  {
    description:
      "Transactions status result identifier. The outcome of the issuer's authentication.",
  },
)

export type ParesStatus = Schema.Schema.Type<typeof ParesStatusSchema>

export const MerchantPartnerCustomerIdSchema = Schema.String.check(
  Schema.isPattern(/^[0-9a-zA-Z_-]+$/),
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 22, {
    expected: 'a string of at most 22 characters',
  }),
).annotate({ description: 'The unique ID for a customer generated by PayPal.' })

export type MerchantPartnerCustomerId = Schema.Schema.Type<typeof MerchantPartnerCustomerIdSchema>

export const CustomerSchema = Schema.Struct({
  id: Schema.optionalKey(MerchantPartnerCustomerIdSchema),
  email_address: Schema.optionalKey(
    (() => {
      const M0 = EmailSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Email address of the customer as provided to the merchant or on file with the merchant. Email Address is required if you are processing the transaction using PayPal Guest Processing which is offered to select partners and merchants.',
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
    })(),
  ),
  phone: Schema.optionalKey(
    (() => {
      const M0 = PhoneWithTypeSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The phone number of the customer as provided to the merchant or on file with the merchant. The `phone.phone_number` supports only `national_number`.',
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
    })(),
  ),
  name: Schema.optionalKey(
    (() => {
      const M0 = NameSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The full name of the customer as provided to the merchant or on file with the merchant.',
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
    })(),
  ),
}).annotate({
  description:
    'This object represents a merchant’s customer, allowing them to store contact details, and track all payments associated with the same customer.',
})

export type Customer = Schema.Schema.Type<typeof CustomerSchema>

export const CardCustomerSchema = (() => {
  const M0 = CustomerSchema
  const M1 = Schema.Struct({
    merchant_customer_id: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(/^[0-9a-zA-Z-_.^*$@#]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ).annotate({
        description:
          'Merchants and partners may already have a data-store where their customer information is persisted. Use merchant_customer_id to associate the PayPal-generated customer.id to your representation of a customer.',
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
})().annotate({ description: "The details about a customer in PayPal's system of record." })

export type CardCustomer = Schema.Schema.Type<typeof CardCustomerSchema>

export const StoreInVaultInstructionSchema = Schema.Literal('ON_SUCCESS').annotate({
  description: 'Defines how and when the payment source gets vaulted.',
})

export type StoreInVaultInstruction = Schema.Schema.Type<typeof StoreInVaultInstructionSchema>

export const VaultInstructionBaseSchema = Schema.Struct({
  store_in_vault: Schema.optionalKey(StoreInVaultInstructionSchema),
}).annotate({
  description:
    'Basic vault instruction specification that can be extended by specific payment sources that supports vaulting.',
})

export type VaultInstructionBase = Schema.Schema.Type<typeof VaultInstructionBaseSchema>

export const CardVerificationSchema = Schema.Struct({
  method: Schema.Literals(['SCA_ALWAYS', 'SCA_WHEN_REQUIRED', '3D_SECURE', 'AVS_CVV'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('SCA_WHEN_REQUIRED')))
    .annotate({ description: 'The method used for card verification.' }),
}).annotate({
  description:
    'The API caller can opt in to verify the card through PayPal offered verification services (e.g. Smart Dollar Auth, 3DS).',
})

export type CardVerification = Schema.Schema.Type<typeof CardVerificationSchema>

export const CardAttributesSchema = Schema.Struct({
  customer: Schema.optionalKey(CardCustomerSchema),
  vault: Schema.optionalKey(
    (() => {
      const M0 = VaultInstructionBaseSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Instruction to vault the card based on the specified strategy.',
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
    })(),
  ),
  verification: Schema.optionalKey(
    (() => {
      const M0 = CardVerificationSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Instruction to optionally verify the card based on the specified strategy.',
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
    })(),
  ),
}).annotate({ description: 'Additional attributes associated with the use of this card.' })

export type CardAttributes = Schema.Schema.Type<typeof CardAttributesSchema>

export const CardSchema = Schema.Struct({
  id: Schema.optionalKey(
    (() => {
      const M0 = InstrumentIdSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The PayPal-generated ID for the card.',
        readOnly: true,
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
    })(),
  ),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^.{1,300}$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 300, {
        expected: 'a string of at most 300 characters',
      }),
    ).annotate({ description: "The card holder's name as it appears on the card." }),
  ),
  number: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[0-9]{13,19}$/),
      Schema.makeFilter((input) => [...input].length >= 13, {
        expected: 'a string of at least 13 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 19, {
        expected: 'a string of at most 19 characters',
      }),
    ).annotate({ description: 'The primary account number (PAN) for the payment card.' }),
  ),
  expiry: Schema.optionalKey(
    (() => {
      const M0 = DateYearMonthSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The card expiration year and month, in [Internet date format](https://tools.ietf.org/html/rfc3339#section-5.6) For example: 2028-04',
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
    })(),
  ),
  security_code: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[0-9]{3,4}$/),
      Schema.makeFilter((input) => [...input].length >= 3, {
        expected: 'a string of at least 3 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 4, {
        expected: 'a string of at most 4 characters',
      }),
    ).annotate({
      description:
        'The three- or four-digit security code of the card. Also known as the CVV, CVC, CVN, CVE, or CID. This parameter cannot be present in the request when `payment_initiator=MERCHANT`.',
    }),
  ),
  last_digits: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[0-9]{2,4}$/),
      Schema.makeFilter((input) => [...input].length >= 2, {
        expected: 'a string of at least 2 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 4, {
        expected: 'a string of at most 4 characters',
      }),
    ).annotate({ description: 'The last digits of the payment card.', readOnly: true }),
  ),
  card_type: Schema.optionalKey(
    (() => {
      const M0 = CardBrandSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The card brand or network. Typically used in the response. <b>DEPRECATED</b><br><table><tr><th>See</th></tr><tr><td>type</td></tr></table>',
        jsonSchemaDeprecated: true,
        readOnly: true,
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
    })(),
  ),
  type: Schema.optionalKey(
    (() => {
      const M0 = CardTypeSchema
      const M1 = Schema.Unknown.annotate({ description: 'The payment card type.' })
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
    })(),
  ),
  brand: Schema.optionalKey(
    (() => {
      const M0 = CardBrandSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The card brand or network. Typically used in the response.',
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
    })(),
  ),
  billing_address: Schema.optionalKey(
    (() => {
      const M0 = AddressPortableSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The billing address for this card. Supports only the `address_line_1`, `address_line_2`, `admin_area_1`, `admin_area_2`, `postal_code`, and `country_code` properties.',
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
    })(),
  ),
  attributes: Schema.optionalKey(
    (() => {
      const M0 = CardAttributesSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Additional attributes associated with the use of this card.',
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
    })(),
  ),
}).annotate({
  description: 'The payment card to use to fund a payment. Can be a credit or debit card.',
})

export type Card = Schema.Schema.Type<typeof CardSchema>

export const VaultIdSchema = Schema.String.check(
  Schema.isPattern(/^[0-9a-zA-Z_-]+$/),
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 255, {
    expected: 'a string of at most 255 characters',
  }),
).annotate({
  description:
    "The PayPal-generated ID for the vaulted payment source. This ID should be stored on the merchant's server so the saved payment source can be used for future transactions.",
})

export type VaultId = Schema.Schema.Type<typeof VaultIdSchema>

export const SingleUseTokenSchema = Schema.String.check(
  Schema.isPattern(/^[0-9a-zA-Z_-]+$/),
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 255, {
    expected: 'a string of at most 255 characters',
  }),
).annotate({
  description:
    'The PayPal-generated, short-lived, one-time-use token, used to communicate payment information to PayPal for transaction processing.',
})

export type SingleUseToken = Schema.Schema.Type<typeof SingleUseTokenSchema>

export const PaymentInitiatorSchema = Schema.Literals(['CUSTOMER', 'MERCHANT']).annotate({
  description: 'The person or party who initiated or triggered the payment.',
})

export type PaymentInitiator = Schema.Schema.Type<typeof PaymentInitiatorSchema>

export const StoredPaymentSourcePaymentTypeSchema = Schema.Literals([
  'ONE_TIME',
  'RECURRING',
  'UNSCHEDULED',
]).annotate({ description: 'Indicates the type of the stored payment_source payment.' })

export type StoredPaymentSourcePaymentType = Schema.Schema.Type<
  typeof StoredPaymentSourcePaymentTypeSchema
>

export const StoredPaymentSourceUsageTypeSchema = Schema.Literals([
  'FIRST',
  'SUBSEQUENT',
  'DERIVED',
])
  .pipe(Schema.withDecodingDefault(Effect.succeed('DERIVED')))
  .annotate({
    description:
      'Indicates if this is a `first` or `subsequent` payment using a stored payment source (also referred to as stored credential or card on file).',
  })

export type StoredPaymentSourceUsageType = Schema.Schema.Type<
  typeof StoredPaymentSourceUsageTypeSchema
>

export const NetworkTransactionSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9-_@.:&+=*^'~#!$%()]+$/),
      Schema.makeFilter((input) => [...input].length >= 9, {
        expected: 'a string of at least 9 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 36, {
        expected: 'a string of at most 36 characters',
      }),
    ).annotate({
      description:
        'Transaction reference id returned by the scheme. For Visa and Amex, this is the "Tran id" field in response. For MasterCard, this is the "BankNet reference id" field in response. For Discover, this is the "NRID" field in response. The pattern we expect for this field from Visa/Amex/CB/Discover is numeric, Mastercard/BNPP is alphanumeric and Paysecure is alphanumeric with special character -.',
    }),
  ),
  date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[0-9]+$/),
      Schema.makeFilter((input) => [...input].length === 4, {
        expected: 'a string of 4 characters',
      }),
    ).annotate({
      description:
        'The date that the transaction was authorized by the scheme. This field may not be returned for all networks. MasterCard refers to this field as "BankNet reference date". For some specific networks, such as MasterCard and Discover, this date field is mandatory when the `previous_network_transaction_reference_id` is passed.',
    }),
  ),
  network: Schema.optionalKey(
    (() => {
      const M0 = CardBrandSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Name of the card network through which the transaction was routed.',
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
    })(),
  ),
  acquirer_reference_number: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9]+$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 36, {
        expected: 'a string of at most 36 characters',
      }),
    ).annotate({
      description:
        'Reference ID issued for the card transaction. This ID can be used to track the transaction across processors, card brands and issuing banks.',
    }),
  ),
}).annotate({ description: 'Reference values used by the card network to identify a transaction.' })

export type NetworkTransaction = Schema.Schema.Type<typeof NetworkTransactionSchema>

export const NetworkTransactionReferenceSchema = NetworkTransactionSchema.annotate({
  description: 'Reference values used by the card network to identify a transaction.',
})

export type NetworkTransactionReference = Schema.Schema.Type<
  typeof NetworkTransactionReferenceSchema
>

export const CardStoredCredentialSchema = Schema.Struct({
  payment_initiator: PaymentInitiatorSchema,
  payment_type: StoredPaymentSourcePaymentTypeSchema,
  usage: Schema.optionalKey(StoredPaymentSourceUsageTypeSchema),
  previous_network_transaction_reference: Schema.optionalKey(NetworkTransactionReferenceSchema),
}).annotate({
  description:
    'Provides additional details to process a payment using a `card` that has been stored or is intended to be stored (also referred to as stored_credential or card-on-file).<br/>Parameter compatibility:<br/><ul><li>`payment_type=ONE_TIME` is compatible only with `payment_initiator=CUSTOMER`.</li><li>`usage=FIRST` is compatible only with `payment_initiator=CUSTOMER`.</li><li>`previous_transaction_reference` or `previous_network_transaction_reference` is compatible only with `payment_initiator=MERCHANT`.</li><li>Only one of the parameters - `previous_transaction_reference` and `previous_network_transaction_reference` - can be present in the request.</li></ul>',
})

export type CardStoredCredential = Schema.Schema.Type<typeof CardStoredCredentialSchema>

export const NetworkTokenRequestSchema = Schema.Struct({
  number: Schema.String.check(
    Schema.isPattern(/^[0-9]{13,19}$/),
    Schema.makeFilter((input) => [...input].length >= 13, {
      expected: 'a string of at least 13 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 19, {
      expected: 'a string of at most 19 characters',
    }),
  ).annotate({ description: 'Third party network token number.' }),
  expiry: (() => {
    const M0 = DateYearMonthSchema
    const M1 = Schema.Unknown.annotate({
      description:
        'The card expiration year and month, in [Internet date format](https://tools.ietf.org/html/rfc3339#section-5.6).',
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
  })(),
  cryptogram: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^.*$/),
      Schema.makeFilter((input) => [...input].length >= 28, {
        expected: 'a string of at least 28 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 32, {
        expected: 'a string of at most 32 characters',
      }),
    ).annotate({
      description:
        "An Encrypted one-time use value that's sent along with Network Token. This field is not required to be present for recurring transactions.",
    }),
  ),
  eci_flag: Schema.optionalKey(EciFlagSchema),
  token_requestor_id: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[0-9A-Z_]+$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 11, {
        expected: 'a string of at most 11 characters',
      }),
    ).annotate({
      description:
        'A TRID, or a Token Requestor ID, is an identifier used by merchants to request network tokens from card networks. A TRID is a precursor to obtaining a network token for a credit card primary account number (PAN), and will aid in enabling secure card on file (COF) payments and reducing fraud.',
    }),
  ),
}).annotate({ description: 'The Third Party Network token used to fund a payment.' })

export type NetworkTokenRequest = Schema.Schema.Type<typeof NetworkTokenRequestSchema>

export const CardExperienceContextSchema = Schema.Struct({
  return_url: Schema.optionalKey(
    (() => {
      const M0 = UrlSchema
      const M1 = Schema.String.check(
        Schema.makeFilter((input) => URL.canParse(input)),
        Schema.makeFilter((input) => [...input].length >= 10, {
          expected: 'a string of at least 10 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 4000, {
          expected: 'a string of at most 4000 characters',
        }),
      ).annotate({
        description:
          'The URL where the customer will be redirected upon successfully completing the 3DS challenge.',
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
    })(),
  ),
  cancel_url: Schema.optionalKey(
    (() => {
      const M0 = UrlSchema
      const M1 = Schema.String.check(
        Schema.makeFilter((input) => URL.canParse(input)),
        Schema.makeFilter((input) => [...input].length >= 10, {
          expected: 'a string of at least 10 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 4000, {
          expected: 'a string of at most 4000 characters',
        }),
      ).annotate({
        description:
          'The URL where the customer will be redirected upon cancelling the 3DS challenge.',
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
    })(),
  ),
}).annotate({ description: 'Customizes the payer experience during the 3DS Approval for payment.' })

export type CardExperienceContext = Schema.Schema.Type<typeof CardExperienceContextSchema>

export const CardRequestSchema = (() => {
  const M0 = CardSchema
  const M1 = Schema.Unknown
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
})()
  .check(
    Schema.makeFilter((input) =>
      Schema.is(
        Schema.Struct({
          vault_id: Schema.optionalKey(
            (() => {
              const M0 = VaultIdSchema
              const M1 = Schema.Unknown.annotate({
                description:
                  "The PayPal-generated ID for the saved card payment source. Typically stored on the merchant's server.",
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
                          (value) =>
                            typeof value === 'object' && value !== null && !Array.isArray(value),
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
            })(),
          ),
          single_use_token: Schema.optionalKey(
            (() => {
              const M0 = SingleUseTokenSchema
              const M1 = Schema.Unknown.annotate({
                description:
                  'The PayPal-generated, short-lived, one-time-use token, used to communicate payment information to PayPal for transaction processing.',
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
                          (value) =>
                            typeof value === 'object' && value !== null && !Array.isArray(value),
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
            })(),
          ),
          stored_credential: Schema.optionalKey(CardStoredCredentialSchema),
          network_token: Schema.optionalKey(
            (() => {
              const M0 = NetworkTokenRequestSchema
              const M1 = Schema.Unknown.annotate({
                description:
                  'A 3rd party network token refers to a network token that the merchant provisions from and vaults with an external TSP (Token Service Provider) other than PayPal.',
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
                          (value) =>
                            typeof value === 'object' && value !== null && !Array.isArray(value),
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
            })(),
          ),
          experience_context: Schema.optionalKey(
            (() => {
              const M0 = CardExperienceContextSchema
              const M1 = Schema.Unknown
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
                          (value) =>
                            typeof value === 'object' && value !== null && !Array.isArray(value),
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
            })(),
          ),
        }),
      )(input),
    ),
  )
  .annotate({
    description:
      'The payment card to use to fund a payment. Can be a credit or debit card.<blockquote><strong>Note:</strong> Passing card number, cvv and expiry directly via the API requires <a href="https://www.pcisecuritystandards.org/pci_security/completing_self_assessment"> PCI SAQ D compliance</a>. <br>*PayPal offers a mechanism by which you do not have to take on the <strong>PCI SAQ D</strong> burden by using hosted fields - refer to <a href="https://developer.paypal.com/docs/checkout/advanced/integrate/">this Integration Guide</a>*.</blockquote>',
  })

export type CardRequest = Schema.Schema.Type<typeof CardRequestSchema>

export const TokenSchema = Schema.Struct({
  id: Schema.String.check(
    Schema.isPattern(/^[0-9a-zA-Z_-]+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: 'The PayPal-generated ID for the token.' }),
  type: Schema.Literal('BILLING_AGREEMENT').annotate({
    description: 'The tokenization method that generated the ID.',
  }),
}).annotate({ description: 'The tokenized payment source to fund a payment.' })

export type Token = Schema.Schema.Type<typeof TokenSchema>

export const V3VaultInstructionBaseSchema = Schema.Struct({
  store_in_vault: StoreInVaultInstructionSchema,
}).annotate({
  description:
    'Base vaulting specification. The object can be extended for specific use cases within each payment_source that supports vaulting.',
})

export type V3VaultInstructionBase = Schema.Schema.Type<typeof V3VaultInstructionBaseSchema>

export const PayeePaymentMethodPreferenceSchema = Schema.Literals([
  'UNRESTRICTED',
  'IMMEDIATE_PAYMENT_REQUIRED',
])
  .pipe(Schema.withDecodingDefault(Effect.succeed('UNRESTRICTED')))
  .annotate({ description: 'The merchant-preferred payment methods.' })

export type PayeePaymentMethodPreference = Schema.Schema.Type<
  typeof PayeePaymentMethodPreferenceSchema
>

export const PaypalWalletCustomerSchema = (() => {
  const M0 = CustomerSchema
  const M1 = Schema.Struct({
    merchant_customer_id: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(/^[0-9a-zA-Z-_.^*$@#]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ).annotate({
        description:
          'Merchants and partners may already have a data-store where their customer information is persisted. Use merchant_customer_id to associate the PayPal-generated customer.id to your representation of a customer.',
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
})().annotate({ description: "The details about a customer in PayPal's system of record." })

export type PaypalWalletCustomer = Schema.Schema.Type<typeof PaypalWalletCustomerSchema>

export const AccountId2Schema = Schema.String.check(
  Schema.isPattern(/^[2-9A-HJ-NP-Z]{13}$/),
  Schema.makeFilter((input) => [...input].length === 13, { expected: 'a string of 13 characters' }),
).annotate({
  description:
    'The PayPal payer ID, which is a masked version of the PayPal account number intended for use with third parties. The account number is reversibly encrypted and a proprietary variant of Base32 is used to encode the result.',
})

export type AccountId2 = Schema.Schema.Type<typeof AccountId2Schema>

export const VaultPaypalWalletBaseSchema = (() => {
  const M0 = VaultInstructionBaseSchema
  const M1 = Schema.Struct({
    description: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(/^[\S\s]*$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ).annotate({
        description:
          'The description displayed to PayPal consumer on the approval flow for PayPal, as well as on the PayPal payment token management experience on PayPal.com.',
      }),
    ),
    usage_pattern: Schema.optionalKey(
      Schema.Literals([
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
      ]).annotate({ description: 'Expected business/pricing model for the billing agreement.' }),
    ),
    shipping: Schema.optionalKey(
      (() => {
        const M0 = ShippingDetailSchema
        const M1 = Schema.Unknown.annotate({ description: 'The shipping address for the Payer.' })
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
      })(),
    ),
    usage_type: Schema.optionalKey(
      Schema.Literals(['MERCHANT', 'PLATFORM']).annotate({
        description: 'The usage type associated with the PayPal payment token.',
      }),
    ),
    customer_type: Schema.Literals(['CONSUMER', 'BUSINESS'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('CONSUMER')))
      .annotate({
        description:
          'The customer type associated with the PayPal payment token. This is to indicate whether the customer acting on the merchant / platform is either a business or a consumer.',
      }),
    permit_multiple_payment_tokens: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({
      description:
        'Create multiple payment tokens for the same payer, merchant/platform combination. Use this when the customer has not logged in at merchant/platform. The payment token thus generated, can then also be used to create the customer account at merchant/platform. Use this also when multiple payment tokens are required for the same payer, different customer at merchant/platform. This helps to identify customers distinctly even though they may share the same PayPal account. This only applies to PayPal payment source.',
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
    'Resource consolidating common request and response attributes for vaulting PayPal Wallet.',
})

export type VaultPaypalWalletBase = Schema.Schema.Type<typeof VaultPaypalWalletBaseSchema>

export const ChargePatternSchema = Schema.Literals([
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
]).annotate({ description: 'Expected business/pricing model for the billing agreement.' })

export type ChargePattern = Schema.Schema.Type<typeof ChargePatternSchema>

export const PaypalWalletAttributesSchema = Schema.Struct({
  customer: Schema.optionalKey(PaypalWalletCustomerSchema),
  vault: Schema.optionalKey(
    (() => {
      const M0 = VaultPaypalWalletBaseSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Attributes used to provide the instructions during vaulting of the PayPal Wallet.',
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
    })(),
  ),
}).annotate({ description: 'Additional attributes associated with the use of this PayPal Wallet.' })

export type PaypalWalletAttributes = Schema.Schema.Type<typeof PaypalWalletAttributesSchema>

export const NativeAppContextSchema = Schema.Struct({
  os_type: Schema.optionalKey(
    Schema.Literals(['ANDROID', 'IOS', 'OTHER']).annotate({
      description: 'Operating System type of the device that the buyer is using.',
      readOnly: true,
    }),
  ),
  os_version: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^.*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({
      description: 'Operating System version of the device that the buyer is using.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    "Merchant provided, buyer's native app preferences to app switch to the PayPal consumer app.",
})

export type NativeAppContext = Schema.Schema.Type<typeof NativeAppContextSchema>

export const MobileWebContextSchema = Schema.Struct({
  return_flow: Schema.Literals(['AUTO', 'MANUAL'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('AUTO')))
    .annotate({
      description:
        'Merchant preference on how the buyer can navigate back to merchant website post approving the transaction on the PayPal App.',
      readOnly: true,
    }),
  buyer_user_agent: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^.*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 512, {
        expected: 'a string of at most 512 characters',
      }),
    ).annotate({
      description:
        "User agent from the request originating from the buyer's device. This will be used to identify the buyer's operating system and browser versions. NOTE: Merchants must not alter or modify the buyer's device user agent.",
    }),
  ),
}).annotate({
  description: "Buyer's mobile web browser context to app switch to the PayPal consumer app.",
})

export type MobileWebContext = Schema.Schema.Type<typeof MobileWebContextSchema>

export const AppSwitchContextSchema = Schema.Struct({
  native_app: Schema.optionalKey(NativeAppContextSchema),
  mobile_web: Schema.optionalKey(MobileWebContextSchema),
}).annotate({
  description:
    "Merchant provided details of the native app or mobile web browser to facilitate buyer's app switch to the PayPal consumer app.",
})

export type AppSwitchContext = Schema.Schema.Type<typeof AppSwitchContextSchema>

export const BillingAgreementIdSchema = Schema.String.check(
  Schema.isPattern(/^[a-zA-Z0-9-]+$/),
  Schema.makeFilter((input) => [...input].length >= 2, {
    expected: 'a string of at least 2 characters',
  }),
  Schema.makeFilter((input) => [...input].length <= 128, {
    expected: 'a string of at most 128 characters',
  }),
).annotate({
  description:
    'The PayPal billing agreement ID. References an approved recurring payment for goods or services.',
})

export type BillingAgreementId = Schema.Schema.Type<typeof BillingAgreementIdSchema>

export const CallbackConfigurationSchema = Schema.Struct({
  callback_events: Schema.Array(
    Schema.Literals(['SHIPPING_ADDRESS', 'SHIPPING_OPTIONS']).annotate({
      description: 'CallBack event.',
    }),
  )
    .check(Schema.isMinLength(1), Schema.isMaxLength(5), Schema.isUnique())
    .annotate({
      description:
        'An array of callback events merchant can subscribe to for the corresponding callback url.',
    }),
  callback_url: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length >= 10, {
      expected: 'a string of at least 10 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 2040, {
      expected: 'a string of at most 2040 characters',
    }),
  ).annotate({
    description:
      'Merchant provided CallBack url.PayPal/Venmo will use this url to call the merchant back when the events occur .PayPal/Venmo expects a secured url usually in the https format.merchant can append the cart id or other params part of the url as query or path params.',
  }),
}).annotate({
  description: 'CallBack Configuration that the merchant can provide to PayPal/Venmo.',
})

export type CallbackConfiguration = Schema.Schema.Type<typeof CallbackConfigurationSchema>

export const PaypalWalletExperienceContextSchema = Schema.Struct({
  brand_name: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^.*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 127, {
        expected: 'a string of at most 127 characters',
      }),
    ).annotate({
      description:
        'The label that overrides the business name in the PayPal account on the PayPal site. The pattern is defined by an external party and supports Unicode.',
    }),
  ),
  locale: Schema.optionalKey(
    (() => {
      const M0 = LanguageSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The BCP 47-formatted locale of pages that the PayPal payment experience shows. PayPal supports a five-character code. For example, `da-DK`, `he-IL`, `id-ID`, `ja-JP`, `no-NO`, `pt-BR`, `ru-RU`, `sv-SE`, `th-TH`, `zh-CN`, `zh-HK`, or `zh-TW`.',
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
    })(),
  ),
  shipping_preference: Schema.Literals(['GET_FROM_FILE', 'NO_SHIPPING', 'SET_PROVIDED_ADDRESS'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('GET_FROM_FILE')))
    .annotate({ description: 'The location from which the shipping address is derived.' }),
  contact_preference: Schema.Literals([
    'NO_CONTACT_INFO',
    'UPDATE_CONTACT_INFO',
    'RETAIN_CONTACT_INFO',
  ])
    .pipe(Schema.withDecodingDefault(Effect.succeed('NO_CONTACT_INFO')))
    .annotate({
      description:
        "The preference to display the contact information (buyer’s shipping email & phone number) on PayPal's checkout for easy merchant-buyer communication.",
    }),
  return_url: Schema.optionalKey(
    (() => {
      const M0 = UrlSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The URL where the customer will be redirected upon approving a payment.',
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
    })(),
  ),
  cancel_url: Schema.optionalKey(
    (() => {
      const M0 = UrlSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The URL where the customer will be redirected upon cancelling the payment approval.',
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
    })(),
  ),
  app_switch_context: Schema.optionalKey(
    (() => {
      const M0 = AppSwitchContextSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Merchants can use this to switch buyers from their website/application to the PayPal consumer app to review and approve the transaction.',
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
    })(),
  ),
  landing_page: Schema.Literals(['LOGIN', 'GUEST_CHECKOUT', 'NO_PREFERENCE', 'BILLING'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('NO_PREFERENCE')))
    .annotate({
      description: 'The type of landing page to show on the PayPal site for customer checkout.',
    }),
  user_action: Schema.Literals(['CONTINUE', 'PAY_NOW'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('CONTINUE')))
    .annotate({
      description:
        'Configures a <strong>Continue</strong> or <strong>Pay Now</strong> checkout flow.',
    }),
  payment_method_preference: Schema.Literals(['UNRESTRICTED', 'IMMEDIATE_PAYMENT_REQUIRED'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('UNRESTRICTED')))
    .annotate({ description: 'The merchant-preferred payment methods.' }),
  order_update_callback_config: Schema.optionalKey(
    (() => {
      const M0 = CallbackConfigurationSchema
      const M1 = Schema.Unknown.annotate({
        description:
          "Merchant provided Order Update callback configuration for PayPal Wallet.PayPal will call back merchant when the specified event occurs.we recommend merchants to pass both the shipping_options and shipping_address callback events. Not supported when `shipping.type` is specified or when 'application_context.shipping_preference' is set as 'NO_SHIPPING' or 'SET_PROVIDED_ADDRESS'.",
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
    })(),
  ),
}).annotate({
  description:
    'Customizes the payer experience during the approval process for payment with PayPal.<blockquote><strong>Note:</strong> Partners and Marketplaces might configure <code>brand_name</code> and <code>shipping_preference</code> during partner account setup, which overrides the request values.</blockquote>',
})

export type PaypalWalletExperienceContext = Schema.Schema.Type<
  typeof PaypalWalletExperienceContextSchema
>

export const PaypalWalletStoredCredentialSchema = Schema.Struct({
  payment_initiator: PaymentInitiatorSchema,
  charge_pattern: Schema.optionalKey(
    (() => {
      const M0 = ChargePatternSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'DEPRECATED. Expected business/pricing model for the billing agreement, Please use usage_pattern instead. <b>DEPRECATED</b><br><table><tr><th>See</th></tr><tr><td>usage_pattern</td></tr></table>',
        jsonSchemaDeprecated: true,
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
    })(),
  ),
  usage_pattern: Schema.optionalKey(ChargePatternSchema),
  usage: Schema.optionalKey(StoredPaymentSourceUsageTypeSchema),
}).annotate({
  description:
    'Provides additional details to process a payment using the PayPal wallet billing agreement or a vaulted payment method that has been stored or is intended to be stored.',
})

export type PaypalWalletStoredCredential = Schema.Schema.Type<
  typeof PaypalWalletStoredCredentialSchema
>

export const PaypalWalletSchema = Schema.Struct({
  vault_id: Schema.optionalKey(
    (() => {
      const M0 = VaultIdSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The PayPal-generated ID for the payment_source stored within the Vault.',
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
    })(),
  ),
  email_address: Schema.optionalKey(
    (() => {
      const M0 = EmailSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The email address of the PayPal account holder.',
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
    })(),
  ),
  name: Schema.optionalKey(
    (() => {
      const M0 = NameSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The name of the PayPal account holder. Supports only the `given_name` and `surname` properties.',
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
    })(),
  ),
  phone: Schema.optionalKey(
    (() => {
      const M0 = PhoneWithTypeSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The phone number of the customer. Available only when you enable the **Contact Telephone Number** option in the <a href="https://www.paypal.com/cgi-bin/customerprofileweb?cmd=_profile-website-payments">**Profile & Settings**</a> for the merchant\'s PayPal account. The `phone.phone_number` supports only `national_number`.',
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
    })(),
  ),
  birth_date: Schema.optionalKey(
    (() => {
      const M0 = DateNoTimeSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The birth date of the PayPal account holder in `YYYY-MM-DD` format.',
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
    })(),
  ),
  tax_info: Schema.optionalKey(
    (() => {
      const M0 = TaxInfoSchema
      const M1 = Schema.Unknown.annotate({
        description:
          "The tax information of the PayPal account holder. Required only for Brazilian PayPal account holder's. Both `tax_id` and `tax_id_type` are required.",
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
    })(),
  ),
  address: Schema.optionalKey(
    (() => {
      const M0 = AddressPortableSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The address of the PayPal account holder. Supports only the `address_line_1`, `address_line_2`, `admin_area_1`, `admin_area_2`, `postal_code`, and `country_code` properties. Also referred to as the billing address of the customer.',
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
    })(),
  ),
  attributes: Schema.optionalKey(
    (() => {
      const M0 = PaypalWalletAttributesSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Additional attributes associated with the use of this wallet.',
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
    })(),
  ),
  experience_context: Schema.optionalKey(PaypalWalletExperienceContextSchema),
  billing_agreement_id: Schema.optionalKey(BillingAgreementIdSchema),
  stored_credential: Schema.optionalKey(PaypalWalletStoredCredentialSchema),
}).annotate({ description: 'A resource that identifies a PayPal Wallet is used for payment.' })

export type PaypalWallet = Schema.Schema.Type<typeof PaypalWalletSchema>

export const FullNameSchema = Schema.String.check(
  Schema.isPattern(/^[\S\s]*$/),
  Schema.makeFilter((input) => [...input].length >= 3, {
    expected: 'a string of at least 3 characters',
  }),
  Schema.makeFilter((input) => [...input].length <= 300, {
    expected: 'a string of at most 300 characters',
  }),
).annotate({ description: 'The full name representation like Mr J Smith.' })

export type FullName = Schema.Schema.Type<typeof FullNameSchema>

export const BancontactRequestSchema = Schema.Struct({
  name: (() => {
    const M0 = FullNameSchema
    const M1 = Schema.Unknown.annotate({
      description: 'The name of the account holder associated with this payment method.',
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
  })(),
  country_code: (() => {
    const M0 = CountryCode2Schema
    const M1 = Schema.Unknown.annotate({
      description: 'The two-character ISO 3166-1 country code.',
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
  })(),
  experience_context: Schema.optionalKey(
    (() => {
      const M0 = ExperienceContextBaseSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Customizes the payer experience during the approval process for the payment.',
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
    })(),
  ),
}).annotate({ description: 'Information needed to pay using Bancontact.' })

export type BancontactRequest = Schema.Schema.Type<typeof BancontactRequestSchema>

export const BlikExperienceContextSchema = (() => {
  const M0 = ExperienceContextBaseSchema
  const M1 = Schema.Struct({
    consumer_ip: Schema.optionalKey(
      (() => {
        const M0 = IpAddressSchema
        const M1 = Schema.Unknown.annotate({
          description: 'The IP address of the consumer. It could be either IPv4 or IPv6.',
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
      })(),
    ),
    consumer_user_agent: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(/^.*$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ).annotate({
        description:
          "The payer's User Agent. For example, Mozilla/5.0 (Macintosh; Intel Mac OS X x.y; rv:42.0).",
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
  description: 'Customizes the payer experience during the approval process for the BLIK payment.',
})

export type BlikExperienceContext = Schema.Schema.Type<typeof BlikExperienceContextSchema>

export const BlikSeamlessSchema = Schema.Struct({
  auth_code: Schema.String.check(
    Schema.isPattern(/^[0-9]{6}$/),
    Schema.makeFilter((input) => [...input].length === 6, { expected: 'a string of 6 characters' }),
  ).annotate({ description: 'The 6-digit code used to authenticate a consumer within BLIK.' }),
}).annotate({ description: 'Information used to pay using BLIK level_0 flow.' })

export type BlikSeamless = Schema.Schema.Type<typeof BlikSeamlessSchema>

export const BlikOneClickSchema = Schema.Struct({
  auth_code: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[0-9]{6}$/),
      Schema.makeFilter((input) => [...input].length === 6, {
        expected: 'a string of 6 characters',
      }),
    ).annotate({ description: 'The 6-digit code used to authenticate a consumer within BLIK.' }),
  ),
  consumer_reference: Schema.String.check(
    Schema.isPattern(/^[ -~]{3,64}$/),
    Schema.makeFilter((input) => [...input].length >= 3, {
      expected: 'a string of at least 3 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ).annotate({
    description:
      'The merchant generated, unique reference serving as a primary identifier for accounts connected between Blik and a merchant.',
  }),
  alias_label: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[ -~]{8,35}$/),
      Schema.makeFilter((input) => [...input].length >= 8, {
        expected: 'a string of at least 8 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 35, {
        expected: 'a string of at most 35 characters',
      }),
    ).annotate({
      description:
        'A bank defined identifier used as a display name to allow the payer to differentiate between multiple registered bank accounts.',
    }),
  ),
  alias_key: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[0-9]+$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 19, {
        expected: 'a string of at most 19 characters',
      }),
    ).annotate({
      description:
        'A Blik-defined identifier for a specific Blik-enabled bank account that is associated with a given merchant. Used only in conjunction with a Consumer Reference.',
    }),
  ),
}).annotate({ description: 'Information used to pay using BLIK one-click flow.' })

export type BlikOneClick = Schema.Schema.Type<typeof BlikOneClickSchema>

export const BlikRequestSchema = Schema.Struct({
  name: (() => {
    const M0 = FullNameSchema
    const M1 = Schema.Unknown.annotate({
      description: 'The name of the account holder associated with this payment method.',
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
  })(),
  country_code: (() => {
    const M0 = CountryCode2Schema
    const M1 = Schema.Unknown.annotate({
      description: 'The two-character ISO 3166-1 country code.',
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
  })(),
  email: Schema.optionalKey(
    (() => {
      const M0 = EmailAddressSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The email address of the account holder associated with this payment method.',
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
    })(),
  ),
  experience_context: Schema.optionalKey(
    (() => {
      const M0 = BlikExperienceContextSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Customizes the payer experience during the approval process for the payment.',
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
    })(),
  ),
  level_0: Schema.optionalKey(
    (() => {
      const M0 = BlikSeamlessSchema
      const M1 = Schema.Unknown.annotate({ description: 'The level_0 integration flow object.' })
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
    })(),
  ),
  one_click: Schema.optionalKey(
    (() => {
      const M0 = BlikOneClickSchema
      const M1 = Schema.Unknown.annotate({ description: 'The one-click integration flow object.' })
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
    })(),
  ),
}).annotate({ description: 'Information needed to pay using BLIK.' })

export type BlikRequest = Schema.Schema.Type<typeof BlikRequestSchema>

export const EpsRequestSchema = Schema.Struct({
  name: (() => {
    const M0 = FullNameSchema
    const M1 = Schema.Unknown.annotate({
      description: 'The name of the account holder associated with this payment method.',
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
  })(),
  country_code: (() => {
    const M0 = CountryCode2Schema
    const M1 = Schema.Unknown.annotate({
      description: 'The two-character ISO 3166-1 country code.',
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
  })(),
  experience_context: Schema.optionalKey(
    (() => {
      const M0 = ExperienceContextBaseSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Customizes the payer experience during the approval process for the payment.',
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
    })(),
  ),
}).annotate({ description: 'Information needed to pay using eps.' })

export type EpsRequest = Schema.Schema.Type<typeof EpsRequestSchema>

export const GiropayRequestSchema = Schema.Struct({
  name: (() => {
    const M0 = FullNameSchema
    const M1 = Schema.Unknown.annotate({
      description: 'The name of the account holder associated with this payment method.',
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
  })(),
  country_code: (() => {
    const M0 = CountryCode2Schema
    const M1 = Schema.Unknown.annotate({
      description: 'The two-character ISO 3166-1 country code.',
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
  })(),
  experience_context: Schema.optionalKey(
    (() => {
      const M0 = ExperienceContextBaseSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Customizes the payer experience during the approval process for the payment.',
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
    })(),
  ),
}).annotate({ description: 'Information needed to pay using giropay.' })

export type GiropayRequest = Schema.Schema.Type<typeof GiropayRequestSchema>

export const BicSchema = Schema.String.check(
  Schema.isPattern(/^[A-Z-a-z0-9]{4}[A-Z-a-z]{2}[A-Z-a-z0-9]{2}([A-Z-a-z0-9]{3})?$/),
  Schema.makeFilter((input) => [...input].length >= 8, {
    expected: 'a string of at least 8 characters',
  }),
  Schema.makeFilter((input) => [...input].length <= 11, {
    expected: 'a string of at most 11 characters',
  }),
).annotate({
  description:
    'The business identification code (BIC). In payments systems, a BIC is used to identify a specific business, most commonly a bank.',
})

export type Bic = Schema.Schema.Type<typeof BicSchema>

export const IdealRequestSchema = Schema.Struct({
  name: (() => {
    const M0 = FullNameSchema
    const M1 = Schema.Unknown.annotate({
      description: 'The name of the account holder associated with this payment method.',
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
  })(),
  country_code: (() => {
    const M0 = CountryCode2Schema
    const M1 = Schema.Unknown.annotate({
      description: 'The two-character ISO 3166-1 country code.',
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
  })(),
  bic: Schema.optionalKey(
    (() => {
      const M0 = BicSchema
      const M1 = Schema.Unknown.annotate({ description: 'The bank identification code (BIC).' })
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
    })(),
  ),
  experience_context: Schema.optionalKey(
    (() => {
      const M0 = ExperienceContextBaseSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Customizes the payer experience during the approval process for the payment.',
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
    })(),
  ),
}).annotate({ description: 'Information needed to pay using iDEAL.' })

export type IdealRequest = Schema.Schema.Type<typeof IdealRequestSchema>

export const MybankRequestSchema = Schema.Struct({
  name: (() => {
    const M0 = FullNameSchema
    const M1 = Schema.Unknown.annotate({
      description: 'The name of the account holder associated with this payment method.',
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
  })(),
  country_code: (() => {
    const M0 = CountryCode2Schema
    const M1 = Schema.Unknown.annotate({
      description: 'The two-character ISO 3166-1 country code.',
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
  })(),
  experience_context: Schema.optionalKey(
    (() => {
      const M0 = ExperienceContextBaseSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Customizes the payer experience during the approval process for the payment.',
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
    })(),
  ),
}).annotate({ description: 'Information needed to pay using MyBank.' })

export type MybankRequest = Schema.Schema.Type<typeof MybankRequestSchema>

export const P24RequestSchema = Schema.Struct({
  name: (() => {
    const M0 = FullNameSchema
    const M1 = Schema.Unknown.annotate({
      description: 'The name of the account holder associated with this payment method.',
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
  })(),
  email: (() => {
    const M0 = EmailAddressSchema
    const M1 = Schema.Unknown.annotate({
      description: 'The email address of the account holder associated with this payment method.',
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
  })(),
  country_code: (() => {
    const M0 = CountryCode2Schema
    const M1 = Schema.Unknown.annotate({
      description: 'The two-character ISO 3166-1 country code.',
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
  })(),
  experience_context: Schema.optionalKey(
    (() => {
      const M0 = ExperienceContextBaseSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Customizes the payer experience during the approval process for the payment.',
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
    })(),
  ),
}).annotate({ description: 'Information needed to pay using P24 (Przelewy24).' })

export type P24Request = Schema.Schema.Type<typeof P24RequestSchema>

export const SofortRequestSchema = Schema.Struct({
  name: (() => {
    const M0 = FullNameSchema
    const M1 = Schema.Unknown.annotate({
      description: 'The name of the account holder associated with this payment method.',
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
  })(),
  country_code: (() => {
    const M0 = CountryCode2Schema
    const M1 = Schema.Unknown.annotate({
      description: 'The two-character ISO 3166-1 country code.',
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
  })(),
  experience_context: Schema.optionalKey(
    (() => {
      const M0 = ExperienceContextBaseSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Customizes the payer experience during the approval process for the payment.',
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
    })(),
  ),
}).annotate({ description: 'Information needed to pay using Sofort.' })

export type SofortRequest = Schema.Schema.Type<typeof SofortRequestSchema>

export const TrustlyRequestSchema = Schema.Struct({
  name: (() => {
    const M0 = FullNameSchema
    const M1 = Schema.Unknown.annotate({
      description: 'The name of the account holder associated with this payment method.',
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
  })(),
  country_code: (() => {
    const M0 = CountryCode2Schema
    const M1 = Schema.Unknown.annotate({
      description: 'The two-character ISO 3166-1 country code.',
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
  })(),
  email: (() => {
    const M0 = EmailAddressSchema
    const M1 = Schema.Unknown.annotate({
      description: 'The email address of the account holder associated with this payment method.',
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
  })(),
  experience_context: Schema.optionalKey(
    (() => {
      const M0 = ExperienceContextBaseSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Customizes the payer experience during the approval process for the payment.',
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
    })(),
  ),
}).annotate({ description: 'Information needed to pay using Trustly.' })

export type TrustlyRequest = Schema.Schema.Type<typeof TrustlyRequestSchema>

export const ApplePayPaymentDataSchema = Schema.Struct({
  cryptogram: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^.*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2000, {
        expected: 'a string of at most 2000 characters',
      }),
    ).annotate({
      description:
        'Online payment cryptogram, as defined by 3D Secure. The pattern is defined by an external party and supports Unicode.',
    }),
  ),
  eci_indicator: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^.*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 256, {
        expected: 'a string of at most 256 characters',
      }),
    ).annotate({
      description:
        'ECI indicator, as defined by 3- Secure. The pattern is defined by an external party and supports Unicode.',
    }),
  ),
  emv_data: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^.*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2000, {
        expected: 'a string of at most 2000 characters',
      }),
    ).annotate({
      description:
        'Encoded Apple Pay EMV Payment Structure used for payments in China. The pattern is defined by an external party and supports Unicode.',
    }),
  ),
  pin: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^.*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2000, {
        expected: 'a string of at most 2000 characters',
      }),
    ).annotate({
      description:
        'Bank Key encrypted Apple Pay PIN. The pattern is defined by an external party and supports Unicode.',
    }),
  ),
}).annotate({
  description:
    'Information about the decrypted apple pay payment data for the token like cryptogram, eci indicator.',
})

export type ApplePayPaymentData = Schema.Schema.Type<typeof ApplePayPaymentDataSchema>

export const ApplePayDecryptedTokenDataSchema = Schema.Struct({
  transaction_amount: Schema.optionalKey(
    (() => {
      const M0 = MoneySchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The transaction amount for the payment that the payer has approved on apple platform.',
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
    })(),
  ),
  tokenized_card: (() => {
    const M0 = CardSchema
    const M1 = Schema.Unknown.annotate({
      description: 'Apple Pay tokenized credit card used to pay.',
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
  })(),
  device_manufacturer_id: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^.*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2000, {
        expected: 'a string of at most 2000 characters',
      }),
    ).annotate({
      description:
        'Apple Pay Hex-encoded device manufacturer identifier. The pattern is defined by an external party and supports Unicode.',
    }),
  ),
  payment_data_type: Schema.optionalKey(
    Schema.Literals(['3DSECURE', 'EMV']).annotate({
      description:
        'Indicates the type of payment data passed, in case of Non China the payment data is 3DSECURE and for China it is EMV.',
    }),
  ),
  payment_data: Schema.optionalKey(
    (() => {
      const M0 = ApplePayPaymentDataSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Apple Pay payment data object which contains the cryptogram, eci_indicator and other data.',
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
    })(),
  ),
}).annotate({
  description: 'Information about the Payment data obtained by decrypting Apple Pay token.',
})

export type ApplePayDecryptedTokenData = Schema.Schema.Type<typeof ApplePayDecryptedTokenDataSchema>

export const ApplePayAttributesSchema = Schema.Struct({
  customer: Schema.optionalKey(CustomerSchema),
  vault: Schema.optionalKey(V3VaultInstructionBaseSchema),
}).annotate({ description: 'Additional attributes associated with apple pay.' })

export type ApplePayAttributes = Schema.Schema.Type<typeof ApplePayAttributesSchema>

export const ApplePayExperienceContextSchema = Schema.Struct({
  return_url: (() => {
    const M0 = UrlSchema
    const M1 = Schema.Unknown.annotate({
      description:
        'The URL where the customer is redirected after the customer approves the payment.',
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
  })(),
  cancel_url: (() => {
    const M0 = UrlSchema
    const M1 = Schema.Unknown.annotate({
      description:
        'The URL where the customer is redirected after the customer cancels the payment.',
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
  })(),
}).annotate({
  description: 'Customizes the payer experience during the approval process for the payment.',
})

export type ApplePayExperienceContext = Schema.Schema.Type<typeof ApplePayExperienceContextSchema>

export const ApplePayRequestSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^.*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 250, {
        expected: 'a string of at most 250 characters',
      }),
    ).annotate({
      description:
        'ApplePay transaction identifier, this will be the unique identifier for this transaction provided by Apple. The pattern is defined by an external party and supports Unicode.',
    }),
  ),
  name: Schema.optionalKey(
    (() => {
      const M0 = FullNameSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Name on the account holder associated with apple pay.',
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
    })(),
  ),
  email_address: Schema.optionalKey(
    (() => {
      const M0 = EmailAddressSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The email address of the account holder associated with apple pay.',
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
    })(),
  ),
  phone_number: Schema.optionalKey(
    (() => {
      const M0 = PhoneNumberWithoutCountryCodeSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The phone number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). Supports only the `national_number` property.',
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
    })(),
  ),
  decrypted_token: Schema.optionalKey(
    (() => {
      const M0 = ApplePayDecryptedTokenDataSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The decrypted payload details for the apple pay token.',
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
    })(),
  ),
  stored_credential: Schema.optionalKey(CardStoredCredentialSchema),
  vault_id: Schema.optionalKey(
    (() => {
      const M0 = VaultIdSchema
      const M1 = Schema.Unknown.annotate({
        description:
          "The PayPal-generated ID for the saved apple pay payment_source. This ID should be stored on the merchant's server so the saved payment source can be used for future transactions.",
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
    })(),
  ),
  attributes: Schema.optionalKey(ApplePayAttributesSchema),
  experience_context: Schema.optionalKey(ApplePayExperienceContextSchema),
}).annotate({ description: 'Information needed to pay using ApplePay.' })

export type ApplePayRequest = Schema.Schema.Type<typeof ApplePayRequestSchema>

export const PhoneWithNationalRequiredAndCountryCodeSchema = Schema.Struct({
  country_code: Schema.optionalKey(
    Schema.String.check(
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
  ),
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
}).annotate({
  description:
    'A structured representation of a phone number conforming to the international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en),requiring the national_number field and optionally supporting the country_code.',
})

export type PhoneWithNationalRequiredAndCountryCode = Schema.Schema.Type<
  typeof PhoneWithNationalRequiredAndCountryCodeSchema
>

export const GooglePayCardSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^.{1,300}$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 300, {
        expected: 'a string of at most 300 characters',
      }),
    ).annotate({ description: "The card holder's name as it appears on the card." }),
  ),
  number: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[0-9]{13,19}$/),
      Schema.makeFilter((input) => [...input].length >= 13, {
        expected: 'a string of at least 13 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 19, {
        expected: 'a string of at most 19 characters',
      }),
    ).annotate({ description: 'The primary account number (PAN) for the payment card.' }),
  ),
  expiry: Schema.optionalKey(
    (() => {
      const M0 = DateYearMonthSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The card expiration year and month, in [Internet date format](https://tools.ietf.org/html/rfc3339#section-5.6).',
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
    })(),
  ),
  last_digits: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[0-9]{2,4}$/),
      Schema.makeFilter((input) => [...input].length >= 2, {
        expected: 'a string of at least 2 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 4, {
        expected: 'a string of at most 4 characters',
      }),
    ).annotate({ description: 'The last digits of the payment card.', readOnly: true }),
  ),
  type: Schema.optionalKey(
    (() => {
      const M0 = CardTypeSchema
      const M1 = Schema.Unknown.annotate({ description: 'The payment card type.' })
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
    })(),
  ),
  brand: Schema.optionalKey(
    (() => {
      const M0 = CardBrandSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The card brand or network. Typically used in the response.',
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
    })(),
  ),
  billing_address: Schema.optionalKey(
    (() => {
      const M0 = AddressPortableSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The billing address for this card. Supports only the `address_line_1`, `address_line_2`, `admin_area_1`, `admin_area_2`, `postal_code`, and `country_code` properties.',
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
    })(),
  ),
}).annotate({
  description: 'The payment card used to fund a Google Pay payment. Can be a credit or debit card.',
})

export type GooglePayCard = Schema.Schema.Type<typeof GooglePayCardSchema>

export const GooglePayDecryptedTokenDataSchema = Schema.Struct({
  message_id: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^.*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 250, {
        expected: 'a string of at most 250 characters',
      }),
    ).annotate({
      description:
        'A unique ID that identifies the message in case it needs to be revoked or located at a later time.',
    }),
  ),
  message_expiration: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^\d{13}$/),
      Schema.makeFilter((input) => [...input].length === 13, {
        expected: 'a string of 13 characters',
      }),
    ).annotate({
      description:
        "Date and time at which the message expires as UTC milliseconds since epoch. Integrators should reject any message that's expired.",
    }),
  ),
  payment_method: Schema.Literal('CARD').annotate({
    description: 'The type of the payment credential. Currently, only CARD is supported.',
  }),
  card: (() => {
    const M0 = GooglePayCardSchema
    const M1 = Schema.Unknown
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
  })().annotate({ description: 'Google Pay tokenized credit card used to pay.' }),
  authentication_method: Schema.Literals(['PAN_ONLY', 'CRYPTOGRAM_3DS']).annotate({
    description: 'Authentication Method which is used for the card transaction.',
  }),
  cryptogram: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[\S\s]*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2000, {
        expected: 'a string of at most 2000 characters',
      }),
    ).annotate({
      description:
        'Base-64 cryptographic identifier used by card schemes to validate the token verification result. This is a conditionally required field if authentication_method is CRYPTOGRAM_3DS.',
    }),
  ),
  eci_indicator: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^.*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 256, {
        expected: 'a string of at most 256 characters',
      }),
    ).annotate({
      description:
        'Electronic Commerce Indicator may not always be present. It is only returned for tokens on the Visa card network. This value is passed through in the payment authorization request.',
    }),
  ),
}).annotate({
  description:
    'Details shared by Google for the merchant to be shared with PayPal. This is required to process the transaction using the Google Pay payment method.',
})

export type GooglePayDecryptedTokenData = Schema.Schema.Type<
  typeof GooglePayDecryptedTokenDataSchema
>

export const AssuranceDetailsSchema = Schema.Struct({
  account_verified: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
    {
      description:
        'If true, indicates that Cardholder possession validation has been performed on returned payment credential.',
    },
  ),
  card_holder_authenticated: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'If true, indicates that identification and verifications (ID&V) was performed on the returned payment credential.If false, the same risk-based authentication can be performed as you would for card transactions. This risk-based authentication can include, but not limited to, step-up with 3D Secure protocol if applicable.',
  }),
}).annotate({
  description:
    'Information about cardholder possession validation and cardholder identification and verifications (ID&V).',
})

export type AssuranceDetails = Schema.Schema.Type<typeof AssuranceDetailsSchema>

export const GooglePayExperienceContextSchema = Schema.Struct({
  return_url: (() => {
    const M0 = UrlSchema
    const M1 = Schema.Unknown.annotate({
      description:
        'The URL where the customer is redirected after the customer approves the payment.',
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
  })(),
  cancel_url: (() => {
    const M0 = UrlSchema
    const M1 = Schema.Unknown.annotate({
      description:
        'The URL where the customer is redirected after the customer cancels the payment.',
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
  })(),
}).annotate({
  description: 'Customizes the payer experience during the approval process for the payment.',
})

export type GooglePayExperienceContext = Schema.Schema.Type<typeof GooglePayExperienceContextSchema>

export const GooglePayRequestSchema = Schema.Struct({
  name: Schema.optionalKey(
    (() => {
      const M0 = FullNameSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Name on the account holder associated with Google Pay.',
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
    })(),
  ),
  email_address: Schema.optionalKey(
    (() => {
      const M0 = EmailAddressSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The email address of the account holder associated with Google Pay.',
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
    })(),
  ),
  phone_number: Schema.optionalKey(
    (() => {
      const M0 = PhoneWithNationalRequiredAndCountryCodeSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The phone number of account holder, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). Supports only the `national_number` property.',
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
    })(),
  ),
  card: Schema.optionalKey(
    (() => {
      const M0 = GooglePayCardSchema
      const M1 = Schema.Unknown.annotate({ description: 'The payment card information.' })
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
    })(),
  ),
  decrypted_token: Schema.optionalKey(
    (() => {
      const M0 = GooglePayDecryptedTokenDataSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The decrypted payload details for the Google Pay token.',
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
    })(),
  ),
  assurance_details: Schema.optionalKey(
    (() => {
      const M0 = AssuranceDetailsSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Information about what validation has been performed on the returned payment credentials.',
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
    })(),
  ),
  experience_context: Schema.optionalKey(GooglePayExperienceContextSchema),
}).annotate({ description: 'Information needed to pay using Google Pay.' })

export type GooglePayRequest = Schema.Schema.Type<typeof GooglePayRequestSchema>

export const VenmoWalletExperienceContextSchema = Schema.Struct({
  brand_name: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^.*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 127, {
        expected: 'a string of at most 127 characters',
      }),
    ).annotate({
      description:
        'The business name of the merchant. The pattern is defined by an external party and supports Unicode.',
    }),
  ),
  shipping_preference: Schema.Literals(['GET_FROM_FILE', 'NO_SHIPPING', 'SET_PROVIDED_ADDRESS'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('GET_FROM_FILE')))
    .annotate({ description: 'The location from which the shipping address is derived.' }),
  order_update_callback_config: Schema.optionalKey(
    (() => {
      const M0 = CallbackConfigurationSchema
      const M1 = Schema.Unknown.annotate({
        description:
          "Merchant provided Order Update callback configuration for Venmo Wallet.Venmo will call back merchant when the specified event occurs.we recommend merchants to pass both the shipping_options and shipping_address callback events. Not supported when `shipping.type` is specified or when 'application_context.shipping_preference' is set as 'NO_SHIPPING' or 'SET_PROVIDED_ADDRESS'.",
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
    })(),
  ),
  user_action: Schema.Literals(['CONTINUE', 'PAY_NOW'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('CONTINUE')))
    .annotate({
      description:
        'Configures a <strong>Continue</strong> or <strong>Pay Now</strong> checkout flow.',
    }),
}).annotate({
  description:
    'Customizes the buyer experience during the approval process for payment with Venmo.<blockquote><strong>Note:</strong> Partners and Marketplaces might configure <code>shipping_preference</code> during partner account setup, which overrides the request values.</blockquote>',
})

export type VenmoWalletExperienceContext = Schema.Schema.Type<
  typeof VenmoWalletExperienceContextSchema
>

export const VenmoWalletCustomerSchema = (() => {
  const M0 = CustomerSchema
  const M1 = Schema.Struct({})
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
    'This object represents a merchant’s customer, allowing them to store contact details, and track all payments associated with the same customer.',
})

export type VenmoWalletCustomer = Schema.Schema.Type<typeof VenmoWalletCustomerSchema>

export const VaultVenmoWalletBaseSchema = (() => {
  const M0 = V3VaultInstructionBaseSchema
  const M1 = Schema.Struct({
    description: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9_'\-., :;\!?"]*$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ).annotate({
        description:
          'The description displayed to Venmo consumer on the approval flow for Venmo, as well as on the Venmo payment token management experience on Venmo.com.',
      }),
    ),
    usage_pattern: Schema.optionalKey(
      Schema.Literals([
        'IMMEDIATE',
        'DEFERRED',
        'RECURRING_PREPAID',
        'RECURRING_POSTPAID',
        'THRESHOLD_PREPAID',
        'THRESHOLD_POSTPAID',
      ]).annotate({ description: 'Expected business/pricing model for the billing agreement.' }),
    ),
    usage_type: Schema.optionalKey(
      Schema.Literals(['MERCHANT', 'PLATFORM']).annotate({
        description: 'The usage type associated with the Venmo payment token.',
      }),
    ),
    customer_type: Schema.Literals(['CONSUMER', 'BUSINESS'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('CONSUMER')))
      .annotate({
        description:
          'The customer type associated with the Venmo payment token. This is to indicate whether the customer acting on the merchant / platform is either a business or a consumer.',
      }),
    permit_multiple_payment_tokens: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({
      description:
        'Create multiple payment tokens for the same payer, merchant/platform combination. Use this when the customer has not logged in at merchant/platform. The payment token thus generated, can then also be used to create the customer account at merchant/platform. Use this also when multiple payment tokens are required for the same payer, different customer at merchant/platform. This helps to identify customers distinctly even though they may share the same Venmo account.',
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
    'Resource consolidating common request and response attirbutes for vaulting Venmo Wallet.',
})

export type VaultVenmoWalletBase = Schema.Schema.Type<typeof VaultVenmoWalletBaseSchema>

export const VenmoWalletAttributesSchema = Schema.Struct({
  customer: Schema.optionalKey(VenmoWalletCustomerSchema),
  vault: Schema.optionalKey(
    (() => {
      const M0 = VaultVenmoWalletBaseSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Attributes used to provide the instructions during vaulting of the Venmo Wallet.',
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
    })(),
  ),
}).annotate({ description: 'Additional attributes associated with the use of this Venmo Wallet.' })

export type VenmoWalletAttributes = Schema.Schema.Type<typeof VenmoWalletAttributesSchema>

export const VenmoWalletRequestSchema = Schema.Struct({
  vault_id: Schema.optionalKey(
    (() => {
      const M0 = VaultIdSchema
      const M1 = Schema.Unknown.annotate({
        description:
          "The PayPal-generated ID for the saved Venmo wallet payment_source. This ID should be stored on the merchant's server so the saved payment source can be used for future transactions.",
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
    })(),
  ),
  email_address: Schema.optionalKey(
    (() => {
      const M0 = EmailSchema
      const M1 = Schema.Unknown.annotate({ description: 'The email address of the payer.' })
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
    })(),
  ),
  experience_context: Schema.optionalKey(VenmoWalletExperienceContextSchema),
  attributes: Schema.optionalKey(
    (() => {
      const M0 = VenmoWalletAttributesSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Additional attributes associated with the use of this wallet.',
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
    })(),
  ),
}).annotate({ description: 'Information needed to pay using Venmo.' })

export type VenmoWalletRequest = Schema.Schema.Type<typeof VenmoWalletRequestSchema>

export const CryptoAccountHolderNameSchema = Schema.Struct({
  prefix: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[\S\s]*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 140, {
        expected: 'a string of at most 140 characters',
      }),
    ).annotate({ description: "The prefix, or title, to the account holder's name." }),
  ),
  given_name: Schema.String.check(
    Schema.isPattern(/^[\S\s]*$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 140, {
      expected: 'a string of at most 140 characters',
    }),
  ).annotate({
    description: "When the account holder is a person, the account holder's given, or first, name.",
  }),
  surname: Schema.String.check(
    Schema.isPattern(/^[\S\s]*$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 140, {
      expected: 'a string of at most 140 characters',
    }),
  ).annotate({
    description:
      "When the account holder is a person, the account holder's surname or family name. Also known as the last name. Required when the account holder is a person. Use also to store multiple surnames including the matronymic, or mother's, surname.",
  }),
  middle_name: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[\S\s]*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 140, {
        expected: 'a string of at most 140 characters',
      }),
    ).annotate({
      description:
        "When the account holder is a person, the account holder's middle name. Use also to store multiple middle names including the patronymic, or father's, middle name.",
    }),
  ),
}).annotate({ description: 'Crypto account holder name.' })

export type CryptoAccountHolderName = Schema.Schema.Type<typeof CryptoAccountHolderNameSchema>

export const ExperienceContextBaseWithoutBrandShippingSchema = Schema.Struct({
  locale: Schema.optionalKey(
    (() => {
      const M0 = LanguageSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The BCP 47-formatted locale of pages that the PayPal payment experience shows. PayPal supports a five-character code. For example, `da-DK`, `he-IL`, `id-ID`, `ja-JP`, `no-NO`, `pt-BR`, `ru-RU`, `sv-SE`, `th-TH`, `zh-CN`, `zh-HK`, or `zh-TW`.',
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
    })(),
  ),
  return_url: (() => {
    const M0 = UrlSchema
    const M1 = Schema.Unknown.annotate({
      description:
        'The URL where the customer is redirected after the customer approves the payment.',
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
  })(),
  cancel_url: (() => {
    const M0 = UrlSchema
    const M1 = Schema.Unknown.annotate({
      description:
        'The URL where the customer is redirected after the customer cancels the payment.',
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
  })(),
}).annotate({
  description: 'Customizes the payer experience during the approval process for the payment.',
})

export type ExperienceContextBaseWithoutBrandShipping = Schema.Schema.Type<
  typeof ExperienceContextBaseWithoutBrandShippingSchema
>

export const CryptoRequestSchema = Schema.Struct({
  country_code: (() => {
    const M0 = CountryCodeSchema
    const M1 = Schema.Unknown.annotate({
      description: 'The two-character ISO 3166-1 purchase country code.',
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
  })(),
  name: (() => {
    const M0 = CryptoAccountHolderNameSchema
    const M1 = Schema.Unknown.annotate({
      description: 'The name of the account holder associated with Crypto wallet.',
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
  })(),
  experience_context: (() => {
    const M0 = ExperienceContextBaseWithoutBrandShippingSchema
    const M1 = Schema.Unknown.annotate({
      description: 'Customizes the payer experience during the approval process for the payment.',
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
  })(),
}).annotate({ description: 'Crypto payment used to fund the transaction.' })

export type CryptoRequest = Schema.Schema.Type<typeof CryptoRequestSchema>

export const PaymentSourceSchema = Schema.Struct({
  card: Schema.optionalKey(CardRequestSchema),
  token: Schema.optionalKey(TokenSchema),
  paypal: Schema.optionalKey(
    (() => {
      const M0 = PaypalWalletSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Indicates that PayPal Wallet is the payment source. Main use of this selection is to provide additional instructions associated with this choice like vaulting.',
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
    })(),
  ),
  bancontact: Schema.optionalKey(
    (() => {
      const M0 = BancontactRequestSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Bancontact is the most popular online payment in Belgium. [More Details](https://www.bancontact.com/).',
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
    })(),
  ),
  blik: Schema.optionalKey(
    (() => {
      const M0 = BlikRequestSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'BLIK is a mobile payment system, created by Polish Payment Standard in order to allow millions of users to pay in shops, payout cash in ATMs and make online purchases and payments. [More Details](https://blikmobile.pl/).',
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
    })(),
  ),
  eps: Schema.optionalKey(
    (() => {
      const M0 = EpsRequestSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The eps transfer is an online payment method developed by many Austrian banks. [More Details](https://www.eps-ueberweisung.at/).',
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
    })(),
  ),
  giropay: Schema.optionalKey(
    (() => {
      const M0 = GiropayRequestSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Giropay is an Internet payment System in Germany, based on online banking. [More Details](https://giropay.de/).',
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
    })(),
  ),
  ideal: Schema.optionalKey(
    (() => {
      const M0 = IdealRequestSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The Dutch payment method iDEAL is an online payment method that enables consumers to pay online through their own bank. [More Details](https://www.ideal.nl/).',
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
    })(),
  ),
  mybank: Schema.optionalKey(
    (() => {
      const M0 = MybankRequestSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'MyBank is an e-authorisation solution which enables safe digital payments and identity authentication through a consumer’s own online banking portal or mobile application. [More Details](https://www.mybank.eu/).',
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
    })(),
  ),
  p24: Schema.optionalKey(
    (() => {
      const M0 = P24RequestSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'P24 (Przelewy24) is a secure and fast online bank transfer service linked to all the major banks in Poland. [More Details](https://www.przelewy24.pl/).',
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
    })(),
  ),
  sofort: Schema.optionalKey(
    (() => {
      const M0 = SofortRequestSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'SOFORT Banking is a real-time bank transfer payment method that buyers use to transfer funds directly to merchants from their bank accounts. [More Details](https://www.klarna.com/sofort/).',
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
    })(),
  ),
  trustly: Schema.optionalKey(
    (() => {
      const M0 = TrustlyRequestSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Trustly is a payment method that allows customers to shop and pay from their bank account. [More Details](https://www.trustly.net/).',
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
    })(),
  ),
  apple_pay: Schema.optionalKey(
    (() => {
      const M0 = ApplePayRequestSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'ApplePay payment source, allows buyer to pay using ApplePay, both on Web as well as on Native.',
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
    })(),
  ),
  google_pay: Schema.optionalKey(
    (() => {
      const M0 = GooglePayRequestSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Google Pay payment source, allows buyer to pay using Google Pay.',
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
    })(),
  ),
  venmo: Schema.optionalKey(
    (() => {
      const M0 = VenmoWalletRequestSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Information needed to indicate that Venmo is being used to fund the payment.',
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
    })(),
  ),
  crypto: Schema.optionalKey(
    (() => {
      const M0 = CryptoRequestSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Indicates that Crypto Wallet is the payment source.',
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
    })(),
  ),
}).annotate({ description: 'The payment source definition.' })

export type PaymentSource = Schema.Schema.Type<typeof PaymentSourceSchema>

export const PaymentMethodSchema = Schema.Struct({
  payee_preferred: Schema.optionalKey(PayeePaymentMethodPreferenceSchema),
  standard_entry_class_code: Schema.Literals(['TEL', 'WEB', 'CCD', 'PPD'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('WEB')))
    .annotate({
      description:
        'NACHA (the regulatory body governing the ACH network) requires that API callers (merchants, partners) obtain the consumer’s explicit authorization before initiating a transaction. To stay compliant, you’ll need to make sure that you retain a compliant authorization for each transaction that you originate to the ACH Network using this API. ACH transactions are categorized (using SEC codes) by how you capture authorization from the Receiver (the person whose bank account is being debited or credited). PayPal supports the following SEC codes.',
    }),
}).annotate({ description: 'The customer and merchant payment preferences.' })

export type PaymentMethod = Schema.Schema.Type<typeof PaymentMethodSchema>

export const StoredPaymentSourceSchema = Schema.Struct({
  payment_initiator: PaymentInitiatorSchema,
  payment_type: StoredPaymentSourcePaymentTypeSchema,
  usage: Schema.optionalKey(StoredPaymentSourceUsageTypeSchema),
  previous_network_transaction_reference: Schema.optionalKey(NetworkTransactionReferenceSchema),
}).annotate({
  description:
    'Provides additional details to process a payment using a `payment_source` that has been stored or is intended to be stored (also referred to as stored_credential or card-on-file).<br/>Parameter compatibility:<br/><ul><li>`payment_type=ONE_TIME` is compatible only with `payment_initiator=CUSTOMER`.</li><li>`usage=FIRST` is compatible only with `payment_initiator=CUSTOMER`.</li><li>`previous_transaction_reference` or `previous_network_transaction_reference` is compatible only with `payment_initiator=MERCHANT`.</li><li>Only one of the parameters - `previous_transaction_reference` and `previous_network_transaction_reference` - can be present in the request.</li></ul>',
})

export type StoredPaymentSource = Schema.Schema.Type<typeof StoredPaymentSourceSchema>

export const OrderApplicationContextSchema = Schema.Struct({
  brand_name: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[\S\s]*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 127, {
        expected: 'a string of at most 127 characters',
      }),
    ).annotate({
      description:
        'DEPRECATED. The label that overrides the business name in the PayPal account on the PayPal site. The fields in `application_context` are now available in the `experience_context` object under the `payment_source` which supports them (eg. `payment_source.paypal.experience_context.brand_name`). Please specify this field in the `experience_context` object instead of the `application_context` object.',
    }),
  ),
  locale: Schema.optionalKey(
    (() => {
      const M0 = LanguageSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'DEPRECATED. The BCP 47-formatted locale of pages that the PayPal payment experience shows. PayPal supports a five-character code. For example, `da-DK`, `he-IL`, `id-ID`, `ja-JP`, `no-NO`, `pt-BR`, `ru-RU`, `sv-SE`, `th-TH`, `zh-CN`, `zh-HK`, or `zh-TW`.  The fields in `application_context` are now available in the `experience_context` object under the `payment_source` which supports them (eg. `payment_source.paypal.experience_context.locale`). Please specify this field in the `experience_context` object instead of the `application_context` object.',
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
    })(),
  ),
  landing_page: Schema.Literals(['LOGIN', 'BILLING', 'NO_PREFERENCE'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('NO_PREFERENCE')))
    .annotate({
      description:
        'DEPRECATED. DEPRECATED. The type of landing page to show on the PayPal site for customer checkout.  The fields in `application_context` are now available in the `experience_context` object under the `payment_source` which supports them (eg. `payment_source.paypal.experience_context.landing_page`). Please specify this field in the `experience_context` object instead of the `application_context` object. <b>DEPRECATED</b><br><table><tr><th>See</th><th>Since Version</th></tr><tr><td>payment_source.paypal.experience_context.landing_page</td><td>2.9</td></tr></table>',
      jsonSchemaDeprecated: true,
    }),
  shipping_preference: Schema.Literals(['GET_FROM_FILE', 'NO_SHIPPING', 'SET_PROVIDED_ADDRESS'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('GET_FROM_FILE')))
    .annotate({
      description:
        'DEPRECATED. DEPRECATED. The shipping preference:<ul><li>Displays the shipping address to the customer.</li><li>Enables the customer to choose an address on the PayPal site.</li><li>Restricts the customer from changing the address during the payment-approval process.</li></ul>.  The fields in `application_context` are now available in the `experience_context` object under the `payment_source` which supports them (eg. `payment_source.paypal.experience_context.shipping_preference`). Please specify this field in the `experience_context` object instead of the `application_context` object. <b>DEPRECATED</b><br><table><tr><th>See</th><th>Since Version</th></tr><tr><td>payment_source.paypal.experience_context.shipping_preference</td><td>2.9</td></tr></table>',
      jsonSchemaDeprecated: true,
    }),
  user_action: Schema.Literals(['CONTINUE', 'PAY_NOW'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('CONTINUE')))
    .annotate({
      description:
        'DEPRECATED. Configures a <strong>Continue</strong> or <strong>Pay Now</strong> checkout flow.  The fields in `application_context` are now available in the `experience_context` object under the `payment_source` which supports them (eg. `payment_source.paypal.experience_context.user_action`). Please specify this field in the `experience_context` object instead of the `application_context` object.',
    }),
  payment_method: Schema.optionalKey(
    (() => {
      const M0 = PaymentMethodSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'DEPRECATED. The customer and merchant payment preferences. The fields in `application_context` are now available in the `experience_context` object under the `payment_source` which supports them (eg. `payment_source.paypal.experience_context.payment_method_selected`). Please specify this field in the `experience_context` object instead of the `application_context` object..',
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
    })(),
  ),
  return_url: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 2147483647, {
        expected: 'a string of at most 2147483647 characters',
      }),
    ).annotate({
      description:
        'DEPRECATED. The URL where the customer is redirected after the customer approves the payment. The fields in `application_context` are now available in the `experience_context` object under the `payment_source` which supports them (eg. `payment_source.paypal.experience_context.return_url`). Please specify this field in the `experience_context` object instead of the `application_context` object.',
    }),
  ),
  cancel_url: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 2147483647, {
        expected: 'a string of at most 2147483647 characters',
      }),
    ).annotate({
      description:
        'DEPRECATED. The URL where the customer is redirected after the customer cancels the payment. The fields in `application_context` are now available in the `experience_context` object under the `payment_source` which supports them (eg. `payment_source.paypal.experience_context.cancel_url`). Please specify this field in the `experience_context` object instead of the `application_context` object.',
    }),
  ),
  stored_payment_source: Schema.optionalKey(
    (() => {
      const M0 = StoredPaymentSourceSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'DEPRECATED. Provides additional details to process a payment using a `payment_source` that has been stored or is intended to be stored (also referred to as stored_credential or card-on-file).<br/>Parameter compatibility:<br/><ul><li>`payment_type=ONE_TIME` is compatible only with `payment_initiator=CUSTOMER`.</li><li>`usage=FIRST` is compatible only with `payment_initiator=CUSTOMER`.</li><li>`previous_transaction_reference` or `previous_network_transaction_reference` is compatible only with `payment_initiator=MERCHANT`.</li><li>Only one of the parameters - `previous_transaction_reference` and `previous_network_transaction_reference` - can be present in the request.</li></ul>.  The fields in `stored_payment_source` are now available in the `stored_credential` object under the `payment_source` which supports them (eg. `payment_source.card.stored_credential.payment_initiator`). Please specify this field in the `payment_source` object instead of the `application_context` object. <b>DEPRECATED</b><br><table><tr><th>See</th><th>Since Version</th></tr><tr><td>payment_source.card.stored_credential</td><td>2.9</td></tr></table>',
        jsonSchemaDeprecated: true,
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
    })(),
  ),
}).annotate({
  description:
    'Customizes the payer experience during the approval process for the payment with PayPal.<blockquote><strong>Note:</strong> Partners and Marketplaces might configure <code>brand_name</code> and <code>shipping_preference</code> during partner account setup, which overrides the request values.</blockquote>',
})

export type OrderApplicationContext = Schema.Schema.Type<typeof OrderApplicationContextSchema>

export const OrderRequestSchema = Schema.Struct({
  intent: CheckoutPaymentIntentSchema,
  payer: Schema.optionalKey(
    (() => {
      const M0 = PayerSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'DEPRECATED. The customer is also known as the payer. The Payer object was intended to only be used with the `payment_source.paypal` object. In order to make this design more clear, the details in the `payer` object are now available under `payment_source.paypal`. Please use `payment_source.paypal`. <b>DEPRECATED</b><br><table><tr><th>See</th><th>Since Version</th></tr><tr><td>payment_source.paypal</td><td>2.9</td></tr></table>',
        jsonSchemaDeprecated: true,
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
    })(),
  ),
  purchase_units: Schema.Array(
    (() => {
      const M0 = PurchaseUnitRequestSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The purchase unit. Establishes a contract between a payer and the payee.',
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
    })(),
  )
    .check(Schema.isMinLength(1), Schema.isMaxLength(10))
    .annotate({
      description:
        'An array of purchase units. Each purchase unit establishes a contract between a payer and the payee. Each purchase unit represents either a full or partial order that the payer intends to purchase from the payee.',
    }),
  payment_source: Schema.optionalKey(PaymentSourceSchema),
  application_context: Schema.optionalKey(
    (() => {
      const M0 = OrderApplicationContextSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Customize the payer experience during the approval process for the payment with PayPal.',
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
    })(),
  ),
}).annotate({ description: 'The order request details.' })

export type OrderRequest = Schema.Schema.Type<typeof OrderRequestSchema>

export const LinkSchemaSchema = Schema.Struct({
  additionalItems: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'Any additional items.' }),
  ),
  dependencies: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'The dependencies.' }),
  ),
  items: Schema.optionalKey(Schema.Struct({}).annotate({ description: 'An item.' })),
  definitions: Schema.optionalKey(Schema.Struct({}).annotate({ description: 'Definitions.' })),
  patternProperties: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'The pattern properties.' }),
  ),
  properties: Schema.optionalKey(Schema.Struct({}).annotate({ description: 'The properties.' })),
  allOf: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({}).annotate({
        description: 'A sub-schema against which the data must validate.',
      }),
    )
      .check(Schema.isMinLength(0), Schema.isMaxLength(32767))
      .annotate({
        description: 'An array of sub-schemas. The data must validate against all sub-schemas.',
      }),
  ),
  anyOf: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({}).annotate({
        description: 'A sub-schema against which the data must validate.',
      }),
    )
      .check(Schema.isMinLength(0), Schema.isMaxLength(32767))
      .annotate({
        description:
          'An array of sub-schemas. The data must validate against one or more sub-schemas.',
      }),
  ),
  oneOf: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({}).annotate({
        description: 'A sub-schema against which the data must validate.',
      }),
    )
      .check(Schema.isMinLength(0), Schema.isMaxLength(32767))
      .annotate({
        description: 'An array of sub-schemas. The data must validate against one sub-schema.',
      }),
  ),
  not: Schema.optionalKey(Schema.Struct({}).annotate({ description: 'Not.' })),
  links: Schema.optionalKey(
    Schema.Array(Schema.Struct({}).annotate({ description: 'A link.', readOnly: true }))
      .check(Schema.isMinLength(0), Schema.isMaxLength(32767))
      .annotate({ description: 'An array of links.', readOnly: true }),
  ),
  fragmentResolution: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[\S\s]*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 2147483647, {
        expected: 'a string of at most 2147483647 characters',
      }),
    ).annotate({ description: 'The fragment resolution.' }),
  ),
  media: Schema.optionalKey(
    Schema.Struct({
      type: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^[\S\s]*$/),
          Schema.makeFilter((input) => [...input].length >= 0, {
            expected: 'a string of at least 0 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 2147483647, {
            expected: 'a string of at most 2147483647 characters',
          }),
        ).annotate({
          description:
            'The media type. See [Multipurpose Internet Mail Extensions (MIME) Part Two: Media Types](https://tools.ietf.org/html/rfc2046).',
        }),
      ),
      binaryEncoding: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^[\S\s]*$/),
          Schema.makeFilter((input) => [...input].length >= 0, {
            expected: 'a string of at least 0 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 2147483647, {
            expected: 'a string of at most 2147483647 characters',
          }),
        ).annotate({
          description:
            'The content-encoding scheme. See [Multipurpose Internet Mail Extensions (MIME) Part One: Format of Internet Message Bodies](https://tools.ietf.org/html/rfc2045).',
        }),
      ),
    }).annotate({ description: 'The media type and context-encoding scheme.' }),
  ),
  pathStart: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 2147483647, {
        expected: 'a string of at most 2147483647 characters',
      }),
    ).annotate({
      description: "To apply this schema to the instances' URIs, start the URIs with this value.",
    }),
  ),
}).annotate({ description: 'The request data or link target.' })

export type LinkSchema = Schema.Schema.Type<typeof LinkSchemaSchema>

export const LinkDescriptionSchema = Schema.Struct({
  href: Schema.String.check(
    Schema.isPattern(/^[\S\s]*$/),
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 2147483647, {
      expected: 'a string of at most 2147483647 characters',
    }),
  ).annotate({
    description:
      'The complete target URL. To make the related call, combine the method with this [URI Template-formatted](https://tools.ietf.org/html/rfc6570) link. For pre-processing, include the `$`, `(`, and `)` characters. The `href` is the key HATEOAS component that links a completed call with a subsequent call.',
  }),
  rel: Schema.String.check(
    Schema.isPattern(/^[\S\s]*$/),
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 2147483647, {
      expected: 'a string of at most 2147483647 characters',
    }),
  ).annotate({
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
  title: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[\S\s]*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 2147483647, {
        expected: 'a string of at most 2147483647 characters',
      }),
    ).annotate({ description: 'The link title.' }),
  ),
  mediaType: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[\S\s]*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 2147483647, {
        expected: 'a string of at most 2147483647 characters',
      }),
    ).annotate({
      description:
        'The media type, as defined by [RFC 2046](https://www.ietf.org/rfc/rfc2046.txt). Describes the link target.',
    }),
  ),
  encType: Schema.String.check(
    Schema.isPattern(/^[\S\s]*$/),
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 2147483647, {
      expected: 'a string of at most 2147483647 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('application/json')))
    .annotate({ description: 'The media type in which to submit the request data.' }),
  schema: Schema.optionalKey(
    (() => {
      const M0 = LinkSchemaSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The schema that describes the request data.',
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
    })(),
  ),
  targetSchema: Schema.optionalKey(
    (() => {
      const M0 = LinkSchemaSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The schema that describes the link target.',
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
    })(),
  ),
}).annotate({
  description:
    'The request-related [HATEOAS link](/api/rest/responses/#hateoas-links) information.',
})

export type LinkDescription = Schema.Schema.Type<typeof LinkDescriptionSchema>

export const ErrorDetailsSchema = Schema.Struct({
  field: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[\S\s]*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 2147483647, {
        expected: 'a string of at most 2147483647 characters',
      }),
    ).annotate({
      description:
        "The field that caused the error. If this field is in the body, set this value to the field's JSON pointer value. Required for client-side errors.",
    }),
  ),
  value: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[\S\s]*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 2147483647, {
        expected: 'a string of at most 2147483647 characters',
      }),
    ).annotate({ description: 'The value of the field that caused the error.' }),
  ),
  location: Schema.String.check(
    Schema.isPattern(/^[\S\s]*$/),
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 2147483647, {
      expected: 'a string of at most 2147483647 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('body')))
    .annotate({
      description:
        'The location of the field that caused the error. Value is `body`, `path`, or `query`.',
    }),
  issue: Schema.String.check(
    Schema.isPattern(/^[\S\s]*$/),
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 2147483647, {
      expected: 'a string of at most 2147483647 characters',
    }),
  ).annotate({ description: 'The unique, fine-grained application-level error code.' }),
  links: Schema.optionalKey(
    Schema.Array(
      (() => {
        const M0 = LinkDescriptionSchema
        const M1 = Schema.Unknown.annotate({ readOnly: true })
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
      })(),
    )
      .check(Schema.isMinLength(1), Schema.isMaxLength(4))
      .annotate({
        description:
          'An array of request-related [HATEOAS links](/api/rest/responses/#hateoas-links) that are either relevant to the issue by providing additional information or offering potential resolutions.',
        readOnly: true,
      }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[\S\s]*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 2147483647, {
        expected: 'a string of at most 2147483647 characters',
      }),
    ).annotate({
      description:
        'The human-readable description for an issue. The description can change over the lifetime of an API, so clients must not depend on this value.',
    }),
  ),
}).annotate({ description: 'The error details. Required for client-side `4XX` errors.' })

export type ErrorDetails = Schema.Schema.Type<typeof ErrorDetailsSchema>

export const ErrorSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.isPattern(/^[\S\s]*$/),
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 2147483647, {
      expected: 'a string of at most 2147483647 characters',
    }),
  ).annotate({ description: 'The human-readable, unique name of the error.' }),
  message: Schema.String.check(
    Schema.isPattern(/^[\S\s]*$/),
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 2147483647, {
      expected: 'a string of at most 2147483647 characters',
    }),
  ).annotate({ description: 'The message that describes the error.' }),
  debug_id: Schema.String.check(
    Schema.isPattern(/^[\S\s]*$/),
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 2147483647, {
      expected: 'a string of at most 2147483647 characters',
    }),
  ).annotate({ description: 'The PayPal internal ID. Used for correlation purposes.' }),
  details: Schema.optionalKey(
    Schema.Array(
      (() => {
        const M0 = ErrorDetailsSchema
        const M1 = Schema.Unknown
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
      })(),
    )
      .check(Schema.isMinLength(0), Schema.isMaxLength(32767))
      .annotate({ description: 'An array of additional details about the error.' }),
  ),
  links: Schema.optionalKey(
    Schema.Array(
      (() => {
        const M0 = LinkDescriptionSchema
        const M1 = Schema.Unknown.annotate({ readOnly: true })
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
      })(),
    )
      .check(Schema.isMinLength(0), Schema.isMaxLength(32767))
      .annotate({
        description:
          'An array of request-related [HATEOAS links](/api/rest/responses/#hateoas-links).',
        readOnly: true,
      }),
  ),
}).annotate({ description: 'The error details.' })

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const ActivityTimestampsSchema = Schema.Struct({
  create_time: Schema.optionalKey(
    (() => {
      const M0 = DateTimeSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The date and time when the transaction occurred, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
        readOnly: true,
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
    })(),
  ),
  update_time: Schema.optionalKey(
    (() => {
      const M0 = DateTimeSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The date and time when the transaction was last updated, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
        readOnly: true,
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
    })(),
  ),
}).annotate({
  description:
    'The date and time stamps that are common to authorized payment, captured payment, and refund transactions.',
})

export type ActivityTimestamps = Schema.Schema.Type<typeof ActivityTimestampsSchema>

export const LiabilityShiftSchema = Schema.Literals(['NO', 'POSSIBLE', 'UNKNOWN']).annotate({
  description: "Liability shift indicator. The outcome of the issuer's authentication.",
})

export type LiabilityShift = Schema.Schema.Type<typeof LiabilityShiftSchema>

export const ThreeDSecureAuthenticationResponseSchema = Schema.Struct({
  authentication_status: Schema.optionalKey(
    (() => {
      const M0 = ParesStatusSchema
      const M1 = Schema.Unknown.annotate({
        description: "The outcome of the issuer's authentication.",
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
    })(),
  ),
  enrollment_status: Schema.optionalKey(
    (() => {
      const M0 = EnrolledSchema
      const M1 = Schema.Unknown.annotate({ description: 'Status of authentication eligibility.' })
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
    })(),
  ),
}).annotate({ description: 'Results of 3D Secure Authentication.' })

export type ThreeDSecureAuthenticationResponse = Schema.Schema.Type<
  typeof ThreeDSecureAuthenticationResponseSchema
>

export const AuthenticationResponseSchema = Schema.Struct({
  liability_shift: Schema.optionalKey(LiabilityShiftSchema),
  three_d_secure: Schema.optionalKey(ThreeDSecureAuthenticationResponseSchema),
}).annotate({ description: 'Results of Authentication such as 3D Secure.' })

export type AuthenticationResponse = Schema.Schema.Type<typeof AuthenticationResponseSchema>

export const VaultResponseSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[\S\s]*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'The PayPal-generated ID for the saved payment source.' }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['VAULTED', 'CREATED', 'APPROVED']).annotate({
      description: 'The vault status.',
    }),
  ),
  customer: Schema.optionalKey(
    (() => {
      const M0 = CustomerSchema
      const M1 = Schema.Unknown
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
    })(),
  ),
  links: Schema.optionalKey(
    Schema.Array(
      (() => {
        const M0 = LinkDescriptionSchema
        const M1 = Schema.Unknown.annotate({
          description:
            'A request-related [HATEOAS link](/docs/api/reference/api-responses/#hateoas-links).',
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
      })(),
    )
      .check(Schema.isMinLength(1), Schema.isMaxLength(10))
      .annotate({ description: 'An array of request-related HATEOAS links.', readOnly: true }),
  ),
}).annotate({ description: 'The details about a saved payment source.' })

export type VaultResponse = Schema.Schema.Type<typeof VaultResponseSchema>

export const CardVaultResponseSchema = (() => {
  const M0 = VaultResponseSchema
  const M1 = Schema.Unknown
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
})()
  .check(
    Schema.makeFilter((input) =>
      Schema.is(Schema.Struct({ customer: Schema.optionalKey(CardCustomerSchema) }))(input),
    ),
  )
  .annotate({ description: 'The details about a saved Card payment source.' })

export type CardVaultResponse = Schema.Schema.Type<typeof CardVaultResponseSchema>

export const CardAttributesResponseSchema = Schema.Struct({
  vault: Schema.optionalKey(CardVaultResponseSchema),
}).annotate({ description: 'Additional attributes associated with the use of this card.' })

export type CardAttributesResponse = Schema.Schema.Type<typeof CardAttributesResponseSchema>

export const CardFromRequestSchema = Schema.Struct({
  expiry: Schema.optionalKey(
    (() => {
      const M0 = DateYearMonthSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The card expiration year and month, in [Internet date format](https://tools.ietf.org/html/rfc3339#section-5.6).',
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
    })(),
  ),
  last_digits: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^.*[0-9]{2,}.*$/),
      Schema.makeFilter((input) => [...input].length >= 2, {
        expected: 'a string of at least 2 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 4, {
        expected: 'a string of at most 4 characters',
      }),
    ).annotate({ description: 'The last digits of the payment card.', readOnly: true }),
  ),
}).annotate({ description: 'Representation of card details as received in the request.' })

export type CardFromRequest = Schema.Schema.Type<typeof CardFromRequestSchema>

export const BinDetailsSchema = Schema.Struct({
  bin: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[0-9]+$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 25, {
        expected: 'a string of at most 25 characters',
      }),
    ).annotate({
      description:
        'The Bank Identification Number (BIN) signifies the number that is being used to identify the granular level details (except the PII information) of the card.',
    }),
  ),
  issuing_bank: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[\S\s]*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({ description: 'The issuer of the card instrument.' }),
  ),
  bin_country_code: Schema.optionalKey(
    (() => {
      const M0 = CountryCode2Schema
      const M1 = Schema.Unknown.annotate({
        description:
          'The [two-character ISO-3166-1 country code](/docs/integration/direct/rest/country-codes/) of the bank.',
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
    })(),
  ),
  products: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isPattern(/^[\S\s]*$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ).annotate({ description: 'This value provides the category of the BIN.' }),
    )
      .check(Schema.isMinLength(1), Schema.isMaxLength(256))
      .annotate({
        description:
          'The type of card product assigned to the BIN by the issuer. These values are defined by the issuer and may change over time. Some examples include: PREPAID_GIFT, CONSUMER, CORPORATE.',
      }),
  ),
}).annotate({ description: 'Bank Identification Number (BIN) details used to fund a payment.' })

export type BinDetails = Schema.Schema.Type<typeof BinDetailsSchema>

export const CardResponseSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[\S\s]*$/),
      Schema.makeFilter((input) => [...input].length >= 2, {
        expected: 'a string of at least 2 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 300, {
        expected: 'a string of at most 300 characters',
      }),
    ).annotate({ description: "The card holder's name as it appears on the card." }),
  ),
  last_digits: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^.*[0-9]{2,}.*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 2147483647, {
        expected: 'a string of at most 2147483647 characters',
      }),
    ).annotate({ description: 'The last digits of the payment card.', readOnly: true }),
  ),
  brand: Schema.optionalKey(
    (() => {
      const M0 = CardBrandSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The card brand or network. Typically used in the response.',
        readOnly: true,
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
    })(),
  ),
  available_networks: Schema.optionalKey(
    Schema.Array(
      (() => {
        const M0 = CardBrandSchema
        const M1 = Schema.Unknown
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
      })(),
    )
      .check(Schema.isMinLength(1), Schema.isMaxLength(256))
      .annotate({
        description: 'Array of brands or networks associated with the card.',
        readOnly: true,
      }),
  ),
  type: Schema.optionalKey(
    (() => {
      const M0 = CardTypeSchema
      const M1 = Schema.Unknown.annotate({ description: 'The payment card type.' })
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
    })(),
  ),
  authentication_result: Schema.optionalKey(AuthenticationResponseSchema),
  attributes: Schema.optionalKey(CardAttributesResponseSchema),
  from_request: Schema.optionalKey(CardFromRequestSchema),
  expiry: Schema.optionalKey(
    (() => {
      const M0 = DateYearMonthSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The card expiration year and month, in [Internet date format](https://tools.ietf.org/html/rfc3339#section-5.6).',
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
    })(),
  ),
  bin_details: Schema.optionalKey(
    (() => {
      const M0 = BinDetailsSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Bank Identification Number (BIN) details used to fund a payment.',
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
    })(),
  ),
  stored_credential: Schema.optionalKey(CardStoredCredentialSchema),
}).annotate({
  description: 'The payment card to use to fund a payment. Card can be a credit or debit card.',
})

export type CardResponse = Schema.Schema.Type<typeof CardResponseSchema>

export const Phone3Schema = Schema.Struct({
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
}).annotate({
  description:
    'The phone number in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en).',
})

export type Phone3 = Schema.Schema.Type<typeof Phone3Schema>

export const PaypalWalletVaultResponseSchema = (() => {
  const M0 = VaultResponseSchema
  const M1 = Schema.Unknown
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
})()
  .check(
    Schema.makeFilter((input) =>
      Schema.is(Schema.Struct({ customer: Schema.optionalKey(PaypalWalletCustomerSchema) }))(input),
    ),
  )
  .annotate({ description: 'The details about a saved PayPal Wallet payment source.' })

export type PaypalWalletVaultResponse = Schema.Schema.Type<typeof PaypalWalletVaultResponseSchema>

export const CobrandedCardSchema = Schema.Struct({
  labels: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isPattern(/^[\S\s]*$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ).annotate({ description: 'Label for the cobranded card.' }),
    )
      .check(Schema.isMinLength(1), Schema.isMaxLength(25))
      .annotate({ description: 'Array of labels for the cobranded card.' }),
  ),
  payee: Schema.optionalKey(
    (() => {
      const M0 = PayeeBaseSchema
      const M1 = Schema.Unknown.annotate({ description: 'Merchant associated with the purchase.' })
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
    })(),
  ),
  amount: Schema.optionalKey(
    (() => {
      const M0 = MoneySchema
      const M1 = Schema.Unknown.annotate({
        description: 'Amount that was charged to the cobranded card.',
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
    })(),
  ),
}).annotate({ description: 'Details about the merchant cobranded card used for order purchase.' })

export type CobrandedCard = Schema.Schema.Type<typeof CobrandedCardSchema>

export const PaypalWalletAttributesResponseSchema = Schema.Struct({
  vault: Schema.optionalKey(PaypalWalletVaultResponseSchema),
  cobranded_cards: Schema.optionalKey(
    Schema.Array(
      (() => {
        const M0 = CobrandedCardSchema
        const M1 = Schema.Unknown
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
      })(),
    )
      .check(Schema.isMinLength(0), Schema.isMaxLength(25))
      .annotate({
        description:
          'An array of merchant cobranded cards used by buyer to complete an order. This array will be present if a merchant has onboarded their cobranded card with PayPal and provided corresponding label(s).',
      }),
  ),
}).annotate({ description: 'Additional attributes associated with the use of a PayPal Wallet.' })

export type PaypalWalletAttributesResponse = Schema.Schema.Type<
  typeof PaypalWalletAttributesResponseSchema
>

export const PaypalWalletResponseSchema = Schema.Struct({
  email_address: Schema.optionalKey(
    (() => {
      const M0 = EmailSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The email address of the PayPal account holder.',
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
    })(),
  ),
  account_id: Schema.optionalKey(
    (() => {
      const M0 = AccountId2Schema
      const M1 = Schema.Unknown.annotate({
        description: 'The PayPal-assigned ID for the PayPal account holder.',
        readOnly: true,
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
    })(),
  ),
  account_status: Schema.optionalKey(
    Schema.Literals(['VERIFIED', 'UNVERIFIED']).annotate({
      description:
        'The account status indicates whether the buyer has verified the financial details associated with their PayPal account.',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    (() => {
      const M0 = NameSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The name of the PayPal account holder. Supports only the `given_name` and `surname` properties.',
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
    })(),
  ),
  phone_type: Schema.optionalKey(PhoneTypeSchema),
  phone_number: Schema.optionalKey(
    (() => {
      const M0 = Phone3Schema
      const M1 = Schema.Unknown.annotate({
        description:
          'The phone number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). Available only when you enable the **Contact Telephone Number** option in the <a href="https://www.paypal.com/cgi-bin/customerprofileweb?cmd=_profile-website-payments">**Profile & Settings**</a> for the merchant\'s PayPal account. Supports only the `national_number` property.',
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
    })(),
  ),
  birth_date: Schema.optionalKey(
    (() => {
      const M0 = DateNoTimeSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The birth date of the PayPal account holder in `YYYY-MM-DD` format.',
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
    })(),
  ),
  business_name: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^.*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 300, {
        expected: 'a string of at most 300 characters',
      }),
    ).annotate({
      description:
        'The business name of the PayPal account holder (populated for business accounts only)',
    }),
  ),
  tax_info: Schema.optionalKey(
    (() => {
      const M0 = TaxInfoSchema
      const M1 = Schema.Unknown.annotate({
        description:
          "The tax information of the PayPal account holder. Required only for Brazilian PayPal account holder's. Both `tax_id` and `tax_id_type` are required.",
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
    })(),
  ),
  address: Schema.optionalKey(
    (() => {
      const M0 = AddressPortableSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The address of the PayPal account holder. Supports only the `address_line_1`, `address_line_2`, `admin_area_1`, `admin_area_2`, `postal_code`, and `country_code` properties. Also referred to as the billing address of the customer.',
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
    })(),
  ),
  attributes: Schema.optionalKey(PaypalWalletAttributesResponseSchema),
  stored_credential: Schema.optionalKey(PaypalWalletStoredCredentialSchema),
  experience_status: Schema.optionalKey(
    Schema.Literals(['NOT_STARTED', 'IN_PROGRESS', 'CANCELED', 'APPROVED']).annotate({
      description:
        "This field indicates the status of PayPal's Checkout experience throughout the order lifecycle. The values reflect the current stage of the checkout process.",
      readOnly: true,
    }),
  ),
}).annotate({ description: 'The PayPal Wallet response.' })

export type PaypalWalletResponse = Schema.Schema.Type<typeof PaypalWalletResponseSchema>

export const ApplePayCardResponseSchema = (() => {
  const M0 = CardResponseSchema
  const M1 = Schema.Unknown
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
})()
  .check(
    Schema.makeFilter((input) =>
      Schema.is(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[\S\s]*$/),
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 300, {
                expected: 'a string of at most 300 characters',
              }),
            ).annotate({ description: "The card holder's name as it appears on the card." }),
          ),
          billing_address: Schema.optionalKey(
            (() => {
              const M0 = AddressPortableSchema
              const M1 = Schema.Unknown.annotate({
                description:
                  'The billing address for this card. Supports only the `address_line_1`, `address_line_2`, `admin_area_1`, `admin_area_2`, `postal_code`, and `country_code` properties.',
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
                          (value) =>
                            typeof value === 'object' && value !== null && !Array.isArray(value),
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
            })(),
          ),
          country_code: Schema.optionalKey(
            (() => {
              const M0 = CountryCode2Schema
              const M1 = Schema.Unknown.annotate({
                description: 'The country where the card is issued.',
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
                          (value) =>
                            typeof value === 'object' && value !== null && !Array.isArray(value),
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
            })(),
          ),
        }),
      )(input),
    ),
  )
  .annotate({ description: 'The Card from Apple Pay Wallet used to fund the payment.' })

export type ApplePayCardResponse = Schema.Schema.Type<typeof ApplePayCardResponseSchema>

export const IbanLastCharsSchema = Schema.String.check(
  Schema.isPattern(/^.*[a-zA-Z0-9]{4}.*$/),
  Schema.makeFilter((input) => [...input].length >= 4, {
    expected: 'a string of at least 4 characters',
  }),
  Schema.makeFilter((input) => [...input].length <= 34, {
    expected: 'a string of at most 34 characters',
  }),
).annotate({ description: 'The last characters of the IBAN used to pay.' })

export type IbanLastChars = Schema.Schema.Type<typeof IbanLastCharsSchema>

export const BancontactSchema = Schema.Struct({
  name: Schema.optionalKey(
    (() => {
      const M0 = FullNameSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The name of the account holder associated with this payment method.',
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
    })(),
  ),
  country_code: Schema.optionalKey(
    (() => {
      const M0 = CountryCode2Schema
      const M1 = Schema.Unknown.annotate({
        description: 'The two-character ISO 3166-1 country code.',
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
    })(),
  ),
  bic: Schema.optionalKey(
    (() => {
      const M0 = BicSchema
      const M1 = Schema.Unknown.annotate({ description: 'The bank identification code (BIC).' })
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
    })(),
  ),
  iban_last_chars: Schema.optionalKey(IbanLastCharsSchema),
  card_last_digits: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[0-9]{4}$/),
      Schema.makeFilter((input) => [...input].length === 4, {
        expected: 'a string of 4 characters',
      }),
    ).annotate({ description: 'The last digits of the card used to fund the Bancontact payment.' }),
  ),
}).annotate({ description: 'Information used to pay Bancontact.' })

export type Bancontact = Schema.Schema.Type<typeof BancontactSchema>

export const BlikOneClickResponseSchema = Schema.Struct({
  consumer_reference: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[ -~]{3,64}$/),
      Schema.makeFilter((input) => [...input].length >= 3, {
        expected: 'a string of at least 3 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({
      description:
        'The merchant generated, unique reference serving as a primary identifier for accounts connected between Blik and a merchant.',
    }),
  ),
}).annotate({ description: 'Information used to pay using BLIK one-click flow.' })

export type BlikOneClickResponse = Schema.Schema.Type<typeof BlikOneClickResponseSchema>

export const BlikSchema = Schema.Struct({
  name: Schema.optionalKey(
    (() => {
      const M0 = FullNameSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The name of the account holder associated with this payment method.',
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
    })(),
  ),
  country_code: Schema.optionalKey(
    (() => {
      const M0 = CountryCode2Schema
      const M1 = Schema.Unknown.annotate({
        description: 'The two-character ISO 3166-1 country code.',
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
    })(),
  ),
  email: Schema.optionalKey(
    (() => {
      const M0 = EmailAddressSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The email address of the account holder associated with this payment method.',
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
    })(),
  ),
  one_click: Schema.optionalKey(
    (() => {
      const M0 = BlikOneClickResponseSchema
      const M1 = Schema.Unknown.annotate({ description: 'The one-click integration flow object.' })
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
    })(),
  ),
}).annotate({ description: 'Information used to pay using BLIK.' })

export type Blik = Schema.Schema.Type<typeof BlikSchema>

export const EpsSchema = Schema.Struct({
  name: Schema.optionalKey(
    (() => {
      const M0 = FullNameSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The name of the account holder associated with this payment method.',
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
    })(),
  ),
  country_code: Schema.optionalKey(
    (() => {
      const M0 = CountryCode2Schema
      const M1 = Schema.Unknown.annotate({
        description: 'The two-character ISO 3166-1 country code.',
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
    })(),
  ),
  bic: Schema.optionalKey(
    (() => {
      const M0 = BicSchema
      const M1 = Schema.Unknown.annotate({ description: 'The bank identification code (BIC).' })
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
    })(),
  ),
}).annotate({ description: 'Information used to pay using eps.' })

export type Eps = Schema.Schema.Type<typeof EpsSchema>

export const GiropaySchema = Schema.Struct({
  name: Schema.optionalKey(
    (() => {
      const M0 = FullNameSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The name of the account holder associated with this payment method.',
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
    })(),
  ),
  country_code: Schema.optionalKey(
    (() => {
      const M0 = CountryCode2Schema
      const M1 = Schema.Unknown.annotate({
        description: 'The two-character ISO 3166-1 country code.',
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
    })(),
  ),
  bic: Schema.optionalKey(
    (() => {
      const M0 = BicSchema
      const M1 = Schema.Unknown.annotate({ description: 'The bank identification code (BIC).' })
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
    })(),
  ),
}).annotate({ description: 'Information needed to pay using giropay.' })

export type Giropay = Schema.Schema.Type<typeof GiropaySchema>

export const IdealSchema = Schema.Struct({
  name: Schema.optionalKey(
    (() => {
      const M0 = FullNameSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The name of the account holder associated with this payment method.',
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
    })(),
  ),
  country_code: Schema.optionalKey(
    (() => {
      const M0 = CountryCode2Schema
      const M1 = Schema.Unknown.annotate({
        description: 'The two-character ISO 3166-1 country code.',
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
    })(),
  ),
  bic: Schema.optionalKey(
    (() => {
      const M0 = BicSchema
      const M1 = Schema.Unknown.annotate({ description: 'The bank identification code (BIC).' })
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
    })(),
  ),
  iban_last_chars: Schema.optionalKey(IbanLastCharsSchema),
}).annotate({ description: 'Information used to pay using iDEAL.' })

export type Ideal = Schema.Schema.Type<typeof IdealSchema>

export const MybankSchema = Schema.Struct({
  name: Schema.optionalKey(
    (() => {
      const M0 = FullNameSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The name of the account holder associated with this payment method.',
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
    })(),
  ),
  country_code: Schema.optionalKey(
    (() => {
      const M0 = CountryCode2Schema
      const M1 = Schema.Unknown.annotate({
        description: 'The two-character ISO 3166-1 country code.',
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
    })(),
  ),
  bic: Schema.optionalKey(
    (() => {
      const M0 = BicSchema
      const M1 = Schema.Unknown.annotate({ description: 'The bank identification code (BIC).' })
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
    })(),
  ),
  iban_last_chars: Schema.optionalKey(IbanLastCharsSchema),
}).annotate({ description: 'Information used to pay using MyBank.' })

export type Mybank = Schema.Schema.Type<typeof MybankSchema>

export const P24Schema = Schema.Struct({
  name: Schema.optionalKey(
    (() => {
      const M0 = FullNameSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The name of the account holder associated with this payment method.',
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
    })(),
  ),
  email: Schema.optionalKey(
    (() => {
      const M0 = EmailAddressSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The email address of the account holder associated with this payment method.',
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
    })(),
  ),
  country_code: Schema.optionalKey(
    (() => {
      const M0 = CountryCode2Schema
      const M1 = Schema.Unknown.annotate({
        description: 'The two-character ISO 3166-1 country code.',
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
    })(),
  ),
  payment_descriptor: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[\S\s]*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2000, {
        expected: 'a string of at most 2000 characters',
      }),
    ).annotate({ description: 'P24 generated payment description.' }),
  ),
  method_id: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[\S\s]*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 300, {
        expected: 'a string of at most 300 characters',
      }),
    ).annotate({
      description: 'Numeric identifier of the payment scheme or bank used for the payment.',
    }),
  ),
  method_description: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[\S\s]*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2000, {
        expected: 'a string of at most 2000 characters',
      }),
    ).annotate({
      description: 'Friendly name of the payment scheme or bank used for the payment.',
    }),
  ),
}).annotate({ description: 'Information used to pay using P24(Przelewy24).' })

export type P24 = Schema.Schema.Type<typeof P24Schema>

export const SofortSchema = Schema.Struct({
  name: Schema.optionalKey(
    (() => {
      const M0 = FullNameSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The name of the account holder associated with this payment method.',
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
    })(),
  ),
  country_code: Schema.optionalKey(
    (() => {
      const M0 = CountryCode2Schema
      const M1 = Schema.Unknown.annotate({
        description: 'The two-character ISO 3166-1 country code.',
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
    })(),
  ),
  bic: Schema.optionalKey(
    (() => {
      const M0 = BicSchema
      const M1 = Schema.Unknown.annotate({ description: 'The bank identification code (BIC).' })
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
    })(),
  ),
  iban_last_chars: Schema.optionalKey(IbanLastCharsSchema),
}).annotate({ description: 'Information used to pay using Sofort.' })

export type Sofort = Schema.Schema.Type<typeof SofortSchema>

export const TrustlySchema = Schema.Struct({
  name: Schema.optionalKey(
    (() => {
      const M0 = FullNameSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The name of the account holder associated with this payment method.',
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
    })(),
  ),
  country_code: Schema.optionalKey(
    (() => {
      const M0 = CountryCode2Schema
      const M1 = Schema.Unknown.annotate({
        description: 'The two-character ISO 3166-1 country code.',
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
    })(),
  ),
  email: Schema.optionalKey(
    (() => {
      const M0 = EmailAddressSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The email address of the account holder associated with this payment method.',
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
    })(),
  ),
  bic: Schema.optionalKey(
    (() => {
      const M0 = BicSchema
      const M1 = Schema.Unknown.annotate({ description: 'The bank identification code (BIC).' })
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
    })(),
  ),
  iban_last_chars: Schema.optionalKey(IbanLastCharsSchema),
}).annotate({ description: 'Information needed to pay using Trustly.' })

export type Trustly = Schema.Schema.Type<typeof TrustlySchema>

export const ApplePayAttributesResponseSchema = Schema.Struct({
  vault: Schema.optionalKey(VaultResponseSchema),
}).annotate({ description: 'Additional attributes associated with the use of Apple Pay.' })

export type ApplePayAttributesResponse = Schema.Schema.Type<typeof ApplePayAttributesResponseSchema>

export const ApplePaySchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^.*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 250, {
        expected: 'a string of at most 250 characters',
      }),
    ).annotate({
      description:
        'ApplePay transaction identifier, this will be the unique identifier for this transaction provided by Apple. The pattern is defined by an external party and supports Unicode.',
    }),
  ),
  token: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^.*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 10000, {
        expected: 'a string of at most 10000 characters',
      }),
    ).annotate({
      description:
        'Encrypted ApplePay token, containing card information. This token would be base64encoded. The pattern is defined by an external party and supports Unicode.',
    }),
  ),
  name: Schema.optionalKey(
    (() => {
      const M0 = FullNameSchema
      const M1 = Schema.Unknown.annotate({ description: 'Name on the wallet.' })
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
    })(),
  ),
  email_address: Schema.optionalKey(
    (() => {
      const M0 = EmailAddressSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The email address of the account holder associated with this payment method.',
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
    })(),
  ),
  phone_number: Schema.optionalKey(
    (() => {
      const M0 = PhoneSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The phone number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). Supports only the `national_number` property.',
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
    })(),
  ),
  card: Schema.optionalKey(
    (() => {
      const M0 = ApplePayCardResponseSchema
      const M1 = Schema.Unknown.annotate({ description: 'The payment card information.' })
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
    })(),
  ),
  attributes: Schema.optionalKey(
    (() => {
      const M0 = ApplePayAttributesResponseSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Additional attributes associated with apple pay.',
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
    })(),
  ),
  stored_credential: Schema.optionalKey(CardStoredCredentialSchema),
}).annotate({ description: 'Information needed to pay using ApplePay.' })

export type ApplePay = Schema.Schema.Type<typeof ApplePaySchema>

export const GooglePayCardResponseSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^.{1,300}$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 300, {
        expected: 'a string of at most 300 characters',
      }),
    ).annotate({ description: "The card holder's name as it appears on the card." }),
  ),
  last_digits: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[0-9]{2,4}$/),
      Schema.makeFilter((input) => [...input].length >= 2, {
        expected: 'a string of at least 2 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 4, {
        expected: 'a string of at most 4 characters',
      }),
    ).annotate({ description: 'The last digits of the payment card.', readOnly: true }),
  ),
  type: Schema.optionalKey(
    (() => {
      const M0 = CardTypeSchema
      const M1 = Schema.Unknown.annotate({ description: 'The payment card type.' })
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
    })(),
  ),
  brand: Schema.optionalKey(
    (() => {
      const M0 = CardBrandSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The card brand or network. Typically used in the response.',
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
    })(),
  ),
  billing_address: Schema.optionalKey(
    (() => {
      const M0 = AddressPortableSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The billing address for this card. Supports only the `address_line_1`, `address_line_2`, `admin_area_1`, `admin_area_2`, `postal_code`, and `country_code` properties.',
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
    })(),
  ),
  authentication_result: Schema.optionalKey(AuthenticationResponseSchema),
}).annotate({
  description:
    'The payment card to use to fund a Google Pay payment response. Can be a credit or debit card.',
})

export type GooglePayCardResponse = Schema.Schema.Type<typeof GooglePayCardResponseSchema>

export const GooglePaySchema = Schema.Struct({
  name: Schema.optionalKey(
    (() => {
      const M0 = FullNameSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Name on the account holder associated with Google Pay.',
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
    })(),
  ),
  email_address: Schema.optionalKey(
    (() => {
      const M0 = EmailAddressSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The email address of the account holder associated with Google Pay.',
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
    })(),
  ),
  phone_number: Schema.optionalKey(
    (() => {
      const M0 = PhoneWithNationalRequiredAndCountryCodeSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The phone number of account holder, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). Supports only the `national_number` property.',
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
    })(),
  ),
  card: Schema.optionalKey(
    (() => {
      const M0 = GooglePayCardResponseSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The Card from Google Pay Wallet used to fund the payment.',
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
    })(),
  ),
}).annotate({ description: 'Google Pay Wallet payment data.' })

export type GooglePay = Schema.Schema.Type<typeof GooglePaySchema>

export const VenmoVaultResponseSchema = (() => {
  const M0 = VaultResponseSchema
  const M1 = Schema.Unknown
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
})()
  .check(
    Schema.makeFilter((input) =>
      Schema.is(Schema.Struct({ customer: Schema.optionalKey(VenmoWalletCustomerSchema) }))(input),
    ),
  )
  .annotate({ description: 'The details about a saved venmo payment source.' })

export type VenmoVaultResponse = Schema.Schema.Type<typeof VenmoVaultResponseSchema>

export const VenmoWalletAttributesResponseSchema = Schema.Struct({
  vault: Schema.optionalKey(VenmoVaultResponseSchema),
}).annotate({ description: 'Additional attributes associated with the use of a Venmo Wallet.' })

export type VenmoWalletAttributesResponse = Schema.Schema.Type<
  typeof VenmoWalletAttributesResponseSchema
>

export const VenmoWalletResponseSchema = Schema.Struct({
  email_address: Schema.optionalKey(
    (() => {
      const M0 = EmailSchema
      const M1 = Schema.Unknown.annotate({ description: 'The email address of the payer.' })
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
    })(),
  ),
  account_id: Schema.optionalKey(
    (() => {
      const M0 = AccountId2Schema
      const M1 = Schema.Unknown.annotate({
        description: "This is an immutable system-generated id for a user's Venmo account.",
        readOnly: true,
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
    })(),
  ),
  user_name: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[-a-zA-Z0-9_]*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ).annotate({
      description: 'The Venmo user name chosen by the user, also know as a Venmo handle.',
    }),
  ),
  name: Schema.optionalKey(
    (() => {
      const M0 = NameSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The name associated with the Venmo account. Supports only the `given_name` and `surname` properties.',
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
    })(),
  ),
  phone_number: Schema.optionalKey(
    (() => {
      const M0 = Phone3Schema
      const M1 = Schema.Unknown.annotate({
        description:
          'The phone number associated with the Venmo account, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en). Supports only the `national_number` property.',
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
    })(),
  ),
  address: Schema.optionalKey(
    (() => {
      const M0 = AddressPortableSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The address of the payer. Supports only the `address_line_1`, `address_line_2`, `admin_area_1`, `admin_area_2`, `postal_code`, and `country_code` properties. Also referred to as the billing address of the customer.',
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
    })(),
  ),
  return_flow: Schema.Literals(['AUTO', 'MANUAL'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('AUTO')))
    .annotate({
      description:
        'Merchant preference on how the buyer can navigate back to merchant website post approving the transaction on the Venmo App.',
      readOnly: true,
    }),
  attributes: Schema.optionalKey(VenmoWalletAttributesResponseSchema),
}).annotate({ description: 'Venmo wallet response.' })

export type VenmoWalletResponse = Schema.Schema.Type<typeof VenmoWalletResponseSchema>

export const CryptoSchema = Schema.Struct({
  country_code: Schema.optionalKey(
    (() => {
      const M0 = CountryCodeSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The two-character ISO 3166-1 purchase country code.',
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
    })(),
  ),
  name: Schema.optionalKey(
    (() => {
      const M0 = CryptoAccountHolderNameSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The name of the account holder associated with Crypto wallet.',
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
    })(),
  ),
  experience_context: Schema.optionalKey(
    (() => {
      const M0 = ExperienceContextBaseSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Customizes the payer experience during the approval process for the payment.',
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
    })(),
  ),
}).annotate({ description: 'Pay With Crypto details response object.' })

export type Crypto = Schema.Schema.Type<typeof CryptoSchema>

export const PaymentSourceResponseSchema = Schema.Struct({
  card: Schema.optionalKey(CardResponseSchema),
  paypal: Schema.optionalKey(PaypalWalletResponseSchema),
  bancontact: Schema.optionalKey(BancontactSchema),
  blik: Schema.optionalKey(BlikSchema),
  eps: Schema.optionalKey(EpsSchema),
  giropay: Schema.optionalKey(GiropaySchema),
  ideal: Schema.optionalKey(IdealSchema),
  mybank: Schema.optionalKey(MybankSchema),
  p24: Schema.optionalKey(P24Schema),
  sofort: Schema.optionalKey(SofortSchema),
  trustly: Schema.optionalKey(TrustlySchema),
  apple_pay: Schema.optionalKey(ApplePaySchema),
  google_pay: Schema.optionalKey(GooglePaySchema),
  venmo: Schema.optionalKey(VenmoWalletResponseSchema),
  crypto: Schema.optionalKey(CryptoSchema),
}).annotate({ description: 'The payment source used to fund the payment.' })

export type PaymentSourceResponse = Schema.Schema.Type<typeof PaymentSourceResponseSchema>

export const ItemSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.isPattern(/^[\S\s]*$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 127, {
      expected: 'a string of at most 127 characters',
    }),
  ).annotate({ description: 'The item name or title.' }),
  unit_amount: (() => {
    const M0 = MoneySchema
    const M1 = Schema.Unknown.annotate({
      description:
        'The item price or rate per unit. If you specify <code>unit_amount</code>, <code>purchase_units[].amount.breakdown.item_total</code> is required. Must equal <code>unit_amount * quantity</code> for all items. <code>unit_amount.value</code> can not be a negative number.',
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
  })(),
  tax: Schema.optionalKey(
    (() => {
      const M0 = MoneySchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The item tax for each unit. If <code>tax</code> is specified, <code>purchase_units[].amount.breakdown.tax_total</code> is required. Must equal <code>tax * quantity</code> for all items. <code>tax.value</code> can not be a negative number.',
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
    })(),
  ),
  quantity: Schema.String.check(
    Schema.isPattern(/^[1-9][0-9]{0,9}$/),
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 10, {
      expected: 'a string of at most 10 characters',
    }),
  ).annotate({ description: 'The item quantity. Must be a whole number.' }),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[\S\s]*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 2048, {
        expected: 'a string of at most 2048 characters',
      }),
    ).annotate({ description: 'The detailed item description.' }),
  ),
  sku: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[\S\s]*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 127, {
        expected: 'a string of at most 127 characters',
      }),
    ).annotate({ description: 'The stock keeping unit (SKU) for the item.' }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2048, {
        expected: 'a string of at most 2048 characters',
      }),
    ).annotate({
      description:
        'The URL to the item being purchased. Visible to buyer and used in buyer experiences.',
    }),
  ),
  category: Schema.optionalKey(
    Schema.Literals(['DIGITAL_GOODS', 'PHYSICAL_GOODS', 'DONATION']).annotate({
      description: 'The item category type.',
    }),
  ),
  image_url: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2048, {
        expected: 'a string of at most 2048 characters',
      }),
    ).annotate({
      description:
        "The URL of the item's image. File type and size restrictions apply. An image that violates these restrictions will not be honored.",
    }),
  ),
  upc: Schema.optionalKey(
    (() => {
      const M0 = UniversalProductCodeSchema
      const M1 = Schema.Unknown.annotate({ description: 'The Universal Product Code of the item.' })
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
    })(),
  ),
  billing_plan: Schema.optionalKey(OrderBillingPlanSchema),
}).annotate({ description: 'The details for the items to be purchased.' })

export type Item = Schema.Schema.Type<typeof ItemSchema>

export const TrackerStatusSchema = Schema.Literals(['CANCELLED', 'SHIPPED']).annotate({
  description: 'The status of the item shipment.',
})

export type TrackerStatus = Schema.Schema.Type<typeof TrackerStatusSchema>

export const TrackerItemSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[\S\s]*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 127, {
        expected: 'a string of at most 127 characters',
      }),
    ).annotate({ description: 'The item name or title.' }),
  ),
  quantity: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[1-9][0-9]{0,9}$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 10, {
        expected: 'a string of at most 10 characters',
      }),
    ).annotate({ description: 'The item quantity. Must be a whole number.' }),
  ),
  sku: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[\S\s]*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 127, {
        expected: 'a string of at most 127 characters',
      }),
    ).annotate({
      description:
        'The stock keeping unit (SKU) for the item. This can contain unicode characters.',
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2048, {
        expected: 'a string of at most 2048 characters',
      }),
    ).annotate({
      description:
        'The URL to the item being purchased. Visible to buyer and used in buyer experiences.',
    }),
  ),
  image_url: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2048, {
        expected: 'a string of at most 2048 characters',
      }),
    ).annotate({
      description:
        "The URL of the item's image. File type and size restrictions apply. An image that violates these restrictions will not be honored.",
    }),
  ),
  upc: Schema.optionalKey(
    (() => {
      const M0 = UniversalProductCodeSchema
      const M1 = Schema.Unknown.annotate({ description: 'The Universal Product Code of the item.' })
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
    })(),
  ),
}).annotate({ description: 'The details of the items in the shipment.' })

export type TrackerItem = Schema.Schema.Type<typeof TrackerItemSchema>

export const LinkSchema2Schema = Schema.Struct({
  additionalItems: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'Any additional items.' }),
  ),
  dependencies: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'Any Dependencies.' }),
  ),
  items: Schema.optionalKey(Schema.Struct({}).annotate({ description: 'An item.' })),
  definitions: Schema.optionalKey(Schema.Struct({}).annotate({ description: 'Definitions.' })),
  patternProperties: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'The pattern properties.' }),
  ),
  properties: Schema.optionalKey(Schema.Struct({}).annotate({ description: 'Properties.' })),
  allOf: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({}).annotate({
        description: 'A sub-schema against which the data must validate.',
      }),
    )
      .check(Schema.isMinLength(0), Schema.isMaxLength(32767))
      .annotate({
        description: 'An array of sub-schemas. The data must validate against all sub-schemas.',
      }),
  ),
  anyOf: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({}).annotate({
        description: 'A sub-schema against which the data must validate.',
      }),
    )
      .check(Schema.isMinLength(0), Schema.isMaxLength(32767))
      .annotate({
        description:
          'An array of sub-schemas. The data must validate against one or more sub-schemas.',
      }),
  ),
  oneOf: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({}).annotate({
        description: 'A sub-schema against which the data must validate.',
      }),
    )
      .check(Schema.isMinLength(0), Schema.isMaxLength(32767))
      .annotate({
        description: 'An array of sub-schemas. The data must validate against one sub-schema.',
      }),
  ),
  not: Schema.optionalKey(Schema.Struct({}).annotate({ description: 'Not.' })),
  links: Schema.optionalKey(
    Schema.Array(Schema.Struct({}).annotate({ description: 'A link.', readOnly: true }))
      .check(Schema.isMinLength(0), Schema.isMaxLength(32767))
      .annotate({ description: 'An array of links.', readOnly: true }),
  ),
  fragmentResolution: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[\S\s]*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 2147483647, {
        expected: 'a string of at most 2147483647 characters',
      }),
    ).annotate({ description: 'The fragment resolution.' }),
  ),
  media: Schema.optionalKey(
    Schema.Struct({
      type: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^[\S\s]*$/),
          Schema.makeFilter((input) => [...input].length >= 0, {
            expected: 'a string of at least 0 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 2147483647, {
            expected: 'a string of at most 2147483647 characters',
          }),
        ).annotate({
          description:
            'The media type. See [Multipurpose Internet Mail Extensions (MIME) Part Two: Media Types](https://tools.ietf.org/html/rfc2046).',
        }),
      ),
      binaryEncoding: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^[\S\s]*$/),
          Schema.makeFilter((input) => [...input].length >= 0, {
            expected: 'a string of at least 0 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 2147483647, {
            expected: 'a string of at most 2147483647 characters',
          }),
        ).annotate({
          description:
            'The content-encoding scheme. See [Multipurpose Internet Mail Extensions (MIME) Part One: Format of Internet Message Bodies](https://tools.ietf.org/html/rfc2045).',
        }),
      ),
    }).annotate({ description: 'The media type and context-encoding scheme.' }),
  ),
  pathStart: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 2147483647, {
        expected: 'a string of at most 2147483647 characters',
      }),
    ).annotate({
      description: "To apply this schema to the instances' URIs, start the URIs with this value.",
    }),
  ),
}).annotate({ description: 'The request data or link target.' })

export type LinkSchema2 = Schema.Schema.Type<typeof LinkSchema2Schema>

export const LinkDescription2Schema = Schema.Struct({
  href: Schema.String.check(
    Schema.isPattern(/^[\S\s]*$/),
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 2147483647, {
      expected: 'a string of at most 2147483647 characters',
    }),
  ).annotate({
    description:
      'The complete target URL. To make the related call, combine the method with this [URI Template-formatted](https://tools.ietf.org/html/rfc6570) link. For pre-processing, include the `$`, `(`, and `)` characters. The `href` is the key HATEOAS component that links a completed call with a subsequent call.',
  }),
  rel: Schema.String.check(
    Schema.isPattern(/^[\S\s]*$/),
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 2147483647, {
      expected: 'a string of at most 2147483647 characters',
    }),
  ).annotate({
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
  title: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[\S\s]*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 2147483647, {
        expected: 'a string of at most 2147483647 characters',
      }),
    ).annotate({ description: 'The link title.' }),
  ),
  mediaType: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[\S\s]*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 2147483647, {
        expected: 'a string of at most 2147483647 characters',
      }),
    ).annotate({
      description:
        'The media type, as defined by [RFC 2046](https://www.ietf.org/rfc/rfc2046.txt). Describes the link target.',
    }),
  ),
  encType: Schema.String.check(
    Schema.isPattern(/^[\S\s]*$/),
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 2147483647, {
      expected: 'a string of at most 2147483647 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('application/json')))
    .annotate({ description: 'The media type in which to submit the request data.' }),
  schema: Schema.optionalKey(
    (() => {
      const M0 = LinkSchema2Schema
      const M1 = Schema.Unknown.annotate({
        description: 'The schema that describes the request data.',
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
    })(),
  ),
  targetSchema: Schema.optionalKey(
    (() => {
      const M0 = LinkSchema2Schema
      const M1 = Schema.Unknown.annotate({
        description: 'The schema that describes the link target.',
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
    })(),
  ),
}).annotate({
  description:
    'The request-related [HATEOAS link](/api/rest/responses/#hateoas-links) information.',
})

export type LinkDescription2 = Schema.Schema.Type<typeof LinkDescription2Schema>

export const TrackerSchema = (() => {
  const M0 = Schema.Struct({
    id: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(/^[\S\s]*$/),
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 2147483647, {
          expected: 'a string of at most 2147483647 characters',
        }),
      ).annotate({ description: 'The tracker id.', readOnly: true }),
    ),
    status: Schema.optionalKey(TrackerStatusSchema),
    items: Schema.optionalKey(
      Schema.Array(
        (() => {
          const M0 = TrackerItemSchema
          const M1 = Schema.Unknown.annotate({ description: 'Items in a shipment.' })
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
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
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
        })(),
      )
        .check(Schema.isMinLength(0), Schema.isMaxLength(32767))
        .annotate({ description: 'An array of details of items in the shipment.' }),
    ),
    links: Schema.optionalKey(
      Schema.Array(
        (() => {
          const M0 = LinkDescription2Schema
          const M1 = Schema.Unknown.annotate({
            description: 'A request-related [HATEOAS link](/api/rest/responses/#hateoas-links).',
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
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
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
        })(),
      )
        .check(Schema.isMinLength(0), Schema.isMaxLength(32767))
        .annotate({ description: 'An array of request-related HATEOAS links.', readOnly: true }),
    ),
  })
  const M1 = ActivityTimestampsSchema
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
})().annotate({ description: 'The tracking response on creation of tracker.' })

export type Tracker = Schema.Schema.Type<typeof TrackerSchema>

export const ShippingWithTrackingDetailsSchema = (() => {
  const M0 = ShippingDetailSchema
  const M1 = Schema.Struct({
    phone_number: Schema.optionalKey(
      (() => {
        const M0 = PhoneWithNationalRequiredAndCountryCodeSchema
        const M1 = Schema.Unknown.annotate({
          description:
            'The phone number of the recipient of the shipped items, which may belong to either the payer, or an alternate contact, for delivery.',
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
      })(),
    ),
    trackers: Schema.optionalKey(
      Schema.Array(TrackerSchema)
        .check(Schema.isMinLength(0), Schema.isMaxLength(32767))
        .annotate({ description: 'An array of trackers for a transaction.' }),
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
})().annotate({ description: 'The order shipping details.' })

export type ShippingWithTrackingDetails = Schema.Schema.Type<
  typeof ShippingWithTrackingDetailsSchema
>

export const AuthorizationStatusDetailsSchema = Schema.Struct({
  reason: Schema.optionalKey(
    Schema.Literals(['PENDING_REVIEW', 'DECLINED_BY_RISK_FRAUD_FILTERS']).annotate({
      description: 'The reason why the authorized status is `PENDING`.',
    }),
  ),
}).annotate({ description: 'The details of the authorized payment status.' })

export type AuthorizationStatusDetails = Schema.Schema.Type<typeof AuthorizationStatusDetailsSchema>

export const AuthorizationStatusSchema = Schema.Struct({
  status: Schema.optionalKey(
    Schema.Literals([
      'CREATED',
      'CAPTURED',
      'DENIED',
      'PARTIALLY_CAPTURED',
      'VOIDED',
      'PENDING',
    ]).annotate({ description: 'The status for the authorized payment.', readOnly: true }),
  ),
  status_details: Schema.optionalKey(
    (() => {
      const M0 = AuthorizationStatusDetailsSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The details of the authorized order pending status.',
        readOnly: true,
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
    })(),
  ),
}).annotate({ description: 'The status fields and status details for an authorized payment.' })

export type AuthorizationStatus = Schema.Schema.Type<typeof AuthorizationStatusSchema>

export const SellerProtectionSchema = Schema.Struct({
  status: Schema.optionalKey(
    Schema.Literals(['ELIGIBLE', 'PARTIALLY_ELIGIBLE', 'NOT_ELIGIBLE']).annotate({
      description:
        'Indicates whether the transaction is eligible for seller protection. For information, see [PayPal Seller Protection for Merchants](https://www.paypal.com/us/webapps/mpp/security/seller-protection).',
      readOnly: true,
    }),
  ),
  dispute_categories: Schema.optionalKey(
    Schema.Array(
      Schema.Literals(['ITEM_NOT_RECEIVED', 'UNAUTHORIZED_TRANSACTION']).annotate({
        description: 'The condition that is covered for the transaction.',
      }),
    )
      .check(Schema.isMinLength(0), Schema.isMaxLength(32767))
      .annotate({
        description: 'An array of conditions that are covered for the transaction.',
        readOnly: true,
      }),
  ),
}).annotate({
  description:
    'The level of protection offered as defined by [PayPal Seller Protection for Merchants](https://www.paypal.com/us/webapps/mpp/security/seller-protection).',
})

export type SellerProtection = Schema.Schema.Type<typeof SellerProtectionSchema>

export const AuthorizationSchema = (() => {
  const M0 = AuthorizationStatusSchema
  const M1 = Schema.Struct({
    id: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(/^[\S\s]*$/),
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 2147483647, {
          expected: 'a string of at most 2147483647 characters',
        }),
      ).annotate({
        description: 'The PayPal-generated ID for the authorized payment.',
        readOnly: true,
      }),
    ),
    amount: Schema.optionalKey(
      (() => {
        const M0 = AmountWithBreakdownSchema
        const M1 = Schema.Unknown.annotate({
          description: 'The amount for this authorized payment.',
          readOnly: true,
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
      })(),
    ),
    invoice_id: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(/^[\S\s]*$/),
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 2147483647, {
          expected: 'a string of at most 2147483647 characters',
        }),
      ).annotate({
        description:
          "The API caller-provided external invoice number for this order. Appears in both the payer's transaction history and the emails that the payer receives.",
        readOnly: true,
      }),
    ),
    custom_id: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(/^[\S\s]*$/),
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ).annotate({
        description:
          'The API caller-provided external ID. Used to reconcile API caller-initiated transactions with PayPal transactions. Appears in transaction and settlement reports.',
      }),
    ),
    network_transaction_reference: Schema.optionalKey(NetworkTransactionSchema),
    seller_protection: Schema.optionalKey(
      (() => {
        const M0 = SellerProtectionSchema
        const M1 = Schema.Unknown.annotate({ readOnly: true })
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
      })(),
    ),
    expiration_time: Schema.optionalKey(
      (() => {
        const M0 = DateTimeSchema
        const M1 = Schema.Unknown.annotate({
          description:
            'The date and time when the authorized payment expires, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
          readOnly: true,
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
      })(),
    ),
    links: Schema.optionalKey(
      Schema.Array(
        (() => {
          const M0 = LinkDescription2Schema
          const M1 = Schema.Unknown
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
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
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
        })(),
      )
        .check(Schema.isMinLength(0), Schema.isMaxLength(32767))
        .annotate({
          description:
            'An array of related [HATEOAS links](/docs/api/reference/api-responses/#hateoas-links).',
          readOnly: true,
        }),
    ),
  })
  const M2 = ActivityTimestampsSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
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
})().annotate({ description: 'The authorized payment transaction.' })

export type Authorization = Schema.Schema.Type<typeof AuthorizationSchema>

export const ProcessorResponseSchema = Schema.Struct({
  avs_code: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description:
        'The address verification code for Visa, Discover, Mastercard, or American Express transactions.',
      readOnly: true,
    }),
  ),
  cvv_code: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description:
        'The card verification value code for for Visa, Discover, Mastercard, or American Express.',
      readOnly: true,
    }),
  ),
  response_code: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description: 'Processor response code for the non-PayPal payment processor errors.',
      readOnly: true,
    }),
  ),
  payment_advice_code: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description:
        'The declined payment transactions might have payment advice codes. The card networks, like Visa and Mastercard, return payment advice codes.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'The processor response information for payment requests, such as direct credit card transactions.',
})

export type ProcessorResponse = Schema.Schema.Type<typeof ProcessorResponseSchema>

export const AuthorizationWithAdditionalDataSchema = (() => {
  const M0 = AuthorizationSchema
  const M1 = Schema.Struct({
    processor_response: Schema.optionalKey(
      (() => {
        const M0 = ProcessorResponseSchema
        const M1 = Schema.Unknown.annotate({
          description: 'The processor response for card transactions.',
          readOnly: true,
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
      })(),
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
    'The authorization with additional payment details, such as risk assessment and processor response. These details are populated only for certain payment methods.',
})

export type AuthorizationWithAdditionalData = Schema.Schema.Type<
  typeof AuthorizationWithAdditionalDataSchema
>

export const CaptureStatusDetailsSchema = Schema.Struct({
  reason: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description: 'The reason why the captured payment status is `PENDING` or `DENIED`.',
    }),
  ),
}).annotate({ description: 'The details of the captured payment status.' })

export type CaptureStatusDetails = Schema.Schema.Type<typeof CaptureStatusDetailsSchema>

export const CaptureStatusSchema = Schema.Struct({
  status: Schema.optionalKey(
    Schema.Literals([
      'COMPLETED',
      'DECLINED',
      'PARTIALLY_REFUNDED',
      'PENDING',
      'REFUNDED',
      'FAILED',
    ]).annotate({ description: 'The status of the captured payment.', readOnly: true }),
  ),
  status_details: Schema.optionalKey(
    (() => {
      const M0 = CaptureStatusDetailsSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The details of the captured payment status.',
        readOnly: true,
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
    })(),
  ),
}).annotate({ description: 'The status and status details of a captured payment.' })

export type CaptureStatus = Schema.Schema.Type<typeof CaptureStatusSchema>

export const ExchangeRateSchema = Schema.Struct({
  source_currency: Schema.optionalKey(
    (() => {
      const M0 = CurrencyCodeSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The source currency from which to convert an amount.',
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
    })(),
  ),
  target_currency: Schema.optionalKey(
    (() => {
      const M0 = CurrencyCodeSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The target currency to which to convert an amount.',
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
    })(),
  ),
  value: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[\S\s]*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 2147483647, {
        expected: 'a string of at most 2147483647 characters',
      }),
    ).annotate({
      description:
        'The target currency amount. Equivalent to one unit of the source currency. Formatted as integer or decimal value with one to 15 digits to the right of the decimal point.',
    }),
  ),
}).annotate({
  description:
    'The exchange rate that determines the amount to convert from one currency to another currency.',
  readOnly: true,
})

export type ExchangeRate = Schema.Schema.Type<typeof ExchangeRateSchema>

export const SellerReceivableBreakdownSchema = Schema.Struct({
  gross_amount: (() => {
    const M0 = MoneySchema
    const M1 = Schema.Unknown.annotate({
      description: 'The amount for this captured payment in the currency of the transaction.',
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
  })(),
  paypal_fee: Schema.optionalKey(
    (() => {
      const M0 = MoneySchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The applicable fee for this captured payment in the currency of the transaction.',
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
    })(),
  ),
  paypal_fee_in_receivable_currency: Schema.optionalKey(
    (() => {
      const M0 = MoneySchema
      const M1 = Schema.Unknown.annotate({
        description:
          "The applicable fee for this captured payment in the receivable currency. Returned only in cases the fee is charged in the receivable currency. Example 'CNY'.",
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
    })(),
  ),
  net_amount: Schema.optionalKey(
    (() => {
      const M0 = MoneySchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The net amount that the payee receives for this captured payment in their PayPal account. The net amount is computed as <code>gross_amount</code> minus the <code>paypal_fee</code> minus the <code>platform_fees</code>.',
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
    })(),
  ),
  receivable_amount: Schema.optionalKey(
    (() => {
      const M0 = MoneySchema
      const M1 = Schema.Unknown.annotate({
        description:
          "The net amount that is credited to the payee's PayPal account. Returned only when the currency of the captured payment is different from the currency of the PayPal account where the payee wants to credit the funds. The amount is computed as <code>net_amount</code> times <code>exchange_rate</code>.",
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
    })(),
  ),
  exchange_rate: Schema.optionalKey(
    (() => {
      const M0 = ExchangeRateSchema
      const M1 = Schema.Unknown.annotate({
        description:
          "The exchange rate that determines the amount that is credited to the payee's PayPal account. Returned when the currency of the captured payment is different from the currency of the PayPal account where the payee wants to credit the funds.",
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
    })(),
  ),
  platform_fees: Schema.optionalKey(
    Schema.Array(
      (() => {
        const M0 = PlatformFeeSchema
        const M1 = Schema.Unknown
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
      })(),
    )
      .check(Schema.isMinLength(0), Schema.isMaxLength(1))
      .annotate({
        description:
          'An array of platform or partner fees, commissions, or brokerage fees that associated with the captured payment.',
      }),
  ),
}).annotate({
  description:
    'The detailed breakdown of the capture activity. This is not available for transactions that are in pending state.',
})

export type SellerReceivableBreakdown = Schema.Schema.Type<typeof SellerReceivableBreakdownSchema>

export const CaptureSchema = (() => {
  const M0 = CaptureStatusSchema
  const M1 = Schema.Struct({
    id: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(/^[\S\s]*$/),
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 2147483647, {
          expected: 'a string of at most 2147483647 characters',
        }),
      ).annotate({
        description: 'The PayPal-generated ID for the captured payment.',
        readOnly: true,
      }),
    ),
    amount: Schema.optionalKey(
      (() => {
        const M0 = AmountWithBreakdownSchema
        const M1 = Schema.Unknown.annotate({
          description: 'The amount for this captured payment.',
          readOnly: true,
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
      })(),
    ),
    invoice_id: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(/^[\S\s]*$/),
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 2147483647, {
          expected: 'a string of at most 2147483647 characters',
        }),
      ).annotate({
        description:
          "The API caller-provided external invoice number for this order. Appears in both the payer's transaction history and the emails that the payer receives.",
        readOnly: true,
      }),
    ),
    custom_id: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(/^[\S\s]*$/),
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ).annotate({
        description:
          'The API caller-provided external ID. Used to reconcile API caller-initiated transactions with PayPal transactions. Appears in transaction and settlement reports.',
      }),
    ),
    network_transaction_reference: Schema.optionalKey(NetworkTransactionSchema),
    seller_protection: Schema.optionalKey(
      (() => {
        const M0 = SellerProtectionSchema
        const M1 = Schema.Unknown.annotate({ readOnly: true })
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
      })(),
    ),
    final_capture: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description:
        'Indicates whether you can make additional captures against the authorized payment. Set to `true` if you do not intend to capture additional payments against the authorization. Set to `false` if you intend to capture additional payments against the authorization.',
      readOnly: true,
    }),
    seller_receivable_breakdown: Schema.optionalKey(
      (() => {
        const M0 = SellerReceivableBreakdownSchema
        const M1 = Schema.Unknown.annotate({ readOnly: true })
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
      })(),
    ),
    disbursement_mode: Schema.optionalKey(DisbursementModeSchema),
    links: Schema.optionalKey(
      Schema.Array(
        (() => {
          const M0 = LinkDescription2Schema
          const M1 = Schema.Unknown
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
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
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
        })(),
      )
        .check(Schema.isMinLength(0), Schema.isMaxLength(32767))
        .annotate({
          description:
            'An array of related [HATEOAS links](/docs/api/reference/api-responses/#hateoas-links).',
          readOnly: true,
        }),
    ),
    processor_response: Schema.optionalKey(
      (() => {
        const M0 = ProcessorResponseSchema
        const M1 = Schema.Unknown.annotate({
          description:
            'An object that provides additional processor information for a direct credit card transaction.',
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
      })(),
    ),
  })
  const M2 = ActivityTimestampsSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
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
})().annotate({ description: 'A captured payment.' })

export type Capture = Schema.Schema.Type<typeof CaptureSchema>

export const RefundStatusDetailsSchema = Schema.Struct({
  reason: Schema.optionalKey(
    Schema.Literal('ECHECK').annotate({
      description: 'The reason why the refund has the `PENDING` or `FAILED` status.',
    }),
  ),
}).annotate({ description: 'The details of the refund status.' })

export type RefundStatusDetails = Schema.Schema.Type<typeof RefundStatusDetailsSchema>

export const RefundStatusSchema = Schema.Struct({
  status: Schema.optionalKey(
    Schema.Literals(['CANCELLED', 'FAILED', 'PENDING', 'COMPLETED']).annotate({
      description: 'The status of the refund.',
      readOnly: true,
    }),
  ),
  status_details: Schema.optionalKey(
    (() => {
      const M0 = RefundStatusDetailsSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The details of the refund status.',
        readOnly: true,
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
    })(),
  ),
}).annotate({ description: 'The refund status with details.' })

export type RefundStatus = Schema.Schema.Type<typeof RefundStatusSchema>

export const NetAmountBreakdownItemSchema = Schema.Struct({
  payable_amount: Schema.optionalKey(
    (() => {
      const M0 = MoneySchema
      const M1 = Schema.Unknown.annotate({
        description: "The net amount debited from the merchant's PayPal account.",
        readOnly: true,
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
    })(),
  ),
  converted_amount: Schema.optionalKey(
    (() => {
      const M0 = MoneySchema
      const M1 = Schema.Unknown.annotate({
        description: 'The converted payable amount.',
        readOnly: true,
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
    })(),
  ),
  exchange_rate: Schema.optionalKey(
    (() => {
      const M0 = ExchangeRateSchema
      const M1 = Schema.Unknown.annotate({
        description:
          "The exchange rate that determines the amount that was debited from the merchant's PayPal account.",
        readOnly: true,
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
    })(),
  ),
}).annotate({
  description:
    'The net amount. Returned when the currency of the refund is different from the currency of the PayPal account where the merchant holds their funds.',
})

export type NetAmountBreakdownItem = Schema.Schema.Type<typeof NetAmountBreakdownItemSchema>

export const RefundSchema = (() => {
  const M0 = RefundStatusSchema
  const M1 = Schema.Struct({
    id: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(/^[\S\s]*$/),
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 2147483647, {
          expected: 'a string of at most 2147483647 characters',
        }),
      ).annotate({ description: 'The PayPal-generated ID for the refund.', readOnly: true }),
    ),
    amount: Schema.optionalKey(
      (() => {
        const M0 = MoneySchema
        const M1 = Schema.Unknown.annotate({
          description: 'The amount that the payee refunded to the payer.',
          readOnly: true,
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
      })(),
    ),
    invoice_id: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(/^[\S\s]*$/),
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 2147483647, {
          expected: 'a string of at most 2147483647 characters',
        }),
      ).annotate({
        description:
          "The API caller-provided external invoice number for this order. Appears in both the payer's transaction history and the emails that the payer receives.",
        readOnly: true,
      }),
    ),
    custom_id: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(/^[A-Za-z0-9-_.,]*$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ).annotate({
        description:
          'The API caller-provided external ID. Used to reconcile API caller-initiated transactions with PayPal transactions. Appears in transaction and settlement reports.',
      }),
    ),
    acquirer_reference_number: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 36, {
          expected: 'a string of at most 36 characters',
        }),
      ).annotate({
        description:
          'Reference ID issued for the card transaction. This ID can be used to track the transaction across processors, card brands and issuing banks.',
      }),
    ),
    note_to_payer: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(/^[\S\s]*$/),
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 2147483647, {
          expected: 'a string of at most 2147483647 characters',
        }),
      ).annotate({
        description:
          "The reason for the refund. Appears in both the payer's transaction history and the emails that the payer receives.",
        readOnly: true,
      }),
    ),
    seller_payable_breakdown: Schema.optionalKey(
      Schema.Struct({
        gross_amount: Schema.optionalKey(
          (() => {
            const M0 = MoneySchema
            const M1 = Schema.Unknown.annotate({
              description: 'The amount that the payee refunded to the payer.',
              readOnly: true,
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
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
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
          })(),
        ),
        paypal_fee: Schema.optionalKey(
          (() => {
            const M0 = MoneySchema
            const M1 = Schema.Unknown.annotate({
              description:
                'The PayPal fee that was refunded to the payer in the currency of the transaction. This fee might not match the PayPal fee that the payee paid when the payment was captured.',
              readOnly: true,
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
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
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
          })(),
        ),
        paypal_fee_in_receivable_currency: Schema.optionalKey(
          (() => {
            const M0 = MoneySchema
            const M1 = Schema.Unknown.annotate({
              description:
                "The PayPal fee that was refunded to the payer in the receivable currency. Returned only in cases when the receivable currency is different from transaction currency. Example 'CNY'.",
              readOnly: true,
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
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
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
          })(),
        ),
        net_amount: Schema.optionalKey(
          (() => {
            const M0 = MoneySchema
            const M1 = Schema.Unknown.annotate({
              description:
                "The net amount that the payee's account is debited in the transaction currency. The net amount is calculated as <code>gross_amount</code> minus <code>paypal_fee</code> minus <code>platform_fees</code>.",
              readOnly: true,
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
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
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
          })(),
        ),
        net_amount_in_receivable_currency: Schema.optionalKey(
          (() => {
            const M0 = MoneySchema
            const M1 = Schema.Unknown.annotate({
              description:
                "The net amount that the payee's account is debited in the receivable currency. Returned only in cases when the receivable currency is different from transaction currency. Example 'CNY'.",
              readOnly: true,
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
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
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
          })(),
        ),
        platform_fees: Schema.optionalKey(
          Schema.Array(
            (() => {
              const M0 = PlatformFeeSchema
              const M1 = Schema.Unknown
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
                          (value) =>
                            typeof value === 'object' && value !== null && !Array.isArray(value),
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
            })(),
          )
            .check(Schema.isMinLength(0), Schema.isMaxLength(1))
            .annotate({
              description:
                'An array of platform or partner fees, commissions, or brokerage fees for the refund.',
            }),
        ),
        net_amount_breakdown: Schema.optionalKey(
          Schema.Array(
            (() => {
              const M0 = NetAmountBreakdownItemSchema
              const M1 = Schema.Unknown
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
                          (value) =>
                            typeof value === 'object' && value !== null && !Array.isArray(value),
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
            })(),
          )
            .check(Schema.isMinLength(0), Schema.isMaxLength(32767))
            .annotate({
              description:
                'An array of breakdown values for the net amount. Returned when the currency of the refund is different from the currency of the PayPal account where the payee holds their funds.',
              readOnly: true,
            }),
        ),
        total_refunded_amount: Schema.optionalKey(
          (() => {
            const M0 = MoneySchema
            const M1 = Schema.Unknown.annotate({
              description:
                'The total amount refunded from the original capture to date. For example, if a payer makes a $100 purchase and was refunded $20 a week ago and was refunded $30 in this refund, the `gross_amount` is $30 for this refund and the `total_refunded_amount` is $50.',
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
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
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
          })(),
        ),
      }).annotate({ description: 'The breakdown of the refund.', readOnly: true }),
    ),
    payer: Schema.optionalKey(
      (() => {
        const M0 = PayeeBaseSchema
        const M1 = Schema.Unknown.annotate({
          description: 'The details associated with the merchant for this transaction.',
          readOnly: true,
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
      })(),
    ),
    links: Schema.optionalKey(
      Schema.Array(
        (() => {
          const M0 = LinkDescription2Schema
          const M1 = Schema.Unknown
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
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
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
        })(),
      )
        .check(Schema.isMinLength(0), Schema.isMaxLength(32767))
        .annotate({
          description:
            'An array of related [HATEOAS links](/docs/api/reference/api-responses/#hateoas-links).',
          readOnly: true,
        }),
    ),
  }).annotate({
    description:
      'The detailed properties of the refund transaction, including identifiers, amounts, breakdowns, and associated metadata.',
  })
  const M2 = ActivityTimestampsSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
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
})().annotate({ description: 'The refund information.' })

export type Refund = Schema.Schema.Type<typeof RefundSchema>

export const PaymentCollectionSchema = Schema.Struct({
  authorizations: Schema.optionalKey(
    Schema.Array(
      (() => {
        const M0 = AuthorizationWithAdditionalDataSchema
        const M1 = Schema.Unknown.annotate({
          description: 'The authorized payment for a purchase unit.',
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
      })(),
    )
      .check(Schema.isMinLength(0), Schema.isMaxLength(32767))
      .annotate({
        description:
          'An array of authorized payments for a purchase unit. A purchase unit can have zero or more authorized payments.',
      }),
  ),
  captures: Schema.optionalKey(
    Schema.Array(
      (() => {
        const M0 = CaptureSchema
        const M1 = Schema.Unknown.annotate({
          description: 'The captured payment for a purchase unit.',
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
      })(),
    )
      .check(Schema.isMinLength(0), Schema.isMaxLength(32767))
      .annotate({
        description:
          'An array of captured payments for a purchase unit. A purchase unit can have zero or more captured payments.',
      }),
  ),
  refunds: Schema.optionalKey(
    Schema.Array(
      (() => {
        const M0 = RefundSchema
        const M1 = Schema.Unknown.annotate({ description: 'A refund for a purchase unit.' })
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
      })(),
    )
      .check(Schema.isMinLength(0), Schema.isMaxLength(32767))
      .annotate({
        description:
          'An array of refunds for a purchase unit. A purchase unit can have zero or more refunds.',
      }),
  ),
}).annotate({
  description:
    'The collection of payments, or transactions, for a purchase unit in an order. For example, authorized payments, captured payments, and refunds.',
})

export type PaymentCollection = Schema.Schema.Type<typeof PaymentCollectionSchema>

export const PurchaseUnitSchema = Schema.Struct({
  reference_id: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[\S\s]*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 256, {
        expected: 'a string of at most 256 characters',
      }),
    ).annotate({
      description:
        'The API caller-provided external ID for the purchase unit. Required for multiple purchase units when you must update the order through `PATCH`. If you omit this value and the order contains only one purchase unit, PayPal sets this value to `default`. <blockquote><strong>Note:</strong> If there are multiple purchase units, <code>reference_id</code> is required for each purchase unit.</blockquote>',
    }),
  ),
  amount: Schema.optionalKey(AmountWithBreakdownSchema),
  payee: Schema.optionalKey(
    (() => {
      const M0 = PayeeSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The merchant who receives payment for this transaction.',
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
    })(),
  ),
  payment_instruction: Schema.optionalKey(PaymentInstructionSchema),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[\S\s]*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 127, {
        expected: 'a string of at most 127 characters',
      }),
    ).annotate({ description: 'The purchase description.' }),
  ),
  custom_id: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[\S\s]*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        'The API caller-provided external ID. Used to reconcile API caller-initiated transactions with PayPal transactions. Appears in transaction and settlement reports.',
    }),
  ),
  invoice_id: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[\S\s]*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 127, {
        expected: 'a string of at most 127 characters',
      }),
    ).annotate({ description: 'The API caller-provided external invoice ID for this order.' }),
  ),
  id: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[\S\s]*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 19, {
        expected: 'a string of at most 19 characters',
      }),
    ).annotate({
      description:
        "The PayPal-generated ID for the purchase unit. This ID appears in both the payer's transaction history and the emails that the payer receives. In addition, this ID is available in transaction and settlement reports that merchants and API callers can use to reconcile transactions. This ID is only available when an order is saved by calling <code>v2/checkout/orders/id/save</code>.",
    }),
  ),
  soft_descriptor: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[\S\s]*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 22, {
        expected: 'a string of at most 22 characters',
      }),
    ).annotate({
      description:
        "The payment descriptor on account transactions on the customer's credit card statement, that PayPal sends to processors. The maximum length of the soft descriptor information that you can pass in the API field is 22 characters, in the following format:<code>22 - len(PAYPAL * (8)) - len(<var>Descriptor in Payment Receiving Preferences of Merchant account</var> + 1)</code>The PAYPAL prefix uses 8 characters.<br/><br/>The soft descriptor supports the following ASCII characters:<ul><li>Alphanumeric characters</li><li>Dashes</li><li>Asterisks</li><li>Periods (.)</li><li>Spaces</li></ul>For Wallet payments marketplace integrations:<ul><li>The merchant descriptor in the Payment Receiving Preferences must be the marketplace name.</li><li>You can't use the remaining space to show the customer service number.</li><li>The remaining spaces can be a combination of seller name and country.</li></ul><br/>For unbranded payments (Direct Card) marketplace integrations, use a combination of the seller name and phone number.",
    }),
  ),
  items: Schema.optionalKey(
    Schema.Array(
      (() => {
        const M0 = ItemSchema
        const M1 = Schema.Unknown.annotate({ description: 'An item.' })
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
      })(),
    )
      .check(Schema.isMinLength(0), Schema.isMaxLength(32767))
      .annotate({
        description: 'An array of items that the customer purchases from the merchant.',
      }),
  ),
  shipping: Schema.optionalKey(
    (() => {
      const M0 = ShippingWithTrackingDetailsSchema
      const M1 = Schema.Unknown.annotate({ description: 'The shipping address and method.' })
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
    })(),
  ),
  supplementary_data: Schema.optionalKey(
    (() => {
      const M0 = SupplementaryDataSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Supplementary data about this payment. Merchants and partners can add Level 2 and 3 data to payments to reduce risk and payment processing costs. For more information about processing payments, see <a href="https://developer.paypal.com/docs/checkout/advanced/processing/">checkout</a> or <a href="https://developer.paypal.com/docs/multiparty/checkout/advanced/processing/">multiparty checkout</a>.',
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
    })(),
  ),
  payments: Schema.optionalKey(
    (() => {
      const M0 = PaymentCollectionSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The comprehensive history of payments for the purchase unit.',
        readOnly: true,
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
    })(),
  ),
}).annotate({
  description:
    'The purchase unit details. Used to capture required information for the payment contract.',
})

export type PurchaseUnit = Schema.Schema.Type<typeof PurchaseUnitSchema>

export const OrderStatusSchema = Schema.Literals([
  'CREATED',
  'SAVED',
  'APPROVED',
  'VOIDED',
  'COMPLETED',
  'PAYER_ACTION_REQUIRED',
]).annotate({ description: 'The order status.' })

export type OrderStatus = Schema.Schema.Type<typeof OrderStatusSchema>

export const OrderSchema = (() => {
  const M0 = ActivityTimestampsSchema
  const M1 = Schema.Unknown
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
})()
  .check(
    Schema.makeFilter((input) =>
      Schema.is(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[\S\s]*$/),
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 2147483647, {
                expected: 'a string of at most 2147483647 characters',
              }),
            ).annotate({ description: 'The ID of the order.', readOnly: true }),
          ),
          payment_source: Schema.optionalKey(PaymentSourceResponseSchema),
          intent: Schema.optionalKey(CheckoutPaymentIntentSchema),
          payer: Schema.optionalKey(
            (() => {
              const M0 = PayerSchema
              const M1 = Schema.Unknown.annotate({
                description:
                  'DEPRECATED. The customer is also known as the payer. The Payer object was intended to only be used with the `payment_source.paypal` object. In order to make this design more clear, the details in the `payer` object are now available under `payment_source.paypal`. Please use `payment_source.paypal`. <b>DEPRECATED</b><br><table><tr><th>See</th><th>Since Version</th></tr><tr><td>payment_source.paypal</td><td>2.9</td></tr></table>',
                jsonSchemaDeprecated: true,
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
                          (value) =>
                            typeof value === 'object' && value !== null && !Array.isArray(value),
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
            })(),
          ),
          purchase_units: Schema.optionalKey(
            Schema.Array(
              (() => {
                const M0 = PurchaseUnitSchema
                const M1 = Schema.Unknown.annotate({
                  description:
                    'A purchase unit. Establishes a contract between a customer and merchant.',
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
                            (value) =>
                              typeof value === 'object' && value !== null && !Array.isArray(value),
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
              })(),
            )
              .check(Schema.isMinLength(1), Schema.isMaxLength(10))
              .annotate({
                description:
                  'An array of purchase units. Each purchase unit establishes a contract between a customer and merchant. Each purchase unit represents either a full or partial order that the customer intends to purchase from the merchant.',
              }),
          ),
          status: Schema.optionalKey(
            (() => {
              const M0 = OrderStatusSchema
              const M1 = Schema.Unknown.annotate({ readOnly: true })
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
                          (value) =>
                            typeof value === 'object' && value !== null && !Array.isArray(value),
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
            })(),
          ),
          links: Schema.optionalKey(
            Schema.Array(
              (() => {
                const M0 = LinkDescription2Schema
                const M1 = Schema.Unknown.annotate({
                  description:
                    'A request-related [HATEOAS link](/api/rest/responses/#hateoas-links). To complete payer approval, use the `approve` link with the `GET` method.',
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
                            (value) =>
                              typeof value === 'object' && value !== null && !Array.isArray(value),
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
              })(),
            )
              .check(Schema.isMinLength(0), Schema.isMaxLength(32767))
              .annotate({
                description:
                  'An array of request-related HATEOAS links. To complete payer approval, use the `approve` link to redirect the payer. The API caller has 6 hours (default setting, this which can be changed by your account manager to 24/48/72 hours to accommodate your use case) from the time the order is created, to redirect your payer. Once redirected, the API caller has 6 hours for the payer to approve the order and either authorize or capture the order. If you are not using the PayPal JavaScript SDK to initiate PayPal Checkout (in context) ensure that you include `application_context.return_url` is specified or you will get "We\'re sorry, Things don\'t appear to be working at the moment" after the payer approves the payment.',
                readOnly: true,
              }),
          ),
        }).annotate({ description: 'The order details.' }),
      )(input),
    ),
  )
  .annotate({ description: 'The order details.' })

export type Order = Schema.Schema.Type<typeof OrderSchema>

export const PatchSchema = Schema.Struct({
  op: Schema.Literals(['add', 'remove', 'replace', 'move', 'copy', 'test']).annotate({
    description: 'The operation.',
  }),
  path: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[\S\s]*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 2147483647, {
        expected: 'a string of at most 2147483647 characters',
      }),
    ).annotate({
      description:
        'The <a href="https://tools.ietf.org/html/rfc6901">JSON Pointer</a> to the target document location at which to complete the operation.',
    }),
  ),
  value: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        'The value to apply. The <code>remove</code>, <code>copy</code>, and <code>move</code> operations do not require a value. Since <a href="https://www.rfc-editor.org/rfc/rfc6902">JSON Patch</a> allows any type for <code>value</code>, the <code>type</code> property is not specified.',
    }),
  ),
  from: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[\S\s]*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 2147483647, {
        expected: 'a string of at most 2147483647 characters',
      }),
    ).annotate({
      description:
        'The <a href="https://tools.ietf.org/html/rfc6901">JSON Pointer</a> to the target document location from which to move the value. Required for the <code>move</code> operation.',
    }),
  ),
}).annotate({ description: 'The JSON patch object to apply partial updates to resources.' })

export type Patch = Schema.Schema.Type<typeof PatchSchema>

export const PatchRequestSchema = Schema.Array(
  (() => {
    const M0 = PatchSchema
    const M1 = Schema.Unknown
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
  })(),
)
  .check(Schema.isMinLength(0), Schema.isMaxLength(32767))
  .annotate({
    description: 'An array of JSON patch objects to apply partial updates to resources.',
  })

export type PatchRequest = Schema.Schema.Type<typeof PatchRequestSchema>

export const OrderConfirmApplicationContextSchema = Schema.Struct({
  brand_name: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[\S\s]*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 127, {
        expected: 'a string of at most 127 characters',
      }),
    ).annotate({
      description: 'Label to present to your payer as part of the PayPal hosted web experience.',
    }),
  ),
  locale: Schema.optionalKey(
    (() => {
      const M0 = LanguageSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The BCP 47-formatted locale of pages that the PayPal payment experience shows. PayPal supports a five-character code. For example, `da-DK`, `he-IL`, `id-ID`, `ja-JP`, `no-NO`, `pt-BR`, `ru-RU`, `sv-SE`, `th-TH`, `zh-CN`, `zh-HK`, or `zh-TW`.',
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
    })(),
  ),
  return_url: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 10, {
        expected: 'a string of at least 10 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 4000, {
        expected: 'a string of at most 4000 characters',
      }),
    ).annotate({
      description:
        'The URL where the customer is redirected after the customer approves the payment.',
    }),
  ),
  cancel_url: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 10, {
        expected: 'a string of at least 10 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 4000, {
        expected: 'a string of at most 4000 characters',
      }),
    ).annotate({
      description:
        'The URL where the customer is redirected after the customer cancels the payment.',
    }),
  ),
  stored_payment_source: Schema.optionalKey(StoredPaymentSourceSchema),
}).annotate({ description: 'Customizes the payer confirmation experience.' })

export type OrderConfirmApplicationContext = Schema.Schema.Type<
  typeof OrderConfirmApplicationContextSchema
>

export const ConfirmOrderRequestSchema = Schema.Struct({
  payment_source: PaymentSourceSchema,
  application_context: Schema.optionalKey(OrderConfirmApplicationContextSchema),
}).annotate({
  description: 'Payer confirms the intent to pay for the Order using the provided payment source.',
})

export type ConfirmOrderRequest = Schema.Schema.Type<typeof ConfirmOrderRequestSchema>

export const OrderAuthorizeRequestSchema = Schema.Struct({
  payment_source: Schema.optionalKey(
    (() => {
      const M0 = PaymentSourceSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The source of payment for the order, which can be a token or a card. Use this object only if you have not redirected the user after order creation to approve the payment. In such cases, the user-selected payment method in the PayPal flow is implicitly used.',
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
    })(),
  ),
}).annotate({ description: 'The authorization of an order request.' })

export type OrderAuthorizeRequest = Schema.Schema.Type<typeof OrderAuthorizeRequestSchema>

export const OrderAuthorizeResponseSchema = (() => {
  const M0 = ActivityTimestampsSchema
  const M1 = Schema.Unknown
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
})()
  .check(
    Schema.makeFilter((input) =>
      Schema.is(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[\S\s]*$/),
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 2147483647, {
                expected: 'a string of at most 2147483647 characters',
              }),
            ).annotate({ description: 'The ID of the order.', readOnly: true }),
          ),
          payment_source: Schema.optionalKey(
            (() => {
              const M0 = PaymentSourceResponseSchema
              const M1 = Schema.Unknown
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
                          (value) =>
                            typeof value === 'object' && value !== null && !Array.isArray(value),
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
            })(),
          ),
          intent: Schema.optionalKey(CheckoutPaymentIntentSchema),
          payer: Schema.optionalKey(PayerSchema),
          purchase_units: Schema.optionalKey(
            Schema.Array(
              (() => {
                const M0 = PurchaseUnitSchema
                const M1 = Schema.Unknown.annotate({
                  description:
                    'A purchase unit. Establishes a contract between a customer and merchant.',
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
                            (value) =>
                              typeof value === 'object' && value !== null && !Array.isArray(value),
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
              })(),
            )
              .check(Schema.isMinLength(1), Schema.isMaxLength(10))
              .annotate({
                description:
                  'An array of purchase units. Each purchase unit establishes a contract between a customer and merchant. Each purchase unit represents either a full or partial order that the customer intends to purchase from the merchant.',
              }),
          ),
          status: Schema.optionalKey(
            (() => {
              const M0 = OrderStatusSchema
              const M1 = Schema.Unknown.annotate({ readOnly: true })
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
                          (value) =>
                            typeof value === 'object' && value !== null && !Array.isArray(value),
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
            })(),
          ),
          links: Schema.optionalKey(
            Schema.Array(
              (() => {
                const M0 = LinkDescription2Schema
                const M1 = Schema.Unknown.annotate({
                  description:
                    'A request-related [HATEOAS link](/api/rest/responses/#hateoas-links). To complete payer approval, use the `approve` link with the `GET` method.',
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
                            (value) =>
                              typeof value === 'object' && value !== null && !Array.isArray(value),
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
              })(),
            )
              .check(Schema.isMinLength(0), Schema.isMaxLength(32767))
              .annotate({
                description:
                  'An array of request-related HATEOAS links. To complete payer approval, use the `approve` link to redirect the payer. The API caller has 6 hours (default setting, this which can be changed by your account manager to 24/48/72 hours to accommodate your use case) from the time the order is created, to redirect your payer. Once redirected, the API caller has 6 hours for the payer to approve the order and either authorize or capture the order. If you are not using the PayPal JavaScript SDK to initiate PayPal Checkout (in context) ensure that you include `application_context.return_url` is specified or you will get "We\'re sorry, Things don\'t appear to be working at the moment" after the payer approves the payment.',
                readOnly: true,
              }),
          ),
        }).annotate({ description: 'The order authorize response.' }),
      )(input),
    ),
  )
  .annotate({ description: 'The order authorize response.' })

export type OrderAuthorizeResponse = Schema.Schema.Type<typeof OrderAuthorizeResponseSchema>

export const OrderCaptureRequestSchema = Schema.Struct({
  payment_source: Schema.optionalKey(
    (() => {
      const M0 = PaymentSourceSchema
      const M1 = Schema.Unknown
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
    })(),
  ),
}).annotate({ description: 'Completes an capture payment for an order.' })

export type OrderCaptureRequest = Schema.Schema.Type<typeof OrderCaptureRequestSchema>

export const ShipmentCarrierSchema = Schema.Literals([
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
]).annotate({
  description:
    'The carrier for the shipment. Some carriers have a global version as well as local subsidiaries. The subsidiaries are repeated over many countries and might also have an entry in the global list. Choose the carrier for your country. If the carrier is not available for your country, choose the global version of the carrier. If your carrier name is not in the list, set `carrier` to `OTHER` and set carrier name in `carrier_name_other`. For allowed values, see <a href="/docs/tracking/reference/carriers/">Carriers</a>.',
})

export type ShipmentCarrier = Schema.Schema.Type<typeof ShipmentCarrierSchema>

export const ShipmentTrackerSchema = Schema.Struct({
  tracking_number: Schema.String.check(
    Schema.isPattern(/^[\S\s]*$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ).annotate({
    description: 'The tracking number for the shipment. This property supports Unicode.',
  }),
  carrier: ShipmentCarrierSchema,
  carrier_name_other: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[\S\s]*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({
      description:
        'The name of the carrier for the shipment. Provide this value only if the carrier parameter is OTHER. This property supports Unicode.',
    }),
  ),
}).annotate({ description: 'The tracking information for a shipment.' })

export type ShipmentTracker = Schema.Schema.Type<typeof ShipmentTrackerSchema>

export const OrderTrackerRequestSchema = (() => {
  const M0 = ShipmentTrackerSchema
  const M1 = Schema.Struct({
    capture_id: Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9]*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ).annotate({ description: 'The PayPal capture ID.' }),
    notify_payer: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description:
        "If true, PayPal will send an email notification to the payer of the PayPal transaction. The email contains the tracking details provided through the Orders tracking API request. Independent of any value passed for `notify_payer`, the payer may receive tracking notifications within the PayPal app, based on the user's notification preferences.",
    }),
    items: Schema.optionalKey(
      Schema.Array(
        (() => {
          const M0 = TrackerItemSchema
          const M1 = Schema.Unknown.annotate({ description: 'Items in a shipment.' })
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
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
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
        })(),
      )
        .check(Schema.isMinLength(0), Schema.isMaxLength(32767))
        .annotate({ description: 'An array of details of items in the shipment.' }),
    ),
  }).annotate({ description: 'The tracking details of an order.' })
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
})().annotate({ description: 'The tracking details of an order.' })

export type OrderTrackerRequest = Schema.Schema.Type<typeof OrderTrackerRequestSchema>

export const OrderUpdateCallbackRequestSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[A-Z0-9-]+$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 36, {
        expected: 'a string of at most 36 characters',
      }),
    ).annotate({ description: 'The ID of the order.', readOnly: true }),
  ),
  shipping_address: Schema.optionalKey(
    (() => {
      const M0 = AddressPortableSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Redacted shipping address to be used for shipping options and tax calculations.',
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
    })(),
  ),
  shipping_option: Schema.optionalKey(
    (() => {
      const M0 = ShippingOptionSchema
      const M1 = Schema.Unknown.annotate({ description: 'Buyer selected shipping option.' })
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
    })(),
  ),
  purchase_units: Schema.Array(
    (() => {
      const M0 = PurchaseUnitRequestSchema
      const M1 = Schema.Unknown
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
    })(),
  )
    .check(Schema.isBetweenLength(1, 1))
    .annotate({
      description:
        'An array of purchase units. At present only 1 purchase_unit is supported. Each purchase unit establishes a contract between a payer and the payee. Each purchase unit represents either a full or partial order that the payer intends to purchase from the payee.',
    }),
}).annotate({
  description: 'Shipping Options Callback request. This will be implemented by the merchants.',
})

export type OrderUpdateCallbackRequest = Schema.Schema.Type<typeof OrderUpdateCallbackRequestSchema>

export const OrderUpdateCallbackResponseSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[A-Z0-9-]+$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 36, {
        expected: 'a string of at most 36 characters',
      }),
    ).annotate({ description: 'The ID of the order.', readOnly: true }),
  ),
}).annotate({ description: 'Returns the updated shipping options for an order.' })

export type OrderUpdateCallbackResponse = Schema.Schema.Type<
  typeof OrderUpdateCallbackResponseSchema
>

export const OrderUpdateCallbackErrorResponseDetailsSchema = Schema.Struct({
  field: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^.*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 256, {
        expected: 'a string of at most 256 characters',
      }),
    ).annotate({
      description:
        "The field that caused the error. If this field is in the body, set this value to the field's JSON pointer value. Required for client-side errors.",
    }),
  ),
  value: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^.*$/),
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ).annotate({ description: 'The value of the field that caused the error.' }),
  ),
  issue: Schema.String.check(
    Schema.isPattern(/^.*$/),
    Schema.makeFilter((input) => [...input].length >= 0, {
      expected: 'a string of at least 0 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ).annotate({ description: 'The unique, fine-grained application-level error code.' }),
}).annotate({ description: 'The error details. Required for client-side `4XX` errors.' })

export type OrderUpdateCallbackErrorResponseDetails = Schema.Schema.Type<
  typeof OrderUpdateCallbackErrorResponseDetailsSchema
>

export const OrderUpdateCallbackErrorResponseSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.isPattern(/^.*$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ).annotate({ description: 'The human-readable, unique name of the error.' }),
  message: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^.*$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2048, {
        expected: 'a string of at most 2048 characters',
      }),
    ).annotate({ description: 'The message that describes the error.' }),
  ),
  details: Schema.optionalKey(
    Schema.Array(OrderUpdateCallbackErrorResponseDetailsSchema)
      .check(Schema.isMinLength(1), Schema.isMaxLength(100))
      .annotate({ description: 'An array of additional details about the error.' }),
  ),
}).annotate({ description: 'The error details.' })

export type OrderUpdateCallbackErrorResponse = Schema.Schema.Type<
  typeof OrderUpdateCallbackErrorResponseSchema
>

export const PaypalClientMetadataIdParamsSchema = GuidSchema
export const AuthorizationParamsSchema = StandardHeaderSchemaSchema
export const PaypalAuthAssertionParamsSchema = Schema.String.check(
  Schema.isPattern(/^.*$/),
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 10000, {
    expected: 'a string of at most 10000 characters',
  }),
).annotate({
  description:
    'Header for an API client-provided JWT assertion that identifies the merchant. Establishing the consent to act-on-behalf of a merchant is a prerequisite for using this header.',
})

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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'paypal-request-id': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^[\S\s]*$/),
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 108, {
            expected: 'a string of at most 108 characters',
          }),
        ),
      ),
      'paypal-partner-attribution-id': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^[\S\s]*$/),
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 36, {
            expected: 'a string of at most 36 characters',
          }),
        ),
      ),
      'paypal-client-metadata-id': Schema.optionalKey(GuidSchema),
      prefer: Schema.String.check(
        Schema.isPattern(/^[a-zA-Z=,-]*$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 25, {
          expected: 'a string of at most 25 characters',
        }),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed('return=minimal'))),
      authorization: Schema.optionalKey(StandardHeaderSchemaSchema),
      'paypal-auth-assertion': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^.*$/),
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 10000, {
            expected: 'a string of at most 10000 characters',
          }),
        ).annotate({
          description:
            'Header for an API client-provided JWT assertion that identifies the merchant. Establishing the consent to act-on-behalf of a merchant is a prerequisite for using this header.',
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(OrderRequestSchema),
  response: Schema.toStandardSchemaV1(OrderSchema),
})

export const getV2CheckoutOrdersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[A-Z0-9]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 36, {
          expected: 'a string of at most 36 characters',
        }),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^[a-z_]*$/),
          Schema.makeFilter((input) => [...input].length >= 0, {
            expected: 'a string of at least 0 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 2147483647, {
            expected: 'a string of at most 2147483647 characters',
          }),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.optionalKey(StandardHeaderSchemaSchema),
      'paypal-auth-assertion': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^.*$/),
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 10000, {
            expected: 'a string of at most 10000 characters',
          }),
        ).annotate({
          description:
            'Header for an API client-provided JWT assertion that identifies the merchant. Establishing the consent to act-on-behalf of a merchant is a prerequisite for using this header.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(OrderSchema),
})

export const patchV2CheckoutOrdersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[A-Z0-9]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 36, {
          expected: 'a string of at most 36 characters',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.optionalKey(StandardHeaderSchemaSchema),
      'paypal-auth-assertion': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^.*$/),
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 10000, {
            expected: 'a string of at most 10000 characters',
          }),
        ).annotate({
          description:
            'Header for an API client-provided JWT assertion that identifies the merchant. Establishing the consent to act-on-behalf of a merchant is a prerequisite for using this header.',
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(PatchRequestSchema),
})

export const postV2CheckoutOrdersIdConfirmPaymentSourceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[A-Z0-9]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 36, {
          expected: 'a string of at most 36 characters',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'paypal-client-metadata-id': Schema.optionalKey(GuidSchema),
      authorization: Schema.optionalKey(StandardHeaderSchemaSchema),
      'paypal-auth-assertion': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^.*$/),
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 10000, {
            expected: 'a string of at most 10000 characters',
          }),
        ).annotate({
          description:
            'Header for an API client-provided JWT assertion that identifies the merchant. Establishing the consent to act-on-behalf of a merchant is a prerequisite for using this header.',
        }),
      ),
      prefer: Schema.String.check(
        Schema.isPattern(/^[a-zA-Z=]*$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 25, {
          expected: 'a string of at most 25 characters',
        }),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed('return=minimal'))),
    }),
  ),
  json: Schema.toStandardSchemaV1(ConfirmOrderRequestSchema),
  response: Schema.toStandardSchemaV1(OrderSchema),
})

export const postV2CheckoutOrdersIdAuthorizeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[A-Z0-9]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 36, {
          expected: 'a string of at most 36 characters',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'paypal-request-id': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^[\S\s]*$/),
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 108, {
            expected: 'a string of at most 108 characters',
          }),
        ),
      ),
      prefer: Schema.String.check(
        Schema.isPattern(/^[a-zA-Z=,-]*$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 25, {
          expected: 'a string of at most 25 characters',
        }),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed('return=minimal'))),
      'paypal-client-metadata-id': Schema.optionalKey(GuidSchema),
      authorization: Schema.optionalKey(StandardHeaderSchemaSchema),
      'paypal-auth-assertion': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^.*$/),
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 10000, {
            expected: 'a string of at most 10000 characters',
          }),
        ).annotate({
          description:
            'Header for an API client-provided JWT assertion that identifies the merchant. Establishing the consent to act-on-behalf of a merchant is a prerequisite for using this header.',
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(OrderAuthorizeRequestSchema),
  response: Schema.toStandardSchemaV1(OrderAuthorizeResponseSchema),
})

export const postV2CheckoutOrdersIdCaptureHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[A-Z0-9]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 36, {
          expected: 'a string of at most 36 characters',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'paypal-request-id': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^[\S\s]*$/),
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 108, {
            expected: 'a string of at most 108 characters',
          }),
        ),
      ),
      prefer: Schema.String.check(
        Schema.isPattern(/^[a-zA-Z=,-]*$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 25, {
          expected: 'a string of at most 25 characters',
        }),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed('return=minimal'))),
      'paypal-client-metadata-id': Schema.optionalKey(GuidSchema),
      authorization: Schema.optionalKey(StandardHeaderSchemaSchema),
      'paypal-auth-assertion': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^.*$/),
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 10000, {
            expected: 'a string of at most 10000 characters',
          }),
        ).annotate({
          description:
            'Header for an API client-provided JWT assertion that identifies the merchant. Establishing the consent to act-on-behalf of a merchant is a prerequisite for using this header.',
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(OrderCaptureRequestSchema),
  response: Schema.toStandardSchemaV1(OrderSchema),
})

export const postV2CheckoutOrdersIdTrackHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[A-Z0-9]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 36, {
          expected: 'a string of at most 36 characters',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.optionalKey(StandardHeaderSchemaSchema),
      'paypal-auth-assertion': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^.*$/),
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 10000, {
            expected: 'a string of at most 10000 characters',
          }),
        ).annotate({
          description:
            'Header for an API client-provided JWT assertion that identifies the merchant. Establishing the consent to act-on-behalf of a merchant is a prerequisite for using this header.',
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(OrderTrackerRequestSchema),
  response: Schema.toStandardSchemaV1(OrderSchema),
})

export const patchV2CheckoutOrdersIdTrackersTrackerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^[A-Z0-9]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 36, {
          expected: 'a string of at most 36 characters',
        }),
      ),
      tracker_id: Schema.String.check(
        Schema.isPattern(/^[A-Z0-9]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 36, {
          expected: 'a string of at most 36 characters',
        }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.optionalKey(StandardHeaderSchemaSchema),
      'paypal-auth-assertion': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^.*$/),
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 10000, {
            expected: 'a string of at most 10000 characters',
          }),
        ).annotate({
          description:
            'Header for an API client-provided JWT assertion that identifies the merchant. Establishing the consent to act-on-behalf of a merchant is a prerequisite for using this header.',
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(PatchRequestSchema),
})

export const postV2CheckoutOrdersOrderUpdateCallbackHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ authorization: Schema.optionalKey(StandardHeaderSchemaSchema) }),
  ),
  json: Schema.toStandardSchemaV1(OrderUpdateCallbackRequestSchema),
  response: Schema.toStandardSchemaV1(OrderUpdateCallbackResponseSchema),
})
