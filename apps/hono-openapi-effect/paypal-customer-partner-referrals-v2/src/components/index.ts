import { resolver } from 'hono-openapi'
import { Effect, Schema } from 'effect'

export const _400Schema = Schema.Struct({
  details: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_STRING_LENGTH')),
          description: Schema.optionalKey(
            Schema.Literal('the value of a field is either too short or too long'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_PARAMETER_SYNTAX')),
          description: Schema.optionalKey(
            Schema.Literal('the value of a field does not conform to the expected format'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_PARAMETER_VALUE')),
          description: Schema.optionalKey(Schema.Literal('the value of a field is invalid')),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('INVALID_ARRAY_LENGTH')),
          description: Schema.optionalKey(
            Schema.Literal('the number of items in an array parameter is too small or too large'),
          ),
        }),
      ]),
    ),
  ),
}).annotate({ identifier: '400' })

export type _400 = Schema.Schema.Type<typeof _400Schema>

export const _401Schema = Schema.Struct({
  details: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('AUTHORIZATION_ERROR')),
          description: Schema.optionalKey(Schema.Literal('This API call is not authorized')),
        }),
      ]),
    ),
  ),
}).annotate({ identifier: '401' })

export type _401 = Schema.Schema.Type<typeof _401Schema>

export const _403Schema = Schema.Struct({
  details: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('PERMISSION_DENIED')),
          description: Schema.optionalKey(
            Schema.Literal(
              'You do not have permission to access or perform operations on this resource.',
            ),
          ),
        }),
      ]),
    ),
  ),
}).annotate({ identifier: '403' })

export type _403 = Schema.Schema.Type<typeof _403Schema>

export const _422Schema = Schema.Struct({
  details: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('USER_NOT_FOUND')),
          description: Schema.optionalKey(
            Schema.Literal('Account for this Partner ID does not exist.'),
          ),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('ACCOUNT_STATUS_ERROR')),
          description: Schema.optionalKey(Schema.String),
        }),
        Schema.Struct({
          issue: Schema.optionalKey(Schema.Literal('PRODUCT_PPCP_UNAUTHORIZED')),
          description: Schema.optionalKey(
            Schema.Literal('Account has not been configured to use PayPal Complete Payments'),
          ),
        }),
      ]),
    ),
  ),
}).annotate({ identifier: '422' })

export type _422 = Schema.Schema.Type<typeof _422Schema>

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
  full_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 300, {
        expected: 'a string of at most 300 characters',
      }),
    ).annotate({ description: "When the party is a person, the party's full name." }),
  ),
})
  .annotate({ description: 'The name of the party.' })
  .annotate({ identifier: 'name' })

export type Name = Schema.Schema.Type<typeof NameSchema>

export const PersonNameTypeSchema = Schema.Literal('LEGAL')
  .annotate({ description: "The person's name type." })
  .annotate({ identifier: 'person_name_type' })

export type PersonNameType = Schema.Schema.Type<typeof PersonNameTypeSchema>

export const PersonNameSchema = (() => {
  const M0 = NameSchema
  const M1 = Schema.Struct({
    type: Schema.optionalKey(
      PersonNameTypeSchema.annotate({
        description: 'The type of name. Currently supported values are: `LEGAL`.',
      }),
    ),
  })
  const M2 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ])
    .check(Schema.makeFilter((input) => ['type'].every((key) => key in input)))
    .annotate({ description: 'The name of the person.' })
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
})().annotate({ identifier: 'person_name' })

export type PersonName = Schema.Schema.Type<typeof PersonNameSchema>

export const PersonNameListSchema = Schema.Array(PersonNameSchema)
  .check(Schema.isMinLength(0), Schema.isMaxLength(5))
  .annotate({ description: 'The name of the person.' })
  .annotate({ identifier: 'person_name_list' })

export type PersonNameList = Schema.Schema.Type<typeof PersonNameListSchema>

export const CountryCodeSchema = Schema.String.check(
  Schema.isPattern(/^([A-Z]{2}|C2)$/),
  Schema.makeFilter((input) => [...input].length === 2, { expected: 'a string of 2 characters' }),
)
  .annotate({
    description:
      'The [two-character ISO 3166-1 code](/docs/api/reference/country-codes/) that identifies the country or region.<blockquote><strong>Note:</strong> The country code for Great Britain is <code>GB</code> and not <code>UK</code> as used in the top-level domain names for that country. Use the `C2` country code for China worldwide for comparable uncontrolled price (CUP) method, bank card, and cross-border transactions.</blockquote>',
  })
  .annotate({ identifier: 'country_code' })

export type CountryCode = Schema.Schema.Type<typeof CountryCodeSchema>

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
        'The first-order entity below a named building or location that represents the sub-premise. Usually a single building within a collection of buildings with a common name. Can be a flat, story, floor, room, or apartment.',
    }),
  ),
})
  .annotate({
    description:
      'The non-portable additional address details that are sometimes needed for compliance, risk, or other scenarios where fine-grain address information might be needed. Not portable with common third party and open source. Redundant with core fields.<br/>For example, `address_portable.address_line_1` is usually a combination of `address_details.street_number`, `street_name`, and `street_type`.',
  })
  .annotate({ identifier: 'address_details' })

export type AddressDetails = Schema.Schema.Type<typeof AddressDetailsSchema>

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
})
  .annotate({
    description:
      'The portable international postal address. Maps to [AddressValidationMetadata](https://github.com/googlei18n/libaddressinput/wiki/AddressValidationMetadata) and HTML 5.1 [Autofilling form controls: the autocomplete attribute](https://www.w3.org/TR/html51/sec-forms.html#autofilling-form-controls-the-autocomplete-attribute).',
  })
  .annotate({ identifier: 'address_portable' })

export type AddressPortable = Schema.Schema.Type<typeof AddressPortableSchema>

export const PersonAddressTypeSchema = Schema.Literal('HOME')
  .annotate({ description: 'The address type under which the provided address is tagged.' })
  .annotate({ identifier: 'person_address_type' })

export type PersonAddressType = Schema.Schema.Type<typeof PersonAddressTypeSchema>

export const PersonAddressDetailSchema = (() => {
  const M0 = AddressPortableSchema
  const M1 = Schema.Struct({
    type: Schema.optionalKey(
      PersonAddressTypeSchema.annotate({
        description: 'The address type under which this is classified.',
      }),
    ),
  })
  const M2 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ])
    .check(Schema.makeFilter((input) => ['type'].every((key) => key in input)))
    .annotate({ description: 'A simple postal address with coarse-grained fields.' })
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
})().annotate({ identifier: 'person_address_detail' })

export type PersonAddressDetail = Schema.Schema.Type<typeof PersonAddressDetailSchema>

export const PersonAddressDetailListSchema = Schema.Array(PersonAddressDetailSchema)
  .check(Schema.isMinLength(0), Schema.isMaxLength(5))
  .annotate({ description: 'The list of addresses associated with the person.' })
  .annotate({ identifier: 'person_address_detail_list' })

export type PersonAddressDetailList = Schema.Schema.Type<typeof PersonAddressDetailListSchema>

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
})
  .annotate({
    description:
      'The phone number in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en).',
  })
  .annotate({ identifier: 'phone' })

export type Phone = Schema.Schema.Type<typeof PhoneSchema>

export const PhoneTypeSchema = Schema.Literals(['FAX', 'HOME', 'MOBILE', 'OTHER', 'PAGER'])
  .annotate({ description: 'The phone type.' })
  .annotate({ identifier: 'phone_type' })

export type PhoneType = Schema.Schema.Type<typeof PhoneTypeSchema>

export const PersonPhoneDetailSchema = (() => {
  const M0 = PhoneSchema
  const M1 = Schema.Struct({
    type: Schema.optionalKey(
      PhoneTypeSchema.annotate({
        description: 'The type of phone number provided. For example, home, work, or mobile.',
      }),
    ),
  })
  const M2 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ])
    .check(Schema.makeFilter((input) => ['type'].every((key) => key in input)))
    .annotate({
      description:
        'The phone number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en).',
    })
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
})().annotate({ identifier: 'person_phone_detail' })

export type PersonPhoneDetail = Schema.Schema.Type<typeof PersonPhoneDetailSchema>

export const PersonPhoneDetailListSchema = Schema.Array(PersonPhoneDetailSchema)
  .check(Schema.isMinLength(0), Schema.isMaxLength(5))
  .annotate({ description: 'The list of phone numbers associated with the person.' })
  .annotate({ identifier: 'person_phone_detail_list' })

export type PersonPhoneDetailList = Schema.Schema.Type<typeof PersonPhoneDetailListSchema>

export const DateNoTimeSchema = Schema.String.check(
  Schema.isPattern(/^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])$/),
  Schema.makeFilter((input) => [...input].length === 10, { expected: 'a string of 10 characters' }),
)
  .annotate({
    description:
      'The stand-alone date, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). To represent special legal values, such as a date of birth, you should use dates with no associated time or time-zone data. Whenever possible, use the standard `date_time` type. This regular expression does not validate all dates. For example, February 31 is valid and nothing is known about leap years.',
  })
  .annotate({ identifier: 'date_no_time' })

export type DateNoTime = Schema.Schema.Type<typeof DateNoTimeSchema>

export const BirthDetailsSchema = Schema.Struct({
  date_of_birth: DateNoTimeSchema.annotate({
    description:
      'date of birth, fomrat [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6).',
  }),
})
  .annotate({ description: 'Date of birth data provided by the user' })
  .annotate({ identifier: 'birth_details' })

export type BirthDetails = Schema.Schema.Type<typeof BirthDetailsSchema>

export const LabelsSchema = Schema.String.annotate({ description: 'A document label.' }).annotate({
  identifier: 'labels',
})

export type Labels = Schema.Schema.Type<typeof LabelsSchema>

export const LabelsListSchema = Schema.Array(LabelsSchema)
  .check(Schema.isMinLength(1), Schema.isMaxLength(50))
  .annotate({
    description:
      'The document labels. A document could be classfied to multiple categories. For example, a bill document can be classfified as `BILL DOCUMENT` and `UTILITY DOCUMENT`.',
  })
  .annotate({ identifier: 'labels_list' })

export type LabelsList = Schema.Schema.Type<typeof LabelsListSchema>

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
)
  .annotate({
    description:
      'The date and time, in [Internet date and time format](https://tools.ietf.org/html/rfc3339#section-5.6). Seconds are required while fractional seconds are optional.<blockquote><strong>Note:</strong> The regular expression provides guidance but does not reject all invalid dates.</blockquote>',
  })
  .annotate({ identifier: 'date_time' })

export type DateTime = Schema.Schema.Type<typeof DateTimeSchema>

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
})
  .annotate({
    description:
      'The file reference. Can be a file in PayPal MediaServ, PayPal DMS, or another custom store.',
  })
  .annotate({ identifier: 'file_reference' })

export type FileReference = Schema.Schema.Type<typeof FileReferenceSchema>

export const FileReferenceListSchema = Schema.Array(FileReferenceSchema)
  .check(Schema.isMinLength(1), Schema.isMaxLength(50))
  .annotate({
    description:
      'The files contained in the document. For example, a document could be represented by a front page file and a back page file, etc.',
  })
  .annotate({ identifier: 'file_reference_list' })

export type FileReferenceList = Schema.Schema.Type<typeof FileReferenceListSchema>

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
})
  .annotate({
    description:
      'The request-related [HATEOAS link](/docs/api/reference/api-responses/#hateoas-links) information.',
  })
  .annotate({ identifier: 'link_description' })

export type LinkDescription = Schema.Schema.Type<typeof LinkDescriptionSchema>

export const LinkDescriptionListSchema = Schema.Array(LinkDescriptionSchema)
  .check(Schema.isMinLength(1), Schema.isMaxLength(10))
  .annotate({ description: 'The HATEOAS links.', readOnly: true })
  .annotate({ identifier: 'link_description_list' })

export type LinkDescriptionList = Schema.Schema.Type<typeof LinkDescriptionListSchema>

export const DocumentSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[0-9A-Z]+$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 20, {
        expected: 'a string of at most 20 characters',
      }),
    ).annotate({ description: 'The encrypted identifier for the document.', readOnly: true }),
  ),
  labels: Schema.optionalKey(LabelsListSchema),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[0-9A-Za-z_-]+$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ).annotate({ description: 'The file name.' }),
  ),
  identification_number: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9-]+$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ).annotate({
      description:
        'The number for the document. It is the ID number if the document is `ID CARD`, the passport number if the document is `PASSPORT`, etc.',
    }),
  ),
  issue_date: Schema.optionalKey(
    DateNoTimeSchema.annotate({ description: 'The issue date of the document.' }),
  ),
  expiry_date: Schema.optionalKey(
    DateNoTimeSchema.annotate({ description: 'The expire data of the document.' }),
  ),
  issuing_country_code: Schema.optionalKey(
    CountryCodeSchema.annotate({ description: 'The country code of the document.' }),
  ),
  files: Schema.optionalKey(FileReferenceListSchema),
  links: Schema.optionalKey(LinkDescriptionListSchema),
})
  .annotate({ description: 'The document object.' })
  .annotate({ identifier: 'document' })

export type Document = Schema.Schema.Type<typeof DocumentSchema>

export const PersonDocumentTypeSchema = Schema.Literals([
  'SOCIAL_SECURITY_NUMBER',
  'EMPLOYMENT_IDENTIFICATION_NUMBER',
  'TAX_IDENTIFICATION_NUMBER',
  'PASSPORT_NUMBER',
  'PENSION_FUND_ID',
  'MEDICAL_INSURANCE_ID',
  'CNPJ',
  'CPF',
  'PAN',
  'NATIONAL_ID_CARD',
])
  .annotate({ description: 'The type of documents.' })
  .annotate({ identifier: 'person_document_type' })

export type PersonDocumentType = Schema.Schema.Type<typeof PersonDocumentTypeSchema>

export const PersonDocumentSchema = (() => {
  const M0 = DocumentSchema
  const M1 = Schema.Struct({
    type: Schema.optionalKey(
      PersonDocumentTypeSchema.annotate({
        description: 'The actual type of the document. It could be `ID_CARD`, `PASSPORT`, etc.',
      }),
    ),
  })
  const M2 = Schema.Unknown.annotate({ description: 'The documents associated with the person.' })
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
})().annotate({ identifier: 'person_document' })

export type PersonDocument = Schema.Schema.Type<typeof PersonDocumentSchema>

export const PersonDocumentListSchema = Schema.Array(PersonDocumentSchema)
  .check(Schema.isMinLength(0), Schema.isMaxLength(20))
  .annotate({
    description:
      "A person's or party's related document data collected from the customer. For example SSN, ITIN, or business registration number collected from the user. <blockquote><strong>Note:</strong> This field is not applicable for POST [/v2/customer/partner-referrals](/docs/api/partner-referrals/v2/#partner-referrals_create) API calls.</blockquote>",
  })
  .annotate({ identifier: 'person_document_list' })

export type PersonDocumentList = Schema.Schema.Type<typeof PersonDocumentListSchema>

export const PersonSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[0-9A-Z]+$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 20, {
        expected: 'a string of at most 20 characters',
      }),
    ).annotate({ description: 'The encrypted party ID.', readOnly: true }),
  ),
  names: Schema.optionalKey(PersonNameListSchema),
  citizenship: Schema.optionalKey(
    CountryCodeSchema.annotate({ description: 'The citizenship country code of the person.' }),
  ),
  addresses: Schema.optionalKey(PersonAddressDetailListSchema),
  phones: Schema.optionalKey(PersonPhoneDetailListSchema),
  birth_details: Schema.optionalKey(
    BirthDetailsSchema.annotate({ description: "The person's birth details." }),
  ),
  documents: Schema.optionalKey(PersonDocumentListSchema),
})
  .annotate({ description: 'Details of the person or party.' })
  .annotate({ identifier: 'person' })

export type Person = Schema.Schema.Type<typeof PersonSchema>

export const IndividualOwnerTypeSchema = Schema.Literal('PRIMARY')
  .annotate({ description: 'Role of the person party played in the account.' })
  .annotate({ identifier: 'individual_owner_type' })

export type IndividualOwnerType = Schema.Schema.Type<typeof IndividualOwnerTypeSchema>

export const IndividualOwnerSchema = (() => {
  const M0 = PersonSchema
  const M1 = Schema.Struct({
    type: Schema.optionalKey(
      IndividualOwnerTypeSchema.annotate({
        description: 'The actual role of this user on the account, PRIMARY/SECONDARY.',
      }),
    ),
  })
  const M2 = Schema.Unknown.annotate({ description: 'The individual owner of the account.' })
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
})().annotate({ identifier: 'individual_owner' })

export type IndividualOwner = Schema.Schema.Type<typeof IndividualOwnerSchema>

export const IndividualOwnerListSchema = Schema.Array(IndividualOwnerSchema)
  .check(Schema.isMinLength(0), Schema.isMaxLength(2))
  .annotate({
    description:
      'List of owners in the account. There should be only one primary account owner which is mentioned in their role_type.',
  })
  .annotate({ identifier: 'individual_owner_list' })

export type IndividualOwnerList = Schema.Schema.Type<typeof IndividualOwnerListSchema>

export const BusinessTypeSchema = Schema.Literals([
  'ANY_OTHER_BUSINESS_ENTITY',
  'ASSOCIATION',
  'CORPORATION',
  'GENERAL_PARTNERSHIP',
  'GOVERNMENT',
  'INDIVIDUAL',
  'LIMITED_LIABILITY_PARTNERSHIP',
  'LIMITED_LIABILITY_PROPRIETORS',
  'LIMITED_LIABILITY_PRIVATE_CORPORATION',
  'LIMITED_PARTNERSHIP',
  'LIMITED_PARTNERSHIP_PRIVATE_CORPORATION',
  'NONPROFIT',
  'ONLY_BUY_OR_SEND_MONEY',
  'OTHER_CORPORATE_BODY',
  'PARTNERSHIP',
  'PRIVATE_PARTNERSHIP',
  'PROPRIETORSHIP',
  'PROPRIETORSHIP_CRAFTSMAN',
  'PROPRIETORY_COMPANY',
  'PRIVATE_CORPORATION',
  'PUBLIC_COMPANY',
  'PUBLIC_CORPORATION',
  'PUBLIC_PARTNERSHIP',
  'REGISTERED_COOPERATIVE',
])
  .annotate({ description: 'The business types classified' })
  .annotate({ identifier: 'business_type' })

export type BusinessType = Schema.Schema.Type<typeof BusinessTypeSchema>

export const BusinessSubTypeSchema = Schema.Literals([
  'ASSO_TYPE_INCORPORATED',
  'ASSO_TYPE_NON_INCORPORATED',
  'GOVT_TYPE_ENTITY',
  'GOVT_TYPE_EMANATION',
  'GOVT_TYPE_ESTD_COMM',
  'GOVT_TYPE_ESTD_FC',
  'GOVT_TYPE_ESTD_ST_TR',
])
  .annotate({ description: 'Sub classification of the business type' })
  .annotate({ identifier: 'business_sub_type' })

export type BusinessSubType = Schema.Schema.Type<typeof BusinessSubTypeSchema>

export const BusinessTypeInfoSchema = Schema.Struct({
  type: Schema.optionalKey(
    BusinessTypeSchema.annotate({
      description: 'Type of business entity like corporation, sole prop, governmental.',
    }),
  ),
  subtype: Schema.optionalKey(
    BusinessSubTypeSchema.annotate({ description: 'The sub classification of the business type.' }),
  ),
})
  .annotate({ description: 'The type and subtype of the business.' })
  .annotate({ identifier: 'business_type_info' })

export type BusinessTypeInfo = Schema.Schema.Type<typeof BusinessTypeInfoSchema>

export const BusinessIndustrySchema = Schema.Struct({
  category: Schema.String.check(
    Schema.isPattern(/^\d+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 20, {
      expected: 'a string of at most 20 characters',
    }),
  ).annotate({
    description:
      "The customer's business category code. PayPal uses industry standard seller category codes.",
  }),
  mcc_code: Schema.String.check(
    Schema.isPattern(/^\d+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 20, {
      expected: 'a string of at most 20 characters',
    }),
  ).annotate({
    description:
      "The customer's business seller category code. PayPal uses industry standard seller category codes.",
  }),
  subcategory: Schema.String.check(
    Schema.isPattern(/^\d+$/),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 20, {
      expected: 'a string of at most 20 characters',
    }),
  ).annotate({
    description:
      "The customer's business subcategory code. PayPal uses industry standard seller subcategory codes.",
  }),
})
  .annotate({ description: 'The category, subcategory and MCC code of the business.' })
  .annotate({ identifier: 'business_industry' })

export type BusinessIndustry = Schema.Schema.Type<typeof BusinessIndustrySchema>

export const BusinessNameSchema = Schema.Struct({
  business_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 300, {
        expected: 'a string of at most 300 characters',
      }),
    ).annotate({ description: 'Required. The business name of the party.' }),
  ),
})
  .annotate({ description: 'The business name of the party.' })
  .annotate({ identifier: 'business_name' })

export type BusinessName = Schema.Schema.Type<typeof BusinessNameSchema>

export const BusinessNameTypeSchema = Schema.Literals(['DOING_BUSINESS_AS', 'LEGAL_NAME'])
  .annotate({ description: 'Business name type' })
  .annotate({ identifier: 'business_name_type' })

export type BusinessNameType = Schema.Schema.Type<typeof BusinessNameTypeSchema>

export const BusinessNameDetailSchema = (() => {
  const M0 = BusinessNameSchema
  const M1 = Schema.Struct({
    type: Schema.optionalKey(
      BusinessNameTypeSchema.annotate({
        description: 'The type of business name. For example, trading name.',
      }),
    ),
  })
  const M2 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ])
    .check(Schema.makeFilter((input) => ['type'].every((key) => key in input)))
    .annotate({ description: 'Name of the business provided.' })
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
})().annotate({ identifier: 'business_name_detail' })

export type BusinessNameDetail = Schema.Schema.Type<typeof BusinessNameDetailSchema>

export const BusinessNameDetailListSchema = Schema.Array(BusinessNameDetailSchema)
  .check(Schema.isMinLength(0), Schema.isMaxLength(5))
  .annotate({ description: 'Name of the business.' })
  .annotate({ identifier: 'business_name_detail_list' })

export type BusinessNameDetailList = Schema.Schema.Type<typeof BusinessNameDetailListSchema>

export const EmailAddressSchema = Schema.String.check(
  Schema.isPattern(/^.+@[^"\-].+$/),
  Schema.makeFilter((input) => [...input].length >= 3, {
    expected: 'a string of at least 3 characters',
  }),
  Schema.makeFilter((input) => [...input].length <= 254, {
    expected: 'a string of at most 254 characters',
  }),
)
  .annotate({
    description:
      'The internationalized email address.<blockquote><strong>Note:</strong> Up to 64 characters are allowed before and 255 characters are allowed after the <code>@</code> sign. However, the generally accepted maximum length for an email address is 254 characters. The pattern verifies that an unquoted <code>@</code> sign exists.</blockquote>',
  })
  .annotate({ identifier: 'email_address' })

export type EmailAddress = Schema.Schema.Type<typeof EmailAddressSchema>

export const EmailSchema = Schema.Struct({
  type: Schema.Literal('CUSTOMER_SERVICE').annotate({
    description: 'The role of the email address.',
  }),
  email: EmailAddressSchema,
})
  .annotate({ description: 'An email address at which the person or business can be contacted.' })
  .annotate({ identifier: 'email' })

export type Email = Schema.Schema.Type<typeof EmailSchema>

export const EmailListSchema = Schema.Array(EmailSchema)
  .check(Schema.isMinLength(0), Schema.isMaxLength(5))
  .annotate({ description: 'Email addresses of the business.' })
  .annotate({ identifier: 'email_list' })

export type EmailList = Schema.Schema.Type<typeof EmailListSchema>

export const BusinessAddressTypeSchema = Schema.Literal('WORK')
  .annotate({ description: 'Address type under which the provided address is tagged' })
  .annotate({ identifier: 'business_address_type' })

export type BusinessAddressType = Schema.Schema.Type<typeof BusinessAddressTypeSchema>

export const BusinessAddressDetailSchema = (() => {
  const M0 = AddressPortableSchema
  const M1 = Schema.Struct({
    type: Schema.optionalKey(
      BusinessAddressTypeSchema.annotate({
        description:
          'The address type under which this is classified. For example, shipping or dropoff.',
      }),
    ),
  })
  const M2 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ])
    .check(Schema.makeFilter((input) => ['type'].every((key) => key in input)))
    .annotate({ description: 'A simple postal address with coarse-grained fields.' })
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
})().annotate({ identifier: 'business_address_detail' })

export type BusinessAddressDetail = Schema.Schema.Type<typeof BusinessAddressDetailSchema>

export const BusinessAddressDetailListSchema = Schema.Array(BusinessAddressDetailSchema)
  .check(Schema.isMinLength(0), Schema.isMaxLength(5))
  .annotate({ description: 'List of addresses associated with the business entity.' })
  .annotate({ identifier: 'business_address_detail_list' })

export type BusinessAddressDetailList = Schema.Schema.Type<typeof BusinessAddressDetailListSchema>

export const BusinessPhoneTypeSchema = Schema.Literals(['CUSTOMER_SERVICE', 'BUSINESS'])
  .annotate({
    description: 'The type of phone number provided. For example, home, work, or mobile.',
  })
  .annotate({ identifier: 'business_phone_type' })

export type BusinessPhoneType = Schema.Schema.Type<typeof BusinessPhoneTypeSchema>

export const BusinessPhoneDetailSchema = (() => {
  const M0 = PhoneSchema
  const M1 = Schema.Struct({
    type: Schema.optionalKey(
      BusinessPhoneTypeSchema.annotate({
        description: 'The type of phone number provided. For example, home, work, or mobile.',
      }),
    ),
  })
  const M2 = Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ])
    .check(Schema.makeFilter((input) => ['type'].every((key) => key in input)))
    .annotate({
      description:
        'The phone number, in its canonical international [E.164 numbering plan format](https://www.itu.int/rec/T-REC-E.164/en).',
    })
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
})().annotate({ identifier: 'business_phone_detail' })

export type BusinessPhoneDetail = Schema.Schema.Type<typeof BusinessPhoneDetailSchema>

export const BusinessPhoneDetailListSchema = Schema.Array(BusinessPhoneDetailSchema)
  .check(Schema.isMinLength(0), Schema.isMaxLength(5))
  .annotate({ description: 'List of phone number associated with the business.' })
  .annotate({ identifier: 'business_phone_detail_list' })

export type BusinessPhoneDetailList = Schema.Schema.Type<typeof BusinessPhoneDetailListSchema>

export const BusinessDocumentTypeSchema = Schema.Literals([
  'SOCIAL_SECURITY_NUMBER',
  'EMPLOYMENT_IDENTIFICATION_NUMBER',
  'TAX_IDENTIFICATION_NUMBER',
  'PASSPORT_NUMBER',
  'PENSION_FUND_ID',
  'MEDICAL_INSURANCE_ID',
  'CNPJ',
  'CPF',
  'PAN',
  'BUSINESS_REGISTRATION',
])
  .annotate({ description: 'The type of documents.' })
  .annotate({ identifier: 'business_document_type' })

export type BusinessDocumentType = Schema.Schema.Type<typeof BusinessDocumentTypeSchema>

export const BusinessDocumentSchema = (() => {
  const M0 = DocumentSchema
  const M1 = Schema.Struct({
    type: Schema.optionalKey(
      BusinessDocumentTypeSchema.annotate({ description: 'The actual type of the document.' }),
    ),
  })
  const M2 = Schema.Unknown.annotate({ description: 'The documents associated with the business.' })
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
})().annotate({ identifier: 'business_document' })

export type BusinessDocument = Schema.Schema.Type<typeof BusinessDocumentSchema>

export const BusinessDocumentListSchema = Schema.Array(BusinessDocumentSchema)
  .check(Schema.isMinLength(0), Schema.isMaxLength(20))
  .annotate({
    description:
      'Business Party related Document data collected from the customer.. For example SSN, ITIN, Business registration number that were collected from the user.',
  })
  .annotate({ identifier: 'business_document_list' })

export type BusinessDocumentList = Schema.Schema.Type<typeof BusinessDocumentListSchema>

export const BusinessSchema = Schema.Struct({
  business_type: Schema.optionalKey(
    BusinessTypeInfoSchema.annotate({
      description:
        'Information related to the business like the nature of business, started date etc.',
    }),
  ),
  business_industry: Schema.optionalKey(
    BusinessIndustrySchema.annotate({
      description:
        'Information related to the business like the nature of business, started date etc.',
    }),
  ),
  business_incorporation: Schema.optionalKey(
    Schema.Struct({
      incorporation_country_code: Schema.optionalKey(
        CountryCodeSchema.annotate({ description: 'The incorporation country code.' }),
      ),
      incorporation_date: Schema.optionalKey(
        DateNoTimeSchema.annotate({ description: 'date of incorporation' }),
      ),
    }).annotate({ description: 'Business incorporation information.' }),
  ),
  names: Schema.optionalKey(BusinessNameDetailListSchema),
  emails: Schema.optionalKey(EmailListSchema),
  website: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ).annotate({ description: 'Website of the business.' }),
  ),
  addresses: Schema.optionalKey(BusinessAddressDetailListSchema),
  phones: Schema.optionalKey(BusinessPhoneDetailListSchema),
  documents: Schema.optionalKey(BusinessDocumentListSchema),
}).annotate({ identifier: 'business' })

export type Business = Schema.Schema.Type<typeof BusinessSchema>

export const PercentageSchema = Schema.String.check(
  Schema.isPattern(/^((-?[0-9]+)|(-?([0-9]+)?[.][0-9]+))$/),
)
  .annotate({
    description:
      'The percentage, as a fixed-point, signed decimal number. For example, define a 19.99% interest rate as `19.99`.',
  })
  .annotate({ identifier: 'percentage' })

export type Percentage = Schema.Schema.Type<typeof PercentageSchema>

export const IndividualBeneficialOwnerSchema = (() => {
  const M0 = PersonSchema
  const M1 = Schema.Struct({
    percentage_of_ownership: Schema.optionalKey(
      PercentageSchema.annotate({
        description: 'The percentage of shares this person owns in the company.',
      }),
    ),
  })
  const M2 = Schema.Unknown.annotate({ description: 'The individual owner of the account.' })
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
})().annotate({ identifier: 'individual_beneficial_owner' })

export type IndividualBeneficialOwner = Schema.Schema.Type<typeof IndividualBeneficialOwnerSchema>

export const IndividualBeneficialOwnerListSchema = Schema.Array(IndividualBeneficialOwnerSchema)
  .check(Schema.isMinLength(0), Schema.isMaxLength(5))
  .annotate({ description: 'Individual beneficial owners.' })
  .annotate({ identifier: 'individual_beneficial_owner_list' })

export type IndividualBeneficialOwnerList = Schema.Schema.Type<
  typeof IndividualBeneficialOwnerListSchema
>

export const BusinessBeneficialOwnerSchema = (() => {
  const M0 = BusinessSchema
  const M1 = Schema.Struct({
    percentage_of_ownership: Schema.optionalKey(
      PercentageSchema.annotate({
        description: 'The percentage of shares this person owns in the company.',
      }),
    ),
  })
  const M2 = Schema.Unknown.annotate({
    description: 'The business beneficial owner of the account.',
  })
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
})().annotate({ identifier: 'business_beneficial_owner' })

export type BusinessBeneficialOwner = Schema.Schema.Type<typeof BusinessBeneficialOwnerSchema>

export const BusinessBeneficialOwnerListSchema = Schema.Array(BusinessBeneficialOwnerSchema)
  .check(Schema.isMinLength(0), Schema.isMaxLength(5))
  .annotate({ description: 'Business beneficial owners.' })
  .annotate({ identifier: 'business_beneficial_owner_list' })

export type BusinessBeneficialOwnerList = Schema.Schema.Type<
  typeof BusinessBeneficialOwnerListSchema
>

export const BeneficialOwnersSchema = Schema.Struct({
  individual_beneficial_owners: Schema.optionalKey(IndividualBeneficialOwnerListSchema),
  business_beneficial_owners: Schema.optionalKey(BusinessBeneficialOwnerListSchema),
})
  .annotate({ description: 'Beneficial owners of the entity.' })
  .annotate({ identifier: 'beneficial_owners' })

export type BeneficialOwners = Schema.Schema.Type<typeof BeneficialOwnersSchema>

export const CurrencyCodeSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length === 3, { expected: 'a string of 3 characters' }),
)
  .annotate({
    description:
      'The [three-character ISO-4217 currency code](/docs/integration/direct/rest/currency-codes/) that identifies the currency.',
  })
  .annotate({ identifier: 'currency_code' })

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
      'The value, which might be:<ul><li>An integer for currencies like `JPY` that are not typically fractional.</li><li>A decimal fraction for currencies like `TND` that are subdivided into thousandths.</li></ul>For the required number of decimal places for a currency code, see [Currency Codes](/docs/integration/direct/rest/currency-codes/).',
  }),
})
  .annotate({
    description:
      'The currency and amount for a financial transaction, such as a balance or payment due.',
  })
  .annotate({ identifier: 'money' })

export type Money = Schema.Schema.Type<typeof MoneySchema>

export const CurrencyRangeSchema = Schema.StructWithRest(
  Schema.Struct({
    minimum_amount: Schema.optionalKey(
      MoneySchema.annotate({ description: 'The minimum inclusive amount for the range.' }),
    ),
    maximum_amount: Schema.optionalKey(
      MoneySchema.annotate({ description: 'The maximum inclusive amount for the range.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['minimum_amount', 'maximum_amount'].includes(key)),
    ),
  )
  .annotate({
    description:
      'The currency range, from the minimum inclusive amount to the maximum inclusive amount.',
  })
  .annotate({ identifier: 'currency_range' })

export type CurrencyRange = Schema.Schema.Type<typeof CurrencyRangeSchema>

export const PurposeCodeEnumSchema = Schema.Literals([
  'P0104',
  'P0301',
  'P0801',
  'P0802',
  'P0803',
  'P0805',
  'P0806',
  'P0902',
  'P1004',
  'P1005',
  'P1006',
  'P1007',
  'P1008',
  'P1009',
])
  .annotate({
    description:
      'The purpose code. Required only for India. For more information, see the Reserve Bank Of India web site. Value is:<ul><li><code>P0104</code>. Cross border delivery of goods and services.</li><li><code>P0301</code>. Business related travel purchase.</li><li><code>P0801</code>. Hardware consulting.</li><li><code>P0802</code>. Software consulting.</li><li><code>P0803</code>. Data processing consulting.</li><li><code>P0805</code>. Freelance journalism.</li><li><code>P0806</code>. Other information services.</li><li><code>P0902</code>. Licensing revenues.</li><li><code>P1004</code>. Legal.</li><li><code>P1005</code>. Accounting and tax.</li><li><code>P1006</code>. Business and management consultancy.</li><li><code>P1007</code>. Advertising and market research.</li><li><code>P1008</code>. Research and development.</li><li><code>P1009</code>. Architectural services.</li></ul>',
  })
  .annotate({ identifier: 'purpose_code_enum' })

export type PurposeCodeEnum = Schema.Schema.Type<typeof PurposeCodeEnumSchema>

export const BusinessEntitySchema = (() => {
  const M0 = BusinessSchema.annotate({ description: 'Common business information section.' })
  const M1 = Schema.Unknown.annotate({ description: 'Common business information section.' })
  const M2 = Schema.Struct({
    beneficial_owners: Schema.optionalKey(
      BeneficialOwnersSchema.annotate({
        description:
          'List of beneficial owners part of the entity. They can be either a Person or a business entity.',
      }),
    ),
    annual_sales_volume_range: Schema.optionalKey(
      CurrencyRangeSchema.annotate({
        description: 'The range for the total annual sales volume of the business.',
      }),
    ),
    average_monthly_volume_range: Schema.optionalKey(
      CurrencyRangeSchema.annotate({
        description: 'The range for the average monthly volume of the business.',
      }),
    ),
    purpose_code: Schema.optionalKey(
      Schema.Unknown.annotate({ description: "The account's purpose code." }),
    ),
    business_description: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ).annotate({
        description: 'The business goals description. For example, a mission statement.',
      }),
    ),
  }).annotate({ description: 'Additional business information section.' })
  const M3 = Schema.Unknown.annotate({ description: 'The business entity of the account.' })
  const isAll = (
    input: unknown,
  ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type & typeof M3.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input) && Schema.is(M3)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
          Schema.decodeUnknownEffect(M3)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'business_entity' })

export type BusinessEntity = Schema.Schema.Type<typeof BusinessEntitySchema>

export const AccountSchema = Schema.Struct({
  individual_owners: Schema.optionalKey(IndividualOwnerListSchema),
  business_entity: Schema.optionalKey(
    BusinessEntitySchema.annotate({ description: 'Business entity of the account.' }),
  ),
})
  .annotate({
    description: 'Common account object to hold the account related details of the customer.',
  })
  .annotate({ identifier: 'account' })

export type Account = Schema.Schema.Type<typeof AccountSchema>

export const IdentifierSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.optionalKey(
      Schema.Literals([
        'BANK_CODE',
        'BI_CODE',
        'BRANCH_CODE',
        'ROUTING_NUMBER_1',
        'ROUTING_NUMBER_2',
        'ROUTING_NUMBER_3',
        'SWIFT_CODE',
        'BRANCH_CODE',
        'INTERMEDIARY_SWIFT_CODE',
        'BBAN',
        'BBAN_ENCRYPTED',
        'BBAN_HMAC',
        'AGGREGATOR_YODLEE',
      ]).annotate({ description: 'The bank account ID type.' }),
    ),
    value: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(/^[A-Za-z0-9-_.+\/ =]+/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 125, {
          expected: 'a string of at most 125 characters',
        }),
      ).annotate({ description: 'The value of account identifier.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['type', 'value'].includes(key)),
    ),
  )
  .annotate({ description: 'The bank account ID. An ID with `ROUTING_NUMBER_1` is required.' })
  .annotate({ identifier: 'identifier' })

export type Identifier = Schema.Schema.Type<typeof IdentifierSchema>

export const IdentifierListSchema = Schema.Array(IdentifierSchema)
  .check(Schema.isMinLength(0), Schema.isMaxLength(20))
  .annotate({
    description:
      'An array of instrument institute attributes. Used with the account number to uniquely identify the instrument. Value is:<ul><li>For banks with IBAN information, the IBAN number.</li><li>For banks with BBAN information, the BBAN number.</li><li>For banks with both IBAN and BBAN information, the IBAN number.</li></ul>',
  })
  .annotate({ identifier: 'identifier_list' })

export type IdentifierList = Schema.Schema.Type<typeof IdentifierListSchema>

export const CountryCode2Schema = Schema.String.check(
  Schema.isPattern(/^([A-Z]{2}|C2)$/),
  Schema.makeFilter((input) => [...input].length === 2, { expected: 'a string of 2 characters' }),
)
  .annotate({
    description:
      'The [two-character ISO 3166-1 code](/docs/integration/direct/rest/country-codes/) that identifies the country or region.<blockquote><strong>Note:</strong> The country code for Great Britain is <code>GB</code> and not <code>UK</code> as used in the top-level domain names for that country. Use the `C2` country code for China worldwide for comparable uncontrolled price (CUP) method, bank card, and cross-border transactions.</blockquote>',
  })
  .annotate({ identifier: 'country_code-2' })

export type CountryCode2 = Schema.Schema.Type<typeof CountryCode2Schema>

export const MandateSchema = Schema.StructWithRest(
  Schema.Struct({
    accepted: Schema.Boolean.annotate({ description: 'Whether mandate was accepted or not.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['accepted'].includes(key))),
  )
  .annotate({ description: 'Seller’s consent to operate on this financial instrument.' })
  .annotate({ identifier: 'mandate' })

export type Mandate = Schema.Schema.Type<typeof MandateSchema>

export const BankSchema = Schema.StructWithRest(
  Schema.Struct({
    nick_name: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(/^[0-9A-Za-z_-]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ).annotate({ description: "The user-provided short name for the user's bank account." }),
    ),
    account_number: Schema.String.check(
      Schema.isPattern(/\d+/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ).annotate({ description: 'The bank account number.' }),
    account_type: Schema.Literals(['CHECKING', 'SAVINGS']).annotate({
      description: 'The type of bank account.',
    }),
    currency_code: Schema.optionalKey(
      CurrencyCodeSchema.annotate({
        description: 'The primary currency code of the bank account.',
      }),
    ),
    identifiers: Schema.optionalKey(IdentifierListSchema),
    branch_location: Schema.optionalKey(
      Schema.Struct({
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
        admin_area_2: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 120, {
              expected: 'a string of at most 120 characters',
            }),
          ).annotate({
            description: 'A city, town, or village. Smaller than `admin_area_level_1`.',
          }),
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
        country_code: CountryCode2Schema,
      }).annotate({
        description:
          'The portable international postal address. Maps to [AddressValidationMetadata](https://github.com/googlei18n/libaddressinput/wiki/AddressValidationMetadata) and HTML 5.1 [Autofilling form controls: the autocomplete attribute](https://www.w3.org/TR/html51/sec-forms.html#autofilling-form-controls-the-autocomplete-attribute).',
      }),
    ),
    mandate: Schema.optionalKey(
      MandateSchema.annotate({ description: 'Mandate for this bank account.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'nick_name',
          'account_number',
          'account_type',
          'currency_code',
          'identifiers',
          'branch_location',
          'mandate',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'The bank account information.' })
  .annotate({ identifier: 'bank' })

export type Bank = Schema.Schema.Type<typeof BankSchema>

export const BankListSchema = Schema.Array(BankSchema)
  .check(Schema.isMinLength(0), Schema.isMaxLength(5))
  .annotate({ description: 'An array of banks attached to this managed account.' })
  .annotate({ identifier: 'bank_list' })

export type BankList = Schema.Schema.Type<typeof BankListSchema>

export const BillingExperiencePreferenceSchema = Schema.StructWithRest(
  Schema.Struct({
    experience_id: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9-]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 20, {
          expected: 'a string of at most 20 characters',
        }),
      ).annotate({ description: 'The ID of the payment web experience profile.' }),
    ),
    billing_context_set: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indicates whether the partner has already displayed the billing context to the seller.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['experience_id', 'billing_context_set'].includes(key)),
    ),
  )
  .annotate({
    description: 'The preference that customizes the billing experience of the customer.',
  })
  .annotate({ identifier: 'billing_experience_preference' })

export type BillingExperiencePreference = Schema.Schema.Type<
  typeof BillingExperiencePreferenceSchema
>

export const BillingAgreementSchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(/^.+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 125, {
          expected: 'a string of at most 125 characters',
        }),
      ).annotate({ description: 'The billing agreement description.' }),
    ),
    billing_experience_preference: Schema.optionalKey(BillingExperiencePreferenceSchema),
    merchant_custom_data: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9-]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 125, {
          expected: 'a string of at most 125 characters',
        }),
      ).annotate({ description: 'The custom data for the billing agreement.' }),
    ),
    approval_url: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => URL.canParse(input)),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 125, {
          expected: 'a string of at most 125 characters',
        }),
      ).annotate({
        description: 'The URL to which to redirect seller to accept the billing agreement.',
      }),
    ),
    ec_token: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(/^[0-9A-Z_-]+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ).annotate({ description: 'The billing agreement token for the agreement.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'description',
          'billing_experience_preference',
          'merchant_custom_data',
          'approval_url',
          'ec_token',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description: 'The details of the billing agreement between the partner and a seller.',
  })
  .annotate({ identifier: 'billing_agreement' })

export type BillingAgreement = Schema.Schema.Type<typeof BillingAgreementSchema>

export const CapabilitiesSchema = Schema.Literals([
  'PAYPAL_WALLET_VAULTING_ADVANCED',
  'PAY_UPON_INVOICE',
  'APPLE_PAY',
  'GOOGLE_PAY',
])
  .annotate({
    description:
      'Optional capabilities of the selected PayPal product for which the customer is being onboarded.',
  })
  .annotate({ identifier: 'capabilities' })

export type Capabilities = Schema.Schema.Type<typeof CapabilitiesSchema>

export const CapabilitiesListSchema = Schema.Array(CapabilitiesSchema)
  .check(Schema.isMinLength(1), Schema.isMaxLength(5))
  .annotate({
    description:
      'An array of capabilities which the partner wants to enable for the selected products. Supported only when products are specified.',
  })
  .annotate({ identifier: 'capabilities_list' })

export type CapabilitiesList = Schema.Schema.Type<typeof CapabilitiesListSchema>

export const ClassicApiIntegrationSchema = Schema.StructWithRest(Schema.Struct({}), [
  Schema.Record(Schema.String, Schema.Unknown),
])
  .check(Schema.makeFilter((input) => Object.keys(input).length === 0))
  .annotate({ description: 'The integration details for PayPal CLASSIC endpoints.' })
  .annotate({ identifier: 'classic_api_integration' })

export type ClassicApiIntegration = Schema.Schema.Type<typeof ClassicApiIntegrationSchema>

export const CurrencyCode2Schema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length === 3, { expected: 'a string of 3 characters' }),
)
  .annotate({
    description:
      'The [three-character ISO-4217 currency code](/docs/api/reference/currency-codes/) that identifies the currency.',
  })
  .annotate({ identifier: 'currency_code-2' })

export type CurrencyCode2 = Schema.Schema.Type<typeof CurrencyCode2Schema>

export const CurrencyCodeListSchema = Schema.Array(CurrencyCode2Schema)
  .check(Schema.isMinLength(1), Schema.isMaxLength(50))
  .annotate({ description: 'Requested Currencies for a Transfer Method.' })
  .annotate({ identifier: 'currency_code_list' })

export type CurrencyCodeList = Schema.Schema.Type<typeof CurrencyCodeListSchema>

export const TransferMethodSchema = Schema.StructWithRest(
  Schema.Struct({
    transfer_method_type: Schema.optionalKey(
      Schema.Literals(['BANK_ACCOUNT', 'PAYPAL', 'VENMO', 'WIRE_ACCOUNT']).annotate({
        description: 'Transfer Method type.',
      }),
    ),
    currencies: Schema.optionalKey(CurrencyCodeListSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['transfer_method_type', 'currencies'].includes(key)),
    ),
  )
  .annotate({ description: 'Requested transfer method and currency for a country.' })
  .annotate({ identifier: 'transfer_method' })

export type TransferMethod = Schema.Schema.Type<typeof TransferMethodSchema>

export const TransferMethodListSchema = Schema.Array(TransferMethodSchema)
  .check(Schema.isMinLength(1), Schema.isMaxLength(50))
  .annotate({ description: 'Requested transfer method and currency for a country.' })
  .annotate({ identifier: 'transfer_method_list' })

export type TransferMethodList = Schema.Schema.Type<typeof TransferMethodListSchema>

export const CountryTransferMethodCurrencySelectionSchema = Schema.StructWithRest(
  Schema.Struct({
    country: Schema.optionalKey(CountryCodeSchema.annotate({ description: 'Country.' })),
    transfer_methods: Schema.optionalKey(TransferMethodListSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['country', 'transfer_methods'].includes(key)),
    ),
  )
  .annotate({ description: 'Requested country, transfer method and currency.' })
  .annotate({ identifier: 'country_transfer_method_currency_selection' })

export type CountryTransferMethodCurrencySelection = Schema.Schema.Type<
  typeof CountryTransferMethodCurrencySelectionSchema
>

export const CountryTransferMethodCurrencySelectionListSchema = Schema.Array(
  CountryTransferMethodCurrencySelectionSchema,
)
  .check(Schema.isMinLength(1), Schema.isMaxLength(50))
  .annotate({ description: 'Requested country, transfer method and currency.' })
  .annotate({ identifier: 'country_transfer_method_currency_selection_list' })

export type CountryTransferMethodCurrencySelectionList = Schema.Schema.Type<
  typeof CountryTransferMethodCurrencySelectionListSchema
>

export const DefinitionsLinkDescriptionListSchema = Schema.Array(LinkDescriptionSchema)
  .check(Schema.isMinLength(1), Schema.isMaxLength(10))
  .annotate({
    description: 'An array of request-related [HATEOAS links](/docs/api/overview/#hateoas-links).',
    readOnly: true,
  })
  .annotate({ identifier: 'definitions-link_description_list' })

export type DefinitionsLinkDescriptionList = Schema.Schema.Type<
  typeof DefinitionsLinkDescriptionListSchema
>

export const CreateReferralDataResponseSchema = Schema.Struct({
  links: Schema.optionalKey(DefinitionsLinkDescriptionListSchema),
})
  .annotate({ description: 'The shared referral data.' })
  .annotate({ identifier: 'create_referral_data_response' })

export type CreateReferralDataResponse = Schema.Schema.Type<typeof CreateReferralDataResponseSchema>

export const DependentProcessSchema = Schema.Unknown.annotate({ identifier: 'dependent_process' })

export type DependentProcess = Schema.Schema.Type<typeof DependentProcessSchema>

export const DependentProcessListSchema = Schema.Array(DependentProcessSchema)
  .check(Schema.isMinLength(1), Schema.isMaxLength(5))
  .annotate({ description: 'An array of dependent processes.' })
  .annotate({ identifier: 'dependent_process_list' })

export type DependentProcessList = Schema.Schema.Type<typeof DependentProcessListSchema>

export const ErrorLocationSchema = Schema.Literals(['body', 'path', 'query'])
  .pipe(Schema.withDecodingDefault(Effect.succeed('body')))
  .annotate({
    description:
      'The location of the field that caused the error. Value is `body`, `path`, or `query`.',
  })
  .annotate({ identifier: 'error_location' })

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
})
  .annotate({ description: 'The error details. Required for client-side `4XX` errors.' })
  .annotate({ identifier: 'error_details' })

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
})
  .annotate({
    description:
      'The request-related [HATEOAS link](/api/rest/responses/#hateoas-links) information.',
  })
  .annotate({ identifier: 'error_link_description' })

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
})
  .annotate({
    description: 'Request is not well-formed, syntactically incorrect, or violates schema.',
  })
  .annotate({ identifier: 'error_400' })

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
})
  .annotate({
    description:
      'Authentication failed due to missing Authorization header, or invalid authentication credentials.',
  })
  .annotate({ identifier: 'error_401' })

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
})
  .annotate({
    description:
      'The client is not authorized to access this resource, although it may have valid credentials. ',
  })
  .annotate({ identifier: 'error_403' })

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
})
  .annotate({
    description:
      'The server has not found anything matching the request URI. This either means that the URI is incorrect or the resource is not available.',
  })
  .annotate({ identifier: 'error_404' })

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
})
  .annotate({ description: 'The server has detected a conflict while processing this request.' })
  .annotate({ identifier: 'error_409' })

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
})
  .annotate({ description: "The server does not support the request payload's media type." })
  .annotate({ identifier: 'error_415' })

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
})
  .annotate({
    description:
      'The requested action cannot be performed and may require interaction with APIs or processes outside of the current request. This is distinct from a 500 response in that there are no systemic problems limiting the API from performing the request.',
  })
  .annotate({ identifier: 'error_422' })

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
})
  .annotate({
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
  .annotate({ identifier: 'error_500' })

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
})
  .annotate({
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
  .annotate({ identifier: 'error_503' })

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
])
  .annotate({ description: 'The default error response.' })
  .annotate({ identifier: 'error_default' })

export type ErrorDefault = Schema.Schema.Type<typeof ErrorDefaultSchema>

export const FinancialInstrumentsSchema = Schema.StructWithRest(
  Schema.Struct({ banks: Schema.optionalKey(BankListSchema) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['banks'].includes(key))))
  .annotate({ description: 'Financial instruments attached to this account.' })
  .annotate({ identifier: 'financial_instruments' })

export type FinancialInstruments = Schema.Schema.Type<typeof FinancialInstrumentsSchema>

export const RestEndpointFeaturesEnumSchema = Schema.Literals([
  'PAYOUTS',
  'PAYMENT',
  'REFUND',
  'FUTURE_PAYMENT',
  'DIRECT_PAYMENT',
  'PARTNER_FEE',
  'DELAY_FUNDS_DISBURSEMENT',
  'READ_SELLER_DISPUTE',
  'UPDATE_SELLER_DISPUTE',
  'ADVANCED_TRANSACTIONS_SEARCH',
  'SWEEP_FUNDS_EXTERNAL_SINK',
  'ACCESS_MERCHANT_INFORMATION',
  'TRACKING_SHIPMENT_READWRITE',
  'INVOICE_READ_WRITE',
  'DISPUTE_READ_BUYER',
  'UPDATE_CUSTOMER_DISPUTES',
  'VAULT',
  'BILLING_AGREEMENT',
  'WITHDRAWALS',
  'LINKED_FINANCIAL_INSTRUMENTS',
  'USER_PROFILE',
  'TRANSACTION_RISK_DATA',
  'PAYPAL_BALANCE',
  'EXCHANGE_CURRENCY',
])
  .annotate({ description: 'The REST endpoint.' })
  .annotate({ identifier: 'rest_endpoint_features_enum' })

export type RestEndpointFeaturesEnum = Schema.Schema.Type<typeof RestEndpointFeaturesEnumSchema>

export const RestEndpointFeaturesEnumListSchema = Schema.Array(RestEndpointFeaturesEnumSchema)
  .annotate({
    description:
      'An array of features that partner can access, or use, in PayPal on behalf of the seller. The seller grants permission for these features to the partner.',
  })
  .annotate({ identifier: 'rest_endpoint_features_enum_list' })

export type RestEndpointFeaturesEnumList = Schema.Schema.Type<
  typeof RestEndpointFeaturesEnumListSchema
>

export const FirstPartyDetailsSchema = Schema.Struct({
  features: RestEndpointFeaturesEnumListSchema,
  seller_nonce: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9-_:]+$/),
    Schema.makeFilter((input) => [...input].length >= 44, {
      expected: 'a string of at least 44 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  ).annotate({
    description:
      'S256 - The code verifier must be high-entropy cryptographic random string with a byte length of 43-128 range.',
  }),
})
  .annotate({ description: 'The integration details for PayPal first party REST endpoints.' })
  .annotate({ identifier: 'first_party_details' })

export type FirstPartyDetails = Schema.Schema.Type<typeof FirstPartyDetailsSchema>

export const RestApiIntegrationRestEndpointFeaturesEnumListSchema = Schema.Array(
  RestEndpointFeaturesEnumSchema,
)
  .check(Schema.isMinLength(0), Schema.isMaxLength(20))
  .annotate({
    description:
      'An array of features that partner can access, or use, in PayPal on behalf of the seller. The seller grants permission for these features to the partner.',
  })
  .annotate({ identifier: 'rest_api_integration_rest_endpoint_features_enum_list' })

export type RestApiIntegrationRestEndpointFeaturesEnumList = Schema.Schema.Type<
  typeof RestApiIntegrationRestEndpointFeaturesEnumListSchema
>

export const SignupModeSchema = Schema.Literal('VERIFY_WITH_PAYPAL')
  .annotate({ description: 'Signup Mode to be used for sellers for third party integration.' })
  .annotate({ identifier: 'signup_mode' })

export type SignupMode = Schema.Schema.Type<typeof SignupModeSchema>

export const ThirdPartyDetailsSchema = Schema.Struct({
  features: Schema.optionalKey(RestApiIntegrationRestEndpointFeaturesEnumListSchema),
  signup_mode: Schema.optionalKey(SignupModeSchema),
  organization: Schema.optionalKey(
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
        'The organization to which the account will belong in the partner’s hierarchy, as a path.',
    }),
  ),
})
  .annotate({ description: 'The integration details for PayPal REST endpoints.' })
  .annotate({ identifier: 'third_party_details' })

export type ThirdPartyDetails = Schema.Schema.Type<typeof ThirdPartyDetailsSchema>

export const RestApiIntegrationSchema = Schema.Struct({
  integration_method: Schema.Literals(['BRAINTREE', 'PAYPAL', 'SDK'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('PAYPAL')))
    .annotate({ description: 'The REST-credential integration method.' }),
  integration_type: Schema.Literals(['FIRST_PARTY', 'THIRD_PARTY']).annotate({
    description:
      'The type of REST-endpoint integration. To integrate with Braintree v.zero for PayPal REST endpoints, specify `third_party_details`.',
  }),
  first_party_details: Schema.optionalKey(FirstPartyDetailsSchema),
  third_party_details: Schema.optionalKey(ThirdPartyDetailsSchema),
})
  .annotate({ description: 'The integration details for PayPal REST endpoints.' })
  .annotate({ identifier: 'rest_api_integration' })

export type RestApiIntegration = Schema.Schema.Type<typeof RestApiIntegrationSchema>

export const IntegrationDetailsSchema = Schema.Struct({
  classic_api_integration: Schema.optionalKey(ClassicApiIntegrationSchema),
  rest_api_integration: Schema.optionalKey(RestApiIntegrationSchema),
})
  .annotate({
    description:
      'The integration details for the partner and customer relationship. Required if `operation` is `API_INTEGRATION`.',
  })
  .annotate({ identifier: 'integration_details' })

export type IntegrationDetails = Schema.Schema.Type<typeof IntegrationDetailsSchema>

export const LanguageSchema = Schema.String.check(
  Schema.isPattern(/^[a-z]{2}(?:-[A-Z][a-z]{3})?(?:-(?:[A-Z]{2}))?$/),
  Schema.makeFilter((input) => [...input].length >= 2, {
    expected: 'a string of at least 2 characters',
  }),
  Schema.makeFilter((input) => [...input].length <= 10, {
    expected: 'a string of at most 10 characters',
  }),
)
  .annotate({
    description:
      'The [language tag](https://tools.ietf.org/html/bcp47#section-2) for the language in which to localize the error-related strings, such as messages, issues, and suggested actions. The tag is made up of the [ISO 639-2 language code](https://www.loc.gov/standards/iso639-2/php/code_list.php), the optional [ISO-15924 script tag](https://www.unicode.org/iso15924/codelists.html), and the [ISO-3166 alpha-2 country code](/docs/integration/direct/rest/country-codes/).',
  })
  .annotate({ identifier: 'language' })

export type Language = Schema.Schema.Type<typeof LanguageSchema>

export const LegalConsentSchema = Schema.Struct({
  type: Schema.Literal('SHARE_DATA_CONSENT').annotate({
    description:
      "The type of consent. `SHARE_DATA_CONSENT` gives consent to you to share your customer's data with PayPal.",
  }),
  granted: Schema.Boolean.annotate({
    description:
      'Indicates whether the customer agreed to share this type of data. To give consent, specify `true`. To withhold consent, specify `false`.',
  }),
})
  .annotate({ description: 'The customer-provided consent.' })
  .annotate({ identifier: 'legal_consent' })

export type LegalConsent = Schema.Schema.Type<typeof LegalConsentSchema>

export const LegalConsentListSchema = Schema.Array(LegalConsentSchema)
  .check(Schema.isMinLength(1), Schema.isMaxLength(5))
  .annotate({
    description:
      'An array of all consents that the partner has received from this seller. If `SHARE_DATA_CONSENT` is not granted, PayPal does not store customer data.',
  })
  .annotate({ identifier: 'legal_consent_list' })

export type LegalConsentList = Schema.Schema.Type<typeof LegalConsentListSchema>

export const OfflineOnboardingPreferenceSchema = Schema.Struct({})
  .annotate({ description: 'The preference details for offline onboarding without UI.' })
  .annotate({ identifier: 'offline_onboarding_preference' })

export type OfflineOnboardingPreference = Schema.Schema.Type<
  typeof OfflineOnboardingPreferenceSchema
>

export const OperationSchema = Schema.Struct({
  operation: Schema.Literals([
    'API_INTEGRATION',
    'BANK_ADDITION',
    'BILLING_AGREEMENT',
    'CONTEXTUAL_MARKETING_CONSENT',
    'OFFLINE_ONBOARDING',
    'SALESFORCE_REFERRAL',
  ]).annotate({
    description:
      'The operation to enable for the customer. To enable the collection of the API permissions that you require to integrate with the customer, specify `API_INTEGRATION`. `BANK_ADDITION` is supported only for the US.',
  }),
  api_integration_preference: Schema.optionalKey(IntegrationDetailsSchema),
  offline_onboarding_preference: Schema.optionalKey(OfflineOnboardingPreferenceSchema),
  billing_agreement: Schema.optionalKey(BillingAgreementSchema),
})
  .annotate({ description: 'The required operation to share data.' })
  .annotate({ identifier: 'operation' })

export type Operation = Schema.Schema.Type<typeof OperationSchema>

export const OperationListSchema = Schema.Array(OperationSchema)
  .check(Schema.isMinLength(1), Schema.isMaxLength(5))
  .annotate({
    description: 'An array of operations to perform for the customer while they share their data.',
  })
  .annotate({ identifier: 'operation_list' })

export type OperationList = Schema.Schema.Type<typeof OperationListSchema>

export const PartnerConfigOverrideSchema = Schema.StructWithRest(
  Schema.Struct({
    return_url: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => URL.canParse(input)),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 127, {
          expected: 'a string of at most 127 characters',
        }),
      ).annotate({
        description:
          'The URL to which to redirect the customer upon completion of the onboarding process.',
      }),
    ),
    return_url_description: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(/^.+$/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 127, {
          expected: 'a string of at most 127 characters',
        }),
      ).annotate({ description: 'The description of the return URL.' }),
    ),
    show_add_credit_card: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Indicates whether to show an add credit card page.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['return_url', 'return_url_description', 'show_add_credit_card'].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      "The preference to customize the web experience of the customer by overriding that is set at the Partner's Account.",
  })
  .annotate({ identifier: 'partner_config_override' })

export type PartnerConfigOverride = Schema.Schema.Type<typeof PartnerConfigOverrideSchema>

export const PayoutAttributesSchema = Schema.StructWithRest(
  Schema.Struct({
    marketplace: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'If `true`, specifies that the merchant or platform is offering goods or services on behalf of 3rd party sellers.',
      }),
    ),
    kyc_required: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'If `true`, specifies that the Kyc is required for the merchant.',
      }),
    ),
    country_transfer_method_currency_selection: Schema.optionalKey(
      CountryTransferMethodCurrencySelectionListSchema,
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['marketplace', 'kyc_required', 'country_transfer_method_currency_selection'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Payout specific attributes.' })
  .annotate({ identifier: 'payout_attributes' })

export type PayoutAttributes = Schema.Schema.Type<typeof PayoutAttributesSchema>

export const ProductSchema = Schema.Literals([
  'ALIPAY',
  'BANCONTACT',
  'BLIK',
  'EPS',
  'PPCP',
  'EXPRESS_CHECKOUT',
  'PAYMENT_METHODS',
  'ADVANCED_VAULTING',
  'IDEAL',
  'MB_WAY',
  'MULTIBANCO',
  'PAYPAL_COMMERCE_PLATFORM_BUSINESS',
  'PPPLUS',
  'PRZELEWY24',
  'SATISPAY',
  'TRUSTLY',
  'WECHAT_PAY',
  'WEBSITE_PAYMENT_PRO',
  'ZETTLE',
  'PAYPAL_COMMERCE_PLATFORM_BUSINESS',
  'HYPERWALLET_PAYOUTS',
])
  .annotate({ description: 'The PayPal product for which the customer is onboarded.' })
  .annotate({ identifier: 'product' })

export type Product = Schema.Schema.Type<typeof ProductSchema>

export const ProductListSchema = Schema.Array(ProductSchema)
  .check(Schema.isMinLength(1), Schema.isMaxLength(5))
  .annotate({
    description: 'An array of PayPal products to which the partner wants to onboard the customer.',
  })
  .annotate({ identifier: 'product_list' })

export type ProductList = Schema.Schema.Type<typeof ProductListSchema>

export const ReferralDataSchema = (() => {
  const M0 = AccountSchema.annotate({
    description: 'The common account model representing the basic account structure.',
  })
  const M1 = Schema.Struct({
    email: Schema.optionalKey(
      EmailAddressSchema.annotate({
        description: 'Email address of the customer used to create the account.',
      }),
    ),
    preferred_language_code: Schema.optionalKey(
      LanguageSchema.annotate({
        description:
          'The preferred [locale code](/docs/api/reference/locale-codes/) to use in the onboarding flow for the customer.',
      }),
    ),
    tracking_id: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 127, {
          expected: 'a string of at most 127 characters',
        }),
      ).annotate({
        description:
          "The partner's unique identifier for this customer in their system which can be used to track user in PayPal.",
      }),
    ),
    partner_config_override: Schema.optionalKey(
      PartnerConfigOverrideSchema.annotate({
        description:
          'The configuration property that the partner intends to override for this onboarding request.',
      }),
    ),
    financial_instruments: Schema.optionalKey(
      FinancialInstrumentsSchema.annotate({
        description: "Array of financial instruments attached to the customer's account.",
      }),
    ),
    operations: Schema.optionalKey(OperationListSchema),
    products: Schema.optionalKey(ProductListSchema),
    capabilities: Schema.optionalKey(CapabilitiesListSchema),
    outside_process_dependencies: Schema.optionalKey(DependentProcessListSchema),
    legal_consents: Schema.optionalKey(LegalConsentListSchema),
    payout_attributes: Schema.optionalKey(
      PayoutAttributesSchema.annotate({ description: 'Payout specific attributes.' }),
    ),
    legal_country_code: Schema.optionalKey(
      CountryCodeSchema.annotate({ description: 'Legal Country Code.' }),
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
})()
  .annotate({ description: "The customer's referral data that partners share with PayPal." })
  .annotate({ identifier: 'referral_data' })

export type ReferralData = Schema.Schema.Type<typeof ReferralDataSchema>

export const ReferralDataResponseDefinitionsLinkDescriptionListSchema = Schema.Array(
  LinkDescriptionSchema,
)
  .check(Schema.isMinLength(0), Schema.isMaxLength(2))
  .annotate({
    description: 'An array of request-related [HATEOAS links](/docs/api/overview/#hateoas-links).',
    readOnly: true,
  })
  .annotate({ identifier: 'referral_data_response_definitions-link_description_list' })

export type ReferralDataResponseDefinitionsLinkDescriptionList = Schema.Schema.Type<
  typeof ReferralDataResponseDefinitionsLinkDescriptionListSchema
>

export const ReferralDataResponseSchema = Schema.Struct({
  partner_referral_id: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[A-Za-z0-9+\/=]+$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description: "The ID to access the customer's data shared by the partner with PayPal.",
      readOnly: true,
    }),
  ),
  submitter_payer_id: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[0-9A-Z]+$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 20, {
        expected: 'a string of at most 20 characters',
      }),
    ).annotate({
      description: 'The payer ID of the partner who shared the referral data.',
      readOnly: true,
    }),
  ),
  submitter_client_id: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9-_]+$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        'The client ID of the partner who shared the referral data. This cliend ID will be returned only when the caller is determined as an internal partner, which means the scope of the caller\'s security context only have "https://uri.paypal.com/services/customer/partner-referrals", For more information, see <a href="https://github.paypal.com/Customers-R/partnselleronbnodeserv/blob/b0a631c43e80a4dd43d34c01f479c272b3287796/src/helpers/securityContextHelpers.js#L143">Api Actor type in Typhoon service</a>.',
      readOnly: true,
    }),
  ),
  referral_data: Schema.optionalKey(ReferralDataSchema),
  links: Schema.optionalKey(ReferralDataResponseDefinitionsLinkDescriptionListSchema),
})
  .annotate({ description: 'The share referral data response.' })
  .annotate({ identifier: 'referral_data_response' })

export type ReferralDataResponse = Schema.Schema.Type<typeof ReferralDataResponseSchema>

export const PartnerReferralIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))

export const Oauth2SecurityScheme = {
  type: 'oauth2',
  description: 'Oauth 2.0 authentication',
  flows: {
    clientCredentials: {
      tokenUrl: '/v1/oauth2/token',
      scopes: {
        'https://uri.paypal.com/services/customer/partner': 'Manage seller resources.',
        'https://uri.paypal.com/services/customer/partner-referrals/readwrite':
          'Manage external referral data with PayPal',
        'https://uri.paypal.com/services/customer/partner-referrals':
          'Manage referral data shared by Partner with PayPal. To be used by only internal apps',
      },
    },
  },
}

export const DefaultResponse = {
  description: 'The default response.',
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorDefaultSchema)) },
  },
}
