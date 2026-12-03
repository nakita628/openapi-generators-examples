import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const RequestIdSchema = Schema.String.annotate({
  description:
    'Unique ID for the request relating to this response. Provide this when contacting Paddle support about a specific request.',
  jsonSchemaExamples: ['b15ec92e-8688-40d4-a04d-f44cbec93355'],
})

export type RequestId = Schema.Schema.Type<typeof RequestIdSchema>

export const AccountIdSchema = Schema.String.check(Schema.isPattern(/^slr_[a-z\d]{26}$/)).annotate({
  description: 'Unique Paddle ID for this account, prefixed with `slr_`.',
  jsonSchemaExamples: ['slr_01k1e8w9df9pz73s399svdkxtg'],
})

export type AccountId = Schema.Schema.Type<typeof AccountIdSchema>

export const EmailSchema = Schema.String.check(
  Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 320, {
    expected: 'a string of at most 320 characters',
  }),
).annotate({
  description: 'Email address for this entity.',
  jsonSchemaExamples: ['test@paddle.com'],
})

export type Email = Schema.Schema.Type<typeof EmailSchema>

export const AccountDetailsSchema = Schema.Struct({
  id: AccountIdSchema.annotate({
    description: 'Unique Paddle ID for this account, prefixed with `slr_`.',
    readOnly: true,
  }),
  legacy_id: Schema.Union([Schema.String, Schema.Null]).annotate({
    description:
      'Numeric ID for this account. Include this value when contacting Paddle support. Use `id` to identify this account programmatically.',
    readOnly: true,
  }),
  legal_name: Schema.Union([Schema.String, Schema.Null]).annotate({
    description:
      'Registered legal name of the business that operates this account. Shown at checkout. Only Paddle can change this, so contact Paddle support to update it.',
  }),
  display_name: Schema.Union([Schema.String, Schema.Null]).annotate({
    description:
      'Name shown to customers on invoices, receipts, and in the Paddle customer portal. Only Paddle can change this, so contact Paddle support to update it.',
  }),
  website: Schema.Union([Schema.String, Schema.Null]).annotate({
    description:
      'Website for the product or service sold through this account. Only Paddle can change this, so contact Paddle support to update it.',
  }),
  email: Schema.Union([EmailSchema, Schema.Null]).annotate({
    description:
      'Contact email address for this account. Paddle uses it for account and payout correspondence, and it may be shown to customers as a support contact.',
  }),
}).annotate({ description: 'Represents the business identity of an account.' })

export type AccountDetails = Schema.Schema.Type<typeof AccountDetailsSchema>

export const MetaSchema = Schema.Struct({
  request_id: Schema.String.annotate({
    description:
      'Unique ID for the request relating to this response. Provide this when contacting Paddle support about a specific request.',
    jsonSchemaExamples: ['b15ec92e-8688-40d4-a04d-f44cbec93355'],
    readOnly: true,
  }),
}).annotate({ description: 'Information about this response.' })

export type Meta = Schema.Schema.Type<typeof MetaSchema>

export const ErrorResponseTypeSchema = Schema.Literals(['request_error', 'api_error']).annotate({
  description: 'Represents an error.',
})

export type ErrorResponseType = Schema.Schema.Type<typeof ErrorResponseTypeSchema>

export const ErrorItemSchema = Schema.StructWithRest(
  Schema.Struct({
    field: Schema.String.annotate({
      description: 'Field where validation error occurred.',
      jsonSchemaExamples: ['image_url', 'name'],
    }),
    message: Schema.String.annotate({
      description: 'Information about how the field failed validation.',
      jsonSchemaExamples: [
        'must be a valid image',
        'max length of 200 exceeded, provided value length 220',
      ],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['field', 'message'].includes(key)),
  ),
)

export type ErrorItem = Schema.Schema.Type<typeof ErrorItemSchema>

export const ApiErrorSchema = Schema.StructWithRest(
  Schema.Struct({
    type: ErrorResponseTypeSchema.annotate({ description: 'Type of error encountered.' }),
    code: Schema.String.annotate({
      description:
        'Short snake case string that describes this error. Use to search the error reference.',
      jsonSchemaExamples: ['not_found'],
    }),
    detail: Schema.String.annotate({
      description: 'Some information about what went wrong as a human-readable string.',
      jsonSchemaExamples: ['Entity pro_01gsz97mq9pa4fkyy0wqenepkz not found'],
    }),
    documentation_url: Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
    ).annotate({
      description: 'Link to a page in the error reference for this specific error.',
      jsonSchemaExamples: ['https://developer.paddle.com/errors/shared/not_found'],
    }),
    errors: Schema.optionalKey(
      Schema.Array(ErrorItemSchema).annotate({
        description: "List of validation errors. Only returned when there's a validation error.",
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['type', 'code', 'detail', 'documentation_url', 'errors'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Represents an error.' })

export type ApiError = Schema.Schema.Type<typeof ApiErrorSchema>

export const ErrorResponseSchema = Schema.Struct({
  error: ApiErrorSchema.annotate({ description: 'Represents an error.' }),
  meta: MetaSchema,
}).annotate({
  description:
    'An error occurred. Check the `type`, `code`, and `detail` in the returned error object for more information.\n\nValidation errors include an array of `errors` with information about which fields failed validation.',
})

export type ErrorResponse = Schema.Schema.Type<typeof ErrorResponseSchema>

export const AccountDetailsUpdateSchema = Schema.StructWithRest(
  Schema.Struct({
    email: Schema.optionalKey(
      EmailSchema.annotate({
        description:
          "Contact email address for this account. Must be unique across Paddle accounts, so a value already in use returns an `account_email_conflict` error. You can't clear it, because Paddle uses it for account and payout correspondence.",
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['email'].includes(key))))
  .annotate({ description: 'Represents the business identity of your account when updating it.' })

export type AccountDetailsUpdate = Schema.Schema.Type<typeof AccountDetailsUpdateSchema>

export const CreatedAtSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({
  description:
    'RFC 3339 datetime string of when this entity was created. Set automatically by Paddle.',
  jsonSchemaExamples: ['2024-10-12T07:20:50.52Z'],
  readOnly: true,
})

export type CreatedAt = Schema.Schema.Type<typeof CreatedAtSchema>

export const UpdatedAtSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({
  description:
    'RFC 3339 datetime string of when this entity was updated. Set automatically by Paddle.',
  jsonSchemaExamples: ['2024-10-13T07:20:50.52Z'],
  readOnly: true,
})

export type UpdatedAt = Schema.Schema.Type<typeof UpdatedAtSchema>

export const CountryCodeSupportedSchema = Schema.Literals([
  'AD',
  'AE',
  'AG',
  'AI',
  'AL',
  'AM',
  'AO',
  'AR',
  'AS',
  'AT',
  'AU',
  'AW',
  'AX',
  'AZ',
  'BA',
  'BB',
  'BD',
  'BE',
  'BF',
  'BG',
  'BH',
  'BI',
  'BJ',
  'BL',
  'BM',
  'BN',
  'BO',
  'BQ',
  'BR',
  'BS',
  'BT',
  'BV',
  'BW',
  'BZ',
  'CA',
  'CC',
  'CG',
  'CH',
  'CI',
  'CK',
  'CL',
  'CM',
  'CN',
  'CO',
  'CR',
  'CV',
  'CW',
  'CX',
  'CY',
  'CZ',
  'DE',
  'DJ',
  'DK',
  'DM',
  'DO',
  'DZ',
  'EC',
  'EE',
  'EG',
  'EH',
  'ER',
  'ES',
  'ET',
  'FI',
  'FJ',
  'FK',
  'FM',
  'FO',
  'FR',
  'GA',
  'GB',
  'GD',
  'GE',
  'GF',
  'GG',
  'GH',
  'GI',
  'GL',
  'GM',
  'GN',
  'GP',
  'GQ',
  'GR',
  'GS',
  'GT',
  'GU',
  'GW',
  'GY',
  'HK',
  'HM',
  'HN',
  'HR',
  'HU',
  'ID',
  'IE',
  'IL',
  'IM',
  'IN',
  'IO',
  'IQ',
  'IS',
  'IT',
  'JE',
  'JM',
  'JO',
  'JP',
  'KE',
  'KG',
  'KH',
  'KI',
  'KM',
  'KN',
  'KR',
  'KW',
  'KY',
  'KZ',
  'LA',
  'LB',
  'LC',
  'LI',
  'LK',
  'LR',
  'LS',
  'LT',
  'LU',
  'LV',
  'MA',
  'MC',
  'MD',
  'ME',
  'MF',
  'MG',
  'MH',
  'MK',
  'MN',
  'MO',
  'MP',
  'MQ',
  'MR',
  'MS',
  'MT',
  'MU',
  'MV',
  'MW',
  'MX',
  'MY',
  'MZ',
  'NA',
  'NC',
  'NE',
  'NF',
  'NG',
  'NL',
  'NO',
  'NP',
  'NR',
  'NU',
  'NZ',
  'OM',
  'PA',
  'PE',
  'PF',
  'PG',
  'PH',
  'PK',
  'PL',
  'PM',
  'PN',
  'PR',
  'PS',
  'PT',
  'PW',
  'PY',
  'QA',
  'RE',
  'RO',
  'RS',
  'RW',
  'SA',
  'SB',
  'SC',
  'SE',
  'SG',
  'SH',
  'SI',
  'SJ',
  'SK',
  'SL',
  'SM',
  'SN',
  'SR',
  'ST',
  'SV',
  'SX',
  'SZ',
  'TC',
  'TD',
  'TF',
  'TG',
  'TH',
  'TJ',
  'TK',
  'TL',
  'TM',
  'TN',
  'TO',
  'TR',
  'TT',
  'TV',
  'TW',
  'TZ',
  'UA',
  'UG',
  'UM',
  'US',
  'UY',
  'UZ',
  'VA',
  'VC',
  'VG',
  'VI',
  'VN',
  'VU',
  'WF',
  'WS',
  'XK',
  'YT',
  'ZA',
  'ZM',
]).annotate({
  description:
    "Two-letter code for a country that Paddle supports sales to. Typically an ISO 3166-1 alpha-2 code, though Paddle uses a small number of codes that ISO doesn't currently assign.",
})

export type CountryCodeSupported = Schema.Schema.Type<typeof CountryCodeSupportedSchema>

export const CountryCodeNonSupportedSchema = Schema.Literals([
  'AF',
  'AQ',
  'AN',
  'BY',
  'CD',
  'CF',
  'CU',
  'CS',
  'HT',
  'IR',
  'KP',
  'LY',
  'ML',
  'MM',
  'NI',
  'RU',
  'SO',
  'SS',
  'SD',
  'SY',
  'VE',
  'YE',
  'ZW',
]).annotate({
  description:
    "Two-letter code for a country that Paddle doesn't support sales to. Typically an ISO 3166-1 alpha-2 code, though Paddle uses a small number of codes that ISO doesn't currently assign.",
})

export type CountryCodeNonSupported = Schema.Schema.Type<typeof CountryCodeNonSupportedSchema>

export const CountryCodeSchema = Schema.Union([
  CountryCodeSupportedSchema,
  CountryCodeNonSupportedSchema,
])

export type CountryCode = Schema.Schema.Type<typeof CountryCodeSchema>

export const NameSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 1024, {
    expected: 'a string of at most 1024 characters',
  }),
).annotate({ description: 'Full name.' })

export type Name = Schema.Schema.Type<typeof NameSchema>

export const AddressIdSchema = Schema.String.check(Schema.isPattern(/^add_[a-z\d]{26}$/)).annotate({
  description: 'Unique Paddle ID for this address entity, prefixed with `add_`.',
  jsonSchemaExamples: ['add_01gm302t81w94gyjpjpqypkzkf'],
})

export type AddressId = Schema.Schema.Type<typeof AddressIdSchema>

export const CustomDataSchema = Schema.StructWithRest(Schema.Struct({}), [
  Schema.Record(Schema.String, Schema.Unknown),
])
  .check(
    Schema.makeFilter((input) =>
      Object.values(input).every((value) => Schema.is(Schema.toEncoded(Schema.Unknown))(value)),
    ),
  )
  .annotate({
    description: 'Your own structured key-value data.',
    jsonSchemaExamples: [{ customer_reference_id: 'abcd1234' }],
  })

export type CustomData = Schema.Schema.Type<typeof CustomDataSchema>

export const ExternalIdSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 200, {
    expected: 'a string of at most 200 characters',
  }),
).annotate({
  description:
    'Reference or identifier for this entity from the provider where it was imported from.',
  jsonSchemaExamples: ['9b95b0b8-e10f-441a-862e-1936a6d818ab'],
  readOnly: true,
})

export type ExternalId = Schema.Schema.Type<typeof ExternalIdSchema>

export const ImportMetaSchema = Schema.Struct({
  external_id: Schema.optionalKey(Schema.Union([ExternalIdSchema, Schema.Null])),
  imported_from: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({
    description: 'Name of the platform or provider where this entity was imported from.',
    jsonSchemaExamples: ['paddle_classic'],
  }),
}).annotate({
  description: 'Import information for this entity. `null` if this entity is not imported.',
})

export type ImportMeta = Schema.Schema.Type<typeof ImportMetaSchema>

export const AddressCreateSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(AddressIdSchema.annotate({ readOnly: true })),
    description: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: 'Memorable description for this address.',
        jsonSchemaExamples: ['Paddle.com'],
      }),
    ),
    first_line: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: 'First line of this address.',
        jsonSchemaExamples: ['3811 Ditmars Blvd'],
      }),
    ),
    second_line: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: 'Second line of this address.',
      }),
    ),
    city: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: 'City of this address.',
        jsonSchemaExamples: ['Astoria'],
      }),
    ),
    postal_code: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: 'ZIP or postal code of this address. Required for some countries.',
        jsonSchemaExamples: ['11105-1803'],
      }),
    ),
    region: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: 'State, county, or region of this address.',
        jsonSchemaExamples: ['NY'],
      }),
    ),
    country_code: CountryCodeSchema.annotate({
      description: 'Supported two-letter ISO 3166-1 alpha-2 country code for this address.',
    }),
    custom_data: Schema.optionalKey(
      Schema.Union([CustomDataSchema, Schema.Null]).annotate({
        description: 'Your own structured key-value data.',
      }),
    ),
    import_meta: Schema.optionalKey(
      Schema.Union([ImportMetaSchema, Schema.Null]).annotate({
        description: 'Import information for this entity. `null` if this entity is not imported.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'description',
          'first_line',
          'second_line',
          'city',
          'postal_code',
          'region',
          'country_code',
          'custom_data',
          'import_meta',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Represents an address entity when creating addresses.' })

export type AddressCreate = Schema.Schema.Type<typeof AddressCreateSchema>

export const CustomerIdSchema = Schema.String.check(Schema.isPattern(/^ctm_[a-z\d]{26}$/)).annotate(
  {
    description: 'Unique Paddle ID for this customer entity, prefixed with `ctm_`.',
    jsonSchemaExamples: ['ctm_01grnn4zta5a1mf02jjze7y2ys'],
  },
)

export type CustomerId = Schema.Schema.Type<typeof CustomerIdSchema>

export const AddressDescriptionSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 1024, {
    expected: 'a string of at most 1024 characters',
  }),
).annotate({
  description: 'Memorable description for this address.',
  jsonSchemaExamples: ['Paddle.com'],
})

export type AddressDescription = Schema.Schema.Type<typeof AddressDescriptionSchema>

export const AddressFirstLineSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 1024, {
    expected: 'a string of at most 1024 characters',
  }),
).annotate({
  description: 'First line of this address.',
  jsonSchemaExamples: ['3811 Ditmars Blvd'],
})

export type AddressFirstLine = Schema.Schema.Type<typeof AddressFirstLineSchema>

export const AddressSecondLineSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 1024, {
    expected: 'a string of at most 1024 characters',
  }),
).annotate({ description: 'Second line of this address.' })

export type AddressSecondLine = Schema.Schema.Type<typeof AddressSecondLineSchema>

export const AddressCitySchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 200, {
    expected: 'a string of at most 200 characters',
  }),
).annotate({ description: 'City of this address.', jsonSchemaExamples: ['Astoria'] })

export type AddressCity = Schema.Schema.Type<typeof AddressCitySchema>

export const AddressPostalCodeSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 200, {
    expected: 'a string of at most 200 characters',
  }),
).annotate({
  description: 'ZIP or postal code of this address. Required for some countries.',
  jsonSchemaExamples: ['11105-1803'],
})

export type AddressPostalCode = Schema.Schema.Type<typeof AddressPostalCodeSchema>

export const AddressRegionSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 200, {
    expected: 'a string of at most 200 characters',
  }),
).annotate({ description: 'State, county, or region of this address.', jsonSchemaExamples: ['NY'] })

export type AddressRegion = Schema.Schema.Type<typeof AddressRegionSchema>

export const StatusSchema = Schema.Literals(['active', 'archived']).annotate({
  description: 'Whether this entity can be used in Paddle.',
})

export type Status = Schema.Schema.Type<typeof StatusSchema>

export const AddressSchema = Schema.Struct({
  id: AddressIdSchema.annotate({ readOnly: true }),
  customer_id: CustomerIdSchema.annotate({
    description: 'Paddle ID for the customer related to this address, prefixed with `ctm_`.',
    readOnly: true,
  }),
  description: Schema.Union([AddressDescriptionSchema, Schema.Null]),
  first_line: Schema.Union([AddressFirstLineSchema, Schema.Null]),
  second_line: Schema.Union([AddressSecondLineSchema, Schema.Null]),
  city: Schema.Union([AddressCitySchema, Schema.Null]),
  postal_code: Schema.Union([AddressPostalCodeSchema, Schema.Null]),
  region: Schema.Union([AddressRegionSchema, Schema.Null]),
  country_code: CountryCodeSchema.annotate({
    description: 'Supported two-letter ISO 3166-1 alpha-2 country code for this address.',
  }),
  custom_data: Schema.Union([CustomDataSchema, Schema.Null]).annotate({
    description: 'Your own structured key-value data.',
  }),
  status: StatusSchema.pipe(Schema.withDecodingDefault(Effect.succeed('active'))),
  created_at: CreatedAtSchema.annotate({ readOnly: true }),
  updated_at: UpdatedAtSchema.annotate({ readOnly: true }),
  import_meta: Schema.Union([ImportMetaSchema, Schema.Null]),
}).annotate({ description: 'Represents an address entity.' })

export type Address = Schema.Schema.Type<typeof AddressSchema>

export const StatusQuerySchema = Schema.Literals(['active', 'archived']).annotate({
  description: 'Whether this entity can be used in Paddle.',
})

export type StatusQuery = Schema.Schema.Type<typeof StatusQuerySchema>

export const PaginationSchema = Schema.Struct({
  per_page: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'Number of entities per page for this response. May differ from the number requested if the requested number is greater than the maximum.',
    readOnly: true,
  }),
  next: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description:
      'URL containing the query parameters of the original request, along with the `after` parameter that marks the starting point of the next page. Always returned, even if `has_more` is `false`.',
    readOnly: true,
  }),
  has_more: Schema.Boolean.annotate({
    description: 'Whether this response has another page.',
    readOnly: true,
  }),
  estimated_total: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        "Estimated number of entities for this response.\n\nFor datasets with 100,000 or fewer matches, returns the exact count. For datasets with more than 100,000 matches, returns `100001` to indicate that more than 100,000 entities match. Returns `-1` when counting is skipped or couldn't be calculated.\n\nUse `has_more` and `next` to page through all results rather than relying on `estimated_total` for an exact count.",
      jsonSchemaExamples: [999],
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Keys used for working with paginated results.' })

export type Pagination = Schema.Schema.Type<typeof PaginationSchema>

export const PaginatedMetaSchema = Schema.Struct({
  request_id: Schema.String.annotate({
    description:
      'Unique ID for the request relating to this response. Provide this when contacting Paddle support about a specific request.',
    jsonSchemaExamples: ['b15ec92e-8688-40d4-a04d-f44cbec93355'],
    readOnly: true,
  }),
  pagination: PaginationSchema,
}).annotate({ description: 'Information about this response.' })

export type PaginatedMeta = Schema.Schema.Type<typeof PaginatedMetaSchema>

export const AddressUpdateSchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: 'Memorable description for this address.',
        jsonSchemaExamples: ['Paddle.com'],
      }),
    ),
    first_line: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: 'First line of this address.',
        jsonSchemaExamples: ['3811 Ditmars Blvd'],
      }),
    ),
    second_line: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: 'Second line of this address.',
      }),
    ),
    city: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: 'City of this address.',
        jsonSchemaExamples: ['Astoria'],
      }),
    ),
    postal_code: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: 'ZIP or postal code of this address. Required for some countries.',
        jsonSchemaExamples: ['11105-1803'],
      }),
    ),
    region: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: 'State, county, or region of this address.',
        jsonSchemaExamples: ['NY'],
      }),
    ),
    country_code: Schema.optionalKey(
      CountryCodeSchema.annotate({
        description: 'Supported two-letter ISO 3166-1 alpha-2 country code for this address.',
      }),
    ),
    custom_data: Schema.optionalKey(
      Schema.Union([CustomDataSchema, Schema.Null]).annotate({
        description: 'Your own structured key-value data.',
      }),
    ),
    status: Schema.optionalKey(StatusSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'description',
          'first_line',
          'second_line',
          'city',
          'postal_code',
          'region',
          'country_code',
          'custom_data',
          'status',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Represents an address entity when updating addresses.' })

export type AddressUpdate = Schema.Schema.Type<typeof AddressUpdateSchema>

export const AdjustmentIdSchema = Schema.String.check(
  Schema.isPattern(/^adj_[a-z\d]{26}$/),
).annotate({
  description: 'Unique Paddle ID for this adjustment entity, prefixed with `adj_`.',
  jsonSchemaExamples: ['adj_01gya6twkp8y0tv1e19rsgst9m'],
})

export type AdjustmentId = Schema.Schema.Type<typeof AdjustmentIdSchema>

export const AdjustmentActionSchema = Schema.Literals([
  'credit',
  'refund',
  'chargeback',
  'chargeback_reverse',
  'chargeback_warning',
  'chargeback_warning_reverse',
  'credit_reverse',
]).annotate({ description: 'How this adjustment impacts the related transaction.' })

export type AdjustmentAction = Schema.Schema.Type<typeof AdjustmentActionSchema>

export const AdjustmentTypeSchema = Schema.Literals(['full', 'partial']).annotate({
  description:
    'Type of adjustment. Use `full` to adjust the grand total for the related transaction. Include an `items` array when creating a `partial` adjustment. If omitted, defaults to `partial`.',
  jsonSchemaExamples: ['partial'],
})

export type AdjustmentType = Schema.Schema.Type<typeof AdjustmentTypeSchema>

export const TransactionIdSchema = Schema.String.check(
  Schema.isPattern(/^txn_[a-z\d]{26}$/),
).annotate({
  description: 'Unique Paddle ID for this transaction entity, prefixed with `txn_`.',
  jsonSchemaExamples: ['txn_01h04vsbhqc62t8hmd4z3b578c'],
})

export type TransactionId = Schema.Schema.Type<typeof TransactionIdSchema>

export const SubscriptionIdSchema = Schema.String.check(
  Schema.isPattern(/^sub_[a-z\d]{26}$/),
).annotate({
  description: 'Unique Paddle ID for this subscription entity, prefixed with `sub_`.',
  jsonSchemaExamples: ['sub_01h04vsc0qhwtsbsxh3422wjs4'],
})

export type SubscriptionId = Schema.Schema.Type<typeof SubscriptionIdSchema>

export const CurrencyCodeSchema = Schema.Literals([
  'USD',
  'EUR',
  'GBP',
  'JPY',
  'AUD',
  'CAD',
  'CHF',
  'HKD',
  'SGD',
  'SEK',
  'ARS',
  'BRL',
  'CLP',
  'CNY',
  'COP',
  'CZK',
  'DKK',
  'HUF',
  'ILS',
  'INR',
  'KRW',
  'MXN',
  'NOK',
  'NZD',
  'PEN',
  'PLN',
  'RUB',
  'THB',
  'TRY',
  'TWD',
  'UAH',
  'VND',
  'ZAR',
]).annotate({ description: 'Supported three-letter ISO 4217 currency code.' })

export type CurrencyCode = Schema.Schema.Type<typeof CurrencyCodeSchema>

export const AdjustmentStatusSchema = Schema.Literals([
  'pending_approval',
  'approved',
  'rejected',
  'reversed',
]).annotate({
  description:
    "Status of this adjustment. Set automatically by Paddle.\n\nMost refunds for live accounts are created with the status of `pending_approval` until reviewed by Paddle, but some are automatically approved. For sandbox accounts, Paddle automatically approves refunds every ten minutes.\n\nCredit adjustments don't require approval from Paddle, so they're created as `approved`.",
})

export type AdjustmentStatus = Schema.Schema.Type<typeof AdjustmentStatusSchema>

export const AdjustmentItemIdSchema = Schema.String.check(
  Schema.isPattern(/^adjitm_[a-z\d]{26}$/),
).annotate({
  description: 'Unique Paddle ID for this adjustment item, prefixed with `adjitm_`.',
  jsonSchemaExamples: ['adjitm_01gw4rs4kex0prncwfne87ft8x'],
})

export type AdjustmentItemId = Schema.Schema.Type<typeof AdjustmentItemIdSchema>

export const TransactionItemIdSchema = Schema.String.check(
  Schema.isPattern(/^txnitm_[a-z\d]{26}$/),
).annotate({
  description:
    'Unique Paddle ID for this transaction item, prefixed with `txnitm_`. Used when working with [adjustments](https://developer.paddle.com/build/transactions/create-transaction-adjustments).',
  jsonSchemaExamples: ['txnitm_01gm302t81w94gyjpjpqypkzkf'],
})

export type TransactionItemId = Schema.Schema.Type<typeof TransactionItemIdSchema>

export const AdjustmentItemTypeSchema = Schema.Literals([
  'full',
  'partial',
  'tax',
  'proration',
]).annotate({
  description:
    'Type of adjustment for this transaction item. `tax` adjustments are automatically created by Paddle.\nInclude `amount` when creating a `partial` adjustment.',
  jsonSchemaExamples: ['full'],
})

export type AdjustmentItemType = Schema.Schema.Type<typeof AdjustmentItemTypeSchema>

export const TimestampSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({
  description: 'RFC 3339 datetime string.',
  jsonSchemaExamples: ['2024-10-12T07:20:50.52Z'],
})

export type Timestamp = Schema.Schema.Type<typeof TimestampSchema>

export const TimePeriodSchema = Schema.Struct({
  starts_at: TimestampSchema.annotate({
    description: 'RFC 3339 datetime string of when this period starts.',
  }),
  ends_at: TimestampSchema.annotate({
    description: 'RFC 3339 datetime string of when this period ends.',
  }),
})

export type TimePeriod = Schema.Schema.Type<typeof TimePeriodSchema>

export const TransactionItemProrationSchema = Schema.Struct({
  rate: Schema.String.annotate({ description: 'Rate used to calculate proration.' }),
  billing_period: TimePeriodSchema.annotate({
    description: 'Billing period that proration is based on.',
  }),
}).annotate({
  description:
    'How proration was calculated for this item. Populated when a transaction is created from a subscription change, where `proration_billing_mode` was `prorated_immediately` or `prorated_next_billing_period`. Set automatically by Paddle.',
  readOnly: true,
})

export type TransactionItemProration = Schema.Schema.Type<typeof TransactionItemProrationSchema>

export const AdjustmentItemTotalsSchema = Schema.Struct({
  subtotal: Schema.String.annotate({
    description: 'Amount multiplied by quantity.',
    jsonSchemaExamples: ['15000'],
    readOnly: true,
  }),
  tax: Schema.String.annotate({
    description: 'Total tax on the subtotal.',
    jsonSchemaExamples: ['1500'],
    readOnly: true,
  }),
  total: Schema.String.annotate({
    description: 'Total after tax.',
    jsonSchemaExamples: ['16500'],
    readOnly: true,
  }),
}).annotate({ description: 'Breakdown of the total for an adjustment item.', readOnly: true })

export type AdjustmentItemTotals = Schema.Schema.Type<typeof AdjustmentItemTotalsSchema>

export const AdjustmentTotalsSchema = Schema.Struct({
  subtotal: Schema.String.annotate({
    description: 'Total before tax. For tax adjustments, the value is 0.',
    jsonSchemaExamples: ['15000'],
    readOnly: true,
  }),
  tax: Schema.String.annotate({
    description: 'Total tax on the subtotal.',
    jsonSchemaExamples: ['1500'],
    readOnly: true,
  }),
  total: Schema.String.annotate({
    description: 'Total after tax.',
    jsonSchemaExamples: ['16500'],
    readOnly: true,
  }),
  fee: Schema.String.annotate({
    description: 'Total fee taken by Paddle for this adjustment.',
    jsonSchemaExamples: ['300'],
    readOnly: true,
  }),
  retained_fee: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Paddle fees retained for this adjustment.',
      jsonSchemaExamples: ['300'],
      readOnly: true,
    }),
  ),
  earnings: Schema.String.annotate({
    description:
      'Total earnings. This is the subtotal minus the fee.\nFor tax adjustments, this value is negative, which means a positive effect in the transaction earnings.\nThis is because the fee is originally calculated from the transaction total, so if a tax adjustment is made,\nthen the fee portion of it is returned.',
    jsonSchemaExamples: ['14700'],
    readOnly: true,
  }),
  currency_code: CurrencyCodeSchema.annotate({
    description: 'Three-letter ISO 4217 currency code used for this adjustment.',
    jsonSchemaExamples: ['USD'],
    readOnly: true,
  }),
}).annotate({ description: 'Breakdown of the total for an adjustment.', readOnly: true })

export type AdjustmentTotals = Schema.Schema.Type<typeof AdjustmentTotalsSchema>

export const CurrencyCodeChargebackSchema = Schema.Literals([
  'AUD',
  'CAD',
  'EUR',
  'GBP',
  'USD',
]).annotate({ description: 'Three-letter ISO 4217 currency code for chargeback fees.' })

export type CurrencyCodeChargeback = Schema.Schema.Type<typeof CurrencyCodeChargebackSchema>

export const AdjustmentPayoutTotalsChargebackFeeOriginalSchema = Schema.Struct({
  amount: Schema.String.annotate({
    description: 'Fee amount for this chargeback in the original currency.',
    jsonSchemaExamples: ['1500'],
  }),
  currency_code: CurrencyCodeChargebackSchema.annotate({
    description: 'Three-letter ISO 4217 currency code for the original chargeback fee.',
    jsonSchemaExamples: ['USD'],
  }),
})

export type AdjustmentPayoutTotalsChargebackFeeOriginal = Schema.Schema.Type<
  typeof AdjustmentPayoutTotalsChargebackFeeOriginalSchema
>

export const AdjustmentPayoutTotalsChargebackFeeSchema = Schema.Struct({
  amount: Schema.String.annotate({
    description: 'Chargeback fee converted into the payout currency.',
    jsonSchemaExamples: ['1680'],
  }),
  original: Schema.Union([AdjustmentPayoutTotalsChargebackFeeOriginalSchema, Schema.Null]).annotate(
    {
      description:
        'Chargeback fee before conversion to the payout currency. `null` when the chargeback fee is the same as the payout currency.',
    },
  ),
})

export type AdjustmentPayoutTotalsChargebackFee = Schema.Schema.Type<
  typeof AdjustmentPayoutTotalsChargebackFeeSchema
>

export const CurrencyCodePayoutSchema = Schema.Literals([
  'AUD',
  'CAD',
  'CHF',
  'CNY',
  'CZK',
  'DKK',
  'EUR',
  'GBP',
  'HUF',
  'PLN',
  'SEK',
  'USD',
  'ZAR',
]).annotate({
  description: 'Supported three-letter ISO 4217 currency code for payouts from Paddle.',
})

export type CurrencyCodePayout = Schema.Schema.Type<typeof CurrencyCodePayoutSchema>

export const AdjustmentPayoutTotalsSchema = Schema.Struct({
  subtotal: Schema.String.annotate({
    description: 'Adjustment total before tax and fees.',
    jsonSchemaExamples: ['15000'],
  }),
  tax: Schema.String.annotate({
    description: 'Total tax on the adjustment subtotal.',
    jsonSchemaExamples: ['1500'],
  }),
  total: Schema.String.annotate({
    description: 'Adjustment total after tax.',
    jsonSchemaExamples: ['16500'],
  }),
  fee: Schema.String.annotate({ description: 'Adjusted Paddle fee.', jsonSchemaExamples: ['300'] }),
  retained_fee: Schema.String.annotate({
    description: 'Paddle fees retained for this adjustment.',
    jsonSchemaExamples: ['300'],
    readOnly: true,
  }),
  chargeback_fee: Schema.optionalKey(
    AdjustmentPayoutTotalsChargebackFeeSchema.annotate({
      description:
        'Chargeback fees incurred for this adjustment. Only returned when the adjustment `action` is `chargeback` or `chargeback_warning`.',
    }),
  ),
  earnings: Schema.String.annotate({
    description: 'Adjusted payout earnings. This is the adjustment total plus adjusted fees.',
    jsonSchemaExamples: ['15120'],
  }),
  currency_code: CurrencyCodePayoutSchema.annotate({
    description:
      'Three-letter ISO 4217 currency code used for the payout for this transaction. If your primary currency has changed, this reflects the primary currency at the time the transaction was billed.',
  }),
}).annotate({ description: 'Breakdown of how this adjustment affects your payout balance.' })

export type AdjustmentPayoutTotals = Schema.Schema.Type<typeof AdjustmentPayoutTotalsSchema>

export const AdjustmentTaxRatesUsedItemTotalsSchema = Schema.Struct({
  subtotal: Schema.String.annotate({
    description: 'Total before tax. For tax adjustments, the value is 0.',
    jsonSchemaExamples: ['15000'],
    readOnly: true,
  }),
  tax: Schema.String.annotate({
    description: 'Total tax on the subtotal.',
    jsonSchemaExamples: ['1500'],
    readOnly: true,
  }),
  total: Schema.String.annotate({
    description: 'Total after tax.',
    jsonSchemaExamples: ['16500'],
    readOnly: true,
  }),
}).annotate({
  description: 'Calculated totals for the tax applied to this adjustment.',
  readOnly: true,
})

export type AdjustmentTaxRatesUsedItemTotals = Schema.Schema.Type<
  typeof AdjustmentTaxRatesUsedItemTotalsSchema
>

export const AdjustmentTaxRatesUsedSchema = Schema.Struct({
  tax_rate: Schema.String.annotate({
    description: 'Rate used to calculate tax for this adjustment.',
    jsonSchemaExamples: ['0.2'],
    readOnly: true,
  }),
  totals: AdjustmentTaxRatesUsedItemTotalsSchema.annotate({
    description: 'Calculated totals for the tax applied to this adjustment.',
    readOnly: true,
  }),
}).annotate({ description: 'List of tax rates applied for this adjustment.' })

export type AdjustmentTaxRatesUsed = Schema.Schema.Type<typeof AdjustmentTaxRatesUsedSchema>

export const AdjustmentSchema = Schema.Struct({
  id: AdjustmentIdSchema.annotate({ readOnly: true }),
  action: AdjustmentActionSchema,
  type: AdjustmentTypeSchema.pipe(Schema.withDecodingDefault(Effect.succeed('partial'))),
  transaction_id: TransactionIdSchema.annotate({
    description: 'Paddle ID of the transaction that this adjustment is for, prefixed with `txn_`.',
  }),
  subscription_id: Schema.Union([SubscriptionIdSchema, Schema.Null]).annotate({
    description:
      'Paddle ID for the subscription related to this adjustment, prefixed with `sub_`.\nSet automatically by Paddle based on the `subscription_id` of the related transaction.',
    readOnly: true,
  }),
  customer_id: CustomerIdSchema.annotate({
    description:
      'Paddle ID for the customer related to this adjustment, prefixed with `ctm_`.\nSet automatically by Paddle based on the `customer_id` of the related transaction.',
    readOnly: true,
  }),
  reason: Schema.String.annotate({
    description:
      'Why this adjustment was created. Appears in the Paddle dashboard. Retained for record-keeping purposes.',
  }),
  credit_applied_to_balance: Schema.optionalKey(
    Schema.Union([Schema.Boolean, Schema.Null]).annotate({
      description:
        "Whether this adjustment was applied to the related customer's credit balance. Only returned for `credit` adjustments.",
      readOnly: true,
    }),
  ),
  currency_code: CurrencyCodeSchema.annotate({
    description:
      'Three-letter ISO 4217 currency code for this adjustment. Set automatically by Paddle based on the `currency_code` of the related transaction.',
    readOnly: true,
  }),
  status: AdjustmentStatusSchema.annotate({ readOnly: true }),
  items: Schema.Array(
    Schema.Struct({
      id: AdjustmentItemIdSchema.annotate({
        description: 'Unique Paddle ID for this adjustment item, prefixed with `adjitm_`.',
        readOnly: true,
      }),
      item_id: TransactionItemIdSchema.annotate({
        description:
          'Paddle ID for the transaction item that this adjustment item relates to, prefixed with `txnitm_`.',
      }),
      type: AdjustmentItemTypeSchema.annotate({
        description:
          'Type of adjustment for this transaction item. `tax` adjustments are automatically created by Paddle.\nInclude `amount` when creating a `partial` adjustment.',
      }),
      amount: Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          'Amount adjusted for this transaction item. Required when item `type` is `partial`.',
      }),
      proration: Schema.Union([TransactionItemProrationSchema, Schema.Null]).annotate({
        description: 'How proration was calculated for this adjustment item.',
        readOnly: true,
      }),
      totals: AdjustmentItemTotalsSchema.annotate({ readOnly: true }),
    }),
  )
    .check(Schema.isMinLength(1), Schema.isMaxLength(100))
    .annotate({
      description:
        'List of items on this adjustment. Required if `type` is not populated or set to `partial`.',
    }),
  totals: AdjustmentTotalsSchema.annotate({ readOnly: true }),
  payout_totals: Schema.Union([AdjustmentPayoutTotalsSchema, Schema.Null]).annotate({
    description: 'Breakdown of how this adjustment affects your payout balance.',
    readOnly: true,
  }),
  tax_rates_used: Schema.Array(AdjustmentTaxRatesUsedSchema).annotate({ readOnly: true }),
  created_at: CreatedAtSchema.annotate({ readOnly: true }),
  updated_at: UpdatedAtSchema.annotate({ readOnly: true }),
}).annotate({ description: 'Represents an adjustment entity.' })

export type Adjustment = Schema.Schema.Type<typeof AdjustmentSchema>

export const AdjustmentItemSchema = Schema.Struct({
  item_id: TransactionItemIdSchema.annotate({
    description:
      'Paddle ID for the transaction item that this adjustment item relates to, prefixed with `txnitm_`.',
  }),
  type: AdjustmentItemTypeSchema.annotate({
    description:
      'Type of adjustment for this transaction item. `tax` adjustments are automatically created by Paddle.\nInclude `amount` when creating a `partial` adjustment.',
  }),
  amount: Schema.Union([Schema.String, Schema.Null]).annotate({
    description:
      'Amount adjusted for this transaction item. Required when item `type` is `partial`.',
  }),
  proration: Schema.Union([TransactionItemProrationSchema, Schema.Null]).annotate({
    description: 'How proration was calculated for this adjustment item.',
    readOnly: true,
  }),
  totals: AdjustmentItemTotalsSchema.annotate({ readOnly: true }),
})

export type AdjustmentItem = Schema.Schema.Type<typeof AdjustmentItemSchema>

export const AdjustmentActionQuerySchema = Schema.Literals([
  'credit',
  'refund',
  'chargeback',
  'chargeback_reverse',
  'chargeback_warning',
  'chargeback_warning_reverse',
  'credit_reverse',
]).annotate({ description: 'How this adjustment impacts the related transaction.' })

export type AdjustmentActionQuery = Schema.Schema.Type<typeof AdjustmentActionQuerySchema>

export const AdjustmentStatusQuerySchema = Schema.Literals([
  'pending_approval',
  'approved',
  'rejected',
  'reversed',
]).annotate({
  description:
    'Return entities that match the specified status. Use a comma-separated list to specify multiple status values.',
})

export type AdjustmentStatusQuery = Schema.Schema.Type<typeof AdjustmentStatusQuerySchema>

export const AdjustmentTaxModeSchema = Schema.Literals(['external', 'internal']).annotate({
  description:
    'Whether the amounts to be adjusted are inclusive or exclusive of tax. If `internal`, adjusted amounts are considered to be inclusive of tax. If `external`, Paddle calculates the tax and adds it to the amounts provided.\n\nOnly valid for adjustments where the `type` is `partial`.\n\nIf omitted, defaults to `internal`.',
  writeOnly: true,
})

export type AdjustmentTaxMode = Schema.Schema.Type<typeof AdjustmentTaxModeSchema>

export const AdjustmentItemCreateSchema = Schema.Struct({
  item_id: TransactionItemIdSchema.annotate({
    description:
      'Paddle ID for the transaction item that this adjustment item relates to, prefixed with `txnitm_`.',
  }),
  type: AdjustmentItemTypeSchema.annotate({
    description:
      'Type of adjustment for this transaction item. `tax` adjustments are automatically created by Paddle.\nInclude `amount` when creating a `partial` adjustment.',
  }),
  amount: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.Null]).annotate({
      description:
        'Amount adjusted for this transaction item. Required when item `type` is `partial`.',
    }),
  ),
})

export type AdjustmentItemCreate = Schema.Schema.Type<typeof AdjustmentItemCreateSchema>

export const AdjustmentCreateSchema = Schema.Struct({
  action: AdjustmentActionSchema,
  type: AdjustmentTypeSchema.pipe(Schema.withDecodingDefault(Effect.succeed('partial'))),
  tax_mode: AdjustmentTaxModeSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed('internal')),
  ).annotate({ writeOnly: true }),
  transaction_id: TransactionIdSchema.annotate({
    description:
      "Paddle ID of the transaction that this adjustment is for, prefixed with `txn_`.\n\nAutomatically-collected transactions must be `completed`; manually-collected transactions must have a status of `billed` or `past_due`\n\nYou can't create an adjustment for a transaction that has a refund that's pending approval.",
  }),
  reason: Schema.String.check(Schema.isPattern(/.*\S.*/)).annotate({
    description:
      'Why this adjustment was created. Appears in the Paddle dashboard. Retained for recordkeeping purposes.',
  }),
  items: Schema.optionalKey(
    Schema.Union([Schema.Array(AdjustmentItemCreateSchema), Schema.Null]).annotate({
      description:
        'List of transaction items to adjust. Required if `type` is not populated or set to `partial`.',
    }),
  ),
}).annotate({ description: 'Represents an adjustment entity when creating adjustments.' })

export type AdjustmentCreate = Schema.Schema.Type<typeof AdjustmentCreateSchema>

export const DispositionSchema = Schema.Literals(['attachment', 'inline'])

export type Disposition = Schema.Schema.Type<typeof DispositionSchema>

export const AdjustmentCreditNotePdfSchema = Schema.Struct({
  url: Schema.String.annotate({ description: 'URL of the requested resource.' }),
})

export type AdjustmentCreditNotePdf = Schema.Schema.Type<typeof AdjustmentCreditNotePdfSchema>

export const ImageUrlSchema = Schema.String.check(
  Schema.makeFilter((input) => URL.canParse(input)),
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
).annotate({ description: 'A URL to an image.' })

export type ImageUrl = Schema.Schema.Type<typeof ImageUrlSchema>

export const BalanceCurrencyCodeSchema = Schema.Literals([
  'AUD',
  'CAD',
  'EUR',
  'GBP',
  'USD',
]).annotate({
  description: 'Supported three-letter ISO 4217 currency code for balance currencies.',
})

export type BalanceCurrencyCode = Schema.Schema.Type<typeof BalanceCurrencyCodeSchema>

export const BalanceCurrencySchema = Schema.Struct({
  primary: BalanceCurrencyCodeSchema.annotate({
    description:
      "Currency that your Paddle balance is currently held in and paid out from. Set by Paddle. When you change `preferred`, Paddle updates this to match. That's immediately if more than one currency is in `enabled` or your balance is zero, otherwise after your next payout.",
    readOnly: true,
  }),
  preferred: BalanceCurrencyCodeSchema.annotate({
    description: "Currency that you'd like your Paddle balance to be held in and paid out from.",
  }),
  enabled: Schema.Array(BalanceCurrencyCodeSchema).annotate({
    description: 'Currencies that are enabled to hold a balance for this account. Set by Paddle.',
    readOnly: true,
  }),
}).annotate({ description: 'Represents the balance currency settings for your account.' })

export type BalanceCurrency = Schema.Schema.Type<typeof BalanceCurrencySchema>

export const BalanceCurrencyUpdateSchema = Schema.StructWithRest(
  Schema.Struct({
    preferred: Schema.optionalKey(
      BalanceCurrencyCodeSchema.annotate({
        description:
          "Currency that you'd like your Paddle balance to be held in and paid out from. If more than one currency is in `enabled`, it must be one of them.",
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['preferred'].includes(key))),
  )
  .annotate({
    description: 'Represents the balance currency settings for your account when updating them.',
  })

export type BalanceCurrencyUpdate = Schema.Schema.Type<typeof BalanceCurrencyUpdateSchema>

export const CheckoutDomainHostSchema = Schema.String.check(
  Schema.isPattern(
    /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
  ),
).annotate({ description: 'Checkout domain name.', jsonSchemaExamples: ['example.com'] })

export type CheckoutDomainHost = Schema.Schema.Type<typeof CheckoutDomainHostSchema>

export const BusinessIdSchema = Schema.String.check(Schema.isPattern(/^biz_[a-z\d]{26}$/)).annotate(
  {
    description: 'Unique Paddle ID for this business entity, prefixed with `biz_`.',
    jsonSchemaExamples: ['biz_01grrebrzaee2qj2fqqhmcyzaj'],
  },
)

export type BusinessId = Schema.Schema.Type<typeof BusinessIdSchema>

export const ContactsCreateSchema = Schema.Struct({
  name: Schema.optionalKey(NameSchema.annotate({ description: 'Full name of this contact.' })),
  email: EmailSchema.annotate({ description: 'Email address for this contact.' }),
})

export type ContactsCreate = Schema.Schema.Type<typeof ContactsCreateSchema>

export const BusinessCreateSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(BusinessIdSchema.annotate({ readOnly: true })),
    name: NameSchema.annotate({ description: 'Name of this business.' }),
    company_number: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: 'Company number for this business.',
        jsonSchemaExamples: ['123456789'],
      }),
    ),
    tax_identifier: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: 'Tax or VAT Number for this business.',
        jsonSchemaExamples: ['AB0123456789'],
      }),
    ),
    contacts: Schema.optionalKey(
      Schema.Union([Schema.Array(ContactsCreateSchema), Schema.Null]).annotate({
        description:
          'List of contacts related to this business, typically used for sending invoices.',
      }),
    ),
    custom_data: Schema.optionalKey(
      Schema.Union([CustomDataSchema, Schema.Null]).annotate({
        description: 'Your own structured key-value data.',
      }),
    ),
    import_meta: Schema.optionalKey(
      Schema.Union([ImportMetaSchema, Schema.Null]).annotate({
        description: 'Import information for this entity. `null` if this entity is not imported.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'name',
          'company_number',
          'tax_identifier',
          'contacts',
          'custom_data',
          'import_meta',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Represents a business entity when creating businesses.' })

export type BusinessCreate = Schema.Schema.Type<typeof BusinessCreateSchema>

export const BusinessContactsItemSchema = Schema.Struct({
  name: NameSchema.annotate({ description: 'Full name of this contact.' }),
  email: EmailSchema.annotate({ description: 'Email address for this contact.' }),
})

export type BusinessContactsItem = Schema.Schema.Type<typeof BusinessContactsItemSchema>

export const BusinessSchema = Schema.Struct({
  id: BusinessIdSchema.annotate({ readOnly: true }),
  customer_id: CustomerIdSchema.annotate({
    description: 'Paddle ID for the customer related to this business, prefixed with `ctm_`.',
    readOnly: true,
  }),
  name: NameSchema.annotate({ description: 'Name of this business.' }),
  company_number: Schema.Union([Schema.String, Schema.Null]).annotate({
    description: 'Company number for this business.',
    jsonSchemaExamples: ['123456789'],
  }),
  tax_identifier: Schema.Union([Schema.String, Schema.Null]).annotate({
    description: 'Tax or VAT Number for this business.',
    jsonSchemaExamples: ['AB0123456789'],
  }),
  status: StatusSchema.pipe(Schema.withDecodingDefault(Effect.succeed('active'))),
  contacts: Schema.Array(BusinessContactsItemSchema)
    .check(Schema.isMaxLength(100), Schema.isUnique())
    .annotate({
      description:
        'List of contacts related to this business, typically used for sending invoices.',
    }),
  created_at: CreatedAtSchema.annotate({ readOnly: true }),
  updated_at: UpdatedAtSchema.annotate({ readOnly: true }),
  custom_data: Schema.Union([CustomDataSchema, Schema.Null]).annotate({
    description: 'Your own structured key-value data.',
  }),
  import_meta: Schema.Union([ImportMetaSchema, Schema.Null]).annotate({
    description: 'Import information for this entity. `null` if this entity is not imported.',
  }),
}).annotate({ description: 'Represents a business entity.' })

export type Business = Schema.Schema.Type<typeof BusinessSchema>

export const BusinessUpdateSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.optionalKey(NameSchema.annotate({ description: 'Name of this business.' })),
    company_number: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: 'Company number for this business.',
        jsonSchemaExamples: ['123456789'],
      }),
    ),
    tax_identifier: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: 'Tax or VAT Number for this business.',
        jsonSchemaExamples: ['AB0123456789'],
      }),
    ),
    status: Schema.optionalKey(StatusSchema),
    contacts: Schema.optionalKey(
      Schema.Union([Schema.Array(ContactsCreateSchema), Schema.Null]).annotate({
        description:
          'List of contacts related to this business, typically used for sending invoices.',
      }),
    ),
    custom_data: Schema.optionalKey(
      Schema.Union([CustomDataSchema, Schema.Null]).annotate({
        description: 'Your own structured key-value data.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['name', 'company_number', 'tax_identifier', 'status', 'contacts', 'custom_data'].includes(
          key,
        ),
      ),
    ),
  )
  .annotate({ description: 'Represents a business entity when updating businesses.' })

export type BusinessUpdate = Schema.Schema.Type<typeof BusinessUpdateSchema>

export const PriceNameSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 150, {
    expected: 'a string of at most 150 characters',
  }),
).annotate({
  description:
    'Name of this price, shown to customers at checkout and on invoices. Typically describes how often the related product bills.',
})

export type PriceName = Schema.Schema.Type<typeof PriceNameSchema>

export const EventIdSchema = Schema.String.check(Schema.isPattern(/^evt_[a-z\d]{26}$/)).annotate({
  description: 'Unique Paddle ID for this event, prefixed with `evt_`.',
  jsonSchemaExamples: ['evt_01gks14ge726w50ch2tmaw2a1x'],
  readOnly: true,
})

export type EventId = Schema.Schema.Type<typeof EventIdSchema>

export const PaymentMethodIdSchema = Schema.String.check(
  Schema.isPattern(/^paymtd_[a-z\d]{26}$/),
).annotate({
  description: 'Unique Paddle ID for this payment method entity, prefixed with `paymtd_`.',
  jsonSchemaExamples: ['paymtd_01hkm9xwqpbbpr1ksmvg3sx3v1'],
})

export type PaymentMethodId = Schema.Schema.Type<typeof PaymentMethodIdSchema>

export const ClientTokenIdSchema = Schema.String.check(
  Schema.isPattern(/^ctkn_[a-z\d]{26}$/),
).annotate({
  description: 'Unique Paddle ID for this client-side token entity, prefixed with `ctkn_`.',
  jsonSchemaExamples: ['ctkn_01ghbkd0frb9k95cnhwd1bxpvk'],
})

export type ClientTokenId = Schema.Schema.Type<typeof ClientTokenIdSchema>

export const ClientTokenTokenSchema = Schema.String.annotate({
  description:
    'A client-side token, prefixed with `test` or `live` depending on the environment of your account.  Pass as the `token` parameter when initializing Paddle.js to authenticate.',
})

export type ClientTokenToken = Schema.Schema.Type<typeof ClientTokenTokenSchema>

export const ClientTokenNameSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 150, {
    expected: 'a string of at most 150 characters',
  }),
).annotate({
  description: 'Short name of this client-side token. Typically unique and human-identifiable.',
})

export type ClientTokenName = Schema.Schema.Type<typeof ClientTokenNameSchema>

export const ClientTokenDescriptionSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 500, {
    expected: 'a string of at most 500 characters',
  }),
).annotate({
  description:
    "Short description of this client-side token. Typically gives details about what the token is used for and where it's used.",
})

export type ClientTokenDescription = Schema.Schema.Type<typeof ClientTokenDescriptionSchema>

export const ClientTokenStatusSchema = Schema.Literals(['active', 'revoked']).annotate({
  description: 'Status of this client-side token.',
})

export type ClientTokenStatus = Schema.Schema.Type<typeof ClientTokenStatusSchema>

export const TaxCategorySchema = Schema.Literals([
  'digital-goods',
  'ebooks',
  'implementation-services',
  'professional-services',
  'saas',
  'software-programming-services',
  'standard',
  'training-services',
  'website-hosting',
]).annotate({
  description:
    'Tax category for this product. Used for charging the correct rate of tax. Selected tax category must be enabled on your Paddle account.',
})

export type TaxCategory = Schema.Schema.Type<typeof TaxCategorySchema>

export const DiscountIdSchema = Schema.String.check(Schema.isPattern(/^dsc_[a-z\d]{26}$/)).annotate(
  {
    description: 'Unique Paddle ID for this discount, prefixed with `dsc_`.',
    jsonSchemaExamples: ['dsc_01gv5kpg05xp104ek2fmgjwttf'],
  },
)

export type DiscountId = Schema.Schema.Type<typeof DiscountIdSchema>

export const DiscountStatusSchema = Schema.Literals(['active', 'archived']).annotate({
  description: 'Whether this entity can be used in Paddle.',
})

export type DiscountStatus = Schema.Schema.Type<typeof DiscountStatusSchema>

export const DiscountCodeSchema = Schema.String.check(
  Schema.isPattern(/^[a-zA-Z0-9]{1,32}$/),
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 32, {
    expected: 'a string of at most 32 characters',
  }),
).annotate({
  description:
    'Unique code that customers can use to apply this discount at checkout. Use letters and numbers only, up to 32 characters. Not case-sensitive.',
})

export type DiscountCode = Schema.Schema.Type<typeof DiscountCodeSchema>

export const DiscountTypeSchema = Schema.Literals(['flat', 'flat_per_seat', 'percentage']).annotate(
  {
    description:
      'Type of discount. Determines how this discount impacts the checkout or transaction total.',
  },
)

export type DiscountType = Schema.Schema.Type<typeof DiscountTypeSchema>

export const DiscountRestrictToSchema = Schema.String.check(
  Schema.isPattern(/^(pri|pro)_[a-z\d]{26}$/),
)

export type DiscountRestrictTo = Schema.Schema.Type<typeof DiscountRestrictToSchema>

export const DiscountModeSchema = Schema.Literals(['standard', 'custom']).annotate({
  description:
    'Discount mode. Standard discounts are considered part of your catalog and are shown in the Paddle dashboard.',
})

export type DiscountMode = Schema.Schema.Type<typeof DiscountModeSchema>

export const DiscountGroupIdSchema = Schema.String.check(
  Schema.isPattern(/^dsg_[a-z\d]{26}$/),
).annotate({
  description: 'Unique Paddle ID for this discount group, prefixed with `dsg_`.',
  jsonSchemaExamples: ['dsg_01js2gqehzccfkywgx1jk2mtsp'],
})

export type DiscountGroupId = Schema.Schema.Type<typeof DiscountGroupIdSchema>

export const PublicTransactionOriginSchema = Schema.Literals([
  'api',
  'subscription_charge',
  'subscription_payment_method_change',
  'subscription_recurring',
  'subscription_update',
  'web',
])

export type PublicTransactionOrigin = Schema.Schema.Type<typeof PublicTransactionOriginSchema>

export const TransactionOriginSchema = PublicTransactionOriginSchema

export type TransactionOrigin = Schema.Schema.Type<typeof TransactionOriginSchema>

export const CollectionModeSchema = Schema.Literals(['automatic', 'manual']).annotate({
  description: 'How payment is collected. `automatic` for checkout, `manual` for invoices.',
})

export type CollectionMode = Schema.Schema.Type<typeof CollectionModeSchema>

export const DurationIntervalSchema = Schema.Literals(['day', 'week', 'month', 'year'])

export type DurationInterval = Schema.Schema.Type<typeof DurationIntervalSchema>

export const DurationSchema = Schema.Struct({
  interval: DurationIntervalSchema.annotate({ description: 'Unit of time.' }),
  frequency: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
    description: 'Amount of time.',
  }),
})

export type Duration = Schema.Schema.Type<typeof DurationSchema>

export const BillingDetailsSchema = Schema.Struct({
  enable_checkout: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Whether the related transaction may be paid using Paddle Checkout. If omitted when creating a transaction, defaults to `false`.',
  }),
  purchase_order_number: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ).annotate({ description: 'Customer purchase order number. Appears on invoice documents.' }),
  additional_information: Schema.Union([Schema.String, Schema.Null]).annotate({
    description:
      'Notes or other information to include on this invoice. Appears on invoice documents.',
  }),
  payment_terms: DurationSchema.annotate({
    description:
      'How long a customer has to pay this invoice once issued. The invoice is due at the end of its payment terms, and is marked as `past_due` 24 hours after its due date if unpaid.',
  }),
}).annotate({ description: 'Details for invoicing. Required if `collection_mode` is `manual`.' })

export type BillingDetails = Schema.Schema.Type<typeof BillingDetailsSchema>

export const PriceIdSchema = Schema.String.check(Schema.isPattern(/^pri_[a-z\d]{26}$/)).annotate({
  description: 'Unique Paddle ID for this price, prefixed with `pri_`.',
  jsonSchemaExamples: ['pri_01gsz8z1q1n00f12qt82y31smh'],
})

export type PriceId = Schema.Schema.Type<typeof PriceIdSchema>

export const ProductIdSchema = Schema.String.check(Schema.isPattern(/^pro_[a-z\d]{26}$/)).annotate({
  description: 'Unique Paddle ID for this product, prefixed with `pro_`.',
  jsonSchemaExamples: ['pro_01gsz97mq9pa4fkyy0wqenepkz'],
})

export type ProductId = Schema.Schema.Type<typeof ProductIdSchema>

export const CatalogTypeSchema = Schema.Literals(['custom', 'standard']).annotate({
  description:
    'Type of item. Standard items are considered part of your catalog and are shown in the Paddle dashboard.',
})

export type CatalogType = Schema.Schema.Type<typeof CatalogTypeSchema>

export const PriceRequiresPaymentMethodSchema = Schema.Boolean.annotate({
  description:
    'Whether this price requires a payment method (`true`) or not (`false`) when trialing. If `false`, customers can sign up for subscription without entering their payment details, often referred to as a "cardless trial."',
})

export type PriceRequiresPaymentMethod = Schema.Schema.Type<typeof PriceRequiresPaymentMethodSchema>

export const MoneyOptionalCurrencySchema = Schema.Struct({
  amount: Schema.String.annotate({
    description:
      'Amount in the lowest denomination for the currency, e.g. 10 USD = 1000 (cents). Although represented as a string, this value must be a valid integer.',
  }),
  currency_code: Schema.optionalKey(CurrencyCodeSchema),
}).annotate({
  description:
    'A representation of monetary value unformatted in the lowest denomination with optional currency code.',
})

export type MoneyOptionalCurrency = Schema.Schema.Type<typeof MoneyOptionalCurrencySchema>

export const PriceTrialUnitPriceOverrideSchema = Schema.StructWithRest(
  Schema.Struct({
    country_codes: Schema.Array(CountryCodeSchema)
      .check(Schema.isMinLength(1), Schema.isUnique())
      .annotate({
        description:
          'Supported two-letter ISO 3166-1 alpha-2 country code. Customers located in the listed countries are charged the override price.',
      }),
    unit_price: MoneyOptionalCurrencySchema.annotate({
      description:
        'Override price. This price applies to customers located in the countries for this unit price override.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['country_codes', 'unit_price'].includes(key)),
    ),
  )
  .annotate({
    description:
      'Override price for the trial period. Customers located in the listed countries are charged the override price during the trial.',
  })

export type PriceTrialUnitPriceOverride = Schema.Schema.Type<
  typeof PriceTrialUnitPriceOverrideSchema
>

export const PriceTrialDurationSchema = Schema.Struct({
  interval: DurationIntervalSchema.annotate({ description: 'Unit of time.' }),
  frequency: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
    description: 'Amount of time.',
  }),
  requires_payment_method: PriceRequiresPaymentMethodSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed(true)),
  ),
  unit_price: Schema.optionalKey(
    Schema.Union([MoneyOptionalCurrencySchema, Schema.Null]).annotate({
      description:
        'Trial price. Customers are billed this amount for the duration of the trial period. Applies to all customers except those in countries with `unit_price_overrides`. If `null`, customers are not charged during the trial.',
    }),
  ),
  unit_price_overrides: Schema.optionalKey(
    Schema.Array(PriceTrialUnitPriceOverrideSchema)
      .check(Schema.isMaxLength(250))
      .annotate({
        description:
          'List of unit price overrides for trial pricing. Use to override base trial price with a custom trial price and currency for a country or group of countries.',
      }),
  ),
})

export type PriceTrialDuration = Schema.Schema.Type<typeof PriceTrialDurationSchema>

export const TaxModeSchema = Schema.Literals([
  'account_setting',
  'external',
  'internal',
  'location',
]).annotate({ description: 'How tax is calculated for this price.' })

export type TaxMode = Schema.Schema.Type<typeof TaxModeSchema>

export const MoneySchema = Schema.Struct({
  amount: Schema.String.annotate({
    description:
      'Amount in the lowest denomination for the currency, e.g. 10 USD = 1000 (cents). Although represented as a string, this value must be a valid integer.',
  }),
  currency_code: CurrencyCodeSchema,
}).annotate({
  description:
    'A base representation of monetary value unformatted in the lowest denomination with currency code.',
})

export type Money = Schema.Schema.Type<typeof MoneySchema>

export const UnitPriceOverrideSchema = Schema.StructWithRest(
  Schema.Struct({
    country_codes: Schema.Array(CountryCodeSchema)
      .check(Schema.isMinLength(1), Schema.isUnique())
      .annotate({
        description:
          'Supported two-letter ISO 3166-1 alpha-2 country code. Customers located in the listed countries are charged the override price.',
      }),
    unit_price: MoneySchema.annotate({
      description:
        'Override price. This price applies to customers located in the countries for this unit price override.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['country_codes', 'unit_price'].includes(key)),
  ),
)

export type UnitPriceOverride = Schema.Schema.Type<typeof UnitPriceOverrideSchema>

export const PriceQuantitySchema = Schema.Struct({
  minimum: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(999999999),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
    .annotate({
      description:
        'Minimum quantity of the product related to this price that can be bought. Required if `maximum` set.',
      jsonSchemaExamples: [1],
    }),
  maximum: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(999999999),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
    .annotate({
      description:
        'Maximum quantity of the product related to this price that can be bought. Required if `minimum` set. Must be greater than or equal to the `minimum` value.',
      jsonSchemaExamples: [100],
    }),
}).annotate({ jsonSchemaExamples: [{ minimum: 1, maximum: 100 }] })

export type PriceQuantity = Schema.Schema.Type<typeof PriceQuantitySchema>

export const TotalsSchema = Schema.Struct({
  subtotal: Schema.String.annotate({
    description:
      'Subtotal before discount, tax, and deductions. If an item, unit price multiplied by quantity.',
    jsonSchemaExamples: ['15000'],
    readOnly: true,
  }),
  discount: Schema.String.annotate({
    description:
      'Total discount as a result of any discounts applied.\n\nExcept for percentage discounts, Paddle applies tax to discounts based on the line item `price.tax_mode`. If `price.tax_mode` for a line item is `internal`, Paddle removes tax from the discount applied.',
    jsonSchemaExamples: ['0'],
    readOnly: true,
  }),
  tax: Schema.String.annotate({
    description: 'Total tax on the subtotal.',
    jsonSchemaExamples: ['1500'],
    readOnly: true,
  }),
  total: Schema.String.annotate({
    description: 'Total after discount and tax.',
    jsonSchemaExamples: ['16500'],
    readOnly: true,
  }),
}).annotate({
  description:
    'Breakdown of a charge in the lowest denomination of a currency (e.g. cents for USD).',
  readOnly: true,
})

export type Totals = Schema.Schema.Type<typeof TotalsSchema>

export const TransactionDetailsTaxRatesUsedItemSchema = Schema.Struct({
  tax_rate: Schema.String.annotate({
    description: 'Rate used to calculate tax for this transaction.',
    jsonSchemaExamples: ['0.2'],
    readOnly: true,
  }),
  totals: TotalsSchema.annotate({
    description: 'Calculated totals for the tax applied to this transaction.',
  }),
})

export type TransactionDetailsTaxRatesUsedItem = Schema.Schema.Type<
  typeof TransactionDetailsTaxRatesUsedItemSchema
>

export const TransactionTotalsSchema = Schema.Struct({
  subtotal: Schema.String.annotate({
    description:
      'Subtotal before discount, tax, and deductions. If an item, unit price multiplied by quantity.',
    jsonSchemaExamples: ['15000'],
    readOnly: true,
  }),
  discount: Schema.String.annotate({
    description:
      'Total discount as a result of any discounts applied.\n\nExcept for percentage discounts, Paddle applies tax to discounts based on the line item `price.tax_mode`. If `price.tax_mode` for a line item is `internal`, Paddle removes tax from the discount applied.',
    jsonSchemaExamples: ['0'],
    readOnly: true,
  }),
  tax: Schema.String.annotate({
    description: 'Total tax on the subtotal.',
    jsonSchemaExamples: ['1500'],
    readOnly: true,
  }),
  total: Schema.String.annotate({
    description: 'Total after discount and tax.',
    jsonSchemaExamples: ['16500'],
    readOnly: true,
  }),
  credit: Schema.String.annotate({
    description:
      "Total credit applied to this transaction. This includes credits applied using a customer's credit balance and adjustments to a `billed` transaction.",
    jsonSchemaExamples: ['0'],
  }),
  credit_to_balance: Schema.String.annotate({
    description:
      'Additional credit generated from negative `details.line_items`. This credit is added to the customer balance.',
    jsonSchemaExamples: ['0'],
  }),
  balance: Schema.String.annotate({
    description: 'Total due on a transaction after credits and any payments.',
    jsonSchemaExamples: ['16500'],
  }),
  grand_total: Schema.String.annotate({
    description: 'Total due on a transaction after credits but before any payments.',
    jsonSchemaExamples: ['16500'],
  }),
  grand_total_tax: Schema.String.annotate({
    description:
      'Net tax amount included in `grand_total`. Equals the full `tax` amount unless credits are applied, in which case this value is proportionally reduced.',
    jsonSchemaExamples: ['83'],
    readOnly: true,
  }),
  fee: Schema.Union([Schema.String, Schema.Null]).annotate({
    description:
      'Total fee taken by Paddle for this transaction. `null` until the transaction is `completed` and the fee is processed.',
    jsonSchemaExamples: ['825'],
  }),
  earnings: Schema.Union([Schema.String, Schema.Null]).annotate({
    description:
      'Total earnings for this transaction. This is the total minus the Paddle fee. `null` until the transaction is `completed` and the fee is processed.',
    jsonSchemaExamples: ['15675'],
  }),
  currency_code: CurrencyCodeSchema.annotate({
    description: 'Three-letter ISO 4217 currency code of the currency used for this transaction.',
  }),
}).annotate({
  description:
    'Breakdown of the total for a transaction. These numbers can be negative when dealing with subscription updates that result in credit.',
})

export type TransactionTotals = Schema.Schema.Type<typeof TransactionTotalsSchema>

export const TransactionTotalsAdjustedSchema = Schema.Struct({
  subtotal: Schema.String.annotate({
    description:
      'Subtotal before discount, tax, and deductions. If an item, unit price multiplied by quantity.',
    jsonSchemaExamples: ['15000'],
  }),
  tax: Schema.String.annotate({
    description: 'Total tax on the subtotal.',
    jsonSchemaExamples: ['1500'],
  }),
  total: Schema.String.annotate({ description: 'Total after tax.', jsonSchemaExamples: ['16500'] }),
  grand_total: Schema.String.annotate({
    description: 'Total due after credits but before any payments.',
    jsonSchemaExamples: ['16500'],
  }),
  grand_total_tax: Schema.String.annotate({
    description:
      'Net tax amount included in `grand_total`. Equals the full `tax` amount unless credits are applied, in which case this value is proportionally reduced.',
    jsonSchemaExamples: ['83'],
    readOnly: true,
  }),
  fee: Schema.Union([Schema.String, Schema.Null]).annotate({
    description:
      'Total fee taken by Paddle for this transaction. `null` until the transaction is `completed` and the fee is processed.',
    jsonSchemaExamples: ['825'],
  }),
  retained_fee: Schema.String.annotate({
    description: 'Total Paddle fees retained for this adjustment.',
    jsonSchemaExamples: ['300'],
    readOnly: true,
  }),
  earnings: Schema.Union([Schema.String, Schema.Null]).annotate({
    description:
      'Total earnings for this transaction. This is the total minus the fee.\n`null` until the transaction is `completed` and the fee is processed.',
    jsonSchemaExamples: ['15675'],
  }),
  currency_code: CurrencyCodeSchema.annotate({
    description: 'Three-letter ISO 4217 currency code of the currency used for this transaction.',
  }),
}).annotate({
  description: 'Breakdown of the totals for a transaction after adjustments.',
  readOnly: true,
})

export type TransactionTotalsAdjusted = Schema.Schema.Type<typeof TransactionTotalsAdjustedSchema>

export const CurrencyExchangeRateSchema = Schema.String.annotate({
  description:
    'Currency exchange rate, including margin if applicable. `1.0` if the transaction currency matches your payout currency.',
  jsonSchemaExamples: ['1.0513135'],
})

export type CurrencyExchangeRate = Schema.Schema.Type<typeof CurrencyExchangeRateSchema>

export const TransactionPayoutTotalsSchema = Schema.Struct({
  subtotal: Schema.String.annotate({
    description: 'Total before tax and fees.',
    jsonSchemaExamples: ['15000'],
  }),
  discount: Schema.String.annotate({
    description:
      'Total discount as a result of any discounts applied.\nExcept for percentage discounts, Paddle applies tax to discounts based on the line item `price.tax_mode`. If `price.tax_mode` for a line item is `internal`, Paddle removes tax from the discount applied.',
    jsonSchemaExamples: ['0'],
  }),
  tax: Schema.String.annotate({
    description: 'Total tax on the subtotal.',
    jsonSchemaExamples: ['1500'],
  }),
  total: Schema.String.annotate({ description: 'Total after tax.', jsonSchemaExamples: ['16500'] }),
  credit: Schema.String.annotate({
    description:
      "Total credit applied to this transaction. This includes credits applied using a customer's credit balance and adjustments to a `billed` transaction.",
    jsonSchemaExamples: ['0'],
  }),
  credit_to_balance: Schema.String.annotate({
    description:
      'Additional credit generated from negative `details.line_items`. This credit is added to the customer balance.',
    jsonSchemaExamples: ['0'],
  }),
  balance: Schema.String.annotate({
    description: 'Total due on a transaction after credits and any payments.',
    jsonSchemaExamples: ['16500'],
  }),
  grand_total: Schema.String.annotate({
    description: 'Total due on a transaction after credits but before any payments.',
    jsonSchemaExamples: ['16500'],
  }),
  grand_total_tax: Schema.String.annotate({
    description:
      'Net tax amount included in `grand_total`. Equals the full `tax` amount unless credits are applied, in which case this value is proportionally reduced.',
    jsonSchemaExamples: ['83'],
    readOnly: true,
  }),
  fee: Schema.String.annotate({
    description: 'Total fee taken by Paddle for this payout.',
    jsonSchemaExamples: ['825'],
  }),
  earnings: Schema.String.annotate({
    description: 'Total earnings for this payout. This is the subtotal minus the Paddle fee.',
    jsonSchemaExamples: ['15675'],
  }),
  currency_code: CurrencyCodePayoutSchema.annotate({
    description:
      'Three-letter ISO 4217 currency code used for the payout for this transaction. If your primary currency has changed, this reflects the primary currency at the time the transaction was billed.',
  }),
  exchange_rate: CurrencyExchangeRateSchema.pipe(Schema.withDecodingDefault(Effect.succeed('1'))),
  fee_rate: Schema.String.annotate({
    description: 'Paddle fee rate that was applied to this transaction.',
    jsonSchemaExamples: ['0.05'],
  }),
}).annotate({
  description:
    'Breakdown of the payout total for a transaction. `null` until the transaction is `completed`. Returned in your payout currency.',
  readOnly: true,
})

export type TransactionPayoutTotals = Schema.Schema.Type<typeof TransactionPayoutTotalsSchema>

export const TransactionPayoutTotalsAdjustedChargebackFeeOriginalSchema = Schema.Struct({
  amount: Schema.String.annotate({
    description: 'Fee amount for this chargeback in the original currency.',
    jsonSchemaExamples: ['1500'],
  }),
  currency_code: CurrencyCodeChargebackSchema.annotate({
    description: 'Three-letter ISO 4217 currency code for the original chargeback fee.',
    jsonSchemaExamples: ['USD'],
  }),
}).annotate({
  description:
    'Chargeback fee before conversion to the payout currency. `null` when the chargeback fee is the same as the payout currency.',
})

export type TransactionPayoutTotalsAdjustedChargebackFeeOriginal = Schema.Schema.Type<
  typeof TransactionPayoutTotalsAdjustedChargebackFeeOriginalSchema
>

export const TransactionPayoutTotalsAdjustedChargebackFeeSchema = Schema.Struct({
  amount: Schema.String.annotate({
    description: 'Chargeback fee converted into the payout currency.',
    jsonSchemaExamples: ['1680'],
  }),
  original: Schema.Union([
    TransactionPayoutTotalsAdjustedChargebackFeeOriginalSchema,
    Schema.Null,
  ]).annotate({
    description:
      'Chargeback fee before conversion to the payout currency. `null` when the chargeback fee is the same as the payout currency.',
  }),
}).annotate({ description: 'Details of any chargeback fees incurred for this transaction.' })

export type TransactionPayoutTotalsAdjustedChargebackFee = Schema.Schema.Type<
  typeof TransactionPayoutTotalsAdjustedChargebackFeeSchema
>

export const TransactionPayoutTotalsAdjustedSchema = Schema.Struct({
  subtotal: Schema.String.annotate({
    description: 'Total before tax and fees.',
    jsonSchemaExamples: ['15000'],
  }),
  tax: Schema.String.annotate({
    description: 'Total tax on the subtotal.',
    jsonSchemaExamples: ['1500'],
  }),
  total: Schema.String.annotate({ description: 'Total after tax.', jsonSchemaExamples: ['16500'] }),
  fee: Schema.String.annotate({
    description: 'Total fee taken by Paddle for this payout.',
    jsonSchemaExamples: ['825'],
  }),
  retained_fee: Schema.String.annotate({
    description: 'Paddle fees retained for this adjustment.',
    jsonSchemaExamples: ['300'],
    readOnly: true,
  }),
  chargeback_fee: TransactionPayoutTotalsAdjustedChargebackFeeSchema.annotate({
    description: 'Details of any chargeback fees incurred for this transaction.',
  }),
  earnings: Schema.String.annotate({
    description: 'Total earnings for this payout. This is the subtotal minus the fee.',
    jsonSchemaExamples: ['15675'],
  }),
  currency_code: CurrencyCodePayoutSchema.annotate({
    description:
      'Three-letter ISO 4217 currency code used for the payout for this transaction. If your primary currency has changed, this reflects the primary currency at the time the transaction was billed.',
  }),
  exchange_rate: CurrencyExchangeRateSchema,
}).annotate({
  description:
    'Breakdown of the payout total for a transaction after adjustments. `null` until the transaction is `completed`.',
  readOnly: true,
})

export type TransactionPayoutTotalsAdjusted = Schema.Schema.Type<
  typeof TransactionPayoutTotalsAdjustedSchema
>

export const ProductNameSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 200, {
    expected: 'a string of at most 200 characters',
  }),
).annotate({ description: 'Name of this product.' })

export type ProductName = Schema.Schema.Type<typeof ProductNameSchema>

export const EmptyStringSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length === 0, { expected: 'a string of 0 characters' }),
)

export type EmptyString = Schema.Schema.Type<typeof EmptyStringSchema>

export const ProductSchema = Schema.Struct({
  id: ProductIdSchema.annotate({ readOnly: true }),
  name: ProductNameSchema,
  description: Schema.Union([Schema.String, Schema.Null]).annotate({
    description: 'Short description for this product.',
  }),
  type: CatalogTypeSchema.pipe(Schema.withDecodingDefault(Effect.succeed('standard'))),
  tax_category: TaxCategorySchema,
  image_url: Schema.Union([ImageUrlSchema, Schema.Null, EmptyStringSchema]).annotate({
    description: 'Image for this product. Included in the checkout and on some customer documents.',
  }),
  custom_data: Schema.Union([CustomDataSchema, Schema.Null]).annotate({
    description: 'Your own structured key-value data.',
  }),
  status: StatusSchema.pipe(Schema.withDecodingDefault(Effect.succeed('active'))),
  import_meta: Schema.Union([ImportMetaSchema, Schema.Null]).annotate({
    description: 'Import information for this entity. `null` if this entity is not imported.',
  }),
  created_at: CreatedAtSchema.annotate({ readOnly: true }),
  updated_at: UpdatedAtSchema.annotate({ readOnly: true }),
}).annotate({ description: 'Represents a product entity.' })

export type Product = Schema.Schema.Type<typeof ProductSchema>

export const PaymentAttemptStatusSchema = Schema.Literals([
  'authorized',
  'authorized_flagged',
  'canceled',
  'captured',
  'error',
  'action_required',
  'pending_no_action_required',
  'created',
  'unknown',
  'dropped',
]).annotate({ description: 'Status of this payment attempt.', readOnly: true })

export type PaymentAttemptStatus = Schema.Schema.Type<typeof PaymentAttemptStatusSchema>

export const ErrorCodeSchema = Schema.Literals([
  'already_canceled',
  'already_refunded',
  'authentication_failed',
  'blocked_by_policy',
  'blocked_card',
  'canceled',
  'declined',
  'declined_not_retryable',
  'expired_card',
  'fraud',
  'invalid_amount',
  'invalid_payment_details',
  'issuer_unavailable',
  'not_enough_balance',
  'preferred_network_not_supported',
  'prepaid_card_not_supported',
  'psp_error',
  'redacted_payment_method',
  'system_error',
  'transaction_not_permitted',
  'unknown',
]).annotate({
  description:
    'Reason why a payment attempt failed. Returns `null` if payment captured successfully.',
})

export type ErrorCode = Schema.Schema.Type<typeof ErrorCodeSchema>

export const TransactionPaymentMethodTypeSchema = Schema.Literals([
  'alipay',
  'apple_pay',
  'bancontact',
  'blik',
  'card',
  'google_pay',
  'ideal',
  'kakao_pay',
  'korea_local',
  'south_korea_local_card',
  'mb_way',
  'naver_pay',
  'offline',
  'payco',
  'paypal',
  'pix',
  'samsung_pay',
  'unknown',
  'upi',
  'wechat_pay',
  'wire_transfer',
]).annotate({ description: 'Type of payment method used for this payment attempt.' })

export type TransactionPaymentMethodType = Schema.Schema.Type<
  typeof TransactionPaymentMethodTypeSchema
>

export const KoreaLocalUnderlyingPaymentMethodTypeSchema = Schema.Literals([
  'bc',
  'citi',
  'hana',
  'hyundai',
  'jeju',
  'jeonbuk',
  'kakaobank',
  'kakaopay',
  'kbank',
  'kdbbank',
  'kookmin',
  'kwangju',
  'lotte',
  'mg',
  'naverpaycard',
  'naverpaypoint',
  'nh',
  'payco',
  'post',
  'samsung',
  'samsungpay',
  'savingsbank',
  'shinhan',
  'shinhyup',
  'suhyup',
  'tossbank',
  'unknown',
  'woori',
]).annotate({
  description:
    'Type of Korean payment method used to pay. Deprecated - use top-level type objects instead.',
  jsonSchemaDeprecated: true,
  readOnly: true,
})

export type KoreaLocalUnderlyingPaymentMethodType = Schema.Schema.Type<
  typeof KoreaLocalUnderlyingPaymentMethodTypeSchema
>

export const KoreaLocalUnderlyingDetailsSchema = Schema.Struct({
  type: KoreaLocalUnderlyingPaymentMethodTypeSchema.annotate({
    jsonSchemaDeprecated: true,
    readOnly: true,
  }),
}).annotate({
  description:
    'Information about the Korean payment method used to pay. `null` unless the type is `korea_local`. Deprecated - use top-level type objects instead.',
  jsonSchemaDeprecated: true,
})

export type KoreaLocalUnderlyingDetails = Schema.Schema.Type<
  typeof KoreaLocalUnderlyingDetailsSchema
>

export const UnderlyingDetailsSchema = Schema.Struct({
  korea_local: Schema.Union([KoreaLocalUnderlyingDetailsSchema, Schema.Null]).annotate({
    readOnly: true,
  }),
}).annotate({
  description:
    'Information about the underlying payment method used to pay. Populated for payment methods that offer multiple payment options, like `korea_local`. Deprecated - use top-level type objects instead.',
  jsonSchemaDeprecated: true,
})

export type UnderlyingDetails = Schema.Schema.Type<typeof UnderlyingDetailsSchema>

export const SouthKoreaLocalCardTypeSchema = Schema.Literals([
  'bc',
  'citi',
  'hana',
  'hyundai',
  'jeju',
  'jeonbuk',
  'kakaobank',
  'kbank',
  'kdbbank',
  'kookmin',
  'kwangju',
  'lotte',
  'mg',
  'nh',
  'post',
  'samsung',
  'savingsbank',
  'shinhan',
  'shinhyup',
  'suhyup',
  'tossbank',
  'unknown',
  'woori',
]).annotate({ description: 'Type of Korean credit or debit card used to pay.' })

export type SouthKoreaLocalCardType = Schema.Schema.Type<typeof SouthKoreaLocalCardTypeSchema>

export const CardLast4Schema = Schema.String.annotate({
  description: 'Last four digits of the card used to pay.',
  jsonSchemaExamples: ['4242'],
})

export type CardLast4 = Schema.Schema.Type<typeof CardLast4Schema>

export const SouthKoreaLocalCardSchema = Schema.Struct({
  type: Schema.optionalKey(SouthKoreaLocalCardTypeSchema),
  last4: Schema.optionalKey(CardLast4Schema),
}).annotate({ description: 'Information about the Korean credit or debit card used to pay.' })

export type SouthKoreaLocalCard = Schema.Schema.Type<typeof SouthKoreaLocalCardSchema>

export const CardTypeSchema = Schema.Literals([
  'american_express',
  'diners_club',
  'discover',
  'jcb',
  'mada',
  'maestro',
  'mastercard',
  'union_pay',
  'unknown',
  'visa',
]).annotate({ description: 'Type of credit or debit card used to pay.' })

export type CardType = Schema.Schema.Type<typeof CardTypeSchema>

export const CardExpiryMonthSchema = Schema.Number.check(Schema.isInt()).annotate({
  description: 'Month of the expiry date of the card used to pay.',
  jsonSchemaExamples: [12],
})

export type CardExpiryMonth = Schema.Schema.Type<typeof CardExpiryMonthSchema>

export const CardExpiryYearSchema = Schema.Number.check(Schema.isInt()).annotate({
  description: 'Year of the expiry date of the card used to pay.',
  jsonSchemaExamples: [2028],
})

export type CardExpiryYear = Schema.Schema.Type<typeof CardExpiryYearSchema>

export const CardCardholderNameSchema = Schema.String.annotate({
  description: 'The name on the card used to pay.',
})

export type CardCardholderName = Schema.Schema.Type<typeof CardCardholderNameSchema>

export const CardSchema = Schema.Struct({
  type: CardTypeSchema,
  last4: CardLast4Schema,
  expiry_month: CardExpiryMonthSchema,
  expiry_year: CardExpiryYearSchema,
  cardholder_name: CardCardholderNameSchema,
}).annotate({ description: 'Card metadata' })

export type Card = Schema.Schema.Type<typeof CardSchema>

export const TransactionPaypalSchema = Schema.Struct({
  email: Schema.String.annotate({
    description: 'Email address associated with the PayPal account.',
    jsonSchemaExamples: ['john.doe@example.com'],
  }),
  reference: Schema.Union([Schema.String, Schema.Null]).annotate({
    description:
      'PayPal billing agreement identifier. Only populated for subscription payments where a billing agreement was created between the customer and PayPal. `null` for one-off PayPal payments.',
  }),
}).annotate({ description: 'PayPal payment attempt metadata' })

export type TransactionPaypal = Schema.Schema.Type<typeof TransactionPaypalSchema>

export const MethodDetailsSchema = Schema.Struct({
  type: TransactionPaymentMethodTypeSchema,
  underlying_details: Schema.Union([UnderlyingDetailsSchema, Schema.Null]).annotate({
    jsonSchemaDeprecated: true,
    readOnly: true,
  }),
  south_korea_local_card: Schema.Union([SouthKoreaLocalCardSchema, Schema.Null]).annotate({
    description:
      'Information about the Korean credit or debit card used to pay. `null` unless `type` is `south_korea_local_card`.',
  }),
  card: Schema.Union([CardSchema, Schema.Null]).annotate({
    description:
      'Information about the credit or debit card used to pay. `null` unless `type` is `card`.',
  }),
  paypal: Schema.Union([TransactionPaypalSchema, Schema.Null]).annotate({
    description:
      'Information about the PayPal account used to pay. `null` unless `type` is `paypal`.',
  }),
}).annotate({ description: 'Information about the payment method used for a payment attempt.' })

export type MethodDetails = Schema.Schema.Type<typeof MethodDetailsSchema>

export const TransactionPaymentAttemptSchema = Schema.Struct({
  payment_attempt_id: Schema.String.annotate({
    description: 'UUID for this payment attempt.',
    jsonSchemaExamples: ['497f776b-851d-4ebf-89ab-8ba0f75d2d6a'],
  }),
  stored_payment_method_id: Schema.String.annotate({
    description:
      'UUID for the stored payment method used for this payment attempt. Deprecated - use `payment_method_id` instead.',
    jsonSchemaExamples: ['7636e781-3969-49f4-9c77-8226232e28a6'],
    jsonSchemaDeprecated: true,
  }),
  payment_method_id: Schema.Union([PaymentMethodIdSchema, Schema.Null]).annotate({
    description:
      'Paddle ID of the payment method used for this payment attempt, prefixed with `paymtd_`.',
  }),
  amount: Schema.String.annotate({
    description:
      'Amount for collection in the lowest denomination of a currency (e.g. cents for USD).',
    jsonSchemaExamples: ['1050'],
  }),
  status: PaymentAttemptStatusSchema,
  error_code: Schema.Union([ErrorCodeSchema, Schema.Null]).annotate({
    description:
      'Reason why a payment attempt failed. Returns `null` if payment captured successfully.',
  }),
  method_details: MethodDetailsSchema,
  created_at: CreatedAtSchema,
  captured_at: Schema.Union([TimestampSchema, Schema.Null]).annotate({
    description:
      'RFC 3339 datetime string of when this payment was captured. `null` if `status` is not `captured`.',
  }),
}).annotate({ readOnly: true })

export type TransactionPaymentAttempt = Schema.Schema.Type<typeof TransactionPaymentAttemptSchema>

export const TransactionCheckoutSchema = Schema.Struct({
  url: Schema.Union([Schema.String, Schema.Null]).annotate({
    description:
      'Paddle Checkout URL for this transaction, composed of the URL passed in the request or your default payment URL + `?_ptxn=` and the Paddle ID for this transaction.',
  }),
}).annotate({
  description:
    'Paddle Checkout details for this transaction. Returned for automatically-collected transactions and where `billing_details.enable_checkout` is `true` for manually-collected transactions; `null` otherwise.',
})

export type TransactionCheckout = Schema.Schema.Type<typeof TransactionCheckoutSchema>

export const CustomerPaymentMethodTypeSchema = Schema.Literals([
  'alipay',
  'apple_pay',
  'blik',
  'card',
  'google_pay',
  'kakao_pay',
  'korea_local',
  'south_korea_local_card',
  'mb_way',
  'naver_pay',
  'payco',
  'paypal',
  'pix',
  'samsung_pay',
  'upi',
  'wechat_pay',
]).annotate({ description: 'Type of payment method saved.' })

export type CustomerPaymentMethodType = Schema.Schema.Type<typeof CustomerPaymentMethodTypeSchema>

export const CustomerPaymentMethodOriginSchema = Schema.Literals([
  'saved_during_purchase',
  'subscription',
  'subscription_saved_during_purchase',
]).annotate({ description: 'Describes how this payment method was saved.' })

export type CustomerPaymentMethodOrigin = Schema.Schema.Type<
  typeof CustomerPaymentMethodOriginSchema
>

export const SavedAtSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({
  description:
    'RFC 3339 datetime string of when this entity was saved. Set automatically by Paddle.',
  jsonSchemaExamples: ['2024-10-12T07:20:50.52Z'],
  readOnly: true,
})

export type SavedAt = Schema.Schema.Type<typeof SavedAtSchema>

export const PaddleIdSchema = Schema.String.check(
  Schema.isPattern(/^[a-z]{3,10}_[a-z\d]{26}$/),
).annotate({
  description: 'Unique Paddle ID for this entity.',
  jsonSchemaExamples: [
    'txnitm_01gm302t81w94gyjpjpqypkzkf',
    'txn_01h04vsbhqc62t8hmd4z3b578c',
    'sub_01h04vsc0qhwtsbsxh3422wjs4',
    'rep_01h9apkx1d320kpvvfyezr96k0',
    'pro_01gsz97mq9pa4fkyy0wqenepkz',
    'pri_01gsz8z1q1n00f12qt82y31smh',
    'ntfset_01gt21c5pdx9q1e4mh1xrsjjn6',
    'ntflog_01gyfq570sy1nsv2123sbs68kv',
    'ntf_01ghbkd0frb9k95cnhwd1bxpvk',
    'evt_01gks14ge726w50ch2tmaw2a1x',
    'dsc_01gv5kpg05xp104ek2fmgjwttf',
    'ctm_01grnn4zta5a1mf02jjze7y2ys',
    'biz_01grrebrzaee2qj2fqqhmcyzaj',
    'adjitm_01gw4rs4kex0prncwfne87ft8x',
    'adj_01gya6twkp8y0tv1e19rsgst9m',
    'add_01gm302t81w94gyjpjpqypkzkf',
  ],
})

export type PaddleId = Schema.Schema.Type<typeof PaddleIdSchema>

export const ReportStatusSchema = Schema.Literals([
  'pending',
  'ready',
  'failed',
  'expired',
]).annotate({
  description:
    "Status of this report. Set automatically by Paddle.\n\nReports are created as `pending` initially, then move to `ready` when they're available to download.",
  readOnly: true,
})

export type ReportStatus = Schema.Schema.Type<typeof ReportStatusSchema>

export const VerificationTypeSchema = Schema.Literals(['onboarding', 'domain']).annotate({
  description: 'Type of verification.',
})

export type VerificationType = Schema.Schema.Type<typeof VerificationTypeSchema>

export const SubscriptionDiscountTypeSchema = Schema.Literals(['recurring', 'one-off']).annotate({
  description: 'Whether this discount applies for multiple billing periods.',
})

export type SubscriptionDiscountType = Schema.Schema.Type<typeof SubscriptionDiscountTypeSchema>

export const SubscriptionDiscountSchema = Schema.Struct({
  id: DiscountIdSchema,
  starts_at: Schema.Union([TimestampSchema, Schema.Null]).annotate({
    description:
      'RFC 3339 datetime string of when this discount was first applied. `null` for canceled subscriptions where a discount was redeemed but never applied to a transaction.',
  }),
  ends_at: Schema.Union([TimestampSchema, Schema.Null]).annotate({
    description:
      'RFC 3339 datetime string of when this discount no longer applies. Where a discount has `maximum_recurring_intervals`, this is the date of the last billing period where this discount applies. `null` where a discount recurs forever.',
  }),
  type: SubscriptionDiscountTypeSchema,
}).annotate({ description: 'Details of the discount applied to this subscription.' })

export type SubscriptionDiscount = Schema.Schema.Type<typeof SubscriptionDiscountSchema>

export const SubscriptionScheduledChangeActionSchema = Schema.Literals([
  'cancel',
  'pause',
  'resume',
]).annotate({
  description: "Kind of change that's scheduled to be applied to this subscription.",
  readOnly: true,
})

export type SubscriptionScheduledChangeAction = Schema.Schema.Type<
  typeof SubscriptionScheduledChangeActionSchema
>

export const PriceSchema = Schema.Struct({
  id: PriceIdSchema.annotate({ readOnly: true }),
  product_id: ProductIdSchema.annotate({
    description: 'Paddle ID for the product that this price is for, prefixed with `pro_`.',
  }),
  description: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 2, {
      expected: 'a string of at least 2 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 500, {
      expected: 'a string of at most 500 characters',
    }),
  ).annotate({
    description:
      'Internal description for this price, not shown to customers. Typically notes for your team.',
  }),
  type: CatalogTypeSchema.pipe(Schema.withDecodingDefault(Effect.succeed('standard'))),
  name: Schema.Union([PriceNameSchema, Schema.Null]),
  billing_cycle: Schema.Union([DurationSchema, Schema.Null]).annotate({
    description:
      'How often this price should be charged. `null` if price is non-recurring (one-time).',
  }),
  trial_period: Schema.Union([PriceTrialDurationSchema, Schema.Null]).annotate({
    description:
      'Trial period for the product related to this price. The billing cycle begins once the trial period is over. `null` for no trial period. Requires `billing_cycle`.',
  }),
  tax_mode: TaxModeSchema.pipe(Schema.withDecodingDefault(Effect.succeed('account_setting'))),
  unit_price: MoneySchema.annotate({
    description:
      'Base price. This price applies to all customers, except for customers located in countries where you have `unit_price_overrides`.',
  }),
  unit_price_overrides: Schema.Array(UnitPriceOverrideSchema)
    .check(Schema.isMaxLength(250))
    .annotate({
      description:
        'List of unit price overrides. Use to override the base price with a custom price and currency for a country or group of countries.',
    }),
  quantity: PriceQuantitySchema.annotate({
    description:
      'Limits on how many times the related product can be purchased at this price. Useful for discount campaigns.',
  }),
  status: StatusSchema.pipe(Schema.withDecodingDefault(Effect.succeed('active'))),
  custom_data: Schema.Union([CustomDataSchema, Schema.Null]).annotate({
    description: 'Your own structured key-value data.',
  }),
  import_meta: Schema.Union([ImportMetaSchema, Schema.Null]).annotate({
    description: 'Import information for this entity. `null` if this entity is not imported.',
  }),
  created_at: CreatedAtSchema.annotate({ readOnly: true }),
  updated_at: UpdatedAtSchema.annotate({ readOnly: true }),
}).annotate({ description: 'Represents a price entity.' })

export type Price = Schema.Schema.Type<typeof PriceSchema>

export const SubscriptionScheduledChangeSchema = Schema.Struct({
  action: SubscriptionScheduledChangeActionSchema.annotate({
    description: "Kind of change that's scheduled to be applied to this subscription.",
    readOnly: true,
  }),
  effective_at: TimestampSchema.annotate({
    description: 'RFC 3339 datetime string of when this scheduled change takes effect.',
    readOnly: true,
  }),
  resume_at: Schema.Union([TimestampSchema, Schema.Null]).annotate({
    description:
      'RFC 3339 datetime string of when a paused subscription should resume. Only used for `pause` scheduled changes.',
    readOnly: true,
  }),
}).annotate({
  description:
    "Change that's scheduled to be applied to a subscription. Use the pause subscription, cancel subscription, and resume subscription operations to create scheduled changes. `null` if no scheduled changes.",
})

export type SubscriptionScheduledChange = Schema.Schema.Type<
  typeof SubscriptionScheduledChangeSchema
>

export const SubscriptionManagementUrlsSchema = Schema.Struct({
  update_payment_method: Schema.Union([Schema.String, Schema.Null]).annotate({
    description:
      'Link to the page for this subscription in the customer portal with the payment method update form pre-opened. Use as part of workflows to let customers update their payment details. `null` for manually-collected subscriptions.',
    jsonSchemaExamples: [
      'https://buyer-portal.paddle.com/subscriptions/sub_01gtewvbsyeqyhtp2vtc2mctq8/update-payment-method?token=',
    ],
  }),
  cancel: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description:
      'Link to the page for this subscription in the customer portal with the subscription cancellation form pre-opened. Use as part of cancel subscription workflows.',
    jsonSchemaExamples: [
      'https://buyer-portal.paddle.com/subscriptions/sub_01gtewvbsyeqyhtp2vtc2mctq8/cancel?token=',
    ],
  }),
  view_subscription: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
  ).annotate({
    description:
      'Link to the page for this subscription in the customer portal, with no form pre-opened. Use to let customers manage the subscription themselves rather than sending them into one specific action.',
    jsonSchemaExamples: [
      'https://buyer-portal.paddle.com/subscriptions/sub_01gtewvbsyeqyhtp2vtc2mctq8/view-subscription?token=',
    ],
  }),
}).annotate({
  description:
    "Customer portal deep links for this subscription.\n\nAuthenticated links are only returned when your API key has Customer portal session (Write) permission. For security, the `token` appended to authenticated links is temporary. You shouldn't store them.",
  readOnly: true,
})

export type SubscriptionManagementUrls = Schema.Schema.Type<typeof SubscriptionManagementUrlsSchema>

export const ItemSubscriptionStatusSchema = Schema.Literals([
  'active',
  'inactive',
  'trialing',
]).annotate({
  description: 'Status of this subscription item. Set automatically by Paddle.',
  readOnly: true,
})

export type ItemSubscriptionStatus = Schema.Schema.Type<typeof ItemSubscriptionStatusSchema>

export const ItemSubscriptionSchema = Schema.Struct({
  status: ItemSubscriptionStatusSchema.annotate({
    description: 'Status of this subscription item. Set automatically by Paddle.',
    readOnly: true,
  }),
  quantity: Schema.Number.check(Schema.isGreaterThanOrEqualTo(1)).annotate({
    description: 'Quantity of this item on the subscription.',
  }),
  recurring: Schema.Boolean.annotate({
    description: 'Whether this is a recurring item. `false` if one-time.',
    readOnly: true,
  }),
  created_at: CreatedAtSchema.annotate({
    description: 'RFC 3339 datetime string of when this item was added to this subscription.',
    readOnly: true,
  }),
  updated_at: UpdatedAtSchema.annotate({
    description:
      'RFC 3339 datetime string of when this item was last updated on this subscription.',
    readOnly: true,
  }),
  previously_billed_at: Schema.Union([TimestampSchema, Schema.Null]).annotate({
    description: 'RFC 3339 datetime string of when this item was last billed.',
    readOnly: true,
  }),
  next_billed_at: Schema.Union([TimestampSchema, Schema.Null]).annotate({
    description: 'RFC 3339 datetime string of when this item is next scheduled to be billed.',
    readOnly: true,
  }),
  trial_dates: Schema.Union([TimePeriodSchema, Schema.Null]).annotate({
    description: 'Trial dates for this item.',
    readOnly: true,
  }),
  price: PriceSchema.annotate({
    description:
      'Related price entity for this item. This reflects the price entity at the time it was added to the subscription.',
    readOnly: true,
  }),
  product: ProductSchema.annotate({
    description:
      'Related product entity for this item. This reflects the product entity at the time it was added to the subscription.',
    readOnly: true,
  }),
}).annotate({ description: 'Represents a subscription item.' })

export type ItemSubscription = Schema.Schema.Type<typeof ItemSubscriptionSchema>

export const TransactionPreviewDetailsTaxRatesUsedItemSchema = Schema.Struct({
  tax_rate: Schema.String.annotate({
    description: 'Rate used to calculate tax for this transaction preview.',
    jsonSchemaExamples: ['0.2'],
    readOnly: true,
  }),
  totals: TotalsSchema.annotate({
    description: 'Calculated totals for the tax applied to this transaction preview.',
  }),
})

export type TransactionPreviewDetailsTaxRatesUsedItem = Schema.Schema.Type<
  typeof TransactionPreviewDetailsTaxRatesUsedItemSchema
>

export const ProductPreviewSchema = Schema.Struct({
  id: Schema.Union([ProductIdSchema, Schema.Null]).annotate({
    description:
      'Unique Paddle ID for this product, prefixed with `pro_`.\nThe value is null for custom products being previewed.',
    readOnly: true,
  }),
  name: ProductNameSchema,
  description: Schema.Union([Schema.String, Schema.Null]).annotate({
    description: 'Short description for this product.',
  }),
  type: CatalogTypeSchema.pipe(Schema.withDecodingDefault(Effect.succeed('standard'))),
  tax_category: TaxCategorySchema,
  image_url: Schema.Union([ImageUrlSchema, Schema.Null, EmptyStringSchema]).annotate({
    description: 'Image for this product. Included in the checkout and on some customer documents.',
  }),
  custom_data: Schema.Union([CustomDataSchema, Schema.Null]).annotate({
    description: 'Your own structured key-value data.',
  }),
  status: StatusSchema.pipe(Schema.withDecodingDefault(Effect.succeed('active'))),
  import_meta: Schema.Union([ImportMetaSchema, Schema.Null]).annotate({
    description: 'Import information for this entity. `null` if this entity is not imported.',
  }),
  created_at: CreatedAtSchema.annotate({ readOnly: true }),
  updated_at: UpdatedAtSchema.annotate({ readOnly: true }),
}).annotate({ description: 'Represents a product (preview) entity.' })

export type ProductPreview = Schema.Schema.Type<typeof ProductPreviewSchema>

export const TransactionPreviewLineItemSchema = Schema.Struct({
  price_id: Schema.Union([PriceIdSchema, Schema.Null]).annotate({
    description:
      'Paddle ID for the price related to this transaction line item, prefixed with `pri_`.\nThe value is null for custom prices being previewed.',
    readOnly: true,
  }),
  quantity: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Quantity of this transaction line item.',
    readOnly: true,
  }),
  tax_rate: Schema.String.annotate({
    description: 'Rate used to calculate tax for this transaction line item.',
    jsonSchemaExamples: ['0.2'],
    readOnly: true,
  }),
  unit_totals: TotalsSchema.annotate({
    description:
      'Breakdown of the charge for one unit in the lowest denomination of a currency (e.g. cents for USD).',
    readOnly: true,
  }),
  totals: TotalsSchema.annotate({ readOnly: true }),
  product: ProductPreviewSchema.annotate({
    description: 'Related product entity for this transaction line item price.',
    readOnly: true,
  }),
  proration: Schema.Union([TransactionItemProrationSchema, Schema.Null]).annotate({
    description: 'How proration was calculated for this item.',
  }),
}).annotate({
  description:
    'Information about line items for this transaction preview. Different from transaction preview `items` as they include totals calculated by Paddle. Considered the source of truth for line item totals.',
})

export type TransactionPreviewLineItem = Schema.Schema.Type<typeof TransactionPreviewLineItemSchema>

export const TransactionPreviewDetailsSchema = Schema.Struct({
  tax_rates_used: Schema.Array(TransactionPreviewDetailsTaxRatesUsedItemSchema).annotate({
    description: 'List of tax rates applied to this transaction preview.',
    readOnly: true,
  }),
  totals: TransactionTotalsSchema.annotate({
    description:
      'Breakdown of the total for a transaction preview. `fee` and `earnings` always return `null` for transaction previews.',
  }),
  line_items: Schema.Array(TransactionPreviewLineItemSchema).annotate({
    description:
      'Information about line items for this transaction preview. Different from transaction preview `items` as they include totals calculated by Paddle. Considered the source of truth for line item totals.',
  }),
}).annotate({
  description:
    'Calculated totals for a transaction preview, including discounts, tax, and currency conversion. Considered the source of truth for totals on a transaction preview.',
  readOnly: true,
})

export type TransactionPreviewDetails = Schema.Schema.Type<typeof TransactionPreviewDetailsSchema>

export const AdjustmentPreviewSchema = Schema.Struct({
  transaction_id: TransactionIdSchema.annotate({
    description:
      'Paddle ID for this transaction entity that this adjustment relates to, prefixed with `txn_`.',
  }),
  items: Schema.Array(AdjustmentItemSchema)
    .check(Schema.isMaxLength(100))
    .annotate({ description: 'List of transaction items that this adjustment is for.' }),
  totals: AdjustmentTotalsSchema.annotate({
    description: 'Calculated totals for this adjustment.',
  }),
}).annotate({ description: 'Represents an adjustment entity when previewing adjustments.' })

export type AdjustmentPreview = Schema.Schema.Type<typeof AdjustmentPreviewSchema>

export const SubscriptionNextTransactionSchema = Schema.Struct({
  billing_period: TimePeriodSchema.annotate({
    description: 'Billing period for the next transaction.',
  }),
  details: TransactionPreviewDetailsSchema,
  adjustments: Schema.Array(AdjustmentPreviewSchema).annotate({
    description: 'Preview of adjustments for the next transaction.',
  }),
}).annotate({
  description:
    "Preview of the next transaction for this subscription. May include prorated charges that aren't yet billed and one-time charges. `null` if the subscription is scheduled to cancel or pause.",
  readOnly: true,
})

export type SubscriptionNextTransaction = Schema.Schema.Type<
  typeof SubscriptionNextTransactionSchema
>

export const ImportMetaSubscriptionSchema = Schema.Struct({
  external_id: Schema.optionalKey(Schema.Union([ExternalIdSchema, Schema.Null])),
  imported_from: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({
    description: 'Name of the platform or provider where this entity was imported from.',
    jsonSchemaExamples: ['paddle_classic'],
  }),
}).annotate({
  description:
    'Import information for the subscription entity. `null` if this entity is not imported.',
})

export type ImportMetaSubscription = Schema.Schema.Type<typeof ImportMetaSubscriptionSchema>

export const SubscriptionConsentRequirementIdSchema = Schema.String.check(
  Schema.isPattern(/^subconreq_[a-z\d]{26}$/),
).annotate({
  description:
    'Unique Paddle ID for this subscription consent requirement entity, prefixed with `subconreq_`.',
  jsonSchemaExamples: ['subconreq_01gm302t81w94gyjpjpqypkzkf'],
})

export type SubscriptionConsentRequirementId = Schema.Schema.Type<
  typeof SubscriptionConsentRequirementIdSchema
>

export const SubscriptionConsentRequirementTypeSchema = Schema.Literals([
  'trial_ending',
  'introductory_discount_ending',
]).annotate({ description: 'Type of consent required for successful renewal.' })

export type SubscriptionConsentRequirementType = Schema.Schema.Type<
  typeof SubscriptionConsentRequirementTypeSchema
>

export const SubscriptionConsentRequirementStatusSchema = Schema.Literals([
  'pending',
  'granted',
  'voided',
]).annotate({ description: 'Status of this consent requirement.' })

export type SubscriptionConsentRequirementStatus = Schema.Schema.Type<
  typeof SubscriptionConsentRequirementStatusSchema
>

export const SubscriptionConsentRequirementSchema = Schema.Struct({
  id: SubscriptionConsentRequirementIdSchema,
  requirement: SubscriptionConsentRequirementTypeSchema.annotate({
    description: 'Type of consent required for successful renewal.',
  }),
  status: SubscriptionConsentRequirementStatusSchema.annotate({
    description: 'Status of this consent requirement.',
  }),
  created_at: CreatedAtSchema.annotate({ readOnly: true }),
  consent_period: Schema.Union([TimePeriodSchema, Schema.Null]).annotate({
    description:
      'Period during which consent for this subscription can be granted. `null` if there is no `next_billed_at` or the consent requirement does not apply to the current billing period.',
  }),
  granted_at: Schema.Union([TimestampSchema, Schema.Null]).annotate({
    description:
      'RFC 3339 datetime string of when the customer granted their consent. `null` if not yet granted.',
  }),
  voided_at: Schema.Union([TimestampSchema, Schema.Null]).annotate({
    description:
      'RFC 3339 datetime string of when consent was voided or no longer required. `null` if not voided.',
  }),
}).annotate({
  description:
    'Represents a specific condition under which explicit customer consent is, or was, mandated for a subscription renewal.',
})

export type SubscriptionConsentRequirement = Schema.Schema.Type<
  typeof SubscriptionConsentRequirementSchema
>

export const CountryCodeIso3SupportedSchema = Schema.Literals([
  'ABW',
  'AGO',
  'AIA',
  'ALA',
  'ALB',
  'AND',
  'ARE',
  'ARG',
  'ARM',
  'ASM',
  'ATF',
  'ATG',
  'AUS',
  'AUT',
  'AZE',
  'BDI',
  'BEL',
  'BEN',
  'BES',
  'BFA',
  'BGD',
  'BGR',
  'BHR',
  'BHS',
  'BIH',
  'BLM',
  'BLZ',
  'BMU',
  'BOL',
  'BRA',
  'BRB',
  'BRN',
  'BTN',
  'BVT',
  'BWA',
  'CAN',
  'CCK',
  'CHE',
  'CHL',
  'CHN',
  'CIV',
  'CMR',
  'COG',
  'COK',
  'COL',
  'COM',
  'CPV',
  'CRI',
  'CUW',
  'CXR',
  'CYM',
  'CYP',
  'CZE',
  'DEU',
  'DJI',
  'DMA',
  'DNK',
  'DOM',
  'DZA',
  'ECU',
  'EGY',
  'ERI',
  'ESH',
  'ESP',
  'EST',
  'ETH',
  'FIN',
  'FJI',
  'FLK',
  'FRA',
  'FRO',
  'FSM',
  'GAB',
  'GBR',
  'GEO',
  'GGY',
  'GHA',
  'GIB',
  'GIN',
  'GLP',
  'GMB',
  'GNB',
  'GNQ',
  'GRC',
  'GRD',
  'GRL',
  'GTM',
  'GUF',
  'GUM',
  'GUY',
  'HKG',
  'HMD',
  'HND',
  'HRV',
  'HUN',
  'IDN',
  'IMN',
  'IND',
  'IOT',
  'IRL',
  'IRQ',
  'ISL',
  'ISR',
  'ITA',
  'JAM',
  'JEY',
  'JOR',
  'JPN',
  'KAZ',
  'KEN',
  'KGZ',
  'KHM',
  'KIR',
  'KNA',
  'KOR',
  'KWT',
  'LAO',
  'LBN',
  'LBR',
  'LCA',
  'LIE',
  'LKA',
  'LSO',
  'LTU',
  'LUX',
  'LVA',
  'MAC',
  'MAF',
  'MAR',
  'MCO',
  'MDA',
  'MDG',
  'MDV',
  'MEX',
  'MHL',
  'MKD',
  'MLT',
  'MNE',
  'MNG',
  'MNP',
  'MOZ',
  'MRT',
  'MSR',
  'MTQ',
  'MUS',
  'MWI',
  'MYS',
  'MYT',
  'NAM',
  'NCL',
  'NER',
  'NFK',
  'NGA',
  'NIU',
  'NLD',
  'NOR',
  'NPL',
  'NRU',
  'NZL',
  'OMN',
  'PAK',
  'PAN',
  'PCN',
  'PER',
  'PHL',
  'PLW',
  'PNG',
  'POL',
  'PRI',
  'PRT',
  'PRY',
  'PSE',
  'PYF',
  'QAT',
  'REU',
  'ROM',
  'RWA',
  'SAU',
  'SEN',
  'SGP',
  'SGS',
  'SHN',
  'SJM',
  'SLB',
  'SLE',
  'SLV',
  'SMR',
  'SPM',
  'SRB',
  'STP',
  'SUR',
  'SVK',
  'SVN',
  'SWE',
  'SWZ',
  'SXM',
  'SYC',
  'TCA',
  'TCD',
  'TGO',
  'THA',
  'TJK',
  'TKL',
  'TKM',
  'TLS',
  'TON',
  'TTO',
  'TUN',
  'TUR',
  'TUV',
  'TWN',
  'TZA',
  'UGA',
  'UKR',
  'UMI',
  'URY',
  'USA',
  'UZB',
  'VAT',
  'VCT',
  'VGB',
  'VIR',
  'VNM',
  'VUT',
  'WLF',
  'WSM',
  'XXK',
  'ZAF',
  'ZMB',
]).annotate({
  description:
    "Three-letter code for a country that Paddle supports sales to. Typically an ISO 3166-1 alpha-3 code, though Paddle uses a small number of codes that ISO doesn't currently assign.",
})

export type CountryCodeIso3Supported = Schema.Schema.Type<typeof CountryCodeIso3SupportedSchema>

export const CountryCodeIso3NonSupportedSchema = Schema.Literals([
  'AFG',
  'ANT',
  'ATA',
  'BLR',
  'CAF',
  'COD',
  'CUB',
  'HTI',
  'IRN',
  'LBY',
  'MLI',
  'MMR',
  'NIC',
  'PRK',
  'RUS',
  'SCG',
  'SDN',
  'SOM',
  'SSD',
  'SYR',
  'VEN',
  'YEM',
  'ZWE',
]).annotate({
  description:
    "Three-letter code for a country that Paddle doesn't support sales to. Typically an ISO 3166-1 alpha-3 code, though Paddle uses a small number of codes that ISO doesn't currently assign.",
})

export type CountryCodeIso3NonSupported = Schema.Schema.Type<
  typeof CountryCodeIso3NonSupportedSchema
>

export const CountryCodeIso3Schema = Schema.Union([
  CountryCodeIso3SupportedSchema,
  CountryCodeIso3NonSupportedSchema,
]).annotate({
  description:
    "Three-letter code for the country. Typically an ISO 3166-1 alpha-3 code, though Paddle uses a small number of codes that ISO doesn't currently assign.",
})

export type CountryCodeIso3 = Schema.Schema.Type<typeof CountryCodeIso3Schema>

export const CheckoutDomainApprovalStatusQuerySchema = Schema.Literals([
  'pending_review',
  'approved',
  'rejected',
  'in_review',
  'action_required',
]).annotate({ description: 'Status filter for listing checkout domains.' })

export type CheckoutDomainApprovalStatusQuery = Schema.Schema.Type<
  typeof CheckoutDomainApprovalStatusQuerySchema
>

export const CheckoutDomainIdSchema = Schema.String.check(
  Schema.isPattern(/^chedom_[a-z\d]{26}$/),
).annotate({
  description: 'Unique Paddle ID for this checkout domain entity, prefixed with `chedom_`.',
  jsonSchemaExamples: ['chedom_01kkertpke0gv2t61p1pq8v23x'],
})

export type CheckoutDomainId = Schema.Schema.Type<typeof CheckoutDomainIdSchema>

export const CheckoutDomainApprovalStatusSchema = Schema.Literals([
  'pending_review',
  'approved',
  'rejected',
  'in_review',
  'action_required',
]).annotate({
  description:
    'Approval status of this checkout domain. Checkout domains are created as `pending_review`. It can be `pending_review`, `approved`, `rejected`, `in_review`, or `action_required`.',
})

export type CheckoutDomainApprovalStatus = Schema.Schema.Type<
  typeof CheckoutDomainApprovalStatusSchema
>

export const CheckoutDomainPaymentMethodVerificationStatusSchema = Schema.Literals([
  'verified',
  'unverified',
]).annotate({ description: 'Payment method verification status for this checkout domain.' })

export type CheckoutDomainPaymentMethodVerificationStatus = Schema.Schema.Type<
  typeof CheckoutDomainPaymentMethodVerificationStatusSchema
>

export const CheckoutDomainApplePayVerificationSchema = Schema.Struct({
  status: CheckoutDomainPaymentMethodVerificationStatusSchema,
}).annotate({ description: 'Apple Pay verification status for this checkout domain.' })

export type CheckoutDomainApplePayVerification = Schema.Schema.Type<
  typeof CheckoutDomainApplePayVerificationSchema
>

export const CheckoutDomainPaymentMethodVerificationSchema = Schema.Struct({
  apple_pay: CheckoutDomainApplePayVerificationSchema,
}).annotate({ description: 'Payment method verification status for this checkout domain.' })

export type CheckoutDomainPaymentMethodVerification = Schema.Schema.Type<
  typeof CheckoutDomainPaymentMethodVerificationSchema
>

export const CheckoutDomainSchema = Schema.Struct({
  id: CheckoutDomainIdSchema.annotate({ readOnly: true }),
  domain: CheckoutDomainHostSchema,
  status: CheckoutDomainApprovalStatusSchema,
  payment_method_verification: CheckoutDomainPaymentMethodVerificationSchema.annotate({
    readOnly: true,
  }),
  created_at: CreatedAtSchema.annotate({ readOnly: true }),
  updated_at: UpdatedAtSchema.annotate({ readOnly: true }),
}).annotate({ description: 'Represents a checkout domain entity.' })

export type CheckoutDomain = Schema.Schema.Type<typeof CheckoutDomainSchema>

export const CheckoutDomainPaymentMethodSchema = Schema.Literal('apple_pay').annotate({
  description: 'Payment method to verify. Currently only apple_pay is supported.',
})

export type CheckoutDomainPaymentMethod = Schema.Schema.Type<
  typeof CheckoutDomainPaymentMethodSchema
>

export const CheckoutDomainVerifyPaymentMethodSchema = Schema.StructWithRest(
  Schema.Struct({ payment_method: CheckoutDomainPaymentMethodSchema }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['payment_method'].includes(key)),
    ),
  )
  .annotate({
    description: 'Represents a request to verify a payment method for a checkout domain.',
  })

export type CheckoutDomainVerifyPaymentMethod = Schema.Schema.Type<
  typeof CheckoutDomainVerifyPaymentMethodSchema
>

export const AudienceOptInSchema = Schema.Literals(['never', 'choice']).annotate({
  description: 'Whether the marketing consent checkbox is shown at checkout.',
})

export type AudienceOptIn = Schema.Schema.Type<typeof AudienceOptInSchema>

export const CheckoutFeaturesSchema = Schema.Struct({
  discounts_enabled: Schema.Boolean.annotate({
    description: 'Whether customers can enter discount codes at checkout.',
  }),
  audience_opt_in: AudienceOptInSchema.annotate({
    description: 'Whether the marketing consent checkbox is shown at checkout.',
  }),
  saved_payment_methods_enabled: Schema.Boolean.annotate({
    description: 'Whether customers can save payment methods at checkout for future purchases.',
  }),
}).annotate({ description: 'Represents the checkout feature settings for your account.' })

export type CheckoutFeatures = Schema.Schema.Type<typeof CheckoutFeaturesSchema>

export const CheckoutFeaturesUpdateSchema = Schema.StructWithRest(
  Schema.Struct({
    discounts_enabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether customers can enter discount codes at checkout.',
      }),
    ),
    audience_opt_in: Schema.optionalKey(
      AudienceOptInSchema.annotate({
        description: 'Whether the marketing consent checkbox is shown at checkout.',
      }),
    ),
    saved_payment_methods_enabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether customers can save payment methods at checkout for future purchases.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['discounts_enabled', 'audience_opt_in', 'saved_payment_methods_enabled'].includes(key),
      ),
    ),
  )
  .annotate({
    description: 'Represents the checkout feature settings for your account when updating them.',
  })

export type CheckoutFeaturesUpdate = Schema.Schema.Type<typeof CheckoutFeaturesUpdateSchema>

export const CheckoutPaymentMethodSettingSchema = Schema.Struct({
  enabled: Schema.Boolean.annotate({
    description:
      'Whether this payment method is enabled for checkout. A payment method is offered at checkout only when `enabled` and `available` are both `true`. The stored preference is returned even while `available` is `false`.',
  }),
  available: Schema.Boolean.annotate({
    description: 'Whether Paddle offers this payment method on your account. Set by Paddle.',
    readOnly: true,
  }),
}).annotate({ description: 'Settings for an individual payment method at checkout.' })

export type CheckoutPaymentMethodSetting = Schema.Schema.Type<
  typeof CheckoutPaymentMethodSettingSchema
>

export const CheckoutPaymentMethodsSchema = Schema.Struct({
  alipay: CheckoutPaymentMethodSettingSchema.annotate({
    description: 'Settings for the Alipay payment method.',
  }),
  apple_pay: CheckoutPaymentMethodSettingSchema.annotate({
    description: 'Settings for the Apple Pay payment method.',
  }),
  bancontact: CheckoutPaymentMethodSettingSchema.annotate({
    description: 'Settings for the Bancontact payment method.',
  }),
  blik: CheckoutPaymentMethodSettingSchema.annotate({
    description: 'Settings for the BLIK payment method.',
  }),
  card: CheckoutPaymentMethodSettingSchema.annotate({
    description: 'Settings for the card payment method.',
  }),
  google_pay: CheckoutPaymentMethodSettingSchema.annotate({
    description: 'Settings for the Google Pay payment method.',
  }),
  ideal: CheckoutPaymentMethodSettingSchema.annotate({
    description: 'Settings for the iDEAL payment method.',
  }),
  kakao_pay: CheckoutPaymentMethodSettingSchema.annotate({
    description: 'Settings for the KakaoPay payment method.',
  }),
  mb_way: CheckoutPaymentMethodSettingSchema.annotate({
    description: 'Settings for the MB WAY payment method.',
  }),
  naver_pay: CheckoutPaymentMethodSettingSchema.annotate({
    description: 'Settings for the Naver Pay payment method.',
  }),
  payco: CheckoutPaymentMethodSettingSchema.annotate({
    description: 'Settings for the Payco payment method.',
  }),
  paypal: CheckoutPaymentMethodSettingSchema.annotate({
    description: 'Settings for the PayPal payment method.',
  }),
  pix: CheckoutPaymentMethodSettingSchema.annotate({
    description: 'Settings for the Pix payment method.',
  }),
  samsung_pay: CheckoutPaymentMethodSettingSchema.annotate({
    description: 'Settings for the Samsung Pay payment method.',
  }),
  south_korea_local_card: CheckoutPaymentMethodSettingSchema.annotate({
    description: 'Settings for the South Korea local card payment method.',
  }),
  upi: CheckoutPaymentMethodSettingSchema.annotate({
    description: 'Settings for the UPI payment method.',
  }),
  wechat_pay: CheckoutPaymentMethodSettingSchema.annotate({
    description: 'Settings for the WeChat Pay payment method.',
  }),
}).annotate({
  description:
    'Settings for each supported payment method. Every supported payment method is always present; new payment methods appear as new keys when Paddle adds them.',
})

export type CheckoutPaymentMethods = Schema.Schema.Type<typeof CheckoutPaymentMethodsSchema>

export const CheckoutPaymentMethodSettingsSchema = Schema.Struct({
  payment_methods: CheckoutPaymentMethodsSchema.annotate({
    description:
      'Settings for each payment method available at checkout, keyed by payment method. Every supported payment method is always present.',
  }),
}).annotate({ description: 'Represents the checkout payment method settings for your account.' })

export type CheckoutPaymentMethodSettings = Schema.Schema.Type<
  typeof CheckoutPaymentMethodSettingsSchema
>

export const CheckoutPaymentMethodSettingUpdateSchema = Schema.StructWithRest(
  Schema.Struct({
    enabled: Schema.Boolean.annotate({
      description: 'Whether this payment method is enabled for checkout.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['enabled'].includes(key))))
  .annotate({ description: 'Settings to update for an individual payment method at checkout.' })

export type CheckoutPaymentMethodSettingUpdate = Schema.Schema.Type<
  typeof CheckoutPaymentMethodSettingUpdateSchema
>

export const CheckoutPaymentMethodsUpdateSchema = Schema.Struct({
  alipay: Schema.optionalKey(
    CheckoutPaymentMethodSettingUpdateSchema.annotate({
      description: 'Settings to update for the Alipay payment method.',
    }),
  ),
  apple_pay: Schema.optionalKey(
    CheckoutPaymentMethodSettingUpdateSchema.annotate({
      description: 'Settings to update for the Apple Pay payment method.',
    }),
  ),
  bancontact: Schema.optionalKey(
    CheckoutPaymentMethodSettingUpdateSchema.annotate({
      description: 'Settings to update for the Bancontact payment method.',
    }),
  ),
  blik: Schema.optionalKey(
    CheckoutPaymentMethodSettingUpdateSchema.annotate({
      description: 'Settings to update for the BLIK payment method.',
    }),
  ),
  card: Schema.optionalKey(
    CheckoutPaymentMethodSettingUpdateSchema.annotate({
      description: 'Settings to update for the card payment method.',
    }),
  ),
  google_pay: Schema.optionalKey(
    CheckoutPaymentMethodSettingUpdateSchema.annotate({
      description: 'Settings to update for the Google Pay payment method.',
    }),
  ),
  ideal: Schema.optionalKey(
    CheckoutPaymentMethodSettingUpdateSchema.annotate({
      description: 'Settings to update for the iDEAL payment method.',
    }),
  ),
  kakao_pay: Schema.optionalKey(
    CheckoutPaymentMethodSettingUpdateSchema.annotate({
      description: 'Settings to update for the KakaoPay payment method.',
    }),
  ),
  mb_way: Schema.optionalKey(
    CheckoutPaymentMethodSettingUpdateSchema.annotate({
      description: 'Settings to update for the MB WAY payment method.',
    }),
  ),
  naver_pay: Schema.optionalKey(
    CheckoutPaymentMethodSettingUpdateSchema.annotate({
      description: 'Settings to update for the Naver Pay payment method.',
    }),
  ),
  payco: Schema.optionalKey(
    CheckoutPaymentMethodSettingUpdateSchema.annotate({
      description: 'Settings to update for the Payco payment method.',
    }),
  ),
  paypal: Schema.optionalKey(
    CheckoutPaymentMethodSettingUpdateSchema.annotate({
      description: 'Settings to update for the PayPal payment method.',
    }),
  ),
  pix: Schema.optionalKey(
    CheckoutPaymentMethodSettingUpdateSchema.annotate({
      description: 'Settings to update for the Pix payment method.',
    }),
  ),
  samsung_pay: Schema.optionalKey(
    CheckoutPaymentMethodSettingUpdateSchema.annotate({
      description: 'Settings to update for the Samsung Pay payment method.',
    }),
  ),
  south_korea_local_card: Schema.optionalKey(
    CheckoutPaymentMethodSettingUpdateSchema.annotate({
      description: 'Settings to update for the South Korea local card payment method.',
    }),
  ),
  upi: Schema.optionalKey(
    CheckoutPaymentMethodSettingUpdateSchema.annotate({
      description: 'Settings to update for the UPI payment method.',
    }),
  ),
  wechat_pay: Schema.optionalKey(
    CheckoutPaymentMethodSettingUpdateSchema.annotate({
      description: 'Settings to update for the WeChat Pay payment method.',
    }),
  ),
}).annotate({
  description:
    'Payment methods to update, keyed by payment method. Send only the payment methods that you want to change. Payment methods that you omit keep their current value.',
})

export type CheckoutPaymentMethodsUpdate = Schema.Schema.Type<
  typeof CheckoutPaymentMethodsUpdateSchema
>

export const CheckoutPaymentMethodSettingsUpdateSchema = Schema.StructWithRest(
  Schema.Struct({
    payment_methods: CheckoutPaymentMethodsUpdateSchema.annotate({
      description:
        'Settings to update for each payment method, keyed by payment method. Send only the payment methods that you want to change.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['payment_methods'].includes(key)),
    ),
  )
  .annotate({
    description:
      'Represents the checkout payment method settings for your account when updating them.',
  })

export type CheckoutPaymentMethodSettingsUpdate = Schema.Schema.Type<
  typeof CheckoutPaymentMethodSettingsUpdateSchema
>

export const CheckoutRecoveryDiscountTypeSchema = Schema.Literal('percentage').annotate({
  description: 'Kind of discount offered in a checkout recovery email.',
})

export type CheckoutRecoveryDiscountType = Schema.Schema.Type<
  typeof CheckoutRecoveryDiscountTypeSchema
>

export const CheckoutRecoveryDiscountSchema = Schema.StructWithRest(
  Schema.Struct({
    type: CheckoutRecoveryDiscountTypeSchema.annotate({
      description: 'Kind of discount. `percentage` is the only kind.',
    }),
    amount: Schema.String.check(Schema.isPattern(/^(100|[1-9][0-9]?)$/)).annotate({
      description:
        'Percentage taken off the transaction total, as a string containing a whole number from `1` to `100`.\n\n`"10"` means 10%.',
      jsonSchemaExamples: ['10'],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['type', 'amount'].includes(key)),
    ),
  )
  .annotate({ description: 'Discount offered in a checkout recovery email.' })

export type CheckoutRecoveryDiscount = Schema.Schema.Type<typeof CheckoutRecoveryDiscountSchema>

export const CheckoutRecoverySchema = Schema.StructWithRest(
  Schema.Struct({
    enabled: Schema.Boolean.annotate({
      description: 'Whether Paddle emails customers who abandon a checkout.',
    }),
    discount: Schema.Union([CheckoutRecoveryDiscountSchema, Schema.Null]).annotate({
      description: 'Discount offered in the recovery email, or `null` when no discount is offered.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['enabled', 'discount'].includes(key)),
    ),
  )
  .annotate({ description: 'Represents the checkout recovery settings for your account.' })

export type CheckoutRecovery = Schema.Schema.Type<typeof CheckoutRecoverySchema>

export const CheckoutRecoveryDiscountUpdateSchema = Schema.StructWithRest(
  Schema.Struct({
    type: CheckoutRecoveryDiscountTypeSchema.annotate({
      description: 'Kind of discount. `percentage` is the only kind.',
    }),
    amount: Schema.String.check(Schema.isPattern(/^(100|[1-9][0-9]?)$/)).annotate({
      description:
        'Percentage taken off the transaction total, as a string containing a whole number from `1` to `100`.\n\n`"10"` means 10%.',
      jsonSchemaExamples: ['10'],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['type', 'amount'].includes(key)),
    ),
  )
  .annotate({ description: 'Discount to offer in a checkout recovery email.' })

export type CheckoutRecoveryDiscountUpdate = Schema.Schema.Type<
  typeof CheckoutRecoveryDiscountUpdateSchema
>

export const CheckoutRecoveryUpdateSchema = Schema.StructWithRest(
  Schema.Struct({
    enabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether Paddle emails customers who abandon a checkout.',
      }),
    ),
    discount: Schema.optionalKey(
      Schema.Union([CheckoutRecoveryDiscountUpdateSchema, Schema.Null]).annotate({
        description: 'Discount offered in the recovery email. Pass `null` to stop offering one.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['enabled', 'discount'].includes(key)),
    ),
  )
  .annotate({
    description: 'Represents the checkout recovery settings for your account when updating them.',
  })

export type CheckoutRecoveryUpdate = Schema.Schema.Type<typeof CheckoutRecoveryUpdateSchema>

export const CheckoutStylesOverlaySchema = Schema.Struct({
  primary_checkout_color: Schema.Union([Schema.String, Schema.Null]).annotate({
    description:
      'Brand color for overlay checkout, as a six-digit hex code including the leading `#`.\n\n`null` when no brand color is set, in which case the default checkout color applies.',
  }),
}).annotate({ description: 'Represents the overlay checkout style settings for your account.' })

export type CheckoutStylesOverlay = Schema.Schema.Type<typeof CheckoutStylesOverlaySchema>

export const CheckoutStylesOverlayUpdateSchema = Schema.StructWithRest(
  Schema.Struct({
    primary_checkout_color: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          'Brand color for overlay checkout, as a six-digit hex code including the leading `#`.\n\nPass `null` to clear the brand color and fall back to the default checkout color.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['primary_checkout_color'].includes(key)),
    ),
  )
  .annotate({
    description:
      'Represents the overlay checkout style settings for your account when updating them.',
  })

export type CheckoutStylesOverlayUpdate = Schema.Schema.Type<
  typeof CheckoutStylesOverlayUpdateSchema
>

export const CheckoutUrlSchema = Schema.Struct({
  default_url: Schema.Union([Schema.String, Schema.Null]).annotate({
    description:
      'URL that Paddle opens when a checkout is created without a URL of its own. `null` until set.\n\nMust use `https`. In live accounts, its domain must also be an approved checkout domain for your account.\n\nPaddle appends `?_ptxn=` and the transaction ID to this URL. The page must have Paddle.js set up to read it and open the checkout.',
  }),
}).annotate({ description: 'Represents the checkout URL settings for your account.' })

export type CheckoutUrl = Schema.Schema.Type<typeof CheckoutUrlSchema>

export const CheckoutUrlUpdateSchema = Schema.StructWithRest(
  Schema.Struct({
    default_url: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description:
          'URL that Paddle opens when a checkout is created without a URL of its own. Pass `null` to clear it.\n\nMust use `https`. In live accounts, its domain must also be an approved checkout domain for your account.\n\nPaddle appends `?_ptxn=` and the transaction ID to this URL. The page must have Paddle.js set up to read it and open the checkout.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['default_url'].includes(key))),
  )
  .annotate({
    description: 'Represents the checkout URL settings for your account when updating them.',
  })

export type CheckoutUrlUpdate = Schema.Schema.Type<typeof CheckoutUrlUpdateSchema>

export const ClientTokensStatusQuerySchema = Schema.Literals(['active', 'revoked'])

export type ClientTokensStatusQuery = Schema.Schema.Type<typeof ClientTokensStatusQuerySchema>

export const ClientTokenSchema = Schema.StructWithRest(
  Schema.Struct({
    id: ClientTokenIdSchema.annotate({
      description:
        'Unique Paddle ID for this client-side token entity, prefixed with `ctkn_`. Not used for Paddle.js authentication; use `token` for authentication.',
      readOnly: true,
    }),
    token: ClientTokenTokenSchema.annotate({ readOnly: true }),
    name: ClientTokenNameSchema,
    description: Schema.Union([ClientTokenDescriptionSchema, Schema.Null]),
    status: ClientTokenStatusSchema.pipe(Schema.withDecodingDefault(Effect.succeed('active'))),
    revoked_at: Schema.Union([TimestampSchema, Schema.Null]).annotate({
      description:
        'RFC 3339 datetime string of when this client-side token was revoked. `null` if not revoked.',
      readOnly: true,
    }),
    created_at: CreatedAtSchema.annotate({ readOnly: true }),
    updated_at: UpdatedAtSchema.annotate({ readOnly: true }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'token',
          'name',
          'description',
          'status',
          'revoked_at',
          'created_at',
          'updated_at',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Represents a client-side token entity.' })

export type ClientToken = Schema.Schema.Type<typeof ClientTokenSchema>

export const ClientTokenCreateSchema = Schema.StructWithRest(
  Schema.Struct({
    name: ClientTokenNameSchema,
    description: Schema.optionalKey(Schema.Union([ClientTokenDescriptionSchema, Schema.Null])),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['name', 'description'].includes(key)),
    ),
  )
  .annotate({ description: 'Represents a client-side token entity.' })

export type ClientTokenCreate = Schema.Schema.Type<typeof ClientTokenCreateSchema>

export const ClientTokenUpdateSchema = Schema.StructWithRest(
  Schema.Struct({
    status: ClientTokenStatusSchema.pipe(Schema.withDecodingDefault(Effect.succeed('active'))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['status'].includes(key))))
  .annotate({ description: 'Represents a client-side token entity.' })

export type ClientTokenUpdate = Schema.Schema.Type<typeof ClientTokenUpdateSchema>

export const CountryDefinitionTaxModeSchema = Schema.Literals(['internal', 'external']).annotate({
  description: 'How tax is presented for prices to customers in this country by default.',
  readOnly: true,
})

export type CountryDefinitionTaxMode = Schema.Schema.Type<typeof CountryDefinitionTaxModeSchema>

export const CountryDefinitionSchema = Schema.Struct({
  iso: CountryCodeSchema.annotate({
    description:
      "Two-letter code for the country. Typically an ISO 3166-1 alpha-2 code, though Paddle uses a small number of codes that ISO doesn't currently assign.",
    readOnly: true,
  }),
  iso3: CountryCodeIso3Schema.annotate({
    description:
      "Three-letter code for the country. Typically an ISO 3166-1 alpha-3 code, though Paddle uses a small number of codes that ISO doesn't currently assign.",
    readOnly: true,
  }),
  name: Schema.String.annotate({
    description:
      'Formal English name of the country, in uppercase ASCII characters only. Typically the ISO 3166-1 name. Use `printable_name` for display.',
    readOnly: true,
  }),
  printable_name: Schema.String.annotate({
    description: 'Common English name of the country, formatted for display.',
    readOnly: true,
  }),
  uses_postal_code: Schema.Boolean.annotate({
    description: 'Whether Paddle requires a postal code as part of addresses in this country.',
    readOnly: true,
  }),
  transaction_currency: CurrencyCodeSchema.annotate({
    description:
      'Currency used for automatic price conversion when the customer is in this country.',
    readOnly: true,
  }),
  payout_currency: CurrencyCodePayoutSchema.annotate({
    description:
      'Default payout currency for this country. You can set your payout currency in the dashboard, so it may differ from this default.',
    readOnly: true,
  }),
  allow_sales: Schema.Boolean.annotate({
    description:
      "Whether Paddle supports sales to customers in this country. `false` means sales aren't permitted. This typically means a country is restricted by sanctions or policy, uses a withdrawn ISO 3166-1 code, or has no commercial applicability. Other risk and compliance checks may still prevent an individual sale.",
    readOnly: true,
  }),
  has_regions: Schema.Boolean.annotate({
    description:
      'Whether Paddle holds region data for this country. Regions are only defined where sales are restricted below country level.',
    readOnly: true,
  }),
  tax_mode: CountryDefinitionTaxModeSchema.annotate({
    description: 'How tax is presented for prices to customers in this country by default.',
    readOnly: true,
  }),
}).annotate({ description: 'Metadata about a country that Paddle knows about.' })

export type CountryDefinition = Schema.Schema.Type<typeof CountryDefinitionSchema>

export const CurrencyDefinitionSchema = Schema.Struct({
  code: CurrencyCodeSchema.annotate({
    description: 'Three-letter ISO 4217 code for the currency.',
    readOnly: true,
  }),
  name: Schema.String.annotate({ description: 'Full name of the currency.', readOnly: true }),
  decimal_places: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The number of decimal places in the common notation of the currency.',
    readOnly: true,
  }),
  can_be_balance: Schema.Boolean.annotate({
    description:
      'Whether you can hold your balance in this currency. You can set your balance currency in the dashboard.',
    readOnly: true,
  }),
  applicable_countries: Schema.Array(CountryCodeSupportedSchema).annotate({
    description:
      'Countries where this currency is used for automatic price conversion. Only includes countries that Paddle supports sales to. You can set up automatic currency conversion in the dashboard.',
    readOnly: true,
  }),
  minimum_payment_amount: Schema.String.annotate({
    description:
      "Minimum charge for this currency in the lowest denomination for this currency, for example 10 USD = 1000 (cents). Payment can't be attempted for a transaction or checkout below this amount.",
    readOnly: true,
  }),
}).annotate({ description: 'Metadata about a currency that Paddle supports.', readOnly: true })

export type CurrencyDefinition = Schema.Schema.Type<typeof CurrencyDefinitionSchema>

export const CurrencyConversionSchema = Schema.Struct({
  enabled: Schema.Boolean.annotate({
    description:
      "Whether Paddle automatically converts prices into this currency for a customer whose local currency it is. It doesn't control which currencies you can price in, and it isn't a charge permission.",
  }),
}).annotate({ description: 'Conversion settings for one currency.' })

export type CurrencyConversion = Schema.Schema.Type<typeof CurrencyConversionSchema>

export const CurrencyConversionsSchema = Schema.Record(
  Schema.String,
  CurrencyConversionSchema,
).annotate({
  description:
    'Represents the currency conversion settings for your account, keyed by currency code. Includes every currency that Paddle supports.',
})

export type CurrencyConversions = Schema.Schema.Type<typeof CurrencyConversionsSchema>

export const CurrencyConversionUpdateSchema = Schema.StructWithRest(
  Schema.Struct({
    enabled: Schema.Boolean.annotate({
      description:
        "Whether Paddle automatically converts prices into this currency for a customer whose local currency it is. It doesn't control which currencies you can price in, and it isn't a charge permission.",
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['enabled'].includes(key))))
  .annotate({ description: 'Conversion settings to change for one currency.' })

export type CurrencyConversionUpdate = Schema.Schema.Type<typeof CurrencyConversionUpdateSchema>

export const CurrencyConversionsUpdateSchema = Schema.Record(
  Schema.String,
  CurrencyConversionUpdateSchema,
).annotate({
  description:
    'Represents the currency conversion settings for your account when updating them, keyed by currency code. Send only the currency codes that you want to change. Currency codes that you omit keep their current value.',
})

export type CurrencyConversionsUpdate = Schema.Schema.Type<typeof CurrencyConversionsUpdateSchema>

export const CustomerCreateSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(CustomerIdSchema.annotate({ readOnly: true })),
    name: Schema.optionalKey(
      Schema.Union([NameSchema, Schema.Null]).annotate({
        description:
          'Full name of this customer. Required when creating transactions where `collection_mode` is `manual` (invoices).',
      }),
    ),
    email: EmailSchema.annotate({ description: 'Email address for this customer.' }),
    marketing_consent: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({
      description:
        'Whether this customer opted into marketing from you. `false` unless customers check the marketing consent box\nwhen using Paddle Checkout. Set automatically by Paddle.',
    }),
    custom_data: Schema.optionalKey(
      Schema.Union([CustomDataSchema, Schema.Null]).annotate({
        description: 'Your own structured key-value data.',
      }),
    ),
    locale: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('en'))).annotate({
      description: 'Valid IETF BCP 47 short form locale tag. If omitted, defaults to `en`.',
    }),
    import_meta: Schema.optionalKey(
      Schema.Union([ImportMetaSchema, Schema.Null]).annotate({
        description: 'Import information for this entity. `null` if this entity is not imported.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'name',
          'email',
          'marketing_consent',
          'custom_data',
          'locale',
          'import_meta',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Represents a customer entity when creating customers.' })

export type CustomerCreate = Schema.Schema.Type<typeof CustomerCreateSchema>

export const CustomerSchema = Schema.Struct({
  id: CustomerIdSchema.annotate({ readOnly: true }),
  name: Schema.Union([NameSchema, Schema.Null]).annotate({
    description:
      'Full name of this customer. Required when creating transactions where `collection_mode` is `manual` (invoices).',
  }),
  email: EmailSchema.annotate({ description: 'Email address for this customer.' }),
  marketing_consent: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'Whether this customer opted into marketing from you. `false` unless customers check the marketing consent box\nwhen using Paddle Checkout. Set automatically by Paddle.',
  }),
  status: StatusSchema.pipe(Schema.withDecodingDefault(Effect.succeed('active'))),
  custom_data: Schema.Union([CustomDataSchema, Schema.Null]).annotate({
    description: 'Your own structured key-value data.',
  }),
  locale: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('en'))).annotate({
    description: 'Valid IETF BCP 47 short form locale tag. If omitted, defaults to `en`.',
  }),
  created_at: CreatedAtSchema.annotate({ readOnly: true }),
  updated_at: UpdatedAtSchema.annotate({ readOnly: true }),
  import_meta: Schema.Union([ImportMetaSchema, Schema.Null]).annotate({
    description: 'Import information for this entity. `null` if this entity is not imported.',
  }),
}).annotate({ description: 'Represents a customer entity.' })

export type Customer = Schema.Schema.Type<typeof CustomerSchema>

export const TransactionStatusSchema = Schema.Literals([
  'draft',
  'ready',
  'billed',
  'paid',
  'completed',
  'canceled',
  'past_due',
]).annotate({
  description:
    'Status of this transaction. You may set a transaction to `billed` or `canceled`, other statuses are set automatically by Paddle. Automatically-collected transactions may return `completed` if payment is captured successfully, or `past_due` if payment failed.',
})

export type TransactionStatus = Schema.Schema.Type<typeof TransactionStatusSchema>

export const DocumentNumberSchema = Schema.String.annotate({
  description: 'Document number that is automatically generated by Paddle.',
  jsonSchemaExamples: ['123-45678'],
  readOnly: true,
})

export type DocumentNumber = Schema.Schema.Type<typeof DocumentNumberSchema>

export const TransactionItemSchema = Schema.Struct({
  price: PriceSchema.annotate({ readOnly: true }),
  quantity: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Quantity of this item on the transaction.',
  }),
  proration: Schema.Union([TransactionItemProrationSchema, Schema.Null]).annotate({
    description:
      'How proration was calculated for this item. Populated when a transaction is created from a subscription change, where `proration_billing_mode` was `prorated_immediately` or `prorated_next_billing_period`. Set automatically by Paddle.',
    readOnly: true,
  }),
})

export type TransactionItem = Schema.Schema.Type<typeof TransactionItemSchema>

export const TransactionDetailsLineItemSchema = Schema.Struct({
  price_id: PriceIdSchema.annotate({
    description:
      'Paddle ID for the price related to this transaction line item, prefixed with `pri_`.',
    readOnly: true,
  }),
  quantity: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Quantity of this transaction line item.',
    readOnly: true,
  }),
  proration: Schema.Union([TransactionItemProrationSchema, Schema.Null]).annotate({
    description:
      'How proration was calculated for this item. Populated when a transaction is created from a subscription change, where `proration_billing_mode` was `prorated_immediately` or `prorated_next_billing_period`. Set automatically by Paddle.',
    readOnly: true,
  }),
  tax_rate: Schema.String.annotate({
    description: 'Rate used to calculate tax for this transaction line item.',
    jsonSchemaExamples: ['0.2'],
    readOnly: true,
  }),
  unit_totals: TotalsSchema.annotate({
    description:
      'Breakdown of the charge for one unit in the lowest denomination of a currency (e.g. cents for USD).',
    readOnly: true,
  }),
  totals: TotalsSchema.annotate({ readOnly: true }),
  product: ProductSchema.annotate({
    description:
      'Related product entity for this transaction line item price. Reflects the entity at the time it was added to the transaction.',
    readOnly: true,
  }),
  id: TransactionItemIdSchema.annotate({ readOnly: true }),
})

export type TransactionDetailsLineItem = Schema.Schema.Type<typeof TransactionDetailsLineItemSchema>

export const TransactionDetailsSchema = Schema.Struct({
  tax_rates_used: Schema.Array(TransactionDetailsTaxRatesUsedItemSchema).annotate({
    description: 'List of tax rates applied for this transaction.',
    readOnly: true,
  }),
  totals: TransactionTotalsSchema,
  adjusted_totals: TransactionTotalsAdjustedSchema,
  payout_totals: Schema.Union([TransactionPayoutTotalsSchema, Schema.Null]).annotate({
    description:
      'Breakdown of the payout total for a transaction. `null` until the transaction is `completed`. Returned in your payout currency.',
  }),
  adjusted_payout_totals: Schema.Union([
    TransactionPayoutTotalsAdjustedSchema,
    Schema.Null,
  ]).annotate({
    description:
      'Breakdown of the payout total for a transaction after adjustments. `null` until the transaction is `completed`.',
  }),
  line_items: Schema.Array(TransactionDetailsLineItemSchema).annotate({
    description:
      'Information about line items for this transaction. Different from transaction `items` as they include totals calculated by Paddle. Considered the source of truth for line item totals.',
  }),
}).annotate({
  description:
    'Calculated totals for a transaction, including proration, discounts, tax, and currency conversion. Considered the source of truth for totals on a transaction.',
  readOnly: true,
})

export type TransactionDetails = Schema.Schema.Type<typeof TransactionDetailsSchema>

export const TransactionSchema = Schema.Struct({
  id: TransactionIdSchema.annotate({ readOnly: true }),
  status: TransactionStatusSchema,
  customer_id: Schema.Union([CustomerIdSchema, Schema.Null]).annotate({
    description: 'Paddle ID of the customer that this transaction is for, prefixed with `ctm_`.',
  }),
  address_id: Schema.Union([AddressIdSchema, Schema.Null]).annotate({
    description: 'Paddle ID of the address that this transaction is for, prefixed with `add_`.',
  }),
  business_id: Schema.Union([BusinessIdSchema, Schema.Null]).annotate({
    description: 'Paddle ID of the business that this transaction is for, prefixed with `biz_`.',
  }),
  custom_data: Schema.Union([CustomDataSchema, Schema.Null]).annotate({
    description: 'Your own structured key-value data.',
  }),
  currency_code: CurrencyCodeSchema.annotate({
    description:
      'Supported three-letter ISO 4217 currency code. Must be `USD`, `EUR`, or `GBP` if `collection_mode` is `manual`.',
  }),
  origin: PublicTransactionOriginSchema.annotate({
    description: 'Describes how this transaction was created.',
  }),
  subscription_id: Schema.Union([SubscriptionIdSchema, Schema.Null]).annotate({
    description:
      'Paddle ID of the subscription that this transaction is for, prefixed with `sub_`.',
  }),
  invoice_id: Schema.Union([Schema.String, Schema.Null]).annotate({
    description:
      'Paddle ID of the invoice that this transaction is related to, prefixed with `inv_`. Used for compatibility with the Paddle Invoice API, which is now deprecated. This field is scheduled to be removed in the next version of the Paddle API.',
    jsonSchemaExamples: ['inv_01ghbk4xjn4qdsmstcwzgcgg35'],
    jsonSchemaDeprecated: true,
    readOnly: true,
  }),
  invoice_number: Schema.Union([DocumentNumberSchema, Schema.Null]).annotate({
    description:
      'Invoice number for this transaction. Automatically generated by Paddle when you mark a transaction as `billed` where `collection_mode` is `manual`.',
  }),
  collection_mode: CollectionModeSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed('automatic')),
  ).annotate({
    description:
      'How payment is collected for this transaction. `automatic` for checkout, `manual` for invoices.',
  }),
  discount_id: Schema.Union([DiscountIdSchema, Schema.Null]).annotate({
    description: 'Paddle ID of the discount applied to this transaction, prefixed with `dsc_`.',
  }),
  billing_details: Schema.Union([BillingDetailsSchema, Schema.Null]).annotate({
    description: 'Details for invoicing. Required if `collection_mode` is `manual`.',
  }),
  billing_period: Schema.Union([TimePeriodSchema, Schema.Null]).annotate({
    description:
      'Time period that this transaction is for. Set automatically by Paddle for subscription renewals to describe the period that charges are for.',
  }),
  items: Schema.Array(TransactionItemSchema)
    .check(Schema.isMinLength(1), Schema.isMaxLength(100))
    .annotate({
      description:
        'List of items on this transaction. For calculated totals, use `details.line_items`.',
    }),
  details: TransactionDetailsSchema.annotate({ readOnly: true }),
  payments: Schema.Array(TransactionPaymentAttemptSchema).annotate({
    description:
      'List of payment attempts for this transaction, including successful payments. Sorted by `created_at` in descending order, so most recent attempts are returned first.',
    readOnly: true,
  }),
  checkout: Schema.Union([TransactionCheckoutSchema, Schema.Null]),
  created_at: CreatedAtSchema.annotate({ readOnly: true }),
  updated_at: UpdatedAtSchema.annotate({ readOnly: true }),
  billed_at: Schema.Union([TimestampSchema, Schema.Null]).annotate({
    description:
      "RFC 3339 datetime string of when this transaction was marked as `billed`. `null` for transactions that aren't `billed` or `completed`. Set automatically by Paddle.",
    readOnly: true,
  }),
  revised_at: Schema.Union([TimestampSchema, Schema.Null]).annotate({
    description:
      'RFC 3339 datetime string of when a transaction was revised. Revisions describe an update to customer information for a billed or completed transaction. `null` if not revised. Set automatically by Paddle.',
    readOnly: true,
  }),
}).annotate({ description: 'Represents a transaction entity.' })

export type Transaction = Schema.Schema.Type<typeof TransactionSchema>

export const CustomerIncludesSchema = Schema.Struct({
  id: CustomerIdSchema.annotate({ readOnly: true }),
  name: Schema.Union([NameSchema, Schema.Null]).annotate({
    description:
      'Full name of this customer. Required when creating transactions where `collection_mode` is `manual` (invoices).',
  }),
  email: EmailSchema.annotate({ description: 'Email address for this customer.' }),
  marketing_consent: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'Whether this customer opted into marketing from you. `false` unless customers check the marketing consent box\nwhen using Paddle Checkout. Set automatically by Paddle.',
  }),
  status: StatusSchema.pipe(Schema.withDecodingDefault(Effect.succeed('active'))),
  custom_data: Schema.Union([CustomDataSchema, Schema.Null]).annotate({
    description: 'Your own structured key-value data.',
  }),
  locale: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('en'))).annotate({
    description: 'Valid IETF BCP 47 short form locale tag. If omitted, defaults to `en`.',
  }),
  created_at: CreatedAtSchema.annotate({ readOnly: true }),
  updated_at: UpdatedAtSchema.annotate({ readOnly: true }),
  import_meta: Schema.Union([ImportMetaSchema, Schema.Null]).annotate({
    description: 'Import information for this entity. `null` if this entity is not imported.',
  }),
}).annotate({ description: 'Represents a customer entity with included entities.' })

export type CustomerIncludes = Schema.Schema.Type<typeof CustomerIncludesSchema>

export const CustomerUpdateSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.optionalKey(
      Schema.Union([NameSchema, Schema.Null]).annotate({
        description:
          'Full name of this customer. Required when creating transactions where `collection_mode` is `manual` (invoices).',
      }),
    ),
    email: Schema.optionalKey(
      EmailSchema.annotate({ description: 'Email address for this customer.' }),
    ),
    marketing_consent: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({
      description:
        'Whether this customer opted into marketing from you. `false` unless customers check the marketing consent box\nwhen using Paddle Checkout. Set automatically by Paddle.',
    }),
    status: Schema.optionalKey(StatusSchema),
    custom_data: Schema.optionalKey(
      Schema.Union([CustomDataSchema, Schema.Null]).annotate({
        description: 'Your own structured key-value data.',
      }),
    ),
    locale: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('en'))).annotate({
      description: 'Valid IETF BCP 47 short form locale tag.',
    }),
    import_meta: Schema.optionalKey(
      Schema.Union([ImportMetaSchema, Schema.Null]).annotate({
        description: 'Import information for this entity. `null` if this entity is not imported.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'name',
          'email',
          'marketing_consent',
          'status',
          'custom_data',
          'locale',
          'import_meta',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Represents a customer entity when updating customers.' })

export type CustomerUpdate = Schema.Schema.Type<typeof CustomerUpdateSchema>

export const CustomerBalanceSchema = Schema.Struct({
  available: Schema.String.annotate({
    description: 'Total amount of credit available to use.',
    jsonSchemaExamples: ['200'],
  }),
  reserved: Schema.String.annotate({
    description: 'Total amount of credit temporarily reserved for `billed` transactions.',
    jsonSchemaExamples: ['400'],
  }),
  used: Schema.String.annotate({
    description: 'Total amount of credit used.',
    jsonSchemaExamples: ['600'],
  }),
})

export type CustomerBalance = Schema.Schema.Type<typeof CustomerBalanceSchema>

export const CreditBalanceSchema = Schema.Struct({
  customer_id: CustomerIdSchema.annotate({
    description: 'Paddle ID of the customer that this credit balance is for, prefixed with `ctm_`.',
  }),
  currency_code: CurrencyCodeSchema.annotate({
    description: 'Three-letter ISO 4217 currency code for this credit balance.',
  }),
  balance: CustomerBalanceSchema.annotate({
    description:
      'Totals for this credit balance. Where a customer has more than one subscription in this currency with a credit balance, includes totals for all subscriptions.',
  }),
}).annotate({ description: 'Represents a credit balance for a customer.' })

export type CreditBalance = Schema.Schema.Type<typeof CreditBalanceSchema>

export const CustomerAuthTokenSchema = Schema.String.annotate({
  description:
    'Authentication token generated by Paddle for this customer. Pass to Paddle.js when opening a checkout to let customers work with saved payment methods.',
  jsonSchemaExamples: [
    'pca_01hstrngzv6v4ard25jgvywwqq_01hsgrwf0ev6gxm74bp0gebxas_o7scuiadqtvbtspkmbwfnyrvyrq3zig6',
  ],
})

export type CustomerAuthToken = Schema.Schema.Type<typeof CustomerAuthTokenSchema>

export const CustomerAuthenticationTokenSchema = Schema.Struct({
  customer_auth_token: CustomerAuthTokenSchema,
  expires_at: TimestampSchema.annotate({
    description:
      'RFC 3339 datetime string of when this customer authentication token expires. The token is no longer valid after this date.',
  }),
}).annotate({ description: 'Represents a customer authentication token.' })

export type CustomerAuthenticationToken = Schema.Schema.Type<
  typeof CustomerAuthenticationTokenSchema
>

export const CustomerPortalSessionIdSchema = Schema.String.check(
  Schema.isPattern(/^cpls_[a-z\d]{26}$/),
).annotate({
  description: 'Unique Paddle ID for this customer portal session entity, prefixed with `cpls_`.',
  jsonSchemaExamples: ['cpls_01h4ge9r64c22exjsx0fy8b48b'],
})

export type CustomerPortalSessionId = Schema.Schema.Type<typeof CustomerPortalSessionIdSchema>

export const CustomerPortalSessionUrlsGeneralSchema = Schema.StructWithRest(
  Schema.Struct({
    overview: Schema.String.annotate({
      description: 'Link to the overview page in the customer portal.',
      jsonSchemaExamples: [
        'https://customer-portal.paddle.com/cpl_01j7zbyqs3vah3aafp4jf62qaw?action=overview&token=',
      ],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['overview'].includes(key))),
  )
  .annotate({
    description:
      "Authenticated customer portal deep links that aren't associated with a specific entity.",
  })

export type CustomerPortalSessionUrlsGeneral = Schema.Schema.Type<
  typeof CustomerPortalSessionUrlsGeneralSchema
>

export const CustomerPortalSessionUrlsSubscriptionsItemSchema = Schema.StructWithRest(
  Schema.Struct({
    id: SubscriptionIdSchema.annotate({
      description:
        'Paddle ID of the subscription that the authenticated customer portal deep links are for.',
    }),
    cancel_subscription: Schema.String.annotate({
      description:
        'Link to the page for this subscription in the customer portal with the subscription cancellation form pre-opened. Use as part of cancel subscription workflows.',
      jsonSchemaExamples: [
        'https://customer-portal.paddle.com/cpl_01j7zbyqs3vah3aafp4jf62qaw?action=cancel_subscription&subscription_id=sub_01h04vsc0qhwtsbsxh3422wjs4&token=',
      ],
    }),
    update_subscription_payment_method: Schema.String.annotate({
      description:
        'Link to the page for this subscription in the customer portal with the payment method update form pre-opened. Use as part of workflows to let customers update their payment details.\n\nIf a manually-collected subscription, opens the overview page for this subscription.',
      jsonSchemaExamples: [
        'https://customer-portal.paddle.com/cpl_01j7zbyqs3vah3aafp4jf62qaw?action=update_subscription_payment_method&subscription_id=sub_01h04vsc0qhwtsbsxh3422wjs4&token=',
      ],
    }),
    view_subscription: Schema.String.annotate({
      description:
        'Link to the page for this subscription in the customer portal, with no form pre-opened. Use to let customers manage the subscription themselves rather than sending them into one specific action.',
      jsonSchemaExamples: [
        'https://customer-portal.paddle.com/cpl_01j7zbyqs3vah3aafp4jf62qaw?action=view_subscription&subscription_id=sub_01h04vsc0qhwtsbsxh3422wjs4&token=',
      ],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'cancel_subscription',
        'update_subscription_payment_method',
        'view_subscription',
      ].includes(key),
    ),
  ),
)

export type CustomerPortalSessionUrlsSubscriptionsItem = Schema.Schema.Type<
  typeof CustomerPortalSessionUrlsSubscriptionsItemSchema
>

export const CustomerPortalSessionUrlsSchema = Schema.StructWithRest(
  Schema.Struct({
    general: CustomerPortalSessionUrlsGeneralSchema.annotate({
      description:
        "Authenticated customer portal deep links that aren't associated with a specific entity.",
    }),
    subscriptions: Schema.optionalKey(
      Schema.Array(CustomerPortalSessionUrlsSubscriptionsItemSchema)
        .check(Schema.isMaxLength(25))
        .annotate({
          description:
            'List of generated authenticated customer portal deep links for the subscriptions passed in the `subscription_ids` array in the request.\n\nIf subscriptions are paused or canceled, links open the overview page for a subscription.\n\nEmpty if no subscriptions passed in the request.',
        }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['general', 'subscriptions'].includes(key)),
    ),
  )
  .annotate({
    description:
      "Authenticated customer portal deep links. For security, the `token` appended to each link is temporary. You shouldn't store these links.",
  })

export type CustomerPortalSessionUrls = Schema.Schema.Type<typeof CustomerPortalSessionUrlsSchema>

export const CustomerPortalSessionSchema = Schema.StructWithRest(
  Schema.Struct({
    id: CustomerPortalSessionIdSchema.annotate({ readOnly: true }),
    customer_id: CustomerIdSchema.annotate({
      description:
        'Paddle ID of the customer that this customer portal sessions is for, prefixed with `ctm_`.',
    }),
    urls: CustomerPortalSessionUrlsSchema.annotate({
      description:
        "Authenticated customer portal deep links. For security, the `token` appended to each link is temporary. You shouldn't store these links.",
    }),
    created_at: TimestampSchema.annotate({
      description: 'RFC 3339 datetime string of when this customer portal session was created.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['id', 'customer_id', 'urls', 'created_at'].includes(key)),
    ),
  )
  .annotate({ description: 'Represents a customer portal session.' })

export type CustomerPortalSession = Schema.Schema.Type<typeof CustomerPortalSessionSchema>

export const CustomerPortalSessionCreateSchema = Schema.StructWithRest(
  Schema.Struct({
    subscription_ids: Schema.optionalKey(
      Schema.Array(SubscriptionIdSchema)
        .check(Schema.isMaxLength(25), Schema.isUnique())
        .annotate({
          description:
            'List of subscriptions to create authenticated customer portal deep links for.',
        }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['subscription_ids'].includes(key)),
    ),
  )
  .annotate({ description: 'Represents a customer portal session creation request.' })

export type CustomerPortalSessionCreate = Schema.Schema.Type<
  typeof CustomerPortalSessionCreateSchema
>

export const DiscountGroupSchema = Schema.Struct({
  id: DiscountGroupIdSchema.annotate({ readOnly: true }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 500, {
      expected: 'a string of at most 500 characters',
    }),
  ).annotate({
    description:
      'Unique name of this discount group, typically something short and memorable for categorization. Not shown to customers.',
  }),
  status: StatusSchema,
  created_at: CreatedAtSchema.annotate({ readOnly: true }),
  updated_at: UpdatedAtSchema.annotate({ readOnly: true }),
  import_meta: Schema.Union([ImportMetaSchema, Schema.Null]).annotate({
    description: 'Import information for this entity. `null` if this entity is not imported.',
  }),
}).annotate({ description: 'Represents a discount group entity.' })

export type DiscountGroup = Schema.Schema.Type<typeof DiscountGroupSchema>

export const DiscountGroupCreateSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ).annotate({
      description:
        'Name of this discount group, typically something short and memorable for categorization. Not shown to customers.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['name'].includes(key))))
  .annotate({ description: 'Represents a discount group entity when creating discount groups.' })

export type DiscountGroupCreate = Schema.Schema.Type<typeof DiscountGroupCreateSchema>

export const DiscountGroupUpdateSchema = Schema.StructWithRest(
  Schema.Struct({
    status: Schema.optionalKey(StatusSchema),
    name: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 500, {
          expected: 'a string of at most 500 characters',
        }),
      ).annotate({
        description:
          'Name of this discount group, typically something short and memorable for categorization. Not shown to customers.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['status', 'name'].includes(key)),
    ),
  )
  .annotate({ description: 'Represents a discount group entity when updating discount groups.' })

export type DiscountGroupUpdate = Schema.Schema.Type<typeof DiscountGroupUpdateSchema>

export const DiscountCreateSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(DiscountIdSchema.annotate({ readOnly: true })),
    status: DiscountStatusSchema.pipe(
      Schema.withDecodingDefault(Effect.succeed('active')),
    ).annotate({ readOnly: true }),
    description: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ).annotate({
      description:
        'Short description for this discount for your reference. Not shown to customers.',
    }),
    enabled_for_checkout: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(true)),
    ).annotate({
      description:
        'Whether this discount can be redeemed by customers at checkout (`true`) or not (`false`).',
    }),
    code: Schema.optionalKey(
      Schema.Union([DiscountCodeSchema, Schema.Null]).annotate({
        description:
          'Unique code that customers can use to redeem this discount at checkout. Use letters and numbers only, up to 32 characters. Not case-sensitive.\n\nIf omitted and `enabled_for_checkout` is `true`, Paddle generates a random 10-character code.',
      }),
    ),
    type: DiscountTypeSchema.annotate({
      description:
        'Type of discount. Determines how this discount impacts the checkout or transaction total.',
    }),
    mode: DiscountModeSchema.pipe(Schema.withDecodingDefault(Effect.succeed('standard'))).annotate({
      description:
        'Discount mode. Standard discounts are considered part of your catalog and are shown in the Paddle dashboard. If omitted, defaults to `standard`.',
    }),
    amount: Schema.String.annotate({
      description:
        'Amount to discount by. For `percentage` discounts, must be an amount between `0.01` and `100`. For `flat` and `flat_per_seat` discounts, amount in the lowest denomination for a currency.',
    }),
    currency_code: Schema.optionalKey(
      Schema.Union([CurrencyCodeSchema, Schema.Null]).annotate({
        description:
          'Supported three-letter ISO 4217 currency code. Required where discount type is `flat` or `flat_per_seat`.',
      }),
    ),
    recur: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description:
        'Whether this discount applies for multiple subscription billing periods (`true`) or not (`false`). If omitted, defaults to `false`.',
    }),
    maximum_recurring_intervals: Schema.optionalKey(
      Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]).annotate({
        description:
          "Number of subscription billing periods that this discount recurs for. Requires `recur`. `null` if this discount recurs forever.\n\nSubscription renewals, midcycle changes, and one-time charges billed to a subscription aren't considered a redemption. `times_used` is not incremented in these cases.",
      }),
    ),
    usage_limit: Schema.optionalKey(
      Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]).annotate({
        description:
          "Maximum number of times this discount can be redeemed. This is an overall limit for this discount, rather than a per-customer limit. `null` if this discount can be redeemed an unlimited amount of times.\n\nPaddle counts a usage as a redemption on a checkout, transaction, or the initial application against a subscription. Transactions created for subscription renewals, midcycle changes, and one-time charges aren't considered a redemption.\n\nPaddle checks this limit when a discount is applied to a checkout or transaction, comparing it against `times_used` at that moment. As `times_used` only increments when a transaction completes, checkouts that are open at the same time can each pass this check, so in some cases a discount may be redeemed more times than this limit allows.",
      }),
    ),
    restrict_to: Schema.optionalKey(
      Schema.Union([Schema.Array(DiscountRestrictToSchema), Schema.Null]).annotate({
        description:
          'Product or price IDs that this discount is for. When including a product ID, all prices for that product can be discounted. `null` if this discount applies to all products and prices.',
      }),
    ),
    expires_at: Schema.optionalKey(
      Schema.Union([TimestampSchema, Schema.Null]).annotate({
        description:
          "RFC 3339 datetime string of when this discount expires. Discount can no longer be redeemed after this date has elapsed. `null` if this discount can be redeemed forever.\n\nExpired discounts can't be redeemed against transactions or checkouts, but can be applied when updating subscriptions.",
      }),
    ),
    custom_data: Schema.optionalKey(
      Schema.Union([CustomDataSchema, Schema.Null]).annotate({
        description: 'Your own structured key-value data.',
      }),
    ),
    times_used: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          "How many times this discount has been redeemed. Automatically incremented by Paddle.\n\nPaddle counts a usage as a redemption on a checkout, transaction, or subscription. Transactions created for subscription renewals, midcycle changes, and one-time charges aren't considered a redemption.\n\nIncremented when a transaction completes, rather than when a discount is applied to a checkout. See `usage_limit` for how this affects enforcement of the limit.",
        readOnly: true,
      }),
    ),
    created_at: Schema.optionalKey(CreatedAtSchema.annotate({ readOnly: true })),
    updated_at: Schema.optionalKey(UpdatedAtSchema.annotate({ readOnly: true })),
    discount_group_id: Schema.optionalKey(
      Schema.Union([DiscountGroupIdSchema, Schema.Null]).annotate({
        description:
          'Paddle ID for the discount group related to this discount, prefixed with `dsg_`. `null` if not in a discount group.',
      }),
    ),
    import_meta: Schema.optionalKey(
      Schema.Union([ImportMetaSchema, Schema.Null]).annotate({
        description: 'Import information for this entity. `null` if this entity is not imported.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'status',
          'description',
          'enabled_for_checkout',
          'code',
          'type',
          'mode',
          'amount',
          'currency_code',
          'recur',
          'maximum_recurring_intervals',
          'usage_limit',
          'restrict_to',
          'expires_at',
          'custom_data',
          'times_used',
          'created_at',
          'updated_at',
          'discount_group_id',
          'import_meta',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Represents a discount entity when creating discounts.' })

export type DiscountCreate = Schema.Schema.Type<typeof DiscountCreateSchema>

export const DiscountIncludeEnumSchema = Schema.Literal('discount_group')

export type DiscountIncludeEnum = Schema.Schema.Type<typeof DiscountIncludeEnumSchema>

export const DiscountStatusQueryEnumSchema = Schema.Literals(['active', 'archived']).annotate({
  description: 'Whether this entity can be used in Paddle.',
})

export type DiscountStatusQueryEnum = Schema.Schema.Type<typeof DiscountStatusQueryEnumSchema>

export const DiscountModeQueryEnumSchema = Schema.Literals(['standard', 'custom'])

export type DiscountModeQueryEnum = Schema.Schema.Type<typeof DiscountModeQueryEnumSchema>

export const DiscountIncludesSchema = Schema.Struct({
  id: DiscountIdSchema.annotate({ readOnly: true }),
  status: DiscountStatusSchema.pipe(Schema.withDecodingDefault(Effect.succeed('active'))),
  description: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 500, {
      expected: 'a string of at most 500 characters',
    }),
  ).annotate({
    description: 'Short description for this discount for your reference. Not shown to customers.',
  }),
  enabled_for_checkout: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(true)),
  ).annotate({
    description:
      'Whether this discount can be redeemed by customers at checkout (`true`) or not (`false`).',
  }),
  code: Schema.Union([DiscountCodeSchema, Schema.Null]).annotate({
    description:
      'Unique code that customers can use to redeem this discount at checkout. Not case-sensitive.',
  }),
  type: DiscountTypeSchema,
  mode: DiscountModeSchema.pipe(Schema.withDecodingDefault(Effect.succeed('standard'))),
  amount: Schema.String.annotate({
    description:
      'Amount to discount by. For `percentage` discounts, must be an amount between `0.01` and `100`. For `flat` and `flat_per_seat` discounts, amount in the lowest denomination for a currency.',
  }),
  currency_code: Schema.Union([CurrencyCodeSchema, Schema.Null]).annotate({
    description:
      'Supported three-letter ISO 4217 currency code. Required where discount type is `flat` or `flat_per_seat`.',
  }),
  recur: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Whether this discount applies for multiple subscription billing periods (`true`) or not (`false`).',
  }),
  maximum_recurring_intervals: Schema.Union([
    Schema.Number.check(Schema.isInt()),
    Schema.Null,
  ]).annotate({
    description:
      "Number of subscription billing periods that this discount recurs for. Requires `recur`. `null` if this discount recurs forever.\n\nSubscription renewals, midcycle changes, and one-time charges billed to a subscription aren't considered a redemption. `times_used` is not incremented in these cases.",
  }),
  usage_limit: Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]).annotate({
    description:
      "Maximum number of times this discount can be redeemed. This is an overall limit for this discount, rather than a per-customer limit. `null` if this discount can be redeemed an unlimited amount of times.\n\nPaddle counts a usage as a redemption on a checkout, transaction, or the initial application against a subscription. Transactions created for subscription renewals, midcycle changes, and one-time charges aren't considered a redemption.\n\nPaddle checks this limit when a discount is applied to a checkout or transaction, comparing it against `times_used` at that moment. As `times_used` only increments when a transaction completes, checkouts that are open at the same time can each pass this check, so in some cases a discount may be redeemed more times than this limit allows.",
  }),
  restrict_to: Schema.Union([Schema.Array(DiscountRestrictToSchema), Schema.Null]).annotate({
    description:
      'Product or price IDs that this discount is for. When including a product ID, all prices for that product can be discounted. `null` if this discount applies to all products and prices.',
  }),
  expires_at: Schema.Union([TimestampSchema, Schema.Null]).annotate({
    description:
      "RFC 3339 datetime string of when this discount expires. Discount can no longer be redeemed after this date has elapsed. `null` if this discount can be redeemed forever.\n\nExpired discounts can't be redeemed against transactions or checkouts, but can be applied when updating subscriptions.",
  }),
  custom_data: Schema.Union([CustomDataSchema, Schema.Null]),
  times_used: Schema.Number.check(Schema.isInt()).annotate({
    description:
      "How many times this discount has been redeemed. Automatically incremented by Paddle.\n\nPaddle counts a usage as a redemption on a checkout, transaction, or subscription. Transactions created for subscription renewals, midcycle changes, and one-time charges aren't considered a redemption.\n\nIncremented when a transaction completes, rather than when a discount is applied to a checkout. See `usage_limit` for how this affects enforcement of the limit.",
    readOnly: true,
  }),
  discount_group_id: Schema.Union([DiscountGroupIdSchema, Schema.Null]).annotate({
    description:
      'Paddle ID for the discount group related to this discount, prefixed with `dsg_`. `null` if not in a discount group.',
  }),
  created_at: CreatedAtSchema.annotate({ readOnly: true }),
  updated_at: UpdatedAtSchema.annotate({ readOnly: true }),
  import_meta: Schema.Union([ImportMetaSchema, Schema.Null]).annotate({
    description: 'Import information for this entity. `null` if this entity is not imported.',
  }),
  discount_group: Schema.optionalKey(
    DiscountGroupSchema.annotate({
      description:
        'Discount group for this discount. Returned when the `include` parameter is used with the `discount_group` value and the discount has a `discount_group_id`.',
    }),
  ),
}).annotate({ description: 'Represents a discount entity with included entities.' })

export type DiscountIncludes = Schema.Schema.Type<typeof DiscountIncludesSchema>

export const DiscountSchema = Schema.Struct({
  id: DiscountIdSchema.annotate({ readOnly: true }),
  status: DiscountStatusSchema.pipe(Schema.withDecodingDefault(Effect.succeed('active'))),
  description: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 500, {
      expected: 'a string of at most 500 characters',
    }),
  ).annotate({
    description: 'Short description for this discount for your reference. Not shown to customers.',
  }),
  enabled_for_checkout: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(true)),
  ).annotate({
    description:
      'Whether this discount can be redeemed by customers at checkout (`true`) or not (`false`).',
  }),
  code: Schema.Union([DiscountCodeSchema, Schema.Null]).annotate({
    description:
      'Unique code that customers can use to redeem this discount at checkout. Not case-sensitive.',
  }),
  type: DiscountTypeSchema,
  mode: DiscountModeSchema.pipe(Schema.withDecodingDefault(Effect.succeed('standard'))),
  amount: Schema.String.annotate({
    description:
      'Amount to discount by. For `percentage` discounts, must be an amount between `0.01` and `100`. For `flat` and `flat_per_seat` discounts, amount in the lowest denomination for a currency.',
  }),
  currency_code: Schema.Union([CurrencyCodeSchema, Schema.Null]).annotate({
    description:
      'Supported three-letter ISO 4217 currency code. Required where discount type is `flat` or `flat_per_seat`.',
  }),
  recur: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Whether this discount applies for multiple subscription billing periods (`true`) or not (`false`).',
  }),
  maximum_recurring_intervals: Schema.Union([
    Schema.Number.check(Schema.isInt()),
    Schema.Null,
  ]).annotate({
    description:
      "Number of subscription billing periods that this discount recurs for. Requires `recur`. `null` if this discount recurs forever.\n\nSubscription renewals, midcycle changes, and one-time charges billed to a subscription aren't considered a redemption. `times_used` is not incremented in these cases.",
  }),
  usage_limit: Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]).annotate({
    description:
      "Maximum number of times this discount can be redeemed. This is an overall limit for this discount, rather than a per-customer limit. `null` if this discount can be redeemed an unlimited amount of times.\n\nPaddle counts a usage as a redemption on a checkout, transaction, or the initial application against a subscription. Transactions created for subscription renewals, midcycle changes, and one-time charges aren't considered a redemption.\n\nPaddle checks this limit when a discount is applied to a checkout or transaction, comparing it against `times_used` at that moment. As `times_used` only increments when a transaction completes, checkouts that are open at the same time can each pass this check, so in some cases a discount may be redeemed more times than this limit allows.",
  }),
  restrict_to: Schema.Union([Schema.Array(DiscountRestrictToSchema), Schema.Null]).annotate({
    description:
      'Product or price IDs that this discount is for. When including a product ID, all prices for that product can be discounted. `null` if this discount applies to all products and prices.',
  }),
  expires_at: Schema.Union([TimestampSchema, Schema.Null]).annotate({
    description:
      "RFC 3339 datetime string of when this discount expires. Discount can no longer be redeemed after this date has elapsed. `null` if this discount can be redeemed forever.\n\nExpired discounts can't be redeemed against transactions or checkouts, but can be applied when updating subscriptions.",
  }),
  custom_data: Schema.Union([CustomDataSchema, Schema.Null]),
  times_used: Schema.Number.check(Schema.isInt()).annotate({
    description:
      "How many times this discount has been redeemed. Automatically incremented by Paddle.\n\nPaddle counts a usage as a redemption on a checkout, transaction, or subscription. Transactions created for subscription renewals, midcycle changes, and one-time charges aren't considered a redemption.\n\nIncremented when a transaction completes, rather than when a discount is applied to a checkout. See `usage_limit` for how this affects enforcement of the limit.",
    readOnly: true,
  }),
  discount_group_id: Schema.Union([DiscountGroupIdSchema, Schema.Null]).annotate({
    description:
      'Paddle ID for the discount group related to this discount, prefixed with `dsg_`. `null` if not in a discount group.',
  }),
  created_at: CreatedAtSchema.annotate({ readOnly: true }),
  updated_at: UpdatedAtSchema.annotate({ readOnly: true }),
  import_meta: Schema.Union([ImportMetaSchema, Schema.Null]).annotate({
    description: 'Import information for this entity. `null` if this entity is not imported.',
  }),
}).annotate({ description: 'Represents a discount entity.' })

export type Discount = Schema.Schema.Type<typeof DiscountSchema>

export const DiscountUpdateSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(DiscountIdSchema.annotate({ readOnly: true })),
    status: Schema.optionalKey(DiscountStatusSchema),
    description: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 500, {
          expected: 'a string of at most 500 characters',
        }),
      ).annotate({
        description:
          'Short description for this discount for your reference. Not shown to customers.',
      }),
    ),
    enabled_for_checkout: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(true)),
    ).annotate({
      description:
        'Whether this discount can be redeemed by customers at checkout (`true`) or not (`false`).',
    }),
    code: Schema.optionalKey(
      Schema.Union([DiscountCodeSchema, Schema.Null]).annotate({
        description:
          'Unique code that customers can use to redeem this discount at checkout. Not case-sensitive.',
      }),
    ),
    type: Schema.optionalKey(
      DiscountTypeSchema.annotate({
        description:
          'Type of discount. Determines how this discount impacts the checkout or transaction total.',
      }),
    ),
    mode: DiscountModeSchema.pipe(Schema.withDecodingDefault(Effect.succeed('standard'))).annotate({
      description:
        'Discount mode. Standard discounts are considered part of your catalog and are shown in the Paddle dashboard.',
    }),
    amount: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Amount to discount by. For `percentage` discounts, must be an amount between `0.01` and `100`. For `flat` and `flat_per_seat` discounts, amount in the lowest denomination for a currency.',
      }),
    ),
    currency_code: Schema.optionalKey(
      Schema.Union([CurrencyCodeSchema, Schema.Null]).annotate({
        description:
          'Supported three-letter ISO 4217 currency code. Required where discount type is `flat` or `flat_per_seat`.',
      }),
    ),
    recur: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description:
        'Whether this discount applies for multiple subscription billing periods (`true`) or not (`false`).',
    }),
    maximum_recurring_intervals: Schema.optionalKey(
      Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]).annotate({
        description:
          "Number of subscription billing periods that this discount recurs for. Requires `recur`. `null` if this discount recurs forever.\n\nSubscription renewals, midcycle changes, and one-time charges billed to a subscription aren't considered a redemption. `times_used` is not incremented in these cases.",
      }),
    ),
    usage_limit: Schema.optionalKey(
      Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]).annotate({
        description:
          "Maximum number of times this discount can be redeemed. This is an overall limit for this discount, rather than a per-customer limit. `null` if this discount can be redeemed an unlimited amount of times.\n\nPaddle counts a usage as a redemption on a checkout, transaction, or the initial application against a subscription. Transactions created for subscription renewals, midcycle changes, and one-time charges aren't considered a redemption.\n\nPaddle checks this limit when a discount is applied to a checkout or transaction, comparing it against `times_used` at that moment. As `times_used` only increments when a transaction completes, checkouts that are open at the same time can each pass this check, so in some cases a discount may be redeemed more times than this limit allows.",
      }),
    ),
    restrict_to: Schema.optionalKey(
      Schema.Union([Schema.Array(DiscountRestrictToSchema), Schema.Null]).annotate({
        description:
          'Product or price IDs that this discount is for. When including a product ID, all prices for that product can be discounted. `null` if this discount applies to all products and prices.',
      }),
    ),
    expires_at: Schema.optionalKey(
      Schema.Union([TimestampSchema, Schema.Null]).annotate({
        description:
          "RFC 3339 datetime string of when this discount expires. Discount can no longer be redeemed after this date has elapsed. `null` if this discount can be redeemed forever.\n\nExpired discounts can't be redeemed against transactions or checkouts, but can be applied when updating subscriptions.",
      }),
    ),
    custom_data: Schema.optionalKey(
      Schema.Union([CustomDataSchema, Schema.Null]).annotate({
        description: 'Your own structured key-value data.',
      }),
    ),
    times_used: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          "How many times this discount has been redeemed. Automatically incremented by Paddle.\n\nPaddle counts a usage as a redemption on a checkout, transaction, or subscription. Transactions created for subscription renewals, midcycle changes, and one-time charges aren't considered a redemption.\n\nIncremented when a transaction completes, rather than when a discount is applied to a checkout. See `usage_limit` for how this affects enforcement of the limit.",
        readOnly: true,
      }),
    ),
    created_at: Schema.optionalKey(CreatedAtSchema.annotate({ readOnly: true })),
    updated_at: Schema.optionalKey(UpdatedAtSchema.annotate({ readOnly: true })),
    discount_group_id: Schema.optionalKey(
      Schema.Union([DiscountGroupIdSchema, Schema.Null]).annotate({
        description:
          'Paddle ID for the discount group related to this discount, prefixed with `dsg_`. `null` if not in a discount group.',
      }),
    ),
    import_meta: Schema.optionalKey(
      Schema.Union([ImportMetaSchema, Schema.Null]).annotate({
        description: 'Import information for this entity. `null` if this entity is not imported.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'status',
          'description',
          'enabled_for_checkout',
          'code',
          'type',
          'mode',
          'amount',
          'currency_code',
          'recur',
          'maximum_recurring_intervals',
          'usage_limit',
          'restrict_to',
          'expires_at',
          'custom_data',
          'times_used',
          'created_at',
          'updated_at',
          'discount_group_id',
          'import_meta',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Represents a discount entity when updating discounts.' })

export type DiscountUpdate = Schema.Schema.Type<typeof DiscountUpdateSchema>

export const EventTypeNameSchema = Schema.Literals([
  'address.created',
  'address.imported',
  'address.updated',
  'adjustment.created',
  'adjustment.updated',
  'api_key.created',
  'api_key.expired',
  'api_key.expiring',
  'api_key.revoked',
  'api_key.updated',
  'api_key_exposure.created',
  'business.created',
  'business.imported',
  'business.updated',
  'client_token.created',
  'client_token.revoked',
  'client_token.updated',
  'customer.created',
  'customer.imported',
  'customer.updated',
  'discount.created',
  'discount.imported',
  'discount.updated',
  'discount_group.created',
  'discount_group.updated',
  'payment_method.saved',
  'payment_method.deleted',
  'payout.created',
  'payout.paid',
  'price.created',
  'price.imported',
  'price.updated',
  'product.created',
  'product.imported',
  'product.updated',
  'report.created',
  'report.updated',
  'subscription.activated',
  'subscription.canceled',
  'subscription.created',
  'subscription.imported',
  'subscription.past_due',
  'subscription.paused',
  'subscription.resumed',
  'subscription.trialing',
  'subscription.updated',
  'transaction.billed',
  'transaction.canceled',
  'transaction.completed',
  'transaction.created',
  'transaction.paid',
  'transaction.past_due',
  'transaction.payment_failed',
  'transaction.ready',
  'transaction.revised',
  'transaction.updated',
]).annotate({ description: 'Type of event sent by Paddle, in the format `entity.event_type`.' })

export type EventTypeName = Schema.Schema.Type<typeof EventTypeNameSchema>

export const EventTypeSchema = Schema.Struct({
  name: EventTypeNameSchema.annotate({ readOnly: true }),
  description: Schema.String.annotate({
    description: 'Short description of this event type.',
    jsonSchemaExamples: [
      'The subscription.created alert is fired when a new subscription is created.',
    ],
    readOnly: true,
  }),
  group: Schema.String.annotate({
    description: 'Group for this event type. Typically the entity that this event relates to.',
    jsonSchemaExamples: ['Subscriptions'],
    readOnly: true,
  }),
  available_versions: Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
    description: 'List of API versions that this event type supports.',
    readOnly: true,
  }),
}).annotate({ description: 'Represents an event type.' })

export type EventType = Schema.Schema.Type<typeof EventTypeSchema>

export const EventDataSchema = Schema.StructWithRest(Schema.Struct({}), [
  Schema.Record(Schema.String, Schema.Unknown),
])
  .check(
    Schema.makeFilter((input) =>
      Object.values(input).every((value) => Schema.is(Schema.toEncoded(Schema.Unknown))(value)),
    ),
  )
  .annotate({ description: 'New or changed entity.', readOnly: true })

export type EventData = Schema.Schema.Type<typeof EventDataSchema>

export const EventSchema = Schema.Struct({
  event_id: EventIdSchema.annotate({ readOnly: true }),
  event_type: EventTypeNameSchema.annotate({ readOnly: true }),
  occurred_at: TimestampSchema.annotate({
    description: 'RFC 3339 datetime string of when this event occurred.',
    readOnly: true,
  }),
  data: EventDataSchema.annotate({ description: 'New or changed entity.', readOnly: true }),
}).annotate({ description: 'Represents an event entity.' })

export type Event = Schema.Schema.Type<typeof EventSchema>

export const AddressPreviewSchema = Schema.Struct({
  postal_code: Schema.Union([Schema.String, Schema.Null]).annotate({
    description: 'ZIP or postal code of this address. Include for more accurate tax calculations.',
    jsonSchemaExamples: ['11105-1803'],
  }),
  country_code: CountryCodeSchema.annotate({
    description: 'Supported two-letter ISO 3166-1 alpha-2 country code for this address.',
  }),
}).annotate({ description: 'Represents an address entity when previewing addresses.' })

export type AddressPreview = Schema.Schema.Type<typeof AddressPreviewSchema>

export const PriceTrialDurationCreateSchema = Schema.Struct({
  interval: DurationIntervalSchema.annotate({ description: 'Unit of time.' }),
  frequency: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
    description: 'Amount of time.',
  }),
  requires_payment_method: PriceRequiresPaymentMethodSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed(true)),
  ),
  unit_price: Schema.optionalKey(
    Schema.Union([MoneyOptionalCurrencySchema, Schema.Null]).annotate({
      description:
        'Trial price. Customers are billed this amount for the duration of the trial period. Applies to all customers except those in countries with `unit_price_overrides`. If `null`, customers are not charged during the trial.',
    }),
  ),
  unit_price_overrides: Schema.optionalKey(
    Schema.Array(PriceTrialUnitPriceOverrideSchema)
      .check(Schema.isMaxLength(250))
      .annotate({
        description:
          'List of unit price overrides for trial pricing. Use to override base trial price with a custom trial price and currency for a country or group of countries.',
      }),
  ),
})

export type PriceTrialDurationCreate = Schema.Schema.Type<typeof PriceTrialDurationCreateSchema>

export const TransactionPriceCreateWithProductIdSchema = Schema.Struct({
  description: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 2, {
      expected: 'a string of at least 2 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 500, {
      expected: 'a string of at most 500 characters',
    }),
  ).annotate({
    description:
      'Internal description for this price, not shown to customers. Typically notes for your team.',
  }),
  name: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.Null]).annotate({
      description:
        'Name of this price, shown to customers at checkout and on invoices. Typically describes how often the related product bills.',
    }),
  ),
  billing_cycle: Schema.optionalKey(
    Schema.Union([DurationSchema, Schema.Null]).annotate({
      description:
        'How often this price should be charged. `null` if price is non-recurring (one-time).',
    }),
  ),
  trial_period: Schema.optionalKey(
    Schema.Union([PriceTrialDurationCreateSchema, Schema.Null]).annotate({
      description:
        'Trial period for the product related to this price. The billing cycle begins once the trial period is over. `null` for no trial period. Requires `billing_cycle`.',
    }),
  ),
  tax_mode: TaxModeSchema.pipe(Schema.withDecodingDefault(Effect.succeed('account_setting'))),
  unit_price: MoneySchema.annotate({
    description:
      'Base price. This price applies to all customers, except for customers located in countries where you have `unit_price_overrides`.',
  }),
  unit_price_overrides: Schema.optionalKey(
    Schema.Array(UnitPriceOverrideSchema)
      .check(Schema.isMaxLength(250))
      .annotate({
        description:
          'List of unit price overrides. Use to override the base price with a custom price and currency for a country or group of countries.',
      }),
  ),
  quantity: Schema.optionalKey(
    PriceQuantitySchema.annotate({
      description:
        'Limits on how many times the related product can be purchased at this price. Useful for discount campaigns. If omitted, defaults to 1-100.',
    }),
  ),
  custom_data: Schema.optionalKey(
    Schema.Union([CustomDataSchema, Schema.Null]).annotate({
      description: 'Your own structured key-value data.',
    }),
  ),
  product_id: ProductIdSchema.annotate({
    description: 'Paddle ID for the product that this price is for, prefixed with `pro_`.',
  }),
})

export type TransactionPriceCreateWithProductId = Schema.Schema.Type<
  typeof TransactionPriceCreateWithProductIdSchema
>

export const IpAddressResponseDataSchema = Schema.Struct({
  ipv4_cidrs: Schema.Array(Schema.String).annotate({ description: 'List of Paddle IPv4 CIDRs.' }),
})

export type IpAddressResponseData = Schema.Schema.Type<typeof IpAddressResponseDataSchema>

export const IpAddressResponseSchema = Schema.Struct({
  data: IpAddressResponseDataSchema,
  meta: MetaSchema,
})

export type IpAddressResponse = Schema.Schema.Type<typeof IpAddressResponseSchema>

export const MetricEntitySchema = Schema.Literals([
  'transactions.completed',
  'adjustments.refunds',
  'adjustments.chargebacks',
  'checkouts',
  'subscriptions',
]).annotate({
  description:
    "Entity name for a queryable Explore metric. Pass it as the `entity` when you query.\n\n`subscriptions` isn't available in sandbox, where it's treated as `unknown_entity`.",
})

export type MetricEntity = Schema.Schema.Type<typeof MetricEntitySchema>

export const MetricsBucketIntervalSchema = Schema.Literals(['day', 'week', 'month']).annotate({
  description:
    'Interval that a metric query is bucketed by. Buckets are UTC, and weeks start on Monday.',
})

export type MetricsBucketInterval = Schema.Schema.Type<typeof MetricsBucketIntervalSchema>

export const MetricEntityTimeDimensionSchema = Schema.Struct({
  intervals: Schema.Array(MetricsBucketIntervalSchema).annotate({
    description: "Allowed grouping intervals for the metric's time dimension.",
  }),
  max_lookback_days: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Maximum supported look-back window, in days, when querying this metric.',
    jsonSchemaExamples: [1096],
  }),
}).annotate({ description: "The metric's time axis and the bucketing it allows when querying." })

export type MetricEntityTimeDimension = Schema.Schema.Type<typeof MetricEntityTimeDimensionSchema>

export const MetricsFieldTypeSchema = Schema.Literals([
  'string',
  'integer',
  'decimal',
  'currency',
]).annotate({
  description:
    'Value type of a metrics field, whether a dimension or a measure. Numeric values are returned as strings to preserve precision.',
})

export type MetricsFieldType = Schema.Schema.Type<typeof MetricsFieldTypeSchema>

export const MetricsFilterOperatorSchema = Schema.Literal('in').annotate({
  description:
    "Filter operator for a metric query. Each entity lists the operators valid for each dimension, and an operator that isn't valid for a field returns `invalid_operator`. Only `in` is supported.",
})

export type MetricsFilterOperator = Schema.Schema.Type<typeof MetricsFilterOperatorSchema>

export const MetricEntityDimensionSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Dimension identifier.',
    jsonSchemaExamples: ['country'],
  }),
  type: MetricsFieldTypeSchema.annotate({ description: 'Value type for the dimension.' }),
  filter_ops: Schema.Array(MetricsFilterOperatorSchema).annotate({
    description: 'Filter operators supported for this dimension.',
  }),
  multi_valued: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Whether the dimension can hold more than one value per record. When `true`, a single record can appear under more than one value, so a breakdown on this dimension can total more than the figure with no breakdown applied. `false` if omitted.',
  }),
}).annotate({ description: 'A dimension field available to group and filter a metric by.' })

export type MetricEntityDimension = Schema.Schema.Type<typeof MetricEntityDimensionSchema>

export const MetricsAggregationSchema = Schema.Literals([
  'count',
  'count_distinct',
  'sum',
]).annotate({
  description:
    "Aggregation applied to a measure field. Each entity defines which aggregations are allowed for each field. An aggregation that isn't allowed returns `invalid_aggregation`.",
})

export type MetricsAggregation = Schema.Schema.Type<typeof MetricsAggregationSchema>

export const MetricEntityMeasureSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Measure identifier.',
    jsonSchemaExamples: ['gross_revenue'],
  }),
  type: MetricsFieldTypeSchema.annotate({ description: 'Value type for the measure.' }),
  aggs: Schema.Union([Schema.Array(MetricsAggregationSchema), Schema.Null]).annotate({
    description:
      'Allowed aggregations for this measure. `null` means the field is returned as-is and cannot be aggregated.',
  }),
}).annotate({
  description: 'A measure field you can select and aggregate when querying this entity.',
})

export type MetricEntityMeasure = Schema.Schema.Type<typeof MetricEntityMeasureSchema>

export const MetricEntityDefinitionSchema = Schema.Struct({
  entity: MetricEntitySchema.annotate({
    description: 'Entity name for this metric. Pass it as the `entity` when you query.',
  }),
  time_dimension: MetricEntityTimeDimensionSchema.annotate({
    description: "The metric's time axis and allowed bucketing.",
  }),
  dimensions: Schema.Array(MetricEntityDimensionSchema).annotate({
    description: 'Dimensions available to group and filter this metric by.',
  }),
  measures: Schema.Array(MetricEntityMeasureSchema).annotate({
    description: 'Measures available to select and aggregate.',
  }),
}).annotate({ description: 'Metadata describing a single queryable metric entity.' })

export type MetricEntityDefinition = Schema.Schema.Type<typeof MetricEntityDefinitionSchema>

export const MetricsExploreCursorSchema = Schema.String.annotate({
  description:
    'Base64-encoded pagination cursor returned in `meta.pagination.next`. Send it back unchanged as the `after` query parameter, along with the same request body, to get the next page. A cursor is only valid for the query that produced it. It expires after an hour, extended each time you use it, up to a maximum of 24 hours.',
})

export type MetricsExploreCursor = Schema.Schema.Type<typeof MetricsExploreCursorSchema>

export const MetricsExploreFieldDimensionSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: "Dimension identifier. Matches the keys in each series' `dimensions` map.",
    jsonSchemaExamples: ['country'],
  }),
  type: MetricsFieldTypeSchema.annotate({ description: 'Value type for the dimension.' }),
}).annotate({
  description: 'Describes one dimension field, in the same order as the request `dimensions`.',
})

export type MetricsExploreFieldDimension = Schema.Schema.Type<
  typeof MetricsExploreFieldDimensionSchema
>

export const MetricsExploreFieldMeasureSchema = Schema.Struct({
  name: Schema.String.annotate({
    description:
      "Generated measure name: `{agg}_{field}` (e.g. `sum_gross_revenue`), or just `{field}` for derived measures (e.g. `mrr`, `checkout_conversion`). Matches the keys in each datapoint's `measures` map.",
    jsonSchemaExamples: ['sum_gross_revenue'],
  }),
  type: MetricsFieldTypeSchema.annotate({ description: 'Value type for the measure.' }),
  field: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Measure field this column was computed from. Omitted for derived measures.',
      jsonSchemaExamples: ['gross_revenue'],
    }),
  ),
  agg: Schema.optionalKey(
    MetricsAggregationSchema.annotate({
      description:
        "Aggregation applied. Omitted for derived measures (`aggs: null` in the entity's metadata).",
    }),
  ),
}).annotate({ description: 'Describes one measure field.' })

export type MetricsExploreFieldMeasure = Schema.Schema.Type<typeof MetricsExploreFieldMeasureSchema>

export const MetricsExploreFieldsSchema = Schema.Struct({
  dimensions: Schema.Array(MetricsExploreFieldDimensionSchema).annotate({
    description: 'One entry per requested dimension.',
  }),
  measures: Schema.Array(MetricsExploreFieldMeasureSchema).annotate({
    description: 'One entry per requested measure.',
  }),
}).annotate({
  description:
    'Describes the dimension and measure fields in this result, so you can format and parse values without knowing the entity in advance.',
})

export type MetricsExploreFields = Schema.Schema.Type<typeof MetricsExploreFieldsSchema>

export const MetricsExploreDataPointSchema = Schema.Struct({
  timestamp: Schema.String.annotate({
    description:
      'RFC 3339 datetime string or `YYYY-MM-DD` date for the start of this time bucket, in UTC. The Monday for weekly intervals, and the 1st for monthly intervals.',
    jsonSchemaExamples: ['2026-02-01'],
  }),
  measures: Schema.StructWithRest(Schema.Struct({}), [Schema.Record(Schema.String, Schema.Unknown)])
    .check(
      Schema.makeFilter((input) =>
        Object.values(input).every((value) => Schema.is(Schema.toEncoded(Schema.String))(value)),
      ),
    )
    .annotate({
      description:
        'Measure values for this bucket, keyed by the measure `name` from `fields.measures`. Numeric values are strings to preserve precision.',
    }),
}).annotate({
  description: 'A single point in a time series: one time bucket and its measure values.',
})

export type MetricsExploreDataPoint = Schema.Schema.Type<typeof MetricsExploreDataPointSchema>

export const MetricsExploreSeriesSchema = Schema.Struct({
  dimensions: Schema.StructWithRest(Schema.Struct({}), [
    Schema.Record(Schema.String, Schema.Unknown),
  ])
    .check(
      Schema.makeFilter((input) =>
        Object.values(input).every((value) => Schema.is(Schema.toEncoded(Schema.String))(value)),
      ),
    )
    .annotate({
      description:
        'Dimension values for this segment, keyed by a subset of the requested dimensions. Empty for a result with no breakdown applied.',
    }),
  timeseries: Schema.Array(MetricsExploreDataPointSchema).annotate({
    description:
      'Time series for this segment. One entry per time bucket, ordered chronologically.',
  }),
}).annotate({
  description:
    'One segment (dimension combination) and its full time series. `per_page` caps the number of series, never the number of datapoints within a series.',
})

export type MetricsExploreSeries = Schema.Schema.Type<typeof MetricsExploreSeriesSchema>

export const MetricsExploreDataSchema = Schema.Struct({
  entity: MetricEntitySchema.annotate({
    description: 'Entity name for the metric that was queried.',
  }),
  interval: MetricsBucketIntervalSchema.annotate({
    description: 'Time bucketing applied to the result.',
  }),
  currency_code: Schema.optionalKey(
    CurrencyCodeSchema.annotate({
      description:
        'Three-letter ISO 4217 currency code for values in the response. Derived from your balance currency. Omitted when the response has no currency values.',
    }),
  ),
  starts_at: TimestampSchema.annotate({
    description:
      'RFC 3339 datetime string of the start of the queried range, in UTC. Matches the `from` in your request.',
  }),
  ends_at: TimestampSchema.annotate({
    description:
      "RFC 3339 datetime string of the end of the queried range, in UTC. Matches the `to` in your request, clamped to the current time if it's in the future.",
  }),
  updated_at: TimestampSchema.annotate({
    description:
      'RFC 3339 datetime string of when the data behind this metric was last refreshed, in UTC. Set automatically by Paddle.',
  }),
  fields: MetricsExploreFieldsSchema.annotate({
    description: 'Describes the dimension and measure fields in this result.',
  }),
  series: Schema.Array(MetricsExploreSeriesSchema).annotate({
    description:
      'One entry per segment (dimension combination), each carrying its full time series. Capped by `per_page`.',
  }),
}).annotate({
  description:
    'Result set for an Explore query: a self-describing schema plus one timeseries per segment, with optional totals.',
})

export type MetricsExploreData = Schema.Schema.Type<typeof MetricsExploreDataSchema>

export const MetricsExplorePaginationSchema = Schema.Struct({
  per_page: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'Number of series per page for this response. May differ from the number requested if the requested number is greater than the maximum.',
  }),
  next: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description:
      'URL for the next page, including the `after` query parameter. Always returned, even when `has_more` is `false`. Re-POST the unchanged query body to this URL. Use `has_more` to decide whether another page exists.',
  }),
  has_more: Schema.Boolean.annotate({ description: 'Whether this response has another page.' }),
  estimated_total: Schema.Number.check(Schema.isInt()).annotate({
    description:
      "Total number of series for this response. Returns the exact count, even when the query's result set was truncated by its 1,000,000 row cap.",
    jsonSchemaExamples: [42],
  }),
}).annotate({
  description:
    'Pagination state for the list of segments. Because this operation paginates with `POST`, `next` is a URL carrying an `after` query parameter. Send the same request body to it to get the next page.',
})

export type MetricsExplorePagination = Schema.Schema.Type<typeof MetricsExplorePaginationSchema>

export const MetricsExplorePaginatedMetaSchema = Schema.Struct({
  request_id: Schema.String.annotate({
    description:
      'Unique ID for the request relating to this response. Provide this when contacting Paddle support about a specific request.',
    jsonSchemaExamples: ['b15ec92e-8688-40d4-a04d-f44cbec93355'],
  }),
  pagination: MetricsExplorePaginationSchema,
}).annotate({ description: 'Information about this response.' })

export type MetricsExplorePaginatedMeta = Schema.Schema.Type<
  typeof MetricsExplorePaginatedMetaSchema
>

export const MetricsExploreResponseSchema = Schema.Struct({
  data: MetricsExploreDataSchema,
  meta: MetricsExplorePaginatedMetaSchema,
}).annotate({
  description: 'A successful Explore query response: the result set plus pagination metadata.',
})

export type MetricsExploreResponse = Schema.Schema.Type<typeof MetricsExploreResponseSchema>

export const MetricsExploreMeasureSchema = Schema.Struct({
  field: Schema.String.annotate({
    description: 'Measure field. An unknown field returns `unknown_field`.',
    jsonSchemaExamples: ['gross_revenue'],
  }),
  agg: Schema.optionalKey(
    Schema.Union([MetricsAggregationSchema, Schema.Null]).annotate({
      description:
        'Aggregation to apply. Must be allowed for this field, otherwise `invalid_aggregation`. Omit for derived measures.',
    }),
  ),
}).annotate({
  description:
    "A measure to compute: a measure `field`, optionally with the `agg` to apply. Each entity defines which aggregations are allowed for each field. Derived measures (`aggs: null` in the entity's metadata) omit `agg`. Paddle names the returned measure `{agg}_{field}`, or `{field}` for derived measures.",
})

export type MetricsExploreMeasure = Schema.Schema.Type<typeof MetricsExploreMeasureSchema>

export const MetricsExploreFilterSchema = Schema.Struct({
  field: Schema.String.annotate({
    description: 'Dimension field to filter on. An unknown field returns `unknown_field`.',
    jsonSchemaExamples: ['country'],
  }),
  op: MetricsFilterOperatorSchema.annotate({
    description:
      'Comparison operator. Must be valid for the field, otherwise `invalid_operator`. Only `in` is supported for now.',
  }),
  value: Schema.Array(Schema.String).annotate({
    description: 'The array of values to match for the `in` operator.',
  }),
}).annotate({
  description:
    'A filter applied to a dimensional field. With the `in` operator, `value` is the array of values to match.',
})

export type MetricsExploreFilter = Schema.Schema.Type<typeof MetricsExploreFilterSchema>

export const MetricsSortDirectionSchema = Schema.Literals(['asc', 'desc']).annotate({
  description: 'Sort direction for a metric ordering.',
})

export type MetricsSortDirection = Schema.Schema.Type<typeof MetricsSortDirectionSchema>

export const MetricsExploreOrderBySchema = Schema.Struct({
  field: Schema.String.annotate({
    description: 'Measure or dimension to order by.',
    jsonSchemaExamples: ['gross_revenue'],
  }),
  dir: MetricsSortDirectionSchema.annotate({ description: 'Sort direction.' }),
}).annotate({
  description: 'An `order_by` entry. Sorts by a measure or a dimension. No field may be repeated.',
})

export type MetricsExploreOrderBy = Schema.Schema.Type<typeof MetricsExploreOrderBySchema>

export const MetricsExploreRequestSchema = Schema.Struct({
  entity: MetricEntitySchema.annotate({
    description:
      'Entity name for the metric to query. One metric per request. An unknown value, including `subscriptions` in sandbox, returns `unknown_entity`.',
  }),
  from: Schema.String.annotate({
    description:
      "RFC 3339 datetime string or `YYYY-MM-DD` date for the start of the range, interpreted at 00:00 UTC. Inclusive. Must be within the metric's `max_lookback_days`, otherwise Paddle returns `max_lookback_exceeded`.",
    jsonSchemaExamples: ['2026-01-01'],
  }),
  to: Schema.String.annotate({
    description:
      'RFC 3339 datetime string or `YYYY-MM-DD` date for the end of the range, interpreted at 00:00 UTC. Exclusive. Clamped to the current time if in the future.',
    jsonSchemaExamples: ['2026-04-01'],
  }),
  measures: Schema.Array(MetricsExploreMeasureSchema)
    .check(Schema.isMinLength(1))
    .annotate({ description: 'One or more measures to compute.' }),
  interval: MetricsBucketIntervalSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed('month')),
  ).annotate({
    description:
      'Interval that results are bucketed by. Every query is bucketed, so each entry in `timeseries` carries a `timestamp`.',
  }),
  dimensions: Schema.Array(Schema.String)
    .check(Schema.isUnique())
    .pipe(Schema.withDecodingDefault(Effect.succeed([])))
    .annotate({
      description:
        "Dimensions to group results by. Each combination of values returns as a segment. `timestamp` is implied by `interval`, so don't include it here.",
    }),
  filters: Schema.Array(MetricsExploreFilterSchema)
    .pipe(Schema.withDecodingDefault(Effect.succeed([])))
    .annotate({
      description:
        'Filters to narrow results by dimension. Multiple filters are combined, so results must match all of them.',
    }),
  order_by: Schema.optionalKey(
    Schema.Array(MetricsExploreOrderBySchema).annotate({
      description:
        'Ordering. Required when you pass `dimensions`, because it decides which segments land on the page. Omitting it on a query with dimensions returns `invalid_field`.',
    }),
  ),
  per_page: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(50),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(5)))
    .annotate({
      description:
        'Number of segments returned per page, not datapoints. Each segment carries its complete timeseries. Paddle returns the maximum if you request more, so check `meta.pagination.per_page` to see how many came back. A page can hold at most 10,000 datapoints (`per_page` multiplied by the time buckets in your range), otherwise Paddle returns `too_many_datapoints`.\n\nDefault: `5`; Maximum: `50`.',
    }),
}).annotate({
  description:
    'A JSON query against a single metric entity. Results are automatically scoped to your account.',
})

export type MetricsExploreRequest = Schema.Schema.Type<typeof MetricsExploreRequestSchema>

export const MetricsIntervalSchema = Schema.Literal('day').annotate({
  description: 'Time granularity for the datapoints.',
})

export type MetricsInterval = Schema.Schema.Type<typeof MetricsIntervalSchema>

export const MetricsTimeseriesMonthlyRecurringRevenueDatapointSchema = Schema.Struct({
  timestamp: TimestampSchema.annotate({
    description: 'RFC 3339 datetime string for this datapoint.',
  }),
  amount: Schema.String.annotate({
    description: 'Amount for this datapoint in the lowest denomination for a currency.',
    jsonSchemaExamples: ['391308'],
  }),
}).annotate({
  description:
    'A single datapoint in a monthly recurring revenue metrics timeseries. Used by both MRR and MRR change endpoints.',
})

export type MetricsTimeseriesMonthlyRecurringRevenueDatapoint = Schema.Schema.Type<
  typeof MetricsTimeseriesMonthlyRecurringRevenueDatapointSchema
>

export const MetricsTimeseriesMonthlyRecurringRevenueSchema = Schema.Struct({
  currency_code: CurrencyCodeSchema.annotate({
    description:
      'Supported three-letter ISO 4217 currency code for this metric. Returned in your primary balance currency, converted using the exchange rate at the time of each transaction. If your primary balance currency changes, amounts continue to be returned in the previous currency until the next payout period begins.',
  }),
  timeseries: Schema.Array(MetricsTimeseriesMonthlyRecurringRevenueDatapointSchema).annotate({
    description: 'Array of datapoints. Empty if `to` and `from` are the same.',
  }),
  starts_at: TimestampSchema.annotate({
    description: 'RFC 3339 datetime string for when this timeseries starts (inclusive).',
  }),
  ends_at: TimestampSchema.annotate({
    description: 'RFC 3339 datetime string for when this timeseries ends (exclusive).',
  }),
  interval: MetricsIntervalSchema.annotate({ description: 'Granularity for this timeseries.' }),
  updated_at: UpdatedAtSchema.annotate({
    description: 'RFC 3339 datetime string of the last successful data refresh for this metric.',
  }),
}).annotate({
  description: 'Monthly recurring revenue metrics timeseries with amount for each datapoint.',
})

export type MetricsTimeseriesMonthlyRecurringRevenue = Schema.Schema.Type<
  typeof MetricsTimeseriesMonthlyRecurringRevenueSchema
>

export const MetricsTimeseriesActiveSubscribersDatapointSchema = Schema.Struct({
  timestamp: TimestampSchema.annotate({
    description: 'RFC 3339 datetime string for this datapoint.',
  }),
  count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Number of active subscribers for this datapoint.',
    jsonSchemaExamples: [20],
  }),
}).annotate({ description: 'A single datapoint in an active subscribers metrics timeseries.' })

export type MetricsTimeseriesActiveSubscribersDatapoint = Schema.Schema.Type<
  typeof MetricsTimeseriesActiveSubscribersDatapointSchema
>

export const MetricsTimeseriesActiveSubscribersSchema = Schema.Struct({
  timeseries: Schema.Array(MetricsTimeseriesActiveSubscribersDatapointSchema).annotate({
    description: 'Array of datapoints. Empty if `to` and `from` are the same.',
  }),
  starts_at: TimestampSchema.annotate({
    description: 'RFC 3339 datetime string for when this timeseries starts (inclusive).',
  }),
  ends_at: TimestampSchema.annotate({
    description: 'RFC 3339 datetime string for when this timeseries ends (exclusive).',
  }),
  interval: MetricsIntervalSchema.annotate({ description: 'Granularity for this timeseries.' }),
  updated_at: UpdatedAtSchema.annotate({
    description: 'RFC 3339 datetime string of the last successful data refresh for this metric.',
  }),
}).annotate({ description: 'Active subscribers metrics timeseries with count for each datapoint.' })

export type MetricsTimeseriesActiveSubscribers = Schema.Schema.Type<
  typeof MetricsTimeseriesActiveSubscribersSchema
>

export const MetricsTimeseriesMonthlyRecurringRevenueChangeSchema = Schema.Struct({
  currency_code: CurrencyCodeSchema.annotate({
    description:
      'Supported three-letter ISO 4217 currency code for this metric. Returned in your primary balance currency, converted using the exchange rate at the time of each transaction. If your primary balance currency changes, amounts continue to be returned in the previous currency until the next payout period begins.',
  }),
  timeseries: Schema.Array(MetricsTimeseriesMonthlyRecurringRevenueDatapointSchema).annotate({
    description: 'Array of datapoints. Empty if `to` and `from` are the same.',
  }),
  starts_at: TimestampSchema.annotate({
    description: 'RFC 3339 datetime string for when this timeseries starts (inclusive).',
  }),
  ends_at: TimestampSchema.annotate({
    description: 'RFC 3339 datetime string for when this timeseries ends (exclusive).',
  }),
  interval: MetricsIntervalSchema.annotate({ description: 'Granularity for this timeseries.' }),
  updated_at: UpdatedAtSchema.annotate({
    description: 'RFC 3339 datetime string of the last successful data refresh for this metric.',
  }),
}).annotate({
  description:
    'Monthly recurring revenue change metrics timeseries with amount for each datapoint.',
})

export type MetricsTimeseriesMonthlyRecurringRevenueChange = Schema.Schema.Type<
  typeof MetricsTimeseriesMonthlyRecurringRevenueChangeSchema
>

export const MetricsTimeseriesRevenueDatapointSchema = Schema.Struct({
  timestamp: TimestampSchema.annotate({
    description: 'RFC 3339 datetime string for this datapoint.',
  }),
  amount: Schema.String.annotate({
    description: 'Amount for this datapoint in the lowest denomination for a currency.',
    jsonSchemaExamples: ['391308'],
  }),
  count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Number of transactions for this datapoint.',
    jsonSchemaExamples: [65],
  }),
}).annotate({ description: 'A single datapoint in a revenue metrics timeseries.' })

export type MetricsTimeseriesRevenueDatapoint = Schema.Schema.Type<
  typeof MetricsTimeseriesRevenueDatapointSchema
>

export const MetricsTimeseriesRevenueSchema = Schema.Struct({
  currency_code: CurrencyCodeSchema.annotate({
    description:
      'Supported three-letter ISO 4217 currency code for this metric. Returned in your primary balance currency, converted using the current exchange rate.',
  }),
  timeseries: Schema.Array(MetricsTimeseriesRevenueDatapointSchema).annotate({
    description: 'Array of datapoints. Empty if `to` and `from` are the same.',
  }),
  starts_at: TimestampSchema.annotate({
    description: 'RFC 3339 datetime string for when this timeseries starts (inclusive).',
  }),
  ends_at: TimestampSchema.annotate({
    description: 'RFC 3339 datetime string for when this timeseries ends (exclusive).',
  }),
  interval: MetricsIntervalSchema.annotate({ description: 'Granularity for this timeseries.' }),
  updated_at: UpdatedAtSchema.annotate({
    description: 'RFC 3339 datetime string of the last successful data refresh for this metric.',
  }),
}).annotate({
  description: 'Revenue metrics timeseries with amount and transaction count for each datapoint.',
})

export type MetricsTimeseriesRevenue = Schema.Schema.Type<typeof MetricsTimeseriesRevenueSchema>

export const MetricsTimeseriesRefundsDatapointSchema = Schema.Struct({
  timestamp: TimestampSchema.annotate({
    description: 'RFC 3339 datetime string for this datapoint.',
  }),
  amount: Schema.String.annotate({
    description: 'Amount for this datapoint in the lowest denomination for a currency.',
    jsonSchemaExamples: ['0'],
  }),
}).annotate({ description: 'A single datapoint in a refund metrics timeseries.' })

export type MetricsTimeseriesRefundsDatapoint = Schema.Schema.Type<
  typeof MetricsTimeseriesRefundsDatapointSchema
>

export const MetricsTimeseriesRefundsSchema = Schema.Struct({
  currency_code: CurrencyCodeSchema.annotate({
    description:
      'Supported three-letter ISO 4217 currency code for this metric. Returned in your primary balance currency, converted using the current exchange rate.',
  }),
  timeseries: Schema.Array(MetricsTimeseriesRefundsDatapointSchema).annotate({
    description: 'Array of datapoints. Empty if `to` and `from` are the same.',
  }),
  starts_at: TimestampSchema.annotate({
    description: 'RFC 3339 datetime string for when this timeseries starts (inclusive).',
  }),
  ends_at: TimestampSchema.annotate({
    description: 'RFC 3339 datetime string for when this timeseries ends (exclusive).',
  }),
  interval: MetricsIntervalSchema.annotate({ description: 'Granularity for this timeseries.' }),
  updated_at: UpdatedAtSchema.annotate({
    description: 'RFC 3339 datetime string of the last successful data refresh for this metric.',
  }),
}).annotate({ description: 'Refund metrics timeseries with amount for each datapoint.' })

export type MetricsTimeseriesRefunds = Schema.Schema.Type<typeof MetricsTimeseriesRefundsSchema>

export const MetricsTimeseriesChargebacksDatapointSchema = Schema.Struct({
  timestamp: TimestampSchema.annotate({
    description: 'RFC 3339 datetime string for this datapoint.',
  }),
  count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Number of chargebacks for this datapoint.',
    jsonSchemaExamples: [0],
  }),
}).annotate({ description: 'A single datapoint in a chargeback metrics timeseries.' })

export type MetricsTimeseriesChargebacksDatapoint = Schema.Schema.Type<
  typeof MetricsTimeseriesChargebacksDatapointSchema
>

export const MetricsTimeseriesChargebacksSchema = Schema.Struct({
  timeseries: Schema.Array(MetricsTimeseriesChargebacksDatapointSchema).annotate({
    description: 'Array of datapoints. Empty if `to` and `from` are the same.',
  }),
  starts_at: TimestampSchema.annotate({
    description: 'RFC 3339 datetime string for when this timeseries starts (inclusive).',
  }),
  ends_at: TimestampSchema.annotate({
    description: 'RFC 3339 datetime string for when this timeseries ends (exclusive).',
  }),
  interval: MetricsIntervalSchema.annotate({ description: 'Granularity for this timeseries.' }),
  updated_at: UpdatedAtSchema.annotate({
    description: 'RFC 3339 datetime string of the last successful data refresh for this metric.',
  }),
}).annotate({ description: 'Chargeback metrics timeseries with count for each datapoint.' })

export type MetricsTimeseriesChargebacks = Schema.Schema.Type<
  typeof MetricsTimeseriesChargebacksSchema
>

export const MetricsTimeseriesCheckoutConversionDatapointSchema = Schema.Struct({
  timestamp: TimestampSchema.annotate({
    description: 'RFC 3339 datetime string for this datapoint.',
  }),
  count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total number of checkouts in this period.',
    jsonSchemaExamples: [151],
  }),
  completed_count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Number of checkouts completed in this period.',
    jsonSchemaExamples: [5],
  }),
  rate: Schema.String.annotate({
    description:
      'Conversion rate for this period. Calculated by dividing `completed_count` by `count`.',
    jsonSchemaExamples: ['0.033113'],
  }),
}).annotate({ description: 'A single datapoint in a checkout conversion metrics timeseries.' })

export type MetricsTimeseriesCheckoutConversionDatapoint = Schema.Schema.Type<
  typeof MetricsTimeseriesCheckoutConversionDatapointSchema
>

export const MetricsTimeseriesCheckoutConversionSchema = Schema.Struct({
  timeseries: Schema.Array(MetricsTimeseriesCheckoutConversionDatapointSchema).annotate({
    description: 'Array of datapoints. Empty if `to` and `from` are the same.',
  }),
  starts_at: TimestampSchema.annotate({
    description: 'RFC 3339 datetime string for when this timeseries starts (inclusive).',
  }),
  ends_at: TimestampSchema.annotate({
    description: 'RFC 3339 datetime string for when this timeseries ends (exclusive).',
  }),
  interval: MetricsIntervalSchema.annotate({ description: 'Granularity for this timeseries.' }),
  updated_at: UpdatedAtSchema.annotate({
    description: 'RFC 3339 datetime string of the last successful data refresh for this metric.',
  }),
}).annotate({
  description:
    'Checkout conversion metrics timeseries with count, completed count, and rate for each datapoint.',
})

export type MetricsTimeseriesCheckoutConversion = Schema.Schema.Type<
  typeof MetricsTimeseriesCheckoutConversionSchema
>

export const NotificationSettingTrafficSourceSchema = Schema.Literals([
  'platform',
  'simulation',
  'all',
]).annotate({
  description:
    'Whether Paddle should deliver real platform events, simulation events or both to this notification destination.',
})

export type NotificationSettingTrafficSource = Schema.Schema.Type<
  typeof NotificationSettingTrafficSourceSchema
>

export const NotificationSettingIdSchema = Schema.String.check(
  Schema.isPattern(/^ntfset_[a-z\d]{26}$/),
).annotate({
  description: 'Unique Paddle ID for this notification setting, prefixed with `ntfset_`.',
  jsonSchemaExamples: ['ntfset_01gt21c5pdx9q1e4mh1xrsjjn6'],
})

export type NotificationSettingId = Schema.Schema.Type<typeof NotificationSettingIdSchema>

export const NotificationSettingTypeSchema = Schema.Literals(['email', 'url']).annotate({
  description: 'Where notifications should be sent for this destination.',
})

export type NotificationSettingType = Schema.Schema.Type<typeof NotificationSettingTypeSchema>

export const NotificationSettingSchema = Schema.Struct({
  id: NotificationSettingIdSchema.annotate({ readOnly: true }),
  description: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 500, {
      expected: 'a string of at most 500 characters',
    }),
  ).annotate({
    description:
      'Short description for this notification destination. Shown in the Paddle dashboard.',
  }),
  type: NotificationSettingTypeSchema.annotate({
    description: 'Where notifications should be sent for this destination.',
  }),
  destination: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 2048, {
      expected: 'a string of at most 2048 characters',
    }),
  ).annotate({ description: 'Webhook endpoint URL or email address.' }),
  active: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description: 'Whether Paddle should try to deliver events to this notification destination.',
  }),
  api_version: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
    description:
      "API version that returned objects for events should conform to. Must be a valid version of the Paddle API. Can't be a version older than your account default.",
  }),
  include_sensitive_fields: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'Whether potentially sensitive fields should be sent to this notification destination.',
  }),
  subscribed_events: Schema.Array(EventTypeSchema).annotate({
    description: 'Subscribed events for this notification destination.',
  }),
  endpoint_secret_key: Schema.String.check(
    Schema.isPattern(/^pdl_ntfset_[a-zA-Z0-9]{26}_[a-zA-Z0-9]{32}$/),
  ).annotate({
    description:
      'Webhook destination secret key, prefixed with `pdl_ntfset_`. Used for signature verification.',
    readOnly: true,
  }),
  traffic_source: NotificationSettingTrafficSourceSchema.annotate({
    description:
      'Whether Paddle should deliver real platform events, simulation events or both to this notification destination.',
  }),
}).annotate({ description: 'Represents a notification destination.' })

export type NotificationSetting = Schema.Schema.Type<typeof NotificationSettingSchema>

export const NotificationSettingCreateSchema = Schema.Struct({
  id: Schema.optionalKey(NotificationSettingIdSchema.annotate({ readOnly: true })),
  description: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ).annotate({
    description:
      'Short description for this notification destination. Shown in the Paddle Dashboard.',
  }),
  type: NotificationSettingTypeSchema.annotate({
    description: 'Where notifications should be sent for this destination.',
  }),
  destination: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 2048, {
      expected: 'a string of at most 2048 characters',
    }),
  ).annotate({ description: 'Webhook endpoint URL or email address.' }),
  active: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description: 'Whether Paddle should try to deliver events to this notification destination.',
    readOnly: true,
  }),
  api_version: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
      description:
        "API version that returned objects for events should conform to. Must be a valid version of the Paddle API. Can't be a version older than your account default. If omitted, defaults to your account default version.",
    }),
  ),
  include_sensitive_fields: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'Whether potentially sensitive fields should be sent to this notification destination. If omitted, defaults to `false`.',
  }),
  subscribed_events: Schema.Array(EventTypeNameSchema).annotate({
    description:
      'Subscribed events for this notification destination. When creating or updating a notification destination, pass an array of event type names only. Paddle returns the complete event type object.',
  }),
  endpoint_secret_key: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^pdl_ntfset_[a-zA-Z0-9]{26}_[a-zA-Z0-9]{32}$/)).annotate({
      description:
        'Webhook destination secret key, prefixed with `pdl_ntfset_`. Used for signature verification.',
      readOnly: true,
    }),
  ),
  traffic_source: NotificationSettingTrafficSourceSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed('platform')),
  ).annotate({
    description:
      'Whether Paddle should deliver real platform events, simulation events or both to this notification destination. If omitted, defaults to `platform`.',
  }),
}).annotate({
  description: 'Represents a notification destination when creating notification destinations.',
})

export type NotificationSettingCreate = Schema.Schema.Type<typeof NotificationSettingCreateSchema>

export const NotificationSettingUpdateSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 256, {
        expected: 'a string of at most 256 characters',
      }),
    ).annotate({
      description:
        'Short description for this notification destination. Shown in the Paddle Dashboard.',
    }),
  ),
  destination: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2048, {
        expected: 'a string of at most 2048 characters',
      }),
    ).annotate({ description: 'Webhook endpoint URL or email address.' }),
  ),
  active: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description: 'Whether Paddle should try to deliver events to this notification destination.',
  }),
  api_version: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
      description:
        "API version that returned objects for events should conform to. Must be a valid version of the Paddle API. Can't be a version older than your account default. Defaults to your account default if omitted.",
    }),
  ),
  include_sensitive_fields: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'Whether potentially sensitive fields should be sent to this notification destination.',
  }),
  subscribed_events: Schema.optionalKey(
    Schema.Array(EventTypeNameSchema).annotate({
      description:
        'Subscribed events for this notification destination. When creating or updating a notification destination, pass an array of event type names only. Paddle returns the complete event type object.',
    }),
  ),
  traffic_source: Schema.optionalKey(
    NotificationSettingTrafficSourceSchema.annotate({
      description:
        'Whether Paddle should deliver real platform events, simulation events or both to this notification destination.',
    }),
  ),
}).annotate({
  description: 'Represents a notification destination when updating notification destinations.',
})

export type NotificationSettingUpdate = Schema.Schema.Type<typeof NotificationSettingUpdateSchema>

export const NotificationStatusQueryEnumSchema = Schema.Literals([
  'delivered',
  'failed',
  'needs_retry',
  'not_attempted',
])

export type NotificationStatusQueryEnum = Schema.Schema.Type<
  typeof NotificationStatusQueryEnumSchema
>

export const NotificationIdSchema = Schema.String.check(
  Schema.isPattern(/^ntf_[a-z\d]{26}$/),
).annotate({
  description: 'Unique Paddle ID for this notification, prefixed with `ntf_`.',
  jsonSchemaExamples: ['ntf_01ghbkd0frb9k95cnhwd1bxpvk'],
  readOnly: true,
})

export type NotificationId = Schema.Schema.Type<typeof NotificationIdSchema>

export const NotificationStatusSchema = Schema.Literals([
  'not_attempted',
  'needs_retry',
  'delivered',
  'failed',
]).annotate({ description: 'Status of this notification.', readOnly: true })

export type NotificationStatus = Schema.Schema.Type<typeof NotificationStatusSchema>

export const NotificationPayloadSchema = Schema.Struct({
  event_id: EventIdSchema.annotate({ readOnly: true }),
  event_type: EventTypeNameSchema.annotate({ readOnly: true }),
  occurred_at: TimestampSchema.annotate({
    description: 'RFC 3339 datetime string of when this event occurred.',
    readOnly: true,
  }),
  data: EventDataSchema.annotate({ description: 'New or changed entity.', readOnly: true }),
  notification_id: Schema.optionalKey(NotificationIdSchema),
}).annotate({ description: 'Notification payload. Includes the new or changed event.' })

export type NotificationPayload = Schema.Schema.Type<typeof NotificationPayloadSchema>

export const NotificationOriginSchema = Schema.Literals(['event', 'replay']).annotate({
  description: 'Describes how this notification was created.',
  readOnly: true,
})

export type NotificationOrigin = Schema.Schema.Type<typeof NotificationOriginSchema>

export const NotificationSchema = Schema.Struct({
  id: NotificationIdSchema.annotate({ readOnly: true }),
  type: EventTypeNameSchema.annotate({ readOnly: true }),
  status: NotificationStatusSchema.annotate({ readOnly: true }),
  payload: NotificationPayloadSchema.annotate({
    description: 'Notification payload. Includes the new or changed event.',
    readOnly: true,
  }),
  occurred_at: TimestampSchema.annotate({
    description: 'RFC 3339 datetime string of when this notification occurred.',
    readOnly: true,
  }),
  delivered_at: Schema.Union([TimestampSchema, Schema.Null]).annotate({
    description:
      'RFC 3339 datetime string of when this notification was delivered. `null` if not yet delivered successfully.',
    readOnly: true,
  }),
  replayed_at: Schema.Union([TimestampSchema, Schema.Null]).annotate({
    description:
      'RFC 3339 datetime string of when this notification was replayed. `null` if not replayed.',
    readOnly: true,
  }),
  origin: NotificationOriginSchema.annotate({ readOnly: true }),
  last_attempt_at: Schema.Union([TimestampSchema, Schema.Null]).annotate({
    description: 'RFC 3339 datetime string of when this notification was last attempted.',
    readOnly: true,
  }),
  retry_at: Schema.Union([TimestampSchema, Schema.Null]).annotate({
    description: 'RFC 3339 datetime string of when this notification is scheduled to be retried.',
    readOnly: true,
  }),
  times_attempted: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'How many times delivery of this notification has been attempted. Automatically incremented by Paddle after an attempt.',
    readOnly: true,
  }),
  notification_setting_id: NotificationSettingIdSchema.annotate({ readOnly: true }),
}).annotate({ description: 'Represents a notification entity.' })

export type Notification = Schema.Schema.Type<typeof NotificationSchema>

export const NotificationLogIdSchema = Schema.String.check(
  Schema.isPattern(/^ntflog_[a-z\d]{26}$/),
).annotate({
  description: 'Unique Paddle ID for this notification log, prefixed with `ntflog_`.',
  jsonSchemaExamples: ['ntflog_01gyfq570sy1nsv2123sbs68kv'],
  readOnly: true,
})

export type NotificationLogId = Schema.Schema.Type<typeof NotificationLogIdSchema>

export const NotificationLogSchema = Schema.Struct({
  id: NotificationLogIdSchema.annotate({ readOnly: true }),
  response_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP code sent by the responding server.',
    jsonSchemaExamples: [200],
    readOnly: true,
  }),
  response_content_type: Schema.Union([Schema.String, Schema.Null]).annotate({
    description: 'Content-Type sent by the responding server.',
    jsonSchemaExamples: ['text/plain; charset=UTF-8'],
    readOnly: true,
  }),
  response_body: Schema.String.annotate({
    description:
      'Response body sent by the responding server. Typically empty for success responses.',
    readOnly: true,
  }),
  attempted_at: TimestampSchema.annotate({
    description:
      'RFC 3339 datetime string of when Paddle attempted to deliver the related notification.',
    readOnly: true,
  }),
}).annotate({ description: 'Represents a notification log entity.' })

export type NotificationLog = Schema.Schema.Type<typeof NotificationLogSchema>

export const NotificationReplaySchema = Schema.Struct({
  notification_id: NotificationIdSchema,
}).annotate({ description: 'Represents a notification replay entity.' })

export type NotificationReplay = Schema.Schema.Type<typeof NotificationReplaySchema>

export const PaypalSchema = Schema.Struct({
  email: Schema.String.annotate({
    description: 'Email address associated with the PayPal account.',
    jsonSchemaExamples: ['john.doe@example.com'],
  }),
  reference: Schema.String.annotate({ description: 'PayPal payment method identifier.' }),
}).annotate({ description: 'PayPal metadata' })

export type Paypal = Schema.Schema.Type<typeof PaypalSchema>

export const CustomerPaymentMethodSchema = Schema.Struct({
  id: PaymentMethodIdSchema.annotate({ readOnly: true }),
  customer_id: CustomerIdSchema.annotate({
    description:
      'Paddle ID of the customer that this payment method is saved for, prefixed with `ctm_`.',
    readOnly: true,
  }),
  address_id: AddressIdSchema.annotate({
    description: 'Paddle ID of the address for this payment method, prefixed with `add_`.',
    readOnly: true,
  }),
  type: CustomerPaymentMethodTypeSchema.annotate({
    description: 'Type of payment method saved.',
    readOnly: true,
  }),
  card: Schema.Union([CardSchema, Schema.Null]).annotate({
    description:
      'Information about the credit or debit card saved. `null` unless `type` is `card`.',
    readOnly: true,
  }),
  paypal: Schema.Union([PaypalSchema, Schema.Null]).annotate({
    description:
      'Information about the PayPal payment method saved. `null` unless `type` is `paypal`.',
    readOnly: true,
  }),
  underlying_details: Schema.optionalKey(
    Schema.Union([UnderlyingDetailsSchema, Schema.Null]).annotate({ readOnly: true }),
  ),
  south_korea_local_card: Schema.Union([SouthKoreaLocalCardSchema, Schema.Null]).annotate({
    description:
      'Information about the Korean payment method used to pay. `null` unless `type` is `south_korea_local_card`.',
    readOnly: true,
  }),
  origin: CustomerPaymentMethodOriginSchema.annotate({
    description: 'Describes how this payment method was saved.',
    readOnly: true,
  }),
  saved_at: SavedAtSchema.annotate({ readOnly: true }),
  updated_at: UpdatedAtSchema.annotate({ readOnly: true }),
}).annotate({ description: 'Represents a customer payment method entity.' })

export type CustomerPaymentMethod = Schema.Schema.Type<typeof CustomerPaymentMethodSchema>

export const PriceCreateSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(PriceIdSchema),
    description: Schema.String.check(
      Schema.isPattern(/.*\S.*/),
      Schema.makeFilter((input) => [...input].length >= 2, {
        expected: 'a string of at least 2 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ).annotate({
      description:
        'Internal description for this price, not shown to customers. Typically notes for your team.',
    }),
    type: CatalogTypeSchema.pipe(Schema.withDecodingDefault(Effect.succeed('standard'))).annotate({
      description:
        'Type of item. Standard items are considered part of your catalog and are shown in the Paddle dashboard. If omitted, defaults to `standard`.',
    }),
    name: Schema.optionalKey(Schema.Union([PriceNameSchema, Schema.Null])),
    product_id: ProductIdSchema.annotate({
      description: 'Paddle ID for the product that this price is for, prefixed with `pro_`.',
    }),
    billing_cycle: Schema.optionalKey(
      Schema.Union([DurationSchema, Schema.Null]).annotate({
        description:
          'How often this price should be charged. `null` if price is non-recurring (one-time). If omitted, defaults to `null`.',
      }),
    ),
    trial_period: Schema.optionalKey(
      Schema.Union([PriceTrialDurationCreateSchema, Schema.Null]).annotate({
        description:
          'Trial period for the product related to this price. The billing cycle begins once the trial period is over.\n`null` for no trial period. Requires `billing_cycle`. If omitted, defaults to `null`.',
      }),
    ),
    tax_mode: TaxModeSchema.pipe(
      Schema.withDecodingDefault(Effect.succeed('account_setting')),
    ).annotate({
      description:
        'How tax is calculated for this price. If omitted, defaults to `account_setting`.',
    }),
    unit_price: MoneySchema.annotate({
      description:
        'Base price. This price applies to all customers, except for customers located in countries where you have `unit_price_overrides`.',
    }),
    unit_price_overrides: Schema.optionalKey(
      Schema.Array(UnitPriceOverrideSchema)
        .check(Schema.isMaxLength(250))
        .annotate({
          description:
            'List of unit price overrides. Use to override the base price with a custom price and currency for a country or group of countries.',
        }),
    ),
    quantity: Schema.optionalKey(
      PriceQuantitySchema.annotate({
        description:
          'Limits on how many times the related product can be purchased at this price. Useful for discount campaigns. If omitted, defaults to 1-100.',
      }),
    ),
    custom_data: Schema.optionalKey(
      Schema.Union([CustomDataSchema, Schema.Null]).annotate({
        description: 'Your own structured key-value data.',
      }),
    ),
    import_meta: Schema.optionalKey(
      Schema.Union([ImportMetaSchema, Schema.Null]).annotate({
        description: 'Import information for this entity. `null` if this entity is not imported.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'description',
          'type',
          'name',
          'product_id',
          'billing_cycle',
          'trial_period',
          'tax_mode',
          'unit_price',
          'unit_price_overrides',
          'quantity',
          'custom_data',
          'import_meta',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Represents a price entity when creating prices.' })

export type PriceCreate = Schema.Schema.Type<typeof PriceCreateSchema>

export const ProductCreateSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(ProductIdSchema),
    name: Schema.String.check(
      Schema.isPattern(/.*\S.*/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ).annotate({ description: 'Name of this product.' }),
    description: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: 'Short description for this product.',
      }),
    ),
    type: CatalogTypeSchema.pipe(Schema.withDecodingDefault(Effect.succeed('standard'))).annotate({
      description:
        'Type of item. Standard items are considered part of your catalog and are shown in the Paddle dashboard. If omitted, defaults to `standard`.',
    }),
    tax_category: TaxCategorySchema,
    image_url: Schema.optionalKey(
      Schema.Union([ImageUrlSchema, Schema.Null, EmptyStringSchema]).annotate({
        description:
          'Image for this product. Included in the checkout and on some customer documents.',
      }),
    ),
    custom_data: Schema.optionalKey(
      Schema.Union([CustomDataSchema, Schema.Null]).annotate({
        description: 'Your own structured key-value data.',
      }),
    ),
    import_meta: Schema.optionalKey(
      Schema.Union([ImportMetaSchema, Schema.Null]).annotate({
        description: 'Import information for this entity. `null` if this entity is not imported.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'name',
          'description',
          'type',
          'tax_category',
          'image_url',
          'custom_data',
          'import_meta',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Represents a product entity when creating products.' })

export type ProductCreate = Schema.Schema.Type<typeof ProductCreateSchema>

export const PriceListIncludeEnumSchema = Schema.Literal('product')

export type PriceListIncludeEnum = Schema.Schema.Type<typeof PriceListIncludeEnumSchema>

export const CatalogTypeQueryEnumSchema = Schema.Literals(['custom', 'standard']).annotate({
  description:
    'Type of item. Standard items are considered part of your catalog and are shown in the Paddle dashboard.',
})

export type CatalogTypeQueryEnum = Schema.Schema.Type<typeof CatalogTypeQueryEnumSchema>

export const PriceIncludesSchema = Schema.Struct({
  id: PriceIdSchema.annotate({ readOnly: true }),
  product_id: ProductIdSchema.annotate({
    description: 'Paddle ID for the product that this price is for, prefixed with `pro_`.',
  }),
  description: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 2, {
      expected: 'a string of at least 2 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 500, {
      expected: 'a string of at most 500 characters',
    }),
  ).annotate({
    description:
      'Internal description for this price, not shown to customers. Typically notes for your team.',
  }),
  type: CatalogTypeSchema.pipe(Schema.withDecodingDefault(Effect.succeed('standard'))),
  name: Schema.Union([PriceNameSchema, Schema.Null]),
  billing_cycle: Schema.Union([DurationSchema, Schema.Null]).annotate({
    description:
      'How often this price should be charged. `null` if price is non-recurring (one-time).',
  }),
  trial_period: Schema.Union([PriceTrialDurationSchema, Schema.Null]).annotate({
    description:
      'Trial period for the product related to this price. The billing cycle begins once the trial period is over. `null` for no trial period. Requires `billing_cycle`.',
  }),
  tax_mode: TaxModeSchema.pipe(Schema.withDecodingDefault(Effect.succeed('account_setting'))),
  unit_price: MoneySchema.annotate({
    description:
      'Base price. This price applies to all customers, except for customers located in countries where you have `unit_price_overrides`.',
  }),
  unit_price_overrides: Schema.Array(UnitPriceOverrideSchema)
    .check(Schema.isMaxLength(250))
    .annotate({
      description:
        'List of unit price overrides. Use to override the base price with a custom price and currency for a country or group of countries.',
    }),
  quantity: PriceQuantitySchema.annotate({
    description:
      'Limits on how many times the related product can be purchased at this price. Useful for discount campaigns.',
  }),
  status: StatusSchema.pipe(Schema.withDecodingDefault(Effect.succeed('active'))),
  custom_data: Schema.Union([CustomDataSchema, Schema.Null]).annotate({
    description: 'Your own structured key-value data.',
  }),
  import_meta: Schema.Union([ImportMetaSchema, Schema.Null]).annotate({
    description: 'Import information for this entity. `null` if this entity is not imported.',
  }),
  created_at: CreatedAtSchema.annotate({ readOnly: true }),
  updated_at: UpdatedAtSchema.annotate({ readOnly: true }),
  product: Schema.optionalKey(
    ProductSchema.annotate({
      description:
        'Related product for this price. Returned when the `include` parameter is used with the `product` value.',
    }),
  ),
}).annotate({ description: 'Represents a price entity with included entities.' })

export type PriceIncludes = Schema.Schema.Type<typeof PriceIncludesSchema>

export const PriceIncludeEnumSchema = Schema.Literal('product')

export type PriceIncludeEnum = Schema.Schema.Type<typeof PriceIncludeEnumSchema>

export const PriceWithProductCollectionIncludesSchema = Schema.Struct({
  id: PriceIdSchema.annotate({ readOnly: true }),
  product_id: ProductIdSchema.annotate({
    description: 'Paddle ID for the product that this price is for, prefixed with `pro_`.',
  }),
  description: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 2, {
      expected: 'a string of at least 2 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 500, {
      expected: 'a string of at most 500 characters',
    }),
  ).annotate({
    description:
      'Internal description for this price, not shown to customers. Typically notes for your team.',
  }),
  type: CatalogTypeSchema.pipe(Schema.withDecodingDefault(Effect.succeed('standard'))),
  name: Schema.Union([PriceNameSchema, Schema.Null]),
  billing_cycle: Schema.Union([DurationSchema, Schema.Null]).annotate({
    description:
      'How often this price should be charged. `null` if price is non-recurring (one-time).',
  }),
  trial_period: Schema.Union([PriceTrialDurationSchema, Schema.Null]).annotate({
    description:
      'Trial period for the product related to this price. The billing cycle begins once the trial period is over. `null` for no trial period. Requires `billing_cycle`.',
  }),
  tax_mode: TaxModeSchema.pipe(Schema.withDecodingDefault(Effect.succeed('account_setting'))),
  unit_price: MoneySchema.annotate({
    description:
      'Base price. This price applies to all customers, except for customers located in countries where you have `unit_price_overrides`.',
  }),
  unit_price_overrides: Schema.Array(UnitPriceOverrideSchema)
    .check(Schema.isMaxLength(250))
    .annotate({
      description:
        'List of unit price overrides. Use to override the base price with a custom price and currency for a country or group of countries.',
    }),
  quantity: PriceQuantitySchema.annotate({
    description:
      'Limits on how many times the related product can be purchased at this price. Useful for discount campaigns.',
  }),
  status: StatusSchema.pipe(Schema.withDecodingDefault(Effect.succeed('active'))),
  custom_data: Schema.Union([CustomDataSchema, Schema.Null]).annotate({
    description: 'Your own structured key-value data.',
  }),
  import_meta: Schema.Union([ImportMetaSchema, Schema.Null]).annotate({
    description: 'Import information for this entity. `null` if this entity is not imported.',
  }),
  created_at: CreatedAtSchema.annotate({ readOnly: true }),
  updated_at: UpdatedAtSchema.annotate({ readOnly: true }),
  product: Schema.optionalKey(
    ProductSchema.annotate({
      description:
        'Related product for this price. Returned when the `include` parameter is used with the `product` value.',
    }),
  ),
}).annotate({
  description: 'Represents a price entity with included entities, including product collections.',
})

export type PriceWithProductCollectionIncludes = Schema.Schema.Type<
  typeof PriceWithProductCollectionIncludesSchema
>

export const PriceTrialDurationUpdateSchema = Schema.Struct({
  interval: Schema.optionalKey(DurationIntervalSchema.annotate({ description: 'Unit of time.' })),
  frequency: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
      description: 'Amount of time.',
    }),
  ),
  requires_payment_method: PriceRequiresPaymentMethodSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed(true)),
  ),
  unit_price: Schema.optionalKey(
    Schema.Union([MoneyOptionalCurrencySchema, Schema.Null]).annotate({
      description:
        'Trial price. Customers are billed this amount for the duration of the trial period. Applies to all customers except those in countries with `unit_price_overrides`. If `null`, customers are not charged during the trial.',
    }),
  ),
  unit_price_overrides: Schema.optionalKey(
    Schema.Array(PriceTrialUnitPriceOverrideSchema)
      .check(Schema.isMaxLength(250))
      .annotate({
        description:
          'List of unit price overrides for trial pricing. Use to override base trial price with a custom trial price and currency for a country or group of countries.',
      }),
  ),
})

export type PriceTrialDurationUpdate = Schema.Schema.Type<typeof PriceTrialDurationUpdateSchema>

export const PriceUpdateSchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(/.*\S.*/),
        Schema.makeFilter((input) => [...input].length >= 2, {
          expected: 'a string of at least 2 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 500, {
          expected: 'a string of at most 500 characters',
        }),
      ).annotate({
        description:
          'Internal description for this price, not shown to customers. Typically notes for your team.',
      }),
    ),
    type: CatalogTypeSchema.pipe(Schema.withDecodingDefault(Effect.succeed('standard'))),
    name: Schema.optionalKey(Schema.Union([PriceNameSchema, Schema.Null])),
    billing_cycle: Schema.optionalKey(
      Schema.Union([DurationSchema, Schema.Null]).annotate({
        description:
          'How often this price should be charged. `null` if price is non-recurring (one-time).',
      }),
    ),
    trial_period: Schema.optionalKey(
      Schema.Union([PriceTrialDurationUpdateSchema, Schema.Null]).annotate({
        description:
          'Trial period for the product related to this price. The billing cycle begins once the trial period is over. `null` for no trial period. Requires `billing_cycle`.',
      }),
    ),
    tax_mode: TaxModeSchema.pipe(Schema.withDecodingDefault(Effect.succeed('account_setting'))),
    unit_price: Schema.optionalKey(
      MoneySchema.annotate({
        description:
          'Base price. This price applies to all customers, except for customers located in countries where you have `unit_price_overrides`.',
      }),
    ),
    unit_price_overrides: Schema.optionalKey(
      Schema.Array(UnitPriceOverrideSchema)
        .check(Schema.isMaxLength(250))
        .annotate({
          description:
            'List of unit price overrides. Use to override the base price with a custom price and currency for a country or group of countries.',
        }),
    ),
    quantity: Schema.optionalKey(
      PriceQuantitySchema.annotate({
        description:
          'Limits on how many times the related product can be purchased at this price. Useful for discount campaigns.',
      }),
    ),
    status: Schema.optionalKey(StatusSchema),
    custom_data: Schema.optionalKey(
      Schema.Union([CustomDataSchema, Schema.Null]).annotate({
        description: 'Your own structured key-value data.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'description',
          'type',
          'name',
          'billing_cycle',
          'trial_period',
          'tax_mode',
          'unit_price',
          'unit_price_overrides',
          'quantity',
          'status',
          'custom_data',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Represents a price entity when updating prices.' })

export type PriceUpdate = Schema.Schema.Type<typeof PriceUpdateSchema>

export const TransactionPricingPreviewLineItemDiscountSchema = Schema.Struct({
  discount: DiscountSchema.annotate({
    description: 'Related discount entity for this preview line item.',
  }),
  total: Schema.String.annotate({
    description: 'Total amount discounted as a result of this discount.',
    jsonSchemaExamples: ['0'],
  }),
  formatted_total: Schema.String.annotate({
    description:
      "Total amount discounted as a result of this discount in the format of a given currency. '",
    jsonSchemaExamples: ['$0'],
  }),
}).annotate({
  description:
    'Array of discounts applied to this preview line item. Empty if no discounts applied.',
})

export type TransactionPricingPreviewLineItemDiscount = Schema.Schema.Type<
  typeof TransactionPricingPreviewLineItemDiscountSchema
>

export const TransactionPricingPreviewLineItemSchema = Schema.Struct({
  price: PriceSchema.annotate({ description: 'Related price entity for this preview line item.' }),
  quantity: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Quantity of this preview line item.',
  }),
  tax_rate: Schema.String.annotate({
    description: 'Rate used to calculate tax for this preview line item.',
    jsonSchemaExamples: ['0.2'],
  }),
  unit_totals: TotalsSchema.annotate({
    description:
      'Breakdown of the charge for one unit in the lowest denomination of a currency (e.g. cents for USD).',
  }),
  formatted_unit_totals: TotalsSchema.annotate({
    description: 'Breakdown of the charge for one unit in the format of a given currency.',
  }),
  totals: TotalsSchema,
  formatted_totals: TotalsSchema.annotate({
    description: 'The financial breakdown of a charge in the format of a given currency.',
  }),
  product: ProductSchema.annotate({
    description: 'Related product entity for this preview line item price.',
  }),
  discounts: Schema.Array(TransactionPricingPreviewLineItemDiscountSchema),
}).annotate({
  description:
    'Information about line items for this preview. Includes totals calculated by Paddle. Considered the source of truth for line item totals.',
})

export type TransactionPricingPreviewLineItem = Schema.Schema.Type<
  typeof TransactionPricingPreviewLineItemSchema
>

export const TransactionPricingPreviewDetailsSchema = Schema.Struct({
  line_items: Schema.Array(TransactionPricingPreviewLineItemSchema),
}).annotate({
  description:
    'Calculated totals for a price preview, including discounts, tax, and currency conversion.',
  readOnly: true,
})

export type TransactionPricingPreviewDetails = Schema.Schema.Type<
  typeof TransactionPricingPreviewDetailsSchema
>

export const PaymentMethodTypeSchema = Schema.Literals([
  'alipay',
  'apple_pay',
  'bancontact',
  'blik',
  'card',
  'google_pay',
  'ideal',
  'kakao_pay',
  'korea_local',
  'naver_pay',
  'payco',
  'samsung_pay',
  'south_korea_local_card',
  'mb_way',
  'paypal',
  'pix',
  'upi',
  'wechat_pay',
]).annotate({ description: 'Type of payment method available for use in the checkout.' })

export type PaymentMethodType = Schema.Schema.Type<typeof PaymentMethodTypeSchema>

export const TransactionPricingPreviewResponseSchema = Schema.Struct({
  customer_id: Schema.Union([CustomerIdSchema, Schema.Null]).annotate({
    description: 'Paddle ID of the customer that this preview is for, prefixed with `ctm_`.',
  }),
  address_id: Schema.Union([AddressIdSchema, Schema.Null]).annotate({
    description:
      'Paddle ID of the address that this preview is for, prefixed with `add_`. Send one of `address_id`, `customer_ip_address`, or the `address` object when previewing.',
  }),
  business_id: Schema.Union([BusinessIdSchema, Schema.Null]).annotate({
    description: 'Paddle ID of the business that this preview is for, prefixed with `biz_`.',
  }),
  currency_code: Schema.Union([CurrencyCodeSchema, Schema.Null]).annotate({
    description: 'Supported three-letter ISO 4217 currency code.',
  }),
  discount_id: Schema.Union([DiscountIdSchema, Schema.Null]).annotate({
    description: 'Paddle ID of the discount applied to this preview, prefixed with `dsc_`.',
  }),
  address: Schema.Union([AddressPreviewSchema, Schema.Null]).annotate({
    description:
      'Address for this preview. Send one of `address_id`, `customer_ip_address`, or the `address` object when previewing.',
  }),
  customer_ip_address: Schema.Union([Schema.String, Schema.Null]).annotate({
    description:
      'IP address for this transaction preview. Send one of `address_id`, `customer_ip_address`, or the `address` object when previewing.',
  }),
  details: TransactionPricingPreviewDetailsSchema.annotate({ readOnly: true }),
  available_payment_methods: Schema.Array(PaymentMethodTypeSchema).annotate({ readOnly: true }),
})

export type TransactionPricingPreviewResponse = Schema.Schema.Type<
  typeof TransactionPricingPreviewResponseSchema
>

export const AddressPreviewCreateSchema = Schema.Struct({
  postal_code: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.Null]).annotate({
      description:
        'ZIP or postal code of this address. Include for more accurate tax calculations.',
      jsonSchemaExamples: ['11105-1803'],
    }),
  ),
  country_code: CountryCodeSchema.annotate({
    description: 'Supported two-letter ISO 3166-1 alpha-2 country code for this address.',
  }),
}).annotate({ description: 'Represents an address entity when previewing addresses.' })

export type AddressPreviewCreate = Schema.Schema.Type<typeof AddressPreviewCreateSchema>

export const TransactionPricingPreviewItemSchema = Schema.Struct({
  price_id: Schema.optionalKey(
    PriceIdSchema.annotate({
      description: 'Paddle ID for the price to add to this transaction, prefixed with `pri_`.',
    }),
  ),
  quantity: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
    description: 'Quantity of the item to preview.',
  }),
}).annotate({ writeOnly: true })

export type TransactionPricingPreviewItem = Schema.Schema.Type<
  typeof TransactionPricingPreviewItemSchema
>

export const TransactionPricingPreviewRequestSchema = Schema.Struct({
  customer_id: Schema.optionalKey(
    Schema.Union([CustomerIdSchema, Schema.Null]).annotate({
      description: 'Paddle ID of the customer that this preview is for, prefixed with `ctm_`.',
    }),
  ),
  address_id: Schema.optionalKey(
    Schema.Union([AddressIdSchema, Schema.Null]).annotate({
      description:
        'Paddle ID of the address that this preview is for, prefixed with `add_`. Send one of `address_id`, `customer_ip_address`, or the `address` object when previewing.',
    }),
  ),
  business_id: Schema.optionalKey(
    Schema.Union([BusinessIdSchema, Schema.Null]).annotate({
      description: 'Paddle ID of the business that this preview is for, prefixed with `biz_`.',
    }),
  ),
  currency_code: Schema.optionalKey(
    Schema.Union([CurrencyCodeSchema, Schema.Null]).annotate({
      description: 'Supported three-letter ISO 4217 currency code.',
    }),
  ),
  discount_id: Schema.optionalKey(
    Schema.Union([DiscountIdSchema, Schema.Null]).annotate({
      description: 'Paddle ID of the discount applied to this preview, prefixed with `dsc_`.',
    }),
  ),
  address: Schema.optionalKey(
    Schema.Union([AddressPreviewCreateSchema, Schema.Null]).annotate({
      description:
        'Address for this preview. Send one of `address_id`, `customer_ip_address`, or the `address` object when previewing.',
    }),
  ),
  customer_ip_address: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.Null]).annotate({
      description:
        'IP address for this transaction preview. Send one of `address_id`, `customer_ip_address`, or the `address` object when previewing.',
    }),
  ),
  items: Schema.Array(TransactionPricingPreviewItemSchema)
    .check(Schema.isMinLength(1), Schema.isMaxLength(100))
    .annotate({ description: 'List of items to preview price calculations for.', writeOnly: true }),
})

export type TransactionPricingPreviewRequest = Schema.Schema.Type<
  typeof TransactionPricingPreviewRequestSchema
>

export const ProductIncludeEnumSchema = Schema.Literal('prices')

export type ProductIncludeEnum = Schema.Schema.Type<typeof ProductIncludeEnumSchema>

export const TaxCategoryQueryEnumSchema = Schema.Literals([
  'digital-goods',
  'ebooks',
  'implementation-services',
  'professional-services',
  'saas',
  'software-programming-services',
  'standard',
  'training-services',
  'website-hosting',
])

export type TaxCategoryQueryEnum = Schema.Schema.Type<typeof TaxCategoryQueryEnumSchema>

export const ProductIncludesSchema = Schema.Struct({
  id: ProductIdSchema.annotate({ readOnly: true }),
  name: ProductNameSchema,
  description: Schema.Union([Schema.String, Schema.Null]).annotate({
    description: 'Short description for this product.',
  }),
  type: CatalogTypeSchema.pipe(Schema.withDecodingDefault(Effect.succeed('standard'))),
  tax_category: TaxCategorySchema,
  image_url: Schema.Union([ImageUrlSchema, Schema.Null, EmptyStringSchema]).annotate({
    description: 'Image for this product. Included in the checkout and on some customer documents.',
  }),
  custom_data: Schema.Union([CustomDataSchema, Schema.Null]).annotate({
    description: 'Your own structured key-value data.',
  }),
  status: StatusSchema.pipe(Schema.withDecodingDefault(Effect.succeed('active'))),
  import_meta: Schema.Union([ImportMetaSchema, Schema.Null]).annotate({
    description: 'Import information for this entity. `null` if this entity is not imported.',
  }),
  created_at: CreatedAtSchema.annotate({ readOnly: true }),
  updated_at: UpdatedAtSchema.annotate({ readOnly: true }),
  prices: Schema.optionalKey(
    Schema.Array(PriceSchema).annotate({
      description:
        'Prices for this product. Returned when the `include` parameter is used with the `prices` value.',
    }),
  ),
}).annotate({ description: 'Represents a product entity with included entities.' })

export type ProductIncludes = Schema.Schema.Type<typeof ProductIncludesSchema>

export const ProductUpdateSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(/.*\S.*/),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 200, {
          expected: 'a string of at most 200 characters',
        }),
      ).annotate({ description: 'Name of this product.' }),
    ),
    description: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: 'Short description for this product.',
      }),
    ),
    type: CatalogTypeSchema.pipe(Schema.withDecodingDefault(Effect.succeed('standard'))),
    tax_category: Schema.optionalKey(TaxCategorySchema),
    image_url: Schema.optionalKey(
      Schema.Union([ImageUrlSchema, Schema.Null, EmptyStringSchema]).annotate({
        description:
          'Image for this product. Included in the checkout and on some customer documents.',
      }),
    ),
    custom_data: Schema.optionalKey(
      Schema.Union([CustomDataSchema, Schema.Null]).annotate({
        description: 'Your own structured key-value data.',
      }),
    ),
    status: Schema.optionalKey(StatusSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'name',
          'description',
          'type',
          'tax_category',
          'image_url',
          'custom_data',
          'status',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Represents a product entity when updating products.' })

export type ProductUpdate = Schema.Schema.Type<typeof ProductUpdateSchema>

export const ReportStatusQueryEnumSchema = Schema.Literals([
  'pending',
  'ready',
  'failed',
  'expired',
])

export type ReportStatusQueryEnum = Schema.Schema.Type<typeof ReportStatusQueryEnumSchema>

export const ReportTypeAdjustmentsSchema = Schema.Literals([
  'adjustments',
  'adjustment_line_items',
]).annotate({ description: 'Type of report.', jsonSchemaExamples: ['adjustments'] })

export type ReportTypeAdjustments = Schema.Schema.Type<typeof ReportTypeAdjustmentsSchema>

export const ReportFilterAdjustmentsNameSchema = Schema.Literals([
  'action',
  'currency_code',
  'status',
  'updated_at',
])

export type ReportFilterAdjustmentsName = Schema.Schema.Type<
  typeof ReportFilterAdjustmentsNameSchema
>

export const OperatorSchema = Schema.Literals(['lt', 'gte']).annotate({
  description: 'Operator to use when filtering.',
  jsonSchemaExamples: ['lt'],
})

export type Operator = Schema.Schema.Type<typeof OperatorSchema>

export const ReportFilterAdjustmentsSchema = Schema.Struct({
  name: ReportFilterAdjustmentsNameSchema.annotate({ description: 'Field name to filter by.' }),
  operator: Schema.Union([OperatorSchema, Schema.Null]).annotate({
    description:
      'Operator to use when filtering. Valid when filtering by `updated_at`, `null` otherwise.',
  }),
  value: Schema.Union([
    Schema.Array(AdjustmentStatusSchema),
    Schema.Array(AdjustmentActionSchema),
    TimestampSchema,
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    Schema.Array(Schema.String),
    Schema.String,
  ]).annotate({
    description:
      'Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.',
  }),
}).annotate({
  description:
    'Filter criteria for this report. If no `gte` filter for `updated_at` is passed when creating, reports are filtered to include data updated in the last month. This means `updated_at` is greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month.',
})

export type ReportFilterAdjustments = Schema.Schema.Type<typeof ReportFilterAdjustmentsSchema>

export const ReportAdjustmentsModelSchema = Schema.Struct({
  id: PaddleIdSchema.annotate({
    description: 'Unique Paddle ID for this report, prefixed with `rep_`',
    readOnly: true,
  }),
  status: ReportStatusSchema.pipe(Schema.withDecodingDefault(Effect.succeed('pending'))).annotate({
    readOnly: true,
  }),
  rows: Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]).annotate({
    description: 'Number of records in this report. `null` if the report is `pending`.',
    readOnly: true,
  }),
  expires_at: Schema.Union([TimestampSchema, Schema.Null]).annotate({
    description:
      'RFC 3339 datetime string of when this report expires. The report is no longer available to download after this date.',
    readOnly: true,
  }),
  updated_at: UpdatedAtSchema.annotate({
    description: 'RFC 3339 datetime string of when this report was last updated.',
    readOnly: true,
  }),
  created_at: CreatedAtSchema.annotate({
    description: 'RFC 3339 datetime string of when this report was created.',
    readOnly: true,
  }),
  type: ReportTypeAdjustmentsSchema.annotate({ description: 'Type of report to create.' }),
  filters: Schema.Array(ReportFilterAdjustmentsSchema)
    .check(Schema.isMaxLength(10))
    .annotate({
      description:
        'Filter criteria for this report. If no `gte` filter for `updated_at` is passed, reports are filtered to include data updated in the last month. This means `updated_at` is greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month.',
    }),
}).annotate({
  description: 'Entity when working with reports for adjustments or adjustment line items.',
})

export type ReportAdjustmentsModel = Schema.Schema.Type<typeof ReportAdjustmentsModelSchema>

export const ReportTypeTransactionsSchema = Schema.Literals([
  'transactions',
  'transaction_line_items',
]).annotate({ description: 'Type of report.', jsonSchemaExamples: ['transactions'] })

export type ReportTypeTransactions = Schema.Schema.Type<typeof ReportTypeTransactionsSchema>

export const ReportFilterTransactionsItemNameSchema = Schema.Literals([
  'collection_mode',
  'currency_code',
  'origin',
  'status',
  'updated_at',
]).annotate({ description: 'Field name to filter by.' })

export type ReportFilterTransactionsItemName = Schema.Schema.Type<
  typeof ReportFilterTransactionsItemNameSchema
>

export const ReportFilterTransactionsSchema = Schema.Struct({
  name: ReportFilterTransactionsItemNameSchema.annotate({
    description: 'Field name to filter by.',
  }),
  operator: Schema.Union([OperatorSchema, Schema.Null]).annotate({
    description:
      'Operator to use when filtering. Valid when filtering by `updated_at`, `null` otherwise.',
  }),
  value: Schema.Union([Schema.Array(Schema.String), Schema.String]).annotate({
    description:
      'Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.',
  }),
})

export type ReportFilterTransactions = Schema.Schema.Type<typeof ReportFilterTransactionsSchema>

export const ReportTransactionsModelSchema = Schema.Struct({
  id: PaddleIdSchema.annotate({
    description: 'Unique Paddle ID for this report, prefixed with `rep_`',
    readOnly: true,
  }),
  status: ReportStatusSchema.pipe(Schema.withDecodingDefault(Effect.succeed('pending'))).annotate({
    readOnly: true,
  }),
  rows: Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]).annotate({
    description: 'Number of records in this report. `null` if the report is `pending`.',
    readOnly: true,
  }),
  expires_at: Schema.Union([TimestampSchema, Schema.Null]).annotate({
    description:
      'RFC 3339 datetime string of when this report expires. The report is no longer available to download after this date.',
    readOnly: true,
  }),
  updated_at: UpdatedAtSchema.annotate({
    description: 'RFC 3339 datetime string of when this report was last updated.',
    readOnly: true,
  }),
  created_at: CreatedAtSchema.annotate({
    description: 'RFC 3339 datetime string of when this report was created.',
    readOnly: true,
  }),
  type: ReportTypeTransactionsSchema.annotate({ description: 'Type of report to create.' }),
  filters: Schema.Array(ReportFilterTransactionsSchema)
    .check(Schema.isMaxLength(10))
    .annotate({
      description:
        'Filter criteria for this report. If no `gte` filter for `updated_at` is passed, reports are filtered to include data updated in the last month. This means `updated_at` is greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month.',
    }),
}).annotate({
  description: 'Entity when working with reports for transaction or transaction line items.',
})

export type ReportTransactionsModel = Schema.Schema.Type<typeof ReportTransactionsModelSchema>

export const ReportTypeProductsPricesSchema = Schema.Literal('products_prices').annotate({
  description: 'Type of report.',
  jsonSchemaExamples: ['products_prices'],
})

export type ReportTypeProductsPrices = Schema.Schema.Type<typeof ReportTypeProductsPricesSchema>

export const ReportFilterProductsPricesNameSchema = Schema.Literals([
  'product_status',
  'price_status',
  'product_type',
  'price_type',
  'product_updated_at',
  'price_updated_at',
]).annotate({ description: 'Field name to filter by.' })

export type ReportFilterProductsPricesName = Schema.Schema.Type<
  typeof ReportFilterProductsPricesNameSchema
>

export const ReportFilterProductsPricesSchema = Schema.Struct({
  name: ReportFilterProductsPricesNameSchema.annotate({ description: 'Field name to filter by.' }),
  operator: Schema.Union([OperatorSchema, Schema.Null]).annotate({
    description:
      'Operator to use when filtering. Valid when filtering by `updated_at`, `null` otherwise.',
  }),
  value: Schema.Union([Schema.Array(Schema.String), Schema.String]).annotate({
    description: 'Value to filter by.',
  }),
}).annotate({ description: 'List of filters applied to this report.' })

export type ReportFilterProductsPrices = Schema.Schema.Type<typeof ReportFilterProductsPricesSchema>

export const ReportProductsPricesModelSchema = Schema.Struct({
  id: PaddleIdSchema.annotate({
    description: 'Unique Paddle ID for this report, prefixed with `rep_`',
    readOnly: true,
  }),
  status: ReportStatusSchema.pipe(Schema.withDecodingDefault(Effect.succeed('pending'))).annotate({
    readOnly: true,
  }),
  rows: Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]).annotate({
    description: 'Number of records in this report. `null` if the report is `pending`.',
    readOnly: true,
  }),
  expires_at: Schema.Union([TimestampSchema, Schema.Null]).annotate({
    description:
      'RFC 3339 datetime string of when this report expires. The report is no longer available to download after this date.',
    readOnly: true,
  }),
  updated_at: UpdatedAtSchema.annotate({
    description: 'RFC 3339 datetime string of when this report was last updated.',
    readOnly: true,
  }),
  created_at: CreatedAtSchema.annotate({
    description: 'RFC 3339 datetime string of when this report was created.',
    readOnly: true,
  }),
  type: ReportTypeProductsPricesSchema.annotate({
    description: 'Type of report to create.',
    jsonSchemaExamples: ['products_prices'],
  }),
  filters: Schema.Array(ReportFilterProductsPricesSchema)
    .check(Schema.isMaxLength(10))
    .annotate({
      description:
        'Filter criteria for this report. `product_updated_at` and `price_updated_at` are defaulted independently: a field with no `gte` filter is filtered to include data updated in the last month, even when the other field has one. This means the field is set to greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month.',
    }),
}).annotate({ description: 'Entity when working with a products and prices report.' })

export type ReportProductsPricesModel = Schema.Schema.Type<typeof ReportProductsPricesModelSchema>

export const ReportTypeDiscountsSchema = Schema.Literal('discounts').annotate({
  description: 'Type of report.',
  jsonSchemaExamples: ['discounts'],
})

export type ReportTypeDiscounts = Schema.Schema.Type<typeof ReportTypeDiscountsSchema>

export const ReportFilterDiscountsItemNameSchema = Schema.Literals([
  'type',
  'status',
  'updated_at',
]).annotate({ description: 'Field name to filter by.' })

export type ReportFilterDiscountsItemName = Schema.Schema.Type<
  typeof ReportFilterDiscountsItemNameSchema
>

export const ReportFilterDiscountsSchema = Schema.Struct({
  name: ReportFilterDiscountsItemNameSchema.annotate({ description: 'Field name to filter by.' }),
  operator: Schema.Union([OperatorSchema, Schema.Null]).annotate({
    description:
      'Operator to use when filtering. Valid when filtering by `updated_at`, `null` otherwise.',
  }),
  value: Schema.Union([Schema.Array(Schema.String), Schema.String]).annotate({
    description:
      'Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.',
  }),
}).annotate({ description: 'List of filters applied to this report.' })

export type ReportFilterDiscounts = Schema.Schema.Type<typeof ReportFilterDiscountsSchema>

export const ReportDiscountsModelSchema = Schema.Struct({
  id: PaddleIdSchema.annotate({
    description: 'Unique Paddle ID for this report, prefixed with `rep_`',
    readOnly: true,
  }),
  status: ReportStatusSchema.pipe(Schema.withDecodingDefault(Effect.succeed('pending'))).annotate({
    readOnly: true,
  }),
  rows: Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]).annotate({
    description: 'Number of records in this report. `null` if the report is `pending`.',
    readOnly: true,
  }),
  expires_at: Schema.Union([TimestampSchema, Schema.Null]).annotate({
    description:
      'RFC 3339 datetime string of when this report expires. The report is no longer available to download after this date.',
    readOnly: true,
  }),
  updated_at: UpdatedAtSchema.annotate({
    description: 'RFC 3339 datetime string of when this report was last updated.',
    readOnly: true,
  }),
  created_at: CreatedAtSchema.annotate({
    description: 'RFC 3339 datetime string of when this report was created.',
    readOnly: true,
  }),
  type: ReportTypeDiscountsSchema.annotate({
    description: 'Type of report to create.',
    jsonSchemaExamples: ['discounts'],
  }),
  filters: Schema.Array(ReportFilterDiscountsSchema)
    .check(Schema.isMaxLength(10))
    .annotate({
      description:
        'Filter criteria for this report. If no `gte` filter for `updated_at` is passed, reports are filtered to include data updated in the last month. This means `updated_at` is greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month.',
    }),
}).annotate({ description: 'Entity when working with a discounts report.' })

export type ReportDiscountsModel = Schema.Schema.Type<typeof ReportDiscountsModelSchema>

export const ReportTypeBalanceSchema = Schema.Literal('balance').annotate({
  description: 'Type of report.',
  jsonSchemaExamples: ['balance'],
  jsonSchemaDeprecated: true,
})

export type ReportTypeBalance = Schema.Schema.Type<typeof ReportTypeBalanceSchema>

export const ReportFilterBalanceNameSchema = Schema.Literal('updated_at').annotate({
  description: 'Field name to filter by.',
})

export type ReportFilterBalanceName = Schema.Schema.Type<typeof ReportFilterBalanceNameSchema>

export const ReportFilterBalanceSchema = Schema.Struct({
  name: ReportFilterBalanceNameSchema.annotate({ description: 'Field name to filter by.' }),
  operator: Schema.Union([OperatorSchema, Schema.Null]).annotate({
    description:
      'Operator to use when filtering. Valid when filtering by `updated_at`, `null` otherwise.',
  }),
  value: Schema.Union([Schema.Array(Schema.String), Schema.String]).annotate({
    description:
      'Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.',
  }),
}).annotate({ description: 'List of filters applied to this report.' })

export type ReportFilterBalance = Schema.Schema.Type<typeof ReportFilterBalanceSchema>

export const ReportBalanceModelSchema = Schema.Struct({
  id: PaddleIdSchema.annotate({
    description: 'Unique Paddle ID for this report, prefixed with `rep_`',
    readOnly: true,
  }),
  status: ReportStatusSchema.pipe(Schema.withDecodingDefault(Effect.succeed('pending'))).annotate({
    readOnly: true,
  }),
  rows: Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]).annotate({
    description: 'Number of records in this report. `null` if the report is `pending`.',
    readOnly: true,
  }),
  expires_at: Schema.Union([TimestampSchema, Schema.Null]).annotate({
    description:
      'RFC 3339 datetime string of when this report expires. The report is no longer available to download after this date.',
    readOnly: true,
  }),
  updated_at: UpdatedAtSchema.annotate({
    description: 'RFC 3339 datetime string of when this report was last updated.',
    readOnly: true,
  }),
  created_at: CreatedAtSchema.annotate({
    description: 'RFC 3339 datetime string of when this report was created.',
    readOnly: true,
  }),
  type: ReportTypeBalanceSchema.annotate({
    description: 'Type of report to create.',
    jsonSchemaExamples: ['balance'],
  }),
  filters: Schema.Array(ReportFilterBalanceSchema)
    .check(Schema.isMaxLength(10))
    .annotate({
      description:
        'Filter criteria for this report. If no `gte` filter for `updated_at` is passed, reports are filtered to include data updated in the last month. This means `updated_at` is greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month.',
    }),
}).annotate({
  description: 'Entity when working with a balance report. Deprecated.',
  jsonSchemaDeprecated: true,
})

export type ReportBalanceModel = Schema.Schema.Type<typeof ReportBalanceModelSchema>

export const ReportTypePayoutReconciliationSchema = Schema.Literal(
  'payout_reconciliation',
).annotate({ description: 'Type of report.', jsonSchemaExamples: ['payout_reconciliation'] })

export type ReportTypePayoutReconciliation = Schema.Schema.Type<
  typeof ReportTypePayoutReconciliationSchema
>

export const ReportFilterReconciliationNameSchema = Schema.Literals([
  'remittance_reference',
  'transaction_updated_at',
  'balance_movement_date',
  'balance_movement_type',
]).annotate({ description: 'Field name to filter by.' })

export type ReportFilterReconciliationName = Schema.Schema.Type<
  typeof ReportFilterReconciliationNameSchema
>

export const BalanceMovementTypeSchema = Schema.Literals([
  'rebate',
  'swift_fee',
  'sale',
  'refund',
  'chargeback_warning',
  'chargeback_warning_reverse',
  'chargeback',
  'chargeback_reverse',
  'credit',
]).annotate({ description: 'Type of balance movement to filter by.' })

export type BalanceMovementType = Schema.Schema.Type<typeof BalanceMovementTypeSchema>

export const ReportFilterReconciliationSchema = Schema.Struct({
  name: ReportFilterReconciliationNameSchema.annotate({ description: 'Field name to filter by.' }),
  operator: Schema.Union([OperatorSchema, Schema.Null]).annotate({
    description:
      'Operator to use when filtering. Valid when filtering by `transaction_updated_at` or `balance_movement_date`, must be `null` otherwise.',
  }),
  value: Schema.Union([
    Schema.Array(Schema.String),
    Schema.String,
    Schema.Array(BalanceMovementTypeSchema),
  ]).annotate({
    description:
      'Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.',
  }),
}).annotate({ description: 'List of filters applied to this report.' })

export type ReportFilterReconciliation = Schema.Schema.Type<typeof ReportFilterReconciliationSchema>

export const ReportPayoutReconciliationModelSchema = Schema.Struct({
  id: PaddleIdSchema.annotate({
    description: 'Unique Paddle ID for this report, prefixed with `rep_`',
    readOnly: true,
  }),
  status: ReportStatusSchema.pipe(Schema.withDecodingDefault(Effect.succeed('pending'))).annotate({
    readOnly: true,
  }),
  rows: Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]).annotate({
    description: 'Number of records in this report. `null` if the report is `pending`.',
    readOnly: true,
  }),
  expires_at: Schema.Union([TimestampSchema, Schema.Null]).annotate({
    description:
      'RFC 3339 datetime string of when this report expires. The report is no longer available to download after this date.',
    readOnly: true,
  }),
  updated_at: UpdatedAtSchema.annotate({
    description: 'RFC 3339 datetime string of when this report was last updated.',
    readOnly: true,
  }),
  created_at: CreatedAtSchema.annotate({
    description: 'RFC 3339 datetime string of when this report was created.',
    readOnly: true,
  }),
  type: ReportTypePayoutReconciliationSchema.annotate({
    description: 'Type of report to create.',
    jsonSchemaExamples: ['payout_reconciliation'],
  }),
  filters: Schema.Array(ReportFilterReconciliationSchema)
    .check(Schema.isMaxLength(10))
    .annotate({
      description:
        'Filter criteria for this report. If none of a `gte` filter for `transaction_updated_at`, a `remittance_reference` filter, or a `balance_movement_date` filter is passed, reports are filtered to include data updated in the last month. This means `transaction_updated_at` is greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month.',
    }),
}).annotate({ description: 'Entity when working with a reconciliation report.' })

export type ReportPayoutReconciliationModel = Schema.Schema.Type<
  typeof ReportPayoutReconciliationModelSchema
>

export const ReportTypeCheckoutsSchema = Schema.Literal('checkouts').annotate({
  description: 'Type of report.',
  jsonSchemaExamples: ['checkouts'],
})

export type ReportTypeCheckouts = Schema.Schema.Type<typeof ReportTypeCheckoutsSchema>

export const ReportFilterCheckoutsNameSchema = Schema.Literals([
  'checkout_created_at',
  'customer_country_code',
]).annotate({ description: 'Field name to filter by.' })

export type ReportFilterCheckoutsName = Schema.Schema.Type<typeof ReportFilterCheckoutsNameSchema>

export const ReportFilterCheckoutsSchema = Schema.Struct({
  name: ReportFilterCheckoutsNameSchema.annotate({ description: 'Field name to filter by.' }),
  operator: Schema.Union([OperatorSchema, Schema.Null]).annotate({
    description:
      'Operator to use when filtering. Valid when filtering by `checkout_created_at` (must be `gte` or `lt`), `null` otherwise.',
  }),
  value: Schema.Union([Schema.Array(Schema.String), Schema.String]).annotate({
    description:
      'Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.',
  }),
}).annotate({ description: 'List of filters applied to this report.' })

export type ReportFilterCheckouts = Schema.Schema.Type<typeof ReportFilterCheckoutsSchema>

export const ReportCheckoutsModelSchema = Schema.Struct({
  id: PaddleIdSchema.annotate({
    description: 'Unique Paddle ID for this report, prefixed with `rep_`',
    readOnly: true,
  }),
  status: ReportStatusSchema.pipe(Schema.withDecodingDefault(Effect.succeed('pending'))).annotate({
    readOnly: true,
  }),
  rows: Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]).annotate({
    description: 'Number of records in this report. `null` if the report is `pending`.',
    readOnly: true,
  }),
  expires_at: Schema.Union([TimestampSchema, Schema.Null]).annotate({
    description:
      'RFC 3339 datetime string of when this report expires. The report is no longer available to download after this date.',
    readOnly: true,
  }),
  updated_at: UpdatedAtSchema.annotate({
    description: 'RFC 3339 datetime string of when this report was last updated.',
    readOnly: true,
  }),
  created_at: CreatedAtSchema.annotate({
    description: 'RFC 3339 datetime string of when this report was created.',
    readOnly: true,
  }),
  type: ReportTypeCheckoutsSchema.annotate({
    description: 'Type of report to create.',
    jsonSchemaExamples: ['checkouts'],
  }),
  filters: Schema.Array(ReportFilterCheckoutsSchema)
    .check(Schema.isMaxLength(10))
    .annotate({
      description:
        'Filter criteria for this report. If no `gte` filter for `checkout_created_at` is passed, reports are filtered to include checkouts created in the last month. This means `checkout_created_at` is greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month. To filter by a specific date range, pass two `checkout_created_at` filters with `gte` and `lt` operators.',
    }),
}).annotate({ description: 'Entity when working with a checkouts report.' })

export type ReportCheckoutsModel = Schema.Schema.Type<typeof ReportCheckoutsModelSchema>

export const ReportTypeSubscriptionsSchema = Schema.Literal('subscriptions').annotate({
  description: 'Type of report.',
  jsonSchemaExamples: ['subscriptions'],
})

export type ReportTypeSubscriptions = Schema.Schema.Type<typeof ReportTypeSubscriptionsSchema>

export const ReportFilterSubscriptionsNameSchema = Schema.Literals([
  'subscription_status',
  'subscription_created_at',
  'customer_country_code',
  'subscription_scheduled_change_action',
]).annotate({ description: 'Field name to filter by.' })

export type ReportFilterSubscriptionsName = Schema.Schema.Type<
  typeof ReportFilterSubscriptionsNameSchema
>

export const SubscriptionStatusFilterSchema = Schema.Literals([
  'active',
  'canceled',
  'past_due',
  'paused',
  'trialing',
]).annotate({ description: 'Subscription status to filter by.' })

export type SubscriptionStatusFilter = Schema.Schema.Type<typeof SubscriptionStatusFilterSchema>

export const SubscriptionScheduledChangeActionFilterSchema = Schema.Literals([
  'cancel',
  'pause',
  'resume',
  'none',
]).annotate({ description: 'Scheduled change action to filter by.' })

export type SubscriptionScheduledChangeActionFilter = Schema.Schema.Type<
  typeof SubscriptionScheduledChangeActionFilterSchema
>

export const ReportFilterSubscriptionsSchema = Schema.Struct({
  name: ReportFilterSubscriptionsNameSchema.annotate({ description: 'Field name to filter by.' }),
  operator: Schema.Union([OperatorSchema, Schema.Null]).annotate({
    description:
      'Operator to use when filtering. Valid when filtering by `subscription_created_at` (must be `gte` or `lt`), `null` otherwise.',
  }),
  value: Schema.Union([
    Schema.Array(Schema.String),
    Schema.String,
    Schema.Array(SubscriptionStatusFilterSchema),
    Schema.Array(SubscriptionScheduledChangeActionFilterSchema),
  ]).annotate({
    description:
      'Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.',
  }),
}).annotate({ description: 'List of filters applied to this report.' })

export type ReportFilterSubscriptions = Schema.Schema.Type<typeof ReportFilterSubscriptionsSchema>

export const ReportSubscriptionsModelSchema = Schema.Struct({
  id: PaddleIdSchema.annotate({
    description: 'Unique Paddle ID for this report, prefixed with `rep_`',
    readOnly: true,
  }),
  status: ReportStatusSchema.pipe(Schema.withDecodingDefault(Effect.succeed('pending'))).annotate({
    readOnly: true,
  }),
  rows: Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]).annotate({
    description: 'Number of records in this report. `null` if the report is `pending`.',
    readOnly: true,
  }),
  expires_at: Schema.Union([TimestampSchema, Schema.Null]).annotate({
    description:
      'RFC 3339 datetime string of when this report expires. The report is no longer available to download after this date.',
    readOnly: true,
  }),
  updated_at: UpdatedAtSchema.annotate({
    description: 'RFC 3339 datetime string of when this report was last updated.',
    readOnly: true,
  }),
  created_at: CreatedAtSchema.annotate({
    description: 'RFC 3339 datetime string of when this report was created.',
    readOnly: true,
  }),
  type: ReportTypeSubscriptionsSchema.annotate({
    description: 'Type of report to create.',
    jsonSchemaExamples: ['subscriptions'],
  }),
  filters: Schema.Array(ReportFilterSubscriptionsSchema)
    .check(Schema.isMaxLength(10))
    .annotate({
      description:
        "Filter criteria for this report. Subscriptions reports have no default date range. If you don't pass a `subscription_created_at` filter, reports include all your subscriptions. To filter by a specific date range, pass two `subscription_created_at` filters with `gte` and `lt` operators.",
    }),
}).annotate({ description: 'Entity when working with a subscriptions report.' })

export type ReportSubscriptionsModel = Schema.Schema.Type<typeof ReportSubscriptionsModelSchema>

export const ReportSchema = Schema.Union([
  ReportAdjustmentsModelSchema,
  ReportTransactionsModelSchema,
  ReportProductsPricesModelSchema,
  ReportDiscountsModelSchema,
  ReportBalanceModelSchema,
  ReportPayoutReconciliationModelSchema,
  ReportCheckoutsModelSchema,
  ReportSubscriptionsModelSchema,
]).annotate({ description: 'Represents a report entity.' })

export type Report = Schema.Schema.Type<typeof ReportSchema>

export const ReportFilterAdjustmentsCreateSchema = Schema.Struct({
  name: Schema.optionalKey(
    ReportFilterAdjustmentsNameSchema.annotate({ description: 'Field name to filter by.' }),
  ),
  operator: Schema.optionalKey(
    Schema.Union([OperatorSchema, Schema.Null]).annotate({
      description:
        'Operator to use when filtering. Valid when filtering by `updated_at`, `null` otherwise.',
    }),
  ),
  value: Schema.optionalKey(
    Schema.Union([
      Schema.Array(AdjustmentStatusSchema),
      Schema.Array(AdjustmentActionSchema),
      TimestampSchema,
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      Schema.Array(Schema.String),
      Schema.String,
    ]).annotate({
      description:
        'Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.',
    }),
  ),
}).annotate({
  description:
    'Filter criteria for this report. If no `gte` filter for `updated_at` is passed when creating, reports are filtered to include data updated in the last month. This means `updated_at` is greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month.',
})

export type ReportFilterAdjustmentsCreate = Schema.Schema.Type<
  typeof ReportFilterAdjustmentsCreateSchema
>

export const ReportAdjustmentsCreateModelSchema = Schema.Struct({
  type: ReportTypeAdjustmentsSchema.annotate({ description: 'Type of report to create.' }),
  filters: Schema.optionalKey(
    Schema.Array(ReportFilterAdjustmentsCreateSchema)
      .check(Schema.isMaxLength(10))
      .annotate({
        description:
          'Filter criteria for this report. If no `gte` filter for `updated_at` is passed, reports are filtered to include data updated in the last month. This means `updated_at` is greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month.',
      }),
  ),
}).annotate({
  description: 'Entity when working with reports for adjustments or adjustment line items.',
})

export type ReportAdjustmentsCreateModel = Schema.Schema.Type<
  typeof ReportAdjustmentsCreateModelSchema
>

export const ReportFilterTransactionsCreateSchema = Schema.Struct({
  name: Schema.optionalKey(
    ReportFilterTransactionsItemNameSchema.annotate({ description: 'Field name to filter by.' }),
  ),
  operator: Schema.optionalKey(
    Schema.Union([OperatorSchema, Schema.Null]).annotate({
      description:
        'Operator to use when filtering. Valid when filtering by `updated_at`, `null` otherwise.',
    }),
  ),
  value: Schema.optionalKey(
    Schema.Union([Schema.Array(Schema.String), Schema.String]).annotate({
      description:
        'Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.',
    }),
  ),
})

export type ReportFilterTransactionsCreate = Schema.Schema.Type<
  typeof ReportFilterTransactionsCreateSchema
>

export const ReportTransactionsCreateModelSchema = Schema.Struct({
  type: ReportTypeTransactionsSchema.annotate({ description: 'Type of report to create.' }),
  filters: Schema.optionalKey(
    Schema.Array(ReportFilterTransactionsCreateSchema)
      .check(Schema.isMaxLength(10))
      .annotate({
        description:
          'Filter criteria for this report. If no `gte` filter for `updated_at` is passed, reports are filtered to include data updated in the last month. This means `updated_at` is greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month.',
      }),
  ),
}).annotate({
  description: 'Entity when working with reports for transaction or transaction line items.',
})

export type ReportTransactionsCreateModel = Schema.Schema.Type<
  typeof ReportTransactionsCreateModelSchema
>

export const ReportFilterProductsPricesCreateSchema = Schema.Struct({
  name: Schema.optionalKey(
    ReportFilterProductsPricesNameSchema.annotate({ description: 'Field name to filter by.' }),
  ),
  operator: Schema.optionalKey(
    Schema.Union([OperatorSchema, Schema.Null]).annotate({
      description:
        'Operator to use when filtering. Valid when filtering by `updated_at`, `null` otherwise.',
    }),
  ),
  value: Schema.optionalKey(
    Schema.Union([Schema.Array(Schema.String), Schema.String]).annotate({
      description: 'Value to filter by.',
    }),
  ),
}).annotate({ description: 'List of filters applied to this report.' })

export type ReportFilterProductsPricesCreate = Schema.Schema.Type<
  typeof ReportFilterProductsPricesCreateSchema
>

export const ReportProductsPricesCreateModelSchema = Schema.Struct({
  type: ReportTypeProductsPricesSchema.annotate({
    description: 'Type of report to create.',
    jsonSchemaExamples: ['products_prices'],
  }),
  filters: Schema.optionalKey(
    Schema.Array(ReportFilterProductsPricesCreateSchema)
      .check(Schema.isMaxLength(10))
      .annotate({
        description:
          'Filter criteria for this report. `product_updated_at` and `price_updated_at` are defaulted independently: a field with no `gte` filter is filtered to include data updated in the last month, even when the other field has one. This means the field is set to greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month.',
      }),
  ),
}).annotate({ description: 'Entity when working with a products and prices report.' })

export type ReportProductsPricesCreateModel = Schema.Schema.Type<
  typeof ReportProductsPricesCreateModelSchema
>

export const ReportFilterDiscountsCreateSchema = Schema.Struct({
  name: Schema.optionalKey(
    ReportFilterDiscountsItemNameSchema.annotate({ description: 'Field name to filter by.' }),
  ),
  operator: Schema.optionalKey(
    Schema.Union([OperatorSchema, Schema.Null]).annotate({
      description:
        'Operator to use when filtering. Valid when filtering by `updated_at`, `null` otherwise.',
    }),
  ),
  value: Schema.optionalKey(
    Schema.Union([Schema.Array(Schema.String), Schema.String]).annotate({
      description:
        'Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.',
    }),
  ),
}).annotate({ description: 'List of filters applied to this report.' })

export type ReportFilterDiscountsCreate = Schema.Schema.Type<
  typeof ReportFilterDiscountsCreateSchema
>

export const ReportDiscountsCreateModelSchema = Schema.Struct({
  type: ReportTypeDiscountsSchema.annotate({
    description: 'Type of report to create.',
    jsonSchemaExamples: ['discounts'],
  }),
  filters: Schema.optionalKey(
    Schema.Array(ReportFilterDiscountsCreateSchema)
      .check(Schema.isMaxLength(10))
      .annotate({
        description:
          'Filter criteria for this report. If no `gte` filter for `updated_at` is passed, reports are filtered to include data updated in the last month. This means `updated_at` is greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month.',
      }),
  ),
}).annotate({ description: 'Entity when working with a discounts report.' })

export type ReportDiscountsCreateModel = Schema.Schema.Type<typeof ReportDiscountsCreateModelSchema>

export const ReportFilterBalanceCreateSchema = Schema.Struct({
  name: Schema.optionalKey(
    ReportFilterBalanceNameSchema.annotate({ description: 'Field name to filter by.' }),
  ),
  operator: Schema.optionalKey(
    Schema.Union([OperatorSchema, Schema.Null]).annotate({
      description:
        'Operator to use when filtering. Valid when filtering by `updated_at`, `null` otherwise.',
    }),
  ),
  value: Schema.optionalKey(
    Schema.Union([Schema.Array(Schema.String), Schema.String]).annotate({
      description:
        'Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.',
    }),
  ),
}).annotate({ description: 'List of filters applied to this report.' })

export type ReportFilterBalanceCreate = Schema.Schema.Type<typeof ReportFilterBalanceCreateSchema>

export const ReportBalanceCreateModelSchema = Schema.Struct({
  type: ReportTypeBalanceSchema.annotate({
    description: 'Type of report to create.',
    jsonSchemaExamples: ['balance'],
  }),
  filters: Schema.optionalKey(
    Schema.Array(ReportFilterBalanceCreateSchema)
      .check(Schema.isMaxLength(10))
      .annotate({
        description:
          'Filter criteria for this report. If no `gte` filter for `updated_at` is passed, reports are filtered to include data updated in the last month. This means `updated_at` is greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month.',
      }),
  ),
}).annotate({
  description: 'Entity when working with a balance report. Deprecated.',
  jsonSchemaDeprecated: true,
})

export type ReportBalanceCreateModel = Schema.Schema.Type<typeof ReportBalanceCreateModelSchema>

export const ReportFilterReconciliationCreateSchema = Schema.Struct({
  name: Schema.optionalKey(
    ReportFilterReconciliationNameSchema.annotate({ description: 'Field name to filter by.' }),
  ),
  operator: Schema.optionalKey(
    Schema.Union([OperatorSchema, Schema.Null]).annotate({
      description:
        'Operator to use when filtering. Valid when filtering by `transaction_updated_at` or `balance_movement_date`, must be `null` otherwise.',
    }),
  ),
  value: Schema.optionalKey(
    Schema.Union([
      Schema.Array(Schema.String),
      Schema.String,
      Schema.Array(BalanceMovementTypeSchema),
    ]).annotate({
      description:
        'Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.',
    }),
  ),
}).annotate({ description: 'List of filters applied to this report.' })

export type ReportFilterReconciliationCreate = Schema.Schema.Type<
  typeof ReportFilterReconciliationCreateSchema
>

export const ReportPayoutReconciliationCreateModelSchema = Schema.Struct({
  type: ReportTypePayoutReconciliationSchema.annotate({
    description: 'Type of report to create.',
    jsonSchemaExamples: ['payout_reconciliation'],
  }),
  filters: Schema.optionalKey(
    Schema.Array(ReportFilterReconciliationCreateSchema)
      .check(Schema.isMaxLength(10))
      .annotate({
        description:
          'Filter criteria for this report. If none of a `gte` filter for `transaction_updated_at`, a `remittance_reference` filter, or a `balance_movement_date` filter is passed, reports are filtered to include data updated in the last month. This means `transaction_updated_at` is greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month.',
      }),
  ),
}).annotate({ description: 'Entity when working with a reconciliation report.' })

export type ReportPayoutReconciliationCreateModel = Schema.Schema.Type<
  typeof ReportPayoutReconciliationCreateModelSchema
>

export const ReportFilterCheckoutsCreateSchema = Schema.Struct({
  name: Schema.optionalKey(
    ReportFilterCheckoutsNameSchema.annotate({ description: 'Field name to filter by.' }),
  ),
  operator: Schema.optionalKey(
    Schema.Union([OperatorSchema, Schema.Null]).annotate({
      description:
        'Operator to use when filtering. Valid when filtering by `checkout_created_at` (must be `gte` or `lt`), `null` otherwise.',
    }),
  ),
  value: Schema.optionalKey(
    Schema.Union([Schema.Array(Schema.String), Schema.String]).annotate({
      description:
        'Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.',
    }),
  ),
}).annotate({ description: 'List of filters applied to this report.' })

export type ReportFilterCheckoutsCreate = Schema.Schema.Type<
  typeof ReportFilterCheckoutsCreateSchema
>

export const ReportCheckoutsCreateModelSchema = Schema.Struct({
  type: ReportTypeCheckoutsSchema.annotate({
    description: 'Type of report to create.',
    jsonSchemaExamples: ['checkouts'],
  }),
  filters: Schema.optionalKey(
    Schema.Array(ReportFilterCheckoutsCreateSchema)
      .check(Schema.isMaxLength(10))
      .annotate({
        description:
          'Filter criteria for this report. If no `gte` filter for `checkout_created_at` is passed, reports are filtered to include checkouts created in the last month. This means `checkout_created_at` is greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month. To filter by a specific date range, pass two `checkout_created_at` filters with `gte` and `lt` operators.',
      }),
  ),
}).annotate({ description: 'Entity when working with a checkouts report.' })

export type ReportCheckoutsCreateModel = Schema.Schema.Type<typeof ReportCheckoutsCreateModelSchema>

export const ReportFilterSubscriptionsCreateSchema = Schema.Struct({
  name: Schema.optionalKey(
    ReportFilterSubscriptionsNameSchema.annotate({ description: 'Field name to filter by.' }),
  ),
  operator: Schema.optionalKey(
    Schema.Union([OperatorSchema, Schema.Null]).annotate({
      description:
        'Operator to use when filtering. Valid when filtering by `subscription_created_at` (must be `gte` or `lt`), `null` otherwise.',
    }),
  ),
  value: Schema.optionalKey(
    Schema.Union([
      Schema.Array(Schema.String),
      Schema.String,
      Schema.Array(SubscriptionStatusFilterSchema),
      Schema.Array(SubscriptionScheduledChangeActionFilterSchema),
    ]).annotate({
      description:
        'Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.',
    }),
  ),
}).annotate({ description: 'List of filters applied to this report.' })

export type ReportFilterSubscriptionsCreate = Schema.Schema.Type<
  typeof ReportFilterSubscriptionsCreateSchema
>

export const ReportSubscriptionsCreateModelSchema = Schema.Struct({
  type: ReportTypeSubscriptionsSchema.annotate({
    description: 'Type of report to create.',
    jsonSchemaExamples: ['subscriptions'],
  }),
  filters: Schema.optionalKey(
    Schema.Array(ReportFilterSubscriptionsCreateSchema)
      .check(Schema.isMaxLength(10))
      .annotate({
        description:
          "Filter criteria for this report. Subscriptions reports have no default date range. If you don't pass a `subscription_created_at` filter, reports include all your subscriptions. To filter by a specific date range, pass two `subscription_created_at` filters with `gte` and `lt` operators.",
      }),
  ),
}).annotate({ description: 'Entity when working with a subscriptions report.' })

export type ReportSubscriptionsCreateModel = Schema.Schema.Type<
  typeof ReportSubscriptionsCreateModelSchema
>

export const ReportCreateSchema = Schema.Union([
  ReportAdjustmentsCreateModelSchema,
  ReportTransactionsCreateModelSchema,
  ReportProductsPricesCreateModelSchema,
  ReportDiscountsCreateModelSchema,
  ReportBalanceCreateModelSchema,
  ReportPayoutReconciliationCreateModelSchema,
  ReportCheckoutsCreateModelSchema,
  ReportSubscriptionsCreateModelSchema,
]).annotate({ description: 'Represents a report entity.' })

export type ReportCreate = Schema.Schema.Type<typeof ReportCreateSchema>

export const GetReportCsvDataSchema = Schema.Struct({
  url: Schema.String.annotate({ description: 'URL of the requested resource.' }),
})

export type GetReportCsvData = Schema.Schema.Type<typeof GetReportCsvDataSchema>

export const GetReportCsvResponseSchema = Schema.Struct({
  meta: MetaSchema,
  data: GetReportCsvDataSchema,
})

export type GetReportCsvResponse = Schema.Schema.Type<typeof GetReportCsvResponseSchema>

export const RootEnvironmentSchema = Schema.Literals(['production', 'sandbox']).annotate({
  description: 'Environment that the API is serving the request in.',
})

export type RootEnvironment = Schema.Schema.Type<typeof RootEnvironmentSchema>

export const RootApiSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'Human-readable name of the API.' }),
  version: Schema.String.annotate({ description: 'Version of the API serving this request.' }),
  environment: RootEnvironmentSchema.annotate({
    description: 'Environment that the API is serving the request in.',
  }),
  documentation_url: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
  ).annotate({ description: 'Link to the API reference documentation.' }),
}).annotate({
  description:
    'Information about the Paddle API serving this request. Always present, even for requests without valid credentials.',
})

export type RootApi = Schema.Schema.Type<typeof RootApiSchema>

export const RootAuthTypeSchema = Schema.Literals([
  'api_key',
  'oauth',
  'client_token',
  'session',
]).annotate({
  description:
    "Authentication method used for this request. `null` when the request doesn't have valid credentials.",
})

export type RootAuthType = Schema.Schema.Type<typeof RootAuthTypeSchema>

export const RootCallerAccountSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'Unique Paddle ID for this account, prefixed with `slr_`.',
  }),
  name: Schema.String.annotate({ description: 'Name of this account.' }),
}).annotate({
  description:
    "Account that the caller is authenticated against. `null` when the request doesn't have valid credentials.",
})

export type RootCallerAccount = Schema.Schema.Type<typeof RootCallerAccountSchema>

export const RootCallerSchema = Schema.Struct({
  auth_type: Schema.Union([RootAuthTypeSchema, Schema.Null]).annotate({
    description:
      "Authentication method used for this request. `null` when the request doesn't have valid credentials.",
  }),
  account: Schema.Union([RootCallerAccountSchema, Schema.Null]).annotate({
    description:
      "Account that the caller is authenticated against. `null` when the request doesn't have valid credentials.",
  }),
  permissions: Schema.Array(Schema.String).annotate({
    description:
      "Names of the permissions granted to the caller, for example `transaction.read`. Empty when the request doesn't have valid credentials.",
  }),
}).annotate({ description: 'Information about the caller making this request.' })

export type RootCaller = Schema.Schema.Type<typeof RootCallerSchema>

export const RootContextSchema = Schema.Struct({
  api: RootApiSchema.annotate({
    description: 'Information about the Paddle API serving this request.',
  }),
  caller: RootCallerSchema.annotate({
    description: 'Information about the caller making this request.',
  }),
}).annotate({
  description:
    'Represents the API root entity, with information about the Paddle API and the caller making the request.',
})

export type RootContext = Schema.Schema.Type<typeof RootContextSchema>

export const DefaultTaxModeSchema = Schema.Literals([
  'exclusive',
  'inclusive',
  'location',
]).annotate({
  description:
    'Default setting of how tax is calculated for prices. Used when prices have a `tax_mode` of `account_setting`.',
})

export type DefaultTaxMode = Schema.Schema.Type<typeof DefaultTaxModeSchema>

export const StatementDescriptorNameSchema = Schema.String.check(
  Schema.isPattern(/^[A-Z\d ][A-Z\d. ]*[A-Z\d ]$/),
  Schema.makeFilter((input) => [...input].length >= 2, {
    expected: 'a string of at least 2 characters',
  }),
  Schema.makeFilter((input) => [...input].length <= 10, {
    expected: 'a string of at most 10 characters',
  }),
).annotate({
  description:
    "Name that appears on the customer's bank or card statement. 2-10 characters. May contain uppercase letters, digits, spaces, and dots; must contain at least one letter; dots can't be the first or last character.",
  jsonSchemaExamples: ['AEROEDIT'],
})

export type StatementDescriptorName = Schema.Schema.Type<typeof StatementDescriptorNameSchema>

export const StatementDescriptorPreviewSchema = Schema.StructWithRest(
  Schema.Struct({
    default: Schema.String.annotate({
      description:
        'Descriptor shown for most payments: the Paddle prefix followed directly by `name`.',
      jsonSchemaExamples: ['PADDLE.NET* AEROEDIT'],
      readOnly: true,
    }),
    paypal: Schema.String.annotate({
      description: 'Descriptor shown when the payment is made with PayPal.',
      jsonSchemaExamples: ['PAYPAL *PADDLE.NET'],
      readOnly: true,
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['default', 'paypal'].includes(key)),
    ),
  )
  .annotate({
    description: 'Descriptors a customer may see on their statement, composed by Paddle.',
  })

export type StatementDescriptorPreview = Schema.Schema.Type<typeof StatementDescriptorPreviewSchema>

export const StatementDescriptorSettingsSchema = Schema.Struct({
  name: StatementDescriptorNameSchema,
  preview: StatementDescriptorPreviewSchema.annotate({
    description:
      "What a customer sees on their statement. Set automatically by Paddle based on `name`.\n\nWhich value applies depends on how the customer pays, which isn't something you choose.",
    readOnly: true,
  }),
}).annotate({ description: 'Represents the statement descriptor settings for your account.' })

export type StatementDescriptorSettings = Schema.Schema.Type<
  typeof StatementDescriptorSettingsSchema
>

export const SimulationKindSchema = Schema.Literals(['single_event', 'scenario']).annotate({
  description: 'Type of simulation.',
  jsonSchemaExamples: ['single_event', 'scenario'],
})

export type SimulationKind = Schema.Schema.Type<typeof SimulationKindSchema>

export const SimulationTypeSchema = Schema.Struct({
  name: Schema.String.annotate({
    description:
      'Type of simulation sent by Paddle. Single event simulations are in the format `entity.event_type`; scenario simulations are in `snake_case`.',
    jsonSchemaExamples: ['subscription_creation', 'customer.created'],
  }),
  label: Schema.String.annotate({
    description:
      'Descriptive label for this simulation type. Typically gives more context about a scenario. Single event simulations are in the format `entity.event_type`.',
    jsonSchemaExamples: ['Subscription created from a checkout', 'customer.created'],
  }),
  description: Schema.String.annotate({
    description: 'Short description of this simulation type.',
    jsonSchemaExamples: ['`subscription.created` events occur when a subscription is created.'],
  }),
  group: Schema.String.annotate({
    description: 'Group for this simulation type. Typically the entity that this event relates to.',
    jsonSchemaExamples: ['Subscriptions'],
  }),
  type: SimulationKindSchema.annotate({ description: 'Type of simulation.' }),
  events: Schema.Array(EventTypeNameSchema).annotate({
    description: 'List of events that will be sent for this simulation type.',
  }),
}).annotate({ description: 'Represents a simulation type.', readOnly: true })

export type SimulationType = Schema.Schema.Type<typeof SimulationTypeSchema>

export const SimulationIdSchema = Schema.String.check(
  Schema.isPattern(/^ntfsim_[a-z\d]{26}$/),
).annotate({
  description: 'Unique Paddle ID for this simulation, prefixed with `ntfsim_`.',
  jsonSchemaExamples: ['ntfsim_01ghbkd0frb9k95cnhwd1bxpvk'],
  readOnly: true,
})

export type SimulationId = Schema.Schema.Type<typeof SimulationIdSchema>

export const SimulationPayloadSchema = Schema.StructWithRest(Schema.Struct({}), [
  Schema.Record(Schema.String, Schema.Unknown),
])
  .check(
    Schema.makeFilter((input) =>
      Object.values(input).every((value) => Schema.is(Schema.toEncoded(Schema.Unknown))(value)),
    ),
  )
  .annotate({
    description: 'Simulation payload. A JSON object that matches the schema for an event type.',
  })

export type SimulationPayload = Schema.Schema.Type<typeof SimulationPayloadSchema>

export const SimulationStandardEventsModelSchema = Schema.Struct({
  id: SimulationIdSchema,
  status: StatusSchema.pipe(Schema.withDecodingDefault(Effect.succeed('active'))),
  notification_setting_id: NotificationSettingIdSchema.annotate({
    description:
      'Paddle ID of the notification setting where this simulation is sent, prefixed with `ntfset_`.',
    readOnly: true,
  }),
  name: Schema.String.annotate({ description: 'Name of this simulation.' }),
  type: EventTypeNameSchema.annotate({
    description: 'Single event sent for this simulation, in the format `entity.event_type`.',
  }),
  payload: Schema.Union([SimulationPayloadSchema, Schema.Null]).annotate({
    description: 'Simulation payload.',
  }),
  config: Schema.Null.annotate({
    description: 'Configuration for scenario simulations. `null` for single events.',
  }),
  last_run_at: Schema.Union([TimestampSchema, Schema.Null]).annotate({
    description:
      'RFC 3339 datetime string of when this simulation was last run. `null` until run. Set automatically by Paddle.',
  }),
  created_at: CreatedAtSchema,
  updated_at: UpdatedAtSchema,
}).annotate({ description: 'Single event simulations play a single event.' })

export type SimulationStandardEventsModel = Schema.Schema.Type<
  typeof SimulationStandardEventsModelSchema
>

export const SimulationScenarioEventsTypeSchema = Schema.Literals([
  'subscription_creation',
  'subscription_renewal',
  'subscription_pause',
  'subscription_resume',
  'subscription_cancellation',
]).annotate({ description: 'Scenario for a simulation.' })

export type SimulationScenarioEventsType = Schema.Schema.Type<
  typeof SimulationScenarioEventsTypeSchema
>

export const SimulationConfigSubscriptionCancellationEntitiesSchema = Schema.Struct({
  subscription_id: Schema.Union([SubscriptionIdSchema, Schema.Null]).annotate({
    description:
      'Paddle ID of a subscription to simulate as canceled. Adds details of that subscription to webhook payloads.',
  }),
}).annotate({
  description:
    'Adds details of existing Paddle entities to webhook payloads sent in the simulation.',
})

export type SimulationConfigSubscriptionCancellationEntities = Schema.Schema.Type<
  typeof SimulationConfigSubscriptionCancellationEntitiesSchema
>

export const SimulationConfigSubscriptionCancellationOptionsEffectiveFromSchema = Schema.Literals([
  'next_billing_period',
  'immediately',
])

export type SimulationConfigSubscriptionCancellationOptionsEffectiveFrom = Schema.Schema.Type<
  typeof SimulationConfigSubscriptionCancellationOptionsEffectiveFromSchema
>

export const SimulationConfigSubscriptionCancellationOptionsSchema = Schema.Struct({
  effective_from: SimulationConfigSubscriptionCancellationOptionsEffectiveFromSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed('immediately')),
  ).annotate({
    description:
      'Determines which webhooks are sent based on when the subscription is paused or canceled. If omitted, defaults to `immediately`.',
  }),
  has_past_due_transaction: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'Whether a simulated subscription has a past due transaction (`true`) or not (`false`), which determines whether events occur for canceling past due transactions. If omitted, defaults to `false`.',
  }),
}).annotate({
  description: 'Options that determine which webhooks are sent as part of a simulation.',
})

export type SimulationConfigSubscriptionCancellationOptions = Schema.Schema.Type<
  typeof SimulationConfigSubscriptionCancellationOptionsSchema
>

export const SimulationConfigSubscriptionCancellationSchema = Schema.Struct({
  entities: SimulationConfigSubscriptionCancellationEntitiesSchema.annotate({
    description:
      'Adds details of existing Paddle entities to webhook payloads sent in the simulation.',
  }),
  options: SimulationConfigSubscriptionCancellationOptionsSchema.annotate({
    description: 'Options that determine which webhooks are sent as part of a simulation.',
  }),
}).annotate({ description: 'Configuration for subscription canceled simulations.' })

export type SimulationConfigSubscriptionCancellation = Schema.Schema.Type<
  typeof SimulationConfigSubscriptionCancellationSchema
>

export const SubscriptionItemWithPriceIdSchema = Schema.Struct({
  quantity: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
    description: 'Quantity to bill for.',
    jsonSchemaExamples: [5],
  }),
  price_id: PriceIdSchema.annotate({
    description: 'Paddle ID of an an existing catalog price to bill for.',
  }),
})

export type SubscriptionItemWithPriceId = Schema.Schema.Type<
  typeof SubscriptionItemWithPriceIdSchema
>

export const SimulationConfigEntitiesSubscriptionCreationSchema = Schema.Struct({
  customer_id: Schema.Union([CustomerIdSchema, Schema.Null]).annotate({
    description: 'Paddle ID of a customer. Adds customer details to webhook payloads.',
  }),
  address_id: Schema.Union([AddressIdSchema, Schema.Null]).annotate({
    description:
      'Paddle ID of an address. Adds address details to webhook payloads. Requires `customer_id`.',
  }),
  business_id: Schema.Union([BusinessIdSchema, Schema.Null]).annotate({
    description:
      'Paddle ID of a business. Adds business details to webhook payloads. Requires `customer_id`.',
  }),
  payment_method_id: Schema.Union([PaymentMethodIdSchema, Schema.Null]).annotate({
    description:
      'Paddle ID of a payment method. Adds payment method details to webhook payloads. Requires `customer_id`.',
  }),
  discount_id: Schema.Union([DiscountIdSchema, Schema.Null]).annotate({
    description:
      'Paddle ID of a discount. Adds discount details (including price calculations) to webhook payloads. Requires `items` or `transaction_id` for the discount to be applied.',
  }),
  transaction_id: Schema.Union([TransactionIdSchema, Schema.Null]).annotate({
    description: 'Paddle ID of a transaction. Bases the subscription on the transaction.',
  }),
  items: Schema.Union([Schema.Array(SubscriptionItemWithPriceIdSchema), Schema.Null]).annotate({
    description:
      "Items to include on the simulated subscription. Only existing products and prices can be simulated. Non-catalog items aren't supported. At least one recurring price must be provided.",
  }),
}).annotate({ description: 'Configuration resources for subscription creation simulations' })

export type SimulationConfigEntitiesSubscriptionCreation = Schema.Schema.Type<
  typeof SimulationConfigEntitiesSubscriptionCreationSchema
>

export const SimulationConfigSubscriptionCreationOptionsCustomerSimulatedAsSchema = Schema.Literals(
  ['new', 'existing_email_matched', 'existing_details_prefilled'],
)

export type SimulationConfigSubscriptionCreationOptionsCustomerSimulatedAs = Schema.Schema.Type<
  typeof SimulationConfigSubscriptionCreationOptionsCustomerSimulatedAsSchema
>

export const SimulationConfigSubscriptionCreationOptionsBusinessSimulatedAsSchema = Schema.Literals(
  ['not_provided', 'new', 'existing_details_prefilled'],
)

export type SimulationConfigSubscriptionCreationOptionsBusinessSimulatedAs = Schema.Schema.Type<
  typeof SimulationConfigSubscriptionCreationOptionsBusinessSimulatedAsSchema
>

export const SimulationConfigSubscriptionCreationOptionsDiscountSimulatedAsSchema = Schema.Literals(
  ['not_provided', 'prefilled', 'entered_by_customer'],
)

export type SimulationConfigSubscriptionCreationOptionsDiscountSimulatedAs = Schema.Schema.Type<
  typeof SimulationConfigSubscriptionCreationOptionsDiscountSimulatedAsSchema
>

export const SimulationConfigSubscriptionCreationOptionsSchema = Schema.Struct({
  customer_simulated_as: SimulationConfigSubscriptionCreationOptionsCustomerSimulatedAsSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed('new')),
  ).annotate({
    description:
      "Determines which webhooks are sent based on whether a new or existing customer subscribes, and how their details are entered if they're an existing customer. If omitted, defaults to `new`.",
  }),
  business_simulated_as: SimulationConfigSubscriptionCreationOptionsBusinessSimulatedAsSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed('not_provided')),
  ).annotate({
    description:
      'Determines which webhooks are sent based on whether a new, existing, or no business was provided. If omitted, defaults to `not_provided`.',
  }),
  discount_simulated_as: SimulationConfigSubscriptionCreationOptionsDiscountSimulatedAsSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed('not_provided')),
  ).annotate({
    description:
      "Determines which webhooks are sent based on whether a discount is used and how it's entered. If omitted, defaults to `not_provided`.",
  }),
}).annotate({ description: 'Options to configure subscription creation simulations.' })

export type SimulationConfigSubscriptionCreationOptions = Schema.Schema.Type<
  typeof SimulationConfigSubscriptionCreationOptionsSchema
>

export const SimulationConfigSubscriptionCreationSchema = Schema.Struct({
  entities: SimulationConfigEntitiesSubscriptionCreationSchema.annotate({
    description:
      'Adds details of existing Paddle entities to webhook payloads sent in the simulation.',
  }),
  options: SimulationConfigSubscriptionCreationOptionsSchema.annotate({
    description: 'Options that determine which webhooks are sent as part of a simulation.',
  }),
}).annotate({ description: 'Configuration for subscription creation simulations.' })

export type SimulationConfigSubscriptionCreation = Schema.Schema.Type<
  typeof SimulationConfigSubscriptionCreationSchema
>

export const SimulationConfigSubscriptionPauseEntitiesSchema = Schema.Struct({
  subscription_id: Schema.Union([SubscriptionIdSchema, Schema.Null]).annotate({
    description:
      'Paddle ID of a subscription to simulate as paused. Adds details of that subscription to webhook payloads.',
  }),
}).annotate({
  description:
    'Adds details of existing Paddle entities to webhook payloads sent in the simulation.',
})

export type SimulationConfigSubscriptionPauseEntities = Schema.Schema.Type<
  typeof SimulationConfigSubscriptionPauseEntitiesSchema
>

export const SimulationConfigSubscriptionPauseOptionsEffectiveFromSchema = Schema.Literals([
  'next_billing_period',
  'immediately',
])

export type SimulationConfigSubscriptionPauseOptionsEffectiveFrom = Schema.Schema.Type<
  typeof SimulationConfigSubscriptionPauseOptionsEffectiveFromSchema
>

export const SimulationConfigSubscriptionPauseOptionsSchema = Schema.Struct({
  effective_from: SimulationConfigSubscriptionPauseOptionsEffectiveFromSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed('immediately')),
  ).annotate({
    description:
      'Determines which webhooks are sent based on when the subscription is paused or canceled. If omitted, defaults to `immediately`.',
  }),
  has_past_due_transaction: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'Whether a simulated subscription has a past due transaction (`true`) or not (`false`), which determines whether events occur for canceling past due transactions. If omitted, defaults to `false`.',
  }),
}).annotate({
  description: 'Options that determine which webhooks are sent as part of a simulation.',
})

export type SimulationConfigSubscriptionPauseOptions = Schema.Schema.Type<
  typeof SimulationConfigSubscriptionPauseOptionsSchema
>

export const SimulationConfigSubscriptionPauseSchema = Schema.Struct({
  entities: SimulationConfigSubscriptionPauseEntitiesSchema.annotate({
    description:
      'Adds details of existing Paddle entities to webhook payloads sent in the simulation.',
  }),
  options: SimulationConfigSubscriptionPauseOptionsSchema.annotate({
    description: 'Options that determine which webhooks are sent as part of a simulation.',
  }),
}).annotate({ description: 'Configuration for subscription paused simulations.' })

export type SimulationConfigSubscriptionPause = Schema.Schema.Type<
  typeof SimulationConfigSubscriptionPauseSchema
>

export const SimulationConfigSubscriptionRenewalEntitiesSchema = Schema.Struct({
  subscription_id: Schema.Union([SubscriptionIdSchema, Schema.Null]).annotate({
    description:
      'Paddle ID of a subscription to simulate as renewed. Adds details of that subscription to webhook payloads.',
  }),
}).annotate({
  description:
    'Adds details of existing Paddle entities to webhook payloads sent in the simulation.',
})

export type SimulationConfigSubscriptionRenewalEntities = Schema.Schema.Type<
  typeof SimulationConfigSubscriptionRenewalEntitiesSchema
>

export const SimulationConfigOptionsPaymentPaymentOutcomeSchema = Schema.Literals([
  'success',
  'recovered_existing_payment_method',
  'recovered_updated_payment_method',
  'failed',
])

export type SimulationConfigOptionsPaymentPaymentOutcome = Schema.Schema.Type<
  typeof SimulationConfigOptionsPaymentPaymentOutcomeSchema
>

export const SimulationConfigOptionsPaymentDunningExhaustedActionSchema = Schema.Literals([
  'subscription_paused',
  'subscription_canceled',
])

export type SimulationConfigOptionsPaymentDunningExhaustedAction = Schema.Schema.Type<
  typeof SimulationConfigOptionsPaymentDunningExhaustedActionSchema
>

export const SimulationConfigOptionsPaymentSchema = Schema.Struct({
  payment_outcome: SimulationConfigOptionsPaymentPaymentOutcomeSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed('success')),
  ).annotate({
    description:
      'Determines which webhooks are sent based on the outcome of the payment. If omitted, defaults to `success`.',
  }),
  dunning_exhausted_action: Schema.Union([
    SimulationConfigOptionsPaymentDunningExhaustedActionSchema,
    Schema.Null,
  ])
    .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
    .annotate({
      description:
        'Determines which webhooks are sent based on what happens to the subscription when payment recovery attempts are exhausted. Only applies when `payment_outcome` is `failed`. If omitted, defaults to `null`.',
    }),
}).annotate({ description: 'Options to configure simulations based on the payment outcome.' })

export type SimulationConfigOptionsPayment = Schema.Schema.Type<
  typeof SimulationConfigOptionsPaymentSchema
>

export const SimulationConfigSubscriptionRenewalSchema = Schema.Struct({
  entities: SimulationConfigSubscriptionRenewalEntitiesSchema.annotate({
    description:
      'Adds details of existing Paddle entities to webhook payloads sent in the simulation.',
  }),
  options: SimulationConfigOptionsPaymentSchema.annotate({
    description: 'Options that determine which webhooks are sent as part of a simulation.',
  }),
}).annotate({ description: 'Configuration for subscription renewed simulations.' })

export type SimulationConfigSubscriptionRenewal = Schema.Schema.Type<
  typeof SimulationConfigSubscriptionRenewalSchema
>

export const SimulationConfigSubscriptionResumeEntitiesSchema = Schema.Struct({
  subscription_id: Schema.Union([SubscriptionIdSchema, Schema.Null]).annotate({
    description:
      'Paddle ID of a subscription to simulate as resumed. Adds details of that subscription to webhook payloads.',
  }),
}).annotate({
  description:
    'Adds details of existing Paddle entities to webhook payloads sent in the simulation.',
})

export type SimulationConfigSubscriptionResumeEntities = Schema.Schema.Type<
  typeof SimulationConfigSubscriptionResumeEntitiesSchema
>

export const SimulationConfigSubscriptionResumeSchema = Schema.Struct({
  entities: SimulationConfigSubscriptionResumeEntitiesSchema.annotate({
    description:
      'Adds details of existing Paddle entities to webhook payloads sent in the simulation.',
  }),
  options: SimulationConfigOptionsPaymentSchema.annotate({
    description: 'Options that determine which webhooks are sent as part of a simulation.',
  }),
}).annotate({ description: 'Configuration for subscription resumed simulations.' })

export type SimulationConfigSubscriptionResume = Schema.Schema.Type<
  typeof SimulationConfigSubscriptionResumeSchema
>

export const SimulationScenarioConfigSchema = Schema.Struct({
  subscription_cancellation: Schema.Union([
    SimulationConfigSubscriptionCancellationSchema,
    Schema.Null,
  ]),
  subscription_creation: Schema.Union([SimulationConfigSubscriptionCreationSchema, Schema.Null]),
  subscription_pause: Schema.Union([SimulationConfigSubscriptionPauseSchema, Schema.Null]),
  subscription_renewal: Schema.Union([SimulationConfigSubscriptionRenewalSchema, Schema.Null]),
  subscription_resume: Schema.Union([SimulationConfigSubscriptionResumeSchema, Schema.Null]),
}).annotate({
  description:
    'Configuration for this scenario simulation. Determines which granular flow is simulated and what entities are used to populate webhook payloads with.',
})

export type SimulationScenarioConfig = Schema.Schema.Type<typeof SimulationScenarioConfigSchema>

export const SimulationScenarioEventsModelSchema = Schema.Struct({
  id: SimulationIdSchema,
  status: StatusSchema.pipe(Schema.withDecodingDefault(Effect.succeed('active'))),
  notification_setting_id: NotificationSettingIdSchema.annotate({
    description:
      'Paddle ID of the notification setting where this simulation is sent, prefixed with `ntfset_`.',
    readOnly: true,
  }),
  name: Schema.String.annotate({ description: 'Name of this simulation.' }),
  type: SimulationScenarioEventsTypeSchema.annotate({
    description:
      'Scenario for this simulation. Scenario simulations play all events sent for a subscription lifecycle event.',
  }),
  payload: Schema.Null.annotate({ description: 'Simulation payload. `null` for scenarios.' }),
  config: Schema.Union([SimulationScenarioConfigSchema, Schema.Null]).annotate({
    description:
      'Configuration for this scenario simulation. Determines which granular flow is simulated and what entities are used to populate webhook payloads with.',
  }),
  last_run_at: Schema.Union([TimestampSchema, Schema.Null]).annotate({
    description:
      'RFC 3339 datetime string of when this simulation was last run. `null` until run. Set automatically by Paddle.',
  }),
  created_at: CreatedAtSchema,
  updated_at: UpdatedAtSchema,
}).annotate({
  description: 'Scenario simulations play all events sent for a subscription lifecycle event.',
})

export type SimulationScenarioEventsModel = Schema.Schema.Type<
  typeof SimulationScenarioEventsModelSchema
>

export const SimulationSchema = Schema.Union([
  SimulationStandardEventsModelSchema,
  SimulationScenarioEventsModelSchema,
]).annotate({ description: 'Represents a simulation entity.' })

export type Simulation = Schema.Schema.Type<typeof SimulationSchema>

export const SimulationStandardEventsCreateSchema = Schema.StructWithRest(
  Schema.Struct({
    notification_setting_id: NotificationSettingIdSchema.annotate({
      description:
        'Paddle ID of the notification setting where this simulation is sent, prefixed with `ntfset_`.',
    }),
    name: Schema.String.annotate({ description: 'Name of this simulation.' }),
    type: EventTypeNameSchema.annotate({
      description: 'Single event sent for this simulation, in the format `entity.event_type`.',
    }),
    payload: Schema.optionalKey(
      Schema.Union([SimulationPayloadSchema, Schema.Null]).annotate({
        description:
          'Simulation payload. Pass a JSON object that matches the schema for an event type to simulate a custom payload. If omitted, Paddle populates with a demo example.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['notification_setting_id', 'name', 'type', 'payload'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Represents a simulation entity for a single event when creating.' })

export type SimulationStandardEventsCreate = Schema.Schema.Type<
  typeof SimulationStandardEventsCreateSchema
>

export const SimulationConfigSubscriptionCancellationEntitiesCreateSchema = Schema.StructWithRest(
  Schema.Struct({
    subscription_id: Schema.optionalKey(
      Schema.Union([SubscriptionIdSchema, Schema.Null]).annotate({
        description:
          'Paddle ID of a subscription to simulate as canceled. Adds details of that subscription to webhook payloads.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['subscription_id'].includes(key)),
    ),
  )
  .annotate({
    description:
      'Adds details of existing Paddle entities to webhook payloads sent in the simulation.',
  })

export type SimulationConfigSubscriptionCancellationEntitiesCreate = Schema.Schema.Type<
  typeof SimulationConfigSubscriptionCancellationEntitiesCreateSchema
>

export const SimulationConfigSubscriptionCancellationOptionsCreateSchema = Schema.StructWithRest(
  Schema.Struct({
    effective_from: SimulationConfigSubscriptionCancellationOptionsEffectiveFromSchema.pipe(
      Schema.withDecodingDefault(Effect.succeed('immediately')),
    ).annotate({
      description:
        'Determines which webhooks are sent based on when the subscription is paused or canceled. If omitted, defaults to `immediately`.',
    }),
    has_past_due_transaction: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({
      description:
        'Whether a simulated subscription has a past due transaction (`true`) or not (`false`), which determines whether events occur for canceling past due transactions. If omitted, defaults to `false`.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['effective_from', 'has_past_due_transaction'].includes(key),
      ),
    ),
  )
  .annotate({
    description: 'Options that determine which webhooks are sent as part of a simulation.',
  })

export type SimulationConfigSubscriptionCancellationOptionsCreate = Schema.Schema.Type<
  typeof SimulationConfigSubscriptionCancellationOptionsCreateSchema
>

export const SimulationConfigSubscriptionCancellationConfigCreateSchema = Schema.StructWithRest(
  Schema.Struct({
    entities: Schema.optionalKey(
      SimulationConfigSubscriptionCancellationEntitiesCreateSchema.annotate({
        description:
          'Adds details of existing Paddle entities to webhook payloads sent in the simulation.',
      }),
    ),
    options: Schema.optionalKey(
      SimulationConfigSubscriptionCancellationOptionsCreateSchema.annotate({
        description: 'Options that determine which webhooks are sent as part of a simulation.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['entities', 'options'].includes(key)),
    ),
  )
  .annotate({ description: 'Configuration for subscription canceled simulations.' })

export type SimulationConfigSubscriptionCancellationConfigCreate = Schema.Schema.Type<
  typeof SimulationConfigSubscriptionCancellationConfigCreateSchema
>

export const SimulationConfigSubscriptionCancellationCreateSchema = Schema.StructWithRest(
  Schema.Struct({
    subscription_cancellation: Schema.optionalKey(
      SimulationConfigSubscriptionCancellationConfigCreateSchema,
    ),
    subscription_creation: Schema.optionalKey(Schema.Null.annotate({ readOnly: true })),
    subscription_pause: Schema.optionalKey(Schema.Null.annotate({ readOnly: true })),
    subscription_renewal: Schema.optionalKey(Schema.Null.annotate({ readOnly: true })),
    subscription_resume: Schema.optionalKey(Schema.Null.annotate({ readOnly: true })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'subscription_cancellation',
          'subscription_creation',
          'subscription_pause',
          'subscription_renewal',
          'subscription_resume',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Configuration for subscription canceled simulations.' })

export type SimulationConfigSubscriptionCancellationCreate = Schema.Schema.Type<
  typeof SimulationConfigSubscriptionCancellationCreateSchema
>

export const SimulationConfigEntitiesSubscriptionCreationNoPricesSchema = Schema.StructWithRest(
  Schema.Struct({
    customer_id: Schema.optionalKey(
      Schema.Union([CustomerIdSchema, Schema.Null]).annotate({
        description: 'Paddle ID of a customer. Adds customer details to webhook payloads.',
      }),
    ),
    address_id: Schema.optionalKey(
      Schema.Union([AddressIdSchema, Schema.Null]).annotate({
        description:
          'Paddle ID of an address. Adds address details to webhook payloads. Requires `customer_id`.',
      }),
    ),
    business_id: Schema.optionalKey(
      Schema.Union([BusinessIdSchema, Schema.Null]).annotate({
        description:
          'Paddle ID of a business. Adds business details to webhook payloads. Requires `customer_id`.',
      }),
    ),
    payment_method_id: Schema.optionalKey(
      Schema.Union([PaymentMethodIdSchema, Schema.Null]).annotate({
        description:
          'Paddle ID of a payment method. Adds payment method details to webhook payloads. Requires `customer_id`.',
      }),
    ),
    discount_id: Schema.optionalKey(
      Schema.Union([DiscountIdSchema, Schema.Null]).annotate({
        description: 'Paddle ID of an existing discount to apply to the simulated subscription.',
      }),
    ),
    items: Schema.optionalKey(
      Schema.Null.annotate({
        description:
          'Items for the simulated subscription. Only existing products and prices can be simulated. Non-catalog items are not supported',
      }),
    ),
    transaction_id: Schema.optionalKey(
      Schema.Null.annotate({
        description:
          'Paddle ID of an existing transaction. Simulates passing a transaction ID to Paddle.js.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'customer_id',
          'address_id',
          'business_id',
          'payment_method_id',
          'discount_id',
          'items',
          'transaction_id',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Configuration resources for subscription creation simulations' })

export type SimulationConfigEntitiesSubscriptionCreationNoPrices = Schema.Schema.Type<
  typeof SimulationConfigEntitiesSubscriptionCreationNoPricesSchema
>

export const SubscriptionItemCreateWithPriceIdSchema = Schema.Struct({
  quantity: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
    description: 'Quantity to bill for.',
    jsonSchemaExamples: [5],
  }),
  price_id: PriceIdSchema.annotate({
    description: 'Paddle ID of an an existing catalog price to bill for.',
  }),
})

export type SubscriptionItemCreateWithPriceId = Schema.Schema.Type<
  typeof SubscriptionItemCreateWithPriceIdSchema
>

export const SimulationConfigEntitiesSubscriptionCreationItemsSchema = Schema.StructWithRest(
  Schema.Struct({
    customer_id: Schema.optionalKey(
      Schema.Union([CustomerIdSchema, Schema.Null]).annotate({
        description: 'Paddle ID of a customer. Adds customer details to webhook payloads.',
      }),
    ),
    address_id: Schema.optionalKey(
      Schema.Union([AddressIdSchema, Schema.Null]).annotate({
        description:
          'Paddle ID of an address. Adds address details to webhook payloads. Requires `customer_id`.',
      }),
    ),
    business_id: Schema.optionalKey(
      Schema.Union([BusinessIdSchema, Schema.Null]).annotate({
        description:
          'Paddle ID of a business. Adds business details to webhook payloads. Requires `customer_id`.',
      }),
    ),
    payment_method_id: Schema.optionalKey(
      Schema.Union([PaymentMethodIdSchema, Schema.Null]).annotate({
        description:
          'Paddle ID of a payment method. Adds payment method details to webhook payloads. Requires `customer_id`.',
      }),
    ),
    discount_id: Schema.optionalKey(
      Schema.Union([DiscountIdSchema, Schema.Null]).annotate({
        description:
          'Paddle ID of a discount. Adds discount details (including price calculations) to webhook payloads. Requires `items` or `transaction_id` for the discount to be applied.',
      }),
    ),
    items: Schema.optionalKey(
      Schema.Array(SubscriptionItemCreateWithPriceIdSchema)
        .check(Schema.isMinLength(1), Schema.isMaxLength(100))
        .annotate({
          description:
            "Items to include on the simulated subscription. Only existing products and prices can be simulated. Non-catalog items aren't supported. At least one recurring price must be provided.",
        }),
    ),
    transaction_id: Schema.optionalKey(
      Schema.Null.annotate({
        description:
          'Paddle ID of an existing transaction. Simulates passing a transaction ID to Paddle.js.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'customer_id',
          'address_id',
          'business_id',
          'payment_method_id',
          'discount_id',
          'items',
          'transaction_id',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description: 'Configuration resources for subscription creation simulations with items',
  })

export type SimulationConfigEntitiesSubscriptionCreationItems = Schema.Schema.Type<
  typeof SimulationConfigEntitiesSubscriptionCreationItemsSchema
>

export const SimulationConfigEntitiesSubscriptionCreationTransactionSchema = Schema.StructWithRest(
  Schema.Struct({
    customer_id: Schema.optionalKey(
      Schema.Union([CustomerIdSchema, Schema.Null]).annotate({
        description: 'Paddle ID of a customer. Adds customer details to webhook payloads.',
      }),
    ),
    address_id: Schema.optionalKey(
      Schema.Union([AddressIdSchema, Schema.Null]).annotate({
        description:
          'Paddle ID of an address. Adds address details to webhook payloads. Requires `customer_id`.',
      }),
    ),
    business_id: Schema.optionalKey(
      Schema.Union([BusinessIdSchema, Schema.Null]).annotate({
        description:
          'Paddle ID of a business. Adds business details to webhook payloads. Requires `customer_id`.',
      }),
    ),
    payment_method_id: Schema.optionalKey(
      Schema.Union([PaymentMethodIdSchema, Schema.Null]).annotate({
        description:
          'Paddle ID of a payment method. Adds payment method details to webhook payloads. Requires `customer_id`.',
      }),
    ),
    discount_id: Schema.optionalKey(
      Schema.Union([DiscountIdSchema, Schema.Null]).annotate({
        description:
          'Paddle ID of a discount. Adds discount details (including price calculations) to webhook payloads. Requires `items` or `transaction_id` for the discount to be applied.',
      }),
    ),
    transaction_id: Schema.optionalKey(
      TransactionIdSchema.annotate({
        description: 'Paddle ID of a transaction. Bases the subscription from this transaction.',
      }),
    ),
    items: Schema.optionalKey(
      Schema.Null.annotate({
        description:
          "Items to include on the simulated subscription. Only existing products and prices can be simulated. Non-catalog items aren't supported. At least one recurring price must be provided.",
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'customer_id',
          'address_id',
          'business_id',
          'payment_method_id',
          'discount_id',
          'transaction_id',
          'items',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'Configuration resources for subscription creation simulations with existing transaction',
  })

export type SimulationConfigEntitiesSubscriptionCreationTransaction = Schema.Schema.Type<
  typeof SimulationConfigEntitiesSubscriptionCreationTransactionSchema
>

export const SimulationConfigSubscriptionCreationOptionsCreateSchema = Schema.StructWithRest(
  Schema.Struct({
    customer_simulated_as:
      SimulationConfigSubscriptionCreationOptionsCustomerSimulatedAsSchema.pipe(
        Schema.withDecodingDefault(Effect.succeed('new')),
      ).annotate({
        description:
          "Determines which webhooks are sent based on whether a new or existing customer subscribes, and how their details are entered if they're an existing customer. If omitted, defaults to `new`.",
      }),
    business_simulated_as:
      SimulationConfigSubscriptionCreationOptionsBusinessSimulatedAsSchema.pipe(
        Schema.withDecodingDefault(Effect.succeed('not_provided')),
      ).annotate({
        description:
          'Determines which webhooks are sent based on whether a new, existing, or no business was provided. If omitted, defaults to `not_provided`.',
      }),
    discount_simulated_as:
      SimulationConfigSubscriptionCreationOptionsDiscountSimulatedAsSchema.pipe(
        Schema.withDecodingDefault(Effect.succeed('not_provided')),
      ).annotate({
        description:
          "Determines which webhooks are sent based on whether a discount is used and how it's entered. If omitted, defaults to `not_provided`.",
      }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['customer_simulated_as', 'business_simulated_as', 'discount_simulated_as'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Options to configure subscription creation simulations.' })

export type SimulationConfigSubscriptionCreationOptionsCreate = Schema.Schema.Type<
  typeof SimulationConfigSubscriptionCreationOptionsCreateSchema
>

export const SimulationConfigSubscriptionCreationCreateSubscriptionCreationSchema =
  Schema.StructWithRest(
    Schema.Struct({
      entities: Schema.optionalKey(
        Schema.Union([
          SimulationConfigEntitiesSubscriptionCreationNoPricesSchema,
          SimulationConfigEntitiesSubscriptionCreationItemsSchema,
          SimulationConfigEntitiesSubscriptionCreationTransactionSchema,
        ]).annotate({
          description:
            'Adds details of existing Paddle entities to webhook payloads sent in the simulation.',
        }),
      ),
      options: Schema.optionalKey(
        SimulationConfigSubscriptionCreationOptionsCreateSchema.annotate({
          description: 'Options that determine which webhooks are sent as part of a simulation.',
        }),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  )
    .check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['entities', 'options'].includes(key)),
      ),
    )
    .annotate({ description: 'Configuration for subscription creation simulations.' })

export type SimulationConfigSubscriptionCreationCreateSubscriptionCreation = Schema.Schema.Type<
  typeof SimulationConfigSubscriptionCreationCreateSubscriptionCreationSchema
>

export const SimulationConfigSubscriptionCreationCreateSchema = Schema.StructWithRest(
  Schema.Struct({
    subscription_creation: Schema.optionalKey(
      SimulationConfigSubscriptionCreationCreateSubscriptionCreationSchema.annotate({
        description: 'Configuration for subscription creation simulations.',
      }),
    ),
    subscription_cancellation: Schema.optionalKey(Schema.Null.annotate({ readOnly: true })),
    subscription_pause: Schema.optionalKey(Schema.Null.annotate({ readOnly: true })),
    subscription_renewal: Schema.optionalKey(Schema.Null.annotate({ readOnly: true })),
    subscription_resume: Schema.optionalKey(Schema.Null.annotate({ readOnly: true })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'subscription_creation',
          'subscription_cancellation',
          'subscription_pause',
          'subscription_renewal',
          'subscription_resume',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Configuration for subscription creation simulations.' })

export type SimulationConfigSubscriptionCreationCreate = Schema.Schema.Type<
  typeof SimulationConfigSubscriptionCreationCreateSchema
>

export const SimulationConfigSubscriptionPauseEntitiesConfigCreateSchema = Schema.StructWithRest(
  Schema.Struct({
    subscription_id: Schema.optionalKey(
      Schema.Union([SubscriptionIdSchema, Schema.Null]).annotate({
        description:
          'Paddle ID of a subscription to simulate as paused. Adds details of that subscription to webhook payloads.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['subscription_id'].includes(key)),
    ),
  )
  .annotate({
    description:
      'Adds details of existing Paddle entities to webhook payloads sent in the simulation.',
  })

export type SimulationConfigSubscriptionPauseEntitiesConfigCreate = Schema.Schema.Type<
  typeof SimulationConfigSubscriptionPauseEntitiesConfigCreateSchema
>

export const SimulationConfigSubscriptionPauseOptionsConfigCreateSchema = Schema.StructWithRest(
  Schema.Struct({
    effective_from: SimulationConfigSubscriptionPauseOptionsEffectiveFromSchema.pipe(
      Schema.withDecodingDefault(Effect.succeed('immediately')),
    ).annotate({
      description:
        'Determines which webhooks are sent based on when the subscription is paused or canceled. If omitted, defaults to `immediately`.',
    }),
    has_past_due_transaction: Schema.Boolean.pipe(
      Schema.withDecodingDefault(Effect.succeed(false)),
    ).annotate({
      description:
        'Whether a simulated subscription has a past due transaction (`true`) or not (`false`), which determines whether events occur for canceling past due transactions. If omitted, defaults to `false`.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['effective_from', 'has_past_due_transaction'].includes(key),
      ),
    ),
  )
  .annotate({
    description: 'Options that determine which webhooks are sent as part of a simulation.',
  })

export type SimulationConfigSubscriptionPauseOptionsConfigCreate = Schema.Schema.Type<
  typeof SimulationConfigSubscriptionPauseOptionsConfigCreateSchema
>

export const SimulationConfigSubscriptionPauseConfigCreateSchema = Schema.StructWithRest(
  Schema.Struct({
    entities: Schema.optionalKey(
      SimulationConfigSubscriptionPauseEntitiesConfigCreateSchema.annotate({
        description:
          'Adds details of existing Paddle entities to webhook payloads sent in the simulation.',
      }),
    ),
    options: Schema.optionalKey(
      SimulationConfigSubscriptionPauseOptionsConfigCreateSchema.annotate({
        description: 'Options that determine which webhooks are sent as part of a simulation.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['entities', 'options'].includes(key)),
    ),
  )
  .annotate({ description: 'Configuration for subscription paused simulations.' })

export type SimulationConfigSubscriptionPauseConfigCreate = Schema.Schema.Type<
  typeof SimulationConfigSubscriptionPauseConfigCreateSchema
>

export const SimulationConfigSubscriptionPauseCreateSchema = Schema.StructWithRest(
  Schema.Struct({
    subscription_pause: Schema.optionalKey(SimulationConfigSubscriptionPauseConfigCreateSchema),
    subscription_cancellation: Schema.optionalKey(Schema.Null.annotate({ readOnly: true })),
    subscription_creation: Schema.optionalKey(Schema.Null.annotate({ readOnly: true })),
    subscription_renewal: Schema.optionalKey(Schema.Null.annotate({ readOnly: true })),
    subscription_resume: Schema.optionalKey(Schema.Null.annotate({ readOnly: true })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'subscription_pause',
          'subscription_cancellation',
          'subscription_creation',
          'subscription_renewal',
          'subscription_resume',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Configuration for subscription paused simulations.' })

export type SimulationConfigSubscriptionPauseCreate = Schema.Schema.Type<
  typeof SimulationConfigSubscriptionPauseCreateSchema
>

export const SimulationConfigSubscriptionRenewalCreateSubscriptionRenewalEntitiesSchema =
  Schema.StructWithRest(
    Schema.Struct({
      subscription_id: Schema.optionalKey(
        Schema.Union([SubscriptionIdSchema, Schema.Null]).annotate({
          description:
            'Paddle ID of a subscription to simulate as renewed. Adds details of that subscription to webhook payloads.',
        }),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  )
    .check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['subscription_id'].includes(key)),
      ),
    )
    .annotate({
      description:
        'Adds details of existing Paddle entities to webhook payloads sent in the simulation.',
    })

export type SimulationConfigSubscriptionRenewalCreateSubscriptionRenewalEntities =
  Schema.Schema.Type<
    typeof SimulationConfigSubscriptionRenewalCreateSubscriptionRenewalEntitiesSchema
  >

export const SimulationConfigOptionsPaymentSuccessPaymentOutcomeSchema = Schema.Literal('success')

export type SimulationConfigOptionsPaymentSuccessPaymentOutcome = Schema.Schema.Type<
  typeof SimulationConfigOptionsPaymentSuccessPaymentOutcomeSchema
>

export const SimulationConfigOptionsPaymentSuccessSchema = Schema.StructWithRest(
  Schema.Struct({
    payment_outcome: SimulationConfigOptionsPaymentSuccessPaymentOutcomeSchema.pipe(
      Schema.withDecodingDefault(Effect.succeed('success')),
    ).annotate({
      description:
        'Determines which webhooks are sent based on the outcome of the payment. If omitted, defaults to `success`.',
    }),
    dunning_exhausted_action: Schema.optionalKey(
      Schema.Null.annotate({
        description:
          'Determines which webhooks are sent based on what happens to the subscription when payment recovery attempts are exhausted. Only applies when `payment_outcome` is `failed`. If omitted, defaults to `null`.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['payment_outcome', 'dunning_exhausted_action'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Options for when the payment outcome is successful.' })

export type SimulationConfigOptionsPaymentSuccess = Schema.Schema.Type<
  typeof SimulationConfigOptionsPaymentSuccessSchema
>

export const SimulationConfigOptionsPaymentFailedPaymentOutcomeSchema = Schema.Literal('failed')

export type SimulationConfigOptionsPaymentFailedPaymentOutcome = Schema.Schema.Type<
  typeof SimulationConfigOptionsPaymentFailedPaymentOutcomeSchema
>

export const SimulationConfigOptionsPaymentFailedDunningExhaustedActionSchema = Schema.Literals([
  'subscription_paused',
  'subscription_canceled',
])

export type SimulationConfigOptionsPaymentFailedDunningExhaustedAction = Schema.Schema.Type<
  typeof SimulationConfigOptionsPaymentFailedDunningExhaustedActionSchema
>

export const SimulationConfigOptionsPaymentFailedSchema = Schema.StructWithRest(
  Schema.Struct({
    payment_outcome: Schema.optionalKey(
      SimulationConfigOptionsPaymentFailedPaymentOutcomeSchema.annotate({
        description:
          'Determines which webhooks are sent based on the outcome of the payment. If omitted, defaults to `success`.',
      }),
    ),
    dunning_exhausted_action: SimulationConfigOptionsPaymentFailedDunningExhaustedActionSchema.pipe(
      Schema.withDecodingDefault(Effect.succeed('subscription_canceled')),
    ).annotate({
      description:
        'Determines which webhooks are sent based on what happens to the subscription when payment recovery attempts are exhausted. If omitted, defaults to `subscription_canceled`.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['payment_outcome', 'dunning_exhausted_action'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Options for when the payment outcome is failed.' })

export type SimulationConfigOptionsPaymentFailed = Schema.Schema.Type<
  typeof SimulationConfigOptionsPaymentFailedSchema
>

export const SimulationConfigOptionsPaymentRecoveredExistingPaymentOutcomeSchema = Schema.Literal(
  'recovered_existing_payment_method',
)

export type SimulationConfigOptionsPaymentRecoveredExistingPaymentOutcome = Schema.Schema.Type<
  typeof SimulationConfigOptionsPaymentRecoveredExistingPaymentOutcomeSchema
>

export const SimulationConfigOptionsPaymentRecoveredExistingSchema = Schema.StructWithRest(
  Schema.Struct({
    payment_outcome: Schema.optionalKey(
      SimulationConfigOptionsPaymentRecoveredExistingPaymentOutcomeSchema.annotate({
        description:
          'Determines which webhooks are sent based on the outcome of the payment. If omitted, defaults to `success`.',
      }),
    ),
    dunning_exhausted_action: Schema.optionalKey(
      Schema.Null.annotate({
        description:
          'Determines which webhooks are sent based on what happens to the subscription when payment recovery attempts are exhausted. Only applies when `payment_outcome` is `failed`. If omitted, defaults to `null`.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['payment_outcome', 'dunning_exhausted_action'].includes(key),
      ),
    ),
  )
  .annotate({
    description: 'Options for when the payment is recovered from an existing payment method.',
  })

export type SimulationConfigOptionsPaymentRecoveredExisting = Schema.Schema.Type<
  typeof SimulationConfigOptionsPaymentRecoveredExistingSchema
>

export const SimulationConfigOptionsPaymentRecoveredUpdatedPaymentOutcomeSchema = Schema.Literal(
  'recovered_updated_payment_method',
)

export type SimulationConfigOptionsPaymentRecoveredUpdatedPaymentOutcome = Schema.Schema.Type<
  typeof SimulationConfigOptionsPaymentRecoveredUpdatedPaymentOutcomeSchema
>

export const SimulationConfigOptionsPaymentRecoveredUpdatedSchema = Schema.StructWithRest(
  Schema.Struct({
    payment_outcome: Schema.optionalKey(
      SimulationConfigOptionsPaymentRecoveredUpdatedPaymentOutcomeSchema.annotate({
        description:
          'Determines which webhooks are sent based on the outcome of the payment. If omitted, defaults to `success`.',
      }),
    ),
    dunning_exhausted_action: Schema.optionalKey(
      Schema.Null.annotate({
        description:
          'Determines which webhooks are sent based on what happens to the subscription when payment recovery attempts are exhausted. Only applies when `payment_outcome` is `failed`. If omitted, defaults to `null`.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['payment_outcome', 'dunning_exhausted_action'].includes(key),
      ),
    ),
  )
  .annotate({
    description: 'Options for when the payment is recovered from an updated payment method.',
  })

export type SimulationConfigOptionsPaymentRecoveredUpdated = Schema.Schema.Type<
  typeof SimulationConfigOptionsPaymentRecoveredUpdatedSchema
>

export const SimulationConfigSubscriptionRenewalCreateSubscriptionRenewalSchema =
  Schema.StructWithRest(
    Schema.Struct({
      entities: Schema.optionalKey(
        SimulationConfigSubscriptionRenewalCreateSubscriptionRenewalEntitiesSchema.annotate({
          description:
            'Adds details of existing Paddle entities to webhook payloads sent in the simulation.',
        }),
      ),
      options: Schema.optionalKey(
        Schema.Union([
          SimulationConfigOptionsPaymentSuccessSchema,
          SimulationConfigOptionsPaymentFailedSchema,
          SimulationConfigOptionsPaymentRecoveredExistingSchema,
          SimulationConfigOptionsPaymentRecoveredUpdatedSchema,
        ]).annotate({
          description: 'Options that determine which webhooks are sent as part of a simulation.',
        }),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  )
    .check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['entities', 'options'].includes(key)),
      ),
    )
    .annotate({ description: 'Configuration for subscription renewed simulations.' })

export type SimulationConfigSubscriptionRenewalCreateSubscriptionRenewal = Schema.Schema.Type<
  typeof SimulationConfigSubscriptionRenewalCreateSubscriptionRenewalSchema
>

export const SimulationConfigSubscriptionRenewalCreateSchema = Schema.StructWithRest(
  Schema.Struct({
    subscription_renewal: Schema.optionalKey(
      SimulationConfigSubscriptionRenewalCreateSubscriptionRenewalSchema.annotate({
        description: 'Configuration for subscription renewed simulations.',
      }),
    ),
    subscription_cancellation: Schema.optionalKey(Schema.Null.annotate({ readOnly: true })),
    subscription_creation: Schema.optionalKey(Schema.Null.annotate({ readOnly: true })),
    subscription_pause: Schema.optionalKey(Schema.Null.annotate({ readOnly: true })),
    subscription_resume: Schema.optionalKey(Schema.Null.annotate({ readOnly: true })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'subscription_renewal',
          'subscription_cancellation',
          'subscription_creation',
          'subscription_pause',
          'subscription_resume',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Configuration for subscription renewed simulations.' })

export type SimulationConfigSubscriptionRenewalCreate = Schema.Schema.Type<
  typeof SimulationConfigSubscriptionRenewalCreateSchema
>

export const SimulationConfigSubscriptionResumeCreateSubscriptionResumeEntitiesSchema =
  Schema.StructWithRest(
    Schema.Struct({
      subscription_id: Schema.optionalKey(
        Schema.Union([SubscriptionIdSchema, Schema.Null]).annotate({
          description:
            'Paddle ID of a subscription to simulate as resumed. Adds details of that subscription to webhook payloads.',
        }),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  )
    .check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['subscription_id'].includes(key)),
      ),
    )
    .annotate({
      description:
        'Adds details of existing Paddle entities to webhook payloads sent in the simulation.',
    })

export type SimulationConfigSubscriptionResumeCreateSubscriptionResumeEntities = Schema.Schema.Type<
  typeof SimulationConfigSubscriptionResumeCreateSubscriptionResumeEntitiesSchema
>

export const SimulationConfigSubscriptionResumeCreateSubscriptionResumeSchema =
  Schema.StructWithRest(
    Schema.Struct({
      entities: Schema.optionalKey(
        SimulationConfigSubscriptionResumeCreateSubscriptionResumeEntitiesSchema.annotate({
          description:
            'Adds details of existing Paddle entities to webhook payloads sent in the simulation.',
        }),
      ),
      options: Schema.optionalKey(
        Schema.Union([
          SimulationConfigOptionsPaymentSuccessSchema,
          SimulationConfigOptionsPaymentFailedSchema,
          SimulationConfigOptionsPaymentRecoveredExistingSchema,
          SimulationConfigOptionsPaymentRecoveredUpdatedSchema,
        ]).annotate({
          description: 'Options that determine which webhooks are sent as part of a simulation.',
        }),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  )
    .check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['entities', 'options'].includes(key)),
      ),
    )
    .annotate({ description: 'Configuration for subscription resumed simulations.' })

export type SimulationConfigSubscriptionResumeCreateSubscriptionResume = Schema.Schema.Type<
  typeof SimulationConfigSubscriptionResumeCreateSubscriptionResumeSchema
>

export const SimulationConfigSubscriptionResumeCreateSchema = Schema.StructWithRest(
  Schema.Struct({
    subscription_resume: Schema.optionalKey(
      SimulationConfigSubscriptionResumeCreateSubscriptionResumeSchema.annotate({
        description: 'Configuration for subscription resumed simulations.',
      }),
    ),
    subscription_cancellation: Schema.optionalKey(Schema.Null.annotate({ readOnly: true })),
    subscription_creation: Schema.optionalKey(Schema.Null.annotate({ readOnly: true })),
    subscription_pause: Schema.optionalKey(Schema.Null.annotate({ readOnly: true })),
    subscription_renewal: Schema.optionalKey(Schema.Null.annotate({ readOnly: true })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'subscription_resume',
          'subscription_cancellation',
          'subscription_creation',
          'subscription_pause',
          'subscription_renewal',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Configuration for subscription resumed simulations.' })

export type SimulationConfigSubscriptionResumeCreate = Schema.Schema.Type<
  typeof SimulationConfigSubscriptionResumeCreateSchema
>

export const SimulationScenarioCreateConfigSchema = Schema.Union([
  SimulationConfigSubscriptionCancellationCreateSchema,
  SimulationConfigSubscriptionCreationCreateSchema,
  SimulationConfigSubscriptionPauseCreateSchema,
  SimulationConfigSubscriptionRenewalCreateSchema,
  SimulationConfigSubscriptionResumeCreateSchema,
]).annotate({
  description:
    'Configuration for this scenario simulation. Use to simulate more granular flows and populate payloads with your own entity data.',
})

export type SimulationScenarioCreateConfig = Schema.Schema.Type<
  typeof SimulationScenarioCreateConfigSchema
>

export const SimulationScenarioEventsCreateSchema = Schema.StructWithRest(
  Schema.Struct({
    notification_setting_id: NotificationSettingIdSchema.annotate({
      description:
        'Paddle ID of the notification setting where this simulation is sent, prefixed with `ntfset_`.',
    }),
    name: Schema.String.annotate({ description: 'Name of this simulation.' }),
    type: SimulationScenarioEventsTypeSchema.annotate({
      description:
        'Scenario for this simulation. Scenario simulations play all events sent for a subscription lifecycle event.',
    }),
    config: Schema.optionalKey(
      SimulationScenarioCreateConfigSchema.annotate({
        description:
          'Configuration for this scenario simulation. Use to simulate more granular flows and populate payloads with your own entity data. If omitted, Paddle simulates the default scenario flow and populates payloads with demo examples.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['notification_setting_id', 'name', 'type', 'config'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Represents a simulation entity for a scenario when creating.' })

export type SimulationScenarioEventsCreate = Schema.Schema.Type<
  typeof SimulationScenarioEventsCreateSchema
>

export const SimulationCreateSchema = Schema.Union([
  SimulationStandardEventsCreateSchema,
  SimulationScenarioEventsCreateSchema,
]).annotate({ description: 'Represents a simulation entity when creating.' })

export type SimulationCreate = Schema.Schema.Type<typeof SimulationCreateSchema>

export const SimulationStandardEventsUpdateSchema = Schema.StructWithRest(
  Schema.Struct({
    notification_setting_id: Schema.optionalKey(
      NotificationSettingIdSchema.annotate({
        description:
          'Paddle ID of the notification setting where this simulation is sent, prefixed with `ntfset_`.',
      }),
    ),
    name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of this simulation.' })),
    status: Schema.optionalKey(StatusSchema),
    type: Schema.optionalKey(
      EventTypeNameSchema.annotate({
        description: 'Single event sent for this simulation, in the format `entity.event_type`.',
      }),
    ),
    payload: Schema.optionalKey(
      Schema.Union([SimulationPayloadSchema, Schema.Null]).annotate({
        description:
          'Simulation payload. Pass a JSON object that matches the schema for an event type to simulate a custom payload. Set to `null` to clear and populate with a demo example.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['notification_setting_id', 'name', 'status', 'type', 'payload'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Represents a simulation entity for a single event when updating.' })

export type SimulationStandardEventsUpdate = Schema.Schema.Type<
  typeof SimulationStandardEventsUpdateSchema
>

export const SimulationScenarioEventsUpdateSchema = Schema.StructWithRest(
  Schema.Struct({
    notification_setting_id: Schema.optionalKey(
      NotificationSettingIdSchema.annotate({
        description:
          'Paddle ID of the notification setting where this simulation is sent, prefixed with `ntfset_`.',
      }),
    ),
    name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of this simulation.' })),
    status: Schema.optionalKey(StatusSchema),
    type: Schema.optionalKey(
      SimulationScenarioEventsTypeSchema.annotate({
        description:
          'Scenario for this simulation. Scenario simulations play all events sent for a subscription lifecycle event.',
      }),
    ),
    config: Schema.optionalKey(
      SimulationScenarioCreateConfigSchema.annotate({
        description:
          'Configuration for this scenario simulation. Use to simulate more granular flows and populate payloads with your own entity data. If omitted, Paddle simulates the default scenario flow and populates payloads with demo examples.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['notification_setting_id', 'name', 'status', 'type', 'config'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Represents a simulation entity for a scenario when updating.' })

export type SimulationScenarioEventsUpdate = Schema.Schema.Type<
  typeof SimulationScenarioEventsUpdateSchema
>

export const SimulationUpdateSchema = Schema.Union([
  SimulationStandardEventsUpdateSchema,
  SimulationScenarioEventsUpdateSchema,
]).annotate({ description: 'Represents a simulation entity when updating.' })

export type SimulationUpdate = Schema.Schema.Type<typeof SimulationUpdateSchema>

export const SimulationsRunIncludeEnumSchema = Schema.Literal('events')

export type SimulationsRunIncludeEnum = Schema.Schema.Type<typeof SimulationsRunIncludeEnumSchema>

export const SimulationRunIdSchema = Schema.String.check(
  Schema.isPattern(/^ntfsimrun_[a-z\d]{26}$/),
).annotate({
  description: 'Unique Paddle ID for this simulation run, prefixed with `ntfsimrun_`.',
  jsonSchemaExamples: ['ntfsimrun_01ghbkd0frb9k95cnhwd1bxpvk'],
  readOnly: true,
})

export type SimulationRunId = Schema.Schema.Type<typeof SimulationRunIdSchema>

export const SimulationRunStatusSchema = Schema.Literals([
  'pending',
  'completed',
  'canceled',
]).annotate({ description: 'Status of this simulation run.', readOnly: true })

export type SimulationRunStatus = Schema.Schema.Type<typeof SimulationRunStatusSchema>

export const SimulationEventIdSchema = Schema.String.check(
  Schema.isPattern(/^ntfsimevt_[a-z\d]{26}$/),
).annotate({
  description: 'Unique Paddle ID for this simulation event, prefixed with `ntfsimevt_`.',
  jsonSchemaExamples: ['ntfsimevt_01hvg8ykjrcdr4jvv9rqcbkhfa'],
  readOnly: true,
})

export type SimulationEventId = Schema.Schema.Type<typeof SimulationEventIdSchema>

export const SimulationEventStatusSchema = Schema.Literals([
  'pending',
  'success',
  'failed',
  'aborted',
]).annotate({ description: 'Status of this simulation run log.' })

export type SimulationEventStatus = Schema.Schema.Type<typeof SimulationEventStatusSchema>

export const SimulationEventRequestSchema = Schema.Struct({
  body: Schema.String.annotate({ description: 'Request body sent by Paddle.', readOnly: true }),
}).annotate({
  description: 'Information about the request. Sent by Paddle as part of the simulation.',
})

export type SimulationEventRequest = Schema.Schema.Type<typeof SimulationEventRequestSchema>

export const SimulationEventResponseSchema = Schema.Struct({
  body: Schema.String.annotate({
    description: 'Response body sent by the responding server. May be empty for success responses.',
    readOnly: true,
  }),
  status_code: Schema.Number.annotate({
    description: 'HTTP status code sent by the responding server.',
    readOnly: true,
  }),
}).annotate({
  description:
    'Information about the response. Sent by the responding server for the notification setting.',
})

export type SimulationEventResponse = Schema.Schema.Type<typeof SimulationEventResponseSchema>

export const SimulationEventSchema = Schema.Struct({
  id: SimulationEventIdSchema.annotate({ readOnly: true }),
  status: SimulationEventStatusSchema.annotate({ readOnly: true }),
  event_type: EventTypeNameSchema.annotate({ readOnly: true }),
  payload: SimulationPayloadSchema.annotate({
    description:
      'Simulation payload. Pass a JSON object that matches the schema for an event type to simulate a custom payload. If omitted, Paddle populates with a demo example.',
    readOnly: true,
  }),
  request: Schema.Union([SimulationEventRequestSchema, Schema.Null]).annotate({
    description: 'Information about the request. Sent by Paddle as part of the simulation.',
  }),
  response: Schema.Union([SimulationEventResponseSchema, Schema.Null]).annotate({
    description:
      'Information about the response. Sent by the responding server for the notification setting.',
  }),
  created_at: CreatedAtSchema.annotate({ readOnly: true }),
  updated_at: UpdatedAtSchema.annotate({ readOnly: true }),
}).annotate({ description: 'Represents a simulation event.' })

export type SimulationEvent = Schema.Schema.Type<typeof SimulationEventSchema>

export const SimulationRunSingleEventIncludesModelSchema = Schema.Struct({
  id: SimulationRunIdSchema.annotate({ readOnly: true }),
  status: SimulationRunStatusSchema,
  created_at: CreatedAtSchema.annotate({ readOnly: true }),
  updated_at: UpdatedAtSchema.annotate({ readOnly: true }),
  type: EventTypeNameSchema.annotate({
    description: 'Single event sent for this simulation, in the format `entity.event_type`.',
  }),
  events: Schema.optionalKey(
    Schema.Array(SimulationEventSchema).annotate({
      description:
        'Events associated with this simulation run. Paddle creates a list of events for each simulation runs. Returned when the\n`include` parameter is used with the `events` value.',
    }),
  ),
}).annotate({ description: 'Single event simulations play a single event.' })

export type SimulationRunSingleEventIncludesModel = Schema.Schema.Type<
  typeof SimulationRunSingleEventIncludesModelSchema
>

export const SimulationRunScenarioIncludesModelSchema = Schema.Struct({
  id: SimulationRunIdSchema.annotate({ readOnly: true }),
  status: SimulationRunStatusSchema,
  created_at: CreatedAtSchema.annotate({ readOnly: true }),
  updated_at: UpdatedAtSchema.annotate({ readOnly: true }),
  type: SimulationScenarioEventsTypeSchema.annotate({
    description:
      'Scenario for this simulation. Scenario simulations play all events sent for a subscription lifecycle event.',
  }),
  events: Schema.optionalKey(
    Schema.Array(SimulationEventSchema).annotate({
      description:
        'Events associated with this simulation run. Paddle creates a list of events for each simulation runs. Returned when the\n`include` parameter is used with the `events` value.',
    }),
  ),
}).annotate({
  description: 'Scenario simulations play all events sent for a subscription lifecycle event.',
})

export type SimulationRunScenarioIncludesModel = Schema.Schema.Type<
  typeof SimulationRunScenarioIncludesModelSchema
>

export const SimulationRunIncludesSchema = Schema.Union([
  SimulationRunSingleEventIncludesModelSchema,
  SimulationRunScenarioIncludesModelSchema,
]).annotate({ description: 'Represents a simulation run entity.' })

export type SimulationRunIncludes = Schema.Schema.Type<typeof SimulationRunIncludesSchema>

export const SimulationRunSingleEventModelSchema = Schema.Struct({
  id: SimulationRunIdSchema.annotate({ readOnly: true }),
  status: SimulationRunStatusSchema,
  created_at: CreatedAtSchema.annotate({ readOnly: true }),
  updated_at: UpdatedAtSchema.annotate({ readOnly: true }),
  type: EventTypeNameSchema.annotate({
    description: 'Single event sent for this simulation, in the format `entity.event_type`.',
  }),
}).annotate({ description: 'Single event simulations play a single event.' })

export type SimulationRunSingleEventModel = Schema.Schema.Type<
  typeof SimulationRunSingleEventModelSchema
>

export const SimulationRunScenarioModelSchema = Schema.Struct({
  id: SimulationRunIdSchema.annotate({ readOnly: true }),
  status: SimulationRunStatusSchema,
  created_at: CreatedAtSchema.annotate({ readOnly: true }),
  updated_at: UpdatedAtSchema.annotate({ readOnly: true }),
  type: SimulationScenarioEventsTypeSchema.annotate({
    description:
      'Scenario for this simulation. Scenario simulations play all events sent for a subscription lifecycle event.',
  }),
}).annotate({
  description: 'Scenario simulations play all events sent for a subscription lifecycle event.',
})

export type SimulationRunScenarioModel = Schema.Schema.Type<typeof SimulationRunScenarioModelSchema>

export const SimulationRunSchema = Schema.Union([
  SimulationRunSingleEventModelSchema,
  SimulationRunScenarioModelSchema,
]).annotate({ description: 'Represents a simulation run entity.' })

export type SimulationRun = Schema.Schema.Type<typeof SimulationRunSchema>

export const StatementDescriptorSettingsUpdateSchema = Schema.Struct({
  name: Schema.optionalKey(StatementDescriptorNameSchema),
}).annotate({
  description: 'Represents the statement descriptor settings for your account when updating them.',
})

export type StatementDescriptorSettingsUpdate = Schema.Schema.Type<
  typeof StatementDescriptorSettingsUpdateSchema
>

export const SubscriptionHistoryActionQuerySchema = Schema.Literals([
  'subscription_activated',
  'subscription_address_updated',
  'subscription_billing_cycle_updated',
  'subscription_billing_date_updated',
  'subscription_billing_details_updated',
  'subscription_business_added',
  'subscription_business_removed',
  'subscription_business_updated',
  'subscription_canceled',
  'subscription_collection_mode_updated',
  'subscription_consent_requirement_granted',
  'subscription_created',
  'subscription_currency_updated',
  'subscription_custom_data_updated',
  'subscription_customer_updated',
  'subscription_discount_added',
  'subscription_discount_expired',
  'subscription_discount_removed',
  'subscription_item_added',
  'subscription_item_quantity_updated',
  'subscription_item_removed',
  'subscription_one_off_charge_applied',
  'subscription_past_due',
  'subscription_paused',
  'subscription_payment_attempted',
  'subscription_payment_method_added',
  'subscription_payment_method_removed',
  'subscription_payment_method_updated',
  'subscription_renewed',
  'subscription_resumed',
  'subscription_scheduled_change_added',
  'subscription_scheduled_change_removed',
  'subscription_scheduled_change_updated',
]).annotate({ description: 'Used to filter subscription history entries by action type.' })

export type SubscriptionHistoryActionQuery = Schema.Schema.Type<
  typeof SubscriptionHistoryActionQuerySchema
>

export const SubscriptionHistorySourceQuerySchema = Schema.Literals([
  'system',
  'api',
  'dashboard',
  'customer_portal',
  'support_bot',
  'retain',
  'checkout',
  'external_provider',
  'paddle_classic',
  'unknown',
])

export type SubscriptionHistorySourceQuery = Schema.Schema.Type<
  typeof SubscriptionHistorySourceQuerySchema
>

export const SubscriptionHistoryActorTypeQuerySchema = Schema.Literals([
  'customer',
  'user',
  'api_key',
  'paddle_staff',
  'publisher',
  'system',
])

export type SubscriptionHistoryActorTypeQuery = Schema.Schema.Type<
  typeof SubscriptionHistoryActorTypeQuerySchema
>

export const SubscriptionHistoryReasonQuerySchema = Schema.Literals([
  'cardless_trial_ended',
  'import_issue',
  'missing_consent',
  'seller_request',
  'customer_request',
  'chargeback',
  'eu_withdrawal',
])

export type SubscriptionHistoryReasonQuery = Schema.Schema.Type<
  typeof SubscriptionHistoryReasonQuerySchema
>

export const SubscriptionHistoryIdSchema = Schema.String.check(
  Schema.isPattern(/^subhis_[a-z\d]{26}$/),
).annotate({
  description: 'Unique Paddle ID for this subscription history entry, prefixed with `subhis_`.',
  jsonSchemaExamples: ['subhis_01kagxfkdpvsdvnm7xw4avwvsp'],
})

export type SubscriptionHistoryId = Schema.Schema.Type<typeof SubscriptionHistoryIdSchema>

export const SubscriptionHistoryGroupIdSchema = Schema.String.check(
  Schema.isPattern(/^subhisgrp_[a-z\d]{26}$/),
).annotate({
  description:
    'Unique Paddle ID for this subscription history group. History entries that occurred at the same time, as part of the same request, share the same group ID. Prefixed with `subhisgrp_`.',
  jsonSchemaExamples: ['subhisgrp_01kagxffkcme9fhd6srqgkmssd'],
})

export type SubscriptionHistoryGroupId = Schema.Schema.Type<typeof SubscriptionHistoryGroupIdSchema>

export const ActionSourceSchema = Schema.Literals([
  'system',
  'api',
  'dashboard',
  'customer_portal',
  'support_bot',
  'retain',
  'checkout',
  'external_provider',
  'paddle_classic',
  'unknown',
]).annotate({ description: 'Where the entry originated from.' })

export type ActionSource = Schema.Schema.Type<typeof ActionSourceSchema>

export const ActorTypeSchema = Schema.Literals([
  'customer',
  'user',
  'api_key',
  'paddle_staff',
  'publisher',
  'system',
]).annotate({ description: 'The type of actor that performed this action.' })

export type ActorType = Schema.Schema.Type<typeof ActorTypeSchema>

export const ActorSchema = Schema.Struct({
  type: ActorTypeSchema.annotate({ description: 'The type of actor that performed this action.' }),
  id: Schema.Union([Schema.String, Schema.Null]).annotate({
    description:
      "The ID of the actor in relation to the `type`. `null` where the type of actor doesn't have an ID.",
  }),
}).annotate({ description: 'Details about the actor that performed an action.' })

export type Actor = Schema.Schema.Type<typeof ActorSchema>

export const SubscriptionHistoryReasonEnumSchema = Schema.Literals([
  'cardless_trial_ended',
  'import_issue',
  'missing_consent',
  'seller_request',
  'customer_request',
  'chargeback',
  'eu_withdrawal',
]).annotate({ description: 'Why the entry was created. Only applicable to certain actions.' })

export type SubscriptionHistoryReasonEnum = Schema.Schema.Type<
  typeof SubscriptionHistoryReasonEnumSchema
>

export const SubscriptionHistoryReasonSchema = Schema.Union([
  SubscriptionHistoryReasonEnumSchema,
  Schema.Null,
]).annotate({
  description: 'Why the entry was created. Only applicable to certain actions; `null` otherwise.',
})

export type SubscriptionHistoryReason = Schema.Schema.Type<typeof SubscriptionHistoryReasonSchema>

export const StatusSubscriptionSchema = Schema.Literals([
  'active',
  'canceled',
  'past_due',
  'paused',
  'trialing',
]).annotate({
  description:
    'Status of this subscription. Set automatically by Paddle. Use the pause subscription or cancel subscription operations to change.',
  readOnly: true,
})

export type StatusSubscription = Schema.Schema.Type<typeof StatusSubscriptionSchema>

export const SubscriptionHistoryDetailSubscriptionActivatedSchema = Schema.Struct({
  action: Schema.Literal('subscription_activated').annotate({
    description: 'What happened on the subscription.',
  }),
  status: StatusSubscriptionSchema.annotate({
    description: 'Status of the subscription after activation.',
  }),
  first_billed_at: Schema.Union([TimestampSchema, Schema.Null]).annotate({
    description:
      'RFC 3339 datetime string of when the subscription was first billed. `null` when the subscription has never been billed — for example, an imported subscription recovering from `past_due`.',
  }),
  next_billed_at: Schema.Union([TimestampSchema, Schema.Null]).annotate({
    description:
      'RFC 3339 datetime string of when the subscription was next scheduled to be billed at the time of activation. `null` when the subscription has no next billing date — for example, a recovered `past_due` subscription that is scheduled to cancel or pause.',
  }),
  current_billing_period: TimePeriodSchema.annotate({
    description: 'Billing period of the subscription at the time of activation.',
  }),
  transaction_id: TransactionIdSchema.annotate({
    description:
      'Paddle ID of the transaction that activated the subscription, prefixed with `txn_`.',
  }),
}).annotate({ description: 'Details specific to `subscription_activated` actions.' })

export type SubscriptionHistoryDetailSubscriptionActivated = Schema.Schema.Type<
  typeof SubscriptionHistoryDetailSubscriptionActivatedSchema
>

export const SubscriptionHistoryDetailSubscriptionAddressUpdatedSchema = Schema.Struct({
  action: Schema.Literal('subscription_address_updated').annotate({
    description: 'What happened on the subscription.',
  }),
  address: AddressSchema.annotate({
    description:
      'Updated address against the subscription. This is what the address was changed to.',
  }),
}).annotate({ description: 'Details specific to `subscription_address_updated` actions.' })

export type SubscriptionHistoryDetailSubscriptionAddressUpdated = Schema.Schema.Type<
  typeof SubscriptionHistoryDetailSubscriptionAddressUpdatedSchema
>

export const SubscriptionHistoryDetailSubscriptionBillingCycleUpdatedSchema = Schema.Struct({
  action: Schema.Literal('subscription_billing_cycle_updated').annotate({
    description: 'What happened on the subscription.',
  }),
  billing_cycle: DurationSchema.annotate({
    description:
      'Updated billing cycle of the subscription. This is what the billing cycle was changed to.',
  }),
  current_billing_period: TimePeriodSchema.annotate({
    description: 'Billing period of the subscription after the billing cycle was updated.',
  }),
  next_billed_at: Schema.Union([TimestampSchema, Schema.Null]).annotate({
    description:
      'RFC 3339 datetime string of when the subscription was next scheduled to be billed after the billing cycle was updated. `null` if the subscription has no next billing date (for example, paused without a scheduled resume).',
  }),
}).annotate({ description: 'Details specific to `subscription_billing_cycle_updated` actions.' })

export type SubscriptionHistoryDetailSubscriptionBillingCycleUpdated = Schema.Schema.Type<
  typeof SubscriptionHistoryDetailSubscriptionBillingCycleUpdatedSchema
>

export const SubscriptionUpdateProrationBillingModeSchema = Schema.Literals([
  'prorated_immediately',
  'prorated_next_billing_period',
  'full_immediately',
  'full_next_billing_period',
  'do_not_bill',
]).annotate({
  description:
    'How Paddle should handle proration calculation for changes made to a subscription or its items. Required when making\nchanges that impact billing.\n\nFor automatically-collected subscriptions, responses may take longer than usual if a proration billing mode that\ncollects for payment immediately is used.',
})

export type SubscriptionUpdateProrationBillingMode = Schema.Schema.Type<
  typeof SubscriptionUpdateProrationBillingModeSchema
>

export const SubscriptionHistoryDetailSubscriptionBillingDateUpdatedSchema = Schema.Struct({
  action: Schema.Literal('subscription_billing_date_updated').annotate({
    description: 'What happened on the subscription.',
  }),
  next_billed_at: Schema.Union([TimestampSchema, Schema.Null]).annotate({
    description:
      'RFC 3339 datetime string of the updated billing date. `null` when the subscription has no upcoming billing date, for example when a scheduled pause or cancellation means it will not be billed again.',
  }),
  current_billing_period: TimePeriodSchema.annotate({
    description: 'Billing period of the subscription after the billing date was updated.',
  }),
  transaction_id: Schema.Union([TransactionIdSchema, Schema.Null]).annotate({
    description:
      'Paddle ID of the transaction created as a result of the billing date change, prefixed with `txn_`. `null` if no transaction was created.',
  }),
  proration_billing_mode: SubscriptionUpdateProrationBillingModeSchema.annotate({
    description: 'How proration was calculated for this billing date change.',
  }),
}).annotate({ description: 'Details specific to `subscription_billing_date_updated` actions.' })

export type SubscriptionHistoryDetailSubscriptionBillingDateUpdated = Schema.Schema.Type<
  typeof SubscriptionHistoryDetailSubscriptionBillingDateUpdatedSchema
>

export const SubscriptionHistoryDetailSubscriptionBillingDetailsUpdatedSchema = Schema.Struct({
  action: Schema.Literal('subscription_billing_details_updated').annotate({
    description: 'What happened on the subscription.',
  }),
  billing_details: BillingDetailsSchema.annotate({
    description:
      'Updated billing details on the subscription. This is what the billing details were changed to.',
  }),
}).annotate({ description: 'Details specific to `subscription_billing_details_updated` actions.' })

export type SubscriptionHistoryDetailSubscriptionBillingDetailsUpdated = Schema.Schema.Type<
  typeof SubscriptionHistoryDetailSubscriptionBillingDetailsUpdatedSchema
>

export const SubscriptionHistoryDetailSubscriptionBusinessAddedSchema = Schema.Struct({
  action: Schema.Literal('subscription_business_added').annotate({
    description: 'What happened on the subscription.',
  }),
  business: BusinessSchema.annotate({ description: 'New business on the subscription.' }),
}).annotate({ description: 'Details specific to `subscription_business_added` actions.' })

export type SubscriptionHistoryDetailSubscriptionBusinessAdded = Schema.Schema.Type<
  typeof SubscriptionHistoryDetailSubscriptionBusinessAddedSchema
>

export const SubscriptionHistoryDetailSubscriptionBusinessRemovedSchema = Schema.Struct({
  action: Schema.Literal('subscription_business_removed').annotate({
    description: 'What happened on the subscription.',
  }),
  business: BusinessSchema.annotate({
    description: 'Business that was removed from the subscription.',
  }),
}).annotate({ description: 'Details specific to `subscription_business_removed` actions.' })

export type SubscriptionHistoryDetailSubscriptionBusinessRemoved = Schema.Schema.Type<
  typeof SubscriptionHistoryDetailSubscriptionBusinessRemovedSchema
>

export const SubscriptionHistoryDetailSubscriptionBusinessUpdatedSchema = Schema.Struct({
  action: Schema.Literal('subscription_business_updated').annotate({
    description: 'What happened on the subscription.',
  }),
  business: BusinessSchema.annotate({
    description: 'Updated business on the subscription. This is what the business was changed to.',
  }),
}).annotate({ description: 'Details specific to `subscription_business_updated` actions.' })

export type SubscriptionHistoryDetailSubscriptionBusinessUpdated = Schema.Schema.Type<
  typeof SubscriptionHistoryDetailSubscriptionBusinessUpdatedSchema
>

export const SubscriptionHistoryCanceledEffectiveFromSchema = Schema.Literals([
  'immediately',
  'next_billing_period',
]).annotate({ description: 'When the subscription cancellation took effect.' })

export type SubscriptionHistoryCanceledEffectiveFrom = Schema.Schema.Type<
  typeof SubscriptionHistoryCanceledEffectiveFromSchema
>

export const SubscriptionHistoryDetailSubscriptionCanceledSchema = Schema.Struct({
  action: Schema.Literal('subscription_canceled').annotate({
    description: 'What happened on the subscription.',
  }),
  effective_from: Schema.Union([
    SubscriptionHistoryCanceledEffectiveFromSchema,
    Schema.Null,
  ]).annotate({
    description: 'Whether the subscription was canceled immediately, or scheduled to cancel.',
  }),
}).annotate({ description: 'Details specific to `subscription_canceled` actions.' })

export type SubscriptionHistoryDetailSubscriptionCanceled = Schema.Schema.Type<
  typeof SubscriptionHistoryDetailSubscriptionCanceledSchema
>

export const SubscriptionHistoryDetailSubscriptionCollectionModeUpdatedSchema = Schema.Struct({
  action: Schema.Literal('subscription_collection_mode_updated').annotate({
    description: 'What happened on the subscription.',
  }),
  collection_mode: CollectionModeSchema.annotate({
    description:
      'How payment is collected for this subscription. This is what the collection mode was changed to.',
  }),
}).annotate({ description: 'Details specific to `subscription_collection_mode_updated` actions.' })

export type SubscriptionHistoryDetailSubscriptionCollectionModeUpdated = Schema.Schema.Type<
  typeof SubscriptionHistoryDetailSubscriptionCollectionModeUpdatedSchema
>

export const SubscriptionHistoryDetailSubscriptionConsentRequirementGrantedSchema = Schema.Struct({
  action: Schema.Literal('subscription_consent_requirement_granted').annotate({
    description: 'What happened on the subscription.',
  }),
  consent_requirement: SubscriptionConsentRequirementSchema.annotate({
    description: 'Details about the consent requirement that was granted.',
  }),
}).annotate({
  description: 'Details specific to `subscription_consent_requirement_granted` actions.',
})

export type SubscriptionHistoryDetailSubscriptionConsentRequirementGranted = Schema.Schema.Type<
  typeof SubscriptionHistoryDetailSubscriptionConsentRequirementGrantedSchema
>

export const SubscriptionHistoryDetailItemSchema = Schema.Struct({
  price: PriceSchema.annotate({ description: 'Price on the subscription.' }),
  quantity: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Quantity of the item on the subscription at the time of the history entry.',
  }),
}).annotate({
  description: 'Represents a change to an item on the subscription at the time of a history entry.',
})

export type SubscriptionHistoryDetailItem = Schema.Schema.Type<
  typeof SubscriptionHistoryDetailItemSchema
>

export const SubscriptionHistoryDiscountTypeSchema = Schema.Literals([
  'recurring',
  'one-off',
]).annotate({ description: 'The type of discount.' })

export type SubscriptionHistoryDiscountType = Schema.Schema.Type<
  typeof SubscriptionHistoryDiscountTypeSchema
>

export const SubscriptionHistoryDiscountSchema = Schema.Struct({
  discount: DiscountSchema.annotate({ description: 'Discount on the subscription.' }),
  type: SubscriptionHistoryDiscountTypeSchema.annotate({ description: 'The type of discount.' }),
  starts_at: TimestampSchema.annotate({
    description:
      'RFC 3339 datetime string of when the discount is effective from on the subscription.',
  }),
  ends_at: Schema.Union([TimestampSchema, Schema.Null]).annotate({
    description:
      'RFC 3339 datetime string of when the discount stops being effective on the subscription. `null` if the discount does not have an end date.',
  }),
}).annotate({
  description: 'Details of a discount on a subscription at the time of a history entry.',
})

export type SubscriptionHistoryDiscount = Schema.Schema.Type<
  typeof SubscriptionHistoryDiscountSchema
>

export const SubscriptionHistoryDetailSubscriptionCreatedSchema = Schema.Struct({
  action: Schema.Literal('subscription_created').annotate({
    description: 'What happened on the subscription.',
  }),
  status: Schema.Union([StatusSubscriptionSchema, Schema.Null]).annotate({
    description:
      "Status of the subscription when it was created. `null` if created before history recording began and this couldn't be determined.",
  }),
  collection_mode: Schema.Union([CollectionModeSchema, Schema.Null]).annotate({
    description: 'The collection mode of the subscription when it was created.',
  }),
  billing_details: Schema.Union([BillingDetailsSchema, Schema.Null]).annotate({
    description:
      'Details for invoicing. Only returned for manually-collected subscriptions (`collection_mode: manual`).',
  }),
  customer: Schema.Union([CustomerSchema, Schema.Null]).annotate({
    description: 'Customer for the subscription when it was created.',
  }),
  address: Schema.Union([AddressSchema, Schema.Null]).annotate({
    description: 'Address for the subscription when it was created.',
  }),
  business: Schema.Union([BusinessSchema, Schema.Null]).annotate({
    description: 'Business for the subscription when it was created.',
  }),
  currency_code: Schema.Union([CurrencyCodeSchema, Schema.Null]).annotate({
    description:
      'Supported three-letter ISO 4217 currency code of the subscription when it was created.',
  }),
  current_billing_period: Schema.Union([TimePeriodSchema, Schema.Null]).annotate({
    description: 'Current billing period of the subscription when it was created.',
  }),
  billing_cycle: Schema.Union([DurationSchema, Schema.Null]).annotate({
    description: 'Billing cycle of the subscription when it was created.',
  }),
  items: Schema.Union([Schema.Array(SubscriptionHistoryDetailItemSchema), Schema.Null]).annotate({
    description: 'Items on the subscription when it was created.',
  }),
  custom_data: Schema.Union([CustomDataSchema, Schema.Null]).annotate({
    description: 'Custom data of the subscription when it was created.',
  }),
  discount: Schema.Union([SubscriptionHistoryDiscountSchema, Schema.Null]).annotate({
    description: 'Discount attached to the subscription when it was created.',
  }),
  has_payment_method: Schema.Union([Schema.Boolean, Schema.Null]).annotate({
    description:
      "Whether the subscription had a payment method when it was created. `null` if this couldn't be determined.",
  }),
}).annotate({ description: 'Details specific to `subscription_created` actions.' })

export type SubscriptionHistoryDetailSubscriptionCreated = Schema.Schema.Type<
  typeof SubscriptionHistoryDetailSubscriptionCreatedSchema
>

export const SubscriptionHistoryDetailSubscriptionCurrencyUpdatedSchema = Schema.Struct({
  action: Schema.Literal('subscription_currency_updated').annotate({
    description: 'What happened on the subscription.',
  }),
  currency_code: CurrencyCodeSchema.annotate({
    description:
      'Updated three-letter ISO 4217 currency code for the currency on this subscription. This is what the currency was changed to.',
  }),
}).annotate({ description: 'Details specific to `subscription_currency_updated` actions.' })

export type SubscriptionHistoryDetailSubscriptionCurrencyUpdated = Schema.Schema.Type<
  typeof SubscriptionHistoryDetailSubscriptionCurrencyUpdatedSchema
>

export const SubscriptionHistoryDetailSubscriptionCustomDataUpdatedSchema = Schema.Struct({
  action: Schema.Literal('subscription_custom_data_updated').annotate({
    description: 'What happened on the subscription.',
  }),
  custom_data: Schema.Union([CustomDataSchema, Schema.Null]).annotate({
    description:
      'Updated custom data on the subscription. `null` if custom data was removed. This is what the custom data was changed to.',
  }),
}).annotate({ description: 'Details specific to `subscription_custom_data_updated` actions.' })

export type SubscriptionHistoryDetailSubscriptionCustomDataUpdated = Schema.Schema.Type<
  typeof SubscriptionHistoryDetailSubscriptionCustomDataUpdatedSchema
>

export const SubscriptionHistoryDetailSubscriptionCustomerUpdatedSchema = Schema.Struct({
  action: Schema.Literal('subscription_customer_updated').annotate({
    description: 'What happened on the subscription.',
  }),
  customer: CustomerSchema.annotate({
    description: 'Updated customer on the subscription. This is what the customer was changed to.',
  }),
}).annotate({ description: 'Details specific to `subscription_customer_updated` actions.' })

export type SubscriptionHistoryDetailSubscriptionCustomerUpdated = Schema.Schema.Type<
  typeof SubscriptionHistoryDetailSubscriptionCustomerUpdatedSchema
>

export const SubscriptionHistoryDetailSubscriptionDiscountAddedSchema = Schema.Struct({
  action: Schema.Literal('subscription_discount_added').annotate({
    description: 'What happened on the subscription.',
  }),
  discount: SubscriptionHistoryDiscountSchema.annotate({
    description: 'Discount added to the subscription.',
  }),
}).annotate({ description: 'Details specific to `subscription_discount_added` actions.' })

export type SubscriptionHistoryDetailSubscriptionDiscountAdded = Schema.Schema.Type<
  typeof SubscriptionHistoryDetailSubscriptionDiscountAddedSchema
>

export const SubscriptionHistoryDetailSubscriptionDiscountExpiredSchema = Schema.Struct({
  action: Schema.Literal('subscription_discount_expired').annotate({
    description: 'What happened on the subscription.',
  }),
  discount: SubscriptionHistoryDiscountSchema.annotate({
    description:
      'Discount that expired on the subscription. `ends_at` reflects when the discount stopped being effective on the subscription. This is the discount that was removed.',
  }),
}).annotate({
  description:
    'Details specific to `subscription_discount_expired` actions. Recorded when a discount is no longer eligible — for example, when the maximum number of billing periods for the discount has been reached.',
})

export type SubscriptionHistoryDetailSubscriptionDiscountExpired = Schema.Schema.Type<
  typeof SubscriptionHistoryDetailSubscriptionDiscountExpiredSchema
>

export const SubscriptionHistoryDetailSubscriptionDiscountRemovedSchema = Schema.Struct({
  action: Schema.Literal('subscription_discount_removed').annotate({
    description: 'What happened on the subscription.',
  }),
  discount: SubscriptionHistoryDiscountSchema.annotate({
    description: 'Discount removed from the subscription.',
  }),
}).annotate({ description: 'Details specific to `subscription_discount_removed` actions.' })

export type SubscriptionHistoryDetailSubscriptionDiscountRemoved = Schema.Schema.Type<
  typeof SubscriptionHistoryDetailSubscriptionDiscountRemovedSchema
>

export const SubscriptionHistoryItemUpdateSummarySchema = Schema.Struct({
  quantity_delta: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'Signed change in quantity. Positive when the quantity increased (or an item was added), negative when the quantity decreased (or an item was removed).',
  }),
}).annotate({
  description:
    'Summary of a quantitative change to an item on a subscription, including the direction and magnitude of the change.',
})

export type SubscriptionHistoryItemUpdateSummary = Schema.Schema.Type<
  typeof SubscriptionHistoryItemUpdateSummarySchema
>

export const SubscriptionOnPaymentFailureSchema = Schema.Literals([
  'prevent_change',
  'apply_change',
]).annotate({
  description:
    'How Paddle should handle changes made to a subscription or its items if the payment fails during update. If omitted, defaults to `prevent_change`.',
})

export type SubscriptionOnPaymentFailure = Schema.Schema.Type<
  typeof SubscriptionOnPaymentFailureSchema
>

export const SubscriptionHistoryDetailSubscriptionItemAddedSchema = Schema.Struct({
  action: Schema.Literal('subscription_item_added').annotate({
    description: 'What happened on the subscription.',
  }),
  price: PriceSchema.annotate({
    description: 'Price of the item that was added to the subscription.',
  }),
  quantity: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Quantity of the item on the subscription after being added.',
  }),
  update_summary: SubscriptionHistoryItemUpdateSummarySchema.annotate({
    description:
      'Summary of the quantity change. For a new item, `quantity_delta` matches the resulting `quantity` since the previous quantity was zero.',
  }),
  proration_billing_mode: SubscriptionUpdateProrationBillingModeSchema.annotate({
    description: 'How Paddle calculated proration for the item added.',
  }),
  on_payment_failure: SubscriptionOnPaymentFailureSchema.annotate({
    description: 'How Paddle handled payment failure for the operation.',
  }),
  transaction_id: Schema.Union([TransactionIdSchema, Schema.Null]).annotate({
    description:
      'Paddle ID of the transaction created as a result of the item being added, prefixed with `txn_`. `null` if no transaction was created.',
  }),
}).annotate({ description: 'Details specific to `subscription_item_added` actions.' })

export type SubscriptionHistoryDetailSubscriptionItemAdded = Schema.Schema.Type<
  typeof SubscriptionHistoryDetailSubscriptionItemAddedSchema
>

export const SubscriptionHistoryDetailSubscriptionItemQuantityUpdatedSchema = Schema.Struct({
  action: Schema.Literal('subscription_item_quantity_updated').annotate({
    description: 'What happened on the subscription.',
  }),
  price: PriceSchema.annotate({ description: 'Price of the item where the quantity was updated.' }),
  quantity: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total quantity of the item on the subscription after the change.',
  }),
  update_summary: SubscriptionHistoryItemUpdateSummarySchema.annotate({
    description:
      'Summary of the quantity change. `quantity_delta` is positive when the quantity increased, negative when it decreased.',
  }),
  proration_billing_mode: SubscriptionUpdateProrationBillingModeSchema.annotate({
    description: 'How Paddle calculated proration for the quantity change.',
  }),
  on_payment_failure: SubscriptionOnPaymentFailureSchema.annotate({
    description: 'How Paddle handled payment failure for the operation.',
  }),
  transaction_id: Schema.Union([TransactionIdSchema, Schema.Null]).annotate({
    description:
      'Paddle ID of the transaction created as a result of the quantity change, prefixed with `txn_`. `null` if no transaction was created.',
  }),
}).annotate({ description: 'Details specific to `subscription_item_quantity_updated` actions.' })

export type SubscriptionHistoryDetailSubscriptionItemQuantityUpdated = Schema.Schema.Type<
  typeof SubscriptionHistoryDetailSubscriptionItemQuantityUpdatedSchema
>

export const SubscriptionHistoryDetailSubscriptionItemRemovedSchema = Schema.Struct({
  action: Schema.Literal('subscription_item_removed').annotate({
    description: 'What happened on the subscription.',
  }),
  price: PriceSchema.annotate({
    description: 'Price of the item that was removed from the subscription.',
  }),
  quantity: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'Quantity of the item on the subscription after the removal. Always `0` since the item no longer exists on the subscription.',
  }),
  update_summary: SubscriptionHistoryItemUpdateSummarySchema.annotate({
    description:
      'Summary of the quantity change. `quantity_delta` is negative, reflecting the amount removed.',
  }),
  proration_billing_mode: SubscriptionUpdateProrationBillingModeSchema.annotate({
    description: 'How Paddle calculated proration for the item removal.',
  }),
  on_payment_failure: SubscriptionOnPaymentFailureSchema.annotate({
    description: 'How Paddle handled payment failure for the operation.',
  }),
  transaction_id: Schema.Union([TransactionIdSchema, Schema.Null]).annotate({
    description:
      'Paddle ID of the transaction created as a result of the item being removed, prefixed with `txn_`. `null` if no transaction was created.',
  }),
}).annotate({ description: 'Details specific to `subscription_item_removed` actions.' })

export type SubscriptionHistoryDetailSubscriptionItemRemoved = Schema.Schema.Type<
  typeof SubscriptionHistoryDetailSubscriptionItemRemovedSchema
>

export const SubscriptionHistoryOneOffChargeAppliedEffectiveFromSchema = Schema.Literals([
  'immediately',
  'next_billing_period',
]).annotate({ description: 'When the customer was or will be billed for the one-off charge.' })

export type SubscriptionHistoryOneOffChargeAppliedEffectiveFrom = Schema.Schema.Type<
  typeof SubscriptionHistoryOneOffChargeAppliedEffectiveFromSchema
>

export const SubscriptionHistoryDetailSubscriptionOneOffChargeAppliedSchema = Schema.Struct({
  action: Schema.Literal('subscription_one_off_charge_applied').annotate({
    description: 'What happened on the subscription.',
  }),
  effective_from: SubscriptionHistoryOneOffChargeAppliedEffectiveFromSchema.annotate({
    description: 'When the customer was billed for the one-off charge.',
  }),
  items: Schema.Array(SubscriptionHistoryDetailItemSchema).annotate({
    description: 'Items that were charged as part of the one-off charge.',
  }),
  on_payment_failure: SubscriptionOnPaymentFailureSchema.annotate({
    description: 'How Paddle handled payment failure for the one-off charge.',
  }),
  transaction_id: Schema.Union([TransactionIdSchema, Schema.Null]).annotate({
    description:
      'Paddle ID of the transaction created for the one-off charge, prefixed with `txn_`. `null` if no transaction was created.',
  }),
}).annotate({ description: 'Details specific to `subscription_one_off_charge_applied` actions.' })

export type SubscriptionHistoryDetailSubscriptionOneOffChargeApplied = Schema.Schema.Type<
  typeof SubscriptionHistoryDetailSubscriptionOneOffChargeAppliedSchema
>

export const SubscriptionHistoryDetailSubscriptionPastDueSchema = Schema.Struct({
  action: Schema.Literal('subscription_past_due').annotate({
    description: 'What happened on the subscription.',
  }),
  status: StatusSubscriptionSchema.annotate({
    description: 'The status of the subscription after becoming past due.',
  }),
  transaction_id: TransactionIdSchema.annotate({
    description: 'Paddle ID of the failed transaction, prefixed with `txn_`.',
  }),
}).annotate({ description: 'Details specific to `subscription_past_due` actions.' })

export type SubscriptionHistoryDetailSubscriptionPastDue = Schema.Schema.Type<
  typeof SubscriptionHistoryDetailSubscriptionPastDueSchema
>

export const SubscriptionHistoryPausedEffectiveFromSchema = Schema.Literals([
  'immediately',
  'next_billing_period',
]).annotate({ description: 'When the subscription pause took effect.' })

export type SubscriptionHistoryPausedEffectiveFrom = Schema.Schema.Type<
  typeof SubscriptionHistoryPausedEffectiveFromSchema
>

export const SubscriptionHistoryDetailSubscriptionPausedSchema = Schema.Struct({
  action: Schema.Literal('subscription_paused').annotate({
    description: 'What happened on the subscription.',
  }),
  effective_from: SubscriptionHistoryPausedEffectiveFromSchema.annotate({
    description: 'Whether the subscription was paused immediately, or scheduled to pause.',
  }),
  status: StatusSubscriptionSchema.annotate({
    description: 'The status of the subscription after pausing.',
  }),
}).annotate({ description: 'Details specific to `subscription_paused` actions.' })

export type SubscriptionHistoryDetailSubscriptionPaused = Schema.Schema.Type<
  typeof SubscriptionHistoryDetailSubscriptionPausedSchema
>

export const SubscriptionHistoryPaymentAttemptedOperationSchema = Schema.Literals([
  'subscription_update',
  'subscription_one_off_charge',
  'subscription_activate',
]).annotate({ description: 'The operation that triggered the failed payment attempt.' })

export type SubscriptionHistoryPaymentAttemptedOperation = Schema.Schema.Type<
  typeof SubscriptionHistoryPaymentAttemptedOperationSchema
>

export const SubscriptionHistoryDetailSubscriptionPaymentAttemptedSchema = Schema.Struct({
  action: Schema.Literal('subscription_payment_attempted').annotate({
    description: 'What happened on the subscription.',
  }),
  operation: SubscriptionHistoryPaymentAttemptedOperationSchema.annotate({
    description:
      'Operation that resulted in the failed payment attempt. Use the related transaction ID to get the full details of the attempted change.',
  }),
  transaction_id: TransactionIdSchema.annotate({
    description: 'Paddle ID of the failed transaction, prefixed with `txn_`.',
  }),
}).annotate({
  description:
    'Details specific to `subscription_payment_attempted` actions. Recorded when a payment attempt fails for an operation that attempts a payment, like a subscription update or one-time charge. Successful payment outcomes are captured by the relevant action, like `subscription_item_added`, `subscription_one_off_charge_applied`, or `subscription_activated`.',
})

export type SubscriptionHistoryDetailSubscriptionPaymentAttempted = Schema.Schema.Type<
  typeof SubscriptionHistoryDetailSubscriptionPaymentAttemptedSchema
>

export const SubscriptionHistoryDetailSubscriptionPaymentMethodAddedSchema = Schema.Struct({
  action: Schema.Literal('subscription_payment_method_added').annotate({
    description: 'What happened on the subscription.',
  }),
}).annotate({ description: 'Details specific to `subscription_payment_method_added` actions.' })

export type SubscriptionHistoryDetailSubscriptionPaymentMethodAdded = Schema.Schema.Type<
  typeof SubscriptionHistoryDetailSubscriptionPaymentMethodAddedSchema
>

export const SubscriptionHistoryDetailSubscriptionPaymentMethodRemovedSchema = Schema.Struct({
  action: Schema.Literal('subscription_payment_method_removed').annotate({
    description: 'What happened on the subscription.',
  }),
}).annotate({ description: 'Details specific to `subscription_payment_method_removed` actions.' })

export type SubscriptionHistoryDetailSubscriptionPaymentMethodRemoved = Schema.Schema.Type<
  typeof SubscriptionHistoryDetailSubscriptionPaymentMethodRemovedSchema
>

export const SubscriptionHistoryDetailSubscriptionPaymentMethodUpdatedSchema = Schema.Struct({
  action: Schema.Literal('subscription_payment_method_updated').annotate({
    description: 'What happened on the subscription.',
  }),
}).annotate({ description: 'Details specific to `subscription_payment_method_updated` actions.' })

export type SubscriptionHistoryDetailSubscriptionPaymentMethodUpdated = Schema.Schema.Type<
  typeof SubscriptionHistoryDetailSubscriptionPaymentMethodUpdatedSchema
>

export const SubscriptionHistoryDetailSubscriptionRenewedSchema = Schema.Struct({
  action: Schema.Literal('subscription_renewed').annotate({
    description: 'What happened on the subscription.',
  }),
  next_billed_at: TimestampSchema.annotate({
    description:
      'RFC 3339 datetime string of when the subscription was next scheduled to be billed after this renewal.',
  }),
  current_billing_period: TimePeriodSchema.annotate({
    description: 'Billing period of the subscription after renewal.',
  }),
  transaction_id: TransactionIdSchema.annotate({
    description: 'Paddle ID of the transaction created for this renewal, prefixed with `txn_`.',
  }),
}).annotate({ description: 'Details specific to `subscription_renewed` actions.' })

export type SubscriptionHistoryDetailSubscriptionRenewed = Schema.Schema.Type<
  typeof SubscriptionHistoryDetailSubscriptionRenewedSchema
>

export const SubscriptionOnResumeSchema = Schema.Literals([
  'continue_existing_billing_period',
  'start_new_billing_period',
]).annotate({
  description:
    'How Paddle should set the billing period for the subscription when resuming. If omitted, defaults to `start_new_billing_period`.',
})

export type SubscriptionOnResume = Schema.Schema.Type<typeof SubscriptionOnResumeSchema>

export const SubscriptionHistoryDetailSubscriptionResumedSchema = Schema.Struct({
  action: Schema.Literal('subscription_resumed').annotate({
    description: 'What happened on the subscription.',
  }),
  status: StatusSubscriptionSchema.annotate({
    description: 'The status of the subscription after resuming.',
  }),
  on_resume: SubscriptionOnResumeSchema.annotate({
    description:
      'How the subscription was resumed. Indicates whether a new billing period was started or the existing one continued.',
  }),
}).annotate({ description: 'Details specific to `subscription_resumed` actions.' })

export type SubscriptionHistoryDetailSubscriptionResumed = Schema.Schema.Type<
  typeof SubscriptionHistoryDetailSubscriptionResumedSchema
>

export const SubscriptionHistoryDetailSubscriptionScheduledChangeAddedSchema = Schema.Struct({
  action: Schema.Literal('subscription_scheduled_change_added').annotate({
    description: 'What happened on the subscription.',
  }),
  scheduled_change: SubscriptionScheduledChangeSchema.annotate({
    description: 'Details of the scheduled change that was added to the subscription.',
  }),
}).annotate({ description: 'Details specific to `subscription_scheduled_change_added` actions.' })

export type SubscriptionHistoryDetailSubscriptionScheduledChangeAdded = Schema.Schema.Type<
  typeof SubscriptionHistoryDetailSubscriptionScheduledChangeAddedSchema
>

export const SubscriptionHistoryDetailSubscriptionScheduledChangeRemovedSchema = Schema.Struct({
  action: Schema.Literal('subscription_scheduled_change_removed').annotate({
    description: 'What happened on the subscription.',
  }),
  scheduled_change: SubscriptionScheduledChangeSchema.annotate({
    description: 'Details of the scheduled change that was removed from the subscription.',
  }),
}).annotate({ description: 'Details specific to `subscription_scheduled_change_removed` actions.' })

export type SubscriptionHistoryDetailSubscriptionScheduledChangeRemoved = Schema.Schema.Type<
  typeof SubscriptionHistoryDetailSubscriptionScheduledChangeRemovedSchema
>

export const SubscriptionHistoryDetailSubscriptionScheduledChangeUpdatedSchema = Schema.Struct({
  action: Schema.Literal('subscription_scheduled_change_updated').annotate({
    description: 'What happened on the subscription.',
  }),
  scheduled_change: SubscriptionScheduledChangeSchema.annotate({
    description:
      'Details of the updated scheduled change on the subscription. This is what the scheduled change was changed to.',
  }),
}).annotate({ description: 'Details specific to `subscription_scheduled_change_updated` actions.' })

export type SubscriptionHistoryDetailSubscriptionScheduledChangeUpdated = Schema.Schema.Type<
  typeof SubscriptionHistoryDetailSubscriptionScheduledChangeUpdatedSchema
>

export const SubscriptionHistoryDetailSchema = Schema.Union([
  (() => {
    const M0 = SubscriptionHistoryDetailSubscriptionActivatedSchema
    const M1 = Schema.Struct({ action: Schema.Literal('subscription_activated') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = SubscriptionHistoryDetailSubscriptionAddressUpdatedSchema
    const M1 = Schema.Struct({ action: Schema.Literal('subscription_address_updated') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = SubscriptionHistoryDetailSubscriptionBillingCycleUpdatedSchema
    const M1 = Schema.Struct({ action: Schema.Literal('subscription_billing_cycle_updated') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = SubscriptionHistoryDetailSubscriptionBillingDateUpdatedSchema
    const M1 = Schema.Struct({ action: Schema.Literal('subscription_billing_date_updated') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = SubscriptionHistoryDetailSubscriptionBillingDetailsUpdatedSchema
    const M1 = Schema.Struct({ action: Schema.Literal('subscription_billing_details_updated') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = SubscriptionHistoryDetailSubscriptionBusinessAddedSchema
    const M1 = Schema.Struct({ action: Schema.Literal('subscription_business_added') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = SubscriptionHistoryDetailSubscriptionBusinessRemovedSchema
    const M1 = Schema.Struct({ action: Schema.Literal('subscription_business_removed') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = SubscriptionHistoryDetailSubscriptionBusinessUpdatedSchema
    const M1 = Schema.Struct({ action: Schema.Literal('subscription_business_updated') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = SubscriptionHistoryDetailSubscriptionCanceledSchema
    const M1 = Schema.Struct({ action: Schema.Literal('subscription_canceled') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = SubscriptionHistoryDetailSubscriptionCollectionModeUpdatedSchema
    const M1 = Schema.Struct({ action: Schema.Literal('subscription_collection_mode_updated') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = SubscriptionHistoryDetailSubscriptionConsentRequirementGrantedSchema
    const M1 = Schema.Struct({ action: Schema.Literal('subscription_consent_requirement_granted') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = SubscriptionHistoryDetailSubscriptionCreatedSchema
    const M1 = Schema.Struct({ action: Schema.Literal('subscription_created') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = SubscriptionHistoryDetailSubscriptionCurrencyUpdatedSchema
    const M1 = Schema.Struct({ action: Schema.Literal('subscription_currency_updated') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = SubscriptionHistoryDetailSubscriptionCustomDataUpdatedSchema
    const M1 = Schema.Struct({ action: Schema.Literal('subscription_custom_data_updated') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = SubscriptionHistoryDetailSubscriptionCustomerUpdatedSchema
    const M1 = Schema.Struct({ action: Schema.Literal('subscription_customer_updated') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = SubscriptionHistoryDetailSubscriptionDiscountAddedSchema
    const M1 = Schema.Struct({ action: Schema.Literal('subscription_discount_added') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = SubscriptionHistoryDetailSubscriptionDiscountExpiredSchema
    const M1 = Schema.Struct({ action: Schema.Literal('subscription_discount_expired') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = SubscriptionHistoryDetailSubscriptionDiscountRemovedSchema
    const M1 = Schema.Struct({ action: Schema.Literal('subscription_discount_removed') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = SubscriptionHistoryDetailSubscriptionItemAddedSchema
    const M1 = Schema.Struct({ action: Schema.Literal('subscription_item_added') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = SubscriptionHistoryDetailSubscriptionItemQuantityUpdatedSchema
    const M1 = Schema.Struct({ action: Schema.Literal('subscription_item_quantity_updated') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = SubscriptionHistoryDetailSubscriptionItemRemovedSchema
    const M1 = Schema.Struct({ action: Schema.Literal('subscription_item_removed') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = SubscriptionHistoryDetailSubscriptionOneOffChargeAppliedSchema
    const M1 = Schema.Struct({ action: Schema.Literal('subscription_one_off_charge_applied') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = SubscriptionHistoryDetailSubscriptionPastDueSchema
    const M1 = Schema.Struct({ action: Schema.Literal('subscription_past_due') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = SubscriptionHistoryDetailSubscriptionPausedSchema
    const M1 = Schema.Struct({ action: Schema.Literal('subscription_paused') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = SubscriptionHistoryDetailSubscriptionPaymentAttemptedSchema
    const M1 = Schema.Struct({ action: Schema.Literal('subscription_payment_attempted') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = SubscriptionHistoryDetailSubscriptionPaymentMethodAddedSchema
    const M1 = Schema.Struct({ action: Schema.Literal('subscription_payment_method_added') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = SubscriptionHistoryDetailSubscriptionPaymentMethodRemovedSchema
    const M1 = Schema.Struct({ action: Schema.Literal('subscription_payment_method_removed') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = SubscriptionHistoryDetailSubscriptionPaymentMethodUpdatedSchema
    const M1 = Schema.Struct({ action: Schema.Literal('subscription_payment_method_updated') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = SubscriptionHistoryDetailSubscriptionRenewedSchema
    const M1 = Schema.Struct({ action: Schema.Literal('subscription_renewed') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = SubscriptionHistoryDetailSubscriptionResumedSchema
    const M1 = Schema.Struct({ action: Schema.Literal('subscription_resumed') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = SubscriptionHistoryDetailSubscriptionScheduledChangeAddedSchema
    const M1 = Schema.Struct({ action: Schema.Literal('subscription_scheduled_change_added') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = SubscriptionHistoryDetailSubscriptionScheduledChangeRemovedSchema
    const M1 = Schema.Struct({ action: Schema.Literal('subscription_scheduled_change_removed') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = SubscriptionHistoryDetailSubscriptionScheduledChangeUpdatedSchema
    const M1 = Schema.Struct({ action: Schema.Literal('subscription_scheduled_change_updated') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
])

export type SubscriptionHistoryDetail = Schema.Schema.Type<typeof SubscriptionHistoryDetailSchema>

export const SubscriptionHistorySchema = Schema.Struct({
  id: SubscriptionHistoryIdSchema.annotate({
    description: 'Unique Paddle ID for this subscription history entry, prefixed with `subhis_`.',
    readOnly: true,
  }),
  group_id: SubscriptionHistoryGroupIdSchema.annotate({
    description:
      'Unique Paddle ID for this subscription history group, prefixed with `subhisgrp_`. History entries that occurred as part of the same request share the same group ID.',
    readOnly: true,
  }),
  subscription_id: SubscriptionIdSchema.annotate({
    description:
      'Paddle ID of the subscription that this history entry relates to, prefixed with `sub_`.',
    readOnly: true,
  }),
  occurred_at: TimestampSchema.annotate({
    description: 'RFC 3339 datetime string of when the entry happened.',
    readOnly: true,
  }),
  source: ActionSourceSchema.annotate({
    description: 'Where the entry originated from.',
    readOnly: true,
  }),
  actor: ActorSchema.annotate({
    description: 'Details about the actor that performed the action that created this entry.',
    readOnly: true,
  }),
  reason: SubscriptionHistoryReasonSchema.annotate({
    description: 'Why the entry was created. Only applicable to certain actions; `null` otherwise.',
    readOnly: true,
  }),
  detail: SubscriptionHistoryDetailSchema.annotate({
    description:
      'Details specific to the action. The fields returned depend on the value of `action`.',
    readOnly: true,
  }),
}).annotate({ description: 'Represents a subscription history entry.' })

export type SubscriptionHistory = Schema.Schema.Type<typeof SubscriptionHistorySchema>

export const SubscriptionIncludesSchema = Schema.Struct({
  id: SubscriptionIdSchema,
  status: StatusSubscriptionSchema,
  customer_id: CustomerIdSchema.annotate({
    description: 'Paddle ID of the customer that this subscription is for, prefixed with `ctm_`.',
  }),
  address_id: AddressIdSchema.annotate({
    description: 'Paddle ID of the address that this subscription is for, prefixed with `add_`.',
  }),
  business_id: Schema.Union([BusinessIdSchema, Schema.Null]).annotate({
    description: 'Paddle ID of the business that this subscription is for, prefixed with `biz_`.',
  }),
  currency_code: CurrencyCodeSchema.annotate({
    description:
      'Supported three-letter ISO 4217 currency code. Transactions for this subscription are created in this currency. Must be `USD`, `EUR`, or `GBP` if `collection_mode` is `manual`.',
  }),
  created_at: CreatedAtSchema.annotate({ readOnly: true }),
  updated_at: UpdatedAtSchema.annotate({ readOnly: true }),
  started_at: Schema.Union([TimestampSchema, Schema.Null]).annotate({
    description:
      'RFC 3339 datetime string of when this subscription started. This may be different from `first_billed_at` if the subscription started in trial.',
    readOnly: true,
  }),
  first_billed_at: Schema.Union([TimestampSchema, Schema.Null]).annotate({
    description:
      'RFC 3339 datetime string of when this subscription was first billed. This may be different from `started_at` if the subscription started in trial.',
    readOnly: true,
  }),
  next_billed_at: Schema.Union([TimestampSchema, Schema.Null]).annotate({
    description:
      'RFC 3339 datetime string of when this subscription is next scheduled to be billed.',
  }),
  paused_at: Schema.Union([TimestampSchema, Schema.Null]).annotate({
    description:
      'RFC 3339 datetime string of when this subscription was paused. Set automatically by Paddle when the pause subscription operation is used. `null` if not paused.',
    readOnly: true,
  }),
  canceled_at: Schema.Union([TimestampSchema, Schema.Null]).annotate({
    description:
      'RFC 3339 datetime string of when this subscription was canceled. Set automatically by Paddle when the cancel subscription operation is used. `null` if not canceled.',
    readOnly: true,
  }),
  discount: Schema.Union([SubscriptionDiscountSchema, Schema.Null]).annotate({
    description: 'Details of the discount applied to this subscription.',
  }),
  collection_mode: CollectionModeSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed('automatic')),
  ).annotate({
    description:
      'How payment is collected for transactions created for this subscription. `automatic` for checkout, `manual` for invoices.',
  }),
  billing_details: Schema.Union([BillingDetailsSchema, Schema.Null]).annotate({
    description: 'Details for invoicing. Required if `collection_mode` is `manual`.',
  }),
  current_billing_period: Schema.Union([TimePeriodSchema, Schema.Null]).annotate({
    description:
      'Current billing period for this subscription. Set automatically by Paddle based on the billing cycle. `null` for `paused` and `canceled` subscriptions.',
    readOnly: true,
  }),
  billing_cycle: DurationSchema.annotate({
    description:
      'How often this subscription renews. Set automatically by Paddle based on the prices on this subscription.',
    readOnly: true,
  }),
  scheduled_change: Schema.Union([SubscriptionScheduledChangeSchema, Schema.Null]).annotate({
    description:
      "Change that's scheduled to be applied to a subscription. Use the pause subscription, cancel subscription, and resume subscription operations to create scheduled changes. `null` if no scheduled changes.",
  }),
  management_urls: SubscriptionManagementUrlsSchema.annotate({ readOnly: true }),
  items: Schema.Array(ItemSubscriptionSchema)
    .check(Schema.isMinLength(1), Schema.isMaxLength(100))
    .annotate({
      description: 'List of items on this subscription. Only recurring items are returned.',
      readOnly: true,
    }),
  custom_data: Schema.Union([CustomDataSchema, Schema.Null]).annotate({
    description: 'Your own structured key-value data.',
  }),
  import_meta: Schema.Union([ImportMetaSubscriptionSchema, Schema.Null]).annotate({
    description: 'Import information for this entity. `null` if this entity is not imported.',
  }),
  consent_requirements: Schema.Array(SubscriptionConsentRequirementSchema).annotate({
    description:
      "List of active consent requirements for the subscription's current billing period.",
  }),
  next_transaction: Schema.optionalKey(
    Schema.Union([SubscriptionNextTransactionSchema, Schema.Null]).annotate({
      description:
        "Preview of the next transaction for this subscription. May include prorated charges that aren't yet billed and one-time charges. Returned when the `include` parameter is used with the `next_transaction` value. `null` if the subscription is scheduled to cancel or pause.",
    }),
  ),
  recurring_transaction_details: Schema.optionalKey(
    TransactionPreviewDetailsSchema.annotate({
      description:
        'Preview of the recurring transaction for this subscription. This is what the customer can expect to be billed when there are no prorated or one-time charges. Returned when the `include` parameter is used with the `recurring_transaction_details` value.',
    }),
  ),
}).annotate({ description: 'Represents a subscription entity with included entities.' })

export type SubscriptionIncludes = Schema.Schema.Type<typeof SubscriptionIncludesSchema>

export const SubscriptionSchema = Schema.Struct({
  id: SubscriptionIdSchema,
  status: StatusSubscriptionSchema,
  customer_id: CustomerIdSchema.annotate({
    description: 'Paddle ID of the customer that this subscription is for, prefixed with `ctm_`.',
  }),
  address_id: AddressIdSchema.annotate({
    description: 'Paddle ID of the address that this subscription is for, prefixed with `add_`.',
  }),
  business_id: Schema.Union([BusinessIdSchema, Schema.Null]).annotate({
    description: 'Paddle ID of the business that this subscription is for, prefixed with `biz_`.',
  }),
  currency_code: CurrencyCodeSchema.annotate({
    description:
      'Supported three-letter ISO 4217 currency code. Transactions for this subscription are created in this currency. Must be `USD`, `EUR`, or `GBP` if `collection_mode` is `manual`.',
  }),
  created_at: CreatedAtSchema.annotate({ readOnly: true }),
  updated_at: UpdatedAtSchema.annotate({ readOnly: true }),
  started_at: Schema.Union([TimestampSchema, Schema.Null]).annotate({
    description:
      'RFC 3339 datetime string of when this subscription started. This may be different from `first_billed_at` if the subscription started in trial.',
    readOnly: true,
  }),
  first_billed_at: Schema.Union([TimestampSchema, Schema.Null]).annotate({
    description:
      'RFC 3339 datetime string of when this subscription was first billed. This may be different from `started_at` if the subscription started in trial.',
    readOnly: true,
  }),
  next_billed_at: Schema.Union([TimestampSchema, Schema.Null]).annotate({
    description:
      'RFC 3339 datetime string of when this subscription is next scheduled to be billed.',
  }),
  paused_at: Schema.Union([TimestampSchema, Schema.Null]).annotate({
    description:
      'RFC 3339 datetime string of when this subscription was paused. Set automatically by Paddle when the pause subscription operation is used. `null` if not paused.',
    readOnly: true,
  }),
  canceled_at: Schema.Union([TimestampSchema, Schema.Null]).annotate({
    description:
      'RFC 3339 datetime string of when this subscription was canceled. Set automatically by Paddle when the cancel subscription operation is used. `null` if not canceled.',
    readOnly: true,
  }),
  discount: Schema.Union([SubscriptionDiscountSchema, Schema.Null]).annotate({
    description: 'Details of the discount applied to this subscription.',
  }),
  collection_mode: CollectionModeSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed('automatic')),
  ).annotate({
    description:
      'How payment is collected for transactions created for this subscription. `automatic` for checkout, `manual` for invoices.',
  }),
  billing_details: Schema.Union([BillingDetailsSchema, Schema.Null]).annotate({
    description: 'Details for invoicing. Required if `collection_mode` is `manual`.',
  }),
  current_billing_period: Schema.Union([TimePeriodSchema, Schema.Null]).annotate({
    description:
      'Current billing period for this subscription. Set automatically by Paddle based on the billing cycle. `null` for `paused` and `canceled` subscriptions.',
    readOnly: true,
  }),
  billing_cycle: DurationSchema.annotate({
    description:
      'How often this subscription renews. Set automatically by Paddle based on the prices on this subscription.',
    readOnly: true,
  }),
  scheduled_change: Schema.Union([SubscriptionScheduledChangeSchema, Schema.Null]).annotate({
    description:
      "Change that's scheduled to be applied to a subscription. Use the pause subscription, cancel subscription, and resume subscription operations to create scheduled changes. `null` if no scheduled changes.",
  }),
  management_urls: SubscriptionManagementUrlsSchema.annotate({ readOnly: true }),
  items: Schema.Array(ItemSubscriptionSchema)
    .check(Schema.isMinLength(1), Schema.isMaxLength(100))
    .annotate({
      description: 'List of items on this subscription. Only recurring items are returned.',
      readOnly: true,
    }),
  custom_data: Schema.Union([CustomDataSchema, Schema.Null]).annotate({
    description: 'Your own structured key-value data.',
  }),
  import_meta: Schema.Union([ImportMetaSubscriptionSchema, Schema.Null]).annotate({
    description: 'Import information for this entity. `null` if this entity is not imported.',
  }),
  consent_requirements: Schema.Array(SubscriptionConsentRequirementSchema).annotate({
    description:
      "List of active consent requirements for the subscription's current billing period.",
  }),
}).annotate({ description: 'Represents a subscription entity.' })

export type Subscription = Schema.Schema.Type<typeof SubscriptionSchema>

export const BillingDetailsCreateSchema = Schema.Struct({
  enable_checkout: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Whether the related transaction may be paid using Paddle Checkout. If omitted when creating a transaction, defaults to `false`.',
  }),
  purchase_order_number: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ).annotate({ description: 'Customer purchase order number. Appears on invoice documents.' }),
  ),
  additional_information: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.Null]).annotate({
      description:
        'Notes or other information to include on this invoice. Appears on invoice documents.',
    }),
  ),
  payment_terms: DurationSchema.annotate({
    description:
      'How long a customer has to pay this invoice once issued. The invoice is due at the end of its payment terms, and is marked as `past_due` 24 hours after its due date if unpaid.',
  }),
}).annotate({ description: 'Details for invoicing. Required if `collection_mode` is `manual`.' })

export type BillingDetailsCreate = Schema.Schema.Type<typeof BillingDetailsCreateSchema>

export const CollectionModeQuerySchema = Schema.Literals(['automatic', 'manual'])

export type CollectionModeQuery = Schema.Schema.Type<typeof CollectionModeQuerySchema>

export const ScheduledChangeActionQuerySchema = Schema.Literals([
  'cancel',
  'pause',
  'resume',
  'none',
])

export type ScheduledChangeActionQuery = Schema.Schema.Type<typeof ScheduledChangeActionQuerySchema>

export const SubscriptionStatusQuerySchema = Schema.Literals([
  'active',
  'canceled',
  'past_due',
  'paused',
  'trialing',
])

export type SubscriptionStatusQuery = Schema.Schema.Type<typeof SubscriptionStatusQuerySchema>

export const SubscriptionIncludeEnumSchema = Schema.Literals([
  'next_transaction',
  'recurring_transaction_details',
])

export type SubscriptionIncludeEnum = Schema.Schema.Type<typeof SubscriptionIncludeEnumSchema>

export const EffectiveFromSchema = Schema.Literals(['next_billing_period', 'immediately']).annotate(
  {
    description:
      'When this subscription change should take effect from. Defaults to `next_billing_period`, which creates a\n`scheduled_change` to apply the subscription change at the end of the billing period.',
  },
)

export type EffectiveFrom = Schema.Schema.Type<typeof EffectiveFromSchema>

export const SubscriptionUpdateDiscountSchema = Schema.Struct({
  id: DiscountIdSchema,
  effective_from: EffectiveFromSchema.annotate({
    description: 'When this discount should take effect from.',
  }),
}).annotate({
  description:
    'Details of the discount applied to this subscription. Include to add a discount to a subscription. `null` to remove a discount.',
})

export type SubscriptionUpdateDiscount = Schema.Schema.Type<typeof SubscriptionUpdateDiscountSchema>

export const BillingDetailsUpdateSchema = Schema.Struct({
  enable_checkout: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Whether the related transaction may be paid using Paddle Checkout.',
  }),
  purchase_order_number: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ).annotate({ description: 'Customer purchase order number. Appears on invoice documents.' }),
  ),
  additional_information: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.Null]).annotate({
      description:
        'Notes or other information to include on this invoice. Appears on invoice documents.',
    }),
  ),
  payment_terms: Schema.optionalKey(
    DurationSchema.annotate({
      description:
        'How long a customer has to pay this invoice once issued. The invoice is due at the end of its payment terms, and is marked as `past_due` 24 hours after its due date if unpaid.',
    }),
  ),
}).annotate({ description: 'Details for invoicing. Required if `collection_mode` is `manual`.' })

export type BillingDetailsUpdate = Schema.Schema.Type<typeof BillingDetailsUpdateSchema>

export const SubscriptionUpdateItemSchema = Schema.StructWithRest(
  Schema.Struct({
    price_id: PriceIdSchema.annotate({
      description: 'Paddle ID for the price to add to this subscription, prefixed with `pri_`.',
    }),
    quantity: Schema.optionalKey(
      Schema.Number.check(Schema.isGreaterThanOrEqualTo(1)).annotate({
        description:
          'Quantity of this item to add to the subscription. If updating an existing item and not changing the quantity, you may omit `quantity`.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['price_id', 'quantity'].includes(key)),
  ),
)

export type SubscriptionUpdateItem = Schema.Schema.Type<typeof SubscriptionUpdateItemSchema>

export const SubscriptionItemCreateWithPriceSchema = Schema.Struct({
  quantity: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
    description: 'Quantity to bill for.',
    jsonSchemaExamples: [5],
  }),
  price: TransactionPriceCreateWithProductIdSchema.annotate({
    description:
      'Price object for a non-catalog item to bill for. Include a `product_id` to relate this non-catalog price to an existing catalog price.',
  }),
})

export type SubscriptionItemCreateWithPrice = Schema.Schema.Type<
  typeof SubscriptionItemCreateWithPriceSchema
>

export const TransactionSubscriptionProductCreateSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ).annotate({ description: 'Name of this product.' }),
    description: Schema.optionalKey(
      Schema.Union([Schema.String, Schema.Null]).annotate({
        description: 'Short description for this product.',
      }),
    ),
    tax_category: TaxCategorySchema,
    image_url: Schema.optionalKey(
      Schema.Union([ImageUrlSchema, Schema.Null, EmptyStringSchema]).annotate({
        description:
          'Image for this product. Included in the checkout and on some customer documents.',
      }),
    ),
    custom_data: Schema.optionalKey(
      Schema.Union([CustomDataSchema, Schema.Null]).annotate({
        description: 'Your own structured key-value data.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['name', 'description', 'tax_category', 'image_url', 'custom_data'].includes(key),
    ),
  ),
)

export type TransactionSubscriptionProductCreate = Schema.Schema.Type<
  typeof TransactionSubscriptionProductCreateSchema
>

export const TransactionPriceCreateWithProductSchema = Schema.Struct({
  description: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 2, {
      expected: 'a string of at least 2 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 500, {
      expected: 'a string of at most 500 characters',
    }),
  ).annotate({
    description:
      'Internal description for this price, not shown to customers. Typically notes for your team.',
  }),
  name: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.Null]).annotate({
      description:
        'Name of this price, shown to customers at checkout and on invoices. Typically describes how often the related product bills.',
    }),
  ),
  billing_cycle: Schema.optionalKey(
    Schema.Union([DurationSchema, Schema.Null]).annotate({
      description:
        'How often this price should be charged. `null` if price is non-recurring (one-time).',
    }),
  ),
  trial_period: Schema.optionalKey(
    Schema.Union([PriceTrialDurationCreateSchema, Schema.Null]).annotate({
      description:
        'Trial period for the product related to this price. The billing cycle begins once the trial period is over. `null` for no trial period. Requires `billing_cycle`.',
    }),
  ),
  tax_mode: TaxModeSchema.pipe(Schema.withDecodingDefault(Effect.succeed('account_setting'))),
  unit_price: MoneySchema.annotate({
    description:
      'Base price. This price applies to all customers, except for customers located in countries where you have `unit_price_overrides`.',
  }),
  unit_price_overrides: Schema.optionalKey(
    Schema.Array(UnitPriceOverrideSchema)
      .check(Schema.isMaxLength(250))
      .annotate({
        description:
          'List of unit price overrides. Use to override the base price with a custom price and currency for a country or group of countries.',
      }),
  ),
  quantity: Schema.optionalKey(
    PriceQuantitySchema.annotate({
      description:
        'Limits on how many times the related product can be purchased at this price. Useful for discount campaigns. If omitted, defaults to 1-100.',
    }),
  ),
  custom_data: Schema.optionalKey(
    Schema.Union([CustomDataSchema, Schema.Null]).annotate({
      description: 'Your own structured key-value data.',
    }),
  ),
  product: TransactionSubscriptionProductCreateSchema.annotate({
    description: 'Product object for a non-catalog item to charge for.',
  }),
})

export type TransactionPriceCreateWithProduct = Schema.Schema.Type<
  typeof TransactionPriceCreateWithProductSchema
>

export const SubscriptionItemCreateWithPriceAndProductSchema = Schema.Struct({
  quantity: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
    description: 'Quantity to bill for.',
    jsonSchemaExamples: [5],
  }),
  price: TransactionPriceCreateWithProductSchema.annotate({
    description:
      'Price object for a non-catalog item to charge for. Include a `product` object to create a non-catalog product for this non-catalog price.',
  }),
})

export type SubscriptionItemCreateWithPriceAndProduct = Schema.Schema.Type<
  typeof SubscriptionItemCreateWithPriceAndProductSchema
>

export const SubscriptionUpdateItemsSchema = Schema.Union([
  SubscriptionUpdateItemSchema,
  SubscriptionItemCreateWithPriceSchema,
  SubscriptionItemCreateWithPriceAndProductSchema,
])

export type SubscriptionUpdateItems = Schema.Schema.Type<typeof SubscriptionUpdateItemsSchema>

export const SubscriptionUpdateSchema = Schema.Struct({
  customer_id: Schema.optionalKey(
    CustomerIdSchema.annotate({
      description:
        'Paddle ID of the customer that this subscription is for, prefixed with `ctm_`. Include to change the customer for a subscription.',
    }),
  ),
  address_id: Schema.optionalKey(
    AddressIdSchema.annotate({
      description:
        'Paddle ID of the address that this subscription is for, prefixed with `add_`. Include to change the address for a subscription.',
    }),
  ),
  business_id: Schema.optionalKey(
    Schema.Union([BusinessIdSchema, Schema.Null]).annotate({
      description:
        'Paddle ID of the business that this subscription is for, prefixed with `biz_`. Include to change the business for a subscription.',
    }),
  ),
  currency_code: Schema.optionalKey(
    CurrencyCodeSchema.annotate({
      description:
        'Supported three-letter ISO 4217 currency code. Include to change the currency that a subscription bills in. When changing `collection_mode` to `manual`, you may need to change currency code to `USD`, `EUR`, or `GBP`.',
    }),
  ),
  next_billed_at: Schema.optionalKey(
    TimestampSchema.annotate({
      description:
        'RFC 3339 datetime string of when this subscription is next scheduled to be billed. Include to change the next billing date.',
    }),
  ),
  discount: Schema.optionalKey(
    Schema.Union([SubscriptionUpdateDiscountSchema, Schema.Null]).annotate({
      description:
        'Details of the discount applied to this subscription. Include to add a discount to a subscription. `null` to remove a discount.',
    }),
  ),
  collection_mode: Schema.optionalKey(
    CollectionModeSchema.annotate({
      description:
        'How payment is collected for transactions created for this subscription. `automatic` for checkout, `manual` for invoices.',
    }),
  ),
  billing_details: Schema.optionalKey(
    Schema.Union([BillingDetailsUpdateSchema, Schema.Null]).annotate({
      description:
        'Details for invoicing. Required if `collection_mode` is `manual`. `null` if changing `collection_mode` to `automatic`.',
    }),
  ),
  scheduled_change: Schema.optionalKey(
    Schema.Null.annotate({
      description:
        "Change that's scheduled to be applied to a subscription. When updating, you may only set to `null` to remove a scheduled change. Use the pause subscription, cancel subscription, and resume subscription operations to create scheduled changes.",
    }),
  ),
  items: Schema.optionalKey(
    Schema.Array(SubscriptionUpdateItemsSchema)
      .check(Schema.isMinLength(1), Schema.isMaxLength(100))
      .annotate({
        description:
          'List of items on this subscription. Only recurring items may be added. Send the complete list of items that should be on this subscription, including existing items to retain.',
      }),
  ),
  custom_data: Schema.optionalKey(
    Schema.Union([CustomDataSchema, Schema.Null]).annotate({
      description: 'Your own structured key-value data.',
    }),
  ),
  proration_billing_mode: Schema.optionalKey(SubscriptionUpdateProrationBillingModeSchema),
  on_payment_failure: SubscriptionOnPaymentFailureSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed('prevent_change')),
  ),
}).annotate({ description: 'Represents a subscription entity when updating subscriptions.' })

export type SubscriptionUpdate = Schema.Schema.Type<typeof SubscriptionUpdateSchema>

export const UpdateSummaryResultActionSchema = Schema.Literals(['credit', 'charge']).annotate({
  description: 'Whether the subscription change results in a prorated credit or a charge.',
})

export type UpdateSummaryResultAction = Schema.Schema.Type<typeof UpdateSummaryResultActionSchema>

export const UpdateSummaryResultSchema = Schema.Struct({
  action: UpdateSummaryResultActionSchema.annotate({
    description: 'Whether the subscription change results in a prorated credit or a charge.',
  }),
  amount: Schema.String.annotate({
    description: 'Amount representing the result of this update, either a charge or a credit.',
  }),
  currency_code: CurrencyCodeSchema.annotate({
    description: 'Three-letter ISO 4217 currency code for the transaction or adjustment.',
  }),
}).annotate({
  description:
    'Details of the result of credits and charges. Where the total of any credit adjustments is greater than the total charge, the result is a prorated credit; otherwise, the result is a prorated charge.',
})

export type UpdateSummaryResult = Schema.Schema.Type<typeof UpdateSummaryResultSchema>

export const UpdateSummarySchema = Schema.Struct({
  credit: MoneySchema.annotate({
    description:
      'Details of any credit adjustments created for this update. Paddle creates adjustments against existing transactions when prorating.',
  }),
  charge: MoneySchema.annotate({
    description:
      'Details of the transaction to be created for this update. Paddle creates a transaction to bill for new charges.',
  }),
  result: UpdateSummaryResultSchema.annotate({
    description:
      'Details of the result of credits and charges. Where the total of any credit adjustments is greater than the total charge, the result is a prorated credit; otherwise, the result is a prorated charge.',
  }),
}).annotate({
  description:
    'Impact of this subscription change. Includes whether the change results in a charge or credit, and totals for prorated amounts.',
})

export type UpdateSummary = Schema.Schema.Type<typeof UpdateSummarySchema>

export const SubscriptionPreviewSchema = Schema.Struct({
  status: StatusSubscriptionSchema,
  customer_id: CustomerIdSchema.annotate({
    description: 'Paddle ID of the customer that this subscription is for, prefixed with `ctm_`.',
  }),
  address_id: AddressIdSchema.annotate({
    description: 'Paddle ID of the address that this subscription is for, prefixed with `add_`.',
  }),
  business_id: Schema.Union([BusinessIdSchema, Schema.Null]).annotate({
    description: 'Paddle ID of the business that this subscription is for, prefixed with `biz_`.',
  }),
  currency_code: CurrencyCodeSchema.annotate({
    description:
      'Supported three-letter ISO 4217 currency code. Transactions for this subscription are created in this currency. Must be `USD`, `EUR`, or `GBP` if `collection_mode` is `manual`.',
  }),
  created_at: CreatedAtSchema.annotate({ readOnly: true }),
  updated_at: UpdatedAtSchema.annotate({ readOnly: true }),
  started_at: Schema.Union([TimestampSchema, Schema.Null]).annotate({
    description:
      'RFC 3339 datetime string of when this subscription started. This may be different from `first_billed_at` if the subscription started in trial.',
    readOnly: true,
  }),
  first_billed_at: Schema.Union([TimestampSchema, Schema.Null]).annotate({
    description:
      'RFC 3339 datetime string of when this subscription was first billed. This may be different from `started_at` if the subscription started in trial.',
    readOnly: true,
  }),
  next_billed_at: Schema.Union([TimestampSchema, Schema.Null]).annotate({
    description:
      'RFC 3339 datetime string of when this subscription is next scheduled to be billed.',
  }),
  paused_at: Schema.Union([TimestampSchema, Schema.Null]).annotate({
    description:
      'RFC 3339 datetime string of when this subscription was paused. Set automatically by Paddle when the pause subscription operation is used. `null` if not paused.',
    readOnly: true,
  }),
  canceled_at: Schema.Union([TimestampSchema, Schema.Null]).annotate({
    description:
      'RFC 3339 datetime string of when this subscription was canceled. Set automatically by Paddle when the cancel subscription operation is used. `null` if not canceled.',
    readOnly: true,
  }),
  discount: Schema.Union([SubscriptionDiscountSchema, Schema.Null]).annotate({
    description: 'Details of the discount applied to this subscription.',
  }),
  collection_mode: CollectionModeSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed('automatic')),
  ).annotate({
    description:
      'How payment is collected for transactions created for this subscription. `automatic` for checkout, `manual` for invoices.',
  }),
  billing_details: Schema.Union([BillingDetailsSchema, Schema.Null]).annotate({
    description: 'Details for invoicing. Required if `collection_mode` is `manual`.',
  }),
  current_billing_period: Schema.Union([TimePeriodSchema, Schema.Null]).annotate({
    description:
      'Current billing period for this subscription. Set automatically by Paddle based on the billing cycle. `null` for `paused` and `canceled` subscriptions.',
    readOnly: true,
  }),
  billing_cycle: DurationSchema.annotate({
    description:
      'How often this subscription renews. Set automatically by Paddle based on the prices on this subscription.',
    readOnly: true,
  }),
  scheduled_change: Schema.Union([SubscriptionScheduledChangeSchema, Schema.Null]).annotate({
    description:
      "Change that's scheduled to be applied to a subscription. Use the pause subscription, cancel subscription, and resume subscription operations to create scheduled changes. `null` if no scheduled changes.",
  }),
  management_urls: SubscriptionManagementUrlsSchema.annotate({ readOnly: true }),
  items: Schema.Array(ItemSubscriptionSchema)
    .check(Schema.isMinLength(1), Schema.isMaxLength(100))
    .annotate({
      description: 'List of items on this subscription. Only recurring items are returned.',
      readOnly: true,
    }),
  custom_data: Schema.Union([CustomDataSchema, Schema.Null]).annotate({
    description: 'Your own structured key-value data.',
  }),
  immediate_transaction: Schema.Union([SubscriptionNextTransactionSchema, Schema.Null]).annotate({
    description:
      'Preview of the immediate transaction created as a result of changes to the subscription. Returns a complete object where `proration_billing_mode` is `prorated_immediately` or `full_immediately`; `null` otherwise.',
    readOnly: true,
  }),
  next_transaction: Schema.Union([SubscriptionNextTransactionSchema, Schema.Null]).annotate({
    description:
      'Preview of the next transaction for this subscription. Includes charges created where `proration_billing_mode` is `prorated_next_billing_period` or `full_next_billing_period`, as well as one-time charges. `null` if the subscription is scheduled to cancel or pause.',
    readOnly: true,
  }),
  recurring_transaction_details: TransactionPreviewDetailsSchema.annotate({
    description:
      'Preview of the recurring transaction for this subscription. This is what the customer can expect to be billed when there are no prorated or one-time charges.',
    readOnly: true,
  }),
  update_summary: Schema.Union([UpdateSummarySchema, Schema.Null]).annotate({ readOnly: true }),
  import_meta: Schema.Union([ImportMetaSubscriptionSchema, Schema.Null]).annotate({
    description: 'Import information for this entity. `null` if this entity is not imported.',
  }),
  consent_requirements: Schema.Array(SubscriptionConsentRequirementSchema).annotate({
    description:
      "List of active consent requirements for the subscription's current billing period.",
  }),
}).annotate({ description: 'Represents a subscription preview when previewing a subscription.' })

export type SubscriptionPreview = Schema.Schema.Type<typeof SubscriptionPreviewSchema>

export const SubscriptionCancelSchema = Schema.Struct({
  effective_from: Schema.Union([EffectiveFromSchema, Schema.Null]).pipe(
    Schema.withDecodingDefault(Effect.succeed('next_billing_period')),
  ),
})

export type SubscriptionCancel = Schema.Schema.Type<typeof SubscriptionCancelSchema>

export const SubscriptionPauseSchema = Schema.Struct({
  effective_from: Schema.Union([EffectiveFromSchema, Schema.Null]).pipe(
    Schema.withDecodingDefault(Effect.succeed('next_billing_period')),
  ),
  resume_at: Schema.optionalKey(
    Schema.Union([TimestampSchema, Schema.Null]).annotate({
      description:
        'RFC 3339 datetime string of when the paused subscription should resume. Omit to pause indefinitely until resumed.',
    }),
  ),
  on_resume: SubscriptionOnResumeSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed('start_new_billing_period')),
  ),
})

export type SubscriptionPause = Schema.Schema.Type<typeof SubscriptionPauseSchema>

export const SubscriptionResumeOnDateSchema = Schema.Struct({
  effective_from: TimestampSchema.annotate({
    description:
      'When this scheduled change should take effect from. RFC 3339 datetime string of when the subscription should resume.\n\nValid where subscriptions are `active` with a scheduled change to pause, or where they have the status of `paused`.',
  }),
  on_resume: SubscriptionOnResumeSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed('start_new_billing_period')),
  ),
})

export type SubscriptionResumeOnDate = Schema.Schema.Type<typeof SubscriptionResumeOnDateSchema>

export const EffectiveFromImmediatelySchema = Schema.Literal('immediately')

export type EffectiveFromImmediately = Schema.Schema.Type<typeof EffectiveFromImmediatelySchema>

export const SubscriptionResumeImmediatelySchema = Schema.Struct({
  effective_from: Schema.Union([EffectiveFromImmediatelySchema, Schema.Null])
    .pipe(Schema.withDecodingDefault(Effect.succeed('immediately')))
    .annotate({
      description:
        'When this subscription change should take effect from. You can pass `immediately` to resume immediately.\n\nValid where subscriptions have the status of `paused`.\n\nDefaults to `immediately` if omitted.',
    }),
  on_resume: SubscriptionOnResumeSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed('start_new_billing_period')),
  ),
})

export type SubscriptionResumeImmediately = Schema.Schema.Type<
  typeof SubscriptionResumeImmediatelySchema
>

export const EmptyObjectSchema = Schema.StructWithRest(Schema.Struct({}), [
  Schema.Record(Schema.String, Schema.Unknown),
]).check(Schema.makeFilter((input) => Object.keys(input).length === 0))

export type EmptyObject = Schema.Schema.Type<typeof EmptyObjectSchema>

export const SubscriptionResumeSchema = Schema.Union([
  SubscriptionResumeOnDateSchema,
  SubscriptionResumeImmediatelySchema,
  Schema.Null,
  EmptyObjectSchema,
])

export type SubscriptionResume = Schema.Schema.Type<typeof SubscriptionResumeSchema>

export const TransactionAdjustmentsTotalsIncludeBreakdownSchema = Schema.Struct({
  credit: Schema.String.annotate({
    description: 'Total amount of credit adjustments.',
    jsonSchemaExamples: ['8250'],
  }),
  refund: Schema.String.annotate({
    description: 'Total amount of refund adjustments.',
    jsonSchemaExamples: ['8250'],
  }),
  chargeback: Schema.String.annotate({
    description: 'Total amount of chargeback adjustments.',
    jsonSchemaExamples: ['0'],
  }),
}).annotate({ description: 'Breakdown of the total adjustments by adjustment action.' })

export type TransactionAdjustmentsTotalsIncludeBreakdown = Schema.Schema.Type<
  typeof TransactionAdjustmentsTotalsIncludeBreakdownSchema
>

export const TransactionAdjustmentsTotalsIncludeSchema = Schema.Struct({
  subtotal: Schema.String.annotate({
    description: 'Total before tax.',
    jsonSchemaExamples: ['15000'],
    readOnly: true,
  }),
  tax: Schema.String.annotate({
    description: 'Total tax on the subtotal.',
    jsonSchemaExamples: ['1500'],
    readOnly: true,
  }),
  total: Schema.String.annotate({
    description: 'Total after tax.',
    jsonSchemaExamples: ['16500'],
    readOnly: true,
  }),
  fee: Schema.String.annotate({
    description: 'Total fee taken by Paddle.',
    jsonSchemaExamples: ['300'],
    readOnly: true,
  }),
  retained_fee: Schema.String.annotate({
    description: 'Total gateway fee retained by Paddle.',
    jsonSchemaExamples: ['300'],
    readOnly: true,
  }),
  earnings: Schema.String.annotate({
    description:
      'Total earnings. This is the subtotal minus the fee.\nFor tax adjustments, this value is negative, which means a positive effect in the transaction earnings.\nThis is because the fee is originally calculated from the transaction total, so if a tax adjustment is made,\nthen the fee portion of it is returned.\nAs a result, the earnings from all the adjustments performed could be either negative, positive or zero.',
    jsonSchemaExamples: ['14700'],
    readOnly: true,
  }),
  breakdown: TransactionAdjustmentsTotalsIncludeBreakdownSchema.annotate({
    description: 'Breakdown of the total adjustments by adjustment action.',
  }),
  currency_code: CurrencyCodeSchema.annotate({
    description: 'Three-letter ISO 4217 currency code used for adjustments for this transaction.',
  }),
}).annotate({
  description:
    'Breakdown of all the adjustments made against a transaction in the transaction currency.',
  readOnly: true,
})

export type TransactionAdjustmentsTotalsInclude = Schema.Schema.Type<
  typeof TransactionAdjustmentsTotalsIncludeSchema
>

export const SubscriptionTransactionIncludesSchema = Schema.Struct({
  id: TransactionIdSchema.annotate({ readOnly: true }),
  status: TransactionStatusSchema,
  customer_id: Schema.Union([CustomerIdSchema, Schema.Null]).annotate({
    description: 'Paddle ID of the customer that this transaction is for, prefixed with `ctm_`.',
  }),
  address_id: Schema.Union([AddressIdSchema, Schema.Null]).annotate({
    description: 'Paddle ID of the address that this transaction is for, prefixed with `add_`.',
  }),
  business_id: Schema.Union([BusinessIdSchema, Schema.Null]).annotate({
    description: 'Paddle ID of the business that this transaction is for, prefixed with `biz_`.',
  }),
  custom_data: Schema.Union([CustomDataSchema, Schema.Null]).annotate({
    description: 'Your own structured key-value data.',
  }),
  currency_code: CurrencyCodeSchema.annotate({
    description:
      'Supported three-letter ISO 4217 currency code. Must be `USD`, `EUR`, or `GBP` if `collection_mode` is `manual`.',
  }),
  origin: PublicTransactionOriginSchema.annotate({
    description: 'Describes how this transaction was created.',
  }),
  subscription_id: Schema.Union([SubscriptionIdSchema, Schema.Null]).annotate({
    description:
      'Paddle ID of the subscription that this transaction is for, prefixed with `sub_`.',
  }),
  invoice_id: Schema.Union([Schema.String, Schema.Null]).annotate({
    description:
      'Paddle ID of the invoice that this transaction is related to, prefixed with `inv_`. Used for compatibility with the Paddle Invoice API, which is now deprecated. This field is scheduled to be removed in the next version of the Paddle API.',
    jsonSchemaExamples: ['inv_01ghbk4xjn4qdsmstcwzgcgg35'],
    jsonSchemaDeprecated: true,
    readOnly: true,
  }),
  invoice_number: Schema.Union([DocumentNumberSchema, Schema.Null]).annotate({
    description:
      'Invoice number for this transaction. Automatically generated by Paddle when you mark a transaction as `billed` where `collection_mode` is `manual`.',
  }),
  collection_mode: CollectionModeSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed('automatic')),
  ).annotate({
    description:
      'How payment is collected for this transaction. `automatic` for checkout, `manual` for invoices.',
  }),
  discount_id: Schema.Union([DiscountIdSchema, Schema.Null]).annotate({
    description: 'Paddle ID of the discount applied to this transaction, prefixed with `dsc_`.',
  }),
  billing_details: Schema.Union([BillingDetailsSchema, Schema.Null]).annotate({
    description: 'Details for invoicing. Required if `collection_mode` is `manual`.',
  }),
  billing_period: Schema.Union([TimePeriodSchema, Schema.Null]).annotate({
    description:
      'Time period that this transaction is for. Set automatically by Paddle for subscription renewals to describe the period that charges are for.',
  }),
  items: Schema.Array(TransactionItemSchema)
    .check(Schema.isMinLength(1), Schema.isMaxLength(100))
    .annotate({
      description:
        'List of items on this transaction. For calculated totals, use `details.line_items`.',
    }),
  details: TransactionDetailsSchema.annotate({ readOnly: true }),
  payments: Schema.Array(TransactionPaymentAttemptSchema).annotate({
    description:
      'List of payment attempts for this transaction, including successful payments. Sorted by `created_at` in descending order, so most recent attempts are returned first.',
    readOnly: true,
  }),
  checkout: Schema.Union([TransactionCheckoutSchema, Schema.Null]),
  created_at: CreatedAtSchema.annotate({ readOnly: true }),
  updated_at: UpdatedAtSchema.annotate({ readOnly: true }),
  billed_at: Schema.Union([TimestampSchema, Schema.Null]).annotate({
    description:
      "RFC 3339 datetime string of when this transaction was marked as `billed`. `null` for transactions that aren't `billed` or `completed`. Set automatically by Paddle.",
    readOnly: true,
  }),
  revised_at: Schema.Union([TimestampSchema, Schema.Null]).annotate({
    description:
      'RFC 3339 datetime string of when a transaction was revised. Revisions describe an update to customer information for a billed or completed transaction. `null` if not revised. Set automatically by Paddle.',
    readOnly: true,
  }),
  customer: Schema.optionalKey(
    CustomerSchema.annotate({
      description:
        'Related customer for this transaction. Only returned if the API key has a Customers (Read) permission.',
    }),
  ),
  address: Schema.optionalKey(
    AddressSchema.annotate({
      description:
        'Related address for this transaction. Only returned if the API key has an Addresses (Read) permission.',
    }),
  ),
  business: Schema.optionalKey(
    BusinessSchema.annotate({
      description:
        'Related business for this transaction. Only returned if a business exists for this transaction and the API key has a Businesses (Read) permission.',
    }),
  ),
  discount: Schema.optionalKey(
    DiscountSchema.annotate({
      description:
        'Related discount for this transaction. Only returned if a discount exists for this transaction and the API key has a Discounts (Read) permission.',
    }),
  ),
  adjustments: Schema.Array(AdjustmentSchema).annotate({
    description:
      'Related adjustments for this transaction. Only returned if adjustments exist for this transaction and the API key has an Adjustments (Read) permission.',
  }),
  adjustments_totals: Schema.optionalKey(
    TransactionAdjustmentsTotalsIncludeSchema.annotate({
      description:
        'Object containing totals for all adjustments on this transaction. Only returned if the API key has an Adjustments (Read) permission.',
    }),
  ),
  available_payment_methods: Schema.Array(PaymentMethodTypeSchema).annotate({
    description: 'List of payment methods available for this transaction.',
  }),
})

export type SubscriptionTransactionIncludes = Schema.Schema.Type<
  typeof SubscriptionTransactionIncludesSchema
>

export const SubscriptionItemCreateWithPriceIdModelSchema = Schema.Struct({
  quantity: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
    description: 'Quantity to bill for.',
    jsonSchemaExamples: [5],
  }),
  price_id: PriceIdSchema.annotate({
    description: 'Paddle ID of an an existing catalog price to bill for.',
  }),
}).annotate({
  description:
    "Add a catalog item to a subscription. In this case, the product and price that you're billing for exist in your product catalog in Paddle.",
})

export type SubscriptionItemCreateWithPriceIdModel = Schema.Schema.Type<
  typeof SubscriptionItemCreateWithPriceIdModelSchema
>

export const SubscriptionChargeCreateWithPriceInternalPriceModelSchema = Schema.Struct({
  product_id: ProductIdSchema.annotate({
    description: 'Paddle ID for the product that this price is for, prefixed with `pro_`.',
  }),
  description: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 2, {
      expected: 'a string of at least 2 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({
    description:
      'Internal description for this price, not shown to customers. Typically notes for your team.',
  }),
  name: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.Null]).annotate({
      description:
        'Name of this price, shown to customers at checkout and on invoices. Typically describes how often the related product bills.',
    }),
  ),
  tax_mode: TaxModeSchema.pipe(Schema.withDecodingDefault(Effect.succeed('account_setting'))),
  unit_price: MoneySchema.annotate({
    description:
      'Base price. This price applies to all customers, except for customers located in countries where you have `unit_price_overrides`.',
  }),
  unit_price_overrides: Schema.optionalKey(
    Schema.Array(UnitPriceOverrideSchema).annotate({
      description:
        'List of unit price overrides. Use to override the base price with a custom price and currency for a country or group of countries.',
    }),
  ),
  quantity: Schema.optionalKey(
    PriceQuantitySchema.annotate({
      description:
        'Limits on how many times the related product can be purchased at this price. Useful for discount campaigns. If omitted, defaults to 1-100.',
    }),
  ),
  custom_data: Schema.optionalKey(
    Schema.Union([CustomDataSchema, Schema.Null]).annotate({
      description: 'Your own structured key-value data.',
    }),
  ),
})

export type SubscriptionChargeCreateWithPriceInternalPriceModel = Schema.Schema.Type<
  typeof SubscriptionChargeCreateWithPriceInternalPriceModelSchema
>

export const SubscriptionChargeCreateWithPriceModelSchema = Schema.Struct({
  quantity: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
    description: 'Quantity to bill for.',
    jsonSchemaExamples: [5],
  }),
  price: SubscriptionChargeCreateWithPriceInternalPriceModelSchema.annotate({
    description:
      'Price object for a non-catalog item to bill for. Include a `product_id` to relate this non-catalog price to an existing catalog price.',
  }),
}).annotate({
  description:
    "Add a non-catalog price for an existing product in your catalog to a subscription. In this case, the product you're billing for is a catalog product, but you charge a specific price for it.",
})

export type SubscriptionChargeCreateWithPriceModel = Schema.Schema.Type<
  typeof SubscriptionChargeCreateWithPriceModelSchema
>

export const SubscriptionChargeCreateWithPriceAndProductPriceSchema = Schema.Struct({
  description: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 2, {
      expected: 'a string of at least 2 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({
    description:
      'Internal description for this price, not shown to customers. Typically notes for your team.',
  }),
  name: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.Null]).annotate({
      description:
        'Name of this price, shown to customers at checkout and on invoices. Typically describes how often the related product bills.',
    }),
  ),
  tax_mode: TaxModeSchema.pipe(Schema.withDecodingDefault(Effect.succeed('account_setting'))),
  unit_price: MoneySchema.annotate({
    description:
      'Base price. This price applies to all customers, except for customers located in countries where you have `unit_price_overrides`.',
  }),
  unit_price_overrides: Schema.optionalKey(
    Schema.Array(UnitPriceOverrideSchema).annotate({
      description:
        'List of unit price overrides. Use to override the base price with a custom price and currency for a country or group of countries.',
    }),
  ),
  quantity: Schema.optionalKey(
    PriceQuantitySchema.annotate({
      description:
        'Limits on how many times the related product can be purchased at this price. Useful for discount campaigns. If omitted, defaults to 1-100.',
    }),
  ),
  custom_data: Schema.optionalKey(
    Schema.Union([CustomDataSchema, Schema.Null]).annotate({
      description: 'Your own structured key-value data.',
    }),
  ),
  product: TransactionSubscriptionProductCreateSchema.annotate({
    description: 'Product object for a non-catalog item to charge for.',
  }),
}).annotate({
  description:
    'Price object for a non-catalog item to charge for. Include a `product` object to create a non-catalog product for this non-catalog price.',
})

export type SubscriptionChargeCreateWithPriceAndProductPrice = Schema.Schema.Type<
  typeof SubscriptionChargeCreateWithPriceAndProductPriceSchema
>

export const SubscriptionChargeCreateWithPriceAndProductModelSchema = Schema.Struct({
  quantity: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
    description: 'Quantity to bill for.',
    jsonSchemaExamples: [5],
  }),
  price: SubscriptionChargeCreateWithPriceAndProductPriceSchema.annotate({
    description:
      'Price object for a non-catalog item to charge for. Include a `product` object to create a non-catalog product for this non-catalog price.',
  }),
}).annotate({
  description:
    "Add a non-catalog price for a non-catalog product in your catalog to a subscription. In this case, the product and price that you're billing for are specific to this transaction.",
})

export type SubscriptionChargeCreateWithPriceAndProductModel = Schema.Schema.Type<
  typeof SubscriptionChargeCreateWithPriceAndProductModelSchema
>

export const SubscriptionChargeItemsSchema = Schema.Union([
  SubscriptionItemCreateWithPriceIdModelSchema,
  SubscriptionChargeCreateWithPriceModelSchema,
  SubscriptionChargeCreateWithPriceAndProductModelSchema,
])

export type SubscriptionChargeItems = Schema.Schema.Type<typeof SubscriptionChargeItemsSchema>

export const SubscriptionChargeSchema = Schema.StructWithRest(
  Schema.Struct({
    effective_from: EffectiveFromSchema.annotate({
      description: 'When one-time charges should be billed.',
    }),
    items: Schema.Array(SubscriptionChargeItemsSchema)
      .check(Schema.isMinLength(1), Schema.isMaxLength(100))
      .annotate({
        description:
          "List of one-time charges to bill for. Only prices where the `billing_cycle` is `null` may be added.\n\nYou can charge for items that you've added to your catalog by passing the Paddle ID of an existing price entity, or you can charge for non-catalog items by passing a price object.\n\nNon-catalog items can be for existing products, or you can pass a product object as part of your price to charge for a non-catalog product.",
      }),
    on_payment_failure: SubscriptionOnPaymentFailureSchema.pipe(
      Schema.withDecodingDefault(Effect.succeed('prevent_change')),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['effective_from', 'items', 'on_payment_failure'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Represents a one-time charge for a subscription.' })

export type SubscriptionCharge = Schema.Schema.Type<typeof SubscriptionChargeSchema>

export const TaxSettingsSchema = Schema.Struct({
  default_tax_mode: DefaultTaxModeSchema.annotate({
    description:
      'Default setting of how tax is calculated for prices. Used when prices have a `tax_mode` of `account_setting`.',
  }),
}).annotate({ description: 'Represents the tax settings for your account.' })

export type TaxSettings = Schema.Schema.Type<typeof TaxSettingsSchema>

export const TaxSettingsUpdateSchema = Schema.StructWithRest(
  Schema.Struct({
    default_tax_mode: Schema.optionalKey(
      DefaultTaxModeSchema.annotate({
        description:
          'Default setting of how tax is calculated for prices. Used when prices have a `tax_mode` of `account_setting`.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['default_tax_mode'].includes(key)),
    ),
  )
  .annotate({ description: 'Represents the tax settings for your account when updating them.' })

export type TaxSettingsUpdate = Schema.Schema.Type<typeof TaxSettingsUpdateSchema>

export const TransactionIncludesSchema = Schema.Struct({
  id: TransactionIdSchema.annotate({ readOnly: true }),
  status: TransactionStatusSchema,
  customer_id: Schema.Union([CustomerIdSchema, Schema.Null]).annotate({
    description: 'Paddle ID of the customer that this transaction is for, prefixed with `ctm_`.',
  }),
  address_id: Schema.Union([AddressIdSchema, Schema.Null]).annotate({
    description: 'Paddle ID of the address that this transaction is for, prefixed with `add_`.',
  }),
  business_id: Schema.Union([BusinessIdSchema, Schema.Null]).annotate({
    description: 'Paddle ID of the business that this transaction is for, prefixed with `biz_`.',
  }),
  custom_data: Schema.Union([CustomDataSchema, Schema.Null]).annotate({
    description: 'Your own structured key-value data.',
  }),
  currency_code: CurrencyCodeSchema.annotate({
    description:
      'Supported three-letter ISO 4217 currency code. Must be `USD`, `EUR`, or `GBP` if `collection_mode` is `manual`.',
  }),
  origin: PublicTransactionOriginSchema.annotate({
    description: 'Describes how this transaction was created.',
  }),
  subscription_id: Schema.Union([SubscriptionIdSchema, Schema.Null]).annotate({
    description:
      'Paddle ID of the subscription that this transaction is for, prefixed with `sub_`.',
  }),
  invoice_id: Schema.Union([Schema.String, Schema.Null]).annotate({
    description:
      'Paddle ID of the invoice that this transaction is related to, prefixed with `inv_`. Used for compatibility with the Paddle Invoice API, which is now deprecated. This field is scheduled to be removed in the next version of the Paddle API.',
    jsonSchemaExamples: ['inv_01ghbk4xjn4qdsmstcwzgcgg35'],
    jsonSchemaDeprecated: true,
    readOnly: true,
  }),
  invoice_number: Schema.Union([DocumentNumberSchema, Schema.Null]).annotate({
    description:
      'Invoice number for this transaction. Automatically generated by Paddle when you mark a transaction as `billed` where `collection_mode` is `manual`.',
  }),
  collection_mode: CollectionModeSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed('automatic')),
  ).annotate({
    description:
      'How payment is collected for this transaction. `automatic` for checkout, `manual` for invoices.',
  }),
  discount_id: Schema.Union([DiscountIdSchema, Schema.Null]).annotate({
    description: 'Paddle ID of the discount applied to this transaction, prefixed with `dsc_`.',
  }),
  billing_details: Schema.Union([BillingDetailsSchema, Schema.Null]).annotate({
    description: 'Details for invoicing. Required if `collection_mode` is `manual`.',
  }),
  billing_period: Schema.Union([TimePeriodSchema, Schema.Null]).annotate({
    description:
      'Time period that this transaction is for. Set automatically by Paddle for subscription renewals to describe the period that charges are for.',
  }),
  items: Schema.Array(TransactionItemSchema)
    .check(Schema.isMinLength(1), Schema.isMaxLength(100))
    .annotate({
      description:
        'List of items on this transaction. For calculated totals, use `details.line_items`.',
    }),
  details: TransactionDetailsSchema.annotate({ readOnly: true }),
  payments: Schema.Array(TransactionPaymentAttemptSchema).annotate({
    description:
      'List of payment attempts for this transaction, including successful payments. Sorted by `created_at` in descending order, so most recent attempts are returned first.',
    readOnly: true,
  }),
  checkout: Schema.Union([TransactionCheckoutSchema, Schema.Null]),
  created_at: CreatedAtSchema.annotate({ readOnly: true }),
  updated_at: UpdatedAtSchema.annotate({ readOnly: true }),
  billed_at: Schema.Union([TimestampSchema, Schema.Null]).annotate({
    description:
      "RFC 3339 datetime string of when this transaction was marked as `billed`. `null` for transactions that aren't `billed` or `completed`. Set automatically by Paddle.",
    readOnly: true,
  }),
  revised_at: Schema.Union([TimestampSchema, Schema.Null]).annotate({
    description:
      'RFC 3339 datetime string of when a transaction was revised. Revisions describe an update to customer information for a billed or completed transaction. `null` if not revised. Set automatically by Paddle.',
    readOnly: true,
  }),
  address: Schema.optionalKey(
    AddressSchema.annotate({
      description:
        'Address for this transaction. Reflects the entity at the time it was added to the transaction, or its revision if `revised_at` is not `null`. Returned when the `include` parameter is used with the `address` value and the transaction has an `address_id`.',
    }),
  ),
  adjustments: Schema.optionalKey(
    Schema.Array(AdjustmentSchema).annotate({
      description:
        'List of adjustments for this transaction. Returned when the `include` parameter is used with the `adjustment` value and the transaction has adjustments.',
    }),
  ),
  adjustments_totals: Schema.optionalKey(
    TransactionAdjustmentsTotalsIncludeSchema.annotate({
      description:
        'Object containing totals for all adjustments on a transaction. Returned when the `include` parameter is used with the `adjustments_totals` value.',
    }),
  ),
  business: Schema.optionalKey(
    BusinessSchema.annotate({
      description:
        'Business for this transaction. Reflects the entity at the time it was added to the transaction, or its revision if `revised_at` is not `null`. Returned when the `include` parameter is used with the `business` value and the transaction has a `business_id`.',
    }),
  ),
  customer: Schema.optionalKey(
    CustomerSchema.annotate({
      description:
        'Customer for this transaction. Reflects the entity at the time it was added to the transaction, or its revision if `revised_at` is not `null`. Returned when the `include` parameter is used with the `customer` value and the transaction has a `customer_id`.',
    }),
  ),
  discount: Schema.optionalKey(
    DiscountSchema.annotate({
      description:
        'Discount for this transaction. Reflects the entity at the time it was added to the transaction. Returned when the `include` parameter is used with the `discount` value and the transaction has a `discount_id`.',
    }),
  ),
  available_payment_methods: Schema.optionalKey(
    Schema.Array(PaymentMethodTypeSchema).annotate({
      description:
        'List of available payment methods for this transaction. Returned when the `include` parameter is used with the `available_payment_methods` value.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Represents a transaction entity with included entities.' })

export type TransactionIncludes = Schema.Schema.Type<typeof TransactionIncludesSchema>

export const TransactionIncludeQuerySchema = Schema.Literals([
  'address',
  'adjustments',
  'adjustments_totals',
  'available_payment_methods',
  'business',
  'customer',
  'discount',
])

export type TransactionIncludeQuery = Schema.Schema.Type<typeof TransactionIncludeQuerySchema>

export const TransactionOriginQuerySchema = Schema.Literals([
  'api',
  'subscription_charge',
  'subscription_payment_method_change',
  'subscription_recurring',
  'subscription_update',
  'subscription_import',
  'web',
])

export type TransactionOriginQuery = Schema.Schema.Type<typeof TransactionOriginQuerySchema>

export const TransactionStatusQuerySchema = Schema.Literals([
  'draft',
  'ready',
  'billed',
  'paid',
  'completed',
  'canceled',
  'past_due',
])

export type TransactionStatusQuery = Schema.Schema.Type<typeof TransactionStatusQuerySchema>

export const TransactionStatusCreateSchema = Schema.Literals([
  'draft',
  'ready',
  'billed',
  'paid',
  'completed',
  'canceled',
  'past_due',
]).annotate({
  description:
    'Status of this transaction. You may set a transaction to `billed` or `canceled`, other statuses are set automatically by Paddle. Automatically-collected transactions may return `completed` if payment is captured successfully, or `past_due` if payment failed.',
})

export type TransactionStatusCreate = Schema.Schema.Type<typeof TransactionStatusCreateSchema>

export const DiscountCustomSchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ).annotate({
      description:
        'Short description for this discount for your reference. Not shown to customers.',
    }),
    type: DiscountTypeSchema.annotate({
      description:
        'Type of discount. Determines how this discount impacts the checkout or transaction total.',
    }),
    amount: Schema.String.annotate({
      description:
        'Amount to discount by. For `percentage` discounts, must be an amount between `0.01` and `100`. For `flat` and `flat_per_seat` discounts, amount in the lowest denomination for a currency.',
    }),
    recur: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description:
        'Whether this discount applies for multiple subscription billing periods (`true`) or not (`false`). If omitted, defaults to `false`.',
    }),
    maximum_recurring_intervals: Schema.optionalKey(
      Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]).annotate({
        description:
          "Number of subscription billing periods that this discount recurs for. Requires `recur`. `null` if this discount recurs forever.\n\nSubscription renewals, midcycle changes, and one-time charges billed to a subscription aren't considered a redemption. `times_used` is not incremented in these cases.",
      }),
    ),
    custom_data: Schema.optionalKey(
      Schema.Union([CustomDataSchema, Schema.Null]).annotate({
        description: 'Your own structured key-value data.',
      }),
    ),
    restrict_to: Schema.optionalKey(
      Schema.Union([Schema.Array(Schema.String), Schema.Null]).annotate({
        description:
          'Product or price IDs that this discount is for. When including a product ID, all prices for that product can be discounted. `null` if this discount applies to all products and prices.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'description',
          'type',
          'amount',
          'recur',
          'maximum_recurring_intervals',
          'custom_data',
          'restrict_to',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Represents a discount entity for a custom, non-catalog discount.' })

export type DiscountCustom = Schema.Schema.Type<typeof DiscountCustomSchema>

export const TransactionItemCreateWithPriceIdSchema = Schema.Struct({
  quantity: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
    description: 'Quantity of this item on the transaction.',
  }),
  proration: Schema.optionalKey(
    Schema.Union([TransactionItemProrationSchema, Schema.Null]).annotate({
      description:
        'How proration was calculated for this item. Populated when a transaction is created from a subscription change, where `proration_billing_mode` was `prorated_immediately` or `prorated_next_billing_period`. Set automatically by Paddle.',
      readOnly: true,
    }),
  ),
  price_id: PriceIdSchema.annotate({
    description:
      'Paddle ID of an existing catalog price to add to this transaction, prefixed with `pri_`.',
    writeOnly: true,
  }),
}).annotate({
  description:
    "Add a catalog item to a transaction. In this case, the product and price that you're billing for exist in your product catalog in Paddle.",
})

export type TransactionItemCreateWithPriceId = Schema.Schema.Type<
  typeof TransactionItemCreateWithPriceIdSchema
>

export const TransactionItemCreateWithPriceSchema = Schema.Struct({
  quantity: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
    description: 'Quantity of this item on the transaction.',
  }),
  proration: Schema.optionalKey(
    Schema.Union([TransactionItemProrationSchema, Schema.Null]).annotate({
      description:
        'How proration was calculated for this item. Populated when a transaction is created from a subscription change, where `proration_billing_mode` was `prorated_immediately` or `prorated_next_billing_period`. Set automatically by Paddle.',
      readOnly: true,
    }),
  ),
  price: TransactionPriceCreateWithProductIdSchema.annotate({
    description:
      'Price object for a non-catalog item to charge for. Include a `product_id` to relate this non-catalog price to an existing catalog price.',
  }),
}).annotate({
  description:
    "Add a non-catalog price for an existing product in your catalog to a transaction. In this case, the product you're billing for is a catalog product, but you charge a specific price for it.",
})

export type TransactionItemCreateWithPrice = Schema.Schema.Type<
  typeof TransactionItemCreateWithPriceSchema
>

export const TransactionItemCreateWithPriceAndProductSchema = Schema.Struct({
  quantity: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
    description: 'Quantity of this item on the transaction.',
  }),
  proration: Schema.optionalKey(
    Schema.Union([TransactionItemProrationSchema, Schema.Null]).annotate({
      description:
        'How proration was calculated for this item. Populated when a transaction is created from a subscription change, where `proration_billing_mode` was `prorated_immediately` or `prorated_next_billing_period`. Set automatically by Paddle.',
      readOnly: true,
    }),
  ),
  price: TransactionPriceCreateWithProductSchema.annotate({
    description:
      'Price object for a non-catalog item to charge for. Include a `product` object to create a non-catalog product for this non-catalog price.',
  }),
}).annotate({
  description:
    "Add a non-catalog price for a non-catalog product in your catalog to a transaction. In this case, the product and price that you're billing for are specific to this transaction.",
})

export type TransactionItemCreateWithPriceAndProduct = Schema.Schema.Type<
  typeof TransactionItemCreateWithPriceAndProductSchema
>

export const TransactionItemCreateSchema = Schema.Union([
  TransactionItemCreateWithPriceIdSchema,
  TransactionItemCreateWithPriceSchema,
  TransactionItemCreateWithPriceAndProductSchema,
])

export type TransactionItemCreate = Schema.Schema.Type<typeof TransactionItemCreateSchema>

export const TransactionCheckoutCreateSchema = Schema.Struct({
  url: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.Null]).annotate({
      description:
        'Checkout URL to use for the payment link for this transaction. Pass the URL for an approved domain, or `null` to set to your default payment URL.\n\nPaddle returns a unique payment link composed of the URL passed or your default payment URL + `?_ptxn=` and the Paddle ID for this transaction.',
    }),
  ),
}).annotate({
  description:
    'Paddle Checkout details for this transaction. You may pass a URL when creating or updating an automatically-collected transaction, or when creating or updating a manually-collected transaction where `billing_details.enable_checkout` is `true`.',
})

export type TransactionCheckoutCreate = Schema.Schema.Type<typeof TransactionCheckoutCreateSchema>

export const TransactionCreateSchema = Schema.Struct({
  id: Schema.optionalKey(TransactionIdSchema.annotate({ readOnly: true })),
  status: Schema.optionalKey(
    TransactionStatusCreateSchema.annotate({
      description:
        'Status of this transaction. You may set a transaction to `billed` when creating,\nor omit to let Paddle set the status. Transactions are created as `ready` if they have\nan `address_id`, `customer_id`, and `items`, otherwise they are created as `draft`.\n\nMarking as `billed` when creating is typically used when working with manually-collected\ntransactions as part of an invoicing workflow. Billed transactions cannot be updated, only canceled.',
    }),
  ),
  customer_id: Schema.optionalKey(
    Schema.Union([CustomerIdSchema, Schema.Null]).annotate({
      description:
        'Paddle ID of the customer that this transaction is for, prefixed with `ctm_`. If omitted, transaction status is `draft`.',
    }),
  ),
  address_id: Schema.optionalKey(
    Schema.Union([AddressIdSchema, Schema.Null]).annotate({
      description:
        'Paddle ID of the address that this transaction is for, prefixed with `add_`. Requires `customer_id`. If omitted, transaction status is `draft`.',
    }),
  ),
  business_id: Schema.optionalKey(
    Schema.Union([BusinessIdSchema, Schema.Null]).annotate({
      description:
        'Paddle ID of the business that this transaction is for, prefixed with `biz_`. Requires `customer_id`. ',
    }),
  ),
  custom_data: Schema.optionalKey(
    Schema.Union([CustomDataSchema, Schema.Null]).annotate({
      description: 'Your own structured key-value data.',
    }),
  ),
  currency_code: Schema.optionalKey(
    Schema.Union([CurrencyCodeSchema, Schema.Null]).annotate({
      description:
        'Supported three-letter ISO 4217 currency code. Must be `USD`, `EUR`, or `GBP` if `collection_mode` is `manual`.',
    }),
  ),
  origin: Schema.optionalKey(PublicTransactionOriginSchema),
  subscription_id: Schema.optionalKey(
    Schema.Union([SubscriptionIdSchema, Schema.Null]).annotate({
      description:
        'Paddle ID of the subscription that this transaction is for, prefixed with `sub_`.',
    }),
  ),
  invoice_id: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.Null]).annotate({
      description:
        'Paddle ID of the invoice that this transaction is related to, prefixed with `inv_`. Used for compatibility with the Paddle Invoice API, which is now deprecated. This field is scheduled to be removed in the next version of the Paddle API.',
      jsonSchemaExamples: ['inv_01ghbk4xjn4qdsmstcwzgcgg35'],
      jsonSchemaDeprecated: true,
      readOnly: true,
    }),
  ),
  invoice_number: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.Null]).annotate({
      description:
        'Invoice number for this transaction. Automatically generated by Paddle when you mark a transaction as `billed` where `collection_mode` is `manual`.',
      jsonSchemaExamples: ['123-45678'],
      readOnly: true,
    }),
  ),
  collection_mode: CollectionModeSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed('automatic')),
  ).annotate({
    description:
      'How payment is collected for this transaction. `automatic` for checkout, `manual` for invoices. If omitted, defaults to `automatic`.',
  }),
  discount_id: Schema.optionalKey(
    Schema.Union([DiscountIdSchema, Schema.Null]).annotate({
      description:
        'Paddle ID of the discount to apply to this transaction, prefixed with `dsc_`. Send one of `discount_id` or `discount`.',
    }),
  ),
  discount: Schema.optionalKey(
    Schema.Union([DiscountCustomSchema, Schema.Null]).annotate({
      description:
        'Apply a non-catalog discount to a transaction. Send one of `discount_id` or `discount`.',
    }),
  ),
  billing_details: Schema.optionalKey(
    Schema.Union([BillingDetailsCreateSchema, Schema.Null]).annotate({
      description: 'Details for invoicing. Required if `collection_mode` is `manual`.',
    }),
  ),
  billing_period: Schema.optionalKey(
    Schema.Union([TimePeriodSchema, Schema.Null]).annotate({
      description:
        'Time period that this transaction is for. Set automatically by Paddle for subscription renewals to describe the period that charges are for.',
    }),
  ),
  items: Schema.Array(TransactionItemCreateSchema)
    .check(Schema.isMinLength(1), Schema.isMaxLength(100))
    .annotate({
      description:
        "List of items to charge for. You can charge for items that you've added to your catalog by passing the Paddle ID of an existing price entity, or you can charge for non-catalog items by passing a price object.\n\nNon-catalog items can be for existing products, or you can pass a product object as part of your price to charge for a non-catalog product.",
    }),
  details: Schema.optionalKey(TransactionDetailsSchema.annotate({ readOnly: true })),
  payments: Schema.optionalKey(
    Schema.Array(TransactionPaymentAttemptSchema).annotate({
      description:
        'List of payment attempts for this transaction, including successful payments. Sorted by `created_at` in descending order, so most recent attempts are returned first.',
      readOnly: true,
    }),
  ),
  checkout: Schema.optionalKey(
    Schema.Union([TransactionCheckoutCreateSchema, Schema.Null]).annotate({
      description:
        'Paddle Checkout details for this transaction. You may pass a URL when creating or updating an automatically-collected transaction, or when creating or updating a manually-collected transaction where `billing_details.enable_checkout` is `true`.',
    }),
  ),
  created_at: Schema.optionalKey(CreatedAtSchema.annotate({ readOnly: true })),
  updated_at: Schema.optionalKey(UpdatedAtSchema.annotate({ readOnly: true })),
  billed_at: Schema.optionalKey(
    Schema.Union([TimestampSchema, Schema.Null]).annotate({
      description:
        "RFC 3339 datetime string of when this transaction was marked as `billed`. `null` for transactions that aren't `billed` or `completed`. Set automatically by Paddle.",
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Represents a transaction entity when creating transactions.' })

export type TransactionCreate = Schema.Schema.Type<typeof TransactionCreateSchema>

export const TransactionItemUpdateSchema = Schema.Union([
  TransactionItemCreateWithPriceIdSchema,
  TransactionItemCreateWithPriceSchema,
  TransactionItemCreateWithPriceAndProductSchema,
])

export type TransactionItemUpdate = Schema.Schema.Type<typeof TransactionItemUpdateSchema>

export const UpdateTransactionSchema = Schema.Struct({
  id: Schema.optionalKey(TransactionIdSchema.annotate({ readOnly: true })),
  status: Schema.optionalKey(
    TransactionStatusSchema.annotate({
      description:
        'Status of this transaction. You may set a transaction to `billed` or `canceled`. Billed transactions cannot be updated, only canceled.\n\nFor manually-collected transactions, marking as `billed` is essentially issuing an invoice.\n\nYou can cancel transactions that are `draft`, `ready`, `billed`, or `past_due`, except transactions that Paddle created for a subscription and automatically-collected transactions that are `past_due`.',
    }),
  ),
  customer_id: Schema.optionalKey(
    Schema.Union([CustomerIdSchema, Schema.Null]).annotate({
      description: 'Paddle ID of the customer that this transaction is for, prefixed with `ctm_`.',
    }),
  ),
  address_id: Schema.optionalKey(
    Schema.Union([AddressIdSchema, Schema.Null]).annotate({
      description: 'Paddle ID of the address that this transaction is for, prefixed with `add_`.',
    }),
  ),
  business_id: Schema.optionalKey(
    Schema.Union([BusinessIdSchema, Schema.Null]).annotate({
      description: 'Paddle ID of the business that this transaction is for, prefixed with `biz_`.',
    }),
  ),
  custom_data: Schema.optionalKey(
    Schema.Union([CustomDataSchema, Schema.Null]).annotate({
      description: 'Your own structured key-value data.',
    }),
  ),
  currency_code: Schema.optionalKey(
    Schema.Union([CurrencyCodeSchema, Schema.Null]).annotate({
      description:
        'Supported three-letter ISO 4217 currency code. Must be `USD`, `EUR`, or `GBP` if `collection_mode` is `manual`.',
    }),
  ),
  origin: Schema.optionalKey(PublicTransactionOriginSchema),
  subscription_id: Schema.optionalKey(
    Schema.Union([SubscriptionIdSchema, Schema.Null]).annotate({
      description:
        'Paddle ID of the subscription that this transaction is for, prefixed with `sub_`.',
    }),
  ),
  invoice_id: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.Null]).annotate({
      description:
        'Paddle ID of the invoice that this transaction is related to, prefixed with `inv_`. Used for compatibility with the Paddle Invoice API, which is now deprecated. This field is scheduled to be removed in the next version of the Paddle API.',
      jsonSchemaExamples: ['inv_01ghbk4xjn4qdsmstcwzgcgg35'],
      jsonSchemaDeprecated: true,
      readOnly: true,
    }),
  ),
  invoice_number: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.Null]).annotate({
      description:
        'Invoice number for this transaction. Automatically generated by Paddle when you mark a transaction as `billed` where `collection_mode` is `manual`.',
      jsonSchemaExamples: ['123-45678'],
      readOnly: true,
    }),
  ),
  collection_mode: Schema.optionalKey(
    CollectionModeSchema.annotate({
      description:
        'How payment is collected for this transaction. `automatic` for checkout, `manual` for invoices.',
    }),
  ),
  discount_id: Schema.optionalKey(
    Schema.Union([DiscountIdSchema, Schema.Null]).annotate({
      description:
        'Paddle ID of the discount to apply to this transaction, prefixed with `dsc_`. Send one of `discount_id` or `discount`.',
    }),
  ),
  discount: Schema.optionalKey(
    Schema.Union([DiscountCustomSchema, Schema.Null]).annotate({
      description:
        'Apply a non-catalog discount to a transaction. Send one of `discount_id` or `discount`.',
    }),
  ),
  billing_details: Schema.optionalKey(
    Schema.Union([BillingDetailsUpdateSchema, Schema.Null]).annotate({
      description: 'Details for invoicing. Required if `collection_mode` is `manual`.',
    }),
  ),
  billing_period: Schema.optionalKey(
    Schema.Union([TimePeriodSchema, Schema.Null]).annotate({
      description:
        'Time period that this transaction is for. Set automatically by Paddle for subscription renewals to describe the period that charges are for.',
    }),
  ),
  items: Schema.optionalKey(
    Schema.Array(TransactionItemUpdateSchema)
      .check(Schema.isMinLength(1), Schema.isMaxLength(100))
      .annotate({
        description:
          'List of items on this transaction.\n\nWhen making a request, each object must contain either a `price_id` or a `price` object, and a `quantity`.\n\nInclude a `price_id` to charge for an existing catalog item, or a `price` object to charge for a non-catalog item.',
      }),
  ),
  details: Schema.optionalKey(TransactionDetailsSchema.annotate({ readOnly: true })),
  payments: Schema.optionalKey(
    Schema.Array(TransactionPaymentAttemptSchema).annotate({
      description:
        'List of payment attempts for this transaction, including successful payments. Sorted by `created_at` in descending order, so most recent attempts are returned first.',
      readOnly: true,
    }),
  ),
  checkout: Schema.optionalKey(
    Schema.Union([TransactionCheckoutCreateSchema, Schema.Null]).annotate({
      description:
        'Paddle Checkout details for this transaction. You may pass a URL when creating or updating an automatically-collected transaction, or when creating or updating a manually-collected transaction where `billing_details.enable_checkout` is `true`.',
    }),
  ),
  created_at: Schema.optionalKey(CreatedAtSchema.annotate({ readOnly: true })),
  updated_at: Schema.optionalKey(UpdatedAtSchema.annotate({ readOnly: true })),
  billed_at: Schema.optionalKey(
    Schema.Union([TimestampSchema, Schema.Null]).annotate({
      description:
        "RFC 3339 datetime string of when this transaction was marked as `billed`. `null` for transactions that aren't `billed` or `completed`. Set automatically by Paddle.",
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Represents a transaction entity when updating transactions.' })

export type UpdateTransaction = Schema.Schema.Type<typeof UpdateTransactionSchema>

export const PricePreviewSchema = Schema.Struct({
  id: Schema.Union([PriceIdSchema, Schema.Null]).annotate({
    description:
      'Unique Paddle ID for this price, prefixed with `pri_`.\nThe value is null for custom prices being previewed.',
    readOnly: true,
  }),
  product_id: Schema.Union([ProductIdSchema, Schema.Null]).annotate({
    description:
      'Paddle ID for the product that this price is for, prefixed with `pro_`.\nThe value is null for custom products being previewed.',
  }),
  description: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 2, {
      expected: 'a string of at least 2 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 500, {
      expected: 'a string of at most 500 characters',
    }),
  ).annotate({
    description:
      'Internal description for this price, not shown to customers. Typically notes for your team.',
  }),
  type: CatalogTypeSchema.pipe(Schema.withDecodingDefault(Effect.succeed('standard'))),
  name: Schema.Union([PriceNameSchema, Schema.Null]),
  billing_cycle: Schema.Union([DurationSchema, Schema.Null]).annotate({
    description:
      'How often this price should be charged. `null` if price is non-recurring (one-time).',
  }),
  trial_period: Schema.Union([PriceTrialDurationSchema, Schema.Null]).annotate({
    description:
      'Trial period for the product related to this price. The billing cycle begins once the trial period is over. `null` for no trial period. Requires `billing_cycle`.',
  }),
  tax_mode: TaxModeSchema.pipe(Schema.withDecodingDefault(Effect.succeed('account_setting'))),
  unit_price: MoneySchema.annotate({
    description:
      'Base price. This price applies to all customers, except for customers located in countries where you have `unit_price_overrides`.',
  }),
  unit_price_overrides: Schema.Array(UnitPriceOverrideSchema)
    .check(Schema.isMaxLength(250))
    .annotate({
      description:
        'List of unit price overrides. Use to override the base price with a custom price and currency for a country or group of countries.',
    }),
  quantity: PriceQuantitySchema.annotate({
    description:
      'Limits on how many times the related product can be purchased at this price. Useful for discount campaigns.',
  }),
  status: StatusSchema.pipe(Schema.withDecodingDefault(Effect.succeed('active'))),
  custom_data: Schema.Union([CustomDataSchema, Schema.Null]).annotate({
    description: 'Your own structured key-value data.',
  }),
  import_meta: Schema.Union([ImportMetaSchema, Schema.Null]).annotate({
    description: 'Import information for this entity. `null` if this entity is not imported.',
  }),
  created_at: CreatedAtSchema.annotate({ readOnly: true }),
  updated_at: UpdatedAtSchema.annotate({ readOnly: true }),
}).annotate({ description: 'Represents a price preview entity.' })

export type PricePreview = Schema.Schema.Type<typeof PricePreviewSchema>

export const TransactionPreviewItemSchema = Schema.Struct({
  quantity: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Quantity of this item on the transaction.',
  }),
  include_in_totals: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate(
    {
      description:
        'Whether this item should be included in totals for this transaction preview. Typically used to exclude one-time charges from calculations.',
    },
  ),
  proration: Schema.Union([TransactionItemProrationSchema, Schema.Null]).annotate({
    description: 'How proration was calculated for this item. `null` for transaction previews.',
    readOnly: true,
  }),
  price: PricePreviewSchema.annotate({ readOnly: true }),
})

export type TransactionPreviewItem = Schema.Schema.Type<typeof TransactionPreviewItemSchema>

export const TransactionPreviewSchema = Schema.Struct({
  customer_id: Schema.Union([CustomerIdSchema, Schema.Null]).annotate({
    description:
      'Paddle ID of the customer that this transaction preview is for, prefixed with `ctm_`.',
  }),
  address_id: Schema.Union([AddressIdSchema, Schema.Null]).annotate({
    description:
      'Paddle ID of the address that this transaction preview is for, prefixed with `add_`. Send one of `address_id`, `customer_ip_address`, or the `address` object when previewing.',
  }),
  business_id: Schema.Union([BusinessIdSchema, Schema.Null]).annotate({
    description:
      'Paddle ID of the business that this transaction preview is for, prefixed with `biz_`.',
  }),
  currency_code: CurrencyCodeSchema.annotate({
    description: 'Supported three-letter ISO 4217 currency code.',
  }),
  discount_id: Schema.Union([DiscountIdSchema, Schema.Null]).annotate({
    description:
      'Paddle ID of the discount applied to this transaction preview, prefixed with `dsc_`.',
  }),
  customer_ip_address: Schema.Union([Schema.String, Schema.Null]).annotate({
    description:
      'IP address for this transaction preview. Send one of `address_id`, `customer_ip_address`, or the `address` object when previewing.',
  }),
  address: Schema.Union([AddressPreviewSchema, Schema.Null]).annotate({
    description:
      'Address for this transaction preview. Send one of `address_id`, `customer_ip_address`, or the `address` object when previewing.',
  }),
  ignore_trials: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Whether trials should be ignored for transaction preview calculations.\n\nBy default, recurring items with trials are considered to have a zero charge when previewing. Set to `true` to disable this.',
  }),
  items: Schema.Array(TransactionPreviewItemSchema)
    .check(Schema.isMinLength(1), Schema.isMaxLength(100))
    .annotate({ description: 'List of items to preview transaction calculations for.' }),
  details: TransactionPreviewDetailsSchema.annotate({ readOnly: true }),
  available_payment_methods: Schema.Array(PaymentMethodTypeSchema).annotate({
    description:
      'List of available payment methods for Paddle Checkout given the price and location information passed.',
    readOnly: true,
  }),
}).annotate({ description: 'Represents a transaction entity when previewing transactions.' })

export type TransactionPreview = Schema.Schema.Type<typeof TransactionPreviewSchema>

export const TransactionPreviewItemWithPriceIdRequestSchema = Schema.Struct({
  quantity: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Quantity of this item on the transaction.',
  }),
  include_in_totals: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate(
    {
      description:
        'Whether this item should be included in totals for this transaction preview. Typically used to exclude one-time charges from calculations.',
    },
  ),
  proration: Schema.optionalKey(
    Schema.Union([TransactionItemProrationSchema, Schema.Null]).annotate({
      description: 'How proration was calculated for this item. `null` for transaction previews.',
      readOnly: true,
    }),
  ),
  price_id: PriceIdSchema.annotate({
    description:
      'Paddle ID of an existing catalog price to preview charging for, prefixed with `pri_`.',
    writeOnly: true,
  }),
}).annotate({
  description:
    "Add a catalog item to a transaction. In this case, the product and price that you're billing for exist in your product catalog in Paddle.",
})

export type TransactionPreviewItemWithPriceIdRequest = Schema.Schema.Type<
  typeof TransactionPreviewItemWithPriceIdRequestSchema
>

export const TransactionPreviewItemWithPriceRequestSchema = Schema.Struct({
  quantity: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Quantity of this item on the transaction.',
  }),
  include_in_totals: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate(
    {
      description:
        'Whether this item should be included in totals for this transaction preview. Typically used to exclude one-time charges from calculations.',
    },
  ),
  proration: Schema.optionalKey(
    Schema.Union([TransactionItemProrationSchema, Schema.Null]).annotate({
      description: 'How proration was calculated for this item. `null` for transaction previews.',
      readOnly: true,
    }),
  ),
  price: TransactionPriceCreateWithProductIdSchema.annotate({
    description:
      'Price object for a non-catalog item to preview charging for. Include a `product_id` to relate this non-catalog price to an existing catalog price.',
  }),
}).annotate({
  description:
    "Add a non-catalog price for an existing product in your catalog to a transaction. In this case, the product you're billing for is a catalog product, but you charge a specific price for it.",
})

export type TransactionPreviewItemWithPriceRequest = Schema.Schema.Type<
  typeof TransactionPreviewItemWithPriceRequestSchema
>

export const TransactionPreviewItemWithPriceAndProductRequestSchema = Schema.Struct({
  quantity: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Quantity of this item on the transaction.',
  }),
  include_in_totals: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate(
    {
      description:
        'Whether this item should be included in totals for this transaction preview. Typically used to exclude one-time charges from calculations.',
    },
  ),
  proration: Schema.optionalKey(
    Schema.Union([TransactionItemProrationSchema, Schema.Null]).annotate({
      description: 'How proration was calculated for this item. `null` for transaction previews.',
      readOnly: true,
    }),
  ),
  price: TransactionPriceCreateWithProductSchema.annotate({
    description:
      'Price object for a non-catalog item to preview charging for. Include a `product` object to create a non-catalog product for this non-catalog price.',
  }),
}).annotate({
  description:
    "Add a non-catalog price for a non-catalog product in your catalog to a transaction. In this case, the product and price that you're billing for are specific to this transaction.",
})

export type TransactionPreviewItemWithPriceAndProductRequest = Schema.Schema.Type<
  typeof TransactionPreviewItemWithPriceAndProductRequestSchema
>

export const TransactionPreviewCreateItemsSchema = Schema.Union([
  TransactionPreviewItemWithPriceIdRequestSchema,
  TransactionPreviewItemWithPriceRequestSchema,
  TransactionPreviewItemWithPriceAndProductRequestSchema,
])

export type TransactionPreviewCreateItems = Schema.Schema.Type<
  typeof TransactionPreviewCreateItemsSchema
>

export const TransactionPreviewCreateWithoutAddressSchema = Schema.Struct({
  customer_id: Schema.optionalKey(
    Schema.Union([CustomerIdSchema, Schema.Null]).annotate({
      description:
        'Paddle ID of the customer that this transaction preview is for, prefixed with `ctm_`.',
    }),
  ),
  currency_code: Schema.optionalKey(
    Schema.Union([CurrencyCodeSchema, Schema.Null]).annotate({
      description: 'Supported three-letter ISO 4217 currency code.',
    }),
  ),
  discount_id: Schema.optionalKey(
    Schema.Union([DiscountIdSchema, Schema.Null]).annotate({
      description:
        'Paddle ID of the discount to apply to this transaction preview, prefixed with `dsc_`. Send one of `discount_id` or `discount`.',
    }),
  ),
  discount: Schema.optionalKey(
    Schema.Union([DiscountCustomSchema, Schema.Null]).annotate({
      description:
        'Apply a non-catalog discount to a transaction. Send one of `discount_id` or `discount`.',
    }),
  ),
  ignore_trials: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Whether trials should be ignored for transaction preview calculations.\n\nBy default, recurring items with trials are considered to have a zero charge when previewing. Set to `true` to disable this.',
  }),
  items: Schema.Array(TransactionPreviewCreateItemsSchema).annotate({
    description:
      "List of items to preview charging for. You can preview charging for items that you've added to your catalog by passing the Paddle ID of an existing price entity, or you can preview charging for non-catalog items by passing a price object.\n\nNon-catalog items can be for existing products, or you can pass a product object as part of your price to preview charging for a non-catalog product.",
  }),
}).annotate({ description: 'Preview a transaction without using any address information.' })

export type TransactionPreviewCreateWithoutAddress = Schema.Schema.Type<
  typeof TransactionPreviewCreateWithoutAddressSchema
>

export const TransactionPreviewCreateAddressSchema = Schema.Struct({
  customer_id: Schema.optionalKey(
    Schema.Union([CustomerIdSchema, Schema.Null]).annotate({
      description:
        'Paddle ID of the customer that this transaction preview is for, prefixed with `ctm_`.',
    }),
  ),
  currency_code: Schema.optionalKey(
    Schema.Union([CurrencyCodeSchema, Schema.Null]).annotate({
      description: 'Supported three-letter ISO 4217 currency code.',
    }),
  ),
  discount_id: Schema.optionalKey(
    Schema.Union([DiscountIdSchema, Schema.Null]).annotate({
      description:
        'Paddle ID of the discount to apply to this transaction preview, prefixed with `dsc_`. Send one of `discount_id` or `discount`.',
    }),
  ),
  discount: Schema.optionalKey(
    Schema.Union([DiscountCustomSchema, Schema.Null]).annotate({
      description:
        'Apply a non-catalog discount to a transaction. Send one of `discount_id` or `discount`.',
    }),
  ),
  ignore_trials: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Whether trials should be ignored for transaction preview calculations.\n\nBy default, recurring items with trials are considered to have a zero charge when previewing. Set to `true` to disable this.',
  }),
  items: Schema.Array(TransactionPreviewCreateItemsSchema).annotate({
    description:
      "List of items to preview charging for. You can preview charging for items that you've added to your catalog by passing the Paddle ID of an existing price entity, or you can preview charging for non-catalog items by passing a price object.\n\nNon-catalog items can be for existing products, or you can pass a product object as part of your price to preview charging for a non-catalog product.",
  }),
  address: AddressPreviewCreateSchema.annotate({
    description: 'Address for this transaction preview.',
  }),
}).annotate({
  description: 'Paddle uses the country and ZIP code (where supplied) to calculate totals.',
})

export type TransactionPreviewCreateAddress = Schema.Schema.Type<
  typeof TransactionPreviewCreateAddressSchema
>

export const TransactionPreviewCreateIpAddressSchema = Schema.Struct({
  customer_id: Schema.optionalKey(
    Schema.Union([CustomerIdSchema, Schema.Null]).annotate({
      description:
        'Paddle ID of the customer that this transaction preview is for, prefixed with `ctm_`.',
    }),
  ),
  currency_code: Schema.optionalKey(
    Schema.Union([CurrencyCodeSchema, Schema.Null]).annotate({
      description: 'Supported three-letter ISO 4217 currency code.',
    }),
  ),
  discount_id: Schema.optionalKey(
    Schema.Union([DiscountIdSchema, Schema.Null]).annotate({
      description:
        'Paddle ID of the discount to apply to this transaction preview, prefixed with `dsc_`. Send one of `discount_id` or `discount`.',
    }),
  ),
  discount: Schema.optionalKey(
    Schema.Union([DiscountCustomSchema, Schema.Null]).annotate({
      description:
        'Apply a non-catalog discount to a transaction. Send one of `discount_id` or `discount`.',
    }),
  ),
  ignore_trials: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Whether trials should be ignored for transaction preview calculations.\n\nBy default, recurring items with trials are considered to have a zero charge when previewing. Set to `true` to disable this.',
  }),
  items: Schema.Array(TransactionPreviewCreateItemsSchema).annotate({
    description:
      "List of items to preview charging for. You can preview charging for items that you've added to your catalog by passing the Paddle ID of an existing price entity, or you can preview charging for non-catalog items by passing a price object.\n\nNon-catalog items can be for existing products, or you can pass a product object as part of your price to preview charging for a non-catalog product.",
  }),
  customer_ip_address: Schema.String.annotate({
    description: 'IP address for this transaction preview.',
  }),
}).annotate({ description: 'Paddle fetches location using the IP address to calculate totals.' })

export type TransactionPreviewCreateIpAddress = Schema.Schema.Type<
  typeof TransactionPreviewCreateIpAddressSchema
>

export const TransactionPreviewCreatePaddleIdsSchema = Schema.Struct({
  currency_code: Schema.optionalKey(
    Schema.Union([CurrencyCodeSchema, Schema.Null]).annotate({
      description: 'Supported three-letter ISO 4217 currency code.',
    }),
  ),
  discount_id: Schema.optionalKey(
    Schema.Union([DiscountIdSchema, Schema.Null]).annotate({
      description:
        'Paddle ID of the discount to apply to this transaction preview, prefixed with `dsc_`. Send one of `discount_id` or `discount`.',
    }),
  ),
  discount: Schema.optionalKey(
    Schema.Union([DiscountCustomSchema, Schema.Null]).annotate({
      description:
        'Apply a non-catalog discount to a transaction. Send one of `discount_id` or `discount`.',
    }),
  ),
  ignore_trials: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Whether trials should be ignored for transaction preview calculations.\n\nBy default, recurring items with trials are considered to have a zero charge when previewing. Set to `true` to disable this.',
  }),
  items: Schema.Array(TransactionPreviewCreateItemsSchema).annotate({
    description:
      "List of items to preview charging for. You can preview charging for items that you've added to your catalog by passing the Paddle ID of an existing price entity, or you can preview charging for non-catalog items by passing a price object.\n\nNon-catalog items can be for existing products, or you can pass a product object as part of your price to preview charging for a non-catalog product.",
  }),
  customer_id: CustomerIdSchema.annotate({
    description:
      'Paddle ID of the customer that this transaction preview is for, prefixed with `ctm_`.',
  }),
  address_id: AddressIdSchema.annotate({
    description:
      'Paddle ID of the address that this transaction preview is for, prefixed with `add_`. Requires `customer_id`.',
  }),
  business_id: Schema.optionalKey(
    Schema.Union([BusinessIdSchema, Schema.Null]).annotate({
      description:
        'Paddle ID of the business that this transaction preview is for, prefixed with `biz_`.',
    }),
  ),
}).annotate({
  description:
    'Paddle uses existing customer data to calculate totals. Typically used for logged-in customers.',
})

export type TransactionPreviewCreatePaddleIds = Schema.Schema.Type<
  typeof TransactionPreviewCreatePaddleIdsSchema
>

export const TransactionPreviewCreateSchema = Schema.Union([
  TransactionPreviewCreateWithoutAddressSchema,
  TransactionPreviewCreateAddressSchema,
  TransactionPreviewCreateIpAddressSchema,
  TransactionPreviewCreatePaddleIdsSchema,
])

export type TransactionPreviewCreate = Schema.Schema.Type<typeof TransactionPreviewCreateSchema>

export const TransactionReviseCustomerSchema = Schema.Struct({
  name: Schema.optionalKey(
    NameSchema.annotate({
      description: 'Revised name of the customer for this transaction.',
      jsonSchemaExamples: ['Sam Miller'],
    }),
  ),
}).annotate({ description: 'Revised customer information for this transaction.' })

export type TransactionReviseCustomer = Schema.Schema.Type<typeof TransactionReviseCustomerSchema>

export const TransactionReviseBusinessSchema = Schema.Struct({
  name: Schema.optionalKey(
    NameSchema.annotate({
      description: 'Revised name of the business for this transaction.',
      jsonSchemaExamples: ['ChatApp Inc.'],
    }),
  ),
  tax_identifier: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ).annotate({
      description:
        "Revised tax or VAT number for this transaction. You can't remove a valid tax or VAT number, only replace it with another valid one. Paddle automatically creates an adjustment to refund any tax where applicable.",
      jsonSchemaExamples: ['AB0123456789'],
    }),
  ),
}).annotate({ description: 'Revised business information for this transaction.' })

export type TransactionReviseBusiness = Schema.Schema.Type<typeof TransactionReviseBusinessSchema>

export const TransactionReviseAddressSchema = Schema.Struct({
  first_line: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ).annotate({
      description: 'Revised first line of the address for this transaction.',
      jsonSchemaExamples: ['3811 Ditmars Blvd'],
    }),
  ),
  second_line: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.Null]).annotate({
      description: 'Revised second line of the address for this transaction.',
    }),
  ),
  city: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ).annotate({
      description: 'Revised city of the address for this transaction.',
      jsonSchemaExamples: ['Astoria'],
    }),
  ),
  region: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 200, {
        expected: 'a string of at most 200 characters',
      }),
    ).annotate({
      description: 'Revised state, county, or region of the address for this transaction.',
      jsonSchemaExamples: ['NY'],
    }),
  ),
}).annotate({ description: 'Revised address information for this transaction.' })

export type TransactionReviseAddress = Schema.Schema.Type<typeof TransactionReviseAddressSchema>

export const TransactionReviseSchema = Schema.StructWithRest(
  Schema.Struct({
    customer: Schema.optionalKey(
      TransactionReviseCustomerSchema.annotate({
        description: 'Revised customer information for this transaction.',
      }),
    ),
    business: Schema.optionalKey(
      TransactionReviseBusinessSchema.annotate({
        description: 'Revised business information for this transaction.',
      }),
    ),
    address: Schema.optionalKey(
      TransactionReviseAddressSchema.annotate({
        description: 'Revised address information for this transaction.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['customer', 'business', 'address'].includes(key)),
    ),
  )
  .annotate({ description: 'Represents a customer information revision for a transaction.' })

export type TransactionRevise = Schema.Schema.Type<typeof TransactionReviseSchema>

export const GetInvoicePdfSchema = Schema.Struct({
  url: Schema.String.annotate({ description: 'URL of the requested resource.' }),
})

export type GetInvoicePdf = Schema.Schema.Type<typeof GetInvoicePdfSchema>

export const GetInvoicePdfResponseSchema = Schema.Struct({
  meta: MetaSchema,
  data: GetInvoicePdfSchema,
})

export type GetInvoicePdfResponse = Schema.Schema.Type<typeof GetInvoicePdfResponseSchema>

export const VerificationIdSchema = Schema.String.check(
  Schema.isPattern(/^slrvrf_[a-z\d]{26}$/),
).annotate({
  description: 'Unique Paddle ID for this verification entity, prefixed with `slrvrf_`.',
  jsonSchemaExamples: ['slrvrf_01gjn16x6xxb6vkznqwfphthxb'],
})

export type VerificationId = Schema.Schema.Type<typeof VerificationIdSchema>

export const VerificationStatusSchema = Schema.Literals([
  'pending',
  'in_progress',
  'in_review',
  'action_required',
  'completed',
  'failed',
  'canceled',
]).annotate({
  description: 'Overall status of the verification, derived from the status of its steps.',
})

export type VerificationStatus = Schema.Schema.Type<typeof VerificationStatusSchema>

export const VerificationStepIdSchema = Schema.String.check(
  Schema.isPattern(/^slrvrfstp_[a-z\d]{26}$/),
).annotate({
  description: 'Unique Paddle ID for this verification step entity, prefixed with `slrvrfstp_`.',
  jsonSchemaExamples: ['slrvrfstp_01hksn4p20bgwhe1szzep44dmt'],
})

export type VerificationStepId = Schema.Schema.Type<typeof VerificationStepIdSchema>

export const VerificationStepKeySchema = Schema.Literals([
  'account_setup',
  'domain_review',
  'business_identification',
  'identity_verification',
  'final_review',
  'automated_review',
]).annotate({ description: 'Key of the verification step.' })

export type VerificationStepKey = Schema.Schema.Type<typeof VerificationStepKeySchema>

export const VerificationStepStatusSchema = Schema.Literals([
  'pending',
  'in_progress',
  'in_review',
  'action_required',
  'failed',
  'completed',
  'canceled',
]).annotate({
  description:
    'Status of the verification step.\n\nSteps are created as `pending` initially, then move through `in_progress` and `in_review` states as Paddle processes each step.',
})

export type VerificationStepStatus = Schema.Schema.Type<typeof VerificationStepStatusSchema>

export const VerificationStepSchema = Schema.StructWithRest(
  Schema.Struct({
    id: VerificationStepIdSchema.annotate({ readOnly: true }),
    key: VerificationStepKeySchema.annotate({ readOnly: true }),
    status: VerificationStepStatusSchema.annotate({ readOnly: true }),
    expires_at: Schema.Union([TimestampSchema, Schema.Null]).annotate({
      description:
        'RFC 3339 datetime string of when this step expires. `null` if this step never expires.',
      readOnly: true,
    }),
    created_at: CreatedAtSchema.annotate({ readOnly: true }),
    updated_at: UpdatedAtSchema.annotate({ readOnly: true }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['id', 'key', 'status', 'expires_at', 'created_at', 'updated_at'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Represents a verification step entity.' })

export type VerificationStep = Schema.Schema.Type<typeof VerificationStepSchema>

export const VerificationSchema = Schema.StructWithRest(
  Schema.Struct({
    id: VerificationIdSchema.annotate({ readOnly: true }),
    status: VerificationStatusSchema.annotate({
      description:
        'Overall status of the verification, derived from the status of its steps. `pending` until the first step exists.',
      readOnly: true,
    }),
    verification_type: VerificationTypeSchema.annotate({
      description: 'Type of verification. An account has at most one `onboarding` verification.',
      readOnly: true,
    }),
    created_at: CreatedAtSchema.annotate({ readOnly: true }),
    updated_at: UpdatedAtSchema.annotate({ readOnly: true }),
    steps: Schema.Array(VerificationStepSchema).annotate({
      description: 'Verification steps that make up this verification.',
      readOnly: true,
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['id', 'status', 'verification_type', 'created_at', 'updated_at', 'steps'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Represents a verification entity.' })

export type Verification = Schema.Schema.Type<typeof VerificationSchema>

export const FilterIdParamParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => {
        if (typeof input !== 'string') return input
        const text = input
        return text === '' ? [] : text.split(',')
      },
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(Schema.Array(Schema.String)),
    ),
  ),
)
export const PaginationParamsAfterParamsSchema = Schema.String
export const PaginationParamsPerPageParamsSchema = Schema.String.check(
  Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
)
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200))
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(50)))
export const ListAddressesQueryParamsOrderByParamsSchema = Schema.String.pipe(
  Schema.withDecodingDefaultType(Effect.succeed('id[DESC]')),
)
export const DefaultStatusQueryParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => {
        if (typeof input !== 'string') return input
        const text = input
        return text === '' ? [] : text.split(',')
      },
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(Schema.Array(StatusQuerySchema)),
    ).pipe(Schema.withDecodingDefaultType(Effect.succeed(['active']))),
  ),
)
export const ListAddressesQueryParamsSearchParamsSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 100, {
    expected: 'a string of at most 100 characters',
  }),
)
export const CustomerIdPathParamParamsSchema = CustomerIdSchema
export const SkipCountHeaderParamsSchema = Schema.String
export const AddressIdPathParamParamsSchema = Schema.String
export const ListAdjustmentsQueryParamsActionParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => {
        if (typeof input !== 'string') return input
        const text = input
        return text === '' ? [] : text.split(',')
      },
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(Schema.Array(AdjustmentActionQuerySchema)),
    ),
  ),
)
export const ListAdjustmentsQueryParamsCustomerIdParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => {
        if (typeof input !== 'string') return input
        const text = input
        return text === '' ? [] : text.split(',')
      },
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(Schema.Array(Schema.String)),
    ),
  ),
)
export const ListAdjustmentsQueryParamsOrderByParamsSchema = Schema.String.pipe(
  Schema.withDecodingDefaultType(Effect.succeed('id[DESC]')),
)
export const ListAdjustmentsQueryParamsPerPageParamsSchema = Schema.String.check(
  Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
)
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50))
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
export const ListAdjustmentsQueryParamsStatusParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => {
        if (typeof input !== 'string') return input
        const text = input
        return text === '' ? [] : text.split(',')
      },
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(Schema.Array(AdjustmentStatusQuerySchema)),
    ),
  ),
)
export const ListAdjustmentsQueryParamsSubscriptionIdParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => {
        if (typeof input !== 'string') return input
        const text = input
        return text === '' ? [] : text.split(',')
      },
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(Schema.Array(Schema.String)),
    ),
  ),
)
export const ListAdjustmentsQueryParamsTransactionIdParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => {
        if (typeof input !== 'string') return input
        const text = input
        return text === '' ? [] : text.split(',')
      },
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(Schema.Array(Schema.String)),
    ),
  ),
)
export const AdjustmentIdPathParamParamsSchema = Schema.String
export const GetCreditNoteParamsParamsSchema = DispositionSchema.pipe(
  Schema.withDecodingDefaultType(Effect.succeed('attachment')),
)
export const ListBusinessesQueryParamsOrderByParamsSchema = Schema.String.pipe(
  Schema.withDecodingDefaultType(Effect.succeed('id[DESC]')),
)
export const ListBusinessesQueryParamsSearchParamsSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 100, {
    expected: 'a string of at most 100 characters',
  }),
)
export const BusinessIdPathParamParamsSchema = Schema.String
export const ListCheckoutDomainsQueryParamsDomainParamsSchema = Schema.String
export const ListCheckoutDomainsQueryParamsOrderByParamsSchema = Schema.String.pipe(
  Schema.withDecodingDefaultType(Effect.succeed('id[DESC]')),
)
export const ListCheckoutDomainsQueryParamsStatusParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => {
        if (typeof input !== 'string') return input
        const text = input
        return text === '' ? [] : text.split(',')
      },
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(Schema.Array(CheckoutDomainApprovalStatusQuerySchema)),
    ),
  ),
)
export const DomainIdPathParamParamsSchema = Schema.String
export const ListClientTokensQueryParamsOrderByParamsSchema = Schema.String.pipe(
  Schema.withDecodingDefaultType(Effect.succeed('id[DESC]')),
)
export const ListClientTokensQueryParamsStatusParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => {
        if (typeof input !== 'string') return input
        const text = input
        return text === '' ? [] : text.split(',')
      },
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(Schema.Array(ClientTokensStatusQuerySchema)),
    ).pipe(Schema.withDecodingDefaultType(Effect.succeed(['active']))),
  ),
)
export const ClientTokenIdPathParamParamsSchema = Schema.String
export const ListCustomersQueryParamsEmailParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => {
        if (typeof input !== 'string') return input
        const text = input
        return text === '' ? [] : text.split(',')
      },
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isMaxLength(100))),
    ),
  ),
)
export const ListCustomersQueryParamsOrderByParamsSchema = Schema.String.pipe(
  Schema.withDecodingDefaultType(Effect.succeed('id[DESC]')),
)
export const ListCustomersQueryParamsSearchParamsSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 100, {
    expected: 'a string of at most 100 characters',
  }),
)
export const ListCreditBalancesQueryParamsParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => {
        if (typeof input !== 'string') return input
        const text = input
        return text === '' ? [] : text.split(',')
      },
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(Schema.Array(Schema.String)),
    ),
  ),
)
export const ListDiscountGroupsQueryParamsOrderByParamsSchema = Schema.String.pipe(
  Schema.withDecodingDefaultType(Effect.succeed('id[DESC]')),
)
export const DiscountGroupIdPathParamParamsSchema = Schema.String.check(
  Schema.isPattern(/^dsg_[a-z\d]{26}$/),
)
export const DiscountIncludeQueryParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => {
        if (typeof input !== 'string') return input
        const text = input
        return text === '' ? [] : text.split(',')
      },
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(Schema.Array(DiscountIncludeEnumSchema)),
    ),
  ),
)
export const ListDiscountsQueryParamsCodeParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => {
        if (typeof input !== 'string') return input
        const text = input
        return text === '' ? [] : text.split(',')
      },
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(Schema.Array(Schema.String)),
    ),
  ),
)
export const ListDiscountsQueryParamsOrderByParamsSchema = Schema.String.pipe(
  Schema.withDecodingDefaultType(Effect.succeed('id[DESC]')),
)
export const DiscountStatusQueryParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => {
        if (typeof input !== 'string') return input
        const text = input
        return text === '' ? [] : text.split(',')
      },
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(Schema.Array(DiscountStatusQueryEnumSchema)),
    ).pipe(Schema.withDecodingDefaultType(Effect.succeed(['active']))),
  ),
)
export const DiscountModeQueryParamsSchema = DiscountModeQueryEnumSchema
export const ListDiscountsQueryParamsDiscountGroupIdParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => {
        if (typeof input !== 'string') return input
        const text = input
        return text === '' ? [] : text.split(',')
      },
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(Schema.Array(Schema.String)),
    ),
  ),
)
export const DiscountIdPathParamParamsSchema = Schema.String.check(
  Schema.isPattern(/^dsc_[a-z\d]{26}$/),
)
export const ListEventsQueryParamsOrderByParamsSchema = Schema.String.pipe(
  Schema.withDecodingDefaultType(Effect.succeed('id[DESC]')),
)
export const ListEventsQueryParamsEventTypeParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => {
        if (typeof input !== 'string') return input
        const text = input
        return text === '' ? [] : text.split(',')
      },
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(Schema.Array(EventTypeNameSchema)),
    ),
  ),
)
export const ListEventsQueryParamsFilterParamsSchema = Schema.String
export const ListEventsQueryParamsToParamsSchema = Schema.String
export const ListEventsQueryParamsFromParamsSchema = Schema.String
export const MetricsExploreEntitiesQueryParamsParamsSchema = MetricEntitySchema
export const MetricsExploreQueryParamsParamsSchema = MetricsExploreCursorSchema
export const MetricsQueryParamsFromParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
)
export const MetricsQueryParamsToParamsSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
)
export const ListNotificationSettingsQueryParamsPerPageParamsSchema = Schema.String.check(
  Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
)
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200))
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(200)))
export const ListNotificationSettingsQueryParamsOrderByParamsSchema = Schema.String.pipe(
  Schema.withDecodingDefaultType(Effect.succeed('id[DESC]')),
)
export const ListNotificationSettingsQueryParamsActiveParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const ListNotificationSettingsQueryParamsTrafficSourceParamsSchema =
  NotificationSettingTrafficSourceSchema
export const NotificationSettingIdPathParamParamsSchema = Schema.String
export const ListNotificationsQueryParamsNotificationSettingIdParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => {
        if (typeof input !== 'string') return input
        const text = input
        return text === '' ? [] : text.split(',')
      },
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(Schema.Array(Schema.String)),
    ),
  ),
)
export const ListNotificationsQueryParamsOrderByParamsSchema = Schema.String.pipe(
  Schema.withDecodingDefaultType(Effect.succeed('id[DESC]')),
)
export const ListNotificationsQueryParamsSearchParamsSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 100, {
    expected: 'a string of at most 100 characters',
  }),
)
export const NotificationStatusQueryParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => {
        if (typeof input !== 'string') return input
        const text = input
        return text === '' ? [] : text.split(',')
      },
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(Schema.Array(NotificationStatusQueryEnumSchema)),
    ),
  ),
)
export const ListNotificationsQueryParamsFilterParamsSchema = Schema.String
export const ListNotificationsQueryParamsToParamsSchema = Schema.String
export const ListNotificationsQueryParamsFromParamsSchema = Schema.String
export const NotificationIdPathParamParamsSchema = Schema.String
export const ListCustomerPaymentMethodsQueryParamsAddressIdParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => {
        if (typeof input !== 'string') return input
        const text = input
        return text === '' ? [] : text.split(',')
      },
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(Schema.Array(Schema.String)),
    ),
  ),
)
export const ListCustomerPaymentMethodsQueryParamsOrderByParamsSchema = Schema.String.pipe(
  Schema.withDecodingDefaultType(Effect.succeed('id[DESC]')),
)
export const ListCustomerPaymentMethodsQueryParamsSupportsCheckoutParamsSchema =
  Schema.String.check(
    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  ).pipe(
    Schema.decodeTo(
      Schema.Boolean,
      SchemaTransformation.transform({
        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
        encode: (output) => (output ? 'true' : 'false'),
      }),
    ),
  )
export const PaymentMethodIdPathParamParamsSchema = Schema.String
export const PriceListIncludeQueryParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => {
        if (typeof input !== 'string') return input
        const text = input
        return text === '' ? [] : text.split(',')
      },
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(Schema.Array(PriceListIncludeEnumSchema)),
    ),
  ),
)
export const ListPricesQueryParamsOrderByParamsSchema = Schema.String.pipe(
  Schema.withDecodingDefaultType(Effect.succeed('id[DESC]')),
)
export const ListPricesQueryParamsProductIdParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => {
        if (typeof input !== 'string') return input
        const text = input
        return text === '' ? [] : text.split(',')
      },
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(Schema.Array(Schema.String)),
    ),
  ),
)
export const ListPricesQueryParamsRecurringParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const ListPricesQueryParamsPriceBillingCycleIntervalParamsSchema = DurationIntervalSchema
export const ListPricesQueryParamsPriceBillingCycleFrequencyParamsSchema = Schema.String.check(
  Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
)
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
export const CatalogTypeQueryParamsSchema = CatalogTypeQueryEnumSchema
export const PriceIncludeQueryParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => {
        if (typeof input !== 'string') return input
        const text = input
        return text === '' ? [] : text.split(',')
      },
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(Schema.Array(PriceIncludeEnumSchema)),
    ),
  ),
)
export const PriceIdPathParamParamsSchema = Schema.String
export const ProductIncludeQueryParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => {
        if (typeof input !== 'string') return input
        const text = input
        return text === '' ? [] : text.split(',')
      },
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(Schema.Array(ProductIncludeEnumSchema)),
    ),
  ),
)
export const ListProductsQueryParamsOrderByParamsSchema = Schema.String.pipe(
  Schema.withDecodingDefaultType(Effect.succeed('id[DESC]')),
)
export const TaxCategoryQueryParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => {
        if (typeof input !== 'string') return input
        const text = input
        return text === '' ? [] : text.split(',')
      },
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(Schema.Array(TaxCategoryQueryEnumSchema)),
    ),
  ),
)
export const ProductIdPathParamParamsSchema = Schema.String
export const ListReportsQueryParamsOrderByParamsSchema = Schema.String.pipe(
  Schema.withDecodingDefaultType(Effect.succeed('id[DESC]')),
)
export const ReportStatusQueryParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => {
        if (typeof input !== 'string') return input
        const text = input
        return text === '' ? [] : text.split(',')
      },
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(Schema.Array(ReportStatusQueryEnumSchema)),
    ),
  ),
)
export const ReportIdPathParamParamsSchema = Schema.String
export const ListSimulationsQueryParamsNotificationSettingIdParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => {
        if (typeof input !== 'string') return input
        const text = input
        return text === '' ? [] : text.split(',')
      },
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(Schema.Array(Schema.String)),
    ),
  ),
)
export const ListSimulationsQueryParamsOrderByParamsSchema = Schema.String.pipe(
  Schema.withDecodingDefaultType(Effect.succeed('id[DESC]')),
)
export const SimulationIdPathParamParamsSchema = Schema.String
export const SimulationsRunIncludeQueryParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => {
        if (typeof input !== 'string') return input
        const text = input
        return text === '' ? [] : text.split(',')
      },
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(Schema.Array(SimulationsRunIncludeEnumSchema)),
    ),
  ),
)
export const ListSimulationRunsQueryParamsOrderByParamsSchema = Schema.String.pipe(
  Schema.withDecodingDefaultType(Effect.succeed('id[DESC]')),
)
export const SimulationRunIdPathParamParamsSchema = Schema.String
export const ListSimulationEventsQueryParamsOrderByParamsSchema = Schema.String.pipe(
  Schema.withDecodingDefaultType(Effect.succeed('id[DESC]')),
)
export const SimulationEventIdPathParamParamsSchema = Schema.String
export const ListSubscriptionHistoryQueryParamsActionParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => {
        if (typeof input !== 'string') return input
        const text = input
        return text === '' ? [] : text.split(',')
      },
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(Schema.Array(SubscriptionHistoryActionQuerySchema)),
    ),
  ),
)
export const ListSubscriptionHistoryQueryParamsSourceParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => {
        if (typeof input !== 'string') return input
        const text = input
        return text === '' ? [] : text.split(',')
      },
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(Schema.Array(SubscriptionHistorySourceQuerySchema)),
    ),
  ),
)
export const ListSubscriptionHistoryQueryParamsActorTypeParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => {
        if (typeof input !== 'string') return input
        const text = input
        return text === '' ? [] : text.split(',')
      },
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(Schema.Array(SubscriptionHistoryActorTypeQuerySchema)),
    ),
  ),
)
export const ListSubscriptionHistoryQueryParamsActorIdParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => {
        if (typeof input !== 'string') return input
        const text = input
        return text === '' ? [] : text.split(',')
      },
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(Schema.Array(Schema.String)),
    ),
  ),
)
export const ListSubscriptionHistoryQueryParamsReasonParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => {
        if (typeof input !== 'string') return input
        const text = input
        return text === '' ? [] : text.split(',')
      },
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(Schema.Array(SubscriptionHistoryReasonQuerySchema)),
    ),
  ),
)
export const ListSubscriptionHistoryQueryParamsOccurredAtParamsSchema = Schema.String
export const ListSubscriptionHistoryQueryParamsOrderByParamsSchema = Schema.String.pipe(
  Schema.withDecodingDefaultType(Effect.succeed('id[DESC]')),
)
export const ListSubscriptionsQueryParamsAddressIdParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => {
        if (typeof input !== 'string') return input
        const text = input
        return text === '' ? [] : text.split(',')
      },
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(Schema.Array(Schema.String)),
    ),
  ),
)
export const ListSubscriptionsQueryParamsCollectionModeParamsSchema = CollectionModeQuerySchema
export const ListSubscriptionsQueryParamsCustomerIdParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => {
        if (typeof input !== 'string') return input
        const text = input
        return text === '' ? [] : text.split(',')
      },
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(Schema.Array(Schema.String)),
    ),
  ),
)
export const ListSubscriptionsQueryParamsOrderByParamsSchema = Schema.String.pipe(
  Schema.withDecodingDefaultType(Effect.succeed('id[DESC]')),
)
export const ListSubscriptionsQueryParamsPriceIdParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => {
        if (typeof input !== 'string') return input
        const text = input
        return text === '' ? [] : text.split(',')
      },
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(Schema.Array(Schema.String)),
    ),
  ),
)
export const ListSubscriptionsQueryParamsScheduledChangeActionParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => {
        if (typeof input !== 'string') return input
        const text = input
        return text === '' ? [] : text.split(',')
      },
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(Schema.Array(ScheduledChangeActionQuerySchema)),
    ),
  ),
)
export const ListSubscriptionsQueryParamsNextBilledAtParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => (input === 'null' ? null : input),
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.NullOr(
      Schema.Union([
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Null),
        ),
      ]),
    ),
  ),
)
export const ListSubscriptionsQueryParamsStatusParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => {
        if (typeof input !== 'string') return input
        const text = input
        return text === '' ? [] : text.split(',')
      },
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(Schema.Array(SubscriptionStatusQuerySchema)),
    ),
  ),
)
export const SubscriptionIncludeQueryParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => {
        if (typeof input !== 'string') return input
        const text = input
        return text === '' ? [] : text.split(',')
      },
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(Schema.Array(SubscriptionIncludeEnumSchema)),
    ),
  ),
)
export const SubscriptionIdPathParamParamsSchema = Schema.String
export const TransactionIdPathParamParamsSchema = Schema.String
export const BaseTransactionParamsParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => {
        if (typeof input !== 'string') return input
        const text = input
        return text === '' ? [] : text.split(',')
      },
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(Schema.Array(TransactionIncludeQuerySchema)),
    ),
  ),
)
export const ListTransactionsQueryParamsBilledAtParamsSchema = Schema.String
export const ListTransactionsQueryParamsCollectionModeParamsSchema = CollectionModeSchema
export const ListTransactionsQueryParamsCreatedAtParamsSchema = Schema.String
export const ListTransactionsQueryParamsCustomerIdParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => {
        if (typeof input !== 'string') return input
        const text = input
        return text === '' ? [] : text.split(',')
      },
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(Schema.Array(Schema.String)),
    ),
  ),
)
export const ListTransactionsQueryParamsInvoiceNumberParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => {
        if (typeof input !== 'string') return input
        const text = input
        return text === '' ? [] : text.split(',')
      },
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(Schema.Array(Schema.String)),
    ),
  ),
)
export const ListTransactionsQueryParamsOriginParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => {
        if (typeof input !== 'string') return input
        const text = input
        return text === '' ? [] : text.split(',')
      },
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(Schema.Array(TransactionOriginQuerySchema)),
    ),
  ),
)
export const ListTransactionsQueryParamsOrderByParamsSchema = Schema.String.pipe(
  Schema.withDecodingDefaultType(Effect.succeed('id[DESC]')),
)
export const ListTransactionsQueryParamsStatusParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => {
        if (typeof input !== 'string') return input
        const text = input
        return text === '' ? [] : text.split(',')
      },
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Unknown.pipe(
      Schema.decodeTo(
        Schema.Unknown,
        SchemaTransformation.transform<unknown, unknown>({
          decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
          encode: (output) => output,
        }),
      ),
      Schema.decodeTo(Schema.Array(TransactionStatusQuerySchema)),
    ),
  ),
)
export const ListTransactionsQueryParamsSubscriptionIdParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => (input === 'null' ? null : input),
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.NullOr(
      Schema.Union([
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Null),
        ),
      ]),
    ),
  ),
)
export const ListTransactionsQueryParamsPerPageParamsSchema = Schema.String.check(
  Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
)
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt(), Schema.isLessThanOrEqualTo(30))
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(30)))
export const ListTransactionsQueryParamsUpdatedAtParamsSchema = Schema.String
export const GetInvoicePdfParamsParamsSchema = DispositionSchema.pipe(
  Schema.withDecodingDefaultType(Effect.succeed('attachment')),
)
export const ListVerificationsQueryParamsVerificationTypeParamsSchema = VerificationTypeSchema
export const ListVerificationsQueryParamsOrderByParamsSchema = Schema.String.pipe(
  Schema.withDecodingDefaultType(Effect.succeed('id[DESC]')),
)
export const PaddleSignatureHeaderParamsSchema = Schema.String

export const BearerAuthSecurityScheme = {
  type: 'http',
  scheme: 'Bearer',
  description:
    'Requests are authenticated with API keys. Provide your API key as a Bearer token in the Authorization header.\n\nAPI keys are assigned permissions, granting them access to entities and operations.\nEach endpoint may require one or more permissions, defined with the `x-permissions` extension.\nValues for include parameters may require specific permissions as defined in the `x-enum-permissions` extension.\nSee all available permissions in the apikey-permission schema or [documentation](https://developer.paddle.com/api-reference/about/permissions).\n\nGet an API key and select the permissions you need from the Paddle dashboard under [Paddle > My account > Settings > Authentication](https://vendors.paddle.com/settings/authentication).',
}

export const getAccountHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: AccountDetailsSchema, meta: MetaSchema }),
  ),
})

export const patchAccountHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AccountDetailsUpdateSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: AccountDetailsSchema, meta: MetaSchema }),
  ),
})

export const getCustomersCustomerIdAddressesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ customer_id: CustomerIdSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      after: Schema.optionalKey(Schema.String),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
      order_by: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('id[DESC]'))),
      status: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(StatusQuerySchema)),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(['active']))),
      search: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 100, {
            expected: 'a string of at most 100 characters',
          }),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'skip-count': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.Array(AddressSchema), meta: PaginatedMetaSchema }),
  ),
})

export const postCustomersCustomerIdAddressesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ customer_id: CustomerIdSchema })),
  json: Schema.toStandardSchemaV1(AddressCreateSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: AddressSchema, meta: MetaSchema })),
})

export const getCustomersCustomerIdAddressesAddressIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ address_id: Schema.String, customer_id: CustomerIdSchema }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: AddressSchema, meta: MetaSchema })),
})

export const patchCustomersCustomerIdAddressesAddressIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ address_id: Schema.String, customer_id: CustomerIdSchema }),
  ),
  json: Schema.toStandardSchemaV1(AddressUpdateSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: AddressSchema, meta: MetaSchema })),
})

export const getCustomersCustomerIdBusinessesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ customer_id: CustomerIdSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      after: Schema.optionalKey(Schema.String),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
      order_by: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('id[DESC]'))),
      status: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(StatusQuerySchema)),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(['active']))),
      search: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 100, {
            expected: 'a string of at most 100 characters',
          }),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'skip-count': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.Array(BusinessSchema), meta: PaginatedMetaSchema }),
  ),
})

export const postCustomersCustomerIdBusinessesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ customer_id: CustomerIdSchema })),
  json: Schema.toStandardSchemaV1(BusinessCreateSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: BusinessSchema, meta: MetaSchema })),
})

export const getCustomersCustomerIdBusinessesBusinessIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ business_id: Schema.String, customer_id: CustomerIdSchema }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: BusinessSchema, meta: MetaSchema })),
})

export const patchCustomersCustomerIdBusinessesBusinessIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ business_id: Schema.String, customer_id: CustomerIdSchema }),
  ),
  json: Schema.toStandardSchemaV1(BusinessUpdateSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: BusinessSchema, meta: MetaSchema })),
})

export const getCustomersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      after: Schema.optionalKey(Schema.String),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
      email: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isMaxLength(100))),
        ),
      ),
      order_by: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('id[DESC]'))),
      status: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(StatusQuerySchema)),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(['active']))),
      search: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 100, {
            expected: 'a string of at most 100 characters',
          }),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'skip-count': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.Array(CustomerSchema), meta: PaginatedMetaSchema }),
  ),
})

export const postCustomersHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CustomerCreateSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: CustomerSchema, meta: MetaSchema })),
})

export const getCustomersCustomerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ customer_id: CustomerIdSchema })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: CustomerIncludesSchema, meta: MetaSchema }),
  ),
})

export const patchCustomersCustomerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ customer_id: CustomerIdSchema })),
  json: Schema.toStandardSchemaV1(CustomerUpdateSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: CustomerSchema, meta: MetaSchema })),
})

export const getCustomersCustomerIdCreditBalancesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ customer_id: CustomerIdSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      currency_code: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.Array(CreditBalanceSchema), meta: MetaSchema }),
  ),
})

export const postCustomersCustomerIdAuthTokenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ customer_id: CustomerIdSchema })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: CustomerAuthenticationTokenSchema, meta: MetaSchema }),
  ),
})

export const postCustomersCustomerIdPortalSessionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ customer_id: CustomerIdSchema })),
  json: Schema.toStandardSchemaV1(CustomerPortalSessionCreateSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: CustomerPortalSessionSchema, meta: MetaSchema }),
  ),
})

export const getCustomersCustomerIdPaymentMethodsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ customer_id: CustomerIdSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after: Schema.optionalKey(Schema.String),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
      address_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      order_by: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('id[DESC]'))),
      supports_checkout: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'skip-count': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.Array(CustomerPaymentMethodSchema), meta: PaginatedMetaSchema }),
  ),
})

export const getCustomersCustomerIdPaymentMethodsPaymentMethodIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ customer_id: CustomerIdSchema, payment_method_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: CustomerPaymentMethodSchema, meta: MetaSchema }),
  ),
})

export const deleteCustomersCustomerIdPaymentMethodsPaymentMethodIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ customer_id: CustomerIdSchema, payment_method_id: Schema.String }),
  ),
})

export const getAdjustmentsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      after: Schema.optionalKey(Schema.String),
      action: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(AdjustmentActionQuerySchema)),
        ),
      ),
      customer_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      order_by: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('id[DESC]'))),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isLessThanOrEqualTo(50))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      status: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(AdjustmentStatusQuerySchema)),
        ),
      ),
      subscription_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      transaction_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'skip-count': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.Array(AdjustmentSchema), meta: PaginatedMetaSchema }),
  ),
})

export const postAdjustmentsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AdjustmentCreateSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: AdjustmentSchema, meta: MetaSchema })),
})

export const getAdjustmentsAdjustmentIdCreditNoteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ adjustment_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      disposition: DispositionSchema.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('attachment')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: AdjustmentCreditNotePdfSchema, meta: MetaSchema }),
  ),
})

export const getSettingsBalanceCurrencyHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: BalanceCurrencySchema, meta: MetaSchema }),
  ),
})

export const patchSettingsBalanceCurrencyHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BalanceCurrencyUpdateSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: BalanceCurrencySchema, meta: MetaSchema }),
  ),
})

export const getSettingsCheckoutFeaturesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: CheckoutFeaturesSchema, meta: MetaSchema }),
  ),
})

export const patchSettingsCheckoutFeaturesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CheckoutFeaturesUpdateSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: CheckoutFeaturesSchema, meta: MetaSchema }),
  ),
})

export const getSettingsCheckoutPaymentMethodsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: CheckoutPaymentMethodSettingsSchema, meta: MetaSchema }),
  ),
})

export const patchSettingsCheckoutPaymentMethodsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CheckoutPaymentMethodSettingsUpdateSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: CheckoutPaymentMethodSettingsSchema, meta: MetaSchema }),
  ),
})

export const getSettingsCheckoutRecoveryHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: CheckoutRecoverySchema, meta: MetaSchema }),
  ),
})

export const patchSettingsCheckoutRecoveryHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CheckoutRecoveryUpdateSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: CheckoutRecoverySchema, meta: MetaSchema }),
  ),
})

export const getSettingsCheckoutStylesOverlayHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: CheckoutStylesOverlaySchema, meta: MetaSchema }),
  ),
})

export const patchSettingsCheckoutStylesOverlayHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CheckoutStylesOverlayUpdateSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: CheckoutStylesOverlaySchema, meta: MetaSchema }),
  ),
})

export const getSettingsCheckoutUrlHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: CheckoutUrlSchema, meta: MetaSchema })),
})

export const patchSettingsCheckoutUrlHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CheckoutUrlUpdateSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: CheckoutUrlSchema, meta: MetaSchema })),
})

export const getSettingsCurrencyConversionsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: CurrencyConversionsSchema, meta: MetaSchema }),
  ),
})

export const patchSettingsCurrencyConversionsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CurrencyConversionsUpdateSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: CurrencyConversionsSchema, meta: MetaSchema }),
  ),
})

export const getSettingsStatementDescriptorHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: StatementDescriptorSettingsSchema, meta: MetaSchema }),
  ),
})

export const patchSettingsStatementDescriptorHandler = defineHandler({
  json: Schema.toStandardSchemaV1(StatementDescriptorSettingsUpdateSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: StatementDescriptorSettingsSchema, meta: MetaSchema }),
  ),
})

export const getSettingsTaxHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: TaxSettingsSchema, meta: MetaSchema })),
})

export const patchSettingsTaxHandler = defineHandler({
  json: Schema.toStandardSchemaV1(TaxSettingsUpdateSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: TaxSettingsSchema, meta: MetaSchema })),
})

export const getCheckoutDomainsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      after: Schema.optionalKey(Schema.String),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
      domain: Schema.optionalKey(Schema.String),
      order_by: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('id[DESC]'))),
      status: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(CheckoutDomainApprovalStatusQuerySchema)),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'skip-count': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.Array(CheckoutDomainSchema), meta: PaginatedMetaSchema }),
  ),
})

export const getCheckoutDomainsDomainIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ domain_id: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: CheckoutDomainSchema, meta: MetaSchema }),
  ),
})

export const deleteCheckoutDomainsDomainIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ domain_id: Schema.String })),
})

export const postCheckoutDomainsDomainIdVerifyPaymentMethodHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ domain_id: Schema.String })),
  json: Schema.toStandardSchemaV1(CheckoutDomainVerifyPaymentMethodSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: CheckoutDomainSchema, meta: MetaSchema }),
  ),
})

export const getClientTokensHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after: Schema.optionalKey(Schema.String),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
      order_by: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('id[DESC]'))),
      status: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(ClientTokensStatusQuerySchema)),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(['active']))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'skip-count': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.Array(ClientTokenSchema), meta: PaginatedMetaSchema }),
  ),
})

export const postClientTokensHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ClientTokenCreateSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: ClientTokenSchema, meta: MetaSchema })),
})

export const getClientTokensClientTokenIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ client_token_id: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: ClientTokenSchema, meta: MetaSchema })),
})

export const patchClientTokensClientTokenIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ client_token_id: Schema.String })),
  json: Schema.toStandardSchemaV1(ClientTokenUpdateSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: ClientTokenSchema, meta: MetaSchema })),
})

export const getCountriesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.Array(CountryDefinitionSchema), meta: MetaSchema }),
  ),
})

export const getCurrenciesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.Array(CurrencyDefinitionSchema), meta: MetaSchema }),
  ),
})

export const getDiscountGroupsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      after: Schema.optionalKey(Schema.String),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
      order_by: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('id[DESC]'))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'skip-count': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.Array(DiscountGroupSchema), meta: PaginatedMetaSchema }),
  ),
})

export const postDiscountGroupsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(DiscountGroupCreateSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: DiscountGroupSchema, meta: MetaSchema }),
  ),
})

export const getDiscountGroupsDiscountGroupIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      discount_group_id: Schema.String.check(Schema.isPattern(/^dsg_[a-z\d]{26}$/)),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: DiscountGroupSchema, meta: MetaSchema }),
  ),
})

export const patchDiscountGroupsDiscountGroupIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      discount_group_id: Schema.String.check(Schema.isPattern(/^dsg_[a-z\d]{26}$/)),
    }),
  ),
  json: Schema.toStandardSchemaV1(DiscountGroupUpdateSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: DiscountGroupSchema, meta: MetaSchema }),
  ),
})

export const getDiscountsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      after: Schema.optionalKey(Schema.String),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(DiscountIncludeEnumSchema)),
        ),
      ),
      code: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      order_by: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('id[DESC]'))),
      status: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(DiscountStatusQueryEnumSchema)),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(['active']))),
      mode: Schema.optionalKey(DiscountModeQueryEnumSchema),
      discount_group_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'skip-count': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.Array(DiscountIncludesSchema), meta: PaginatedMetaSchema }),
  ),
})

export const postDiscountsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(DiscountCreateSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: DiscountSchema, meta: MetaSchema })),
})

export const getDiscountsDiscountIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ discount_id: Schema.String.check(Schema.isPattern(/^dsc_[a-z\d]{26}$/)) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(DiscountIncludeEnumSchema)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: DiscountIncludesSchema, meta: MetaSchema }),
  ),
})

export const patchDiscountsDiscountIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ discount_id: Schema.String.check(Schema.isPattern(/^dsc_[a-z\d]{26}$/)) }),
  ),
  json: Schema.toStandardSchemaV1(DiscountUpdateSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: DiscountSchema, meta: MetaSchema })),
})

export const getEventTypesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.Array(EventTypeSchema), meta: MetaSchema }),
  ),
})

export const getEventsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after: Schema.optionalKey(Schema.String),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
      order_by: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('id[DESC]'))),
      event_type: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(EventTypeNameSchema)),
        ),
      ),
      filter: Schema.optionalKey(Schema.String),
      to: Schema.optionalKey(Schema.String),
      from: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'skip-count': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.Array(EventSchema), meta: PaginatedMetaSchema }),
  ),
})

export const getIpsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(IpAddressResponseSchema),
})

export const getMetricsExploreEntitiesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ entity: Schema.optionalKey(MetricEntitySchema) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.Array(MetricEntityDefinitionSchema), meta: MetaSchema }),
  ),
})

export const postMetricsExploreHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ after: Schema.optionalKey(MetricsExploreCursorSchema) }),
  ),
  json: Schema.toStandardSchemaV1(MetricsExploreRequestSchema),
  response: Schema.toStandardSchemaV1(MetricsExploreResponseSchema),
})

export const getMetricsMonthlyRecurringRevenueHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      from: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      to: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: MetricsTimeseriesMonthlyRecurringRevenueSchema, meta: MetaSchema }),
  ),
})

export const getMetricsActiveSubscribersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      from: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      to: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: MetricsTimeseriesActiveSubscribersSchema, meta: MetaSchema }),
  ),
})

export const getMetricsMonthlyRecurringRevenueChangeHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      from: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      to: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: MetricsTimeseriesMonthlyRecurringRevenueChangeSchema, meta: MetaSchema }),
  ),
})

export const getMetricsRevenueHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      from: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      to: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: MetricsTimeseriesRevenueSchema, meta: MetaSchema }),
  ),
})

export const getMetricsRefundsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      from: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      to: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: MetricsTimeseriesRefundsSchema, meta: MetaSchema }),
  ),
})

export const getMetricsChargebacksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      from: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      to: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: MetricsTimeseriesChargebacksSchema, meta: MetaSchema }),
  ),
})

export const getMetricsCheckoutConversionHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      from: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      to: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: MetricsTimeseriesCheckoutConversionSchema, meta: MetaSchema }),
  ),
})

export const getNotificationSettingsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after: Schema.optionalKey(Schema.String),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(200))),
      order_by: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('id[DESC]'))),
      active: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      traffic_source: Schema.optionalKey(NotificationSettingTrafficSourceSchema),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'skip-count': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.Array(NotificationSettingSchema), meta: PaginatedMetaSchema }),
  ),
})

export const postNotificationSettingsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(NotificationSettingCreateSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: NotificationSettingSchema, meta: MetaSchema }),
  ),
})

export const getNotificationSettingsNotificationSettingIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ notification_setting_id: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: NotificationSettingSchema, meta: MetaSchema }),
  ),
})

export const deleteNotificationSettingsNotificationSettingIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ notification_setting_id: Schema.String })),
})

export const patchNotificationSettingsNotificationSettingIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ notification_setting_id: Schema.String })),
  json: Schema.toStandardSchemaV1(NotificationSettingUpdateSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: NotificationSettingSchema, meta: MetaSchema }),
  ),
})

export const getNotificationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after: Schema.optionalKey(Schema.String),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
      notification_setting_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      order_by: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('id[DESC]'))),
      search: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 100, {
            expected: 'a string of at most 100 characters',
          }),
        ),
      ),
      status: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(NotificationStatusQueryEnumSchema)),
        ),
      ),
      filter: Schema.optionalKey(Schema.String),
      to: Schema.optionalKey(Schema.String),
      from: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'skip-count': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.Array(NotificationSchema), meta: PaginatedMetaSchema }),
  ),
})

export const getNotificationsNotificationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ notification_id: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: NotificationSchema, meta: MetaSchema }),
  ),
})

export const getNotificationsNotificationIdLogsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ notification_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after: Schema.optionalKey(Schema.String),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'skip-count': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.Array(NotificationLogSchema), meta: PaginatedMetaSchema }),
  ),
})

export const postNotificationsNotificationIdReplayHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ notification_id: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: NotificationReplaySchema, meta: MetaSchema }),
  ),
})

export const getPricesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      after: Schema.optionalKey(Schema.String),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(PriceListIncludeEnumSchema)),
        ),
      ),
      order_by: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('id[DESC]'))),
      product_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      status: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(StatusQuerySchema)),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(['active']))),
      recurring: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      'billing_cycle.interval': Schema.optionalKey(DurationIntervalSchema),
      'billing_cycle.frequency': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
      ),
      type: Schema.optionalKey(CatalogTypeQueryEnumSchema),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'skip-count': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.Array(PriceIncludesSchema), meta: PaginatedMetaSchema }),
  ),
})

export const postPricesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(PriceCreateSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: PriceSchema, meta: MetaSchema })),
})

export const getPricesPriceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ price_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(PriceIncludeEnumSchema)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: PriceWithProductCollectionIncludesSchema, meta: MetaSchema }),
  ),
})

export const patchPricesPriceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ price_id: Schema.String })),
  json: Schema.toStandardSchemaV1(PriceUpdateSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: PriceSchema, meta: MetaSchema })),
})

export const postPricingPreviewHandler = defineHandler({
  json: Schema.toStandardSchemaV1(TransactionPricingPreviewRequestSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: TransactionPricingPreviewResponseSchema, meta: MetaSchema }),
  ),
})

export const getProductsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      after: Schema.optionalKey(Schema.String),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(ProductIncludeEnumSchema)),
        ),
      ),
      order_by: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('id[DESC]'))),
      status: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(StatusQuerySchema)),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(['active']))),
      tax_category: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(TaxCategoryQueryEnumSchema)),
        ),
      ),
      type: Schema.optionalKey(CatalogTypeQueryEnumSchema),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'skip-count': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.Array(ProductIncludesSchema), meta: PaginatedMetaSchema }),
  ),
})

export const postProductsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ProductCreateSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: ProductSchema, meta: MetaSchema })),
})

export const getProductsProductIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ product_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(ProductIncludeEnumSchema)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: ProductIncludesSchema, meta: MetaSchema }),
  ),
})

export const patchProductsProductIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ product_id: Schema.String })),
  json: Schema.toStandardSchemaV1(ProductUpdateSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: ProductSchema, meta: MetaSchema })),
})

export const getReportsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after: Schema.optionalKey(Schema.String),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
      order_by: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('id[DESC]'))),
      status: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(ReportStatusQueryEnumSchema)),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'skip-count': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.Array(ReportSchema), meta: PaginatedMetaSchema }),
  ),
})

export const postReportsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ReportCreateSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: ReportSchema, meta: MetaSchema })),
})

export const getReportsReportIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ report_id: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: ReportSchema, meta: MetaSchema })),
})

export const getReportsReportIdDownloadUrlHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ report_id: Schema.String })),
  response: Schema.toStandardSchemaV1(GetReportCsvResponseSchema),
})

export const getHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: RootContextSchema, meta: MetaSchema })),
})

export const getSimulationTypesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.Array(SimulationTypeSchema), meta: MetaSchema }),
  ),
})

export const getSimulationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      after: Schema.optionalKey(Schema.String),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
      notification_setting_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      order_by: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('id[DESC]'))),
      status: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(StatusQuerySchema)),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(['active']))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'skip-count': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.Array(SimulationSchema), meta: PaginatedMetaSchema }),
  ),
})

export const postSimulationsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SimulationCreateSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: SimulationSchema, meta: MetaSchema })),
})

export const getSimulationsSimulationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ simulation_id: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: SimulationSchema, meta: MetaSchema })),
})

export const patchSimulationsSimulationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ simulation_id: Schema.String })),
  json: Schema.toStandardSchemaV1(SimulationUpdateSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: SimulationSchema, meta: MetaSchema })),
})

export const getSimulationsSimulationIdRunsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ simulation_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      after: Schema.optionalKey(Schema.String),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(SimulationsRunIncludeEnumSchema)),
        ),
      ),
      order_by: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('id[DESC]'))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'skip-count': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.Array(SimulationRunIncludesSchema), meta: PaginatedMetaSchema }),
  ),
})

export const postSimulationsSimulationIdRunsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ simulation_id: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: SimulationRunSchema, meta: MetaSchema }),
  ),
})

export const getSimulationsSimulationIdRunsSimulationRunIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ simulation_id: Schema.String, simulation_run_id: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(SimulationsRunIncludeEnumSchema)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: SimulationRunIncludesSchema, meta: MetaSchema }),
  ),
})

export const getSimulationsSimulationIdRunsSimulationRunIdEventsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ simulation_id: Schema.String, simulation_run_id: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      after: Schema.optionalKey(Schema.String),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
      order_by: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('id[DESC]'))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'skip-count': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.Array(SimulationEventSchema), meta: PaginatedMetaSchema }),
  ),
})

export const getSimulationsSimulationIdRunsSimulationRunIdEventsSimulationEventIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        simulation_id: Schema.String,
        simulation_run_id: Schema.String,
        simulation_event_id: Schema.String,
      }),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({ data: SimulationEventSchema, meta: MetaSchema }),
    ),
  })

export const postSimulationsSimulationIdRunsSimulationRunIdEventsSimulationEventIdReplayHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        simulation_id: Schema.String,
        simulation_run_id: Schema.String,
        simulation_event_id: Schema.String,
      }),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.Struct({ data: SimulationEventSchema, meta: MetaSchema }),
    ),
  })

export const getSubscriptionsSubscriptionIdHistoryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ subscription_id: SubscriptionIdSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(SubscriptionHistoryActionQuerySchema)),
        ),
      ),
      source: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(SubscriptionHistorySourceQuerySchema)),
        ),
      ),
      actor_type: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(SubscriptionHistoryActorTypeQuerySchema)),
        ),
      ),
      actor_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      reason: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(SubscriptionHistoryReasonQuerySchema)),
        ),
      ),
      occurred_at: Schema.optionalKey(Schema.String),
      after: Schema.optionalKey(Schema.String),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
      order_by: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('id[DESC]'))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'skip-count': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.Array(SubscriptionHistorySchema), meta: PaginatedMetaSchema }),
  ),
})

export const getSubscriptionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      after: Schema.optionalKey(Schema.String),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
      address_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      collection_mode: Schema.optionalKey(CollectionModeQuerySchema),
      customer_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      order_by: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('id[DESC]'))),
      price_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      scheduled_change_action: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(ScheduledChangeActionQuerySchema)),
        ),
      ),
      next_billed_at: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.String)),
                ),
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ),
      ),
      status: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(SubscriptionStatusQuerySchema)),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'skip-count': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.Array(SubscriptionSchema), meta: PaginatedMetaSchema }),
  ),
})

export const getSubscriptionsSubscriptionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ subscription_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(SubscriptionIncludeEnumSchema)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: SubscriptionIncludesSchema, meta: MetaSchema }),
  ),
})

export const patchSubscriptionsSubscriptionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ subscription_id: Schema.String })),
  json: Schema.toStandardSchemaV1(SubscriptionUpdateSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: SubscriptionSchema, meta: MetaSchema }),
  ),
})

export const postSubscriptionsSubscriptionIdCancelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ subscription_id: Schema.String })),
  json: Schema.toStandardSchemaV1(SubscriptionCancelSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: SubscriptionSchema, meta: MetaSchema }),
  ),
})

export const postSubscriptionsSubscriptionIdPauseHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ subscription_id: Schema.String })),
  json: Schema.toStandardSchemaV1(SubscriptionPauseSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: SubscriptionSchema, meta: MetaSchema }),
  ),
})

export const postSubscriptionsSubscriptionIdResumeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ subscription_id: Schema.String })),
  json: Schema.toStandardSchemaV1(SubscriptionResumeSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: SubscriptionSchema, meta: MetaSchema }),
  ),
})

export const postSubscriptionsSubscriptionIdActivateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ subscription_id: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: SubscriptionSchema, meta: MetaSchema }),
  ),
})

export const getSubscriptionsSubscriptionIdUpdatePaymentMethodTransactionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ subscription_id: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: SubscriptionTransactionIncludesSchema, meta: MetaSchema }),
  ),
})

export const patchSubscriptionsSubscriptionIdPreviewHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ subscription_id: Schema.String })),
  json: Schema.toStandardSchemaV1(SubscriptionUpdateSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: SubscriptionPreviewSchema, meta: MetaSchema }),
  ),
})

export const postSubscriptionsSubscriptionIdChargeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ subscription_id: Schema.String })),
  json: Schema.toStandardSchemaV1(SubscriptionChargeSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: SubscriptionSchema, meta: MetaSchema }),
  ),
})

export const postSubscriptionsSubscriptionIdChargePreviewHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ subscription_id: Schema.String })),
  json: Schema.toStandardSchemaV1(SubscriptionChargeSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: SubscriptionPreviewSchema, meta: MetaSchema }),
  ),
})

export const getTransactionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(TransactionIncludeQuerySchema)),
        ),
      ),
      id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      after: Schema.optionalKey(Schema.String),
      billed_at: Schema.optionalKey(Schema.String),
      collection_mode: Schema.optionalKey(CollectionModeSchema),
      created_at: Schema.optionalKey(Schema.String),
      customer_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      invoice_number: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      origin: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(TransactionOriginQuerySchema)),
        ),
      ),
      order_by: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('id[DESC]'))),
      status: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(TransactionStatusQuerySchema)),
        ),
      ),
      subscription_id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Union([
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(Schema.String)),
                ),
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Null),
                ),
              ]),
            ),
          ),
        ),
      ),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isLessThanOrEqualTo(30))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(30))),
      updated_at: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'skip-count': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.Array(TransactionIncludesSchema), meta: PaginatedMetaSchema }),
  ),
})

export const postTransactionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(TransactionIncludeQuerySchema)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(TransactionCreateSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: TransactionIncludesSchema, meta: MetaSchema }),
  ),
})

export const getTransactionsTransactionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ transaction_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(TransactionIncludeQuerySchema)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: TransactionIncludesSchema, meta: MetaSchema }),
  ),
})

export const patchTransactionsTransactionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ transaction_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(TransactionIncludeQuerySchema)),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(UpdateTransactionSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: TransactionIncludesSchema, meta: MetaSchema }),
  ),
})

export const postTransactionsPreviewHandler = defineHandler({
  json: Schema.toStandardSchemaV1(TransactionPreviewCreateSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: TransactionPreviewSchema, meta: MetaSchema }),
  ),
})

export const postTransactionsTransactionIdReviseHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ transaction_id: Schema.String })),
  json: Schema.toStandardSchemaV1(TransactionReviseSchema),
  response: Schema.toStandardSchemaV1(Schema.Struct({ data: TransactionSchema, meta: MetaSchema })),
})

export const getTransactionsTransactionIdInvoiceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ transaction_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      disposition: DispositionSchema.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('attachment')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetInvoicePdfResponseSchema),
})

export const getVerificationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      after: Schema.optionalKey(Schema.String),
      per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
      verification_type: Schema.optionalKey(VerificationTypeSchema),
      order_by: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('id[DESC]'))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'skip-count': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.Array(VerificationSchema), meta: PaginatedMetaSchema }),
  ),
})

export const getVerificationsVerificationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ verification_id: VerificationIdSchema })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: VerificationSchema, meta: MetaSchema }),
  ),
})
