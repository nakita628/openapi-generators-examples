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

export const RequestIdSchema = Type.String({
  ref: 'RequestId',
  description:
    'Unique ID for the request relating to this response. Provide this when contacting Paddle support about a specific request.',
  examples: ['b15ec92e-8688-40d4-a04d-f44cbec93355'],
})

export type RequestId = Static<typeof RequestIdSchema>

export const AccountIdSchema = Type.String({
  ref: 'AccountId',
  pattern: '^slr_[a-z\\d]{26}$',
  description: 'Unique Paddle ID for this account, prefixed with `slr_`.',
  examples: ['slr_01k1e8w9df9pz73s399svdkxtg'],
})

export type AccountId = Static<typeof AccountIdSchema>

export const EmailSchema = Type.String({
  ref: 'Email',
  format: 'email',
  minLength: 1,
  maxLength: 320,
  description: 'Email address for this entity.',
  examples: ['test@paddle.com'],
})

export type Email = Static<typeof EmailSchema>

export const AccountDetailsSchema = Type.Object(
  {
    id: AccountIdSchema,
    legacy_id: Type.Union([Type.String(), Type.Null()], {
      description:
        'Numeric ID for this account. Include this value when contacting Paddle support. Use `id` to identify this account programmatically.',
      readOnly: true,
    }),
    legal_name: Type.Union([Type.String(), Type.Null()], {
      description:
        'Registered legal name of the business that operates this account. Shown at checkout. Only Paddle can change this, so contact Paddle support to update it.',
    }),
    display_name: Type.Union([Type.String(), Type.Null()], {
      description:
        'Name shown to customers on invoices, receipts, and in the Paddle customer portal. Only Paddle can change this, so contact Paddle support to update it.',
    }),
    website: Type.Union([Type.String(), Type.Null()], {
      description:
        'Website for the product or service sold through this account. Only Paddle can change this, so contact Paddle support to update it.',
    }),
    email: Type.Union([EmailSchema, Type.Null()], {
      description:
        'Contact email address for this account. Paddle uses it for account and payout correspondence, and it may be shown to customers as a support contact.',
    }),
  },
  { ref: 'AccountDetails', description: 'Represents the business identity of an account.' },
)

export type AccountDetails = Static<typeof AccountDetailsSchema>

export const MetaSchema = Type.Object(
  {
    request_id: Type.String({
      description:
        'Unique ID for the request relating to this response. Provide this when contacting Paddle support about a specific request.',
      examples: ['b15ec92e-8688-40d4-a04d-f44cbec93355'],
      readOnly: true,
    }),
  },
  { ref: 'Meta', description: 'Information about this response.' },
)

export type Meta = Static<typeof MetaSchema>

export const ErrorResponseTypeSchema = Type.Union(
  [Type.Literal('request_error'), Type.Literal('api_error')],
  { ref: 'ErrorResponseType', description: 'Represents an error.' },
)

export type ErrorResponseType = Static<typeof ErrorResponseTypeSchema>

export const ErrorItemSchema = Type.Object(
  {
    field: Type.String({
      description: 'Field where validation error occurred.',
      examples: ['image_url', 'name'],
    }),
    message: Type.String({
      description: 'Information about how the field failed validation.',
      examples: ['must be a valid image', 'max length of 200 exceeded, provided value length 220'],
    }),
  },
  { ref: 'ErrorItem', additionalProperties: false },
)

export type ErrorItem = Static<typeof ErrorItemSchema>

export const ApiErrorSchema = Type.Object(
  {
    type: ErrorResponseTypeSchema,
    code: Type.String({
      description:
        'Short snake case string that describes this error. Use to search the error reference.',
      examples: ['not_found'],
    }),
    detail: Type.String({
      description: 'Some information about what went wrong as a human-readable string.',
      examples: ['Entity pro_01gsz97mq9pa4fkyy0wqenepkz not found'],
    }),
    documentation_url: Type.String({
      format: 'uri',
      description: 'Link to a page in the error reference for this specific error.',
      examples: ['https://developer.paddle.com/errors/shared/not_found'],
    }),
    errors: Type.Optional(
      Type.Array(ErrorItemSchema, {
        description: "List of validation errors. Only returned when there's a validation error.",
      }),
    ),
  },
  { ref: 'ApiError', additionalProperties: false, description: 'Represents an error.' },
)

export type ApiError = Static<typeof ApiErrorSchema>

export const ErrorResponseSchema = Type.Object(
  { error: ApiErrorSchema, meta: MetaSchema },
  {
    ref: 'ErrorResponse',
    description:
      'An error occurred. Check the `type`, `code`, and `detail` in the returned error object for more information.\n\nValidation errors include an array of `errors` with information about which fields failed validation.',
  },
)

export type ErrorResponse = Static<typeof ErrorResponseSchema>

export const AccountDetailsUpdateSchema = Type.Object(
  { email: Type.Optional(EmailSchema) },
  {
    ref: 'AccountDetailsUpdate',
    additionalProperties: false,
    description: 'Represents the business identity of your account when updating it.',
  },
)

export type AccountDetailsUpdate = Static<typeof AccountDetailsUpdateSchema>

export const CreatedAtSchema = Type.String({
  ref: 'CreatedAt',
  format: 'date-time',
  description:
    'RFC 3339 datetime string of when this entity was created. Set automatically by Paddle.',
  examples: ['2024-10-12T07:20:50.52Z'],
  readOnly: true,
})

export type CreatedAt = Static<typeof CreatedAtSchema>

export const UpdatedAtSchema = Type.String({
  ref: 'UpdatedAt',
  format: 'date-time',
  description:
    'RFC 3339 datetime string of when this entity was updated. Set automatically by Paddle.',
  examples: ['2024-10-13T07:20:50.52Z'],
  readOnly: true,
})

export type UpdatedAt = Static<typeof UpdatedAtSchema>

export const CountryCodeSupportedSchema = Type.Union(
  [
    Type.Literal('AD'),
    Type.Literal('AE'),
    Type.Literal('AG'),
    Type.Literal('AI'),
    Type.Literal('AL'),
    Type.Literal('AM'),
    Type.Literal('AO'),
    Type.Literal('AR'),
    Type.Literal('AS'),
    Type.Literal('AT'),
    Type.Literal('AU'),
    Type.Literal('AW'),
    Type.Literal('AX'),
    Type.Literal('AZ'),
    Type.Literal('BA'),
    Type.Literal('BB'),
    Type.Literal('BD'),
    Type.Literal('BE'),
    Type.Literal('BF'),
    Type.Literal('BG'),
    Type.Literal('BH'),
    Type.Literal('BI'),
    Type.Literal('BJ'),
    Type.Literal('BL'),
    Type.Literal('BM'),
    Type.Literal('BN'),
    Type.Literal('BO'),
    Type.Literal('BQ'),
    Type.Literal('BR'),
    Type.Literal('BS'),
    Type.Literal('BT'),
    Type.Literal('BV'),
    Type.Literal('BW'),
    Type.Literal('BZ'),
    Type.Literal('CA'),
    Type.Literal('CC'),
    Type.Literal('CG'),
    Type.Literal('CH'),
    Type.Literal('CI'),
    Type.Literal('CK'),
    Type.Literal('CL'),
    Type.Literal('CM'),
    Type.Literal('CN'),
    Type.Literal('CO'),
    Type.Literal('CR'),
    Type.Literal('CV'),
    Type.Literal('CW'),
    Type.Literal('CX'),
    Type.Literal('CY'),
    Type.Literal('CZ'),
    Type.Literal('DE'),
    Type.Literal('DJ'),
    Type.Literal('DK'),
    Type.Literal('DM'),
    Type.Literal('DO'),
    Type.Literal('DZ'),
    Type.Literal('EC'),
    Type.Literal('EE'),
    Type.Literal('EG'),
    Type.Literal('EH'),
    Type.Literal('ER'),
    Type.Literal('ES'),
    Type.Literal('ET'),
    Type.Literal('FI'),
    Type.Literal('FJ'),
    Type.Literal('FK'),
    Type.Literal('FM'),
    Type.Literal('FO'),
    Type.Literal('FR'),
    Type.Literal('GA'),
    Type.Literal('GB'),
    Type.Literal('GD'),
    Type.Literal('GE'),
    Type.Literal('GF'),
    Type.Literal('GG'),
    Type.Literal('GH'),
    Type.Literal('GI'),
    Type.Literal('GL'),
    Type.Literal('GM'),
    Type.Literal('GN'),
    Type.Literal('GP'),
    Type.Literal('GQ'),
    Type.Literal('GR'),
    Type.Literal('GS'),
    Type.Literal('GT'),
    Type.Literal('GU'),
    Type.Literal('GW'),
    Type.Literal('GY'),
    Type.Literal('HK'),
    Type.Literal('HM'),
    Type.Literal('HN'),
    Type.Literal('HR'),
    Type.Literal('HU'),
    Type.Literal('ID'),
    Type.Literal('IE'),
    Type.Literal('IL'),
    Type.Literal('IM'),
    Type.Literal('IN'),
    Type.Literal('IO'),
    Type.Literal('IQ'),
    Type.Literal('IS'),
    Type.Literal('IT'),
    Type.Literal('JE'),
    Type.Literal('JM'),
    Type.Literal('JO'),
    Type.Literal('JP'),
    Type.Literal('KE'),
    Type.Literal('KG'),
    Type.Literal('KH'),
    Type.Literal('KI'),
    Type.Literal('KM'),
    Type.Literal('KN'),
    Type.Literal('KR'),
    Type.Literal('KW'),
    Type.Literal('KY'),
    Type.Literal('KZ'),
    Type.Literal('LA'),
    Type.Literal('LB'),
    Type.Literal('LC'),
    Type.Literal('LI'),
    Type.Literal('LK'),
    Type.Literal('LR'),
    Type.Literal('LS'),
    Type.Literal('LT'),
    Type.Literal('LU'),
    Type.Literal('LV'),
    Type.Literal('MA'),
    Type.Literal('MC'),
    Type.Literal('MD'),
    Type.Literal('ME'),
    Type.Literal('MF'),
    Type.Literal('MG'),
    Type.Literal('MH'),
    Type.Literal('MK'),
    Type.Literal('MN'),
    Type.Literal('MO'),
    Type.Literal('MP'),
    Type.Literal('MQ'),
    Type.Literal('MR'),
    Type.Literal('MS'),
    Type.Literal('MT'),
    Type.Literal('MU'),
    Type.Literal('MV'),
    Type.Literal('MW'),
    Type.Literal('MX'),
    Type.Literal('MY'),
    Type.Literal('MZ'),
    Type.Literal('NA'),
    Type.Literal('NC'),
    Type.Literal('NE'),
    Type.Literal('NF'),
    Type.Literal('NG'),
    Type.Literal('NL'),
    Type.Literal('NO'),
    Type.Literal('NP'),
    Type.Literal('NR'),
    Type.Literal('NU'),
    Type.Literal('NZ'),
    Type.Literal('OM'),
    Type.Literal('PA'),
    Type.Literal('PE'),
    Type.Literal('PF'),
    Type.Literal('PG'),
    Type.Literal('PH'),
    Type.Literal('PK'),
    Type.Literal('PL'),
    Type.Literal('PM'),
    Type.Literal('PN'),
    Type.Literal('PR'),
    Type.Literal('PS'),
    Type.Literal('PT'),
    Type.Literal('PW'),
    Type.Literal('PY'),
    Type.Literal('QA'),
    Type.Literal('RE'),
    Type.Literal('RO'),
    Type.Literal('RS'),
    Type.Literal('RW'),
    Type.Literal('SA'),
    Type.Literal('SB'),
    Type.Literal('SC'),
    Type.Literal('SE'),
    Type.Literal('SG'),
    Type.Literal('SH'),
    Type.Literal('SI'),
    Type.Literal('SJ'),
    Type.Literal('SK'),
    Type.Literal('SL'),
    Type.Literal('SM'),
    Type.Literal('SN'),
    Type.Literal('SR'),
    Type.Literal('ST'),
    Type.Literal('SV'),
    Type.Literal('SX'),
    Type.Literal('SZ'),
    Type.Literal('TC'),
    Type.Literal('TD'),
    Type.Literal('TF'),
    Type.Literal('TG'),
    Type.Literal('TH'),
    Type.Literal('TJ'),
    Type.Literal('TK'),
    Type.Literal('TL'),
    Type.Literal('TM'),
    Type.Literal('TN'),
    Type.Literal('TO'),
    Type.Literal('TR'),
    Type.Literal('TT'),
    Type.Literal('TV'),
    Type.Literal('TW'),
    Type.Literal('TZ'),
    Type.Literal('UA'),
    Type.Literal('UG'),
    Type.Literal('UM'),
    Type.Literal('US'),
    Type.Literal('UY'),
    Type.Literal('UZ'),
    Type.Literal('VA'),
    Type.Literal('VC'),
    Type.Literal('VG'),
    Type.Literal('VI'),
    Type.Literal('VN'),
    Type.Literal('VU'),
    Type.Literal('WF'),
    Type.Literal('WS'),
    Type.Literal('XK'),
    Type.Literal('YT'),
    Type.Literal('ZA'),
    Type.Literal('ZM'),
  ],
  {
    ref: 'CountryCodeSupported',
    description:
      "Two-letter code for a country that Paddle supports sales to. Typically an ISO 3166-1 alpha-2 code, though Paddle uses a small number of codes that ISO doesn't currently assign.",
  },
)

export type CountryCodeSupported = Static<typeof CountryCodeSupportedSchema>

export const CountryCodeNonSupportedSchema = Type.Union(
  [
    Type.Literal('AF'),
    Type.Literal('AQ'),
    Type.Literal('AN'),
    Type.Literal('BY'),
    Type.Literal('CD'),
    Type.Literal('CF'),
    Type.Literal('CU'),
    Type.Literal('CS'),
    Type.Literal('HT'),
    Type.Literal('IR'),
    Type.Literal('KP'),
    Type.Literal('LY'),
    Type.Literal('ML'),
    Type.Literal('MM'),
    Type.Literal('NI'),
    Type.Literal('RU'),
    Type.Literal('SO'),
    Type.Literal('SS'),
    Type.Literal('SD'),
    Type.Literal('SY'),
    Type.Literal('VE'),
    Type.Literal('YE'),
    Type.Literal('ZW'),
  ],
  {
    ref: 'CountryCodeNonSupported',
    description:
      "Two-letter code for a country that Paddle doesn't support sales to. Typically an ISO 3166-1 alpha-2 code, though Paddle uses a small number of codes that ISO doesn't currently assign.",
  },
)

export type CountryCodeNonSupported = Static<typeof CountryCodeNonSupportedSchema>

export const CountryCodeSchema = Type.Union(
  [CountryCodeSupportedSchema, CountryCodeNonSupportedSchema],
  { ref: 'CountryCode' },
)

export type CountryCode = Static<typeof CountryCodeSchema>

export const NameSchema = Type.String({ ref: 'Name', maxLength: 1024, description: 'Full name.' })

export type Name = Static<typeof NameSchema>

export const AddressIdSchema = Type.String({
  ref: 'AddressId',
  pattern: '^add_[a-z\\d]{26}$',
  description: 'Unique Paddle ID for this address entity, prefixed with `add_`.',
  examples: ['add_01gm302t81w94gyjpjpqypkzkf'],
})

export type AddressId = Static<typeof AddressIdSchema>

export const CustomDataSchema = Type.Object(
  {},
  {
    ref: 'CustomData',
    unevaluatedProperties: Type.Any(),
    description: 'Your own structured key-value data.',
    examples: [{ customer_reference_id: 'abcd1234' }],
  },
)

export type CustomData = Static<typeof CustomDataSchema>

export const ExternalIdSchema = Type.String({
  ref: 'ExternalId',
  minLength: 1,
  maxLength: 200,
  description:
    'Reference or identifier for this entity from the provider where it was imported from.',
  examples: ['9b95b0b8-e10f-441a-862e-1936a6d818ab'],
  readOnly: true,
})

export type ExternalId = Static<typeof ExternalIdSchema>

export const ImportMetaSchema = Type.Object(
  {
    external_id: Type.Optional(Type.Union([ExternalIdSchema, Type.Null()])),
    imported_from: Type.String({
      minLength: 1,
      maxLength: 200,
      description: 'Name of the platform or provider where this entity was imported from.',
      examples: ['paddle_classic'],
    }),
  },
  {
    ref: 'ImportMeta',
    description: 'Import information for this entity. `null` if this entity is not imported.',
  },
)

export type ImportMeta = Static<typeof ImportMetaSchema>

export const AddressCreateSchema = Type.Object(
  {
    id: Type.Optional(AddressIdSchema),
    description: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'Memorable description for this address.',
        examples: ['Paddle.com'],
      }),
    ),
    first_line: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'First line of this address.',
        examples: ['3811 Ditmars Blvd'],
      }),
    ),
    second_line: Type.Optional(
      Type.Union([Type.String(), Type.Null()], { description: 'Second line of this address.' }),
    ),
    city: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'City of this address.',
        examples: ['Astoria'],
      }),
    ),
    postal_code: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'ZIP or postal code of this address. Required for some countries.',
        examples: ['11105-1803'],
      }),
    ),
    region: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'State, county, or region of this address.',
        examples: ['NY'],
      }),
    ),
    country_code: CountryCodeSchema,
    custom_data: Type.Optional(
      Type.Union([CustomDataSchema, Type.Null()], {
        description: 'Your own structured key-value data.',
      }),
    ),
    import_meta: Type.Optional(
      Type.Union([ImportMetaSchema, Type.Null()], {
        description: 'Import information for this entity. `null` if this entity is not imported.',
      }),
    ),
  },
  {
    ref: 'AddressCreate',
    additionalProperties: false,
    description: 'Represents an address entity when creating addresses.',
  },
)

export type AddressCreate = Static<typeof AddressCreateSchema>

export const CustomerIdSchema = Type.String({
  ref: 'CustomerId',
  pattern: '^ctm_[a-z\\d]{26}$',
  description: 'Unique Paddle ID for this customer entity, prefixed with `ctm_`.',
  examples: ['ctm_01grnn4zta5a1mf02jjze7y2ys'],
})

export type CustomerId = Static<typeof CustomerIdSchema>

export const AddressDescriptionSchema = Type.String({
  ref: 'AddressDescription',
  maxLength: 1024,
  description: 'Memorable description for this address.',
  examples: ['Paddle.com'],
})

export type AddressDescription = Static<typeof AddressDescriptionSchema>

export const AddressFirstLineSchema = Type.String({
  ref: 'AddressFirstLine',
  maxLength: 1024,
  description: 'First line of this address.',
  examples: ['3811 Ditmars Blvd'],
})

export type AddressFirstLine = Static<typeof AddressFirstLineSchema>

export const AddressSecondLineSchema = Type.String({
  ref: 'AddressSecondLine',
  maxLength: 1024,
  description: 'Second line of this address.',
})

export type AddressSecondLine = Static<typeof AddressSecondLineSchema>

export const AddressCitySchema = Type.String({
  ref: 'AddressCity',
  maxLength: 200,
  description: 'City of this address.',
  examples: ['Astoria'],
})

export type AddressCity = Static<typeof AddressCitySchema>

export const AddressPostalCodeSchema = Type.String({
  ref: 'AddressPostalCode',
  maxLength: 200,
  description: 'ZIP or postal code of this address. Required for some countries.',
  examples: ['11105-1803'],
})

export type AddressPostalCode = Static<typeof AddressPostalCodeSchema>

export const AddressRegionSchema = Type.String({
  ref: 'AddressRegion',
  maxLength: 200,
  description: 'State, county, or region of this address.',
  examples: ['NY'],
})

export type AddressRegion = Static<typeof AddressRegionSchema>

export const StatusSchema = Type.Union([Type.Literal('active'), Type.Literal('archived')], {
  ref: 'Status',
  description: 'Whether this entity can be used in Paddle.',
})

export type Status = Static<typeof StatusSchema>

export const AddressSchema = Type.Object(
  {
    id: AddressIdSchema,
    customer_id: CustomerIdSchema,
    description: Type.Union([AddressDescriptionSchema, Type.Null()]),
    first_line: Type.Union([AddressFirstLineSchema, Type.Null()]),
    second_line: Type.Union([AddressSecondLineSchema, Type.Null()]),
    city: Type.Union([AddressCitySchema, Type.Null()]),
    postal_code: Type.Union([AddressPostalCodeSchema, Type.Null()]),
    region: Type.Union([AddressRegionSchema, Type.Null()]),
    country_code: CountryCodeSchema,
    custom_data: Type.Union([CustomDataSchema, Type.Null()], {
      description: 'Your own structured key-value data.',
    }),
    status: Type.Optional(Type.Intersect([StatusSchema], { default: 'active' })),
    created_at: CreatedAtSchema,
    updated_at: UpdatedAtSchema,
    import_meta: Type.Union([ImportMetaSchema, Type.Null()]),
  },
  { ref: 'Address', description: 'Represents an address entity.' },
)

export type Address = Static<typeof AddressSchema>

export const StatusQuerySchema = Type.Union([Type.Literal('active'), Type.Literal('archived')], {
  ref: 'StatusQuery',
  description: 'Whether this entity can be used in Paddle.',
})

export type StatusQuery = Static<typeof StatusQuerySchema>

export const PaginationSchema = Type.Object(
  {
    per_page: Type.Integer({
      description:
        'Number of entities per page for this response. May differ from the number requested if the requested number is greater than the maximum.',
      readOnly: true,
    }),
    next: Type.String({
      format: 'uri',
      description:
        'URL containing the query parameters of the original request, along with the `after` parameter that marks the starting point of the next page. Always returned, even if `has_more` is `false`.',
      readOnly: true,
    }),
    has_more: Type.Boolean({
      description: 'Whether this response has another page.',
      readOnly: true,
    }),
    estimated_total: Type.Optional(
      Type.Integer({
        description:
          "Estimated number of entities for this response.\n\nFor datasets with 100,000 or fewer matches, returns the exact count. For datasets with more than 100,000 matches, returns `100001` to indicate that more than 100,000 entities match. Returns `-1` when counting is skipped or couldn't be calculated.\n\nUse `has_more` and `next` to page through all results rather than relying on `estimated_total` for an exact count.",
        examples: [999],
        readOnly: true,
      }),
    ),
  },
  { ref: 'Pagination', description: 'Keys used for working with paginated results.' },
)

export type Pagination = Static<typeof PaginationSchema>

export const PaginatedMetaSchema = Type.Object(
  {
    request_id: Type.String({
      description:
        'Unique ID for the request relating to this response. Provide this when contacting Paddle support about a specific request.',
      examples: ['b15ec92e-8688-40d4-a04d-f44cbec93355'],
      readOnly: true,
    }),
    pagination: PaginationSchema,
  },
  { ref: 'PaginatedMeta', description: 'Information about this response.' },
)

export type PaginatedMeta = Static<typeof PaginatedMetaSchema>

export const AddressUpdateSchema = Type.Object(
  {
    description: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'Memorable description for this address.',
        examples: ['Paddle.com'],
      }),
    ),
    first_line: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'First line of this address.',
        examples: ['3811 Ditmars Blvd'],
      }),
    ),
    second_line: Type.Optional(
      Type.Union([Type.String(), Type.Null()], { description: 'Second line of this address.' }),
    ),
    city: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'City of this address.',
        examples: ['Astoria'],
      }),
    ),
    postal_code: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'ZIP or postal code of this address. Required for some countries.',
        examples: ['11105-1803'],
      }),
    ),
    region: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'State, county, or region of this address.',
        examples: ['NY'],
      }),
    ),
    country_code: Type.Optional(CountryCodeSchema),
    custom_data: Type.Optional(
      Type.Union([CustomDataSchema, Type.Null()], {
        description: 'Your own structured key-value data.',
      }),
    ),
    status: Type.Optional(StatusSchema),
  },
  {
    ref: 'AddressUpdate',
    additionalProperties: false,
    description: 'Represents an address entity when updating addresses.',
  },
)

export type AddressUpdate = Static<typeof AddressUpdateSchema>

export const AdjustmentIdSchema = Type.String({
  ref: 'AdjustmentId',
  pattern: '^adj_[a-z\\d]{26}$',
  description: 'Unique Paddle ID for this adjustment entity, prefixed with `adj_`.',
  examples: ['adj_01gya6twkp8y0tv1e19rsgst9m'],
})

export type AdjustmentId = Static<typeof AdjustmentIdSchema>

export const AdjustmentActionSchema = Type.Union(
  [
    Type.Literal('credit'),
    Type.Literal('refund'),
    Type.Literal('chargeback'),
    Type.Literal('chargeback_reverse'),
    Type.Literal('chargeback_warning'),
    Type.Literal('chargeback_warning_reverse'),
    Type.Literal('credit_reverse'),
  ],
  { ref: 'AdjustmentAction', description: 'How this adjustment impacts the related transaction.' },
)

export type AdjustmentAction = Static<typeof AdjustmentActionSchema>

export const AdjustmentTypeSchema = Type.Union([Type.Literal('full'), Type.Literal('partial')], {
  ref: 'AdjustmentType',
  description:
    'Type of adjustment. Use `full` to adjust the grand total for the related transaction. Include an `items` array when creating a `partial` adjustment. If omitted, defaults to `partial`.',
  examples: ['partial'],
})

export type AdjustmentType = Static<typeof AdjustmentTypeSchema>

export const TransactionIdSchema = Type.String({
  ref: 'TransactionId',
  pattern: '^txn_[a-z\\d]{26}$',
  description: 'Unique Paddle ID for this transaction entity, prefixed with `txn_`.',
  examples: ['txn_01h04vsbhqc62t8hmd4z3b578c'],
})

export type TransactionId = Static<typeof TransactionIdSchema>

export const SubscriptionIdSchema = Type.String({
  ref: 'SubscriptionId',
  pattern: '^sub_[a-z\\d]{26}$',
  description: 'Unique Paddle ID for this subscription entity, prefixed with `sub_`.',
  examples: ['sub_01h04vsc0qhwtsbsxh3422wjs4'],
})

export type SubscriptionId = Static<typeof SubscriptionIdSchema>

export const CurrencyCodeSchema = Type.Union(
  [
    Type.Literal('USD'),
    Type.Literal('EUR'),
    Type.Literal('GBP'),
    Type.Literal('JPY'),
    Type.Literal('AUD'),
    Type.Literal('CAD'),
    Type.Literal('CHF'),
    Type.Literal('HKD'),
    Type.Literal('SGD'),
    Type.Literal('SEK'),
    Type.Literal('ARS'),
    Type.Literal('BRL'),
    Type.Literal('CLP'),
    Type.Literal('CNY'),
    Type.Literal('COP'),
    Type.Literal('CZK'),
    Type.Literal('DKK'),
    Type.Literal('HUF'),
    Type.Literal('ILS'),
    Type.Literal('INR'),
    Type.Literal('KRW'),
    Type.Literal('MXN'),
    Type.Literal('NOK'),
    Type.Literal('NZD'),
    Type.Literal('PEN'),
    Type.Literal('PLN'),
    Type.Literal('RUB'),
    Type.Literal('THB'),
    Type.Literal('TRY'),
    Type.Literal('TWD'),
    Type.Literal('UAH'),
    Type.Literal('VND'),
    Type.Literal('ZAR'),
  ],
  { ref: 'CurrencyCode', description: 'Supported three-letter ISO 4217 currency code.' },
)

export type CurrencyCode = Static<typeof CurrencyCodeSchema>

export const AdjustmentStatusSchema = Type.Union(
  [
    Type.Literal('pending_approval'),
    Type.Literal('approved'),
    Type.Literal('rejected'),
    Type.Literal('reversed'),
  ],
  {
    ref: 'AdjustmentStatus',
    description:
      "Status of this adjustment. Set automatically by Paddle.\n\nMost refunds for live accounts are created with the status of `pending_approval` until reviewed by Paddle, but some are automatically approved. For sandbox accounts, Paddle automatically approves refunds every ten minutes.\n\nCredit adjustments don't require approval from Paddle, so they're created as `approved`.",
  },
)

export type AdjustmentStatus = Static<typeof AdjustmentStatusSchema>

export const AdjustmentItemIdSchema = Type.String({
  ref: 'AdjustmentItemId',
  pattern: '^adjitm_[a-z\\d]{26}$',
  description: 'Unique Paddle ID for this adjustment item, prefixed with `adjitm_`.',
  examples: ['adjitm_01gw4rs4kex0prncwfne87ft8x'],
})

export type AdjustmentItemId = Static<typeof AdjustmentItemIdSchema>

export const TransactionItemIdSchema = Type.String({
  ref: 'TransactionItemId',
  pattern: '^txnitm_[a-z\\d]{26}$',
  description:
    'Unique Paddle ID for this transaction item, prefixed with `txnitm_`. Used when working with [adjustments](https://developer.paddle.com/build/transactions/create-transaction-adjustments).',
  examples: ['txnitm_01gm302t81w94gyjpjpqypkzkf'],
})

export type TransactionItemId = Static<typeof TransactionItemIdSchema>

export const AdjustmentItemTypeSchema = Type.Union(
  [Type.Literal('full'), Type.Literal('partial'), Type.Literal('tax'), Type.Literal('proration')],
  {
    ref: 'AdjustmentItemType',
    description:
      'Type of adjustment for this transaction item. `tax` adjustments are automatically created by Paddle.\nInclude `amount` when creating a `partial` adjustment.',
    examples: ['full'],
  },
)

export type AdjustmentItemType = Static<typeof AdjustmentItemTypeSchema>

export const TimestampSchema = Type.String({
  ref: 'Timestamp',
  format: 'date-time',
  description: 'RFC 3339 datetime string.',
  examples: ['2024-10-12T07:20:50.52Z'],
})

export type Timestamp = Static<typeof TimestampSchema>

export const TimePeriodSchema = Type.Object(
  { starts_at: TimestampSchema, ends_at: TimestampSchema },
  { ref: 'TimePeriod' },
)

export type TimePeriod = Static<typeof TimePeriodSchema>

export const TransactionItemProrationSchema = Type.Object(
  {
    rate: Type.String({ description: 'Rate used to calculate proration.' }),
    billing_period: TimePeriodSchema,
  },
  {
    ref: 'TransactionItemProration',
    description:
      'How proration was calculated for this item. Populated when a transaction is created from a subscription change, where `proration_billing_mode` was `prorated_immediately` or `prorated_next_billing_period`. Set automatically by Paddle.',
    readOnly: true,
  },
)

export type TransactionItemProration = Static<typeof TransactionItemProrationSchema>

export const AdjustmentItemTotalsSchema = Type.Object(
  {
    subtotal: Type.String({
      description: 'Amount multiplied by quantity.',
      examples: ['15000'],
      readOnly: true,
    }),
    tax: Type.String({
      description: 'Total tax on the subtotal.',
      examples: ['1500'],
      readOnly: true,
    }),
    total: Type.String({ description: 'Total after tax.', examples: ['16500'], readOnly: true }),
  },
  {
    ref: 'AdjustmentItemTotals',
    description: 'Breakdown of the total for an adjustment item.',
    readOnly: true,
  },
)

export type AdjustmentItemTotals = Static<typeof AdjustmentItemTotalsSchema>

export const AdjustmentTotalsSchema = Type.Object(
  {
    subtotal: Type.String({
      description: 'Total before tax. For tax adjustments, the value is 0.',
      examples: ['15000'],
      readOnly: true,
    }),
    tax: Type.String({
      description: 'Total tax on the subtotal.',
      examples: ['1500'],
      readOnly: true,
    }),
    total: Type.String({ description: 'Total after tax.', examples: ['16500'], readOnly: true }),
    fee: Type.String({
      description: 'Total fee taken by Paddle for this adjustment.',
      examples: ['300'],
      readOnly: true,
    }),
    retained_fee: Type.Optional(
      Type.String({
        description: 'Paddle fees retained for this adjustment.',
        examples: ['300'],
        readOnly: true,
      }),
    ),
    earnings: Type.String({
      description:
        'Total earnings. This is the subtotal minus the fee.\nFor tax adjustments, this value is negative, which means a positive effect in the transaction earnings.\nThis is because the fee is originally calculated from the transaction total, so if a tax adjustment is made,\nthen the fee portion of it is returned.',
      examples: ['14700'],
      readOnly: true,
    }),
    currency_code: CurrencyCodeSchema,
  },
  {
    ref: 'AdjustmentTotals',
    description: 'Breakdown of the total for an adjustment.',
    readOnly: true,
  },
)

export type AdjustmentTotals = Static<typeof AdjustmentTotalsSchema>

export const CurrencyCodeChargebackSchema = Type.Union(
  [
    Type.Literal('AUD'),
    Type.Literal('CAD'),
    Type.Literal('EUR'),
    Type.Literal('GBP'),
    Type.Literal('USD'),
  ],
  {
    ref: 'CurrencyCodeChargeback',
    description: 'Three-letter ISO 4217 currency code for chargeback fees.',
  },
)

export type CurrencyCodeChargeback = Static<typeof CurrencyCodeChargebackSchema>

export const AdjustmentPayoutTotalsChargebackFeeOriginalSchema = Type.Object(
  {
    amount: Type.String({
      description: 'Fee amount for this chargeback in the original currency.',
      examples: ['1500'],
    }),
    currency_code: CurrencyCodeChargebackSchema,
  },
  { ref: 'AdjustmentPayoutTotalsChargebackFeeOriginal' },
)

export type AdjustmentPayoutTotalsChargebackFeeOriginal = Static<
  typeof AdjustmentPayoutTotalsChargebackFeeOriginalSchema
>

export const AdjustmentPayoutTotalsChargebackFeeSchema = Type.Object(
  {
    amount: Type.String({
      description: 'Chargeback fee converted into the payout currency.',
      examples: ['1680'],
    }),
    original: Type.Union([AdjustmentPayoutTotalsChargebackFeeOriginalSchema, Type.Null()], {
      description:
        'Chargeback fee before conversion to the payout currency. `null` when the chargeback fee is the same as the payout currency.',
    }),
  },
  { ref: 'AdjustmentPayoutTotalsChargebackFee' },
)

export type AdjustmentPayoutTotalsChargebackFee = Static<
  typeof AdjustmentPayoutTotalsChargebackFeeSchema
>

export const CurrencyCodePayoutSchema = Type.Union(
  [
    Type.Literal('AUD'),
    Type.Literal('CAD'),
    Type.Literal('CHF'),
    Type.Literal('CNY'),
    Type.Literal('CZK'),
    Type.Literal('DKK'),
    Type.Literal('EUR'),
    Type.Literal('GBP'),
    Type.Literal('HUF'),
    Type.Literal('PLN'),
    Type.Literal('SEK'),
    Type.Literal('USD'),
    Type.Literal('ZAR'),
  ],
  {
    ref: 'CurrencyCodePayout',
    description: 'Supported three-letter ISO 4217 currency code for payouts from Paddle.',
  },
)

export type CurrencyCodePayout = Static<typeof CurrencyCodePayoutSchema>

export const AdjustmentPayoutTotalsSchema = Type.Object(
  {
    subtotal: Type.String({
      description: 'Adjustment total before tax and fees.',
      examples: ['15000'],
    }),
    tax: Type.String({ description: 'Total tax on the adjustment subtotal.', examples: ['1500'] }),
    total: Type.String({ description: 'Adjustment total after tax.', examples: ['16500'] }),
    fee: Type.String({ description: 'Adjusted Paddle fee.', examples: ['300'] }),
    retained_fee: Type.String({
      description: 'Paddle fees retained for this adjustment.',
      examples: ['300'],
      readOnly: true,
    }),
    chargeback_fee: Type.Optional(AdjustmentPayoutTotalsChargebackFeeSchema),
    earnings: Type.String({
      description: 'Adjusted payout earnings. This is the adjustment total plus adjusted fees.',
      examples: ['15120'],
    }),
    currency_code: CurrencyCodePayoutSchema,
  },
  {
    ref: 'AdjustmentPayoutTotals',
    description: 'Breakdown of how this adjustment affects your payout balance.',
  },
)

export type AdjustmentPayoutTotals = Static<typeof AdjustmentPayoutTotalsSchema>

export const AdjustmentTaxRatesUsedItemTotalsSchema = Type.Object(
  {
    subtotal: Type.String({
      description: 'Total before tax. For tax adjustments, the value is 0.',
      examples: ['15000'],
      readOnly: true,
    }),
    tax: Type.String({
      description: 'Total tax on the subtotal.',
      examples: ['1500'],
      readOnly: true,
    }),
    total: Type.String({ description: 'Total after tax.', examples: ['16500'], readOnly: true }),
  },
  {
    ref: 'AdjustmentTaxRatesUsedItemTotals',
    description: 'Calculated totals for the tax applied to this adjustment.',
    readOnly: true,
  },
)

export type AdjustmentTaxRatesUsedItemTotals = Static<typeof AdjustmentTaxRatesUsedItemTotalsSchema>

export const AdjustmentTaxRatesUsedSchema = Type.Object(
  {
    tax_rate: Type.String({
      description: 'Rate used to calculate tax for this adjustment.',
      examples: ['0.2'],
      readOnly: true,
    }),
    totals: AdjustmentTaxRatesUsedItemTotalsSchema,
  },
  { ref: 'AdjustmentTaxRatesUsed', description: 'List of tax rates applied for this adjustment.' },
)

export type AdjustmentTaxRatesUsed = Static<typeof AdjustmentTaxRatesUsedSchema>

export const AdjustmentSchema = Type.Object(
  {
    id: AdjustmentIdSchema,
    action: AdjustmentActionSchema,
    type: Type.Optional(Type.Intersect([AdjustmentTypeSchema], { default: 'partial' })),
    transaction_id: TransactionIdSchema,
    subscription_id: Type.Union([SubscriptionIdSchema, Type.Null()], {
      description:
        'Paddle ID for the subscription related to this adjustment, prefixed with `sub_`.\nSet automatically by Paddle based on the `subscription_id` of the related transaction.',
      readOnly: true,
    }),
    customer_id: CustomerIdSchema,
    reason: Type.String({
      description:
        'Why this adjustment was created. Appears in the Paddle dashboard. Retained for record-keeping purposes.',
    }),
    credit_applied_to_balance: Type.Optional(
      Type.Union([Type.Boolean(), Type.Null()], {
        description:
          "Whether this adjustment was applied to the related customer's credit balance. Only returned for `credit` adjustments.",
        readOnly: true,
      }),
    ),
    currency_code: CurrencyCodeSchema,
    status: AdjustmentStatusSchema,
    items: Type.Array(
      Type.Object({
        id: AdjustmentItemIdSchema,
        item_id: TransactionItemIdSchema,
        type: AdjustmentItemTypeSchema,
        amount: Type.Union([Type.String(), Type.Null()], {
          description:
            'Amount adjusted for this transaction item. Required when item `type` is `partial`.',
        }),
        proration: Type.Union([TransactionItemProrationSchema, Type.Null()], {
          description: 'How proration was calculated for this adjustment item.',
          readOnly: true,
        }),
        totals: AdjustmentItemTotalsSchema,
      }),
      {
        minItems: 1,
        maxItems: 100,
        description:
          'List of items on this adjustment. Required if `type` is not populated or set to `partial`.',
      },
    ),
    totals: AdjustmentTotalsSchema,
    payout_totals: Type.Union([AdjustmentPayoutTotalsSchema, Type.Null()], {
      description: 'Breakdown of how this adjustment affects your payout balance.',
      readOnly: true,
    }),
    tax_rates_used: Type.Array(AdjustmentTaxRatesUsedSchema, { readOnly: true }),
    created_at: CreatedAtSchema,
    updated_at: UpdatedAtSchema,
  },
  { ref: 'Adjustment', description: 'Represents an adjustment entity.' },
)

export type Adjustment = Static<typeof AdjustmentSchema>

export const AdjustmentItemSchema = Type.Object(
  {
    item_id: TransactionItemIdSchema,
    type: AdjustmentItemTypeSchema,
    amount: Type.Union([Type.String(), Type.Null()], {
      description:
        'Amount adjusted for this transaction item. Required when item `type` is `partial`.',
    }),
    proration: Type.Union([TransactionItemProrationSchema, Type.Null()], {
      description: 'How proration was calculated for this adjustment item.',
      readOnly: true,
    }),
    totals: AdjustmentItemTotalsSchema,
  },
  { ref: 'AdjustmentItem' },
)

export type AdjustmentItem = Static<typeof AdjustmentItemSchema>

export const AdjustmentActionQuerySchema = Type.Union(
  [
    Type.Literal('credit'),
    Type.Literal('refund'),
    Type.Literal('chargeback'),
    Type.Literal('chargeback_reverse'),
    Type.Literal('chargeback_warning'),
    Type.Literal('chargeback_warning_reverse'),
    Type.Literal('credit_reverse'),
  ],
  {
    ref: 'AdjustmentActionQuery',
    description: 'How this adjustment impacts the related transaction.',
  },
)

export type AdjustmentActionQuery = Static<typeof AdjustmentActionQuerySchema>

export const AdjustmentStatusQuerySchema = Type.Union(
  [
    Type.Literal('pending_approval'),
    Type.Literal('approved'),
    Type.Literal('rejected'),
    Type.Literal('reversed'),
  ],
  {
    ref: 'AdjustmentStatusQuery',
    description:
      'Return entities that match the specified status. Use a comma-separated list to specify multiple status values.',
  },
)

export type AdjustmentStatusQuery = Static<typeof AdjustmentStatusQuerySchema>

export const AdjustmentTaxModeSchema = Type.Union(
  [Type.Literal('external'), Type.Literal('internal')],
  {
    ref: 'AdjustmentTaxMode',
    description:
      'Whether the amounts to be adjusted are inclusive or exclusive of tax. If `internal`, adjusted amounts are considered to be inclusive of tax. If `external`, Paddle calculates the tax and adds it to the amounts provided.\n\nOnly valid for adjustments where the `type` is `partial`.\n\nIf omitted, defaults to `internal`.',
    writeOnly: true,
  },
)

export type AdjustmentTaxMode = Static<typeof AdjustmentTaxModeSchema>

export const AdjustmentItemCreateSchema = Type.Object(
  {
    item_id: TransactionItemIdSchema,
    type: AdjustmentItemTypeSchema,
    amount: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          'Amount adjusted for this transaction item. Required when item `type` is `partial`.',
      }),
    ),
  },
  { ref: 'AdjustmentItemCreate' },
)

export type AdjustmentItemCreate = Static<typeof AdjustmentItemCreateSchema>

export const AdjustmentCreateSchema = Type.Object(
  {
    action: AdjustmentActionSchema,
    type: Type.Optional(Type.Intersect([AdjustmentTypeSchema], { default: 'partial' })),
    tax_mode: Type.Optional(
      Type.Intersect([AdjustmentTaxModeSchema], { default: 'internal', writeOnly: true }),
    ),
    transaction_id: TransactionIdSchema,
    reason: Type.String({
      pattern: '.*\\S.*',
      description:
        'Why this adjustment was created. Appears in the Paddle dashboard. Retained for recordkeeping purposes.',
    }),
    items: Type.Optional(
      Type.Union([Type.Array(AdjustmentItemCreateSchema), Type.Null()], {
        description:
          'List of transaction items to adjust. Required if `type` is not populated or set to `partial`.',
      }),
    ),
  },
  {
    ref: 'AdjustmentCreate',
    description: 'Represents an adjustment entity when creating adjustments.',
  },
)

export type AdjustmentCreate = Static<typeof AdjustmentCreateSchema>

export const DispositionSchema = Type.Union([Type.Literal('attachment'), Type.Literal('inline')], {
  ref: 'Disposition',
})

export type Disposition = Static<typeof DispositionSchema>

export const AdjustmentCreditNotePdfSchema = Type.Object(
  { url: Type.String({ description: 'URL of the requested resource.' }) },
  { ref: 'AdjustmentCreditNotePdf' },
)

export type AdjustmentCreditNotePdf = Static<typeof AdjustmentCreditNotePdfSchema>

export const ImageUrlSchema = Type.String({
  ref: 'ImageUrl',
  format: 'uri',
  minLength: 1,
  description: 'A URL to an image.',
})

export type ImageUrl = Static<typeof ImageUrlSchema>

export const BalanceCurrencyCodeSchema = Type.Union(
  [
    Type.Literal('AUD'),
    Type.Literal('CAD'),
    Type.Literal('EUR'),
    Type.Literal('GBP'),
    Type.Literal('USD'),
  ],
  {
    ref: 'BalanceCurrencyCode',
    description: 'Supported three-letter ISO 4217 currency code for balance currencies.',
  },
)

export type BalanceCurrencyCode = Static<typeof BalanceCurrencyCodeSchema>

export const BalanceCurrencySchema = Type.Object(
  {
    primary: BalanceCurrencyCodeSchema,
    preferred: BalanceCurrencyCodeSchema,
    enabled: Type.Array(BalanceCurrencyCodeSchema, {
      description: 'Currencies that are enabled to hold a balance for this account. Set by Paddle.',
      readOnly: true,
    }),
  },
  {
    ref: 'BalanceCurrency',
    description: 'Represents the balance currency settings for your account.',
  },
)

export type BalanceCurrency = Static<typeof BalanceCurrencySchema>

export const BalanceCurrencyUpdateSchema = Type.Object(
  { preferred: Type.Optional(BalanceCurrencyCodeSchema) },
  {
    ref: 'BalanceCurrencyUpdate',
    additionalProperties: false,
    description: 'Represents the balance currency settings for your account when updating them.',
  },
)

export type BalanceCurrencyUpdate = Static<typeof BalanceCurrencyUpdateSchema>

export const CheckoutDomainHostSchema = Type.String({
  ref: 'CheckoutDomainHost',
  description: 'Checkout domain name.',
  examples: ['example.com'],
})

export type CheckoutDomainHost = Static<typeof CheckoutDomainHostSchema>

export const BusinessIdSchema = Type.String({
  ref: 'BusinessId',
  pattern: '^biz_[a-z\\d]{26}$',
  description: 'Unique Paddle ID for this business entity, prefixed with `biz_`.',
  examples: ['biz_01grrebrzaee2qj2fqqhmcyzaj'],
})

export type BusinessId = Static<typeof BusinessIdSchema>

export const ContactsCreateSchema = Type.Object(
  { name: Type.Optional(NameSchema), email: EmailSchema },
  { ref: 'ContactsCreate' },
)

export type ContactsCreate = Static<typeof ContactsCreateSchema>

export const BusinessCreateSchema = Type.Object(
  {
    id: Type.Optional(BusinessIdSchema),
    name: NameSchema,
    company_number: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'Company number for this business.',
        examples: ['123456789'],
      }),
    ),
    tax_identifier: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'Tax or VAT Number for this business.',
        examples: ['AB0123456789'],
      }),
    ),
    contacts: Type.Optional(
      Type.Union([Type.Array(ContactsCreateSchema), Type.Null()], {
        description:
          'List of contacts related to this business, typically used for sending invoices.',
      }),
    ),
    custom_data: Type.Optional(
      Type.Union([CustomDataSchema, Type.Null()], {
        description: 'Your own structured key-value data.',
      }),
    ),
    import_meta: Type.Optional(
      Type.Union([ImportMetaSchema, Type.Null()], {
        description: 'Import information for this entity. `null` if this entity is not imported.',
      }),
    ),
  },
  {
    ref: 'BusinessCreate',
    additionalProperties: false,
    description: 'Represents a business entity when creating businesses.',
  },
)

export type BusinessCreate = Static<typeof BusinessCreateSchema>

export const BusinessContactsItemSchema = Type.Object(
  { name: NameSchema, email: EmailSchema },
  { ref: 'BusinessContactsItem' },
)

export type BusinessContactsItem = Static<typeof BusinessContactsItemSchema>

export const BusinessSchema = Type.Object(
  {
    id: BusinessIdSchema,
    customer_id: CustomerIdSchema,
    name: NameSchema,
    company_number: Type.Union([Type.String(), Type.Null()], {
      description: 'Company number for this business.',
      examples: ['123456789'],
    }),
    tax_identifier: Type.Union([Type.String(), Type.Null()], {
      description: 'Tax or VAT Number for this business.',
      examples: ['AB0123456789'],
    }),
    status: Type.Optional(Type.Intersect([StatusSchema], { default: 'active' })),
    contacts: Type.Array(BusinessContactsItemSchema, {
      maxItems: 100,
      uniqueItems: true,
      description:
        'List of contacts related to this business, typically used for sending invoices.',
    }),
    created_at: CreatedAtSchema,
    updated_at: UpdatedAtSchema,
    custom_data: Type.Union([CustomDataSchema, Type.Null()], {
      description: 'Your own structured key-value data.',
    }),
    import_meta: Type.Union([ImportMetaSchema, Type.Null()], {
      description: 'Import information for this entity. `null` if this entity is not imported.',
    }),
  },
  { ref: 'Business', description: 'Represents a business entity.' },
)

export type Business = Static<typeof BusinessSchema>

export const BusinessUpdateSchema = Type.Object(
  {
    name: Type.Optional(NameSchema),
    company_number: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'Company number for this business.',
        examples: ['123456789'],
      }),
    ),
    tax_identifier: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'Tax or VAT Number for this business.',
        examples: ['AB0123456789'],
      }),
    ),
    status: Type.Optional(StatusSchema),
    contacts: Type.Optional(
      Type.Union([Type.Array(ContactsCreateSchema), Type.Null()], {
        description:
          'List of contacts related to this business, typically used for sending invoices.',
      }),
    ),
    custom_data: Type.Optional(
      Type.Union([CustomDataSchema, Type.Null()], {
        description: 'Your own structured key-value data.',
      }),
    ),
  },
  {
    ref: 'BusinessUpdate',
    additionalProperties: false,
    description: 'Represents a business entity when updating businesses.',
  },
)

export type BusinessUpdate = Static<typeof BusinessUpdateSchema>

export const PriceNameSchema = Type.String({
  ref: 'PriceName',
  minLength: 1,
  maxLength: 150,
  description:
    'Name of this price, shown to customers at checkout and on invoices. Typically describes how often the related product bills.',
})

export type PriceName = Static<typeof PriceNameSchema>

export const EventIdSchema = Type.String({
  ref: 'EventId',
  pattern: '^evt_[a-z\\d]{26}$',
  description: 'Unique Paddle ID for this event, prefixed with `evt_`.',
  examples: ['evt_01gks14ge726w50ch2tmaw2a1x'],
  readOnly: true,
})

export type EventId = Static<typeof EventIdSchema>

export const PaymentMethodIdSchema = Type.String({
  ref: 'PaymentMethodId',
  pattern: '^paymtd_[a-z\\d]{26}$',
  description: 'Unique Paddle ID for this payment method entity, prefixed with `paymtd_`.',
  examples: ['paymtd_01hkm9xwqpbbpr1ksmvg3sx3v1'],
})

export type PaymentMethodId = Static<typeof PaymentMethodIdSchema>

export const ClientTokenIdSchema = Type.String({
  ref: 'ClientTokenId',
  pattern: '^ctkn_[a-z\\d]{26}$',
  description: 'Unique Paddle ID for this client-side token entity, prefixed with `ctkn_`.',
  examples: ['ctkn_01ghbkd0frb9k95cnhwd1bxpvk'],
})

export type ClientTokenId = Static<typeof ClientTokenIdSchema>

export const ClientTokenTokenSchema = Type.String({
  ref: 'ClientTokenToken',
  description:
    'A client-side token, prefixed with `test` or `live` depending on the environment of your account.  Pass as the `token` parameter when initializing Paddle.js to authenticate.',
})

export type ClientTokenToken = Static<typeof ClientTokenTokenSchema>

export const ClientTokenNameSchema = Type.String({
  ref: 'ClientTokenName',
  minLength: 1,
  maxLength: 150,
  description: 'Short name of this client-side token. Typically unique and human-identifiable.',
})

export type ClientTokenName = Static<typeof ClientTokenNameSchema>

export const ClientTokenDescriptionSchema = Type.String({
  ref: 'ClientTokenDescription',
  minLength: 1,
  maxLength: 500,
  description:
    "Short description of this client-side token. Typically gives details about what the token is used for and where it's used.",
})

export type ClientTokenDescription = Static<typeof ClientTokenDescriptionSchema>

export const ClientTokenStatusSchema = Type.Union(
  [Type.Literal('active'), Type.Literal('revoked')],
  { ref: 'ClientTokenStatus', description: 'Status of this client-side token.' },
)

export type ClientTokenStatus = Static<typeof ClientTokenStatusSchema>

export const TaxCategorySchema = Type.Union(
  [
    Type.Literal('digital-goods'),
    Type.Literal('ebooks'),
    Type.Literal('implementation-services'),
    Type.Literal('professional-services'),
    Type.Literal('saas'),
    Type.Literal('software-programming-services'),
    Type.Literal('standard'),
    Type.Literal('training-services'),
    Type.Literal('website-hosting'),
  ],
  {
    ref: 'TaxCategory',
    description:
      'Tax category for this product. Used for charging the correct rate of tax. Selected tax category must be enabled on your Paddle account.',
  },
)

export type TaxCategory = Static<typeof TaxCategorySchema>

export const DiscountIdSchema = Type.String({
  ref: 'DiscountId',
  pattern: '^dsc_[a-z\\d]{26}$',
  description: 'Unique Paddle ID for this discount, prefixed with `dsc_`.',
  examples: ['dsc_01gv5kpg05xp104ek2fmgjwttf'],
})

export type DiscountId = Static<typeof DiscountIdSchema>

export const DiscountStatusSchema = Type.Union([Type.Literal('active'), Type.Literal('archived')], {
  ref: 'DiscountStatus',
  description: 'Whether this entity can be used in Paddle.',
})

export type DiscountStatus = Static<typeof DiscountStatusSchema>

export const DiscountCodeSchema = Type.String({
  ref: 'DiscountCode',
  pattern: '^[a-zA-Z0-9]{1,32}$',
  minLength: 1,
  maxLength: 32,
  description:
    'Unique code that customers can use to apply this discount at checkout. Use letters and numbers only, up to 32 characters. Not case-sensitive.',
})

export type DiscountCode = Static<typeof DiscountCodeSchema>

export const DiscountTypeSchema = Type.Union(
  [Type.Literal('flat'), Type.Literal('flat_per_seat'), Type.Literal('percentage')],
  {
    ref: 'DiscountType',
    description:
      'Type of discount. Determines how this discount impacts the checkout or transaction total.',
  },
)

export type DiscountType = Static<typeof DiscountTypeSchema>

export const DiscountRestrictToSchema = Type.String({
  ref: 'DiscountRestrictTo',
  pattern: '^(pri|pro)_[a-z\\d]{26}$',
})

export type DiscountRestrictTo = Static<typeof DiscountRestrictToSchema>

export const DiscountModeSchema = Type.Union([Type.Literal('standard'), Type.Literal('custom')], {
  ref: 'DiscountMode',
  description:
    'Discount mode. Standard discounts are considered part of your catalog and are shown in the Paddle dashboard.',
})

export type DiscountMode = Static<typeof DiscountModeSchema>

export const DiscountGroupIdSchema = Type.String({
  ref: 'DiscountGroupId',
  pattern: '^dsg_[a-z\\d]{26}$',
  description: 'Unique Paddle ID for this discount group, prefixed with `dsg_`.',
  examples: ['dsg_01js2gqehzccfkywgx1jk2mtsp'],
})

export type DiscountGroupId = Static<typeof DiscountGroupIdSchema>

export const PublicTransactionOriginSchema = Type.Union(
  [
    Type.Literal('api'),
    Type.Literal('subscription_charge'),
    Type.Literal('subscription_payment_method_change'),
    Type.Literal('subscription_recurring'),
    Type.Literal('subscription_update'),
    Type.Literal('web'),
  ],
  { ref: 'PublicTransactionOrigin' },
)

export type PublicTransactionOrigin = Static<typeof PublicTransactionOriginSchema>

export const TransactionOriginSchema = PublicTransactionOriginSchema

export type TransactionOrigin = Static<typeof TransactionOriginSchema>

export const CollectionModeSchema = Type.Union(
  [Type.Literal('automatic'), Type.Literal('manual')],
  {
    ref: 'CollectionMode',
    description: 'How payment is collected. `automatic` for checkout, `manual` for invoices.',
  },
)

export type CollectionMode = Static<typeof CollectionModeSchema>

export const DurationIntervalSchema = Type.Union(
  [Type.Literal('day'), Type.Literal('week'), Type.Literal('month'), Type.Literal('year')],
  { ref: 'DurationInterval' },
)

export type DurationInterval = Static<typeof DurationIntervalSchema>

export const DurationSchema = Type.Object(
  {
    interval: DurationIntervalSchema,
    frequency: Type.Integer({ minimum: 1, description: 'Amount of time.' }),
  },
  { ref: 'Duration' },
)

export type Duration = Static<typeof DurationSchema>

export const BillingDetailsSchema = Type.Object(
  {
    enable_checkout: Type.Optional(
      Type.Boolean({
        description:
          'Whether the related transaction may be paid using Paddle Checkout. If omitted when creating a transaction, defaults to `false`.',
        default: false,
      }),
    ),
    purchase_order_number: Type.String({
      maxLength: 100,
      description: 'Customer purchase order number. Appears on invoice documents.',
    }),
    additional_information: Type.Union([Type.String(), Type.Null()], {
      description:
        'Notes or other information to include on this invoice. Appears on invoice documents.',
    }),
    payment_terms: DurationSchema,
  },
  {
    ref: 'BillingDetails',
    description: 'Details for invoicing. Required if `collection_mode` is `manual`.',
  },
)

export type BillingDetails = Static<typeof BillingDetailsSchema>

export const PriceIdSchema = Type.String({
  ref: 'PriceId',
  pattern: '^pri_[a-z\\d]{26}$',
  description: 'Unique Paddle ID for this price, prefixed with `pri_`.',
  examples: ['pri_01gsz8z1q1n00f12qt82y31smh'],
})

export type PriceId = Static<typeof PriceIdSchema>

export const ProductIdSchema = Type.String({
  ref: 'ProductId',
  pattern: '^pro_[a-z\\d]{26}$',
  description: 'Unique Paddle ID for this product, prefixed with `pro_`.',
  examples: ['pro_01gsz97mq9pa4fkyy0wqenepkz'],
})

export type ProductId = Static<typeof ProductIdSchema>

export const CatalogTypeSchema = Type.Union([Type.Literal('custom'), Type.Literal('standard')], {
  ref: 'CatalogType',
  description:
    'Type of item. Standard items are considered part of your catalog and are shown in the Paddle dashboard.',
})

export type CatalogType = Static<typeof CatalogTypeSchema>

export const PriceRequiresPaymentMethodSchema = Type.Boolean({
  ref: 'PriceRequiresPaymentMethod',
  description:
    'Whether this price requires a payment method (`true`) or not (`false`) when trialing. If `false`, customers can sign up for subscription without entering their payment details, often referred to as a "cardless trial."',
})

export type PriceRequiresPaymentMethod = Static<typeof PriceRequiresPaymentMethodSchema>

export const MoneyOptionalCurrencySchema = Type.Object(
  {
    amount: Type.String({
      description:
        'Amount in the lowest denomination for the currency, e.g. 10 USD = 1000 (cents). Although represented as a string, this value must be a valid integer.',
    }),
    currency_code: Type.Optional(CurrencyCodeSchema),
  },
  {
    ref: 'MoneyOptionalCurrency',
    description:
      'A representation of monetary value unformatted in the lowest denomination with optional currency code.',
  },
)

export type MoneyOptionalCurrency = Static<typeof MoneyOptionalCurrencySchema>

export const PriceTrialUnitPriceOverrideSchema = Type.Object(
  {
    country_codes: Type.Array(CountryCodeSchema, {
      minItems: 1,
      uniqueItems: true,
      description:
        'Supported two-letter ISO 3166-1 alpha-2 country code. Customers located in the listed countries are charged the override price.',
    }),
    unit_price: MoneyOptionalCurrencySchema,
  },
  {
    ref: 'PriceTrialUnitPriceOverride',
    additionalProperties: false,
    description:
      'Override price for the trial period. Customers located in the listed countries are charged the override price during the trial.',
  },
)

export type PriceTrialUnitPriceOverride = Static<typeof PriceTrialUnitPriceOverrideSchema>

export const PriceTrialDurationSchema = Type.Object(
  {
    interval: DurationIntervalSchema,
    frequency: Type.Integer({ minimum: 1, description: 'Amount of time.' }),
    requires_payment_method: Type.Optional(
      Type.Intersect([PriceRequiresPaymentMethodSchema], { default: true }),
    ),
    unit_price: Type.Optional(
      Type.Union([MoneyOptionalCurrencySchema, Type.Null()], {
        description:
          'Trial price. Customers are billed this amount for the duration of the trial period. Applies to all customers except those in countries with `unit_price_overrides`. If `null`, customers are not charged during the trial.',
      }),
    ),
    unit_price_overrides: Type.Optional(
      Type.Array(PriceTrialUnitPriceOverrideSchema, {
        maxItems: 250,
        description:
          'List of unit price overrides for trial pricing. Use to override base trial price with a custom trial price and currency for a country or group of countries.',
      }),
    ),
  },
  { ref: 'PriceTrialDuration' },
)

export type PriceTrialDuration = Static<typeof PriceTrialDurationSchema>

export const TaxModeSchema = Type.Union(
  [
    Type.Literal('account_setting'),
    Type.Literal('external'),
    Type.Literal('internal'),
    Type.Literal('location'),
  ],
  { ref: 'TaxMode', description: 'How tax is calculated for this price.' },
)

export type TaxMode = Static<typeof TaxModeSchema>

export const MoneySchema = Type.Object(
  {
    amount: Type.String({
      description:
        'Amount in the lowest denomination for the currency, e.g. 10 USD = 1000 (cents). Although represented as a string, this value must be a valid integer.',
    }),
    currency_code: CurrencyCodeSchema,
  },
  {
    ref: 'Money',
    description:
      'A base representation of monetary value unformatted in the lowest denomination with currency code.',
  },
)

export type Money = Static<typeof MoneySchema>

export const UnitPriceOverrideSchema = Type.Object(
  {
    country_codes: Type.Array(CountryCodeSchema, {
      minItems: 1,
      uniqueItems: true,
      description:
        'Supported two-letter ISO 3166-1 alpha-2 country code. Customers located in the listed countries are charged the override price.',
    }),
    unit_price: MoneySchema,
  },
  { ref: 'UnitPriceOverride', additionalProperties: false },
)

export type UnitPriceOverride = Static<typeof UnitPriceOverrideSchema>

export const PriceQuantitySchema = Type.Object(
  {
    minimum: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 999999999,
        description:
          'Minimum quantity of the product related to this price that can be bought. Required if `maximum` set.',
        examples: [1],
        default: 1,
      }),
    ),
    maximum: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 999999999,
        description:
          'Maximum quantity of the product related to this price that can be bought. Required if `minimum` set. Must be greater than or equal to the `minimum` value.',
        examples: [100],
        default: 100,
      }),
    ),
  },
  { ref: 'PriceQuantity', examples: [{ minimum: 1, maximum: 100 }] },
)

export type PriceQuantity = Static<typeof PriceQuantitySchema>

export const TotalsSchema = Type.Object(
  {
    subtotal: Type.String({
      description:
        'Subtotal before discount, tax, and deductions. If an item, unit price multiplied by quantity.',
      examples: ['15000'],
      readOnly: true,
    }),
    discount: Type.String({
      description:
        'Total discount as a result of any discounts applied.\n\nExcept for percentage discounts, Paddle applies tax to discounts based on the line item `price.tax_mode`. If `price.tax_mode` for a line item is `internal`, Paddle removes tax from the discount applied.',
      examples: ['0'],
      readOnly: true,
    }),
    tax: Type.String({
      description: 'Total tax on the subtotal.',
      examples: ['1500'],
      readOnly: true,
    }),
    total: Type.String({
      description: 'Total after discount and tax.',
      examples: ['16500'],
      readOnly: true,
    }),
  },
  {
    ref: 'Totals',
    description:
      'Breakdown of a charge in the lowest denomination of a currency (e.g. cents for USD).',
    readOnly: true,
  },
)

export type Totals = Static<typeof TotalsSchema>

export const TransactionDetailsTaxRatesUsedItemSchema = Type.Object(
  {
    tax_rate: Type.String({
      description: 'Rate used to calculate tax for this transaction.',
      examples: ['0.2'],
      readOnly: true,
    }),
    totals: TotalsSchema,
  },
  { ref: 'TransactionDetailsTaxRatesUsedItem' },
)

export type TransactionDetailsTaxRatesUsedItem = Static<
  typeof TransactionDetailsTaxRatesUsedItemSchema
>

export const TransactionTotalsSchema = Type.Object(
  {
    subtotal: Type.String({
      description:
        'Subtotal before discount, tax, and deductions. If an item, unit price multiplied by quantity.',
      examples: ['15000'],
      readOnly: true,
    }),
    discount: Type.String({
      description:
        'Total discount as a result of any discounts applied.\n\nExcept for percentage discounts, Paddle applies tax to discounts based on the line item `price.tax_mode`. If `price.tax_mode` for a line item is `internal`, Paddle removes tax from the discount applied.',
      examples: ['0'],
      readOnly: true,
    }),
    tax: Type.String({
      description: 'Total tax on the subtotal.',
      examples: ['1500'],
      readOnly: true,
    }),
    total: Type.String({
      description: 'Total after discount and tax.',
      examples: ['16500'],
      readOnly: true,
    }),
    credit: Type.String({
      description:
        "Total credit applied to this transaction. This includes credits applied using a customer's credit balance and adjustments to a `billed` transaction.",
      examples: ['0'],
    }),
    credit_to_balance: Type.String({
      description:
        'Additional credit generated from negative `details.line_items`. This credit is added to the customer balance.',
      examples: ['0'],
    }),
    balance: Type.String({
      description: 'Total due on a transaction after credits and any payments.',
      examples: ['16500'],
    }),
    grand_total: Type.String({
      description: 'Total due on a transaction after credits but before any payments.',
      examples: ['16500'],
    }),
    grand_total_tax: Type.String({
      description:
        'Net tax amount included in `grand_total`. Equals the full `tax` amount unless credits are applied, in which case this value is proportionally reduced.',
      examples: ['83'],
      readOnly: true,
    }),
    fee: Type.Union([Type.String(), Type.Null()], {
      description:
        'Total fee taken by Paddle for this transaction. `null` until the transaction is `completed` and the fee is processed.',
      examples: ['825'],
    }),
    earnings: Type.Union([Type.String(), Type.Null()], {
      description:
        'Total earnings for this transaction. This is the total minus the Paddle fee. `null` until the transaction is `completed` and the fee is processed.',
      examples: ['15675'],
    }),
    currency_code: CurrencyCodeSchema,
  },
  {
    ref: 'TransactionTotals',
    description:
      'Breakdown of the total for a transaction. These numbers can be negative when dealing with subscription updates that result in credit.',
  },
)

export type TransactionTotals = Static<typeof TransactionTotalsSchema>

export const TransactionTotalsAdjustedSchema = Type.Object(
  {
    subtotal: Type.String({
      description:
        'Subtotal before discount, tax, and deductions. If an item, unit price multiplied by quantity.',
      examples: ['15000'],
    }),
    tax: Type.String({ description: 'Total tax on the subtotal.', examples: ['1500'] }),
    total: Type.String({ description: 'Total after tax.', examples: ['16500'] }),
    grand_total: Type.String({
      description: 'Total due after credits but before any payments.',
      examples: ['16500'],
    }),
    grand_total_tax: Type.String({
      description:
        'Net tax amount included in `grand_total`. Equals the full `tax` amount unless credits are applied, in which case this value is proportionally reduced.',
      examples: ['83'],
      readOnly: true,
    }),
    fee: Type.Union([Type.String(), Type.Null()], {
      description:
        'Total fee taken by Paddle for this transaction. `null` until the transaction is `completed` and the fee is processed.',
      examples: ['825'],
    }),
    retained_fee: Type.String({
      description: 'Total Paddle fees retained for this adjustment.',
      examples: ['300'],
      readOnly: true,
    }),
    earnings: Type.Union([Type.String(), Type.Null()], {
      description:
        'Total earnings for this transaction. This is the total minus the fee.\n`null` until the transaction is `completed` and the fee is processed.',
      examples: ['15675'],
    }),
    currency_code: CurrencyCodeSchema,
  },
  {
    ref: 'TransactionTotalsAdjusted',
    description: 'Breakdown of the totals for a transaction after adjustments.',
    readOnly: true,
  },
)

export type TransactionTotalsAdjusted = Static<typeof TransactionTotalsAdjustedSchema>

export const CurrencyExchangeRateSchema = Type.String({
  ref: 'CurrencyExchangeRate',
  description:
    'Currency exchange rate, including margin if applicable. `1.0` if the transaction currency matches your payout currency.',
  examples: ['1.0513135'],
})

export type CurrencyExchangeRate = Static<typeof CurrencyExchangeRateSchema>

export const TransactionPayoutTotalsSchema = Type.Object(
  {
    subtotal: Type.String({ description: 'Total before tax and fees.', examples: ['15000'] }),
    discount: Type.String({
      description:
        'Total discount as a result of any discounts applied.\nExcept for percentage discounts, Paddle applies tax to discounts based on the line item `price.tax_mode`. If `price.tax_mode` for a line item is `internal`, Paddle removes tax from the discount applied.',
      examples: ['0'],
    }),
    tax: Type.String({ description: 'Total tax on the subtotal.', examples: ['1500'] }),
    total: Type.String({ description: 'Total after tax.', examples: ['16500'] }),
    credit: Type.String({
      description:
        "Total credit applied to this transaction. This includes credits applied using a customer's credit balance and adjustments to a `billed` transaction.",
      examples: ['0'],
    }),
    credit_to_balance: Type.String({
      description:
        'Additional credit generated from negative `details.line_items`. This credit is added to the customer balance.',
      examples: ['0'],
    }),
    balance: Type.String({
      description: 'Total due on a transaction after credits and any payments.',
      examples: ['16500'],
    }),
    grand_total: Type.String({
      description: 'Total due on a transaction after credits but before any payments.',
      examples: ['16500'],
    }),
    grand_total_tax: Type.String({
      description:
        'Net tax amount included in `grand_total`. Equals the full `tax` amount unless credits are applied, in which case this value is proportionally reduced.',
      examples: ['83'],
      readOnly: true,
    }),
    fee: Type.String({
      description: 'Total fee taken by Paddle for this payout.',
      examples: ['825'],
    }),
    earnings: Type.String({
      description: 'Total earnings for this payout. This is the subtotal minus the Paddle fee.',
      examples: ['15675'],
    }),
    currency_code: CurrencyCodePayoutSchema,
    exchange_rate: Type.Optional(Type.Intersect([CurrencyExchangeRateSchema], { default: '1' })),
    fee_rate: Type.String({
      description: 'Paddle fee rate that was applied to this transaction.',
      examples: ['0.05'],
    }),
  },
  {
    ref: 'TransactionPayoutTotals',
    description:
      'Breakdown of the payout total for a transaction. `null` until the transaction is `completed`. Returned in your payout currency.',
    readOnly: true,
  },
)

export type TransactionPayoutTotals = Static<typeof TransactionPayoutTotalsSchema>

export const TransactionPayoutTotalsAdjustedChargebackFeeOriginalSchema = Type.Object(
  {
    amount: Type.String({
      description: 'Fee amount for this chargeback in the original currency.',
      examples: ['1500'],
    }),
    currency_code: CurrencyCodeChargebackSchema,
  },
  {
    ref: 'TransactionPayoutTotalsAdjustedChargebackFeeOriginal',
    description:
      'Chargeback fee before conversion to the payout currency. `null` when the chargeback fee is the same as the payout currency.',
  },
)

export type TransactionPayoutTotalsAdjustedChargebackFeeOriginal = Static<
  typeof TransactionPayoutTotalsAdjustedChargebackFeeOriginalSchema
>

export const TransactionPayoutTotalsAdjustedChargebackFeeSchema = Type.Object(
  {
    amount: Type.String({
      description: 'Chargeback fee converted into the payout currency.',
      examples: ['1680'],
    }),
    original: Type.Union(
      [TransactionPayoutTotalsAdjustedChargebackFeeOriginalSchema, Type.Null()],
      {
        description:
          'Chargeback fee before conversion to the payout currency. `null` when the chargeback fee is the same as the payout currency.',
      },
    ),
  },
  {
    ref: 'TransactionPayoutTotalsAdjustedChargebackFee',
    description: 'Details of any chargeback fees incurred for this transaction.',
  },
)

export type TransactionPayoutTotalsAdjustedChargebackFee = Static<
  typeof TransactionPayoutTotalsAdjustedChargebackFeeSchema
>

export const TransactionPayoutTotalsAdjustedSchema = Type.Object(
  {
    subtotal: Type.String({ description: 'Total before tax and fees.', examples: ['15000'] }),
    tax: Type.String({ description: 'Total tax on the subtotal.', examples: ['1500'] }),
    total: Type.String({ description: 'Total after tax.', examples: ['16500'] }),
    fee: Type.String({
      description: 'Total fee taken by Paddle for this payout.',
      examples: ['825'],
    }),
    retained_fee: Type.String({
      description: 'Paddle fees retained for this adjustment.',
      examples: ['300'],
      readOnly: true,
    }),
    chargeback_fee: TransactionPayoutTotalsAdjustedChargebackFeeSchema,
    earnings: Type.String({
      description: 'Total earnings for this payout. This is the subtotal minus the fee.',
      examples: ['15675'],
    }),
    currency_code: CurrencyCodePayoutSchema,
    exchange_rate: CurrencyExchangeRateSchema,
  },
  {
    ref: 'TransactionPayoutTotalsAdjusted',
    description:
      'Breakdown of the payout total for a transaction after adjustments. `null` until the transaction is `completed`.',
    readOnly: true,
  },
)

export type TransactionPayoutTotalsAdjusted = Static<typeof TransactionPayoutTotalsAdjustedSchema>

export const ProductNameSchema = Type.String({
  ref: 'ProductName',
  minLength: 1,
  maxLength: 200,
  description: 'Name of this product.',
})

export type ProductName = Static<typeof ProductNameSchema>

export const EmptyStringSchema = Type.String({ ref: 'EmptyString', minLength: 0, maxLength: 0 })

export type EmptyString = Static<typeof EmptyStringSchema>

export const ProductSchema = Type.Object(
  {
    id: ProductIdSchema,
    name: ProductNameSchema,
    description: Type.Union([Type.String(), Type.Null()], {
      description: 'Short description for this product.',
    }),
    type: Type.Optional(Type.Intersect([CatalogTypeSchema], { default: 'standard' })),
    tax_category: TaxCategorySchema,
    image_url: Type.Union([ImageUrlSchema, Type.Null(), EmptyStringSchema], {
      description:
        'Image for this product. Included in the checkout and on some customer documents.',
    }),
    custom_data: Type.Union([CustomDataSchema, Type.Null()], {
      description: 'Your own structured key-value data.',
    }),
    status: Type.Optional(Type.Intersect([StatusSchema], { default: 'active' })),
    import_meta: Type.Union([ImportMetaSchema, Type.Null()], {
      description: 'Import information for this entity. `null` if this entity is not imported.',
    }),
    created_at: CreatedAtSchema,
    updated_at: UpdatedAtSchema,
  },
  { ref: 'Product', description: 'Represents a product entity.' },
)

export type Product = Static<typeof ProductSchema>

export const PaymentAttemptStatusSchema = Type.Union(
  [
    Type.Literal('authorized'),
    Type.Literal('authorized_flagged'),
    Type.Literal('canceled'),
    Type.Literal('captured'),
    Type.Literal('error'),
    Type.Literal('action_required'),
    Type.Literal('pending_no_action_required'),
    Type.Literal('created'),
    Type.Literal('unknown'),
    Type.Literal('dropped'),
  ],
  { ref: 'PaymentAttemptStatus', description: 'Status of this payment attempt.', readOnly: true },
)

export type PaymentAttemptStatus = Static<typeof PaymentAttemptStatusSchema>

export const ErrorCodeSchema = Type.Union(
  [
    Type.Literal('already_canceled'),
    Type.Literal('already_refunded'),
    Type.Literal('authentication_failed'),
    Type.Literal('blocked_by_policy'),
    Type.Literal('blocked_card'),
    Type.Literal('canceled'),
    Type.Literal('declined'),
    Type.Literal('declined_not_retryable'),
    Type.Literal('expired_card'),
    Type.Literal('fraud'),
    Type.Literal('invalid_amount'),
    Type.Literal('invalid_payment_details'),
    Type.Literal('issuer_unavailable'),
    Type.Literal('not_enough_balance'),
    Type.Literal('preferred_network_not_supported'),
    Type.Literal('prepaid_card_not_supported'),
    Type.Literal('psp_error'),
    Type.Literal('redacted_payment_method'),
    Type.Literal('system_error'),
    Type.Literal('transaction_not_permitted'),
    Type.Literal('unknown'),
  ],
  {
    ref: 'ErrorCode',
    description:
      'Reason why a payment attempt failed. Returns `null` if payment captured successfully.',
  },
)

export type ErrorCode = Static<typeof ErrorCodeSchema>

export const TransactionPaymentMethodTypeSchema = Type.Union(
  [
    Type.Literal('alipay'),
    Type.Literal('apple_pay'),
    Type.Literal('bancontact'),
    Type.Literal('blik'),
    Type.Literal('card'),
    Type.Literal('google_pay'),
    Type.Literal('ideal'),
    Type.Literal('kakao_pay'),
    Type.Literal('korea_local'),
    Type.Literal('south_korea_local_card'),
    Type.Literal('mb_way'),
    Type.Literal('naver_pay'),
    Type.Literal('offline'),
    Type.Literal('payco'),
    Type.Literal('paypal'),
    Type.Literal('pix'),
    Type.Literal('samsung_pay'),
    Type.Literal('unknown'),
    Type.Literal('upi'),
    Type.Literal('wechat_pay'),
    Type.Literal('wire_transfer'),
  ],
  {
    ref: 'TransactionPaymentMethodType',
    description: 'Type of payment method used for this payment attempt.',
  },
)

export type TransactionPaymentMethodType = Static<typeof TransactionPaymentMethodTypeSchema>

export const KoreaLocalUnderlyingPaymentMethodTypeSchema = Type.Union(
  [
    Type.Literal('bc'),
    Type.Literal('citi'),
    Type.Literal('hana'),
    Type.Literal('hyundai'),
    Type.Literal('jeju'),
    Type.Literal('jeonbuk'),
    Type.Literal('kakaobank'),
    Type.Literal('kakaopay'),
    Type.Literal('kbank'),
    Type.Literal('kdbbank'),
    Type.Literal('kookmin'),
    Type.Literal('kwangju'),
    Type.Literal('lotte'),
    Type.Literal('mg'),
    Type.Literal('naverpaycard'),
    Type.Literal('naverpaypoint'),
    Type.Literal('nh'),
    Type.Literal('payco'),
    Type.Literal('post'),
    Type.Literal('samsung'),
    Type.Literal('samsungpay'),
    Type.Literal('savingsbank'),
    Type.Literal('shinhan'),
    Type.Literal('shinhyup'),
    Type.Literal('suhyup'),
    Type.Literal('tossbank'),
    Type.Literal('unknown'),
    Type.Literal('woori'),
  ],
  {
    ref: 'KoreaLocalUnderlyingPaymentMethodType',
    description:
      'Type of Korean payment method used to pay. Deprecated - use top-level type objects instead.',
    deprecated: true,
    readOnly: true,
  },
)

export type KoreaLocalUnderlyingPaymentMethodType = Static<
  typeof KoreaLocalUnderlyingPaymentMethodTypeSchema
>

export const KoreaLocalUnderlyingDetailsSchema = Type.Object(
  { type: KoreaLocalUnderlyingPaymentMethodTypeSchema },
  {
    ref: 'KoreaLocalUnderlyingDetails',
    description:
      'Information about the Korean payment method used to pay. `null` unless the type is `korea_local`. Deprecated - use top-level type objects instead.',
    deprecated: true,
  },
)

export type KoreaLocalUnderlyingDetails = Static<typeof KoreaLocalUnderlyingDetailsSchema>

export const UnderlyingDetailsSchema = Type.Object(
  { korea_local: Type.Union([KoreaLocalUnderlyingDetailsSchema, Type.Null()], { readOnly: true }) },
  {
    ref: 'UnderlyingDetails',
    description:
      'Information about the underlying payment method used to pay. Populated for payment methods that offer multiple payment options, like `korea_local`. Deprecated - use top-level type objects instead.',
    deprecated: true,
  },
)

export type UnderlyingDetails = Static<typeof UnderlyingDetailsSchema>

export const SouthKoreaLocalCardTypeSchema = Type.Union(
  [
    Type.Literal('bc'),
    Type.Literal('citi'),
    Type.Literal('hana'),
    Type.Literal('hyundai'),
    Type.Literal('jeju'),
    Type.Literal('jeonbuk'),
    Type.Literal('kakaobank'),
    Type.Literal('kbank'),
    Type.Literal('kdbbank'),
    Type.Literal('kookmin'),
    Type.Literal('kwangju'),
    Type.Literal('lotte'),
    Type.Literal('mg'),
    Type.Literal('nh'),
    Type.Literal('post'),
    Type.Literal('samsung'),
    Type.Literal('savingsbank'),
    Type.Literal('shinhan'),
    Type.Literal('shinhyup'),
    Type.Literal('suhyup'),
    Type.Literal('tossbank'),
    Type.Literal('unknown'),
    Type.Literal('woori'),
  ],
  {
    ref: 'SouthKoreaLocalCardType',
    description: 'Type of Korean credit or debit card used to pay.',
  },
)

export type SouthKoreaLocalCardType = Static<typeof SouthKoreaLocalCardTypeSchema>

export const CardLast4Schema = Type.String({
  ref: 'CardLast4',
  description: 'Last four digits of the card used to pay.',
  examples: ['4242'],
})

export type CardLast4 = Static<typeof CardLast4Schema>

export const SouthKoreaLocalCardSchema = Type.Object(
  { type: Type.Optional(SouthKoreaLocalCardTypeSchema), last4: Type.Optional(CardLast4Schema) },
  {
    ref: 'SouthKoreaLocalCard',
    description: 'Information about the Korean credit or debit card used to pay.',
  },
)

export type SouthKoreaLocalCard = Static<typeof SouthKoreaLocalCardSchema>

export const CardTypeSchema = Type.Union(
  [
    Type.Literal('american_express'),
    Type.Literal('diners_club'),
    Type.Literal('discover'),
    Type.Literal('jcb'),
    Type.Literal('mada'),
    Type.Literal('maestro'),
    Type.Literal('mastercard'),
    Type.Literal('union_pay'),
    Type.Literal('unknown'),
    Type.Literal('visa'),
  ],
  { ref: 'CardType', description: 'Type of credit or debit card used to pay.' },
)

export type CardType = Static<typeof CardTypeSchema>

export const CardExpiryMonthSchema = Type.Integer({
  ref: 'CardExpiryMonth',
  description: 'Month of the expiry date of the card used to pay.',
  examples: [12],
})

export type CardExpiryMonth = Static<typeof CardExpiryMonthSchema>

export const CardExpiryYearSchema = Type.Integer({
  ref: 'CardExpiryYear',
  description: 'Year of the expiry date of the card used to pay.',
  examples: [2028],
})

export type CardExpiryYear = Static<typeof CardExpiryYearSchema>

export const CardCardholderNameSchema = Type.String({
  ref: 'CardCardholderName',
  description: 'The name on the card used to pay.',
})

export type CardCardholderName = Static<typeof CardCardholderNameSchema>

export const CardSchema = Type.Object(
  {
    type: CardTypeSchema,
    last4: CardLast4Schema,
    expiry_month: CardExpiryMonthSchema,
    expiry_year: CardExpiryYearSchema,
    cardholder_name: CardCardholderNameSchema,
  },
  { ref: 'Card', description: 'Card metadata' },
)

export type Card = Static<typeof CardSchema>

export const TransactionPaypalSchema = Type.Object(
  {
    email: Type.String({
      description: 'Email address associated with the PayPal account.',
      examples: ['john.doe@example.com'],
    }),
    reference: Type.Union([Type.String(), Type.Null()], {
      description:
        'PayPal billing agreement identifier. Only populated for subscription payments where a billing agreement was created between the customer and PayPal. `null` for one-off PayPal payments.',
    }),
  },
  { ref: 'TransactionPaypal', description: 'PayPal payment attempt metadata' },
)

export type TransactionPaypal = Static<typeof TransactionPaypalSchema>

export const MethodDetailsSchema = Type.Object(
  {
    type: TransactionPaymentMethodTypeSchema,
    underlying_details: Type.Union([UnderlyingDetailsSchema, Type.Null()], {
      deprecated: true,
      readOnly: true,
    }),
    south_korea_local_card: Type.Union([SouthKoreaLocalCardSchema, Type.Null()], {
      description:
        'Information about the Korean credit or debit card used to pay. `null` unless `type` is `south_korea_local_card`.',
    }),
    card: Type.Union([CardSchema, Type.Null()], {
      description:
        'Information about the credit or debit card used to pay. `null` unless `type` is `card`.',
    }),
    paypal: Type.Union([TransactionPaypalSchema, Type.Null()], {
      description:
        'Information about the PayPal account used to pay. `null` unless `type` is `paypal`.',
    }),
  },
  {
    ref: 'MethodDetails',
    description: 'Information about the payment method used for a payment attempt.',
  },
)

export type MethodDetails = Static<typeof MethodDetailsSchema>

export const TransactionPaymentAttemptSchema = Type.Object(
  {
    payment_attempt_id: Type.String({
      description: 'UUID for this payment attempt.',
      examples: ['497f776b-851d-4ebf-89ab-8ba0f75d2d6a'],
    }),
    stored_payment_method_id: Type.String({
      description:
        'UUID for the stored payment method used for this payment attempt. Deprecated - use `payment_method_id` instead.',
      examples: ['7636e781-3969-49f4-9c77-8226232e28a6'],
      deprecated: true,
    }),
    payment_method_id: Type.Union([PaymentMethodIdSchema, Type.Null()], {
      description:
        'Paddle ID of the payment method used for this payment attempt, prefixed with `paymtd_`.',
    }),
    amount: Type.String({
      description:
        'Amount for collection in the lowest denomination of a currency (e.g. cents for USD).',
      examples: ['1050'],
    }),
    status: PaymentAttemptStatusSchema,
    error_code: Type.Union([ErrorCodeSchema, Type.Null()], {
      description:
        'Reason why a payment attempt failed. Returns `null` if payment captured successfully.',
    }),
    method_details: MethodDetailsSchema,
    created_at: CreatedAtSchema,
    captured_at: Type.Union([TimestampSchema, Type.Null()], {
      description:
        'RFC 3339 datetime string of when this payment was captured. `null` if `status` is not `captured`.',
    }),
  },
  { ref: 'TransactionPaymentAttempt', readOnly: true },
)

export type TransactionPaymentAttempt = Static<typeof TransactionPaymentAttemptSchema>

export const TransactionCheckoutSchema = Type.Object(
  {
    url: Type.Union([Type.String(), Type.Null()], {
      description:
        'Paddle Checkout URL for this transaction, composed of the URL passed in the request or your default payment URL + `?_ptxn=` and the Paddle ID for this transaction.',
    }),
  },
  {
    ref: 'TransactionCheckout',
    description:
      'Paddle Checkout details for this transaction. Returned for automatically-collected transactions and where `billing_details.enable_checkout` is `true` for manually-collected transactions; `null` otherwise.',
  },
)

export type TransactionCheckout = Static<typeof TransactionCheckoutSchema>

export const CustomerPaymentMethodTypeSchema = Type.Union(
  [
    Type.Literal('alipay'),
    Type.Literal('apple_pay'),
    Type.Literal('blik'),
    Type.Literal('card'),
    Type.Literal('google_pay'),
    Type.Literal('kakao_pay'),
    Type.Literal('korea_local'),
    Type.Literal('south_korea_local_card'),
    Type.Literal('mb_way'),
    Type.Literal('naver_pay'),
    Type.Literal('payco'),
    Type.Literal('paypal'),
    Type.Literal('pix'),
    Type.Literal('samsung_pay'),
    Type.Literal('upi'),
    Type.Literal('wechat_pay'),
  ],
  { ref: 'CustomerPaymentMethodType', description: 'Type of payment method saved.' },
)

export type CustomerPaymentMethodType = Static<typeof CustomerPaymentMethodTypeSchema>

export const CustomerPaymentMethodOriginSchema = Type.Union(
  [
    Type.Literal('saved_during_purchase'),
    Type.Literal('subscription'),
    Type.Literal('subscription_saved_during_purchase'),
  ],
  {
    ref: 'CustomerPaymentMethodOrigin',
    description: 'Describes how this payment method was saved.',
  },
)

export type CustomerPaymentMethodOrigin = Static<typeof CustomerPaymentMethodOriginSchema>

export const SavedAtSchema = Type.String({
  ref: 'SavedAt',
  format: 'date-time',
  description:
    'RFC 3339 datetime string of when this entity was saved. Set automatically by Paddle.',
  examples: ['2024-10-12T07:20:50.52Z'],
  readOnly: true,
})

export type SavedAt = Static<typeof SavedAtSchema>

export const PaddleIdSchema = Type.String({
  ref: 'PaddleId',
  pattern: '^[a-z]{3,10}_[a-z\\d]{26}$',
  description: 'Unique Paddle ID for this entity.',
  examples: [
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

export type PaddleId = Static<typeof PaddleIdSchema>

export const ReportStatusSchema = Type.Union(
  [Type.Literal('pending'), Type.Literal('ready'), Type.Literal('failed'), Type.Literal('expired')],
  {
    ref: 'ReportStatus',
    description:
      "Status of this report. Set automatically by Paddle.\n\nReports are created as `pending` initially, then move to `ready` when they're available to download.",
    readOnly: true,
  },
)

export type ReportStatus = Static<typeof ReportStatusSchema>

export const VerificationTypeSchema = Type.Union(
  [Type.Literal('onboarding'), Type.Literal('domain')],
  { ref: 'VerificationType', description: 'Type of verification.' },
)

export type VerificationType = Static<typeof VerificationTypeSchema>

export const SubscriptionDiscountTypeSchema = Type.Union(
  [Type.Literal('recurring'), Type.Literal('one-off')],
  {
    ref: 'SubscriptionDiscountType',
    description: 'Whether this discount applies for multiple billing periods.',
  },
)

export type SubscriptionDiscountType = Static<typeof SubscriptionDiscountTypeSchema>

export const SubscriptionDiscountSchema = Type.Object(
  {
    id: DiscountIdSchema,
    starts_at: Type.Union([TimestampSchema, Type.Null()], {
      description:
        'RFC 3339 datetime string of when this discount was first applied. `null` for canceled subscriptions where a discount was redeemed but never applied to a transaction.',
    }),
    ends_at: Type.Union([TimestampSchema, Type.Null()], {
      description:
        'RFC 3339 datetime string of when this discount no longer applies. Where a discount has `maximum_recurring_intervals`, this is the date of the last billing period where this discount applies. `null` where a discount recurs forever.',
    }),
    type: SubscriptionDiscountTypeSchema,
  },
  {
    ref: 'SubscriptionDiscount',
    description: 'Details of the discount applied to this subscription.',
  },
)

export type SubscriptionDiscount = Static<typeof SubscriptionDiscountSchema>

export const SubscriptionScheduledChangeActionSchema = Type.Union(
  [Type.Literal('cancel'), Type.Literal('pause'), Type.Literal('resume')],
  {
    ref: 'SubscriptionScheduledChangeAction',
    description: "Kind of change that's scheduled to be applied to this subscription.",
    readOnly: true,
  },
)

export type SubscriptionScheduledChangeAction = Static<
  typeof SubscriptionScheduledChangeActionSchema
>

export const PriceSchema = Type.Object(
  {
    id: PriceIdSchema,
    product_id: ProductIdSchema,
    description: Type.String({
      minLength: 2,
      maxLength: 500,
      description:
        'Internal description for this price, not shown to customers. Typically notes for your team.',
    }),
    type: Type.Optional(Type.Intersect([CatalogTypeSchema], { default: 'standard' })),
    name: Type.Union([PriceNameSchema, Type.Null()]),
    billing_cycle: Type.Union([DurationSchema, Type.Null()], {
      description:
        'How often this price should be charged. `null` if price is non-recurring (one-time).',
    }),
    trial_period: Type.Union([PriceTrialDurationSchema, Type.Null()], {
      description:
        'Trial period for the product related to this price. The billing cycle begins once the trial period is over. `null` for no trial period. Requires `billing_cycle`.',
    }),
    tax_mode: Type.Optional(Type.Intersect([TaxModeSchema], { default: 'account_setting' })),
    unit_price: MoneySchema,
    unit_price_overrides: Type.Array(UnitPriceOverrideSchema, {
      maxItems: 250,
      description:
        'List of unit price overrides. Use to override the base price with a custom price and currency for a country or group of countries.',
    }),
    quantity: PriceQuantitySchema,
    status: Type.Optional(Type.Intersect([StatusSchema], { default: 'active' })),
    custom_data: Type.Union([CustomDataSchema, Type.Null()], {
      description: 'Your own structured key-value data.',
    }),
    import_meta: Type.Union([ImportMetaSchema, Type.Null()], {
      description: 'Import information for this entity. `null` if this entity is not imported.',
    }),
    created_at: CreatedAtSchema,
    updated_at: UpdatedAtSchema,
  },
  { ref: 'Price', description: 'Represents a price entity.' },
)

export type Price = Static<typeof PriceSchema>

export const SubscriptionScheduledChangeSchema = Type.Object(
  {
    action: SubscriptionScheduledChangeActionSchema,
    effective_at: TimestampSchema,
    resume_at: Type.Union([TimestampSchema, Type.Null()], {
      description:
        'RFC 3339 datetime string of when a paused subscription should resume. Only used for `pause` scheduled changes.',
      readOnly: true,
    }),
  },
  {
    ref: 'SubscriptionScheduledChange',
    description:
      "Change that's scheduled to be applied to a subscription. Use the pause subscription, cancel subscription, and resume subscription operations to create scheduled changes. `null` if no scheduled changes.",
  },
)

export type SubscriptionScheduledChange = Static<typeof SubscriptionScheduledChangeSchema>

export const SubscriptionManagementUrlsSchema = Type.Object(
  {
    update_payment_method: Type.Union([Type.String(), Type.Null()], {
      description:
        'Link to the page for this subscription in the customer portal with the payment method update form pre-opened. Use as part of workflows to let customers update their payment details. `null` for manually-collected subscriptions.',
      examples: [
        'https://buyer-portal.paddle.com/subscriptions/sub_01gtewvbsyeqyhtp2vtc2mctq8/update-payment-method?token=',
      ],
    }),
    cancel: Type.String({
      format: 'uri',
      description:
        'Link to the page for this subscription in the customer portal with the subscription cancellation form pre-opened. Use as part of cancel subscription workflows.',
      examples: [
        'https://buyer-portal.paddle.com/subscriptions/sub_01gtewvbsyeqyhtp2vtc2mctq8/cancel?token=',
      ],
    }),
    view_subscription: Type.String({
      format: 'uri',
      description:
        'Link to the page for this subscription in the customer portal, with no form pre-opened. Use to let customers manage the subscription themselves rather than sending them into one specific action.',
      examples: [
        'https://buyer-portal.paddle.com/subscriptions/sub_01gtewvbsyeqyhtp2vtc2mctq8/view-subscription?token=',
      ],
    }),
  },
  {
    ref: 'SubscriptionManagementUrls',
    description:
      "Customer portal deep links for this subscription.\n\nAuthenticated links are only returned when your API key has Customer portal session (Write) permission. For security, the `token` appended to authenticated links is temporary. You shouldn't store them.",
    readOnly: true,
  },
)

export type SubscriptionManagementUrls = Static<typeof SubscriptionManagementUrlsSchema>

export const ItemSubscriptionStatusSchema = Type.Union(
  [Type.Literal('active'), Type.Literal('inactive'), Type.Literal('trialing')],
  {
    ref: 'ItemSubscriptionStatus',
    description: 'Status of this subscription item. Set automatically by Paddle.',
    readOnly: true,
  },
)

export type ItemSubscriptionStatus = Static<typeof ItemSubscriptionStatusSchema>

export const ItemSubscriptionSchema = Type.Object(
  {
    status: ItemSubscriptionStatusSchema,
    quantity: Type.Number({
      minimum: 1,
      description: 'Quantity of this item on the subscription.',
    }),
    recurring: Type.Boolean({
      description: 'Whether this is a recurring item. `false` if one-time.',
      readOnly: true,
    }),
    created_at: CreatedAtSchema,
    updated_at: UpdatedAtSchema,
    previously_billed_at: Type.Union([TimestampSchema, Type.Null()], {
      description: 'RFC 3339 datetime string of when this item was last billed.',
      readOnly: true,
    }),
    next_billed_at: Type.Union([TimestampSchema, Type.Null()], {
      description: 'RFC 3339 datetime string of when this item is next scheduled to be billed.',
      readOnly: true,
    }),
    trial_dates: Type.Union([TimePeriodSchema, Type.Null()], {
      description: 'Trial dates for this item.',
      readOnly: true,
    }),
    price: PriceSchema,
    product: ProductSchema,
  },
  { ref: 'ItemSubscription', description: 'Represents a subscription item.' },
)

export type ItemSubscription = Static<typeof ItemSubscriptionSchema>

export const TransactionPreviewDetailsTaxRatesUsedItemSchema = Type.Object(
  {
    tax_rate: Type.String({
      description: 'Rate used to calculate tax for this transaction preview.',
      examples: ['0.2'],
      readOnly: true,
    }),
    totals: TotalsSchema,
  },
  { ref: 'TransactionPreviewDetailsTaxRatesUsedItem' },
)

export type TransactionPreviewDetailsTaxRatesUsedItem = Static<
  typeof TransactionPreviewDetailsTaxRatesUsedItemSchema
>

export const ProductPreviewSchema = Type.Object(
  {
    id: Type.Union([ProductIdSchema, Type.Null()], {
      description:
        'Unique Paddle ID for this product, prefixed with `pro_`.\nThe value is null for custom products being previewed.',
      readOnly: true,
    }),
    name: ProductNameSchema,
    description: Type.Union([Type.String(), Type.Null()], {
      description: 'Short description for this product.',
    }),
    type: Type.Optional(Type.Intersect([CatalogTypeSchema], { default: 'standard' })),
    tax_category: TaxCategorySchema,
    image_url: Type.Union([ImageUrlSchema, Type.Null(), EmptyStringSchema], {
      description:
        'Image for this product. Included in the checkout and on some customer documents.',
    }),
    custom_data: Type.Union([CustomDataSchema, Type.Null()], {
      description: 'Your own structured key-value data.',
    }),
    status: Type.Optional(Type.Intersect([StatusSchema], { default: 'active' })),
    import_meta: Type.Union([ImportMetaSchema, Type.Null()], {
      description: 'Import information for this entity. `null` if this entity is not imported.',
    }),
    created_at: CreatedAtSchema,
    updated_at: UpdatedAtSchema,
  },
  { ref: 'ProductPreview', description: 'Represents a product (preview) entity.' },
)

export type ProductPreview = Static<typeof ProductPreviewSchema>

export const TransactionPreviewLineItemSchema = Type.Object(
  {
    price_id: Type.Union([PriceIdSchema, Type.Null()], {
      description:
        'Paddle ID for the price related to this transaction line item, prefixed with `pri_`.\nThe value is null for custom prices being previewed.',
      readOnly: true,
    }),
    quantity: Type.Integer({
      description: 'Quantity of this transaction line item.',
      readOnly: true,
    }),
    tax_rate: Type.String({
      description: 'Rate used to calculate tax for this transaction line item.',
      examples: ['0.2'],
      readOnly: true,
    }),
    unit_totals: TotalsSchema,
    totals: TotalsSchema,
    product: ProductPreviewSchema,
    proration: Type.Union([TransactionItemProrationSchema, Type.Null()], {
      description: 'How proration was calculated for this item.',
    }),
  },
  {
    ref: 'TransactionPreviewLineItem',
    description:
      'Information about line items for this transaction preview. Different from transaction preview `items` as they include totals calculated by Paddle. Considered the source of truth for line item totals.',
  },
)

export type TransactionPreviewLineItem = Static<typeof TransactionPreviewLineItemSchema>

export const TransactionPreviewDetailsSchema = Type.Object(
  {
    tax_rates_used: Type.Array(TransactionPreviewDetailsTaxRatesUsedItemSchema, {
      description: 'List of tax rates applied to this transaction preview.',
      readOnly: true,
    }),
    totals: TransactionTotalsSchema,
    line_items: Type.Array(TransactionPreviewLineItemSchema, {
      description:
        'Information about line items for this transaction preview. Different from transaction preview `items` as they include totals calculated by Paddle. Considered the source of truth for line item totals.',
    }),
  },
  {
    ref: 'TransactionPreviewDetails',
    description:
      'Calculated totals for a transaction preview, including discounts, tax, and currency conversion. Considered the source of truth for totals on a transaction preview.',
    readOnly: true,
  },
)

export type TransactionPreviewDetails = Static<typeof TransactionPreviewDetailsSchema>

export const AdjustmentPreviewSchema = Type.Object(
  {
    transaction_id: TransactionIdSchema,
    items: Type.Array(AdjustmentItemSchema, {
      maxItems: 100,
      description: 'List of transaction items that this adjustment is for.',
    }),
    totals: AdjustmentTotalsSchema,
  },
  {
    ref: 'AdjustmentPreview',
    description: 'Represents an adjustment entity when previewing adjustments.',
  },
)

export type AdjustmentPreview = Static<typeof AdjustmentPreviewSchema>

export const SubscriptionNextTransactionSchema = Type.Object(
  {
    billing_period: TimePeriodSchema,
    details: TransactionPreviewDetailsSchema,
    adjustments: Type.Array(AdjustmentPreviewSchema, {
      description: 'Preview of adjustments for the next transaction.',
    }),
  },
  {
    ref: 'SubscriptionNextTransaction',
    description:
      "Preview of the next transaction for this subscription. May include prorated charges that aren't yet billed and one-time charges. `null` if the subscription is scheduled to cancel or pause.",
    readOnly: true,
  },
)

export type SubscriptionNextTransaction = Static<typeof SubscriptionNextTransactionSchema>

export const ImportMetaSubscriptionSchema = Type.Object(
  {
    external_id: Type.Optional(Type.Union([ExternalIdSchema, Type.Null()])),
    imported_from: Type.String({
      minLength: 1,
      maxLength: 200,
      description: 'Name of the platform or provider where this entity was imported from.',
      examples: ['paddle_classic'],
    }),
  },
  {
    ref: 'ImportMetaSubscription',
    description:
      'Import information for the subscription entity. `null` if this entity is not imported.',
  },
)

export type ImportMetaSubscription = Static<typeof ImportMetaSubscriptionSchema>

export const SubscriptionConsentRequirementIdSchema = Type.String({
  ref: 'SubscriptionConsentRequirementId',
  pattern: '^subconreq_[a-z\\d]{26}$',
  description:
    'Unique Paddle ID for this subscription consent requirement entity, prefixed with `subconreq_`.',
  examples: ['subconreq_01gm302t81w94gyjpjpqypkzkf'],
})

export type SubscriptionConsentRequirementId = Static<typeof SubscriptionConsentRequirementIdSchema>

export const SubscriptionConsentRequirementTypeSchema = Type.Union(
  [Type.Literal('trial_ending'), Type.Literal('introductory_discount_ending')],
  {
    ref: 'SubscriptionConsentRequirementType',
    description: 'Type of consent required for successful renewal.',
  },
)

export type SubscriptionConsentRequirementType = Static<
  typeof SubscriptionConsentRequirementTypeSchema
>

export const SubscriptionConsentRequirementStatusSchema = Type.Union(
  [Type.Literal('pending'), Type.Literal('granted'), Type.Literal('voided')],
  {
    ref: 'SubscriptionConsentRequirementStatus',
    description: 'Status of this consent requirement.',
  },
)

export type SubscriptionConsentRequirementStatus = Static<
  typeof SubscriptionConsentRequirementStatusSchema
>

export const SubscriptionConsentRequirementSchema = Type.Object(
  {
    id: SubscriptionConsentRequirementIdSchema,
    requirement: SubscriptionConsentRequirementTypeSchema,
    status: SubscriptionConsentRequirementStatusSchema,
    created_at: CreatedAtSchema,
    consent_period: Type.Union([TimePeriodSchema, Type.Null()], {
      description:
        'Period during which consent for this subscription can be granted. `null` if there is no `next_billed_at` or the consent requirement does not apply to the current billing period.',
    }),
    granted_at: Type.Union([TimestampSchema, Type.Null()], {
      description:
        'RFC 3339 datetime string of when the customer granted their consent. `null` if not yet granted.',
    }),
    voided_at: Type.Union([TimestampSchema, Type.Null()], {
      description:
        'RFC 3339 datetime string of when consent was voided or no longer required. `null` if not voided.',
    }),
  },
  {
    ref: 'SubscriptionConsentRequirement',
    description:
      'Represents a specific condition under which explicit customer consent is, or was, mandated for a subscription renewal.',
  },
)

export type SubscriptionConsentRequirement = Static<typeof SubscriptionConsentRequirementSchema>

export const CountryCodeIso3SupportedSchema = Type.Union(
  [
    Type.Literal('ABW'),
    Type.Literal('AGO'),
    Type.Literal('AIA'),
    Type.Literal('ALA'),
    Type.Literal('ALB'),
    Type.Literal('AND'),
    Type.Literal('ARE'),
    Type.Literal('ARG'),
    Type.Literal('ARM'),
    Type.Literal('ASM'),
    Type.Literal('ATF'),
    Type.Literal('ATG'),
    Type.Literal('AUS'),
    Type.Literal('AUT'),
    Type.Literal('AZE'),
    Type.Literal('BDI'),
    Type.Literal('BEL'),
    Type.Literal('BEN'),
    Type.Literal('BES'),
    Type.Literal('BFA'),
    Type.Literal('BGD'),
    Type.Literal('BGR'),
    Type.Literal('BHR'),
    Type.Literal('BHS'),
    Type.Literal('BIH'),
    Type.Literal('BLM'),
    Type.Literal('BLZ'),
    Type.Literal('BMU'),
    Type.Literal('BOL'),
    Type.Literal('BRA'),
    Type.Literal('BRB'),
    Type.Literal('BRN'),
    Type.Literal('BTN'),
    Type.Literal('BVT'),
    Type.Literal('BWA'),
    Type.Literal('CAN'),
    Type.Literal('CCK'),
    Type.Literal('CHE'),
    Type.Literal('CHL'),
    Type.Literal('CHN'),
    Type.Literal('CIV'),
    Type.Literal('CMR'),
    Type.Literal('COG'),
    Type.Literal('COK'),
    Type.Literal('COL'),
    Type.Literal('COM'),
    Type.Literal('CPV'),
    Type.Literal('CRI'),
    Type.Literal('CUW'),
    Type.Literal('CXR'),
    Type.Literal('CYM'),
    Type.Literal('CYP'),
    Type.Literal('CZE'),
    Type.Literal('DEU'),
    Type.Literal('DJI'),
    Type.Literal('DMA'),
    Type.Literal('DNK'),
    Type.Literal('DOM'),
    Type.Literal('DZA'),
    Type.Literal('ECU'),
    Type.Literal('EGY'),
    Type.Literal('ERI'),
    Type.Literal('ESH'),
    Type.Literal('ESP'),
    Type.Literal('EST'),
    Type.Literal('ETH'),
    Type.Literal('FIN'),
    Type.Literal('FJI'),
    Type.Literal('FLK'),
    Type.Literal('FRA'),
    Type.Literal('FRO'),
    Type.Literal('FSM'),
    Type.Literal('GAB'),
    Type.Literal('GBR'),
    Type.Literal('GEO'),
    Type.Literal('GGY'),
    Type.Literal('GHA'),
    Type.Literal('GIB'),
    Type.Literal('GIN'),
    Type.Literal('GLP'),
    Type.Literal('GMB'),
    Type.Literal('GNB'),
    Type.Literal('GNQ'),
    Type.Literal('GRC'),
    Type.Literal('GRD'),
    Type.Literal('GRL'),
    Type.Literal('GTM'),
    Type.Literal('GUF'),
    Type.Literal('GUM'),
    Type.Literal('GUY'),
    Type.Literal('HKG'),
    Type.Literal('HMD'),
    Type.Literal('HND'),
    Type.Literal('HRV'),
    Type.Literal('HUN'),
    Type.Literal('IDN'),
    Type.Literal('IMN'),
    Type.Literal('IND'),
    Type.Literal('IOT'),
    Type.Literal('IRL'),
    Type.Literal('IRQ'),
    Type.Literal('ISL'),
    Type.Literal('ISR'),
    Type.Literal('ITA'),
    Type.Literal('JAM'),
    Type.Literal('JEY'),
    Type.Literal('JOR'),
    Type.Literal('JPN'),
    Type.Literal('KAZ'),
    Type.Literal('KEN'),
    Type.Literal('KGZ'),
    Type.Literal('KHM'),
    Type.Literal('KIR'),
    Type.Literal('KNA'),
    Type.Literal('KOR'),
    Type.Literal('KWT'),
    Type.Literal('LAO'),
    Type.Literal('LBN'),
    Type.Literal('LBR'),
    Type.Literal('LCA'),
    Type.Literal('LIE'),
    Type.Literal('LKA'),
    Type.Literal('LSO'),
    Type.Literal('LTU'),
    Type.Literal('LUX'),
    Type.Literal('LVA'),
    Type.Literal('MAC'),
    Type.Literal('MAF'),
    Type.Literal('MAR'),
    Type.Literal('MCO'),
    Type.Literal('MDA'),
    Type.Literal('MDG'),
    Type.Literal('MDV'),
    Type.Literal('MEX'),
    Type.Literal('MHL'),
    Type.Literal('MKD'),
    Type.Literal('MLT'),
    Type.Literal('MNE'),
    Type.Literal('MNG'),
    Type.Literal('MNP'),
    Type.Literal('MOZ'),
    Type.Literal('MRT'),
    Type.Literal('MSR'),
    Type.Literal('MTQ'),
    Type.Literal('MUS'),
    Type.Literal('MWI'),
    Type.Literal('MYS'),
    Type.Literal('MYT'),
    Type.Literal('NAM'),
    Type.Literal('NCL'),
    Type.Literal('NER'),
    Type.Literal('NFK'),
    Type.Literal('NGA'),
    Type.Literal('NIU'),
    Type.Literal('NLD'),
    Type.Literal('NOR'),
    Type.Literal('NPL'),
    Type.Literal('NRU'),
    Type.Literal('NZL'),
    Type.Literal('OMN'),
    Type.Literal('PAK'),
    Type.Literal('PAN'),
    Type.Literal('PCN'),
    Type.Literal('PER'),
    Type.Literal('PHL'),
    Type.Literal('PLW'),
    Type.Literal('PNG'),
    Type.Literal('POL'),
    Type.Literal('PRI'),
    Type.Literal('PRT'),
    Type.Literal('PRY'),
    Type.Literal('PSE'),
    Type.Literal('PYF'),
    Type.Literal('QAT'),
    Type.Literal('REU'),
    Type.Literal('ROM'),
    Type.Literal('RWA'),
    Type.Literal('SAU'),
    Type.Literal('SEN'),
    Type.Literal('SGP'),
    Type.Literal('SGS'),
    Type.Literal('SHN'),
    Type.Literal('SJM'),
    Type.Literal('SLB'),
    Type.Literal('SLE'),
    Type.Literal('SLV'),
    Type.Literal('SMR'),
    Type.Literal('SPM'),
    Type.Literal('SRB'),
    Type.Literal('STP'),
    Type.Literal('SUR'),
    Type.Literal('SVK'),
    Type.Literal('SVN'),
    Type.Literal('SWE'),
    Type.Literal('SWZ'),
    Type.Literal('SXM'),
    Type.Literal('SYC'),
    Type.Literal('TCA'),
    Type.Literal('TCD'),
    Type.Literal('TGO'),
    Type.Literal('THA'),
    Type.Literal('TJK'),
    Type.Literal('TKL'),
    Type.Literal('TKM'),
    Type.Literal('TLS'),
    Type.Literal('TON'),
    Type.Literal('TTO'),
    Type.Literal('TUN'),
    Type.Literal('TUR'),
    Type.Literal('TUV'),
    Type.Literal('TWN'),
    Type.Literal('TZA'),
    Type.Literal('UGA'),
    Type.Literal('UKR'),
    Type.Literal('UMI'),
    Type.Literal('URY'),
    Type.Literal('USA'),
    Type.Literal('UZB'),
    Type.Literal('VAT'),
    Type.Literal('VCT'),
    Type.Literal('VGB'),
    Type.Literal('VIR'),
    Type.Literal('VNM'),
    Type.Literal('VUT'),
    Type.Literal('WLF'),
    Type.Literal('WSM'),
    Type.Literal('XXK'),
    Type.Literal('ZAF'),
    Type.Literal('ZMB'),
  ],
  {
    ref: 'CountryCodeIso3Supported',
    description:
      "Three-letter code for a country that Paddle supports sales to. Typically an ISO 3166-1 alpha-3 code, though Paddle uses a small number of codes that ISO doesn't currently assign.",
  },
)

export type CountryCodeIso3Supported = Static<typeof CountryCodeIso3SupportedSchema>

export const CountryCodeIso3NonSupportedSchema = Type.Union(
  [
    Type.Literal('AFG'),
    Type.Literal('ANT'),
    Type.Literal('ATA'),
    Type.Literal('BLR'),
    Type.Literal('CAF'),
    Type.Literal('COD'),
    Type.Literal('CUB'),
    Type.Literal('HTI'),
    Type.Literal('IRN'),
    Type.Literal('LBY'),
    Type.Literal('MLI'),
    Type.Literal('MMR'),
    Type.Literal('NIC'),
    Type.Literal('PRK'),
    Type.Literal('RUS'),
    Type.Literal('SCG'),
    Type.Literal('SDN'),
    Type.Literal('SOM'),
    Type.Literal('SSD'),
    Type.Literal('SYR'),
    Type.Literal('VEN'),
    Type.Literal('YEM'),
    Type.Literal('ZWE'),
  ],
  {
    ref: 'CountryCodeIso3NonSupported',
    description:
      "Three-letter code for a country that Paddle doesn't support sales to. Typically an ISO 3166-1 alpha-3 code, though Paddle uses a small number of codes that ISO doesn't currently assign.",
  },
)

export type CountryCodeIso3NonSupported = Static<typeof CountryCodeIso3NonSupportedSchema>

export const CountryCodeIso3Schema = Type.Union(
  [CountryCodeIso3SupportedSchema, CountryCodeIso3NonSupportedSchema],
  {
    ref: 'CountryCodeIso3',
    description:
      "Three-letter code for the country. Typically an ISO 3166-1 alpha-3 code, though Paddle uses a small number of codes that ISO doesn't currently assign.",
  },
)

export type CountryCodeIso3 = Static<typeof CountryCodeIso3Schema>

export const CheckoutDomainApprovalStatusQuerySchema = Type.Union(
  [
    Type.Literal('pending_review'),
    Type.Literal('approved'),
    Type.Literal('rejected'),
    Type.Literal('in_review'),
    Type.Literal('action_required'),
  ],
  {
    ref: 'CheckoutDomainApprovalStatusQuery',
    description: 'Status filter for listing checkout domains.',
  },
)

export type CheckoutDomainApprovalStatusQuery = Static<
  typeof CheckoutDomainApprovalStatusQuerySchema
>

export const CheckoutDomainIdSchema = Type.String({
  ref: 'CheckoutDomainId',
  pattern: '^chedom_[a-z\\d]{26}$',
  description: 'Unique Paddle ID for this checkout domain entity, prefixed with `chedom_`.',
  examples: ['chedom_01kkertpke0gv2t61p1pq8v23x'],
})

export type CheckoutDomainId = Static<typeof CheckoutDomainIdSchema>

export const CheckoutDomainApprovalStatusSchema = Type.Union(
  [
    Type.Literal('pending_review'),
    Type.Literal('approved'),
    Type.Literal('rejected'),
    Type.Literal('in_review'),
    Type.Literal('action_required'),
  ],
  {
    ref: 'CheckoutDomainApprovalStatus',
    description:
      'Approval status of this checkout domain. Checkout domains are created as `pending_review`. It can be `pending_review`, `approved`, `rejected`, `in_review`, or `action_required`.',
  },
)

export type CheckoutDomainApprovalStatus = Static<typeof CheckoutDomainApprovalStatusSchema>

export const CheckoutDomainPaymentMethodVerificationStatusSchema = Type.Union(
  [Type.Literal('verified'), Type.Literal('unverified')],
  {
    ref: 'CheckoutDomainPaymentMethodVerificationStatus',
    description: 'Payment method verification status for this checkout domain.',
  },
)

export type CheckoutDomainPaymentMethodVerificationStatus = Static<
  typeof CheckoutDomainPaymentMethodVerificationStatusSchema
>

export const CheckoutDomainApplePayVerificationSchema = Type.Object(
  { status: CheckoutDomainPaymentMethodVerificationStatusSchema },
  {
    ref: 'CheckoutDomainApplePayVerification',
    description: 'Apple Pay verification status for this checkout domain.',
  },
)

export type CheckoutDomainApplePayVerification = Static<
  typeof CheckoutDomainApplePayVerificationSchema
>

export const CheckoutDomainPaymentMethodVerificationSchema = Type.Object(
  { apple_pay: CheckoutDomainApplePayVerificationSchema },
  {
    ref: 'CheckoutDomainPaymentMethodVerification',
    description: 'Payment method verification status for this checkout domain.',
  },
)

export type CheckoutDomainPaymentMethodVerification = Static<
  typeof CheckoutDomainPaymentMethodVerificationSchema
>

export const CheckoutDomainSchema = Type.Object(
  {
    id: CheckoutDomainIdSchema,
    domain: CheckoutDomainHostSchema,
    status: CheckoutDomainApprovalStatusSchema,
    payment_method_verification: CheckoutDomainPaymentMethodVerificationSchema,
    created_at: CreatedAtSchema,
    updated_at: UpdatedAtSchema,
  },
  { ref: 'CheckoutDomain', description: 'Represents a checkout domain entity.' },
)

export type CheckoutDomain = Static<typeof CheckoutDomainSchema>

export const CheckoutDomainPaymentMethodSchema = Type.Literal('apple_pay', {
  ref: 'CheckoutDomainPaymentMethod',
  description: 'Payment method to verify. Currently only apple_pay is supported.',
})

export type CheckoutDomainPaymentMethod = Static<typeof CheckoutDomainPaymentMethodSchema>

export const CheckoutDomainVerifyPaymentMethodSchema = Type.Object(
  { payment_method: CheckoutDomainPaymentMethodSchema },
  {
    ref: 'CheckoutDomainVerifyPaymentMethod',
    additionalProperties: false,
    description: 'Represents a request to verify a payment method for a checkout domain.',
  },
)

export type CheckoutDomainVerifyPaymentMethod = Static<
  typeof CheckoutDomainVerifyPaymentMethodSchema
>

export const AudienceOptInSchema = Type.Union([Type.Literal('never'), Type.Literal('choice')], {
  ref: 'AudienceOptIn',
  description: 'Whether the marketing consent checkbox is shown at checkout.',
})

export type AudienceOptIn = Static<typeof AudienceOptInSchema>

export const CheckoutFeaturesSchema = Type.Object(
  {
    discounts_enabled: Type.Boolean({
      description: 'Whether customers can enter discount codes at checkout.',
    }),
    audience_opt_in: AudienceOptInSchema,
    saved_payment_methods_enabled: Type.Boolean({
      description: 'Whether customers can save payment methods at checkout for future purchases.',
    }),
  },
  {
    ref: 'CheckoutFeatures',
    description: 'Represents the checkout feature settings for your account.',
  },
)

export type CheckoutFeatures = Static<typeof CheckoutFeaturesSchema>

export const CheckoutFeaturesUpdateSchema = Type.Object(
  {
    discounts_enabled: Type.Optional(
      Type.Boolean({ description: 'Whether customers can enter discount codes at checkout.' }),
    ),
    audience_opt_in: Type.Optional(AudienceOptInSchema),
    saved_payment_methods_enabled: Type.Optional(
      Type.Boolean({
        description: 'Whether customers can save payment methods at checkout for future purchases.',
      }),
    ),
  },
  {
    ref: 'CheckoutFeaturesUpdate',
    additionalProperties: false,
    description: 'Represents the checkout feature settings for your account when updating them.',
  },
)

export type CheckoutFeaturesUpdate = Static<typeof CheckoutFeaturesUpdateSchema>

export const CheckoutPaymentMethodSettingSchema = Type.Object(
  {
    enabled: Type.Boolean({
      description:
        'Whether this payment method is enabled for checkout. A payment method is offered at checkout only when `enabled` and `available` are both `true`. The stored preference is returned even while `available` is `false`.',
    }),
    available: Type.Boolean({
      description: 'Whether Paddle offers this payment method on your account. Set by Paddle.',
      readOnly: true,
    }),
  },
  {
    ref: 'CheckoutPaymentMethodSetting',
    description: 'Settings for an individual payment method at checkout.',
  },
)

export type CheckoutPaymentMethodSetting = Static<typeof CheckoutPaymentMethodSettingSchema>

export const CheckoutPaymentMethodsSchema = Type.Object(
  {
    alipay: CheckoutPaymentMethodSettingSchema,
    apple_pay: CheckoutPaymentMethodSettingSchema,
    bancontact: CheckoutPaymentMethodSettingSchema,
    blik: CheckoutPaymentMethodSettingSchema,
    card: CheckoutPaymentMethodSettingSchema,
    google_pay: CheckoutPaymentMethodSettingSchema,
    ideal: CheckoutPaymentMethodSettingSchema,
    kakao_pay: CheckoutPaymentMethodSettingSchema,
    mb_way: CheckoutPaymentMethodSettingSchema,
    naver_pay: CheckoutPaymentMethodSettingSchema,
    payco: CheckoutPaymentMethodSettingSchema,
    paypal: CheckoutPaymentMethodSettingSchema,
    pix: CheckoutPaymentMethodSettingSchema,
    samsung_pay: CheckoutPaymentMethodSettingSchema,
    south_korea_local_card: CheckoutPaymentMethodSettingSchema,
    upi: CheckoutPaymentMethodSettingSchema,
    wechat_pay: CheckoutPaymentMethodSettingSchema,
  },
  {
    ref: 'CheckoutPaymentMethods',
    description:
      'Settings for each supported payment method. Every supported payment method is always present; new payment methods appear as new keys when Paddle adds them.',
  },
)

export type CheckoutPaymentMethods = Static<typeof CheckoutPaymentMethodsSchema>

export const CheckoutPaymentMethodSettingsSchema = Type.Object(
  { payment_methods: CheckoutPaymentMethodsSchema },
  {
    ref: 'CheckoutPaymentMethodSettings',
    description: 'Represents the checkout payment method settings for your account.',
  },
)

export type CheckoutPaymentMethodSettings = Static<typeof CheckoutPaymentMethodSettingsSchema>

export const CheckoutPaymentMethodSettingUpdateSchema = Type.Object(
  {
    enabled: Type.Boolean({ description: 'Whether this payment method is enabled for checkout.' }),
  },
  {
    ref: 'CheckoutPaymentMethodSettingUpdate',
    additionalProperties: false,
    description: 'Settings to update for an individual payment method at checkout.',
  },
)

export type CheckoutPaymentMethodSettingUpdate = Static<
  typeof CheckoutPaymentMethodSettingUpdateSchema
>

export const CheckoutPaymentMethodsUpdateSchema = Type.Object(
  {
    alipay: Type.Optional(CheckoutPaymentMethodSettingUpdateSchema),
    apple_pay: Type.Optional(CheckoutPaymentMethodSettingUpdateSchema),
    bancontact: Type.Optional(CheckoutPaymentMethodSettingUpdateSchema),
    blik: Type.Optional(CheckoutPaymentMethodSettingUpdateSchema),
    card: Type.Optional(CheckoutPaymentMethodSettingUpdateSchema),
    google_pay: Type.Optional(CheckoutPaymentMethodSettingUpdateSchema),
    ideal: Type.Optional(CheckoutPaymentMethodSettingUpdateSchema),
    kakao_pay: Type.Optional(CheckoutPaymentMethodSettingUpdateSchema),
    mb_way: Type.Optional(CheckoutPaymentMethodSettingUpdateSchema),
    naver_pay: Type.Optional(CheckoutPaymentMethodSettingUpdateSchema),
    payco: Type.Optional(CheckoutPaymentMethodSettingUpdateSchema),
    paypal: Type.Optional(CheckoutPaymentMethodSettingUpdateSchema),
    pix: Type.Optional(CheckoutPaymentMethodSettingUpdateSchema),
    samsung_pay: Type.Optional(CheckoutPaymentMethodSettingUpdateSchema),
    south_korea_local_card: Type.Optional(CheckoutPaymentMethodSettingUpdateSchema),
    upi: Type.Optional(CheckoutPaymentMethodSettingUpdateSchema),
    wechat_pay: Type.Optional(CheckoutPaymentMethodSettingUpdateSchema),
  },
  {
    ref: 'CheckoutPaymentMethodsUpdate',
    description:
      'Payment methods to update, keyed by payment method. Send only the payment methods that you want to change. Payment methods that you omit keep their current value.',
  },
)

export type CheckoutPaymentMethodsUpdate = Static<typeof CheckoutPaymentMethodsUpdateSchema>

export const CheckoutPaymentMethodSettingsUpdateSchema = Type.Object(
  { payment_methods: CheckoutPaymentMethodsUpdateSchema },
  {
    ref: 'CheckoutPaymentMethodSettingsUpdate',
    additionalProperties: false,
    description:
      'Represents the checkout payment method settings for your account when updating them.',
  },
)

export type CheckoutPaymentMethodSettingsUpdate = Static<
  typeof CheckoutPaymentMethodSettingsUpdateSchema
>

export const CheckoutRecoveryDiscountTypeSchema = Type.Literal('percentage', {
  ref: 'CheckoutRecoveryDiscountType',
  description: 'Kind of discount offered in a checkout recovery email.',
})

export type CheckoutRecoveryDiscountType = Static<typeof CheckoutRecoveryDiscountTypeSchema>

export const CheckoutRecoveryDiscountSchema = Type.Object(
  {
    type: CheckoutRecoveryDiscountTypeSchema,
    amount: Type.String({
      pattern: '^(100|[1-9][0-9]?)$',
      description:
        'Percentage taken off the transaction total, as a string containing a whole number from `1` to `100`.\n\n`"10"` means 10%.',
      examples: ['10'],
    }),
  },
  {
    ref: 'CheckoutRecoveryDiscount',
    additionalProperties: false,
    description: 'Discount offered in a checkout recovery email.',
  },
)

export type CheckoutRecoveryDiscount = Static<typeof CheckoutRecoveryDiscountSchema>

export const CheckoutRecoverySchema = Type.Object(
  {
    enabled: Type.Boolean({
      description: 'Whether Paddle emails customers who abandon a checkout.',
    }),
    discount: Type.Union([CheckoutRecoveryDiscountSchema, Type.Null()], {
      description: 'Discount offered in the recovery email, or `null` when no discount is offered.',
    }),
  },
  {
    ref: 'CheckoutRecovery',
    additionalProperties: false,
    description: 'Represents the checkout recovery settings for your account.',
  },
)

export type CheckoutRecovery = Static<typeof CheckoutRecoverySchema>

export const CheckoutRecoveryDiscountUpdateSchema = Type.Object(
  {
    type: CheckoutRecoveryDiscountTypeSchema,
    amount: Type.String({
      pattern: '^(100|[1-9][0-9]?)$',
      description:
        'Percentage taken off the transaction total, as a string containing a whole number from `1` to `100`.\n\n`"10"` means 10%.',
      examples: ['10'],
    }),
  },
  {
    ref: 'CheckoutRecoveryDiscountUpdate',
    additionalProperties: false,
    description: 'Discount to offer in a checkout recovery email.',
  },
)

export type CheckoutRecoveryDiscountUpdate = Static<typeof CheckoutRecoveryDiscountUpdateSchema>

export const CheckoutRecoveryUpdateSchema = Type.Object(
  {
    enabled: Type.Optional(
      Type.Boolean({ description: 'Whether Paddle emails customers who abandon a checkout.' }),
    ),
    discount: Type.Optional(
      Type.Union([CheckoutRecoveryDiscountUpdateSchema, Type.Null()], {
        description: 'Discount offered in the recovery email. Pass `null` to stop offering one.',
      }),
    ),
  },
  {
    ref: 'CheckoutRecoveryUpdate',
    additionalProperties: false,
    description: 'Represents the checkout recovery settings for your account when updating them.',
  },
)

export type CheckoutRecoveryUpdate = Static<typeof CheckoutRecoveryUpdateSchema>

export const CheckoutStylesOverlaySchema = Type.Object(
  {
    primary_checkout_color: Type.Union([Type.String(), Type.Null()], {
      description:
        'Brand color for overlay checkout, as a six-digit hex code including the leading `#`.\n\n`null` when no brand color is set, in which case the default checkout color applies.',
    }),
  },
  {
    ref: 'CheckoutStylesOverlay',
    description: 'Represents the overlay checkout style settings for your account.',
  },
)

export type CheckoutStylesOverlay = Static<typeof CheckoutStylesOverlaySchema>

export const CheckoutStylesOverlayUpdateSchema = Type.Object(
  {
    primary_checkout_color: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          'Brand color for overlay checkout, as a six-digit hex code including the leading `#`.\n\nPass `null` to clear the brand color and fall back to the default checkout color.',
      }),
    ),
  },
  {
    ref: 'CheckoutStylesOverlayUpdate',
    additionalProperties: false,
    description:
      'Represents the overlay checkout style settings for your account when updating them.',
  },
)

export type CheckoutStylesOverlayUpdate = Static<typeof CheckoutStylesOverlayUpdateSchema>

export const CheckoutUrlSchema = Type.Object(
  {
    default_url: Type.Union([Type.String(), Type.Null()], {
      description:
        'URL that Paddle opens when a checkout is created without a URL of its own. `null` until set.\n\nMust use `https`. In live accounts, its domain must also be an approved checkout domain for your account.\n\nPaddle appends `?_ptxn=` and the transaction ID to this URL. The page must have Paddle.js set up to read it and open the checkout.',
    }),
  },
  { ref: 'CheckoutUrl', description: 'Represents the checkout URL settings for your account.' },
)

export type CheckoutUrl = Static<typeof CheckoutUrlSchema>

export const CheckoutUrlUpdateSchema = Type.Object(
  {
    default_url: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          'URL that Paddle opens when a checkout is created without a URL of its own. Pass `null` to clear it.\n\nMust use `https`. In live accounts, its domain must also be an approved checkout domain for your account.\n\nPaddle appends `?_ptxn=` and the transaction ID to this URL. The page must have Paddle.js set up to read it and open the checkout.',
      }),
    ),
  },
  {
    ref: 'CheckoutUrlUpdate',
    additionalProperties: false,
    description: 'Represents the checkout URL settings for your account when updating them.',
  },
)

export type CheckoutUrlUpdate = Static<typeof CheckoutUrlUpdateSchema>

export const ClientTokensStatusQuerySchema = Type.Union(
  [Type.Literal('active'), Type.Literal('revoked')],
  { ref: 'ClientTokensStatusQuery' },
)

export type ClientTokensStatusQuery = Static<typeof ClientTokensStatusQuerySchema>

export const ClientTokenSchema = Type.Object(
  {
    id: ClientTokenIdSchema,
    token: ClientTokenTokenSchema,
    name: ClientTokenNameSchema,
    description: Type.Union([ClientTokenDescriptionSchema, Type.Null()]),
    status: Type.Optional(Type.Intersect([ClientTokenStatusSchema], { default: 'active' })),
    revoked_at: Type.Union([TimestampSchema, Type.Null()], {
      description:
        'RFC 3339 datetime string of when this client-side token was revoked. `null` if not revoked.',
      readOnly: true,
    }),
    created_at: CreatedAtSchema,
    updated_at: UpdatedAtSchema,
  },
  {
    ref: 'ClientToken',
    additionalProperties: false,
    description: 'Represents a client-side token entity.',
  },
)

export type ClientToken = Static<typeof ClientTokenSchema>

export const ClientTokenCreateSchema = Type.Object(
  {
    name: ClientTokenNameSchema,
    description: Type.Optional(Type.Union([ClientTokenDescriptionSchema, Type.Null()])),
  },
  {
    ref: 'ClientTokenCreate',
    additionalProperties: false,
    description: 'Represents a client-side token entity.',
  },
)

export type ClientTokenCreate = Static<typeof ClientTokenCreateSchema>

export const ClientTokenUpdateSchema = Type.Object(
  { status: Type.Optional(Type.Intersect([ClientTokenStatusSchema], { default: 'active' })) },
  {
    ref: 'ClientTokenUpdate',
    additionalProperties: false,
    description: 'Represents a client-side token entity.',
  },
)

export type ClientTokenUpdate = Static<typeof ClientTokenUpdateSchema>

export const CountryDefinitionTaxModeSchema = Type.Union(
  [Type.Literal('internal'), Type.Literal('external')],
  {
    ref: 'CountryDefinitionTaxMode',
    description: 'How tax is presented for prices to customers in this country by default.',
    readOnly: true,
  },
)

export type CountryDefinitionTaxMode = Static<typeof CountryDefinitionTaxModeSchema>

export const CountryDefinitionSchema = Type.Object(
  {
    iso: CountryCodeSchema,
    iso3: CountryCodeIso3Schema,
    name: Type.String({
      description:
        'Formal English name of the country, in uppercase ASCII characters only. Typically the ISO 3166-1 name. Use `printable_name` for display.',
      readOnly: true,
    }),
    printable_name: Type.String({
      description: 'Common English name of the country, formatted for display.',
      readOnly: true,
    }),
    uses_postal_code: Type.Boolean({
      description: 'Whether Paddle requires a postal code as part of addresses in this country.',
      readOnly: true,
    }),
    transaction_currency: CurrencyCodeSchema,
    payout_currency: CurrencyCodePayoutSchema,
    allow_sales: Type.Boolean({
      description:
        "Whether Paddle supports sales to customers in this country. `false` means sales aren't permitted. This typically means a country is restricted by sanctions or policy, uses a withdrawn ISO 3166-1 code, or has no commercial applicability. Other risk and compliance checks may still prevent an individual sale.",
      readOnly: true,
    }),
    has_regions: Type.Boolean({
      description:
        'Whether Paddle holds region data for this country. Regions are only defined where sales are restricted below country level.',
      readOnly: true,
    }),
    tax_mode: CountryDefinitionTaxModeSchema,
  },
  { ref: 'CountryDefinition', description: 'Metadata about a country that Paddle knows about.' },
)

export type CountryDefinition = Static<typeof CountryDefinitionSchema>

export const CurrencyDefinitionSchema = Type.Object(
  {
    code: CurrencyCodeSchema,
    name: Type.String({ description: 'Full name of the currency.', readOnly: true }),
    decimal_places: Type.Integer({
      description: 'The number of decimal places in the common notation of the currency.',
      readOnly: true,
    }),
    can_be_balance: Type.Boolean({
      description:
        'Whether you can hold your balance in this currency. You can set your balance currency in the dashboard.',
      readOnly: true,
    }),
    applicable_countries: Type.Array(CountryCodeSupportedSchema, {
      description:
        'Countries where this currency is used for automatic price conversion. Only includes countries that Paddle supports sales to. You can set up automatic currency conversion in the dashboard.',
      readOnly: true,
    }),
    minimum_payment_amount: Type.String({
      description:
        "Minimum charge for this currency in the lowest denomination for this currency, for example 10 USD = 1000 (cents). Payment can't be attempted for a transaction or checkout below this amount.",
      readOnly: true,
    }),
  },
  {
    ref: 'CurrencyDefinition',
    description: 'Metadata about a currency that Paddle supports.',
    readOnly: true,
  },
)

export type CurrencyDefinition = Static<typeof CurrencyDefinitionSchema>

export const CurrencyConversionSchema = Type.Object(
  {
    enabled: Type.Boolean({
      description:
        "Whether Paddle automatically converts prices into this currency for a customer whose local currency it is. It doesn't control which currencies you can price in, and it isn't a charge permission.",
    }),
  },
  { ref: 'CurrencyConversion', description: 'Conversion settings for one currency.' },
)

export type CurrencyConversion = Static<typeof CurrencyConversionSchema>

export const CurrencyConversionsSchema = Type.Record(Type.String(), CurrencyConversionSchema, {
  ref: 'CurrencyConversions',
  propertyNames: CurrencyCodeSchema,
  unevaluatedProperties: CurrencyConversionSchema,
  description:
    'Represents the currency conversion settings for your account, keyed by currency code. Includes every currency that Paddle supports.',
})

export type CurrencyConversions = Static<typeof CurrencyConversionsSchema>

export const CurrencyConversionUpdateSchema = Type.Object(
  {
    enabled: Type.Boolean({
      description:
        "Whether Paddle automatically converts prices into this currency for a customer whose local currency it is. It doesn't control which currencies you can price in, and it isn't a charge permission.",
    }),
  },
  {
    ref: 'CurrencyConversionUpdate',
    additionalProperties: false,
    description: 'Conversion settings to change for one currency.',
  },
)

export type CurrencyConversionUpdate = Static<typeof CurrencyConversionUpdateSchema>

export const CurrencyConversionsUpdateSchema = Type.Record(
  Type.String(),
  CurrencyConversionUpdateSchema,
  {
    ref: 'CurrencyConversionsUpdate',
    propertyNames: CurrencyCodeSchema,
    unevaluatedProperties: CurrencyConversionUpdateSchema,
    description:
      'Represents the currency conversion settings for your account when updating them, keyed by currency code. Send only the currency codes that you want to change. Currency codes that you omit keep their current value.',
  },
)

export type CurrencyConversionsUpdate = Static<typeof CurrencyConversionsUpdateSchema>

export const CustomerCreateSchema = Type.Object(
  {
    id: Type.Optional(CustomerIdSchema),
    name: Type.Optional(
      Type.Union([NameSchema, Type.Null()], {
        description:
          'Full name of this customer. Required when creating transactions where `collection_mode` is `manual` (invoices).',
      }),
    ),
    email: EmailSchema,
    marketing_consent: Type.Optional(
      Type.Boolean({
        description:
          'Whether this customer opted into marketing from you. `false` unless customers check the marketing consent box\nwhen using Paddle Checkout. Set automatically by Paddle.',
        default: false,
      }),
    ),
    custom_data: Type.Optional(
      Type.Union([CustomDataSchema, Type.Null()], {
        description: 'Your own structured key-value data.',
      }),
    ),
    locale: Type.Optional(
      Type.String({
        description: 'Valid IETF BCP 47 short form locale tag. If omitted, defaults to `en`.',
        default: 'en',
      }),
    ),
    import_meta: Type.Optional(
      Type.Union([ImportMetaSchema, Type.Null()], {
        description: 'Import information for this entity. `null` if this entity is not imported.',
      }),
    ),
  },
  {
    ref: 'CustomerCreate',
    additionalProperties: false,
    description: 'Represents a customer entity when creating customers.',
  },
)

export type CustomerCreate = Static<typeof CustomerCreateSchema>

export const CustomerSchema = Type.Object(
  {
    id: CustomerIdSchema,
    name: Type.Union([NameSchema, Type.Null()], {
      description:
        'Full name of this customer. Required when creating transactions where `collection_mode` is `manual` (invoices).',
    }),
    email: EmailSchema,
    marketing_consent: Type.Optional(
      Type.Boolean({
        description:
          'Whether this customer opted into marketing from you. `false` unless customers check the marketing consent box\nwhen using Paddle Checkout. Set automatically by Paddle.',
        default: false,
      }),
    ),
    status: Type.Optional(Type.Intersect([StatusSchema], { default: 'active' })),
    custom_data: Type.Union([CustomDataSchema, Type.Null()], {
      description: 'Your own structured key-value data.',
    }),
    locale: Type.Optional(
      Type.String({
        description: 'Valid IETF BCP 47 short form locale tag. If omitted, defaults to `en`.',
        default: 'en',
      }),
    ),
    created_at: CreatedAtSchema,
    updated_at: UpdatedAtSchema,
    import_meta: Type.Union([ImportMetaSchema, Type.Null()], {
      description: 'Import information for this entity. `null` if this entity is not imported.',
    }),
  },
  { ref: 'Customer', description: 'Represents a customer entity.' },
)

export type Customer = Static<typeof CustomerSchema>

export const TransactionStatusSchema = Type.Union(
  [
    Type.Literal('draft'),
    Type.Literal('ready'),
    Type.Literal('billed'),
    Type.Literal('paid'),
    Type.Literal('completed'),
    Type.Literal('canceled'),
    Type.Literal('past_due'),
  ],
  {
    ref: 'TransactionStatus',
    description:
      'Status of this transaction. You may set a transaction to `billed` or `canceled`, other statuses are set automatically by Paddle. Automatically-collected transactions may return `completed` if payment is captured successfully, or `past_due` if payment failed.',
  },
)

export type TransactionStatus = Static<typeof TransactionStatusSchema>

export const DocumentNumberSchema = Type.String({
  ref: 'DocumentNumber',
  description: 'Document number that is automatically generated by Paddle.',
  examples: ['123-45678'],
  readOnly: true,
})

export type DocumentNumber = Static<typeof DocumentNumberSchema>

export const TransactionItemSchema = Type.Object(
  {
    price: PriceSchema,
    quantity: Type.Integer({ description: 'Quantity of this item on the transaction.' }),
    proration: Type.Union([TransactionItemProrationSchema, Type.Null()], {
      description:
        'How proration was calculated for this item. Populated when a transaction is created from a subscription change, where `proration_billing_mode` was `prorated_immediately` or `prorated_next_billing_period`. Set automatically by Paddle.',
      readOnly: true,
    }),
  },
  { ref: 'TransactionItem' },
)

export type TransactionItem = Static<typeof TransactionItemSchema>

export const TransactionDetailsLineItemSchema = Type.Object(
  {
    price_id: PriceIdSchema,
    quantity: Type.Integer({
      description: 'Quantity of this transaction line item.',
      readOnly: true,
    }),
    proration: Type.Union([TransactionItemProrationSchema, Type.Null()], {
      description:
        'How proration was calculated for this item. Populated when a transaction is created from a subscription change, where `proration_billing_mode` was `prorated_immediately` or `prorated_next_billing_period`. Set automatically by Paddle.',
      readOnly: true,
    }),
    tax_rate: Type.String({
      description: 'Rate used to calculate tax for this transaction line item.',
      examples: ['0.2'],
      readOnly: true,
    }),
    unit_totals: TotalsSchema,
    totals: TotalsSchema,
    product: ProductSchema,
    id: TransactionItemIdSchema,
  },
  { ref: 'TransactionDetailsLineItem' },
)

export type TransactionDetailsLineItem = Static<typeof TransactionDetailsLineItemSchema>

export const TransactionDetailsSchema = Type.Object(
  {
    tax_rates_used: Type.Array(TransactionDetailsTaxRatesUsedItemSchema, {
      description: 'List of tax rates applied for this transaction.',
      readOnly: true,
    }),
    totals: TransactionTotalsSchema,
    adjusted_totals: TransactionTotalsAdjustedSchema,
    payout_totals: Type.Union([TransactionPayoutTotalsSchema, Type.Null()], {
      description:
        'Breakdown of the payout total for a transaction. `null` until the transaction is `completed`. Returned in your payout currency.',
    }),
    adjusted_payout_totals: Type.Union([TransactionPayoutTotalsAdjustedSchema, Type.Null()], {
      description:
        'Breakdown of the payout total for a transaction after adjustments. `null` until the transaction is `completed`.',
    }),
    line_items: Type.Array(TransactionDetailsLineItemSchema, {
      description:
        'Information about line items for this transaction. Different from transaction `items` as they include totals calculated by Paddle. Considered the source of truth for line item totals.',
    }),
  },
  {
    ref: 'TransactionDetails',
    description:
      'Calculated totals for a transaction, including proration, discounts, tax, and currency conversion. Considered the source of truth for totals on a transaction.',
    readOnly: true,
  },
)

export type TransactionDetails = Static<typeof TransactionDetailsSchema>

export const TransactionSchema = Type.Object(
  {
    id: TransactionIdSchema,
    status: TransactionStatusSchema,
    customer_id: Type.Union([CustomerIdSchema, Type.Null()], {
      description: 'Paddle ID of the customer that this transaction is for, prefixed with `ctm_`.',
    }),
    address_id: Type.Union([AddressIdSchema, Type.Null()], {
      description: 'Paddle ID of the address that this transaction is for, prefixed with `add_`.',
    }),
    business_id: Type.Union([BusinessIdSchema, Type.Null()], {
      description: 'Paddle ID of the business that this transaction is for, prefixed with `biz_`.',
    }),
    custom_data: Type.Union([CustomDataSchema, Type.Null()], {
      description: 'Your own structured key-value data.',
    }),
    currency_code: CurrencyCodeSchema,
    origin: PublicTransactionOriginSchema,
    subscription_id: Type.Union([SubscriptionIdSchema, Type.Null()], {
      description:
        'Paddle ID of the subscription that this transaction is for, prefixed with `sub_`.',
    }),
    invoice_id: Type.Union([Type.String(), Type.Null()], {
      description:
        'Paddle ID of the invoice that this transaction is related to, prefixed with `inv_`. Used for compatibility with the Paddle Invoice API, which is now deprecated. This field is scheduled to be removed in the next version of the Paddle API.',
      examples: ['inv_01ghbk4xjn4qdsmstcwzgcgg35'],
      deprecated: true,
      readOnly: true,
    }),
    invoice_number: Type.Union([DocumentNumberSchema, Type.Null()], {
      description:
        'Invoice number for this transaction. Automatically generated by Paddle when you mark a transaction as `billed` where `collection_mode` is `manual`.',
    }),
    collection_mode: Type.Optional(
      Type.Intersect([CollectionModeSchema], {
        default: 'automatic',
        description:
          'How payment is collected for this transaction. `automatic` for checkout, `manual` for invoices.',
      }),
    ),
    discount_id: Type.Union([DiscountIdSchema, Type.Null()], {
      description: 'Paddle ID of the discount applied to this transaction, prefixed with `dsc_`.',
    }),
    billing_details: Type.Union([BillingDetailsSchema, Type.Null()], {
      description: 'Details for invoicing. Required if `collection_mode` is `manual`.',
    }),
    billing_period: Type.Union([TimePeriodSchema, Type.Null()], {
      description:
        'Time period that this transaction is for. Set automatically by Paddle for subscription renewals to describe the period that charges are for.',
    }),
    items: Type.Array(TransactionItemSchema, {
      minItems: 1,
      maxItems: 100,
      description:
        'List of items on this transaction. For calculated totals, use `details.line_items`.',
    }),
    details: TransactionDetailsSchema,
    payments: Type.Array(TransactionPaymentAttemptSchema, {
      description:
        'List of payment attempts for this transaction, including successful payments. Sorted by `created_at` in descending order, so most recent attempts are returned first.',
      readOnly: true,
    }),
    checkout: Type.Union([TransactionCheckoutSchema, Type.Null()]),
    created_at: CreatedAtSchema,
    updated_at: UpdatedAtSchema,
    billed_at: Type.Union([TimestampSchema, Type.Null()], {
      description:
        "RFC 3339 datetime string of when this transaction was marked as `billed`. `null` for transactions that aren't `billed` or `completed`. Set automatically by Paddle.",
      readOnly: true,
    }),
    revised_at: Type.Union([TimestampSchema, Type.Null()], {
      description:
        'RFC 3339 datetime string of when a transaction was revised. Revisions describe an update to customer information for a billed or completed transaction. `null` if not revised. Set automatically by Paddle.',
      readOnly: true,
    }),
  },
  { ref: 'Transaction', description: 'Represents a transaction entity.' },
)

export type Transaction = Static<typeof TransactionSchema>

export const CustomerIncludesSchema = Type.Object(
  {
    id: CustomerIdSchema,
    name: Type.Union([NameSchema, Type.Null()], {
      description:
        'Full name of this customer. Required when creating transactions where `collection_mode` is `manual` (invoices).',
    }),
    email: EmailSchema,
    marketing_consent: Type.Optional(
      Type.Boolean({
        description:
          'Whether this customer opted into marketing from you. `false` unless customers check the marketing consent box\nwhen using Paddle Checkout. Set automatically by Paddle.',
        default: false,
      }),
    ),
    status: Type.Optional(Type.Intersect([StatusSchema], { default: 'active' })),
    custom_data: Type.Union([CustomDataSchema, Type.Null()], {
      description: 'Your own structured key-value data.',
    }),
    locale: Type.Optional(
      Type.String({
        description: 'Valid IETF BCP 47 short form locale tag. If omitted, defaults to `en`.',
        default: 'en',
      }),
    ),
    created_at: CreatedAtSchema,
    updated_at: UpdatedAtSchema,
    import_meta: Type.Union([ImportMetaSchema, Type.Null()], {
      description: 'Import information for this entity. `null` if this entity is not imported.',
    }),
  },
  { ref: 'CustomerIncludes', description: 'Represents a customer entity with included entities.' },
)

export type CustomerIncludes = Static<typeof CustomerIncludesSchema>

export const CustomerUpdateSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Union([NameSchema, Type.Null()], {
        description:
          'Full name of this customer. Required when creating transactions where `collection_mode` is `manual` (invoices).',
      }),
    ),
    email: Type.Optional(EmailSchema),
    marketing_consent: Type.Optional(
      Type.Boolean({
        description:
          'Whether this customer opted into marketing from you. `false` unless customers check the marketing consent box\nwhen using Paddle Checkout. Set automatically by Paddle.',
        default: false,
      }),
    ),
    status: Type.Optional(StatusSchema),
    custom_data: Type.Optional(
      Type.Union([CustomDataSchema, Type.Null()], {
        description: 'Your own structured key-value data.',
      }),
    ),
    locale: Type.Optional(
      Type.String({ description: 'Valid IETF BCP 47 short form locale tag.', default: 'en' }),
    ),
    import_meta: Type.Optional(
      Type.Union([ImportMetaSchema, Type.Null()], {
        description: 'Import information for this entity. `null` if this entity is not imported.',
      }),
    ),
  },
  {
    ref: 'CustomerUpdate',
    additionalProperties: false,
    description: 'Represents a customer entity when updating customers.',
  },
)

export type CustomerUpdate = Static<typeof CustomerUpdateSchema>

export const CustomerBalanceSchema = Type.Object(
  {
    available: Type.String({
      description: 'Total amount of credit available to use.',
      examples: ['200'],
    }),
    reserved: Type.String({
      description: 'Total amount of credit temporarily reserved for `billed` transactions.',
      examples: ['400'],
    }),
    used: Type.String({ description: 'Total amount of credit used.', examples: ['600'] }),
  },
  { ref: 'CustomerBalance' },
)

export type CustomerBalance = Static<typeof CustomerBalanceSchema>

export const CreditBalanceSchema = Type.Object(
  {
    customer_id: CustomerIdSchema,
    currency_code: CurrencyCodeSchema,
    balance: CustomerBalanceSchema,
  },
  { ref: 'CreditBalance', description: 'Represents a credit balance for a customer.' },
)

export type CreditBalance = Static<typeof CreditBalanceSchema>

export const CustomerAuthTokenSchema = Type.String({
  ref: 'CustomerAuthToken',
  description:
    'Authentication token generated by Paddle for this customer. Pass to Paddle.js when opening a checkout to let customers work with saved payment methods.',
  examples: [
    'pca_01hstrngzv6v4ard25jgvywwqq_01hsgrwf0ev6gxm74bp0gebxas_o7scuiadqtvbtspkmbwfnyrvyrq3zig6',
  ],
})

export type CustomerAuthToken = Static<typeof CustomerAuthTokenSchema>

export const CustomerAuthenticationTokenSchema = Type.Object(
  { customer_auth_token: CustomerAuthTokenSchema, expires_at: TimestampSchema },
  {
    ref: 'CustomerAuthenticationToken',
    description: 'Represents a customer authentication token.',
  },
)

export type CustomerAuthenticationToken = Static<typeof CustomerAuthenticationTokenSchema>

export const CustomerPortalSessionIdSchema = Type.String({
  ref: 'CustomerPortalSessionId',
  pattern: '^cpls_[a-z\\d]{26}$',
  description: 'Unique Paddle ID for this customer portal session entity, prefixed with `cpls_`.',
  examples: ['cpls_01h4ge9r64c22exjsx0fy8b48b'],
})

export type CustomerPortalSessionId = Static<typeof CustomerPortalSessionIdSchema>

export const CustomerPortalSessionUrlsGeneralSchema = Type.Object(
  {
    overview: Type.String({
      description: 'Link to the overview page in the customer portal.',
      examples: [
        'https://customer-portal.paddle.com/cpl_01j7zbyqs3vah3aafp4jf62qaw?action=overview&token=',
      ],
    }),
  },
  {
    ref: 'CustomerPortalSessionUrlsGeneral',
    additionalProperties: false,
    description:
      "Authenticated customer portal deep links that aren't associated with a specific entity.",
  },
)

export type CustomerPortalSessionUrlsGeneral = Static<typeof CustomerPortalSessionUrlsGeneralSchema>

export const CustomerPortalSessionUrlsSubscriptionsItemSchema = Type.Object(
  {
    id: SubscriptionIdSchema,
    cancel_subscription: Type.String({
      description:
        'Link to the page for this subscription in the customer portal with the subscription cancellation form pre-opened. Use as part of cancel subscription workflows.',
      examples: [
        'https://customer-portal.paddle.com/cpl_01j7zbyqs3vah3aafp4jf62qaw?action=cancel_subscription&subscription_id=sub_01h04vsc0qhwtsbsxh3422wjs4&token=',
      ],
    }),
    update_subscription_payment_method: Type.String({
      description:
        'Link to the page for this subscription in the customer portal with the payment method update form pre-opened. Use as part of workflows to let customers update their payment details.\n\nIf a manually-collected subscription, opens the overview page for this subscription.',
      examples: [
        'https://customer-portal.paddle.com/cpl_01j7zbyqs3vah3aafp4jf62qaw?action=update_subscription_payment_method&subscription_id=sub_01h04vsc0qhwtsbsxh3422wjs4&token=',
      ],
    }),
    view_subscription: Type.String({
      description:
        'Link to the page for this subscription in the customer portal, with no form pre-opened. Use to let customers manage the subscription themselves rather than sending them into one specific action.',
      examples: [
        'https://customer-portal.paddle.com/cpl_01j7zbyqs3vah3aafp4jf62qaw?action=view_subscription&subscription_id=sub_01h04vsc0qhwtsbsxh3422wjs4&token=',
      ],
    }),
  },
  { ref: 'CustomerPortalSessionUrlsSubscriptionsItem', additionalProperties: false },
)

export type CustomerPortalSessionUrlsSubscriptionsItem = Static<
  typeof CustomerPortalSessionUrlsSubscriptionsItemSchema
>

export const CustomerPortalSessionUrlsSchema = Type.Object(
  {
    general: CustomerPortalSessionUrlsGeneralSchema,
    subscriptions: Type.Optional(
      Type.Array(CustomerPortalSessionUrlsSubscriptionsItemSchema, {
        maxItems: 25,
        description:
          'List of generated authenticated customer portal deep links for the subscriptions passed in the `subscription_ids` array in the request.\n\nIf subscriptions are paused or canceled, links open the overview page for a subscription.\n\nEmpty if no subscriptions passed in the request.',
      }),
    ),
  },
  {
    ref: 'CustomerPortalSessionUrls',
    additionalProperties: false,
    description:
      "Authenticated customer portal deep links. For security, the `token` appended to each link is temporary. You shouldn't store these links.",
  },
)

export type CustomerPortalSessionUrls = Static<typeof CustomerPortalSessionUrlsSchema>

export const CustomerPortalSessionSchema = Type.Object(
  {
    id: CustomerPortalSessionIdSchema,
    customer_id: CustomerIdSchema,
    urls: CustomerPortalSessionUrlsSchema,
    created_at: TimestampSchema,
  },
  {
    ref: 'CustomerPortalSession',
    additionalProperties: false,
    description: 'Represents a customer portal session.',
  },
)

export type CustomerPortalSession = Static<typeof CustomerPortalSessionSchema>

export const CustomerPortalSessionCreateSchema = Type.Object(
  {
    subscription_ids: Type.Optional(
      Type.Array(SubscriptionIdSchema, {
        maxItems: 25,
        uniqueItems: true,
        description:
          'List of subscriptions to create authenticated customer portal deep links for.',
      }),
    ),
  },
  {
    ref: 'CustomerPortalSessionCreate',
    additionalProperties: false,
    description: 'Represents a customer portal session creation request.',
  },
)

export type CustomerPortalSessionCreate = Static<typeof CustomerPortalSessionCreateSchema>

export const DiscountGroupSchema = Type.Object(
  {
    id: DiscountGroupIdSchema,
    name: Type.String({
      minLength: 1,
      maxLength: 500,
      description:
        'Unique name of this discount group, typically something short and memorable for categorization. Not shown to customers.',
    }),
    status: StatusSchema,
    created_at: CreatedAtSchema,
    updated_at: UpdatedAtSchema,
    import_meta: Type.Union([ImportMetaSchema, Type.Null()], {
      description: 'Import information for this entity. `null` if this entity is not imported.',
    }),
  },
  { ref: 'DiscountGroup', description: 'Represents a discount group entity.' },
)

export type DiscountGroup = Static<typeof DiscountGroupSchema>

export const DiscountGroupCreateSchema = Type.Object(
  {
    name: Type.String({
      minLength: 1,
      maxLength: 500,
      description:
        'Name of this discount group, typically something short and memorable for categorization. Not shown to customers.',
    }),
  },
  {
    ref: 'DiscountGroupCreate',
    additionalProperties: false,
    description: 'Represents a discount group entity when creating discount groups.',
  },
)

export type DiscountGroupCreate = Static<typeof DiscountGroupCreateSchema>

export const DiscountGroupUpdateSchema = Type.Object(
  {
    status: Type.Optional(StatusSchema),
    name: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 500,
        description:
          'Name of this discount group, typically something short and memorable for categorization. Not shown to customers.',
      }),
    ),
  },
  {
    ref: 'DiscountGroupUpdate',
    additionalProperties: false,
    description: 'Represents a discount group entity when updating discount groups.',
  },
)

export type DiscountGroupUpdate = Static<typeof DiscountGroupUpdateSchema>

export const DiscountCreateSchema = Type.Object(
  {
    id: Type.Optional(DiscountIdSchema),
    status: Type.Optional(
      Type.Intersect([DiscountStatusSchema], { default: 'active', readOnly: true }),
    ),
    description: Type.String({
      minLength: 1,
      maxLength: 500,
      description:
        'Short description for this discount for your reference. Not shown to customers.',
    }),
    enabled_for_checkout: Type.Optional(
      Type.Boolean({
        description:
          'Whether this discount can be redeemed by customers at checkout (`true`) or not (`false`).',
        default: true,
      }),
    ),
    code: Type.Optional(
      Type.Union([DiscountCodeSchema, Type.Null()], {
        description:
          'Unique code that customers can use to redeem this discount at checkout. Use letters and numbers only, up to 32 characters. Not case-sensitive.\n\nIf omitted and `enabled_for_checkout` is `true`, Paddle generates a random 10-character code.',
      }),
    ),
    type: DiscountTypeSchema,
    mode: Type.Optional(
      Type.Intersect([DiscountModeSchema], {
        default: 'standard',
        description:
          'Discount mode. Standard discounts are considered part of your catalog and are shown in the Paddle dashboard. If omitted, defaults to `standard`.',
      }),
    ),
    amount: Type.String({
      description:
        'Amount to discount by. For `percentage` discounts, must be an amount between `0.01` and `100`. For `flat` and `flat_per_seat` discounts, amount in the lowest denomination for a currency.',
    }),
    currency_code: Type.Optional(
      Type.Union([CurrencyCodeSchema, Type.Null()], {
        description:
          'Supported three-letter ISO 4217 currency code. Required where discount type is `flat` or `flat_per_seat`.',
      }),
    ),
    recur: Type.Optional(
      Type.Boolean({
        description:
          'Whether this discount applies for multiple subscription billing periods (`true`) or not (`false`). If omitted, defaults to `false`.',
        default: false,
      }),
    ),
    maximum_recurring_intervals: Type.Optional(
      Type.Union([Type.Integer(), Type.Null()], {
        description:
          "Number of subscription billing periods that this discount recurs for. Requires `recur`. `null` if this discount recurs forever.\n\nSubscription renewals, midcycle changes, and one-time charges billed to a subscription aren't considered a redemption. `times_used` is not incremented in these cases.",
      }),
    ),
    usage_limit: Type.Optional(
      Type.Union([Type.Integer(), Type.Null()], {
        description:
          "Maximum number of times this discount can be redeemed. This is an overall limit for this discount, rather than a per-customer limit. `null` if this discount can be redeemed an unlimited amount of times.\n\nPaddle counts a usage as a redemption on a checkout, transaction, or the initial application against a subscription. Transactions created for subscription renewals, midcycle changes, and one-time charges aren't considered a redemption.\n\nPaddle checks this limit when a discount is applied to a checkout or transaction, comparing it against `times_used` at that moment. As `times_used` only increments when a transaction completes, checkouts that are open at the same time can each pass this check, so in some cases a discount may be redeemed more times than this limit allows.",
      }),
    ),
    restrict_to: Type.Optional(
      Type.Union([Type.Array(DiscountRestrictToSchema), Type.Null()], {
        description:
          'Product or price IDs that this discount is for. When including a product ID, all prices for that product can be discounted. `null` if this discount applies to all products and prices.',
      }),
    ),
    expires_at: Type.Optional(
      Type.Union([TimestampSchema, Type.Null()], {
        description:
          "RFC 3339 datetime string of when this discount expires. Discount can no longer be redeemed after this date has elapsed. `null` if this discount can be redeemed forever.\n\nExpired discounts can't be redeemed against transactions or checkouts, but can be applied when updating subscriptions.",
      }),
    ),
    custom_data: Type.Optional(
      Type.Union([CustomDataSchema, Type.Null()], {
        description: 'Your own structured key-value data.',
      }),
    ),
    times_used: Type.Optional(
      Type.Integer({
        description:
          "How many times this discount has been redeemed. Automatically incremented by Paddle.\n\nPaddle counts a usage as a redemption on a checkout, transaction, or subscription. Transactions created for subscription renewals, midcycle changes, and one-time charges aren't considered a redemption.\n\nIncremented when a transaction completes, rather than when a discount is applied to a checkout. See `usage_limit` for how this affects enforcement of the limit.",
        readOnly: true,
      }),
    ),
    created_at: Type.Optional(CreatedAtSchema),
    updated_at: Type.Optional(UpdatedAtSchema),
    discount_group_id: Type.Optional(
      Type.Union([DiscountGroupIdSchema, Type.Null()], {
        description:
          'Paddle ID for the discount group related to this discount, prefixed with `dsg_`. `null` if not in a discount group.',
      }),
    ),
    import_meta: Type.Optional(
      Type.Union([ImportMetaSchema, Type.Null()], {
        description: 'Import information for this entity. `null` if this entity is not imported.',
      }),
    ),
  },
  {
    ref: 'DiscountCreate',
    additionalProperties: false,
    description: 'Represents a discount entity when creating discounts.',
  },
)

export type DiscountCreate = Static<typeof DiscountCreateSchema>

export const DiscountIncludeEnumSchema = Type.Literal('discount_group', {
  ref: 'DiscountIncludeEnum',
})

export type DiscountIncludeEnum = Static<typeof DiscountIncludeEnumSchema>

export const DiscountStatusQueryEnumSchema = Type.Union(
  [Type.Literal('active'), Type.Literal('archived')],
  { ref: 'DiscountStatusQueryEnum', description: 'Whether this entity can be used in Paddle.' },
)

export type DiscountStatusQueryEnum = Static<typeof DiscountStatusQueryEnumSchema>

export const DiscountModeQueryEnumSchema = Type.Union(
  [Type.Literal('standard'), Type.Literal('custom')],
  { ref: 'DiscountModeQueryEnum' },
)

export type DiscountModeQueryEnum = Static<typeof DiscountModeQueryEnumSchema>

export const DiscountIncludesSchema = Type.Object(
  {
    id: DiscountIdSchema,
    status: Type.Optional(Type.Intersect([DiscountStatusSchema], { default: 'active' })),
    description: Type.String({
      minLength: 1,
      maxLength: 500,
      description:
        'Short description for this discount for your reference. Not shown to customers.',
    }),
    enabled_for_checkout: Type.Optional(
      Type.Boolean({
        description:
          'Whether this discount can be redeemed by customers at checkout (`true`) or not (`false`).',
        default: true,
      }),
    ),
    code: Type.Union([DiscountCodeSchema, Type.Null()], {
      description:
        'Unique code that customers can use to redeem this discount at checkout. Not case-sensitive.',
    }),
    type: DiscountTypeSchema,
    mode: Type.Optional(Type.Intersect([DiscountModeSchema], { default: 'standard' })),
    amount: Type.String({
      description:
        'Amount to discount by. For `percentage` discounts, must be an amount between `0.01` and `100`. For `flat` and `flat_per_seat` discounts, amount in the lowest denomination for a currency.',
    }),
    currency_code: Type.Union([CurrencyCodeSchema, Type.Null()], {
      description:
        'Supported three-letter ISO 4217 currency code. Required where discount type is `flat` or `flat_per_seat`.',
    }),
    recur: Type.Optional(
      Type.Boolean({
        description:
          'Whether this discount applies for multiple subscription billing periods (`true`) or not (`false`).',
        default: false,
      }),
    ),
    maximum_recurring_intervals: Type.Union([Type.Integer(), Type.Null()], {
      description:
        "Number of subscription billing periods that this discount recurs for. Requires `recur`. `null` if this discount recurs forever.\n\nSubscription renewals, midcycle changes, and one-time charges billed to a subscription aren't considered a redemption. `times_used` is not incremented in these cases.",
    }),
    usage_limit: Type.Union([Type.Integer(), Type.Null()], {
      description:
        "Maximum number of times this discount can be redeemed. This is an overall limit for this discount, rather than a per-customer limit. `null` if this discount can be redeemed an unlimited amount of times.\n\nPaddle counts a usage as a redemption on a checkout, transaction, or the initial application against a subscription. Transactions created for subscription renewals, midcycle changes, and one-time charges aren't considered a redemption.\n\nPaddle checks this limit when a discount is applied to a checkout or transaction, comparing it against `times_used` at that moment. As `times_used` only increments when a transaction completes, checkouts that are open at the same time can each pass this check, so in some cases a discount may be redeemed more times than this limit allows.",
    }),
    restrict_to: Type.Union([Type.Array(DiscountRestrictToSchema), Type.Null()], {
      description:
        'Product or price IDs that this discount is for. When including a product ID, all prices for that product can be discounted. `null` if this discount applies to all products and prices.',
    }),
    expires_at: Type.Union([TimestampSchema, Type.Null()], {
      description:
        "RFC 3339 datetime string of when this discount expires. Discount can no longer be redeemed after this date has elapsed. `null` if this discount can be redeemed forever.\n\nExpired discounts can't be redeemed against transactions or checkouts, but can be applied when updating subscriptions.",
    }),
    custom_data: Type.Union([CustomDataSchema, Type.Null()]),
    times_used: Type.Integer({
      description:
        "How many times this discount has been redeemed. Automatically incremented by Paddle.\n\nPaddle counts a usage as a redemption on a checkout, transaction, or subscription. Transactions created for subscription renewals, midcycle changes, and one-time charges aren't considered a redemption.\n\nIncremented when a transaction completes, rather than when a discount is applied to a checkout. See `usage_limit` for how this affects enforcement of the limit.",
      readOnly: true,
    }),
    discount_group_id: Type.Union([DiscountGroupIdSchema, Type.Null()], {
      description:
        'Paddle ID for the discount group related to this discount, prefixed with `dsg_`. `null` if not in a discount group.',
    }),
    created_at: CreatedAtSchema,
    updated_at: UpdatedAtSchema,
    import_meta: Type.Union([ImportMetaSchema, Type.Null()], {
      description: 'Import information for this entity. `null` if this entity is not imported.',
    }),
    discount_group: Type.Optional(DiscountGroupSchema),
  },
  { ref: 'DiscountIncludes', description: 'Represents a discount entity with included entities.' },
)

export type DiscountIncludes = Static<typeof DiscountIncludesSchema>

export const DiscountSchema = Type.Object(
  {
    id: DiscountIdSchema,
    status: Type.Optional(Type.Intersect([DiscountStatusSchema], { default: 'active' })),
    description: Type.String({
      minLength: 1,
      maxLength: 500,
      description:
        'Short description for this discount for your reference. Not shown to customers.',
    }),
    enabled_for_checkout: Type.Optional(
      Type.Boolean({
        description:
          'Whether this discount can be redeemed by customers at checkout (`true`) or not (`false`).',
        default: true,
      }),
    ),
    code: Type.Union([DiscountCodeSchema, Type.Null()], {
      description:
        'Unique code that customers can use to redeem this discount at checkout. Not case-sensitive.',
    }),
    type: DiscountTypeSchema,
    mode: Type.Optional(Type.Intersect([DiscountModeSchema], { default: 'standard' })),
    amount: Type.String({
      description:
        'Amount to discount by. For `percentage` discounts, must be an amount between `0.01` and `100`. For `flat` and `flat_per_seat` discounts, amount in the lowest denomination for a currency.',
    }),
    currency_code: Type.Union([CurrencyCodeSchema, Type.Null()], {
      description:
        'Supported three-letter ISO 4217 currency code. Required where discount type is `flat` or `flat_per_seat`.',
    }),
    recur: Type.Optional(
      Type.Boolean({
        description:
          'Whether this discount applies for multiple subscription billing periods (`true`) or not (`false`).',
        default: false,
      }),
    ),
    maximum_recurring_intervals: Type.Union([Type.Integer(), Type.Null()], {
      description:
        "Number of subscription billing periods that this discount recurs for. Requires `recur`. `null` if this discount recurs forever.\n\nSubscription renewals, midcycle changes, and one-time charges billed to a subscription aren't considered a redemption. `times_used` is not incremented in these cases.",
    }),
    usage_limit: Type.Union([Type.Integer(), Type.Null()], {
      description:
        "Maximum number of times this discount can be redeemed. This is an overall limit for this discount, rather than a per-customer limit. `null` if this discount can be redeemed an unlimited amount of times.\n\nPaddle counts a usage as a redemption on a checkout, transaction, or the initial application against a subscription. Transactions created for subscription renewals, midcycle changes, and one-time charges aren't considered a redemption.\n\nPaddle checks this limit when a discount is applied to a checkout or transaction, comparing it against `times_used` at that moment. As `times_used` only increments when a transaction completes, checkouts that are open at the same time can each pass this check, so in some cases a discount may be redeemed more times than this limit allows.",
    }),
    restrict_to: Type.Union([Type.Array(DiscountRestrictToSchema), Type.Null()], {
      description:
        'Product or price IDs that this discount is for. When including a product ID, all prices for that product can be discounted. `null` if this discount applies to all products and prices.',
    }),
    expires_at: Type.Union([TimestampSchema, Type.Null()], {
      description:
        "RFC 3339 datetime string of when this discount expires. Discount can no longer be redeemed after this date has elapsed. `null` if this discount can be redeemed forever.\n\nExpired discounts can't be redeemed against transactions or checkouts, but can be applied when updating subscriptions.",
    }),
    custom_data: Type.Union([CustomDataSchema, Type.Null()]),
    times_used: Type.Integer({
      description:
        "How many times this discount has been redeemed. Automatically incremented by Paddle.\n\nPaddle counts a usage as a redemption on a checkout, transaction, or subscription. Transactions created for subscription renewals, midcycle changes, and one-time charges aren't considered a redemption.\n\nIncremented when a transaction completes, rather than when a discount is applied to a checkout. See `usage_limit` for how this affects enforcement of the limit.",
      readOnly: true,
    }),
    discount_group_id: Type.Union([DiscountGroupIdSchema, Type.Null()], {
      description:
        'Paddle ID for the discount group related to this discount, prefixed with `dsg_`. `null` if not in a discount group.',
    }),
    created_at: CreatedAtSchema,
    updated_at: UpdatedAtSchema,
    import_meta: Type.Union([ImportMetaSchema, Type.Null()], {
      description: 'Import information for this entity. `null` if this entity is not imported.',
    }),
  },
  { ref: 'Discount', description: 'Represents a discount entity.' },
)

export type Discount = Static<typeof DiscountSchema>

export const DiscountUpdateSchema = Type.Object(
  {
    id: Type.Optional(DiscountIdSchema),
    status: Type.Optional(DiscountStatusSchema),
    description: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 500,
        description:
          'Short description for this discount for your reference. Not shown to customers.',
      }),
    ),
    enabled_for_checkout: Type.Optional(
      Type.Boolean({
        description:
          'Whether this discount can be redeemed by customers at checkout (`true`) or not (`false`).',
        default: true,
      }),
    ),
    code: Type.Optional(
      Type.Union([DiscountCodeSchema, Type.Null()], {
        description:
          'Unique code that customers can use to redeem this discount at checkout. Not case-sensitive.',
      }),
    ),
    type: Type.Optional(DiscountTypeSchema),
    mode: Type.Optional(
      Type.Intersect([DiscountModeSchema], {
        default: 'standard',
        description:
          'Discount mode. Standard discounts are considered part of your catalog and are shown in the Paddle dashboard.',
      }),
    ),
    amount: Type.Optional(
      Type.String({
        description:
          'Amount to discount by. For `percentage` discounts, must be an amount between `0.01` and `100`. For `flat` and `flat_per_seat` discounts, amount in the lowest denomination for a currency.',
      }),
    ),
    currency_code: Type.Optional(
      Type.Union([CurrencyCodeSchema, Type.Null()], {
        description:
          'Supported three-letter ISO 4217 currency code. Required where discount type is `flat` or `flat_per_seat`.',
      }),
    ),
    recur: Type.Optional(
      Type.Boolean({
        description:
          'Whether this discount applies for multiple subscription billing periods (`true`) or not (`false`).',
        default: false,
      }),
    ),
    maximum_recurring_intervals: Type.Optional(
      Type.Union([Type.Integer(), Type.Null()], {
        description:
          "Number of subscription billing periods that this discount recurs for. Requires `recur`. `null` if this discount recurs forever.\n\nSubscription renewals, midcycle changes, and one-time charges billed to a subscription aren't considered a redemption. `times_used` is not incremented in these cases.",
      }),
    ),
    usage_limit: Type.Optional(
      Type.Union([Type.Integer(), Type.Null()], {
        description:
          "Maximum number of times this discount can be redeemed. This is an overall limit for this discount, rather than a per-customer limit. `null` if this discount can be redeemed an unlimited amount of times.\n\nPaddle counts a usage as a redemption on a checkout, transaction, or the initial application against a subscription. Transactions created for subscription renewals, midcycle changes, and one-time charges aren't considered a redemption.\n\nPaddle checks this limit when a discount is applied to a checkout or transaction, comparing it against `times_used` at that moment. As `times_used` only increments when a transaction completes, checkouts that are open at the same time can each pass this check, so in some cases a discount may be redeemed more times than this limit allows.",
      }),
    ),
    restrict_to: Type.Optional(
      Type.Union([Type.Array(DiscountRestrictToSchema), Type.Null()], {
        description:
          'Product or price IDs that this discount is for. When including a product ID, all prices for that product can be discounted. `null` if this discount applies to all products and prices.',
      }),
    ),
    expires_at: Type.Optional(
      Type.Union([TimestampSchema, Type.Null()], {
        description:
          "RFC 3339 datetime string of when this discount expires. Discount can no longer be redeemed after this date has elapsed. `null` if this discount can be redeemed forever.\n\nExpired discounts can't be redeemed against transactions or checkouts, but can be applied when updating subscriptions.",
      }),
    ),
    custom_data: Type.Optional(
      Type.Union([CustomDataSchema, Type.Null()], {
        description: 'Your own structured key-value data.',
      }),
    ),
    times_used: Type.Optional(
      Type.Integer({
        description:
          "How many times this discount has been redeemed. Automatically incremented by Paddle.\n\nPaddle counts a usage as a redemption on a checkout, transaction, or subscription. Transactions created for subscription renewals, midcycle changes, and one-time charges aren't considered a redemption.\n\nIncremented when a transaction completes, rather than when a discount is applied to a checkout. See `usage_limit` for how this affects enforcement of the limit.",
        readOnly: true,
      }),
    ),
    created_at: Type.Optional(CreatedAtSchema),
    updated_at: Type.Optional(UpdatedAtSchema),
    discount_group_id: Type.Optional(
      Type.Union([DiscountGroupIdSchema, Type.Null()], {
        description:
          'Paddle ID for the discount group related to this discount, prefixed with `dsg_`. `null` if not in a discount group.',
      }),
    ),
    import_meta: Type.Optional(
      Type.Union([ImportMetaSchema, Type.Null()], {
        description: 'Import information for this entity. `null` if this entity is not imported.',
      }),
    ),
  },
  {
    ref: 'DiscountUpdate',
    additionalProperties: false,
    description: 'Represents a discount entity when updating discounts.',
  },
)

export type DiscountUpdate = Static<typeof DiscountUpdateSchema>

export const EventTypeNameSchema = Type.Union(
  [
    Type.Literal('address.created'),
    Type.Literal('address.imported'),
    Type.Literal('address.updated'),
    Type.Literal('adjustment.created'),
    Type.Literal('adjustment.updated'),
    Type.Literal('api_key.created'),
    Type.Literal('api_key.expired'),
    Type.Literal('api_key.expiring'),
    Type.Literal('api_key.revoked'),
    Type.Literal('api_key.updated'),
    Type.Literal('api_key_exposure.created'),
    Type.Literal('business.created'),
    Type.Literal('business.imported'),
    Type.Literal('business.updated'),
    Type.Literal('client_token.created'),
    Type.Literal('client_token.revoked'),
    Type.Literal('client_token.updated'),
    Type.Literal('customer.created'),
    Type.Literal('customer.imported'),
    Type.Literal('customer.updated'),
    Type.Literal('discount.created'),
    Type.Literal('discount.imported'),
    Type.Literal('discount.updated'),
    Type.Literal('discount_group.created'),
    Type.Literal('discount_group.updated'),
    Type.Literal('payment_method.saved'),
    Type.Literal('payment_method.deleted'),
    Type.Literal('payout.created'),
    Type.Literal('payout.paid'),
    Type.Literal('price.created'),
    Type.Literal('price.imported'),
    Type.Literal('price.updated'),
    Type.Literal('product.created'),
    Type.Literal('product.imported'),
    Type.Literal('product.updated'),
    Type.Literal('report.created'),
    Type.Literal('report.updated'),
    Type.Literal('subscription.activated'),
    Type.Literal('subscription.canceled'),
    Type.Literal('subscription.created'),
    Type.Literal('subscription.imported'),
    Type.Literal('subscription.past_due'),
    Type.Literal('subscription.paused'),
    Type.Literal('subscription.resumed'),
    Type.Literal('subscription.trialing'),
    Type.Literal('subscription.updated'),
    Type.Literal('transaction.billed'),
    Type.Literal('transaction.canceled'),
    Type.Literal('transaction.completed'),
    Type.Literal('transaction.created'),
    Type.Literal('transaction.paid'),
    Type.Literal('transaction.past_due'),
    Type.Literal('transaction.payment_failed'),
    Type.Literal('transaction.ready'),
    Type.Literal('transaction.revised'),
    Type.Literal('transaction.updated'),
  ],
  {
    ref: 'EventTypeName',
    description: 'Type of event sent by Paddle, in the format `entity.event_type`.',
  },
)

export type EventTypeName = Static<typeof EventTypeNameSchema>

export const EventTypeSchema = Type.Object(
  {
    name: EventTypeNameSchema,
    description: Type.String({
      description: 'Short description of this event type.',
      examples: ['The subscription.created alert is fired when a new subscription is created.'],
      readOnly: true,
    }),
    group: Type.String({
      description: 'Group for this event type. Typically the entity that this event relates to.',
      examples: ['Subscriptions'],
      readOnly: true,
    }),
    available_versions: Type.Array(Type.Integer(), {
      description: 'List of API versions that this event type supports.',
      readOnly: true,
    }),
  },
  { ref: 'EventType', description: 'Represents an event type.' },
)

export type EventType = Static<typeof EventTypeSchema>

export const EventDataSchema = Type.Object(
  {},
  {
    ref: 'EventData',
    unevaluatedProperties: Type.Any(),
    description: 'New or changed entity.',
    readOnly: true,
  },
)

export type EventData = Static<typeof EventDataSchema>

export const EventSchema = Type.Object(
  {
    event_id: EventIdSchema,
    event_type: EventTypeNameSchema,
    occurred_at: TimestampSchema,
    data: EventDataSchema,
  },
  { ref: 'Event', description: 'Represents an event entity.' },
)

export type Event = Static<typeof EventSchema>

export const AddressPreviewSchema = Type.Object(
  {
    postal_code: Type.Union([Type.String(), Type.Null()], {
      description:
        'ZIP or postal code of this address. Include for more accurate tax calculations.',
      examples: ['11105-1803'],
    }),
    country_code: CountryCodeSchema,
  },
  { ref: 'AddressPreview', description: 'Represents an address entity when previewing addresses.' },
)

export type AddressPreview = Static<typeof AddressPreviewSchema>

export const PriceTrialDurationCreateSchema = Type.Object(
  {
    interval: DurationIntervalSchema,
    frequency: Type.Integer({ minimum: 1, description: 'Amount of time.' }),
    requires_payment_method: Type.Optional(
      Type.Intersect([PriceRequiresPaymentMethodSchema], { default: true }),
    ),
    unit_price: Type.Optional(
      Type.Union([MoneyOptionalCurrencySchema, Type.Null()], {
        description:
          'Trial price. Customers are billed this amount for the duration of the trial period. Applies to all customers except those in countries with `unit_price_overrides`. If `null`, customers are not charged during the trial.',
      }),
    ),
    unit_price_overrides: Type.Optional(
      Type.Array(PriceTrialUnitPriceOverrideSchema, {
        maxItems: 250,
        description:
          'List of unit price overrides for trial pricing. Use to override base trial price with a custom trial price and currency for a country or group of countries.',
      }),
    ),
  },
  { ref: 'PriceTrialDurationCreate' },
)

export type PriceTrialDurationCreate = Static<typeof PriceTrialDurationCreateSchema>

export const TransactionPriceCreateWithProductIdSchema = Type.Object(
  {
    description: Type.String({
      minLength: 2,
      maxLength: 500,
      description:
        'Internal description for this price, not shown to customers. Typically notes for your team.',
    }),
    name: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          'Name of this price, shown to customers at checkout and on invoices. Typically describes how often the related product bills.',
      }),
    ),
    billing_cycle: Type.Optional(
      Type.Union([DurationSchema, Type.Null()], {
        description:
          'How often this price should be charged. `null` if price is non-recurring (one-time).',
      }),
    ),
    trial_period: Type.Optional(
      Type.Union([PriceTrialDurationCreateSchema, Type.Null()], {
        description:
          'Trial period for the product related to this price. The billing cycle begins once the trial period is over. `null` for no trial period. Requires `billing_cycle`.',
      }),
    ),
    tax_mode: Type.Optional(Type.Intersect([TaxModeSchema], { default: 'account_setting' })),
    unit_price: MoneySchema,
    unit_price_overrides: Type.Optional(
      Type.Array(UnitPriceOverrideSchema, {
        maxItems: 250,
        description:
          'List of unit price overrides. Use to override the base price with a custom price and currency for a country or group of countries.',
      }),
    ),
    quantity: Type.Optional(PriceQuantitySchema),
    custom_data: Type.Optional(
      Type.Union([CustomDataSchema, Type.Null()], {
        description: 'Your own structured key-value data.',
      }),
    ),
    product_id: ProductIdSchema,
  },
  { ref: 'TransactionPriceCreateWithProductId' },
)

export type TransactionPriceCreateWithProductId = Static<
  typeof TransactionPriceCreateWithProductIdSchema
>

export const IpAddressResponseDataSchema = Type.Object(
  { ipv4_cidrs: Type.Array(Type.String(), { description: 'List of Paddle IPv4 CIDRs.' }) },
  { ref: 'IpAddressResponseData' },
)

export type IpAddressResponseData = Static<typeof IpAddressResponseDataSchema>

export const IpAddressResponseSchema = Type.Object(
  { data: IpAddressResponseDataSchema, meta: MetaSchema },
  { ref: 'IpAddressResponse' },
)

export type IpAddressResponse = Static<typeof IpAddressResponseSchema>

export const MetricEntitySchema = Type.Union(
  [
    Type.Literal('transactions.completed'),
    Type.Literal('adjustments.refunds'),
    Type.Literal('adjustments.chargebacks'),
    Type.Literal('checkouts'),
    Type.Literal('subscriptions'),
  ],
  {
    ref: 'MetricEntity',
    description:
      "Entity name for a queryable Explore metric. Pass it as the `entity` when you query.\n\n`subscriptions` isn't available in sandbox, where it's treated as `unknown_entity`.",
  },
)

export type MetricEntity = Static<typeof MetricEntitySchema>

export const MetricsBucketIntervalSchema = Type.Union(
  [Type.Literal('day'), Type.Literal('week'), Type.Literal('month')],
  {
    ref: 'MetricsBucketInterval',
    description:
      'Interval that a metric query is bucketed by. Buckets are UTC, and weeks start on Monday.',
  },
)

export type MetricsBucketInterval = Static<typeof MetricsBucketIntervalSchema>

export const MetricEntityTimeDimensionSchema = Type.Object(
  {
    intervals: Type.Array(MetricsBucketIntervalSchema, {
      description: "Allowed grouping intervals for the metric's time dimension.",
    }),
    max_lookback_days: Type.Integer({
      description: 'Maximum supported look-back window, in days, when querying this metric.',
      examples: [1096],
    }),
  },
  {
    ref: 'MetricEntityTimeDimension',
    description: "The metric's time axis and the bucketing it allows when querying.",
  },
)

export type MetricEntityTimeDimension = Static<typeof MetricEntityTimeDimensionSchema>

export const MetricsFieldTypeSchema = Type.Union(
  [
    Type.Literal('string'),
    Type.Literal('integer'),
    Type.Literal('decimal'),
    Type.Literal('currency'),
  ],
  {
    ref: 'MetricsFieldType',
    description:
      'Value type of a metrics field, whether a dimension or a measure. Numeric values are returned as strings to preserve precision.',
  },
)

export type MetricsFieldType = Static<typeof MetricsFieldTypeSchema>

export const MetricsFilterOperatorSchema = Type.Literal('in', {
  ref: 'MetricsFilterOperator',
  description:
    "Filter operator for a metric query. Each entity lists the operators valid for each dimension, and an operator that isn't valid for a field returns `invalid_operator`. Only `in` is supported.",
})

export type MetricsFilterOperator = Static<typeof MetricsFilterOperatorSchema>

export const MetricEntityDimensionSchema = Type.Object(
  {
    name: Type.String({ description: 'Dimension identifier.', examples: ['country'] }),
    type: MetricsFieldTypeSchema,
    filter_ops: Type.Array(MetricsFilterOperatorSchema, {
      description: 'Filter operators supported for this dimension.',
    }),
    multi_valued: Type.Optional(
      Type.Boolean({
        description:
          'Whether the dimension can hold more than one value per record. When `true`, a single record can appear under more than one value, so a breakdown on this dimension can total more than the figure with no breakdown applied. `false` if omitted.',
        default: false,
      }),
    ),
  },
  {
    ref: 'MetricEntityDimension',
    description: 'A dimension field available to group and filter a metric by.',
  },
)

export type MetricEntityDimension = Static<typeof MetricEntityDimensionSchema>

export const MetricsAggregationSchema = Type.Union(
  [Type.Literal('count'), Type.Literal('count_distinct'), Type.Literal('sum')],
  {
    ref: 'MetricsAggregation',
    description:
      "Aggregation applied to a measure field. Each entity defines which aggregations are allowed for each field. An aggregation that isn't allowed returns `invalid_aggregation`.",
  },
)

export type MetricsAggregation = Static<typeof MetricsAggregationSchema>

export const MetricEntityMeasureSchema = Type.Object(
  {
    name: Type.String({ description: 'Measure identifier.', examples: ['gross_revenue'] }),
    type: MetricsFieldTypeSchema,
    aggs: Type.Union([Type.Array(MetricsAggregationSchema), Type.Null()], {
      description:
        'Allowed aggregations for this measure. `null` means the field is returned as-is and cannot be aggregated.',
    }),
  },
  {
    ref: 'MetricEntityMeasure',
    description: 'A measure field you can select and aggregate when querying this entity.',
  },
)

export type MetricEntityMeasure = Static<typeof MetricEntityMeasureSchema>

export const MetricEntityDefinitionSchema = Type.Object(
  {
    entity: MetricEntitySchema,
    time_dimension: MetricEntityTimeDimensionSchema,
    dimensions: Type.Array(MetricEntityDimensionSchema, {
      description: 'Dimensions available to group and filter this metric by.',
    }),
    measures: Type.Array(MetricEntityMeasureSchema, {
      description: 'Measures available to select and aggregate.',
    }),
  },
  {
    ref: 'MetricEntityDefinition',
    description: 'Metadata describing a single queryable metric entity.',
  },
)

export type MetricEntityDefinition = Static<typeof MetricEntityDefinitionSchema>

export const MetricsExploreCursorSchema = Type.String({
  ref: 'MetricsExploreCursor',
  description:
    'Base64-encoded pagination cursor returned in `meta.pagination.next`. Send it back unchanged as the `after` query parameter, along with the same request body, to get the next page. A cursor is only valid for the query that produced it. It expires after an hour, extended each time you use it, up to a maximum of 24 hours.',
})

export type MetricsExploreCursor = Static<typeof MetricsExploreCursorSchema>

export const MetricsExploreFieldDimensionSchema = Type.Object(
  {
    name: Type.String({
      description: "Dimension identifier. Matches the keys in each series' `dimensions` map.",
      examples: ['country'],
    }),
    type: MetricsFieldTypeSchema,
  },
  {
    ref: 'MetricsExploreFieldDimension',
    description: 'Describes one dimension field, in the same order as the request `dimensions`.',
  },
)

export type MetricsExploreFieldDimension = Static<typeof MetricsExploreFieldDimensionSchema>

export const MetricsExploreFieldMeasureSchema = Type.Object(
  {
    name: Type.String({
      description:
        "Generated measure name: `{agg}_{field}` (e.g. `sum_gross_revenue`), or just `{field}` for derived measures (e.g. `mrr`, `checkout_conversion`). Matches the keys in each datapoint's `measures` map.",
      examples: ['sum_gross_revenue'],
    }),
    type: MetricsFieldTypeSchema,
    field: Type.Optional(
      Type.String({
        description: 'Measure field this column was computed from. Omitted for derived measures.',
        examples: ['gross_revenue'],
      }),
    ),
    agg: Type.Optional(MetricsAggregationSchema),
  },
  { ref: 'MetricsExploreFieldMeasure', description: 'Describes one measure field.' },
)

export type MetricsExploreFieldMeasure = Static<typeof MetricsExploreFieldMeasureSchema>

export const MetricsExploreFieldsSchema = Type.Object(
  {
    dimensions: Type.Array(MetricsExploreFieldDimensionSchema, {
      description: 'One entry per requested dimension.',
    }),
    measures: Type.Array(MetricsExploreFieldMeasureSchema, {
      description: 'One entry per requested measure.',
    }),
  },
  {
    ref: 'MetricsExploreFields',
    description:
      'Describes the dimension and measure fields in this result, so you can format and parse values without knowing the entity in advance.',
  },
)

export type MetricsExploreFields = Static<typeof MetricsExploreFieldsSchema>

export const MetricsExploreDataPointSchema = Type.Object(
  {
    timestamp: Type.String({
      description:
        'RFC 3339 datetime string or `YYYY-MM-DD` date for the start of this time bucket, in UTC. The Monday for weekly intervals, and the 1st for monthly intervals.',
      examples: ['2026-02-01'],
    }),
    measures: Type.Object(
      {},
      {
        unevaluatedProperties: Type.String(),
        description:
          'Measure values for this bucket, keyed by the measure `name` from `fields.measures`. Numeric values are strings to preserve precision.',
      },
    ),
  },
  {
    ref: 'MetricsExploreDataPoint',
    description: 'A single point in a time series: one time bucket and its measure values.',
  },
)

export type MetricsExploreDataPoint = Static<typeof MetricsExploreDataPointSchema>

export const MetricsExploreSeriesSchema = Type.Object(
  {
    dimensions: Type.Object(
      {},
      {
        unevaluatedProperties: Type.String(),
        description:
          'Dimension values for this segment, keyed by a subset of the requested dimensions. Empty for a result with no breakdown applied.',
      },
    ),
    timeseries: Type.Array(MetricsExploreDataPointSchema, {
      description:
        'Time series for this segment. One entry per time bucket, ordered chronologically.',
    }),
  },
  {
    ref: 'MetricsExploreSeries',
    description:
      'One segment (dimension combination) and its full time series. `per_page` caps the number of series, never the number of datapoints within a series.',
  },
)

export type MetricsExploreSeries = Static<typeof MetricsExploreSeriesSchema>

export const MetricsExploreDataSchema = Type.Object(
  {
    entity: MetricEntitySchema,
    interval: MetricsBucketIntervalSchema,
    currency_code: Type.Optional(CurrencyCodeSchema),
    starts_at: TimestampSchema,
    ends_at: TimestampSchema,
    updated_at: TimestampSchema,
    fields: MetricsExploreFieldsSchema,
    series: Type.Array(MetricsExploreSeriesSchema, {
      description:
        'One entry per segment (dimension combination), each carrying its full time series. Capped by `per_page`.',
    }),
  },
  {
    ref: 'MetricsExploreData',
    description:
      'Result set for an Explore query: a self-describing schema plus one timeseries per segment, with optional totals.',
  },
)

export type MetricsExploreData = Static<typeof MetricsExploreDataSchema>

export const MetricsExplorePaginationSchema = Type.Object(
  {
    per_page: Type.Integer({
      description:
        'Number of series per page for this response. May differ from the number requested if the requested number is greater than the maximum.',
    }),
    next: Type.String({
      format: 'uri',
      description:
        'URL for the next page, including the `after` query parameter. Always returned, even when `has_more` is `false`. Re-POST the unchanged query body to this URL. Use `has_more` to decide whether another page exists.',
    }),
    has_more: Type.Boolean({ description: 'Whether this response has another page.' }),
    estimated_total: Type.Integer({
      description:
        "Total number of series for this response. Returns the exact count, even when the query's result set was truncated by its 1,000,000 row cap.",
      examples: [42],
    }),
  },
  {
    ref: 'MetricsExplorePagination',
    description:
      'Pagination state for the list of segments. Because this operation paginates with `POST`, `next` is a URL carrying an `after` query parameter. Send the same request body to it to get the next page.',
  },
)

export type MetricsExplorePagination = Static<typeof MetricsExplorePaginationSchema>

export const MetricsExplorePaginatedMetaSchema = Type.Object(
  {
    request_id: Type.String({
      description:
        'Unique ID for the request relating to this response. Provide this when contacting Paddle support about a specific request.',
      examples: ['b15ec92e-8688-40d4-a04d-f44cbec93355'],
    }),
    pagination: MetricsExplorePaginationSchema,
  },
  { ref: 'MetricsExplorePaginatedMeta', description: 'Information about this response.' },
)

export type MetricsExplorePaginatedMeta = Static<typeof MetricsExplorePaginatedMetaSchema>

export const MetricsExploreResponseSchema = Type.Object(
  { data: MetricsExploreDataSchema, meta: MetricsExplorePaginatedMetaSchema },
  {
    ref: 'MetricsExploreResponse',
    description: 'A successful Explore query response: the result set plus pagination metadata.',
  },
)

export type MetricsExploreResponse = Static<typeof MetricsExploreResponseSchema>

export const MetricsExploreMeasureSchema = Type.Object(
  {
    field: Type.String({
      description: 'Measure field. An unknown field returns `unknown_field`.',
      examples: ['gross_revenue'],
    }),
    agg: Type.Optional(
      Type.Union([MetricsAggregationSchema, Type.Null()], {
        description:
          'Aggregation to apply. Must be allowed for this field, otherwise `invalid_aggregation`. Omit for derived measures.',
      }),
    ),
  },
  {
    ref: 'MetricsExploreMeasure',
    description:
      "A measure to compute: a measure `field`, optionally with the `agg` to apply. Each entity defines which aggregations are allowed for each field. Derived measures (`aggs: null` in the entity's metadata) omit `agg`. Paddle names the returned measure `{agg}_{field}`, or `{field}` for derived measures.",
  },
)

export type MetricsExploreMeasure = Static<typeof MetricsExploreMeasureSchema>

export const MetricsExploreFilterSchema = Type.Object(
  {
    field: Type.String({
      description: 'Dimension field to filter on. An unknown field returns `unknown_field`.',
      examples: ['country'],
    }),
    op: MetricsFilterOperatorSchema,
    value: Type.Array(Type.String(), {
      description: 'The array of values to match for the `in` operator.',
    }),
  },
  {
    ref: 'MetricsExploreFilter',
    description:
      'A filter applied to a dimensional field. With the `in` operator, `value` is the array of values to match.',
  },
)

export type MetricsExploreFilter = Static<typeof MetricsExploreFilterSchema>

export const MetricsSortDirectionSchema = Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
  ref: 'MetricsSortDirection',
  description: 'Sort direction for a metric ordering.',
})

export type MetricsSortDirection = Static<typeof MetricsSortDirectionSchema>

export const MetricsExploreOrderBySchema = Type.Object(
  {
    field: Type.String({
      description: 'Measure or dimension to order by.',
      examples: ['gross_revenue'],
    }),
    dir: MetricsSortDirectionSchema,
  },
  {
    ref: 'MetricsExploreOrderBy',
    description:
      'An `order_by` entry. Sorts by a measure or a dimension. No field may be repeated.',
  },
)

export type MetricsExploreOrderBy = Static<typeof MetricsExploreOrderBySchema>

export const MetricsExploreRequestSchema = Type.Object(
  {
    entity: MetricEntitySchema,
    from: Type.String({
      description:
        "RFC 3339 datetime string or `YYYY-MM-DD` date for the start of the range, interpreted at 00:00 UTC. Inclusive. Must be within the metric's `max_lookback_days`, otherwise Paddle returns `max_lookback_exceeded`.",
      examples: ['2026-01-01'],
    }),
    to: Type.String({
      description:
        'RFC 3339 datetime string or `YYYY-MM-DD` date for the end of the range, interpreted at 00:00 UTC. Exclusive. Clamped to the current time if in the future.',
      examples: ['2026-04-01'],
    }),
    measures: Type.Array(MetricsExploreMeasureSchema, {
      minItems: 1,
      description: 'One or more measures to compute.',
    }),
    interval: Type.Optional(
      Type.Intersect([MetricsBucketIntervalSchema], {
        default: 'month',
        description:
          'Interval that results are bucketed by. Every query is bucketed, so each entry in `timeseries` carries a `timestamp`.',
      }),
    ),
    dimensions: Type.Optional(
      Type.Array(Type.String(), {
        uniqueItems: true,
        description:
          "Dimensions to group results by. Each combination of values returns as a segment. `timestamp` is implied by `interval`, so don't include it here.",
        default: [],
      }),
    ),
    filters: Type.Optional(
      Type.Array(MetricsExploreFilterSchema, {
        description:
          'Filters to narrow results by dimension. Multiple filters are combined, so results must match all of them.',
        default: [],
      }),
    ),
    order_by: Type.Optional(
      Type.Array(MetricsExploreOrderBySchema, {
        description:
          'Ordering. Required when you pass `dimensions`, because it decides which segments land on the page. Omitting it on a query with dimensions returns `invalid_field`.',
      }),
    ),
    per_page: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 50,
        description:
          'Number of segments returned per page, not datapoints. Each segment carries its complete timeseries. Paddle returns the maximum if you request more, so check `meta.pagination.per_page` to see how many came back. A page can hold at most 10,000 datapoints (`per_page` multiplied by the time buckets in your range), otherwise Paddle returns `too_many_datapoints`.\n\nDefault: `5`; Maximum: `50`.',
        default: 5,
      }),
    ),
  },
  {
    ref: 'MetricsExploreRequest',
    description:
      'A JSON query against a single metric entity. Results are automatically scoped to your account.',
  },
)

export type MetricsExploreRequest = Static<typeof MetricsExploreRequestSchema>

export const MetricsIntervalSchema = Type.Literal('day', {
  ref: 'MetricsInterval',
  description: 'Time granularity for the datapoints.',
})

export type MetricsInterval = Static<typeof MetricsIntervalSchema>

export const MetricsTimeseriesMonthlyRecurringRevenueDatapointSchema = Type.Object(
  {
    timestamp: TimestampSchema,
    amount: Type.String({
      description: 'Amount for this datapoint in the lowest denomination for a currency.',
      examples: ['391308'],
    }),
  },
  {
    ref: 'MetricsTimeseriesMonthlyRecurringRevenueDatapoint',
    description:
      'A single datapoint in a monthly recurring revenue metrics timeseries. Used by both MRR and MRR change endpoints.',
  },
)

export type MetricsTimeseriesMonthlyRecurringRevenueDatapoint = Static<
  typeof MetricsTimeseriesMonthlyRecurringRevenueDatapointSchema
>

export const MetricsTimeseriesMonthlyRecurringRevenueSchema = Type.Object(
  {
    currency_code: CurrencyCodeSchema,
    timeseries: Type.Array(MetricsTimeseriesMonthlyRecurringRevenueDatapointSchema, {
      description: 'Array of datapoints. Empty if `to` and `from` are the same.',
    }),
    starts_at: TimestampSchema,
    ends_at: TimestampSchema,
    interval: MetricsIntervalSchema,
    updated_at: UpdatedAtSchema,
  },
  {
    ref: 'MetricsTimeseriesMonthlyRecurringRevenue',
    description: 'Monthly recurring revenue metrics timeseries with amount for each datapoint.',
  },
)

export type MetricsTimeseriesMonthlyRecurringRevenue = Static<
  typeof MetricsTimeseriesMonthlyRecurringRevenueSchema
>

export const MetricsTimeseriesActiveSubscribersDatapointSchema = Type.Object(
  {
    timestamp: TimestampSchema,
    count: Type.Integer({
      description: 'Number of active subscribers for this datapoint.',
      examples: [20],
    }),
  },
  {
    ref: 'MetricsTimeseriesActiveSubscribersDatapoint',
    description: 'A single datapoint in an active subscribers metrics timeseries.',
  },
)

export type MetricsTimeseriesActiveSubscribersDatapoint = Static<
  typeof MetricsTimeseriesActiveSubscribersDatapointSchema
>

export const MetricsTimeseriesActiveSubscribersSchema = Type.Object(
  {
    timeseries: Type.Array(MetricsTimeseriesActiveSubscribersDatapointSchema, {
      description: 'Array of datapoints. Empty if `to` and `from` are the same.',
    }),
    starts_at: TimestampSchema,
    ends_at: TimestampSchema,
    interval: MetricsIntervalSchema,
    updated_at: UpdatedAtSchema,
  },
  {
    ref: 'MetricsTimeseriesActiveSubscribers',
    description: 'Active subscribers metrics timeseries with count for each datapoint.',
  },
)

export type MetricsTimeseriesActiveSubscribers = Static<
  typeof MetricsTimeseriesActiveSubscribersSchema
>

export const MetricsTimeseriesMonthlyRecurringRevenueChangeSchema = Type.Object(
  {
    currency_code: CurrencyCodeSchema,
    timeseries: Type.Array(MetricsTimeseriesMonthlyRecurringRevenueDatapointSchema, {
      description: 'Array of datapoints. Empty if `to` and `from` are the same.',
    }),
    starts_at: TimestampSchema,
    ends_at: TimestampSchema,
    interval: MetricsIntervalSchema,
    updated_at: UpdatedAtSchema,
  },
  {
    ref: 'MetricsTimeseriesMonthlyRecurringRevenueChange',
    description:
      'Monthly recurring revenue change metrics timeseries with amount for each datapoint.',
  },
)

export type MetricsTimeseriesMonthlyRecurringRevenueChange = Static<
  typeof MetricsTimeseriesMonthlyRecurringRevenueChangeSchema
>

export const MetricsTimeseriesRevenueDatapointSchema = Type.Object(
  {
    timestamp: TimestampSchema,
    amount: Type.String({
      description: 'Amount for this datapoint in the lowest denomination for a currency.',
      examples: ['391308'],
    }),
    count: Type.Integer({
      description: 'Number of transactions for this datapoint.',
      examples: [65],
    }),
  },
  {
    ref: 'MetricsTimeseriesRevenueDatapoint',
    description: 'A single datapoint in a revenue metrics timeseries.',
  },
)

export type MetricsTimeseriesRevenueDatapoint = Static<
  typeof MetricsTimeseriesRevenueDatapointSchema
>

export const MetricsTimeseriesRevenueSchema = Type.Object(
  {
    currency_code: CurrencyCodeSchema,
    timeseries: Type.Array(MetricsTimeseriesRevenueDatapointSchema, {
      description: 'Array of datapoints. Empty if `to` and `from` are the same.',
    }),
    starts_at: TimestampSchema,
    ends_at: TimestampSchema,
    interval: MetricsIntervalSchema,
    updated_at: UpdatedAtSchema,
  },
  {
    ref: 'MetricsTimeseriesRevenue',
    description: 'Revenue metrics timeseries with amount and transaction count for each datapoint.',
  },
)

export type MetricsTimeseriesRevenue = Static<typeof MetricsTimeseriesRevenueSchema>

export const MetricsTimeseriesRefundsDatapointSchema = Type.Object(
  {
    timestamp: TimestampSchema,
    amount: Type.String({
      description: 'Amount for this datapoint in the lowest denomination for a currency.',
      examples: ['0'],
    }),
  },
  {
    ref: 'MetricsTimeseriesRefundsDatapoint',
    description: 'A single datapoint in a refund metrics timeseries.',
  },
)

export type MetricsTimeseriesRefundsDatapoint = Static<
  typeof MetricsTimeseriesRefundsDatapointSchema
>

export const MetricsTimeseriesRefundsSchema = Type.Object(
  {
    currency_code: CurrencyCodeSchema,
    timeseries: Type.Array(MetricsTimeseriesRefundsDatapointSchema, {
      description: 'Array of datapoints. Empty if `to` and `from` are the same.',
    }),
    starts_at: TimestampSchema,
    ends_at: TimestampSchema,
    interval: MetricsIntervalSchema,
    updated_at: UpdatedAtSchema,
  },
  {
    ref: 'MetricsTimeseriesRefunds',
    description: 'Refund metrics timeseries with amount for each datapoint.',
  },
)

export type MetricsTimeseriesRefunds = Static<typeof MetricsTimeseriesRefundsSchema>

export const MetricsTimeseriesChargebacksDatapointSchema = Type.Object(
  {
    timestamp: TimestampSchema,
    count: Type.Integer({
      description: 'Number of chargebacks for this datapoint.',
      examples: [0],
    }),
  },
  {
    ref: 'MetricsTimeseriesChargebacksDatapoint',
    description: 'A single datapoint in a chargeback metrics timeseries.',
  },
)

export type MetricsTimeseriesChargebacksDatapoint = Static<
  typeof MetricsTimeseriesChargebacksDatapointSchema
>

export const MetricsTimeseriesChargebacksSchema = Type.Object(
  {
    timeseries: Type.Array(MetricsTimeseriesChargebacksDatapointSchema, {
      description: 'Array of datapoints. Empty if `to` and `from` are the same.',
    }),
    starts_at: TimestampSchema,
    ends_at: TimestampSchema,
    interval: MetricsIntervalSchema,
    updated_at: UpdatedAtSchema,
  },
  {
    ref: 'MetricsTimeseriesChargebacks',
    description: 'Chargeback metrics timeseries with count for each datapoint.',
  },
)

export type MetricsTimeseriesChargebacks = Static<typeof MetricsTimeseriesChargebacksSchema>

export const MetricsTimeseriesCheckoutConversionDatapointSchema = Type.Object(
  {
    timestamp: TimestampSchema,
    count: Type.Integer({
      description: 'Total number of checkouts in this period.',
      examples: [151],
    }),
    completed_count: Type.Integer({
      description: 'Number of checkouts completed in this period.',
      examples: [5],
    }),
    rate: Type.String({
      description:
        'Conversion rate for this period. Calculated by dividing `completed_count` by `count`.',
      examples: ['0.033113'],
    }),
  },
  {
    ref: 'MetricsTimeseriesCheckoutConversionDatapoint',
    description: 'A single datapoint in a checkout conversion metrics timeseries.',
  },
)

export type MetricsTimeseriesCheckoutConversionDatapoint = Static<
  typeof MetricsTimeseriesCheckoutConversionDatapointSchema
>

export const MetricsTimeseriesCheckoutConversionSchema = Type.Object(
  {
    timeseries: Type.Array(MetricsTimeseriesCheckoutConversionDatapointSchema, {
      description: 'Array of datapoints. Empty if `to` and `from` are the same.',
    }),
    starts_at: TimestampSchema,
    ends_at: TimestampSchema,
    interval: MetricsIntervalSchema,
    updated_at: UpdatedAtSchema,
  },
  {
    ref: 'MetricsTimeseriesCheckoutConversion',
    description:
      'Checkout conversion metrics timeseries with count, completed count, and rate for each datapoint.',
  },
)

export type MetricsTimeseriesCheckoutConversion = Static<
  typeof MetricsTimeseriesCheckoutConversionSchema
>

export const NotificationSettingTrafficSourceSchema = Type.Union(
  [Type.Literal('platform'), Type.Literal('simulation'), Type.Literal('all')],
  {
    ref: 'NotificationSettingTrafficSource',
    description:
      'Whether Paddle should deliver real platform events, simulation events or both to this notification destination.',
  },
)

export type NotificationSettingTrafficSource = Static<typeof NotificationSettingTrafficSourceSchema>

export const NotificationSettingIdSchema = Type.String({
  ref: 'NotificationSettingId',
  pattern: '^ntfset_[a-z\\d]{26}$',
  description: 'Unique Paddle ID for this notification setting, prefixed with `ntfset_`.',
  examples: ['ntfset_01gt21c5pdx9q1e4mh1xrsjjn6'],
})

export type NotificationSettingId = Static<typeof NotificationSettingIdSchema>

export const NotificationSettingTypeSchema = Type.Union(
  [Type.Literal('email'), Type.Literal('url')],
  {
    ref: 'NotificationSettingType',
    description: 'Where notifications should be sent for this destination.',
  },
)

export type NotificationSettingType = Static<typeof NotificationSettingTypeSchema>

export const NotificationSettingSchema = Type.Object(
  {
    id: NotificationSettingIdSchema,
    description: Type.String({
      minLength: 1,
      maxLength: 500,
      description:
        'Short description for this notification destination. Shown in the Paddle dashboard.',
    }),
    type: NotificationSettingTypeSchema,
    destination: Type.String({
      minLength: 1,
      maxLength: 2048,
      description: 'Webhook endpoint URL or email address.',
    }),
    active: Type.Optional(
      Type.Boolean({
        description:
          'Whether Paddle should try to deliver events to this notification destination.',
        default: true,
      }),
    ),
    api_version: Type.Integer({
      minimum: 1,
      description:
        "API version that returned objects for events should conform to. Must be a valid version of the Paddle API. Can't be a version older than your account default.",
    }),
    include_sensitive_fields: Type.Optional(
      Type.Boolean({
        description:
          'Whether potentially sensitive fields should be sent to this notification destination.',
        default: false,
      }),
    ),
    subscribed_events: Type.Array(EventTypeSchema, {
      description: 'Subscribed events for this notification destination.',
    }),
    endpoint_secret_key: Type.String({
      pattern: '^pdl_ntfset_[a-zA-Z0-9]{26}_[a-zA-Z0-9]{32}$',
      description:
        'Webhook destination secret key, prefixed with `pdl_ntfset_`. Used for signature verification.',
      readOnly: true,
    }),
    traffic_source: NotificationSettingTrafficSourceSchema,
  },
  { ref: 'NotificationSetting', description: 'Represents a notification destination.' },
)

export type NotificationSetting = Static<typeof NotificationSettingSchema>

export const NotificationSettingCreateSchema = Type.Object(
  {
    id: Type.Optional(NotificationSettingIdSchema),
    description: Type.String({
      minLength: 1,
      maxLength: 256,
      description:
        'Short description for this notification destination. Shown in the Paddle Dashboard.',
    }),
    type: NotificationSettingTypeSchema,
    destination: Type.String({
      minLength: 1,
      maxLength: 2048,
      description: 'Webhook endpoint URL or email address.',
    }),
    active: Type.Optional(
      Type.Boolean({
        description:
          'Whether Paddle should try to deliver events to this notification destination.',
        readOnly: true,
        default: true,
      }),
    ),
    api_version: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          "API version that returned objects for events should conform to. Must be a valid version of the Paddle API. Can't be a version older than your account default. If omitted, defaults to your account default version.",
      }),
    ),
    include_sensitive_fields: Type.Optional(
      Type.Boolean({
        description:
          'Whether potentially sensitive fields should be sent to this notification destination. If omitted, defaults to `false`.',
        default: false,
      }),
    ),
    subscribed_events: Type.Array(EventTypeNameSchema, {
      description:
        'Subscribed events for this notification destination. When creating or updating a notification destination, pass an array of event type names only. Paddle returns the complete event type object.',
    }),
    endpoint_secret_key: Type.Optional(
      Type.String({
        pattern: '^pdl_ntfset_[a-zA-Z0-9]{26}_[a-zA-Z0-9]{32}$',
        description:
          'Webhook destination secret key, prefixed with `pdl_ntfset_`. Used for signature verification.',
        readOnly: true,
      }),
    ),
    traffic_source: Type.Optional(
      Type.Intersect([NotificationSettingTrafficSourceSchema], {
        default: 'platform',
        description:
          'Whether Paddle should deliver real platform events, simulation events or both to this notification destination. If omitted, defaults to `platform`.',
      }),
    ),
  },
  {
    ref: 'NotificationSettingCreate',
    description: 'Represents a notification destination when creating notification destinations.',
  },
)

export type NotificationSettingCreate = Static<typeof NotificationSettingCreateSchema>

export const NotificationSettingUpdateSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 256,
        description:
          'Short description for this notification destination. Shown in the Paddle Dashboard.',
      }),
    ),
    destination: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 2048,
        description: 'Webhook endpoint URL or email address.',
      }),
    ),
    active: Type.Optional(
      Type.Boolean({
        description:
          'Whether Paddle should try to deliver events to this notification destination.',
        default: true,
      }),
    ),
    api_version: Type.Optional(
      Type.Integer({
        minimum: 1,
        description:
          "API version that returned objects for events should conform to. Must be a valid version of the Paddle API. Can't be a version older than your account default. Defaults to your account default if omitted.",
      }),
    ),
    include_sensitive_fields: Type.Optional(
      Type.Boolean({
        description:
          'Whether potentially sensitive fields should be sent to this notification destination.',
        default: false,
      }),
    ),
    subscribed_events: Type.Optional(
      Type.Array(EventTypeNameSchema, {
        description:
          'Subscribed events for this notification destination. When creating or updating a notification destination, pass an array of event type names only. Paddle returns the complete event type object.',
      }),
    ),
    traffic_source: Type.Optional(NotificationSettingTrafficSourceSchema),
  },
  {
    ref: 'NotificationSettingUpdate',
    description: 'Represents a notification destination when updating notification destinations.',
  },
)

export type NotificationSettingUpdate = Static<typeof NotificationSettingUpdateSchema>

export const NotificationStatusQueryEnumSchema = Type.Union(
  [
    Type.Literal('delivered'),
    Type.Literal('failed'),
    Type.Literal('needs_retry'),
    Type.Literal('not_attempted'),
  ],
  { ref: 'NotificationStatusQueryEnum' },
)

export type NotificationStatusQueryEnum = Static<typeof NotificationStatusQueryEnumSchema>

export const NotificationIdSchema = Type.String({
  ref: 'NotificationId',
  pattern: '^ntf_[a-z\\d]{26}$',
  description: 'Unique Paddle ID for this notification, prefixed with `ntf_`.',
  examples: ['ntf_01ghbkd0frb9k95cnhwd1bxpvk'],
  readOnly: true,
})

export type NotificationId = Static<typeof NotificationIdSchema>

export const NotificationStatusSchema = Type.Union(
  [
    Type.Literal('not_attempted'),
    Type.Literal('needs_retry'),
    Type.Literal('delivered'),
    Type.Literal('failed'),
  ],
  { ref: 'NotificationStatus', description: 'Status of this notification.', readOnly: true },
)

export type NotificationStatus = Static<typeof NotificationStatusSchema>

export const NotificationPayloadSchema = Type.Object(
  {
    event_id: EventIdSchema,
    event_type: EventTypeNameSchema,
    occurred_at: TimestampSchema,
    data: EventDataSchema,
    notification_id: Type.Optional(NotificationIdSchema),
  },
  {
    ref: 'NotificationPayload',
    description: 'Notification payload. Includes the new or changed event.',
  },
)

export type NotificationPayload = Static<typeof NotificationPayloadSchema>

export const NotificationOriginSchema = Type.Union(
  [Type.Literal('event'), Type.Literal('replay')],
  {
    ref: 'NotificationOrigin',
    description: 'Describes how this notification was created.',
    readOnly: true,
  },
)

export type NotificationOrigin = Static<typeof NotificationOriginSchema>

export const NotificationSchema = Type.Object(
  {
    id: NotificationIdSchema,
    type: EventTypeNameSchema,
    status: NotificationStatusSchema,
    payload: NotificationPayloadSchema,
    occurred_at: TimestampSchema,
    delivered_at: Type.Union([TimestampSchema, Type.Null()], {
      description:
        'RFC 3339 datetime string of when this notification was delivered. `null` if not yet delivered successfully.',
      readOnly: true,
    }),
    replayed_at: Type.Union([TimestampSchema, Type.Null()], {
      description:
        'RFC 3339 datetime string of when this notification was replayed. `null` if not replayed.',
      readOnly: true,
    }),
    origin: NotificationOriginSchema,
    last_attempt_at: Type.Union([TimestampSchema, Type.Null()], {
      description: 'RFC 3339 datetime string of when this notification was last attempted.',
      readOnly: true,
    }),
    retry_at: Type.Union([TimestampSchema, Type.Null()], {
      description: 'RFC 3339 datetime string of when this notification is scheduled to be retried.',
      readOnly: true,
    }),
    times_attempted: Type.Integer({
      description:
        'How many times delivery of this notification has been attempted. Automatically incremented by Paddle after an attempt.',
      readOnly: true,
    }),
    notification_setting_id: NotificationSettingIdSchema,
  },
  { ref: 'Notification', description: 'Represents a notification entity.' },
)

export type Notification = Static<typeof NotificationSchema>

export const NotificationLogIdSchema = Type.String({
  ref: 'NotificationLogId',
  pattern: '^ntflog_[a-z\\d]{26}$',
  description: 'Unique Paddle ID for this notification log, prefixed with `ntflog_`.',
  examples: ['ntflog_01gyfq570sy1nsv2123sbs68kv'],
  readOnly: true,
})

export type NotificationLogId = Static<typeof NotificationLogIdSchema>

export const NotificationLogSchema = Type.Object(
  {
    id: NotificationLogIdSchema,
    response_code: Type.Integer({
      description: 'HTTP code sent by the responding server.',
      examples: [200],
      readOnly: true,
    }),
    response_content_type: Type.Union([Type.String(), Type.Null()], {
      description: 'Content-Type sent by the responding server.',
      examples: ['text/plain; charset=UTF-8'],
      readOnly: true,
    }),
    response_body: Type.String({
      description:
        'Response body sent by the responding server. Typically empty for success responses.',
      readOnly: true,
    }),
    attempted_at: TimestampSchema,
  },
  { ref: 'NotificationLog', description: 'Represents a notification log entity.' },
)

export type NotificationLog = Static<typeof NotificationLogSchema>

export const NotificationReplaySchema = Type.Object(
  { notification_id: NotificationIdSchema },
  { ref: 'NotificationReplay', description: 'Represents a notification replay entity.' },
)

export type NotificationReplay = Static<typeof NotificationReplaySchema>

export const PaypalSchema = Type.Object(
  {
    email: Type.String({
      description: 'Email address associated with the PayPal account.',
      examples: ['john.doe@example.com'],
    }),
    reference: Type.String({ description: 'PayPal payment method identifier.' }),
  },
  { ref: 'Paypal', description: 'PayPal metadata' },
)

export type Paypal = Static<typeof PaypalSchema>

export const CustomerPaymentMethodSchema = Type.Object(
  {
    id: PaymentMethodIdSchema,
    customer_id: CustomerIdSchema,
    address_id: AddressIdSchema,
    type: CustomerPaymentMethodTypeSchema,
    card: Type.Union([CardSchema, Type.Null()], {
      description:
        'Information about the credit or debit card saved. `null` unless `type` is `card`.',
      readOnly: true,
    }),
    paypal: Type.Union([PaypalSchema, Type.Null()], {
      description:
        'Information about the PayPal payment method saved. `null` unless `type` is `paypal`.',
      readOnly: true,
    }),
    underlying_details: Type.Optional(
      Type.Union([UnderlyingDetailsSchema, Type.Null()], { readOnly: true }),
    ),
    south_korea_local_card: Type.Union([SouthKoreaLocalCardSchema, Type.Null()], {
      description:
        'Information about the Korean payment method used to pay. `null` unless `type` is `south_korea_local_card`.',
      readOnly: true,
    }),
    origin: CustomerPaymentMethodOriginSchema,
    saved_at: SavedAtSchema,
    updated_at: UpdatedAtSchema,
  },
  { ref: 'CustomerPaymentMethod', description: 'Represents a customer payment method entity.' },
)

export type CustomerPaymentMethod = Static<typeof CustomerPaymentMethodSchema>

export const PriceCreateSchema = Type.Object(
  {
    id: Type.Optional(PriceIdSchema),
    description: Type.String({
      pattern: '.*\\S.*',
      minLength: 2,
      maxLength: 500,
      description:
        'Internal description for this price, not shown to customers. Typically notes for your team.',
    }),
    type: Type.Optional(
      Type.Intersect([CatalogTypeSchema], {
        default: 'standard',
        description:
          'Type of item. Standard items are considered part of your catalog and are shown in the Paddle dashboard. If omitted, defaults to `standard`.',
      }),
    ),
    name: Type.Optional(Type.Union([PriceNameSchema, Type.Null()])),
    product_id: ProductIdSchema,
    billing_cycle: Type.Optional(
      Type.Union([DurationSchema, Type.Null()], {
        description:
          'How often this price should be charged. `null` if price is non-recurring (one-time). If omitted, defaults to `null`.',
      }),
    ),
    trial_period: Type.Optional(
      Type.Union([PriceTrialDurationCreateSchema, Type.Null()], {
        description:
          'Trial period for the product related to this price. The billing cycle begins once the trial period is over.\n`null` for no trial period. Requires `billing_cycle`. If omitted, defaults to `null`.',
      }),
    ),
    tax_mode: Type.Optional(
      Type.Intersect([TaxModeSchema], {
        default: 'account_setting',
        description:
          'How tax is calculated for this price. If omitted, defaults to `account_setting`.',
      }),
    ),
    unit_price: MoneySchema,
    unit_price_overrides: Type.Optional(
      Type.Array(UnitPriceOverrideSchema, {
        maxItems: 250,
        description:
          'List of unit price overrides. Use to override the base price with a custom price and currency for a country or group of countries.',
      }),
    ),
    quantity: Type.Optional(PriceQuantitySchema),
    custom_data: Type.Optional(
      Type.Union([CustomDataSchema, Type.Null()], {
        description: 'Your own structured key-value data.',
      }),
    ),
    import_meta: Type.Optional(
      Type.Union([ImportMetaSchema, Type.Null()], {
        description: 'Import information for this entity. `null` if this entity is not imported.',
      }),
    ),
  },
  {
    ref: 'PriceCreate',
    additionalProperties: false,
    description: 'Represents a price entity when creating prices.',
  },
)

export type PriceCreate = Static<typeof PriceCreateSchema>

export const ProductCreateSchema = Type.Object(
  {
    id: Type.Optional(ProductIdSchema),
    name: Type.String({
      pattern: '.*\\S.*',
      minLength: 1,
      maxLength: 200,
      description: 'Name of this product.',
    }),
    description: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'Short description for this product.',
      }),
    ),
    type: Type.Optional(
      Type.Intersect([CatalogTypeSchema], {
        default: 'standard',
        description:
          'Type of item. Standard items are considered part of your catalog and are shown in the Paddle dashboard. If omitted, defaults to `standard`.',
      }),
    ),
    tax_category: TaxCategorySchema,
    image_url: Type.Optional(
      Type.Union([ImageUrlSchema, Type.Null(), EmptyStringSchema], {
        description:
          'Image for this product. Included in the checkout and on some customer documents.',
      }),
    ),
    custom_data: Type.Optional(
      Type.Union([CustomDataSchema, Type.Null()], {
        description: 'Your own structured key-value data.',
      }),
    ),
    import_meta: Type.Optional(
      Type.Union([ImportMetaSchema, Type.Null()], {
        description: 'Import information for this entity. `null` if this entity is not imported.',
      }),
    ),
  },
  {
    ref: 'ProductCreate',
    additionalProperties: false,
    description: 'Represents a product entity when creating products.',
  },
)

export type ProductCreate = Static<typeof ProductCreateSchema>

export const PriceListIncludeEnumSchema = Type.Literal('product', { ref: 'PriceListIncludeEnum' })

export type PriceListIncludeEnum = Static<typeof PriceListIncludeEnumSchema>

export const CatalogTypeQueryEnumSchema = Type.Union(
  [Type.Literal('custom'), Type.Literal('standard')],
  {
    ref: 'CatalogTypeQueryEnum',
    description:
      'Type of item. Standard items are considered part of your catalog and are shown in the Paddle dashboard.',
  },
)

export type CatalogTypeQueryEnum = Static<typeof CatalogTypeQueryEnumSchema>

export const PriceIncludesSchema = Type.Object(
  {
    id: PriceIdSchema,
    product_id: ProductIdSchema,
    description: Type.String({
      minLength: 2,
      maxLength: 500,
      description:
        'Internal description for this price, not shown to customers. Typically notes for your team.',
    }),
    type: Type.Optional(Type.Intersect([CatalogTypeSchema], { default: 'standard' })),
    name: Type.Union([PriceNameSchema, Type.Null()]),
    billing_cycle: Type.Union([DurationSchema, Type.Null()], {
      description:
        'How often this price should be charged. `null` if price is non-recurring (one-time).',
    }),
    trial_period: Type.Union([PriceTrialDurationSchema, Type.Null()], {
      description:
        'Trial period for the product related to this price. The billing cycle begins once the trial period is over. `null` for no trial period. Requires `billing_cycle`.',
    }),
    tax_mode: Type.Optional(Type.Intersect([TaxModeSchema], { default: 'account_setting' })),
    unit_price: MoneySchema,
    unit_price_overrides: Type.Array(UnitPriceOverrideSchema, {
      maxItems: 250,
      description:
        'List of unit price overrides. Use to override the base price with a custom price and currency for a country or group of countries.',
    }),
    quantity: PriceQuantitySchema,
    status: Type.Optional(Type.Intersect([StatusSchema], { default: 'active' })),
    custom_data: Type.Union([CustomDataSchema, Type.Null()], {
      description: 'Your own structured key-value data.',
    }),
    import_meta: Type.Union([ImportMetaSchema, Type.Null()], {
      description: 'Import information for this entity. `null` if this entity is not imported.',
    }),
    created_at: CreatedAtSchema,
    updated_at: UpdatedAtSchema,
    product: Type.Optional(ProductSchema),
  },
  { ref: 'PriceIncludes', description: 'Represents a price entity with included entities.' },
)

export type PriceIncludes = Static<typeof PriceIncludesSchema>

export const PriceIncludeEnumSchema = Type.Literal('product', { ref: 'PriceIncludeEnum' })

export type PriceIncludeEnum = Static<typeof PriceIncludeEnumSchema>

export const PriceWithProductCollectionIncludesSchema = Type.Object(
  {
    id: PriceIdSchema,
    product_id: ProductIdSchema,
    description: Type.String({
      minLength: 2,
      maxLength: 500,
      description:
        'Internal description for this price, not shown to customers. Typically notes for your team.',
    }),
    type: Type.Optional(Type.Intersect([CatalogTypeSchema], { default: 'standard' })),
    name: Type.Union([PriceNameSchema, Type.Null()]),
    billing_cycle: Type.Union([DurationSchema, Type.Null()], {
      description:
        'How often this price should be charged. `null` if price is non-recurring (one-time).',
    }),
    trial_period: Type.Union([PriceTrialDurationSchema, Type.Null()], {
      description:
        'Trial period for the product related to this price. The billing cycle begins once the trial period is over. `null` for no trial period. Requires `billing_cycle`.',
    }),
    tax_mode: Type.Optional(Type.Intersect([TaxModeSchema], { default: 'account_setting' })),
    unit_price: MoneySchema,
    unit_price_overrides: Type.Array(UnitPriceOverrideSchema, {
      maxItems: 250,
      description:
        'List of unit price overrides. Use to override the base price with a custom price and currency for a country or group of countries.',
    }),
    quantity: PriceQuantitySchema,
    status: Type.Optional(Type.Intersect([StatusSchema], { default: 'active' })),
    custom_data: Type.Union([CustomDataSchema, Type.Null()], {
      description: 'Your own structured key-value data.',
    }),
    import_meta: Type.Union([ImportMetaSchema, Type.Null()], {
      description: 'Import information for this entity. `null` if this entity is not imported.',
    }),
    created_at: CreatedAtSchema,
    updated_at: UpdatedAtSchema,
    product: Type.Optional(ProductSchema),
  },
  {
    ref: 'PriceWithProductCollectionIncludes',
    description: 'Represents a price entity with included entities, including product collections.',
  },
)

export type PriceWithProductCollectionIncludes = Static<
  typeof PriceWithProductCollectionIncludesSchema
>

export const PriceTrialDurationUpdateSchema = Type.Object(
  {
    interval: Type.Optional(DurationIntervalSchema),
    frequency: Type.Optional(Type.Integer({ minimum: 1, description: 'Amount of time.' })),
    requires_payment_method: Type.Optional(
      Type.Intersect([PriceRequiresPaymentMethodSchema], { default: true }),
    ),
    unit_price: Type.Optional(
      Type.Union([MoneyOptionalCurrencySchema, Type.Null()], {
        description:
          'Trial price. Customers are billed this amount for the duration of the trial period. Applies to all customers except those in countries with `unit_price_overrides`. If `null`, customers are not charged during the trial.',
      }),
    ),
    unit_price_overrides: Type.Optional(
      Type.Array(PriceTrialUnitPriceOverrideSchema, {
        maxItems: 250,
        description:
          'List of unit price overrides for trial pricing. Use to override base trial price with a custom trial price and currency for a country or group of countries.',
      }),
    ),
  },
  { ref: 'PriceTrialDurationUpdate' },
)

export type PriceTrialDurationUpdate = Static<typeof PriceTrialDurationUpdateSchema>

export const PriceUpdateSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        pattern: '.*\\S.*',
        minLength: 2,
        maxLength: 500,
        description:
          'Internal description for this price, not shown to customers. Typically notes for your team.',
      }),
    ),
    type: Type.Optional(Type.Intersect([CatalogTypeSchema], { default: 'standard' })),
    name: Type.Optional(Type.Union([PriceNameSchema, Type.Null()])),
    billing_cycle: Type.Optional(
      Type.Union([DurationSchema, Type.Null()], {
        description:
          'How often this price should be charged. `null` if price is non-recurring (one-time).',
      }),
    ),
    trial_period: Type.Optional(
      Type.Union([PriceTrialDurationUpdateSchema, Type.Null()], {
        description:
          'Trial period for the product related to this price. The billing cycle begins once the trial period is over. `null` for no trial period. Requires `billing_cycle`.',
      }),
    ),
    tax_mode: Type.Optional(Type.Intersect([TaxModeSchema], { default: 'account_setting' })),
    unit_price: Type.Optional(MoneySchema),
    unit_price_overrides: Type.Optional(
      Type.Array(UnitPriceOverrideSchema, {
        maxItems: 250,
        description:
          'List of unit price overrides. Use to override the base price with a custom price and currency for a country or group of countries.',
      }),
    ),
    quantity: Type.Optional(PriceQuantitySchema),
    status: Type.Optional(StatusSchema),
    custom_data: Type.Optional(
      Type.Union([CustomDataSchema, Type.Null()], {
        description: 'Your own structured key-value data.',
      }),
    ),
  },
  {
    ref: 'PriceUpdate',
    additionalProperties: false,
    description: 'Represents a price entity when updating prices.',
  },
)

export type PriceUpdate = Static<typeof PriceUpdateSchema>

export const TransactionPricingPreviewLineItemDiscountSchema = Type.Object(
  {
    discount: DiscountSchema,
    total: Type.String({
      description: 'Total amount discounted as a result of this discount.',
      examples: ['0'],
    }),
    formatted_total: Type.String({
      description:
        "Total amount discounted as a result of this discount in the format of a given currency. '",
      examples: ['$0'],
    }),
  },
  {
    ref: 'TransactionPricingPreviewLineItemDiscount',
    description:
      'Array of discounts applied to this preview line item. Empty if no discounts applied.',
  },
)

export type TransactionPricingPreviewLineItemDiscount = Static<
  typeof TransactionPricingPreviewLineItemDiscountSchema
>

export const TransactionPricingPreviewLineItemSchema = Type.Object(
  {
    price: PriceSchema,
    quantity: Type.Integer({ description: 'Quantity of this preview line item.' }),
    tax_rate: Type.String({
      description: 'Rate used to calculate tax for this preview line item.',
      examples: ['0.2'],
    }),
    unit_totals: TotalsSchema,
    formatted_unit_totals: TotalsSchema,
    totals: TotalsSchema,
    formatted_totals: TotalsSchema,
    product: ProductSchema,
    discounts: Type.Array(TransactionPricingPreviewLineItemDiscountSchema),
  },
  {
    ref: 'TransactionPricingPreviewLineItem',
    description:
      'Information about line items for this preview. Includes totals calculated by Paddle. Considered the source of truth for line item totals.',
  },
)

export type TransactionPricingPreviewLineItem = Static<
  typeof TransactionPricingPreviewLineItemSchema
>

export const TransactionPricingPreviewDetailsSchema = Type.Object(
  { line_items: Type.Array(TransactionPricingPreviewLineItemSchema) },
  {
    ref: 'TransactionPricingPreviewDetails',
    description:
      'Calculated totals for a price preview, including discounts, tax, and currency conversion.',
    readOnly: true,
  },
)

export type TransactionPricingPreviewDetails = Static<typeof TransactionPricingPreviewDetailsSchema>

export const PaymentMethodTypeSchema = Type.Union(
  [
    Type.Literal('alipay'),
    Type.Literal('apple_pay'),
    Type.Literal('bancontact'),
    Type.Literal('blik'),
    Type.Literal('card'),
    Type.Literal('google_pay'),
    Type.Literal('ideal'),
    Type.Literal('kakao_pay'),
    Type.Literal('korea_local'),
    Type.Literal('naver_pay'),
    Type.Literal('payco'),
    Type.Literal('samsung_pay'),
    Type.Literal('south_korea_local_card'),
    Type.Literal('mb_way'),
    Type.Literal('paypal'),
    Type.Literal('pix'),
    Type.Literal('upi'),
    Type.Literal('wechat_pay'),
  ],
  {
    ref: 'PaymentMethodType',
    description: 'Type of payment method available for use in the checkout.',
  },
)

export type PaymentMethodType = Static<typeof PaymentMethodTypeSchema>

export const TransactionPricingPreviewResponseSchema = Type.Object(
  {
    customer_id: Type.Union([CustomerIdSchema, Type.Null()], {
      description: 'Paddle ID of the customer that this preview is for, prefixed with `ctm_`.',
    }),
    address_id: Type.Union([AddressIdSchema, Type.Null()], {
      description:
        'Paddle ID of the address that this preview is for, prefixed with `add_`. Send one of `address_id`, `customer_ip_address`, or the `address` object when previewing.',
    }),
    business_id: Type.Union([BusinessIdSchema, Type.Null()], {
      description: 'Paddle ID of the business that this preview is for, prefixed with `biz_`.',
    }),
    currency_code: Type.Union([CurrencyCodeSchema, Type.Null()], {
      description: 'Supported three-letter ISO 4217 currency code.',
    }),
    discount_id: Type.Union([DiscountIdSchema, Type.Null()], {
      description: 'Paddle ID of the discount applied to this preview, prefixed with `dsc_`.',
    }),
    address: Type.Union([AddressPreviewSchema, Type.Null()], {
      description:
        'Address for this preview. Send one of `address_id`, `customer_ip_address`, or the `address` object when previewing.',
    }),
    customer_ip_address: Type.Union([Type.String(), Type.Null()], {
      description:
        'IP address for this transaction preview. Send one of `address_id`, `customer_ip_address`, or the `address` object when previewing.',
    }),
    details: TransactionPricingPreviewDetailsSchema,
    available_payment_methods: Type.Array(PaymentMethodTypeSchema, { readOnly: true }),
  },
  { ref: 'TransactionPricingPreviewResponse' },
)

export type TransactionPricingPreviewResponse = Static<
  typeof TransactionPricingPreviewResponseSchema
>

export const AddressPreviewCreateSchema = Type.Object(
  {
    postal_code: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          'ZIP or postal code of this address. Include for more accurate tax calculations.',
        examples: ['11105-1803'],
      }),
    ),
    country_code: CountryCodeSchema,
  },
  {
    ref: 'AddressPreviewCreate',
    description: 'Represents an address entity when previewing addresses.',
  },
)

export type AddressPreviewCreate = Static<typeof AddressPreviewCreateSchema>

export const TransactionPricingPreviewItemSchema = Type.Object(
  {
    price_id: Type.Optional(PriceIdSchema),
    quantity: Type.Integer({ minimum: 1, description: 'Quantity of the item to preview.' }),
  },
  { ref: 'TransactionPricingPreviewItem', writeOnly: true },
)

export type TransactionPricingPreviewItem = Static<typeof TransactionPricingPreviewItemSchema>

export const TransactionPricingPreviewRequestSchema = Type.Object(
  {
    customer_id: Type.Optional(
      Type.Union([CustomerIdSchema, Type.Null()], {
        description: 'Paddle ID of the customer that this preview is for, prefixed with `ctm_`.',
      }),
    ),
    address_id: Type.Optional(
      Type.Union([AddressIdSchema, Type.Null()], {
        description:
          'Paddle ID of the address that this preview is for, prefixed with `add_`. Send one of `address_id`, `customer_ip_address`, or the `address` object when previewing.',
      }),
    ),
    business_id: Type.Optional(
      Type.Union([BusinessIdSchema, Type.Null()], {
        description: 'Paddle ID of the business that this preview is for, prefixed with `biz_`.',
      }),
    ),
    currency_code: Type.Optional(
      Type.Union([CurrencyCodeSchema, Type.Null()], {
        description: 'Supported three-letter ISO 4217 currency code.',
      }),
    ),
    discount_id: Type.Optional(
      Type.Union([DiscountIdSchema, Type.Null()], {
        description: 'Paddle ID of the discount applied to this preview, prefixed with `dsc_`.',
      }),
    ),
    address: Type.Optional(
      Type.Union([AddressPreviewCreateSchema, Type.Null()], {
        description:
          'Address for this preview. Send one of `address_id`, `customer_ip_address`, or the `address` object when previewing.',
      }),
    ),
    customer_ip_address: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          'IP address for this transaction preview. Send one of `address_id`, `customer_ip_address`, or the `address` object when previewing.',
      }),
    ),
    items: Type.Array(TransactionPricingPreviewItemSchema, {
      minItems: 1,
      maxItems: 100,
      description: 'List of items to preview price calculations for.',
      writeOnly: true,
    }),
  },
  { ref: 'TransactionPricingPreviewRequest' },
)

export type TransactionPricingPreviewRequest = Static<typeof TransactionPricingPreviewRequestSchema>

export const ProductIncludeEnumSchema = Type.Literal('prices', { ref: 'ProductIncludeEnum' })

export type ProductIncludeEnum = Static<typeof ProductIncludeEnumSchema>

export const TaxCategoryQueryEnumSchema = Type.Union(
  [
    Type.Literal('digital-goods'),
    Type.Literal('ebooks'),
    Type.Literal('implementation-services'),
    Type.Literal('professional-services'),
    Type.Literal('saas'),
    Type.Literal('software-programming-services'),
    Type.Literal('standard'),
    Type.Literal('training-services'),
    Type.Literal('website-hosting'),
  ],
  { ref: 'TaxCategoryQueryEnum' },
)

export type TaxCategoryQueryEnum = Static<typeof TaxCategoryQueryEnumSchema>

export const ProductIncludesSchema = Type.Object(
  {
    id: ProductIdSchema,
    name: ProductNameSchema,
    description: Type.Union([Type.String(), Type.Null()], {
      description: 'Short description for this product.',
    }),
    type: Type.Optional(Type.Intersect([CatalogTypeSchema], { default: 'standard' })),
    tax_category: TaxCategorySchema,
    image_url: Type.Union([ImageUrlSchema, Type.Null(), EmptyStringSchema], {
      description:
        'Image for this product. Included in the checkout and on some customer documents.',
    }),
    custom_data: Type.Union([CustomDataSchema, Type.Null()], {
      description: 'Your own structured key-value data.',
    }),
    status: Type.Optional(Type.Intersect([StatusSchema], { default: 'active' })),
    import_meta: Type.Union([ImportMetaSchema, Type.Null()], {
      description: 'Import information for this entity. `null` if this entity is not imported.',
    }),
    created_at: CreatedAtSchema,
    updated_at: UpdatedAtSchema,
    prices: Type.Optional(
      Type.Array(PriceSchema, {
        description:
          'Prices for this product. Returned when the `include` parameter is used with the `prices` value.',
      }),
    ),
  },
  { ref: 'ProductIncludes', description: 'Represents a product entity with included entities.' },
)

export type ProductIncludes = Static<typeof ProductIncludesSchema>

export const ProductUpdateSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        pattern: '.*\\S.*',
        minLength: 1,
        maxLength: 200,
        description: 'Name of this product.',
      }),
    ),
    description: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'Short description for this product.',
      }),
    ),
    type: Type.Optional(Type.Intersect([CatalogTypeSchema], { default: 'standard' })),
    tax_category: Type.Optional(TaxCategorySchema),
    image_url: Type.Optional(
      Type.Union([ImageUrlSchema, Type.Null(), EmptyStringSchema], {
        description:
          'Image for this product. Included in the checkout and on some customer documents.',
      }),
    ),
    custom_data: Type.Optional(
      Type.Union([CustomDataSchema, Type.Null()], {
        description: 'Your own structured key-value data.',
      }),
    ),
    status: Type.Optional(StatusSchema),
  },
  {
    ref: 'ProductUpdate',
    additionalProperties: false,
    description: 'Represents a product entity when updating products.',
  },
)

export type ProductUpdate = Static<typeof ProductUpdateSchema>

export const ReportStatusQueryEnumSchema = Type.Union(
  [Type.Literal('pending'), Type.Literal('ready'), Type.Literal('failed'), Type.Literal('expired')],
  { ref: 'ReportStatusQueryEnum' },
)

export type ReportStatusQueryEnum = Static<typeof ReportStatusQueryEnumSchema>

export const ReportTypeAdjustmentsSchema = Type.Union(
  [Type.Literal('adjustments'), Type.Literal('adjustment_line_items')],
  { ref: 'ReportTypeAdjustments', description: 'Type of report.', examples: ['adjustments'] },
)

export type ReportTypeAdjustments = Static<typeof ReportTypeAdjustmentsSchema>

export const ReportFilterAdjustmentsNameSchema = Type.Union(
  [
    Type.Literal('action'),
    Type.Literal('currency_code'),
    Type.Literal('status'),
    Type.Literal('updated_at'),
  ],
  { ref: 'ReportFilterAdjustmentsName' },
)

export type ReportFilterAdjustmentsName = Static<typeof ReportFilterAdjustmentsNameSchema>

export const OperatorSchema = Type.Union([Type.Literal('lt'), Type.Literal('gte')], {
  ref: 'Operator',
  description: 'Operator to use when filtering.',
  examples: ['lt'],
})

export type Operator = Static<typeof OperatorSchema>

export const ReportFilterAdjustmentsSchema = Type.Object(
  {
    name: ReportFilterAdjustmentsNameSchema,
    operator: Type.Union([OperatorSchema, Type.Null()], {
      description:
        'Operator to use when filtering. Valid when filtering by `updated_at`, `null` otherwise.',
    }),
    value: Type.Union(
      [
        Type.Array(AdjustmentStatusSchema),
        Type.Array(AdjustmentActionSchema),
        TimestampSchema,
        Type.String({ format: 'date' }),
        Type.Array(Type.String()),
        Type.String(),
      ],
      {
        description:
          'Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.',
      },
    ),
  },
  {
    ref: 'ReportFilterAdjustments',
    description:
      'Filter criteria for this report. If no `gte` filter for `updated_at` is passed when creating, reports are filtered to include data updated in the last month. This means `updated_at` is greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month.',
  },
)

export type ReportFilterAdjustments = Static<typeof ReportFilterAdjustmentsSchema>

export const ReportAdjustmentsModelSchema = Type.Object(
  {
    id: PaddleIdSchema,
    status: Type.Optional(
      Type.Intersect([ReportStatusSchema], { default: 'pending', readOnly: true }),
    ),
    rows: Type.Union([Type.Integer(), Type.Null()], {
      description: 'Number of records in this report. `null` if the report is `pending`.',
      readOnly: true,
    }),
    expires_at: Type.Union([TimestampSchema, Type.Null()], {
      description:
        'RFC 3339 datetime string of when this report expires. The report is no longer available to download after this date.',
      readOnly: true,
    }),
    updated_at: UpdatedAtSchema,
    created_at: CreatedAtSchema,
    type: ReportTypeAdjustmentsSchema,
    filters: Type.Array(ReportFilterAdjustmentsSchema, {
      maxItems: 10,
      description:
        'Filter criteria for this report. If no `gte` filter for `updated_at` is passed, reports are filtered to include data updated in the last month. This means `updated_at` is greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month.',
    }),
  },
  {
    ref: 'ReportAdjustmentsModel',
    description: 'Entity when working with reports for adjustments or adjustment line items.',
  },
)

export type ReportAdjustmentsModel = Static<typeof ReportAdjustmentsModelSchema>

export const ReportTypeTransactionsSchema = Type.Union(
  [Type.Literal('transactions'), Type.Literal('transaction_line_items')],
  { ref: 'ReportTypeTransactions', description: 'Type of report.', examples: ['transactions'] },
)

export type ReportTypeTransactions = Static<typeof ReportTypeTransactionsSchema>

export const ReportFilterTransactionsItemNameSchema = Type.Union(
  [
    Type.Literal('collection_mode'),
    Type.Literal('currency_code'),
    Type.Literal('origin'),
    Type.Literal('status'),
    Type.Literal('updated_at'),
  ],
  { ref: 'ReportFilterTransactionsItemName', description: 'Field name to filter by.' },
)

export type ReportFilterTransactionsItemName = Static<typeof ReportFilterTransactionsItemNameSchema>

export const ReportFilterTransactionsSchema = Type.Object(
  {
    name: ReportFilterTransactionsItemNameSchema,
    operator: Type.Union([OperatorSchema, Type.Null()], {
      description:
        'Operator to use when filtering. Valid when filtering by `updated_at`, `null` otherwise.',
    }),
    value: Type.Union([Type.Array(Type.String()), Type.String()], {
      description:
        'Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.',
    }),
  },
  { ref: 'ReportFilterTransactions' },
)

export type ReportFilterTransactions = Static<typeof ReportFilterTransactionsSchema>

export const ReportTransactionsModelSchema = Type.Object(
  {
    id: PaddleIdSchema,
    status: Type.Optional(
      Type.Intersect([ReportStatusSchema], { default: 'pending', readOnly: true }),
    ),
    rows: Type.Union([Type.Integer(), Type.Null()], {
      description: 'Number of records in this report. `null` if the report is `pending`.',
      readOnly: true,
    }),
    expires_at: Type.Union([TimestampSchema, Type.Null()], {
      description:
        'RFC 3339 datetime string of when this report expires. The report is no longer available to download after this date.',
      readOnly: true,
    }),
    updated_at: UpdatedAtSchema,
    created_at: CreatedAtSchema,
    type: ReportTypeTransactionsSchema,
    filters: Type.Array(ReportFilterTransactionsSchema, {
      maxItems: 10,
      description:
        'Filter criteria for this report. If no `gte` filter for `updated_at` is passed, reports are filtered to include data updated in the last month. This means `updated_at` is greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month.',
    }),
  },
  {
    ref: 'ReportTransactionsModel',
    description: 'Entity when working with reports for transaction or transaction line items.',
  },
)

export type ReportTransactionsModel = Static<typeof ReportTransactionsModelSchema>

export const ReportTypeProductsPricesSchema = Type.Literal('products_prices', {
  ref: 'ReportTypeProductsPrices',
  description: 'Type of report.',
  examples: ['products_prices'],
})

export type ReportTypeProductsPrices = Static<typeof ReportTypeProductsPricesSchema>

export const ReportFilterProductsPricesNameSchema = Type.Union(
  [
    Type.Literal('product_status'),
    Type.Literal('price_status'),
    Type.Literal('product_type'),
    Type.Literal('price_type'),
    Type.Literal('product_updated_at'),
    Type.Literal('price_updated_at'),
  ],
  { ref: 'ReportFilterProductsPricesName', description: 'Field name to filter by.' },
)

export type ReportFilterProductsPricesName = Static<typeof ReportFilterProductsPricesNameSchema>

export const ReportFilterProductsPricesSchema = Type.Object(
  {
    name: ReportFilterProductsPricesNameSchema,
    operator: Type.Union([OperatorSchema, Type.Null()], {
      description:
        'Operator to use when filtering. Valid when filtering by `updated_at`, `null` otherwise.',
    }),
    value: Type.Union([Type.Array(Type.String()), Type.String()], {
      description: 'Value to filter by.',
    }),
  },
  { ref: 'ReportFilterProductsPrices', description: 'List of filters applied to this report.' },
)

export type ReportFilterProductsPrices = Static<typeof ReportFilterProductsPricesSchema>

export const ReportProductsPricesModelSchema = Type.Object(
  {
    id: PaddleIdSchema,
    status: Type.Optional(
      Type.Intersect([ReportStatusSchema], { default: 'pending', readOnly: true }),
    ),
    rows: Type.Union([Type.Integer(), Type.Null()], {
      description: 'Number of records in this report. `null` if the report is `pending`.',
      readOnly: true,
    }),
    expires_at: Type.Union([TimestampSchema, Type.Null()], {
      description:
        'RFC 3339 datetime string of when this report expires. The report is no longer available to download after this date.',
      readOnly: true,
    }),
    updated_at: UpdatedAtSchema,
    created_at: CreatedAtSchema,
    type: ReportTypeProductsPricesSchema,
    filters: Type.Array(ReportFilterProductsPricesSchema, {
      maxItems: 10,
      description:
        'Filter criteria for this report. `product_updated_at` and `price_updated_at` are defaulted independently: a field with no `gte` filter is filtered to include data updated in the last month, even when the other field has one. This means the field is set to greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month.',
    }),
  },
  {
    ref: 'ReportProductsPricesModel',
    description: 'Entity when working with a products and prices report.',
  },
)

export type ReportProductsPricesModel = Static<typeof ReportProductsPricesModelSchema>

export const ReportTypeDiscountsSchema = Type.Literal('discounts', {
  ref: 'ReportTypeDiscounts',
  description: 'Type of report.',
  examples: ['discounts'],
})

export type ReportTypeDiscounts = Static<typeof ReportTypeDiscountsSchema>

export const ReportFilterDiscountsItemNameSchema = Type.Union(
  [Type.Literal('type'), Type.Literal('status'), Type.Literal('updated_at')],
  { ref: 'ReportFilterDiscountsItemName', description: 'Field name to filter by.' },
)

export type ReportFilterDiscountsItemName = Static<typeof ReportFilterDiscountsItemNameSchema>

export const ReportFilterDiscountsSchema = Type.Object(
  {
    name: ReportFilterDiscountsItemNameSchema,
    operator: Type.Union([OperatorSchema, Type.Null()], {
      description:
        'Operator to use when filtering. Valid when filtering by `updated_at`, `null` otherwise.',
    }),
    value: Type.Union([Type.Array(Type.String()), Type.String()], {
      description:
        'Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.',
    }),
  },
  { ref: 'ReportFilterDiscounts', description: 'List of filters applied to this report.' },
)

export type ReportFilterDiscounts = Static<typeof ReportFilterDiscountsSchema>

export const ReportDiscountsModelSchema = Type.Object(
  {
    id: PaddleIdSchema,
    status: Type.Optional(
      Type.Intersect([ReportStatusSchema], { default: 'pending', readOnly: true }),
    ),
    rows: Type.Union([Type.Integer(), Type.Null()], {
      description: 'Number of records in this report. `null` if the report is `pending`.',
      readOnly: true,
    }),
    expires_at: Type.Union([TimestampSchema, Type.Null()], {
      description:
        'RFC 3339 datetime string of when this report expires. The report is no longer available to download after this date.',
      readOnly: true,
    }),
    updated_at: UpdatedAtSchema,
    created_at: CreatedAtSchema,
    type: ReportTypeDiscountsSchema,
    filters: Type.Array(ReportFilterDiscountsSchema, {
      maxItems: 10,
      description:
        'Filter criteria for this report. If no `gte` filter for `updated_at` is passed, reports are filtered to include data updated in the last month. This means `updated_at` is greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month.',
    }),
  },
  { ref: 'ReportDiscountsModel', description: 'Entity when working with a discounts report.' },
)

export type ReportDiscountsModel = Static<typeof ReportDiscountsModelSchema>

export const ReportTypeBalanceSchema = Type.Literal('balance', {
  ref: 'ReportTypeBalance',
  description: 'Type of report.',
  examples: ['balance'],
  deprecated: true,
})

export type ReportTypeBalance = Static<typeof ReportTypeBalanceSchema>

export const ReportFilterBalanceNameSchema = Type.Literal('updated_at', {
  ref: 'ReportFilterBalanceName',
  description: 'Field name to filter by.',
})

export type ReportFilterBalanceName = Static<typeof ReportFilterBalanceNameSchema>

export const ReportFilterBalanceSchema = Type.Object(
  {
    name: ReportFilterBalanceNameSchema,
    operator: Type.Union([OperatorSchema, Type.Null()], {
      description:
        'Operator to use when filtering. Valid when filtering by `updated_at`, `null` otherwise.',
    }),
    value: Type.Union([Type.Array(Type.String()), Type.String()], {
      description:
        'Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.',
    }),
  },
  { ref: 'ReportFilterBalance', description: 'List of filters applied to this report.' },
)

export type ReportFilterBalance = Static<typeof ReportFilterBalanceSchema>

export const ReportBalanceModelSchema = Type.Object(
  {
    id: PaddleIdSchema,
    status: Type.Optional(
      Type.Intersect([ReportStatusSchema], { default: 'pending', readOnly: true }),
    ),
    rows: Type.Union([Type.Integer(), Type.Null()], {
      description: 'Number of records in this report. `null` if the report is `pending`.',
      readOnly: true,
    }),
    expires_at: Type.Union([TimestampSchema, Type.Null()], {
      description:
        'RFC 3339 datetime string of when this report expires. The report is no longer available to download after this date.',
      readOnly: true,
    }),
    updated_at: UpdatedAtSchema,
    created_at: CreatedAtSchema,
    type: ReportTypeBalanceSchema,
    filters: Type.Array(ReportFilterBalanceSchema, {
      maxItems: 10,
      description:
        'Filter criteria for this report. If no `gte` filter for `updated_at` is passed, reports are filtered to include data updated in the last month. This means `updated_at` is greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month.',
    }),
  },
  {
    ref: 'ReportBalanceModel',
    description: 'Entity when working with a balance report. Deprecated.',
    deprecated: true,
  },
)

export type ReportBalanceModel = Static<typeof ReportBalanceModelSchema>

export const ReportTypePayoutReconciliationSchema = Type.Literal('payout_reconciliation', {
  ref: 'ReportTypePayoutReconciliation',
  description: 'Type of report.',
  examples: ['payout_reconciliation'],
})

export type ReportTypePayoutReconciliation = Static<typeof ReportTypePayoutReconciliationSchema>

export const ReportFilterReconciliationNameSchema = Type.Union(
  [
    Type.Literal('remittance_reference'),
    Type.Literal('transaction_updated_at'),
    Type.Literal('balance_movement_date'),
    Type.Literal('balance_movement_type'),
  ],
  { ref: 'ReportFilterReconciliationName', description: 'Field name to filter by.' },
)

export type ReportFilterReconciliationName = Static<typeof ReportFilterReconciliationNameSchema>

export const BalanceMovementTypeSchema = Type.Union(
  [
    Type.Literal('rebate'),
    Type.Literal('swift_fee'),
    Type.Literal('sale'),
    Type.Literal('refund'),
    Type.Literal('chargeback_warning'),
    Type.Literal('chargeback_warning_reverse'),
    Type.Literal('chargeback'),
    Type.Literal('chargeback_reverse'),
    Type.Literal('credit'),
  ],
  { ref: 'BalanceMovementType', description: 'Type of balance movement to filter by.' },
)

export type BalanceMovementType = Static<typeof BalanceMovementTypeSchema>

export const ReportFilterReconciliationSchema = Type.Object(
  {
    name: ReportFilterReconciliationNameSchema,
    operator: Type.Union([OperatorSchema, Type.Null()], {
      description:
        'Operator to use when filtering. Valid when filtering by `transaction_updated_at` or `balance_movement_date`, must be `null` otherwise.',
    }),
    value: Type.Union(
      [Type.Array(Type.String()), Type.String(), Type.Array(BalanceMovementTypeSchema)],
      {
        description:
          'Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.',
      },
    ),
  },
  { ref: 'ReportFilterReconciliation', description: 'List of filters applied to this report.' },
)

export type ReportFilterReconciliation = Static<typeof ReportFilterReconciliationSchema>

export const ReportPayoutReconciliationModelSchema = Type.Object(
  {
    id: PaddleIdSchema,
    status: Type.Optional(
      Type.Intersect([ReportStatusSchema], { default: 'pending', readOnly: true }),
    ),
    rows: Type.Union([Type.Integer(), Type.Null()], {
      description: 'Number of records in this report. `null` if the report is `pending`.',
      readOnly: true,
    }),
    expires_at: Type.Union([TimestampSchema, Type.Null()], {
      description:
        'RFC 3339 datetime string of when this report expires. The report is no longer available to download after this date.',
      readOnly: true,
    }),
    updated_at: UpdatedAtSchema,
    created_at: CreatedAtSchema,
    type: ReportTypePayoutReconciliationSchema,
    filters: Type.Array(ReportFilterReconciliationSchema, {
      maxItems: 10,
      description:
        'Filter criteria for this report. If none of a `gte` filter for `transaction_updated_at`, a `remittance_reference` filter, or a `balance_movement_date` filter is passed, reports are filtered to include data updated in the last month. This means `transaction_updated_at` is greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month.',
    }),
  },
  {
    ref: 'ReportPayoutReconciliationModel',
    description: 'Entity when working with a reconciliation report.',
  },
)

export type ReportPayoutReconciliationModel = Static<typeof ReportPayoutReconciliationModelSchema>

export const ReportTypeCheckoutsSchema = Type.Literal('checkouts', {
  ref: 'ReportTypeCheckouts',
  description: 'Type of report.',
  examples: ['checkouts'],
})

export type ReportTypeCheckouts = Static<typeof ReportTypeCheckoutsSchema>

export const ReportFilterCheckoutsNameSchema = Type.Union(
  [Type.Literal('checkout_created_at'), Type.Literal('customer_country_code')],
  { ref: 'ReportFilterCheckoutsName', description: 'Field name to filter by.' },
)

export type ReportFilterCheckoutsName = Static<typeof ReportFilterCheckoutsNameSchema>

export const ReportFilterCheckoutsSchema = Type.Object(
  {
    name: ReportFilterCheckoutsNameSchema,
    operator: Type.Union([OperatorSchema, Type.Null()], {
      description:
        'Operator to use when filtering. Valid when filtering by `checkout_created_at` (must be `gte` or `lt`), `null` otherwise.',
    }),
    value: Type.Union([Type.Array(Type.String()), Type.String()], {
      description:
        'Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.',
    }),
  },
  { ref: 'ReportFilterCheckouts', description: 'List of filters applied to this report.' },
)

export type ReportFilterCheckouts = Static<typeof ReportFilterCheckoutsSchema>

export const ReportCheckoutsModelSchema = Type.Object(
  {
    id: PaddleIdSchema,
    status: Type.Optional(
      Type.Intersect([ReportStatusSchema], { default: 'pending', readOnly: true }),
    ),
    rows: Type.Union([Type.Integer(), Type.Null()], {
      description: 'Number of records in this report. `null` if the report is `pending`.',
      readOnly: true,
    }),
    expires_at: Type.Union([TimestampSchema, Type.Null()], {
      description:
        'RFC 3339 datetime string of when this report expires. The report is no longer available to download after this date.',
      readOnly: true,
    }),
    updated_at: UpdatedAtSchema,
    created_at: CreatedAtSchema,
    type: ReportTypeCheckoutsSchema,
    filters: Type.Array(ReportFilterCheckoutsSchema, {
      maxItems: 10,
      description:
        'Filter criteria for this report. If no `gte` filter for `checkout_created_at` is passed, reports are filtered to include checkouts created in the last month. This means `checkout_created_at` is greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month. To filter by a specific date range, pass two `checkout_created_at` filters with `gte` and `lt` operators.',
    }),
  },
  { ref: 'ReportCheckoutsModel', description: 'Entity when working with a checkouts report.' },
)

export type ReportCheckoutsModel = Static<typeof ReportCheckoutsModelSchema>

export const ReportTypeSubscriptionsSchema = Type.Literal('subscriptions', {
  ref: 'ReportTypeSubscriptions',
  description: 'Type of report.',
  examples: ['subscriptions'],
})

export type ReportTypeSubscriptions = Static<typeof ReportTypeSubscriptionsSchema>

export const ReportFilterSubscriptionsNameSchema = Type.Union(
  [
    Type.Literal('subscription_status'),
    Type.Literal('subscription_created_at'),
    Type.Literal('customer_country_code'),
    Type.Literal('subscription_scheduled_change_action'),
  ],
  { ref: 'ReportFilterSubscriptionsName', description: 'Field name to filter by.' },
)

export type ReportFilterSubscriptionsName = Static<typeof ReportFilterSubscriptionsNameSchema>

export const SubscriptionStatusFilterSchema = Type.Union(
  [
    Type.Literal('active'),
    Type.Literal('canceled'),
    Type.Literal('past_due'),
    Type.Literal('paused'),
    Type.Literal('trialing'),
  ],
  { ref: 'SubscriptionStatusFilter', description: 'Subscription status to filter by.' },
)

export type SubscriptionStatusFilter = Static<typeof SubscriptionStatusFilterSchema>

export const SubscriptionScheduledChangeActionFilterSchema = Type.Union(
  [Type.Literal('cancel'), Type.Literal('pause'), Type.Literal('resume'), Type.Literal('none')],
  {
    ref: 'SubscriptionScheduledChangeActionFilter',
    description: 'Scheduled change action to filter by.',
  },
)

export type SubscriptionScheduledChangeActionFilter = Static<
  typeof SubscriptionScheduledChangeActionFilterSchema
>

export const ReportFilterSubscriptionsSchema = Type.Object(
  {
    name: ReportFilterSubscriptionsNameSchema,
    operator: Type.Union([OperatorSchema, Type.Null()], {
      description:
        'Operator to use when filtering. Valid when filtering by `subscription_created_at` (must be `gte` or `lt`), `null` otherwise.',
    }),
    value: Type.Union(
      [
        Type.Array(Type.String()),
        Type.String(),
        Type.Array(SubscriptionStatusFilterSchema),
        Type.Array(SubscriptionScheduledChangeActionFilterSchema),
      ],
      {
        description:
          'Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.',
      },
    ),
  },
  { ref: 'ReportFilterSubscriptions', description: 'List of filters applied to this report.' },
)

export type ReportFilterSubscriptions = Static<typeof ReportFilterSubscriptionsSchema>

export const ReportSubscriptionsModelSchema = Type.Object(
  {
    id: PaddleIdSchema,
    status: Type.Optional(
      Type.Intersect([ReportStatusSchema], { default: 'pending', readOnly: true }),
    ),
    rows: Type.Union([Type.Integer(), Type.Null()], {
      description: 'Number of records in this report. `null` if the report is `pending`.',
      readOnly: true,
    }),
    expires_at: Type.Union([TimestampSchema, Type.Null()], {
      description:
        'RFC 3339 datetime string of when this report expires. The report is no longer available to download after this date.',
      readOnly: true,
    }),
    updated_at: UpdatedAtSchema,
    created_at: CreatedAtSchema,
    type: ReportTypeSubscriptionsSchema,
    filters: Type.Array(ReportFilterSubscriptionsSchema, {
      maxItems: 10,
      description:
        "Filter criteria for this report. Subscriptions reports have no default date range. If you don't pass a `subscription_created_at` filter, reports include all your subscriptions. To filter by a specific date range, pass two `subscription_created_at` filters with `gte` and `lt` operators.",
    }),
  },
  {
    ref: 'ReportSubscriptionsModel',
    description: 'Entity when working with a subscriptions report.',
  },
)

export type ReportSubscriptionsModel = Static<typeof ReportSubscriptionsModelSchema>

export const ReportSchema = Type.Union(
  [
    ReportAdjustmentsModelSchema,
    ReportTransactionsModelSchema,
    ReportProductsPricesModelSchema,
    ReportDiscountsModelSchema,
    ReportBalanceModelSchema,
    ReportPayoutReconciliationModelSchema,
    ReportCheckoutsModelSchema,
    ReportSubscriptionsModelSchema,
  ],
  { ref: 'Report', description: 'Represents a report entity.' },
)

export type Report = Static<typeof ReportSchema>

export const ReportFilterAdjustmentsCreateSchema = Type.Object(
  {
    name: Type.Optional(ReportFilterAdjustmentsNameSchema),
    operator: Type.Optional(
      Type.Union([OperatorSchema, Type.Null()], {
        description:
          'Operator to use when filtering. Valid when filtering by `updated_at`, `null` otherwise.',
      }),
    ),
    value: Type.Optional(
      Type.Union(
        [
          Type.Array(AdjustmentStatusSchema),
          Type.Array(AdjustmentActionSchema),
          TimestampSchema,
          Type.String({ format: 'date' }),
          Type.Array(Type.String()),
          Type.String(),
        ],
        {
          description:
            'Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.',
        },
      ),
    ),
  },
  {
    ref: 'ReportFilterAdjustmentsCreate',
    description:
      'Filter criteria for this report. If no `gte` filter for `updated_at` is passed when creating, reports are filtered to include data updated in the last month. This means `updated_at` is greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month.',
  },
)

export type ReportFilterAdjustmentsCreate = Static<typeof ReportFilterAdjustmentsCreateSchema>

export const ReportAdjustmentsCreateModelSchema = Type.Object(
  {
    type: ReportTypeAdjustmentsSchema,
    filters: Type.Optional(
      Type.Array(ReportFilterAdjustmentsCreateSchema, {
        maxItems: 10,
        description:
          'Filter criteria for this report. If no `gte` filter for `updated_at` is passed, reports are filtered to include data updated in the last month. This means `updated_at` is greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month.',
      }),
    ),
  },
  {
    ref: 'ReportAdjustmentsCreateModel',
    description: 'Entity when working with reports for adjustments or adjustment line items.',
  },
)

export type ReportAdjustmentsCreateModel = Static<typeof ReportAdjustmentsCreateModelSchema>

export const ReportFilterTransactionsCreateSchema = Type.Object(
  {
    name: Type.Optional(ReportFilterTransactionsItemNameSchema),
    operator: Type.Optional(
      Type.Union([OperatorSchema, Type.Null()], {
        description:
          'Operator to use when filtering. Valid when filtering by `updated_at`, `null` otherwise.',
      }),
    ),
    value: Type.Optional(
      Type.Union([Type.Array(Type.String()), Type.String()], {
        description:
          'Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.',
      }),
    ),
  },
  { ref: 'ReportFilterTransactionsCreate' },
)

export type ReportFilterTransactionsCreate = Static<typeof ReportFilterTransactionsCreateSchema>

export const ReportTransactionsCreateModelSchema = Type.Object(
  {
    type: ReportTypeTransactionsSchema,
    filters: Type.Optional(
      Type.Array(ReportFilterTransactionsCreateSchema, {
        maxItems: 10,
        description:
          'Filter criteria for this report. If no `gte` filter for `updated_at` is passed, reports are filtered to include data updated in the last month. This means `updated_at` is greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month.',
      }),
    ),
  },
  {
    ref: 'ReportTransactionsCreateModel',
    description: 'Entity when working with reports for transaction or transaction line items.',
  },
)

export type ReportTransactionsCreateModel = Static<typeof ReportTransactionsCreateModelSchema>

export const ReportFilterProductsPricesCreateSchema = Type.Object(
  {
    name: Type.Optional(ReportFilterProductsPricesNameSchema),
    operator: Type.Optional(
      Type.Union([OperatorSchema, Type.Null()], {
        description:
          'Operator to use when filtering. Valid when filtering by `updated_at`, `null` otherwise.',
      }),
    ),
    value: Type.Optional(
      Type.Union([Type.Array(Type.String()), Type.String()], {
        description: 'Value to filter by.',
      }),
    ),
  },
  {
    ref: 'ReportFilterProductsPricesCreate',
    description: 'List of filters applied to this report.',
  },
)

export type ReportFilterProductsPricesCreate = Static<typeof ReportFilterProductsPricesCreateSchema>

export const ReportProductsPricesCreateModelSchema = Type.Object(
  {
    type: ReportTypeProductsPricesSchema,
    filters: Type.Optional(
      Type.Array(ReportFilterProductsPricesCreateSchema, {
        maxItems: 10,
        description:
          'Filter criteria for this report. `product_updated_at` and `price_updated_at` are defaulted independently: a field with no `gte` filter is filtered to include data updated in the last month, even when the other field has one. This means the field is set to greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month.',
      }),
    ),
  },
  {
    ref: 'ReportProductsPricesCreateModel',
    description: 'Entity when working with a products and prices report.',
  },
)

export type ReportProductsPricesCreateModel = Static<typeof ReportProductsPricesCreateModelSchema>

export const ReportFilterDiscountsCreateSchema = Type.Object(
  {
    name: Type.Optional(ReportFilterDiscountsItemNameSchema),
    operator: Type.Optional(
      Type.Union([OperatorSchema, Type.Null()], {
        description:
          'Operator to use when filtering. Valid when filtering by `updated_at`, `null` otherwise.',
      }),
    ),
    value: Type.Optional(
      Type.Union([Type.Array(Type.String()), Type.String()], {
        description:
          'Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.',
      }),
    ),
  },
  { ref: 'ReportFilterDiscountsCreate', description: 'List of filters applied to this report.' },
)

export type ReportFilterDiscountsCreate = Static<typeof ReportFilterDiscountsCreateSchema>

export const ReportDiscountsCreateModelSchema = Type.Object(
  {
    type: ReportTypeDiscountsSchema,
    filters: Type.Optional(
      Type.Array(ReportFilterDiscountsCreateSchema, {
        maxItems: 10,
        description:
          'Filter criteria for this report. If no `gte` filter for `updated_at` is passed, reports are filtered to include data updated in the last month. This means `updated_at` is greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month.',
      }),
    ),
  },
  {
    ref: 'ReportDiscountsCreateModel',
    description: 'Entity when working with a discounts report.',
  },
)

export type ReportDiscountsCreateModel = Static<typeof ReportDiscountsCreateModelSchema>

export const ReportFilterBalanceCreateSchema = Type.Object(
  {
    name: Type.Optional(ReportFilterBalanceNameSchema),
    operator: Type.Optional(
      Type.Union([OperatorSchema, Type.Null()], {
        description:
          'Operator to use when filtering. Valid when filtering by `updated_at`, `null` otherwise.',
      }),
    ),
    value: Type.Optional(
      Type.Union([Type.Array(Type.String()), Type.String()], {
        description:
          'Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.',
      }),
    ),
  },
  { ref: 'ReportFilterBalanceCreate', description: 'List of filters applied to this report.' },
)

export type ReportFilterBalanceCreate = Static<typeof ReportFilterBalanceCreateSchema>

export const ReportBalanceCreateModelSchema = Type.Object(
  {
    type: ReportTypeBalanceSchema,
    filters: Type.Optional(
      Type.Array(ReportFilterBalanceCreateSchema, {
        maxItems: 10,
        description:
          'Filter criteria for this report. If no `gte` filter for `updated_at` is passed, reports are filtered to include data updated in the last month. This means `updated_at` is greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month.',
      }),
    ),
  },
  {
    ref: 'ReportBalanceCreateModel',
    description: 'Entity when working with a balance report. Deprecated.',
    deprecated: true,
  },
)

export type ReportBalanceCreateModel = Static<typeof ReportBalanceCreateModelSchema>

export const ReportFilterReconciliationCreateSchema = Type.Object(
  {
    name: Type.Optional(ReportFilterReconciliationNameSchema),
    operator: Type.Optional(
      Type.Union([OperatorSchema, Type.Null()], {
        description:
          'Operator to use when filtering. Valid when filtering by `transaction_updated_at` or `balance_movement_date`, must be `null` otherwise.',
      }),
    ),
    value: Type.Optional(
      Type.Union(
        [Type.Array(Type.String()), Type.String(), Type.Array(BalanceMovementTypeSchema)],
        {
          description:
            'Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.',
        },
      ),
    ),
  },
  {
    ref: 'ReportFilterReconciliationCreate',
    description: 'List of filters applied to this report.',
  },
)

export type ReportFilterReconciliationCreate = Static<typeof ReportFilterReconciliationCreateSchema>

export const ReportPayoutReconciliationCreateModelSchema = Type.Object(
  {
    type: ReportTypePayoutReconciliationSchema,
    filters: Type.Optional(
      Type.Array(ReportFilterReconciliationCreateSchema, {
        maxItems: 10,
        description:
          'Filter criteria for this report. If none of a `gte` filter for `transaction_updated_at`, a `remittance_reference` filter, or a `balance_movement_date` filter is passed, reports are filtered to include data updated in the last month. This means `transaction_updated_at` is greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month.',
      }),
    ),
  },
  {
    ref: 'ReportPayoutReconciliationCreateModel',
    description: 'Entity when working with a reconciliation report.',
  },
)

export type ReportPayoutReconciliationCreateModel = Static<
  typeof ReportPayoutReconciliationCreateModelSchema
>

export const ReportFilterCheckoutsCreateSchema = Type.Object(
  {
    name: Type.Optional(ReportFilterCheckoutsNameSchema),
    operator: Type.Optional(
      Type.Union([OperatorSchema, Type.Null()], {
        description:
          'Operator to use when filtering. Valid when filtering by `checkout_created_at` (must be `gte` or `lt`), `null` otherwise.',
      }),
    ),
    value: Type.Optional(
      Type.Union([Type.Array(Type.String()), Type.String()], {
        description:
          'Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.',
      }),
    ),
  },
  { ref: 'ReportFilterCheckoutsCreate', description: 'List of filters applied to this report.' },
)

export type ReportFilterCheckoutsCreate = Static<typeof ReportFilterCheckoutsCreateSchema>

export const ReportCheckoutsCreateModelSchema = Type.Object(
  {
    type: ReportTypeCheckoutsSchema,
    filters: Type.Optional(
      Type.Array(ReportFilterCheckoutsCreateSchema, {
        maxItems: 10,
        description:
          'Filter criteria for this report. If no `gte` filter for `checkout_created_at` is passed, reports are filtered to include checkouts created in the last month. This means `checkout_created_at` is greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month. To filter by a specific date range, pass two `checkout_created_at` filters with `gte` and `lt` operators.',
      }),
    ),
  },
  {
    ref: 'ReportCheckoutsCreateModel',
    description: 'Entity when working with a checkouts report.',
  },
)

export type ReportCheckoutsCreateModel = Static<typeof ReportCheckoutsCreateModelSchema>

export const ReportFilterSubscriptionsCreateSchema = Type.Object(
  {
    name: Type.Optional(ReportFilterSubscriptionsNameSchema),
    operator: Type.Optional(
      Type.Union([OperatorSchema, Type.Null()], {
        description:
          'Operator to use when filtering. Valid when filtering by `subscription_created_at` (must be `gte` or `lt`), `null` otherwise.',
      }),
    ),
    value: Type.Optional(
      Type.Union(
        [
          Type.Array(Type.String()),
          Type.String(),
          Type.Array(SubscriptionStatusFilterSchema),
          Type.Array(SubscriptionScheduledChangeActionFilterSchema),
        ],
        {
          description:
            'Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.',
        },
      ),
    ),
  },
  {
    ref: 'ReportFilterSubscriptionsCreate',
    description: 'List of filters applied to this report.',
  },
)

export type ReportFilterSubscriptionsCreate = Static<typeof ReportFilterSubscriptionsCreateSchema>

export const ReportSubscriptionsCreateModelSchema = Type.Object(
  {
    type: ReportTypeSubscriptionsSchema,
    filters: Type.Optional(
      Type.Array(ReportFilterSubscriptionsCreateSchema, {
        maxItems: 10,
        description:
          "Filter criteria for this report. Subscriptions reports have no default date range. If you don't pass a `subscription_created_at` filter, reports include all your subscriptions. To filter by a specific date range, pass two `subscription_created_at` filters with `gte` and `lt` operators.",
      }),
    ),
  },
  {
    ref: 'ReportSubscriptionsCreateModel',
    description: 'Entity when working with a subscriptions report.',
  },
)

export type ReportSubscriptionsCreateModel = Static<typeof ReportSubscriptionsCreateModelSchema>

export const ReportCreateSchema = Type.Union(
  [
    ReportAdjustmentsCreateModelSchema,
    ReportTransactionsCreateModelSchema,
    ReportProductsPricesCreateModelSchema,
    ReportDiscountsCreateModelSchema,
    ReportBalanceCreateModelSchema,
    ReportPayoutReconciliationCreateModelSchema,
    ReportCheckoutsCreateModelSchema,
    ReportSubscriptionsCreateModelSchema,
  ],
  { ref: 'ReportCreate', description: 'Represents a report entity.' },
)

export type ReportCreate = Static<typeof ReportCreateSchema>

export const GetReportCsvDataSchema = Type.Object(
  { url: Type.String({ description: 'URL of the requested resource.' }) },
  { ref: 'GetReportCsvData' },
)

export type GetReportCsvData = Static<typeof GetReportCsvDataSchema>

export const GetReportCsvResponseSchema = Type.Object(
  { meta: MetaSchema, data: GetReportCsvDataSchema },
  { ref: 'GetReportCsvResponse' },
)

export type GetReportCsvResponse = Static<typeof GetReportCsvResponseSchema>

export const RootEnvironmentSchema = Type.Union(
  [Type.Literal('production'), Type.Literal('sandbox')],
  { ref: 'RootEnvironment', description: 'Environment that the API is serving the request in.' },
)

export type RootEnvironment = Static<typeof RootEnvironmentSchema>

export const RootApiSchema = Type.Object(
  {
    name: Type.String({ description: 'Human-readable name of the API.' }),
    version: Type.String({ description: 'Version of the API serving this request.' }),
    environment: RootEnvironmentSchema,
    documentation_url: Type.String({
      format: 'uri',
      description: 'Link to the API reference documentation.',
    }),
  },
  {
    ref: 'RootApi',
    description:
      'Information about the Paddle API serving this request. Always present, even for requests without valid credentials.',
  },
)

export type RootApi = Static<typeof RootApiSchema>

export const RootAuthTypeSchema = Type.Union(
  [
    Type.Literal('api_key'),
    Type.Literal('oauth'),
    Type.Literal('client_token'),
    Type.Literal('session'),
  ],
  {
    ref: 'RootAuthType',
    description:
      "Authentication method used for this request. `null` when the request doesn't have valid credentials.",
  },
)

export type RootAuthType = Static<typeof RootAuthTypeSchema>

export const RootCallerAccountSchema = Type.Object(
  {
    id: Type.String({ description: 'Unique Paddle ID for this account, prefixed with `slr_`.' }),
    name: Type.String({ description: 'Name of this account.' }),
  },
  {
    ref: 'RootCallerAccount',
    description:
      "Account that the caller is authenticated against. `null` when the request doesn't have valid credentials.",
  },
)

export type RootCallerAccount = Static<typeof RootCallerAccountSchema>

export const RootCallerSchema = Type.Object(
  {
    auth_type: Type.Union([RootAuthTypeSchema, Type.Null()], {
      description:
        "Authentication method used for this request. `null` when the request doesn't have valid credentials.",
    }),
    account: Type.Union([RootCallerAccountSchema, Type.Null()], {
      description:
        "Account that the caller is authenticated against. `null` when the request doesn't have valid credentials.",
    }),
    permissions: Type.Array(Type.String(), {
      description:
        "Names of the permissions granted to the caller, for example `transaction.read`. Empty when the request doesn't have valid credentials.",
    }),
  },
  { ref: 'RootCaller', description: 'Information about the caller making this request.' },
)

export type RootCaller = Static<typeof RootCallerSchema>

export const RootContextSchema = Type.Object(
  { api: RootApiSchema, caller: RootCallerSchema },
  {
    ref: 'RootContext',
    description:
      'Represents the API root entity, with information about the Paddle API and the caller making the request.',
  },
)

export type RootContext = Static<typeof RootContextSchema>

export const DefaultTaxModeSchema = Type.Union(
  [Type.Literal('exclusive'), Type.Literal('inclusive'), Type.Literal('location')],
  {
    ref: 'DefaultTaxMode',
    description:
      'Default setting of how tax is calculated for prices. Used when prices have a `tax_mode` of `account_setting`.',
  },
)

export type DefaultTaxMode = Static<typeof DefaultTaxModeSchema>

export const StatementDescriptorNameSchema = Type.String({
  ref: 'StatementDescriptorName',
  pattern: '^[A-Z\\d ][A-Z\\d. ]*[A-Z\\d ]$',
  minLength: 2,
  maxLength: 10,
  description:
    "Name that appears on the customer's bank or card statement. 2-10 characters. May contain uppercase letters, digits, spaces, and dots; must contain at least one letter; dots can't be the first or last character.",
  examples: ['AEROEDIT'],
})

export type StatementDescriptorName = Static<typeof StatementDescriptorNameSchema>

export const StatementDescriptorPreviewSchema = Type.Object(
  {
    default: Type.String({
      description:
        'Descriptor shown for most payments: the Paddle prefix followed directly by `name`.',
      examples: ['PADDLE.NET* AEROEDIT'],
      readOnly: true,
    }),
    paypal: Type.String({
      description: 'Descriptor shown when the payment is made with PayPal.',
      examples: ['PAYPAL *PADDLE.NET'],
      readOnly: true,
    }),
  },
  {
    ref: 'StatementDescriptorPreview',
    additionalProperties: false,
    description: 'Descriptors a customer may see on their statement, composed by Paddle.',
  },
)

export type StatementDescriptorPreview = Static<typeof StatementDescriptorPreviewSchema>

export const StatementDescriptorSettingsSchema = Type.Object(
  { name: StatementDescriptorNameSchema, preview: StatementDescriptorPreviewSchema },
  {
    ref: 'StatementDescriptorSettings',
    description: 'Represents the statement descriptor settings for your account.',
  },
)

export type StatementDescriptorSettings = Static<typeof StatementDescriptorSettingsSchema>

export const SimulationKindSchema = Type.Union(
  [Type.Literal('single_event'), Type.Literal('scenario')],
  {
    ref: 'SimulationKind',
    description: 'Type of simulation.',
    examples: ['single_event', 'scenario'],
  },
)

export type SimulationKind = Static<typeof SimulationKindSchema>

export const SimulationTypeSchema = Type.Object(
  {
    name: Type.String({
      description:
        'Type of simulation sent by Paddle. Single event simulations are in the format `entity.event_type`; scenario simulations are in `snake_case`.',
      examples: ['subscription_creation', 'customer.created'],
    }),
    label: Type.String({
      description:
        'Descriptive label for this simulation type. Typically gives more context about a scenario. Single event simulations are in the format `entity.event_type`.',
      examples: ['Subscription created from a checkout', 'customer.created'],
    }),
    description: Type.String({
      description: 'Short description of this simulation type.',
      examples: ['`subscription.created` events occur when a subscription is created.'],
    }),
    group: Type.String({
      description:
        'Group for this simulation type. Typically the entity that this event relates to.',
      examples: ['Subscriptions'],
    }),
    type: SimulationKindSchema,
    events: Type.Array(EventTypeNameSchema, {
      description: 'List of events that will be sent for this simulation type.',
    }),
  },
  { ref: 'SimulationType', description: 'Represents a simulation type.', readOnly: true },
)

export type SimulationType = Static<typeof SimulationTypeSchema>

export const SimulationIdSchema = Type.String({
  ref: 'SimulationId',
  pattern: '^ntfsim_[a-z\\d]{26}$',
  description: 'Unique Paddle ID for this simulation, prefixed with `ntfsim_`.',
  examples: ['ntfsim_01ghbkd0frb9k95cnhwd1bxpvk'],
  readOnly: true,
})

export type SimulationId = Static<typeof SimulationIdSchema>

export const SimulationPayloadSchema = Type.Object(
  {},
  {
    ref: 'SimulationPayload',
    unevaluatedProperties: Type.Any(),
    description: 'Simulation payload. A JSON object that matches the schema for an event type.',
  },
)

export type SimulationPayload = Static<typeof SimulationPayloadSchema>

export const SimulationStandardEventsModelSchema = Type.Object(
  {
    id: SimulationIdSchema,
    status: Type.Optional(Type.Intersect([StatusSchema], { default: 'active' })),
    notification_setting_id: NotificationSettingIdSchema,
    name: Type.String({ description: 'Name of this simulation.' }),
    type: EventTypeNameSchema,
    payload: Type.Union([SimulationPayloadSchema, Type.Null()], {
      description: 'Simulation payload.',
    }),
    config: Type.Null({
      description: 'Configuration for scenario simulations. `null` for single events.',
    }),
    last_run_at: Type.Union([TimestampSchema, Type.Null()], {
      description:
        'RFC 3339 datetime string of when this simulation was last run. `null` until run. Set automatically by Paddle.',
    }),
    created_at: CreatedAtSchema,
    updated_at: UpdatedAtSchema,
  },
  {
    ref: 'SimulationStandardEventsModel',
    description: 'Single event simulations play a single event.',
  },
)

export type SimulationStandardEventsModel = Static<typeof SimulationStandardEventsModelSchema>

export const SimulationScenarioEventsTypeSchema = Type.Union(
  [
    Type.Literal('subscription_creation'),
    Type.Literal('subscription_renewal'),
    Type.Literal('subscription_pause'),
    Type.Literal('subscription_resume'),
    Type.Literal('subscription_cancellation'),
  ],
  { ref: 'SimulationScenarioEventsType', description: 'Scenario for a simulation.' },
)

export type SimulationScenarioEventsType = Static<typeof SimulationScenarioEventsTypeSchema>

export const SimulationConfigSubscriptionCancellationEntitiesSchema = Type.Object(
  {
    subscription_id: Type.Union([SubscriptionIdSchema, Type.Null()], {
      description:
        'Paddle ID of a subscription to simulate as canceled. Adds details of that subscription to webhook payloads.',
    }),
  },
  {
    ref: 'SimulationConfigSubscriptionCancellationEntities',
    description:
      'Adds details of existing Paddle entities to webhook payloads sent in the simulation.',
  },
)

export type SimulationConfigSubscriptionCancellationEntities = Static<
  typeof SimulationConfigSubscriptionCancellationEntitiesSchema
>

export const SimulationConfigSubscriptionCancellationOptionsEffectiveFromSchema = Type.Union(
  [Type.Literal('next_billing_period'), Type.Literal('immediately')],
  { ref: 'SimulationConfigSubscriptionCancellationOptionsEffectiveFrom' },
)

export type SimulationConfigSubscriptionCancellationOptionsEffectiveFrom = Static<
  typeof SimulationConfigSubscriptionCancellationOptionsEffectiveFromSchema
>

export const SimulationConfigSubscriptionCancellationOptionsSchema = Type.Object(
  {
    effective_from: Type.Optional(
      Type.Intersect([SimulationConfigSubscriptionCancellationOptionsEffectiveFromSchema], {
        default: 'immediately',
        description:
          'Determines which webhooks are sent based on when the subscription is paused or canceled. If omitted, defaults to `immediately`.',
      }),
    ),
    has_past_due_transaction: Type.Optional(
      Type.Boolean({
        description:
          'Whether a simulated subscription has a past due transaction (`true`) or not (`false`), which determines whether events occur for canceling past due transactions. If omitted, defaults to `false`.',
        default: false,
      }),
    ),
  },
  {
    ref: 'SimulationConfigSubscriptionCancellationOptions',
    description: 'Options that determine which webhooks are sent as part of a simulation.',
  },
)

export type SimulationConfigSubscriptionCancellationOptions = Static<
  typeof SimulationConfigSubscriptionCancellationOptionsSchema
>

export const SimulationConfigSubscriptionCancellationSchema = Type.Object(
  {
    entities: SimulationConfigSubscriptionCancellationEntitiesSchema,
    options: SimulationConfigSubscriptionCancellationOptionsSchema,
  },
  {
    ref: 'SimulationConfigSubscriptionCancellation',
    description: 'Configuration for subscription canceled simulations.',
  },
)

export type SimulationConfigSubscriptionCancellation = Static<
  typeof SimulationConfigSubscriptionCancellationSchema
>

export const SubscriptionItemWithPriceIdSchema = Type.Object(
  {
    quantity: Type.Integer({ minimum: 1, description: 'Quantity to bill for.', examples: [5] }),
    price_id: PriceIdSchema,
  },
  { ref: 'SubscriptionItemWithPriceId' },
)

export type SubscriptionItemWithPriceId = Static<typeof SubscriptionItemWithPriceIdSchema>

export const SimulationConfigEntitiesSubscriptionCreationSchema = Type.Object(
  {
    customer_id: Type.Union([CustomerIdSchema, Type.Null()], {
      description: 'Paddle ID of a customer. Adds customer details to webhook payloads.',
    }),
    address_id: Type.Union([AddressIdSchema, Type.Null()], {
      description:
        'Paddle ID of an address. Adds address details to webhook payloads. Requires `customer_id`.',
    }),
    business_id: Type.Union([BusinessIdSchema, Type.Null()], {
      description:
        'Paddle ID of a business. Adds business details to webhook payloads. Requires `customer_id`.',
    }),
    payment_method_id: Type.Union([PaymentMethodIdSchema, Type.Null()], {
      description:
        'Paddle ID of a payment method. Adds payment method details to webhook payloads. Requires `customer_id`.',
    }),
    discount_id: Type.Union([DiscountIdSchema, Type.Null()], {
      description:
        'Paddle ID of a discount. Adds discount details (including price calculations) to webhook payloads. Requires `items` or `transaction_id` for the discount to be applied.',
    }),
    transaction_id: Type.Union([TransactionIdSchema, Type.Null()], {
      description: 'Paddle ID of a transaction. Bases the subscription on the transaction.',
    }),
    items: Type.Union([Type.Array(SubscriptionItemWithPriceIdSchema), Type.Null()], {
      description:
        "Items to include on the simulated subscription. Only existing products and prices can be simulated. Non-catalog items aren't supported. At least one recurring price must be provided.",
    }),
  },
  {
    ref: 'SimulationConfigEntitiesSubscriptionCreation',
    description: 'Configuration resources for subscription creation simulations',
  },
)

export type SimulationConfigEntitiesSubscriptionCreation = Static<
  typeof SimulationConfigEntitiesSubscriptionCreationSchema
>

export const SimulationConfigSubscriptionCreationOptionsCustomerSimulatedAsSchema = Type.Union(
  [
    Type.Literal('new'),
    Type.Literal('existing_email_matched'),
    Type.Literal('existing_details_prefilled'),
  ],
  { ref: 'SimulationConfigSubscriptionCreationOptionsCustomerSimulatedAs' },
)

export type SimulationConfigSubscriptionCreationOptionsCustomerSimulatedAs = Static<
  typeof SimulationConfigSubscriptionCreationOptionsCustomerSimulatedAsSchema
>

export const SimulationConfigSubscriptionCreationOptionsBusinessSimulatedAsSchema = Type.Union(
  [Type.Literal('not_provided'), Type.Literal('new'), Type.Literal('existing_details_prefilled')],
  { ref: 'SimulationConfigSubscriptionCreationOptionsBusinessSimulatedAs' },
)

export type SimulationConfigSubscriptionCreationOptionsBusinessSimulatedAs = Static<
  typeof SimulationConfigSubscriptionCreationOptionsBusinessSimulatedAsSchema
>

export const SimulationConfigSubscriptionCreationOptionsDiscountSimulatedAsSchema = Type.Union(
  [Type.Literal('not_provided'), Type.Literal('prefilled'), Type.Literal('entered_by_customer')],
  { ref: 'SimulationConfigSubscriptionCreationOptionsDiscountSimulatedAs' },
)

export type SimulationConfigSubscriptionCreationOptionsDiscountSimulatedAs = Static<
  typeof SimulationConfigSubscriptionCreationOptionsDiscountSimulatedAsSchema
>

export const SimulationConfigSubscriptionCreationOptionsSchema = Type.Object(
  {
    customer_simulated_as: Type.Optional(
      Type.Intersect([SimulationConfigSubscriptionCreationOptionsCustomerSimulatedAsSchema], {
        default: 'new',
        description:
          "Determines which webhooks are sent based on whether a new or existing customer subscribes, and how their details are entered if they're an existing customer. If omitted, defaults to `new`.",
      }),
    ),
    business_simulated_as: Type.Optional(
      Type.Intersect([SimulationConfigSubscriptionCreationOptionsBusinessSimulatedAsSchema], {
        default: 'not_provided',
        description:
          'Determines which webhooks are sent based on whether a new, existing, or no business was provided. If omitted, defaults to `not_provided`.',
      }),
    ),
    discount_simulated_as: Type.Optional(
      Type.Intersect([SimulationConfigSubscriptionCreationOptionsDiscountSimulatedAsSchema], {
        default: 'not_provided',
        description:
          "Determines which webhooks are sent based on whether a discount is used and how it's entered. If omitted, defaults to `not_provided`.",
      }),
    ),
  },
  {
    ref: 'SimulationConfigSubscriptionCreationOptions',
    description: 'Options to configure subscription creation simulations.',
  },
)

export type SimulationConfigSubscriptionCreationOptions = Static<
  typeof SimulationConfigSubscriptionCreationOptionsSchema
>

export const SimulationConfigSubscriptionCreationSchema = Type.Object(
  {
    entities: SimulationConfigEntitiesSubscriptionCreationSchema,
    options: SimulationConfigSubscriptionCreationOptionsSchema,
  },
  {
    ref: 'SimulationConfigSubscriptionCreation',
    description: 'Configuration for subscription creation simulations.',
  },
)

export type SimulationConfigSubscriptionCreation = Static<
  typeof SimulationConfigSubscriptionCreationSchema
>

export const SimulationConfigSubscriptionPauseEntitiesSchema = Type.Object(
  {
    subscription_id: Type.Union([SubscriptionIdSchema, Type.Null()], {
      description:
        'Paddle ID of a subscription to simulate as paused. Adds details of that subscription to webhook payloads.',
    }),
  },
  {
    ref: 'SimulationConfigSubscriptionPauseEntities',
    description:
      'Adds details of existing Paddle entities to webhook payloads sent in the simulation.',
  },
)

export type SimulationConfigSubscriptionPauseEntities = Static<
  typeof SimulationConfigSubscriptionPauseEntitiesSchema
>

export const SimulationConfigSubscriptionPauseOptionsEffectiveFromSchema = Type.Union(
  [Type.Literal('next_billing_period'), Type.Literal('immediately')],
  { ref: 'SimulationConfigSubscriptionPauseOptionsEffectiveFrom' },
)

export type SimulationConfigSubscriptionPauseOptionsEffectiveFrom = Static<
  typeof SimulationConfigSubscriptionPauseOptionsEffectiveFromSchema
>

export const SimulationConfigSubscriptionPauseOptionsSchema = Type.Object(
  {
    effective_from: Type.Optional(
      Type.Intersect([SimulationConfigSubscriptionPauseOptionsEffectiveFromSchema], {
        default: 'immediately',
        description:
          'Determines which webhooks are sent based on when the subscription is paused or canceled. If omitted, defaults to `immediately`.',
      }),
    ),
    has_past_due_transaction: Type.Optional(
      Type.Boolean({
        description:
          'Whether a simulated subscription has a past due transaction (`true`) or not (`false`), which determines whether events occur for canceling past due transactions. If omitted, defaults to `false`.',
        default: false,
      }),
    ),
  },
  {
    ref: 'SimulationConfigSubscriptionPauseOptions',
    description: 'Options that determine which webhooks are sent as part of a simulation.',
  },
)

export type SimulationConfigSubscriptionPauseOptions = Static<
  typeof SimulationConfigSubscriptionPauseOptionsSchema
>

export const SimulationConfigSubscriptionPauseSchema = Type.Object(
  {
    entities: SimulationConfigSubscriptionPauseEntitiesSchema,
    options: SimulationConfigSubscriptionPauseOptionsSchema,
  },
  {
    ref: 'SimulationConfigSubscriptionPause',
    description: 'Configuration for subscription paused simulations.',
  },
)

export type SimulationConfigSubscriptionPause = Static<
  typeof SimulationConfigSubscriptionPauseSchema
>

export const SimulationConfigSubscriptionRenewalEntitiesSchema = Type.Object(
  {
    subscription_id: Type.Union([SubscriptionIdSchema, Type.Null()], {
      description:
        'Paddle ID of a subscription to simulate as renewed. Adds details of that subscription to webhook payloads.',
    }),
  },
  {
    ref: 'SimulationConfigSubscriptionRenewalEntities',
    description:
      'Adds details of existing Paddle entities to webhook payloads sent in the simulation.',
  },
)

export type SimulationConfigSubscriptionRenewalEntities = Static<
  typeof SimulationConfigSubscriptionRenewalEntitiesSchema
>

export const SimulationConfigOptionsPaymentPaymentOutcomeSchema = Type.Union(
  [
    Type.Literal('success'),
    Type.Literal('recovered_existing_payment_method'),
    Type.Literal('recovered_updated_payment_method'),
    Type.Literal('failed'),
  ],
  { ref: 'SimulationConfigOptionsPaymentPaymentOutcome' },
)

export type SimulationConfigOptionsPaymentPaymentOutcome = Static<
  typeof SimulationConfigOptionsPaymentPaymentOutcomeSchema
>

export const SimulationConfigOptionsPaymentDunningExhaustedActionSchema = Type.Union(
  [Type.Literal('subscription_paused'), Type.Literal('subscription_canceled')],
  { ref: 'SimulationConfigOptionsPaymentDunningExhaustedAction' },
)

export type SimulationConfigOptionsPaymentDunningExhaustedAction = Static<
  typeof SimulationConfigOptionsPaymentDunningExhaustedActionSchema
>

export const SimulationConfigOptionsPaymentSchema = Type.Object(
  {
    payment_outcome: Type.Optional(
      Type.Intersect([SimulationConfigOptionsPaymentPaymentOutcomeSchema], {
        default: 'success',
        description:
          'Determines which webhooks are sent based on the outcome of the payment. If omitted, defaults to `success`.',
      }),
    ),
    dunning_exhausted_action: Type.Optional(
      Type.Union([SimulationConfigOptionsPaymentDunningExhaustedActionSchema, Type.Null()], {
        description:
          'Determines which webhooks are sent based on what happens to the subscription when payment recovery attempts are exhausted. Only applies when `payment_outcome` is `failed`. If omitted, defaults to `null`.',
        default: null,
      }),
    ),
  },
  {
    ref: 'SimulationConfigOptionsPayment',
    description: 'Options to configure simulations based on the payment outcome.',
  },
)

export type SimulationConfigOptionsPayment = Static<typeof SimulationConfigOptionsPaymentSchema>

export const SimulationConfigSubscriptionRenewalSchema = Type.Object(
  {
    entities: SimulationConfigSubscriptionRenewalEntitiesSchema,
    options: SimulationConfigOptionsPaymentSchema,
  },
  {
    ref: 'SimulationConfigSubscriptionRenewal',
    description: 'Configuration for subscription renewed simulations.',
  },
)

export type SimulationConfigSubscriptionRenewal = Static<
  typeof SimulationConfigSubscriptionRenewalSchema
>

export const SimulationConfigSubscriptionResumeEntitiesSchema = Type.Object(
  {
    subscription_id: Type.Union([SubscriptionIdSchema, Type.Null()], {
      description:
        'Paddle ID of a subscription to simulate as resumed. Adds details of that subscription to webhook payloads.',
    }),
  },
  {
    ref: 'SimulationConfigSubscriptionResumeEntities',
    description:
      'Adds details of existing Paddle entities to webhook payloads sent in the simulation.',
  },
)

export type SimulationConfigSubscriptionResumeEntities = Static<
  typeof SimulationConfigSubscriptionResumeEntitiesSchema
>

export const SimulationConfigSubscriptionResumeSchema = Type.Object(
  {
    entities: SimulationConfigSubscriptionResumeEntitiesSchema,
    options: SimulationConfigOptionsPaymentSchema,
  },
  {
    ref: 'SimulationConfigSubscriptionResume',
    description: 'Configuration for subscription resumed simulations.',
  },
)

export type SimulationConfigSubscriptionResume = Static<
  typeof SimulationConfigSubscriptionResumeSchema
>

export const SimulationScenarioConfigSchema = Type.Object(
  {
    subscription_cancellation: Type.Union([
      SimulationConfigSubscriptionCancellationSchema,
      Type.Null(),
    ]),
    subscription_creation: Type.Union([SimulationConfigSubscriptionCreationSchema, Type.Null()]),
    subscription_pause: Type.Union([SimulationConfigSubscriptionPauseSchema, Type.Null()]),
    subscription_renewal: Type.Union([SimulationConfigSubscriptionRenewalSchema, Type.Null()]),
    subscription_resume: Type.Union([SimulationConfigSubscriptionResumeSchema, Type.Null()]),
  },
  {
    ref: 'SimulationScenarioConfig',
    description:
      'Configuration for this scenario simulation. Determines which granular flow is simulated and what entities are used to populate webhook payloads with.',
  },
)

export type SimulationScenarioConfig = Static<typeof SimulationScenarioConfigSchema>

export const SimulationScenarioEventsModelSchema = Type.Object(
  {
    id: SimulationIdSchema,
    status: Type.Optional(Type.Intersect([StatusSchema], { default: 'active' })),
    notification_setting_id: NotificationSettingIdSchema,
    name: Type.String({ description: 'Name of this simulation.' }),
    type: SimulationScenarioEventsTypeSchema,
    payload: Type.Null({ description: 'Simulation payload. `null` for scenarios.' }),
    config: Type.Union([SimulationScenarioConfigSchema, Type.Null()], {
      description:
        'Configuration for this scenario simulation. Determines which granular flow is simulated and what entities are used to populate webhook payloads with.',
    }),
    last_run_at: Type.Union([TimestampSchema, Type.Null()], {
      description:
        'RFC 3339 datetime string of when this simulation was last run. `null` until run. Set automatically by Paddle.',
    }),
    created_at: CreatedAtSchema,
    updated_at: UpdatedAtSchema,
  },
  {
    ref: 'SimulationScenarioEventsModel',
    description: 'Scenario simulations play all events sent for a subscription lifecycle event.',
  },
)

export type SimulationScenarioEventsModel = Static<typeof SimulationScenarioEventsModelSchema>

export const SimulationSchema = Type.Union(
  [SimulationStandardEventsModelSchema, SimulationScenarioEventsModelSchema],
  { ref: 'Simulation', description: 'Represents a simulation entity.' },
)

export type Simulation = Static<typeof SimulationSchema>

export const SimulationStandardEventsCreateSchema = Type.Object(
  {
    notification_setting_id: NotificationSettingIdSchema,
    name: Type.String({ description: 'Name of this simulation.' }),
    type: EventTypeNameSchema,
    payload: Type.Optional(
      Type.Union([SimulationPayloadSchema, Type.Null()], {
        description:
          'Simulation payload. Pass a JSON object that matches the schema for an event type to simulate a custom payload. If omitted, Paddle populates with a demo example.',
      }),
    ),
  },
  {
    ref: 'SimulationStandardEventsCreate',
    additionalProperties: false,
    description: 'Represents a simulation entity for a single event when creating.',
  },
)

export type SimulationStandardEventsCreate = Static<typeof SimulationStandardEventsCreateSchema>

export const SimulationConfigSubscriptionCancellationEntitiesCreateSchema = Type.Object(
  {
    subscription_id: Type.Optional(
      Type.Union([SubscriptionIdSchema, Type.Null()], {
        description:
          'Paddle ID of a subscription to simulate as canceled. Adds details of that subscription to webhook payloads.',
      }),
    ),
  },
  {
    ref: 'SimulationConfigSubscriptionCancellationEntitiesCreate',
    additionalProperties: false,
    description:
      'Adds details of existing Paddle entities to webhook payloads sent in the simulation.',
  },
)

export type SimulationConfigSubscriptionCancellationEntitiesCreate = Static<
  typeof SimulationConfigSubscriptionCancellationEntitiesCreateSchema
>

export const SimulationConfigSubscriptionCancellationOptionsCreateSchema = Type.Object(
  {
    effective_from: Type.Optional(
      Type.Intersect([SimulationConfigSubscriptionCancellationOptionsEffectiveFromSchema], {
        default: 'immediately',
        description:
          'Determines which webhooks are sent based on when the subscription is paused or canceled. If omitted, defaults to `immediately`.',
      }),
    ),
    has_past_due_transaction: Type.Optional(
      Type.Boolean({
        description:
          'Whether a simulated subscription has a past due transaction (`true`) or not (`false`), which determines whether events occur for canceling past due transactions. If omitted, defaults to `false`.',
        default: false,
      }),
    ),
  },
  {
    ref: 'SimulationConfigSubscriptionCancellationOptionsCreate',
    additionalProperties: false,
    description: 'Options that determine which webhooks are sent as part of a simulation.',
  },
)

export type SimulationConfigSubscriptionCancellationOptionsCreate = Static<
  typeof SimulationConfigSubscriptionCancellationOptionsCreateSchema
>

export const SimulationConfigSubscriptionCancellationConfigCreateSchema = Type.Object(
  {
    entities: Type.Optional(SimulationConfigSubscriptionCancellationEntitiesCreateSchema),
    options: Type.Optional(SimulationConfigSubscriptionCancellationOptionsCreateSchema),
  },
  {
    ref: 'SimulationConfigSubscriptionCancellationConfigCreate',
    additionalProperties: false,
    description: 'Configuration for subscription canceled simulations.',
  },
)

export type SimulationConfigSubscriptionCancellationConfigCreate = Static<
  typeof SimulationConfigSubscriptionCancellationConfigCreateSchema
>

export const SimulationConfigSubscriptionCancellationCreateSchema = Type.Object(
  {
    subscription_cancellation: Type.Optional(
      SimulationConfigSubscriptionCancellationConfigCreateSchema,
    ),
    subscription_creation: Type.Optional(Type.Null({ readOnly: true })),
    subscription_pause: Type.Optional(Type.Null({ readOnly: true })),
    subscription_renewal: Type.Optional(Type.Null({ readOnly: true })),
    subscription_resume: Type.Optional(Type.Null({ readOnly: true })),
  },
  {
    ref: 'SimulationConfigSubscriptionCancellationCreate',
    additionalProperties: false,
    description: 'Configuration for subscription canceled simulations.',
  },
)

export type SimulationConfigSubscriptionCancellationCreate = Static<
  typeof SimulationConfigSubscriptionCancellationCreateSchema
>

export const SimulationConfigEntitiesSubscriptionCreationNoPricesSchema = Type.Object(
  {
    customer_id: Type.Optional(
      Type.Union([CustomerIdSchema, Type.Null()], {
        description: 'Paddle ID of a customer. Adds customer details to webhook payloads.',
      }),
    ),
    address_id: Type.Optional(
      Type.Union([AddressIdSchema, Type.Null()], {
        description:
          'Paddle ID of an address. Adds address details to webhook payloads. Requires `customer_id`.',
      }),
    ),
    business_id: Type.Optional(
      Type.Union([BusinessIdSchema, Type.Null()], {
        description:
          'Paddle ID of a business. Adds business details to webhook payloads. Requires `customer_id`.',
      }),
    ),
    payment_method_id: Type.Optional(
      Type.Union([PaymentMethodIdSchema, Type.Null()], {
        description:
          'Paddle ID of a payment method. Adds payment method details to webhook payloads. Requires `customer_id`.',
      }),
    ),
    discount_id: Type.Optional(
      Type.Union([DiscountIdSchema, Type.Null()], {
        description: 'Paddle ID of an existing discount to apply to the simulated subscription.',
      }),
    ),
    items: Type.Optional(
      Type.Null({
        description:
          'Items for the simulated subscription. Only existing products and prices can be simulated. Non-catalog items are not supported',
      }),
    ),
    transaction_id: Type.Optional(
      Type.Null({
        description:
          'Paddle ID of an existing transaction. Simulates passing a transaction ID to Paddle.js.',
      }),
    ),
  },
  {
    ref: 'SimulationConfigEntitiesSubscriptionCreationNoPrices',
    additionalProperties: false,
    description: 'Configuration resources for subscription creation simulations',
  },
)

export type SimulationConfigEntitiesSubscriptionCreationNoPrices = Static<
  typeof SimulationConfigEntitiesSubscriptionCreationNoPricesSchema
>

export const SubscriptionItemCreateWithPriceIdSchema = Type.Object(
  {
    quantity: Type.Integer({ minimum: 1, description: 'Quantity to bill for.', examples: [5] }),
    price_id: PriceIdSchema,
  },
  { ref: 'SubscriptionItemCreateWithPriceId' },
)

export type SubscriptionItemCreateWithPriceId = Static<
  typeof SubscriptionItemCreateWithPriceIdSchema
>

export const SimulationConfigEntitiesSubscriptionCreationItemsSchema = Type.Object(
  {
    customer_id: Type.Optional(
      Type.Union([CustomerIdSchema, Type.Null()], {
        description: 'Paddle ID of a customer. Adds customer details to webhook payloads.',
      }),
    ),
    address_id: Type.Optional(
      Type.Union([AddressIdSchema, Type.Null()], {
        description:
          'Paddle ID of an address. Adds address details to webhook payloads. Requires `customer_id`.',
      }),
    ),
    business_id: Type.Optional(
      Type.Union([BusinessIdSchema, Type.Null()], {
        description:
          'Paddle ID of a business. Adds business details to webhook payloads. Requires `customer_id`.',
      }),
    ),
    payment_method_id: Type.Optional(
      Type.Union([PaymentMethodIdSchema, Type.Null()], {
        description:
          'Paddle ID of a payment method. Adds payment method details to webhook payloads. Requires `customer_id`.',
      }),
    ),
    discount_id: Type.Optional(
      Type.Union([DiscountIdSchema, Type.Null()], {
        description:
          'Paddle ID of a discount. Adds discount details (including price calculations) to webhook payloads. Requires `items` or `transaction_id` for the discount to be applied.',
      }),
    ),
    items: Type.Optional(
      Type.Array(SubscriptionItemCreateWithPriceIdSchema, {
        minItems: 1,
        maxItems: 100,
        description:
          "Items to include on the simulated subscription. Only existing products and prices can be simulated. Non-catalog items aren't supported. At least one recurring price must be provided.",
      }),
    ),
    transaction_id: Type.Optional(
      Type.Null({
        description:
          'Paddle ID of an existing transaction. Simulates passing a transaction ID to Paddle.js.',
      }),
    ),
  },
  {
    ref: 'SimulationConfigEntitiesSubscriptionCreationItems',
    additionalProperties: false,
    description: 'Configuration resources for subscription creation simulations with items',
  },
)

export type SimulationConfigEntitiesSubscriptionCreationItems = Static<
  typeof SimulationConfigEntitiesSubscriptionCreationItemsSchema
>

export const SimulationConfigEntitiesSubscriptionCreationTransactionSchema = Type.Object(
  {
    customer_id: Type.Optional(
      Type.Union([CustomerIdSchema, Type.Null()], {
        description: 'Paddle ID of a customer. Adds customer details to webhook payloads.',
      }),
    ),
    address_id: Type.Optional(
      Type.Union([AddressIdSchema, Type.Null()], {
        description:
          'Paddle ID of an address. Adds address details to webhook payloads. Requires `customer_id`.',
      }),
    ),
    business_id: Type.Optional(
      Type.Union([BusinessIdSchema, Type.Null()], {
        description:
          'Paddle ID of a business. Adds business details to webhook payloads. Requires `customer_id`.',
      }),
    ),
    payment_method_id: Type.Optional(
      Type.Union([PaymentMethodIdSchema, Type.Null()], {
        description:
          'Paddle ID of a payment method. Adds payment method details to webhook payloads. Requires `customer_id`.',
      }),
    ),
    discount_id: Type.Optional(
      Type.Union([DiscountIdSchema, Type.Null()], {
        description:
          'Paddle ID of a discount. Adds discount details (including price calculations) to webhook payloads. Requires `items` or `transaction_id` for the discount to be applied.',
      }),
    ),
    transaction_id: Type.Optional(TransactionIdSchema),
    items: Type.Optional(
      Type.Null({
        description:
          "Items to include on the simulated subscription. Only existing products and prices can be simulated. Non-catalog items aren't supported. At least one recurring price must be provided.",
      }),
    ),
  },
  {
    ref: 'SimulationConfigEntitiesSubscriptionCreationTransaction',
    additionalProperties: false,
    description:
      'Configuration resources for subscription creation simulations with existing transaction',
  },
)

export type SimulationConfigEntitiesSubscriptionCreationTransaction = Static<
  typeof SimulationConfigEntitiesSubscriptionCreationTransactionSchema
>

export const SimulationConfigSubscriptionCreationOptionsCreateSchema = Type.Object(
  {
    customer_simulated_as: Type.Optional(
      Type.Intersect([SimulationConfigSubscriptionCreationOptionsCustomerSimulatedAsSchema], {
        default: 'new',
        description:
          "Determines which webhooks are sent based on whether a new or existing customer subscribes, and how their details are entered if they're an existing customer. If omitted, defaults to `new`.",
      }),
    ),
    business_simulated_as: Type.Optional(
      Type.Intersect([SimulationConfigSubscriptionCreationOptionsBusinessSimulatedAsSchema], {
        default: 'not_provided',
        description:
          'Determines which webhooks are sent based on whether a new, existing, or no business was provided. If omitted, defaults to `not_provided`.',
      }),
    ),
    discount_simulated_as: Type.Optional(
      Type.Intersect([SimulationConfigSubscriptionCreationOptionsDiscountSimulatedAsSchema], {
        default: 'not_provided',
        description:
          "Determines which webhooks are sent based on whether a discount is used and how it's entered. If omitted, defaults to `not_provided`.",
      }),
    ),
  },
  {
    ref: 'SimulationConfigSubscriptionCreationOptionsCreate',
    additionalProperties: false,
    description: 'Options to configure subscription creation simulations.',
  },
)

export type SimulationConfigSubscriptionCreationOptionsCreate = Static<
  typeof SimulationConfigSubscriptionCreationOptionsCreateSchema
>

export const SimulationConfigSubscriptionCreationCreateSubscriptionCreationSchema = Type.Object(
  {
    entities: Type.Optional(
      Type.Union(
        [
          SimulationConfigEntitiesSubscriptionCreationNoPricesSchema,
          SimulationConfigEntitiesSubscriptionCreationItemsSchema,
          SimulationConfigEntitiesSubscriptionCreationTransactionSchema,
        ],
        {
          description:
            'Adds details of existing Paddle entities to webhook payloads sent in the simulation.',
        },
      ),
    ),
    options: Type.Optional(SimulationConfigSubscriptionCreationOptionsCreateSchema),
  },
  {
    ref: 'SimulationConfigSubscriptionCreationCreateSubscriptionCreation',
    additionalProperties: false,
    description: 'Configuration for subscription creation simulations.',
  },
)

export type SimulationConfigSubscriptionCreationCreateSubscriptionCreation = Static<
  typeof SimulationConfigSubscriptionCreationCreateSubscriptionCreationSchema
>

export const SimulationConfigSubscriptionCreationCreateSchema = Type.Object(
  {
    subscription_creation: Type.Optional(
      SimulationConfigSubscriptionCreationCreateSubscriptionCreationSchema,
    ),
    subscription_cancellation: Type.Optional(Type.Null({ readOnly: true })),
    subscription_pause: Type.Optional(Type.Null({ readOnly: true })),
    subscription_renewal: Type.Optional(Type.Null({ readOnly: true })),
    subscription_resume: Type.Optional(Type.Null({ readOnly: true })),
  },
  {
    ref: 'SimulationConfigSubscriptionCreationCreate',
    additionalProperties: false,
    description: 'Configuration for subscription creation simulations.',
  },
)

export type SimulationConfigSubscriptionCreationCreate = Static<
  typeof SimulationConfigSubscriptionCreationCreateSchema
>

export const SimulationConfigSubscriptionPauseEntitiesConfigCreateSchema = Type.Object(
  {
    subscription_id: Type.Optional(
      Type.Union([SubscriptionIdSchema, Type.Null()], {
        description:
          'Paddle ID of a subscription to simulate as paused. Adds details of that subscription to webhook payloads.',
      }),
    ),
  },
  {
    ref: 'SimulationConfigSubscriptionPauseEntitiesConfigCreate',
    additionalProperties: false,
    description:
      'Adds details of existing Paddle entities to webhook payloads sent in the simulation.',
  },
)

export type SimulationConfigSubscriptionPauseEntitiesConfigCreate = Static<
  typeof SimulationConfigSubscriptionPauseEntitiesConfigCreateSchema
>

export const SimulationConfigSubscriptionPauseOptionsConfigCreateSchema = Type.Object(
  {
    effective_from: Type.Optional(
      Type.Intersect([SimulationConfigSubscriptionPauseOptionsEffectiveFromSchema], {
        default: 'immediately',
        description:
          'Determines which webhooks are sent based on when the subscription is paused or canceled. If omitted, defaults to `immediately`.',
      }),
    ),
    has_past_due_transaction: Type.Optional(
      Type.Boolean({
        description:
          'Whether a simulated subscription has a past due transaction (`true`) or not (`false`), which determines whether events occur for canceling past due transactions. If omitted, defaults to `false`.',
        default: false,
      }),
    ),
  },
  {
    ref: 'SimulationConfigSubscriptionPauseOptionsConfigCreate',
    additionalProperties: false,
    description: 'Options that determine which webhooks are sent as part of a simulation.',
  },
)

export type SimulationConfigSubscriptionPauseOptionsConfigCreate = Static<
  typeof SimulationConfigSubscriptionPauseOptionsConfigCreateSchema
>

export const SimulationConfigSubscriptionPauseConfigCreateSchema = Type.Object(
  {
    entities: Type.Optional(SimulationConfigSubscriptionPauseEntitiesConfigCreateSchema),
    options: Type.Optional(SimulationConfigSubscriptionPauseOptionsConfigCreateSchema),
  },
  {
    ref: 'SimulationConfigSubscriptionPauseConfigCreate',
    additionalProperties: false,
    description: 'Configuration for subscription paused simulations.',
  },
)

export type SimulationConfigSubscriptionPauseConfigCreate = Static<
  typeof SimulationConfigSubscriptionPauseConfigCreateSchema
>

export const SimulationConfigSubscriptionPauseCreateSchema = Type.Object(
  {
    subscription_pause: Type.Optional(SimulationConfigSubscriptionPauseConfigCreateSchema),
    subscription_cancellation: Type.Optional(Type.Null({ readOnly: true })),
    subscription_creation: Type.Optional(Type.Null({ readOnly: true })),
    subscription_renewal: Type.Optional(Type.Null({ readOnly: true })),
    subscription_resume: Type.Optional(Type.Null({ readOnly: true })),
  },
  {
    ref: 'SimulationConfigSubscriptionPauseCreate',
    additionalProperties: false,
    description: 'Configuration for subscription paused simulations.',
  },
)

export type SimulationConfigSubscriptionPauseCreate = Static<
  typeof SimulationConfigSubscriptionPauseCreateSchema
>

export const SimulationConfigSubscriptionRenewalCreateSubscriptionRenewalEntitiesSchema =
  Type.Object(
    {
      subscription_id: Type.Optional(
        Type.Union([SubscriptionIdSchema, Type.Null()], {
          description:
            'Paddle ID of a subscription to simulate as renewed. Adds details of that subscription to webhook payloads.',
        }),
      ),
    },
    {
      ref: 'SimulationConfigSubscriptionRenewalCreateSubscriptionRenewalEntities',
      additionalProperties: false,
      description:
        'Adds details of existing Paddle entities to webhook payloads sent in the simulation.',
    },
  )

export type SimulationConfigSubscriptionRenewalCreateSubscriptionRenewalEntities = Static<
  typeof SimulationConfigSubscriptionRenewalCreateSubscriptionRenewalEntitiesSchema
>

export const SimulationConfigOptionsPaymentSuccessPaymentOutcomeSchema = Type.Literal('success', {
  ref: 'SimulationConfigOptionsPaymentSuccessPaymentOutcome',
})

export type SimulationConfigOptionsPaymentSuccessPaymentOutcome = Static<
  typeof SimulationConfigOptionsPaymentSuccessPaymentOutcomeSchema
>

export const SimulationConfigOptionsPaymentSuccessSchema = Type.Object(
  {
    payment_outcome: Type.Optional(
      Type.Intersect([SimulationConfigOptionsPaymentSuccessPaymentOutcomeSchema], {
        default: 'success',
        description:
          'Determines which webhooks are sent based on the outcome of the payment. If omitted, defaults to `success`.',
      }),
    ),
    dunning_exhausted_action: Type.Optional(
      Type.Null({
        description:
          'Determines which webhooks are sent based on what happens to the subscription when payment recovery attempts are exhausted. Only applies when `payment_outcome` is `failed`. If omitted, defaults to `null`.',
      }),
    ),
  },
  {
    ref: 'SimulationConfigOptionsPaymentSuccess',
    additionalProperties: false,
    description: 'Options for when the payment outcome is successful.',
  },
)

export type SimulationConfigOptionsPaymentSuccess = Static<
  typeof SimulationConfigOptionsPaymentSuccessSchema
>

export const SimulationConfigOptionsPaymentFailedPaymentOutcomeSchema = Type.Literal('failed', {
  ref: 'SimulationConfigOptionsPaymentFailedPaymentOutcome',
})

export type SimulationConfigOptionsPaymentFailedPaymentOutcome = Static<
  typeof SimulationConfigOptionsPaymentFailedPaymentOutcomeSchema
>

export const SimulationConfigOptionsPaymentFailedDunningExhaustedActionSchema = Type.Union(
  [Type.Literal('subscription_paused'), Type.Literal('subscription_canceled')],
  { ref: 'SimulationConfigOptionsPaymentFailedDunningExhaustedAction' },
)

export type SimulationConfigOptionsPaymentFailedDunningExhaustedAction = Static<
  typeof SimulationConfigOptionsPaymentFailedDunningExhaustedActionSchema
>

export const SimulationConfigOptionsPaymentFailedSchema = Type.Object(
  {
    payment_outcome: Type.Optional(SimulationConfigOptionsPaymentFailedPaymentOutcomeSchema),
    dunning_exhausted_action: Type.Optional(
      Type.Intersect([SimulationConfigOptionsPaymentFailedDunningExhaustedActionSchema], {
        default: 'subscription_canceled',
        description:
          'Determines which webhooks are sent based on what happens to the subscription when payment recovery attempts are exhausted. If omitted, defaults to `subscription_canceled`.',
      }),
    ),
  },
  {
    ref: 'SimulationConfigOptionsPaymentFailed',
    additionalProperties: false,
    description: 'Options for when the payment outcome is failed.',
  },
)

export type SimulationConfigOptionsPaymentFailed = Static<
  typeof SimulationConfigOptionsPaymentFailedSchema
>

export const SimulationConfigOptionsPaymentRecoveredExistingPaymentOutcomeSchema = Type.Literal(
  'recovered_existing_payment_method',
  { ref: 'SimulationConfigOptionsPaymentRecoveredExistingPaymentOutcome' },
)

export type SimulationConfigOptionsPaymentRecoveredExistingPaymentOutcome = Static<
  typeof SimulationConfigOptionsPaymentRecoveredExistingPaymentOutcomeSchema
>

export const SimulationConfigOptionsPaymentRecoveredExistingSchema = Type.Object(
  {
    payment_outcome: Type.Optional(
      SimulationConfigOptionsPaymentRecoveredExistingPaymentOutcomeSchema,
    ),
    dunning_exhausted_action: Type.Optional(
      Type.Null({
        description:
          'Determines which webhooks are sent based on what happens to the subscription when payment recovery attempts are exhausted. Only applies when `payment_outcome` is `failed`. If omitted, defaults to `null`.',
      }),
    ),
  },
  {
    ref: 'SimulationConfigOptionsPaymentRecoveredExisting',
    additionalProperties: false,
    description: 'Options for when the payment is recovered from an existing payment method.',
  },
)

export type SimulationConfigOptionsPaymentRecoveredExisting = Static<
  typeof SimulationConfigOptionsPaymentRecoveredExistingSchema
>

export const SimulationConfigOptionsPaymentRecoveredUpdatedPaymentOutcomeSchema = Type.Literal(
  'recovered_updated_payment_method',
  { ref: 'SimulationConfigOptionsPaymentRecoveredUpdatedPaymentOutcome' },
)

export type SimulationConfigOptionsPaymentRecoveredUpdatedPaymentOutcome = Static<
  typeof SimulationConfigOptionsPaymentRecoveredUpdatedPaymentOutcomeSchema
>

export const SimulationConfigOptionsPaymentRecoveredUpdatedSchema = Type.Object(
  {
    payment_outcome: Type.Optional(
      SimulationConfigOptionsPaymentRecoveredUpdatedPaymentOutcomeSchema,
    ),
    dunning_exhausted_action: Type.Optional(
      Type.Null({
        description:
          'Determines which webhooks are sent based on what happens to the subscription when payment recovery attempts are exhausted. Only applies when `payment_outcome` is `failed`. If omitted, defaults to `null`.',
      }),
    ),
  },
  {
    ref: 'SimulationConfigOptionsPaymentRecoveredUpdated',
    additionalProperties: false,
    description: 'Options for when the payment is recovered from an updated payment method.',
  },
)

export type SimulationConfigOptionsPaymentRecoveredUpdated = Static<
  typeof SimulationConfigOptionsPaymentRecoveredUpdatedSchema
>

export const SimulationConfigSubscriptionRenewalCreateSubscriptionRenewalSchema = Type.Object(
  {
    entities: Type.Optional(
      SimulationConfigSubscriptionRenewalCreateSubscriptionRenewalEntitiesSchema,
    ),
    options: Type.Optional(
      Type.Union(
        [
          SimulationConfigOptionsPaymentSuccessSchema,
          SimulationConfigOptionsPaymentFailedSchema,
          SimulationConfigOptionsPaymentRecoveredExistingSchema,
          SimulationConfigOptionsPaymentRecoveredUpdatedSchema,
        ],
        { description: 'Options that determine which webhooks are sent as part of a simulation.' },
      ),
    ),
  },
  {
    ref: 'SimulationConfigSubscriptionRenewalCreateSubscriptionRenewal',
    additionalProperties: false,
    description: 'Configuration for subscription renewed simulations.',
  },
)

export type SimulationConfigSubscriptionRenewalCreateSubscriptionRenewal = Static<
  typeof SimulationConfigSubscriptionRenewalCreateSubscriptionRenewalSchema
>

export const SimulationConfigSubscriptionRenewalCreateSchema = Type.Object(
  {
    subscription_renewal: Type.Optional(
      SimulationConfigSubscriptionRenewalCreateSubscriptionRenewalSchema,
    ),
    subscription_cancellation: Type.Optional(Type.Null({ readOnly: true })),
    subscription_creation: Type.Optional(Type.Null({ readOnly: true })),
    subscription_pause: Type.Optional(Type.Null({ readOnly: true })),
    subscription_resume: Type.Optional(Type.Null({ readOnly: true })),
  },
  {
    ref: 'SimulationConfigSubscriptionRenewalCreate',
    additionalProperties: false,
    description: 'Configuration for subscription renewed simulations.',
  },
)

export type SimulationConfigSubscriptionRenewalCreate = Static<
  typeof SimulationConfigSubscriptionRenewalCreateSchema
>

export const SimulationConfigSubscriptionResumeCreateSubscriptionResumeEntitiesSchema = Type.Object(
  {
    subscription_id: Type.Optional(
      Type.Union([SubscriptionIdSchema, Type.Null()], {
        description:
          'Paddle ID of a subscription to simulate as resumed. Adds details of that subscription to webhook payloads.',
      }),
    ),
  },
  {
    ref: 'SimulationConfigSubscriptionResumeCreateSubscriptionResumeEntities',
    additionalProperties: false,
    description:
      'Adds details of existing Paddle entities to webhook payloads sent in the simulation.',
  },
)

export type SimulationConfigSubscriptionResumeCreateSubscriptionResumeEntities = Static<
  typeof SimulationConfigSubscriptionResumeCreateSubscriptionResumeEntitiesSchema
>

export const SimulationConfigSubscriptionResumeCreateSubscriptionResumeSchema = Type.Object(
  {
    entities: Type.Optional(
      SimulationConfigSubscriptionResumeCreateSubscriptionResumeEntitiesSchema,
    ),
    options: Type.Optional(
      Type.Union(
        [
          SimulationConfigOptionsPaymentSuccessSchema,
          SimulationConfigOptionsPaymentFailedSchema,
          SimulationConfigOptionsPaymentRecoveredExistingSchema,
          SimulationConfigOptionsPaymentRecoveredUpdatedSchema,
        ],
        { description: 'Options that determine which webhooks are sent as part of a simulation.' },
      ),
    ),
  },
  {
    ref: 'SimulationConfigSubscriptionResumeCreateSubscriptionResume',
    additionalProperties: false,
    description: 'Configuration for subscription resumed simulations.',
  },
)

export type SimulationConfigSubscriptionResumeCreateSubscriptionResume = Static<
  typeof SimulationConfigSubscriptionResumeCreateSubscriptionResumeSchema
>

export const SimulationConfigSubscriptionResumeCreateSchema = Type.Object(
  {
    subscription_resume: Type.Optional(
      SimulationConfigSubscriptionResumeCreateSubscriptionResumeSchema,
    ),
    subscription_cancellation: Type.Optional(Type.Null({ readOnly: true })),
    subscription_creation: Type.Optional(Type.Null({ readOnly: true })),
    subscription_pause: Type.Optional(Type.Null({ readOnly: true })),
    subscription_renewal: Type.Optional(Type.Null({ readOnly: true })),
  },
  {
    ref: 'SimulationConfigSubscriptionResumeCreate',
    additionalProperties: false,
    description: 'Configuration for subscription resumed simulations.',
  },
)

export type SimulationConfigSubscriptionResumeCreate = Static<
  typeof SimulationConfigSubscriptionResumeCreateSchema
>

export const SimulationScenarioCreateConfigSchema = Type.Union(
  [
    SimulationConfigSubscriptionCancellationCreateSchema,
    SimulationConfigSubscriptionCreationCreateSchema,
    SimulationConfigSubscriptionPauseCreateSchema,
    SimulationConfigSubscriptionRenewalCreateSchema,
    SimulationConfigSubscriptionResumeCreateSchema,
  ],
  {
    ref: 'SimulationScenarioCreateConfig',
    description:
      'Configuration for this scenario simulation. Use to simulate more granular flows and populate payloads with your own entity data.',
  },
)

export type SimulationScenarioCreateConfig = Static<typeof SimulationScenarioCreateConfigSchema>

export const SimulationScenarioEventsCreateSchema = Type.Object(
  {
    notification_setting_id: NotificationSettingIdSchema,
    name: Type.String({ description: 'Name of this simulation.' }),
    type: SimulationScenarioEventsTypeSchema,
    config: Type.Optional(SimulationScenarioCreateConfigSchema),
  },
  {
    ref: 'SimulationScenarioEventsCreate',
    additionalProperties: false,
    description: 'Represents a simulation entity for a scenario when creating.',
  },
)

export type SimulationScenarioEventsCreate = Static<typeof SimulationScenarioEventsCreateSchema>

export const SimulationCreateSchema = Type.Union(
  [SimulationStandardEventsCreateSchema, SimulationScenarioEventsCreateSchema],
  { ref: 'SimulationCreate', description: 'Represents a simulation entity when creating.' },
)

export type SimulationCreate = Static<typeof SimulationCreateSchema>

export const SimulationStandardEventsUpdateSchema = Type.Object(
  {
    notification_setting_id: Type.Optional(NotificationSettingIdSchema),
    name: Type.Optional(Type.String({ description: 'Name of this simulation.' })),
    status: Type.Optional(StatusSchema),
    type: Type.Optional(EventTypeNameSchema),
    payload: Type.Optional(
      Type.Union([SimulationPayloadSchema, Type.Null()], {
        description:
          'Simulation payload. Pass a JSON object that matches the schema for an event type to simulate a custom payload. Set to `null` to clear and populate with a demo example.',
      }),
    ),
  },
  {
    ref: 'SimulationStandardEventsUpdate',
    additionalProperties: false,
    description: 'Represents a simulation entity for a single event when updating.',
  },
)

export type SimulationStandardEventsUpdate = Static<typeof SimulationStandardEventsUpdateSchema>

export const SimulationScenarioEventsUpdateSchema = Type.Object(
  {
    notification_setting_id: Type.Optional(NotificationSettingIdSchema),
    name: Type.Optional(Type.String({ description: 'Name of this simulation.' })),
    status: Type.Optional(StatusSchema),
    type: Type.Optional(SimulationScenarioEventsTypeSchema),
    config: Type.Optional(SimulationScenarioCreateConfigSchema),
  },
  {
    ref: 'SimulationScenarioEventsUpdate',
    additionalProperties: false,
    description: 'Represents a simulation entity for a scenario when updating.',
  },
)

export type SimulationScenarioEventsUpdate = Static<typeof SimulationScenarioEventsUpdateSchema>

export const SimulationUpdateSchema = Type.Union(
  [SimulationStandardEventsUpdateSchema, SimulationScenarioEventsUpdateSchema],
  { ref: 'SimulationUpdate', description: 'Represents a simulation entity when updating.' },
)

export type SimulationUpdate = Static<typeof SimulationUpdateSchema>

export const SimulationsRunIncludeEnumSchema = Type.Literal('events', {
  ref: 'SimulationsRunIncludeEnum',
})

export type SimulationsRunIncludeEnum = Static<typeof SimulationsRunIncludeEnumSchema>

export const SimulationRunIdSchema = Type.String({
  ref: 'SimulationRunId',
  pattern: '^ntfsimrun_[a-z\\d]{26}$',
  description: 'Unique Paddle ID for this simulation run, prefixed with `ntfsimrun_`.',
  examples: ['ntfsimrun_01ghbkd0frb9k95cnhwd1bxpvk'],
  readOnly: true,
})

export type SimulationRunId = Static<typeof SimulationRunIdSchema>

export const SimulationRunStatusSchema = Type.Union(
  [Type.Literal('pending'), Type.Literal('completed'), Type.Literal('canceled')],
  { ref: 'SimulationRunStatus', description: 'Status of this simulation run.', readOnly: true },
)

export type SimulationRunStatus = Static<typeof SimulationRunStatusSchema>

export const SimulationEventIdSchema = Type.String({
  ref: 'SimulationEventId',
  pattern: '^ntfsimevt_[a-z\\d]{26}$',
  description: 'Unique Paddle ID for this simulation event, prefixed with `ntfsimevt_`.',
  examples: ['ntfsimevt_01hvg8ykjrcdr4jvv9rqcbkhfa'],
  readOnly: true,
})

export type SimulationEventId = Static<typeof SimulationEventIdSchema>

export const SimulationEventStatusSchema = Type.Union(
  [
    Type.Literal('pending'),
    Type.Literal('success'),
    Type.Literal('failed'),
    Type.Literal('aborted'),
  ],
  { ref: 'SimulationEventStatus', description: 'Status of this simulation run log.' },
)

export type SimulationEventStatus = Static<typeof SimulationEventStatusSchema>

export const SimulationEventRequestSchema = Type.Object(
  { body: Type.String({ description: 'Request body sent by Paddle.', readOnly: true }) },
  {
    ref: 'SimulationEventRequest',
    description: 'Information about the request. Sent by Paddle as part of the simulation.',
  },
)

export type SimulationEventRequest = Static<typeof SimulationEventRequestSchema>

export const SimulationEventResponseSchema = Type.Object(
  {
    body: Type.String({
      description:
        'Response body sent by the responding server. May be empty for success responses.',
      readOnly: true,
    }),
    status_code: Type.Number({
      description: 'HTTP status code sent by the responding server.',
      readOnly: true,
    }),
  },
  {
    ref: 'SimulationEventResponse',
    description:
      'Information about the response. Sent by the responding server for the notification setting.',
  },
)

export type SimulationEventResponse = Static<typeof SimulationEventResponseSchema>

export const SimulationEventSchema = Type.Object(
  {
    id: SimulationEventIdSchema,
    status: SimulationEventStatusSchema,
    event_type: EventTypeNameSchema,
    payload: SimulationPayloadSchema,
    request: Type.Union([SimulationEventRequestSchema, Type.Null()], {
      description: 'Information about the request. Sent by Paddle as part of the simulation.',
    }),
    response: Type.Union([SimulationEventResponseSchema, Type.Null()], {
      description:
        'Information about the response. Sent by the responding server for the notification setting.',
    }),
    created_at: CreatedAtSchema,
    updated_at: UpdatedAtSchema,
  },
  { ref: 'SimulationEvent', description: 'Represents a simulation event.' },
)

export type SimulationEvent = Static<typeof SimulationEventSchema>

export const SimulationRunSingleEventIncludesModelSchema = Type.Object(
  {
    id: SimulationRunIdSchema,
    status: SimulationRunStatusSchema,
    created_at: CreatedAtSchema,
    updated_at: UpdatedAtSchema,
    type: EventTypeNameSchema,
    events: Type.Optional(
      Type.Array(SimulationEventSchema, {
        description:
          'Events associated with this simulation run. Paddle creates a list of events for each simulation runs. Returned when the\n`include` parameter is used with the `events` value.',
      }),
    ),
  },
  {
    ref: 'SimulationRunSingleEventIncludesModel',
    description: 'Single event simulations play a single event.',
  },
)

export type SimulationRunSingleEventIncludesModel = Static<
  typeof SimulationRunSingleEventIncludesModelSchema
>

export const SimulationRunScenarioIncludesModelSchema = Type.Object(
  {
    id: SimulationRunIdSchema,
    status: SimulationRunStatusSchema,
    created_at: CreatedAtSchema,
    updated_at: UpdatedAtSchema,
    type: SimulationScenarioEventsTypeSchema,
    events: Type.Optional(
      Type.Array(SimulationEventSchema, {
        description:
          'Events associated with this simulation run. Paddle creates a list of events for each simulation runs. Returned when the\n`include` parameter is used with the `events` value.',
      }),
    ),
  },
  {
    ref: 'SimulationRunScenarioIncludesModel',
    description: 'Scenario simulations play all events sent for a subscription lifecycle event.',
  },
)

export type SimulationRunScenarioIncludesModel = Static<
  typeof SimulationRunScenarioIncludesModelSchema
>

export const SimulationRunIncludesSchema = Type.Union(
  [SimulationRunSingleEventIncludesModelSchema, SimulationRunScenarioIncludesModelSchema],
  { ref: 'SimulationRunIncludes', description: 'Represents a simulation run entity.' },
)

export type SimulationRunIncludes = Static<typeof SimulationRunIncludesSchema>

export const SimulationRunSingleEventModelSchema = Type.Object(
  {
    id: SimulationRunIdSchema,
    status: SimulationRunStatusSchema,
    created_at: CreatedAtSchema,
    updated_at: UpdatedAtSchema,
    type: EventTypeNameSchema,
  },
  {
    ref: 'SimulationRunSingleEventModel',
    description: 'Single event simulations play a single event.',
  },
)

export type SimulationRunSingleEventModel = Static<typeof SimulationRunSingleEventModelSchema>

export const SimulationRunScenarioModelSchema = Type.Object(
  {
    id: SimulationRunIdSchema,
    status: SimulationRunStatusSchema,
    created_at: CreatedAtSchema,
    updated_at: UpdatedAtSchema,
    type: SimulationScenarioEventsTypeSchema,
  },
  {
    ref: 'SimulationRunScenarioModel',
    description: 'Scenario simulations play all events sent for a subscription lifecycle event.',
  },
)

export type SimulationRunScenarioModel = Static<typeof SimulationRunScenarioModelSchema>

export const SimulationRunSchema = Type.Union(
  [SimulationRunSingleEventModelSchema, SimulationRunScenarioModelSchema],
  { ref: 'SimulationRun', description: 'Represents a simulation run entity.' },
)

export type SimulationRun = Static<typeof SimulationRunSchema>

export const StatementDescriptorSettingsUpdateSchema = Type.Object(
  { name: Type.Optional(StatementDescriptorNameSchema) },
  {
    ref: 'StatementDescriptorSettingsUpdate',
    description:
      'Represents the statement descriptor settings for your account when updating them.',
  },
)

export type StatementDescriptorSettingsUpdate = Static<
  typeof StatementDescriptorSettingsUpdateSchema
>

export const SubscriptionHistoryActionQuerySchema = Type.Union(
  [
    Type.Literal('subscription_activated'),
    Type.Literal('subscription_address_updated'),
    Type.Literal('subscription_billing_cycle_updated'),
    Type.Literal('subscription_billing_date_updated'),
    Type.Literal('subscription_billing_details_updated'),
    Type.Literal('subscription_business_added'),
    Type.Literal('subscription_business_removed'),
    Type.Literal('subscription_business_updated'),
    Type.Literal('subscription_canceled'),
    Type.Literal('subscription_collection_mode_updated'),
    Type.Literal('subscription_consent_requirement_granted'),
    Type.Literal('subscription_created'),
    Type.Literal('subscription_currency_updated'),
    Type.Literal('subscription_custom_data_updated'),
    Type.Literal('subscription_customer_updated'),
    Type.Literal('subscription_discount_added'),
    Type.Literal('subscription_discount_expired'),
    Type.Literal('subscription_discount_removed'),
    Type.Literal('subscription_item_added'),
    Type.Literal('subscription_item_quantity_updated'),
    Type.Literal('subscription_item_removed'),
    Type.Literal('subscription_one_off_charge_applied'),
    Type.Literal('subscription_past_due'),
    Type.Literal('subscription_paused'),
    Type.Literal('subscription_payment_attempted'),
    Type.Literal('subscription_payment_method_added'),
    Type.Literal('subscription_payment_method_removed'),
    Type.Literal('subscription_payment_method_updated'),
    Type.Literal('subscription_renewed'),
    Type.Literal('subscription_resumed'),
    Type.Literal('subscription_scheduled_change_added'),
    Type.Literal('subscription_scheduled_change_removed'),
    Type.Literal('subscription_scheduled_change_updated'),
  ],
  {
    ref: 'SubscriptionHistoryActionQuery',
    description: 'Used to filter subscription history entries by action type.',
  },
)

export type SubscriptionHistoryActionQuery = Static<typeof SubscriptionHistoryActionQuerySchema>

export const SubscriptionHistorySourceQuerySchema = Type.Union(
  [
    Type.Literal('system'),
    Type.Literal('api'),
    Type.Literal('dashboard'),
    Type.Literal('customer_portal'),
    Type.Literal('support_bot'),
    Type.Literal('retain'),
    Type.Literal('checkout'),
    Type.Literal('external_provider'),
    Type.Literal('paddle_classic'),
    Type.Literal('unknown'),
  ],
  { ref: 'SubscriptionHistorySourceQuery' },
)

export type SubscriptionHistorySourceQuery = Static<typeof SubscriptionHistorySourceQuerySchema>

export const SubscriptionHistoryActorTypeQuerySchema = Type.Union(
  [
    Type.Literal('customer'),
    Type.Literal('user'),
    Type.Literal('api_key'),
    Type.Literal('paddle_staff'),
    Type.Literal('publisher'),
    Type.Literal('system'),
  ],
  { ref: 'SubscriptionHistoryActorTypeQuery' },
)

export type SubscriptionHistoryActorTypeQuery = Static<
  typeof SubscriptionHistoryActorTypeQuerySchema
>

export const SubscriptionHistoryReasonQuerySchema = Type.Union(
  [
    Type.Literal('cardless_trial_ended'),
    Type.Literal('import_issue'),
    Type.Literal('missing_consent'),
    Type.Literal('seller_request'),
    Type.Literal('customer_request'),
    Type.Literal('chargeback'),
    Type.Literal('eu_withdrawal'),
  ],
  { ref: 'SubscriptionHistoryReasonQuery' },
)

export type SubscriptionHistoryReasonQuery = Static<typeof SubscriptionHistoryReasonQuerySchema>

export const SubscriptionHistoryIdSchema = Type.String({
  ref: 'SubscriptionHistoryId',
  pattern: '^subhis_[a-z\\d]{26}$',
  description: 'Unique Paddle ID for this subscription history entry, prefixed with `subhis_`.',
  examples: ['subhis_01kagxfkdpvsdvnm7xw4avwvsp'],
})

export type SubscriptionHistoryId = Static<typeof SubscriptionHistoryIdSchema>

export const SubscriptionHistoryGroupIdSchema = Type.String({
  ref: 'SubscriptionHistoryGroupId',
  pattern: '^subhisgrp_[a-z\\d]{26}$',
  description:
    'Unique Paddle ID for this subscription history group. History entries that occurred at the same time, as part of the same request, share the same group ID. Prefixed with `subhisgrp_`.',
  examples: ['subhisgrp_01kagxffkcme9fhd6srqgkmssd'],
})

export type SubscriptionHistoryGroupId = Static<typeof SubscriptionHistoryGroupIdSchema>

export const ActionSourceSchema = Type.Union(
  [
    Type.Literal('system'),
    Type.Literal('api'),
    Type.Literal('dashboard'),
    Type.Literal('customer_portal'),
    Type.Literal('support_bot'),
    Type.Literal('retain'),
    Type.Literal('checkout'),
    Type.Literal('external_provider'),
    Type.Literal('paddle_classic'),
    Type.Literal('unknown'),
  ],
  { ref: 'ActionSource', description: 'Where the entry originated from.' },
)

export type ActionSource = Static<typeof ActionSourceSchema>

export const ActorTypeSchema = Type.Union(
  [
    Type.Literal('customer'),
    Type.Literal('user'),
    Type.Literal('api_key'),
    Type.Literal('paddle_staff'),
    Type.Literal('publisher'),
    Type.Literal('system'),
  ],
  { ref: 'ActorType', description: 'The type of actor that performed this action.' },
)

export type ActorType = Static<typeof ActorTypeSchema>

export const ActorSchema = Type.Object(
  {
    type: ActorTypeSchema,
    id: Type.Union([Type.String(), Type.Null()], {
      description:
        "The ID of the actor in relation to the `type`. `null` where the type of actor doesn't have an ID.",
    }),
  },
  { ref: 'Actor', description: 'Details about the actor that performed an action.' },
)

export type Actor = Static<typeof ActorSchema>

export const SubscriptionHistoryReasonEnumSchema = Type.Union(
  [
    Type.Literal('cardless_trial_ended'),
    Type.Literal('import_issue'),
    Type.Literal('missing_consent'),
    Type.Literal('seller_request'),
    Type.Literal('customer_request'),
    Type.Literal('chargeback'),
    Type.Literal('eu_withdrawal'),
  ],
  {
    ref: 'SubscriptionHistoryReasonEnum',
    description: 'Why the entry was created. Only applicable to certain actions.',
  },
)

export type SubscriptionHistoryReasonEnum = Static<typeof SubscriptionHistoryReasonEnumSchema>

export const SubscriptionHistoryReasonSchema = Type.Union(
  [SubscriptionHistoryReasonEnumSchema, Type.Null()],
  {
    ref: 'SubscriptionHistoryReason',
    description: 'Why the entry was created. Only applicable to certain actions; `null` otherwise.',
  },
)

export type SubscriptionHistoryReason = Static<typeof SubscriptionHistoryReasonSchema>

export const StatusSubscriptionSchema = Type.Union(
  [
    Type.Literal('active'),
    Type.Literal('canceled'),
    Type.Literal('past_due'),
    Type.Literal('paused'),
    Type.Literal('trialing'),
  ],
  {
    ref: 'StatusSubscription',
    description:
      'Status of this subscription. Set automatically by Paddle. Use the pause subscription or cancel subscription operations to change.',
    readOnly: true,
  },
)

export type StatusSubscription = Static<typeof StatusSubscriptionSchema>

export const SubscriptionHistoryDetailSubscriptionActivatedSchema = Type.Object(
  {
    action: Type.Literal('subscription_activated', {
      description: 'What happened on the subscription.',
    }),
    status: StatusSubscriptionSchema,
    first_billed_at: Type.Union([TimestampSchema, Type.Null()], {
      description:
        'RFC 3339 datetime string of when the subscription was first billed. `null` when the subscription has never been billed — for example, an imported subscription recovering from `past_due`.',
    }),
    next_billed_at: Type.Union([TimestampSchema, Type.Null()], {
      description:
        'RFC 3339 datetime string of when the subscription was next scheduled to be billed at the time of activation. `null` when the subscription has no next billing date — for example, a recovered `past_due` subscription that is scheduled to cancel or pause.',
    }),
    current_billing_period: TimePeriodSchema,
    transaction_id: TransactionIdSchema,
  },
  {
    ref: 'SubscriptionHistoryDetailSubscriptionActivated',
    description: 'Details specific to `subscription_activated` actions.',
  },
)

export type SubscriptionHistoryDetailSubscriptionActivated = Static<
  typeof SubscriptionHistoryDetailSubscriptionActivatedSchema
>

export const SubscriptionHistoryDetailSubscriptionAddressUpdatedSchema = Type.Object(
  {
    action: Type.Literal('subscription_address_updated', {
      description: 'What happened on the subscription.',
    }),
    address: AddressSchema,
  },
  {
    ref: 'SubscriptionHistoryDetailSubscriptionAddressUpdated',
    description: 'Details specific to `subscription_address_updated` actions.',
  },
)

export type SubscriptionHistoryDetailSubscriptionAddressUpdated = Static<
  typeof SubscriptionHistoryDetailSubscriptionAddressUpdatedSchema
>

export const SubscriptionHistoryDetailSubscriptionBillingCycleUpdatedSchema = Type.Object(
  {
    action: Type.Literal('subscription_billing_cycle_updated', {
      description: 'What happened on the subscription.',
    }),
    billing_cycle: DurationSchema,
    current_billing_period: TimePeriodSchema,
    next_billed_at: Type.Union([TimestampSchema, Type.Null()], {
      description:
        'RFC 3339 datetime string of when the subscription was next scheduled to be billed after the billing cycle was updated. `null` if the subscription has no next billing date (for example, paused without a scheduled resume).',
    }),
  },
  {
    ref: 'SubscriptionHistoryDetailSubscriptionBillingCycleUpdated',
    description: 'Details specific to `subscription_billing_cycle_updated` actions.',
  },
)

export type SubscriptionHistoryDetailSubscriptionBillingCycleUpdated = Static<
  typeof SubscriptionHistoryDetailSubscriptionBillingCycleUpdatedSchema
>

export const SubscriptionUpdateProrationBillingModeSchema = Type.Union(
  [
    Type.Literal('prorated_immediately'),
    Type.Literal('prorated_next_billing_period'),
    Type.Literal('full_immediately'),
    Type.Literal('full_next_billing_period'),
    Type.Literal('do_not_bill'),
  ],
  {
    ref: 'SubscriptionUpdateProrationBillingMode',
    description:
      'How Paddle should handle proration calculation for changes made to a subscription or its items. Required when making\nchanges that impact billing.\n\nFor automatically-collected subscriptions, responses may take longer than usual if a proration billing mode that\ncollects for payment immediately is used.',
  },
)

export type SubscriptionUpdateProrationBillingMode = Static<
  typeof SubscriptionUpdateProrationBillingModeSchema
>

export const SubscriptionHistoryDetailSubscriptionBillingDateUpdatedSchema = Type.Object(
  {
    action: Type.Literal('subscription_billing_date_updated', {
      description: 'What happened on the subscription.',
    }),
    next_billed_at: Type.Union([TimestampSchema, Type.Null()], {
      description:
        'RFC 3339 datetime string of the updated billing date. `null` when the subscription has no upcoming billing date, for example when a scheduled pause or cancellation means it will not be billed again.',
    }),
    current_billing_period: TimePeriodSchema,
    transaction_id: Type.Union([TransactionIdSchema, Type.Null()], {
      description:
        'Paddle ID of the transaction created as a result of the billing date change, prefixed with `txn_`. `null` if no transaction was created.',
    }),
    proration_billing_mode: SubscriptionUpdateProrationBillingModeSchema,
  },
  {
    ref: 'SubscriptionHistoryDetailSubscriptionBillingDateUpdated',
    description: 'Details specific to `subscription_billing_date_updated` actions.',
  },
)

export type SubscriptionHistoryDetailSubscriptionBillingDateUpdated = Static<
  typeof SubscriptionHistoryDetailSubscriptionBillingDateUpdatedSchema
>

export const SubscriptionHistoryDetailSubscriptionBillingDetailsUpdatedSchema = Type.Object(
  {
    action: Type.Literal('subscription_billing_details_updated', {
      description: 'What happened on the subscription.',
    }),
    billing_details: BillingDetailsSchema,
  },
  {
    ref: 'SubscriptionHistoryDetailSubscriptionBillingDetailsUpdated',
    description: 'Details specific to `subscription_billing_details_updated` actions.',
  },
)

export type SubscriptionHistoryDetailSubscriptionBillingDetailsUpdated = Static<
  typeof SubscriptionHistoryDetailSubscriptionBillingDetailsUpdatedSchema
>

export const SubscriptionHistoryDetailSubscriptionBusinessAddedSchema = Type.Object(
  {
    action: Type.Literal('subscription_business_added', {
      description: 'What happened on the subscription.',
    }),
    business: BusinessSchema,
  },
  {
    ref: 'SubscriptionHistoryDetailSubscriptionBusinessAdded',
    description: 'Details specific to `subscription_business_added` actions.',
  },
)

export type SubscriptionHistoryDetailSubscriptionBusinessAdded = Static<
  typeof SubscriptionHistoryDetailSubscriptionBusinessAddedSchema
>

export const SubscriptionHistoryDetailSubscriptionBusinessRemovedSchema = Type.Object(
  {
    action: Type.Literal('subscription_business_removed', {
      description: 'What happened on the subscription.',
    }),
    business: BusinessSchema,
  },
  {
    ref: 'SubscriptionHistoryDetailSubscriptionBusinessRemoved',
    description: 'Details specific to `subscription_business_removed` actions.',
  },
)

export type SubscriptionHistoryDetailSubscriptionBusinessRemoved = Static<
  typeof SubscriptionHistoryDetailSubscriptionBusinessRemovedSchema
>

export const SubscriptionHistoryDetailSubscriptionBusinessUpdatedSchema = Type.Object(
  {
    action: Type.Literal('subscription_business_updated', {
      description: 'What happened on the subscription.',
    }),
    business: BusinessSchema,
  },
  {
    ref: 'SubscriptionHistoryDetailSubscriptionBusinessUpdated',
    description: 'Details specific to `subscription_business_updated` actions.',
  },
)

export type SubscriptionHistoryDetailSubscriptionBusinessUpdated = Static<
  typeof SubscriptionHistoryDetailSubscriptionBusinessUpdatedSchema
>

export const SubscriptionHistoryCanceledEffectiveFromSchema = Type.Union(
  [Type.Literal('immediately'), Type.Literal('next_billing_period')],
  {
    ref: 'SubscriptionHistoryCanceledEffectiveFrom',
    description: 'When the subscription cancellation took effect.',
  },
)

export type SubscriptionHistoryCanceledEffectiveFrom = Static<
  typeof SubscriptionHistoryCanceledEffectiveFromSchema
>

export const SubscriptionHistoryDetailSubscriptionCanceledSchema = Type.Object(
  {
    action: Type.Literal('subscription_canceled', {
      description: 'What happened on the subscription.',
    }),
    effective_from: Type.Union([SubscriptionHistoryCanceledEffectiveFromSchema, Type.Null()], {
      description: 'Whether the subscription was canceled immediately, or scheduled to cancel.',
    }),
  },
  {
    ref: 'SubscriptionHistoryDetailSubscriptionCanceled',
    description: 'Details specific to `subscription_canceled` actions.',
  },
)

export type SubscriptionHistoryDetailSubscriptionCanceled = Static<
  typeof SubscriptionHistoryDetailSubscriptionCanceledSchema
>

export const SubscriptionHistoryDetailSubscriptionCollectionModeUpdatedSchema = Type.Object(
  {
    action: Type.Literal('subscription_collection_mode_updated', {
      description: 'What happened on the subscription.',
    }),
    collection_mode: CollectionModeSchema,
  },
  {
    ref: 'SubscriptionHistoryDetailSubscriptionCollectionModeUpdated',
    description: 'Details specific to `subscription_collection_mode_updated` actions.',
  },
)

export type SubscriptionHistoryDetailSubscriptionCollectionModeUpdated = Static<
  typeof SubscriptionHistoryDetailSubscriptionCollectionModeUpdatedSchema
>

export const SubscriptionHistoryDetailSubscriptionConsentRequirementGrantedSchema = Type.Object(
  {
    action: Type.Literal('subscription_consent_requirement_granted', {
      description: 'What happened on the subscription.',
    }),
    consent_requirement: SubscriptionConsentRequirementSchema,
  },
  {
    ref: 'SubscriptionHistoryDetailSubscriptionConsentRequirementGranted',
    description: 'Details specific to `subscription_consent_requirement_granted` actions.',
  },
)

export type SubscriptionHistoryDetailSubscriptionConsentRequirementGranted = Static<
  typeof SubscriptionHistoryDetailSubscriptionConsentRequirementGrantedSchema
>

export const SubscriptionHistoryDetailItemSchema = Type.Object(
  {
    price: PriceSchema,
    quantity: Type.Integer({
      description: 'Quantity of the item on the subscription at the time of the history entry.',
    }),
  },
  {
    ref: 'SubscriptionHistoryDetailItem',
    description:
      'Represents a change to an item on the subscription at the time of a history entry.',
  },
)

export type SubscriptionHistoryDetailItem = Static<typeof SubscriptionHistoryDetailItemSchema>

export const SubscriptionHistoryDiscountTypeSchema = Type.Union(
  [Type.Literal('recurring'), Type.Literal('one-off')],
  { ref: 'SubscriptionHistoryDiscountType', description: 'The type of discount.' },
)

export type SubscriptionHistoryDiscountType = Static<typeof SubscriptionHistoryDiscountTypeSchema>

export const SubscriptionHistoryDiscountSchema = Type.Object(
  {
    discount: DiscountSchema,
    type: SubscriptionHistoryDiscountTypeSchema,
    starts_at: TimestampSchema,
    ends_at: Type.Union([TimestampSchema, Type.Null()], {
      description:
        'RFC 3339 datetime string of when the discount stops being effective on the subscription. `null` if the discount does not have an end date.',
    }),
  },
  {
    ref: 'SubscriptionHistoryDiscount',
    description: 'Details of a discount on a subscription at the time of a history entry.',
  },
)

export type SubscriptionHistoryDiscount = Static<typeof SubscriptionHistoryDiscountSchema>

export const SubscriptionHistoryDetailSubscriptionCreatedSchema = Type.Object(
  {
    action: Type.Literal('subscription_created', {
      description: 'What happened on the subscription.',
    }),
    status: Type.Union([StatusSubscriptionSchema, Type.Null()], {
      description:
        "Status of the subscription when it was created. `null` if created before history recording began and this couldn't be determined.",
    }),
    collection_mode: Type.Union([CollectionModeSchema, Type.Null()], {
      description: 'The collection mode of the subscription when it was created.',
    }),
    billing_details: Type.Union([BillingDetailsSchema, Type.Null()], {
      description:
        'Details for invoicing. Only returned for manually-collected subscriptions (`collection_mode: manual`).',
    }),
    customer: Type.Union([CustomerSchema, Type.Null()], {
      description: 'Customer for the subscription when it was created.',
    }),
    address: Type.Union([AddressSchema, Type.Null()], {
      description: 'Address for the subscription when it was created.',
    }),
    business: Type.Union([BusinessSchema, Type.Null()], {
      description: 'Business for the subscription when it was created.',
    }),
    currency_code: Type.Union([CurrencyCodeSchema, Type.Null()], {
      description:
        'Supported three-letter ISO 4217 currency code of the subscription when it was created.',
    }),
    current_billing_period: Type.Union([TimePeriodSchema, Type.Null()], {
      description: 'Current billing period of the subscription when it was created.',
    }),
    billing_cycle: Type.Union([DurationSchema, Type.Null()], {
      description: 'Billing cycle of the subscription when it was created.',
    }),
    items: Type.Union([Type.Array(SubscriptionHistoryDetailItemSchema), Type.Null()], {
      description: 'Items on the subscription when it was created.',
    }),
    custom_data: Type.Union([CustomDataSchema, Type.Null()], {
      description: 'Custom data of the subscription when it was created.',
    }),
    discount: Type.Union([SubscriptionHistoryDiscountSchema, Type.Null()], {
      description: 'Discount attached to the subscription when it was created.',
    }),
    has_payment_method: Type.Union([Type.Boolean(), Type.Null()], {
      description:
        "Whether the subscription had a payment method when it was created. `null` if this couldn't be determined.",
    }),
  },
  {
    ref: 'SubscriptionHistoryDetailSubscriptionCreated',
    description: 'Details specific to `subscription_created` actions.',
  },
)

export type SubscriptionHistoryDetailSubscriptionCreated = Static<
  typeof SubscriptionHistoryDetailSubscriptionCreatedSchema
>

export const SubscriptionHistoryDetailSubscriptionCurrencyUpdatedSchema = Type.Object(
  {
    action: Type.Literal('subscription_currency_updated', {
      description: 'What happened on the subscription.',
    }),
    currency_code: CurrencyCodeSchema,
  },
  {
    ref: 'SubscriptionHistoryDetailSubscriptionCurrencyUpdated',
    description: 'Details specific to `subscription_currency_updated` actions.',
  },
)

export type SubscriptionHistoryDetailSubscriptionCurrencyUpdated = Static<
  typeof SubscriptionHistoryDetailSubscriptionCurrencyUpdatedSchema
>

export const SubscriptionHistoryDetailSubscriptionCustomDataUpdatedSchema = Type.Object(
  {
    action: Type.Literal('subscription_custom_data_updated', {
      description: 'What happened on the subscription.',
    }),
    custom_data: Type.Union([CustomDataSchema, Type.Null()], {
      description:
        'Updated custom data on the subscription. `null` if custom data was removed. This is what the custom data was changed to.',
    }),
  },
  {
    ref: 'SubscriptionHistoryDetailSubscriptionCustomDataUpdated',
    description: 'Details specific to `subscription_custom_data_updated` actions.',
  },
)

export type SubscriptionHistoryDetailSubscriptionCustomDataUpdated = Static<
  typeof SubscriptionHistoryDetailSubscriptionCustomDataUpdatedSchema
>

export const SubscriptionHistoryDetailSubscriptionCustomerUpdatedSchema = Type.Object(
  {
    action: Type.Literal('subscription_customer_updated', {
      description: 'What happened on the subscription.',
    }),
    customer: CustomerSchema,
  },
  {
    ref: 'SubscriptionHistoryDetailSubscriptionCustomerUpdated',
    description: 'Details specific to `subscription_customer_updated` actions.',
  },
)

export type SubscriptionHistoryDetailSubscriptionCustomerUpdated = Static<
  typeof SubscriptionHistoryDetailSubscriptionCustomerUpdatedSchema
>

export const SubscriptionHistoryDetailSubscriptionDiscountAddedSchema = Type.Object(
  {
    action: Type.Literal('subscription_discount_added', {
      description: 'What happened on the subscription.',
    }),
    discount: SubscriptionHistoryDiscountSchema,
  },
  {
    ref: 'SubscriptionHistoryDetailSubscriptionDiscountAdded',
    description: 'Details specific to `subscription_discount_added` actions.',
  },
)

export type SubscriptionHistoryDetailSubscriptionDiscountAdded = Static<
  typeof SubscriptionHistoryDetailSubscriptionDiscountAddedSchema
>

export const SubscriptionHistoryDetailSubscriptionDiscountExpiredSchema = Type.Object(
  {
    action: Type.Literal('subscription_discount_expired', {
      description: 'What happened on the subscription.',
    }),
    discount: SubscriptionHistoryDiscountSchema,
  },
  {
    ref: 'SubscriptionHistoryDetailSubscriptionDiscountExpired',
    description:
      'Details specific to `subscription_discount_expired` actions. Recorded when a discount is no longer eligible — for example, when the maximum number of billing periods for the discount has been reached.',
  },
)

export type SubscriptionHistoryDetailSubscriptionDiscountExpired = Static<
  typeof SubscriptionHistoryDetailSubscriptionDiscountExpiredSchema
>

export const SubscriptionHistoryDetailSubscriptionDiscountRemovedSchema = Type.Object(
  {
    action: Type.Literal('subscription_discount_removed', {
      description: 'What happened on the subscription.',
    }),
    discount: SubscriptionHistoryDiscountSchema,
  },
  {
    ref: 'SubscriptionHistoryDetailSubscriptionDiscountRemoved',
    description: 'Details specific to `subscription_discount_removed` actions.',
  },
)

export type SubscriptionHistoryDetailSubscriptionDiscountRemoved = Static<
  typeof SubscriptionHistoryDetailSubscriptionDiscountRemovedSchema
>

export const SubscriptionHistoryItemUpdateSummarySchema = Type.Object(
  {
    quantity_delta: Type.Integer({
      description:
        'Signed change in quantity. Positive when the quantity increased (or an item was added), negative when the quantity decreased (or an item was removed).',
    }),
  },
  {
    ref: 'SubscriptionHistoryItemUpdateSummary',
    description:
      'Summary of a quantitative change to an item on a subscription, including the direction and magnitude of the change.',
  },
)

export type SubscriptionHistoryItemUpdateSummary = Static<
  typeof SubscriptionHistoryItemUpdateSummarySchema
>

export const SubscriptionOnPaymentFailureSchema = Type.Union(
  [Type.Literal('prevent_change'), Type.Literal('apply_change')],
  {
    ref: 'SubscriptionOnPaymentFailure',
    description:
      'How Paddle should handle changes made to a subscription or its items if the payment fails during update. If omitted, defaults to `prevent_change`.',
  },
)

export type SubscriptionOnPaymentFailure = Static<typeof SubscriptionOnPaymentFailureSchema>

export const SubscriptionHistoryDetailSubscriptionItemAddedSchema = Type.Object(
  {
    action: Type.Literal('subscription_item_added', {
      description: 'What happened on the subscription.',
    }),
    price: PriceSchema,
    quantity: Type.Integer({
      description: 'Quantity of the item on the subscription after being added.',
    }),
    update_summary: SubscriptionHistoryItemUpdateSummarySchema,
    proration_billing_mode: SubscriptionUpdateProrationBillingModeSchema,
    on_payment_failure: SubscriptionOnPaymentFailureSchema,
    transaction_id: Type.Union([TransactionIdSchema, Type.Null()], {
      description:
        'Paddle ID of the transaction created as a result of the item being added, prefixed with `txn_`. `null` if no transaction was created.',
    }),
  },
  {
    ref: 'SubscriptionHistoryDetailSubscriptionItemAdded',
    description: 'Details specific to `subscription_item_added` actions.',
  },
)

export type SubscriptionHistoryDetailSubscriptionItemAdded = Static<
  typeof SubscriptionHistoryDetailSubscriptionItemAddedSchema
>

export const SubscriptionHistoryDetailSubscriptionItemQuantityUpdatedSchema = Type.Object(
  {
    action: Type.Literal('subscription_item_quantity_updated', {
      description: 'What happened on the subscription.',
    }),
    price: PriceSchema,
    quantity: Type.Integer({
      description: 'Total quantity of the item on the subscription after the change.',
    }),
    update_summary: SubscriptionHistoryItemUpdateSummarySchema,
    proration_billing_mode: SubscriptionUpdateProrationBillingModeSchema,
    on_payment_failure: SubscriptionOnPaymentFailureSchema,
    transaction_id: Type.Union([TransactionIdSchema, Type.Null()], {
      description:
        'Paddle ID of the transaction created as a result of the quantity change, prefixed with `txn_`. `null` if no transaction was created.',
    }),
  },
  {
    ref: 'SubscriptionHistoryDetailSubscriptionItemQuantityUpdated',
    description: 'Details specific to `subscription_item_quantity_updated` actions.',
  },
)

export type SubscriptionHistoryDetailSubscriptionItemQuantityUpdated = Static<
  typeof SubscriptionHistoryDetailSubscriptionItemQuantityUpdatedSchema
>

export const SubscriptionHistoryDetailSubscriptionItemRemovedSchema = Type.Object(
  {
    action: Type.Literal('subscription_item_removed', {
      description: 'What happened on the subscription.',
    }),
    price: PriceSchema,
    quantity: Type.Integer({
      description:
        'Quantity of the item on the subscription after the removal. Always `0` since the item no longer exists on the subscription.',
    }),
    update_summary: SubscriptionHistoryItemUpdateSummarySchema,
    proration_billing_mode: SubscriptionUpdateProrationBillingModeSchema,
    on_payment_failure: SubscriptionOnPaymentFailureSchema,
    transaction_id: Type.Union([TransactionIdSchema, Type.Null()], {
      description:
        'Paddle ID of the transaction created as a result of the item being removed, prefixed with `txn_`. `null` if no transaction was created.',
    }),
  },
  {
    ref: 'SubscriptionHistoryDetailSubscriptionItemRemoved',
    description: 'Details specific to `subscription_item_removed` actions.',
  },
)

export type SubscriptionHistoryDetailSubscriptionItemRemoved = Static<
  typeof SubscriptionHistoryDetailSubscriptionItemRemovedSchema
>

export const SubscriptionHistoryOneOffChargeAppliedEffectiveFromSchema = Type.Union(
  [Type.Literal('immediately'), Type.Literal('next_billing_period')],
  {
    ref: 'SubscriptionHistoryOneOffChargeAppliedEffectiveFrom',
    description: 'When the customer was or will be billed for the one-off charge.',
  },
)

export type SubscriptionHistoryOneOffChargeAppliedEffectiveFrom = Static<
  typeof SubscriptionHistoryOneOffChargeAppliedEffectiveFromSchema
>

export const SubscriptionHistoryDetailSubscriptionOneOffChargeAppliedSchema = Type.Object(
  {
    action: Type.Literal('subscription_one_off_charge_applied', {
      description: 'What happened on the subscription.',
    }),
    effective_from: SubscriptionHistoryOneOffChargeAppliedEffectiveFromSchema,
    items: Type.Array(SubscriptionHistoryDetailItemSchema, {
      description: 'Items that were charged as part of the one-off charge.',
    }),
    on_payment_failure: SubscriptionOnPaymentFailureSchema,
    transaction_id: Type.Union([TransactionIdSchema, Type.Null()], {
      description:
        'Paddle ID of the transaction created for the one-off charge, prefixed with `txn_`. `null` if no transaction was created.',
    }),
  },
  {
    ref: 'SubscriptionHistoryDetailSubscriptionOneOffChargeApplied',
    description: 'Details specific to `subscription_one_off_charge_applied` actions.',
  },
)

export type SubscriptionHistoryDetailSubscriptionOneOffChargeApplied = Static<
  typeof SubscriptionHistoryDetailSubscriptionOneOffChargeAppliedSchema
>

export const SubscriptionHistoryDetailSubscriptionPastDueSchema = Type.Object(
  {
    action: Type.Literal('subscription_past_due', {
      description: 'What happened on the subscription.',
    }),
    status: StatusSubscriptionSchema,
    transaction_id: TransactionIdSchema,
  },
  {
    ref: 'SubscriptionHistoryDetailSubscriptionPastDue',
    description: 'Details specific to `subscription_past_due` actions.',
  },
)

export type SubscriptionHistoryDetailSubscriptionPastDue = Static<
  typeof SubscriptionHistoryDetailSubscriptionPastDueSchema
>

export const SubscriptionHistoryPausedEffectiveFromSchema = Type.Union(
  [Type.Literal('immediately'), Type.Literal('next_billing_period')],
  {
    ref: 'SubscriptionHistoryPausedEffectiveFrom',
    description: 'When the subscription pause took effect.',
  },
)

export type SubscriptionHistoryPausedEffectiveFrom = Static<
  typeof SubscriptionHistoryPausedEffectiveFromSchema
>

export const SubscriptionHistoryDetailSubscriptionPausedSchema = Type.Object(
  {
    action: Type.Literal('subscription_paused', {
      description: 'What happened on the subscription.',
    }),
    effective_from: SubscriptionHistoryPausedEffectiveFromSchema,
    status: StatusSubscriptionSchema,
  },
  {
    ref: 'SubscriptionHistoryDetailSubscriptionPaused',
    description: 'Details specific to `subscription_paused` actions.',
  },
)

export type SubscriptionHistoryDetailSubscriptionPaused = Static<
  typeof SubscriptionHistoryDetailSubscriptionPausedSchema
>

export const SubscriptionHistoryPaymentAttemptedOperationSchema = Type.Union(
  [
    Type.Literal('subscription_update'),
    Type.Literal('subscription_one_off_charge'),
    Type.Literal('subscription_activate'),
  ],
  {
    ref: 'SubscriptionHistoryPaymentAttemptedOperation',
    description: 'The operation that triggered the failed payment attempt.',
  },
)

export type SubscriptionHistoryPaymentAttemptedOperation = Static<
  typeof SubscriptionHistoryPaymentAttemptedOperationSchema
>

export const SubscriptionHistoryDetailSubscriptionPaymentAttemptedSchema = Type.Object(
  {
    action: Type.Literal('subscription_payment_attempted', {
      description: 'What happened on the subscription.',
    }),
    operation: SubscriptionHistoryPaymentAttemptedOperationSchema,
    transaction_id: TransactionIdSchema,
  },
  {
    ref: 'SubscriptionHistoryDetailSubscriptionPaymentAttempted',
    description:
      'Details specific to `subscription_payment_attempted` actions. Recorded when a payment attempt fails for an operation that attempts a payment, like a subscription update or one-time charge. Successful payment outcomes are captured by the relevant action, like `subscription_item_added`, `subscription_one_off_charge_applied`, or `subscription_activated`.',
  },
)

export type SubscriptionHistoryDetailSubscriptionPaymentAttempted = Static<
  typeof SubscriptionHistoryDetailSubscriptionPaymentAttemptedSchema
>

export const SubscriptionHistoryDetailSubscriptionPaymentMethodAddedSchema = Type.Object(
  {
    action: Type.Literal('subscription_payment_method_added', {
      description: 'What happened on the subscription.',
    }),
  },
  {
    ref: 'SubscriptionHistoryDetailSubscriptionPaymentMethodAdded',
    description: 'Details specific to `subscription_payment_method_added` actions.',
  },
)

export type SubscriptionHistoryDetailSubscriptionPaymentMethodAdded = Static<
  typeof SubscriptionHistoryDetailSubscriptionPaymentMethodAddedSchema
>

export const SubscriptionHistoryDetailSubscriptionPaymentMethodRemovedSchema = Type.Object(
  {
    action: Type.Literal('subscription_payment_method_removed', {
      description: 'What happened on the subscription.',
    }),
  },
  {
    ref: 'SubscriptionHistoryDetailSubscriptionPaymentMethodRemoved',
    description: 'Details specific to `subscription_payment_method_removed` actions.',
  },
)

export type SubscriptionHistoryDetailSubscriptionPaymentMethodRemoved = Static<
  typeof SubscriptionHistoryDetailSubscriptionPaymentMethodRemovedSchema
>

export const SubscriptionHistoryDetailSubscriptionPaymentMethodUpdatedSchema = Type.Object(
  {
    action: Type.Literal('subscription_payment_method_updated', {
      description: 'What happened on the subscription.',
    }),
  },
  {
    ref: 'SubscriptionHistoryDetailSubscriptionPaymentMethodUpdated',
    description: 'Details specific to `subscription_payment_method_updated` actions.',
  },
)

export type SubscriptionHistoryDetailSubscriptionPaymentMethodUpdated = Static<
  typeof SubscriptionHistoryDetailSubscriptionPaymentMethodUpdatedSchema
>

export const SubscriptionHistoryDetailSubscriptionRenewedSchema = Type.Object(
  {
    action: Type.Literal('subscription_renewed', {
      description: 'What happened on the subscription.',
    }),
    next_billed_at: TimestampSchema,
    current_billing_period: TimePeriodSchema,
    transaction_id: TransactionIdSchema,
  },
  {
    ref: 'SubscriptionHistoryDetailSubscriptionRenewed',
    description: 'Details specific to `subscription_renewed` actions.',
  },
)

export type SubscriptionHistoryDetailSubscriptionRenewed = Static<
  typeof SubscriptionHistoryDetailSubscriptionRenewedSchema
>

export const SubscriptionOnResumeSchema = Type.Union(
  [Type.Literal('continue_existing_billing_period'), Type.Literal('start_new_billing_period')],
  {
    ref: 'SubscriptionOnResume',
    description:
      'How Paddle should set the billing period for the subscription when resuming. If omitted, defaults to `start_new_billing_period`.',
  },
)

export type SubscriptionOnResume = Static<typeof SubscriptionOnResumeSchema>

export const SubscriptionHistoryDetailSubscriptionResumedSchema = Type.Object(
  {
    action: Type.Literal('subscription_resumed', {
      description: 'What happened on the subscription.',
    }),
    status: StatusSubscriptionSchema,
    on_resume: SubscriptionOnResumeSchema,
  },
  {
    ref: 'SubscriptionHistoryDetailSubscriptionResumed',
    description: 'Details specific to `subscription_resumed` actions.',
  },
)

export type SubscriptionHistoryDetailSubscriptionResumed = Static<
  typeof SubscriptionHistoryDetailSubscriptionResumedSchema
>

export const SubscriptionHistoryDetailSubscriptionScheduledChangeAddedSchema = Type.Object(
  {
    action: Type.Literal('subscription_scheduled_change_added', {
      description: 'What happened on the subscription.',
    }),
    scheduled_change: SubscriptionScheduledChangeSchema,
  },
  {
    ref: 'SubscriptionHistoryDetailSubscriptionScheduledChangeAdded',
    description: 'Details specific to `subscription_scheduled_change_added` actions.',
  },
)

export type SubscriptionHistoryDetailSubscriptionScheduledChangeAdded = Static<
  typeof SubscriptionHistoryDetailSubscriptionScheduledChangeAddedSchema
>

export const SubscriptionHistoryDetailSubscriptionScheduledChangeRemovedSchema = Type.Object(
  {
    action: Type.Literal('subscription_scheduled_change_removed', {
      description: 'What happened on the subscription.',
    }),
    scheduled_change: SubscriptionScheduledChangeSchema,
  },
  {
    ref: 'SubscriptionHistoryDetailSubscriptionScheduledChangeRemoved',
    description: 'Details specific to `subscription_scheduled_change_removed` actions.',
  },
)

export type SubscriptionHistoryDetailSubscriptionScheduledChangeRemoved = Static<
  typeof SubscriptionHistoryDetailSubscriptionScheduledChangeRemovedSchema
>

export const SubscriptionHistoryDetailSubscriptionScheduledChangeUpdatedSchema = Type.Object(
  {
    action: Type.Literal('subscription_scheduled_change_updated', {
      description: 'What happened on the subscription.',
    }),
    scheduled_change: SubscriptionScheduledChangeSchema,
  },
  {
    ref: 'SubscriptionHistoryDetailSubscriptionScheduledChangeUpdated',
    description: 'Details specific to `subscription_scheduled_change_updated` actions.',
  },
)

export type SubscriptionHistoryDetailSubscriptionScheduledChangeUpdated = Static<
  typeof SubscriptionHistoryDetailSubscriptionScheduledChangeUpdatedSchema
>

export const SubscriptionHistoryDetailSchema = Type.Union(
  [
    Type.Intersect([
      SubscriptionHistoryDetailSubscriptionActivatedSchema,
      Type.Object({ action: Type.Literal('subscription_activated') }),
    ]),
    Type.Intersect([
      SubscriptionHistoryDetailSubscriptionAddressUpdatedSchema,
      Type.Object({ action: Type.Literal('subscription_address_updated') }),
    ]),
    Type.Intersect([
      SubscriptionHistoryDetailSubscriptionBillingCycleUpdatedSchema,
      Type.Object({ action: Type.Literal('subscription_billing_cycle_updated') }),
    ]),
    Type.Intersect([
      SubscriptionHistoryDetailSubscriptionBillingDateUpdatedSchema,
      Type.Object({ action: Type.Literal('subscription_billing_date_updated') }),
    ]),
    Type.Intersect([
      SubscriptionHistoryDetailSubscriptionBillingDetailsUpdatedSchema,
      Type.Object({ action: Type.Literal('subscription_billing_details_updated') }),
    ]),
    Type.Intersect([
      SubscriptionHistoryDetailSubscriptionBusinessAddedSchema,
      Type.Object({ action: Type.Literal('subscription_business_added') }),
    ]),
    Type.Intersect([
      SubscriptionHistoryDetailSubscriptionBusinessRemovedSchema,
      Type.Object({ action: Type.Literal('subscription_business_removed') }),
    ]),
    Type.Intersect([
      SubscriptionHistoryDetailSubscriptionBusinessUpdatedSchema,
      Type.Object({ action: Type.Literal('subscription_business_updated') }),
    ]),
    Type.Intersect([
      SubscriptionHistoryDetailSubscriptionCanceledSchema,
      Type.Object({ action: Type.Literal('subscription_canceled') }),
    ]),
    Type.Intersect([
      SubscriptionHistoryDetailSubscriptionCollectionModeUpdatedSchema,
      Type.Object({ action: Type.Literal('subscription_collection_mode_updated') }),
    ]),
    Type.Intersect([
      SubscriptionHistoryDetailSubscriptionConsentRequirementGrantedSchema,
      Type.Object({ action: Type.Literal('subscription_consent_requirement_granted') }),
    ]),
    Type.Intersect([
      SubscriptionHistoryDetailSubscriptionCreatedSchema,
      Type.Object({ action: Type.Literal('subscription_created') }),
    ]),
    Type.Intersect([
      SubscriptionHistoryDetailSubscriptionCurrencyUpdatedSchema,
      Type.Object({ action: Type.Literal('subscription_currency_updated') }),
    ]),
    Type.Intersect([
      SubscriptionHistoryDetailSubscriptionCustomDataUpdatedSchema,
      Type.Object({ action: Type.Literal('subscription_custom_data_updated') }),
    ]),
    Type.Intersect([
      SubscriptionHistoryDetailSubscriptionCustomerUpdatedSchema,
      Type.Object({ action: Type.Literal('subscription_customer_updated') }),
    ]),
    Type.Intersect([
      SubscriptionHistoryDetailSubscriptionDiscountAddedSchema,
      Type.Object({ action: Type.Literal('subscription_discount_added') }),
    ]),
    Type.Intersect([
      SubscriptionHistoryDetailSubscriptionDiscountExpiredSchema,
      Type.Object({ action: Type.Literal('subscription_discount_expired') }),
    ]),
    Type.Intersect([
      SubscriptionHistoryDetailSubscriptionDiscountRemovedSchema,
      Type.Object({ action: Type.Literal('subscription_discount_removed') }),
    ]),
    Type.Intersect([
      SubscriptionHistoryDetailSubscriptionItemAddedSchema,
      Type.Object({ action: Type.Literal('subscription_item_added') }),
    ]),
    Type.Intersect([
      SubscriptionHistoryDetailSubscriptionItemQuantityUpdatedSchema,
      Type.Object({ action: Type.Literal('subscription_item_quantity_updated') }),
    ]),
    Type.Intersect([
      SubscriptionHistoryDetailSubscriptionItemRemovedSchema,
      Type.Object({ action: Type.Literal('subscription_item_removed') }),
    ]),
    Type.Intersect([
      SubscriptionHistoryDetailSubscriptionOneOffChargeAppliedSchema,
      Type.Object({ action: Type.Literal('subscription_one_off_charge_applied') }),
    ]),
    Type.Intersect([
      SubscriptionHistoryDetailSubscriptionPastDueSchema,
      Type.Object({ action: Type.Literal('subscription_past_due') }),
    ]),
    Type.Intersect([
      SubscriptionHistoryDetailSubscriptionPausedSchema,
      Type.Object({ action: Type.Literal('subscription_paused') }),
    ]),
    Type.Intersect([
      SubscriptionHistoryDetailSubscriptionPaymentAttemptedSchema,
      Type.Object({ action: Type.Literal('subscription_payment_attempted') }),
    ]),
    Type.Intersect([
      SubscriptionHistoryDetailSubscriptionPaymentMethodAddedSchema,
      Type.Object({ action: Type.Literal('subscription_payment_method_added') }),
    ]),
    Type.Intersect([
      SubscriptionHistoryDetailSubscriptionPaymentMethodRemovedSchema,
      Type.Object({ action: Type.Literal('subscription_payment_method_removed') }),
    ]),
    Type.Intersect([
      SubscriptionHistoryDetailSubscriptionPaymentMethodUpdatedSchema,
      Type.Object({ action: Type.Literal('subscription_payment_method_updated') }),
    ]),
    Type.Intersect([
      SubscriptionHistoryDetailSubscriptionRenewedSchema,
      Type.Object({ action: Type.Literal('subscription_renewed') }),
    ]),
    Type.Intersect([
      SubscriptionHistoryDetailSubscriptionResumedSchema,
      Type.Object({ action: Type.Literal('subscription_resumed') }),
    ]),
    Type.Intersect([
      SubscriptionHistoryDetailSubscriptionScheduledChangeAddedSchema,
      Type.Object({ action: Type.Literal('subscription_scheduled_change_added') }),
    ]),
    Type.Intersect([
      SubscriptionHistoryDetailSubscriptionScheduledChangeRemovedSchema,
      Type.Object({ action: Type.Literal('subscription_scheduled_change_removed') }),
    ]),
    Type.Intersect([
      SubscriptionHistoryDetailSubscriptionScheduledChangeUpdatedSchema,
      Type.Object({ action: Type.Literal('subscription_scheduled_change_updated') }),
    ]),
  ],
  { ref: 'SubscriptionHistoryDetail' },
)

export type SubscriptionHistoryDetail = Static<typeof SubscriptionHistoryDetailSchema>

export const SubscriptionHistorySchema = Type.Object(
  {
    id: SubscriptionHistoryIdSchema,
    group_id: SubscriptionHistoryGroupIdSchema,
    subscription_id: SubscriptionIdSchema,
    occurred_at: TimestampSchema,
    source: ActionSourceSchema,
    actor: ActorSchema,
    reason: SubscriptionHistoryReasonSchema,
    detail: SubscriptionHistoryDetailSchema,
  },
  { ref: 'SubscriptionHistory', description: 'Represents a subscription history entry.' },
)

export type SubscriptionHistory = Static<typeof SubscriptionHistorySchema>

export const SubscriptionIncludesSchema = Type.Object(
  {
    id: SubscriptionIdSchema,
    status: StatusSubscriptionSchema,
    customer_id: CustomerIdSchema,
    address_id: AddressIdSchema,
    business_id: Type.Union([BusinessIdSchema, Type.Null()], {
      description: 'Paddle ID of the business that this subscription is for, prefixed with `biz_`.',
    }),
    currency_code: CurrencyCodeSchema,
    created_at: CreatedAtSchema,
    updated_at: UpdatedAtSchema,
    started_at: Type.Union([TimestampSchema, Type.Null()], {
      description:
        'RFC 3339 datetime string of when this subscription started. This may be different from `first_billed_at` if the subscription started in trial.',
      readOnly: true,
    }),
    first_billed_at: Type.Union([TimestampSchema, Type.Null()], {
      description:
        'RFC 3339 datetime string of when this subscription was first billed. This may be different from `started_at` if the subscription started in trial.',
      readOnly: true,
    }),
    next_billed_at: Type.Union([TimestampSchema, Type.Null()], {
      description:
        'RFC 3339 datetime string of when this subscription is next scheduled to be billed.',
    }),
    paused_at: Type.Union([TimestampSchema, Type.Null()], {
      description:
        'RFC 3339 datetime string of when this subscription was paused. Set automatically by Paddle when the pause subscription operation is used. `null` if not paused.',
      readOnly: true,
    }),
    canceled_at: Type.Union([TimestampSchema, Type.Null()], {
      description:
        'RFC 3339 datetime string of when this subscription was canceled. Set automatically by Paddle when the cancel subscription operation is used. `null` if not canceled.',
      readOnly: true,
    }),
    discount: Type.Union([SubscriptionDiscountSchema, Type.Null()], {
      description: 'Details of the discount applied to this subscription.',
    }),
    collection_mode: Type.Optional(
      Type.Intersect([CollectionModeSchema], {
        default: 'automatic',
        description:
          'How payment is collected for transactions created for this subscription. `automatic` for checkout, `manual` for invoices.',
      }),
    ),
    billing_details: Type.Union([BillingDetailsSchema, Type.Null()], {
      description: 'Details for invoicing. Required if `collection_mode` is `manual`.',
    }),
    current_billing_period: Type.Union([TimePeriodSchema, Type.Null()], {
      description:
        'Current billing period for this subscription. Set automatically by Paddle based on the billing cycle. `null` for `paused` and `canceled` subscriptions.',
      readOnly: true,
    }),
    billing_cycle: DurationSchema,
    scheduled_change: Type.Union([SubscriptionScheduledChangeSchema, Type.Null()], {
      description:
        "Change that's scheduled to be applied to a subscription. Use the pause subscription, cancel subscription, and resume subscription operations to create scheduled changes. `null` if no scheduled changes.",
    }),
    management_urls: SubscriptionManagementUrlsSchema,
    items: Type.Array(ItemSubscriptionSchema, {
      minItems: 1,
      maxItems: 100,
      description: 'List of items on this subscription. Only recurring items are returned.',
      readOnly: true,
    }),
    custom_data: Type.Union([CustomDataSchema, Type.Null()], {
      description: 'Your own structured key-value data.',
    }),
    import_meta: Type.Union([ImportMetaSubscriptionSchema, Type.Null()], {
      description: 'Import information for this entity. `null` if this entity is not imported.',
    }),
    consent_requirements: Type.Array(SubscriptionConsentRequirementSchema, {
      description:
        "List of active consent requirements for the subscription's current billing period.",
    }),
    next_transaction: Type.Optional(
      Type.Union([SubscriptionNextTransactionSchema, Type.Null()], {
        description:
          "Preview of the next transaction for this subscription. May include prorated charges that aren't yet billed and one-time charges. Returned when the `include` parameter is used with the `next_transaction` value. `null` if the subscription is scheduled to cancel or pause.",
      }),
    ),
    recurring_transaction_details: Type.Optional(TransactionPreviewDetailsSchema),
  },
  {
    ref: 'SubscriptionIncludes',
    description: 'Represents a subscription entity with included entities.',
  },
)

export type SubscriptionIncludes = Static<typeof SubscriptionIncludesSchema>

export const SubscriptionSchema = Type.Object(
  {
    id: SubscriptionIdSchema,
    status: StatusSubscriptionSchema,
    customer_id: CustomerIdSchema,
    address_id: AddressIdSchema,
    business_id: Type.Union([BusinessIdSchema, Type.Null()], {
      description: 'Paddle ID of the business that this subscription is for, prefixed with `biz_`.',
    }),
    currency_code: CurrencyCodeSchema,
    created_at: CreatedAtSchema,
    updated_at: UpdatedAtSchema,
    started_at: Type.Union([TimestampSchema, Type.Null()], {
      description:
        'RFC 3339 datetime string of when this subscription started. This may be different from `first_billed_at` if the subscription started in trial.',
      readOnly: true,
    }),
    first_billed_at: Type.Union([TimestampSchema, Type.Null()], {
      description:
        'RFC 3339 datetime string of when this subscription was first billed. This may be different from `started_at` if the subscription started in trial.',
      readOnly: true,
    }),
    next_billed_at: Type.Union([TimestampSchema, Type.Null()], {
      description:
        'RFC 3339 datetime string of when this subscription is next scheduled to be billed.',
    }),
    paused_at: Type.Union([TimestampSchema, Type.Null()], {
      description:
        'RFC 3339 datetime string of when this subscription was paused. Set automatically by Paddle when the pause subscription operation is used. `null` if not paused.',
      readOnly: true,
    }),
    canceled_at: Type.Union([TimestampSchema, Type.Null()], {
      description:
        'RFC 3339 datetime string of when this subscription was canceled. Set automatically by Paddle when the cancel subscription operation is used. `null` if not canceled.',
      readOnly: true,
    }),
    discount: Type.Union([SubscriptionDiscountSchema, Type.Null()], {
      description: 'Details of the discount applied to this subscription.',
    }),
    collection_mode: Type.Optional(
      Type.Intersect([CollectionModeSchema], {
        default: 'automatic',
        description:
          'How payment is collected for transactions created for this subscription. `automatic` for checkout, `manual` for invoices.',
      }),
    ),
    billing_details: Type.Union([BillingDetailsSchema, Type.Null()], {
      description: 'Details for invoicing. Required if `collection_mode` is `manual`.',
    }),
    current_billing_period: Type.Union([TimePeriodSchema, Type.Null()], {
      description:
        'Current billing period for this subscription. Set automatically by Paddle based on the billing cycle. `null` for `paused` and `canceled` subscriptions.',
      readOnly: true,
    }),
    billing_cycle: DurationSchema,
    scheduled_change: Type.Union([SubscriptionScheduledChangeSchema, Type.Null()], {
      description:
        "Change that's scheduled to be applied to a subscription. Use the pause subscription, cancel subscription, and resume subscription operations to create scheduled changes. `null` if no scheduled changes.",
    }),
    management_urls: SubscriptionManagementUrlsSchema,
    items: Type.Array(ItemSubscriptionSchema, {
      minItems: 1,
      maxItems: 100,
      description: 'List of items on this subscription. Only recurring items are returned.',
      readOnly: true,
    }),
    custom_data: Type.Union([CustomDataSchema, Type.Null()], {
      description: 'Your own structured key-value data.',
    }),
    import_meta: Type.Union([ImportMetaSubscriptionSchema, Type.Null()], {
      description: 'Import information for this entity. `null` if this entity is not imported.',
    }),
    consent_requirements: Type.Array(SubscriptionConsentRequirementSchema, {
      description:
        "List of active consent requirements for the subscription's current billing period.",
    }),
  },
  { ref: 'Subscription', description: 'Represents a subscription entity.' },
)

export type Subscription = Static<typeof SubscriptionSchema>

export const BillingDetailsCreateSchema = Type.Object(
  {
    enable_checkout: Type.Optional(
      Type.Boolean({
        description:
          'Whether the related transaction may be paid using Paddle Checkout. If omitted when creating a transaction, defaults to `false`.',
        default: false,
      }),
    ),
    purchase_order_number: Type.Optional(
      Type.String({
        maxLength: 100,
        description: 'Customer purchase order number. Appears on invoice documents.',
      }),
    ),
    additional_information: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          'Notes or other information to include on this invoice. Appears on invoice documents.',
      }),
    ),
    payment_terms: DurationSchema,
  },
  {
    ref: 'BillingDetailsCreate',
    description: 'Details for invoicing. Required if `collection_mode` is `manual`.',
  },
)

export type BillingDetailsCreate = Static<typeof BillingDetailsCreateSchema>

export const CollectionModeQuerySchema = Type.Union(
  [Type.Literal('automatic'), Type.Literal('manual')],
  { ref: 'CollectionModeQuery' },
)

export type CollectionModeQuery = Static<typeof CollectionModeQuerySchema>

export const ScheduledChangeActionQuerySchema = Type.Union(
  [Type.Literal('cancel'), Type.Literal('pause'), Type.Literal('resume'), Type.Literal('none')],
  { ref: 'ScheduledChangeActionQuery' },
)

export type ScheduledChangeActionQuery = Static<typeof ScheduledChangeActionQuerySchema>

export const SubscriptionStatusQuerySchema = Type.Union(
  [
    Type.Literal('active'),
    Type.Literal('canceled'),
    Type.Literal('past_due'),
    Type.Literal('paused'),
    Type.Literal('trialing'),
  ],
  { ref: 'SubscriptionStatusQuery' },
)

export type SubscriptionStatusQuery = Static<typeof SubscriptionStatusQuerySchema>

export const SubscriptionIncludeEnumSchema = Type.Union(
  [Type.Literal('next_transaction'), Type.Literal('recurring_transaction_details')],
  { ref: 'SubscriptionIncludeEnum' },
)

export type SubscriptionIncludeEnum = Static<typeof SubscriptionIncludeEnumSchema>

export const EffectiveFromSchema = Type.Union(
  [Type.Literal('next_billing_period'), Type.Literal('immediately')],
  {
    ref: 'EffectiveFrom',
    description:
      'When this subscription change should take effect from. Defaults to `next_billing_period`, which creates a\n`scheduled_change` to apply the subscription change at the end of the billing period.',
  },
)

export type EffectiveFrom = Static<typeof EffectiveFromSchema>

export const SubscriptionUpdateDiscountSchema = Type.Object(
  { id: DiscountIdSchema, effective_from: EffectiveFromSchema },
  {
    ref: 'SubscriptionUpdateDiscount',
    description:
      'Details of the discount applied to this subscription. Include to add a discount to a subscription. `null` to remove a discount.',
  },
)

export type SubscriptionUpdateDiscount = Static<typeof SubscriptionUpdateDiscountSchema>

export const BillingDetailsUpdateSchema = Type.Object(
  {
    enable_checkout: Type.Optional(
      Type.Boolean({
        description: 'Whether the related transaction may be paid using Paddle Checkout.',
        default: false,
      }),
    ),
    purchase_order_number: Type.Optional(
      Type.String({
        maxLength: 100,
        description: 'Customer purchase order number. Appears on invoice documents.',
      }),
    ),
    additional_information: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          'Notes or other information to include on this invoice. Appears on invoice documents.',
      }),
    ),
    payment_terms: Type.Optional(DurationSchema),
  },
  {
    ref: 'BillingDetailsUpdate',
    description: 'Details for invoicing. Required if `collection_mode` is `manual`.',
  },
)

export type BillingDetailsUpdate = Static<typeof BillingDetailsUpdateSchema>

export const SubscriptionUpdateItemSchema = Type.Object(
  {
    price_id: PriceIdSchema,
    quantity: Type.Optional(
      Type.Number({
        minimum: 1,
        description:
          'Quantity of this item to add to the subscription. If updating an existing item and not changing the quantity, you may omit `quantity`.',
      }),
    ),
  },
  { ref: 'SubscriptionUpdateItem', additionalProperties: false },
)

export type SubscriptionUpdateItem = Static<typeof SubscriptionUpdateItemSchema>

export const SubscriptionItemCreateWithPriceSchema = Type.Object(
  {
    quantity: Type.Integer({ minimum: 1, description: 'Quantity to bill for.', examples: [5] }),
    price: TransactionPriceCreateWithProductIdSchema,
  },
  { ref: 'SubscriptionItemCreateWithPrice' },
)

export type SubscriptionItemCreateWithPrice = Static<typeof SubscriptionItemCreateWithPriceSchema>

export const TransactionSubscriptionProductCreateSchema = Type.Object(
  {
    name: Type.String({ minLength: 1, maxLength: 200, description: 'Name of this product.' }),
    description: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'Short description for this product.',
      }),
    ),
    tax_category: TaxCategorySchema,
    image_url: Type.Optional(
      Type.Union([ImageUrlSchema, Type.Null(), EmptyStringSchema], {
        description:
          'Image for this product. Included in the checkout and on some customer documents.',
      }),
    ),
    custom_data: Type.Optional(
      Type.Union([CustomDataSchema, Type.Null()], {
        description: 'Your own structured key-value data.',
      }),
    ),
  },
  { ref: 'TransactionSubscriptionProductCreate', additionalProperties: false },
)

export type TransactionSubscriptionProductCreate = Static<
  typeof TransactionSubscriptionProductCreateSchema
>

export const TransactionPriceCreateWithProductSchema = Type.Object(
  {
    description: Type.String({
      minLength: 2,
      maxLength: 500,
      description:
        'Internal description for this price, not shown to customers. Typically notes for your team.',
    }),
    name: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          'Name of this price, shown to customers at checkout and on invoices. Typically describes how often the related product bills.',
      }),
    ),
    billing_cycle: Type.Optional(
      Type.Union([DurationSchema, Type.Null()], {
        description:
          'How often this price should be charged. `null` if price is non-recurring (one-time).',
      }),
    ),
    trial_period: Type.Optional(
      Type.Union([PriceTrialDurationCreateSchema, Type.Null()], {
        description:
          'Trial period for the product related to this price. The billing cycle begins once the trial period is over. `null` for no trial period. Requires `billing_cycle`.',
      }),
    ),
    tax_mode: Type.Optional(Type.Intersect([TaxModeSchema], { default: 'account_setting' })),
    unit_price: MoneySchema,
    unit_price_overrides: Type.Optional(
      Type.Array(UnitPriceOverrideSchema, {
        maxItems: 250,
        description:
          'List of unit price overrides. Use to override the base price with a custom price and currency for a country or group of countries.',
      }),
    ),
    quantity: Type.Optional(PriceQuantitySchema),
    custom_data: Type.Optional(
      Type.Union([CustomDataSchema, Type.Null()], {
        description: 'Your own structured key-value data.',
      }),
    ),
    product: TransactionSubscriptionProductCreateSchema,
  },
  { ref: 'TransactionPriceCreateWithProduct' },
)

export type TransactionPriceCreateWithProduct = Static<
  typeof TransactionPriceCreateWithProductSchema
>

export const SubscriptionItemCreateWithPriceAndProductSchema = Type.Object(
  {
    quantity: Type.Integer({ minimum: 1, description: 'Quantity to bill for.', examples: [5] }),
    price: TransactionPriceCreateWithProductSchema,
  },
  { ref: 'SubscriptionItemCreateWithPriceAndProduct' },
)

export type SubscriptionItemCreateWithPriceAndProduct = Static<
  typeof SubscriptionItemCreateWithPriceAndProductSchema
>

export const SubscriptionUpdateItemsSchema = Type.Union(
  [
    SubscriptionUpdateItemSchema,
    SubscriptionItemCreateWithPriceSchema,
    SubscriptionItemCreateWithPriceAndProductSchema,
  ],
  { ref: 'SubscriptionUpdateItems' },
)

export type SubscriptionUpdateItems = Static<typeof SubscriptionUpdateItemsSchema>

export const SubscriptionUpdateSchema = Type.Object(
  {
    customer_id: Type.Optional(CustomerIdSchema),
    address_id: Type.Optional(AddressIdSchema),
    business_id: Type.Optional(
      Type.Union([BusinessIdSchema, Type.Null()], {
        description:
          'Paddle ID of the business that this subscription is for, prefixed with `biz_`. Include to change the business for a subscription.',
      }),
    ),
    currency_code: Type.Optional(CurrencyCodeSchema),
    next_billed_at: Type.Optional(TimestampSchema),
    discount: Type.Optional(
      Type.Union([SubscriptionUpdateDiscountSchema, Type.Null()], {
        description:
          'Details of the discount applied to this subscription. Include to add a discount to a subscription. `null` to remove a discount.',
      }),
    ),
    collection_mode: Type.Optional(CollectionModeSchema),
    billing_details: Type.Optional(
      Type.Union([BillingDetailsUpdateSchema, Type.Null()], {
        description:
          'Details for invoicing. Required if `collection_mode` is `manual`. `null` if changing `collection_mode` to `automatic`.',
      }),
    ),
    scheduled_change: Type.Optional(
      Type.Null({
        description:
          "Change that's scheduled to be applied to a subscription. When updating, you may only set to `null` to remove a scheduled change. Use the pause subscription, cancel subscription, and resume subscription operations to create scheduled changes.",
      }),
    ),
    items: Type.Optional(
      Type.Array(SubscriptionUpdateItemsSchema, {
        minItems: 1,
        maxItems: 100,
        description:
          'List of items on this subscription. Only recurring items may be added. Send the complete list of items that should be on this subscription, including existing items to retain.',
      }),
    ),
    custom_data: Type.Optional(
      Type.Union([CustomDataSchema, Type.Null()], {
        description: 'Your own structured key-value data.',
      }),
    ),
    proration_billing_mode: Type.Optional(SubscriptionUpdateProrationBillingModeSchema),
    on_payment_failure: Type.Optional(
      Type.Intersect([SubscriptionOnPaymentFailureSchema], { default: 'prevent_change' }),
    ),
  },
  {
    ref: 'SubscriptionUpdate',
    description: 'Represents a subscription entity when updating subscriptions.',
  },
)

export type SubscriptionUpdate = Static<typeof SubscriptionUpdateSchema>

export const UpdateSummaryResultActionSchema = Type.Union(
  [Type.Literal('credit'), Type.Literal('charge')],
  {
    ref: 'UpdateSummaryResultAction',
    description: 'Whether the subscription change results in a prorated credit or a charge.',
  },
)

export type UpdateSummaryResultAction = Static<typeof UpdateSummaryResultActionSchema>

export const UpdateSummaryResultSchema = Type.Object(
  {
    action: UpdateSummaryResultActionSchema,
    amount: Type.String({
      description: 'Amount representing the result of this update, either a charge or a credit.',
    }),
    currency_code: CurrencyCodeSchema,
  },
  {
    ref: 'UpdateSummaryResult',
    description:
      'Details of the result of credits and charges. Where the total of any credit adjustments is greater than the total charge, the result is a prorated credit; otherwise, the result is a prorated charge.',
  },
)

export type UpdateSummaryResult = Static<typeof UpdateSummaryResultSchema>

export const UpdateSummarySchema = Type.Object(
  { credit: MoneySchema, charge: MoneySchema, result: UpdateSummaryResultSchema },
  {
    ref: 'UpdateSummary',
    description:
      'Impact of this subscription change. Includes whether the change results in a charge or credit, and totals for prorated amounts.',
  },
)

export type UpdateSummary = Static<typeof UpdateSummarySchema>

export const SubscriptionPreviewSchema = Type.Object(
  {
    status: StatusSubscriptionSchema,
    customer_id: CustomerIdSchema,
    address_id: AddressIdSchema,
    business_id: Type.Union([BusinessIdSchema, Type.Null()], {
      description: 'Paddle ID of the business that this subscription is for, prefixed with `biz_`.',
    }),
    currency_code: CurrencyCodeSchema,
    created_at: CreatedAtSchema,
    updated_at: UpdatedAtSchema,
    started_at: Type.Union([TimestampSchema, Type.Null()], {
      description:
        'RFC 3339 datetime string of when this subscription started. This may be different from `first_billed_at` if the subscription started in trial.',
      readOnly: true,
    }),
    first_billed_at: Type.Union([TimestampSchema, Type.Null()], {
      description:
        'RFC 3339 datetime string of when this subscription was first billed. This may be different from `started_at` if the subscription started in trial.',
      readOnly: true,
    }),
    next_billed_at: Type.Union([TimestampSchema, Type.Null()], {
      description:
        'RFC 3339 datetime string of when this subscription is next scheduled to be billed.',
    }),
    paused_at: Type.Union([TimestampSchema, Type.Null()], {
      description:
        'RFC 3339 datetime string of when this subscription was paused. Set automatically by Paddle when the pause subscription operation is used. `null` if not paused.',
      readOnly: true,
    }),
    canceled_at: Type.Union([TimestampSchema, Type.Null()], {
      description:
        'RFC 3339 datetime string of when this subscription was canceled. Set automatically by Paddle when the cancel subscription operation is used. `null` if not canceled.',
      readOnly: true,
    }),
    discount: Type.Union([SubscriptionDiscountSchema, Type.Null()], {
      description: 'Details of the discount applied to this subscription.',
    }),
    collection_mode: Type.Optional(
      Type.Intersect([CollectionModeSchema], {
        default: 'automatic',
        description:
          'How payment is collected for transactions created for this subscription. `automatic` for checkout, `manual` for invoices.',
      }),
    ),
    billing_details: Type.Union([BillingDetailsSchema, Type.Null()], {
      description: 'Details for invoicing. Required if `collection_mode` is `manual`.',
    }),
    current_billing_period: Type.Union([TimePeriodSchema, Type.Null()], {
      description:
        'Current billing period for this subscription. Set automatically by Paddle based on the billing cycle. `null` for `paused` and `canceled` subscriptions.',
      readOnly: true,
    }),
    billing_cycle: DurationSchema,
    scheduled_change: Type.Union([SubscriptionScheduledChangeSchema, Type.Null()], {
      description:
        "Change that's scheduled to be applied to a subscription. Use the pause subscription, cancel subscription, and resume subscription operations to create scheduled changes. `null` if no scheduled changes.",
    }),
    management_urls: SubscriptionManagementUrlsSchema,
    items: Type.Array(ItemSubscriptionSchema, {
      minItems: 1,
      maxItems: 100,
      description: 'List of items on this subscription. Only recurring items are returned.',
      readOnly: true,
    }),
    custom_data: Type.Union([CustomDataSchema, Type.Null()], {
      description: 'Your own structured key-value data.',
    }),
    immediate_transaction: Type.Union([SubscriptionNextTransactionSchema, Type.Null()], {
      description:
        'Preview of the immediate transaction created as a result of changes to the subscription. Returns a complete object where `proration_billing_mode` is `prorated_immediately` or `full_immediately`; `null` otherwise.',
      readOnly: true,
    }),
    next_transaction: Type.Union([SubscriptionNextTransactionSchema, Type.Null()], {
      description:
        'Preview of the next transaction for this subscription. Includes charges created where `proration_billing_mode` is `prorated_next_billing_period` or `full_next_billing_period`, as well as one-time charges. `null` if the subscription is scheduled to cancel or pause.',
      readOnly: true,
    }),
    recurring_transaction_details: TransactionPreviewDetailsSchema,
    update_summary: Type.Union([UpdateSummarySchema, Type.Null()], { readOnly: true }),
    import_meta: Type.Union([ImportMetaSubscriptionSchema, Type.Null()], {
      description: 'Import information for this entity. `null` if this entity is not imported.',
    }),
    consent_requirements: Type.Array(SubscriptionConsentRequirementSchema, {
      description:
        "List of active consent requirements for the subscription's current billing period.",
    }),
  },
  {
    ref: 'SubscriptionPreview',
    description: 'Represents a subscription preview when previewing a subscription.',
  },
)

export type SubscriptionPreview = Static<typeof SubscriptionPreviewSchema>

export const SubscriptionCancelSchema = Type.Object(
  {
    effective_from: Type.Optional(
      Type.Union([EffectiveFromSchema, Type.Null()], { default: 'next_billing_period' }),
    ),
  },
  { ref: 'SubscriptionCancel' },
)

export type SubscriptionCancel = Static<typeof SubscriptionCancelSchema>

export const SubscriptionPauseSchema = Type.Object(
  {
    effective_from: Type.Optional(
      Type.Union([EffectiveFromSchema, Type.Null()], { default: 'next_billing_period' }),
    ),
    resume_at: Type.Optional(
      Type.Union([TimestampSchema, Type.Null()], {
        description:
          'RFC 3339 datetime string of when the paused subscription should resume. Omit to pause indefinitely until resumed.',
      }),
    ),
    on_resume: Type.Optional(
      Type.Intersect([SubscriptionOnResumeSchema], { default: 'start_new_billing_period' }),
    ),
  },
  { ref: 'SubscriptionPause' },
)

export type SubscriptionPause = Static<typeof SubscriptionPauseSchema>

export const SubscriptionResumeOnDateSchema = Type.Object(
  {
    effective_from: TimestampSchema,
    on_resume: Type.Optional(
      Type.Intersect([SubscriptionOnResumeSchema], { default: 'start_new_billing_period' }),
    ),
  },
  { ref: 'SubscriptionResumeOnDate' },
)

export type SubscriptionResumeOnDate = Static<typeof SubscriptionResumeOnDateSchema>

export const EffectiveFromImmediatelySchema = Type.Literal('immediately', {
  ref: 'EffectiveFromImmediately',
})

export type EffectiveFromImmediately = Static<typeof EffectiveFromImmediatelySchema>

export const SubscriptionResumeImmediatelySchema = Type.Object(
  {
    effective_from: Type.Optional(
      Type.Union([EffectiveFromImmediatelySchema, Type.Null()], {
        description:
          'When this subscription change should take effect from. You can pass `immediately` to resume immediately.\n\nValid where subscriptions have the status of `paused`.\n\nDefaults to `immediately` if omitted.',
        default: 'immediately',
      }),
    ),
    on_resume: Type.Optional(
      Type.Intersect([SubscriptionOnResumeSchema], { default: 'start_new_billing_period' }),
    ),
  },
  { ref: 'SubscriptionResumeImmediately' },
)

export type SubscriptionResumeImmediately = Static<typeof SubscriptionResumeImmediatelySchema>

export const EmptyObjectSchema = Type.Object(
  {},
  { ref: 'EmptyObject', additionalProperties: false },
)

export type EmptyObject = Static<typeof EmptyObjectSchema>

export const SubscriptionResumeSchema = Type.Union(
  [
    SubscriptionResumeOnDateSchema,
    SubscriptionResumeImmediatelySchema,
    Type.Null(),
    EmptyObjectSchema,
  ],
  { ref: 'SubscriptionResume' },
)

export type SubscriptionResume = Static<typeof SubscriptionResumeSchema>

export const TransactionAdjustmentsTotalsIncludeBreakdownSchema = Type.Object(
  {
    credit: Type.String({ description: 'Total amount of credit adjustments.', examples: ['8250'] }),
    refund: Type.String({ description: 'Total amount of refund adjustments.', examples: ['8250'] }),
    chargeback: Type.String({
      description: 'Total amount of chargeback adjustments.',
      examples: ['0'],
    }),
  },
  {
    ref: 'TransactionAdjustmentsTotalsIncludeBreakdown',
    description: 'Breakdown of the total adjustments by adjustment action.',
  },
)

export type TransactionAdjustmentsTotalsIncludeBreakdown = Static<
  typeof TransactionAdjustmentsTotalsIncludeBreakdownSchema
>

export const TransactionAdjustmentsTotalsIncludeSchema = Type.Object(
  {
    subtotal: Type.String({
      description: 'Total before tax.',
      examples: ['15000'],
      readOnly: true,
    }),
    tax: Type.String({
      description: 'Total tax on the subtotal.',
      examples: ['1500'],
      readOnly: true,
    }),
    total: Type.String({ description: 'Total after tax.', examples: ['16500'], readOnly: true }),
    fee: Type.String({
      description: 'Total fee taken by Paddle.',
      examples: ['300'],
      readOnly: true,
    }),
    retained_fee: Type.String({
      description: 'Total gateway fee retained by Paddle.',
      examples: ['300'],
      readOnly: true,
    }),
    earnings: Type.String({
      description:
        'Total earnings. This is the subtotal minus the fee.\nFor tax adjustments, this value is negative, which means a positive effect in the transaction earnings.\nThis is because the fee is originally calculated from the transaction total, so if a tax adjustment is made,\nthen the fee portion of it is returned.\nAs a result, the earnings from all the adjustments performed could be either negative, positive or zero.',
      examples: ['14700'],
      readOnly: true,
    }),
    breakdown: TransactionAdjustmentsTotalsIncludeBreakdownSchema,
    currency_code: CurrencyCodeSchema,
  },
  {
    ref: 'TransactionAdjustmentsTotalsInclude',
    description:
      'Breakdown of all the adjustments made against a transaction in the transaction currency.',
    readOnly: true,
  },
)

export type TransactionAdjustmentsTotalsInclude = Static<
  typeof TransactionAdjustmentsTotalsIncludeSchema
>

export const SubscriptionTransactionIncludesSchema = Type.Object(
  {
    id: TransactionIdSchema,
    status: TransactionStatusSchema,
    customer_id: Type.Union([CustomerIdSchema, Type.Null()], {
      description: 'Paddle ID of the customer that this transaction is for, prefixed with `ctm_`.',
    }),
    address_id: Type.Union([AddressIdSchema, Type.Null()], {
      description: 'Paddle ID of the address that this transaction is for, prefixed with `add_`.',
    }),
    business_id: Type.Union([BusinessIdSchema, Type.Null()], {
      description: 'Paddle ID of the business that this transaction is for, prefixed with `biz_`.',
    }),
    custom_data: Type.Union([CustomDataSchema, Type.Null()], {
      description: 'Your own structured key-value data.',
    }),
    currency_code: CurrencyCodeSchema,
    origin: PublicTransactionOriginSchema,
    subscription_id: Type.Union([SubscriptionIdSchema, Type.Null()], {
      description:
        'Paddle ID of the subscription that this transaction is for, prefixed with `sub_`.',
    }),
    invoice_id: Type.Union([Type.String(), Type.Null()], {
      description:
        'Paddle ID of the invoice that this transaction is related to, prefixed with `inv_`. Used for compatibility with the Paddle Invoice API, which is now deprecated. This field is scheduled to be removed in the next version of the Paddle API.',
      examples: ['inv_01ghbk4xjn4qdsmstcwzgcgg35'],
      deprecated: true,
      readOnly: true,
    }),
    invoice_number: Type.Union([DocumentNumberSchema, Type.Null()], {
      description:
        'Invoice number for this transaction. Automatically generated by Paddle when you mark a transaction as `billed` where `collection_mode` is `manual`.',
    }),
    collection_mode: Type.Optional(
      Type.Intersect([CollectionModeSchema], {
        default: 'automatic',
        description:
          'How payment is collected for this transaction. `automatic` for checkout, `manual` for invoices.',
      }),
    ),
    discount_id: Type.Union([DiscountIdSchema, Type.Null()], {
      description: 'Paddle ID of the discount applied to this transaction, prefixed with `dsc_`.',
    }),
    billing_details: Type.Union([BillingDetailsSchema, Type.Null()], {
      description: 'Details for invoicing. Required if `collection_mode` is `manual`.',
    }),
    billing_period: Type.Union([TimePeriodSchema, Type.Null()], {
      description:
        'Time period that this transaction is for. Set automatically by Paddle for subscription renewals to describe the period that charges are for.',
    }),
    items: Type.Array(TransactionItemSchema, {
      minItems: 1,
      maxItems: 100,
      description:
        'List of items on this transaction. For calculated totals, use `details.line_items`.',
    }),
    details: TransactionDetailsSchema,
    payments: Type.Array(TransactionPaymentAttemptSchema, {
      description:
        'List of payment attempts for this transaction, including successful payments. Sorted by `created_at` in descending order, so most recent attempts are returned first.',
      readOnly: true,
    }),
    checkout: Type.Union([TransactionCheckoutSchema, Type.Null()]),
    created_at: CreatedAtSchema,
    updated_at: UpdatedAtSchema,
    billed_at: Type.Union([TimestampSchema, Type.Null()], {
      description:
        "RFC 3339 datetime string of when this transaction was marked as `billed`. `null` for transactions that aren't `billed` or `completed`. Set automatically by Paddle.",
      readOnly: true,
    }),
    revised_at: Type.Union([TimestampSchema, Type.Null()], {
      description:
        'RFC 3339 datetime string of when a transaction was revised. Revisions describe an update to customer information for a billed or completed transaction. `null` if not revised. Set automatically by Paddle.',
      readOnly: true,
    }),
    customer: Type.Optional(CustomerSchema),
    address: Type.Optional(AddressSchema),
    business: Type.Optional(BusinessSchema),
    discount: Type.Optional(DiscountSchema),
    adjustments: Type.Array(AdjustmentSchema, {
      description:
        'Related adjustments for this transaction. Only returned if adjustments exist for this transaction and the API key has an Adjustments (Read) permission.',
    }),
    adjustments_totals: Type.Optional(TransactionAdjustmentsTotalsIncludeSchema),
    available_payment_methods: Type.Array(PaymentMethodTypeSchema, {
      description: 'List of payment methods available for this transaction.',
    }),
  },
  { ref: 'SubscriptionTransactionIncludes' },
)

export type SubscriptionTransactionIncludes = Static<typeof SubscriptionTransactionIncludesSchema>

export const SubscriptionItemCreateWithPriceIdModelSchema = Type.Object(
  {
    quantity: Type.Integer({ minimum: 1, description: 'Quantity to bill for.', examples: [5] }),
    price_id: PriceIdSchema,
  },
  {
    ref: 'SubscriptionItemCreateWithPriceIdModel',
    description:
      "Add a catalog item to a subscription. In this case, the product and price that you're billing for exist in your product catalog in Paddle.",
  },
)

export type SubscriptionItemCreateWithPriceIdModel = Static<
  typeof SubscriptionItemCreateWithPriceIdModelSchema
>

export const SubscriptionChargeCreateWithPriceInternalPriceModelSchema = Type.Object(
  {
    product_id: ProductIdSchema,
    description: Type.String({
      minLength: 2,
      maxLength: 200,
      description:
        'Internal description for this price, not shown to customers. Typically notes for your team.',
    }),
    name: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          'Name of this price, shown to customers at checkout and on invoices. Typically describes how often the related product bills.',
      }),
    ),
    tax_mode: Type.Optional(Type.Intersect([TaxModeSchema], { default: 'account_setting' })),
    unit_price: MoneySchema,
    unit_price_overrides: Type.Optional(
      Type.Array(UnitPriceOverrideSchema, {
        description:
          'List of unit price overrides. Use to override the base price with a custom price and currency for a country or group of countries.',
      }),
    ),
    quantity: Type.Optional(PriceQuantitySchema),
    custom_data: Type.Optional(
      Type.Union([CustomDataSchema, Type.Null()], {
        description: 'Your own structured key-value data.',
      }),
    ),
  },
  { ref: 'SubscriptionChargeCreateWithPriceInternalPriceModel' },
)

export type SubscriptionChargeCreateWithPriceInternalPriceModel = Static<
  typeof SubscriptionChargeCreateWithPriceInternalPriceModelSchema
>

export const SubscriptionChargeCreateWithPriceModelSchema = Type.Object(
  {
    quantity: Type.Integer({ minimum: 1, description: 'Quantity to bill for.', examples: [5] }),
    price: SubscriptionChargeCreateWithPriceInternalPriceModelSchema,
  },
  {
    ref: 'SubscriptionChargeCreateWithPriceModel',
    description:
      "Add a non-catalog price for an existing product in your catalog to a subscription. In this case, the product you're billing for is a catalog product, but you charge a specific price for it.",
  },
)

export type SubscriptionChargeCreateWithPriceModel = Static<
  typeof SubscriptionChargeCreateWithPriceModelSchema
>

export const SubscriptionChargeCreateWithPriceAndProductPriceSchema = Type.Object(
  {
    description: Type.String({
      minLength: 2,
      maxLength: 200,
      description:
        'Internal description for this price, not shown to customers. Typically notes for your team.',
    }),
    name: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          'Name of this price, shown to customers at checkout and on invoices. Typically describes how often the related product bills.',
      }),
    ),
    tax_mode: Type.Optional(Type.Intersect([TaxModeSchema], { default: 'account_setting' })),
    unit_price: MoneySchema,
    unit_price_overrides: Type.Optional(
      Type.Array(UnitPriceOverrideSchema, {
        description:
          'List of unit price overrides. Use to override the base price with a custom price and currency for a country or group of countries.',
      }),
    ),
    quantity: Type.Optional(PriceQuantitySchema),
    custom_data: Type.Optional(
      Type.Union([CustomDataSchema, Type.Null()], {
        description: 'Your own structured key-value data.',
      }),
    ),
    product: TransactionSubscriptionProductCreateSchema,
  },
  {
    ref: 'SubscriptionChargeCreateWithPriceAndProductPrice',
    description:
      'Price object for a non-catalog item to charge for. Include a `product` object to create a non-catalog product for this non-catalog price.',
  },
)

export type SubscriptionChargeCreateWithPriceAndProductPrice = Static<
  typeof SubscriptionChargeCreateWithPriceAndProductPriceSchema
>

export const SubscriptionChargeCreateWithPriceAndProductModelSchema = Type.Object(
  {
    quantity: Type.Integer({ minimum: 1, description: 'Quantity to bill for.', examples: [5] }),
    price: SubscriptionChargeCreateWithPriceAndProductPriceSchema,
  },
  {
    ref: 'SubscriptionChargeCreateWithPriceAndProductModel',
    description:
      "Add a non-catalog price for a non-catalog product in your catalog to a subscription. In this case, the product and price that you're billing for are specific to this transaction.",
  },
)

export type SubscriptionChargeCreateWithPriceAndProductModel = Static<
  typeof SubscriptionChargeCreateWithPriceAndProductModelSchema
>

export const SubscriptionChargeItemsSchema = Type.Union(
  [
    SubscriptionItemCreateWithPriceIdModelSchema,
    SubscriptionChargeCreateWithPriceModelSchema,
    SubscriptionChargeCreateWithPriceAndProductModelSchema,
  ],
  { ref: 'SubscriptionChargeItems' },
)

export type SubscriptionChargeItems = Static<typeof SubscriptionChargeItemsSchema>

export const SubscriptionChargeSchema = Type.Object(
  {
    effective_from: EffectiveFromSchema,
    items: Type.Array(SubscriptionChargeItemsSchema, {
      minItems: 1,
      maxItems: 100,
      description:
        "List of one-time charges to bill for. Only prices where the `billing_cycle` is `null` may be added.\n\nYou can charge for items that you've added to your catalog by passing the Paddle ID of an existing price entity, or you can charge for non-catalog items by passing a price object.\n\nNon-catalog items can be for existing products, or you can pass a product object as part of your price to charge for a non-catalog product.",
    }),
    on_payment_failure: Type.Optional(
      Type.Intersect([SubscriptionOnPaymentFailureSchema], { default: 'prevent_change' }),
    ),
  },
  {
    ref: 'SubscriptionCharge',
    additionalProperties: false,
    description: 'Represents a one-time charge for a subscription.',
  },
)

export type SubscriptionCharge = Static<typeof SubscriptionChargeSchema>

export const TaxSettingsSchema = Type.Object(
  { default_tax_mode: DefaultTaxModeSchema },
  { ref: 'TaxSettings', description: 'Represents the tax settings for your account.' },
)

export type TaxSettings = Static<typeof TaxSettingsSchema>

export const TaxSettingsUpdateSchema = Type.Object(
  { default_tax_mode: Type.Optional(DefaultTaxModeSchema) },
  {
    ref: 'TaxSettingsUpdate',
    additionalProperties: false,
    description: 'Represents the tax settings for your account when updating them.',
  },
)

export type TaxSettingsUpdate = Static<typeof TaxSettingsUpdateSchema>

export const TransactionIncludesSchema = Type.Object(
  {
    id: TransactionIdSchema,
    status: TransactionStatusSchema,
    customer_id: Type.Union([CustomerIdSchema, Type.Null()], {
      description: 'Paddle ID of the customer that this transaction is for, prefixed with `ctm_`.',
    }),
    address_id: Type.Union([AddressIdSchema, Type.Null()], {
      description: 'Paddle ID of the address that this transaction is for, prefixed with `add_`.',
    }),
    business_id: Type.Union([BusinessIdSchema, Type.Null()], {
      description: 'Paddle ID of the business that this transaction is for, prefixed with `biz_`.',
    }),
    custom_data: Type.Union([CustomDataSchema, Type.Null()], {
      description: 'Your own structured key-value data.',
    }),
    currency_code: CurrencyCodeSchema,
    origin: PublicTransactionOriginSchema,
    subscription_id: Type.Union([SubscriptionIdSchema, Type.Null()], {
      description:
        'Paddle ID of the subscription that this transaction is for, prefixed with `sub_`.',
    }),
    invoice_id: Type.Union([Type.String(), Type.Null()], {
      description:
        'Paddle ID of the invoice that this transaction is related to, prefixed with `inv_`. Used for compatibility with the Paddle Invoice API, which is now deprecated. This field is scheduled to be removed in the next version of the Paddle API.',
      examples: ['inv_01ghbk4xjn4qdsmstcwzgcgg35'],
      deprecated: true,
      readOnly: true,
    }),
    invoice_number: Type.Union([DocumentNumberSchema, Type.Null()], {
      description:
        'Invoice number for this transaction. Automatically generated by Paddle when you mark a transaction as `billed` where `collection_mode` is `manual`.',
    }),
    collection_mode: Type.Optional(
      Type.Intersect([CollectionModeSchema], {
        default: 'automatic',
        description:
          'How payment is collected for this transaction. `automatic` for checkout, `manual` for invoices.',
      }),
    ),
    discount_id: Type.Union([DiscountIdSchema, Type.Null()], {
      description: 'Paddle ID of the discount applied to this transaction, prefixed with `dsc_`.',
    }),
    billing_details: Type.Union([BillingDetailsSchema, Type.Null()], {
      description: 'Details for invoicing. Required if `collection_mode` is `manual`.',
    }),
    billing_period: Type.Union([TimePeriodSchema, Type.Null()], {
      description:
        'Time period that this transaction is for. Set automatically by Paddle for subscription renewals to describe the period that charges are for.',
    }),
    items: Type.Array(TransactionItemSchema, {
      minItems: 1,
      maxItems: 100,
      description:
        'List of items on this transaction. For calculated totals, use `details.line_items`.',
    }),
    details: TransactionDetailsSchema,
    payments: Type.Array(TransactionPaymentAttemptSchema, {
      description:
        'List of payment attempts for this transaction, including successful payments. Sorted by `created_at` in descending order, so most recent attempts are returned first.',
      readOnly: true,
    }),
    checkout: Type.Union([TransactionCheckoutSchema, Type.Null()]),
    created_at: CreatedAtSchema,
    updated_at: UpdatedAtSchema,
    billed_at: Type.Union([TimestampSchema, Type.Null()], {
      description:
        "RFC 3339 datetime string of when this transaction was marked as `billed`. `null` for transactions that aren't `billed` or `completed`. Set automatically by Paddle.",
      readOnly: true,
    }),
    revised_at: Type.Union([TimestampSchema, Type.Null()], {
      description:
        'RFC 3339 datetime string of when a transaction was revised. Revisions describe an update to customer information for a billed or completed transaction. `null` if not revised. Set automatically by Paddle.',
      readOnly: true,
    }),
    address: Type.Optional(AddressSchema),
    adjustments: Type.Optional(
      Type.Array(AdjustmentSchema, {
        description:
          'List of adjustments for this transaction. Returned when the `include` parameter is used with the `adjustment` value and the transaction has adjustments.',
      }),
    ),
    adjustments_totals: Type.Optional(TransactionAdjustmentsTotalsIncludeSchema),
    business: Type.Optional(BusinessSchema),
    customer: Type.Optional(CustomerSchema),
    discount: Type.Optional(DiscountSchema),
    available_payment_methods: Type.Optional(
      Type.Array(PaymentMethodTypeSchema, {
        description:
          'List of available payment methods for this transaction. Returned when the `include` parameter is used with the `available_payment_methods` value.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'TransactionIncludes',
    description: 'Represents a transaction entity with included entities.',
  },
)

export type TransactionIncludes = Static<typeof TransactionIncludesSchema>

export const TransactionIncludeQuerySchema = Type.Union(
  [
    Type.Literal('address'),
    Type.Literal('adjustments'),
    Type.Literal('adjustments_totals'),
    Type.Literal('available_payment_methods'),
    Type.Literal('business'),
    Type.Literal('customer'),
    Type.Literal('discount'),
  ],
  { ref: 'TransactionIncludeQuery' },
)

export type TransactionIncludeQuery = Static<typeof TransactionIncludeQuerySchema>

export const TransactionOriginQuerySchema = Type.Union(
  [
    Type.Literal('api'),
    Type.Literal('subscription_charge'),
    Type.Literal('subscription_payment_method_change'),
    Type.Literal('subscription_recurring'),
    Type.Literal('subscription_update'),
    Type.Literal('subscription_import'),
    Type.Literal('web'),
  ],
  { ref: 'TransactionOriginQuery' },
)

export type TransactionOriginQuery = Static<typeof TransactionOriginQuerySchema>

export const TransactionStatusQuerySchema = Type.Union(
  [
    Type.Literal('draft'),
    Type.Literal('ready'),
    Type.Literal('billed'),
    Type.Literal('paid'),
    Type.Literal('completed'),
    Type.Literal('canceled'),
    Type.Literal('past_due'),
  ],
  { ref: 'TransactionStatusQuery' },
)

export type TransactionStatusQuery = Static<typeof TransactionStatusQuerySchema>

export const TransactionStatusCreateSchema = Type.Union(
  [
    Type.Literal('draft'),
    Type.Literal('ready'),
    Type.Literal('billed'),
    Type.Literal('paid'),
    Type.Literal('completed'),
    Type.Literal('canceled'),
    Type.Literal('past_due'),
  ],
  {
    ref: 'TransactionStatusCreate',
    description:
      'Status of this transaction. You may set a transaction to `billed` or `canceled`, other statuses are set automatically by Paddle. Automatically-collected transactions may return `completed` if payment is captured successfully, or `past_due` if payment failed.',
  },
)

export type TransactionStatusCreate = Static<typeof TransactionStatusCreateSchema>

export const DiscountCustomSchema = Type.Object(
  {
    description: Type.String({
      minLength: 1,
      maxLength: 500,
      description:
        'Short description for this discount for your reference. Not shown to customers.',
    }),
    type: DiscountTypeSchema,
    amount: Type.String({
      description:
        'Amount to discount by. For `percentage` discounts, must be an amount between `0.01` and `100`. For `flat` and `flat_per_seat` discounts, amount in the lowest denomination for a currency.',
    }),
    recur: Type.Optional(
      Type.Boolean({
        description:
          'Whether this discount applies for multiple subscription billing periods (`true`) or not (`false`). If omitted, defaults to `false`.',
        default: false,
      }),
    ),
    maximum_recurring_intervals: Type.Optional(
      Type.Union([Type.Integer(), Type.Null()], {
        description:
          "Number of subscription billing periods that this discount recurs for. Requires `recur`. `null` if this discount recurs forever.\n\nSubscription renewals, midcycle changes, and one-time charges billed to a subscription aren't considered a redemption. `times_used` is not incremented in these cases.",
      }),
    ),
    custom_data: Type.Optional(
      Type.Union([CustomDataSchema, Type.Null()], {
        description: 'Your own structured key-value data.',
      }),
    ),
    restrict_to: Type.Optional(
      Type.Union([Type.Array(Type.String()), Type.Null()], {
        description:
          'Product or price IDs that this discount is for. When including a product ID, all prices for that product can be discounted. `null` if this discount applies to all products and prices.',
      }),
    ),
  },
  {
    ref: 'DiscountCustom',
    additionalProperties: false,
    description: 'Represents a discount entity for a custom, non-catalog discount.',
  },
)

export type DiscountCustom = Static<typeof DiscountCustomSchema>

export const TransactionItemCreateWithPriceIdSchema = Type.Object(
  {
    quantity: Type.Integer({
      minimum: 1,
      description: 'Quantity of this item on the transaction.',
    }),
    proration: Type.Optional(
      Type.Union([TransactionItemProrationSchema, Type.Null()], {
        description:
          'How proration was calculated for this item. Populated when a transaction is created from a subscription change, where `proration_billing_mode` was `prorated_immediately` or `prorated_next_billing_period`. Set automatically by Paddle.',
        readOnly: true,
      }),
    ),
    price_id: PriceIdSchema,
  },
  {
    ref: 'TransactionItemCreateWithPriceId',
    description:
      "Add a catalog item to a transaction. In this case, the product and price that you're billing for exist in your product catalog in Paddle.",
  },
)

export type TransactionItemCreateWithPriceId = Static<typeof TransactionItemCreateWithPriceIdSchema>

export const TransactionItemCreateWithPriceSchema = Type.Object(
  {
    quantity: Type.Integer({
      minimum: 1,
      description: 'Quantity of this item on the transaction.',
    }),
    proration: Type.Optional(
      Type.Union([TransactionItemProrationSchema, Type.Null()], {
        description:
          'How proration was calculated for this item. Populated when a transaction is created from a subscription change, where `proration_billing_mode` was `prorated_immediately` or `prorated_next_billing_period`. Set automatically by Paddle.',
        readOnly: true,
      }),
    ),
    price: TransactionPriceCreateWithProductIdSchema,
  },
  {
    ref: 'TransactionItemCreateWithPrice',
    description:
      "Add a non-catalog price for an existing product in your catalog to a transaction. In this case, the product you're billing for is a catalog product, but you charge a specific price for it.",
  },
)

export type TransactionItemCreateWithPrice = Static<typeof TransactionItemCreateWithPriceSchema>

export const TransactionItemCreateWithPriceAndProductSchema = Type.Object(
  {
    quantity: Type.Integer({
      minimum: 1,
      description: 'Quantity of this item on the transaction.',
    }),
    proration: Type.Optional(
      Type.Union([TransactionItemProrationSchema, Type.Null()], {
        description:
          'How proration was calculated for this item. Populated when a transaction is created from a subscription change, where `proration_billing_mode` was `prorated_immediately` or `prorated_next_billing_period`. Set automatically by Paddle.',
        readOnly: true,
      }),
    ),
    price: TransactionPriceCreateWithProductSchema,
  },
  {
    ref: 'TransactionItemCreateWithPriceAndProduct',
    description:
      "Add a non-catalog price for a non-catalog product in your catalog to a transaction. In this case, the product and price that you're billing for are specific to this transaction.",
  },
)

export type TransactionItemCreateWithPriceAndProduct = Static<
  typeof TransactionItemCreateWithPriceAndProductSchema
>

export const TransactionItemCreateSchema = Type.Union(
  [
    TransactionItemCreateWithPriceIdSchema,
    TransactionItemCreateWithPriceSchema,
    TransactionItemCreateWithPriceAndProductSchema,
  ],
  { ref: 'TransactionItemCreate' },
)

export type TransactionItemCreate = Static<typeof TransactionItemCreateSchema>

export const TransactionCheckoutCreateSchema = Type.Object(
  {
    url: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          'Checkout URL to use for the payment link for this transaction. Pass the URL for an approved domain, or `null` to set to your default payment URL.\n\nPaddle returns a unique payment link composed of the URL passed or your default payment URL + `?_ptxn=` and the Paddle ID for this transaction.',
      }),
    ),
  },
  {
    ref: 'TransactionCheckoutCreate',
    description:
      'Paddle Checkout details for this transaction. You may pass a URL when creating or updating an automatically-collected transaction, or when creating or updating a manually-collected transaction where `billing_details.enable_checkout` is `true`.',
  },
)

export type TransactionCheckoutCreate = Static<typeof TransactionCheckoutCreateSchema>

export const TransactionCreateSchema = Type.Object(
  {
    id: Type.Optional(TransactionIdSchema),
    status: Type.Optional(TransactionStatusCreateSchema),
    customer_id: Type.Optional(
      Type.Union([CustomerIdSchema, Type.Null()], {
        description:
          'Paddle ID of the customer that this transaction is for, prefixed with `ctm_`. If omitted, transaction status is `draft`.',
      }),
    ),
    address_id: Type.Optional(
      Type.Union([AddressIdSchema, Type.Null()], {
        description:
          'Paddle ID of the address that this transaction is for, prefixed with `add_`. Requires `customer_id`. If omitted, transaction status is `draft`.',
      }),
    ),
    business_id: Type.Optional(
      Type.Union([BusinessIdSchema, Type.Null()], {
        description:
          'Paddle ID of the business that this transaction is for, prefixed with `biz_`. Requires `customer_id`. ',
      }),
    ),
    custom_data: Type.Optional(
      Type.Union([CustomDataSchema, Type.Null()], {
        description: 'Your own structured key-value data.',
      }),
    ),
    currency_code: Type.Optional(
      Type.Union([CurrencyCodeSchema, Type.Null()], {
        description:
          'Supported three-letter ISO 4217 currency code. Must be `USD`, `EUR`, or `GBP` if `collection_mode` is `manual`.',
      }),
    ),
    origin: Type.Optional(PublicTransactionOriginSchema),
    subscription_id: Type.Optional(
      Type.Union([SubscriptionIdSchema, Type.Null()], {
        description:
          'Paddle ID of the subscription that this transaction is for, prefixed with `sub_`.',
      }),
    ),
    invoice_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          'Paddle ID of the invoice that this transaction is related to, prefixed with `inv_`. Used for compatibility with the Paddle Invoice API, which is now deprecated. This field is scheduled to be removed in the next version of the Paddle API.',
        examples: ['inv_01ghbk4xjn4qdsmstcwzgcgg35'],
        deprecated: true,
        readOnly: true,
      }),
    ),
    invoice_number: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          'Invoice number for this transaction. Automatically generated by Paddle when you mark a transaction as `billed` where `collection_mode` is `manual`.',
        examples: ['123-45678'],
        readOnly: true,
      }),
    ),
    collection_mode: Type.Optional(
      Type.Intersect([CollectionModeSchema], {
        default: 'automatic',
        description:
          'How payment is collected for this transaction. `automatic` for checkout, `manual` for invoices. If omitted, defaults to `automatic`.',
      }),
    ),
    discount_id: Type.Optional(
      Type.Union([DiscountIdSchema, Type.Null()], {
        description:
          'Paddle ID of the discount to apply to this transaction, prefixed with `dsc_`. Send one of `discount_id` or `discount`.',
      }),
    ),
    discount: Type.Optional(
      Type.Union([DiscountCustomSchema, Type.Null()], {
        description:
          'Apply a non-catalog discount to a transaction. Send one of `discount_id` or `discount`.',
      }),
    ),
    billing_details: Type.Optional(
      Type.Union([BillingDetailsCreateSchema, Type.Null()], {
        description: 'Details for invoicing. Required if `collection_mode` is `manual`.',
      }),
    ),
    billing_period: Type.Optional(
      Type.Union([TimePeriodSchema, Type.Null()], {
        description:
          'Time period that this transaction is for. Set automatically by Paddle for subscription renewals to describe the period that charges are for.',
      }),
    ),
    items: Type.Array(TransactionItemCreateSchema, {
      minItems: 1,
      maxItems: 100,
      description:
        "List of items to charge for. You can charge for items that you've added to your catalog by passing the Paddle ID of an existing price entity, or you can charge for non-catalog items by passing a price object.\n\nNon-catalog items can be for existing products, or you can pass a product object as part of your price to charge for a non-catalog product.",
    }),
    details: Type.Optional(TransactionDetailsSchema),
    payments: Type.Optional(
      Type.Array(TransactionPaymentAttemptSchema, {
        description:
          'List of payment attempts for this transaction, including successful payments. Sorted by `created_at` in descending order, so most recent attempts are returned first.',
        readOnly: true,
      }),
    ),
    checkout: Type.Optional(
      Type.Union([TransactionCheckoutCreateSchema, Type.Null()], {
        description:
          'Paddle Checkout details for this transaction. You may pass a URL when creating or updating an automatically-collected transaction, or when creating or updating a manually-collected transaction where `billing_details.enable_checkout` is `true`.',
      }),
    ),
    created_at: Type.Optional(CreatedAtSchema),
    updated_at: Type.Optional(UpdatedAtSchema),
    billed_at: Type.Optional(
      Type.Union([TimestampSchema, Type.Null()], {
        description:
          "RFC 3339 datetime string of when this transaction was marked as `billed`. `null` for transactions that aren't `billed` or `completed`. Set automatically by Paddle.",
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'TransactionCreate',
    description: 'Represents a transaction entity when creating transactions.',
  },
)

export type TransactionCreate = Static<typeof TransactionCreateSchema>

export const TransactionItemUpdateSchema = Type.Union(
  [
    TransactionItemCreateWithPriceIdSchema,
    TransactionItemCreateWithPriceSchema,
    TransactionItemCreateWithPriceAndProductSchema,
  ],
  { ref: 'TransactionItemUpdate' },
)

export type TransactionItemUpdate = Static<typeof TransactionItemUpdateSchema>

export const UpdateTransactionSchema = Type.Object(
  {
    id: Type.Optional(TransactionIdSchema),
    status: Type.Optional(TransactionStatusSchema),
    customer_id: Type.Optional(
      Type.Union([CustomerIdSchema, Type.Null()], {
        description:
          'Paddle ID of the customer that this transaction is for, prefixed with `ctm_`.',
      }),
    ),
    address_id: Type.Optional(
      Type.Union([AddressIdSchema, Type.Null()], {
        description: 'Paddle ID of the address that this transaction is for, prefixed with `add_`.',
      }),
    ),
    business_id: Type.Optional(
      Type.Union([BusinessIdSchema, Type.Null()], {
        description:
          'Paddle ID of the business that this transaction is for, prefixed with `biz_`.',
      }),
    ),
    custom_data: Type.Optional(
      Type.Union([CustomDataSchema, Type.Null()], {
        description: 'Your own structured key-value data.',
      }),
    ),
    currency_code: Type.Optional(
      Type.Union([CurrencyCodeSchema, Type.Null()], {
        description:
          'Supported three-letter ISO 4217 currency code. Must be `USD`, `EUR`, or `GBP` if `collection_mode` is `manual`.',
      }),
    ),
    origin: Type.Optional(PublicTransactionOriginSchema),
    subscription_id: Type.Optional(
      Type.Union([SubscriptionIdSchema, Type.Null()], {
        description:
          'Paddle ID of the subscription that this transaction is for, prefixed with `sub_`.',
      }),
    ),
    invoice_id: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          'Paddle ID of the invoice that this transaction is related to, prefixed with `inv_`. Used for compatibility with the Paddle Invoice API, which is now deprecated. This field is scheduled to be removed in the next version of the Paddle API.',
        examples: ['inv_01ghbk4xjn4qdsmstcwzgcgg35'],
        deprecated: true,
        readOnly: true,
      }),
    ),
    invoice_number: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description:
          'Invoice number for this transaction. Automatically generated by Paddle when you mark a transaction as `billed` where `collection_mode` is `manual`.',
        examples: ['123-45678'],
        readOnly: true,
      }),
    ),
    collection_mode: Type.Optional(CollectionModeSchema),
    discount_id: Type.Optional(
      Type.Union([DiscountIdSchema, Type.Null()], {
        description:
          'Paddle ID of the discount to apply to this transaction, prefixed with `dsc_`. Send one of `discount_id` or `discount`.',
      }),
    ),
    discount: Type.Optional(
      Type.Union([DiscountCustomSchema, Type.Null()], {
        description:
          'Apply a non-catalog discount to a transaction. Send one of `discount_id` or `discount`.',
      }),
    ),
    billing_details: Type.Optional(
      Type.Union([BillingDetailsUpdateSchema, Type.Null()], {
        description: 'Details for invoicing. Required if `collection_mode` is `manual`.',
      }),
    ),
    billing_period: Type.Optional(
      Type.Union([TimePeriodSchema, Type.Null()], {
        description:
          'Time period that this transaction is for. Set automatically by Paddle for subscription renewals to describe the period that charges are for.',
      }),
    ),
    items: Type.Optional(
      Type.Array(TransactionItemUpdateSchema, {
        minItems: 1,
        maxItems: 100,
        description:
          'List of items on this transaction.\n\nWhen making a request, each object must contain either a `price_id` or a `price` object, and a `quantity`.\n\nInclude a `price_id` to charge for an existing catalog item, or a `price` object to charge for a non-catalog item.',
      }),
    ),
    details: Type.Optional(TransactionDetailsSchema),
    payments: Type.Optional(
      Type.Array(TransactionPaymentAttemptSchema, {
        description:
          'List of payment attempts for this transaction, including successful payments. Sorted by `created_at` in descending order, so most recent attempts are returned first.',
        readOnly: true,
      }),
    ),
    checkout: Type.Optional(
      Type.Union([TransactionCheckoutCreateSchema, Type.Null()], {
        description:
          'Paddle Checkout details for this transaction. You may pass a URL when creating or updating an automatically-collected transaction, or when creating or updating a manually-collected transaction where `billing_details.enable_checkout` is `true`.',
      }),
    ),
    created_at: Type.Optional(CreatedAtSchema),
    updated_at: Type.Optional(UpdatedAtSchema),
    billed_at: Type.Optional(
      Type.Union([TimestampSchema, Type.Null()], {
        description:
          "RFC 3339 datetime string of when this transaction was marked as `billed`. `null` for transactions that aren't `billed` or `completed`. Set automatically by Paddle.",
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'UpdateTransaction',
    description: 'Represents a transaction entity when updating transactions.',
  },
)

export type UpdateTransaction = Static<typeof UpdateTransactionSchema>

export const PricePreviewSchema = Type.Object(
  {
    id: Type.Union([PriceIdSchema, Type.Null()], {
      description:
        'Unique Paddle ID for this price, prefixed with `pri_`.\nThe value is null for custom prices being previewed.',
      readOnly: true,
    }),
    product_id: Type.Union([ProductIdSchema, Type.Null()], {
      description:
        'Paddle ID for the product that this price is for, prefixed with `pro_`.\nThe value is null for custom products being previewed.',
    }),
    description: Type.String({
      minLength: 2,
      maxLength: 500,
      description:
        'Internal description for this price, not shown to customers. Typically notes for your team.',
    }),
    type: Type.Optional(Type.Intersect([CatalogTypeSchema], { default: 'standard' })),
    name: Type.Union([PriceNameSchema, Type.Null()]),
    billing_cycle: Type.Union([DurationSchema, Type.Null()], {
      description:
        'How often this price should be charged. `null` if price is non-recurring (one-time).',
    }),
    trial_period: Type.Union([PriceTrialDurationSchema, Type.Null()], {
      description:
        'Trial period for the product related to this price. The billing cycle begins once the trial period is over. `null` for no trial period. Requires `billing_cycle`.',
    }),
    tax_mode: Type.Optional(Type.Intersect([TaxModeSchema], { default: 'account_setting' })),
    unit_price: MoneySchema,
    unit_price_overrides: Type.Array(UnitPriceOverrideSchema, {
      maxItems: 250,
      description:
        'List of unit price overrides. Use to override the base price with a custom price and currency for a country or group of countries.',
    }),
    quantity: PriceQuantitySchema,
    status: Type.Optional(Type.Intersect([StatusSchema], { default: 'active' })),
    custom_data: Type.Union([CustomDataSchema, Type.Null()], {
      description: 'Your own structured key-value data.',
    }),
    import_meta: Type.Union([ImportMetaSchema, Type.Null()], {
      description: 'Import information for this entity. `null` if this entity is not imported.',
    }),
    created_at: CreatedAtSchema,
    updated_at: UpdatedAtSchema,
  },
  { ref: 'PricePreview', description: 'Represents a price preview entity.' },
)

export type PricePreview = Static<typeof PricePreviewSchema>

export const TransactionPreviewItemSchema = Type.Object(
  {
    quantity: Type.Integer({ description: 'Quantity of this item on the transaction.' }),
    include_in_totals: Type.Optional(
      Type.Boolean({
        description:
          'Whether this item should be included in totals for this transaction preview. Typically used to exclude one-time charges from calculations.',
        default: true,
      }),
    ),
    proration: Type.Union([TransactionItemProrationSchema, Type.Null()], {
      description: 'How proration was calculated for this item. `null` for transaction previews.',
      readOnly: true,
    }),
    price: PricePreviewSchema,
  },
  { ref: 'TransactionPreviewItem' },
)

export type TransactionPreviewItem = Static<typeof TransactionPreviewItemSchema>

export const TransactionPreviewSchema = Type.Object(
  {
    customer_id: Type.Union([CustomerIdSchema, Type.Null()], {
      description:
        'Paddle ID of the customer that this transaction preview is for, prefixed with `ctm_`.',
    }),
    address_id: Type.Union([AddressIdSchema, Type.Null()], {
      description:
        'Paddle ID of the address that this transaction preview is for, prefixed with `add_`. Send one of `address_id`, `customer_ip_address`, or the `address` object when previewing.',
    }),
    business_id: Type.Union([BusinessIdSchema, Type.Null()], {
      description:
        'Paddle ID of the business that this transaction preview is for, prefixed with `biz_`.',
    }),
    currency_code: CurrencyCodeSchema,
    discount_id: Type.Union([DiscountIdSchema, Type.Null()], {
      description:
        'Paddle ID of the discount applied to this transaction preview, prefixed with `dsc_`.',
    }),
    customer_ip_address: Type.Union([Type.String(), Type.Null()], {
      description:
        'IP address for this transaction preview. Send one of `address_id`, `customer_ip_address`, or the `address` object when previewing.',
    }),
    address: Type.Union([AddressPreviewSchema, Type.Null()], {
      description:
        'Address for this transaction preview. Send one of `address_id`, `customer_ip_address`, or the `address` object when previewing.',
    }),
    ignore_trials: Type.Optional(
      Type.Boolean({
        description:
          'Whether trials should be ignored for transaction preview calculations.\n\nBy default, recurring items with trials are considered to have a zero charge when previewing. Set to `true` to disable this.',
        default: false,
      }),
    ),
    items: Type.Array(TransactionPreviewItemSchema, {
      minItems: 1,
      maxItems: 100,
      description: 'List of items to preview transaction calculations for.',
    }),
    details: TransactionPreviewDetailsSchema,
    available_payment_methods: Type.Array(PaymentMethodTypeSchema, {
      description:
        'List of available payment methods for Paddle Checkout given the price and location information passed.',
      readOnly: true,
    }),
  },
  {
    ref: 'TransactionPreview',
    description: 'Represents a transaction entity when previewing transactions.',
  },
)

export type TransactionPreview = Static<typeof TransactionPreviewSchema>

export const TransactionPreviewItemWithPriceIdRequestSchema = Type.Object(
  {
    quantity: Type.Integer({ description: 'Quantity of this item on the transaction.' }),
    include_in_totals: Type.Optional(
      Type.Boolean({
        description:
          'Whether this item should be included in totals for this transaction preview. Typically used to exclude one-time charges from calculations.',
        default: true,
      }),
    ),
    proration: Type.Optional(
      Type.Union([TransactionItemProrationSchema, Type.Null()], {
        description: 'How proration was calculated for this item. `null` for transaction previews.',
        readOnly: true,
      }),
    ),
    price_id: PriceIdSchema,
  },
  {
    ref: 'TransactionPreviewItemWithPriceIdRequest',
    description:
      "Add a catalog item to a transaction. In this case, the product and price that you're billing for exist in your product catalog in Paddle.",
  },
)

export type TransactionPreviewItemWithPriceIdRequest = Static<
  typeof TransactionPreviewItemWithPriceIdRequestSchema
>

export const TransactionPreviewItemWithPriceRequestSchema = Type.Object(
  {
    quantity: Type.Integer({ description: 'Quantity of this item on the transaction.' }),
    include_in_totals: Type.Optional(
      Type.Boolean({
        description:
          'Whether this item should be included in totals for this transaction preview. Typically used to exclude one-time charges from calculations.',
        default: true,
      }),
    ),
    proration: Type.Optional(
      Type.Union([TransactionItemProrationSchema, Type.Null()], {
        description: 'How proration was calculated for this item. `null` for transaction previews.',
        readOnly: true,
      }),
    ),
    price: TransactionPriceCreateWithProductIdSchema,
  },
  {
    ref: 'TransactionPreviewItemWithPriceRequest',
    description:
      "Add a non-catalog price for an existing product in your catalog to a transaction. In this case, the product you're billing for is a catalog product, but you charge a specific price for it.",
  },
)

export type TransactionPreviewItemWithPriceRequest = Static<
  typeof TransactionPreviewItemWithPriceRequestSchema
>

export const TransactionPreviewItemWithPriceAndProductRequestSchema = Type.Object(
  {
    quantity: Type.Integer({ description: 'Quantity of this item on the transaction.' }),
    include_in_totals: Type.Optional(
      Type.Boolean({
        description:
          'Whether this item should be included in totals for this transaction preview. Typically used to exclude one-time charges from calculations.',
        default: true,
      }),
    ),
    proration: Type.Optional(
      Type.Union([TransactionItemProrationSchema, Type.Null()], {
        description: 'How proration was calculated for this item. `null` for transaction previews.',
        readOnly: true,
      }),
    ),
    price: TransactionPriceCreateWithProductSchema,
  },
  {
    ref: 'TransactionPreviewItemWithPriceAndProductRequest',
    description:
      "Add a non-catalog price for a non-catalog product in your catalog to a transaction. In this case, the product and price that you're billing for are specific to this transaction.",
  },
)

export type TransactionPreviewItemWithPriceAndProductRequest = Static<
  typeof TransactionPreviewItemWithPriceAndProductRequestSchema
>

export const TransactionPreviewCreateItemsSchema = Type.Union(
  [
    TransactionPreviewItemWithPriceIdRequestSchema,
    TransactionPreviewItemWithPriceRequestSchema,
    TransactionPreviewItemWithPriceAndProductRequestSchema,
  ],
  { ref: 'TransactionPreviewCreateItems' },
)

export type TransactionPreviewCreateItems = Static<typeof TransactionPreviewCreateItemsSchema>

export const TransactionPreviewCreateWithoutAddressSchema = Type.Object(
  {
    customer_id: Type.Optional(
      Type.Union([CustomerIdSchema, Type.Null()], {
        description:
          'Paddle ID of the customer that this transaction preview is for, prefixed with `ctm_`.',
      }),
    ),
    currency_code: Type.Optional(
      Type.Union([CurrencyCodeSchema, Type.Null()], {
        description: 'Supported three-letter ISO 4217 currency code.',
      }),
    ),
    discount_id: Type.Optional(
      Type.Union([DiscountIdSchema, Type.Null()], {
        description:
          'Paddle ID of the discount to apply to this transaction preview, prefixed with `dsc_`. Send one of `discount_id` or `discount`.',
      }),
    ),
    discount: Type.Optional(
      Type.Union([DiscountCustomSchema, Type.Null()], {
        description:
          'Apply a non-catalog discount to a transaction. Send one of `discount_id` or `discount`.',
      }),
    ),
    ignore_trials: Type.Optional(
      Type.Boolean({
        description:
          'Whether trials should be ignored for transaction preview calculations.\n\nBy default, recurring items with trials are considered to have a zero charge when previewing. Set to `true` to disable this.',
        default: false,
      }),
    ),
    items: Type.Array(TransactionPreviewCreateItemsSchema, {
      description:
        "List of items to preview charging for. You can preview charging for items that you've added to your catalog by passing the Paddle ID of an existing price entity, or you can preview charging for non-catalog items by passing a price object.\n\nNon-catalog items can be for existing products, or you can pass a product object as part of your price to preview charging for a non-catalog product.",
    }),
  },
  {
    ref: 'TransactionPreviewCreateWithoutAddress',
    description: 'Preview a transaction without using any address information.',
  },
)

export type TransactionPreviewCreateWithoutAddress = Static<
  typeof TransactionPreviewCreateWithoutAddressSchema
>

export const TransactionPreviewCreateAddressSchema = Type.Object(
  {
    customer_id: Type.Optional(
      Type.Union([CustomerIdSchema, Type.Null()], {
        description:
          'Paddle ID of the customer that this transaction preview is for, prefixed with `ctm_`.',
      }),
    ),
    currency_code: Type.Optional(
      Type.Union([CurrencyCodeSchema, Type.Null()], {
        description: 'Supported three-letter ISO 4217 currency code.',
      }),
    ),
    discount_id: Type.Optional(
      Type.Union([DiscountIdSchema, Type.Null()], {
        description:
          'Paddle ID of the discount to apply to this transaction preview, prefixed with `dsc_`. Send one of `discount_id` or `discount`.',
      }),
    ),
    discount: Type.Optional(
      Type.Union([DiscountCustomSchema, Type.Null()], {
        description:
          'Apply a non-catalog discount to a transaction. Send one of `discount_id` or `discount`.',
      }),
    ),
    ignore_trials: Type.Optional(
      Type.Boolean({
        description:
          'Whether trials should be ignored for transaction preview calculations.\n\nBy default, recurring items with trials are considered to have a zero charge when previewing. Set to `true` to disable this.',
        default: false,
      }),
    ),
    items: Type.Array(TransactionPreviewCreateItemsSchema, {
      description:
        "List of items to preview charging for. You can preview charging for items that you've added to your catalog by passing the Paddle ID of an existing price entity, or you can preview charging for non-catalog items by passing a price object.\n\nNon-catalog items can be for existing products, or you can pass a product object as part of your price to preview charging for a non-catalog product.",
    }),
    address: AddressPreviewCreateSchema,
  },
  {
    ref: 'TransactionPreviewCreateAddress',
    description: 'Paddle uses the country and ZIP code (where supplied) to calculate totals.',
  },
)

export type TransactionPreviewCreateAddress = Static<typeof TransactionPreviewCreateAddressSchema>

export const TransactionPreviewCreateIpAddressSchema = Type.Object(
  {
    customer_id: Type.Optional(
      Type.Union([CustomerIdSchema, Type.Null()], {
        description:
          'Paddle ID of the customer that this transaction preview is for, prefixed with `ctm_`.',
      }),
    ),
    currency_code: Type.Optional(
      Type.Union([CurrencyCodeSchema, Type.Null()], {
        description: 'Supported three-letter ISO 4217 currency code.',
      }),
    ),
    discount_id: Type.Optional(
      Type.Union([DiscountIdSchema, Type.Null()], {
        description:
          'Paddle ID of the discount to apply to this transaction preview, prefixed with `dsc_`. Send one of `discount_id` or `discount`.',
      }),
    ),
    discount: Type.Optional(
      Type.Union([DiscountCustomSchema, Type.Null()], {
        description:
          'Apply a non-catalog discount to a transaction. Send one of `discount_id` or `discount`.',
      }),
    ),
    ignore_trials: Type.Optional(
      Type.Boolean({
        description:
          'Whether trials should be ignored for transaction preview calculations.\n\nBy default, recurring items with trials are considered to have a zero charge when previewing. Set to `true` to disable this.',
        default: false,
      }),
    ),
    items: Type.Array(TransactionPreviewCreateItemsSchema, {
      description:
        "List of items to preview charging for. You can preview charging for items that you've added to your catalog by passing the Paddle ID of an existing price entity, or you can preview charging for non-catalog items by passing a price object.\n\nNon-catalog items can be for existing products, or you can pass a product object as part of your price to preview charging for a non-catalog product.",
    }),
    customer_ip_address: Type.String({ description: 'IP address for this transaction preview.' }),
  },
  {
    ref: 'TransactionPreviewCreateIpAddress',
    description: 'Paddle fetches location using the IP address to calculate totals.',
  },
)

export type TransactionPreviewCreateIpAddress = Static<
  typeof TransactionPreviewCreateIpAddressSchema
>

export const TransactionPreviewCreatePaddleIdsSchema = Type.Object(
  {
    currency_code: Type.Optional(
      Type.Union([CurrencyCodeSchema, Type.Null()], {
        description: 'Supported three-letter ISO 4217 currency code.',
      }),
    ),
    discount_id: Type.Optional(
      Type.Union([DiscountIdSchema, Type.Null()], {
        description:
          'Paddle ID of the discount to apply to this transaction preview, prefixed with `dsc_`. Send one of `discount_id` or `discount`.',
      }),
    ),
    discount: Type.Optional(
      Type.Union([DiscountCustomSchema, Type.Null()], {
        description:
          'Apply a non-catalog discount to a transaction. Send one of `discount_id` or `discount`.',
      }),
    ),
    ignore_trials: Type.Optional(
      Type.Boolean({
        description:
          'Whether trials should be ignored for transaction preview calculations.\n\nBy default, recurring items with trials are considered to have a zero charge when previewing. Set to `true` to disable this.',
        default: false,
      }),
    ),
    items: Type.Array(TransactionPreviewCreateItemsSchema, {
      description:
        "List of items to preview charging for. You can preview charging for items that you've added to your catalog by passing the Paddle ID of an existing price entity, or you can preview charging for non-catalog items by passing a price object.\n\nNon-catalog items can be for existing products, or you can pass a product object as part of your price to preview charging for a non-catalog product.",
    }),
    customer_id: CustomerIdSchema,
    address_id: AddressIdSchema,
    business_id: Type.Optional(
      Type.Union([BusinessIdSchema, Type.Null()], {
        description:
          'Paddle ID of the business that this transaction preview is for, prefixed with `biz_`.',
      }),
    ),
  },
  {
    ref: 'TransactionPreviewCreatePaddleIds',
    description:
      'Paddle uses existing customer data to calculate totals. Typically used for logged-in customers.',
  },
)

export type TransactionPreviewCreatePaddleIds = Static<
  typeof TransactionPreviewCreatePaddleIdsSchema
>

export const TransactionPreviewCreateSchema = Type.Union(
  [
    TransactionPreviewCreateWithoutAddressSchema,
    TransactionPreviewCreateAddressSchema,
    TransactionPreviewCreateIpAddressSchema,
    TransactionPreviewCreatePaddleIdsSchema,
  ],
  { ref: 'TransactionPreviewCreate' },
)

export type TransactionPreviewCreate = Static<typeof TransactionPreviewCreateSchema>

export const TransactionReviseCustomerSchema = Type.Object(
  { name: Type.Optional(NameSchema) },
  {
    ref: 'TransactionReviseCustomer',
    description: 'Revised customer information for this transaction.',
  },
)

export type TransactionReviseCustomer = Static<typeof TransactionReviseCustomerSchema>

export const TransactionReviseBusinessSchema = Type.Object(
  {
    name: Type.Optional(NameSchema),
    tax_identifier: Type.Optional(
      Type.String({
        maxLength: 1024,
        description:
          "Revised tax or VAT number for this transaction. You can't remove a valid tax or VAT number, only replace it with another valid one. Paddle automatically creates an adjustment to refund any tax where applicable.",
        examples: ['AB0123456789'],
      }),
    ),
  },
  {
    ref: 'TransactionReviseBusiness',
    description: 'Revised business information for this transaction.',
  },
)

export type TransactionReviseBusiness = Static<typeof TransactionReviseBusinessSchema>

export const TransactionReviseAddressSchema = Type.Object(
  {
    first_line: Type.Optional(
      Type.String({
        maxLength: 1024,
        description: 'Revised first line of the address for this transaction.',
        examples: ['3811 Ditmars Blvd'],
      }),
    ),
    second_line: Type.Optional(
      Type.Union([Type.String(), Type.Null()], {
        description: 'Revised second line of the address for this transaction.',
      }),
    ),
    city: Type.Optional(
      Type.String({
        maxLength: 200,
        description: 'Revised city of the address for this transaction.',
        examples: ['Astoria'],
      }),
    ),
    region: Type.Optional(
      Type.String({
        maxLength: 200,
        description: 'Revised state, county, or region of the address for this transaction.',
        examples: ['NY'],
      }),
    ),
  },
  {
    ref: 'TransactionReviseAddress',
    description: 'Revised address information for this transaction.',
  },
)

export type TransactionReviseAddress = Static<typeof TransactionReviseAddressSchema>

export const TransactionReviseSchema = Type.Object(
  {
    customer: Type.Optional(TransactionReviseCustomerSchema),
    business: Type.Optional(TransactionReviseBusinessSchema),
    address: Type.Optional(TransactionReviseAddressSchema),
  },
  {
    ref: 'TransactionRevise',
    additionalProperties: false,
    description: 'Represents a customer information revision for a transaction.',
  },
)

export type TransactionRevise = Static<typeof TransactionReviseSchema>

export const GetInvoicePdfSchema = Type.Object(
  { url: Type.String({ description: 'URL of the requested resource.' }) },
  { ref: 'GetInvoicePdf' },
)

export type GetInvoicePdf = Static<typeof GetInvoicePdfSchema>

export const GetInvoicePdfResponseSchema = Type.Object(
  { meta: MetaSchema, data: GetInvoicePdfSchema },
  { ref: 'GetInvoicePdfResponse' },
)

export type GetInvoicePdfResponse = Static<typeof GetInvoicePdfResponseSchema>

export const VerificationIdSchema = Type.String({
  ref: 'VerificationId',
  pattern: '^slrvrf_[a-z\\d]{26}$',
  description: 'Unique Paddle ID for this verification entity, prefixed with `slrvrf_`.',
  examples: ['slrvrf_01gjn16x6xxb6vkznqwfphthxb'],
})

export type VerificationId = Static<typeof VerificationIdSchema>

export const VerificationStatusSchema = Type.Union(
  [
    Type.Literal('pending'),
    Type.Literal('in_progress'),
    Type.Literal('in_review'),
    Type.Literal('action_required'),
    Type.Literal('completed'),
    Type.Literal('failed'),
    Type.Literal('canceled'),
  ],
  {
    ref: 'VerificationStatus',
    description: 'Overall status of the verification, derived from the status of its steps.',
  },
)

export type VerificationStatus = Static<typeof VerificationStatusSchema>

export const VerificationStepIdSchema = Type.String({
  ref: 'VerificationStepId',
  pattern: '^slrvrfstp_[a-z\\d]{26}$',
  description: 'Unique Paddle ID for this verification step entity, prefixed with `slrvrfstp_`.',
  examples: ['slrvrfstp_01hksn4p20bgwhe1szzep44dmt'],
})

export type VerificationStepId = Static<typeof VerificationStepIdSchema>

export const VerificationStepKeySchema = Type.Union(
  [
    Type.Literal('account_setup'),
    Type.Literal('domain_review'),
    Type.Literal('business_identification'),
    Type.Literal('identity_verification'),
    Type.Literal('final_review'),
    Type.Literal('automated_review'),
  ],
  { ref: 'VerificationStepKey', description: 'Key of the verification step.' },
)

export type VerificationStepKey = Static<typeof VerificationStepKeySchema>

export const VerificationStepStatusSchema = Type.Union(
  [
    Type.Literal('pending'),
    Type.Literal('in_progress'),
    Type.Literal('in_review'),
    Type.Literal('action_required'),
    Type.Literal('failed'),
    Type.Literal('completed'),
    Type.Literal('canceled'),
  ],
  {
    ref: 'VerificationStepStatus',
    description:
      'Status of the verification step.\n\nSteps are created as `pending` initially, then move through `in_progress` and `in_review` states as Paddle processes each step.',
  },
)

export type VerificationStepStatus = Static<typeof VerificationStepStatusSchema>

export const VerificationStepSchema = Type.Object(
  {
    id: VerificationStepIdSchema,
    key: VerificationStepKeySchema,
    status: VerificationStepStatusSchema,
    expires_at: Type.Union([TimestampSchema, Type.Null()], {
      description:
        'RFC 3339 datetime string of when this step expires. `null` if this step never expires.',
      readOnly: true,
    }),
    created_at: CreatedAtSchema,
    updated_at: UpdatedAtSchema,
  },
  {
    ref: 'VerificationStep',
    additionalProperties: false,
    description: 'Represents a verification step entity.',
  },
)

export type VerificationStep = Static<typeof VerificationStepSchema>

export const VerificationSchema = Type.Object(
  {
    id: VerificationIdSchema,
    status: VerificationStatusSchema,
    verification_type: VerificationTypeSchema,
    created_at: CreatedAtSchema,
    updated_at: UpdatedAtSchema,
    steps: Type.Array(VerificationStepSchema, {
      description: 'Verification steps that make up this verification.',
      readOnly: true,
    }),
  },
  {
    ref: 'Verification',
    additionalProperties: false,
    description: 'Represents a verification entity.',
  },
)

export type Verification = Static<typeof VerificationSchema>

export const FilterIdParamParamsSchema = resolver(toStandardSchemaV1(Type.Array(Type.String())))
export const PaginationParamsAfterParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PaginationParamsPerPageParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
          (value) => Number(value) <= 200,
          () => 'must be <= 200',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const ListAddressesQueryParamsOrderByParamsSchema = resolver(
  toStandardSchemaV1(Type.Optional(Type.String({ default: 'id[DESC]' }))),
)
export const DefaultStatusQueryParamsSchema = resolver(
  toStandardSchemaV1(Type.Optional(Type.Array(StatusQuerySchema, { default: ['active'] }))),
)
export const ListAddressesQueryParamsSearchParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ maxLength: 100 })),
)
export const CustomerIdPathParamParamsSchema = resolver(toStandardSchemaV1(CustomerIdSchema))
export const SkipCountHeaderParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AddressIdPathParamParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ListAdjustmentsQueryParamsActionParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(AdjustmentActionQuerySchema)),
)
export const ListAdjustmentsQueryParamsCustomerIdParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(Type.String())),
)
export const ListAdjustmentsQueryParamsOrderByParamsSchema = resolver(
  toStandardSchemaV1(Type.Optional(Type.String({ default: 'id[DESC]' }))),
)
export const ListAdjustmentsQueryParamsPerPageParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
          (value) => Number(value) <= 50,
          () => 'must be <= 50',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const ListAdjustmentsQueryParamsStatusParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(AdjustmentStatusQuerySchema)),
)
export const ListAdjustmentsQueryParamsSubscriptionIdParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(Type.String())),
)
export const ListAdjustmentsQueryParamsTransactionIdParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(Type.String())),
)
export const AdjustmentIdPathParamParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const GetCreditNoteParamsParamsSchema = resolver(
  toStandardSchemaV1(Type.Optional(Type.Intersect([DispositionSchema], { default: 'attachment' }))),
)
export const ListBusinessesQueryParamsOrderByParamsSchema = resolver(
  toStandardSchemaV1(Type.Optional(Type.String({ default: 'id[DESC]' }))),
)
export const ListBusinessesQueryParamsSearchParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ maxLength: 100 })),
)
export const BusinessIdPathParamParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ListCheckoutDomainsQueryParamsDomainParamsSchema = resolver(
  toStandardSchemaV1(Type.String()),
)
export const ListCheckoutDomainsQueryParamsOrderByParamsSchema = resolver(
  toStandardSchemaV1(Type.Optional(Type.String({ default: 'id[DESC]' }))),
)
export const ListCheckoutDomainsQueryParamsStatusParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(CheckoutDomainApprovalStatusQuerySchema)),
)
export const DomainIdPathParamParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ListClientTokensQueryParamsOrderByParamsSchema = resolver(
  toStandardSchemaV1(Type.Optional(Type.String({ default: 'id[DESC]' }))),
)
export const ListClientTokensQueryParamsStatusParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(Type.Array(ClientTokensStatusQuerySchema, { default: ['active'] })),
  ),
)
export const ClientTokenIdPathParamParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ListCustomersQueryParamsEmailParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(Type.String(), { maxItems: 100 })),
)
export const ListCustomersQueryParamsOrderByParamsSchema = resolver(
  toStandardSchemaV1(Type.Optional(Type.String({ default: 'id[DESC]' }))),
)
export const ListCustomersQueryParamsSearchParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ maxLength: 100 })),
)
export const ListCreditBalancesQueryParamsParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(Type.String())),
)
export const ListDiscountGroupsQueryParamsOrderByParamsSchema = resolver(
  toStandardSchemaV1(Type.Optional(Type.String({ default: 'id[DESC]' }))),
)
export const DiscountGroupIdPathParamParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ pattern: '^dsg_[a-z\\d]{26}$' })),
)
export const DiscountIncludeQueryParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(DiscountIncludeEnumSchema)),
)
export const ListDiscountsQueryParamsCodeParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(Type.String())),
)
export const ListDiscountsQueryParamsOrderByParamsSchema = resolver(
  toStandardSchemaV1(Type.Optional(Type.String({ default: 'id[DESC]' }))),
)
export const DiscountStatusQueryParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(Type.Array(DiscountStatusQueryEnumSchema, { default: ['active'] })),
  ),
)
export const DiscountModeQueryParamsSchema = resolver(
  toStandardSchemaV1(DiscountModeQueryEnumSchema),
)
export const ListDiscountsQueryParamsDiscountGroupIdParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(Type.String())),
)
export const DiscountIdPathParamParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ pattern: '^dsc_[a-z\\d]{26}$' })),
)
export const ListEventsQueryParamsOrderByParamsSchema = resolver(
  toStandardSchemaV1(Type.Optional(Type.String({ default: 'id[DESC]' }))),
)
export const ListEventsQueryParamsEventTypeParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(EventTypeNameSchema)),
)
export const ListEventsQueryParamsFilterParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ListEventsQueryParamsToParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ListEventsQueryParamsFromParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const MetricsExploreEntitiesQueryParamsParamsSchema = resolver(
  toStandardSchemaV1(MetricEntitySchema),
)
export const MetricsExploreQueryParamsParamsSchema = resolver(
  toStandardSchemaV1(MetricsExploreCursorSchema),
)
export const MetricsQueryParamsFromParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date' })),
)
export const MetricsQueryParamsToParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ format: 'date' })),
)
export const ListNotificationSettingsQueryParamsPerPageParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '200' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
          (value) => Number(value) <= 200,
          () => 'must be <= 200',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const ListNotificationSettingsQueryParamsOrderByParamsSchema = resolver(
  toStandardSchemaV1(Type.Optional(Type.String({ default: 'id[DESC]' }))),
)
export const ListNotificationSettingsQueryParamsActiveParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const ListNotificationSettingsQueryParamsTrafficSourceParamsSchema = resolver(
  toStandardSchemaV1(NotificationSettingTrafficSourceSchema),
)
export const NotificationSettingIdPathParamParamsSchema = resolver(
  toStandardSchemaV1(Type.String()),
)
export const ListNotificationsQueryParamsNotificationSettingIdParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(Type.String())),
)
export const ListNotificationsQueryParamsOrderByParamsSchema = resolver(
  toStandardSchemaV1(Type.Optional(Type.String({ default: 'id[DESC]' }))),
)
export const ListNotificationsQueryParamsSearchParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ maxLength: 100 })),
)
export const NotificationStatusQueryParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(NotificationStatusQueryEnumSchema)),
)
export const ListNotificationsQueryParamsFilterParamsSchema = resolver(
  toStandardSchemaV1(Type.String()),
)
export const ListNotificationsQueryParamsToParamsSchema = resolver(
  toStandardSchemaV1(Type.String()),
)
export const ListNotificationsQueryParamsFromParamsSchema = resolver(
  toStandardSchemaV1(Type.String()),
)
export const NotificationIdPathParamParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ListCustomerPaymentMethodsQueryParamsAddressIdParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(Type.String())),
)
export const ListCustomerPaymentMethodsQueryParamsOrderByParamsSchema = resolver(
  toStandardSchemaV1(Type.Optional(Type.String({ default: 'id[DESC]' }))),
)
export const ListCustomerPaymentMethodsQueryParamsSupportsCheckoutParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const PaymentMethodIdPathParamParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PriceListIncludeQueryParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(PriceListIncludeEnumSchema)),
)
export const ListPricesQueryParamsOrderByParamsSchema = resolver(
  toStandardSchemaV1(Type.Optional(Type.String({ default: 'id[DESC]' }))),
)
export const ListPricesQueryParamsProductIdParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(Type.String())),
)
export const ListPricesQueryParamsRecurringParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const ListPricesQueryParamsPriceBillingCycleIntervalParamsSchema = resolver(
  toStandardSchemaV1(DurationIntervalSchema),
)
export const ListPricesQueryParamsPriceBillingCycleFrequencyParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.Refine(
          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
          (value) => Number.isSafeInteger(Number(value)),
          () => 'must be a safe integer',
        ),
        (value) => Number(value) >= 1,
        () => 'must be >= 1',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const CatalogTypeQueryParamsSchema = resolver(toStandardSchemaV1(CatalogTypeQueryEnumSchema))
export const PriceIncludeQueryParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(PriceIncludeEnumSchema)),
)
export const PriceIdPathParamParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ProductIncludeQueryParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(ProductIncludeEnumSchema)),
)
export const ListProductsQueryParamsOrderByParamsSchema = resolver(
  toStandardSchemaV1(Type.Optional(Type.String({ default: 'id[DESC]' }))),
)
export const TaxCategoryQueryParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(TaxCategoryQueryEnumSchema)),
)
export const ProductIdPathParamParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ListReportsQueryParamsOrderByParamsSchema = resolver(
  toStandardSchemaV1(Type.Optional(Type.String({ default: 'id[DESC]' }))),
)
export const ReportStatusQueryParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(ReportStatusQueryEnumSchema)),
)
export const ReportIdPathParamParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ListSimulationsQueryParamsNotificationSettingIdParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(Type.String())),
)
export const ListSimulationsQueryParamsOrderByParamsSchema = resolver(
  toStandardSchemaV1(Type.Optional(Type.String({ default: 'id[DESC]' }))),
)
export const SimulationIdPathParamParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const SimulationsRunIncludeQueryParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(SimulationsRunIncludeEnumSchema)),
)
export const ListSimulationRunsQueryParamsOrderByParamsSchema = resolver(
  toStandardSchemaV1(Type.Optional(Type.String({ default: 'id[DESC]' }))),
)
export const SimulationRunIdPathParamParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ListSimulationEventsQueryParamsOrderByParamsSchema = resolver(
  toStandardSchemaV1(Type.Optional(Type.String({ default: 'id[DESC]' }))),
)
export const SimulationEventIdPathParamParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ListSubscriptionHistoryQueryParamsActionParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(SubscriptionHistoryActionQuerySchema)),
)
export const ListSubscriptionHistoryQueryParamsSourceParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(SubscriptionHistorySourceQuerySchema)),
)
export const ListSubscriptionHistoryQueryParamsActorTypeParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(SubscriptionHistoryActorTypeQuerySchema)),
)
export const ListSubscriptionHistoryQueryParamsActorIdParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(Type.String())),
)
export const ListSubscriptionHistoryQueryParamsReasonParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(SubscriptionHistoryReasonQuerySchema)),
)
export const ListSubscriptionHistoryQueryParamsOccurredAtParamsSchema = resolver(
  toStandardSchemaV1(Type.String()),
)
export const ListSubscriptionHistoryQueryParamsOrderByParamsSchema = resolver(
  toStandardSchemaV1(Type.Optional(Type.String({ default: 'id[DESC]' }))),
)
export const ListSubscriptionsQueryParamsAddressIdParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(Type.String())),
)
export const ListSubscriptionsQueryParamsCollectionModeParamsSchema = resolver(
  toStandardSchemaV1(CollectionModeQuerySchema),
)
export const ListSubscriptionsQueryParamsCustomerIdParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(Type.String())),
)
export const ListSubscriptionsQueryParamsOrderByParamsSchema = resolver(
  toStandardSchemaV1(Type.Optional(Type.String({ default: 'id[DESC]' }))),
)
export const ListSubscriptionsQueryParamsPriceIdParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(Type.String())),
)
export const ListSubscriptionsQueryParamsScheduledChangeActionParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(ScheduledChangeActionQuerySchema)),
)
export const ListSubscriptionsQueryParamsNextBilledAtParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Array(Type.String()), Type.Null()])),
)
export const ListSubscriptionsQueryParamsStatusParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(SubscriptionStatusQuerySchema)),
)
export const SubscriptionIncludeQueryParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(SubscriptionIncludeEnumSchema)),
)
export const SubscriptionIdPathParamParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const TransactionIdPathParamParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const BaseTransactionParamsParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(TransactionIncludeQuerySchema)),
)
export const ListTransactionsQueryParamsBilledAtParamsSchema = resolver(
  toStandardSchemaV1(Type.String()),
)
export const ListTransactionsQueryParamsCollectionModeParamsSchema = resolver(
  toStandardSchemaV1(CollectionModeSchema),
)
export const ListTransactionsQueryParamsCreatedAtParamsSchema = resolver(
  toStandardSchemaV1(Type.String()),
)
export const ListTransactionsQueryParamsCustomerIdParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(Type.String())),
)
export const ListTransactionsQueryParamsInvoiceNumberParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(Type.String())),
)
export const ListTransactionsQueryParamsOriginParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(TransactionOriginQuerySchema)),
)
export const ListTransactionsQueryParamsOrderByParamsSchema = resolver(
  toStandardSchemaV1(Type.Optional(Type.String({ default: 'id[DESC]' }))),
)
export const ListTransactionsQueryParamsStatusParamsSchema = resolver(
  toStandardSchemaV1(Type.Array(TransactionStatusQuerySchema)),
)
export const ListTransactionsQueryParamsSubscriptionIdParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Array(Type.String()), Type.Null()])),
)
export const ListTransactionsQueryParamsPerPageParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '30' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
          (value) => Number(value) <= 30,
          () => 'must be <= 30',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const ListTransactionsQueryParamsUpdatedAtParamsSchema = resolver(
  toStandardSchemaV1(Type.String()),
)
export const GetInvoicePdfParamsParamsSchema = resolver(
  toStandardSchemaV1(Type.Optional(Type.Intersect([DispositionSchema], { default: 'attachment' }))),
)
export const ListVerificationsQueryParamsVerificationTypeParamsSchema = resolver(
  toStandardSchemaV1(VerificationTypeSchema),
)
export const ListVerificationsQueryParamsOrderByParamsSchema = resolver(
  toStandardSchemaV1(Type.Optional(Type.String({ default: 'id[DESC]' }))),
)
export const PaddleSignatureHeaderParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const BearerAuthSecurityScheme = {
  type: 'http',
  scheme: 'Bearer',
  description:
    'Requests are authenticated with API keys. Provide your API key as a Bearer token in the Authorization header.\n\nAPI keys are assigned permissions, granting them access to entities and operations.\nEach endpoint may require one or more permissions, defined with the `x-permissions` extension.\nValues for include parameters may require specific permissions as defined in the `x-enum-permissions` extension.\nSee all available permissions in the apikey-permission schema or [documentation](https://developer.paddle.com/api-reference/about/permissions).\n\nGet an API key and select the permissions you need from the Paddle dashboard under [Paddle > My account > Settings > Authentication](https://vendors.paddle.com/settings/authentication).',
}
