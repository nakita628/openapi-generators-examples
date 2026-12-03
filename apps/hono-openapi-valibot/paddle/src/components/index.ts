import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const RequestIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      'Unique ID for the request relating to this response. Provide this when contacting Paddle support about a specific request.',
    ),
    v.metadata({ examples: ['b15ec92e-8688-40d4-a04d-f44cbec93355'] }),
  ),
  v.metadata({ ref: 'RequestId' }),
)

export type RequestId = v.InferOutput<typeof RequestIdSchema>

export const AccountIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^slr_[a-z\d]{26}$/)),
    v.description('Unique Paddle ID for this account, prefixed with `slr_`.'),
    v.metadata({ examples: ['slr_01k1e8w9df9pz73s399svdkxtg'] }),
  ),
  v.metadata({ ref: 'AccountId' }),
)

export type AccountId = v.InferOutput<typeof AccountIdSchema>

export const EmailSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.email(), v.minCodePoints(1), v.maxCodePoints(320)),
    v.description('Email address for this entity.'),
    v.metadata({ examples: ['test@paddle.com'] }),
  ),
  v.metadata({ ref: 'Email' }),
)

export type Email = v.InferOutput<typeof EmailSchema>

export const AccountDetailsSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(
        AccountIdSchema,
        v.description('Unique Paddle ID for this account, prefixed with `slr_`.'),
        v.metadata({ readOnly: true }),
      ),
      legacy_id: v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'Numeric ID for this account. Include this value when contacting Paddle support. Use `id` to identify this account programmatically.',
        ),
        v.metadata({ readOnly: true }),
      ),
      legal_name: v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'Registered legal name of the business that operates this account. Shown at checkout. Only Paddle can change this, so contact Paddle support to update it.',
        ),
      ),
      display_name: v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'Name shown to customers on invoices, receipts, and in the Paddle customer portal. Only Paddle can change this, so contact Paddle support to update it.',
        ),
      ),
      website: v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'Website for the product or service sold through this account. Only Paddle can change this, so contact Paddle support to update it.',
        ),
      ),
      email: v.pipe(
        v.union([EmailSchema, v.null()]),
        v.description(
          'Contact email address for this account. Paddle uses it for account and payout correspondence, and it may be shown to customers as a support contact.',
        ),
      ),
    }),
    v.description('Represents the business identity of an account.'),
  ),
  v.metadata({ ref: 'AccountDetails' }),
)

export type AccountDetails = v.InferOutput<typeof AccountDetailsSchema>

export const MetaSchema = v.pipe(
  v.pipe(
    v.object({
      request_id: v.pipe(
        v.string(),
        v.description(
          'Unique ID for the request relating to this response. Provide this when contacting Paddle support about a specific request.',
        ),
        v.metadata({ examples: ['b15ec92e-8688-40d4-a04d-f44cbec93355'], readOnly: true }),
      ),
    }),
    v.description('Information about this response.'),
  ),
  v.metadata({ ref: 'Meta' }),
)

export type Meta = v.InferOutput<typeof MetaSchema>

export const ErrorResponseTypeSchema = v.pipe(
  v.pipe(v.picklist(['request_error', 'api_error']), v.description('Represents an error.')),
  v.metadata({ ref: 'ErrorResponseType' }),
)

export type ErrorResponseType = v.InferOutput<typeof ErrorResponseTypeSchema>

export const ErrorItemSchema = v.pipe(
  v.strictObject({
    field: v.pipe(
      v.string(),
      v.description('Field where validation error occurred.'),
      v.metadata({ examples: ['image_url', 'name'] }),
    ),
    message: v.pipe(
      v.string(),
      v.description('Information about how the field failed validation.'),
      v.metadata({
        examples: [
          'must be a valid image',
          'max length of 200 exceeded, provided value length 220',
        ],
      }),
    ),
  }),
  v.metadata({ ref: 'ErrorItem' }),
)

export type ErrorItem = v.InferOutput<typeof ErrorItemSchema>

export const ApiErrorSchema = v.pipe(
  v.pipe(
    v.strictObject({
      type: v.pipe(ErrorResponseTypeSchema, v.description('Type of error encountered.')),
      code: v.pipe(
        v.string(),
        v.description(
          'Short snake case string that describes this error. Use to search the error reference.',
        ),
        v.metadata({ examples: ['not_found'] }),
      ),
      detail: v.pipe(
        v.string(),
        v.description('Some information about what went wrong as a human-readable string.'),
        v.metadata({ examples: ['Entity pro_01gsz97mq9pa4fkyy0wqenepkz not found'] }),
      ),
      documentation_url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('Link to a page in the error reference for this specific error.'),
        v.metadata({ examples: ['https://developer.paddle.com/errors/shared/not_found'] }),
      ),
      errors: v.optional(
        v.pipe(
          v.array(ErrorItemSchema),
          v.description(
            "List of validation errors. Only returned when there's a validation error.",
          ),
        ),
      ),
    }),
    v.description('Represents an error.'),
  ),
  v.metadata({ ref: 'ApiError' }),
)

export type ApiError = v.InferOutput<typeof ApiErrorSchema>

export const ErrorResponseSchema = v.pipe(
  v.pipe(
    v.object({
      error: v.pipe(ApiErrorSchema, v.description('Represents an error.')),
      meta: MetaSchema,
    }),
    v.description(
      'An error occurred. Check the `type`, `code`, and `detail` in the returned error object for more information.\n\nValidation errors include an array of `errors` with information about which fields failed validation.',
    ),
  ),
  v.metadata({ ref: 'ErrorResponse' }),
)

export type ErrorResponse = v.InferOutput<typeof ErrorResponseSchema>

export const AccountDetailsUpdateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        email: v.pipe(
          EmailSchema,
          v.description(
            "Contact email address for this account. Must be unique across Paddle accounts, so a value already in use returns an `account_email_conflict` error. You can't clear it, because Paddle uses it for account and payout correspondence.",
          ),
        ),
      }),
    ),
    v.description('Represents the business identity of your account when updating it.'),
  ),
  v.metadata({ ref: 'AccountDetailsUpdate' }),
)

export type AccountDetailsUpdate = v.InferOutput<typeof AccountDetailsUpdateSchema>

export const CreatedAtSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'RFC 3339 datetime string of when this entity was created. Set automatically by Paddle.',
    ),
    v.metadata({ examples: ['2024-10-12T07:20:50.52Z'], readOnly: true }),
  ),
  v.metadata({ ref: 'CreatedAt' }),
)

export type CreatedAt = v.InferOutput<typeof CreatedAtSchema>

export const UpdatedAtSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'RFC 3339 datetime string of when this entity was updated. Set automatically by Paddle.',
    ),
    v.metadata({ examples: ['2024-10-13T07:20:50.52Z'], readOnly: true }),
  ),
  v.metadata({ ref: 'UpdatedAt' }),
)

export type UpdatedAt = v.InferOutput<typeof UpdatedAtSchema>

export const CountryCodeSupportedSchema = v.pipe(
  v.pipe(
    v.picklist([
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
    ]),
    v.description(
      "Two-letter code for a country that Paddle supports sales to. Typically an ISO 3166-1 alpha-2 code, though Paddle uses a small number of codes that ISO doesn't currently assign.",
    ),
  ),
  v.metadata({ ref: 'CountryCodeSupported' }),
)

export type CountryCodeSupported = v.InferOutput<typeof CountryCodeSupportedSchema>

export const CountryCodeNonSupportedSchema = v.pipe(
  v.pipe(
    v.picklist([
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
    ]),
    v.description(
      "Two-letter code for a country that Paddle doesn't support sales to. Typically an ISO 3166-1 alpha-2 code, though Paddle uses a small number of codes that ISO doesn't currently assign.",
    ),
  ),
  v.metadata({ ref: 'CountryCodeNonSupported' }),
)

export type CountryCodeNonSupported = v.InferOutput<typeof CountryCodeNonSupportedSchema>

export const CountryCodeSchema = v.pipe(
  v.union([CountryCodeSupportedSchema, CountryCodeNonSupportedSchema]),
  v.metadata({ ref: 'CountryCode' }),
)

export type CountryCode = v.InferOutput<typeof CountryCodeSchema>

export const NameSchema = v.pipe(
  v.pipe(v.pipe(v.string(), v.maxCodePoints(1024)), v.description('Full name.')),
  v.metadata({ ref: 'Name' }),
)

export type Name = v.InferOutput<typeof NameSchema>

export const AddressIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^add_[a-z\d]{26}$/)),
    v.description('Unique Paddle ID for this address entity, prefixed with `add_`.'),
    v.metadata({ examples: ['add_01gm302t81w94gyjpjpqypkzkf'] }),
  ),
  v.metadata({ ref: 'AddressId' }),
)

export type AddressId = v.InferOutput<typeof AddressIdSchema>

export const CustomDataSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.partial(v.looseObject({})),
      v.check((input) =>
        Object.values(input).every((value) => v.safeParse(v.any(), value).success),
      ),
    ),
    v.description('Your own structured key-value data.'),
    v.metadata({ examples: [{ customer_reference_id: 'abcd1234' }] }),
  ),
  v.metadata({ ref: 'CustomData' }),
)

export type CustomData = v.InferOutput<typeof CustomDataSchema>

export const ExternalIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
    v.description(
      'Reference or identifier for this entity from the provider where it was imported from.',
    ),
    v.metadata({ examples: ['9b95b0b8-e10f-441a-862e-1936a6d818ab'], readOnly: true }),
  ),
  v.metadata({ ref: 'ExternalId' }),
)

export type ExternalId = v.InferOutput<typeof ExternalIdSchema>

export const ImportMetaSchema = v.pipe(
  v.pipe(
    v.object({
      external_id: v.optional(v.union([ExternalIdSchema, v.null()])),
      imported_from: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
        v.description('Name of the platform or provider where this entity was imported from.'),
        v.metadata({ examples: ['paddle_classic'] }),
      ),
    }),
    v.description('Import information for this entity. `null` if this entity is not imported.'),
  ),
  v.metadata({ ref: 'ImportMeta' }),
)

export type ImportMeta = v.InferOutput<typeof ImportMetaSchema>

export const AddressCreateSchema = v.pipe(
  v.pipe(
    v.strictObject({
      id: v.optional(v.pipe(AddressIdSchema, v.metadata({ readOnly: true }))),
      description: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description('Memorable description for this address.'),
          v.metadata({ examples: ['Paddle.com'] }),
        ),
      ),
      first_line: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description('First line of this address.'),
          v.metadata({ examples: ['3811 Ditmars Blvd'] }),
        ),
      ),
      second_line: v.optional(
        v.pipe(v.union([v.string(), v.null()]), v.description('Second line of this address.')),
      ),
      city: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description('City of this address.'),
          v.metadata({ examples: ['Astoria'] }),
        ),
      ),
      postal_code: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description('ZIP or postal code of this address. Required for some countries.'),
          v.metadata({ examples: ['11105-1803'] }),
        ),
      ),
      region: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description('State, county, or region of this address.'),
          v.metadata({ examples: ['NY'] }),
        ),
      ),
      country_code: v.pipe(
        CountryCodeSchema,
        v.description('Supported two-letter ISO 3166-1 alpha-2 country code for this address.'),
      ),
      custom_data: v.optional(
        v.pipe(
          v.union([CustomDataSchema, v.null()]),
          v.description('Your own structured key-value data.'),
        ),
      ),
      import_meta: v.optional(
        v.pipe(
          v.union([ImportMetaSchema, v.null()]),
          v.description(
            'Import information for this entity. `null` if this entity is not imported.',
          ),
        ),
      ),
    }),
    v.description('Represents an address entity when creating addresses.'),
  ),
  v.metadata({ ref: 'AddressCreate' }),
)

export type AddressCreate = v.InferOutput<typeof AddressCreateSchema>

export const CustomerIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^ctm_[a-z\d]{26}$/)),
    v.description('Unique Paddle ID for this customer entity, prefixed with `ctm_`.'),
    v.metadata({ examples: ['ctm_01grnn4zta5a1mf02jjze7y2ys'] }),
  ),
  v.metadata({ ref: 'CustomerId' }),
)

export type CustomerId = v.InferOutput<typeof CustomerIdSchema>

export const AddressDescriptionSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.maxCodePoints(1024)),
    v.description('Memorable description for this address.'),
    v.metadata({ examples: ['Paddle.com'] }),
  ),
  v.metadata({ ref: 'AddressDescription' }),
)

export type AddressDescription = v.InferOutput<typeof AddressDescriptionSchema>

export const AddressFirstLineSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.maxCodePoints(1024)),
    v.description('First line of this address.'),
    v.metadata({ examples: ['3811 Ditmars Blvd'] }),
  ),
  v.metadata({ ref: 'AddressFirstLine' }),
)

export type AddressFirstLine = v.InferOutput<typeof AddressFirstLineSchema>

export const AddressSecondLineSchema = v.pipe(
  v.pipe(v.pipe(v.string(), v.maxCodePoints(1024)), v.description('Second line of this address.')),
  v.metadata({ ref: 'AddressSecondLine' }),
)

export type AddressSecondLine = v.InferOutput<typeof AddressSecondLineSchema>

export const AddressCitySchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('City of this address.'),
    v.metadata({ examples: ['Astoria'] }),
  ),
  v.metadata({ ref: 'AddressCity' }),
)

export type AddressCity = v.InferOutput<typeof AddressCitySchema>

export const AddressPostalCodeSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('ZIP or postal code of this address. Required for some countries.'),
    v.metadata({ examples: ['11105-1803'] }),
  ),
  v.metadata({ ref: 'AddressPostalCode' }),
)

export type AddressPostalCode = v.InferOutput<typeof AddressPostalCodeSchema>

export const AddressRegionSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('State, county, or region of this address.'),
    v.metadata({ examples: ['NY'] }),
  ),
  v.metadata({ ref: 'AddressRegion' }),
)

export type AddressRegion = v.InferOutput<typeof AddressRegionSchema>

export const StatusSchema = v.pipe(
  v.pipe(
    v.picklist(['active', 'archived']),
    v.description('Whether this entity can be used in Paddle.'),
  ),
  v.metadata({ ref: 'Status' }),
)

export type Status = v.InferOutput<typeof StatusSchema>

export const AddressSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(AddressIdSchema, v.metadata({ readOnly: true })),
      customer_id: v.pipe(
        CustomerIdSchema,
        v.description('Paddle ID for the customer related to this address, prefixed with `ctm_`.'),
        v.metadata({ readOnly: true }),
      ),
      description: v.union([AddressDescriptionSchema, v.null()]),
      first_line: v.union([AddressFirstLineSchema, v.null()]),
      second_line: v.union([AddressSecondLineSchema, v.null()]),
      city: v.union([AddressCitySchema, v.null()]),
      postal_code: v.union([AddressPostalCodeSchema, v.null()]),
      region: v.union([AddressRegionSchema, v.null()]),
      country_code: v.pipe(
        CountryCodeSchema,
        v.description('Supported two-letter ISO 3166-1 alpha-2 country code for this address.'),
      ),
      custom_data: v.pipe(
        v.union([CustomDataSchema, v.null()]),
        v.description('Your own structured key-value data.'),
      ),
      status: v.optional(StatusSchema, 'active'),
      created_at: v.pipe(CreatedAtSchema, v.metadata({ readOnly: true })),
      updated_at: v.pipe(UpdatedAtSchema, v.metadata({ readOnly: true })),
      import_meta: v.union([ImportMetaSchema, v.null()]),
    }),
    v.description('Represents an address entity.'),
  ),
  v.metadata({ ref: 'Address' }),
)

export type Address = v.InferOutput<typeof AddressSchema>

export const StatusQuerySchema = v.pipe(
  v.pipe(
    v.picklist(['active', 'archived']),
    v.description('Whether this entity can be used in Paddle.'),
  ),
  v.metadata({ ref: 'StatusQuery' }),
)

export type StatusQuery = v.InferOutput<typeof StatusQuerySchema>

export const PaginationSchema = v.pipe(
  v.pipe(
    v.object({
      per_page: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Number of entities per page for this response. May differ from the number requested if the requested number is greater than the maximum.',
        ),
        v.metadata({ readOnly: true }),
      ),
      next: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description(
          'URL containing the query parameters of the original request, along with the `after` parameter that marks the starting point of the next page. Always returned, even if `has_more` is `false`.',
        ),
        v.metadata({ readOnly: true }),
      ),
      has_more: v.pipe(
        v.boolean(),
        v.description('Whether this response has another page.'),
        v.metadata({ readOnly: true }),
      ),
      estimated_total: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            "Estimated number of entities for this response.\n\nFor datasets with 100,000 or fewer matches, returns the exact count. For datasets with more than 100,000 matches, returns `100001` to indicate that more than 100,000 entities match. Returns `-1` when counting is skipped or couldn't be calculated.\n\nUse `has_more` and `next` to page through all results rather than relying on `estimated_total` for an exact count.",
          ),
          v.metadata({ examples: [999], readOnly: true }),
        ),
      ),
    }),
    v.description('Keys used for working with paginated results.'),
  ),
  v.metadata({ ref: 'Pagination' }),
)

export type Pagination = v.InferOutput<typeof PaginationSchema>

export const PaginatedMetaSchema = v.pipe(
  v.pipe(
    v.object({
      request_id: v.pipe(
        v.string(),
        v.description(
          'Unique ID for the request relating to this response. Provide this when contacting Paddle support about a specific request.',
        ),
        v.metadata({ examples: ['b15ec92e-8688-40d4-a04d-f44cbec93355'], readOnly: true }),
      ),
      pagination: PaginationSchema,
    }),
    v.description('Information about this response.'),
  ),
  v.metadata({ ref: 'PaginatedMeta' }),
)

export type PaginatedMeta = v.InferOutput<typeof PaginatedMetaSchema>

export const AddressUpdateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        description: v.pipe(
          v.union([v.string(), v.null()]),
          v.description('Memorable description for this address.'),
          v.metadata({ examples: ['Paddle.com'] }),
        ),
        first_line: v.pipe(
          v.union([v.string(), v.null()]),
          v.description('First line of this address.'),
          v.metadata({ examples: ['3811 Ditmars Blvd'] }),
        ),
        second_line: v.pipe(
          v.union([v.string(), v.null()]),
          v.description('Second line of this address.'),
        ),
        city: v.pipe(
          v.union([v.string(), v.null()]),
          v.description('City of this address.'),
          v.metadata({ examples: ['Astoria'] }),
        ),
        postal_code: v.pipe(
          v.union([v.string(), v.null()]),
          v.description('ZIP or postal code of this address. Required for some countries.'),
          v.metadata({ examples: ['11105-1803'] }),
        ),
        region: v.pipe(
          v.union([v.string(), v.null()]),
          v.description('State, county, or region of this address.'),
          v.metadata({ examples: ['NY'] }),
        ),
        country_code: v.pipe(
          CountryCodeSchema,
          v.description('Supported two-letter ISO 3166-1 alpha-2 country code for this address.'),
        ),
        custom_data: v.pipe(
          v.union([CustomDataSchema, v.null()]),
          v.description('Your own structured key-value data.'),
        ),
        status: StatusSchema,
      }),
    ),
    v.description('Represents an address entity when updating addresses.'),
  ),
  v.metadata({ ref: 'AddressUpdate' }),
)

export type AddressUpdate = v.InferOutput<typeof AddressUpdateSchema>

export const AdjustmentIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^adj_[a-z\d]{26}$/)),
    v.description('Unique Paddle ID for this adjustment entity, prefixed with `adj_`.'),
    v.metadata({ examples: ['adj_01gya6twkp8y0tv1e19rsgst9m'] }),
  ),
  v.metadata({ ref: 'AdjustmentId' }),
)

export type AdjustmentId = v.InferOutput<typeof AdjustmentIdSchema>

export const AdjustmentActionSchema = v.pipe(
  v.pipe(
    v.picklist([
      'credit',
      'refund',
      'chargeback',
      'chargeback_reverse',
      'chargeback_warning',
      'chargeback_warning_reverse',
      'credit_reverse',
    ]),
    v.description('How this adjustment impacts the related transaction.'),
  ),
  v.metadata({ ref: 'AdjustmentAction' }),
)

export type AdjustmentAction = v.InferOutput<typeof AdjustmentActionSchema>

export const AdjustmentTypeSchema = v.pipe(
  v.pipe(
    v.picklist(['full', 'partial']),
    v.description(
      'Type of adjustment. Use `full` to adjust the grand total for the related transaction. Include an `items` array when creating a `partial` adjustment. If omitted, defaults to `partial`.',
    ),
    v.metadata({ examples: ['partial'] }),
  ),
  v.metadata({ ref: 'AdjustmentType' }),
)

export type AdjustmentType = v.InferOutput<typeof AdjustmentTypeSchema>

export const TransactionIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^txn_[a-z\d]{26}$/)),
    v.description('Unique Paddle ID for this transaction entity, prefixed with `txn_`.'),
    v.metadata({ examples: ['txn_01h04vsbhqc62t8hmd4z3b578c'] }),
  ),
  v.metadata({ ref: 'TransactionId' }),
)

export type TransactionId = v.InferOutput<typeof TransactionIdSchema>

export const SubscriptionIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^sub_[a-z\d]{26}$/)),
    v.description('Unique Paddle ID for this subscription entity, prefixed with `sub_`.'),
    v.metadata({ examples: ['sub_01h04vsc0qhwtsbsxh3422wjs4'] }),
  ),
  v.metadata({ ref: 'SubscriptionId' }),
)

export type SubscriptionId = v.InferOutput<typeof SubscriptionIdSchema>

export const CurrencyCodeSchema = v.pipe(
  v.pipe(
    v.picklist([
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
    ]),
    v.description('Supported three-letter ISO 4217 currency code.'),
  ),
  v.metadata({ ref: 'CurrencyCode' }),
)

export type CurrencyCode = v.InferOutput<typeof CurrencyCodeSchema>

export const AdjustmentStatusSchema = v.pipe(
  v.pipe(
    v.picklist(['pending_approval', 'approved', 'rejected', 'reversed']),
    v.description(
      "Status of this adjustment. Set automatically by Paddle.\n\nMost refunds for live accounts are created with the status of `pending_approval` until reviewed by Paddle, but some are automatically approved. For sandbox accounts, Paddle automatically approves refunds every ten minutes.\n\nCredit adjustments don't require approval from Paddle, so they're created as `approved`.",
    ),
  ),
  v.metadata({ ref: 'AdjustmentStatus' }),
)

export type AdjustmentStatus = v.InferOutput<typeof AdjustmentStatusSchema>

export const AdjustmentItemIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^adjitm_[a-z\d]{26}$/)),
    v.description('Unique Paddle ID for this adjustment item, prefixed with `adjitm_`.'),
    v.metadata({ examples: ['adjitm_01gw4rs4kex0prncwfne87ft8x'] }),
  ),
  v.metadata({ ref: 'AdjustmentItemId' }),
)

export type AdjustmentItemId = v.InferOutput<typeof AdjustmentItemIdSchema>

export const TransactionItemIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^txnitm_[a-z\d]{26}$/)),
    v.description(
      'Unique Paddle ID for this transaction item, prefixed with `txnitm_`. Used when working with [adjustments](https://developer.paddle.com/build/transactions/create-transaction-adjustments).',
    ),
    v.metadata({ examples: ['txnitm_01gm302t81w94gyjpjpqypkzkf'] }),
  ),
  v.metadata({ ref: 'TransactionItemId' }),
)

export type TransactionItemId = v.InferOutput<typeof TransactionItemIdSchema>

export const AdjustmentItemTypeSchema = v.pipe(
  v.pipe(
    v.picklist(['full', 'partial', 'tax', 'proration']),
    v.description(
      'Type of adjustment for this transaction item. `tax` adjustments are automatically created by Paddle.\nInclude `amount` when creating a `partial` adjustment.',
    ),
    v.metadata({ examples: ['full'] }),
  ),
  v.metadata({ ref: 'AdjustmentItemType' }),
)

export type AdjustmentItemType = v.InferOutput<typeof AdjustmentItemTypeSchema>

export const TimestampSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('RFC 3339 datetime string.'),
    v.metadata({ examples: ['2024-10-12T07:20:50.52Z'] }),
  ),
  v.metadata({ ref: 'Timestamp' }),
)

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const TimePeriodSchema = v.pipe(
  v.object({
    starts_at: v.pipe(
      TimestampSchema,
      v.description('RFC 3339 datetime string of when this period starts.'),
    ),
    ends_at: v.pipe(
      TimestampSchema,
      v.description('RFC 3339 datetime string of when this period ends.'),
    ),
  }),
  v.metadata({ ref: 'TimePeriod' }),
)

export type TimePeriod = v.InferOutput<typeof TimePeriodSchema>

export const TransactionItemProrationSchema = v.pipe(
  v.pipe(
    v.object({
      rate: v.pipe(v.string(), v.description('Rate used to calculate proration.')),
      billing_period: v.pipe(
        TimePeriodSchema,
        v.description('Billing period that proration is based on.'),
      ),
    }),
    v.description(
      'How proration was calculated for this item. Populated when a transaction is created from a subscription change, where `proration_billing_mode` was `prorated_immediately` or `prorated_next_billing_period`. Set automatically by Paddle.',
    ),
    v.metadata({ readOnly: true }),
  ),
  v.metadata({ ref: 'TransactionItemProration' }),
)

export type TransactionItemProration = v.InferOutput<typeof TransactionItemProrationSchema>

export const AdjustmentItemTotalsSchema = v.pipe(
  v.pipe(
    v.object({
      subtotal: v.pipe(
        v.string(),
        v.description('Amount multiplied by quantity.'),
        v.metadata({ examples: ['15000'], readOnly: true }),
      ),
      tax: v.pipe(
        v.string(),
        v.description('Total tax on the subtotal.'),
        v.metadata({ examples: ['1500'], readOnly: true }),
      ),
      total: v.pipe(
        v.string(),
        v.description('Total after tax.'),
        v.metadata({ examples: ['16500'], readOnly: true }),
      ),
    }),
    v.description('Breakdown of the total for an adjustment item.'),
    v.metadata({ readOnly: true }),
  ),
  v.metadata({ ref: 'AdjustmentItemTotals' }),
)

export type AdjustmentItemTotals = v.InferOutput<typeof AdjustmentItemTotalsSchema>

export const AdjustmentTotalsSchema = v.pipe(
  v.pipe(
    v.object({
      subtotal: v.pipe(
        v.string(),
        v.description('Total before tax. For tax adjustments, the value is 0.'),
        v.metadata({ examples: ['15000'], readOnly: true }),
      ),
      tax: v.pipe(
        v.string(),
        v.description('Total tax on the subtotal.'),
        v.metadata({ examples: ['1500'], readOnly: true }),
      ),
      total: v.pipe(
        v.string(),
        v.description('Total after tax.'),
        v.metadata({ examples: ['16500'], readOnly: true }),
      ),
      fee: v.pipe(
        v.string(),
        v.description('Total fee taken by Paddle for this adjustment.'),
        v.metadata({ examples: ['300'], readOnly: true }),
      ),
      retained_fee: v.optional(
        v.pipe(
          v.string(),
          v.description('Paddle fees retained for this adjustment.'),
          v.metadata({ examples: ['300'], readOnly: true }),
        ),
      ),
      earnings: v.pipe(
        v.string(),
        v.description(
          'Total earnings. This is the subtotal minus the fee.\nFor tax adjustments, this value is negative, which means a positive effect in the transaction earnings.\nThis is because the fee is originally calculated from the transaction total, so if a tax adjustment is made,\nthen the fee portion of it is returned.',
        ),
        v.metadata({ examples: ['14700'], readOnly: true }),
      ),
      currency_code: v.pipe(
        CurrencyCodeSchema,
        v.description('Three-letter ISO 4217 currency code used for this adjustment.'),
        v.metadata({ examples: ['USD'], readOnly: true }),
      ),
    }),
    v.description('Breakdown of the total for an adjustment.'),
    v.metadata({ readOnly: true }),
  ),
  v.metadata({ ref: 'AdjustmentTotals' }),
)

export type AdjustmentTotals = v.InferOutput<typeof AdjustmentTotalsSchema>

export const CurrencyCodeChargebackSchema = v.pipe(
  v.pipe(
    v.picklist(['AUD', 'CAD', 'EUR', 'GBP', 'USD']),
    v.description('Three-letter ISO 4217 currency code for chargeback fees.'),
  ),
  v.metadata({ ref: 'CurrencyCodeChargeback' }),
)

export type CurrencyCodeChargeback = v.InferOutput<typeof CurrencyCodeChargebackSchema>

export const AdjustmentPayoutTotalsChargebackFeeOriginalSchema = v.pipe(
  v.object({
    amount: v.pipe(
      v.string(),
      v.description('Fee amount for this chargeback in the original currency.'),
      v.metadata({ examples: ['1500'] }),
    ),
    currency_code: v.pipe(
      CurrencyCodeChargebackSchema,
      v.description('Three-letter ISO 4217 currency code for the original chargeback fee.'),
      v.metadata({ examples: ['USD'] }),
    ),
  }),
  v.metadata({ ref: 'AdjustmentPayoutTotalsChargebackFeeOriginal' }),
)

export type AdjustmentPayoutTotalsChargebackFeeOriginal = v.InferOutput<
  typeof AdjustmentPayoutTotalsChargebackFeeOriginalSchema
>

export const AdjustmentPayoutTotalsChargebackFeeSchema = v.pipe(
  v.object({
    amount: v.pipe(
      v.string(),
      v.description('Chargeback fee converted into the payout currency.'),
      v.metadata({ examples: ['1680'] }),
    ),
    original: v.pipe(
      v.union([AdjustmentPayoutTotalsChargebackFeeOriginalSchema, v.null()]),
      v.description(
        'Chargeback fee before conversion to the payout currency. `null` when the chargeback fee is the same as the payout currency.',
      ),
    ),
  }),
  v.metadata({ ref: 'AdjustmentPayoutTotalsChargebackFee' }),
)

export type AdjustmentPayoutTotalsChargebackFee = v.InferOutput<
  typeof AdjustmentPayoutTotalsChargebackFeeSchema
>

export const CurrencyCodePayoutSchema = v.pipe(
  v.pipe(
    v.picklist([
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
    ]),
    v.description('Supported three-letter ISO 4217 currency code for payouts from Paddle.'),
  ),
  v.metadata({ ref: 'CurrencyCodePayout' }),
)

export type CurrencyCodePayout = v.InferOutput<typeof CurrencyCodePayoutSchema>

export const AdjustmentPayoutTotalsSchema = v.pipe(
  v.pipe(
    v.object({
      subtotal: v.pipe(
        v.string(),
        v.description('Adjustment total before tax and fees.'),
        v.metadata({ examples: ['15000'] }),
      ),
      tax: v.pipe(
        v.string(),
        v.description('Total tax on the adjustment subtotal.'),
        v.metadata({ examples: ['1500'] }),
      ),
      total: v.pipe(
        v.string(),
        v.description('Adjustment total after tax.'),
        v.metadata({ examples: ['16500'] }),
      ),
      fee: v.pipe(
        v.string(),
        v.description('Adjusted Paddle fee.'),
        v.metadata({ examples: ['300'] }),
      ),
      retained_fee: v.pipe(
        v.string(),
        v.description('Paddle fees retained for this adjustment.'),
        v.metadata({ examples: ['300'], readOnly: true }),
      ),
      chargeback_fee: v.optional(
        v.pipe(
          AdjustmentPayoutTotalsChargebackFeeSchema,
          v.description(
            'Chargeback fees incurred for this adjustment. Only returned when the adjustment `action` is `chargeback` or `chargeback_warning`.',
          ),
        ),
      ),
      earnings: v.pipe(
        v.string(),
        v.description('Adjusted payout earnings. This is the adjustment total plus adjusted fees.'),
        v.metadata({ examples: ['15120'] }),
      ),
      currency_code: v.pipe(
        CurrencyCodePayoutSchema,
        v.description(
          'Three-letter ISO 4217 currency code used for the payout for this transaction. If your primary currency has changed, this reflects the primary currency at the time the transaction was billed.',
        ),
      ),
    }),
    v.description('Breakdown of how this adjustment affects your payout balance.'),
  ),
  v.metadata({ ref: 'AdjustmentPayoutTotals' }),
)

export type AdjustmentPayoutTotals = v.InferOutput<typeof AdjustmentPayoutTotalsSchema>

export const AdjustmentTaxRatesUsedItemTotalsSchema = v.pipe(
  v.pipe(
    v.object({
      subtotal: v.pipe(
        v.string(),
        v.description('Total before tax. For tax adjustments, the value is 0.'),
        v.metadata({ examples: ['15000'], readOnly: true }),
      ),
      tax: v.pipe(
        v.string(),
        v.description('Total tax on the subtotal.'),
        v.metadata({ examples: ['1500'], readOnly: true }),
      ),
      total: v.pipe(
        v.string(),
        v.description('Total after tax.'),
        v.metadata({ examples: ['16500'], readOnly: true }),
      ),
    }),
    v.description('Calculated totals for the tax applied to this adjustment.'),
    v.metadata({ readOnly: true }),
  ),
  v.metadata({ ref: 'AdjustmentTaxRatesUsedItemTotals' }),
)

export type AdjustmentTaxRatesUsedItemTotals = v.InferOutput<
  typeof AdjustmentTaxRatesUsedItemTotalsSchema
>

export const AdjustmentTaxRatesUsedSchema = v.pipe(
  v.pipe(
    v.object({
      tax_rate: v.pipe(
        v.string(),
        v.description('Rate used to calculate tax for this adjustment.'),
        v.metadata({ examples: ['0.2'], readOnly: true }),
      ),
      totals: v.pipe(
        AdjustmentTaxRatesUsedItemTotalsSchema,
        v.description('Calculated totals for the tax applied to this adjustment.'),
        v.metadata({ readOnly: true }),
      ),
    }),
    v.description('List of tax rates applied for this adjustment.'),
  ),
  v.metadata({ ref: 'AdjustmentTaxRatesUsed' }),
)

export type AdjustmentTaxRatesUsed = v.InferOutput<typeof AdjustmentTaxRatesUsedSchema>

export const AdjustmentSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(AdjustmentIdSchema, v.metadata({ readOnly: true })),
      action: AdjustmentActionSchema,
      type: v.optional(AdjustmentTypeSchema, 'partial'),
      transaction_id: v.pipe(
        TransactionIdSchema,
        v.description(
          'Paddle ID of the transaction that this adjustment is for, prefixed with `txn_`.',
        ),
      ),
      subscription_id: v.pipe(
        v.union([SubscriptionIdSchema, v.null()]),
        v.description(
          'Paddle ID for the subscription related to this adjustment, prefixed with `sub_`.\nSet automatically by Paddle based on the `subscription_id` of the related transaction.',
        ),
        v.metadata({ readOnly: true }),
      ),
      customer_id: v.pipe(
        CustomerIdSchema,
        v.description(
          'Paddle ID for the customer related to this adjustment, prefixed with `ctm_`.\nSet automatically by Paddle based on the `customer_id` of the related transaction.',
        ),
        v.metadata({ readOnly: true }),
      ),
      reason: v.pipe(
        v.string(),
        v.description(
          'Why this adjustment was created. Appears in the Paddle dashboard. Retained for record-keeping purposes.',
        ),
      ),
      credit_applied_to_balance: v.optional(
        v.pipe(
          v.union([v.boolean(), v.null()]),
          v.description(
            "Whether this adjustment was applied to the related customer's credit balance. Only returned for `credit` adjustments.",
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      currency_code: v.pipe(
        CurrencyCodeSchema,
        v.description(
          'Three-letter ISO 4217 currency code for this adjustment. Set automatically by Paddle based on the `currency_code` of the related transaction.',
        ),
        v.metadata({ readOnly: true }),
      ),
      status: v.pipe(AdjustmentStatusSchema, v.metadata({ readOnly: true })),
      items: v.pipe(
        v.pipe(
          v.array(
            v.object({
              id: v.pipe(
                AdjustmentItemIdSchema,
                v.description(
                  'Unique Paddle ID for this adjustment item, prefixed with `adjitm_`.',
                ),
                v.metadata({ readOnly: true }),
              ),
              item_id: v.pipe(
                TransactionItemIdSchema,
                v.description(
                  'Paddle ID for the transaction item that this adjustment item relates to, prefixed with `txnitm_`.',
                ),
              ),
              type: v.pipe(
                AdjustmentItemTypeSchema,
                v.description(
                  'Type of adjustment for this transaction item. `tax` adjustments are automatically created by Paddle.\nInclude `amount` when creating a `partial` adjustment.',
                ),
              ),
              amount: v.pipe(
                v.union([v.string(), v.null()]),
                v.description(
                  'Amount adjusted for this transaction item. Required when item `type` is `partial`.',
                ),
              ),
              proration: v.pipe(
                v.union([TransactionItemProrationSchema, v.null()]),
                v.description('How proration was calculated for this adjustment item.'),
                v.metadata({ readOnly: true }),
              ),
              totals: v.pipe(AdjustmentItemTotalsSchema, v.metadata({ readOnly: true })),
            }),
          ),
          v.minLength(1),
          v.maxLength(100),
        ),
        v.description(
          'List of items on this adjustment. Required if `type` is not populated or set to `partial`.',
        ),
      ),
      totals: v.pipe(AdjustmentTotalsSchema, v.metadata({ readOnly: true })),
      payout_totals: v.pipe(
        v.union([AdjustmentPayoutTotalsSchema, v.null()]),
        v.description('Breakdown of how this adjustment affects your payout balance.'),
        v.metadata({ readOnly: true }),
      ),
      tax_rates_used: v.pipe(v.array(AdjustmentTaxRatesUsedSchema), v.metadata({ readOnly: true })),
      created_at: v.pipe(CreatedAtSchema, v.metadata({ readOnly: true })),
      updated_at: v.pipe(UpdatedAtSchema, v.metadata({ readOnly: true })),
    }),
    v.description('Represents an adjustment entity.'),
  ),
  v.metadata({ ref: 'Adjustment' }),
)

export type Adjustment = v.InferOutput<typeof AdjustmentSchema>

export const AdjustmentItemSchema = v.pipe(
  v.object({
    item_id: v.pipe(
      TransactionItemIdSchema,
      v.description(
        'Paddle ID for the transaction item that this adjustment item relates to, prefixed with `txnitm_`.',
      ),
    ),
    type: v.pipe(
      AdjustmentItemTypeSchema,
      v.description(
        'Type of adjustment for this transaction item. `tax` adjustments are automatically created by Paddle.\nInclude `amount` when creating a `partial` adjustment.',
      ),
    ),
    amount: v.pipe(
      v.union([v.string(), v.null()]),
      v.description(
        'Amount adjusted for this transaction item. Required when item `type` is `partial`.',
      ),
    ),
    proration: v.pipe(
      v.union([TransactionItemProrationSchema, v.null()]),
      v.description('How proration was calculated for this adjustment item.'),
      v.metadata({ readOnly: true }),
    ),
    totals: v.pipe(AdjustmentItemTotalsSchema, v.metadata({ readOnly: true })),
  }),
  v.metadata({ ref: 'AdjustmentItem' }),
)

export type AdjustmentItem = v.InferOutput<typeof AdjustmentItemSchema>

export const AdjustmentActionQuerySchema = v.pipe(
  v.pipe(
    v.picklist([
      'credit',
      'refund',
      'chargeback',
      'chargeback_reverse',
      'chargeback_warning',
      'chargeback_warning_reverse',
      'credit_reverse',
    ]),
    v.description('How this adjustment impacts the related transaction.'),
  ),
  v.metadata({ ref: 'AdjustmentActionQuery' }),
)

export type AdjustmentActionQuery = v.InferOutput<typeof AdjustmentActionQuerySchema>

export const AdjustmentStatusQuerySchema = v.pipe(
  v.pipe(
    v.picklist(['pending_approval', 'approved', 'rejected', 'reversed']),
    v.description(
      'Return entities that match the specified status. Use a comma-separated list to specify multiple status values.',
    ),
  ),
  v.metadata({ ref: 'AdjustmentStatusQuery' }),
)

export type AdjustmentStatusQuery = v.InferOutput<typeof AdjustmentStatusQuerySchema>

export const AdjustmentTaxModeSchema = v.pipe(
  v.pipe(
    v.picklist(['external', 'internal']),
    v.description(
      'Whether the amounts to be adjusted are inclusive or exclusive of tax. If `internal`, adjusted amounts are considered to be inclusive of tax. If `external`, Paddle calculates the tax and adds it to the amounts provided.\n\nOnly valid for adjustments where the `type` is `partial`.\n\nIf omitted, defaults to `internal`.',
    ),
    v.metadata({ writeOnly: true }),
  ),
  v.metadata({ ref: 'AdjustmentTaxMode' }),
)

export type AdjustmentTaxMode = v.InferOutput<typeof AdjustmentTaxModeSchema>

export const AdjustmentItemCreateSchema = v.pipe(
  v.object({
    item_id: v.pipe(
      TransactionItemIdSchema,
      v.description(
        'Paddle ID for the transaction item that this adjustment item relates to, prefixed with `txnitm_`.',
      ),
    ),
    type: v.pipe(
      AdjustmentItemTypeSchema,
      v.description(
        'Type of adjustment for this transaction item. `tax` adjustments are automatically created by Paddle.\nInclude `amount` when creating a `partial` adjustment.',
      ),
    ),
    amount: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'Amount adjusted for this transaction item. Required when item `type` is `partial`.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'AdjustmentItemCreate' }),
)

export type AdjustmentItemCreate = v.InferOutput<typeof AdjustmentItemCreateSchema>

export const AdjustmentCreateSchema = v.pipe(
  v.pipe(
    v.object({
      action: AdjustmentActionSchema,
      type: v.optional(AdjustmentTypeSchema, 'partial'),
      tax_mode: v.pipe(
        v.optional(AdjustmentTaxModeSchema, 'internal'),
        v.metadata({ writeOnly: true }),
      ),
      transaction_id: v.pipe(
        TransactionIdSchema,
        v.description(
          "Paddle ID of the transaction that this adjustment is for, prefixed with `txn_`.\n\nAutomatically-collected transactions must be `completed`; manually-collected transactions must have a status of `billed` or `past_due`\n\nYou can't create an adjustment for a transaction that has a refund that's pending approval.",
        ),
      ),
      reason: v.pipe(
        v.pipe(v.string(), v.regex(/.*\S.*/)),
        v.description(
          'Why this adjustment was created. Appears in the Paddle dashboard. Retained for recordkeeping purposes.',
        ),
      ),
      items: v.optional(
        v.pipe(
          v.union([v.array(AdjustmentItemCreateSchema), v.null()]),
          v.description(
            'List of transaction items to adjust. Required if `type` is not populated or set to `partial`.',
          ),
        ),
      ),
    }),
    v.description('Represents an adjustment entity when creating adjustments.'),
  ),
  v.metadata({ ref: 'AdjustmentCreate' }),
)

export type AdjustmentCreate = v.InferOutput<typeof AdjustmentCreateSchema>

export const DispositionSchema = v.pipe(
  v.picklist(['attachment', 'inline']),
  v.metadata({ ref: 'Disposition' }),
)

export type Disposition = v.InferOutput<typeof DispositionSchema>

export const AdjustmentCreditNotePdfSchema = v.pipe(
  v.object({ url: v.pipe(v.string(), v.description('URL of the requested resource.')) }),
  v.metadata({ ref: 'AdjustmentCreditNotePdf' }),
)

export type AdjustmentCreditNotePdf = v.InferOutput<typeof AdjustmentCreditNotePdfSchema>

export const ImageUrlSchema = v.pipe(
  v.pipe(v.pipe(v.string(), v.url(), v.minCodePoints(1)), v.description('A URL to an image.')),
  v.metadata({ ref: 'ImageUrl' }),
)

export type ImageUrl = v.InferOutput<typeof ImageUrlSchema>

export const BalanceCurrencyCodeSchema = v.pipe(
  v.pipe(
    v.picklist(['AUD', 'CAD', 'EUR', 'GBP', 'USD']),
    v.description('Supported three-letter ISO 4217 currency code for balance currencies.'),
  ),
  v.metadata({ ref: 'BalanceCurrencyCode' }),
)

export type BalanceCurrencyCode = v.InferOutput<typeof BalanceCurrencyCodeSchema>

export const BalanceCurrencySchema = v.pipe(
  v.pipe(
    v.object({
      primary: v.pipe(
        BalanceCurrencyCodeSchema,
        v.description(
          "Currency that your Paddle balance is currently held in and paid out from. Set by Paddle. When you change `preferred`, Paddle updates this to match. That's immediately if more than one currency is in `enabled` or your balance is zero, otherwise after your next payout.",
        ),
        v.metadata({ readOnly: true }),
      ),
      preferred: v.pipe(
        BalanceCurrencyCodeSchema,
        v.description(
          "Currency that you'd like your Paddle balance to be held in and paid out from.",
        ),
      ),
      enabled: v.pipe(
        v.array(BalanceCurrencyCodeSchema),
        v.description(
          'Currencies that are enabled to hold a balance for this account. Set by Paddle.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
    v.description('Represents the balance currency settings for your account.'),
  ),
  v.metadata({ ref: 'BalanceCurrency' }),
)

export type BalanceCurrency = v.InferOutput<typeof BalanceCurrencySchema>

export const BalanceCurrencyUpdateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        preferred: v.pipe(
          BalanceCurrencyCodeSchema,
          v.description(
            "Currency that you'd like your Paddle balance to be held in and paid out from. If more than one currency is in `enabled`, it must be one of them.",
          ),
        ),
      }),
    ),
    v.description('Represents the balance currency settings for your account when updating them.'),
  ),
  v.metadata({ ref: 'BalanceCurrencyUpdate' }),
)

export type BalanceCurrencyUpdate = v.InferOutput<typeof BalanceCurrencyUpdateSchema>

export const CheckoutDomainHostSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
      ),
    ),
    v.description('Checkout domain name.'),
    v.metadata({ examples: ['example.com'] }),
  ),
  v.metadata({ ref: 'CheckoutDomainHost' }),
)

export type CheckoutDomainHost = v.InferOutput<typeof CheckoutDomainHostSchema>

export const BusinessIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^biz_[a-z\d]{26}$/)),
    v.description('Unique Paddle ID for this business entity, prefixed with `biz_`.'),
    v.metadata({ examples: ['biz_01grrebrzaee2qj2fqqhmcyzaj'] }),
  ),
  v.metadata({ ref: 'BusinessId' }),
)

export type BusinessId = v.InferOutput<typeof BusinessIdSchema>

export const ContactsCreateSchema = v.pipe(
  v.object({
    name: v.optional(v.pipe(NameSchema, v.description('Full name of this contact.'))),
    email: v.pipe(EmailSchema, v.description('Email address for this contact.')),
  }),
  v.metadata({ ref: 'ContactsCreate' }),
)

export type ContactsCreate = v.InferOutput<typeof ContactsCreateSchema>

export const BusinessCreateSchema = v.pipe(
  v.pipe(
    v.strictObject({
      id: v.optional(v.pipe(BusinessIdSchema, v.metadata({ readOnly: true }))),
      name: v.pipe(NameSchema, v.description('Name of this business.')),
      company_number: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description('Company number for this business.'),
          v.metadata({ examples: ['123456789'] }),
        ),
      ),
      tax_identifier: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description('Tax or VAT Number for this business.'),
          v.metadata({ examples: ['AB0123456789'] }),
        ),
      ),
      contacts: v.optional(
        v.pipe(
          v.union([v.array(ContactsCreateSchema), v.null()]),
          v.description(
            'List of contacts related to this business, typically used for sending invoices.',
          ),
        ),
      ),
      custom_data: v.optional(
        v.pipe(
          v.union([CustomDataSchema, v.null()]),
          v.description('Your own structured key-value data.'),
        ),
      ),
      import_meta: v.optional(
        v.pipe(
          v.union([ImportMetaSchema, v.null()]),
          v.description(
            'Import information for this entity. `null` if this entity is not imported.',
          ),
        ),
      ),
    }),
    v.description('Represents a business entity when creating businesses.'),
  ),
  v.metadata({ ref: 'BusinessCreate' }),
)

export type BusinessCreate = v.InferOutput<typeof BusinessCreateSchema>

export const BusinessContactsItemSchema = v.pipe(
  v.object({
    name: v.pipe(NameSchema, v.description('Full name of this contact.')),
    email: v.pipe(EmailSchema, v.description('Email address for this contact.')),
  }),
  v.metadata({ ref: 'BusinessContactsItem' }),
)

export type BusinessContactsItem = v.InferOutput<typeof BusinessContactsItemSchema>

export const BusinessSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(BusinessIdSchema, v.metadata({ readOnly: true })),
      customer_id: v.pipe(
        CustomerIdSchema,
        v.description('Paddle ID for the customer related to this business, prefixed with `ctm_`.'),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(NameSchema, v.description('Name of this business.')),
      company_number: v.pipe(
        v.union([v.string(), v.null()]),
        v.description('Company number for this business.'),
        v.metadata({ examples: ['123456789'] }),
      ),
      tax_identifier: v.pipe(
        v.union([v.string(), v.null()]),
        v.description('Tax or VAT Number for this business.'),
        v.metadata({ examples: ['AB0123456789'] }),
      ),
      status: v.optional(StatusSchema, 'active'),
      contacts: v.pipe(
        v.pipe(
          v.array(BusinessContactsItemSchema),
          v.maxLength(100),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description(
          'List of contacts related to this business, typically used for sending invoices.',
        ),
      ),
      created_at: v.pipe(CreatedAtSchema, v.metadata({ readOnly: true })),
      updated_at: v.pipe(UpdatedAtSchema, v.metadata({ readOnly: true })),
      custom_data: v.pipe(
        v.union([CustomDataSchema, v.null()]),
        v.description('Your own structured key-value data.'),
      ),
      import_meta: v.pipe(
        v.union([ImportMetaSchema, v.null()]),
        v.description('Import information for this entity. `null` if this entity is not imported.'),
      ),
    }),
    v.description('Represents a business entity.'),
  ),
  v.metadata({ ref: 'Business' }),
)

export type Business = v.InferOutput<typeof BusinessSchema>

export const BusinessUpdateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        name: v.pipe(NameSchema, v.description('Name of this business.')),
        company_number: v.pipe(
          v.union([v.string(), v.null()]),
          v.description('Company number for this business.'),
          v.metadata({ examples: ['123456789'] }),
        ),
        tax_identifier: v.pipe(
          v.union([v.string(), v.null()]),
          v.description('Tax or VAT Number for this business.'),
          v.metadata({ examples: ['AB0123456789'] }),
        ),
        status: StatusSchema,
        contacts: v.pipe(
          v.union([v.array(ContactsCreateSchema), v.null()]),
          v.description(
            'List of contacts related to this business, typically used for sending invoices.',
          ),
        ),
        custom_data: v.pipe(
          v.union([CustomDataSchema, v.null()]),
          v.description('Your own structured key-value data.'),
        ),
      }),
    ),
    v.description('Represents a business entity when updating businesses.'),
  ),
  v.metadata({ ref: 'BusinessUpdate' }),
)

export type BusinessUpdate = v.InferOutput<typeof BusinessUpdateSchema>

export const PriceNameSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(150)),
    v.description(
      'Name of this price, shown to customers at checkout and on invoices. Typically describes how often the related product bills.',
    ),
  ),
  v.metadata({ ref: 'PriceName' }),
)

export type PriceName = v.InferOutput<typeof PriceNameSchema>

export const EventIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^evt_[a-z\d]{26}$/)),
    v.description('Unique Paddle ID for this event, prefixed with `evt_`.'),
    v.metadata({ examples: ['evt_01gks14ge726w50ch2tmaw2a1x'], readOnly: true }),
  ),
  v.metadata({ ref: 'EventId' }),
)

export type EventId = v.InferOutput<typeof EventIdSchema>

export const PaymentMethodIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^paymtd_[a-z\d]{26}$/)),
    v.description('Unique Paddle ID for this payment method entity, prefixed with `paymtd_`.'),
    v.metadata({ examples: ['paymtd_01hkm9xwqpbbpr1ksmvg3sx3v1'] }),
  ),
  v.metadata({ ref: 'PaymentMethodId' }),
)

export type PaymentMethodId = v.InferOutput<typeof PaymentMethodIdSchema>

export const ClientTokenIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^ctkn_[a-z\d]{26}$/)),
    v.description('Unique Paddle ID for this client-side token entity, prefixed with `ctkn_`.'),
    v.metadata({ examples: ['ctkn_01ghbkd0frb9k95cnhwd1bxpvk'] }),
  ),
  v.metadata({ ref: 'ClientTokenId' }),
)

export type ClientTokenId = v.InferOutput<typeof ClientTokenIdSchema>

export const ClientTokenTokenSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      'A client-side token, prefixed with `test` or `live` depending on the environment of your account.  Pass as the `token` parameter when initializing Paddle.js to authenticate.',
    ),
  ),
  v.metadata({ ref: 'ClientTokenToken' }),
)

export type ClientTokenToken = v.InferOutput<typeof ClientTokenTokenSchema>

export const ClientTokenNameSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(150)),
    v.description('Short name of this client-side token. Typically unique and human-identifiable.'),
  ),
  v.metadata({ ref: 'ClientTokenName' }),
)

export type ClientTokenName = v.InferOutput<typeof ClientTokenNameSchema>

export const ClientTokenDescriptionSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
    v.description(
      "Short description of this client-side token. Typically gives details about what the token is used for and where it's used.",
    ),
  ),
  v.metadata({ ref: 'ClientTokenDescription' }),
)

export type ClientTokenDescription = v.InferOutput<typeof ClientTokenDescriptionSchema>

export const ClientTokenStatusSchema = v.pipe(
  v.pipe(v.picklist(['active', 'revoked']), v.description('Status of this client-side token.')),
  v.metadata({ ref: 'ClientTokenStatus' }),
)

export type ClientTokenStatus = v.InferOutput<typeof ClientTokenStatusSchema>

export const TaxCategorySchema = v.pipe(
  v.pipe(
    v.picklist([
      'digital-goods',
      'ebooks',
      'implementation-services',
      'professional-services',
      'saas',
      'software-programming-services',
      'standard',
      'training-services',
      'website-hosting',
    ]),
    v.description(
      'Tax category for this product. Used for charging the correct rate of tax. Selected tax category must be enabled on your Paddle account.',
    ),
  ),
  v.metadata({ ref: 'TaxCategory' }),
)

export type TaxCategory = v.InferOutput<typeof TaxCategorySchema>

export const DiscountIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^dsc_[a-z\d]{26}$/)),
    v.description('Unique Paddle ID for this discount, prefixed with `dsc_`.'),
    v.metadata({ examples: ['dsc_01gv5kpg05xp104ek2fmgjwttf'] }),
  ),
  v.metadata({ ref: 'DiscountId' }),
)

export type DiscountId = v.InferOutput<typeof DiscountIdSchema>

export const DiscountStatusSchema = v.pipe(
  v.pipe(
    v.picklist(['active', 'archived']),
    v.description('Whether this entity can be used in Paddle.'),
  ),
  v.metadata({ ref: 'DiscountStatus' }),
)

export type DiscountStatus = v.InferOutput<typeof DiscountStatusSchema>

export const DiscountCodeSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]{1,32}$/), v.minCodePoints(1), v.maxCodePoints(32)),
    v.description(
      'Unique code that customers can use to apply this discount at checkout. Use letters and numbers only, up to 32 characters. Not case-sensitive.',
    ),
  ),
  v.metadata({ ref: 'DiscountCode' }),
)

export type DiscountCode = v.InferOutput<typeof DiscountCodeSchema>

export const DiscountTypeSchema = v.pipe(
  v.pipe(
    v.picklist(['flat', 'flat_per_seat', 'percentage']),
    v.description(
      'Type of discount. Determines how this discount impacts the checkout or transaction total.',
    ),
  ),
  v.metadata({ ref: 'DiscountType' }),
)

export type DiscountType = v.InferOutput<typeof DiscountTypeSchema>

export const DiscountRestrictToSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^(pri|pro)_[a-z\d]{26}$/)),
  v.metadata({ ref: 'DiscountRestrictTo' }),
)

export type DiscountRestrictTo = v.InferOutput<typeof DiscountRestrictToSchema>

export const DiscountModeSchema = v.pipe(
  v.pipe(
    v.picklist(['standard', 'custom']),
    v.description(
      'Discount mode. Standard discounts are considered part of your catalog and are shown in the Paddle dashboard.',
    ),
  ),
  v.metadata({ ref: 'DiscountMode' }),
)

export type DiscountMode = v.InferOutput<typeof DiscountModeSchema>

export const DiscountGroupIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^dsg_[a-z\d]{26}$/)),
    v.description('Unique Paddle ID for this discount group, prefixed with `dsg_`.'),
    v.metadata({ examples: ['dsg_01js2gqehzccfkywgx1jk2mtsp'] }),
  ),
  v.metadata({ ref: 'DiscountGroupId' }),
)

export type DiscountGroupId = v.InferOutput<typeof DiscountGroupIdSchema>

export const PublicTransactionOriginSchema = v.pipe(
  v.picklist([
    'api',
    'subscription_charge',
    'subscription_payment_method_change',
    'subscription_recurring',
    'subscription_update',
    'web',
  ]),
  v.metadata({ ref: 'PublicTransactionOrigin' }),
)

export type PublicTransactionOrigin = v.InferOutput<typeof PublicTransactionOriginSchema>

export const TransactionOriginSchema = PublicTransactionOriginSchema

export type TransactionOrigin = v.InferOutput<typeof TransactionOriginSchema>

export const CollectionModeSchema = v.pipe(
  v.pipe(
    v.picklist(['automatic', 'manual']),
    v.description('How payment is collected. `automatic` for checkout, `manual` for invoices.'),
  ),
  v.metadata({ ref: 'CollectionMode' }),
)

export type CollectionMode = v.InferOutput<typeof CollectionModeSchema>

export const DurationIntervalSchema = v.pipe(
  v.picklist(['day', 'week', 'month', 'year']),
  v.metadata({ ref: 'DurationInterval' }),
)

export type DurationInterval = v.InferOutput<typeof DurationIntervalSchema>

export const DurationSchema = v.pipe(
  v.object({
    interval: v.pipe(DurationIntervalSchema, v.description('Unit of time.')),
    frequency: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1)),
      v.description('Amount of time.'),
    ),
  }),
  v.metadata({ ref: 'Duration' }),
)

export type Duration = v.InferOutput<typeof DurationSchema>

export const BillingDetailsSchema = v.pipe(
  v.pipe(
    v.object({
      enable_checkout: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'Whether the related transaction may be paid using Paddle Checkout. If omitted when creating a transaction, defaults to `false`.',
        ),
      ),
      purchase_order_number: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(100)),
        v.description('Customer purchase order number. Appears on invoice documents.'),
      ),
      additional_information: v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'Notes or other information to include on this invoice. Appears on invoice documents.',
        ),
      ),
      payment_terms: v.pipe(
        DurationSchema,
        v.description(
          'How long a customer has to pay this invoice once issued. The invoice is due at the end of its payment terms, and is marked as `past_due` 24 hours after its due date if unpaid.',
        ),
      ),
    }),
    v.description('Details for invoicing. Required if `collection_mode` is `manual`.'),
  ),
  v.metadata({ ref: 'BillingDetails' }),
)

export type BillingDetails = v.InferOutput<typeof BillingDetailsSchema>

export const PriceIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^pri_[a-z\d]{26}$/)),
    v.description('Unique Paddle ID for this price, prefixed with `pri_`.'),
    v.metadata({ examples: ['pri_01gsz8z1q1n00f12qt82y31smh'] }),
  ),
  v.metadata({ ref: 'PriceId' }),
)

export type PriceId = v.InferOutput<typeof PriceIdSchema>

export const ProductIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^pro_[a-z\d]{26}$/)),
    v.description('Unique Paddle ID for this product, prefixed with `pro_`.'),
    v.metadata({ examples: ['pro_01gsz97mq9pa4fkyy0wqenepkz'] }),
  ),
  v.metadata({ ref: 'ProductId' }),
)

export type ProductId = v.InferOutput<typeof ProductIdSchema>

export const CatalogTypeSchema = v.pipe(
  v.pipe(
    v.picklist(['custom', 'standard']),
    v.description(
      'Type of item. Standard items are considered part of your catalog and are shown in the Paddle dashboard.',
    ),
  ),
  v.metadata({ ref: 'CatalogType' }),
)

export type CatalogType = v.InferOutput<typeof CatalogTypeSchema>

export const PriceRequiresPaymentMethodSchema = v.pipe(
  v.pipe(
    v.boolean(),
    v.description(
      'Whether this price requires a payment method (`true`) or not (`false`) when trialing. If `false`, customers can sign up for subscription without entering their payment details, often referred to as a "cardless trial."',
    ),
  ),
  v.metadata({ ref: 'PriceRequiresPaymentMethod' }),
)

export type PriceRequiresPaymentMethod = v.InferOutput<typeof PriceRequiresPaymentMethodSchema>

export const MoneyOptionalCurrencySchema = v.pipe(
  v.pipe(
    v.object({
      amount: v.pipe(
        v.string(),
        v.description(
          'Amount in the lowest denomination for the currency, e.g. 10 USD = 1000 (cents). Although represented as a string, this value must be a valid integer.',
        ),
      ),
      currency_code: v.optional(CurrencyCodeSchema),
    }),
    v.description(
      'A representation of monetary value unformatted in the lowest denomination with optional currency code.',
    ),
  ),
  v.metadata({ ref: 'MoneyOptionalCurrency' }),
)

export type MoneyOptionalCurrency = v.InferOutput<typeof MoneyOptionalCurrencySchema>

export const PriceTrialUnitPriceOverrideSchema = v.pipe(
  v.pipe(
    v.strictObject({
      country_codes: v.pipe(
        v.pipe(
          v.array(CountryCodeSchema),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description(
          'Supported two-letter ISO 3166-1 alpha-2 country code. Customers located in the listed countries are charged the override price.',
        ),
      ),
      unit_price: v.pipe(
        MoneyOptionalCurrencySchema,
        v.description(
          'Override price. This price applies to customers located in the countries for this unit price override.',
        ),
      ),
    }),
    v.description(
      'Override price for the trial period. Customers located in the listed countries are charged the override price during the trial.',
    ),
  ),
  v.metadata({ ref: 'PriceTrialUnitPriceOverride' }),
)

export type PriceTrialUnitPriceOverride = v.InferOutput<typeof PriceTrialUnitPriceOverrideSchema>

export const PriceTrialDurationSchema = v.pipe(
  v.object({
    interval: v.pipe(DurationIntervalSchema, v.description('Unit of time.')),
    frequency: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1)),
      v.description('Amount of time.'),
    ),
    requires_payment_method: v.optional(PriceRequiresPaymentMethodSchema, true),
    unit_price: v.optional(
      v.pipe(
        v.union([MoneyOptionalCurrencySchema, v.null()]),
        v.description(
          'Trial price. Customers are billed this amount for the duration of the trial period. Applies to all customers except those in countries with `unit_price_overrides`. If `null`, customers are not charged during the trial.',
        ),
      ),
    ),
    unit_price_overrides: v.optional(
      v.pipe(
        v.pipe(v.array(PriceTrialUnitPriceOverrideSchema), v.maxLength(250)),
        v.description(
          'List of unit price overrides for trial pricing. Use to override base trial price with a custom trial price and currency for a country or group of countries.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'PriceTrialDuration' }),
)

export type PriceTrialDuration = v.InferOutput<typeof PriceTrialDurationSchema>

export const TaxModeSchema = v.pipe(
  v.pipe(
    v.picklist(['account_setting', 'external', 'internal', 'location']),
    v.description('How tax is calculated for this price.'),
  ),
  v.metadata({ ref: 'TaxMode' }),
)

export type TaxMode = v.InferOutput<typeof TaxModeSchema>

export const MoneySchema = v.pipe(
  v.pipe(
    v.object({
      amount: v.pipe(
        v.string(),
        v.description(
          'Amount in the lowest denomination for the currency, e.g. 10 USD = 1000 (cents). Although represented as a string, this value must be a valid integer.',
        ),
      ),
      currency_code: CurrencyCodeSchema,
    }),
    v.description(
      'A base representation of monetary value unformatted in the lowest denomination with currency code.',
    ),
  ),
  v.metadata({ ref: 'Money' }),
)

export type Money = v.InferOutput<typeof MoneySchema>

export const UnitPriceOverrideSchema = v.pipe(
  v.strictObject({
    country_codes: v.pipe(
      v.pipe(
        v.array(CountryCodeSchema),
        v.minLength(1),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.description(
        'Supported two-letter ISO 3166-1 alpha-2 country code. Customers located in the listed countries are charged the override price.',
      ),
    ),
    unit_price: v.pipe(
      MoneySchema,
      v.description(
        'Override price. This price applies to customers located in the countries for this unit price override.',
      ),
    ),
  }),
  v.metadata({ ref: 'UnitPriceOverride' }),
)

export type UnitPriceOverride = v.InferOutput<typeof UnitPriceOverrideSchema>

export const PriceQuantitySchema = v.pipe(
  v.pipe(
    v.object({
      minimum: v.pipe(
        v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(999999999)), 1),
        v.description(
          'Minimum quantity of the product related to this price that can be bought. Required if `maximum` set.',
        ),
        v.metadata({ examples: [1] }),
      ),
      maximum: v.pipe(
        v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(999999999)), 100),
        v.description(
          'Maximum quantity of the product related to this price that can be bought. Required if `minimum` set. Must be greater than or equal to the `minimum` value.',
        ),
        v.metadata({ examples: [100] }),
      ),
    }),
    v.metadata({ examples: [{ minimum: 1, maximum: 100 }] }),
  ),
  v.metadata({ ref: 'PriceQuantity' }),
)

export type PriceQuantity = v.InferOutput<typeof PriceQuantitySchema>

export const TotalsSchema = v.pipe(
  v.pipe(
    v.object({
      subtotal: v.pipe(
        v.string(),
        v.description(
          'Subtotal before discount, tax, and deductions. If an item, unit price multiplied by quantity.',
        ),
        v.metadata({ examples: ['15000'], readOnly: true }),
      ),
      discount: v.pipe(
        v.string(),
        v.description(
          'Total discount as a result of any discounts applied.\n\nExcept for percentage discounts, Paddle applies tax to discounts based on the line item `price.tax_mode`. If `price.tax_mode` for a line item is `internal`, Paddle removes tax from the discount applied.',
        ),
        v.metadata({ examples: ['0'], readOnly: true }),
      ),
      tax: v.pipe(
        v.string(),
        v.description('Total tax on the subtotal.'),
        v.metadata({ examples: ['1500'], readOnly: true }),
      ),
      total: v.pipe(
        v.string(),
        v.description('Total after discount and tax.'),
        v.metadata({ examples: ['16500'], readOnly: true }),
      ),
    }),
    v.description(
      'Breakdown of a charge in the lowest denomination of a currency (e.g. cents for USD).',
    ),
    v.metadata({ readOnly: true }),
  ),
  v.metadata({ ref: 'Totals' }),
)

export type Totals = v.InferOutput<typeof TotalsSchema>

export const TransactionDetailsTaxRatesUsedItemSchema = v.pipe(
  v.object({
    tax_rate: v.pipe(
      v.string(),
      v.description('Rate used to calculate tax for this transaction.'),
      v.metadata({ examples: ['0.2'], readOnly: true }),
    ),
    totals: v.pipe(
      TotalsSchema,
      v.description('Calculated totals for the tax applied to this transaction.'),
    ),
  }),
  v.metadata({ ref: 'TransactionDetailsTaxRatesUsedItem' }),
)

export type TransactionDetailsTaxRatesUsedItem = v.InferOutput<
  typeof TransactionDetailsTaxRatesUsedItemSchema
>

export const TransactionTotalsSchema = v.pipe(
  v.pipe(
    v.object({
      subtotal: v.pipe(
        v.string(),
        v.description(
          'Subtotal before discount, tax, and deductions. If an item, unit price multiplied by quantity.',
        ),
        v.metadata({ examples: ['15000'], readOnly: true }),
      ),
      discount: v.pipe(
        v.string(),
        v.description(
          'Total discount as a result of any discounts applied.\n\nExcept for percentage discounts, Paddle applies tax to discounts based on the line item `price.tax_mode`. If `price.tax_mode` for a line item is `internal`, Paddle removes tax from the discount applied.',
        ),
        v.metadata({ examples: ['0'], readOnly: true }),
      ),
      tax: v.pipe(
        v.string(),
        v.description('Total tax on the subtotal.'),
        v.metadata({ examples: ['1500'], readOnly: true }),
      ),
      total: v.pipe(
        v.string(),
        v.description('Total after discount and tax.'),
        v.metadata({ examples: ['16500'], readOnly: true }),
      ),
      credit: v.pipe(
        v.string(),
        v.description(
          "Total credit applied to this transaction. This includes credits applied using a customer's credit balance and adjustments to a `billed` transaction.",
        ),
        v.metadata({ examples: ['0'] }),
      ),
      credit_to_balance: v.pipe(
        v.string(),
        v.description(
          'Additional credit generated from negative `details.line_items`. This credit is added to the customer balance.',
        ),
        v.metadata({ examples: ['0'] }),
      ),
      balance: v.pipe(
        v.string(),
        v.description('Total due on a transaction after credits and any payments.'),
        v.metadata({ examples: ['16500'] }),
      ),
      grand_total: v.pipe(
        v.string(),
        v.description('Total due on a transaction after credits but before any payments.'),
        v.metadata({ examples: ['16500'] }),
      ),
      grand_total_tax: v.pipe(
        v.string(),
        v.description(
          'Net tax amount included in `grand_total`. Equals the full `tax` amount unless credits are applied, in which case this value is proportionally reduced.',
        ),
        v.metadata({ examples: ['83'], readOnly: true }),
      ),
      fee: v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'Total fee taken by Paddle for this transaction. `null` until the transaction is `completed` and the fee is processed.',
        ),
        v.metadata({ examples: ['825'] }),
      ),
      earnings: v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'Total earnings for this transaction. This is the total minus the Paddle fee. `null` until the transaction is `completed` and the fee is processed.',
        ),
        v.metadata({ examples: ['15675'] }),
      ),
      currency_code: v.pipe(
        CurrencyCodeSchema,
        v.description(
          'Three-letter ISO 4217 currency code of the currency used for this transaction.',
        ),
      ),
    }),
    v.description(
      'Breakdown of the total for a transaction. These numbers can be negative when dealing with subscription updates that result in credit.',
    ),
  ),
  v.metadata({ ref: 'TransactionTotals' }),
)

export type TransactionTotals = v.InferOutput<typeof TransactionTotalsSchema>

export const TransactionTotalsAdjustedSchema = v.pipe(
  v.pipe(
    v.object({
      subtotal: v.pipe(
        v.string(),
        v.description(
          'Subtotal before discount, tax, and deductions. If an item, unit price multiplied by quantity.',
        ),
        v.metadata({ examples: ['15000'] }),
      ),
      tax: v.pipe(
        v.string(),
        v.description('Total tax on the subtotal.'),
        v.metadata({ examples: ['1500'] }),
      ),
      total: v.pipe(
        v.string(),
        v.description('Total after tax.'),
        v.metadata({ examples: ['16500'] }),
      ),
      grand_total: v.pipe(
        v.string(),
        v.description('Total due after credits but before any payments.'),
        v.metadata({ examples: ['16500'] }),
      ),
      grand_total_tax: v.pipe(
        v.string(),
        v.description(
          'Net tax amount included in `grand_total`. Equals the full `tax` amount unless credits are applied, in which case this value is proportionally reduced.',
        ),
        v.metadata({ examples: ['83'], readOnly: true }),
      ),
      fee: v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'Total fee taken by Paddle for this transaction. `null` until the transaction is `completed` and the fee is processed.',
        ),
        v.metadata({ examples: ['825'] }),
      ),
      retained_fee: v.pipe(
        v.string(),
        v.description('Total Paddle fees retained for this adjustment.'),
        v.metadata({ examples: ['300'], readOnly: true }),
      ),
      earnings: v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'Total earnings for this transaction. This is the total minus the fee.\n`null` until the transaction is `completed` and the fee is processed.',
        ),
        v.metadata({ examples: ['15675'] }),
      ),
      currency_code: v.pipe(
        CurrencyCodeSchema,
        v.description(
          'Three-letter ISO 4217 currency code of the currency used for this transaction.',
        ),
      ),
    }),
    v.description('Breakdown of the totals for a transaction after adjustments.'),
    v.metadata({ readOnly: true }),
  ),
  v.metadata({ ref: 'TransactionTotalsAdjusted' }),
)

export type TransactionTotalsAdjusted = v.InferOutput<typeof TransactionTotalsAdjustedSchema>

export const CurrencyExchangeRateSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      'Currency exchange rate, including margin if applicable. `1.0` if the transaction currency matches your payout currency.',
    ),
    v.metadata({ examples: ['1.0513135'] }),
  ),
  v.metadata({ ref: 'CurrencyExchangeRate' }),
)

export type CurrencyExchangeRate = v.InferOutput<typeof CurrencyExchangeRateSchema>

export const TransactionPayoutTotalsSchema = v.pipe(
  v.pipe(
    v.object({
      subtotal: v.pipe(
        v.string(),
        v.description('Total before tax and fees.'),
        v.metadata({ examples: ['15000'] }),
      ),
      discount: v.pipe(
        v.string(),
        v.description(
          'Total discount as a result of any discounts applied.\nExcept for percentage discounts, Paddle applies tax to discounts based on the line item `price.tax_mode`. If `price.tax_mode` for a line item is `internal`, Paddle removes tax from the discount applied.',
        ),
        v.metadata({ examples: ['0'] }),
      ),
      tax: v.pipe(
        v.string(),
        v.description('Total tax on the subtotal.'),
        v.metadata({ examples: ['1500'] }),
      ),
      total: v.pipe(
        v.string(),
        v.description('Total after tax.'),
        v.metadata({ examples: ['16500'] }),
      ),
      credit: v.pipe(
        v.string(),
        v.description(
          "Total credit applied to this transaction. This includes credits applied using a customer's credit balance and adjustments to a `billed` transaction.",
        ),
        v.metadata({ examples: ['0'] }),
      ),
      credit_to_balance: v.pipe(
        v.string(),
        v.description(
          'Additional credit generated from negative `details.line_items`. This credit is added to the customer balance.',
        ),
        v.metadata({ examples: ['0'] }),
      ),
      balance: v.pipe(
        v.string(),
        v.description('Total due on a transaction after credits and any payments.'),
        v.metadata({ examples: ['16500'] }),
      ),
      grand_total: v.pipe(
        v.string(),
        v.description('Total due on a transaction after credits but before any payments.'),
        v.metadata({ examples: ['16500'] }),
      ),
      grand_total_tax: v.pipe(
        v.string(),
        v.description(
          'Net tax amount included in `grand_total`. Equals the full `tax` amount unless credits are applied, in which case this value is proportionally reduced.',
        ),
        v.metadata({ examples: ['83'], readOnly: true }),
      ),
      fee: v.pipe(
        v.string(),
        v.description('Total fee taken by Paddle for this payout.'),
        v.metadata({ examples: ['825'] }),
      ),
      earnings: v.pipe(
        v.string(),
        v.description('Total earnings for this payout. This is the subtotal minus the Paddle fee.'),
        v.metadata({ examples: ['15675'] }),
      ),
      currency_code: v.pipe(
        CurrencyCodePayoutSchema,
        v.description(
          'Three-letter ISO 4217 currency code used for the payout for this transaction. If your primary currency has changed, this reflects the primary currency at the time the transaction was billed.',
        ),
      ),
      exchange_rate: v.optional(CurrencyExchangeRateSchema, '1'),
      fee_rate: v.pipe(
        v.string(),
        v.description('Paddle fee rate that was applied to this transaction.'),
        v.metadata({ examples: ['0.05'] }),
      ),
    }),
    v.description(
      'Breakdown of the payout total for a transaction. `null` until the transaction is `completed`. Returned in your payout currency.',
    ),
    v.metadata({ readOnly: true }),
  ),
  v.metadata({ ref: 'TransactionPayoutTotals' }),
)

export type TransactionPayoutTotals = v.InferOutput<typeof TransactionPayoutTotalsSchema>

export const TransactionPayoutTotalsAdjustedChargebackFeeOriginalSchema = v.pipe(
  v.pipe(
    v.object({
      amount: v.pipe(
        v.string(),
        v.description('Fee amount for this chargeback in the original currency.'),
        v.metadata({ examples: ['1500'] }),
      ),
      currency_code: v.pipe(
        CurrencyCodeChargebackSchema,
        v.description('Three-letter ISO 4217 currency code for the original chargeback fee.'),
        v.metadata({ examples: ['USD'] }),
      ),
    }),
    v.description(
      'Chargeback fee before conversion to the payout currency. `null` when the chargeback fee is the same as the payout currency.',
    ),
  ),
  v.metadata({ ref: 'TransactionPayoutTotalsAdjustedChargebackFeeOriginal' }),
)

export type TransactionPayoutTotalsAdjustedChargebackFeeOriginal = v.InferOutput<
  typeof TransactionPayoutTotalsAdjustedChargebackFeeOriginalSchema
>

export const TransactionPayoutTotalsAdjustedChargebackFeeSchema = v.pipe(
  v.pipe(
    v.object({
      amount: v.pipe(
        v.string(),
        v.description('Chargeback fee converted into the payout currency.'),
        v.metadata({ examples: ['1680'] }),
      ),
      original: v.pipe(
        v.union([TransactionPayoutTotalsAdjustedChargebackFeeOriginalSchema, v.null()]),
        v.description(
          'Chargeback fee before conversion to the payout currency. `null` when the chargeback fee is the same as the payout currency.',
        ),
      ),
    }),
    v.description('Details of any chargeback fees incurred for this transaction.'),
  ),
  v.metadata({ ref: 'TransactionPayoutTotalsAdjustedChargebackFee' }),
)

export type TransactionPayoutTotalsAdjustedChargebackFee = v.InferOutput<
  typeof TransactionPayoutTotalsAdjustedChargebackFeeSchema
>

export const TransactionPayoutTotalsAdjustedSchema = v.pipe(
  v.pipe(
    v.object({
      subtotal: v.pipe(
        v.string(),
        v.description('Total before tax and fees.'),
        v.metadata({ examples: ['15000'] }),
      ),
      tax: v.pipe(
        v.string(),
        v.description('Total tax on the subtotal.'),
        v.metadata({ examples: ['1500'] }),
      ),
      total: v.pipe(
        v.string(),
        v.description('Total after tax.'),
        v.metadata({ examples: ['16500'] }),
      ),
      fee: v.pipe(
        v.string(),
        v.description('Total fee taken by Paddle for this payout.'),
        v.metadata({ examples: ['825'] }),
      ),
      retained_fee: v.pipe(
        v.string(),
        v.description('Paddle fees retained for this adjustment.'),
        v.metadata({ examples: ['300'], readOnly: true }),
      ),
      chargeback_fee: v.pipe(
        TransactionPayoutTotalsAdjustedChargebackFeeSchema,
        v.description('Details of any chargeback fees incurred for this transaction.'),
      ),
      earnings: v.pipe(
        v.string(),
        v.description('Total earnings for this payout. This is the subtotal minus the fee.'),
        v.metadata({ examples: ['15675'] }),
      ),
      currency_code: v.pipe(
        CurrencyCodePayoutSchema,
        v.description(
          'Three-letter ISO 4217 currency code used for the payout for this transaction. If your primary currency has changed, this reflects the primary currency at the time the transaction was billed.',
        ),
      ),
      exchange_rate: CurrencyExchangeRateSchema,
    }),
    v.description(
      'Breakdown of the payout total for a transaction after adjustments. `null` until the transaction is `completed`.',
    ),
    v.metadata({ readOnly: true }),
  ),
  v.metadata({ ref: 'TransactionPayoutTotalsAdjusted' }),
)

export type TransactionPayoutTotalsAdjusted = v.InferOutput<
  typeof TransactionPayoutTotalsAdjustedSchema
>

export const ProductNameSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
    v.description('Name of this product.'),
  ),
  v.metadata({ ref: 'ProductName' }),
)

export type ProductName = v.InferOutput<typeof ProductNameSchema>

export const EmptyStringSchema = v.pipe(
  v.pipe(v.string(), v.codePoints(0)),
  v.metadata({ ref: 'EmptyString' }),
)

export type EmptyString = v.InferOutput<typeof EmptyStringSchema>

export const ProductSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(ProductIdSchema, v.metadata({ readOnly: true })),
      name: ProductNameSchema,
      description: v.pipe(
        v.union([v.string(), v.null()]),
        v.description('Short description for this product.'),
      ),
      type: v.optional(CatalogTypeSchema, 'standard'),
      tax_category: TaxCategorySchema,
      image_url: v.pipe(
        v.union([ImageUrlSchema, v.null(), EmptyStringSchema]),
        v.description(
          'Image for this product. Included in the checkout and on some customer documents.',
        ),
      ),
      custom_data: v.pipe(
        v.union([CustomDataSchema, v.null()]),
        v.description('Your own structured key-value data.'),
      ),
      status: v.optional(StatusSchema, 'active'),
      import_meta: v.pipe(
        v.union([ImportMetaSchema, v.null()]),
        v.description('Import information for this entity. `null` if this entity is not imported.'),
      ),
      created_at: v.pipe(CreatedAtSchema, v.metadata({ readOnly: true })),
      updated_at: v.pipe(UpdatedAtSchema, v.metadata({ readOnly: true })),
    }),
    v.description('Represents a product entity.'),
  ),
  v.metadata({ ref: 'Product' }),
)

export type Product = v.InferOutput<typeof ProductSchema>

export const PaymentAttemptStatusSchema = v.pipe(
  v.pipe(
    v.picklist([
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
    ]),
    v.description('Status of this payment attempt.'),
    v.metadata({ readOnly: true }),
  ),
  v.metadata({ ref: 'PaymentAttemptStatus' }),
)

export type PaymentAttemptStatus = v.InferOutput<typeof PaymentAttemptStatusSchema>

export const ErrorCodeSchema = v.pipe(
  v.pipe(
    v.picklist([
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
    ]),
    v.description(
      'Reason why a payment attempt failed. Returns `null` if payment captured successfully.',
    ),
  ),
  v.metadata({ ref: 'ErrorCode' }),
)

export type ErrorCode = v.InferOutput<typeof ErrorCodeSchema>

export const TransactionPaymentMethodTypeSchema = v.pipe(
  v.pipe(
    v.picklist([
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
    ]),
    v.description('Type of payment method used for this payment attempt.'),
  ),
  v.metadata({ ref: 'TransactionPaymentMethodType' }),
)

export type TransactionPaymentMethodType = v.InferOutput<typeof TransactionPaymentMethodTypeSchema>

export const KoreaLocalUnderlyingPaymentMethodTypeSchema = v.pipe(
  v.pipe(
    v.picklist([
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
    ]),
    v.description(
      'Type of Korean payment method used to pay. Deprecated - use top-level type objects instead.',
    ),
    v.metadata({ deprecated: true, readOnly: true }),
  ),
  v.metadata({ ref: 'KoreaLocalUnderlyingPaymentMethodType' }),
)

export type KoreaLocalUnderlyingPaymentMethodType = v.InferOutput<
  typeof KoreaLocalUnderlyingPaymentMethodTypeSchema
>

export const KoreaLocalUnderlyingDetailsSchema = v.pipe(
  v.pipe(
    v.object({
      type: v.pipe(
        KoreaLocalUnderlyingPaymentMethodTypeSchema,
        v.metadata({ deprecated: true, readOnly: true }),
      ),
    }),
    v.description(
      'Information about the Korean payment method used to pay. `null` unless the type is `korea_local`. Deprecated - use top-level type objects instead.',
    ),
    v.metadata({ deprecated: true }),
  ),
  v.metadata({ ref: 'KoreaLocalUnderlyingDetails' }),
)

export type KoreaLocalUnderlyingDetails = v.InferOutput<typeof KoreaLocalUnderlyingDetailsSchema>

export const UnderlyingDetailsSchema = v.pipe(
  v.pipe(
    v.object({
      korea_local: v.pipe(
        v.union([KoreaLocalUnderlyingDetailsSchema, v.null()]),
        v.metadata({ readOnly: true }),
      ),
    }),
    v.description(
      'Information about the underlying payment method used to pay. Populated for payment methods that offer multiple payment options, like `korea_local`. Deprecated - use top-level type objects instead.',
    ),
    v.metadata({ deprecated: true }),
  ),
  v.metadata({ ref: 'UnderlyingDetails' }),
)

export type UnderlyingDetails = v.InferOutput<typeof UnderlyingDetailsSchema>

export const SouthKoreaLocalCardTypeSchema = v.pipe(
  v.pipe(
    v.picklist([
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
    ]),
    v.description('Type of Korean credit or debit card used to pay.'),
  ),
  v.metadata({ ref: 'SouthKoreaLocalCardType' }),
)

export type SouthKoreaLocalCardType = v.InferOutput<typeof SouthKoreaLocalCardTypeSchema>

export const CardLast4Schema = v.pipe(
  v.pipe(
    v.string(),
    v.description('Last four digits of the card used to pay.'),
    v.metadata({ examples: ['4242'] }),
  ),
  v.metadata({ ref: 'CardLast4' }),
)

export type CardLast4 = v.InferOutput<typeof CardLast4Schema>

export const SouthKoreaLocalCardSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ type: SouthKoreaLocalCardTypeSchema, last4: CardLast4Schema })),
    v.description('Information about the Korean credit or debit card used to pay.'),
  ),
  v.metadata({ ref: 'SouthKoreaLocalCard' }),
)

export type SouthKoreaLocalCard = v.InferOutput<typeof SouthKoreaLocalCardSchema>

export const CardTypeSchema = v.pipe(
  v.pipe(
    v.picklist([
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
    ]),
    v.description('Type of credit or debit card used to pay.'),
  ),
  v.metadata({ ref: 'CardType' }),
)

export type CardType = v.InferOutput<typeof CardTypeSchema>

export const CardExpiryMonthSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Month of the expiry date of the card used to pay.'),
    v.metadata({ examples: [12] }),
  ),
  v.metadata({ ref: 'CardExpiryMonth' }),
)

export type CardExpiryMonth = v.InferOutput<typeof CardExpiryMonthSchema>

export const CardExpiryYearSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Year of the expiry date of the card used to pay.'),
    v.metadata({ examples: [2028] }),
  ),
  v.metadata({ ref: 'CardExpiryYear' }),
)

export type CardExpiryYear = v.InferOutput<typeof CardExpiryYearSchema>

export const CardCardholderNameSchema = v.pipe(
  v.pipe(v.string(), v.description('The name on the card used to pay.')),
  v.metadata({ ref: 'CardCardholderName' }),
)

export type CardCardholderName = v.InferOutput<typeof CardCardholderNameSchema>

export const CardSchema = v.pipe(
  v.pipe(
    v.object({
      type: CardTypeSchema,
      last4: CardLast4Schema,
      expiry_month: CardExpiryMonthSchema,
      expiry_year: CardExpiryYearSchema,
      cardholder_name: CardCardholderNameSchema,
    }),
    v.description('Card metadata'),
  ),
  v.metadata({ ref: 'Card' }),
)

export type Card = v.InferOutput<typeof CardSchema>

export const TransactionPaypalSchema = v.pipe(
  v.pipe(
    v.object({
      email: v.pipe(
        v.string(),
        v.description('Email address associated with the PayPal account.'),
        v.metadata({ examples: ['john.doe@example.com'] }),
      ),
      reference: v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'PayPal billing agreement identifier. Only populated for subscription payments where a billing agreement was created between the customer and PayPal. `null` for one-off PayPal payments.',
        ),
      ),
    }),
    v.description('PayPal payment attempt metadata'),
  ),
  v.metadata({ ref: 'TransactionPaypal' }),
)

export type TransactionPaypal = v.InferOutput<typeof TransactionPaypalSchema>

export const MethodDetailsSchema = v.pipe(
  v.pipe(
    v.object({
      type: TransactionPaymentMethodTypeSchema,
      underlying_details: v.pipe(
        v.union([UnderlyingDetailsSchema, v.null()]),
        v.metadata({ deprecated: true, readOnly: true }),
      ),
      south_korea_local_card: v.pipe(
        v.union([SouthKoreaLocalCardSchema, v.null()]),
        v.description(
          'Information about the Korean credit or debit card used to pay. `null` unless `type` is `south_korea_local_card`.',
        ),
      ),
      card: v.pipe(
        v.union([CardSchema, v.null()]),
        v.description(
          'Information about the credit or debit card used to pay. `null` unless `type` is `card`.',
        ),
      ),
      paypal: v.pipe(
        v.union([TransactionPaypalSchema, v.null()]),
        v.description(
          'Information about the PayPal account used to pay. `null` unless `type` is `paypal`.',
        ),
      ),
    }),
    v.description('Information about the payment method used for a payment attempt.'),
  ),
  v.metadata({ ref: 'MethodDetails' }),
)

export type MethodDetails = v.InferOutput<typeof MethodDetailsSchema>

export const TransactionPaymentAttemptSchema = v.pipe(
  v.pipe(
    v.object({
      payment_attempt_id: v.pipe(
        v.string(),
        v.description('UUID for this payment attempt.'),
        v.metadata({ examples: ['497f776b-851d-4ebf-89ab-8ba0f75d2d6a'] }),
      ),
      stored_payment_method_id: v.pipe(
        v.string(),
        v.description(
          'UUID for the stored payment method used for this payment attempt. Deprecated - use `payment_method_id` instead.',
        ),
        v.metadata({ examples: ['7636e781-3969-49f4-9c77-8226232e28a6'], deprecated: true }),
      ),
      payment_method_id: v.pipe(
        v.union([PaymentMethodIdSchema, v.null()]),
        v.description(
          'Paddle ID of the payment method used for this payment attempt, prefixed with `paymtd_`.',
        ),
      ),
      amount: v.pipe(
        v.string(),
        v.description(
          'Amount for collection in the lowest denomination of a currency (e.g. cents for USD).',
        ),
        v.metadata({ examples: ['1050'] }),
      ),
      status: PaymentAttemptStatusSchema,
      error_code: v.pipe(
        v.union([ErrorCodeSchema, v.null()]),
        v.description(
          'Reason why a payment attempt failed. Returns `null` if payment captured successfully.',
        ),
      ),
      method_details: MethodDetailsSchema,
      created_at: CreatedAtSchema,
      captured_at: v.pipe(
        v.union([TimestampSchema, v.null()]),
        v.description(
          'RFC 3339 datetime string of when this payment was captured. `null` if `status` is not `captured`.',
        ),
      ),
    }),
    v.metadata({ readOnly: true }),
  ),
  v.metadata({ ref: 'TransactionPaymentAttempt' }),
)

export type TransactionPaymentAttempt = v.InferOutput<typeof TransactionPaymentAttemptSchema>

export const TransactionCheckoutSchema = v.pipe(
  v.pipe(
    v.object({
      url: v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'Paddle Checkout URL for this transaction, composed of the URL passed in the request or your default payment URL + `?_ptxn=` and the Paddle ID for this transaction.',
        ),
      ),
    }),
    v.description(
      'Paddle Checkout details for this transaction. Returned for automatically-collected transactions and where `billing_details.enable_checkout` is `true` for manually-collected transactions; `null` otherwise.',
    ),
  ),
  v.metadata({ ref: 'TransactionCheckout' }),
)

export type TransactionCheckout = v.InferOutput<typeof TransactionCheckoutSchema>

export const CustomerPaymentMethodTypeSchema = v.pipe(
  v.pipe(
    v.picklist([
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
    ]),
    v.description('Type of payment method saved.'),
  ),
  v.metadata({ ref: 'CustomerPaymentMethodType' }),
)

export type CustomerPaymentMethodType = v.InferOutput<typeof CustomerPaymentMethodTypeSchema>

export const CustomerPaymentMethodOriginSchema = v.pipe(
  v.pipe(
    v.picklist(['saved_during_purchase', 'subscription', 'subscription_saved_during_purchase']),
    v.description('Describes how this payment method was saved.'),
  ),
  v.metadata({ ref: 'CustomerPaymentMethodOrigin' }),
)

export type CustomerPaymentMethodOrigin = v.InferOutput<typeof CustomerPaymentMethodOriginSchema>

export const SavedAtSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'RFC 3339 datetime string of when this entity was saved. Set automatically by Paddle.',
    ),
    v.metadata({ examples: ['2024-10-12T07:20:50.52Z'], readOnly: true }),
  ),
  v.metadata({ ref: 'SavedAt' }),
)

export type SavedAt = v.InferOutput<typeof SavedAtSchema>

export const PaddleIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^[a-z]{3,10}_[a-z\d]{26}$/)),
    v.description('Unique Paddle ID for this entity.'),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'PaddleId' }),
)

export type PaddleId = v.InferOutput<typeof PaddleIdSchema>

export const ReportStatusSchema = v.pipe(
  v.pipe(
    v.picklist(['pending', 'ready', 'failed', 'expired']),
    v.description(
      "Status of this report. Set automatically by Paddle.\n\nReports are created as `pending` initially, then move to `ready` when they're available to download.",
    ),
    v.metadata({ readOnly: true }),
  ),
  v.metadata({ ref: 'ReportStatus' }),
)

export type ReportStatus = v.InferOutput<typeof ReportStatusSchema>

export const VerificationTypeSchema = v.pipe(
  v.pipe(v.picklist(['onboarding', 'domain']), v.description('Type of verification.')),
  v.metadata({ ref: 'VerificationType' }),
)

export type VerificationType = v.InferOutput<typeof VerificationTypeSchema>

export const SubscriptionDiscountTypeSchema = v.pipe(
  v.pipe(
    v.picklist(['recurring', 'one-off']),
    v.description('Whether this discount applies for multiple billing periods.'),
  ),
  v.metadata({ ref: 'SubscriptionDiscountType' }),
)

export type SubscriptionDiscountType = v.InferOutput<typeof SubscriptionDiscountTypeSchema>

export const SubscriptionDiscountSchema = v.pipe(
  v.pipe(
    v.object({
      id: DiscountIdSchema,
      starts_at: v.pipe(
        v.union([TimestampSchema, v.null()]),
        v.description(
          'RFC 3339 datetime string of when this discount was first applied. `null` for canceled subscriptions where a discount was redeemed but never applied to a transaction.',
        ),
      ),
      ends_at: v.pipe(
        v.union([TimestampSchema, v.null()]),
        v.description(
          'RFC 3339 datetime string of when this discount no longer applies. Where a discount has `maximum_recurring_intervals`, this is the date of the last billing period where this discount applies. `null` where a discount recurs forever.',
        ),
      ),
      type: SubscriptionDiscountTypeSchema,
    }),
    v.description('Details of the discount applied to this subscription.'),
  ),
  v.metadata({ ref: 'SubscriptionDiscount' }),
)

export type SubscriptionDiscount = v.InferOutput<typeof SubscriptionDiscountSchema>

export const SubscriptionScheduledChangeActionSchema = v.pipe(
  v.pipe(
    v.picklist(['cancel', 'pause', 'resume']),
    v.description("Kind of change that's scheduled to be applied to this subscription."),
    v.metadata({ readOnly: true }),
  ),
  v.metadata({ ref: 'SubscriptionScheduledChangeAction' }),
)

export type SubscriptionScheduledChangeAction = v.InferOutput<
  typeof SubscriptionScheduledChangeActionSchema
>

export const PriceSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(PriceIdSchema, v.metadata({ readOnly: true })),
      product_id: v.pipe(
        ProductIdSchema,
        v.description('Paddle ID for the product that this price is for, prefixed with `pro_`.'),
      ),
      description: v.pipe(
        v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(500)),
        v.description(
          'Internal description for this price, not shown to customers. Typically notes for your team.',
        ),
      ),
      type: v.optional(CatalogTypeSchema, 'standard'),
      name: v.union([PriceNameSchema, v.null()]),
      billing_cycle: v.pipe(
        v.union([DurationSchema, v.null()]),
        v.description(
          'How often this price should be charged. `null` if price is non-recurring (one-time).',
        ),
      ),
      trial_period: v.pipe(
        v.union([PriceTrialDurationSchema, v.null()]),
        v.description(
          'Trial period for the product related to this price. The billing cycle begins once the trial period is over. `null` for no trial period. Requires `billing_cycle`.',
        ),
      ),
      tax_mode: v.optional(TaxModeSchema, 'account_setting'),
      unit_price: v.pipe(
        MoneySchema,
        v.description(
          'Base price. This price applies to all customers, except for customers located in countries where you have `unit_price_overrides`.',
        ),
      ),
      unit_price_overrides: v.pipe(
        v.pipe(v.array(UnitPriceOverrideSchema), v.maxLength(250)),
        v.description(
          'List of unit price overrides. Use to override the base price with a custom price and currency for a country or group of countries.',
        ),
      ),
      quantity: v.pipe(
        PriceQuantitySchema,
        v.description(
          'Limits on how many times the related product can be purchased at this price. Useful for discount campaigns.',
        ),
      ),
      status: v.optional(StatusSchema, 'active'),
      custom_data: v.pipe(
        v.union([CustomDataSchema, v.null()]),
        v.description('Your own structured key-value data.'),
      ),
      import_meta: v.pipe(
        v.union([ImportMetaSchema, v.null()]),
        v.description('Import information for this entity. `null` if this entity is not imported.'),
      ),
      created_at: v.pipe(CreatedAtSchema, v.metadata({ readOnly: true })),
      updated_at: v.pipe(UpdatedAtSchema, v.metadata({ readOnly: true })),
    }),
    v.description('Represents a price entity.'),
  ),
  v.metadata({ ref: 'Price' }),
)

export type Price = v.InferOutput<typeof PriceSchema>

export const SubscriptionScheduledChangeSchema = v.pipe(
  v.pipe(
    v.object({
      action: v.pipe(
        SubscriptionScheduledChangeActionSchema,
        v.description("Kind of change that's scheduled to be applied to this subscription."),
        v.metadata({ readOnly: true }),
      ),
      effective_at: v.pipe(
        TimestampSchema,
        v.description('RFC 3339 datetime string of when this scheduled change takes effect.'),
        v.metadata({ readOnly: true }),
      ),
      resume_at: v.pipe(
        v.union([TimestampSchema, v.null()]),
        v.description(
          'RFC 3339 datetime string of when a paused subscription should resume. Only used for `pause` scheduled changes.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
    v.description(
      "Change that's scheduled to be applied to a subscription. Use the pause subscription, cancel subscription, and resume subscription operations to create scheduled changes. `null` if no scheduled changes.",
    ),
  ),
  v.metadata({ ref: 'SubscriptionScheduledChange' }),
)

export type SubscriptionScheduledChange = v.InferOutput<typeof SubscriptionScheduledChangeSchema>

export const SubscriptionManagementUrlsSchema = v.pipe(
  v.pipe(
    v.object({
      update_payment_method: v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'Link to the page for this subscription in the customer portal with the payment method update form pre-opened. Use as part of workflows to let customers update their payment details. `null` for manually-collected subscriptions.',
        ),
        v.metadata({
          examples: [
            'https://buyer-portal.paddle.com/subscriptions/sub_01gtewvbsyeqyhtp2vtc2mctq8/update-payment-method?token=',
          ],
        }),
      ),
      cancel: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description(
          'Link to the page for this subscription in the customer portal with the subscription cancellation form pre-opened. Use as part of cancel subscription workflows.',
        ),
        v.metadata({
          examples: [
            'https://buyer-portal.paddle.com/subscriptions/sub_01gtewvbsyeqyhtp2vtc2mctq8/cancel?token=',
          ],
        }),
      ),
      view_subscription: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description(
          'Link to the page for this subscription in the customer portal, with no form pre-opened. Use to let customers manage the subscription themselves rather than sending them into one specific action.',
        ),
        v.metadata({
          examples: [
            'https://buyer-portal.paddle.com/subscriptions/sub_01gtewvbsyeqyhtp2vtc2mctq8/view-subscription?token=',
          ],
        }),
      ),
    }),
    v.description(
      "Customer portal deep links for this subscription.\n\nAuthenticated links are only returned when your API key has Customer portal session (Write) permission. For security, the `token` appended to authenticated links is temporary. You shouldn't store them.",
    ),
    v.metadata({ readOnly: true }),
  ),
  v.metadata({ ref: 'SubscriptionManagementUrls' }),
)

export type SubscriptionManagementUrls = v.InferOutput<typeof SubscriptionManagementUrlsSchema>

export const ItemSubscriptionStatusSchema = v.pipe(
  v.pipe(
    v.picklist(['active', 'inactive', 'trialing']),
    v.description('Status of this subscription item. Set automatically by Paddle.'),
    v.metadata({ readOnly: true }),
  ),
  v.metadata({ ref: 'ItemSubscriptionStatus' }),
)

export type ItemSubscriptionStatus = v.InferOutput<typeof ItemSubscriptionStatusSchema>

export const ItemSubscriptionSchema = v.pipe(
  v.pipe(
    v.object({
      status: v.pipe(
        ItemSubscriptionStatusSchema,
        v.description('Status of this subscription item. Set automatically by Paddle.'),
        v.metadata({ readOnly: true }),
      ),
      quantity: v.pipe(
        v.pipe(v.number(), v.minValue(1)),
        v.description('Quantity of this item on the subscription.'),
      ),
      recurring: v.pipe(
        v.boolean(),
        v.description('Whether this is a recurring item. `false` if one-time.'),
        v.metadata({ readOnly: true }),
      ),
      created_at: v.pipe(
        CreatedAtSchema,
        v.description('RFC 3339 datetime string of when this item was added to this subscription.'),
        v.metadata({ readOnly: true }),
      ),
      updated_at: v.pipe(
        UpdatedAtSchema,
        v.description(
          'RFC 3339 datetime string of when this item was last updated on this subscription.',
        ),
        v.metadata({ readOnly: true }),
      ),
      previously_billed_at: v.pipe(
        v.union([TimestampSchema, v.null()]),
        v.description('RFC 3339 datetime string of when this item was last billed.'),
        v.metadata({ readOnly: true }),
      ),
      next_billed_at: v.pipe(
        v.union([TimestampSchema, v.null()]),
        v.description('RFC 3339 datetime string of when this item is next scheduled to be billed.'),
        v.metadata({ readOnly: true }),
      ),
      trial_dates: v.pipe(
        v.union([TimePeriodSchema, v.null()]),
        v.description('Trial dates for this item.'),
        v.metadata({ readOnly: true }),
      ),
      price: v.pipe(
        PriceSchema,
        v.description(
          'Related price entity for this item. This reflects the price entity at the time it was added to the subscription.',
        ),
        v.metadata({ readOnly: true }),
      ),
      product: v.pipe(
        ProductSchema,
        v.description(
          'Related product entity for this item. This reflects the product entity at the time it was added to the subscription.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
    v.description('Represents a subscription item.'),
  ),
  v.metadata({ ref: 'ItemSubscription' }),
)

export type ItemSubscription = v.InferOutput<typeof ItemSubscriptionSchema>

export const TransactionPreviewDetailsTaxRatesUsedItemSchema = v.pipe(
  v.object({
    tax_rate: v.pipe(
      v.string(),
      v.description('Rate used to calculate tax for this transaction preview.'),
      v.metadata({ examples: ['0.2'], readOnly: true }),
    ),
    totals: v.pipe(
      TotalsSchema,
      v.description('Calculated totals for the tax applied to this transaction preview.'),
    ),
  }),
  v.metadata({ ref: 'TransactionPreviewDetailsTaxRatesUsedItem' }),
)

export type TransactionPreviewDetailsTaxRatesUsedItem = v.InferOutput<
  typeof TransactionPreviewDetailsTaxRatesUsedItemSchema
>

export const ProductPreviewSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(
        v.union([ProductIdSchema, v.null()]),
        v.description(
          'Unique Paddle ID for this product, prefixed with `pro_`.\nThe value is null for custom products being previewed.',
        ),
        v.metadata({ readOnly: true }),
      ),
      name: ProductNameSchema,
      description: v.pipe(
        v.union([v.string(), v.null()]),
        v.description('Short description for this product.'),
      ),
      type: v.optional(CatalogTypeSchema, 'standard'),
      tax_category: TaxCategorySchema,
      image_url: v.pipe(
        v.union([ImageUrlSchema, v.null(), EmptyStringSchema]),
        v.description(
          'Image for this product. Included in the checkout and on some customer documents.',
        ),
      ),
      custom_data: v.pipe(
        v.union([CustomDataSchema, v.null()]),
        v.description('Your own structured key-value data.'),
      ),
      status: v.optional(StatusSchema, 'active'),
      import_meta: v.pipe(
        v.union([ImportMetaSchema, v.null()]),
        v.description('Import information for this entity. `null` if this entity is not imported.'),
      ),
      created_at: v.pipe(CreatedAtSchema, v.metadata({ readOnly: true })),
      updated_at: v.pipe(UpdatedAtSchema, v.metadata({ readOnly: true })),
    }),
    v.description('Represents a product (preview) entity.'),
  ),
  v.metadata({ ref: 'ProductPreview' }),
)

export type ProductPreview = v.InferOutput<typeof ProductPreviewSchema>

export const TransactionPreviewLineItemSchema = v.pipe(
  v.pipe(
    v.object({
      price_id: v.pipe(
        v.union([PriceIdSchema, v.null()]),
        v.description(
          'Paddle ID for the price related to this transaction line item, prefixed with `pri_`.\nThe value is null for custom prices being previewed.',
        ),
        v.metadata({ readOnly: true }),
      ),
      quantity: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Quantity of this transaction line item.'),
        v.metadata({ readOnly: true }),
      ),
      tax_rate: v.pipe(
        v.string(),
        v.description('Rate used to calculate tax for this transaction line item.'),
        v.metadata({ examples: ['0.2'], readOnly: true }),
      ),
      unit_totals: v.pipe(
        TotalsSchema,
        v.description(
          'Breakdown of the charge for one unit in the lowest denomination of a currency (e.g. cents for USD).',
        ),
        v.metadata({ readOnly: true }),
      ),
      totals: v.pipe(TotalsSchema, v.metadata({ readOnly: true })),
      product: v.pipe(
        ProductPreviewSchema,
        v.description('Related product entity for this transaction line item price.'),
        v.metadata({ readOnly: true }),
      ),
      proration: v.pipe(
        v.union([TransactionItemProrationSchema, v.null()]),
        v.description('How proration was calculated for this item.'),
      ),
    }),
    v.description(
      'Information about line items for this transaction preview. Different from transaction preview `items` as they include totals calculated by Paddle. Considered the source of truth for line item totals.',
    ),
  ),
  v.metadata({ ref: 'TransactionPreviewLineItem' }),
)

export type TransactionPreviewLineItem = v.InferOutput<typeof TransactionPreviewLineItemSchema>

export const TransactionPreviewDetailsSchema = v.pipe(
  v.pipe(
    v.object({
      tax_rates_used: v.pipe(
        v.array(TransactionPreviewDetailsTaxRatesUsedItemSchema),
        v.description('List of tax rates applied to this transaction preview.'),
        v.metadata({ readOnly: true }),
      ),
      totals: v.pipe(
        TransactionTotalsSchema,
        v.description(
          'Breakdown of the total for a transaction preview. `fee` and `earnings` always return `null` for transaction previews.',
        ),
      ),
      line_items: v.pipe(
        v.array(TransactionPreviewLineItemSchema),
        v.description(
          'Information about line items for this transaction preview. Different from transaction preview `items` as they include totals calculated by Paddle. Considered the source of truth for line item totals.',
        ),
      ),
    }),
    v.description(
      'Calculated totals for a transaction preview, including discounts, tax, and currency conversion. Considered the source of truth for totals on a transaction preview.',
    ),
    v.metadata({ readOnly: true }),
  ),
  v.metadata({ ref: 'TransactionPreviewDetails' }),
)

export type TransactionPreviewDetails = v.InferOutput<typeof TransactionPreviewDetailsSchema>

export const AdjustmentPreviewSchema = v.pipe(
  v.pipe(
    v.object({
      transaction_id: v.pipe(
        TransactionIdSchema,
        v.description(
          'Paddle ID for this transaction entity that this adjustment relates to, prefixed with `txn_`.',
        ),
      ),
      items: v.pipe(
        v.pipe(v.array(AdjustmentItemSchema), v.maxLength(100)),
        v.description('List of transaction items that this adjustment is for.'),
      ),
      totals: v.pipe(
        AdjustmentTotalsSchema,
        v.description('Calculated totals for this adjustment.'),
      ),
    }),
    v.description('Represents an adjustment entity when previewing adjustments.'),
  ),
  v.metadata({ ref: 'AdjustmentPreview' }),
)

export type AdjustmentPreview = v.InferOutput<typeof AdjustmentPreviewSchema>

export const SubscriptionNextTransactionSchema = v.pipe(
  v.pipe(
    v.object({
      billing_period: v.pipe(
        TimePeriodSchema,
        v.description('Billing period for the next transaction.'),
      ),
      details: TransactionPreviewDetailsSchema,
      adjustments: v.pipe(
        v.array(AdjustmentPreviewSchema),
        v.description('Preview of adjustments for the next transaction.'),
      ),
    }),
    v.description(
      "Preview of the next transaction for this subscription. May include prorated charges that aren't yet billed and one-time charges. `null` if the subscription is scheduled to cancel or pause.",
    ),
    v.metadata({ readOnly: true }),
  ),
  v.metadata({ ref: 'SubscriptionNextTransaction' }),
)

export type SubscriptionNextTransaction = v.InferOutput<typeof SubscriptionNextTransactionSchema>

export const ImportMetaSubscriptionSchema = v.pipe(
  v.pipe(
    v.object({
      external_id: v.optional(v.union([ExternalIdSchema, v.null()])),
      imported_from: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
        v.description('Name of the platform or provider where this entity was imported from.'),
        v.metadata({ examples: ['paddle_classic'] }),
      ),
    }),
    v.description(
      'Import information for the subscription entity. `null` if this entity is not imported.',
    ),
  ),
  v.metadata({ ref: 'ImportMetaSubscription' }),
)

export type ImportMetaSubscription = v.InferOutput<typeof ImportMetaSubscriptionSchema>

export const SubscriptionConsentRequirementIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^subconreq_[a-z\d]{26}$/)),
    v.description(
      'Unique Paddle ID for this subscription consent requirement entity, prefixed with `subconreq_`.',
    ),
    v.metadata({ examples: ['subconreq_01gm302t81w94gyjpjpqypkzkf'] }),
  ),
  v.metadata({ ref: 'SubscriptionConsentRequirementId' }),
)

export type SubscriptionConsentRequirementId = v.InferOutput<
  typeof SubscriptionConsentRequirementIdSchema
>

export const SubscriptionConsentRequirementTypeSchema = v.pipe(
  v.pipe(
    v.picklist(['trial_ending', 'introductory_discount_ending']),
    v.description('Type of consent required for successful renewal.'),
  ),
  v.metadata({ ref: 'SubscriptionConsentRequirementType' }),
)

export type SubscriptionConsentRequirementType = v.InferOutput<
  typeof SubscriptionConsentRequirementTypeSchema
>

export const SubscriptionConsentRequirementStatusSchema = v.pipe(
  v.pipe(
    v.picklist(['pending', 'granted', 'voided']),
    v.description('Status of this consent requirement.'),
  ),
  v.metadata({ ref: 'SubscriptionConsentRequirementStatus' }),
)

export type SubscriptionConsentRequirementStatus = v.InferOutput<
  typeof SubscriptionConsentRequirementStatusSchema
>

export const SubscriptionConsentRequirementSchema = v.pipe(
  v.pipe(
    v.object({
      id: SubscriptionConsentRequirementIdSchema,
      requirement: v.pipe(
        SubscriptionConsentRequirementTypeSchema,
        v.description('Type of consent required for successful renewal.'),
      ),
      status: v.pipe(
        SubscriptionConsentRequirementStatusSchema,
        v.description('Status of this consent requirement.'),
      ),
      created_at: v.pipe(CreatedAtSchema, v.metadata({ readOnly: true })),
      consent_period: v.pipe(
        v.union([TimePeriodSchema, v.null()]),
        v.description(
          'Period during which consent for this subscription can be granted. `null` if there is no `next_billed_at` or the consent requirement does not apply to the current billing period.',
        ),
      ),
      granted_at: v.pipe(
        v.union([TimestampSchema, v.null()]),
        v.description(
          'RFC 3339 datetime string of when the customer granted their consent. `null` if not yet granted.',
        ),
      ),
      voided_at: v.pipe(
        v.union([TimestampSchema, v.null()]),
        v.description(
          'RFC 3339 datetime string of when consent was voided or no longer required. `null` if not voided.',
        ),
      ),
    }),
    v.description(
      'Represents a specific condition under which explicit customer consent is, or was, mandated for a subscription renewal.',
    ),
  ),
  v.metadata({ ref: 'SubscriptionConsentRequirement' }),
)

export type SubscriptionConsentRequirement = v.InferOutput<
  typeof SubscriptionConsentRequirementSchema
>

export const CountryCodeIso3SupportedSchema = v.pipe(
  v.pipe(
    v.picklist([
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
    ]),
    v.description(
      "Three-letter code for a country that Paddle supports sales to. Typically an ISO 3166-1 alpha-3 code, though Paddle uses a small number of codes that ISO doesn't currently assign.",
    ),
  ),
  v.metadata({ ref: 'CountryCodeIso3Supported' }),
)

export type CountryCodeIso3Supported = v.InferOutput<typeof CountryCodeIso3SupportedSchema>

export const CountryCodeIso3NonSupportedSchema = v.pipe(
  v.pipe(
    v.picklist([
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
    ]),
    v.description(
      "Three-letter code for a country that Paddle doesn't support sales to. Typically an ISO 3166-1 alpha-3 code, though Paddle uses a small number of codes that ISO doesn't currently assign.",
    ),
  ),
  v.metadata({ ref: 'CountryCodeIso3NonSupported' }),
)

export type CountryCodeIso3NonSupported = v.InferOutput<typeof CountryCodeIso3NonSupportedSchema>

export const CountryCodeIso3Schema = v.pipe(
  v.pipe(
    v.union([CountryCodeIso3SupportedSchema, CountryCodeIso3NonSupportedSchema]),
    v.description(
      "Three-letter code for the country. Typically an ISO 3166-1 alpha-3 code, though Paddle uses a small number of codes that ISO doesn't currently assign.",
    ),
  ),
  v.metadata({ ref: 'CountryCodeIso3' }),
)

export type CountryCodeIso3 = v.InferOutput<typeof CountryCodeIso3Schema>

export const CheckoutDomainApprovalStatusQuerySchema = v.pipe(
  v.pipe(
    v.picklist(['pending_review', 'approved', 'rejected', 'in_review', 'action_required']),
    v.description('Status filter for listing checkout domains.'),
  ),
  v.metadata({ ref: 'CheckoutDomainApprovalStatusQuery' }),
)

export type CheckoutDomainApprovalStatusQuery = v.InferOutput<
  typeof CheckoutDomainApprovalStatusQuerySchema
>

export const CheckoutDomainIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^chedom_[a-z\d]{26}$/)),
    v.description('Unique Paddle ID for this checkout domain entity, prefixed with `chedom_`.'),
    v.metadata({ examples: ['chedom_01kkertpke0gv2t61p1pq8v23x'] }),
  ),
  v.metadata({ ref: 'CheckoutDomainId' }),
)

export type CheckoutDomainId = v.InferOutput<typeof CheckoutDomainIdSchema>

export const CheckoutDomainApprovalStatusSchema = v.pipe(
  v.pipe(
    v.picklist(['pending_review', 'approved', 'rejected', 'in_review', 'action_required']),
    v.description(
      'Approval status of this checkout domain. Checkout domains are created as `pending_review`. It can be `pending_review`, `approved`, `rejected`, `in_review`, or `action_required`.',
    ),
  ),
  v.metadata({ ref: 'CheckoutDomainApprovalStatus' }),
)

export type CheckoutDomainApprovalStatus = v.InferOutput<typeof CheckoutDomainApprovalStatusSchema>

export const CheckoutDomainPaymentMethodVerificationStatusSchema = v.pipe(
  v.pipe(
    v.picklist(['verified', 'unverified']),
    v.description('Payment method verification status for this checkout domain.'),
  ),
  v.metadata({ ref: 'CheckoutDomainPaymentMethodVerificationStatus' }),
)

export type CheckoutDomainPaymentMethodVerificationStatus = v.InferOutput<
  typeof CheckoutDomainPaymentMethodVerificationStatusSchema
>

export const CheckoutDomainApplePayVerificationSchema = v.pipe(
  v.pipe(
    v.object({ status: CheckoutDomainPaymentMethodVerificationStatusSchema }),
    v.description('Apple Pay verification status for this checkout domain.'),
  ),
  v.metadata({ ref: 'CheckoutDomainApplePayVerification' }),
)

export type CheckoutDomainApplePayVerification = v.InferOutput<
  typeof CheckoutDomainApplePayVerificationSchema
>

export const CheckoutDomainPaymentMethodVerificationSchema = v.pipe(
  v.pipe(
    v.object({ apple_pay: CheckoutDomainApplePayVerificationSchema }),
    v.description('Payment method verification status for this checkout domain.'),
  ),
  v.metadata({ ref: 'CheckoutDomainPaymentMethodVerification' }),
)

export type CheckoutDomainPaymentMethodVerification = v.InferOutput<
  typeof CheckoutDomainPaymentMethodVerificationSchema
>

export const CheckoutDomainSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(CheckoutDomainIdSchema, v.metadata({ readOnly: true })),
      domain: CheckoutDomainHostSchema,
      status: CheckoutDomainApprovalStatusSchema,
      payment_method_verification: v.pipe(
        CheckoutDomainPaymentMethodVerificationSchema,
        v.metadata({ readOnly: true }),
      ),
      created_at: v.pipe(CreatedAtSchema, v.metadata({ readOnly: true })),
      updated_at: v.pipe(UpdatedAtSchema, v.metadata({ readOnly: true })),
    }),
    v.description('Represents a checkout domain entity.'),
  ),
  v.metadata({ ref: 'CheckoutDomain' }),
)

export type CheckoutDomain = v.InferOutput<typeof CheckoutDomainSchema>

export const CheckoutDomainPaymentMethodSchema = v.pipe(
  v.pipe(
    v.literal('apple_pay'),
    v.description('Payment method to verify. Currently only apple_pay is supported.'),
  ),
  v.metadata({ ref: 'CheckoutDomainPaymentMethod' }),
)

export type CheckoutDomainPaymentMethod = v.InferOutput<typeof CheckoutDomainPaymentMethodSchema>

export const CheckoutDomainVerifyPaymentMethodSchema = v.pipe(
  v.pipe(
    v.strictObject({ payment_method: CheckoutDomainPaymentMethodSchema }),
    v.description('Represents a request to verify a payment method for a checkout domain.'),
  ),
  v.metadata({ ref: 'CheckoutDomainVerifyPaymentMethod' }),
)

export type CheckoutDomainVerifyPaymentMethod = v.InferOutput<
  typeof CheckoutDomainVerifyPaymentMethodSchema
>

export const AudienceOptInSchema = v.pipe(
  v.pipe(
    v.picklist(['never', 'choice']),
    v.description('Whether the marketing consent checkbox is shown at checkout.'),
  ),
  v.metadata({ ref: 'AudienceOptIn' }),
)

export type AudienceOptIn = v.InferOutput<typeof AudienceOptInSchema>

export const CheckoutFeaturesSchema = v.pipe(
  v.pipe(
    v.object({
      discounts_enabled: v.pipe(
        v.boolean(),
        v.description('Whether customers can enter discount codes at checkout.'),
      ),
      audience_opt_in: v.pipe(
        AudienceOptInSchema,
        v.description('Whether the marketing consent checkbox is shown at checkout.'),
      ),
      saved_payment_methods_enabled: v.pipe(
        v.boolean(),
        v.description(
          'Whether customers can save payment methods at checkout for future purchases.',
        ),
      ),
    }),
    v.description('Represents the checkout feature settings for your account.'),
  ),
  v.metadata({ ref: 'CheckoutFeatures' }),
)

export type CheckoutFeatures = v.InferOutput<typeof CheckoutFeaturesSchema>

export const CheckoutFeaturesUpdateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        discounts_enabled: v.pipe(
          v.boolean(),
          v.description('Whether customers can enter discount codes at checkout.'),
        ),
        audience_opt_in: v.pipe(
          AudienceOptInSchema,
          v.description('Whether the marketing consent checkbox is shown at checkout.'),
        ),
        saved_payment_methods_enabled: v.pipe(
          v.boolean(),
          v.description(
            'Whether customers can save payment methods at checkout for future purchases.',
          ),
        ),
      }),
    ),
    v.description('Represents the checkout feature settings for your account when updating them.'),
  ),
  v.metadata({ ref: 'CheckoutFeaturesUpdate' }),
)

export type CheckoutFeaturesUpdate = v.InferOutput<typeof CheckoutFeaturesUpdateSchema>

export const CheckoutPaymentMethodSettingSchema = v.pipe(
  v.pipe(
    v.object({
      enabled: v.pipe(
        v.boolean(),
        v.description(
          'Whether this payment method is enabled for checkout. A payment method is offered at checkout only when `enabled` and `available` are both `true`. The stored preference is returned even while `available` is `false`.',
        ),
      ),
      available: v.pipe(
        v.boolean(),
        v.description('Whether Paddle offers this payment method on your account. Set by Paddle.'),
        v.metadata({ readOnly: true }),
      ),
    }),
    v.description('Settings for an individual payment method at checkout.'),
  ),
  v.metadata({ ref: 'CheckoutPaymentMethodSetting' }),
)

export type CheckoutPaymentMethodSetting = v.InferOutput<typeof CheckoutPaymentMethodSettingSchema>

export const CheckoutPaymentMethodsSchema = v.pipe(
  v.pipe(
    v.object({
      alipay: v.pipe(
        CheckoutPaymentMethodSettingSchema,
        v.description('Settings for the Alipay payment method.'),
      ),
      apple_pay: v.pipe(
        CheckoutPaymentMethodSettingSchema,
        v.description('Settings for the Apple Pay payment method.'),
      ),
      bancontact: v.pipe(
        CheckoutPaymentMethodSettingSchema,
        v.description('Settings for the Bancontact payment method.'),
      ),
      blik: v.pipe(
        CheckoutPaymentMethodSettingSchema,
        v.description('Settings for the BLIK payment method.'),
      ),
      card: v.pipe(
        CheckoutPaymentMethodSettingSchema,
        v.description('Settings for the card payment method.'),
      ),
      google_pay: v.pipe(
        CheckoutPaymentMethodSettingSchema,
        v.description('Settings for the Google Pay payment method.'),
      ),
      ideal: v.pipe(
        CheckoutPaymentMethodSettingSchema,
        v.description('Settings for the iDEAL payment method.'),
      ),
      kakao_pay: v.pipe(
        CheckoutPaymentMethodSettingSchema,
        v.description('Settings for the KakaoPay payment method.'),
      ),
      mb_way: v.pipe(
        CheckoutPaymentMethodSettingSchema,
        v.description('Settings for the MB WAY payment method.'),
      ),
      naver_pay: v.pipe(
        CheckoutPaymentMethodSettingSchema,
        v.description('Settings for the Naver Pay payment method.'),
      ),
      payco: v.pipe(
        CheckoutPaymentMethodSettingSchema,
        v.description('Settings for the Payco payment method.'),
      ),
      paypal: v.pipe(
        CheckoutPaymentMethodSettingSchema,
        v.description('Settings for the PayPal payment method.'),
      ),
      pix: v.pipe(
        CheckoutPaymentMethodSettingSchema,
        v.description('Settings for the Pix payment method.'),
      ),
      samsung_pay: v.pipe(
        CheckoutPaymentMethodSettingSchema,
        v.description('Settings for the Samsung Pay payment method.'),
      ),
      south_korea_local_card: v.pipe(
        CheckoutPaymentMethodSettingSchema,
        v.description('Settings for the South Korea local card payment method.'),
      ),
      upi: v.pipe(
        CheckoutPaymentMethodSettingSchema,
        v.description('Settings for the UPI payment method.'),
      ),
      wechat_pay: v.pipe(
        CheckoutPaymentMethodSettingSchema,
        v.description('Settings for the WeChat Pay payment method.'),
      ),
    }),
    v.description(
      'Settings for each supported payment method. Every supported payment method is always present; new payment methods appear as new keys when Paddle adds them.',
    ),
  ),
  v.metadata({ ref: 'CheckoutPaymentMethods' }),
)

export type CheckoutPaymentMethods = v.InferOutput<typeof CheckoutPaymentMethodsSchema>

export const CheckoutPaymentMethodSettingsSchema = v.pipe(
  v.pipe(
    v.object({
      payment_methods: v.pipe(
        CheckoutPaymentMethodsSchema,
        v.description(
          'Settings for each payment method available at checkout, keyed by payment method. Every supported payment method is always present.',
        ),
      ),
    }),
    v.description('Represents the checkout payment method settings for your account.'),
  ),
  v.metadata({ ref: 'CheckoutPaymentMethodSettings' }),
)

export type CheckoutPaymentMethodSettings = v.InferOutput<
  typeof CheckoutPaymentMethodSettingsSchema
>

export const CheckoutPaymentMethodSettingUpdateSchema = v.pipe(
  v.pipe(
    v.strictObject({
      enabled: v.pipe(
        v.boolean(),
        v.description('Whether this payment method is enabled for checkout.'),
      ),
    }),
    v.description('Settings to update for an individual payment method at checkout.'),
  ),
  v.metadata({ ref: 'CheckoutPaymentMethodSettingUpdate' }),
)

export type CheckoutPaymentMethodSettingUpdate = v.InferOutput<
  typeof CheckoutPaymentMethodSettingUpdateSchema
>

export const CheckoutPaymentMethodsUpdateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        alipay: v.pipe(
          CheckoutPaymentMethodSettingUpdateSchema,
          v.description('Settings to update for the Alipay payment method.'),
        ),
        apple_pay: v.pipe(
          CheckoutPaymentMethodSettingUpdateSchema,
          v.description('Settings to update for the Apple Pay payment method.'),
        ),
        bancontact: v.pipe(
          CheckoutPaymentMethodSettingUpdateSchema,
          v.description('Settings to update for the Bancontact payment method.'),
        ),
        blik: v.pipe(
          CheckoutPaymentMethodSettingUpdateSchema,
          v.description('Settings to update for the BLIK payment method.'),
        ),
        card: v.pipe(
          CheckoutPaymentMethodSettingUpdateSchema,
          v.description('Settings to update for the card payment method.'),
        ),
        google_pay: v.pipe(
          CheckoutPaymentMethodSettingUpdateSchema,
          v.description('Settings to update for the Google Pay payment method.'),
        ),
        ideal: v.pipe(
          CheckoutPaymentMethodSettingUpdateSchema,
          v.description('Settings to update for the iDEAL payment method.'),
        ),
        kakao_pay: v.pipe(
          CheckoutPaymentMethodSettingUpdateSchema,
          v.description('Settings to update for the KakaoPay payment method.'),
        ),
        mb_way: v.pipe(
          CheckoutPaymentMethodSettingUpdateSchema,
          v.description('Settings to update for the MB WAY payment method.'),
        ),
        naver_pay: v.pipe(
          CheckoutPaymentMethodSettingUpdateSchema,
          v.description('Settings to update for the Naver Pay payment method.'),
        ),
        payco: v.pipe(
          CheckoutPaymentMethodSettingUpdateSchema,
          v.description('Settings to update for the Payco payment method.'),
        ),
        paypal: v.pipe(
          CheckoutPaymentMethodSettingUpdateSchema,
          v.description('Settings to update for the PayPal payment method.'),
        ),
        pix: v.pipe(
          CheckoutPaymentMethodSettingUpdateSchema,
          v.description('Settings to update for the Pix payment method.'),
        ),
        samsung_pay: v.pipe(
          CheckoutPaymentMethodSettingUpdateSchema,
          v.description('Settings to update for the Samsung Pay payment method.'),
        ),
        south_korea_local_card: v.pipe(
          CheckoutPaymentMethodSettingUpdateSchema,
          v.description('Settings to update for the South Korea local card payment method.'),
        ),
        upi: v.pipe(
          CheckoutPaymentMethodSettingUpdateSchema,
          v.description('Settings to update for the UPI payment method.'),
        ),
        wechat_pay: v.pipe(
          CheckoutPaymentMethodSettingUpdateSchema,
          v.description('Settings to update for the WeChat Pay payment method.'),
        ),
      }),
    ),
    v.description(
      'Payment methods to update, keyed by payment method. Send only the payment methods that you want to change. Payment methods that you omit keep their current value.',
    ),
  ),
  v.metadata({ ref: 'CheckoutPaymentMethodsUpdate' }),
)

export type CheckoutPaymentMethodsUpdate = v.InferOutput<typeof CheckoutPaymentMethodsUpdateSchema>

export const CheckoutPaymentMethodSettingsUpdateSchema = v.pipe(
  v.pipe(
    v.strictObject({
      payment_methods: v.pipe(
        CheckoutPaymentMethodsUpdateSchema,
        v.description(
          'Settings to update for each payment method, keyed by payment method. Send only the payment methods that you want to change.',
        ),
      ),
    }),
    v.description(
      'Represents the checkout payment method settings for your account when updating them.',
    ),
  ),
  v.metadata({ ref: 'CheckoutPaymentMethodSettingsUpdate' }),
)

export type CheckoutPaymentMethodSettingsUpdate = v.InferOutput<
  typeof CheckoutPaymentMethodSettingsUpdateSchema
>

export const CheckoutRecoveryDiscountTypeSchema = v.pipe(
  v.pipe(
    v.literal('percentage'),
    v.description('Kind of discount offered in a checkout recovery email.'),
  ),
  v.metadata({ ref: 'CheckoutRecoveryDiscountType' }),
)

export type CheckoutRecoveryDiscountType = v.InferOutput<typeof CheckoutRecoveryDiscountTypeSchema>

export const CheckoutRecoveryDiscountSchema = v.pipe(
  v.pipe(
    v.strictObject({
      type: v.pipe(
        CheckoutRecoveryDiscountTypeSchema,
        v.description('Kind of discount. `percentage` is the only kind.'),
      ),
      amount: v.pipe(
        v.pipe(v.string(), v.regex(/^(100|[1-9][0-9]?)$/)),
        v.description(
          'Percentage taken off the transaction total, as a string containing a whole number from `1` to `100`.\n\n`"10"` means 10%.',
        ),
        v.metadata({ examples: ['10'] }),
      ),
    }),
    v.description('Discount offered in a checkout recovery email.'),
  ),
  v.metadata({ ref: 'CheckoutRecoveryDiscount' }),
)

export type CheckoutRecoveryDiscount = v.InferOutput<typeof CheckoutRecoveryDiscountSchema>

export const CheckoutRecoverySchema = v.pipe(
  v.pipe(
    v.strictObject({
      enabled: v.pipe(
        v.boolean(),
        v.description('Whether Paddle emails customers who abandon a checkout.'),
      ),
      discount: v.pipe(
        v.union([CheckoutRecoveryDiscountSchema, v.null()]),
        v.description(
          'Discount offered in the recovery email, or `null` when no discount is offered.',
        ),
      ),
    }),
    v.description('Represents the checkout recovery settings for your account.'),
  ),
  v.metadata({ ref: 'CheckoutRecovery' }),
)

export type CheckoutRecovery = v.InferOutput<typeof CheckoutRecoverySchema>

export const CheckoutRecoveryDiscountUpdateSchema = v.pipe(
  v.pipe(
    v.strictObject({
      type: v.pipe(
        CheckoutRecoveryDiscountTypeSchema,
        v.description('Kind of discount. `percentage` is the only kind.'),
      ),
      amount: v.pipe(
        v.pipe(v.string(), v.regex(/^(100|[1-9][0-9]?)$/)),
        v.description(
          'Percentage taken off the transaction total, as a string containing a whole number from `1` to `100`.\n\n`"10"` means 10%.',
        ),
        v.metadata({ examples: ['10'] }),
      ),
    }),
    v.description('Discount to offer in a checkout recovery email.'),
  ),
  v.metadata({ ref: 'CheckoutRecoveryDiscountUpdate' }),
)

export type CheckoutRecoveryDiscountUpdate = v.InferOutput<
  typeof CheckoutRecoveryDiscountUpdateSchema
>

export const CheckoutRecoveryUpdateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        enabled: v.pipe(
          v.boolean(),
          v.description('Whether Paddle emails customers who abandon a checkout.'),
        ),
        discount: v.pipe(
          v.union([CheckoutRecoveryDiscountUpdateSchema, v.null()]),
          v.description(
            'Discount offered in the recovery email. Pass `null` to stop offering one.',
          ),
        ),
      }),
    ),
    v.description('Represents the checkout recovery settings for your account when updating them.'),
  ),
  v.metadata({ ref: 'CheckoutRecoveryUpdate' }),
)

export type CheckoutRecoveryUpdate = v.InferOutput<typeof CheckoutRecoveryUpdateSchema>

export const CheckoutStylesOverlaySchema = v.pipe(
  v.pipe(
    v.object({
      primary_checkout_color: v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'Brand color for overlay checkout, as a six-digit hex code including the leading `#`.\n\n`null` when no brand color is set, in which case the default checkout color applies.',
        ),
      ),
    }),
    v.description('Represents the overlay checkout style settings for your account.'),
  ),
  v.metadata({ ref: 'CheckoutStylesOverlay' }),
)

export type CheckoutStylesOverlay = v.InferOutput<typeof CheckoutStylesOverlaySchema>

export const CheckoutStylesOverlayUpdateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        primary_checkout_color: v.pipe(
          v.union([v.string(), v.null()]),
          v.description(
            'Brand color for overlay checkout, as a six-digit hex code including the leading `#`.\n\nPass `null` to clear the brand color and fall back to the default checkout color.',
          ),
        ),
      }),
    ),
    v.description(
      'Represents the overlay checkout style settings for your account when updating them.',
    ),
  ),
  v.metadata({ ref: 'CheckoutStylesOverlayUpdate' }),
)

export type CheckoutStylesOverlayUpdate = v.InferOutput<typeof CheckoutStylesOverlayUpdateSchema>

export const CheckoutUrlSchema = v.pipe(
  v.pipe(
    v.object({
      default_url: v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'URL that Paddle opens when a checkout is created without a URL of its own. `null` until set.\n\nMust use `https`. In live accounts, its domain must also be an approved checkout domain for your account.\n\nPaddle appends `?_ptxn=` and the transaction ID to this URL. The page must have Paddle.js set up to read it and open the checkout.',
        ),
      ),
    }),
    v.description('Represents the checkout URL settings for your account.'),
  ),
  v.metadata({ ref: 'CheckoutUrl' }),
)

export type CheckoutUrl = v.InferOutput<typeof CheckoutUrlSchema>

export const CheckoutUrlUpdateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        default_url: v.pipe(
          v.union([v.string(), v.null()]),
          v.description(
            'URL that Paddle opens when a checkout is created without a URL of its own. Pass `null` to clear it.\n\nMust use `https`. In live accounts, its domain must also be an approved checkout domain for your account.\n\nPaddle appends `?_ptxn=` and the transaction ID to this URL. The page must have Paddle.js set up to read it and open the checkout.',
          ),
        ),
      }),
    ),
    v.description('Represents the checkout URL settings for your account when updating them.'),
  ),
  v.metadata({ ref: 'CheckoutUrlUpdate' }),
)

export type CheckoutUrlUpdate = v.InferOutput<typeof CheckoutUrlUpdateSchema>

export const ClientTokensStatusQuerySchema = v.pipe(
  v.picklist(['active', 'revoked']),
  v.metadata({ ref: 'ClientTokensStatusQuery' }),
)

export type ClientTokensStatusQuery = v.InferOutput<typeof ClientTokensStatusQuerySchema>

export const ClientTokenSchema = v.pipe(
  v.pipe(
    v.strictObject({
      id: v.pipe(
        ClientTokenIdSchema,
        v.description(
          'Unique Paddle ID for this client-side token entity, prefixed with `ctkn_`. Not used for Paddle.js authentication; use `token` for authentication.',
        ),
        v.metadata({ readOnly: true }),
      ),
      token: v.pipe(ClientTokenTokenSchema, v.metadata({ readOnly: true })),
      name: ClientTokenNameSchema,
      description: v.union([ClientTokenDescriptionSchema, v.null()]),
      status: v.optional(ClientTokenStatusSchema, 'active'),
      revoked_at: v.pipe(
        v.union([TimestampSchema, v.null()]),
        v.description(
          'RFC 3339 datetime string of when this client-side token was revoked. `null` if not revoked.',
        ),
        v.metadata({ readOnly: true }),
      ),
      created_at: v.pipe(CreatedAtSchema, v.metadata({ readOnly: true })),
      updated_at: v.pipe(UpdatedAtSchema, v.metadata({ readOnly: true })),
    }),
    v.description('Represents a client-side token entity.'),
  ),
  v.metadata({ ref: 'ClientToken' }),
)

export type ClientToken = v.InferOutput<typeof ClientTokenSchema>

export const ClientTokenCreateSchema = v.pipe(
  v.pipe(
    v.strictObject({
      name: ClientTokenNameSchema,
      description: v.optional(v.union([ClientTokenDescriptionSchema, v.null()])),
    }),
    v.description('Represents a client-side token entity.'),
  ),
  v.metadata({ ref: 'ClientTokenCreate' }),
)

export type ClientTokenCreate = v.InferOutput<typeof ClientTokenCreateSchema>

export const ClientTokenUpdateSchema = v.pipe(
  v.pipe(
    v.strictObject({ status: v.optional(ClientTokenStatusSchema, 'active') }),
    v.description('Represents a client-side token entity.'),
  ),
  v.metadata({ ref: 'ClientTokenUpdate' }),
)

export type ClientTokenUpdate = v.InferOutput<typeof ClientTokenUpdateSchema>

export const CountryDefinitionTaxModeSchema = v.pipe(
  v.pipe(
    v.picklist(['internal', 'external']),
    v.description('How tax is presented for prices to customers in this country by default.'),
    v.metadata({ readOnly: true }),
  ),
  v.metadata({ ref: 'CountryDefinitionTaxMode' }),
)

export type CountryDefinitionTaxMode = v.InferOutput<typeof CountryDefinitionTaxModeSchema>

export const CountryDefinitionSchema = v.pipe(
  v.pipe(
    v.object({
      iso: v.pipe(
        CountryCodeSchema,
        v.description(
          "Two-letter code for the country. Typically an ISO 3166-1 alpha-2 code, though Paddle uses a small number of codes that ISO doesn't currently assign.",
        ),
        v.metadata({ readOnly: true }),
      ),
      iso3: v.pipe(
        CountryCodeIso3Schema,
        v.description(
          "Three-letter code for the country. Typically an ISO 3166-1 alpha-3 code, though Paddle uses a small number of codes that ISO doesn't currently assign.",
        ),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Formal English name of the country, in uppercase ASCII characters only. Typically the ISO 3166-1 name. Use `printable_name` for display.',
        ),
        v.metadata({ readOnly: true }),
      ),
      printable_name: v.pipe(
        v.string(),
        v.description('Common English name of the country, formatted for display.'),
        v.metadata({ readOnly: true }),
      ),
      uses_postal_code: v.pipe(
        v.boolean(),
        v.description(
          'Whether Paddle requires a postal code as part of addresses in this country.',
        ),
        v.metadata({ readOnly: true }),
      ),
      transaction_currency: v.pipe(
        CurrencyCodeSchema,
        v.description(
          'Currency used for automatic price conversion when the customer is in this country.',
        ),
        v.metadata({ readOnly: true }),
      ),
      payout_currency: v.pipe(
        CurrencyCodePayoutSchema,
        v.description(
          'Default payout currency for this country. You can set your payout currency in the dashboard, so it may differ from this default.',
        ),
        v.metadata({ readOnly: true }),
      ),
      allow_sales: v.pipe(
        v.boolean(),
        v.description(
          "Whether Paddle supports sales to customers in this country. `false` means sales aren't permitted. This typically means a country is restricted by sanctions or policy, uses a withdrawn ISO 3166-1 code, or has no commercial applicability. Other risk and compliance checks may still prevent an individual sale.",
        ),
        v.metadata({ readOnly: true }),
      ),
      has_regions: v.pipe(
        v.boolean(),
        v.description(
          'Whether Paddle holds region data for this country. Regions are only defined where sales are restricted below country level.',
        ),
        v.metadata({ readOnly: true }),
      ),
      tax_mode: v.pipe(
        CountryDefinitionTaxModeSchema,
        v.description('How tax is presented for prices to customers in this country by default.'),
        v.metadata({ readOnly: true }),
      ),
    }),
    v.description('Metadata about a country that Paddle knows about.'),
  ),
  v.metadata({ ref: 'CountryDefinition' }),
)

export type CountryDefinition = v.InferOutput<typeof CountryDefinitionSchema>

export const CurrencyDefinitionSchema = v.pipe(
  v.pipe(
    v.object({
      code: v.pipe(
        CurrencyCodeSchema,
        v.description('Three-letter ISO 4217 code for the currency.'),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Full name of the currency.'),
        v.metadata({ readOnly: true }),
      ),
      decimal_places: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The number of decimal places in the common notation of the currency.'),
        v.metadata({ readOnly: true }),
      ),
      can_be_balance: v.pipe(
        v.boolean(),
        v.description(
          'Whether you can hold your balance in this currency. You can set your balance currency in the dashboard.',
        ),
        v.metadata({ readOnly: true }),
      ),
      applicable_countries: v.pipe(
        v.array(CountryCodeSupportedSchema),
        v.description(
          'Countries where this currency is used for automatic price conversion. Only includes countries that Paddle supports sales to. You can set up automatic currency conversion in the dashboard.',
        ),
        v.metadata({ readOnly: true }),
      ),
      minimum_payment_amount: v.pipe(
        v.string(),
        v.description(
          "Minimum charge for this currency in the lowest denomination for this currency, for example 10 USD = 1000 (cents). Payment can't be attempted for a transaction or checkout below this amount.",
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
    v.description('Metadata about a currency that Paddle supports.'),
    v.metadata({ readOnly: true }),
  ),
  v.metadata({ ref: 'CurrencyDefinition' }),
)

export type CurrencyDefinition = v.InferOutput<typeof CurrencyDefinitionSchema>

export const CurrencyConversionSchema = v.pipe(
  v.pipe(
    v.object({
      enabled: v.pipe(
        v.boolean(),
        v.description(
          "Whether Paddle automatically converts prices into this currency for a customer whose local currency it is. It doesn't control which currencies you can price in, and it isn't a charge permission.",
        ),
      ),
    }),
    v.description('Conversion settings for one currency.'),
  ),
  v.metadata({ ref: 'CurrencyConversion' }),
)

export type CurrencyConversion = v.InferOutput<typeof CurrencyConversionSchema>

export const CurrencyConversionsSchema = v.pipe(
  v.pipe(
    v.record(v.string(), CurrencyConversionSchema),
    v.description(
      'Represents the currency conversion settings for your account, keyed by currency code. Includes every currency that Paddle supports.',
    ),
  ),
  v.metadata({ ref: 'CurrencyConversions' }),
)

export type CurrencyConversions = v.InferOutput<typeof CurrencyConversionsSchema>

export const CurrencyConversionUpdateSchema = v.pipe(
  v.pipe(
    v.strictObject({
      enabled: v.pipe(
        v.boolean(),
        v.description(
          "Whether Paddle automatically converts prices into this currency for a customer whose local currency it is. It doesn't control which currencies you can price in, and it isn't a charge permission.",
        ),
      ),
    }),
    v.description('Conversion settings to change for one currency.'),
  ),
  v.metadata({ ref: 'CurrencyConversionUpdate' }),
)

export type CurrencyConversionUpdate = v.InferOutput<typeof CurrencyConversionUpdateSchema>

export const CurrencyConversionsUpdateSchema = v.pipe(
  v.pipe(
    v.record(v.string(), CurrencyConversionUpdateSchema),
    v.description(
      'Represents the currency conversion settings for your account when updating them, keyed by currency code. Send only the currency codes that you want to change. Currency codes that you omit keep their current value.',
    ),
  ),
  v.metadata({ ref: 'CurrencyConversionsUpdate' }),
)

export type CurrencyConversionsUpdate = v.InferOutput<typeof CurrencyConversionsUpdateSchema>

export const CustomerCreateSchema = v.pipe(
  v.pipe(
    v.strictObject({
      id: v.optional(v.pipe(CustomerIdSchema, v.metadata({ readOnly: true }))),
      name: v.optional(
        v.pipe(
          v.union([NameSchema, v.null()]),
          v.description(
            'Full name of this customer. Required when creating transactions where `collection_mode` is `manual` (invoices).',
          ),
        ),
      ),
      email: v.pipe(EmailSchema, v.description('Email address for this customer.')),
      marketing_consent: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'Whether this customer opted into marketing from you. `false` unless customers check the marketing consent box\nwhen using Paddle Checkout. Set automatically by Paddle.',
        ),
      ),
      custom_data: v.optional(
        v.pipe(
          v.union([CustomDataSchema, v.null()]),
          v.description('Your own structured key-value data.'),
        ),
      ),
      locale: v.pipe(
        v.optional(v.string(), 'en'),
        v.description('Valid IETF BCP 47 short form locale tag. If omitted, defaults to `en`.'),
      ),
      import_meta: v.optional(
        v.pipe(
          v.union([ImportMetaSchema, v.null()]),
          v.description(
            'Import information for this entity. `null` if this entity is not imported.',
          ),
        ),
      ),
    }),
    v.description('Represents a customer entity when creating customers.'),
  ),
  v.metadata({ ref: 'CustomerCreate' }),
)

export type CustomerCreate = v.InferOutput<typeof CustomerCreateSchema>

export const CustomerSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(CustomerIdSchema, v.metadata({ readOnly: true })),
      name: v.pipe(
        v.union([NameSchema, v.null()]),
        v.description(
          'Full name of this customer. Required when creating transactions where `collection_mode` is `manual` (invoices).',
        ),
      ),
      email: v.pipe(EmailSchema, v.description('Email address for this customer.')),
      marketing_consent: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'Whether this customer opted into marketing from you. `false` unless customers check the marketing consent box\nwhen using Paddle Checkout. Set automatically by Paddle.',
        ),
      ),
      status: v.optional(StatusSchema, 'active'),
      custom_data: v.pipe(
        v.union([CustomDataSchema, v.null()]),
        v.description('Your own structured key-value data.'),
      ),
      locale: v.pipe(
        v.optional(v.string(), 'en'),
        v.description('Valid IETF BCP 47 short form locale tag. If omitted, defaults to `en`.'),
      ),
      created_at: v.pipe(CreatedAtSchema, v.metadata({ readOnly: true })),
      updated_at: v.pipe(UpdatedAtSchema, v.metadata({ readOnly: true })),
      import_meta: v.pipe(
        v.union([ImportMetaSchema, v.null()]),
        v.description('Import information for this entity. `null` if this entity is not imported.'),
      ),
    }),
    v.description('Represents a customer entity.'),
  ),
  v.metadata({ ref: 'Customer' }),
)

export type Customer = v.InferOutput<typeof CustomerSchema>

export const TransactionStatusSchema = v.pipe(
  v.pipe(
    v.picklist(['draft', 'ready', 'billed', 'paid', 'completed', 'canceled', 'past_due']),
    v.description(
      'Status of this transaction. You may set a transaction to `billed` or `canceled`, other statuses are set automatically by Paddle. Automatically-collected transactions may return `completed` if payment is captured successfully, or `past_due` if payment failed.',
    ),
  ),
  v.metadata({ ref: 'TransactionStatus' }),
)

export type TransactionStatus = v.InferOutput<typeof TransactionStatusSchema>

export const DocumentNumberSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('Document number that is automatically generated by Paddle.'),
    v.metadata({ examples: ['123-45678'], readOnly: true }),
  ),
  v.metadata({ ref: 'DocumentNumber' }),
)

export type DocumentNumber = v.InferOutput<typeof DocumentNumberSchema>

export const TransactionItemSchema = v.pipe(
  v.object({
    price: v.pipe(PriceSchema, v.metadata({ readOnly: true })),
    quantity: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Quantity of this item on the transaction.'),
    ),
    proration: v.pipe(
      v.union([TransactionItemProrationSchema, v.null()]),
      v.description(
        'How proration was calculated for this item. Populated when a transaction is created from a subscription change, where `proration_billing_mode` was `prorated_immediately` or `prorated_next_billing_period`. Set automatically by Paddle.',
      ),
      v.metadata({ readOnly: true }),
    ),
  }),
  v.metadata({ ref: 'TransactionItem' }),
)

export type TransactionItem = v.InferOutput<typeof TransactionItemSchema>

export const TransactionDetailsLineItemSchema = v.pipe(
  v.object({
    price_id: v.pipe(
      PriceIdSchema,
      v.description(
        'Paddle ID for the price related to this transaction line item, prefixed with `pri_`.',
      ),
      v.metadata({ readOnly: true }),
    ),
    quantity: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Quantity of this transaction line item.'),
      v.metadata({ readOnly: true }),
    ),
    proration: v.pipe(
      v.union([TransactionItemProrationSchema, v.null()]),
      v.description(
        'How proration was calculated for this item. Populated when a transaction is created from a subscription change, where `proration_billing_mode` was `prorated_immediately` or `prorated_next_billing_period`. Set automatically by Paddle.',
      ),
      v.metadata({ readOnly: true }),
    ),
    tax_rate: v.pipe(
      v.string(),
      v.description('Rate used to calculate tax for this transaction line item.'),
      v.metadata({ examples: ['0.2'], readOnly: true }),
    ),
    unit_totals: v.pipe(
      TotalsSchema,
      v.description(
        'Breakdown of the charge for one unit in the lowest denomination of a currency (e.g. cents for USD).',
      ),
      v.metadata({ readOnly: true }),
    ),
    totals: v.pipe(TotalsSchema, v.metadata({ readOnly: true })),
    product: v.pipe(
      ProductSchema,
      v.description(
        'Related product entity for this transaction line item price. Reflects the entity at the time it was added to the transaction.',
      ),
      v.metadata({ readOnly: true }),
    ),
    id: v.pipe(TransactionItemIdSchema, v.metadata({ readOnly: true })),
  }),
  v.metadata({ ref: 'TransactionDetailsLineItem' }),
)

export type TransactionDetailsLineItem = v.InferOutput<typeof TransactionDetailsLineItemSchema>

export const TransactionDetailsSchema = v.pipe(
  v.pipe(
    v.object({
      tax_rates_used: v.pipe(
        v.array(TransactionDetailsTaxRatesUsedItemSchema),
        v.description('List of tax rates applied for this transaction.'),
        v.metadata({ readOnly: true }),
      ),
      totals: TransactionTotalsSchema,
      adjusted_totals: TransactionTotalsAdjustedSchema,
      payout_totals: v.pipe(
        v.union([TransactionPayoutTotalsSchema, v.null()]),
        v.description(
          'Breakdown of the payout total for a transaction. `null` until the transaction is `completed`. Returned in your payout currency.',
        ),
      ),
      adjusted_payout_totals: v.pipe(
        v.union([TransactionPayoutTotalsAdjustedSchema, v.null()]),
        v.description(
          'Breakdown of the payout total for a transaction after adjustments. `null` until the transaction is `completed`.',
        ),
      ),
      line_items: v.pipe(
        v.array(TransactionDetailsLineItemSchema),
        v.description(
          'Information about line items for this transaction. Different from transaction `items` as they include totals calculated by Paddle. Considered the source of truth for line item totals.',
        ),
      ),
    }),
    v.description(
      'Calculated totals for a transaction, including proration, discounts, tax, and currency conversion. Considered the source of truth for totals on a transaction.',
    ),
    v.metadata({ readOnly: true }),
  ),
  v.metadata({ ref: 'TransactionDetails' }),
)

export type TransactionDetails = v.InferOutput<typeof TransactionDetailsSchema>

export const TransactionSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(TransactionIdSchema, v.metadata({ readOnly: true })),
      status: TransactionStatusSchema,
      customer_id: v.pipe(
        v.union([CustomerIdSchema, v.null()]),
        v.description(
          'Paddle ID of the customer that this transaction is for, prefixed with `ctm_`.',
        ),
      ),
      address_id: v.pipe(
        v.union([AddressIdSchema, v.null()]),
        v.description(
          'Paddle ID of the address that this transaction is for, prefixed with `add_`.',
        ),
      ),
      business_id: v.pipe(
        v.union([BusinessIdSchema, v.null()]),
        v.description(
          'Paddle ID of the business that this transaction is for, prefixed with `biz_`.',
        ),
      ),
      custom_data: v.pipe(
        v.union([CustomDataSchema, v.null()]),
        v.description('Your own structured key-value data.'),
      ),
      currency_code: v.pipe(
        CurrencyCodeSchema,
        v.description(
          'Supported three-letter ISO 4217 currency code. Must be `USD`, `EUR`, or `GBP` if `collection_mode` is `manual`.',
        ),
      ),
      origin: v.pipe(
        PublicTransactionOriginSchema,
        v.description('Describes how this transaction was created.'),
      ),
      subscription_id: v.pipe(
        v.union([SubscriptionIdSchema, v.null()]),
        v.description(
          'Paddle ID of the subscription that this transaction is for, prefixed with `sub_`.',
        ),
      ),
      invoice_id: v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'Paddle ID of the invoice that this transaction is related to, prefixed with `inv_`. Used for compatibility with the Paddle Invoice API, which is now deprecated. This field is scheduled to be removed in the next version of the Paddle API.',
        ),
        v.metadata({
          examples: ['inv_01ghbk4xjn4qdsmstcwzgcgg35'],
          deprecated: true,
          readOnly: true,
        }),
      ),
      invoice_number: v.pipe(
        v.union([DocumentNumberSchema, v.null()]),
        v.description(
          'Invoice number for this transaction. Automatically generated by Paddle when you mark a transaction as `billed` where `collection_mode` is `manual`.',
        ),
      ),
      collection_mode: v.pipe(
        v.optional(CollectionModeSchema, 'automatic'),
        v.description(
          'How payment is collected for this transaction. `automatic` for checkout, `manual` for invoices.',
        ),
      ),
      discount_id: v.pipe(
        v.union([DiscountIdSchema, v.null()]),
        v.description(
          'Paddle ID of the discount applied to this transaction, prefixed with `dsc_`.',
        ),
      ),
      billing_details: v.pipe(
        v.union([BillingDetailsSchema, v.null()]),
        v.description('Details for invoicing. Required if `collection_mode` is `manual`.'),
      ),
      billing_period: v.pipe(
        v.union([TimePeriodSchema, v.null()]),
        v.description(
          'Time period that this transaction is for. Set automatically by Paddle for subscription renewals to describe the period that charges are for.',
        ),
      ),
      items: v.pipe(
        v.pipe(v.array(TransactionItemSchema), v.minLength(1), v.maxLength(100)),
        v.description(
          'List of items on this transaction. For calculated totals, use `details.line_items`.',
        ),
      ),
      details: v.pipe(TransactionDetailsSchema, v.metadata({ readOnly: true })),
      payments: v.pipe(
        v.array(TransactionPaymentAttemptSchema),
        v.description(
          'List of payment attempts for this transaction, including successful payments. Sorted by `created_at` in descending order, so most recent attempts are returned first.',
        ),
        v.metadata({ readOnly: true }),
      ),
      checkout: v.union([TransactionCheckoutSchema, v.null()]),
      created_at: v.pipe(CreatedAtSchema, v.metadata({ readOnly: true })),
      updated_at: v.pipe(UpdatedAtSchema, v.metadata({ readOnly: true })),
      billed_at: v.pipe(
        v.union([TimestampSchema, v.null()]),
        v.description(
          "RFC 3339 datetime string of when this transaction was marked as `billed`. `null` for transactions that aren't `billed` or `completed`. Set automatically by Paddle.",
        ),
        v.metadata({ readOnly: true }),
      ),
      revised_at: v.pipe(
        v.union([TimestampSchema, v.null()]),
        v.description(
          'RFC 3339 datetime string of when a transaction was revised. Revisions describe an update to customer information for a billed or completed transaction. `null` if not revised. Set automatically by Paddle.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
    v.description('Represents a transaction entity.'),
  ),
  v.metadata({ ref: 'Transaction' }),
)

export type Transaction = v.InferOutput<typeof TransactionSchema>

export const CustomerIncludesSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(CustomerIdSchema, v.metadata({ readOnly: true })),
      name: v.pipe(
        v.union([NameSchema, v.null()]),
        v.description(
          'Full name of this customer. Required when creating transactions where `collection_mode` is `manual` (invoices).',
        ),
      ),
      email: v.pipe(EmailSchema, v.description('Email address for this customer.')),
      marketing_consent: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'Whether this customer opted into marketing from you. `false` unless customers check the marketing consent box\nwhen using Paddle Checkout. Set automatically by Paddle.',
        ),
      ),
      status: v.optional(StatusSchema, 'active'),
      custom_data: v.pipe(
        v.union([CustomDataSchema, v.null()]),
        v.description('Your own structured key-value data.'),
      ),
      locale: v.pipe(
        v.optional(v.string(), 'en'),
        v.description('Valid IETF BCP 47 short form locale tag. If omitted, defaults to `en`.'),
      ),
      created_at: v.pipe(CreatedAtSchema, v.metadata({ readOnly: true })),
      updated_at: v.pipe(UpdatedAtSchema, v.metadata({ readOnly: true })),
      import_meta: v.pipe(
        v.union([ImportMetaSchema, v.null()]),
        v.description('Import information for this entity. `null` if this entity is not imported.'),
      ),
    }),
    v.description('Represents a customer entity with included entities.'),
  ),
  v.metadata({ ref: 'CustomerIncludes' }),
)

export type CustomerIncludes = v.InferOutput<typeof CustomerIncludesSchema>

export const CustomerUpdateSchema = v.pipe(
  v.pipe(
    v.strictObject({
      name: v.optional(
        v.pipe(
          v.union([NameSchema, v.null()]),
          v.description(
            'Full name of this customer. Required when creating transactions where `collection_mode` is `manual` (invoices).',
          ),
        ),
      ),
      email: v.optional(v.pipe(EmailSchema, v.description('Email address for this customer.'))),
      marketing_consent: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'Whether this customer opted into marketing from you. `false` unless customers check the marketing consent box\nwhen using Paddle Checkout. Set automatically by Paddle.',
        ),
      ),
      status: v.optional(StatusSchema),
      custom_data: v.optional(
        v.pipe(
          v.union([CustomDataSchema, v.null()]),
          v.description('Your own structured key-value data.'),
        ),
      ),
      locale: v.pipe(
        v.optional(v.string(), 'en'),
        v.description('Valid IETF BCP 47 short form locale tag.'),
      ),
      import_meta: v.optional(
        v.pipe(
          v.union([ImportMetaSchema, v.null()]),
          v.description(
            'Import information for this entity. `null` if this entity is not imported.',
          ),
        ),
      ),
    }),
    v.description('Represents a customer entity when updating customers.'),
  ),
  v.metadata({ ref: 'CustomerUpdate' }),
)

export type CustomerUpdate = v.InferOutput<typeof CustomerUpdateSchema>

export const CustomerBalanceSchema = v.pipe(
  v.object({
    available: v.pipe(
      v.string(),
      v.description('Total amount of credit available to use.'),
      v.metadata({ examples: ['200'] }),
    ),
    reserved: v.pipe(
      v.string(),
      v.description('Total amount of credit temporarily reserved for `billed` transactions.'),
      v.metadata({ examples: ['400'] }),
    ),
    used: v.pipe(
      v.string(),
      v.description('Total amount of credit used.'),
      v.metadata({ examples: ['600'] }),
    ),
  }),
  v.metadata({ ref: 'CustomerBalance' }),
)

export type CustomerBalance = v.InferOutput<typeof CustomerBalanceSchema>

export const CreditBalanceSchema = v.pipe(
  v.pipe(
    v.object({
      customer_id: v.pipe(
        CustomerIdSchema,
        v.description(
          'Paddle ID of the customer that this credit balance is for, prefixed with `ctm_`.',
        ),
      ),
      currency_code: v.pipe(
        CurrencyCodeSchema,
        v.description('Three-letter ISO 4217 currency code for this credit balance.'),
      ),
      balance: v.pipe(
        CustomerBalanceSchema,
        v.description(
          'Totals for this credit balance. Where a customer has more than one subscription in this currency with a credit balance, includes totals for all subscriptions.',
        ),
      ),
    }),
    v.description('Represents a credit balance for a customer.'),
  ),
  v.metadata({ ref: 'CreditBalance' }),
)

export type CreditBalance = v.InferOutput<typeof CreditBalanceSchema>

export const CustomerAuthTokenSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      'Authentication token generated by Paddle for this customer. Pass to Paddle.js when opening a checkout to let customers work with saved payment methods.',
    ),
    v.metadata({
      examples: [
        'pca_01hstrngzv6v4ard25jgvywwqq_01hsgrwf0ev6gxm74bp0gebxas_o7scuiadqtvbtspkmbwfnyrvyrq3zig6',
      ],
    }),
  ),
  v.metadata({ ref: 'CustomerAuthToken' }),
)

export type CustomerAuthToken = v.InferOutput<typeof CustomerAuthTokenSchema>

export const CustomerAuthenticationTokenSchema = v.pipe(
  v.pipe(
    v.object({
      customer_auth_token: CustomerAuthTokenSchema,
      expires_at: v.pipe(
        TimestampSchema,
        v.description(
          'RFC 3339 datetime string of when this customer authentication token expires. The token is no longer valid after this date.',
        ),
      ),
    }),
    v.description('Represents a customer authentication token.'),
  ),
  v.metadata({ ref: 'CustomerAuthenticationToken' }),
)

export type CustomerAuthenticationToken = v.InferOutput<typeof CustomerAuthenticationTokenSchema>

export const CustomerPortalSessionIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^cpls_[a-z\d]{26}$/)),
    v.description(
      'Unique Paddle ID for this customer portal session entity, prefixed with `cpls_`.',
    ),
    v.metadata({ examples: ['cpls_01h4ge9r64c22exjsx0fy8b48b'] }),
  ),
  v.metadata({ ref: 'CustomerPortalSessionId' }),
)

export type CustomerPortalSessionId = v.InferOutput<typeof CustomerPortalSessionIdSchema>

export const CustomerPortalSessionUrlsGeneralSchema = v.pipe(
  v.pipe(
    v.strictObject({
      overview: v.pipe(
        v.string(),
        v.description('Link to the overview page in the customer portal.'),
        v.metadata({
          examples: [
            'https://customer-portal.paddle.com/cpl_01j7zbyqs3vah3aafp4jf62qaw?action=overview&token=',
          ],
        }),
      ),
    }),
    v.description(
      "Authenticated customer portal deep links that aren't associated with a specific entity.",
    ),
  ),
  v.metadata({ ref: 'CustomerPortalSessionUrlsGeneral' }),
)

export type CustomerPortalSessionUrlsGeneral = v.InferOutput<
  typeof CustomerPortalSessionUrlsGeneralSchema
>

export const CustomerPortalSessionUrlsSubscriptionsItemSchema = v.pipe(
  v.strictObject({
    id: v.pipe(
      SubscriptionIdSchema,
      v.description(
        'Paddle ID of the subscription that the authenticated customer portal deep links are for.',
      ),
    ),
    cancel_subscription: v.pipe(
      v.string(),
      v.description(
        'Link to the page for this subscription in the customer portal with the subscription cancellation form pre-opened. Use as part of cancel subscription workflows.',
      ),
      v.metadata({
        examples: [
          'https://customer-portal.paddle.com/cpl_01j7zbyqs3vah3aafp4jf62qaw?action=cancel_subscription&subscription_id=sub_01h04vsc0qhwtsbsxh3422wjs4&token=',
        ],
      }),
    ),
    update_subscription_payment_method: v.pipe(
      v.string(),
      v.description(
        'Link to the page for this subscription in the customer portal with the payment method update form pre-opened. Use as part of workflows to let customers update their payment details.\n\nIf a manually-collected subscription, opens the overview page for this subscription.',
      ),
      v.metadata({
        examples: [
          'https://customer-portal.paddle.com/cpl_01j7zbyqs3vah3aafp4jf62qaw?action=update_subscription_payment_method&subscription_id=sub_01h04vsc0qhwtsbsxh3422wjs4&token=',
        ],
      }),
    ),
    view_subscription: v.pipe(
      v.string(),
      v.description(
        'Link to the page for this subscription in the customer portal, with no form pre-opened. Use to let customers manage the subscription themselves rather than sending them into one specific action.',
      ),
      v.metadata({
        examples: [
          'https://customer-portal.paddle.com/cpl_01j7zbyqs3vah3aafp4jf62qaw?action=view_subscription&subscription_id=sub_01h04vsc0qhwtsbsxh3422wjs4&token=',
        ],
      }),
    ),
  }),
  v.metadata({ ref: 'CustomerPortalSessionUrlsSubscriptionsItem' }),
)

export type CustomerPortalSessionUrlsSubscriptionsItem = v.InferOutput<
  typeof CustomerPortalSessionUrlsSubscriptionsItemSchema
>

export const CustomerPortalSessionUrlsSchema = v.pipe(
  v.pipe(
    v.strictObject({
      general: v.pipe(
        CustomerPortalSessionUrlsGeneralSchema,
        v.description(
          "Authenticated customer portal deep links that aren't associated with a specific entity.",
        ),
      ),
      subscriptions: v.optional(
        v.pipe(
          v.pipe(v.array(CustomerPortalSessionUrlsSubscriptionsItemSchema), v.maxLength(25)),
          v.description(
            'List of generated authenticated customer portal deep links for the subscriptions passed in the `subscription_ids` array in the request.\n\nIf subscriptions are paused or canceled, links open the overview page for a subscription.\n\nEmpty if no subscriptions passed in the request.',
          ),
        ),
      ),
    }),
    v.description(
      "Authenticated customer portal deep links. For security, the `token` appended to each link is temporary. You shouldn't store these links.",
    ),
  ),
  v.metadata({ ref: 'CustomerPortalSessionUrls' }),
)

export type CustomerPortalSessionUrls = v.InferOutput<typeof CustomerPortalSessionUrlsSchema>

export const CustomerPortalSessionSchema = v.pipe(
  v.pipe(
    v.strictObject({
      id: v.pipe(CustomerPortalSessionIdSchema, v.metadata({ readOnly: true })),
      customer_id: v.pipe(
        CustomerIdSchema,
        v.description(
          'Paddle ID of the customer that this customer portal sessions is for, prefixed with `ctm_`.',
        ),
      ),
      urls: v.pipe(
        CustomerPortalSessionUrlsSchema,
        v.description(
          "Authenticated customer portal deep links. For security, the `token` appended to each link is temporary. You shouldn't store these links.",
        ),
      ),
      created_at: v.pipe(
        TimestampSchema,
        v.description('RFC 3339 datetime string of when this customer portal session was created.'),
      ),
    }),
    v.description('Represents a customer portal session.'),
  ),
  v.metadata({ ref: 'CustomerPortalSession' }),
)

export type CustomerPortalSession = v.InferOutput<typeof CustomerPortalSessionSchema>

export const CustomerPortalSessionCreateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        subscription_ids: v.pipe(
          v.pipe(
            v.array(SubscriptionIdSchema),
            v.maxLength(25),
            v.check((input) => new Set(input).size === input.length),
          ),
          v.description(
            'List of subscriptions to create authenticated customer portal deep links for.',
          ),
        ),
      }),
    ),
    v.description('Represents a customer portal session creation request.'),
  ),
  v.metadata({ ref: 'CustomerPortalSessionCreate' }),
)

export type CustomerPortalSessionCreate = v.InferOutput<typeof CustomerPortalSessionCreateSchema>

export const DiscountGroupSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(DiscountGroupIdSchema, v.metadata({ readOnly: true })),
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
        v.description(
          'Unique name of this discount group, typically something short and memorable for categorization. Not shown to customers.',
        ),
      ),
      status: StatusSchema,
      created_at: v.pipe(CreatedAtSchema, v.metadata({ readOnly: true })),
      updated_at: v.pipe(UpdatedAtSchema, v.metadata({ readOnly: true })),
      import_meta: v.pipe(
        v.union([ImportMetaSchema, v.null()]),
        v.description('Import information for this entity. `null` if this entity is not imported.'),
      ),
    }),
    v.description('Represents a discount group entity.'),
  ),
  v.metadata({ ref: 'DiscountGroup' }),
)

export type DiscountGroup = v.InferOutput<typeof DiscountGroupSchema>

export const DiscountGroupCreateSchema = v.pipe(
  v.pipe(
    v.strictObject({
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
        v.description(
          'Name of this discount group, typically something short and memorable for categorization. Not shown to customers.',
        ),
      ),
    }),
    v.description('Represents a discount group entity when creating discount groups.'),
  ),
  v.metadata({ ref: 'DiscountGroupCreate' }),
)

export type DiscountGroupCreate = v.InferOutput<typeof DiscountGroupCreateSchema>

export const DiscountGroupUpdateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        status: StatusSchema,
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
          v.description(
            'Name of this discount group, typically something short and memorable for categorization. Not shown to customers.',
          ),
        ),
      }),
    ),
    v.description('Represents a discount group entity when updating discount groups.'),
  ),
  v.metadata({ ref: 'DiscountGroupUpdate' }),
)

export type DiscountGroupUpdate = v.InferOutput<typeof DiscountGroupUpdateSchema>

export const DiscountCreateSchema = v.pipe(
  v.pipe(
    v.strictObject({
      id: v.optional(v.pipe(DiscountIdSchema, v.metadata({ readOnly: true }))),
      status: v.pipe(v.optional(DiscountStatusSchema, 'active'), v.metadata({ readOnly: true })),
      description: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
        v.description(
          'Short description for this discount for your reference. Not shown to customers.',
        ),
      ),
      enabled_for_checkout: v.pipe(
        v.optional(v.boolean(), true),
        v.description(
          'Whether this discount can be redeemed by customers at checkout (`true`) or not (`false`).',
        ),
      ),
      code: v.optional(
        v.pipe(
          v.union([DiscountCodeSchema, v.null()]),
          v.description(
            'Unique code that customers can use to redeem this discount at checkout. Use letters and numbers only, up to 32 characters. Not case-sensitive.\n\nIf omitted and `enabled_for_checkout` is `true`, Paddle generates a random 10-character code.',
          ),
        ),
      ),
      type: v.pipe(
        DiscountTypeSchema,
        v.description(
          'Type of discount. Determines how this discount impacts the checkout or transaction total.',
        ),
      ),
      mode: v.pipe(
        v.optional(DiscountModeSchema, 'standard'),
        v.description(
          'Discount mode. Standard discounts are considered part of your catalog and are shown in the Paddle dashboard. If omitted, defaults to `standard`.',
        ),
      ),
      amount: v.pipe(
        v.string(),
        v.description(
          'Amount to discount by. For `percentage` discounts, must be an amount between `0.01` and `100`. For `flat` and `flat_per_seat` discounts, amount in the lowest denomination for a currency.',
        ),
      ),
      currency_code: v.optional(
        v.pipe(
          v.union([CurrencyCodeSchema, v.null()]),
          v.description(
            'Supported three-letter ISO 4217 currency code. Required where discount type is `flat` or `flat_per_seat`.',
          ),
        ),
      ),
      recur: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'Whether this discount applies for multiple subscription billing periods (`true`) or not (`false`). If omitted, defaults to `false`.',
        ),
      ),
      maximum_recurring_intervals: v.optional(
        v.pipe(
          v.union([v.pipe(v.number(), v.integer()), v.null()]),
          v.description(
            "Number of subscription billing periods that this discount recurs for. Requires `recur`. `null` if this discount recurs forever.\n\nSubscription renewals, midcycle changes, and one-time charges billed to a subscription aren't considered a redemption. `times_used` is not incremented in these cases.",
          ),
        ),
      ),
      usage_limit: v.optional(
        v.pipe(
          v.union([v.pipe(v.number(), v.integer()), v.null()]),
          v.description(
            "Maximum number of times this discount can be redeemed. This is an overall limit for this discount, rather than a per-customer limit. `null` if this discount can be redeemed an unlimited amount of times.\n\nPaddle counts a usage as a redemption on a checkout, transaction, or the initial application against a subscription. Transactions created for subscription renewals, midcycle changes, and one-time charges aren't considered a redemption.\n\nPaddle checks this limit when a discount is applied to a checkout or transaction, comparing it against `times_used` at that moment. As `times_used` only increments when a transaction completes, checkouts that are open at the same time can each pass this check, so in some cases a discount may be redeemed more times than this limit allows.",
          ),
        ),
      ),
      restrict_to: v.optional(
        v.pipe(
          v.union([v.array(DiscountRestrictToSchema), v.null()]),
          v.description(
            'Product or price IDs that this discount is for. When including a product ID, all prices for that product can be discounted. `null` if this discount applies to all products and prices.',
          ),
        ),
      ),
      expires_at: v.optional(
        v.pipe(
          v.union([TimestampSchema, v.null()]),
          v.description(
            "RFC 3339 datetime string of when this discount expires. Discount can no longer be redeemed after this date has elapsed. `null` if this discount can be redeemed forever.\n\nExpired discounts can't be redeemed against transactions or checkouts, but can be applied when updating subscriptions.",
          ),
        ),
      ),
      custom_data: v.optional(
        v.pipe(
          v.union([CustomDataSchema, v.null()]),
          v.description('Your own structured key-value data.'),
        ),
      ),
      times_used: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            "How many times this discount has been redeemed. Automatically incremented by Paddle.\n\nPaddle counts a usage as a redemption on a checkout, transaction, or subscription. Transactions created for subscription renewals, midcycle changes, and one-time charges aren't considered a redemption.\n\nIncremented when a transaction completes, rather than when a discount is applied to a checkout. See `usage_limit` for how this affects enforcement of the limit.",
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      created_at: v.optional(v.pipe(CreatedAtSchema, v.metadata({ readOnly: true }))),
      updated_at: v.optional(v.pipe(UpdatedAtSchema, v.metadata({ readOnly: true }))),
      discount_group_id: v.optional(
        v.pipe(
          v.union([DiscountGroupIdSchema, v.null()]),
          v.description(
            'Paddle ID for the discount group related to this discount, prefixed with `dsg_`. `null` if not in a discount group.',
          ),
        ),
      ),
      import_meta: v.optional(
        v.pipe(
          v.union([ImportMetaSchema, v.null()]),
          v.description(
            'Import information for this entity. `null` if this entity is not imported.',
          ),
        ),
      ),
    }),
    v.description('Represents a discount entity when creating discounts.'),
  ),
  v.metadata({ ref: 'DiscountCreate' }),
)

export type DiscountCreate = v.InferOutput<typeof DiscountCreateSchema>

export const DiscountIncludeEnumSchema = v.pipe(
  v.literal('discount_group'),
  v.metadata({ ref: 'DiscountIncludeEnum' }),
)

export type DiscountIncludeEnum = v.InferOutput<typeof DiscountIncludeEnumSchema>

export const DiscountStatusQueryEnumSchema = v.pipe(
  v.pipe(
    v.picklist(['active', 'archived']),
    v.description('Whether this entity can be used in Paddle.'),
  ),
  v.metadata({ ref: 'DiscountStatusQueryEnum' }),
)

export type DiscountStatusQueryEnum = v.InferOutput<typeof DiscountStatusQueryEnumSchema>

export const DiscountModeQueryEnumSchema = v.pipe(
  v.picklist(['standard', 'custom']),
  v.metadata({ ref: 'DiscountModeQueryEnum' }),
)

export type DiscountModeQueryEnum = v.InferOutput<typeof DiscountModeQueryEnumSchema>

export const DiscountIncludesSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(DiscountIdSchema, v.metadata({ readOnly: true })),
      status: v.optional(DiscountStatusSchema, 'active'),
      description: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
        v.description(
          'Short description for this discount for your reference. Not shown to customers.',
        ),
      ),
      enabled_for_checkout: v.pipe(
        v.optional(v.boolean(), true),
        v.description(
          'Whether this discount can be redeemed by customers at checkout (`true`) or not (`false`).',
        ),
      ),
      code: v.pipe(
        v.union([DiscountCodeSchema, v.null()]),
        v.description(
          'Unique code that customers can use to redeem this discount at checkout. Not case-sensitive.',
        ),
      ),
      type: DiscountTypeSchema,
      mode: v.optional(DiscountModeSchema, 'standard'),
      amount: v.pipe(
        v.string(),
        v.description(
          'Amount to discount by. For `percentage` discounts, must be an amount between `0.01` and `100`. For `flat` and `flat_per_seat` discounts, amount in the lowest denomination for a currency.',
        ),
      ),
      currency_code: v.pipe(
        v.union([CurrencyCodeSchema, v.null()]),
        v.description(
          'Supported three-letter ISO 4217 currency code. Required where discount type is `flat` or `flat_per_seat`.',
        ),
      ),
      recur: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'Whether this discount applies for multiple subscription billing periods (`true`) or not (`false`).',
        ),
      ),
      maximum_recurring_intervals: v.pipe(
        v.union([v.pipe(v.number(), v.integer()), v.null()]),
        v.description(
          "Number of subscription billing periods that this discount recurs for. Requires `recur`. `null` if this discount recurs forever.\n\nSubscription renewals, midcycle changes, and one-time charges billed to a subscription aren't considered a redemption. `times_used` is not incremented in these cases.",
        ),
      ),
      usage_limit: v.pipe(
        v.union([v.pipe(v.number(), v.integer()), v.null()]),
        v.description(
          "Maximum number of times this discount can be redeemed. This is an overall limit for this discount, rather than a per-customer limit. `null` if this discount can be redeemed an unlimited amount of times.\n\nPaddle counts a usage as a redemption on a checkout, transaction, or the initial application against a subscription. Transactions created for subscription renewals, midcycle changes, and one-time charges aren't considered a redemption.\n\nPaddle checks this limit when a discount is applied to a checkout or transaction, comparing it against `times_used` at that moment. As `times_used` only increments when a transaction completes, checkouts that are open at the same time can each pass this check, so in some cases a discount may be redeemed more times than this limit allows.",
        ),
      ),
      restrict_to: v.pipe(
        v.union([v.array(DiscountRestrictToSchema), v.null()]),
        v.description(
          'Product or price IDs that this discount is for. When including a product ID, all prices for that product can be discounted. `null` if this discount applies to all products and prices.',
        ),
      ),
      expires_at: v.pipe(
        v.union([TimestampSchema, v.null()]),
        v.description(
          "RFC 3339 datetime string of when this discount expires. Discount can no longer be redeemed after this date has elapsed. `null` if this discount can be redeemed forever.\n\nExpired discounts can't be redeemed against transactions or checkouts, but can be applied when updating subscriptions.",
        ),
      ),
      custom_data: v.union([CustomDataSchema, v.null()]),
      times_used: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          "How many times this discount has been redeemed. Automatically incremented by Paddle.\n\nPaddle counts a usage as a redemption on a checkout, transaction, or subscription. Transactions created for subscription renewals, midcycle changes, and one-time charges aren't considered a redemption.\n\nIncremented when a transaction completes, rather than when a discount is applied to a checkout. See `usage_limit` for how this affects enforcement of the limit.",
        ),
        v.metadata({ readOnly: true }),
      ),
      discount_group_id: v.pipe(
        v.union([DiscountGroupIdSchema, v.null()]),
        v.description(
          'Paddle ID for the discount group related to this discount, prefixed with `dsg_`. `null` if not in a discount group.',
        ),
      ),
      created_at: v.pipe(CreatedAtSchema, v.metadata({ readOnly: true })),
      updated_at: v.pipe(UpdatedAtSchema, v.metadata({ readOnly: true })),
      import_meta: v.pipe(
        v.union([ImportMetaSchema, v.null()]),
        v.description('Import information for this entity. `null` if this entity is not imported.'),
      ),
      discount_group: v.optional(
        v.pipe(
          DiscountGroupSchema,
          v.description(
            'Discount group for this discount. Returned when the `include` parameter is used with the `discount_group` value and the discount has a `discount_group_id`.',
          ),
        ),
      ),
    }),
    v.description('Represents a discount entity with included entities.'),
  ),
  v.metadata({ ref: 'DiscountIncludes' }),
)

export type DiscountIncludes = v.InferOutput<typeof DiscountIncludesSchema>

export const DiscountSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(DiscountIdSchema, v.metadata({ readOnly: true })),
      status: v.optional(DiscountStatusSchema, 'active'),
      description: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
        v.description(
          'Short description for this discount for your reference. Not shown to customers.',
        ),
      ),
      enabled_for_checkout: v.pipe(
        v.optional(v.boolean(), true),
        v.description(
          'Whether this discount can be redeemed by customers at checkout (`true`) or not (`false`).',
        ),
      ),
      code: v.pipe(
        v.union([DiscountCodeSchema, v.null()]),
        v.description(
          'Unique code that customers can use to redeem this discount at checkout. Not case-sensitive.',
        ),
      ),
      type: DiscountTypeSchema,
      mode: v.optional(DiscountModeSchema, 'standard'),
      amount: v.pipe(
        v.string(),
        v.description(
          'Amount to discount by. For `percentage` discounts, must be an amount between `0.01` and `100`. For `flat` and `flat_per_seat` discounts, amount in the lowest denomination for a currency.',
        ),
      ),
      currency_code: v.pipe(
        v.union([CurrencyCodeSchema, v.null()]),
        v.description(
          'Supported three-letter ISO 4217 currency code. Required where discount type is `flat` or `flat_per_seat`.',
        ),
      ),
      recur: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'Whether this discount applies for multiple subscription billing periods (`true`) or not (`false`).',
        ),
      ),
      maximum_recurring_intervals: v.pipe(
        v.union([v.pipe(v.number(), v.integer()), v.null()]),
        v.description(
          "Number of subscription billing periods that this discount recurs for. Requires `recur`. `null` if this discount recurs forever.\n\nSubscription renewals, midcycle changes, and one-time charges billed to a subscription aren't considered a redemption. `times_used` is not incremented in these cases.",
        ),
      ),
      usage_limit: v.pipe(
        v.union([v.pipe(v.number(), v.integer()), v.null()]),
        v.description(
          "Maximum number of times this discount can be redeemed. This is an overall limit for this discount, rather than a per-customer limit. `null` if this discount can be redeemed an unlimited amount of times.\n\nPaddle counts a usage as a redemption on a checkout, transaction, or the initial application against a subscription. Transactions created for subscription renewals, midcycle changes, and one-time charges aren't considered a redemption.\n\nPaddle checks this limit when a discount is applied to a checkout or transaction, comparing it against `times_used` at that moment. As `times_used` only increments when a transaction completes, checkouts that are open at the same time can each pass this check, so in some cases a discount may be redeemed more times than this limit allows.",
        ),
      ),
      restrict_to: v.pipe(
        v.union([v.array(DiscountRestrictToSchema), v.null()]),
        v.description(
          'Product or price IDs that this discount is for. When including a product ID, all prices for that product can be discounted. `null` if this discount applies to all products and prices.',
        ),
      ),
      expires_at: v.pipe(
        v.union([TimestampSchema, v.null()]),
        v.description(
          "RFC 3339 datetime string of when this discount expires. Discount can no longer be redeemed after this date has elapsed. `null` if this discount can be redeemed forever.\n\nExpired discounts can't be redeemed against transactions or checkouts, but can be applied when updating subscriptions.",
        ),
      ),
      custom_data: v.union([CustomDataSchema, v.null()]),
      times_used: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          "How many times this discount has been redeemed. Automatically incremented by Paddle.\n\nPaddle counts a usage as a redemption on a checkout, transaction, or subscription. Transactions created for subscription renewals, midcycle changes, and one-time charges aren't considered a redemption.\n\nIncremented when a transaction completes, rather than when a discount is applied to a checkout. See `usage_limit` for how this affects enforcement of the limit.",
        ),
        v.metadata({ readOnly: true }),
      ),
      discount_group_id: v.pipe(
        v.union([DiscountGroupIdSchema, v.null()]),
        v.description(
          'Paddle ID for the discount group related to this discount, prefixed with `dsg_`. `null` if not in a discount group.',
        ),
      ),
      created_at: v.pipe(CreatedAtSchema, v.metadata({ readOnly: true })),
      updated_at: v.pipe(UpdatedAtSchema, v.metadata({ readOnly: true })),
      import_meta: v.pipe(
        v.union([ImportMetaSchema, v.null()]),
        v.description('Import information for this entity. `null` if this entity is not imported.'),
      ),
    }),
    v.description('Represents a discount entity.'),
  ),
  v.metadata({ ref: 'Discount' }),
)

export type Discount = v.InferOutput<typeof DiscountSchema>

export const DiscountUpdateSchema = v.pipe(
  v.pipe(
    v.strictObject({
      id: v.optional(v.pipe(DiscountIdSchema, v.metadata({ readOnly: true }))),
      status: v.optional(DiscountStatusSchema),
      description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
          v.description(
            'Short description for this discount for your reference. Not shown to customers.',
          ),
        ),
      ),
      enabled_for_checkout: v.pipe(
        v.optional(v.boolean(), true),
        v.description(
          'Whether this discount can be redeemed by customers at checkout (`true`) or not (`false`).',
        ),
      ),
      code: v.optional(
        v.pipe(
          v.union([DiscountCodeSchema, v.null()]),
          v.description(
            'Unique code that customers can use to redeem this discount at checkout. Not case-sensitive.',
          ),
        ),
      ),
      type: v.optional(
        v.pipe(
          DiscountTypeSchema,
          v.description(
            'Type of discount. Determines how this discount impacts the checkout or transaction total.',
          ),
        ),
      ),
      mode: v.pipe(
        v.optional(DiscountModeSchema, 'standard'),
        v.description(
          'Discount mode. Standard discounts are considered part of your catalog and are shown in the Paddle dashboard.',
        ),
      ),
      amount: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Amount to discount by. For `percentage` discounts, must be an amount between `0.01` and `100`. For `flat` and `flat_per_seat` discounts, amount in the lowest denomination for a currency.',
          ),
        ),
      ),
      currency_code: v.optional(
        v.pipe(
          v.union([CurrencyCodeSchema, v.null()]),
          v.description(
            'Supported three-letter ISO 4217 currency code. Required where discount type is `flat` or `flat_per_seat`.',
          ),
        ),
      ),
      recur: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'Whether this discount applies for multiple subscription billing periods (`true`) or not (`false`).',
        ),
      ),
      maximum_recurring_intervals: v.optional(
        v.pipe(
          v.union([v.pipe(v.number(), v.integer()), v.null()]),
          v.description(
            "Number of subscription billing periods that this discount recurs for. Requires `recur`. `null` if this discount recurs forever.\n\nSubscription renewals, midcycle changes, and one-time charges billed to a subscription aren't considered a redemption. `times_used` is not incremented in these cases.",
          ),
        ),
      ),
      usage_limit: v.optional(
        v.pipe(
          v.union([v.pipe(v.number(), v.integer()), v.null()]),
          v.description(
            "Maximum number of times this discount can be redeemed. This is an overall limit for this discount, rather than a per-customer limit. `null` if this discount can be redeemed an unlimited amount of times.\n\nPaddle counts a usage as a redemption on a checkout, transaction, or the initial application against a subscription. Transactions created for subscription renewals, midcycle changes, and one-time charges aren't considered a redemption.\n\nPaddle checks this limit when a discount is applied to a checkout or transaction, comparing it against `times_used` at that moment. As `times_used` only increments when a transaction completes, checkouts that are open at the same time can each pass this check, so in some cases a discount may be redeemed more times than this limit allows.",
          ),
        ),
      ),
      restrict_to: v.optional(
        v.pipe(
          v.union([v.array(DiscountRestrictToSchema), v.null()]),
          v.description(
            'Product or price IDs that this discount is for. When including a product ID, all prices for that product can be discounted. `null` if this discount applies to all products and prices.',
          ),
        ),
      ),
      expires_at: v.optional(
        v.pipe(
          v.union([TimestampSchema, v.null()]),
          v.description(
            "RFC 3339 datetime string of when this discount expires. Discount can no longer be redeemed after this date has elapsed. `null` if this discount can be redeemed forever.\n\nExpired discounts can't be redeemed against transactions or checkouts, but can be applied when updating subscriptions.",
          ),
        ),
      ),
      custom_data: v.optional(
        v.pipe(
          v.union([CustomDataSchema, v.null()]),
          v.description('Your own structured key-value data.'),
        ),
      ),
      times_used: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            "How many times this discount has been redeemed. Automatically incremented by Paddle.\n\nPaddle counts a usage as a redemption on a checkout, transaction, or subscription. Transactions created for subscription renewals, midcycle changes, and one-time charges aren't considered a redemption.\n\nIncremented when a transaction completes, rather than when a discount is applied to a checkout. See `usage_limit` for how this affects enforcement of the limit.",
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      created_at: v.optional(v.pipe(CreatedAtSchema, v.metadata({ readOnly: true }))),
      updated_at: v.optional(v.pipe(UpdatedAtSchema, v.metadata({ readOnly: true }))),
      discount_group_id: v.optional(
        v.pipe(
          v.union([DiscountGroupIdSchema, v.null()]),
          v.description(
            'Paddle ID for the discount group related to this discount, prefixed with `dsg_`. `null` if not in a discount group.',
          ),
        ),
      ),
      import_meta: v.optional(
        v.pipe(
          v.union([ImportMetaSchema, v.null()]),
          v.description(
            'Import information for this entity. `null` if this entity is not imported.',
          ),
        ),
      ),
    }),
    v.description('Represents a discount entity when updating discounts.'),
  ),
  v.metadata({ ref: 'DiscountUpdate' }),
)

export type DiscountUpdate = v.InferOutput<typeof DiscountUpdateSchema>

export const EventTypeNameSchema = v.pipe(
  v.pipe(
    v.picklist([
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
    ]),
    v.description('Type of event sent by Paddle, in the format `entity.event_type`.'),
  ),
  v.metadata({ ref: 'EventTypeName' }),
)

export type EventTypeName = v.InferOutput<typeof EventTypeNameSchema>

export const EventTypeSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(EventTypeNameSchema, v.metadata({ readOnly: true })),
      description: v.pipe(
        v.string(),
        v.description('Short description of this event type.'),
        v.metadata({
          examples: ['The subscription.created alert is fired when a new subscription is created.'],
          readOnly: true,
        }),
      ),
      group: v.pipe(
        v.string(),
        v.description(
          'Group for this event type. Typically the entity that this event relates to.',
        ),
        v.metadata({ examples: ['Subscriptions'], readOnly: true }),
      ),
      available_versions: v.pipe(
        v.array(v.pipe(v.number(), v.integer())),
        v.description('List of API versions that this event type supports.'),
        v.metadata({ readOnly: true }),
      ),
    }),
    v.description('Represents an event type.'),
  ),
  v.metadata({ ref: 'EventType' }),
)

export type EventType = v.InferOutput<typeof EventTypeSchema>

export const EventDataSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.partial(v.looseObject({})),
      v.check((input) =>
        Object.values(input).every((value) => v.safeParse(v.any(), value).success),
      ),
    ),
    v.description('New or changed entity.'),
    v.metadata({ readOnly: true }),
  ),
  v.metadata({ ref: 'EventData' }),
)

export type EventData = v.InferOutput<typeof EventDataSchema>

export const EventSchema = v.pipe(
  v.pipe(
    v.object({
      event_id: v.pipe(EventIdSchema, v.metadata({ readOnly: true })),
      event_type: v.pipe(EventTypeNameSchema, v.metadata({ readOnly: true })),
      occurred_at: v.pipe(
        TimestampSchema,
        v.description('RFC 3339 datetime string of when this event occurred.'),
        v.metadata({ readOnly: true }),
      ),
      data: v.pipe(
        EventDataSchema,
        v.description('New or changed entity.'),
        v.metadata({ readOnly: true }),
      ),
    }),
    v.description('Represents an event entity.'),
  ),
  v.metadata({ ref: 'Event' }),
)

export type Event = v.InferOutput<typeof EventSchema>

export const AddressPreviewSchema = v.pipe(
  v.pipe(
    v.object({
      postal_code: v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'ZIP or postal code of this address. Include for more accurate tax calculations.',
        ),
        v.metadata({ examples: ['11105-1803'] }),
      ),
      country_code: v.pipe(
        CountryCodeSchema,
        v.description('Supported two-letter ISO 3166-1 alpha-2 country code for this address.'),
      ),
    }),
    v.description('Represents an address entity when previewing addresses.'),
  ),
  v.metadata({ ref: 'AddressPreview' }),
)

export type AddressPreview = v.InferOutput<typeof AddressPreviewSchema>

export const PriceTrialDurationCreateSchema = v.pipe(
  v.object({
    interval: v.pipe(DurationIntervalSchema, v.description('Unit of time.')),
    frequency: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1)),
      v.description('Amount of time.'),
    ),
    requires_payment_method: v.optional(PriceRequiresPaymentMethodSchema, true),
    unit_price: v.optional(
      v.pipe(
        v.union([MoneyOptionalCurrencySchema, v.null()]),
        v.description(
          'Trial price. Customers are billed this amount for the duration of the trial period. Applies to all customers except those in countries with `unit_price_overrides`. If `null`, customers are not charged during the trial.',
        ),
      ),
    ),
    unit_price_overrides: v.optional(
      v.pipe(
        v.pipe(v.array(PriceTrialUnitPriceOverrideSchema), v.maxLength(250)),
        v.description(
          'List of unit price overrides for trial pricing. Use to override base trial price with a custom trial price and currency for a country or group of countries.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'PriceTrialDurationCreate' }),
)

export type PriceTrialDurationCreate = v.InferOutput<typeof PriceTrialDurationCreateSchema>

export const TransactionPriceCreateWithProductIdSchema = v.pipe(
  v.object({
    description: v.pipe(
      v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(500)),
      v.description(
        'Internal description for this price, not shown to customers. Typically notes for your team.',
      ),
    ),
    name: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'Name of this price, shown to customers at checkout and on invoices. Typically describes how often the related product bills.',
        ),
      ),
    ),
    billing_cycle: v.optional(
      v.pipe(
        v.union([DurationSchema, v.null()]),
        v.description(
          'How often this price should be charged. `null` if price is non-recurring (one-time).',
        ),
      ),
    ),
    trial_period: v.optional(
      v.pipe(
        v.union([PriceTrialDurationCreateSchema, v.null()]),
        v.description(
          'Trial period for the product related to this price. The billing cycle begins once the trial period is over. `null` for no trial period. Requires `billing_cycle`.',
        ),
      ),
    ),
    tax_mode: v.optional(TaxModeSchema, 'account_setting'),
    unit_price: v.pipe(
      MoneySchema,
      v.description(
        'Base price. This price applies to all customers, except for customers located in countries where you have `unit_price_overrides`.',
      ),
    ),
    unit_price_overrides: v.optional(
      v.pipe(
        v.pipe(v.array(UnitPriceOverrideSchema), v.maxLength(250)),
        v.description(
          'List of unit price overrides. Use to override the base price with a custom price and currency for a country or group of countries.',
        ),
      ),
    ),
    quantity: v.optional(
      v.pipe(
        PriceQuantitySchema,
        v.description(
          'Limits on how many times the related product can be purchased at this price. Useful for discount campaigns. If omitted, defaults to 1-100.',
        ),
      ),
    ),
    custom_data: v.optional(
      v.pipe(
        v.union([CustomDataSchema, v.null()]),
        v.description('Your own structured key-value data.'),
      ),
    ),
    product_id: v.pipe(
      ProductIdSchema,
      v.description('Paddle ID for the product that this price is for, prefixed with `pro_`.'),
    ),
  }),
  v.metadata({ ref: 'TransactionPriceCreateWithProductId' }),
)

export type TransactionPriceCreateWithProductId = v.InferOutput<
  typeof TransactionPriceCreateWithProductIdSchema
>

export const IpAddressResponseDataSchema = v.pipe(
  v.object({
    ipv4_cidrs: v.pipe(v.array(v.string()), v.description('List of Paddle IPv4 CIDRs.')),
  }),
  v.metadata({ ref: 'IpAddressResponseData' }),
)

export type IpAddressResponseData = v.InferOutput<typeof IpAddressResponseDataSchema>

export const IpAddressResponseSchema = v.pipe(
  v.object({ data: IpAddressResponseDataSchema, meta: MetaSchema }),
  v.metadata({ ref: 'IpAddressResponse' }),
)

export type IpAddressResponse = v.InferOutput<typeof IpAddressResponseSchema>

export const MetricEntitySchema = v.pipe(
  v.pipe(
    v.picklist([
      'transactions.completed',
      'adjustments.refunds',
      'adjustments.chargebacks',
      'checkouts',
      'subscriptions',
    ]),
    v.description(
      "Entity name for a queryable Explore metric. Pass it as the `entity` when you query.\n\n`subscriptions` isn't available in sandbox, where it's treated as `unknown_entity`.",
    ),
  ),
  v.metadata({ ref: 'MetricEntity' }),
)

export type MetricEntity = v.InferOutput<typeof MetricEntitySchema>

export const MetricsBucketIntervalSchema = v.pipe(
  v.pipe(
    v.picklist(['day', 'week', 'month']),
    v.description(
      'Interval that a metric query is bucketed by. Buckets are UTC, and weeks start on Monday.',
    ),
  ),
  v.metadata({ ref: 'MetricsBucketInterval' }),
)

export type MetricsBucketInterval = v.InferOutput<typeof MetricsBucketIntervalSchema>

export const MetricEntityTimeDimensionSchema = v.pipe(
  v.pipe(
    v.object({
      intervals: v.pipe(
        v.array(MetricsBucketIntervalSchema),
        v.description("Allowed grouping intervals for the metric's time dimension."),
      ),
      max_lookback_days: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Maximum supported look-back window, in days, when querying this metric.'),
        v.metadata({ examples: [1096] }),
      ),
    }),
    v.description("The metric's time axis and the bucketing it allows when querying."),
  ),
  v.metadata({ ref: 'MetricEntityTimeDimension' }),
)

export type MetricEntityTimeDimension = v.InferOutput<typeof MetricEntityTimeDimensionSchema>

export const MetricsFieldTypeSchema = v.pipe(
  v.pipe(
    v.picklist(['string', 'integer', 'decimal', 'currency']),
    v.description(
      'Value type of a metrics field, whether a dimension or a measure. Numeric values are returned as strings to preserve precision.',
    ),
  ),
  v.metadata({ ref: 'MetricsFieldType' }),
)

export type MetricsFieldType = v.InferOutput<typeof MetricsFieldTypeSchema>

export const MetricsFilterOperatorSchema = v.pipe(
  v.pipe(
    v.literal('in'),
    v.description(
      "Filter operator for a metric query. Each entity lists the operators valid for each dimension, and an operator that isn't valid for a field returns `invalid_operator`. Only `in` is supported.",
    ),
  ),
  v.metadata({ ref: 'MetricsFilterOperator' }),
)

export type MetricsFilterOperator = v.InferOutput<typeof MetricsFilterOperatorSchema>

export const MetricEntityDimensionSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Dimension identifier.'),
        v.metadata({ examples: ['country'] }),
      ),
      type: v.pipe(MetricsFieldTypeSchema, v.description('Value type for the dimension.')),
      filter_ops: v.pipe(
        v.array(MetricsFilterOperatorSchema),
        v.description('Filter operators supported for this dimension.'),
      ),
      multi_valued: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'Whether the dimension can hold more than one value per record. When `true`, a single record can appear under more than one value, so a breakdown on this dimension can total more than the figure with no breakdown applied. `false` if omitted.',
        ),
      ),
    }),
    v.description('A dimension field available to group and filter a metric by.'),
  ),
  v.metadata({ ref: 'MetricEntityDimension' }),
)

export type MetricEntityDimension = v.InferOutput<typeof MetricEntityDimensionSchema>

export const MetricsAggregationSchema = v.pipe(
  v.pipe(
    v.picklist(['count', 'count_distinct', 'sum']),
    v.description(
      "Aggregation applied to a measure field. Each entity defines which aggregations are allowed for each field. An aggregation that isn't allowed returns `invalid_aggregation`.",
    ),
  ),
  v.metadata({ ref: 'MetricsAggregation' }),
)

export type MetricsAggregation = v.InferOutput<typeof MetricsAggregationSchema>

export const MetricEntityMeasureSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Measure identifier.'),
        v.metadata({ examples: ['gross_revenue'] }),
      ),
      type: v.pipe(MetricsFieldTypeSchema, v.description('Value type for the measure.')),
      aggs: v.pipe(
        v.union([v.array(MetricsAggregationSchema), v.null()]),
        v.description(
          'Allowed aggregations for this measure. `null` means the field is returned as-is and cannot be aggregated.',
        ),
      ),
    }),
    v.description('A measure field you can select and aggregate when querying this entity.'),
  ),
  v.metadata({ ref: 'MetricEntityMeasure' }),
)

export type MetricEntityMeasure = v.InferOutput<typeof MetricEntityMeasureSchema>

export const MetricEntityDefinitionSchema = v.pipe(
  v.pipe(
    v.object({
      entity: v.pipe(
        MetricEntitySchema,
        v.description('Entity name for this metric. Pass it as the `entity` when you query.'),
      ),
      time_dimension: v.pipe(
        MetricEntityTimeDimensionSchema,
        v.description("The metric's time axis and allowed bucketing."),
      ),
      dimensions: v.pipe(
        v.array(MetricEntityDimensionSchema),
        v.description('Dimensions available to group and filter this metric by.'),
      ),
      measures: v.pipe(
        v.array(MetricEntityMeasureSchema),
        v.description('Measures available to select and aggregate.'),
      ),
    }),
    v.description('Metadata describing a single queryable metric entity.'),
  ),
  v.metadata({ ref: 'MetricEntityDefinition' }),
)

export type MetricEntityDefinition = v.InferOutput<typeof MetricEntityDefinitionSchema>

export const MetricsExploreCursorSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      'Base64-encoded pagination cursor returned in `meta.pagination.next`. Send it back unchanged as the `after` query parameter, along with the same request body, to get the next page. A cursor is only valid for the query that produced it. It expires after an hour, extended each time you use it, up to a maximum of 24 hours.',
    ),
  ),
  v.metadata({ ref: 'MetricsExploreCursor' }),
)

export type MetricsExploreCursor = v.InferOutput<typeof MetricsExploreCursorSchema>

export const MetricsExploreFieldDimensionSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description("Dimension identifier. Matches the keys in each series' `dimensions` map."),
        v.metadata({ examples: ['country'] }),
      ),
      type: v.pipe(MetricsFieldTypeSchema, v.description('Value type for the dimension.')),
    }),
    v.description('Describes one dimension field, in the same order as the request `dimensions`.'),
  ),
  v.metadata({ ref: 'MetricsExploreFieldDimension' }),
)

export type MetricsExploreFieldDimension = v.InferOutput<typeof MetricsExploreFieldDimensionSchema>

export const MetricsExploreFieldMeasureSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description(
          "Generated measure name: `{agg}_{field}` (e.g. `sum_gross_revenue`), or just `{field}` for derived measures (e.g. `mrr`, `checkout_conversion`). Matches the keys in each datapoint's `measures` map.",
        ),
        v.metadata({ examples: ['sum_gross_revenue'] }),
      ),
      type: v.pipe(MetricsFieldTypeSchema, v.description('Value type for the measure.')),
      field: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Measure field this column was computed from. Omitted for derived measures.',
          ),
          v.metadata({ examples: ['gross_revenue'] }),
        ),
      ),
      agg: v.optional(
        v.pipe(
          MetricsAggregationSchema,
          v.description(
            "Aggregation applied. Omitted for derived measures (`aggs: null` in the entity's metadata).",
          ),
        ),
      ),
    }),
    v.description('Describes one measure field.'),
  ),
  v.metadata({ ref: 'MetricsExploreFieldMeasure' }),
)

export type MetricsExploreFieldMeasure = v.InferOutput<typeof MetricsExploreFieldMeasureSchema>

export const MetricsExploreFieldsSchema = v.pipe(
  v.pipe(
    v.object({
      dimensions: v.pipe(
        v.array(MetricsExploreFieldDimensionSchema),
        v.description('One entry per requested dimension.'),
      ),
      measures: v.pipe(
        v.array(MetricsExploreFieldMeasureSchema),
        v.description('One entry per requested measure.'),
      ),
    }),
    v.description(
      'Describes the dimension and measure fields in this result, so you can format and parse values without knowing the entity in advance.',
    ),
  ),
  v.metadata({ ref: 'MetricsExploreFields' }),
)

export type MetricsExploreFields = v.InferOutput<typeof MetricsExploreFieldsSchema>

export const MetricsExploreDataPointSchema = v.pipe(
  v.pipe(
    v.object({
      timestamp: v.pipe(
        v.string(),
        v.description(
          'RFC 3339 datetime string or `YYYY-MM-DD` date for the start of this time bucket, in UTC. The Monday for weekly intervals, and the 1st for monthly intervals.',
        ),
        v.metadata({ examples: ['2026-02-01'] }),
      ),
      measures: v.pipe(
        v.pipe(
          v.partial(v.looseObject({})),
          v.check((input) =>
            Object.values(input).every((value) => v.safeParse(v.string(), value).success),
          ),
        ),
        v.description(
          'Measure values for this bucket, keyed by the measure `name` from `fields.measures`. Numeric values are strings to preserve precision.',
        ),
      ),
    }),
    v.description('A single point in a time series: one time bucket and its measure values.'),
  ),
  v.metadata({ ref: 'MetricsExploreDataPoint' }),
)

export type MetricsExploreDataPoint = v.InferOutput<typeof MetricsExploreDataPointSchema>

export const MetricsExploreSeriesSchema = v.pipe(
  v.pipe(
    v.object({
      dimensions: v.pipe(
        v.pipe(
          v.partial(v.looseObject({})),
          v.check((input) =>
            Object.values(input).every((value) => v.safeParse(v.string(), value).success),
          ),
        ),
        v.description(
          'Dimension values for this segment, keyed by a subset of the requested dimensions. Empty for a result with no breakdown applied.',
        ),
      ),
      timeseries: v.pipe(
        v.array(MetricsExploreDataPointSchema),
        v.description(
          'Time series for this segment. One entry per time bucket, ordered chronologically.',
        ),
      ),
    }),
    v.description(
      'One segment (dimension combination) and its full time series. `per_page` caps the number of series, never the number of datapoints within a series.',
    ),
  ),
  v.metadata({ ref: 'MetricsExploreSeries' }),
)

export type MetricsExploreSeries = v.InferOutput<typeof MetricsExploreSeriesSchema>

export const MetricsExploreDataSchema = v.pipe(
  v.pipe(
    v.object({
      entity: v.pipe(
        MetricEntitySchema,
        v.description('Entity name for the metric that was queried.'),
      ),
      interval: v.pipe(
        MetricsBucketIntervalSchema,
        v.description('Time bucketing applied to the result.'),
      ),
      currency_code: v.optional(
        v.pipe(
          CurrencyCodeSchema,
          v.description(
            'Three-letter ISO 4217 currency code for values in the response. Derived from your balance currency. Omitted when the response has no currency values.',
          ),
        ),
      ),
      starts_at: v.pipe(
        TimestampSchema,
        v.description(
          'RFC 3339 datetime string of the start of the queried range, in UTC. Matches the `from` in your request.',
        ),
      ),
      ends_at: v.pipe(
        TimestampSchema,
        v.description(
          "RFC 3339 datetime string of the end of the queried range, in UTC. Matches the `to` in your request, clamped to the current time if it's in the future.",
        ),
      ),
      updated_at: v.pipe(
        TimestampSchema,
        v.description(
          'RFC 3339 datetime string of when the data behind this metric was last refreshed, in UTC. Set automatically by Paddle.',
        ),
      ),
      fields: v.pipe(
        MetricsExploreFieldsSchema,
        v.description('Describes the dimension and measure fields in this result.'),
      ),
      series: v.pipe(
        v.array(MetricsExploreSeriesSchema),
        v.description(
          'One entry per segment (dimension combination), each carrying its full time series. Capped by `per_page`.',
        ),
      ),
    }),
    v.description(
      'Result set for an Explore query: a self-describing schema plus one timeseries per segment, with optional totals.',
    ),
  ),
  v.metadata({ ref: 'MetricsExploreData' }),
)

export type MetricsExploreData = v.InferOutput<typeof MetricsExploreDataSchema>

export const MetricsExplorePaginationSchema = v.pipe(
  v.pipe(
    v.object({
      per_page: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Number of series per page for this response. May differ from the number requested if the requested number is greater than the maximum.',
        ),
      ),
      next: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description(
          'URL for the next page, including the `after` query parameter. Always returned, even when `has_more` is `false`. Re-POST the unchanged query body to this URL. Use `has_more` to decide whether another page exists.',
        ),
      ),
      has_more: v.pipe(v.boolean(), v.description('Whether this response has another page.')),
      estimated_total: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          "Total number of series for this response. Returns the exact count, even when the query's result set was truncated by its 1,000,000 row cap.",
        ),
        v.metadata({ examples: [42] }),
      ),
    }),
    v.description(
      'Pagination state for the list of segments. Because this operation paginates with `POST`, `next` is a URL carrying an `after` query parameter. Send the same request body to it to get the next page.',
    ),
  ),
  v.metadata({ ref: 'MetricsExplorePagination' }),
)

export type MetricsExplorePagination = v.InferOutput<typeof MetricsExplorePaginationSchema>

export const MetricsExplorePaginatedMetaSchema = v.pipe(
  v.pipe(
    v.object({
      request_id: v.pipe(
        v.string(),
        v.description(
          'Unique ID for the request relating to this response. Provide this when contacting Paddle support about a specific request.',
        ),
        v.metadata({ examples: ['b15ec92e-8688-40d4-a04d-f44cbec93355'] }),
      ),
      pagination: MetricsExplorePaginationSchema,
    }),
    v.description('Information about this response.'),
  ),
  v.metadata({ ref: 'MetricsExplorePaginatedMeta' }),
)

export type MetricsExplorePaginatedMeta = v.InferOutput<typeof MetricsExplorePaginatedMetaSchema>

export const MetricsExploreResponseSchema = v.pipe(
  v.pipe(
    v.object({ data: MetricsExploreDataSchema, meta: MetricsExplorePaginatedMetaSchema }),
    v.description('A successful Explore query response: the result set plus pagination metadata.'),
  ),
  v.metadata({ ref: 'MetricsExploreResponse' }),
)

export type MetricsExploreResponse = v.InferOutput<typeof MetricsExploreResponseSchema>

export const MetricsExploreMeasureSchema = v.pipe(
  v.pipe(
    v.object({
      field: v.pipe(
        v.string(),
        v.description('Measure field. An unknown field returns `unknown_field`.'),
        v.metadata({ examples: ['gross_revenue'] }),
      ),
      agg: v.optional(
        v.pipe(
          v.union([MetricsAggregationSchema, v.null()]),
          v.description(
            'Aggregation to apply. Must be allowed for this field, otherwise `invalid_aggregation`. Omit for derived measures.',
          ),
        ),
      ),
    }),
    v.description(
      "A measure to compute: a measure `field`, optionally with the `agg` to apply. Each entity defines which aggregations are allowed for each field. Derived measures (`aggs: null` in the entity's metadata) omit `agg`. Paddle names the returned measure `{agg}_{field}`, or `{field}` for derived measures.",
    ),
  ),
  v.metadata({ ref: 'MetricsExploreMeasure' }),
)

export type MetricsExploreMeasure = v.InferOutput<typeof MetricsExploreMeasureSchema>

export const MetricsExploreFilterSchema = v.pipe(
  v.pipe(
    v.object({
      field: v.pipe(
        v.string(),
        v.description('Dimension field to filter on. An unknown field returns `unknown_field`.'),
        v.metadata({ examples: ['country'] }),
      ),
      op: v.pipe(
        MetricsFilterOperatorSchema,
        v.description(
          'Comparison operator. Must be valid for the field, otherwise `invalid_operator`. Only `in` is supported for now.',
        ),
      ),
      value: v.pipe(
        v.array(v.string()),
        v.description('The array of values to match for the `in` operator.'),
      ),
    }),
    v.description(
      'A filter applied to a dimensional field. With the `in` operator, `value` is the array of values to match.',
    ),
  ),
  v.metadata({ ref: 'MetricsExploreFilter' }),
)

export type MetricsExploreFilter = v.InferOutput<typeof MetricsExploreFilterSchema>

export const MetricsSortDirectionSchema = v.pipe(
  v.pipe(v.picklist(['asc', 'desc']), v.description('Sort direction for a metric ordering.')),
  v.metadata({ ref: 'MetricsSortDirection' }),
)

export type MetricsSortDirection = v.InferOutput<typeof MetricsSortDirectionSchema>

export const MetricsExploreOrderBySchema = v.pipe(
  v.pipe(
    v.object({
      field: v.pipe(
        v.string(),
        v.description('Measure or dimension to order by.'),
        v.metadata({ examples: ['gross_revenue'] }),
      ),
      dir: v.pipe(MetricsSortDirectionSchema, v.description('Sort direction.')),
    }),
    v.description(
      'An `order_by` entry. Sorts by a measure or a dimension. No field may be repeated.',
    ),
  ),
  v.metadata({ ref: 'MetricsExploreOrderBy' }),
)

export type MetricsExploreOrderBy = v.InferOutput<typeof MetricsExploreOrderBySchema>

export const MetricsExploreRequestSchema = v.pipe(
  v.pipe(
    v.object({
      entity: v.pipe(
        MetricEntitySchema,
        v.description(
          'Entity name for the metric to query. One metric per request. An unknown value, including `subscriptions` in sandbox, returns `unknown_entity`.',
        ),
      ),
      from: v.pipe(
        v.string(),
        v.description(
          "RFC 3339 datetime string or `YYYY-MM-DD` date for the start of the range, interpreted at 00:00 UTC. Inclusive. Must be within the metric's `max_lookback_days`, otherwise Paddle returns `max_lookback_exceeded`.",
        ),
        v.metadata({ examples: ['2026-01-01'] }),
      ),
      to: v.pipe(
        v.string(),
        v.description(
          'RFC 3339 datetime string or `YYYY-MM-DD` date for the end of the range, interpreted at 00:00 UTC. Exclusive. Clamped to the current time if in the future.',
        ),
        v.metadata({ examples: ['2026-04-01'] }),
      ),
      measures: v.pipe(
        v.pipe(v.array(MetricsExploreMeasureSchema), v.minLength(1)),
        v.description('One or more measures to compute.'),
      ),
      interval: v.pipe(
        v.optional(MetricsBucketIntervalSchema, 'month'),
        v.description(
          'Interval that results are bucketed by. Every query is bucketed, so each entry in `timeseries` carries a `timestamp`.',
        ),
      ),
      dimensions: v.pipe(
        v.optional(
          v.pipe(
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
          [],
        ),
        v.description(
          "Dimensions to group results by. Each combination of values returns as a segment. `timestamp` is implied by `interval`, so don't include it here.",
        ),
      ),
      filters: v.pipe(
        v.optional(v.array(MetricsExploreFilterSchema), []),
        v.description(
          'Filters to narrow results by dimension. Multiple filters are combined, so results must match all of them.',
        ),
      ),
      order_by: v.optional(
        v.pipe(
          v.array(MetricsExploreOrderBySchema),
          v.description(
            'Ordering. Required when you pass `dimensions`, because it decides which segments land on the page. Omitting it on a query with dimensions returns `invalid_field`.',
          ),
        ),
      ),
      per_page: v.pipe(
        v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)), 5),
        v.description(
          'Number of segments returned per page, not datapoints. Each segment carries its complete timeseries. Paddle returns the maximum if you request more, so check `meta.pagination.per_page` to see how many came back. A page can hold at most 10,000 datapoints (`per_page` multiplied by the time buckets in your range), otherwise Paddle returns `too_many_datapoints`.\n\nDefault: `5`; Maximum: `50`.',
        ),
      ),
    }),
    v.description(
      'A JSON query against a single metric entity. Results are automatically scoped to your account.',
    ),
  ),
  v.metadata({ ref: 'MetricsExploreRequest' }),
)

export type MetricsExploreRequest = v.InferOutput<typeof MetricsExploreRequestSchema>

export const MetricsIntervalSchema = v.pipe(
  v.pipe(v.literal('day'), v.description('Time granularity for the datapoints.')),
  v.metadata({ ref: 'MetricsInterval' }),
)

export type MetricsInterval = v.InferOutput<typeof MetricsIntervalSchema>

export const MetricsTimeseriesMonthlyRecurringRevenueDatapointSchema = v.pipe(
  v.pipe(
    v.object({
      timestamp: v.pipe(
        TimestampSchema,
        v.description('RFC 3339 datetime string for this datapoint.'),
      ),
      amount: v.pipe(
        v.string(),
        v.description('Amount for this datapoint in the lowest denomination for a currency.'),
        v.metadata({ examples: ['391308'] }),
      ),
    }),
    v.description(
      'A single datapoint in a monthly recurring revenue metrics timeseries. Used by both MRR and MRR change endpoints.',
    ),
  ),
  v.metadata({ ref: 'MetricsTimeseriesMonthlyRecurringRevenueDatapoint' }),
)

export type MetricsTimeseriesMonthlyRecurringRevenueDatapoint = v.InferOutput<
  typeof MetricsTimeseriesMonthlyRecurringRevenueDatapointSchema
>

export const MetricsTimeseriesMonthlyRecurringRevenueSchema = v.pipe(
  v.pipe(
    v.object({
      currency_code: v.pipe(
        CurrencyCodeSchema,
        v.description(
          'Supported three-letter ISO 4217 currency code for this metric. Returned in your primary balance currency, converted using the exchange rate at the time of each transaction. If your primary balance currency changes, amounts continue to be returned in the previous currency until the next payout period begins.',
        ),
      ),
      timeseries: v.pipe(
        v.array(MetricsTimeseriesMonthlyRecurringRevenueDatapointSchema),
        v.description('Array of datapoints. Empty if `to` and `from` are the same.'),
      ),
      starts_at: v.pipe(
        TimestampSchema,
        v.description('RFC 3339 datetime string for when this timeseries starts (inclusive).'),
      ),
      ends_at: v.pipe(
        TimestampSchema,
        v.description('RFC 3339 datetime string for when this timeseries ends (exclusive).'),
      ),
      interval: v.pipe(MetricsIntervalSchema, v.description('Granularity for this timeseries.')),
      updated_at: v.pipe(
        UpdatedAtSchema,
        v.description(
          'RFC 3339 datetime string of the last successful data refresh for this metric.',
        ),
      ),
    }),
    v.description('Monthly recurring revenue metrics timeseries with amount for each datapoint.'),
  ),
  v.metadata({ ref: 'MetricsTimeseriesMonthlyRecurringRevenue' }),
)

export type MetricsTimeseriesMonthlyRecurringRevenue = v.InferOutput<
  typeof MetricsTimeseriesMonthlyRecurringRevenueSchema
>

export const MetricsTimeseriesActiveSubscribersDatapointSchema = v.pipe(
  v.pipe(
    v.object({
      timestamp: v.pipe(
        TimestampSchema,
        v.description('RFC 3339 datetime string for this datapoint.'),
      ),
      count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of active subscribers for this datapoint.'),
        v.metadata({ examples: [20] }),
      ),
    }),
    v.description('A single datapoint in an active subscribers metrics timeseries.'),
  ),
  v.metadata({ ref: 'MetricsTimeseriesActiveSubscribersDatapoint' }),
)

export type MetricsTimeseriesActiveSubscribersDatapoint = v.InferOutput<
  typeof MetricsTimeseriesActiveSubscribersDatapointSchema
>

export const MetricsTimeseriesActiveSubscribersSchema = v.pipe(
  v.pipe(
    v.object({
      timeseries: v.pipe(
        v.array(MetricsTimeseriesActiveSubscribersDatapointSchema),
        v.description('Array of datapoints. Empty if `to` and `from` are the same.'),
      ),
      starts_at: v.pipe(
        TimestampSchema,
        v.description('RFC 3339 datetime string for when this timeseries starts (inclusive).'),
      ),
      ends_at: v.pipe(
        TimestampSchema,
        v.description('RFC 3339 datetime string for when this timeseries ends (exclusive).'),
      ),
      interval: v.pipe(MetricsIntervalSchema, v.description('Granularity for this timeseries.')),
      updated_at: v.pipe(
        UpdatedAtSchema,
        v.description(
          'RFC 3339 datetime string of the last successful data refresh for this metric.',
        ),
      ),
    }),
    v.description('Active subscribers metrics timeseries with count for each datapoint.'),
  ),
  v.metadata({ ref: 'MetricsTimeseriesActiveSubscribers' }),
)

export type MetricsTimeseriesActiveSubscribers = v.InferOutput<
  typeof MetricsTimeseriesActiveSubscribersSchema
>

export const MetricsTimeseriesMonthlyRecurringRevenueChangeSchema = v.pipe(
  v.pipe(
    v.object({
      currency_code: v.pipe(
        CurrencyCodeSchema,
        v.description(
          'Supported three-letter ISO 4217 currency code for this metric. Returned in your primary balance currency, converted using the exchange rate at the time of each transaction. If your primary balance currency changes, amounts continue to be returned in the previous currency until the next payout period begins.',
        ),
      ),
      timeseries: v.pipe(
        v.array(MetricsTimeseriesMonthlyRecurringRevenueDatapointSchema),
        v.description('Array of datapoints. Empty if `to` and `from` are the same.'),
      ),
      starts_at: v.pipe(
        TimestampSchema,
        v.description('RFC 3339 datetime string for when this timeseries starts (inclusive).'),
      ),
      ends_at: v.pipe(
        TimestampSchema,
        v.description('RFC 3339 datetime string for when this timeseries ends (exclusive).'),
      ),
      interval: v.pipe(MetricsIntervalSchema, v.description('Granularity for this timeseries.')),
      updated_at: v.pipe(
        UpdatedAtSchema,
        v.description(
          'RFC 3339 datetime string of the last successful data refresh for this metric.',
        ),
      ),
    }),
    v.description(
      'Monthly recurring revenue change metrics timeseries with amount for each datapoint.',
    ),
  ),
  v.metadata({ ref: 'MetricsTimeseriesMonthlyRecurringRevenueChange' }),
)

export type MetricsTimeseriesMonthlyRecurringRevenueChange = v.InferOutput<
  typeof MetricsTimeseriesMonthlyRecurringRevenueChangeSchema
>

export const MetricsTimeseriesRevenueDatapointSchema = v.pipe(
  v.pipe(
    v.object({
      timestamp: v.pipe(
        TimestampSchema,
        v.description('RFC 3339 datetime string for this datapoint.'),
      ),
      amount: v.pipe(
        v.string(),
        v.description('Amount for this datapoint in the lowest denomination for a currency.'),
        v.metadata({ examples: ['391308'] }),
      ),
      count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of transactions for this datapoint.'),
        v.metadata({ examples: [65] }),
      ),
    }),
    v.description('A single datapoint in a revenue metrics timeseries.'),
  ),
  v.metadata({ ref: 'MetricsTimeseriesRevenueDatapoint' }),
)

export type MetricsTimeseriesRevenueDatapoint = v.InferOutput<
  typeof MetricsTimeseriesRevenueDatapointSchema
>

export const MetricsTimeseriesRevenueSchema = v.pipe(
  v.pipe(
    v.object({
      currency_code: v.pipe(
        CurrencyCodeSchema,
        v.description(
          'Supported three-letter ISO 4217 currency code for this metric. Returned in your primary balance currency, converted using the current exchange rate.',
        ),
      ),
      timeseries: v.pipe(
        v.array(MetricsTimeseriesRevenueDatapointSchema),
        v.description('Array of datapoints. Empty if `to` and `from` are the same.'),
      ),
      starts_at: v.pipe(
        TimestampSchema,
        v.description('RFC 3339 datetime string for when this timeseries starts (inclusive).'),
      ),
      ends_at: v.pipe(
        TimestampSchema,
        v.description('RFC 3339 datetime string for when this timeseries ends (exclusive).'),
      ),
      interval: v.pipe(MetricsIntervalSchema, v.description('Granularity for this timeseries.')),
      updated_at: v.pipe(
        UpdatedAtSchema,
        v.description(
          'RFC 3339 datetime string of the last successful data refresh for this metric.',
        ),
      ),
    }),
    v.description(
      'Revenue metrics timeseries with amount and transaction count for each datapoint.',
    ),
  ),
  v.metadata({ ref: 'MetricsTimeseriesRevenue' }),
)

export type MetricsTimeseriesRevenue = v.InferOutput<typeof MetricsTimeseriesRevenueSchema>

export const MetricsTimeseriesRefundsDatapointSchema = v.pipe(
  v.pipe(
    v.object({
      timestamp: v.pipe(
        TimestampSchema,
        v.description('RFC 3339 datetime string for this datapoint.'),
      ),
      amount: v.pipe(
        v.string(),
        v.description('Amount for this datapoint in the lowest denomination for a currency.'),
        v.metadata({ examples: ['0'] }),
      ),
    }),
    v.description('A single datapoint in a refund metrics timeseries.'),
  ),
  v.metadata({ ref: 'MetricsTimeseriesRefundsDatapoint' }),
)

export type MetricsTimeseriesRefundsDatapoint = v.InferOutput<
  typeof MetricsTimeseriesRefundsDatapointSchema
>

export const MetricsTimeseriesRefundsSchema = v.pipe(
  v.pipe(
    v.object({
      currency_code: v.pipe(
        CurrencyCodeSchema,
        v.description(
          'Supported three-letter ISO 4217 currency code for this metric. Returned in your primary balance currency, converted using the current exchange rate.',
        ),
      ),
      timeseries: v.pipe(
        v.array(MetricsTimeseriesRefundsDatapointSchema),
        v.description('Array of datapoints. Empty if `to` and `from` are the same.'),
      ),
      starts_at: v.pipe(
        TimestampSchema,
        v.description('RFC 3339 datetime string for when this timeseries starts (inclusive).'),
      ),
      ends_at: v.pipe(
        TimestampSchema,
        v.description('RFC 3339 datetime string for when this timeseries ends (exclusive).'),
      ),
      interval: v.pipe(MetricsIntervalSchema, v.description('Granularity for this timeseries.')),
      updated_at: v.pipe(
        UpdatedAtSchema,
        v.description(
          'RFC 3339 datetime string of the last successful data refresh for this metric.',
        ),
      ),
    }),
    v.description('Refund metrics timeseries with amount for each datapoint.'),
  ),
  v.metadata({ ref: 'MetricsTimeseriesRefunds' }),
)

export type MetricsTimeseriesRefunds = v.InferOutput<typeof MetricsTimeseriesRefundsSchema>

export const MetricsTimeseriesChargebacksDatapointSchema = v.pipe(
  v.pipe(
    v.object({
      timestamp: v.pipe(
        TimestampSchema,
        v.description('RFC 3339 datetime string for this datapoint.'),
      ),
      count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of chargebacks for this datapoint.'),
        v.metadata({ examples: [0] }),
      ),
    }),
    v.description('A single datapoint in a chargeback metrics timeseries.'),
  ),
  v.metadata({ ref: 'MetricsTimeseriesChargebacksDatapoint' }),
)

export type MetricsTimeseriesChargebacksDatapoint = v.InferOutput<
  typeof MetricsTimeseriesChargebacksDatapointSchema
>

export const MetricsTimeseriesChargebacksSchema = v.pipe(
  v.pipe(
    v.object({
      timeseries: v.pipe(
        v.array(MetricsTimeseriesChargebacksDatapointSchema),
        v.description('Array of datapoints. Empty if `to` and `from` are the same.'),
      ),
      starts_at: v.pipe(
        TimestampSchema,
        v.description('RFC 3339 datetime string for when this timeseries starts (inclusive).'),
      ),
      ends_at: v.pipe(
        TimestampSchema,
        v.description('RFC 3339 datetime string for when this timeseries ends (exclusive).'),
      ),
      interval: v.pipe(MetricsIntervalSchema, v.description('Granularity for this timeseries.')),
      updated_at: v.pipe(
        UpdatedAtSchema,
        v.description(
          'RFC 3339 datetime string of the last successful data refresh for this metric.',
        ),
      ),
    }),
    v.description('Chargeback metrics timeseries with count for each datapoint.'),
  ),
  v.metadata({ ref: 'MetricsTimeseriesChargebacks' }),
)

export type MetricsTimeseriesChargebacks = v.InferOutput<typeof MetricsTimeseriesChargebacksSchema>

export const MetricsTimeseriesCheckoutConversionDatapointSchema = v.pipe(
  v.pipe(
    v.object({
      timestamp: v.pipe(
        TimestampSchema,
        v.description('RFC 3339 datetime string for this datapoint.'),
      ),
      count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total number of checkouts in this period.'),
        v.metadata({ examples: [151] }),
      ),
      completed_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of checkouts completed in this period.'),
        v.metadata({ examples: [5] }),
      ),
      rate: v.pipe(
        v.string(),
        v.description(
          'Conversion rate for this period. Calculated by dividing `completed_count` by `count`.',
        ),
        v.metadata({ examples: ['0.033113'] }),
      ),
    }),
    v.description('A single datapoint in a checkout conversion metrics timeseries.'),
  ),
  v.metadata({ ref: 'MetricsTimeseriesCheckoutConversionDatapoint' }),
)

export type MetricsTimeseriesCheckoutConversionDatapoint = v.InferOutput<
  typeof MetricsTimeseriesCheckoutConversionDatapointSchema
>

export const MetricsTimeseriesCheckoutConversionSchema = v.pipe(
  v.pipe(
    v.object({
      timeseries: v.pipe(
        v.array(MetricsTimeseriesCheckoutConversionDatapointSchema),
        v.description('Array of datapoints. Empty if `to` and `from` are the same.'),
      ),
      starts_at: v.pipe(
        TimestampSchema,
        v.description('RFC 3339 datetime string for when this timeseries starts (inclusive).'),
      ),
      ends_at: v.pipe(
        TimestampSchema,
        v.description('RFC 3339 datetime string for when this timeseries ends (exclusive).'),
      ),
      interval: v.pipe(MetricsIntervalSchema, v.description('Granularity for this timeseries.')),
      updated_at: v.pipe(
        UpdatedAtSchema,
        v.description(
          'RFC 3339 datetime string of the last successful data refresh for this metric.',
        ),
      ),
    }),
    v.description(
      'Checkout conversion metrics timeseries with count, completed count, and rate for each datapoint.',
    ),
  ),
  v.metadata({ ref: 'MetricsTimeseriesCheckoutConversion' }),
)

export type MetricsTimeseriesCheckoutConversion = v.InferOutput<
  typeof MetricsTimeseriesCheckoutConversionSchema
>

export const NotificationSettingTrafficSourceSchema = v.pipe(
  v.pipe(
    v.picklist(['platform', 'simulation', 'all']),
    v.description(
      'Whether Paddle should deliver real platform events, simulation events or both to this notification destination.',
    ),
  ),
  v.metadata({ ref: 'NotificationSettingTrafficSource' }),
)

export type NotificationSettingTrafficSource = v.InferOutput<
  typeof NotificationSettingTrafficSourceSchema
>

export const NotificationSettingIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^ntfset_[a-z\d]{26}$/)),
    v.description('Unique Paddle ID for this notification setting, prefixed with `ntfset_`.'),
    v.metadata({ examples: ['ntfset_01gt21c5pdx9q1e4mh1xrsjjn6'] }),
  ),
  v.metadata({ ref: 'NotificationSettingId' }),
)

export type NotificationSettingId = v.InferOutput<typeof NotificationSettingIdSchema>

export const NotificationSettingTypeSchema = v.pipe(
  v.pipe(
    v.picklist(['email', 'url']),
    v.description('Where notifications should be sent for this destination.'),
  ),
  v.metadata({ ref: 'NotificationSettingType' }),
)

export type NotificationSettingType = v.InferOutput<typeof NotificationSettingTypeSchema>

export const NotificationSettingSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(NotificationSettingIdSchema, v.metadata({ readOnly: true })),
      description: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
        v.description(
          'Short description for this notification destination. Shown in the Paddle dashboard.',
        ),
      ),
      type: v.pipe(
        NotificationSettingTypeSchema,
        v.description('Where notifications should be sent for this destination.'),
      ),
      destination: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
        v.description('Webhook endpoint URL or email address.'),
      ),
      active: v.pipe(
        v.optional(v.boolean(), true),
        v.description(
          'Whether Paddle should try to deliver events to this notification destination.',
        ),
      ),
      api_version: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1)),
        v.description(
          "API version that returned objects for events should conform to. Must be a valid version of the Paddle API. Can't be a version older than your account default.",
        ),
      ),
      include_sensitive_fields: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'Whether potentially sensitive fields should be sent to this notification destination.',
        ),
      ),
      subscribed_events: v.pipe(
        v.array(EventTypeSchema),
        v.description('Subscribed events for this notification destination.'),
      ),
      endpoint_secret_key: v.pipe(
        v.pipe(v.string(), v.regex(/^pdl_ntfset_[a-zA-Z0-9]{26}_[a-zA-Z0-9]{32}$/)),
        v.description(
          'Webhook destination secret key, prefixed with `pdl_ntfset_`. Used for signature verification.',
        ),
        v.metadata({ readOnly: true }),
      ),
      traffic_source: v.pipe(
        NotificationSettingTrafficSourceSchema,
        v.description(
          'Whether Paddle should deliver real platform events, simulation events or both to this notification destination.',
        ),
      ),
    }),
    v.description('Represents a notification destination.'),
  ),
  v.metadata({ ref: 'NotificationSetting' }),
)

export type NotificationSetting = v.InferOutput<typeof NotificationSettingSchema>

export const NotificationSettingCreateSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.optional(v.pipe(NotificationSettingIdSchema, v.metadata({ readOnly: true }))),
      description: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
        v.description(
          'Short description for this notification destination. Shown in the Paddle Dashboard.',
        ),
      ),
      type: v.pipe(
        NotificationSettingTypeSchema,
        v.description('Where notifications should be sent for this destination.'),
      ),
      destination: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
        v.description('Webhook endpoint URL or email address.'),
      ),
      active: v.pipe(
        v.optional(v.boolean(), true),
        v.description(
          'Whether Paddle should try to deliver events to this notification destination.',
        ),
        v.metadata({ readOnly: true }),
      ),
      api_version: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            "API version that returned objects for events should conform to. Must be a valid version of the Paddle API. Can't be a version older than your account default. If omitted, defaults to your account default version.",
          ),
        ),
      ),
      include_sensitive_fields: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'Whether potentially sensitive fields should be sent to this notification destination. If omitted, defaults to `false`.',
        ),
      ),
      subscribed_events: v.pipe(
        v.array(EventTypeNameSchema),
        v.description(
          'Subscribed events for this notification destination. When creating or updating a notification destination, pass an array of event type names only. Paddle returns the complete event type object.',
        ),
      ),
      endpoint_secret_key: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^pdl_ntfset_[a-zA-Z0-9]{26}_[a-zA-Z0-9]{32}$/)),
          v.description(
            'Webhook destination secret key, prefixed with `pdl_ntfset_`. Used for signature verification.',
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      traffic_source: v.pipe(
        v.optional(NotificationSettingTrafficSourceSchema, 'platform'),
        v.description(
          'Whether Paddle should deliver real platform events, simulation events or both to this notification destination. If omitted, defaults to `platform`.',
        ),
      ),
    }),
    v.description('Represents a notification destination when creating notification destinations.'),
  ),
  v.metadata({ ref: 'NotificationSettingCreate' }),
)

export type NotificationSettingCreate = v.InferOutput<typeof NotificationSettingCreateSchema>

export const NotificationSettingUpdateSchema = v.pipe(
  v.pipe(
    v.object({
      description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
          v.description(
            'Short description for this notification destination. Shown in the Paddle Dashboard.',
          ),
        ),
      ),
      destination: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
          v.description('Webhook endpoint URL or email address.'),
        ),
      ),
      active: v.pipe(
        v.optional(v.boolean(), true),
        v.description(
          'Whether Paddle should try to deliver events to this notification destination.',
        ),
      ),
      api_version: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            "API version that returned objects for events should conform to. Must be a valid version of the Paddle API. Can't be a version older than your account default. Defaults to your account default if omitted.",
          ),
        ),
      ),
      include_sensitive_fields: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'Whether potentially sensitive fields should be sent to this notification destination.',
        ),
      ),
      subscribed_events: v.optional(
        v.pipe(
          v.array(EventTypeNameSchema),
          v.description(
            'Subscribed events for this notification destination. When creating or updating a notification destination, pass an array of event type names only. Paddle returns the complete event type object.',
          ),
        ),
      ),
      traffic_source: v.optional(
        v.pipe(
          NotificationSettingTrafficSourceSchema,
          v.description(
            'Whether Paddle should deliver real platform events, simulation events or both to this notification destination.',
          ),
        ),
      ),
    }),
    v.description('Represents a notification destination when updating notification destinations.'),
  ),
  v.metadata({ ref: 'NotificationSettingUpdate' }),
)

export type NotificationSettingUpdate = v.InferOutput<typeof NotificationSettingUpdateSchema>

export const NotificationStatusQueryEnumSchema = v.pipe(
  v.picklist(['delivered', 'failed', 'needs_retry', 'not_attempted']),
  v.metadata({ ref: 'NotificationStatusQueryEnum' }),
)

export type NotificationStatusQueryEnum = v.InferOutput<typeof NotificationStatusQueryEnumSchema>

export const NotificationIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^ntf_[a-z\d]{26}$/)),
    v.description('Unique Paddle ID for this notification, prefixed with `ntf_`.'),
    v.metadata({ examples: ['ntf_01ghbkd0frb9k95cnhwd1bxpvk'], readOnly: true }),
  ),
  v.metadata({ ref: 'NotificationId' }),
)

export type NotificationId = v.InferOutput<typeof NotificationIdSchema>

export const NotificationStatusSchema = v.pipe(
  v.pipe(
    v.picklist(['not_attempted', 'needs_retry', 'delivered', 'failed']),
    v.description('Status of this notification.'),
    v.metadata({ readOnly: true }),
  ),
  v.metadata({ ref: 'NotificationStatus' }),
)

export type NotificationStatus = v.InferOutput<typeof NotificationStatusSchema>

export const NotificationPayloadSchema = v.pipe(
  v.pipe(
    v.object({
      event_id: v.pipe(EventIdSchema, v.metadata({ readOnly: true })),
      event_type: v.pipe(EventTypeNameSchema, v.metadata({ readOnly: true })),
      occurred_at: v.pipe(
        TimestampSchema,
        v.description('RFC 3339 datetime string of when this event occurred.'),
        v.metadata({ readOnly: true }),
      ),
      data: v.pipe(
        EventDataSchema,
        v.description('New or changed entity.'),
        v.metadata({ readOnly: true }),
      ),
      notification_id: v.optional(NotificationIdSchema),
    }),
    v.description('Notification payload. Includes the new or changed event.'),
  ),
  v.metadata({ ref: 'NotificationPayload' }),
)

export type NotificationPayload = v.InferOutput<typeof NotificationPayloadSchema>

export const NotificationOriginSchema = v.pipe(
  v.pipe(
    v.picklist(['event', 'replay']),
    v.description('Describes how this notification was created.'),
    v.metadata({ readOnly: true }),
  ),
  v.metadata({ ref: 'NotificationOrigin' }),
)

export type NotificationOrigin = v.InferOutput<typeof NotificationOriginSchema>

export const NotificationSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(NotificationIdSchema, v.metadata({ readOnly: true })),
      type: v.pipe(EventTypeNameSchema, v.metadata({ readOnly: true })),
      status: v.pipe(NotificationStatusSchema, v.metadata({ readOnly: true })),
      payload: v.pipe(
        NotificationPayloadSchema,
        v.description('Notification payload. Includes the new or changed event.'),
        v.metadata({ readOnly: true }),
      ),
      occurred_at: v.pipe(
        TimestampSchema,
        v.description('RFC 3339 datetime string of when this notification occurred.'),
        v.metadata({ readOnly: true }),
      ),
      delivered_at: v.pipe(
        v.union([TimestampSchema, v.null()]),
        v.description(
          'RFC 3339 datetime string of when this notification was delivered. `null` if not yet delivered successfully.',
        ),
        v.metadata({ readOnly: true }),
      ),
      replayed_at: v.pipe(
        v.union([TimestampSchema, v.null()]),
        v.description(
          'RFC 3339 datetime string of when this notification was replayed. `null` if not replayed.',
        ),
        v.metadata({ readOnly: true }),
      ),
      origin: v.pipe(NotificationOriginSchema, v.metadata({ readOnly: true })),
      last_attempt_at: v.pipe(
        v.union([TimestampSchema, v.null()]),
        v.description('RFC 3339 datetime string of when this notification was last attempted.'),
        v.metadata({ readOnly: true }),
      ),
      retry_at: v.pipe(
        v.union([TimestampSchema, v.null()]),
        v.description(
          'RFC 3339 datetime string of when this notification is scheduled to be retried.',
        ),
        v.metadata({ readOnly: true }),
      ),
      times_attempted: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'How many times delivery of this notification has been attempted. Automatically incremented by Paddle after an attempt.',
        ),
        v.metadata({ readOnly: true }),
      ),
      notification_setting_id: v.pipe(NotificationSettingIdSchema, v.metadata({ readOnly: true })),
    }),
    v.description('Represents a notification entity.'),
  ),
  v.metadata({ ref: 'Notification' }),
)

export type Notification = v.InferOutput<typeof NotificationSchema>

export const NotificationLogIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^ntflog_[a-z\d]{26}$/)),
    v.description('Unique Paddle ID for this notification log, prefixed with `ntflog_`.'),
    v.metadata({ examples: ['ntflog_01gyfq570sy1nsv2123sbs68kv'], readOnly: true }),
  ),
  v.metadata({ ref: 'NotificationLogId' }),
)

export type NotificationLogId = v.InferOutput<typeof NotificationLogIdSchema>

export const NotificationLogSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(NotificationLogIdSchema, v.metadata({ readOnly: true })),
      response_code: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('HTTP code sent by the responding server.'),
        v.metadata({ examples: [200], readOnly: true }),
      ),
      response_content_type: v.pipe(
        v.union([v.string(), v.null()]),
        v.description('Content-Type sent by the responding server.'),
        v.metadata({ examples: ['text/plain; charset=UTF-8'], readOnly: true }),
      ),
      response_body: v.pipe(
        v.string(),
        v.description(
          'Response body sent by the responding server. Typically empty for success responses.',
        ),
        v.metadata({ readOnly: true }),
      ),
      attempted_at: v.pipe(
        TimestampSchema,
        v.description(
          'RFC 3339 datetime string of when Paddle attempted to deliver the related notification.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
    v.description('Represents a notification log entity.'),
  ),
  v.metadata({ ref: 'NotificationLog' }),
)

export type NotificationLog = v.InferOutput<typeof NotificationLogSchema>

export const NotificationReplaySchema = v.pipe(
  v.pipe(
    v.object({ notification_id: NotificationIdSchema }),
    v.description('Represents a notification replay entity.'),
  ),
  v.metadata({ ref: 'NotificationReplay' }),
)

export type NotificationReplay = v.InferOutput<typeof NotificationReplaySchema>

export const PaypalSchema = v.pipe(
  v.pipe(
    v.object({
      email: v.pipe(
        v.string(),
        v.description('Email address associated with the PayPal account.'),
        v.metadata({ examples: ['john.doe@example.com'] }),
      ),
      reference: v.pipe(v.string(), v.description('PayPal payment method identifier.')),
    }),
    v.description('PayPal metadata'),
  ),
  v.metadata({ ref: 'Paypal' }),
)

export type Paypal = v.InferOutput<typeof PaypalSchema>

export const CustomerPaymentMethodSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(PaymentMethodIdSchema, v.metadata({ readOnly: true })),
      customer_id: v.pipe(
        CustomerIdSchema,
        v.description(
          'Paddle ID of the customer that this payment method is saved for, prefixed with `ctm_`.',
        ),
        v.metadata({ readOnly: true }),
      ),
      address_id: v.pipe(
        AddressIdSchema,
        v.description('Paddle ID of the address for this payment method, prefixed with `add_`.'),
        v.metadata({ readOnly: true }),
      ),
      type: v.pipe(
        CustomerPaymentMethodTypeSchema,
        v.description('Type of payment method saved.'),
        v.metadata({ readOnly: true }),
      ),
      card: v.pipe(
        v.union([CardSchema, v.null()]),
        v.description(
          'Information about the credit or debit card saved. `null` unless `type` is `card`.',
        ),
        v.metadata({ readOnly: true }),
      ),
      paypal: v.pipe(
        v.union([PaypalSchema, v.null()]),
        v.description(
          'Information about the PayPal payment method saved. `null` unless `type` is `paypal`.',
        ),
        v.metadata({ readOnly: true }),
      ),
      underlying_details: v.optional(
        v.pipe(v.union([UnderlyingDetailsSchema, v.null()]), v.metadata({ readOnly: true })),
      ),
      south_korea_local_card: v.pipe(
        v.union([SouthKoreaLocalCardSchema, v.null()]),
        v.description(
          'Information about the Korean payment method used to pay. `null` unless `type` is `south_korea_local_card`.',
        ),
        v.metadata({ readOnly: true }),
      ),
      origin: v.pipe(
        CustomerPaymentMethodOriginSchema,
        v.description('Describes how this payment method was saved.'),
        v.metadata({ readOnly: true }),
      ),
      saved_at: v.pipe(SavedAtSchema, v.metadata({ readOnly: true })),
      updated_at: v.pipe(UpdatedAtSchema, v.metadata({ readOnly: true })),
    }),
    v.description('Represents a customer payment method entity.'),
  ),
  v.metadata({ ref: 'CustomerPaymentMethod' }),
)

export type CustomerPaymentMethod = v.InferOutput<typeof CustomerPaymentMethodSchema>

export const PriceCreateSchema = v.pipe(
  v.pipe(
    v.strictObject({
      id: v.optional(PriceIdSchema),
      description: v.pipe(
        v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(2), v.maxCodePoints(500)),
        v.description(
          'Internal description for this price, not shown to customers. Typically notes for your team.',
        ),
      ),
      type: v.pipe(
        v.optional(CatalogTypeSchema, 'standard'),
        v.description(
          'Type of item. Standard items are considered part of your catalog and are shown in the Paddle dashboard. If omitted, defaults to `standard`.',
        ),
      ),
      name: v.optional(v.union([PriceNameSchema, v.null()])),
      product_id: v.pipe(
        ProductIdSchema,
        v.description('Paddle ID for the product that this price is for, prefixed with `pro_`.'),
      ),
      billing_cycle: v.optional(
        v.pipe(
          v.union([DurationSchema, v.null()]),
          v.description(
            'How often this price should be charged. `null` if price is non-recurring (one-time). If omitted, defaults to `null`.',
          ),
        ),
      ),
      trial_period: v.optional(
        v.pipe(
          v.union([PriceTrialDurationCreateSchema, v.null()]),
          v.description(
            'Trial period for the product related to this price. The billing cycle begins once the trial period is over.\n`null` for no trial period. Requires `billing_cycle`. If omitted, defaults to `null`.',
          ),
        ),
      ),
      tax_mode: v.pipe(
        v.optional(TaxModeSchema, 'account_setting'),
        v.description(
          'How tax is calculated for this price. If omitted, defaults to `account_setting`.',
        ),
      ),
      unit_price: v.pipe(
        MoneySchema,
        v.description(
          'Base price. This price applies to all customers, except for customers located in countries where you have `unit_price_overrides`.',
        ),
      ),
      unit_price_overrides: v.optional(
        v.pipe(
          v.pipe(v.array(UnitPriceOverrideSchema), v.maxLength(250)),
          v.description(
            'List of unit price overrides. Use to override the base price with a custom price and currency for a country or group of countries.',
          ),
        ),
      ),
      quantity: v.optional(
        v.pipe(
          PriceQuantitySchema,
          v.description(
            'Limits on how many times the related product can be purchased at this price. Useful for discount campaigns. If omitted, defaults to 1-100.',
          ),
        ),
      ),
      custom_data: v.optional(
        v.pipe(
          v.union([CustomDataSchema, v.null()]),
          v.description('Your own structured key-value data.'),
        ),
      ),
      import_meta: v.optional(
        v.pipe(
          v.union([ImportMetaSchema, v.null()]),
          v.description(
            'Import information for this entity. `null` if this entity is not imported.',
          ),
        ),
      ),
    }),
    v.description('Represents a price entity when creating prices.'),
  ),
  v.metadata({ ref: 'PriceCreate' }),
)

export type PriceCreate = v.InferOutput<typeof PriceCreateSchema>

export const ProductCreateSchema = v.pipe(
  v.pipe(
    v.strictObject({
      id: v.optional(ProductIdSchema),
      name: v.pipe(
        v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(200)),
        v.description('Name of this product.'),
      ),
      description: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description('Short description for this product.'),
        ),
      ),
      type: v.pipe(
        v.optional(CatalogTypeSchema, 'standard'),
        v.description(
          'Type of item. Standard items are considered part of your catalog and are shown in the Paddle dashboard. If omitted, defaults to `standard`.',
        ),
      ),
      tax_category: TaxCategorySchema,
      image_url: v.optional(
        v.pipe(
          v.union([ImageUrlSchema, v.null(), EmptyStringSchema]),
          v.description(
            'Image for this product. Included in the checkout and on some customer documents.',
          ),
        ),
      ),
      custom_data: v.optional(
        v.pipe(
          v.union([CustomDataSchema, v.null()]),
          v.description('Your own structured key-value data.'),
        ),
      ),
      import_meta: v.optional(
        v.pipe(
          v.union([ImportMetaSchema, v.null()]),
          v.description(
            'Import information for this entity. `null` if this entity is not imported.',
          ),
        ),
      ),
    }),
    v.description('Represents a product entity when creating products.'),
  ),
  v.metadata({ ref: 'ProductCreate' }),
)

export type ProductCreate = v.InferOutput<typeof ProductCreateSchema>

export const PriceListIncludeEnumSchema = v.pipe(
  v.literal('product'),
  v.metadata({ ref: 'PriceListIncludeEnum' }),
)

export type PriceListIncludeEnum = v.InferOutput<typeof PriceListIncludeEnumSchema>

export const CatalogTypeQueryEnumSchema = v.pipe(
  v.pipe(
    v.picklist(['custom', 'standard']),
    v.description(
      'Type of item. Standard items are considered part of your catalog and are shown in the Paddle dashboard.',
    ),
  ),
  v.metadata({ ref: 'CatalogTypeQueryEnum' }),
)

export type CatalogTypeQueryEnum = v.InferOutput<typeof CatalogTypeQueryEnumSchema>

export const PriceIncludesSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(PriceIdSchema, v.metadata({ readOnly: true })),
      product_id: v.pipe(
        ProductIdSchema,
        v.description('Paddle ID for the product that this price is for, prefixed with `pro_`.'),
      ),
      description: v.pipe(
        v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(500)),
        v.description(
          'Internal description for this price, not shown to customers. Typically notes for your team.',
        ),
      ),
      type: v.optional(CatalogTypeSchema, 'standard'),
      name: v.union([PriceNameSchema, v.null()]),
      billing_cycle: v.pipe(
        v.union([DurationSchema, v.null()]),
        v.description(
          'How often this price should be charged. `null` if price is non-recurring (one-time).',
        ),
      ),
      trial_period: v.pipe(
        v.union([PriceTrialDurationSchema, v.null()]),
        v.description(
          'Trial period for the product related to this price. The billing cycle begins once the trial period is over. `null` for no trial period. Requires `billing_cycle`.',
        ),
      ),
      tax_mode: v.optional(TaxModeSchema, 'account_setting'),
      unit_price: v.pipe(
        MoneySchema,
        v.description(
          'Base price. This price applies to all customers, except for customers located in countries where you have `unit_price_overrides`.',
        ),
      ),
      unit_price_overrides: v.pipe(
        v.pipe(v.array(UnitPriceOverrideSchema), v.maxLength(250)),
        v.description(
          'List of unit price overrides. Use to override the base price with a custom price and currency for a country or group of countries.',
        ),
      ),
      quantity: v.pipe(
        PriceQuantitySchema,
        v.description(
          'Limits on how many times the related product can be purchased at this price. Useful for discount campaigns.',
        ),
      ),
      status: v.optional(StatusSchema, 'active'),
      custom_data: v.pipe(
        v.union([CustomDataSchema, v.null()]),
        v.description('Your own structured key-value data.'),
      ),
      import_meta: v.pipe(
        v.union([ImportMetaSchema, v.null()]),
        v.description('Import information for this entity. `null` if this entity is not imported.'),
      ),
      created_at: v.pipe(CreatedAtSchema, v.metadata({ readOnly: true })),
      updated_at: v.pipe(UpdatedAtSchema, v.metadata({ readOnly: true })),
      product: v.optional(
        v.pipe(
          ProductSchema,
          v.description(
            'Related product for this price. Returned when the `include` parameter is used with the `product` value.',
          ),
        ),
      ),
    }),
    v.description('Represents a price entity with included entities.'),
  ),
  v.metadata({ ref: 'PriceIncludes' }),
)

export type PriceIncludes = v.InferOutput<typeof PriceIncludesSchema>

export const PriceIncludeEnumSchema = v.pipe(
  v.literal('product'),
  v.metadata({ ref: 'PriceIncludeEnum' }),
)

export type PriceIncludeEnum = v.InferOutput<typeof PriceIncludeEnumSchema>

export const PriceWithProductCollectionIncludesSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(PriceIdSchema, v.metadata({ readOnly: true })),
      product_id: v.pipe(
        ProductIdSchema,
        v.description('Paddle ID for the product that this price is for, prefixed with `pro_`.'),
      ),
      description: v.pipe(
        v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(500)),
        v.description(
          'Internal description for this price, not shown to customers. Typically notes for your team.',
        ),
      ),
      type: v.optional(CatalogTypeSchema, 'standard'),
      name: v.union([PriceNameSchema, v.null()]),
      billing_cycle: v.pipe(
        v.union([DurationSchema, v.null()]),
        v.description(
          'How often this price should be charged. `null` if price is non-recurring (one-time).',
        ),
      ),
      trial_period: v.pipe(
        v.union([PriceTrialDurationSchema, v.null()]),
        v.description(
          'Trial period for the product related to this price. The billing cycle begins once the trial period is over. `null` for no trial period. Requires `billing_cycle`.',
        ),
      ),
      tax_mode: v.optional(TaxModeSchema, 'account_setting'),
      unit_price: v.pipe(
        MoneySchema,
        v.description(
          'Base price. This price applies to all customers, except for customers located in countries where you have `unit_price_overrides`.',
        ),
      ),
      unit_price_overrides: v.pipe(
        v.pipe(v.array(UnitPriceOverrideSchema), v.maxLength(250)),
        v.description(
          'List of unit price overrides. Use to override the base price with a custom price and currency for a country or group of countries.',
        ),
      ),
      quantity: v.pipe(
        PriceQuantitySchema,
        v.description(
          'Limits on how many times the related product can be purchased at this price. Useful for discount campaigns.',
        ),
      ),
      status: v.optional(StatusSchema, 'active'),
      custom_data: v.pipe(
        v.union([CustomDataSchema, v.null()]),
        v.description('Your own structured key-value data.'),
      ),
      import_meta: v.pipe(
        v.union([ImportMetaSchema, v.null()]),
        v.description('Import information for this entity. `null` if this entity is not imported.'),
      ),
      created_at: v.pipe(CreatedAtSchema, v.metadata({ readOnly: true })),
      updated_at: v.pipe(UpdatedAtSchema, v.metadata({ readOnly: true })),
      product: v.optional(
        v.pipe(
          ProductSchema,
          v.description(
            'Related product for this price. Returned when the `include` parameter is used with the `product` value.',
          ),
        ),
      ),
    }),
    v.description(
      'Represents a price entity with included entities, including product collections.',
    ),
  ),
  v.metadata({ ref: 'PriceWithProductCollectionIncludes' }),
)

export type PriceWithProductCollectionIncludes = v.InferOutput<
  typeof PriceWithProductCollectionIncludesSchema
>

export const PriceTrialDurationUpdateSchema = v.pipe(
  v.object({
    interval: v.optional(v.pipe(DurationIntervalSchema, v.description('Unit of time.'))),
    frequency: v.optional(
      v.pipe(v.pipe(v.number(), v.integer(), v.minValue(1)), v.description('Amount of time.')),
    ),
    requires_payment_method: v.optional(PriceRequiresPaymentMethodSchema, true),
    unit_price: v.optional(
      v.pipe(
        v.union([MoneyOptionalCurrencySchema, v.null()]),
        v.description(
          'Trial price. Customers are billed this amount for the duration of the trial period. Applies to all customers except those in countries with `unit_price_overrides`. If `null`, customers are not charged during the trial.',
        ),
      ),
    ),
    unit_price_overrides: v.optional(
      v.pipe(
        v.pipe(v.array(PriceTrialUnitPriceOverrideSchema), v.maxLength(250)),
        v.description(
          'List of unit price overrides for trial pricing. Use to override base trial price with a custom trial price and currency for a country or group of countries.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'PriceTrialDurationUpdate' }),
)

export type PriceTrialDurationUpdate = v.InferOutput<typeof PriceTrialDurationUpdateSchema>

export const PriceUpdateSchema = v.pipe(
  v.pipe(
    v.strictObject({
      description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(2), v.maxCodePoints(500)),
          v.description(
            'Internal description for this price, not shown to customers. Typically notes for your team.',
          ),
        ),
      ),
      type: v.optional(CatalogTypeSchema, 'standard'),
      name: v.optional(v.union([PriceNameSchema, v.null()])),
      billing_cycle: v.optional(
        v.pipe(
          v.union([DurationSchema, v.null()]),
          v.description(
            'How often this price should be charged. `null` if price is non-recurring (one-time).',
          ),
        ),
      ),
      trial_period: v.optional(
        v.pipe(
          v.union([PriceTrialDurationUpdateSchema, v.null()]),
          v.description(
            'Trial period for the product related to this price. The billing cycle begins once the trial period is over. `null` for no trial period. Requires `billing_cycle`.',
          ),
        ),
      ),
      tax_mode: v.optional(TaxModeSchema, 'account_setting'),
      unit_price: v.optional(
        v.pipe(
          MoneySchema,
          v.description(
            'Base price. This price applies to all customers, except for customers located in countries where you have `unit_price_overrides`.',
          ),
        ),
      ),
      unit_price_overrides: v.optional(
        v.pipe(
          v.pipe(v.array(UnitPriceOverrideSchema), v.maxLength(250)),
          v.description(
            'List of unit price overrides. Use to override the base price with a custom price and currency for a country or group of countries.',
          ),
        ),
      ),
      quantity: v.optional(
        v.pipe(
          PriceQuantitySchema,
          v.description(
            'Limits on how many times the related product can be purchased at this price. Useful for discount campaigns.',
          ),
        ),
      ),
      status: v.optional(StatusSchema),
      custom_data: v.optional(
        v.pipe(
          v.union([CustomDataSchema, v.null()]),
          v.description('Your own structured key-value data.'),
        ),
      ),
    }),
    v.description('Represents a price entity when updating prices.'),
  ),
  v.metadata({ ref: 'PriceUpdate' }),
)

export type PriceUpdate = v.InferOutput<typeof PriceUpdateSchema>

export const TransactionPricingPreviewLineItemDiscountSchema = v.pipe(
  v.pipe(
    v.object({
      discount: v.pipe(
        DiscountSchema,
        v.description('Related discount entity for this preview line item.'),
      ),
      total: v.pipe(
        v.string(),
        v.description('Total amount discounted as a result of this discount.'),
        v.metadata({ examples: ['0'] }),
      ),
      formatted_total: v.pipe(
        v.string(),
        v.description(
          "Total amount discounted as a result of this discount in the format of a given currency. '",
        ),
        v.metadata({ examples: ['$0'] }),
      ),
    }),
    v.description(
      'Array of discounts applied to this preview line item. Empty if no discounts applied.',
    ),
  ),
  v.metadata({ ref: 'TransactionPricingPreviewLineItemDiscount' }),
)

export type TransactionPricingPreviewLineItemDiscount = v.InferOutput<
  typeof TransactionPricingPreviewLineItemDiscountSchema
>

export const TransactionPricingPreviewLineItemSchema = v.pipe(
  v.pipe(
    v.object({
      price: v.pipe(PriceSchema, v.description('Related price entity for this preview line item.')),
      quantity: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Quantity of this preview line item.'),
      ),
      tax_rate: v.pipe(
        v.string(),
        v.description('Rate used to calculate tax for this preview line item.'),
        v.metadata({ examples: ['0.2'] }),
      ),
      unit_totals: v.pipe(
        TotalsSchema,
        v.description(
          'Breakdown of the charge for one unit in the lowest denomination of a currency (e.g. cents for USD).',
        ),
      ),
      formatted_unit_totals: v.pipe(
        TotalsSchema,
        v.description('Breakdown of the charge for one unit in the format of a given currency.'),
      ),
      totals: TotalsSchema,
      formatted_totals: v.pipe(
        TotalsSchema,
        v.description('The financial breakdown of a charge in the format of a given currency.'),
      ),
      product: v.pipe(
        ProductSchema,
        v.description('Related product entity for this preview line item price.'),
      ),
      discounts: v.array(TransactionPricingPreviewLineItemDiscountSchema),
    }),
    v.description(
      'Information about line items for this preview. Includes totals calculated by Paddle. Considered the source of truth for line item totals.',
    ),
  ),
  v.metadata({ ref: 'TransactionPricingPreviewLineItem' }),
)

export type TransactionPricingPreviewLineItem = v.InferOutput<
  typeof TransactionPricingPreviewLineItemSchema
>

export const TransactionPricingPreviewDetailsSchema = v.pipe(
  v.pipe(
    v.object({ line_items: v.array(TransactionPricingPreviewLineItemSchema) }),
    v.description(
      'Calculated totals for a price preview, including discounts, tax, and currency conversion.',
    ),
    v.metadata({ readOnly: true }),
  ),
  v.metadata({ ref: 'TransactionPricingPreviewDetails' }),
)

export type TransactionPricingPreviewDetails = v.InferOutput<
  typeof TransactionPricingPreviewDetailsSchema
>

export const PaymentMethodTypeSchema = v.pipe(
  v.pipe(
    v.picklist([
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
    ]),
    v.description('Type of payment method available for use in the checkout.'),
  ),
  v.metadata({ ref: 'PaymentMethodType' }),
)

export type PaymentMethodType = v.InferOutput<typeof PaymentMethodTypeSchema>

export const TransactionPricingPreviewResponseSchema = v.pipe(
  v.object({
    customer_id: v.pipe(
      v.union([CustomerIdSchema, v.null()]),
      v.description('Paddle ID of the customer that this preview is for, prefixed with `ctm_`.'),
    ),
    address_id: v.pipe(
      v.union([AddressIdSchema, v.null()]),
      v.description(
        'Paddle ID of the address that this preview is for, prefixed with `add_`. Send one of `address_id`, `customer_ip_address`, or the `address` object when previewing.',
      ),
    ),
    business_id: v.pipe(
      v.union([BusinessIdSchema, v.null()]),
      v.description('Paddle ID of the business that this preview is for, prefixed with `biz_`.'),
    ),
    currency_code: v.pipe(
      v.union([CurrencyCodeSchema, v.null()]),
      v.description('Supported three-letter ISO 4217 currency code.'),
    ),
    discount_id: v.pipe(
      v.union([DiscountIdSchema, v.null()]),
      v.description('Paddle ID of the discount applied to this preview, prefixed with `dsc_`.'),
    ),
    address: v.pipe(
      v.union([AddressPreviewSchema, v.null()]),
      v.description(
        'Address for this preview. Send one of `address_id`, `customer_ip_address`, or the `address` object when previewing.',
      ),
    ),
    customer_ip_address: v.pipe(
      v.union([v.string(), v.null()]),
      v.description(
        'IP address for this transaction preview. Send one of `address_id`, `customer_ip_address`, or the `address` object when previewing.',
      ),
    ),
    details: v.pipe(TransactionPricingPreviewDetailsSchema, v.metadata({ readOnly: true })),
    available_payment_methods: v.pipe(
      v.array(PaymentMethodTypeSchema),
      v.metadata({ readOnly: true }),
    ),
  }),
  v.metadata({ ref: 'TransactionPricingPreviewResponse' }),
)

export type TransactionPricingPreviewResponse = v.InferOutput<
  typeof TransactionPricingPreviewResponseSchema
>

export const AddressPreviewCreateSchema = v.pipe(
  v.pipe(
    v.object({
      postal_code: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description(
            'ZIP or postal code of this address. Include for more accurate tax calculations.',
          ),
          v.metadata({ examples: ['11105-1803'] }),
        ),
      ),
      country_code: v.pipe(
        CountryCodeSchema,
        v.description('Supported two-letter ISO 3166-1 alpha-2 country code for this address.'),
      ),
    }),
    v.description('Represents an address entity when previewing addresses.'),
  ),
  v.metadata({ ref: 'AddressPreviewCreate' }),
)

export type AddressPreviewCreate = v.InferOutput<typeof AddressPreviewCreateSchema>

export const TransactionPricingPreviewItemSchema = v.pipe(
  v.pipe(
    v.object({
      price_id: v.optional(
        v.pipe(
          PriceIdSchema,
          v.description(
            'Paddle ID for the price to add to this transaction, prefixed with `pri_`.',
          ),
        ),
      ),
      quantity: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1)),
        v.description('Quantity of the item to preview.'),
      ),
    }),
    v.metadata({ writeOnly: true }),
  ),
  v.metadata({ ref: 'TransactionPricingPreviewItem' }),
)

export type TransactionPricingPreviewItem = v.InferOutput<
  typeof TransactionPricingPreviewItemSchema
>

export const TransactionPricingPreviewRequestSchema = v.pipe(
  v.object({
    customer_id: v.optional(
      v.pipe(
        v.union([CustomerIdSchema, v.null()]),
        v.description('Paddle ID of the customer that this preview is for, prefixed with `ctm_`.'),
      ),
    ),
    address_id: v.optional(
      v.pipe(
        v.union([AddressIdSchema, v.null()]),
        v.description(
          'Paddle ID of the address that this preview is for, prefixed with `add_`. Send one of `address_id`, `customer_ip_address`, or the `address` object when previewing.',
        ),
      ),
    ),
    business_id: v.optional(
      v.pipe(
        v.union([BusinessIdSchema, v.null()]),
        v.description('Paddle ID of the business that this preview is for, prefixed with `biz_`.'),
      ),
    ),
    currency_code: v.optional(
      v.pipe(
        v.union([CurrencyCodeSchema, v.null()]),
        v.description('Supported three-letter ISO 4217 currency code.'),
      ),
    ),
    discount_id: v.optional(
      v.pipe(
        v.union([DiscountIdSchema, v.null()]),
        v.description('Paddle ID of the discount applied to this preview, prefixed with `dsc_`.'),
      ),
    ),
    address: v.optional(
      v.pipe(
        v.union([AddressPreviewCreateSchema, v.null()]),
        v.description(
          'Address for this preview. Send one of `address_id`, `customer_ip_address`, or the `address` object when previewing.',
        ),
      ),
    ),
    customer_ip_address: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'IP address for this transaction preview. Send one of `address_id`, `customer_ip_address`, or the `address` object when previewing.',
        ),
      ),
    ),
    items: v.pipe(
      v.pipe(v.array(TransactionPricingPreviewItemSchema), v.minLength(1), v.maxLength(100)),
      v.description('List of items to preview price calculations for.'),
      v.metadata({ writeOnly: true }),
    ),
  }),
  v.metadata({ ref: 'TransactionPricingPreviewRequest' }),
)

export type TransactionPricingPreviewRequest = v.InferOutput<
  typeof TransactionPricingPreviewRequestSchema
>

export const ProductIncludeEnumSchema = v.pipe(
  v.literal('prices'),
  v.metadata({ ref: 'ProductIncludeEnum' }),
)

export type ProductIncludeEnum = v.InferOutput<typeof ProductIncludeEnumSchema>

export const TaxCategoryQueryEnumSchema = v.pipe(
  v.picklist([
    'digital-goods',
    'ebooks',
    'implementation-services',
    'professional-services',
    'saas',
    'software-programming-services',
    'standard',
    'training-services',
    'website-hosting',
  ]),
  v.metadata({ ref: 'TaxCategoryQueryEnum' }),
)

export type TaxCategoryQueryEnum = v.InferOutput<typeof TaxCategoryQueryEnumSchema>

export const ProductIncludesSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(ProductIdSchema, v.metadata({ readOnly: true })),
      name: ProductNameSchema,
      description: v.pipe(
        v.union([v.string(), v.null()]),
        v.description('Short description for this product.'),
      ),
      type: v.optional(CatalogTypeSchema, 'standard'),
      tax_category: TaxCategorySchema,
      image_url: v.pipe(
        v.union([ImageUrlSchema, v.null(), EmptyStringSchema]),
        v.description(
          'Image for this product. Included in the checkout and on some customer documents.',
        ),
      ),
      custom_data: v.pipe(
        v.union([CustomDataSchema, v.null()]),
        v.description('Your own structured key-value data.'),
      ),
      status: v.optional(StatusSchema, 'active'),
      import_meta: v.pipe(
        v.union([ImportMetaSchema, v.null()]),
        v.description('Import information for this entity. `null` if this entity is not imported.'),
      ),
      created_at: v.pipe(CreatedAtSchema, v.metadata({ readOnly: true })),
      updated_at: v.pipe(UpdatedAtSchema, v.metadata({ readOnly: true })),
      prices: v.optional(
        v.pipe(
          v.array(PriceSchema),
          v.description(
            'Prices for this product. Returned when the `include` parameter is used with the `prices` value.',
          ),
        ),
      ),
    }),
    v.description('Represents a product entity with included entities.'),
  ),
  v.metadata({ ref: 'ProductIncludes' }),
)

export type ProductIncludes = v.InferOutput<typeof ProductIncludesSchema>

export const ProductUpdateSchema = v.pipe(
  v.pipe(
    v.strictObject({
      name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(200)),
          v.description('Name of this product.'),
        ),
      ),
      description: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description('Short description for this product.'),
        ),
      ),
      type: v.optional(CatalogTypeSchema, 'standard'),
      tax_category: v.optional(TaxCategorySchema),
      image_url: v.optional(
        v.pipe(
          v.union([ImageUrlSchema, v.null(), EmptyStringSchema]),
          v.description(
            'Image for this product. Included in the checkout and on some customer documents.',
          ),
        ),
      ),
      custom_data: v.optional(
        v.pipe(
          v.union([CustomDataSchema, v.null()]),
          v.description('Your own structured key-value data.'),
        ),
      ),
      status: v.optional(StatusSchema),
    }),
    v.description('Represents a product entity when updating products.'),
  ),
  v.metadata({ ref: 'ProductUpdate' }),
)

export type ProductUpdate = v.InferOutput<typeof ProductUpdateSchema>

export const ReportStatusQueryEnumSchema = v.pipe(
  v.picklist(['pending', 'ready', 'failed', 'expired']),
  v.metadata({ ref: 'ReportStatusQueryEnum' }),
)

export type ReportStatusQueryEnum = v.InferOutput<typeof ReportStatusQueryEnumSchema>

export const ReportTypeAdjustmentsSchema = v.pipe(
  v.pipe(
    v.picklist(['adjustments', 'adjustment_line_items']),
    v.description('Type of report.'),
    v.metadata({ examples: ['adjustments'] }),
  ),
  v.metadata({ ref: 'ReportTypeAdjustments' }),
)

export type ReportTypeAdjustments = v.InferOutput<typeof ReportTypeAdjustmentsSchema>

export const ReportFilterAdjustmentsNameSchema = v.pipe(
  v.picklist(['action', 'currency_code', 'status', 'updated_at']),
  v.metadata({ ref: 'ReportFilterAdjustmentsName' }),
)

export type ReportFilterAdjustmentsName = v.InferOutput<typeof ReportFilterAdjustmentsNameSchema>

export const OperatorSchema = v.pipe(
  v.pipe(
    v.picklist(['lt', 'gte']),
    v.description('Operator to use when filtering.'),
    v.metadata({ examples: ['lt'] }),
  ),
  v.metadata({ ref: 'Operator' }),
)

export type Operator = v.InferOutput<typeof OperatorSchema>

export const ReportFilterAdjustmentsSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(ReportFilterAdjustmentsNameSchema, v.description('Field name to filter by.')),
      operator: v.pipe(
        v.union([OperatorSchema, v.null()]),
        v.description(
          'Operator to use when filtering. Valid when filtering by `updated_at`, `null` otherwise.',
        ),
      ),
      value: v.pipe(
        v.union([
          v.array(AdjustmentStatusSchema),
          v.array(AdjustmentActionSchema),
          TimestampSchema,
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.array(v.string()),
          v.string(),
        ]),
        v.description(
          'Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.',
        ),
      ),
    }),
    v.description(
      'Filter criteria for this report. If no `gte` filter for `updated_at` is passed when creating, reports are filtered to include data updated in the last month. This means `updated_at` is greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month.',
    ),
  ),
  v.metadata({ ref: 'ReportFilterAdjustments' }),
)

export type ReportFilterAdjustments = v.InferOutput<typeof ReportFilterAdjustmentsSchema>

export const ReportAdjustmentsModelSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(
        PaddleIdSchema,
        v.description('Unique Paddle ID for this report, prefixed with `rep_`'),
        v.metadata({ readOnly: true }),
      ),
      status: v.pipe(v.optional(ReportStatusSchema, 'pending'), v.metadata({ readOnly: true })),
      rows: v.pipe(
        v.union([v.pipe(v.number(), v.integer()), v.null()]),
        v.description('Number of records in this report. `null` if the report is `pending`.'),
        v.metadata({ readOnly: true }),
      ),
      expires_at: v.pipe(
        v.union([TimestampSchema, v.null()]),
        v.description(
          'RFC 3339 datetime string of when this report expires. The report is no longer available to download after this date.',
        ),
        v.metadata({ readOnly: true }),
      ),
      updated_at: v.pipe(
        UpdatedAtSchema,
        v.description('RFC 3339 datetime string of when this report was last updated.'),
        v.metadata({ readOnly: true }),
      ),
      created_at: v.pipe(
        CreatedAtSchema,
        v.description('RFC 3339 datetime string of when this report was created.'),
        v.metadata({ readOnly: true }),
      ),
      type: v.pipe(ReportTypeAdjustmentsSchema, v.description('Type of report to create.')),
      filters: v.pipe(
        v.pipe(v.array(ReportFilterAdjustmentsSchema), v.maxLength(10)),
        v.description(
          'Filter criteria for this report. If no `gte` filter for `updated_at` is passed, reports are filtered to include data updated in the last month. This means `updated_at` is greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month.',
        ),
      ),
    }),
    v.description('Entity when working with reports for adjustments or adjustment line items.'),
  ),
  v.metadata({ ref: 'ReportAdjustmentsModel' }),
)

export type ReportAdjustmentsModel = v.InferOutput<typeof ReportAdjustmentsModelSchema>

export const ReportTypeTransactionsSchema = v.pipe(
  v.pipe(
    v.picklist(['transactions', 'transaction_line_items']),
    v.description('Type of report.'),
    v.metadata({ examples: ['transactions'] }),
  ),
  v.metadata({ ref: 'ReportTypeTransactions' }),
)

export type ReportTypeTransactions = v.InferOutput<typeof ReportTypeTransactionsSchema>

export const ReportFilterTransactionsItemNameSchema = v.pipe(
  v.pipe(
    v.picklist(['collection_mode', 'currency_code', 'origin', 'status', 'updated_at']),
    v.description('Field name to filter by.'),
  ),
  v.metadata({ ref: 'ReportFilterTransactionsItemName' }),
)

export type ReportFilterTransactionsItemName = v.InferOutput<
  typeof ReportFilterTransactionsItemNameSchema
>

export const ReportFilterTransactionsSchema = v.pipe(
  v.object({
    name: v.pipe(ReportFilterTransactionsItemNameSchema, v.description('Field name to filter by.')),
    operator: v.pipe(
      v.union([OperatorSchema, v.null()]),
      v.description(
        'Operator to use when filtering. Valid when filtering by `updated_at`, `null` otherwise.',
      ),
    ),
    value: v.pipe(
      v.union([v.array(v.string()), v.string()]),
      v.description(
        'Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.',
      ),
    ),
  }),
  v.metadata({ ref: 'ReportFilterTransactions' }),
)

export type ReportFilterTransactions = v.InferOutput<typeof ReportFilterTransactionsSchema>

export const ReportTransactionsModelSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(
        PaddleIdSchema,
        v.description('Unique Paddle ID for this report, prefixed with `rep_`'),
        v.metadata({ readOnly: true }),
      ),
      status: v.pipe(v.optional(ReportStatusSchema, 'pending'), v.metadata({ readOnly: true })),
      rows: v.pipe(
        v.union([v.pipe(v.number(), v.integer()), v.null()]),
        v.description('Number of records in this report. `null` if the report is `pending`.'),
        v.metadata({ readOnly: true }),
      ),
      expires_at: v.pipe(
        v.union([TimestampSchema, v.null()]),
        v.description(
          'RFC 3339 datetime string of when this report expires. The report is no longer available to download after this date.',
        ),
        v.metadata({ readOnly: true }),
      ),
      updated_at: v.pipe(
        UpdatedAtSchema,
        v.description('RFC 3339 datetime string of when this report was last updated.'),
        v.metadata({ readOnly: true }),
      ),
      created_at: v.pipe(
        CreatedAtSchema,
        v.description('RFC 3339 datetime string of when this report was created.'),
        v.metadata({ readOnly: true }),
      ),
      type: v.pipe(ReportTypeTransactionsSchema, v.description('Type of report to create.')),
      filters: v.pipe(
        v.pipe(v.array(ReportFilterTransactionsSchema), v.maxLength(10)),
        v.description(
          'Filter criteria for this report. If no `gte` filter for `updated_at` is passed, reports are filtered to include data updated in the last month. This means `updated_at` is greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month.',
        ),
      ),
    }),
    v.description('Entity when working with reports for transaction or transaction line items.'),
  ),
  v.metadata({ ref: 'ReportTransactionsModel' }),
)

export type ReportTransactionsModel = v.InferOutput<typeof ReportTransactionsModelSchema>

export const ReportTypeProductsPricesSchema = v.pipe(
  v.pipe(
    v.literal('products_prices'),
    v.description('Type of report.'),
    v.metadata({ examples: ['products_prices'] }),
  ),
  v.metadata({ ref: 'ReportTypeProductsPrices' }),
)

export type ReportTypeProductsPrices = v.InferOutput<typeof ReportTypeProductsPricesSchema>

export const ReportFilterProductsPricesNameSchema = v.pipe(
  v.pipe(
    v.picklist([
      'product_status',
      'price_status',
      'product_type',
      'price_type',
      'product_updated_at',
      'price_updated_at',
    ]),
    v.description('Field name to filter by.'),
  ),
  v.metadata({ ref: 'ReportFilterProductsPricesName' }),
)

export type ReportFilterProductsPricesName = v.InferOutput<
  typeof ReportFilterProductsPricesNameSchema
>

export const ReportFilterProductsPricesSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(ReportFilterProductsPricesNameSchema, v.description('Field name to filter by.')),
      operator: v.pipe(
        v.union([OperatorSchema, v.null()]),
        v.description(
          'Operator to use when filtering. Valid when filtering by `updated_at`, `null` otherwise.',
        ),
      ),
      value: v.pipe(
        v.union([v.array(v.string()), v.string()]),
        v.description('Value to filter by.'),
      ),
    }),
    v.description('List of filters applied to this report.'),
  ),
  v.metadata({ ref: 'ReportFilterProductsPrices' }),
)

export type ReportFilterProductsPrices = v.InferOutput<typeof ReportFilterProductsPricesSchema>

export const ReportProductsPricesModelSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(
        PaddleIdSchema,
        v.description('Unique Paddle ID for this report, prefixed with `rep_`'),
        v.metadata({ readOnly: true }),
      ),
      status: v.pipe(v.optional(ReportStatusSchema, 'pending'), v.metadata({ readOnly: true })),
      rows: v.pipe(
        v.union([v.pipe(v.number(), v.integer()), v.null()]),
        v.description('Number of records in this report. `null` if the report is `pending`.'),
        v.metadata({ readOnly: true }),
      ),
      expires_at: v.pipe(
        v.union([TimestampSchema, v.null()]),
        v.description(
          'RFC 3339 datetime string of when this report expires. The report is no longer available to download after this date.',
        ),
        v.metadata({ readOnly: true }),
      ),
      updated_at: v.pipe(
        UpdatedAtSchema,
        v.description('RFC 3339 datetime string of when this report was last updated.'),
        v.metadata({ readOnly: true }),
      ),
      created_at: v.pipe(
        CreatedAtSchema,
        v.description('RFC 3339 datetime string of when this report was created.'),
        v.metadata({ readOnly: true }),
      ),
      type: v.pipe(
        ReportTypeProductsPricesSchema,
        v.description('Type of report to create.'),
        v.metadata({ examples: ['products_prices'] }),
      ),
      filters: v.pipe(
        v.pipe(v.array(ReportFilterProductsPricesSchema), v.maxLength(10)),
        v.description(
          'Filter criteria for this report. `product_updated_at` and `price_updated_at` are defaulted independently: a field with no `gte` filter is filtered to include data updated in the last month, even when the other field has one. This means the field is set to greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month.',
        ),
      ),
    }),
    v.description('Entity when working with a products and prices report.'),
  ),
  v.metadata({ ref: 'ReportProductsPricesModel' }),
)

export type ReportProductsPricesModel = v.InferOutput<typeof ReportProductsPricesModelSchema>

export const ReportTypeDiscountsSchema = v.pipe(
  v.pipe(
    v.literal('discounts'),
    v.description('Type of report.'),
    v.metadata({ examples: ['discounts'] }),
  ),
  v.metadata({ ref: 'ReportTypeDiscounts' }),
)

export type ReportTypeDiscounts = v.InferOutput<typeof ReportTypeDiscountsSchema>

export const ReportFilterDiscountsItemNameSchema = v.pipe(
  v.pipe(v.picklist(['type', 'status', 'updated_at']), v.description('Field name to filter by.')),
  v.metadata({ ref: 'ReportFilterDiscountsItemName' }),
)

export type ReportFilterDiscountsItemName = v.InferOutput<
  typeof ReportFilterDiscountsItemNameSchema
>

export const ReportFilterDiscountsSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(ReportFilterDiscountsItemNameSchema, v.description('Field name to filter by.')),
      operator: v.pipe(
        v.union([OperatorSchema, v.null()]),
        v.description(
          'Operator to use when filtering. Valid when filtering by `updated_at`, `null` otherwise.',
        ),
      ),
      value: v.pipe(
        v.union([v.array(v.string()), v.string()]),
        v.description(
          'Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.',
        ),
      ),
    }),
    v.description('List of filters applied to this report.'),
  ),
  v.metadata({ ref: 'ReportFilterDiscounts' }),
)

export type ReportFilterDiscounts = v.InferOutput<typeof ReportFilterDiscountsSchema>

export const ReportDiscountsModelSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(
        PaddleIdSchema,
        v.description('Unique Paddle ID for this report, prefixed with `rep_`'),
        v.metadata({ readOnly: true }),
      ),
      status: v.pipe(v.optional(ReportStatusSchema, 'pending'), v.metadata({ readOnly: true })),
      rows: v.pipe(
        v.union([v.pipe(v.number(), v.integer()), v.null()]),
        v.description('Number of records in this report. `null` if the report is `pending`.'),
        v.metadata({ readOnly: true }),
      ),
      expires_at: v.pipe(
        v.union([TimestampSchema, v.null()]),
        v.description(
          'RFC 3339 datetime string of when this report expires. The report is no longer available to download after this date.',
        ),
        v.metadata({ readOnly: true }),
      ),
      updated_at: v.pipe(
        UpdatedAtSchema,
        v.description('RFC 3339 datetime string of when this report was last updated.'),
        v.metadata({ readOnly: true }),
      ),
      created_at: v.pipe(
        CreatedAtSchema,
        v.description('RFC 3339 datetime string of when this report was created.'),
        v.metadata({ readOnly: true }),
      ),
      type: v.pipe(
        ReportTypeDiscountsSchema,
        v.description('Type of report to create.'),
        v.metadata({ examples: ['discounts'] }),
      ),
      filters: v.pipe(
        v.pipe(v.array(ReportFilterDiscountsSchema), v.maxLength(10)),
        v.description(
          'Filter criteria for this report. If no `gte` filter for `updated_at` is passed, reports are filtered to include data updated in the last month. This means `updated_at` is greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month.',
        ),
      ),
    }),
    v.description('Entity when working with a discounts report.'),
  ),
  v.metadata({ ref: 'ReportDiscountsModel' }),
)

export type ReportDiscountsModel = v.InferOutput<typeof ReportDiscountsModelSchema>

export const ReportTypeBalanceSchema = v.pipe(
  v.pipe(
    v.literal('balance'),
    v.description('Type of report.'),
    v.metadata({ examples: ['balance'], deprecated: true }),
  ),
  v.metadata({ ref: 'ReportTypeBalance' }),
)

export type ReportTypeBalance = v.InferOutput<typeof ReportTypeBalanceSchema>

export const ReportFilterBalanceNameSchema = v.pipe(
  v.pipe(v.literal('updated_at'), v.description('Field name to filter by.')),
  v.metadata({ ref: 'ReportFilterBalanceName' }),
)

export type ReportFilterBalanceName = v.InferOutput<typeof ReportFilterBalanceNameSchema>

export const ReportFilterBalanceSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(ReportFilterBalanceNameSchema, v.description('Field name to filter by.')),
      operator: v.pipe(
        v.union([OperatorSchema, v.null()]),
        v.description(
          'Operator to use when filtering. Valid when filtering by `updated_at`, `null` otherwise.',
        ),
      ),
      value: v.pipe(
        v.union([v.array(v.string()), v.string()]),
        v.description(
          'Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.',
        ),
      ),
    }),
    v.description('List of filters applied to this report.'),
  ),
  v.metadata({ ref: 'ReportFilterBalance' }),
)

export type ReportFilterBalance = v.InferOutput<typeof ReportFilterBalanceSchema>

export const ReportBalanceModelSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(
        PaddleIdSchema,
        v.description('Unique Paddle ID for this report, prefixed with `rep_`'),
        v.metadata({ readOnly: true }),
      ),
      status: v.pipe(v.optional(ReportStatusSchema, 'pending'), v.metadata({ readOnly: true })),
      rows: v.pipe(
        v.union([v.pipe(v.number(), v.integer()), v.null()]),
        v.description('Number of records in this report. `null` if the report is `pending`.'),
        v.metadata({ readOnly: true }),
      ),
      expires_at: v.pipe(
        v.union([TimestampSchema, v.null()]),
        v.description(
          'RFC 3339 datetime string of when this report expires. The report is no longer available to download after this date.',
        ),
        v.metadata({ readOnly: true }),
      ),
      updated_at: v.pipe(
        UpdatedAtSchema,
        v.description('RFC 3339 datetime string of when this report was last updated.'),
        v.metadata({ readOnly: true }),
      ),
      created_at: v.pipe(
        CreatedAtSchema,
        v.description('RFC 3339 datetime string of when this report was created.'),
        v.metadata({ readOnly: true }),
      ),
      type: v.pipe(
        ReportTypeBalanceSchema,
        v.description('Type of report to create.'),
        v.metadata({ examples: ['balance'] }),
      ),
      filters: v.pipe(
        v.pipe(v.array(ReportFilterBalanceSchema), v.maxLength(10)),
        v.description(
          'Filter criteria for this report. If no `gte` filter for `updated_at` is passed, reports are filtered to include data updated in the last month. This means `updated_at` is greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month.',
        ),
      ),
    }),
    v.description('Entity when working with a balance report. Deprecated.'),
    v.metadata({ deprecated: true }),
  ),
  v.metadata({ ref: 'ReportBalanceModel' }),
)

export type ReportBalanceModel = v.InferOutput<typeof ReportBalanceModelSchema>

export const ReportTypePayoutReconciliationSchema = v.pipe(
  v.pipe(
    v.literal('payout_reconciliation'),
    v.description('Type of report.'),
    v.metadata({ examples: ['payout_reconciliation'] }),
  ),
  v.metadata({ ref: 'ReportTypePayoutReconciliation' }),
)

export type ReportTypePayoutReconciliation = v.InferOutput<
  typeof ReportTypePayoutReconciliationSchema
>

export const ReportFilterReconciliationNameSchema = v.pipe(
  v.pipe(
    v.picklist([
      'remittance_reference',
      'transaction_updated_at',
      'balance_movement_date',
      'balance_movement_type',
    ]),
    v.description('Field name to filter by.'),
  ),
  v.metadata({ ref: 'ReportFilterReconciliationName' }),
)

export type ReportFilterReconciliationName = v.InferOutput<
  typeof ReportFilterReconciliationNameSchema
>

export const BalanceMovementTypeSchema = v.pipe(
  v.pipe(
    v.picklist([
      'rebate',
      'swift_fee',
      'sale',
      'refund',
      'chargeback_warning',
      'chargeback_warning_reverse',
      'chargeback',
      'chargeback_reverse',
      'credit',
    ]),
    v.description('Type of balance movement to filter by.'),
  ),
  v.metadata({ ref: 'BalanceMovementType' }),
)

export type BalanceMovementType = v.InferOutput<typeof BalanceMovementTypeSchema>

export const ReportFilterReconciliationSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(ReportFilterReconciliationNameSchema, v.description('Field name to filter by.')),
      operator: v.pipe(
        v.union([OperatorSchema, v.null()]),
        v.description(
          'Operator to use when filtering. Valid when filtering by `transaction_updated_at` or `balance_movement_date`, must be `null` otherwise.',
        ),
      ),
      value: v.pipe(
        v.union([v.array(v.string()), v.string(), v.array(BalanceMovementTypeSchema)]),
        v.description(
          'Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.',
        ),
      ),
    }),
    v.description('List of filters applied to this report.'),
  ),
  v.metadata({ ref: 'ReportFilterReconciliation' }),
)

export type ReportFilterReconciliation = v.InferOutput<typeof ReportFilterReconciliationSchema>

export const ReportPayoutReconciliationModelSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(
        PaddleIdSchema,
        v.description('Unique Paddle ID for this report, prefixed with `rep_`'),
        v.metadata({ readOnly: true }),
      ),
      status: v.pipe(v.optional(ReportStatusSchema, 'pending'), v.metadata({ readOnly: true })),
      rows: v.pipe(
        v.union([v.pipe(v.number(), v.integer()), v.null()]),
        v.description('Number of records in this report. `null` if the report is `pending`.'),
        v.metadata({ readOnly: true }),
      ),
      expires_at: v.pipe(
        v.union([TimestampSchema, v.null()]),
        v.description(
          'RFC 3339 datetime string of when this report expires. The report is no longer available to download after this date.',
        ),
        v.metadata({ readOnly: true }),
      ),
      updated_at: v.pipe(
        UpdatedAtSchema,
        v.description('RFC 3339 datetime string of when this report was last updated.'),
        v.metadata({ readOnly: true }),
      ),
      created_at: v.pipe(
        CreatedAtSchema,
        v.description('RFC 3339 datetime string of when this report was created.'),
        v.metadata({ readOnly: true }),
      ),
      type: v.pipe(
        ReportTypePayoutReconciliationSchema,
        v.description('Type of report to create.'),
        v.metadata({ examples: ['payout_reconciliation'] }),
      ),
      filters: v.pipe(
        v.pipe(v.array(ReportFilterReconciliationSchema), v.maxLength(10)),
        v.description(
          'Filter criteria for this report. If none of a `gte` filter for `transaction_updated_at`, a `remittance_reference` filter, or a `balance_movement_date` filter is passed, reports are filtered to include data updated in the last month. This means `transaction_updated_at` is greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month.',
        ),
      ),
    }),
    v.description('Entity when working with a reconciliation report.'),
  ),
  v.metadata({ ref: 'ReportPayoutReconciliationModel' }),
)

export type ReportPayoutReconciliationModel = v.InferOutput<
  typeof ReportPayoutReconciliationModelSchema
>

export const ReportTypeCheckoutsSchema = v.pipe(
  v.pipe(
    v.literal('checkouts'),
    v.description('Type of report.'),
    v.metadata({ examples: ['checkouts'] }),
  ),
  v.metadata({ ref: 'ReportTypeCheckouts' }),
)

export type ReportTypeCheckouts = v.InferOutput<typeof ReportTypeCheckoutsSchema>

export const ReportFilterCheckoutsNameSchema = v.pipe(
  v.pipe(
    v.picklist(['checkout_created_at', 'customer_country_code']),
    v.description('Field name to filter by.'),
  ),
  v.metadata({ ref: 'ReportFilterCheckoutsName' }),
)

export type ReportFilterCheckoutsName = v.InferOutput<typeof ReportFilterCheckoutsNameSchema>

export const ReportFilterCheckoutsSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(ReportFilterCheckoutsNameSchema, v.description('Field name to filter by.')),
      operator: v.pipe(
        v.union([OperatorSchema, v.null()]),
        v.description(
          'Operator to use when filtering. Valid when filtering by `checkout_created_at` (must be `gte` or `lt`), `null` otherwise.',
        ),
      ),
      value: v.pipe(
        v.union([v.array(v.string()), v.string()]),
        v.description(
          'Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.',
        ),
      ),
    }),
    v.description('List of filters applied to this report.'),
  ),
  v.metadata({ ref: 'ReportFilterCheckouts' }),
)

export type ReportFilterCheckouts = v.InferOutput<typeof ReportFilterCheckoutsSchema>

export const ReportCheckoutsModelSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(
        PaddleIdSchema,
        v.description('Unique Paddle ID for this report, prefixed with `rep_`'),
        v.metadata({ readOnly: true }),
      ),
      status: v.pipe(v.optional(ReportStatusSchema, 'pending'), v.metadata({ readOnly: true })),
      rows: v.pipe(
        v.union([v.pipe(v.number(), v.integer()), v.null()]),
        v.description('Number of records in this report. `null` if the report is `pending`.'),
        v.metadata({ readOnly: true }),
      ),
      expires_at: v.pipe(
        v.union([TimestampSchema, v.null()]),
        v.description(
          'RFC 3339 datetime string of when this report expires. The report is no longer available to download after this date.',
        ),
        v.metadata({ readOnly: true }),
      ),
      updated_at: v.pipe(
        UpdatedAtSchema,
        v.description('RFC 3339 datetime string of when this report was last updated.'),
        v.metadata({ readOnly: true }),
      ),
      created_at: v.pipe(
        CreatedAtSchema,
        v.description('RFC 3339 datetime string of when this report was created.'),
        v.metadata({ readOnly: true }),
      ),
      type: v.pipe(
        ReportTypeCheckoutsSchema,
        v.description('Type of report to create.'),
        v.metadata({ examples: ['checkouts'] }),
      ),
      filters: v.pipe(
        v.pipe(v.array(ReportFilterCheckoutsSchema), v.maxLength(10)),
        v.description(
          'Filter criteria for this report. If no `gte` filter for `checkout_created_at` is passed, reports are filtered to include checkouts created in the last month. This means `checkout_created_at` is greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month. To filter by a specific date range, pass two `checkout_created_at` filters with `gte` and `lt` operators.',
        ),
      ),
    }),
    v.description('Entity when working with a checkouts report.'),
  ),
  v.metadata({ ref: 'ReportCheckoutsModel' }),
)

export type ReportCheckoutsModel = v.InferOutput<typeof ReportCheckoutsModelSchema>

export const ReportTypeSubscriptionsSchema = v.pipe(
  v.pipe(
    v.literal('subscriptions'),
    v.description('Type of report.'),
    v.metadata({ examples: ['subscriptions'] }),
  ),
  v.metadata({ ref: 'ReportTypeSubscriptions' }),
)

export type ReportTypeSubscriptions = v.InferOutput<typeof ReportTypeSubscriptionsSchema>

export const ReportFilterSubscriptionsNameSchema = v.pipe(
  v.pipe(
    v.picklist([
      'subscription_status',
      'subscription_created_at',
      'customer_country_code',
      'subscription_scheduled_change_action',
    ]),
    v.description('Field name to filter by.'),
  ),
  v.metadata({ ref: 'ReportFilterSubscriptionsName' }),
)

export type ReportFilterSubscriptionsName = v.InferOutput<
  typeof ReportFilterSubscriptionsNameSchema
>

export const SubscriptionStatusFilterSchema = v.pipe(
  v.pipe(
    v.picklist(['active', 'canceled', 'past_due', 'paused', 'trialing']),
    v.description('Subscription status to filter by.'),
  ),
  v.metadata({ ref: 'SubscriptionStatusFilter' }),
)

export type SubscriptionStatusFilter = v.InferOutput<typeof SubscriptionStatusFilterSchema>

export const SubscriptionScheduledChangeActionFilterSchema = v.pipe(
  v.pipe(
    v.picklist(['cancel', 'pause', 'resume', 'none']),
    v.description('Scheduled change action to filter by.'),
  ),
  v.metadata({ ref: 'SubscriptionScheduledChangeActionFilter' }),
)

export type SubscriptionScheduledChangeActionFilter = v.InferOutput<
  typeof SubscriptionScheduledChangeActionFilterSchema
>

export const ReportFilterSubscriptionsSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(ReportFilterSubscriptionsNameSchema, v.description('Field name to filter by.')),
      operator: v.pipe(
        v.union([OperatorSchema, v.null()]),
        v.description(
          'Operator to use when filtering. Valid when filtering by `subscription_created_at` (must be `gte` or `lt`), `null` otherwise.',
        ),
      ),
      value: v.pipe(
        v.union([
          v.array(v.string()),
          v.string(),
          v.array(SubscriptionStatusFilterSchema),
          v.array(SubscriptionScheduledChangeActionFilterSchema),
        ]),
        v.description(
          'Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.',
        ),
      ),
    }),
    v.description('List of filters applied to this report.'),
  ),
  v.metadata({ ref: 'ReportFilterSubscriptions' }),
)

export type ReportFilterSubscriptions = v.InferOutput<typeof ReportFilterSubscriptionsSchema>

export const ReportSubscriptionsModelSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(
        PaddleIdSchema,
        v.description('Unique Paddle ID for this report, prefixed with `rep_`'),
        v.metadata({ readOnly: true }),
      ),
      status: v.pipe(v.optional(ReportStatusSchema, 'pending'), v.metadata({ readOnly: true })),
      rows: v.pipe(
        v.union([v.pipe(v.number(), v.integer()), v.null()]),
        v.description('Number of records in this report. `null` if the report is `pending`.'),
        v.metadata({ readOnly: true }),
      ),
      expires_at: v.pipe(
        v.union([TimestampSchema, v.null()]),
        v.description(
          'RFC 3339 datetime string of when this report expires. The report is no longer available to download after this date.',
        ),
        v.metadata({ readOnly: true }),
      ),
      updated_at: v.pipe(
        UpdatedAtSchema,
        v.description('RFC 3339 datetime string of when this report was last updated.'),
        v.metadata({ readOnly: true }),
      ),
      created_at: v.pipe(
        CreatedAtSchema,
        v.description('RFC 3339 datetime string of when this report was created.'),
        v.metadata({ readOnly: true }),
      ),
      type: v.pipe(
        ReportTypeSubscriptionsSchema,
        v.description('Type of report to create.'),
        v.metadata({ examples: ['subscriptions'] }),
      ),
      filters: v.pipe(
        v.pipe(v.array(ReportFilterSubscriptionsSchema), v.maxLength(10)),
        v.description(
          "Filter criteria for this report. Subscriptions reports have no default date range. If you don't pass a `subscription_created_at` filter, reports include all your subscriptions. To filter by a specific date range, pass two `subscription_created_at` filters with `gte` and `lt` operators.",
        ),
      ),
    }),
    v.description('Entity when working with a subscriptions report.'),
  ),
  v.metadata({ ref: 'ReportSubscriptionsModel' }),
)

export type ReportSubscriptionsModel = v.InferOutput<typeof ReportSubscriptionsModelSchema>

export const ReportSchema = v.pipe(
  v.pipe(
    v.union([
      ReportAdjustmentsModelSchema,
      ReportTransactionsModelSchema,
      ReportProductsPricesModelSchema,
      ReportDiscountsModelSchema,
      ReportBalanceModelSchema,
      ReportPayoutReconciliationModelSchema,
      ReportCheckoutsModelSchema,
      ReportSubscriptionsModelSchema,
    ]),
    v.description('Represents a report entity.'),
  ),
  v.metadata({ ref: 'Report' }),
)

export type Report = v.InferOutput<typeof ReportSchema>

export const ReportFilterAdjustmentsCreateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(ReportFilterAdjustmentsNameSchema, v.description('Field name to filter by.')),
        operator: v.pipe(
          v.union([OperatorSchema, v.null()]),
          v.description(
            'Operator to use when filtering. Valid when filtering by `updated_at`, `null` otherwise.',
          ),
        ),
        value: v.pipe(
          v.union([
            v.array(AdjustmentStatusSchema),
            v.array(AdjustmentActionSchema),
            TimestampSchema,
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.array(v.string()),
            v.string(),
          ]),
          v.description(
            'Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.',
          ),
        ),
      }),
    ),
    v.description(
      'Filter criteria for this report. If no `gte` filter for `updated_at` is passed when creating, reports are filtered to include data updated in the last month. This means `updated_at` is greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month.',
    ),
  ),
  v.metadata({ ref: 'ReportFilterAdjustmentsCreate' }),
)

export type ReportFilterAdjustmentsCreate = v.InferOutput<
  typeof ReportFilterAdjustmentsCreateSchema
>

export const ReportAdjustmentsCreateModelSchema = v.pipe(
  v.pipe(
    v.object({
      type: v.pipe(ReportTypeAdjustmentsSchema, v.description('Type of report to create.')),
      filters: v.optional(
        v.pipe(
          v.pipe(v.array(ReportFilterAdjustmentsCreateSchema), v.maxLength(10)),
          v.description(
            'Filter criteria for this report. If no `gte` filter for `updated_at` is passed, reports are filtered to include data updated in the last month. This means `updated_at` is greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month.',
          ),
        ),
      ),
    }),
    v.description('Entity when working with reports for adjustments or adjustment line items.'),
  ),
  v.metadata({ ref: 'ReportAdjustmentsCreateModel' }),
)

export type ReportAdjustmentsCreateModel = v.InferOutput<typeof ReportAdjustmentsCreateModelSchema>

export const ReportFilterTransactionsCreateSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        ReportFilterTransactionsItemNameSchema,
        v.description('Field name to filter by.'),
      ),
      operator: v.pipe(
        v.union([OperatorSchema, v.null()]),
        v.description(
          'Operator to use when filtering. Valid when filtering by `updated_at`, `null` otherwise.',
        ),
      ),
      value: v.pipe(
        v.union([v.array(v.string()), v.string()]),
        v.description(
          'Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'ReportFilterTransactionsCreate' }),
)

export type ReportFilterTransactionsCreate = v.InferOutput<
  typeof ReportFilterTransactionsCreateSchema
>

export const ReportTransactionsCreateModelSchema = v.pipe(
  v.pipe(
    v.object({
      type: v.pipe(ReportTypeTransactionsSchema, v.description('Type of report to create.')),
      filters: v.optional(
        v.pipe(
          v.pipe(v.array(ReportFilterTransactionsCreateSchema), v.maxLength(10)),
          v.description(
            'Filter criteria for this report. If no `gte` filter for `updated_at` is passed, reports are filtered to include data updated in the last month. This means `updated_at` is greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month.',
          ),
        ),
      ),
    }),
    v.description('Entity when working with reports for transaction or transaction line items.'),
  ),
  v.metadata({ ref: 'ReportTransactionsCreateModel' }),
)

export type ReportTransactionsCreateModel = v.InferOutput<
  typeof ReportTransactionsCreateModelSchema
>

export const ReportFilterProductsPricesCreateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(
          ReportFilterProductsPricesNameSchema,
          v.description('Field name to filter by.'),
        ),
        operator: v.pipe(
          v.union([OperatorSchema, v.null()]),
          v.description(
            'Operator to use when filtering. Valid when filtering by `updated_at`, `null` otherwise.',
          ),
        ),
        value: v.pipe(
          v.union([v.array(v.string()), v.string()]),
          v.description('Value to filter by.'),
        ),
      }),
    ),
    v.description('List of filters applied to this report.'),
  ),
  v.metadata({ ref: 'ReportFilterProductsPricesCreate' }),
)

export type ReportFilterProductsPricesCreate = v.InferOutput<
  typeof ReportFilterProductsPricesCreateSchema
>

export const ReportProductsPricesCreateModelSchema = v.pipe(
  v.pipe(
    v.object({
      type: v.pipe(
        ReportTypeProductsPricesSchema,
        v.description('Type of report to create.'),
        v.metadata({ examples: ['products_prices'] }),
      ),
      filters: v.optional(
        v.pipe(
          v.pipe(v.array(ReportFilterProductsPricesCreateSchema), v.maxLength(10)),
          v.description(
            'Filter criteria for this report. `product_updated_at` and `price_updated_at` are defaulted independently: a field with no `gte` filter is filtered to include data updated in the last month, even when the other field has one. This means the field is set to greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month.',
          ),
        ),
      ),
    }),
    v.description('Entity when working with a products and prices report.'),
  ),
  v.metadata({ ref: 'ReportProductsPricesCreateModel' }),
)

export type ReportProductsPricesCreateModel = v.InferOutput<
  typeof ReportProductsPricesCreateModelSchema
>

export const ReportFilterDiscountsCreateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(
          ReportFilterDiscountsItemNameSchema,
          v.description('Field name to filter by.'),
        ),
        operator: v.pipe(
          v.union([OperatorSchema, v.null()]),
          v.description(
            'Operator to use when filtering. Valid when filtering by `updated_at`, `null` otherwise.',
          ),
        ),
        value: v.pipe(
          v.union([v.array(v.string()), v.string()]),
          v.description(
            'Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.',
          ),
        ),
      }),
    ),
    v.description('List of filters applied to this report.'),
  ),
  v.metadata({ ref: 'ReportFilterDiscountsCreate' }),
)

export type ReportFilterDiscountsCreate = v.InferOutput<typeof ReportFilterDiscountsCreateSchema>

export const ReportDiscountsCreateModelSchema = v.pipe(
  v.pipe(
    v.object({
      type: v.pipe(
        ReportTypeDiscountsSchema,
        v.description('Type of report to create.'),
        v.metadata({ examples: ['discounts'] }),
      ),
      filters: v.optional(
        v.pipe(
          v.pipe(v.array(ReportFilterDiscountsCreateSchema), v.maxLength(10)),
          v.description(
            'Filter criteria for this report. If no `gte` filter for `updated_at` is passed, reports are filtered to include data updated in the last month. This means `updated_at` is greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month.',
          ),
        ),
      ),
    }),
    v.description('Entity when working with a discounts report.'),
  ),
  v.metadata({ ref: 'ReportDiscountsCreateModel' }),
)

export type ReportDiscountsCreateModel = v.InferOutput<typeof ReportDiscountsCreateModelSchema>

export const ReportFilterBalanceCreateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(ReportFilterBalanceNameSchema, v.description('Field name to filter by.')),
        operator: v.pipe(
          v.union([OperatorSchema, v.null()]),
          v.description(
            'Operator to use when filtering. Valid when filtering by `updated_at`, `null` otherwise.',
          ),
        ),
        value: v.pipe(
          v.union([v.array(v.string()), v.string()]),
          v.description(
            'Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.',
          ),
        ),
      }),
    ),
    v.description('List of filters applied to this report.'),
  ),
  v.metadata({ ref: 'ReportFilterBalanceCreate' }),
)

export type ReportFilterBalanceCreate = v.InferOutput<typeof ReportFilterBalanceCreateSchema>

export const ReportBalanceCreateModelSchema = v.pipe(
  v.pipe(
    v.object({
      type: v.pipe(
        ReportTypeBalanceSchema,
        v.description('Type of report to create.'),
        v.metadata({ examples: ['balance'] }),
      ),
      filters: v.optional(
        v.pipe(
          v.pipe(v.array(ReportFilterBalanceCreateSchema), v.maxLength(10)),
          v.description(
            'Filter criteria for this report. If no `gte` filter for `updated_at` is passed, reports are filtered to include data updated in the last month. This means `updated_at` is greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month.',
          ),
        ),
      ),
    }),
    v.description('Entity when working with a balance report. Deprecated.'),
    v.metadata({ deprecated: true }),
  ),
  v.metadata({ ref: 'ReportBalanceCreateModel' }),
)

export type ReportBalanceCreateModel = v.InferOutput<typeof ReportBalanceCreateModelSchema>

export const ReportFilterReconciliationCreateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(
          ReportFilterReconciliationNameSchema,
          v.description('Field name to filter by.'),
        ),
        operator: v.pipe(
          v.union([OperatorSchema, v.null()]),
          v.description(
            'Operator to use when filtering. Valid when filtering by `transaction_updated_at` or `balance_movement_date`, must be `null` otherwise.',
          ),
        ),
        value: v.pipe(
          v.union([v.array(v.string()), v.string(), v.array(BalanceMovementTypeSchema)]),
          v.description(
            'Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.',
          ),
        ),
      }),
    ),
    v.description('List of filters applied to this report.'),
  ),
  v.metadata({ ref: 'ReportFilterReconciliationCreate' }),
)

export type ReportFilterReconciliationCreate = v.InferOutput<
  typeof ReportFilterReconciliationCreateSchema
>

export const ReportPayoutReconciliationCreateModelSchema = v.pipe(
  v.pipe(
    v.object({
      type: v.pipe(
        ReportTypePayoutReconciliationSchema,
        v.description('Type of report to create.'),
        v.metadata({ examples: ['payout_reconciliation'] }),
      ),
      filters: v.optional(
        v.pipe(
          v.pipe(v.array(ReportFilterReconciliationCreateSchema), v.maxLength(10)),
          v.description(
            'Filter criteria for this report. If none of a `gte` filter for `transaction_updated_at`, a `remittance_reference` filter, or a `balance_movement_date` filter is passed, reports are filtered to include data updated in the last month. This means `transaction_updated_at` is greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month.',
          ),
        ),
      ),
    }),
    v.description('Entity when working with a reconciliation report.'),
  ),
  v.metadata({ ref: 'ReportPayoutReconciliationCreateModel' }),
)

export type ReportPayoutReconciliationCreateModel = v.InferOutput<
  typeof ReportPayoutReconciliationCreateModelSchema
>

export const ReportFilterCheckoutsCreateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(ReportFilterCheckoutsNameSchema, v.description('Field name to filter by.')),
        operator: v.pipe(
          v.union([OperatorSchema, v.null()]),
          v.description(
            'Operator to use when filtering. Valid when filtering by `checkout_created_at` (must be `gte` or `lt`), `null` otherwise.',
          ),
        ),
        value: v.pipe(
          v.union([v.array(v.string()), v.string()]),
          v.description(
            'Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.',
          ),
        ),
      }),
    ),
    v.description('List of filters applied to this report.'),
  ),
  v.metadata({ ref: 'ReportFilterCheckoutsCreate' }),
)

export type ReportFilterCheckoutsCreate = v.InferOutput<typeof ReportFilterCheckoutsCreateSchema>

export const ReportCheckoutsCreateModelSchema = v.pipe(
  v.pipe(
    v.object({
      type: v.pipe(
        ReportTypeCheckoutsSchema,
        v.description('Type of report to create.'),
        v.metadata({ examples: ['checkouts'] }),
      ),
      filters: v.optional(
        v.pipe(
          v.pipe(v.array(ReportFilterCheckoutsCreateSchema), v.maxLength(10)),
          v.description(
            'Filter criteria for this report. If no `gte` filter for `checkout_created_at` is passed, reports are filtered to include checkouts created in the last month. This means `checkout_created_at` is greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month. To filter by a specific date range, pass two `checkout_created_at` filters with `gte` and `lt` operators.',
          ),
        ),
      ),
    }),
    v.description('Entity when working with a checkouts report.'),
  ),
  v.metadata({ ref: 'ReportCheckoutsCreateModel' }),
)

export type ReportCheckoutsCreateModel = v.InferOutput<typeof ReportCheckoutsCreateModelSchema>

export const ReportFilterSubscriptionsCreateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(
          ReportFilterSubscriptionsNameSchema,
          v.description('Field name to filter by.'),
        ),
        operator: v.pipe(
          v.union([OperatorSchema, v.null()]),
          v.description(
            'Operator to use when filtering. Valid when filtering by `subscription_created_at` (must be `gte` or `lt`), `null` otherwise.',
          ),
        ),
        value: v.pipe(
          v.union([
            v.array(v.string()),
            v.string(),
            v.array(SubscriptionStatusFilterSchema),
            v.array(SubscriptionScheduledChangeActionFilterSchema),
          ]),
          v.description(
            'Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.',
          ),
        ),
      }),
    ),
    v.description('List of filters applied to this report.'),
  ),
  v.metadata({ ref: 'ReportFilterSubscriptionsCreate' }),
)

export type ReportFilterSubscriptionsCreate = v.InferOutput<
  typeof ReportFilterSubscriptionsCreateSchema
>

export const ReportSubscriptionsCreateModelSchema = v.pipe(
  v.pipe(
    v.object({
      type: v.pipe(
        ReportTypeSubscriptionsSchema,
        v.description('Type of report to create.'),
        v.metadata({ examples: ['subscriptions'] }),
      ),
      filters: v.optional(
        v.pipe(
          v.pipe(v.array(ReportFilterSubscriptionsCreateSchema), v.maxLength(10)),
          v.description(
            "Filter criteria for this report. Subscriptions reports have no default date range. If you don't pass a `subscription_created_at` filter, reports include all your subscriptions. To filter by a specific date range, pass two `subscription_created_at` filters with `gte` and `lt` operators.",
          ),
        ),
      ),
    }),
    v.description('Entity when working with a subscriptions report.'),
  ),
  v.metadata({ ref: 'ReportSubscriptionsCreateModel' }),
)

export type ReportSubscriptionsCreateModel = v.InferOutput<
  typeof ReportSubscriptionsCreateModelSchema
>

export const ReportCreateSchema = v.pipe(
  v.pipe(
    v.union([
      ReportAdjustmentsCreateModelSchema,
      ReportTransactionsCreateModelSchema,
      ReportProductsPricesCreateModelSchema,
      ReportDiscountsCreateModelSchema,
      ReportBalanceCreateModelSchema,
      ReportPayoutReconciliationCreateModelSchema,
      ReportCheckoutsCreateModelSchema,
      ReportSubscriptionsCreateModelSchema,
    ]),
    v.description('Represents a report entity.'),
  ),
  v.metadata({ ref: 'ReportCreate' }),
)

export type ReportCreate = v.InferOutput<typeof ReportCreateSchema>

export const GetReportCsvDataSchema = v.pipe(
  v.object({ url: v.pipe(v.string(), v.description('URL of the requested resource.')) }),
  v.metadata({ ref: 'GetReportCsvData' }),
)

export type GetReportCsvData = v.InferOutput<typeof GetReportCsvDataSchema>

export const GetReportCsvResponseSchema = v.pipe(
  v.object({ meta: MetaSchema, data: GetReportCsvDataSchema }),
  v.metadata({ ref: 'GetReportCsvResponse' }),
)

export type GetReportCsvResponse = v.InferOutput<typeof GetReportCsvResponseSchema>

export const RootEnvironmentSchema = v.pipe(
  v.pipe(
    v.picklist(['production', 'sandbox']),
    v.description('Environment that the API is serving the request in.'),
  ),
  v.metadata({ ref: 'RootEnvironment' }),
)

export type RootEnvironment = v.InferOutput<typeof RootEnvironmentSchema>

export const RootApiSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(v.string(), v.description('Human-readable name of the API.')),
      version: v.pipe(v.string(), v.description('Version of the API serving this request.')),
      environment: v.pipe(
        RootEnvironmentSchema,
        v.description('Environment that the API is serving the request in.'),
      ),
      documentation_url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('Link to the API reference documentation.'),
      ),
    }),
    v.description(
      'Information about the Paddle API serving this request. Always present, even for requests without valid credentials.',
    ),
  ),
  v.metadata({ ref: 'RootApi' }),
)

export type RootApi = v.InferOutput<typeof RootApiSchema>

export const RootAuthTypeSchema = v.pipe(
  v.pipe(
    v.picklist(['api_key', 'oauth', 'client_token', 'session']),
    v.description(
      "Authentication method used for this request. `null` when the request doesn't have valid credentials.",
    ),
  ),
  v.metadata({ ref: 'RootAuthType' }),
)

export type RootAuthType = v.InferOutput<typeof RootAuthTypeSchema>

export const RootCallerAccountSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('Unique Paddle ID for this account, prefixed with `slr_`.'),
      ),
      name: v.pipe(v.string(), v.description('Name of this account.')),
    }),
    v.description(
      "Account that the caller is authenticated against. `null` when the request doesn't have valid credentials.",
    ),
  ),
  v.metadata({ ref: 'RootCallerAccount' }),
)

export type RootCallerAccount = v.InferOutput<typeof RootCallerAccountSchema>

export const RootCallerSchema = v.pipe(
  v.pipe(
    v.object({
      auth_type: v.pipe(
        v.union([RootAuthTypeSchema, v.null()]),
        v.description(
          "Authentication method used for this request. `null` when the request doesn't have valid credentials.",
        ),
      ),
      account: v.pipe(
        v.union([RootCallerAccountSchema, v.null()]),
        v.description(
          "Account that the caller is authenticated against. `null` when the request doesn't have valid credentials.",
        ),
      ),
      permissions: v.pipe(
        v.array(v.string()),
        v.description(
          "Names of the permissions granted to the caller, for example `transaction.read`. Empty when the request doesn't have valid credentials.",
        ),
      ),
    }),
    v.description('Information about the caller making this request.'),
  ),
  v.metadata({ ref: 'RootCaller' }),
)

export type RootCaller = v.InferOutput<typeof RootCallerSchema>

export const RootContextSchema = v.pipe(
  v.pipe(
    v.object({
      api: v.pipe(
        RootApiSchema,
        v.description('Information about the Paddle API serving this request.'),
      ),
      caller: v.pipe(
        RootCallerSchema,
        v.description('Information about the caller making this request.'),
      ),
    }),
    v.description(
      'Represents the API root entity, with information about the Paddle API and the caller making the request.',
    ),
  ),
  v.metadata({ ref: 'RootContext' }),
)

export type RootContext = v.InferOutput<typeof RootContextSchema>

export const DefaultTaxModeSchema = v.pipe(
  v.pipe(
    v.picklist(['exclusive', 'inclusive', 'location']),
    v.description(
      'Default setting of how tax is calculated for prices. Used when prices have a `tax_mode` of `account_setting`.',
    ),
  ),
  v.metadata({ ref: 'DefaultTaxMode' }),
)

export type DefaultTaxMode = v.InferOutput<typeof DefaultTaxModeSchema>

export const StatementDescriptorNameSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(/^[A-Z\d ][A-Z\d. ]*[A-Z\d ]$/),
      v.minCodePoints(2),
      v.maxCodePoints(10),
    ),
    v.description(
      "Name that appears on the customer's bank or card statement. 2-10 characters. May contain uppercase letters, digits, spaces, and dots; must contain at least one letter; dots can't be the first or last character.",
    ),
    v.metadata({ examples: ['AEROEDIT'] }),
  ),
  v.metadata({ ref: 'StatementDescriptorName' }),
)

export type StatementDescriptorName = v.InferOutput<typeof StatementDescriptorNameSchema>

export const StatementDescriptorPreviewSchema = v.pipe(
  v.pipe(
    v.strictObject({
      default: v.pipe(
        v.string(),
        v.description(
          'Descriptor shown for most payments: the Paddle prefix followed directly by `name`.',
        ),
        v.metadata({ examples: ['PADDLE.NET* AEROEDIT'], readOnly: true }),
      ),
      paypal: v.pipe(
        v.string(),
        v.description('Descriptor shown when the payment is made with PayPal.'),
        v.metadata({ examples: ['PAYPAL *PADDLE.NET'], readOnly: true }),
      ),
    }),
    v.description('Descriptors a customer may see on their statement, composed by Paddle.'),
  ),
  v.metadata({ ref: 'StatementDescriptorPreview' }),
)

export type StatementDescriptorPreview = v.InferOutput<typeof StatementDescriptorPreviewSchema>

export const StatementDescriptorSettingsSchema = v.pipe(
  v.pipe(
    v.object({
      name: StatementDescriptorNameSchema,
      preview: v.pipe(
        StatementDescriptorPreviewSchema,
        v.description(
          "What a customer sees on their statement. Set automatically by Paddle based on `name`.\n\nWhich value applies depends on how the customer pays, which isn't something you choose.",
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
    v.description('Represents the statement descriptor settings for your account.'),
  ),
  v.metadata({ ref: 'StatementDescriptorSettings' }),
)

export type StatementDescriptorSettings = v.InferOutput<typeof StatementDescriptorSettingsSchema>

export const SimulationKindSchema = v.pipe(
  v.pipe(
    v.picklist(['single_event', 'scenario']),
    v.description('Type of simulation.'),
    v.metadata({ examples: ['single_event', 'scenario'] }),
  ),
  v.metadata({ ref: 'SimulationKind' }),
)

export type SimulationKind = v.InferOutput<typeof SimulationKindSchema>

export const SimulationTypeSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description(
          'Type of simulation sent by Paddle. Single event simulations are in the format `entity.event_type`; scenario simulations are in `snake_case`.',
        ),
        v.metadata({ examples: ['subscription_creation', 'customer.created'] }),
      ),
      label: v.pipe(
        v.string(),
        v.description(
          'Descriptive label for this simulation type. Typically gives more context about a scenario. Single event simulations are in the format `entity.event_type`.',
        ),
        v.metadata({ examples: ['Subscription created from a checkout', 'customer.created'] }),
      ),
      description: v.pipe(
        v.string(),
        v.description('Short description of this simulation type.'),
        v.metadata({
          examples: ['`subscription.created` events occur when a subscription is created.'],
        }),
      ),
      group: v.pipe(
        v.string(),
        v.description(
          'Group for this simulation type. Typically the entity that this event relates to.',
        ),
        v.metadata({ examples: ['Subscriptions'] }),
      ),
      type: v.pipe(SimulationKindSchema, v.description('Type of simulation.')),
      events: v.pipe(
        v.array(EventTypeNameSchema),
        v.description('List of events that will be sent for this simulation type.'),
      ),
    }),
    v.description('Represents a simulation type.'),
    v.metadata({ readOnly: true }),
  ),
  v.metadata({ ref: 'SimulationType' }),
)

export type SimulationType = v.InferOutput<typeof SimulationTypeSchema>

export const SimulationIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^ntfsim_[a-z\d]{26}$/)),
    v.description('Unique Paddle ID for this simulation, prefixed with `ntfsim_`.'),
    v.metadata({ examples: ['ntfsim_01ghbkd0frb9k95cnhwd1bxpvk'], readOnly: true }),
  ),
  v.metadata({ ref: 'SimulationId' }),
)

export type SimulationId = v.InferOutput<typeof SimulationIdSchema>

export const SimulationPayloadSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.partial(v.looseObject({})),
      v.check((input) =>
        Object.values(input).every((value) => v.safeParse(v.any(), value).success),
      ),
    ),
    v.description('Simulation payload. A JSON object that matches the schema for an event type.'),
  ),
  v.metadata({ ref: 'SimulationPayload' }),
)

export type SimulationPayload = v.InferOutput<typeof SimulationPayloadSchema>

export const SimulationStandardEventsModelSchema = v.pipe(
  v.pipe(
    v.object({
      id: SimulationIdSchema,
      status: v.optional(StatusSchema, 'active'),
      notification_setting_id: v.pipe(
        NotificationSettingIdSchema,
        v.description(
          'Paddle ID of the notification setting where this simulation is sent, prefixed with `ntfset_`.',
        ),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(v.string(), v.description('Name of this simulation.')),
      type: v.pipe(
        EventTypeNameSchema,
        v.description('Single event sent for this simulation, in the format `entity.event_type`.'),
      ),
      payload: v.pipe(
        v.union([SimulationPayloadSchema, v.null()]),
        v.description('Simulation payload.'),
      ),
      config: v.pipe(
        v.null(),
        v.description('Configuration for scenario simulations. `null` for single events.'),
      ),
      last_run_at: v.pipe(
        v.union([TimestampSchema, v.null()]),
        v.description(
          'RFC 3339 datetime string of when this simulation was last run. `null` until run. Set automatically by Paddle.',
        ),
      ),
      created_at: CreatedAtSchema,
      updated_at: UpdatedAtSchema,
    }),
    v.description('Single event simulations play a single event.'),
  ),
  v.metadata({ ref: 'SimulationStandardEventsModel' }),
)

export type SimulationStandardEventsModel = v.InferOutput<
  typeof SimulationStandardEventsModelSchema
>

export const SimulationScenarioEventsTypeSchema = v.pipe(
  v.pipe(
    v.picklist([
      'subscription_creation',
      'subscription_renewal',
      'subscription_pause',
      'subscription_resume',
      'subscription_cancellation',
    ]),
    v.description('Scenario for a simulation.'),
  ),
  v.metadata({ ref: 'SimulationScenarioEventsType' }),
)

export type SimulationScenarioEventsType = v.InferOutput<typeof SimulationScenarioEventsTypeSchema>

export const SimulationConfigSubscriptionCancellationEntitiesSchema = v.pipe(
  v.pipe(
    v.object({
      subscription_id: v.pipe(
        v.union([SubscriptionIdSchema, v.null()]),
        v.description(
          'Paddle ID of a subscription to simulate as canceled. Adds details of that subscription to webhook payloads.',
        ),
      ),
    }),
    v.description(
      'Adds details of existing Paddle entities to webhook payloads sent in the simulation.',
    ),
  ),
  v.metadata({ ref: 'SimulationConfigSubscriptionCancellationEntities' }),
)

export type SimulationConfigSubscriptionCancellationEntities = v.InferOutput<
  typeof SimulationConfigSubscriptionCancellationEntitiesSchema
>

export const SimulationConfigSubscriptionCancellationOptionsEffectiveFromSchema = v.pipe(
  v.picklist(['next_billing_period', 'immediately']),
  v.metadata({ ref: 'SimulationConfigSubscriptionCancellationOptionsEffectiveFrom' }),
)

export type SimulationConfigSubscriptionCancellationOptionsEffectiveFrom = v.InferOutput<
  typeof SimulationConfigSubscriptionCancellationOptionsEffectiveFromSchema
>

export const SimulationConfigSubscriptionCancellationOptionsSchema = v.pipe(
  v.pipe(
    v.object({
      effective_from: v.pipe(
        v.optional(
          SimulationConfigSubscriptionCancellationOptionsEffectiveFromSchema,
          'immediately',
        ),
        v.description(
          'Determines which webhooks are sent based on when the subscription is paused or canceled. If omitted, defaults to `immediately`.',
        ),
      ),
      has_past_due_transaction: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'Whether a simulated subscription has a past due transaction (`true`) or not (`false`), which determines whether events occur for canceling past due transactions. If omitted, defaults to `false`.',
        ),
      ),
    }),
    v.description('Options that determine which webhooks are sent as part of a simulation.'),
  ),
  v.metadata({ ref: 'SimulationConfigSubscriptionCancellationOptions' }),
)

export type SimulationConfigSubscriptionCancellationOptions = v.InferOutput<
  typeof SimulationConfigSubscriptionCancellationOptionsSchema
>

export const SimulationConfigSubscriptionCancellationSchema = v.pipe(
  v.pipe(
    v.object({
      entities: v.pipe(
        SimulationConfigSubscriptionCancellationEntitiesSchema,
        v.description(
          'Adds details of existing Paddle entities to webhook payloads sent in the simulation.',
        ),
      ),
      options: v.pipe(
        SimulationConfigSubscriptionCancellationOptionsSchema,
        v.description('Options that determine which webhooks are sent as part of a simulation.'),
      ),
    }),
    v.description('Configuration for subscription canceled simulations.'),
  ),
  v.metadata({ ref: 'SimulationConfigSubscriptionCancellation' }),
)

export type SimulationConfigSubscriptionCancellation = v.InferOutput<
  typeof SimulationConfigSubscriptionCancellationSchema
>

export const SubscriptionItemWithPriceIdSchema = v.pipe(
  v.object({
    quantity: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1)),
      v.description('Quantity to bill for.'),
      v.metadata({ examples: [5] }),
    ),
    price_id: v.pipe(
      PriceIdSchema,
      v.description('Paddle ID of an an existing catalog price to bill for.'),
    ),
  }),
  v.metadata({ ref: 'SubscriptionItemWithPriceId' }),
)

export type SubscriptionItemWithPriceId = v.InferOutput<typeof SubscriptionItemWithPriceIdSchema>

export const SimulationConfigEntitiesSubscriptionCreationSchema = v.pipe(
  v.pipe(
    v.object({
      customer_id: v.pipe(
        v.union([CustomerIdSchema, v.null()]),
        v.description('Paddle ID of a customer. Adds customer details to webhook payloads.'),
      ),
      address_id: v.pipe(
        v.union([AddressIdSchema, v.null()]),
        v.description(
          'Paddle ID of an address. Adds address details to webhook payloads. Requires `customer_id`.',
        ),
      ),
      business_id: v.pipe(
        v.union([BusinessIdSchema, v.null()]),
        v.description(
          'Paddle ID of a business. Adds business details to webhook payloads. Requires `customer_id`.',
        ),
      ),
      payment_method_id: v.pipe(
        v.union([PaymentMethodIdSchema, v.null()]),
        v.description(
          'Paddle ID of a payment method. Adds payment method details to webhook payloads. Requires `customer_id`.',
        ),
      ),
      discount_id: v.pipe(
        v.union([DiscountIdSchema, v.null()]),
        v.description(
          'Paddle ID of a discount. Adds discount details (including price calculations) to webhook payloads. Requires `items` or `transaction_id` for the discount to be applied.',
        ),
      ),
      transaction_id: v.pipe(
        v.union([TransactionIdSchema, v.null()]),
        v.description('Paddle ID of a transaction. Bases the subscription on the transaction.'),
      ),
      items: v.pipe(
        v.union([v.array(SubscriptionItemWithPriceIdSchema), v.null()]),
        v.description(
          "Items to include on the simulated subscription. Only existing products and prices can be simulated. Non-catalog items aren't supported. At least one recurring price must be provided.",
        ),
      ),
    }),
    v.description('Configuration resources for subscription creation simulations'),
  ),
  v.metadata({ ref: 'SimulationConfigEntitiesSubscriptionCreation' }),
)

export type SimulationConfigEntitiesSubscriptionCreation = v.InferOutput<
  typeof SimulationConfigEntitiesSubscriptionCreationSchema
>

export const SimulationConfigSubscriptionCreationOptionsCustomerSimulatedAsSchema = v.pipe(
  v.picklist(['new', 'existing_email_matched', 'existing_details_prefilled']),
  v.metadata({ ref: 'SimulationConfigSubscriptionCreationOptionsCustomerSimulatedAs' }),
)

export type SimulationConfigSubscriptionCreationOptionsCustomerSimulatedAs = v.InferOutput<
  typeof SimulationConfigSubscriptionCreationOptionsCustomerSimulatedAsSchema
>

export const SimulationConfigSubscriptionCreationOptionsBusinessSimulatedAsSchema = v.pipe(
  v.picklist(['not_provided', 'new', 'existing_details_prefilled']),
  v.metadata({ ref: 'SimulationConfigSubscriptionCreationOptionsBusinessSimulatedAs' }),
)

export type SimulationConfigSubscriptionCreationOptionsBusinessSimulatedAs = v.InferOutput<
  typeof SimulationConfigSubscriptionCreationOptionsBusinessSimulatedAsSchema
>

export const SimulationConfigSubscriptionCreationOptionsDiscountSimulatedAsSchema = v.pipe(
  v.picklist(['not_provided', 'prefilled', 'entered_by_customer']),
  v.metadata({ ref: 'SimulationConfigSubscriptionCreationOptionsDiscountSimulatedAs' }),
)

export type SimulationConfigSubscriptionCreationOptionsDiscountSimulatedAs = v.InferOutput<
  typeof SimulationConfigSubscriptionCreationOptionsDiscountSimulatedAsSchema
>

export const SimulationConfigSubscriptionCreationOptionsSchema = v.pipe(
  v.pipe(
    v.object({
      customer_simulated_as: v.pipe(
        v.optional(SimulationConfigSubscriptionCreationOptionsCustomerSimulatedAsSchema, 'new'),
        v.description(
          "Determines which webhooks are sent based on whether a new or existing customer subscribes, and how their details are entered if they're an existing customer. If omitted, defaults to `new`.",
        ),
      ),
      business_simulated_as: v.pipe(
        v.optional(
          SimulationConfigSubscriptionCreationOptionsBusinessSimulatedAsSchema,
          'not_provided',
        ),
        v.description(
          'Determines which webhooks are sent based on whether a new, existing, or no business was provided. If omitted, defaults to `not_provided`.',
        ),
      ),
      discount_simulated_as: v.pipe(
        v.optional(
          SimulationConfigSubscriptionCreationOptionsDiscountSimulatedAsSchema,
          'not_provided',
        ),
        v.description(
          "Determines which webhooks are sent based on whether a discount is used and how it's entered. If omitted, defaults to `not_provided`.",
        ),
      ),
    }),
    v.description('Options to configure subscription creation simulations.'),
  ),
  v.metadata({ ref: 'SimulationConfigSubscriptionCreationOptions' }),
)

export type SimulationConfigSubscriptionCreationOptions = v.InferOutput<
  typeof SimulationConfigSubscriptionCreationOptionsSchema
>

export const SimulationConfigSubscriptionCreationSchema = v.pipe(
  v.pipe(
    v.object({
      entities: v.pipe(
        SimulationConfigEntitiesSubscriptionCreationSchema,
        v.description(
          'Adds details of existing Paddle entities to webhook payloads sent in the simulation.',
        ),
      ),
      options: v.pipe(
        SimulationConfigSubscriptionCreationOptionsSchema,
        v.description('Options that determine which webhooks are sent as part of a simulation.'),
      ),
    }),
    v.description('Configuration for subscription creation simulations.'),
  ),
  v.metadata({ ref: 'SimulationConfigSubscriptionCreation' }),
)

export type SimulationConfigSubscriptionCreation = v.InferOutput<
  typeof SimulationConfigSubscriptionCreationSchema
>

export const SimulationConfigSubscriptionPauseEntitiesSchema = v.pipe(
  v.pipe(
    v.object({
      subscription_id: v.pipe(
        v.union([SubscriptionIdSchema, v.null()]),
        v.description(
          'Paddle ID of a subscription to simulate as paused. Adds details of that subscription to webhook payloads.',
        ),
      ),
    }),
    v.description(
      'Adds details of existing Paddle entities to webhook payloads sent in the simulation.',
    ),
  ),
  v.metadata({ ref: 'SimulationConfigSubscriptionPauseEntities' }),
)

export type SimulationConfigSubscriptionPauseEntities = v.InferOutput<
  typeof SimulationConfigSubscriptionPauseEntitiesSchema
>

export const SimulationConfigSubscriptionPauseOptionsEffectiveFromSchema = v.pipe(
  v.picklist(['next_billing_period', 'immediately']),
  v.metadata({ ref: 'SimulationConfigSubscriptionPauseOptionsEffectiveFrom' }),
)

export type SimulationConfigSubscriptionPauseOptionsEffectiveFrom = v.InferOutput<
  typeof SimulationConfigSubscriptionPauseOptionsEffectiveFromSchema
>

export const SimulationConfigSubscriptionPauseOptionsSchema = v.pipe(
  v.pipe(
    v.object({
      effective_from: v.pipe(
        v.optional(SimulationConfigSubscriptionPauseOptionsEffectiveFromSchema, 'immediately'),
        v.description(
          'Determines which webhooks are sent based on when the subscription is paused or canceled. If omitted, defaults to `immediately`.',
        ),
      ),
      has_past_due_transaction: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'Whether a simulated subscription has a past due transaction (`true`) or not (`false`), which determines whether events occur for canceling past due transactions. If omitted, defaults to `false`.',
        ),
      ),
    }),
    v.description('Options that determine which webhooks are sent as part of a simulation.'),
  ),
  v.metadata({ ref: 'SimulationConfigSubscriptionPauseOptions' }),
)

export type SimulationConfigSubscriptionPauseOptions = v.InferOutput<
  typeof SimulationConfigSubscriptionPauseOptionsSchema
>

export const SimulationConfigSubscriptionPauseSchema = v.pipe(
  v.pipe(
    v.object({
      entities: v.pipe(
        SimulationConfigSubscriptionPauseEntitiesSchema,
        v.description(
          'Adds details of existing Paddle entities to webhook payloads sent in the simulation.',
        ),
      ),
      options: v.pipe(
        SimulationConfigSubscriptionPauseOptionsSchema,
        v.description('Options that determine which webhooks are sent as part of a simulation.'),
      ),
    }),
    v.description('Configuration for subscription paused simulations.'),
  ),
  v.metadata({ ref: 'SimulationConfigSubscriptionPause' }),
)

export type SimulationConfigSubscriptionPause = v.InferOutput<
  typeof SimulationConfigSubscriptionPauseSchema
>

export const SimulationConfigSubscriptionRenewalEntitiesSchema = v.pipe(
  v.pipe(
    v.object({
      subscription_id: v.pipe(
        v.union([SubscriptionIdSchema, v.null()]),
        v.description(
          'Paddle ID of a subscription to simulate as renewed. Adds details of that subscription to webhook payloads.',
        ),
      ),
    }),
    v.description(
      'Adds details of existing Paddle entities to webhook payloads sent in the simulation.',
    ),
  ),
  v.metadata({ ref: 'SimulationConfigSubscriptionRenewalEntities' }),
)

export type SimulationConfigSubscriptionRenewalEntities = v.InferOutput<
  typeof SimulationConfigSubscriptionRenewalEntitiesSchema
>

export const SimulationConfigOptionsPaymentPaymentOutcomeSchema = v.pipe(
  v.picklist([
    'success',
    'recovered_existing_payment_method',
    'recovered_updated_payment_method',
    'failed',
  ]),
  v.metadata({ ref: 'SimulationConfigOptionsPaymentPaymentOutcome' }),
)

export type SimulationConfigOptionsPaymentPaymentOutcome = v.InferOutput<
  typeof SimulationConfigOptionsPaymentPaymentOutcomeSchema
>

export const SimulationConfigOptionsPaymentDunningExhaustedActionSchema = v.pipe(
  v.picklist(['subscription_paused', 'subscription_canceled']),
  v.metadata({ ref: 'SimulationConfigOptionsPaymentDunningExhaustedAction' }),
)

export type SimulationConfigOptionsPaymentDunningExhaustedAction = v.InferOutput<
  typeof SimulationConfigOptionsPaymentDunningExhaustedActionSchema
>

export const SimulationConfigOptionsPaymentSchema = v.pipe(
  v.pipe(
    v.object({
      payment_outcome: v.pipe(
        v.optional(SimulationConfigOptionsPaymentPaymentOutcomeSchema, 'success'),
        v.description(
          'Determines which webhooks are sent based on the outcome of the payment. If omitted, defaults to `success`.',
        ),
      ),
      dunning_exhausted_action: v.pipe(
        v.optional(
          v.union([SimulationConfigOptionsPaymentDunningExhaustedActionSchema, v.null()]),
          null,
        ),
        v.description(
          'Determines which webhooks are sent based on what happens to the subscription when payment recovery attempts are exhausted. Only applies when `payment_outcome` is `failed`. If omitted, defaults to `null`.',
        ),
      ),
    }),
    v.description('Options to configure simulations based on the payment outcome.'),
  ),
  v.metadata({ ref: 'SimulationConfigOptionsPayment' }),
)

export type SimulationConfigOptionsPayment = v.InferOutput<
  typeof SimulationConfigOptionsPaymentSchema
>

export const SimulationConfigSubscriptionRenewalSchema = v.pipe(
  v.pipe(
    v.object({
      entities: v.pipe(
        SimulationConfigSubscriptionRenewalEntitiesSchema,
        v.description(
          'Adds details of existing Paddle entities to webhook payloads sent in the simulation.',
        ),
      ),
      options: v.pipe(
        SimulationConfigOptionsPaymentSchema,
        v.description('Options that determine which webhooks are sent as part of a simulation.'),
      ),
    }),
    v.description('Configuration for subscription renewed simulations.'),
  ),
  v.metadata({ ref: 'SimulationConfigSubscriptionRenewal' }),
)

export type SimulationConfigSubscriptionRenewal = v.InferOutput<
  typeof SimulationConfigSubscriptionRenewalSchema
>

export const SimulationConfigSubscriptionResumeEntitiesSchema = v.pipe(
  v.pipe(
    v.object({
      subscription_id: v.pipe(
        v.union([SubscriptionIdSchema, v.null()]),
        v.description(
          'Paddle ID of a subscription to simulate as resumed. Adds details of that subscription to webhook payloads.',
        ),
      ),
    }),
    v.description(
      'Adds details of existing Paddle entities to webhook payloads sent in the simulation.',
    ),
  ),
  v.metadata({ ref: 'SimulationConfigSubscriptionResumeEntities' }),
)

export type SimulationConfigSubscriptionResumeEntities = v.InferOutput<
  typeof SimulationConfigSubscriptionResumeEntitiesSchema
>

export const SimulationConfigSubscriptionResumeSchema = v.pipe(
  v.pipe(
    v.object({
      entities: v.pipe(
        SimulationConfigSubscriptionResumeEntitiesSchema,
        v.description(
          'Adds details of existing Paddle entities to webhook payloads sent in the simulation.',
        ),
      ),
      options: v.pipe(
        SimulationConfigOptionsPaymentSchema,
        v.description('Options that determine which webhooks are sent as part of a simulation.'),
      ),
    }),
    v.description('Configuration for subscription resumed simulations.'),
  ),
  v.metadata({ ref: 'SimulationConfigSubscriptionResume' }),
)

export type SimulationConfigSubscriptionResume = v.InferOutput<
  typeof SimulationConfigSubscriptionResumeSchema
>

export const SimulationScenarioConfigSchema = v.pipe(
  v.pipe(
    v.object({
      subscription_cancellation: v.union([
        SimulationConfigSubscriptionCancellationSchema,
        v.null(),
      ]),
      subscription_creation: v.union([SimulationConfigSubscriptionCreationSchema, v.null()]),
      subscription_pause: v.union([SimulationConfigSubscriptionPauseSchema, v.null()]),
      subscription_renewal: v.union([SimulationConfigSubscriptionRenewalSchema, v.null()]),
      subscription_resume: v.union([SimulationConfigSubscriptionResumeSchema, v.null()]),
    }),
    v.description(
      'Configuration for this scenario simulation. Determines which granular flow is simulated and what entities are used to populate webhook payloads with.',
    ),
  ),
  v.metadata({ ref: 'SimulationScenarioConfig' }),
)

export type SimulationScenarioConfig = v.InferOutput<typeof SimulationScenarioConfigSchema>

export const SimulationScenarioEventsModelSchema = v.pipe(
  v.pipe(
    v.object({
      id: SimulationIdSchema,
      status: v.optional(StatusSchema, 'active'),
      notification_setting_id: v.pipe(
        NotificationSettingIdSchema,
        v.description(
          'Paddle ID of the notification setting where this simulation is sent, prefixed with `ntfset_`.',
        ),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(v.string(), v.description('Name of this simulation.')),
      type: v.pipe(
        SimulationScenarioEventsTypeSchema,
        v.description(
          'Scenario for this simulation. Scenario simulations play all events sent for a subscription lifecycle event.',
        ),
      ),
      payload: v.pipe(v.null(), v.description('Simulation payload. `null` for scenarios.')),
      config: v.pipe(
        v.union([SimulationScenarioConfigSchema, v.null()]),
        v.description(
          'Configuration for this scenario simulation. Determines which granular flow is simulated and what entities are used to populate webhook payloads with.',
        ),
      ),
      last_run_at: v.pipe(
        v.union([TimestampSchema, v.null()]),
        v.description(
          'RFC 3339 datetime string of when this simulation was last run. `null` until run. Set automatically by Paddle.',
        ),
      ),
      created_at: CreatedAtSchema,
      updated_at: UpdatedAtSchema,
    }),
    v.description('Scenario simulations play all events sent for a subscription lifecycle event.'),
  ),
  v.metadata({ ref: 'SimulationScenarioEventsModel' }),
)

export type SimulationScenarioEventsModel = v.InferOutput<
  typeof SimulationScenarioEventsModelSchema
>

export const SimulationSchema = v.pipe(
  v.pipe(
    v.union([SimulationStandardEventsModelSchema, SimulationScenarioEventsModelSchema]),
    v.description('Represents a simulation entity.'),
  ),
  v.metadata({ ref: 'Simulation' }),
)

export type Simulation = v.InferOutput<typeof SimulationSchema>

export const SimulationStandardEventsCreateSchema = v.pipe(
  v.pipe(
    v.strictObject({
      notification_setting_id: v.pipe(
        NotificationSettingIdSchema,
        v.description(
          'Paddle ID of the notification setting where this simulation is sent, prefixed with `ntfset_`.',
        ),
      ),
      name: v.pipe(v.string(), v.description('Name of this simulation.')),
      type: v.pipe(
        EventTypeNameSchema,
        v.description('Single event sent for this simulation, in the format `entity.event_type`.'),
      ),
      payload: v.optional(
        v.pipe(
          v.union([SimulationPayloadSchema, v.null()]),
          v.description(
            'Simulation payload. Pass a JSON object that matches the schema for an event type to simulate a custom payload. If omitted, Paddle populates with a demo example.',
          ),
        ),
      ),
    }),
    v.description('Represents a simulation entity for a single event when creating.'),
  ),
  v.metadata({ ref: 'SimulationStandardEventsCreate' }),
)

export type SimulationStandardEventsCreate = v.InferOutput<
  typeof SimulationStandardEventsCreateSchema
>

export const SimulationConfigSubscriptionCancellationEntitiesCreateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        subscription_id: v.pipe(
          v.union([SubscriptionIdSchema, v.null()]),
          v.description(
            'Paddle ID of a subscription to simulate as canceled. Adds details of that subscription to webhook payloads.',
          ),
        ),
      }),
    ),
    v.description(
      'Adds details of existing Paddle entities to webhook payloads sent in the simulation.',
    ),
  ),
  v.metadata({ ref: 'SimulationConfigSubscriptionCancellationEntitiesCreate' }),
)

export type SimulationConfigSubscriptionCancellationEntitiesCreate = v.InferOutput<
  typeof SimulationConfigSubscriptionCancellationEntitiesCreateSchema
>

export const SimulationConfigSubscriptionCancellationOptionsCreateSchema = v.pipe(
  v.pipe(
    v.strictObject({
      effective_from: v.pipe(
        v.optional(
          SimulationConfigSubscriptionCancellationOptionsEffectiveFromSchema,
          'immediately',
        ),
        v.description(
          'Determines which webhooks are sent based on when the subscription is paused or canceled. If omitted, defaults to `immediately`.',
        ),
      ),
      has_past_due_transaction: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'Whether a simulated subscription has a past due transaction (`true`) or not (`false`), which determines whether events occur for canceling past due transactions. If omitted, defaults to `false`.',
        ),
      ),
    }),
    v.description('Options that determine which webhooks are sent as part of a simulation.'),
  ),
  v.metadata({ ref: 'SimulationConfigSubscriptionCancellationOptionsCreate' }),
)

export type SimulationConfigSubscriptionCancellationOptionsCreate = v.InferOutput<
  typeof SimulationConfigSubscriptionCancellationOptionsCreateSchema
>

export const SimulationConfigSubscriptionCancellationConfigCreateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        entities: v.pipe(
          SimulationConfigSubscriptionCancellationEntitiesCreateSchema,
          v.description(
            'Adds details of existing Paddle entities to webhook payloads sent in the simulation.',
          ),
        ),
        options: v.pipe(
          SimulationConfigSubscriptionCancellationOptionsCreateSchema,
          v.description('Options that determine which webhooks are sent as part of a simulation.'),
        ),
      }),
    ),
    v.description('Configuration for subscription canceled simulations.'),
  ),
  v.metadata({ ref: 'SimulationConfigSubscriptionCancellationConfigCreate' }),
)

export type SimulationConfigSubscriptionCancellationConfigCreate = v.InferOutput<
  typeof SimulationConfigSubscriptionCancellationConfigCreateSchema
>

export const SimulationConfigSubscriptionCancellationCreateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        subscription_cancellation: SimulationConfigSubscriptionCancellationConfigCreateSchema,
        subscription_creation: v.pipe(v.null(), v.metadata({ readOnly: true })),
        subscription_pause: v.pipe(v.null(), v.metadata({ readOnly: true })),
        subscription_renewal: v.pipe(v.null(), v.metadata({ readOnly: true })),
        subscription_resume: v.pipe(v.null(), v.metadata({ readOnly: true })),
      }),
    ),
    v.description('Configuration for subscription canceled simulations.'),
  ),
  v.metadata({ ref: 'SimulationConfigSubscriptionCancellationCreate' }),
)

export type SimulationConfigSubscriptionCancellationCreate = v.InferOutput<
  typeof SimulationConfigSubscriptionCancellationCreateSchema
>

export const SimulationConfigEntitiesSubscriptionCreationNoPricesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        customer_id: v.pipe(
          v.union([CustomerIdSchema, v.null()]),
          v.description('Paddle ID of a customer. Adds customer details to webhook payloads.'),
        ),
        address_id: v.pipe(
          v.union([AddressIdSchema, v.null()]),
          v.description(
            'Paddle ID of an address. Adds address details to webhook payloads. Requires `customer_id`.',
          ),
        ),
        business_id: v.pipe(
          v.union([BusinessIdSchema, v.null()]),
          v.description(
            'Paddle ID of a business. Adds business details to webhook payloads. Requires `customer_id`.',
          ),
        ),
        payment_method_id: v.pipe(
          v.union([PaymentMethodIdSchema, v.null()]),
          v.description(
            'Paddle ID of a payment method. Adds payment method details to webhook payloads. Requires `customer_id`.',
          ),
        ),
        discount_id: v.pipe(
          v.union([DiscountIdSchema, v.null()]),
          v.description(
            'Paddle ID of an existing discount to apply to the simulated subscription.',
          ),
        ),
        items: v.pipe(
          v.null(),
          v.description(
            'Items for the simulated subscription. Only existing products and prices can be simulated. Non-catalog items are not supported',
          ),
        ),
        transaction_id: v.pipe(
          v.null(),
          v.description(
            'Paddle ID of an existing transaction. Simulates passing a transaction ID to Paddle.js.',
          ),
        ),
      }),
    ),
    v.description('Configuration resources for subscription creation simulations'),
  ),
  v.metadata({ ref: 'SimulationConfigEntitiesSubscriptionCreationNoPrices' }),
)

export type SimulationConfigEntitiesSubscriptionCreationNoPrices = v.InferOutput<
  typeof SimulationConfigEntitiesSubscriptionCreationNoPricesSchema
>

export const SubscriptionItemCreateWithPriceIdSchema = v.pipe(
  v.object({
    quantity: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1)),
      v.description('Quantity to bill for.'),
      v.metadata({ examples: [5] }),
    ),
    price_id: v.pipe(
      PriceIdSchema,
      v.description('Paddle ID of an an existing catalog price to bill for.'),
    ),
  }),
  v.metadata({ ref: 'SubscriptionItemCreateWithPriceId' }),
)

export type SubscriptionItemCreateWithPriceId = v.InferOutput<
  typeof SubscriptionItemCreateWithPriceIdSchema
>

export const SimulationConfigEntitiesSubscriptionCreationItemsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        customer_id: v.pipe(
          v.union([CustomerIdSchema, v.null()]),
          v.description('Paddle ID of a customer. Adds customer details to webhook payloads.'),
        ),
        address_id: v.pipe(
          v.union([AddressIdSchema, v.null()]),
          v.description(
            'Paddle ID of an address. Adds address details to webhook payloads. Requires `customer_id`.',
          ),
        ),
        business_id: v.pipe(
          v.union([BusinessIdSchema, v.null()]),
          v.description(
            'Paddle ID of a business. Adds business details to webhook payloads. Requires `customer_id`.',
          ),
        ),
        payment_method_id: v.pipe(
          v.union([PaymentMethodIdSchema, v.null()]),
          v.description(
            'Paddle ID of a payment method. Adds payment method details to webhook payloads. Requires `customer_id`.',
          ),
        ),
        discount_id: v.pipe(
          v.union([DiscountIdSchema, v.null()]),
          v.description(
            'Paddle ID of a discount. Adds discount details (including price calculations) to webhook payloads. Requires `items` or `transaction_id` for the discount to be applied.',
          ),
        ),
        items: v.pipe(
          v.pipe(
            v.array(SubscriptionItemCreateWithPriceIdSchema),
            v.minLength(1),
            v.maxLength(100),
          ),
          v.description(
            "Items to include on the simulated subscription. Only existing products and prices can be simulated. Non-catalog items aren't supported. At least one recurring price must be provided.",
          ),
        ),
        transaction_id: v.pipe(
          v.null(),
          v.description(
            'Paddle ID of an existing transaction. Simulates passing a transaction ID to Paddle.js.',
          ),
        ),
      }),
    ),
    v.description('Configuration resources for subscription creation simulations with items'),
  ),
  v.metadata({ ref: 'SimulationConfigEntitiesSubscriptionCreationItems' }),
)

export type SimulationConfigEntitiesSubscriptionCreationItems = v.InferOutput<
  typeof SimulationConfigEntitiesSubscriptionCreationItemsSchema
>

export const SimulationConfigEntitiesSubscriptionCreationTransactionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        customer_id: v.pipe(
          v.union([CustomerIdSchema, v.null()]),
          v.description('Paddle ID of a customer. Adds customer details to webhook payloads.'),
        ),
        address_id: v.pipe(
          v.union([AddressIdSchema, v.null()]),
          v.description(
            'Paddle ID of an address. Adds address details to webhook payloads. Requires `customer_id`.',
          ),
        ),
        business_id: v.pipe(
          v.union([BusinessIdSchema, v.null()]),
          v.description(
            'Paddle ID of a business. Adds business details to webhook payloads. Requires `customer_id`.',
          ),
        ),
        payment_method_id: v.pipe(
          v.union([PaymentMethodIdSchema, v.null()]),
          v.description(
            'Paddle ID of a payment method. Adds payment method details to webhook payloads. Requires `customer_id`.',
          ),
        ),
        discount_id: v.pipe(
          v.union([DiscountIdSchema, v.null()]),
          v.description(
            'Paddle ID of a discount. Adds discount details (including price calculations) to webhook payloads. Requires `items` or `transaction_id` for the discount to be applied.',
          ),
        ),
        transaction_id: v.pipe(
          TransactionIdSchema,
          v.description(
            'Paddle ID of a transaction. Bases the subscription from this transaction.',
          ),
        ),
        items: v.pipe(
          v.null(),
          v.description(
            "Items to include on the simulated subscription. Only existing products and prices can be simulated. Non-catalog items aren't supported. At least one recurring price must be provided.",
          ),
        ),
      }),
    ),
    v.description(
      'Configuration resources for subscription creation simulations with existing transaction',
    ),
  ),
  v.metadata({ ref: 'SimulationConfigEntitiesSubscriptionCreationTransaction' }),
)

export type SimulationConfigEntitiesSubscriptionCreationTransaction = v.InferOutput<
  typeof SimulationConfigEntitiesSubscriptionCreationTransactionSchema
>

export const SimulationConfigSubscriptionCreationOptionsCreateSchema = v.pipe(
  v.pipe(
    v.strictObject({
      customer_simulated_as: v.pipe(
        v.optional(SimulationConfigSubscriptionCreationOptionsCustomerSimulatedAsSchema, 'new'),
        v.description(
          "Determines which webhooks are sent based on whether a new or existing customer subscribes, and how their details are entered if they're an existing customer. If omitted, defaults to `new`.",
        ),
      ),
      business_simulated_as: v.pipe(
        v.optional(
          SimulationConfigSubscriptionCreationOptionsBusinessSimulatedAsSchema,
          'not_provided',
        ),
        v.description(
          'Determines which webhooks are sent based on whether a new, existing, or no business was provided. If omitted, defaults to `not_provided`.',
        ),
      ),
      discount_simulated_as: v.pipe(
        v.optional(
          SimulationConfigSubscriptionCreationOptionsDiscountSimulatedAsSchema,
          'not_provided',
        ),
        v.description(
          "Determines which webhooks are sent based on whether a discount is used and how it's entered. If omitted, defaults to `not_provided`.",
        ),
      ),
    }),
    v.description('Options to configure subscription creation simulations.'),
  ),
  v.metadata({ ref: 'SimulationConfigSubscriptionCreationOptionsCreate' }),
)

export type SimulationConfigSubscriptionCreationOptionsCreate = v.InferOutput<
  typeof SimulationConfigSubscriptionCreationOptionsCreateSchema
>

export const SimulationConfigSubscriptionCreationCreateSubscriptionCreationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        entities: v.pipe(
          v.union([
            SimulationConfigEntitiesSubscriptionCreationNoPricesSchema,
            SimulationConfigEntitiesSubscriptionCreationItemsSchema,
            SimulationConfigEntitiesSubscriptionCreationTransactionSchema,
          ]),
          v.description(
            'Adds details of existing Paddle entities to webhook payloads sent in the simulation.',
          ),
        ),
        options: v.pipe(
          SimulationConfigSubscriptionCreationOptionsCreateSchema,
          v.description('Options that determine which webhooks are sent as part of a simulation.'),
        ),
      }),
    ),
    v.description('Configuration for subscription creation simulations.'),
  ),
  v.metadata({ ref: 'SimulationConfigSubscriptionCreationCreateSubscriptionCreation' }),
)

export type SimulationConfigSubscriptionCreationCreateSubscriptionCreation = v.InferOutput<
  typeof SimulationConfigSubscriptionCreationCreateSubscriptionCreationSchema
>

export const SimulationConfigSubscriptionCreationCreateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        subscription_creation: v.pipe(
          SimulationConfigSubscriptionCreationCreateSubscriptionCreationSchema,
          v.description('Configuration for subscription creation simulations.'),
        ),
        subscription_cancellation: v.pipe(v.null(), v.metadata({ readOnly: true })),
        subscription_pause: v.pipe(v.null(), v.metadata({ readOnly: true })),
        subscription_renewal: v.pipe(v.null(), v.metadata({ readOnly: true })),
        subscription_resume: v.pipe(v.null(), v.metadata({ readOnly: true })),
      }),
    ),
    v.description('Configuration for subscription creation simulations.'),
  ),
  v.metadata({ ref: 'SimulationConfigSubscriptionCreationCreate' }),
)

export type SimulationConfigSubscriptionCreationCreate = v.InferOutput<
  typeof SimulationConfigSubscriptionCreationCreateSchema
>

export const SimulationConfigSubscriptionPauseEntitiesConfigCreateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        subscription_id: v.pipe(
          v.union([SubscriptionIdSchema, v.null()]),
          v.description(
            'Paddle ID of a subscription to simulate as paused. Adds details of that subscription to webhook payloads.',
          ),
        ),
      }),
    ),
    v.description(
      'Adds details of existing Paddle entities to webhook payloads sent in the simulation.',
    ),
  ),
  v.metadata({ ref: 'SimulationConfigSubscriptionPauseEntitiesConfigCreate' }),
)

export type SimulationConfigSubscriptionPauseEntitiesConfigCreate = v.InferOutput<
  typeof SimulationConfigSubscriptionPauseEntitiesConfigCreateSchema
>

export const SimulationConfigSubscriptionPauseOptionsConfigCreateSchema = v.pipe(
  v.pipe(
    v.strictObject({
      effective_from: v.pipe(
        v.optional(SimulationConfigSubscriptionPauseOptionsEffectiveFromSchema, 'immediately'),
        v.description(
          'Determines which webhooks are sent based on when the subscription is paused or canceled. If omitted, defaults to `immediately`.',
        ),
      ),
      has_past_due_transaction: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'Whether a simulated subscription has a past due transaction (`true`) or not (`false`), which determines whether events occur for canceling past due transactions. If omitted, defaults to `false`.',
        ),
      ),
    }),
    v.description('Options that determine which webhooks are sent as part of a simulation.'),
  ),
  v.metadata({ ref: 'SimulationConfigSubscriptionPauseOptionsConfigCreate' }),
)

export type SimulationConfigSubscriptionPauseOptionsConfigCreate = v.InferOutput<
  typeof SimulationConfigSubscriptionPauseOptionsConfigCreateSchema
>

export const SimulationConfigSubscriptionPauseConfigCreateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        entities: v.pipe(
          SimulationConfigSubscriptionPauseEntitiesConfigCreateSchema,
          v.description(
            'Adds details of existing Paddle entities to webhook payloads sent in the simulation.',
          ),
        ),
        options: v.pipe(
          SimulationConfigSubscriptionPauseOptionsConfigCreateSchema,
          v.description('Options that determine which webhooks are sent as part of a simulation.'),
        ),
      }),
    ),
    v.description('Configuration for subscription paused simulations.'),
  ),
  v.metadata({ ref: 'SimulationConfigSubscriptionPauseConfigCreate' }),
)

export type SimulationConfigSubscriptionPauseConfigCreate = v.InferOutput<
  typeof SimulationConfigSubscriptionPauseConfigCreateSchema
>

export const SimulationConfigSubscriptionPauseCreateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        subscription_pause: SimulationConfigSubscriptionPauseConfigCreateSchema,
        subscription_cancellation: v.pipe(v.null(), v.metadata({ readOnly: true })),
        subscription_creation: v.pipe(v.null(), v.metadata({ readOnly: true })),
        subscription_renewal: v.pipe(v.null(), v.metadata({ readOnly: true })),
        subscription_resume: v.pipe(v.null(), v.metadata({ readOnly: true })),
      }),
    ),
    v.description('Configuration for subscription paused simulations.'),
  ),
  v.metadata({ ref: 'SimulationConfigSubscriptionPauseCreate' }),
)

export type SimulationConfigSubscriptionPauseCreate = v.InferOutput<
  typeof SimulationConfigSubscriptionPauseCreateSchema
>

export const SimulationConfigSubscriptionRenewalCreateSubscriptionRenewalEntitiesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        subscription_id: v.pipe(
          v.union([SubscriptionIdSchema, v.null()]),
          v.description(
            'Paddle ID of a subscription to simulate as renewed. Adds details of that subscription to webhook payloads.',
          ),
        ),
      }),
    ),
    v.description(
      'Adds details of existing Paddle entities to webhook payloads sent in the simulation.',
    ),
  ),
  v.metadata({ ref: 'SimulationConfigSubscriptionRenewalCreateSubscriptionRenewalEntities' }),
)

export type SimulationConfigSubscriptionRenewalCreateSubscriptionRenewalEntities = v.InferOutput<
  typeof SimulationConfigSubscriptionRenewalCreateSubscriptionRenewalEntitiesSchema
>

export const SimulationConfigOptionsPaymentSuccessPaymentOutcomeSchema = v.pipe(
  v.literal('success'),
  v.metadata({ ref: 'SimulationConfigOptionsPaymentSuccessPaymentOutcome' }),
)

export type SimulationConfigOptionsPaymentSuccessPaymentOutcome = v.InferOutput<
  typeof SimulationConfigOptionsPaymentSuccessPaymentOutcomeSchema
>

export const SimulationConfigOptionsPaymentSuccessSchema = v.pipe(
  v.pipe(
    v.strictObject({
      payment_outcome: v.pipe(
        v.optional(SimulationConfigOptionsPaymentSuccessPaymentOutcomeSchema, 'success'),
        v.description(
          'Determines which webhooks are sent based on the outcome of the payment. If omitted, defaults to `success`.',
        ),
      ),
      dunning_exhausted_action: v.optional(
        v.pipe(
          v.null(),
          v.description(
            'Determines which webhooks are sent based on what happens to the subscription when payment recovery attempts are exhausted. Only applies when `payment_outcome` is `failed`. If omitted, defaults to `null`.',
          ),
        ),
      ),
    }),
    v.description('Options for when the payment outcome is successful.'),
  ),
  v.metadata({ ref: 'SimulationConfigOptionsPaymentSuccess' }),
)

export type SimulationConfigOptionsPaymentSuccess = v.InferOutput<
  typeof SimulationConfigOptionsPaymentSuccessSchema
>

export const SimulationConfigOptionsPaymentFailedPaymentOutcomeSchema = v.pipe(
  v.literal('failed'),
  v.metadata({ ref: 'SimulationConfigOptionsPaymentFailedPaymentOutcome' }),
)

export type SimulationConfigOptionsPaymentFailedPaymentOutcome = v.InferOutput<
  typeof SimulationConfigOptionsPaymentFailedPaymentOutcomeSchema
>

export const SimulationConfigOptionsPaymentFailedDunningExhaustedActionSchema = v.pipe(
  v.picklist(['subscription_paused', 'subscription_canceled']),
  v.metadata({ ref: 'SimulationConfigOptionsPaymentFailedDunningExhaustedAction' }),
)

export type SimulationConfigOptionsPaymentFailedDunningExhaustedAction = v.InferOutput<
  typeof SimulationConfigOptionsPaymentFailedDunningExhaustedActionSchema
>

export const SimulationConfigOptionsPaymentFailedSchema = v.pipe(
  v.pipe(
    v.strictObject({
      payment_outcome: v.optional(
        v.pipe(
          SimulationConfigOptionsPaymentFailedPaymentOutcomeSchema,
          v.description(
            'Determines which webhooks are sent based on the outcome of the payment. If omitted, defaults to `success`.',
          ),
        ),
      ),
      dunning_exhausted_action: v.pipe(
        v.optional(
          SimulationConfigOptionsPaymentFailedDunningExhaustedActionSchema,
          'subscription_canceled',
        ),
        v.description(
          'Determines which webhooks are sent based on what happens to the subscription when payment recovery attempts are exhausted. If omitted, defaults to `subscription_canceled`.',
        ),
      ),
    }),
    v.description('Options for when the payment outcome is failed.'),
  ),
  v.metadata({ ref: 'SimulationConfigOptionsPaymentFailed' }),
)

export type SimulationConfigOptionsPaymentFailed = v.InferOutput<
  typeof SimulationConfigOptionsPaymentFailedSchema
>

export const SimulationConfigOptionsPaymentRecoveredExistingPaymentOutcomeSchema = v.pipe(
  v.literal('recovered_existing_payment_method'),
  v.metadata({ ref: 'SimulationConfigOptionsPaymentRecoveredExistingPaymentOutcome' }),
)

export type SimulationConfigOptionsPaymentRecoveredExistingPaymentOutcome = v.InferOutput<
  typeof SimulationConfigOptionsPaymentRecoveredExistingPaymentOutcomeSchema
>

export const SimulationConfigOptionsPaymentRecoveredExistingSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        payment_outcome: v.pipe(
          SimulationConfigOptionsPaymentRecoveredExistingPaymentOutcomeSchema,
          v.description(
            'Determines which webhooks are sent based on the outcome of the payment. If omitted, defaults to `success`.',
          ),
        ),
        dunning_exhausted_action: v.pipe(
          v.null(),
          v.description(
            'Determines which webhooks are sent based on what happens to the subscription when payment recovery attempts are exhausted. Only applies when `payment_outcome` is `failed`. If omitted, defaults to `null`.',
          ),
        ),
      }),
    ),
    v.description('Options for when the payment is recovered from an existing payment method.'),
  ),
  v.metadata({ ref: 'SimulationConfigOptionsPaymentRecoveredExisting' }),
)

export type SimulationConfigOptionsPaymentRecoveredExisting = v.InferOutput<
  typeof SimulationConfigOptionsPaymentRecoveredExistingSchema
>

export const SimulationConfigOptionsPaymentRecoveredUpdatedPaymentOutcomeSchema = v.pipe(
  v.literal('recovered_updated_payment_method'),
  v.metadata({ ref: 'SimulationConfigOptionsPaymentRecoveredUpdatedPaymentOutcome' }),
)

export type SimulationConfigOptionsPaymentRecoveredUpdatedPaymentOutcome = v.InferOutput<
  typeof SimulationConfigOptionsPaymentRecoveredUpdatedPaymentOutcomeSchema
>

export const SimulationConfigOptionsPaymentRecoveredUpdatedSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        payment_outcome: v.pipe(
          SimulationConfigOptionsPaymentRecoveredUpdatedPaymentOutcomeSchema,
          v.description(
            'Determines which webhooks are sent based on the outcome of the payment. If omitted, defaults to `success`.',
          ),
        ),
        dunning_exhausted_action: v.pipe(
          v.null(),
          v.description(
            'Determines which webhooks are sent based on what happens to the subscription when payment recovery attempts are exhausted. Only applies when `payment_outcome` is `failed`. If omitted, defaults to `null`.',
          ),
        ),
      }),
    ),
    v.description('Options for when the payment is recovered from an updated payment method.'),
  ),
  v.metadata({ ref: 'SimulationConfigOptionsPaymentRecoveredUpdated' }),
)

export type SimulationConfigOptionsPaymentRecoveredUpdated = v.InferOutput<
  typeof SimulationConfigOptionsPaymentRecoveredUpdatedSchema
>

export const SimulationConfigSubscriptionRenewalCreateSubscriptionRenewalSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        entities: v.pipe(
          SimulationConfigSubscriptionRenewalCreateSubscriptionRenewalEntitiesSchema,
          v.description(
            'Adds details of existing Paddle entities to webhook payloads sent in the simulation.',
          ),
        ),
        options: v.pipe(
          v.union([
            SimulationConfigOptionsPaymentSuccessSchema,
            SimulationConfigOptionsPaymentFailedSchema,
            SimulationConfigOptionsPaymentRecoveredExistingSchema,
            SimulationConfigOptionsPaymentRecoveredUpdatedSchema,
          ]),
          v.description('Options that determine which webhooks are sent as part of a simulation.'),
        ),
      }),
    ),
    v.description('Configuration for subscription renewed simulations.'),
  ),
  v.metadata({ ref: 'SimulationConfigSubscriptionRenewalCreateSubscriptionRenewal' }),
)

export type SimulationConfigSubscriptionRenewalCreateSubscriptionRenewal = v.InferOutput<
  typeof SimulationConfigSubscriptionRenewalCreateSubscriptionRenewalSchema
>

export const SimulationConfigSubscriptionRenewalCreateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        subscription_renewal: v.pipe(
          SimulationConfigSubscriptionRenewalCreateSubscriptionRenewalSchema,
          v.description('Configuration for subscription renewed simulations.'),
        ),
        subscription_cancellation: v.pipe(v.null(), v.metadata({ readOnly: true })),
        subscription_creation: v.pipe(v.null(), v.metadata({ readOnly: true })),
        subscription_pause: v.pipe(v.null(), v.metadata({ readOnly: true })),
        subscription_resume: v.pipe(v.null(), v.metadata({ readOnly: true })),
      }),
    ),
    v.description('Configuration for subscription renewed simulations.'),
  ),
  v.metadata({ ref: 'SimulationConfigSubscriptionRenewalCreate' }),
)

export type SimulationConfigSubscriptionRenewalCreate = v.InferOutput<
  typeof SimulationConfigSubscriptionRenewalCreateSchema
>

export const SimulationConfigSubscriptionResumeCreateSubscriptionResumeEntitiesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        subscription_id: v.pipe(
          v.union([SubscriptionIdSchema, v.null()]),
          v.description(
            'Paddle ID of a subscription to simulate as resumed. Adds details of that subscription to webhook payloads.',
          ),
        ),
      }),
    ),
    v.description(
      'Adds details of existing Paddle entities to webhook payloads sent in the simulation.',
    ),
  ),
  v.metadata({ ref: 'SimulationConfigSubscriptionResumeCreateSubscriptionResumeEntities' }),
)

export type SimulationConfigSubscriptionResumeCreateSubscriptionResumeEntities = v.InferOutput<
  typeof SimulationConfigSubscriptionResumeCreateSubscriptionResumeEntitiesSchema
>

export const SimulationConfigSubscriptionResumeCreateSubscriptionResumeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        entities: v.pipe(
          SimulationConfigSubscriptionResumeCreateSubscriptionResumeEntitiesSchema,
          v.description(
            'Adds details of existing Paddle entities to webhook payloads sent in the simulation.',
          ),
        ),
        options: v.pipe(
          v.union([
            SimulationConfigOptionsPaymentSuccessSchema,
            SimulationConfigOptionsPaymentFailedSchema,
            SimulationConfigOptionsPaymentRecoveredExistingSchema,
            SimulationConfigOptionsPaymentRecoveredUpdatedSchema,
          ]),
          v.description('Options that determine which webhooks are sent as part of a simulation.'),
        ),
      }),
    ),
    v.description('Configuration for subscription resumed simulations.'),
  ),
  v.metadata({ ref: 'SimulationConfigSubscriptionResumeCreateSubscriptionResume' }),
)

export type SimulationConfigSubscriptionResumeCreateSubscriptionResume = v.InferOutput<
  typeof SimulationConfigSubscriptionResumeCreateSubscriptionResumeSchema
>

export const SimulationConfigSubscriptionResumeCreateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        subscription_resume: v.pipe(
          SimulationConfigSubscriptionResumeCreateSubscriptionResumeSchema,
          v.description('Configuration for subscription resumed simulations.'),
        ),
        subscription_cancellation: v.pipe(v.null(), v.metadata({ readOnly: true })),
        subscription_creation: v.pipe(v.null(), v.metadata({ readOnly: true })),
        subscription_pause: v.pipe(v.null(), v.metadata({ readOnly: true })),
        subscription_renewal: v.pipe(v.null(), v.metadata({ readOnly: true })),
      }),
    ),
    v.description('Configuration for subscription resumed simulations.'),
  ),
  v.metadata({ ref: 'SimulationConfigSubscriptionResumeCreate' }),
)

export type SimulationConfigSubscriptionResumeCreate = v.InferOutput<
  typeof SimulationConfigSubscriptionResumeCreateSchema
>

export const SimulationScenarioCreateConfigSchema = v.pipe(
  v.pipe(
    v.union([
      SimulationConfigSubscriptionCancellationCreateSchema,
      SimulationConfigSubscriptionCreationCreateSchema,
      SimulationConfigSubscriptionPauseCreateSchema,
      SimulationConfigSubscriptionRenewalCreateSchema,
      SimulationConfigSubscriptionResumeCreateSchema,
    ]),
    v.description(
      'Configuration for this scenario simulation. Use to simulate more granular flows and populate payloads with your own entity data.',
    ),
  ),
  v.metadata({ ref: 'SimulationScenarioCreateConfig' }),
)

export type SimulationScenarioCreateConfig = v.InferOutput<
  typeof SimulationScenarioCreateConfigSchema
>

export const SimulationScenarioEventsCreateSchema = v.pipe(
  v.pipe(
    v.strictObject({
      notification_setting_id: v.pipe(
        NotificationSettingIdSchema,
        v.description(
          'Paddle ID of the notification setting where this simulation is sent, prefixed with `ntfset_`.',
        ),
      ),
      name: v.pipe(v.string(), v.description('Name of this simulation.')),
      type: v.pipe(
        SimulationScenarioEventsTypeSchema,
        v.description(
          'Scenario for this simulation. Scenario simulations play all events sent for a subscription lifecycle event.',
        ),
      ),
      config: v.optional(
        v.pipe(
          SimulationScenarioCreateConfigSchema,
          v.description(
            'Configuration for this scenario simulation. Use to simulate more granular flows and populate payloads with your own entity data. If omitted, Paddle simulates the default scenario flow and populates payloads with demo examples.',
          ),
        ),
      ),
    }),
    v.description('Represents a simulation entity for a scenario when creating.'),
  ),
  v.metadata({ ref: 'SimulationScenarioEventsCreate' }),
)

export type SimulationScenarioEventsCreate = v.InferOutput<
  typeof SimulationScenarioEventsCreateSchema
>

export const SimulationCreateSchema = v.pipe(
  v.pipe(
    v.union([SimulationStandardEventsCreateSchema, SimulationScenarioEventsCreateSchema]),
    v.description('Represents a simulation entity when creating.'),
  ),
  v.metadata({ ref: 'SimulationCreate' }),
)

export type SimulationCreate = v.InferOutput<typeof SimulationCreateSchema>

export const SimulationStandardEventsUpdateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        notification_setting_id: v.pipe(
          NotificationSettingIdSchema,
          v.description(
            'Paddle ID of the notification setting where this simulation is sent, prefixed with `ntfset_`.',
          ),
        ),
        name: v.pipe(v.string(), v.description('Name of this simulation.')),
        status: StatusSchema,
        type: v.pipe(
          EventTypeNameSchema,
          v.description(
            'Single event sent for this simulation, in the format `entity.event_type`.',
          ),
        ),
        payload: v.pipe(
          v.union([SimulationPayloadSchema, v.null()]),
          v.description(
            'Simulation payload. Pass a JSON object that matches the schema for an event type to simulate a custom payload. Set to `null` to clear and populate with a demo example.',
          ),
        ),
      }),
    ),
    v.description('Represents a simulation entity for a single event when updating.'),
  ),
  v.metadata({ ref: 'SimulationStandardEventsUpdate' }),
)

export type SimulationStandardEventsUpdate = v.InferOutput<
  typeof SimulationStandardEventsUpdateSchema
>

export const SimulationScenarioEventsUpdateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        notification_setting_id: v.pipe(
          NotificationSettingIdSchema,
          v.description(
            'Paddle ID of the notification setting where this simulation is sent, prefixed with `ntfset_`.',
          ),
        ),
        name: v.pipe(v.string(), v.description('Name of this simulation.')),
        status: StatusSchema,
        type: v.pipe(
          SimulationScenarioEventsTypeSchema,
          v.description(
            'Scenario for this simulation. Scenario simulations play all events sent for a subscription lifecycle event.',
          ),
        ),
        config: v.pipe(
          SimulationScenarioCreateConfigSchema,
          v.description(
            'Configuration for this scenario simulation. Use to simulate more granular flows and populate payloads with your own entity data. If omitted, Paddle simulates the default scenario flow and populates payloads with demo examples.',
          ),
        ),
      }),
    ),
    v.description('Represents a simulation entity for a scenario when updating.'),
  ),
  v.metadata({ ref: 'SimulationScenarioEventsUpdate' }),
)

export type SimulationScenarioEventsUpdate = v.InferOutput<
  typeof SimulationScenarioEventsUpdateSchema
>

export const SimulationUpdateSchema = v.pipe(
  v.pipe(
    v.union([SimulationStandardEventsUpdateSchema, SimulationScenarioEventsUpdateSchema]),
    v.description('Represents a simulation entity when updating.'),
  ),
  v.metadata({ ref: 'SimulationUpdate' }),
)

export type SimulationUpdate = v.InferOutput<typeof SimulationUpdateSchema>

export const SimulationsRunIncludeEnumSchema = v.pipe(
  v.literal('events'),
  v.metadata({ ref: 'SimulationsRunIncludeEnum' }),
)

export type SimulationsRunIncludeEnum = v.InferOutput<typeof SimulationsRunIncludeEnumSchema>

export const SimulationRunIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^ntfsimrun_[a-z\d]{26}$/)),
    v.description('Unique Paddle ID for this simulation run, prefixed with `ntfsimrun_`.'),
    v.metadata({ examples: ['ntfsimrun_01ghbkd0frb9k95cnhwd1bxpvk'], readOnly: true }),
  ),
  v.metadata({ ref: 'SimulationRunId' }),
)

export type SimulationRunId = v.InferOutput<typeof SimulationRunIdSchema>

export const SimulationRunStatusSchema = v.pipe(
  v.pipe(
    v.picklist(['pending', 'completed', 'canceled']),
    v.description('Status of this simulation run.'),
    v.metadata({ readOnly: true }),
  ),
  v.metadata({ ref: 'SimulationRunStatus' }),
)

export type SimulationRunStatus = v.InferOutput<typeof SimulationRunStatusSchema>

export const SimulationEventIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^ntfsimevt_[a-z\d]{26}$/)),
    v.description('Unique Paddle ID for this simulation event, prefixed with `ntfsimevt_`.'),
    v.metadata({ examples: ['ntfsimevt_01hvg8ykjrcdr4jvv9rqcbkhfa'], readOnly: true }),
  ),
  v.metadata({ ref: 'SimulationEventId' }),
)

export type SimulationEventId = v.InferOutput<typeof SimulationEventIdSchema>

export const SimulationEventStatusSchema = v.pipe(
  v.pipe(
    v.picklist(['pending', 'success', 'failed', 'aborted']),
    v.description('Status of this simulation run log.'),
  ),
  v.metadata({ ref: 'SimulationEventStatus' }),
)

export type SimulationEventStatus = v.InferOutput<typeof SimulationEventStatusSchema>

export const SimulationEventRequestSchema = v.pipe(
  v.pipe(
    v.object({
      body: v.pipe(
        v.string(),
        v.description('Request body sent by Paddle.'),
        v.metadata({ readOnly: true }),
      ),
    }),
    v.description('Information about the request. Sent by Paddle as part of the simulation.'),
  ),
  v.metadata({ ref: 'SimulationEventRequest' }),
)

export type SimulationEventRequest = v.InferOutput<typeof SimulationEventRequestSchema>

export const SimulationEventResponseSchema = v.pipe(
  v.pipe(
    v.object({
      body: v.pipe(
        v.string(),
        v.description(
          'Response body sent by the responding server. May be empty for success responses.',
        ),
        v.metadata({ readOnly: true }),
      ),
      status_code: v.pipe(
        v.number(),
        v.description('HTTP status code sent by the responding server.'),
        v.metadata({ readOnly: true }),
      ),
    }),
    v.description(
      'Information about the response. Sent by the responding server for the notification setting.',
    ),
  ),
  v.metadata({ ref: 'SimulationEventResponse' }),
)

export type SimulationEventResponse = v.InferOutput<typeof SimulationEventResponseSchema>

export const SimulationEventSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(SimulationEventIdSchema, v.metadata({ readOnly: true })),
      status: v.pipe(SimulationEventStatusSchema, v.metadata({ readOnly: true })),
      event_type: v.pipe(EventTypeNameSchema, v.metadata({ readOnly: true })),
      payload: v.pipe(
        SimulationPayloadSchema,
        v.description(
          'Simulation payload. Pass a JSON object that matches the schema for an event type to simulate a custom payload. If omitted, Paddle populates with a demo example.',
        ),
        v.metadata({ readOnly: true }),
      ),
      request: v.pipe(
        v.union([SimulationEventRequestSchema, v.null()]),
        v.description('Information about the request. Sent by Paddle as part of the simulation.'),
      ),
      response: v.pipe(
        v.union([SimulationEventResponseSchema, v.null()]),
        v.description(
          'Information about the response. Sent by the responding server for the notification setting.',
        ),
      ),
      created_at: v.pipe(CreatedAtSchema, v.metadata({ readOnly: true })),
      updated_at: v.pipe(UpdatedAtSchema, v.metadata({ readOnly: true })),
    }),
    v.description('Represents a simulation event.'),
  ),
  v.metadata({ ref: 'SimulationEvent' }),
)

export type SimulationEvent = v.InferOutput<typeof SimulationEventSchema>

export const SimulationRunSingleEventIncludesModelSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(SimulationRunIdSchema, v.metadata({ readOnly: true })),
      status: SimulationRunStatusSchema,
      created_at: v.pipe(CreatedAtSchema, v.metadata({ readOnly: true })),
      updated_at: v.pipe(UpdatedAtSchema, v.metadata({ readOnly: true })),
      type: v.pipe(
        EventTypeNameSchema,
        v.description('Single event sent for this simulation, in the format `entity.event_type`.'),
      ),
      events: v.optional(
        v.pipe(
          v.array(SimulationEventSchema),
          v.description(
            'Events associated with this simulation run. Paddle creates a list of events for each simulation runs. Returned when the\n`include` parameter is used with the `events` value.',
          ),
        ),
      ),
    }),
    v.description('Single event simulations play a single event.'),
  ),
  v.metadata({ ref: 'SimulationRunSingleEventIncludesModel' }),
)

export type SimulationRunSingleEventIncludesModel = v.InferOutput<
  typeof SimulationRunSingleEventIncludesModelSchema
>

export const SimulationRunScenarioIncludesModelSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(SimulationRunIdSchema, v.metadata({ readOnly: true })),
      status: SimulationRunStatusSchema,
      created_at: v.pipe(CreatedAtSchema, v.metadata({ readOnly: true })),
      updated_at: v.pipe(UpdatedAtSchema, v.metadata({ readOnly: true })),
      type: v.pipe(
        SimulationScenarioEventsTypeSchema,
        v.description(
          'Scenario for this simulation. Scenario simulations play all events sent for a subscription lifecycle event.',
        ),
      ),
      events: v.optional(
        v.pipe(
          v.array(SimulationEventSchema),
          v.description(
            'Events associated with this simulation run. Paddle creates a list of events for each simulation runs. Returned when the\n`include` parameter is used with the `events` value.',
          ),
        ),
      ),
    }),
    v.description('Scenario simulations play all events sent for a subscription lifecycle event.'),
  ),
  v.metadata({ ref: 'SimulationRunScenarioIncludesModel' }),
)

export type SimulationRunScenarioIncludesModel = v.InferOutput<
  typeof SimulationRunScenarioIncludesModelSchema
>

export const SimulationRunIncludesSchema = v.pipe(
  v.pipe(
    v.union([
      SimulationRunSingleEventIncludesModelSchema,
      SimulationRunScenarioIncludesModelSchema,
    ]),
    v.description('Represents a simulation run entity.'),
  ),
  v.metadata({ ref: 'SimulationRunIncludes' }),
)

export type SimulationRunIncludes = v.InferOutput<typeof SimulationRunIncludesSchema>

export const SimulationRunSingleEventModelSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(SimulationRunIdSchema, v.metadata({ readOnly: true })),
      status: SimulationRunStatusSchema,
      created_at: v.pipe(CreatedAtSchema, v.metadata({ readOnly: true })),
      updated_at: v.pipe(UpdatedAtSchema, v.metadata({ readOnly: true })),
      type: v.pipe(
        EventTypeNameSchema,
        v.description('Single event sent for this simulation, in the format `entity.event_type`.'),
      ),
    }),
    v.description('Single event simulations play a single event.'),
  ),
  v.metadata({ ref: 'SimulationRunSingleEventModel' }),
)

export type SimulationRunSingleEventModel = v.InferOutput<
  typeof SimulationRunSingleEventModelSchema
>

export const SimulationRunScenarioModelSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(SimulationRunIdSchema, v.metadata({ readOnly: true })),
      status: SimulationRunStatusSchema,
      created_at: v.pipe(CreatedAtSchema, v.metadata({ readOnly: true })),
      updated_at: v.pipe(UpdatedAtSchema, v.metadata({ readOnly: true })),
      type: v.pipe(
        SimulationScenarioEventsTypeSchema,
        v.description(
          'Scenario for this simulation. Scenario simulations play all events sent for a subscription lifecycle event.',
        ),
      ),
    }),
    v.description('Scenario simulations play all events sent for a subscription lifecycle event.'),
  ),
  v.metadata({ ref: 'SimulationRunScenarioModel' }),
)

export type SimulationRunScenarioModel = v.InferOutput<typeof SimulationRunScenarioModelSchema>

export const SimulationRunSchema = v.pipe(
  v.pipe(
    v.union([SimulationRunSingleEventModelSchema, SimulationRunScenarioModelSchema]),
    v.description('Represents a simulation run entity.'),
  ),
  v.metadata({ ref: 'SimulationRun' }),
)

export type SimulationRun = v.InferOutput<typeof SimulationRunSchema>

export const StatementDescriptorSettingsUpdateSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ name: StatementDescriptorNameSchema })),
    v.description(
      'Represents the statement descriptor settings for your account when updating them.',
    ),
  ),
  v.metadata({ ref: 'StatementDescriptorSettingsUpdate' }),
)

export type StatementDescriptorSettingsUpdate = v.InferOutput<
  typeof StatementDescriptorSettingsUpdateSchema
>

export const SubscriptionHistoryActionQuerySchema = v.pipe(
  v.pipe(
    v.picklist([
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
    ]),
    v.description('Used to filter subscription history entries by action type.'),
  ),
  v.metadata({ ref: 'SubscriptionHistoryActionQuery' }),
)

export type SubscriptionHistoryActionQuery = v.InferOutput<
  typeof SubscriptionHistoryActionQuerySchema
>

export const SubscriptionHistorySourceQuerySchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'SubscriptionHistorySourceQuery' }),
)

export type SubscriptionHistorySourceQuery = v.InferOutput<
  typeof SubscriptionHistorySourceQuerySchema
>

export const SubscriptionHistoryActorTypeQuerySchema = v.pipe(
  v.picklist(['customer', 'user', 'api_key', 'paddle_staff', 'publisher', 'system']),
  v.metadata({ ref: 'SubscriptionHistoryActorTypeQuery' }),
)

export type SubscriptionHistoryActorTypeQuery = v.InferOutput<
  typeof SubscriptionHistoryActorTypeQuerySchema
>

export const SubscriptionHistoryReasonQuerySchema = v.pipe(
  v.picklist([
    'cardless_trial_ended',
    'import_issue',
    'missing_consent',
    'seller_request',
    'customer_request',
    'chargeback',
    'eu_withdrawal',
  ]),
  v.metadata({ ref: 'SubscriptionHistoryReasonQuery' }),
)

export type SubscriptionHistoryReasonQuery = v.InferOutput<
  typeof SubscriptionHistoryReasonQuerySchema
>

export const SubscriptionHistoryIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^subhis_[a-z\d]{26}$/)),
    v.description('Unique Paddle ID for this subscription history entry, prefixed with `subhis_`.'),
    v.metadata({ examples: ['subhis_01kagxfkdpvsdvnm7xw4avwvsp'] }),
  ),
  v.metadata({ ref: 'SubscriptionHistoryId' }),
)

export type SubscriptionHistoryId = v.InferOutput<typeof SubscriptionHistoryIdSchema>

export const SubscriptionHistoryGroupIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^subhisgrp_[a-z\d]{26}$/)),
    v.description(
      'Unique Paddle ID for this subscription history group. History entries that occurred at the same time, as part of the same request, share the same group ID. Prefixed with `subhisgrp_`.',
    ),
    v.metadata({ examples: ['subhisgrp_01kagxffkcme9fhd6srqgkmssd'] }),
  ),
  v.metadata({ ref: 'SubscriptionHistoryGroupId' }),
)

export type SubscriptionHistoryGroupId = v.InferOutput<typeof SubscriptionHistoryGroupIdSchema>

export const ActionSourceSchema = v.pipe(
  v.pipe(
    v.picklist([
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
    ]),
    v.description('Where the entry originated from.'),
  ),
  v.metadata({ ref: 'ActionSource' }),
)

export type ActionSource = v.InferOutput<typeof ActionSourceSchema>

export const ActorTypeSchema = v.pipe(
  v.pipe(
    v.picklist(['customer', 'user', 'api_key', 'paddle_staff', 'publisher', 'system']),
    v.description('The type of actor that performed this action.'),
  ),
  v.metadata({ ref: 'ActorType' }),
)

export type ActorType = v.InferOutput<typeof ActorTypeSchema>

export const ActorSchema = v.pipe(
  v.pipe(
    v.object({
      type: v.pipe(ActorTypeSchema, v.description('The type of actor that performed this action.')),
      id: v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          "The ID of the actor in relation to the `type`. `null` where the type of actor doesn't have an ID.",
        ),
      ),
    }),
    v.description('Details about the actor that performed an action.'),
  ),
  v.metadata({ ref: 'Actor' }),
)

export type Actor = v.InferOutput<typeof ActorSchema>

export const SubscriptionHistoryReasonEnumSchema = v.pipe(
  v.pipe(
    v.picklist([
      'cardless_trial_ended',
      'import_issue',
      'missing_consent',
      'seller_request',
      'customer_request',
      'chargeback',
      'eu_withdrawal',
    ]),
    v.description('Why the entry was created. Only applicable to certain actions.'),
  ),
  v.metadata({ ref: 'SubscriptionHistoryReasonEnum' }),
)

export type SubscriptionHistoryReasonEnum = v.InferOutput<
  typeof SubscriptionHistoryReasonEnumSchema
>

export const SubscriptionHistoryReasonSchema = v.pipe(
  v.pipe(
    v.union([SubscriptionHistoryReasonEnumSchema, v.null()]),
    v.description(
      'Why the entry was created. Only applicable to certain actions; `null` otherwise.',
    ),
  ),
  v.metadata({ ref: 'SubscriptionHistoryReason' }),
)

export type SubscriptionHistoryReason = v.InferOutput<typeof SubscriptionHistoryReasonSchema>

export const StatusSubscriptionSchema = v.pipe(
  v.pipe(
    v.picklist(['active', 'canceled', 'past_due', 'paused', 'trialing']),
    v.description(
      'Status of this subscription. Set automatically by Paddle. Use the pause subscription or cancel subscription operations to change.',
    ),
    v.metadata({ readOnly: true }),
  ),
  v.metadata({ ref: 'StatusSubscription' }),
)

export type StatusSubscription = v.InferOutput<typeof StatusSubscriptionSchema>

export const SubscriptionHistoryDetailSubscriptionActivatedSchema = v.pipe(
  v.pipe(
    v.object({
      action: v.pipe(
        v.literal('subscription_activated'),
        v.description('What happened on the subscription.'),
      ),
      status: v.pipe(
        StatusSubscriptionSchema,
        v.description('Status of the subscription after activation.'),
      ),
      first_billed_at: v.pipe(
        v.union([TimestampSchema, v.null()]),
        v.description(
          'RFC 3339 datetime string of when the subscription was first billed. `null` when the subscription has never been billed — for example, an imported subscription recovering from `past_due`.',
        ),
      ),
      next_billed_at: v.pipe(
        v.union([TimestampSchema, v.null()]),
        v.description(
          'RFC 3339 datetime string of when the subscription was next scheduled to be billed at the time of activation. `null` when the subscription has no next billing date — for example, a recovered `past_due` subscription that is scheduled to cancel or pause.',
        ),
      ),
      current_billing_period: v.pipe(
        TimePeriodSchema,
        v.description('Billing period of the subscription at the time of activation.'),
      ),
      transaction_id: v.pipe(
        TransactionIdSchema,
        v.description(
          'Paddle ID of the transaction that activated the subscription, prefixed with `txn_`.',
        ),
      ),
    }),
    v.description('Details specific to `subscription_activated` actions.'),
  ),
  v.metadata({ ref: 'SubscriptionHistoryDetailSubscriptionActivated' }),
)

export type SubscriptionHistoryDetailSubscriptionActivated = v.InferOutput<
  typeof SubscriptionHistoryDetailSubscriptionActivatedSchema
>

export const SubscriptionHistoryDetailSubscriptionAddressUpdatedSchema = v.pipe(
  v.pipe(
    v.object({
      action: v.pipe(
        v.literal('subscription_address_updated'),
        v.description('What happened on the subscription.'),
      ),
      address: v.pipe(
        AddressSchema,
        v.description(
          'Updated address against the subscription. This is what the address was changed to.',
        ),
      ),
    }),
    v.description('Details specific to `subscription_address_updated` actions.'),
  ),
  v.metadata({ ref: 'SubscriptionHistoryDetailSubscriptionAddressUpdated' }),
)

export type SubscriptionHistoryDetailSubscriptionAddressUpdated = v.InferOutput<
  typeof SubscriptionHistoryDetailSubscriptionAddressUpdatedSchema
>

export const SubscriptionHistoryDetailSubscriptionBillingCycleUpdatedSchema = v.pipe(
  v.pipe(
    v.object({
      action: v.pipe(
        v.literal('subscription_billing_cycle_updated'),
        v.description('What happened on the subscription.'),
      ),
      billing_cycle: v.pipe(
        DurationSchema,
        v.description(
          'Updated billing cycle of the subscription. This is what the billing cycle was changed to.',
        ),
      ),
      current_billing_period: v.pipe(
        TimePeriodSchema,
        v.description('Billing period of the subscription after the billing cycle was updated.'),
      ),
      next_billed_at: v.pipe(
        v.union([TimestampSchema, v.null()]),
        v.description(
          'RFC 3339 datetime string of when the subscription was next scheduled to be billed after the billing cycle was updated. `null` if the subscription has no next billing date (for example, paused without a scheduled resume).',
        ),
      ),
    }),
    v.description('Details specific to `subscription_billing_cycle_updated` actions.'),
  ),
  v.metadata({ ref: 'SubscriptionHistoryDetailSubscriptionBillingCycleUpdated' }),
)

export type SubscriptionHistoryDetailSubscriptionBillingCycleUpdated = v.InferOutput<
  typeof SubscriptionHistoryDetailSubscriptionBillingCycleUpdatedSchema
>

export const SubscriptionUpdateProrationBillingModeSchema = v.pipe(
  v.pipe(
    v.picklist([
      'prorated_immediately',
      'prorated_next_billing_period',
      'full_immediately',
      'full_next_billing_period',
      'do_not_bill',
    ]),
    v.description(
      'How Paddle should handle proration calculation for changes made to a subscription or its items. Required when making\nchanges that impact billing.\n\nFor automatically-collected subscriptions, responses may take longer than usual if a proration billing mode that\ncollects for payment immediately is used.',
    ),
  ),
  v.metadata({ ref: 'SubscriptionUpdateProrationBillingMode' }),
)

export type SubscriptionUpdateProrationBillingMode = v.InferOutput<
  typeof SubscriptionUpdateProrationBillingModeSchema
>

export const SubscriptionHistoryDetailSubscriptionBillingDateUpdatedSchema = v.pipe(
  v.pipe(
    v.object({
      action: v.pipe(
        v.literal('subscription_billing_date_updated'),
        v.description('What happened on the subscription.'),
      ),
      next_billed_at: v.pipe(
        v.union([TimestampSchema, v.null()]),
        v.description(
          'RFC 3339 datetime string of the updated billing date. `null` when the subscription has no upcoming billing date, for example when a scheduled pause or cancellation means it will not be billed again.',
        ),
      ),
      current_billing_period: v.pipe(
        TimePeriodSchema,
        v.description('Billing period of the subscription after the billing date was updated.'),
      ),
      transaction_id: v.pipe(
        v.union([TransactionIdSchema, v.null()]),
        v.description(
          'Paddle ID of the transaction created as a result of the billing date change, prefixed with `txn_`. `null` if no transaction was created.',
        ),
      ),
      proration_billing_mode: v.pipe(
        SubscriptionUpdateProrationBillingModeSchema,
        v.description('How proration was calculated for this billing date change.'),
      ),
    }),
    v.description('Details specific to `subscription_billing_date_updated` actions.'),
  ),
  v.metadata({ ref: 'SubscriptionHistoryDetailSubscriptionBillingDateUpdated' }),
)

export type SubscriptionHistoryDetailSubscriptionBillingDateUpdated = v.InferOutput<
  typeof SubscriptionHistoryDetailSubscriptionBillingDateUpdatedSchema
>

export const SubscriptionHistoryDetailSubscriptionBillingDetailsUpdatedSchema = v.pipe(
  v.pipe(
    v.object({
      action: v.pipe(
        v.literal('subscription_billing_details_updated'),
        v.description('What happened on the subscription.'),
      ),
      billing_details: v.pipe(
        BillingDetailsSchema,
        v.description(
          'Updated billing details on the subscription. This is what the billing details were changed to.',
        ),
      ),
    }),
    v.description('Details specific to `subscription_billing_details_updated` actions.'),
  ),
  v.metadata({ ref: 'SubscriptionHistoryDetailSubscriptionBillingDetailsUpdated' }),
)

export type SubscriptionHistoryDetailSubscriptionBillingDetailsUpdated = v.InferOutput<
  typeof SubscriptionHistoryDetailSubscriptionBillingDetailsUpdatedSchema
>

export const SubscriptionHistoryDetailSubscriptionBusinessAddedSchema = v.pipe(
  v.pipe(
    v.object({
      action: v.pipe(
        v.literal('subscription_business_added'),
        v.description('What happened on the subscription.'),
      ),
      business: v.pipe(BusinessSchema, v.description('New business on the subscription.')),
    }),
    v.description('Details specific to `subscription_business_added` actions.'),
  ),
  v.metadata({ ref: 'SubscriptionHistoryDetailSubscriptionBusinessAdded' }),
)

export type SubscriptionHistoryDetailSubscriptionBusinessAdded = v.InferOutput<
  typeof SubscriptionHistoryDetailSubscriptionBusinessAddedSchema
>

export const SubscriptionHistoryDetailSubscriptionBusinessRemovedSchema = v.pipe(
  v.pipe(
    v.object({
      action: v.pipe(
        v.literal('subscription_business_removed'),
        v.description('What happened on the subscription.'),
      ),
      business: v.pipe(
        BusinessSchema,
        v.description('Business that was removed from the subscription.'),
      ),
    }),
    v.description('Details specific to `subscription_business_removed` actions.'),
  ),
  v.metadata({ ref: 'SubscriptionHistoryDetailSubscriptionBusinessRemoved' }),
)

export type SubscriptionHistoryDetailSubscriptionBusinessRemoved = v.InferOutput<
  typeof SubscriptionHistoryDetailSubscriptionBusinessRemovedSchema
>

export const SubscriptionHistoryDetailSubscriptionBusinessUpdatedSchema = v.pipe(
  v.pipe(
    v.object({
      action: v.pipe(
        v.literal('subscription_business_updated'),
        v.description('What happened on the subscription.'),
      ),
      business: v.pipe(
        BusinessSchema,
        v.description(
          'Updated business on the subscription. This is what the business was changed to.',
        ),
      ),
    }),
    v.description('Details specific to `subscription_business_updated` actions.'),
  ),
  v.metadata({ ref: 'SubscriptionHistoryDetailSubscriptionBusinessUpdated' }),
)

export type SubscriptionHistoryDetailSubscriptionBusinessUpdated = v.InferOutput<
  typeof SubscriptionHistoryDetailSubscriptionBusinessUpdatedSchema
>

export const SubscriptionHistoryCanceledEffectiveFromSchema = v.pipe(
  v.pipe(
    v.picklist(['immediately', 'next_billing_period']),
    v.description('When the subscription cancellation took effect.'),
  ),
  v.metadata({ ref: 'SubscriptionHistoryCanceledEffectiveFrom' }),
)

export type SubscriptionHistoryCanceledEffectiveFrom = v.InferOutput<
  typeof SubscriptionHistoryCanceledEffectiveFromSchema
>

export const SubscriptionHistoryDetailSubscriptionCanceledSchema = v.pipe(
  v.pipe(
    v.object({
      action: v.pipe(
        v.literal('subscription_canceled'),
        v.description('What happened on the subscription.'),
      ),
      effective_from: v.pipe(
        v.union([SubscriptionHistoryCanceledEffectiveFromSchema, v.null()]),
        v.description('Whether the subscription was canceled immediately, or scheduled to cancel.'),
      ),
    }),
    v.description('Details specific to `subscription_canceled` actions.'),
  ),
  v.metadata({ ref: 'SubscriptionHistoryDetailSubscriptionCanceled' }),
)

export type SubscriptionHistoryDetailSubscriptionCanceled = v.InferOutput<
  typeof SubscriptionHistoryDetailSubscriptionCanceledSchema
>

export const SubscriptionHistoryDetailSubscriptionCollectionModeUpdatedSchema = v.pipe(
  v.pipe(
    v.object({
      action: v.pipe(
        v.literal('subscription_collection_mode_updated'),
        v.description('What happened on the subscription.'),
      ),
      collection_mode: v.pipe(
        CollectionModeSchema,
        v.description(
          'How payment is collected for this subscription. This is what the collection mode was changed to.',
        ),
      ),
    }),
    v.description('Details specific to `subscription_collection_mode_updated` actions.'),
  ),
  v.metadata({ ref: 'SubscriptionHistoryDetailSubscriptionCollectionModeUpdated' }),
)

export type SubscriptionHistoryDetailSubscriptionCollectionModeUpdated = v.InferOutput<
  typeof SubscriptionHistoryDetailSubscriptionCollectionModeUpdatedSchema
>

export const SubscriptionHistoryDetailSubscriptionConsentRequirementGrantedSchema = v.pipe(
  v.pipe(
    v.object({
      action: v.pipe(
        v.literal('subscription_consent_requirement_granted'),
        v.description('What happened on the subscription.'),
      ),
      consent_requirement: v.pipe(
        SubscriptionConsentRequirementSchema,
        v.description('Details about the consent requirement that was granted.'),
      ),
    }),
    v.description('Details specific to `subscription_consent_requirement_granted` actions.'),
  ),
  v.metadata({ ref: 'SubscriptionHistoryDetailSubscriptionConsentRequirementGranted' }),
)

export type SubscriptionHistoryDetailSubscriptionConsentRequirementGranted = v.InferOutput<
  typeof SubscriptionHistoryDetailSubscriptionConsentRequirementGrantedSchema
>

export const SubscriptionHistoryDetailItemSchema = v.pipe(
  v.pipe(
    v.object({
      price: v.pipe(PriceSchema, v.description('Price on the subscription.')),
      quantity: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Quantity of the item on the subscription at the time of the history entry.'),
      ),
    }),
    v.description(
      'Represents a change to an item on the subscription at the time of a history entry.',
    ),
  ),
  v.metadata({ ref: 'SubscriptionHistoryDetailItem' }),
)

export type SubscriptionHistoryDetailItem = v.InferOutput<
  typeof SubscriptionHistoryDetailItemSchema
>

export const SubscriptionHistoryDiscountTypeSchema = v.pipe(
  v.pipe(v.picklist(['recurring', 'one-off']), v.description('The type of discount.')),
  v.metadata({ ref: 'SubscriptionHistoryDiscountType' }),
)

export type SubscriptionHistoryDiscountType = v.InferOutput<
  typeof SubscriptionHistoryDiscountTypeSchema
>

export const SubscriptionHistoryDiscountSchema = v.pipe(
  v.pipe(
    v.object({
      discount: v.pipe(DiscountSchema, v.description('Discount on the subscription.')),
      type: v.pipe(SubscriptionHistoryDiscountTypeSchema, v.description('The type of discount.')),
      starts_at: v.pipe(
        TimestampSchema,
        v.description(
          'RFC 3339 datetime string of when the discount is effective from on the subscription.',
        ),
      ),
      ends_at: v.pipe(
        v.union([TimestampSchema, v.null()]),
        v.description(
          'RFC 3339 datetime string of when the discount stops being effective on the subscription. `null` if the discount does not have an end date.',
        ),
      ),
    }),
    v.description('Details of a discount on a subscription at the time of a history entry.'),
  ),
  v.metadata({ ref: 'SubscriptionHistoryDiscount' }),
)

export type SubscriptionHistoryDiscount = v.InferOutput<typeof SubscriptionHistoryDiscountSchema>

export const SubscriptionHistoryDetailSubscriptionCreatedSchema = v.pipe(
  v.pipe(
    v.object({
      action: v.pipe(
        v.literal('subscription_created'),
        v.description('What happened on the subscription.'),
      ),
      status: v.pipe(
        v.union([StatusSubscriptionSchema, v.null()]),
        v.description(
          "Status of the subscription when it was created. `null` if created before history recording began and this couldn't be determined.",
        ),
      ),
      collection_mode: v.pipe(
        v.union([CollectionModeSchema, v.null()]),
        v.description('The collection mode of the subscription when it was created.'),
      ),
      billing_details: v.pipe(
        v.union([BillingDetailsSchema, v.null()]),
        v.description(
          'Details for invoicing. Only returned for manually-collected subscriptions (`collection_mode: manual`).',
        ),
      ),
      customer: v.pipe(
        v.union([CustomerSchema, v.null()]),
        v.description('Customer for the subscription when it was created.'),
      ),
      address: v.pipe(
        v.union([AddressSchema, v.null()]),
        v.description('Address for the subscription when it was created.'),
      ),
      business: v.pipe(
        v.union([BusinessSchema, v.null()]),
        v.description('Business for the subscription when it was created.'),
      ),
      currency_code: v.pipe(
        v.union([CurrencyCodeSchema, v.null()]),
        v.description(
          'Supported three-letter ISO 4217 currency code of the subscription when it was created.',
        ),
      ),
      current_billing_period: v.pipe(
        v.union([TimePeriodSchema, v.null()]),
        v.description('Current billing period of the subscription when it was created.'),
      ),
      billing_cycle: v.pipe(
        v.union([DurationSchema, v.null()]),
        v.description('Billing cycle of the subscription when it was created.'),
      ),
      items: v.pipe(
        v.union([v.array(SubscriptionHistoryDetailItemSchema), v.null()]),
        v.description('Items on the subscription when it was created.'),
      ),
      custom_data: v.pipe(
        v.union([CustomDataSchema, v.null()]),
        v.description('Custom data of the subscription when it was created.'),
      ),
      discount: v.pipe(
        v.union([SubscriptionHistoryDiscountSchema, v.null()]),
        v.description('Discount attached to the subscription when it was created.'),
      ),
      has_payment_method: v.pipe(
        v.union([v.boolean(), v.null()]),
        v.description(
          "Whether the subscription had a payment method when it was created. `null` if this couldn't be determined.",
        ),
      ),
    }),
    v.description('Details specific to `subscription_created` actions.'),
  ),
  v.metadata({ ref: 'SubscriptionHistoryDetailSubscriptionCreated' }),
)

export type SubscriptionHistoryDetailSubscriptionCreated = v.InferOutput<
  typeof SubscriptionHistoryDetailSubscriptionCreatedSchema
>

export const SubscriptionHistoryDetailSubscriptionCurrencyUpdatedSchema = v.pipe(
  v.pipe(
    v.object({
      action: v.pipe(
        v.literal('subscription_currency_updated'),
        v.description('What happened on the subscription.'),
      ),
      currency_code: v.pipe(
        CurrencyCodeSchema,
        v.description(
          'Updated three-letter ISO 4217 currency code for the currency on this subscription. This is what the currency was changed to.',
        ),
      ),
    }),
    v.description('Details specific to `subscription_currency_updated` actions.'),
  ),
  v.metadata({ ref: 'SubscriptionHistoryDetailSubscriptionCurrencyUpdated' }),
)

export type SubscriptionHistoryDetailSubscriptionCurrencyUpdated = v.InferOutput<
  typeof SubscriptionHistoryDetailSubscriptionCurrencyUpdatedSchema
>

export const SubscriptionHistoryDetailSubscriptionCustomDataUpdatedSchema = v.pipe(
  v.pipe(
    v.object({
      action: v.pipe(
        v.literal('subscription_custom_data_updated'),
        v.description('What happened on the subscription.'),
      ),
      custom_data: v.pipe(
        v.union([CustomDataSchema, v.null()]),
        v.description(
          'Updated custom data on the subscription. `null` if custom data was removed. This is what the custom data was changed to.',
        ),
      ),
    }),
    v.description('Details specific to `subscription_custom_data_updated` actions.'),
  ),
  v.metadata({ ref: 'SubscriptionHistoryDetailSubscriptionCustomDataUpdated' }),
)

export type SubscriptionHistoryDetailSubscriptionCustomDataUpdated = v.InferOutput<
  typeof SubscriptionHistoryDetailSubscriptionCustomDataUpdatedSchema
>

export const SubscriptionHistoryDetailSubscriptionCustomerUpdatedSchema = v.pipe(
  v.pipe(
    v.object({
      action: v.pipe(
        v.literal('subscription_customer_updated'),
        v.description('What happened on the subscription.'),
      ),
      customer: v.pipe(
        CustomerSchema,
        v.description(
          'Updated customer on the subscription. This is what the customer was changed to.',
        ),
      ),
    }),
    v.description('Details specific to `subscription_customer_updated` actions.'),
  ),
  v.metadata({ ref: 'SubscriptionHistoryDetailSubscriptionCustomerUpdated' }),
)

export type SubscriptionHistoryDetailSubscriptionCustomerUpdated = v.InferOutput<
  typeof SubscriptionHistoryDetailSubscriptionCustomerUpdatedSchema
>

export const SubscriptionHistoryDetailSubscriptionDiscountAddedSchema = v.pipe(
  v.pipe(
    v.object({
      action: v.pipe(
        v.literal('subscription_discount_added'),
        v.description('What happened on the subscription.'),
      ),
      discount: v.pipe(
        SubscriptionHistoryDiscountSchema,
        v.description('Discount added to the subscription.'),
      ),
    }),
    v.description('Details specific to `subscription_discount_added` actions.'),
  ),
  v.metadata({ ref: 'SubscriptionHistoryDetailSubscriptionDiscountAdded' }),
)

export type SubscriptionHistoryDetailSubscriptionDiscountAdded = v.InferOutput<
  typeof SubscriptionHistoryDetailSubscriptionDiscountAddedSchema
>

export const SubscriptionHistoryDetailSubscriptionDiscountExpiredSchema = v.pipe(
  v.pipe(
    v.object({
      action: v.pipe(
        v.literal('subscription_discount_expired'),
        v.description('What happened on the subscription.'),
      ),
      discount: v.pipe(
        SubscriptionHistoryDiscountSchema,
        v.description(
          'Discount that expired on the subscription. `ends_at` reflects when the discount stopped being effective on the subscription. This is the discount that was removed.',
        ),
      ),
    }),
    v.description(
      'Details specific to `subscription_discount_expired` actions. Recorded when a discount is no longer eligible — for example, when the maximum number of billing periods for the discount has been reached.',
    ),
  ),
  v.metadata({ ref: 'SubscriptionHistoryDetailSubscriptionDiscountExpired' }),
)

export type SubscriptionHistoryDetailSubscriptionDiscountExpired = v.InferOutput<
  typeof SubscriptionHistoryDetailSubscriptionDiscountExpiredSchema
>

export const SubscriptionHistoryDetailSubscriptionDiscountRemovedSchema = v.pipe(
  v.pipe(
    v.object({
      action: v.pipe(
        v.literal('subscription_discount_removed'),
        v.description('What happened on the subscription.'),
      ),
      discount: v.pipe(
        SubscriptionHistoryDiscountSchema,
        v.description('Discount removed from the subscription.'),
      ),
    }),
    v.description('Details specific to `subscription_discount_removed` actions.'),
  ),
  v.metadata({ ref: 'SubscriptionHistoryDetailSubscriptionDiscountRemoved' }),
)

export type SubscriptionHistoryDetailSubscriptionDiscountRemoved = v.InferOutput<
  typeof SubscriptionHistoryDetailSubscriptionDiscountRemovedSchema
>

export const SubscriptionHistoryItemUpdateSummarySchema = v.pipe(
  v.pipe(
    v.object({
      quantity_delta: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Signed change in quantity. Positive when the quantity increased (or an item was added), negative when the quantity decreased (or an item was removed).',
        ),
      ),
    }),
    v.description(
      'Summary of a quantitative change to an item on a subscription, including the direction and magnitude of the change.',
    ),
  ),
  v.metadata({ ref: 'SubscriptionHistoryItemUpdateSummary' }),
)

export type SubscriptionHistoryItemUpdateSummary = v.InferOutput<
  typeof SubscriptionHistoryItemUpdateSummarySchema
>

export const SubscriptionOnPaymentFailureSchema = v.pipe(
  v.pipe(
    v.picklist(['prevent_change', 'apply_change']),
    v.description(
      'How Paddle should handle changes made to a subscription or its items if the payment fails during update. If omitted, defaults to `prevent_change`.',
    ),
  ),
  v.metadata({ ref: 'SubscriptionOnPaymentFailure' }),
)

export type SubscriptionOnPaymentFailure = v.InferOutput<typeof SubscriptionOnPaymentFailureSchema>

export const SubscriptionHistoryDetailSubscriptionItemAddedSchema = v.pipe(
  v.pipe(
    v.object({
      action: v.pipe(
        v.literal('subscription_item_added'),
        v.description('What happened on the subscription.'),
      ),
      price: v.pipe(
        PriceSchema,
        v.description('Price of the item that was added to the subscription.'),
      ),
      quantity: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Quantity of the item on the subscription after being added.'),
      ),
      update_summary: v.pipe(
        SubscriptionHistoryItemUpdateSummarySchema,
        v.description(
          'Summary of the quantity change. For a new item, `quantity_delta` matches the resulting `quantity` since the previous quantity was zero.',
        ),
      ),
      proration_billing_mode: v.pipe(
        SubscriptionUpdateProrationBillingModeSchema,
        v.description('How Paddle calculated proration for the item added.'),
      ),
      on_payment_failure: v.pipe(
        SubscriptionOnPaymentFailureSchema,
        v.description('How Paddle handled payment failure for the operation.'),
      ),
      transaction_id: v.pipe(
        v.union([TransactionIdSchema, v.null()]),
        v.description(
          'Paddle ID of the transaction created as a result of the item being added, prefixed with `txn_`. `null` if no transaction was created.',
        ),
      ),
    }),
    v.description('Details specific to `subscription_item_added` actions.'),
  ),
  v.metadata({ ref: 'SubscriptionHistoryDetailSubscriptionItemAdded' }),
)

export type SubscriptionHistoryDetailSubscriptionItemAdded = v.InferOutput<
  typeof SubscriptionHistoryDetailSubscriptionItemAddedSchema
>

export const SubscriptionHistoryDetailSubscriptionItemQuantityUpdatedSchema = v.pipe(
  v.pipe(
    v.object({
      action: v.pipe(
        v.literal('subscription_item_quantity_updated'),
        v.description('What happened on the subscription.'),
      ),
      price: v.pipe(
        PriceSchema,
        v.description('Price of the item where the quantity was updated.'),
      ),
      quantity: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total quantity of the item on the subscription after the change.'),
      ),
      update_summary: v.pipe(
        SubscriptionHistoryItemUpdateSummarySchema,
        v.description(
          'Summary of the quantity change. `quantity_delta` is positive when the quantity increased, negative when it decreased.',
        ),
      ),
      proration_billing_mode: v.pipe(
        SubscriptionUpdateProrationBillingModeSchema,
        v.description('How Paddle calculated proration for the quantity change.'),
      ),
      on_payment_failure: v.pipe(
        SubscriptionOnPaymentFailureSchema,
        v.description('How Paddle handled payment failure for the operation.'),
      ),
      transaction_id: v.pipe(
        v.union([TransactionIdSchema, v.null()]),
        v.description(
          'Paddle ID of the transaction created as a result of the quantity change, prefixed with `txn_`. `null` if no transaction was created.',
        ),
      ),
    }),
    v.description('Details specific to `subscription_item_quantity_updated` actions.'),
  ),
  v.metadata({ ref: 'SubscriptionHistoryDetailSubscriptionItemQuantityUpdated' }),
)

export type SubscriptionHistoryDetailSubscriptionItemQuantityUpdated = v.InferOutput<
  typeof SubscriptionHistoryDetailSubscriptionItemQuantityUpdatedSchema
>

export const SubscriptionHistoryDetailSubscriptionItemRemovedSchema = v.pipe(
  v.pipe(
    v.object({
      action: v.pipe(
        v.literal('subscription_item_removed'),
        v.description('What happened on the subscription.'),
      ),
      price: v.pipe(
        PriceSchema,
        v.description('Price of the item that was removed from the subscription.'),
      ),
      quantity: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Quantity of the item on the subscription after the removal. Always `0` since the item no longer exists on the subscription.',
        ),
      ),
      update_summary: v.pipe(
        SubscriptionHistoryItemUpdateSummarySchema,
        v.description(
          'Summary of the quantity change. `quantity_delta` is negative, reflecting the amount removed.',
        ),
      ),
      proration_billing_mode: v.pipe(
        SubscriptionUpdateProrationBillingModeSchema,
        v.description('How Paddle calculated proration for the item removal.'),
      ),
      on_payment_failure: v.pipe(
        SubscriptionOnPaymentFailureSchema,
        v.description('How Paddle handled payment failure for the operation.'),
      ),
      transaction_id: v.pipe(
        v.union([TransactionIdSchema, v.null()]),
        v.description(
          'Paddle ID of the transaction created as a result of the item being removed, prefixed with `txn_`. `null` if no transaction was created.',
        ),
      ),
    }),
    v.description('Details specific to `subscription_item_removed` actions.'),
  ),
  v.metadata({ ref: 'SubscriptionHistoryDetailSubscriptionItemRemoved' }),
)

export type SubscriptionHistoryDetailSubscriptionItemRemoved = v.InferOutput<
  typeof SubscriptionHistoryDetailSubscriptionItemRemovedSchema
>

export const SubscriptionHistoryOneOffChargeAppliedEffectiveFromSchema = v.pipe(
  v.pipe(
    v.picklist(['immediately', 'next_billing_period']),
    v.description('When the customer was or will be billed for the one-off charge.'),
  ),
  v.metadata({ ref: 'SubscriptionHistoryOneOffChargeAppliedEffectiveFrom' }),
)

export type SubscriptionHistoryOneOffChargeAppliedEffectiveFrom = v.InferOutput<
  typeof SubscriptionHistoryOneOffChargeAppliedEffectiveFromSchema
>

export const SubscriptionHistoryDetailSubscriptionOneOffChargeAppliedSchema = v.pipe(
  v.pipe(
    v.object({
      action: v.pipe(
        v.literal('subscription_one_off_charge_applied'),
        v.description('What happened on the subscription.'),
      ),
      effective_from: v.pipe(
        SubscriptionHistoryOneOffChargeAppliedEffectiveFromSchema,
        v.description('When the customer was billed for the one-off charge.'),
      ),
      items: v.pipe(
        v.array(SubscriptionHistoryDetailItemSchema),
        v.description('Items that were charged as part of the one-off charge.'),
      ),
      on_payment_failure: v.pipe(
        SubscriptionOnPaymentFailureSchema,
        v.description('How Paddle handled payment failure for the one-off charge.'),
      ),
      transaction_id: v.pipe(
        v.union([TransactionIdSchema, v.null()]),
        v.description(
          'Paddle ID of the transaction created for the one-off charge, prefixed with `txn_`. `null` if no transaction was created.',
        ),
      ),
    }),
    v.description('Details specific to `subscription_one_off_charge_applied` actions.'),
  ),
  v.metadata({ ref: 'SubscriptionHistoryDetailSubscriptionOneOffChargeApplied' }),
)

export type SubscriptionHistoryDetailSubscriptionOneOffChargeApplied = v.InferOutput<
  typeof SubscriptionHistoryDetailSubscriptionOneOffChargeAppliedSchema
>

export const SubscriptionHistoryDetailSubscriptionPastDueSchema = v.pipe(
  v.pipe(
    v.object({
      action: v.pipe(
        v.literal('subscription_past_due'),
        v.description('What happened on the subscription.'),
      ),
      status: v.pipe(
        StatusSubscriptionSchema,
        v.description('The status of the subscription after becoming past due.'),
      ),
      transaction_id: v.pipe(
        TransactionIdSchema,
        v.description('Paddle ID of the failed transaction, prefixed with `txn_`.'),
      ),
    }),
    v.description('Details specific to `subscription_past_due` actions.'),
  ),
  v.metadata({ ref: 'SubscriptionHistoryDetailSubscriptionPastDue' }),
)

export type SubscriptionHistoryDetailSubscriptionPastDue = v.InferOutput<
  typeof SubscriptionHistoryDetailSubscriptionPastDueSchema
>

export const SubscriptionHistoryPausedEffectiveFromSchema = v.pipe(
  v.pipe(
    v.picklist(['immediately', 'next_billing_period']),
    v.description('When the subscription pause took effect.'),
  ),
  v.metadata({ ref: 'SubscriptionHistoryPausedEffectiveFrom' }),
)

export type SubscriptionHistoryPausedEffectiveFrom = v.InferOutput<
  typeof SubscriptionHistoryPausedEffectiveFromSchema
>

export const SubscriptionHistoryDetailSubscriptionPausedSchema = v.pipe(
  v.pipe(
    v.object({
      action: v.pipe(
        v.literal('subscription_paused'),
        v.description('What happened on the subscription.'),
      ),
      effective_from: v.pipe(
        SubscriptionHistoryPausedEffectiveFromSchema,
        v.description('Whether the subscription was paused immediately, or scheduled to pause.'),
      ),
      status: v.pipe(
        StatusSubscriptionSchema,
        v.description('The status of the subscription after pausing.'),
      ),
    }),
    v.description('Details specific to `subscription_paused` actions.'),
  ),
  v.metadata({ ref: 'SubscriptionHistoryDetailSubscriptionPaused' }),
)

export type SubscriptionHistoryDetailSubscriptionPaused = v.InferOutput<
  typeof SubscriptionHistoryDetailSubscriptionPausedSchema
>

export const SubscriptionHistoryPaymentAttemptedOperationSchema = v.pipe(
  v.pipe(
    v.picklist(['subscription_update', 'subscription_one_off_charge', 'subscription_activate']),
    v.description('The operation that triggered the failed payment attempt.'),
  ),
  v.metadata({ ref: 'SubscriptionHistoryPaymentAttemptedOperation' }),
)

export type SubscriptionHistoryPaymentAttemptedOperation = v.InferOutput<
  typeof SubscriptionHistoryPaymentAttemptedOperationSchema
>

export const SubscriptionHistoryDetailSubscriptionPaymentAttemptedSchema = v.pipe(
  v.pipe(
    v.object({
      action: v.pipe(
        v.literal('subscription_payment_attempted'),
        v.description('What happened on the subscription.'),
      ),
      operation: v.pipe(
        SubscriptionHistoryPaymentAttemptedOperationSchema,
        v.description(
          'Operation that resulted in the failed payment attempt. Use the related transaction ID to get the full details of the attempted change.',
        ),
      ),
      transaction_id: v.pipe(
        TransactionIdSchema,
        v.description('Paddle ID of the failed transaction, prefixed with `txn_`.'),
      ),
    }),
    v.description(
      'Details specific to `subscription_payment_attempted` actions. Recorded when a payment attempt fails for an operation that attempts a payment, like a subscription update or one-time charge. Successful payment outcomes are captured by the relevant action, like `subscription_item_added`, `subscription_one_off_charge_applied`, or `subscription_activated`.',
    ),
  ),
  v.metadata({ ref: 'SubscriptionHistoryDetailSubscriptionPaymentAttempted' }),
)

export type SubscriptionHistoryDetailSubscriptionPaymentAttempted = v.InferOutput<
  typeof SubscriptionHistoryDetailSubscriptionPaymentAttemptedSchema
>

export const SubscriptionHistoryDetailSubscriptionPaymentMethodAddedSchema = v.pipe(
  v.pipe(
    v.object({
      action: v.pipe(
        v.literal('subscription_payment_method_added'),
        v.description('What happened on the subscription.'),
      ),
    }),
    v.description('Details specific to `subscription_payment_method_added` actions.'),
  ),
  v.metadata({ ref: 'SubscriptionHistoryDetailSubscriptionPaymentMethodAdded' }),
)

export type SubscriptionHistoryDetailSubscriptionPaymentMethodAdded = v.InferOutput<
  typeof SubscriptionHistoryDetailSubscriptionPaymentMethodAddedSchema
>

export const SubscriptionHistoryDetailSubscriptionPaymentMethodRemovedSchema = v.pipe(
  v.pipe(
    v.object({
      action: v.pipe(
        v.literal('subscription_payment_method_removed'),
        v.description('What happened on the subscription.'),
      ),
    }),
    v.description('Details specific to `subscription_payment_method_removed` actions.'),
  ),
  v.metadata({ ref: 'SubscriptionHistoryDetailSubscriptionPaymentMethodRemoved' }),
)

export type SubscriptionHistoryDetailSubscriptionPaymentMethodRemoved = v.InferOutput<
  typeof SubscriptionHistoryDetailSubscriptionPaymentMethodRemovedSchema
>

export const SubscriptionHistoryDetailSubscriptionPaymentMethodUpdatedSchema = v.pipe(
  v.pipe(
    v.object({
      action: v.pipe(
        v.literal('subscription_payment_method_updated'),
        v.description('What happened on the subscription.'),
      ),
    }),
    v.description('Details specific to `subscription_payment_method_updated` actions.'),
  ),
  v.metadata({ ref: 'SubscriptionHistoryDetailSubscriptionPaymentMethodUpdated' }),
)

export type SubscriptionHistoryDetailSubscriptionPaymentMethodUpdated = v.InferOutput<
  typeof SubscriptionHistoryDetailSubscriptionPaymentMethodUpdatedSchema
>

export const SubscriptionHistoryDetailSubscriptionRenewedSchema = v.pipe(
  v.pipe(
    v.object({
      action: v.pipe(
        v.literal('subscription_renewed'),
        v.description('What happened on the subscription.'),
      ),
      next_billed_at: v.pipe(
        TimestampSchema,
        v.description(
          'RFC 3339 datetime string of when the subscription was next scheduled to be billed after this renewal.',
        ),
      ),
      current_billing_period: v.pipe(
        TimePeriodSchema,
        v.description('Billing period of the subscription after renewal.'),
      ),
      transaction_id: v.pipe(
        TransactionIdSchema,
        v.description(
          'Paddle ID of the transaction created for this renewal, prefixed with `txn_`.',
        ),
      ),
    }),
    v.description('Details specific to `subscription_renewed` actions.'),
  ),
  v.metadata({ ref: 'SubscriptionHistoryDetailSubscriptionRenewed' }),
)

export type SubscriptionHistoryDetailSubscriptionRenewed = v.InferOutput<
  typeof SubscriptionHistoryDetailSubscriptionRenewedSchema
>

export const SubscriptionOnResumeSchema = v.pipe(
  v.pipe(
    v.picklist(['continue_existing_billing_period', 'start_new_billing_period']),
    v.description(
      'How Paddle should set the billing period for the subscription when resuming. If omitted, defaults to `start_new_billing_period`.',
    ),
  ),
  v.metadata({ ref: 'SubscriptionOnResume' }),
)

export type SubscriptionOnResume = v.InferOutput<typeof SubscriptionOnResumeSchema>

export const SubscriptionHistoryDetailSubscriptionResumedSchema = v.pipe(
  v.pipe(
    v.object({
      action: v.pipe(
        v.literal('subscription_resumed'),
        v.description('What happened on the subscription.'),
      ),
      status: v.pipe(
        StatusSubscriptionSchema,
        v.description('The status of the subscription after resuming.'),
      ),
      on_resume: v.pipe(
        SubscriptionOnResumeSchema,
        v.description(
          'How the subscription was resumed. Indicates whether a new billing period was started or the existing one continued.',
        ),
      ),
    }),
    v.description('Details specific to `subscription_resumed` actions.'),
  ),
  v.metadata({ ref: 'SubscriptionHistoryDetailSubscriptionResumed' }),
)

export type SubscriptionHistoryDetailSubscriptionResumed = v.InferOutput<
  typeof SubscriptionHistoryDetailSubscriptionResumedSchema
>

export const SubscriptionHistoryDetailSubscriptionScheduledChangeAddedSchema = v.pipe(
  v.pipe(
    v.object({
      action: v.pipe(
        v.literal('subscription_scheduled_change_added'),
        v.description('What happened on the subscription.'),
      ),
      scheduled_change: v.pipe(
        SubscriptionScheduledChangeSchema,
        v.description('Details of the scheduled change that was added to the subscription.'),
      ),
    }),
    v.description('Details specific to `subscription_scheduled_change_added` actions.'),
  ),
  v.metadata({ ref: 'SubscriptionHistoryDetailSubscriptionScheduledChangeAdded' }),
)

export type SubscriptionHistoryDetailSubscriptionScheduledChangeAdded = v.InferOutput<
  typeof SubscriptionHistoryDetailSubscriptionScheduledChangeAddedSchema
>

export const SubscriptionHistoryDetailSubscriptionScheduledChangeRemovedSchema = v.pipe(
  v.pipe(
    v.object({
      action: v.pipe(
        v.literal('subscription_scheduled_change_removed'),
        v.description('What happened on the subscription.'),
      ),
      scheduled_change: v.pipe(
        SubscriptionScheduledChangeSchema,
        v.description('Details of the scheduled change that was removed from the subscription.'),
      ),
    }),
    v.description('Details specific to `subscription_scheduled_change_removed` actions.'),
  ),
  v.metadata({ ref: 'SubscriptionHistoryDetailSubscriptionScheduledChangeRemoved' }),
)

export type SubscriptionHistoryDetailSubscriptionScheduledChangeRemoved = v.InferOutput<
  typeof SubscriptionHistoryDetailSubscriptionScheduledChangeRemovedSchema
>

export const SubscriptionHistoryDetailSubscriptionScheduledChangeUpdatedSchema = v.pipe(
  v.pipe(
    v.object({
      action: v.pipe(
        v.literal('subscription_scheduled_change_updated'),
        v.description('What happened on the subscription.'),
      ),
      scheduled_change: v.pipe(
        SubscriptionScheduledChangeSchema,
        v.description(
          'Details of the updated scheduled change on the subscription. This is what the scheduled change was changed to.',
        ),
      ),
    }),
    v.description('Details specific to `subscription_scheduled_change_updated` actions.'),
  ),
  v.metadata({ ref: 'SubscriptionHistoryDetailSubscriptionScheduledChangeUpdated' }),
)

export type SubscriptionHistoryDetailSubscriptionScheduledChangeUpdated = v.InferOutput<
  typeof SubscriptionHistoryDetailSubscriptionScheduledChangeUpdatedSchema
>

export const SubscriptionHistoryDetailSchema = v.pipe(
  v.union([
    v.intersect([
      SubscriptionHistoryDetailSubscriptionActivatedSchema,
      v.object({ action: v.literal('subscription_activated') }),
    ]),
    v.intersect([
      SubscriptionHistoryDetailSubscriptionAddressUpdatedSchema,
      v.object({ action: v.literal('subscription_address_updated') }),
    ]),
    v.intersect([
      SubscriptionHistoryDetailSubscriptionBillingCycleUpdatedSchema,
      v.object({ action: v.literal('subscription_billing_cycle_updated') }),
    ]),
    v.intersect([
      SubscriptionHistoryDetailSubscriptionBillingDateUpdatedSchema,
      v.object({ action: v.literal('subscription_billing_date_updated') }),
    ]),
    v.intersect([
      SubscriptionHistoryDetailSubscriptionBillingDetailsUpdatedSchema,
      v.object({ action: v.literal('subscription_billing_details_updated') }),
    ]),
    v.intersect([
      SubscriptionHistoryDetailSubscriptionBusinessAddedSchema,
      v.object({ action: v.literal('subscription_business_added') }),
    ]),
    v.intersect([
      SubscriptionHistoryDetailSubscriptionBusinessRemovedSchema,
      v.object({ action: v.literal('subscription_business_removed') }),
    ]),
    v.intersect([
      SubscriptionHistoryDetailSubscriptionBusinessUpdatedSchema,
      v.object({ action: v.literal('subscription_business_updated') }),
    ]),
    v.intersect([
      SubscriptionHistoryDetailSubscriptionCanceledSchema,
      v.object({ action: v.literal('subscription_canceled') }),
    ]),
    v.intersect([
      SubscriptionHistoryDetailSubscriptionCollectionModeUpdatedSchema,
      v.object({ action: v.literal('subscription_collection_mode_updated') }),
    ]),
    v.intersect([
      SubscriptionHistoryDetailSubscriptionConsentRequirementGrantedSchema,
      v.object({ action: v.literal('subscription_consent_requirement_granted') }),
    ]),
    v.intersect([
      SubscriptionHistoryDetailSubscriptionCreatedSchema,
      v.object({ action: v.literal('subscription_created') }),
    ]),
    v.intersect([
      SubscriptionHistoryDetailSubscriptionCurrencyUpdatedSchema,
      v.object({ action: v.literal('subscription_currency_updated') }),
    ]),
    v.intersect([
      SubscriptionHistoryDetailSubscriptionCustomDataUpdatedSchema,
      v.object({ action: v.literal('subscription_custom_data_updated') }),
    ]),
    v.intersect([
      SubscriptionHistoryDetailSubscriptionCustomerUpdatedSchema,
      v.object({ action: v.literal('subscription_customer_updated') }),
    ]),
    v.intersect([
      SubscriptionHistoryDetailSubscriptionDiscountAddedSchema,
      v.object({ action: v.literal('subscription_discount_added') }),
    ]),
    v.intersect([
      SubscriptionHistoryDetailSubscriptionDiscountExpiredSchema,
      v.object({ action: v.literal('subscription_discount_expired') }),
    ]),
    v.intersect([
      SubscriptionHistoryDetailSubscriptionDiscountRemovedSchema,
      v.object({ action: v.literal('subscription_discount_removed') }),
    ]),
    v.intersect([
      SubscriptionHistoryDetailSubscriptionItemAddedSchema,
      v.object({ action: v.literal('subscription_item_added') }),
    ]),
    v.intersect([
      SubscriptionHistoryDetailSubscriptionItemQuantityUpdatedSchema,
      v.object({ action: v.literal('subscription_item_quantity_updated') }),
    ]),
    v.intersect([
      SubscriptionHistoryDetailSubscriptionItemRemovedSchema,
      v.object({ action: v.literal('subscription_item_removed') }),
    ]),
    v.intersect([
      SubscriptionHistoryDetailSubscriptionOneOffChargeAppliedSchema,
      v.object({ action: v.literal('subscription_one_off_charge_applied') }),
    ]),
    v.intersect([
      SubscriptionHistoryDetailSubscriptionPastDueSchema,
      v.object({ action: v.literal('subscription_past_due') }),
    ]),
    v.intersect([
      SubscriptionHistoryDetailSubscriptionPausedSchema,
      v.object({ action: v.literal('subscription_paused') }),
    ]),
    v.intersect([
      SubscriptionHistoryDetailSubscriptionPaymentAttemptedSchema,
      v.object({ action: v.literal('subscription_payment_attempted') }),
    ]),
    v.intersect([
      SubscriptionHistoryDetailSubscriptionPaymentMethodAddedSchema,
      v.object({ action: v.literal('subscription_payment_method_added') }),
    ]),
    v.intersect([
      SubscriptionHistoryDetailSubscriptionPaymentMethodRemovedSchema,
      v.object({ action: v.literal('subscription_payment_method_removed') }),
    ]),
    v.intersect([
      SubscriptionHistoryDetailSubscriptionPaymentMethodUpdatedSchema,
      v.object({ action: v.literal('subscription_payment_method_updated') }),
    ]),
    v.intersect([
      SubscriptionHistoryDetailSubscriptionRenewedSchema,
      v.object({ action: v.literal('subscription_renewed') }),
    ]),
    v.intersect([
      SubscriptionHistoryDetailSubscriptionResumedSchema,
      v.object({ action: v.literal('subscription_resumed') }),
    ]),
    v.intersect([
      SubscriptionHistoryDetailSubscriptionScheduledChangeAddedSchema,
      v.object({ action: v.literal('subscription_scheduled_change_added') }),
    ]),
    v.intersect([
      SubscriptionHistoryDetailSubscriptionScheduledChangeRemovedSchema,
      v.object({ action: v.literal('subscription_scheduled_change_removed') }),
    ]),
    v.intersect([
      SubscriptionHistoryDetailSubscriptionScheduledChangeUpdatedSchema,
      v.object({ action: v.literal('subscription_scheduled_change_updated') }),
    ]),
  ]),
  v.metadata({ ref: 'SubscriptionHistoryDetail' }),
)

export type SubscriptionHistoryDetail = v.InferOutput<typeof SubscriptionHistoryDetailSchema>

export const SubscriptionHistorySchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(
        SubscriptionHistoryIdSchema,
        v.description(
          'Unique Paddle ID for this subscription history entry, prefixed with `subhis_`.',
        ),
        v.metadata({ readOnly: true }),
      ),
      group_id: v.pipe(
        SubscriptionHistoryGroupIdSchema,
        v.description(
          'Unique Paddle ID for this subscription history group, prefixed with `subhisgrp_`. History entries that occurred as part of the same request share the same group ID.',
        ),
        v.metadata({ readOnly: true }),
      ),
      subscription_id: v.pipe(
        SubscriptionIdSchema,
        v.description(
          'Paddle ID of the subscription that this history entry relates to, prefixed with `sub_`.',
        ),
        v.metadata({ readOnly: true }),
      ),
      occurred_at: v.pipe(
        TimestampSchema,
        v.description('RFC 3339 datetime string of when the entry happened.'),
        v.metadata({ readOnly: true }),
      ),
      source: v.pipe(
        ActionSourceSchema,
        v.description('Where the entry originated from.'),
        v.metadata({ readOnly: true }),
      ),
      actor: v.pipe(
        ActorSchema,
        v.description('Details about the actor that performed the action that created this entry.'),
        v.metadata({ readOnly: true }),
      ),
      reason: v.pipe(
        SubscriptionHistoryReasonSchema,
        v.description(
          'Why the entry was created. Only applicable to certain actions; `null` otherwise.',
        ),
        v.metadata({ readOnly: true }),
      ),
      detail: v.pipe(
        SubscriptionHistoryDetailSchema,
        v.description(
          'Details specific to the action. The fields returned depend on the value of `action`.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
    v.description('Represents a subscription history entry.'),
  ),
  v.metadata({ ref: 'SubscriptionHistory' }),
)

export type SubscriptionHistory = v.InferOutput<typeof SubscriptionHistorySchema>

export const SubscriptionIncludesSchema = v.pipe(
  v.pipe(
    v.object({
      id: SubscriptionIdSchema,
      status: StatusSubscriptionSchema,
      customer_id: v.pipe(
        CustomerIdSchema,
        v.description(
          'Paddle ID of the customer that this subscription is for, prefixed with `ctm_`.',
        ),
      ),
      address_id: v.pipe(
        AddressIdSchema,
        v.description(
          'Paddle ID of the address that this subscription is for, prefixed with `add_`.',
        ),
      ),
      business_id: v.pipe(
        v.union([BusinessIdSchema, v.null()]),
        v.description(
          'Paddle ID of the business that this subscription is for, prefixed with `biz_`.',
        ),
      ),
      currency_code: v.pipe(
        CurrencyCodeSchema,
        v.description(
          'Supported three-letter ISO 4217 currency code. Transactions for this subscription are created in this currency. Must be `USD`, `EUR`, or `GBP` if `collection_mode` is `manual`.',
        ),
      ),
      created_at: v.pipe(CreatedAtSchema, v.metadata({ readOnly: true })),
      updated_at: v.pipe(UpdatedAtSchema, v.metadata({ readOnly: true })),
      started_at: v.pipe(
        v.union([TimestampSchema, v.null()]),
        v.description(
          'RFC 3339 datetime string of when this subscription started. This may be different from `first_billed_at` if the subscription started in trial.',
        ),
        v.metadata({ readOnly: true }),
      ),
      first_billed_at: v.pipe(
        v.union([TimestampSchema, v.null()]),
        v.description(
          'RFC 3339 datetime string of when this subscription was first billed. This may be different from `started_at` if the subscription started in trial.',
        ),
        v.metadata({ readOnly: true }),
      ),
      next_billed_at: v.pipe(
        v.union([TimestampSchema, v.null()]),
        v.description(
          'RFC 3339 datetime string of when this subscription is next scheduled to be billed.',
        ),
      ),
      paused_at: v.pipe(
        v.union([TimestampSchema, v.null()]),
        v.description(
          'RFC 3339 datetime string of when this subscription was paused. Set automatically by Paddle when the pause subscription operation is used. `null` if not paused.',
        ),
        v.metadata({ readOnly: true }),
      ),
      canceled_at: v.pipe(
        v.union([TimestampSchema, v.null()]),
        v.description(
          'RFC 3339 datetime string of when this subscription was canceled. Set automatically by Paddle when the cancel subscription operation is used. `null` if not canceled.',
        ),
        v.metadata({ readOnly: true }),
      ),
      discount: v.pipe(
        v.union([SubscriptionDiscountSchema, v.null()]),
        v.description('Details of the discount applied to this subscription.'),
      ),
      collection_mode: v.pipe(
        v.optional(CollectionModeSchema, 'automatic'),
        v.description(
          'How payment is collected for transactions created for this subscription. `automatic` for checkout, `manual` for invoices.',
        ),
      ),
      billing_details: v.pipe(
        v.union([BillingDetailsSchema, v.null()]),
        v.description('Details for invoicing. Required if `collection_mode` is `manual`.'),
      ),
      current_billing_period: v.pipe(
        v.union([TimePeriodSchema, v.null()]),
        v.description(
          'Current billing period for this subscription. Set automatically by Paddle based on the billing cycle. `null` for `paused` and `canceled` subscriptions.',
        ),
        v.metadata({ readOnly: true }),
      ),
      billing_cycle: v.pipe(
        DurationSchema,
        v.description(
          'How often this subscription renews. Set automatically by Paddle based on the prices on this subscription.',
        ),
        v.metadata({ readOnly: true }),
      ),
      scheduled_change: v.pipe(
        v.union([SubscriptionScheduledChangeSchema, v.null()]),
        v.description(
          "Change that's scheduled to be applied to a subscription. Use the pause subscription, cancel subscription, and resume subscription operations to create scheduled changes. `null` if no scheduled changes.",
        ),
      ),
      management_urls: v.pipe(SubscriptionManagementUrlsSchema, v.metadata({ readOnly: true })),
      items: v.pipe(
        v.pipe(v.array(ItemSubscriptionSchema), v.minLength(1), v.maxLength(100)),
        v.description('List of items on this subscription. Only recurring items are returned.'),
        v.metadata({ readOnly: true }),
      ),
      custom_data: v.pipe(
        v.union([CustomDataSchema, v.null()]),
        v.description('Your own structured key-value data.'),
      ),
      import_meta: v.pipe(
        v.union([ImportMetaSubscriptionSchema, v.null()]),
        v.description('Import information for this entity. `null` if this entity is not imported.'),
      ),
      consent_requirements: v.pipe(
        v.array(SubscriptionConsentRequirementSchema),
        v.description(
          "List of active consent requirements for the subscription's current billing period.",
        ),
      ),
      next_transaction: v.optional(
        v.pipe(
          v.union([SubscriptionNextTransactionSchema, v.null()]),
          v.description(
            "Preview of the next transaction for this subscription. May include prorated charges that aren't yet billed and one-time charges. Returned when the `include` parameter is used with the `next_transaction` value. `null` if the subscription is scheduled to cancel or pause.",
          ),
        ),
      ),
      recurring_transaction_details: v.optional(
        v.pipe(
          TransactionPreviewDetailsSchema,
          v.description(
            'Preview of the recurring transaction for this subscription. This is what the customer can expect to be billed when there are no prorated or one-time charges. Returned when the `include` parameter is used with the `recurring_transaction_details` value.',
          ),
        ),
      ),
    }),
    v.description('Represents a subscription entity with included entities.'),
  ),
  v.metadata({ ref: 'SubscriptionIncludes' }),
)

export type SubscriptionIncludes = v.InferOutput<typeof SubscriptionIncludesSchema>

export const SubscriptionSchema = v.pipe(
  v.pipe(
    v.object({
      id: SubscriptionIdSchema,
      status: StatusSubscriptionSchema,
      customer_id: v.pipe(
        CustomerIdSchema,
        v.description(
          'Paddle ID of the customer that this subscription is for, prefixed with `ctm_`.',
        ),
      ),
      address_id: v.pipe(
        AddressIdSchema,
        v.description(
          'Paddle ID of the address that this subscription is for, prefixed with `add_`.',
        ),
      ),
      business_id: v.pipe(
        v.union([BusinessIdSchema, v.null()]),
        v.description(
          'Paddle ID of the business that this subscription is for, prefixed with `biz_`.',
        ),
      ),
      currency_code: v.pipe(
        CurrencyCodeSchema,
        v.description(
          'Supported three-letter ISO 4217 currency code. Transactions for this subscription are created in this currency. Must be `USD`, `EUR`, or `GBP` if `collection_mode` is `manual`.',
        ),
      ),
      created_at: v.pipe(CreatedAtSchema, v.metadata({ readOnly: true })),
      updated_at: v.pipe(UpdatedAtSchema, v.metadata({ readOnly: true })),
      started_at: v.pipe(
        v.union([TimestampSchema, v.null()]),
        v.description(
          'RFC 3339 datetime string of when this subscription started. This may be different from `first_billed_at` if the subscription started in trial.',
        ),
        v.metadata({ readOnly: true }),
      ),
      first_billed_at: v.pipe(
        v.union([TimestampSchema, v.null()]),
        v.description(
          'RFC 3339 datetime string of when this subscription was first billed. This may be different from `started_at` if the subscription started in trial.',
        ),
        v.metadata({ readOnly: true }),
      ),
      next_billed_at: v.pipe(
        v.union([TimestampSchema, v.null()]),
        v.description(
          'RFC 3339 datetime string of when this subscription is next scheduled to be billed.',
        ),
      ),
      paused_at: v.pipe(
        v.union([TimestampSchema, v.null()]),
        v.description(
          'RFC 3339 datetime string of when this subscription was paused. Set automatically by Paddle when the pause subscription operation is used. `null` if not paused.',
        ),
        v.metadata({ readOnly: true }),
      ),
      canceled_at: v.pipe(
        v.union([TimestampSchema, v.null()]),
        v.description(
          'RFC 3339 datetime string of when this subscription was canceled. Set automatically by Paddle when the cancel subscription operation is used. `null` if not canceled.',
        ),
        v.metadata({ readOnly: true }),
      ),
      discount: v.pipe(
        v.union([SubscriptionDiscountSchema, v.null()]),
        v.description('Details of the discount applied to this subscription.'),
      ),
      collection_mode: v.pipe(
        v.optional(CollectionModeSchema, 'automatic'),
        v.description(
          'How payment is collected for transactions created for this subscription. `automatic` for checkout, `manual` for invoices.',
        ),
      ),
      billing_details: v.pipe(
        v.union([BillingDetailsSchema, v.null()]),
        v.description('Details for invoicing. Required if `collection_mode` is `manual`.'),
      ),
      current_billing_period: v.pipe(
        v.union([TimePeriodSchema, v.null()]),
        v.description(
          'Current billing period for this subscription. Set automatically by Paddle based on the billing cycle. `null` for `paused` and `canceled` subscriptions.',
        ),
        v.metadata({ readOnly: true }),
      ),
      billing_cycle: v.pipe(
        DurationSchema,
        v.description(
          'How often this subscription renews. Set automatically by Paddle based on the prices on this subscription.',
        ),
        v.metadata({ readOnly: true }),
      ),
      scheduled_change: v.pipe(
        v.union([SubscriptionScheduledChangeSchema, v.null()]),
        v.description(
          "Change that's scheduled to be applied to a subscription. Use the pause subscription, cancel subscription, and resume subscription operations to create scheduled changes. `null` if no scheduled changes.",
        ),
      ),
      management_urls: v.pipe(SubscriptionManagementUrlsSchema, v.metadata({ readOnly: true })),
      items: v.pipe(
        v.pipe(v.array(ItemSubscriptionSchema), v.minLength(1), v.maxLength(100)),
        v.description('List of items on this subscription. Only recurring items are returned.'),
        v.metadata({ readOnly: true }),
      ),
      custom_data: v.pipe(
        v.union([CustomDataSchema, v.null()]),
        v.description('Your own structured key-value data.'),
      ),
      import_meta: v.pipe(
        v.union([ImportMetaSubscriptionSchema, v.null()]),
        v.description('Import information for this entity. `null` if this entity is not imported.'),
      ),
      consent_requirements: v.pipe(
        v.array(SubscriptionConsentRequirementSchema),
        v.description(
          "List of active consent requirements for the subscription's current billing period.",
        ),
      ),
    }),
    v.description('Represents a subscription entity.'),
  ),
  v.metadata({ ref: 'Subscription' }),
)

export type Subscription = v.InferOutput<typeof SubscriptionSchema>

export const BillingDetailsCreateSchema = v.pipe(
  v.pipe(
    v.object({
      enable_checkout: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'Whether the related transaction may be paid using Paddle Checkout. If omitted when creating a transaction, defaults to `false`.',
        ),
      ),
      purchase_order_number: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(100)),
          v.description('Customer purchase order number. Appears on invoice documents.'),
        ),
      ),
      additional_information: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description(
            'Notes or other information to include on this invoice. Appears on invoice documents.',
          ),
        ),
      ),
      payment_terms: v.pipe(
        DurationSchema,
        v.description(
          'How long a customer has to pay this invoice once issued. The invoice is due at the end of its payment terms, and is marked as `past_due` 24 hours after its due date if unpaid.',
        ),
      ),
    }),
    v.description('Details for invoicing. Required if `collection_mode` is `manual`.'),
  ),
  v.metadata({ ref: 'BillingDetailsCreate' }),
)

export type BillingDetailsCreate = v.InferOutput<typeof BillingDetailsCreateSchema>

export const CollectionModeQuerySchema = v.pipe(
  v.picklist(['automatic', 'manual']),
  v.metadata({ ref: 'CollectionModeQuery' }),
)

export type CollectionModeQuery = v.InferOutput<typeof CollectionModeQuerySchema>

export const ScheduledChangeActionQuerySchema = v.pipe(
  v.picklist(['cancel', 'pause', 'resume', 'none']),
  v.metadata({ ref: 'ScheduledChangeActionQuery' }),
)

export type ScheduledChangeActionQuery = v.InferOutput<typeof ScheduledChangeActionQuerySchema>

export const SubscriptionStatusQuerySchema = v.pipe(
  v.picklist(['active', 'canceled', 'past_due', 'paused', 'trialing']),
  v.metadata({ ref: 'SubscriptionStatusQuery' }),
)

export type SubscriptionStatusQuery = v.InferOutput<typeof SubscriptionStatusQuerySchema>

export const SubscriptionIncludeEnumSchema = v.pipe(
  v.picklist(['next_transaction', 'recurring_transaction_details']),
  v.metadata({ ref: 'SubscriptionIncludeEnum' }),
)

export type SubscriptionIncludeEnum = v.InferOutput<typeof SubscriptionIncludeEnumSchema>

export const EffectiveFromSchema = v.pipe(
  v.pipe(
    v.picklist(['next_billing_period', 'immediately']),
    v.description(
      'When this subscription change should take effect from. Defaults to `next_billing_period`, which creates a\n`scheduled_change` to apply the subscription change at the end of the billing period.',
    ),
  ),
  v.metadata({ ref: 'EffectiveFrom' }),
)

export type EffectiveFrom = v.InferOutput<typeof EffectiveFromSchema>

export const SubscriptionUpdateDiscountSchema = v.pipe(
  v.pipe(
    v.object({
      id: DiscountIdSchema,
      effective_from: v.pipe(
        EffectiveFromSchema,
        v.description('When this discount should take effect from.'),
      ),
    }),
    v.description(
      'Details of the discount applied to this subscription. Include to add a discount to a subscription. `null` to remove a discount.',
    ),
  ),
  v.metadata({ ref: 'SubscriptionUpdateDiscount' }),
)

export type SubscriptionUpdateDiscount = v.InferOutput<typeof SubscriptionUpdateDiscountSchema>

export const BillingDetailsUpdateSchema = v.pipe(
  v.pipe(
    v.object({
      enable_checkout: v.pipe(
        v.optional(v.boolean(), false),
        v.description('Whether the related transaction may be paid using Paddle Checkout.'),
      ),
      purchase_order_number: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(100)),
          v.description('Customer purchase order number. Appears on invoice documents.'),
        ),
      ),
      additional_information: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description(
            'Notes or other information to include on this invoice. Appears on invoice documents.',
          ),
        ),
      ),
      payment_terms: v.optional(
        v.pipe(
          DurationSchema,
          v.description(
            'How long a customer has to pay this invoice once issued. The invoice is due at the end of its payment terms, and is marked as `past_due` 24 hours after its due date if unpaid.',
          ),
        ),
      ),
    }),
    v.description('Details for invoicing. Required if `collection_mode` is `manual`.'),
  ),
  v.metadata({ ref: 'BillingDetailsUpdate' }),
)

export type BillingDetailsUpdate = v.InferOutput<typeof BillingDetailsUpdateSchema>

export const SubscriptionUpdateItemSchema = v.pipe(
  v.strictObject({
    price_id: v.pipe(
      PriceIdSchema,
      v.description('Paddle ID for the price to add to this subscription, prefixed with `pri_`.'),
    ),
    quantity: v.optional(
      v.pipe(
        v.pipe(v.number(), v.minValue(1)),
        v.description(
          'Quantity of this item to add to the subscription. If updating an existing item and not changing the quantity, you may omit `quantity`.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'SubscriptionUpdateItem' }),
)

export type SubscriptionUpdateItem = v.InferOutput<typeof SubscriptionUpdateItemSchema>

export const SubscriptionItemCreateWithPriceSchema = v.pipe(
  v.object({
    quantity: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1)),
      v.description('Quantity to bill for.'),
      v.metadata({ examples: [5] }),
    ),
    price: v.pipe(
      TransactionPriceCreateWithProductIdSchema,
      v.description(
        'Price object for a non-catalog item to bill for. Include a `product_id` to relate this non-catalog price to an existing catalog price.',
      ),
    ),
  }),
  v.metadata({ ref: 'SubscriptionItemCreateWithPrice' }),
)

export type SubscriptionItemCreateWithPrice = v.InferOutput<
  typeof SubscriptionItemCreateWithPriceSchema
>

export const TransactionSubscriptionProductCreateSchema = v.pipe(
  v.strictObject({
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
      v.description('Name of this product.'),
    ),
    description: v.optional(
      v.pipe(v.union([v.string(), v.null()]), v.description('Short description for this product.')),
    ),
    tax_category: TaxCategorySchema,
    image_url: v.optional(
      v.pipe(
        v.union([ImageUrlSchema, v.null(), EmptyStringSchema]),
        v.description(
          'Image for this product. Included in the checkout and on some customer documents.',
        ),
      ),
    ),
    custom_data: v.optional(
      v.pipe(
        v.union([CustomDataSchema, v.null()]),
        v.description('Your own structured key-value data.'),
      ),
    ),
  }),
  v.metadata({ ref: 'TransactionSubscriptionProductCreate' }),
)

export type TransactionSubscriptionProductCreate = v.InferOutput<
  typeof TransactionSubscriptionProductCreateSchema
>

export const TransactionPriceCreateWithProductSchema = v.pipe(
  v.object({
    description: v.pipe(
      v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(500)),
      v.description(
        'Internal description for this price, not shown to customers. Typically notes for your team.',
      ),
    ),
    name: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'Name of this price, shown to customers at checkout and on invoices. Typically describes how often the related product bills.',
        ),
      ),
    ),
    billing_cycle: v.optional(
      v.pipe(
        v.union([DurationSchema, v.null()]),
        v.description(
          'How often this price should be charged. `null` if price is non-recurring (one-time).',
        ),
      ),
    ),
    trial_period: v.optional(
      v.pipe(
        v.union([PriceTrialDurationCreateSchema, v.null()]),
        v.description(
          'Trial period for the product related to this price. The billing cycle begins once the trial period is over. `null` for no trial period. Requires `billing_cycle`.',
        ),
      ),
    ),
    tax_mode: v.optional(TaxModeSchema, 'account_setting'),
    unit_price: v.pipe(
      MoneySchema,
      v.description(
        'Base price. This price applies to all customers, except for customers located in countries where you have `unit_price_overrides`.',
      ),
    ),
    unit_price_overrides: v.optional(
      v.pipe(
        v.pipe(v.array(UnitPriceOverrideSchema), v.maxLength(250)),
        v.description(
          'List of unit price overrides. Use to override the base price with a custom price and currency for a country or group of countries.',
        ),
      ),
    ),
    quantity: v.optional(
      v.pipe(
        PriceQuantitySchema,
        v.description(
          'Limits on how many times the related product can be purchased at this price. Useful for discount campaigns. If omitted, defaults to 1-100.',
        ),
      ),
    ),
    custom_data: v.optional(
      v.pipe(
        v.union([CustomDataSchema, v.null()]),
        v.description('Your own structured key-value data.'),
      ),
    ),
    product: v.pipe(
      TransactionSubscriptionProductCreateSchema,
      v.description('Product object for a non-catalog item to charge for.'),
    ),
  }),
  v.metadata({ ref: 'TransactionPriceCreateWithProduct' }),
)

export type TransactionPriceCreateWithProduct = v.InferOutput<
  typeof TransactionPriceCreateWithProductSchema
>

export const SubscriptionItemCreateWithPriceAndProductSchema = v.pipe(
  v.object({
    quantity: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1)),
      v.description('Quantity to bill for.'),
      v.metadata({ examples: [5] }),
    ),
    price: v.pipe(
      TransactionPriceCreateWithProductSchema,
      v.description(
        'Price object for a non-catalog item to charge for. Include a `product` object to create a non-catalog product for this non-catalog price.',
      ),
    ),
  }),
  v.metadata({ ref: 'SubscriptionItemCreateWithPriceAndProduct' }),
)

export type SubscriptionItemCreateWithPriceAndProduct = v.InferOutput<
  typeof SubscriptionItemCreateWithPriceAndProductSchema
>

export const SubscriptionUpdateItemsSchema = v.pipe(
  v.union([
    SubscriptionUpdateItemSchema,
    SubscriptionItemCreateWithPriceSchema,
    SubscriptionItemCreateWithPriceAndProductSchema,
  ]),
  v.metadata({ ref: 'SubscriptionUpdateItems' }),
)

export type SubscriptionUpdateItems = v.InferOutput<typeof SubscriptionUpdateItemsSchema>

export const SubscriptionUpdateSchema = v.pipe(
  v.pipe(
    v.object({
      customer_id: v.optional(
        v.pipe(
          CustomerIdSchema,
          v.description(
            'Paddle ID of the customer that this subscription is for, prefixed with `ctm_`. Include to change the customer for a subscription.',
          ),
        ),
      ),
      address_id: v.optional(
        v.pipe(
          AddressIdSchema,
          v.description(
            'Paddle ID of the address that this subscription is for, prefixed with `add_`. Include to change the address for a subscription.',
          ),
        ),
      ),
      business_id: v.optional(
        v.pipe(
          v.union([BusinessIdSchema, v.null()]),
          v.description(
            'Paddle ID of the business that this subscription is for, prefixed with `biz_`. Include to change the business for a subscription.',
          ),
        ),
      ),
      currency_code: v.optional(
        v.pipe(
          CurrencyCodeSchema,
          v.description(
            'Supported three-letter ISO 4217 currency code. Include to change the currency that a subscription bills in. When changing `collection_mode` to `manual`, you may need to change currency code to `USD`, `EUR`, or `GBP`.',
          ),
        ),
      ),
      next_billed_at: v.optional(
        v.pipe(
          TimestampSchema,
          v.description(
            'RFC 3339 datetime string of when this subscription is next scheduled to be billed. Include to change the next billing date.',
          ),
        ),
      ),
      discount: v.optional(
        v.pipe(
          v.union([SubscriptionUpdateDiscountSchema, v.null()]),
          v.description(
            'Details of the discount applied to this subscription. Include to add a discount to a subscription. `null` to remove a discount.',
          ),
        ),
      ),
      collection_mode: v.optional(
        v.pipe(
          CollectionModeSchema,
          v.description(
            'How payment is collected for transactions created for this subscription. `automatic` for checkout, `manual` for invoices.',
          ),
        ),
      ),
      billing_details: v.optional(
        v.pipe(
          v.union([BillingDetailsUpdateSchema, v.null()]),
          v.description(
            'Details for invoicing. Required if `collection_mode` is `manual`. `null` if changing `collection_mode` to `automatic`.',
          ),
        ),
      ),
      scheduled_change: v.optional(
        v.pipe(
          v.null(),
          v.description(
            "Change that's scheduled to be applied to a subscription. When updating, you may only set to `null` to remove a scheduled change. Use the pause subscription, cancel subscription, and resume subscription operations to create scheduled changes.",
          ),
        ),
      ),
      items: v.optional(
        v.pipe(
          v.pipe(v.array(SubscriptionUpdateItemsSchema), v.minLength(1), v.maxLength(100)),
          v.description(
            'List of items on this subscription. Only recurring items may be added. Send the complete list of items that should be on this subscription, including existing items to retain.',
          ),
        ),
      ),
      custom_data: v.optional(
        v.pipe(
          v.union([CustomDataSchema, v.null()]),
          v.description('Your own structured key-value data.'),
        ),
      ),
      proration_billing_mode: v.optional(SubscriptionUpdateProrationBillingModeSchema),
      on_payment_failure: v.optional(SubscriptionOnPaymentFailureSchema, 'prevent_change'),
    }),
    v.description('Represents a subscription entity when updating subscriptions.'),
  ),
  v.metadata({ ref: 'SubscriptionUpdate' }),
)

export type SubscriptionUpdate = v.InferOutput<typeof SubscriptionUpdateSchema>

export const UpdateSummaryResultActionSchema = v.pipe(
  v.pipe(
    v.picklist(['credit', 'charge']),
    v.description('Whether the subscription change results in a prorated credit or a charge.'),
  ),
  v.metadata({ ref: 'UpdateSummaryResultAction' }),
)

export type UpdateSummaryResultAction = v.InferOutput<typeof UpdateSummaryResultActionSchema>

export const UpdateSummaryResultSchema = v.pipe(
  v.pipe(
    v.object({
      action: v.pipe(
        UpdateSummaryResultActionSchema,
        v.description('Whether the subscription change results in a prorated credit or a charge.'),
      ),
      amount: v.pipe(
        v.string(),
        v.description(
          'Amount representing the result of this update, either a charge or a credit.',
        ),
      ),
      currency_code: v.pipe(
        CurrencyCodeSchema,
        v.description('Three-letter ISO 4217 currency code for the transaction or adjustment.'),
      ),
    }),
    v.description(
      'Details of the result of credits and charges. Where the total of any credit adjustments is greater than the total charge, the result is a prorated credit; otherwise, the result is a prorated charge.',
    ),
  ),
  v.metadata({ ref: 'UpdateSummaryResult' }),
)

export type UpdateSummaryResult = v.InferOutput<typeof UpdateSummaryResultSchema>

export const UpdateSummarySchema = v.pipe(
  v.pipe(
    v.object({
      credit: v.pipe(
        MoneySchema,
        v.description(
          'Details of any credit adjustments created for this update. Paddle creates adjustments against existing transactions when prorating.',
        ),
      ),
      charge: v.pipe(
        MoneySchema,
        v.description(
          'Details of the transaction to be created for this update. Paddle creates a transaction to bill for new charges.',
        ),
      ),
      result: v.pipe(
        UpdateSummaryResultSchema,
        v.description(
          'Details of the result of credits and charges. Where the total of any credit adjustments is greater than the total charge, the result is a prorated credit; otherwise, the result is a prorated charge.',
        ),
      ),
    }),
    v.description(
      'Impact of this subscription change. Includes whether the change results in a charge or credit, and totals for prorated amounts.',
    ),
  ),
  v.metadata({ ref: 'UpdateSummary' }),
)

export type UpdateSummary = v.InferOutput<typeof UpdateSummarySchema>

export const SubscriptionPreviewSchema = v.pipe(
  v.pipe(
    v.object({
      status: StatusSubscriptionSchema,
      customer_id: v.pipe(
        CustomerIdSchema,
        v.description(
          'Paddle ID of the customer that this subscription is for, prefixed with `ctm_`.',
        ),
      ),
      address_id: v.pipe(
        AddressIdSchema,
        v.description(
          'Paddle ID of the address that this subscription is for, prefixed with `add_`.',
        ),
      ),
      business_id: v.pipe(
        v.union([BusinessIdSchema, v.null()]),
        v.description(
          'Paddle ID of the business that this subscription is for, prefixed with `biz_`.',
        ),
      ),
      currency_code: v.pipe(
        CurrencyCodeSchema,
        v.description(
          'Supported three-letter ISO 4217 currency code. Transactions for this subscription are created in this currency. Must be `USD`, `EUR`, or `GBP` if `collection_mode` is `manual`.',
        ),
      ),
      created_at: v.pipe(CreatedAtSchema, v.metadata({ readOnly: true })),
      updated_at: v.pipe(UpdatedAtSchema, v.metadata({ readOnly: true })),
      started_at: v.pipe(
        v.union([TimestampSchema, v.null()]),
        v.description(
          'RFC 3339 datetime string of when this subscription started. This may be different from `first_billed_at` if the subscription started in trial.',
        ),
        v.metadata({ readOnly: true }),
      ),
      first_billed_at: v.pipe(
        v.union([TimestampSchema, v.null()]),
        v.description(
          'RFC 3339 datetime string of when this subscription was first billed. This may be different from `started_at` if the subscription started in trial.',
        ),
        v.metadata({ readOnly: true }),
      ),
      next_billed_at: v.pipe(
        v.union([TimestampSchema, v.null()]),
        v.description(
          'RFC 3339 datetime string of when this subscription is next scheduled to be billed.',
        ),
      ),
      paused_at: v.pipe(
        v.union([TimestampSchema, v.null()]),
        v.description(
          'RFC 3339 datetime string of when this subscription was paused. Set automatically by Paddle when the pause subscription operation is used. `null` if not paused.',
        ),
        v.metadata({ readOnly: true }),
      ),
      canceled_at: v.pipe(
        v.union([TimestampSchema, v.null()]),
        v.description(
          'RFC 3339 datetime string of when this subscription was canceled. Set automatically by Paddle when the cancel subscription operation is used. `null` if not canceled.',
        ),
        v.metadata({ readOnly: true }),
      ),
      discount: v.pipe(
        v.union([SubscriptionDiscountSchema, v.null()]),
        v.description('Details of the discount applied to this subscription.'),
      ),
      collection_mode: v.pipe(
        v.optional(CollectionModeSchema, 'automatic'),
        v.description(
          'How payment is collected for transactions created for this subscription. `automatic` for checkout, `manual` for invoices.',
        ),
      ),
      billing_details: v.pipe(
        v.union([BillingDetailsSchema, v.null()]),
        v.description('Details for invoicing. Required if `collection_mode` is `manual`.'),
      ),
      current_billing_period: v.pipe(
        v.union([TimePeriodSchema, v.null()]),
        v.description(
          'Current billing period for this subscription. Set automatically by Paddle based on the billing cycle. `null` for `paused` and `canceled` subscriptions.',
        ),
        v.metadata({ readOnly: true }),
      ),
      billing_cycle: v.pipe(
        DurationSchema,
        v.description(
          'How often this subscription renews. Set automatically by Paddle based on the prices on this subscription.',
        ),
        v.metadata({ readOnly: true }),
      ),
      scheduled_change: v.pipe(
        v.union([SubscriptionScheduledChangeSchema, v.null()]),
        v.description(
          "Change that's scheduled to be applied to a subscription. Use the pause subscription, cancel subscription, and resume subscription operations to create scheduled changes. `null` if no scheduled changes.",
        ),
      ),
      management_urls: v.pipe(SubscriptionManagementUrlsSchema, v.metadata({ readOnly: true })),
      items: v.pipe(
        v.pipe(v.array(ItemSubscriptionSchema), v.minLength(1), v.maxLength(100)),
        v.description('List of items on this subscription. Only recurring items are returned.'),
        v.metadata({ readOnly: true }),
      ),
      custom_data: v.pipe(
        v.union([CustomDataSchema, v.null()]),
        v.description('Your own structured key-value data.'),
      ),
      immediate_transaction: v.pipe(
        v.union([SubscriptionNextTransactionSchema, v.null()]),
        v.description(
          'Preview of the immediate transaction created as a result of changes to the subscription. Returns a complete object where `proration_billing_mode` is `prorated_immediately` or `full_immediately`; `null` otherwise.',
        ),
        v.metadata({ readOnly: true }),
      ),
      next_transaction: v.pipe(
        v.union([SubscriptionNextTransactionSchema, v.null()]),
        v.description(
          'Preview of the next transaction for this subscription. Includes charges created where `proration_billing_mode` is `prorated_next_billing_period` or `full_next_billing_period`, as well as one-time charges. `null` if the subscription is scheduled to cancel or pause.',
        ),
        v.metadata({ readOnly: true }),
      ),
      recurring_transaction_details: v.pipe(
        TransactionPreviewDetailsSchema,
        v.description(
          'Preview of the recurring transaction for this subscription. This is what the customer can expect to be billed when there are no prorated or one-time charges.',
        ),
        v.metadata({ readOnly: true }),
      ),
      update_summary: v.pipe(
        v.union([UpdateSummarySchema, v.null()]),
        v.metadata({ readOnly: true }),
      ),
      import_meta: v.pipe(
        v.union([ImportMetaSubscriptionSchema, v.null()]),
        v.description('Import information for this entity. `null` if this entity is not imported.'),
      ),
      consent_requirements: v.pipe(
        v.array(SubscriptionConsentRequirementSchema),
        v.description(
          "List of active consent requirements for the subscription's current billing period.",
        ),
      ),
    }),
    v.description('Represents a subscription preview when previewing a subscription.'),
  ),
  v.metadata({ ref: 'SubscriptionPreview' }),
)

export type SubscriptionPreview = v.InferOutput<typeof SubscriptionPreviewSchema>

export const SubscriptionCancelSchema = v.pipe(
  v.object({
    effective_from: v.optional(v.union([EffectiveFromSchema, v.null()]), 'next_billing_period'),
  }),
  v.metadata({ ref: 'SubscriptionCancel' }),
)

export type SubscriptionCancel = v.InferOutput<typeof SubscriptionCancelSchema>

export const SubscriptionPauseSchema = v.pipe(
  v.object({
    effective_from: v.optional(v.union([EffectiveFromSchema, v.null()]), 'next_billing_period'),
    resume_at: v.optional(
      v.pipe(
        v.union([TimestampSchema, v.null()]),
        v.description(
          'RFC 3339 datetime string of when the paused subscription should resume. Omit to pause indefinitely until resumed.',
        ),
      ),
    ),
    on_resume: v.optional(SubscriptionOnResumeSchema, 'start_new_billing_period'),
  }),
  v.metadata({ ref: 'SubscriptionPause' }),
)

export type SubscriptionPause = v.InferOutput<typeof SubscriptionPauseSchema>

export const SubscriptionResumeOnDateSchema = v.pipe(
  v.object({
    effective_from: v.pipe(
      TimestampSchema,
      v.description(
        'When this scheduled change should take effect from. RFC 3339 datetime string of when the subscription should resume.\n\nValid where subscriptions are `active` with a scheduled change to pause, or where they have the status of `paused`.',
      ),
    ),
    on_resume: v.optional(SubscriptionOnResumeSchema, 'start_new_billing_period'),
  }),
  v.metadata({ ref: 'SubscriptionResumeOnDate' }),
)

export type SubscriptionResumeOnDate = v.InferOutput<typeof SubscriptionResumeOnDateSchema>

export const EffectiveFromImmediatelySchema = v.pipe(
  v.literal('immediately'),
  v.metadata({ ref: 'EffectiveFromImmediately' }),
)

export type EffectiveFromImmediately = v.InferOutput<typeof EffectiveFromImmediatelySchema>

export const SubscriptionResumeImmediatelySchema = v.pipe(
  v.object({
    effective_from: v.pipe(
      v.optional(v.union([EffectiveFromImmediatelySchema, v.null()]), 'immediately'),
      v.description(
        'When this subscription change should take effect from. You can pass `immediately` to resume immediately.\n\nValid where subscriptions have the status of `paused`.\n\nDefaults to `immediately` if omitted.',
      ),
    ),
    on_resume: v.optional(SubscriptionOnResumeSchema, 'start_new_billing_period'),
  }),
  v.metadata({ ref: 'SubscriptionResumeImmediately' }),
)

export type SubscriptionResumeImmediately = v.InferOutput<
  typeof SubscriptionResumeImmediatelySchema
>

export const EmptyObjectSchema = v.pipe(
  v.partial(v.strictObject({})),
  v.metadata({ ref: 'EmptyObject' }),
)

export type EmptyObject = v.InferOutput<typeof EmptyObjectSchema>

export const SubscriptionResumeSchema = v.pipe(
  v.union([
    SubscriptionResumeOnDateSchema,
    SubscriptionResumeImmediatelySchema,
    v.null(),
    EmptyObjectSchema,
  ]),
  v.metadata({ ref: 'SubscriptionResume' }),
)

export type SubscriptionResume = v.InferOutput<typeof SubscriptionResumeSchema>

export const TransactionAdjustmentsTotalsIncludeBreakdownSchema = v.pipe(
  v.pipe(
    v.object({
      credit: v.pipe(
        v.string(),
        v.description('Total amount of credit adjustments.'),
        v.metadata({ examples: ['8250'] }),
      ),
      refund: v.pipe(
        v.string(),
        v.description('Total amount of refund adjustments.'),
        v.metadata({ examples: ['8250'] }),
      ),
      chargeback: v.pipe(
        v.string(),
        v.description('Total amount of chargeback adjustments.'),
        v.metadata({ examples: ['0'] }),
      ),
    }),
    v.description('Breakdown of the total adjustments by adjustment action.'),
  ),
  v.metadata({ ref: 'TransactionAdjustmentsTotalsIncludeBreakdown' }),
)

export type TransactionAdjustmentsTotalsIncludeBreakdown = v.InferOutput<
  typeof TransactionAdjustmentsTotalsIncludeBreakdownSchema
>

export const TransactionAdjustmentsTotalsIncludeSchema = v.pipe(
  v.pipe(
    v.object({
      subtotal: v.pipe(
        v.string(),
        v.description('Total before tax.'),
        v.metadata({ examples: ['15000'], readOnly: true }),
      ),
      tax: v.pipe(
        v.string(),
        v.description('Total tax on the subtotal.'),
        v.metadata({ examples: ['1500'], readOnly: true }),
      ),
      total: v.pipe(
        v.string(),
        v.description('Total after tax.'),
        v.metadata({ examples: ['16500'], readOnly: true }),
      ),
      fee: v.pipe(
        v.string(),
        v.description('Total fee taken by Paddle.'),
        v.metadata({ examples: ['300'], readOnly: true }),
      ),
      retained_fee: v.pipe(
        v.string(),
        v.description('Total gateway fee retained by Paddle.'),
        v.metadata({ examples: ['300'], readOnly: true }),
      ),
      earnings: v.pipe(
        v.string(),
        v.description(
          'Total earnings. This is the subtotal minus the fee.\nFor tax adjustments, this value is negative, which means a positive effect in the transaction earnings.\nThis is because the fee is originally calculated from the transaction total, so if a tax adjustment is made,\nthen the fee portion of it is returned.\nAs a result, the earnings from all the adjustments performed could be either negative, positive or zero.',
        ),
        v.metadata({ examples: ['14700'], readOnly: true }),
      ),
      breakdown: v.pipe(
        TransactionAdjustmentsTotalsIncludeBreakdownSchema,
        v.description('Breakdown of the total adjustments by adjustment action.'),
      ),
      currency_code: v.pipe(
        CurrencyCodeSchema,
        v.description(
          'Three-letter ISO 4217 currency code used for adjustments for this transaction.',
        ),
      ),
    }),
    v.description(
      'Breakdown of all the adjustments made against a transaction in the transaction currency.',
    ),
    v.metadata({ readOnly: true }),
  ),
  v.metadata({ ref: 'TransactionAdjustmentsTotalsInclude' }),
)

export type TransactionAdjustmentsTotalsInclude = v.InferOutput<
  typeof TransactionAdjustmentsTotalsIncludeSchema
>

export const SubscriptionTransactionIncludesSchema = v.pipe(
  v.object({
    id: v.pipe(TransactionIdSchema, v.metadata({ readOnly: true })),
    status: TransactionStatusSchema,
    customer_id: v.pipe(
      v.union([CustomerIdSchema, v.null()]),
      v.description(
        'Paddle ID of the customer that this transaction is for, prefixed with `ctm_`.',
      ),
    ),
    address_id: v.pipe(
      v.union([AddressIdSchema, v.null()]),
      v.description('Paddle ID of the address that this transaction is for, prefixed with `add_`.'),
    ),
    business_id: v.pipe(
      v.union([BusinessIdSchema, v.null()]),
      v.description(
        'Paddle ID of the business that this transaction is for, prefixed with `biz_`.',
      ),
    ),
    custom_data: v.pipe(
      v.union([CustomDataSchema, v.null()]),
      v.description('Your own structured key-value data.'),
    ),
    currency_code: v.pipe(
      CurrencyCodeSchema,
      v.description(
        'Supported three-letter ISO 4217 currency code. Must be `USD`, `EUR`, or `GBP` if `collection_mode` is `manual`.',
      ),
    ),
    origin: v.pipe(
      PublicTransactionOriginSchema,
      v.description('Describes how this transaction was created.'),
    ),
    subscription_id: v.pipe(
      v.union([SubscriptionIdSchema, v.null()]),
      v.description(
        'Paddle ID of the subscription that this transaction is for, prefixed with `sub_`.',
      ),
    ),
    invoice_id: v.pipe(
      v.union([v.string(), v.null()]),
      v.description(
        'Paddle ID of the invoice that this transaction is related to, prefixed with `inv_`. Used for compatibility with the Paddle Invoice API, which is now deprecated. This field is scheduled to be removed in the next version of the Paddle API.',
      ),
      v.metadata({
        examples: ['inv_01ghbk4xjn4qdsmstcwzgcgg35'],
        deprecated: true,
        readOnly: true,
      }),
    ),
    invoice_number: v.pipe(
      v.union([DocumentNumberSchema, v.null()]),
      v.description(
        'Invoice number for this transaction. Automatically generated by Paddle when you mark a transaction as `billed` where `collection_mode` is `manual`.',
      ),
    ),
    collection_mode: v.pipe(
      v.optional(CollectionModeSchema, 'automatic'),
      v.description(
        'How payment is collected for this transaction. `automatic` for checkout, `manual` for invoices.',
      ),
    ),
    discount_id: v.pipe(
      v.union([DiscountIdSchema, v.null()]),
      v.description('Paddle ID of the discount applied to this transaction, prefixed with `dsc_`.'),
    ),
    billing_details: v.pipe(
      v.union([BillingDetailsSchema, v.null()]),
      v.description('Details for invoicing. Required if `collection_mode` is `manual`.'),
    ),
    billing_period: v.pipe(
      v.union([TimePeriodSchema, v.null()]),
      v.description(
        'Time period that this transaction is for. Set automatically by Paddle for subscription renewals to describe the period that charges are for.',
      ),
    ),
    items: v.pipe(
      v.pipe(v.array(TransactionItemSchema), v.minLength(1), v.maxLength(100)),
      v.description(
        'List of items on this transaction. For calculated totals, use `details.line_items`.',
      ),
    ),
    details: v.pipe(TransactionDetailsSchema, v.metadata({ readOnly: true })),
    payments: v.pipe(
      v.array(TransactionPaymentAttemptSchema),
      v.description(
        'List of payment attempts for this transaction, including successful payments. Sorted by `created_at` in descending order, so most recent attempts are returned first.',
      ),
      v.metadata({ readOnly: true }),
    ),
    checkout: v.union([TransactionCheckoutSchema, v.null()]),
    created_at: v.pipe(CreatedAtSchema, v.metadata({ readOnly: true })),
    updated_at: v.pipe(UpdatedAtSchema, v.metadata({ readOnly: true })),
    billed_at: v.pipe(
      v.union([TimestampSchema, v.null()]),
      v.description(
        "RFC 3339 datetime string of when this transaction was marked as `billed`. `null` for transactions that aren't `billed` or `completed`. Set automatically by Paddle.",
      ),
      v.metadata({ readOnly: true }),
    ),
    revised_at: v.pipe(
      v.union([TimestampSchema, v.null()]),
      v.description(
        'RFC 3339 datetime string of when a transaction was revised. Revisions describe an update to customer information for a billed or completed transaction. `null` if not revised. Set automatically by Paddle.',
      ),
      v.metadata({ readOnly: true }),
    ),
    customer: v.optional(
      v.pipe(
        CustomerSchema,
        v.description(
          'Related customer for this transaction. Only returned if the API key has a Customers (Read) permission.',
        ),
      ),
    ),
    address: v.optional(
      v.pipe(
        AddressSchema,
        v.description(
          'Related address for this transaction. Only returned if the API key has an Addresses (Read) permission.',
        ),
      ),
    ),
    business: v.optional(
      v.pipe(
        BusinessSchema,
        v.description(
          'Related business for this transaction. Only returned if a business exists for this transaction and the API key has a Businesses (Read) permission.',
        ),
      ),
    ),
    discount: v.optional(
      v.pipe(
        DiscountSchema,
        v.description(
          'Related discount for this transaction. Only returned if a discount exists for this transaction and the API key has a Discounts (Read) permission.',
        ),
      ),
    ),
    adjustments: v.pipe(
      v.array(AdjustmentSchema),
      v.description(
        'Related adjustments for this transaction. Only returned if adjustments exist for this transaction and the API key has an Adjustments (Read) permission.',
      ),
    ),
    adjustments_totals: v.optional(
      v.pipe(
        TransactionAdjustmentsTotalsIncludeSchema,
        v.description(
          'Object containing totals for all adjustments on this transaction. Only returned if the API key has an Adjustments (Read) permission.',
        ),
      ),
    ),
    available_payment_methods: v.pipe(
      v.array(PaymentMethodTypeSchema),
      v.description('List of payment methods available for this transaction.'),
    ),
  }),
  v.metadata({ ref: 'SubscriptionTransactionIncludes' }),
)

export type SubscriptionTransactionIncludes = v.InferOutput<
  typeof SubscriptionTransactionIncludesSchema
>

export const SubscriptionItemCreateWithPriceIdModelSchema = v.pipe(
  v.pipe(
    v.object({
      quantity: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1)),
        v.description('Quantity to bill for.'),
        v.metadata({ examples: [5] }),
      ),
      price_id: v.pipe(
        PriceIdSchema,
        v.description('Paddle ID of an an existing catalog price to bill for.'),
      ),
    }),
    v.description(
      "Add a catalog item to a subscription. In this case, the product and price that you're billing for exist in your product catalog in Paddle.",
    ),
  ),
  v.metadata({ ref: 'SubscriptionItemCreateWithPriceIdModel' }),
)

export type SubscriptionItemCreateWithPriceIdModel = v.InferOutput<
  typeof SubscriptionItemCreateWithPriceIdModelSchema
>

export const SubscriptionChargeCreateWithPriceInternalPriceModelSchema = v.pipe(
  v.object({
    product_id: v.pipe(
      ProductIdSchema,
      v.description('Paddle ID for the product that this price is for, prefixed with `pro_`.'),
    ),
    description: v.pipe(
      v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(200)),
      v.description(
        'Internal description for this price, not shown to customers. Typically notes for your team.',
      ),
    ),
    name: v.optional(
      v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'Name of this price, shown to customers at checkout and on invoices. Typically describes how often the related product bills.',
        ),
      ),
    ),
    tax_mode: v.optional(TaxModeSchema, 'account_setting'),
    unit_price: v.pipe(
      MoneySchema,
      v.description(
        'Base price. This price applies to all customers, except for customers located in countries where you have `unit_price_overrides`.',
      ),
    ),
    unit_price_overrides: v.optional(
      v.pipe(
        v.array(UnitPriceOverrideSchema),
        v.description(
          'List of unit price overrides. Use to override the base price with a custom price and currency for a country or group of countries.',
        ),
      ),
    ),
    quantity: v.optional(
      v.pipe(
        PriceQuantitySchema,
        v.description(
          'Limits on how many times the related product can be purchased at this price. Useful for discount campaigns. If omitted, defaults to 1-100.',
        ),
      ),
    ),
    custom_data: v.optional(
      v.pipe(
        v.union([CustomDataSchema, v.null()]),
        v.description('Your own structured key-value data.'),
      ),
    ),
  }),
  v.metadata({ ref: 'SubscriptionChargeCreateWithPriceInternalPriceModel' }),
)

export type SubscriptionChargeCreateWithPriceInternalPriceModel = v.InferOutput<
  typeof SubscriptionChargeCreateWithPriceInternalPriceModelSchema
>

export const SubscriptionChargeCreateWithPriceModelSchema = v.pipe(
  v.pipe(
    v.object({
      quantity: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1)),
        v.description('Quantity to bill for.'),
        v.metadata({ examples: [5] }),
      ),
      price: v.pipe(
        SubscriptionChargeCreateWithPriceInternalPriceModelSchema,
        v.description(
          'Price object for a non-catalog item to bill for. Include a `product_id` to relate this non-catalog price to an existing catalog price.',
        ),
      ),
    }),
    v.description(
      "Add a non-catalog price for an existing product in your catalog to a subscription. In this case, the product you're billing for is a catalog product, but you charge a specific price for it.",
    ),
  ),
  v.metadata({ ref: 'SubscriptionChargeCreateWithPriceModel' }),
)

export type SubscriptionChargeCreateWithPriceModel = v.InferOutput<
  typeof SubscriptionChargeCreateWithPriceModelSchema
>

export const SubscriptionChargeCreateWithPriceAndProductPriceSchema = v.pipe(
  v.pipe(
    v.object({
      description: v.pipe(
        v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(200)),
        v.description(
          'Internal description for this price, not shown to customers. Typically notes for your team.',
        ),
      ),
      name: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description(
            'Name of this price, shown to customers at checkout and on invoices. Typically describes how often the related product bills.',
          ),
        ),
      ),
      tax_mode: v.optional(TaxModeSchema, 'account_setting'),
      unit_price: v.pipe(
        MoneySchema,
        v.description(
          'Base price. This price applies to all customers, except for customers located in countries where you have `unit_price_overrides`.',
        ),
      ),
      unit_price_overrides: v.optional(
        v.pipe(
          v.array(UnitPriceOverrideSchema),
          v.description(
            'List of unit price overrides. Use to override the base price with a custom price and currency for a country or group of countries.',
          ),
        ),
      ),
      quantity: v.optional(
        v.pipe(
          PriceQuantitySchema,
          v.description(
            'Limits on how many times the related product can be purchased at this price. Useful for discount campaigns. If omitted, defaults to 1-100.',
          ),
        ),
      ),
      custom_data: v.optional(
        v.pipe(
          v.union([CustomDataSchema, v.null()]),
          v.description('Your own structured key-value data.'),
        ),
      ),
      product: v.pipe(
        TransactionSubscriptionProductCreateSchema,
        v.description('Product object for a non-catalog item to charge for.'),
      ),
    }),
    v.description(
      'Price object for a non-catalog item to charge for. Include a `product` object to create a non-catalog product for this non-catalog price.',
    ),
  ),
  v.metadata({ ref: 'SubscriptionChargeCreateWithPriceAndProductPrice' }),
)

export type SubscriptionChargeCreateWithPriceAndProductPrice = v.InferOutput<
  typeof SubscriptionChargeCreateWithPriceAndProductPriceSchema
>

export const SubscriptionChargeCreateWithPriceAndProductModelSchema = v.pipe(
  v.pipe(
    v.object({
      quantity: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1)),
        v.description('Quantity to bill for.'),
        v.metadata({ examples: [5] }),
      ),
      price: v.pipe(
        SubscriptionChargeCreateWithPriceAndProductPriceSchema,
        v.description(
          'Price object for a non-catalog item to charge for. Include a `product` object to create a non-catalog product for this non-catalog price.',
        ),
      ),
    }),
    v.description(
      "Add a non-catalog price for a non-catalog product in your catalog to a subscription. In this case, the product and price that you're billing for are specific to this transaction.",
    ),
  ),
  v.metadata({ ref: 'SubscriptionChargeCreateWithPriceAndProductModel' }),
)

export type SubscriptionChargeCreateWithPriceAndProductModel = v.InferOutput<
  typeof SubscriptionChargeCreateWithPriceAndProductModelSchema
>

export const SubscriptionChargeItemsSchema = v.pipe(
  v.union([
    SubscriptionItemCreateWithPriceIdModelSchema,
    SubscriptionChargeCreateWithPriceModelSchema,
    SubscriptionChargeCreateWithPriceAndProductModelSchema,
  ]),
  v.metadata({ ref: 'SubscriptionChargeItems' }),
)

export type SubscriptionChargeItems = v.InferOutput<typeof SubscriptionChargeItemsSchema>

export const SubscriptionChargeSchema = v.pipe(
  v.pipe(
    v.strictObject({
      effective_from: v.pipe(
        EffectiveFromSchema,
        v.description('When one-time charges should be billed.'),
      ),
      items: v.pipe(
        v.pipe(v.array(SubscriptionChargeItemsSchema), v.minLength(1), v.maxLength(100)),
        v.description(
          "List of one-time charges to bill for. Only prices where the `billing_cycle` is `null` may be added.\n\nYou can charge for items that you've added to your catalog by passing the Paddle ID of an existing price entity, or you can charge for non-catalog items by passing a price object.\n\nNon-catalog items can be for existing products, or you can pass a product object as part of your price to charge for a non-catalog product.",
        ),
      ),
      on_payment_failure: v.optional(SubscriptionOnPaymentFailureSchema, 'prevent_change'),
    }),
    v.description('Represents a one-time charge for a subscription.'),
  ),
  v.metadata({ ref: 'SubscriptionCharge' }),
)

export type SubscriptionCharge = v.InferOutput<typeof SubscriptionChargeSchema>

export const TaxSettingsSchema = v.pipe(
  v.pipe(
    v.object({
      default_tax_mode: v.pipe(
        DefaultTaxModeSchema,
        v.description(
          'Default setting of how tax is calculated for prices. Used when prices have a `tax_mode` of `account_setting`.',
        ),
      ),
    }),
    v.description('Represents the tax settings for your account.'),
  ),
  v.metadata({ ref: 'TaxSettings' }),
)

export type TaxSettings = v.InferOutput<typeof TaxSettingsSchema>

export const TaxSettingsUpdateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        default_tax_mode: v.pipe(
          DefaultTaxModeSchema,
          v.description(
            'Default setting of how tax is calculated for prices. Used when prices have a `tax_mode` of `account_setting`.',
          ),
        ),
      }),
    ),
    v.description('Represents the tax settings for your account when updating them.'),
  ),
  v.metadata({ ref: 'TaxSettingsUpdate' }),
)

export type TaxSettingsUpdate = v.InferOutput<typeof TaxSettingsUpdateSchema>

export const TransactionIncludesSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(TransactionIdSchema, v.metadata({ readOnly: true })),
      status: TransactionStatusSchema,
      customer_id: v.pipe(
        v.union([CustomerIdSchema, v.null()]),
        v.description(
          'Paddle ID of the customer that this transaction is for, prefixed with `ctm_`.',
        ),
      ),
      address_id: v.pipe(
        v.union([AddressIdSchema, v.null()]),
        v.description(
          'Paddle ID of the address that this transaction is for, prefixed with `add_`.',
        ),
      ),
      business_id: v.pipe(
        v.union([BusinessIdSchema, v.null()]),
        v.description(
          'Paddle ID of the business that this transaction is for, prefixed with `biz_`.',
        ),
      ),
      custom_data: v.pipe(
        v.union([CustomDataSchema, v.null()]),
        v.description('Your own structured key-value data.'),
      ),
      currency_code: v.pipe(
        CurrencyCodeSchema,
        v.description(
          'Supported three-letter ISO 4217 currency code. Must be `USD`, `EUR`, or `GBP` if `collection_mode` is `manual`.',
        ),
      ),
      origin: v.pipe(
        PublicTransactionOriginSchema,
        v.description('Describes how this transaction was created.'),
      ),
      subscription_id: v.pipe(
        v.union([SubscriptionIdSchema, v.null()]),
        v.description(
          'Paddle ID of the subscription that this transaction is for, prefixed with `sub_`.',
        ),
      ),
      invoice_id: v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'Paddle ID of the invoice that this transaction is related to, prefixed with `inv_`. Used for compatibility with the Paddle Invoice API, which is now deprecated. This field is scheduled to be removed in the next version of the Paddle API.',
        ),
        v.metadata({
          examples: ['inv_01ghbk4xjn4qdsmstcwzgcgg35'],
          deprecated: true,
          readOnly: true,
        }),
      ),
      invoice_number: v.pipe(
        v.union([DocumentNumberSchema, v.null()]),
        v.description(
          'Invoice number for this transaction. Automatically generated by Paddle when you mark a transaction as `billed` where `collection_mode` is `manual`.',
        ),
      ),
      collection_mode: v.pipe(
        v.optional(CollectionModeSchema, 'automatic'),
        v.description(
          'How payment is collected for this transaction. `automatic` for checkout, `manual` for invoices.',
        ),
      ),
      discount_id: v.pipe(
        v.union([DiscountIdSchema, v.null()]),
        v.description(
          'Paddle ID of the discount applied to this transaction, prefixed with `dsc_`.',
        ),
      ),
      billing_details: v.pipe(
        v.union([BillingDetailsSchema, v.null()]),
        v.description('Details for invoicing. Required if `collection_mode` is `manual`.'),
      ),
      billing_period: v.pipe(
        v.union([TimePeriodSchema, v.null()]),
        v.description(
          'Time period that this transaction is for. Set automatically by Paddle for subscription renewals to describe the period that charges are for.',
        ),
      ),
      items: v.pipe(
        v.pipe(v.array(TransactionItemSchema), v.minLength(1), v.maxLength(100)),
        v.description(
          'List of items on this transaction. For calculated totals, use `details.line_items`.',
        ),
      ),
      details: v.pipe(TransactionDetailsSchema, v.metadata({ readOnly: true })),
      payments: v.pipe(
        v.array(TransactionPaymentAttemptSchema),
        v.description(
          'List of payment attempts for this transaction, including successful payments. Sorted by `created_at` in descending order, so most recent attempts are returned first.',
        ),
        v.metadata({ readOnly: true }),
      ),
      checkout: v.union([TransactionCheckoutSchema, v.null()]),
      created_at: v.pipe(CreatedAtSchema, v.metadata({ readOnly: true })),
      updated_at: v.pipe(UpdatedAtSchema, v.metadata({ readOnly: true })),
      billed_at: v.pipe(
        v.union([TimestampSchema, v.null()]),
        v.description(
          "RFC 3339 datetime string of when this transaction was marked as `billed`. `null` for transactions that aren't `billed` or `completed`. Set automatically by Paddle.",
        ),
        v.metadata({ readOnly: true }),
      ),
      revised_at: v.pipe(
        v.union([TimestampSchema, v.null()]),
        v.description(
          'RFC 3339 datetime string of when a transaction was revised. Revisions describe an update to customer information for a billed or completed transaction. `null` if not revised. Set automatically by Paddle.',
        ),
        v.metadata({ readOnly: true }),
      ),
      address: v.optional(
        v.pipe(
          AddressSchema,
          v.description(
            'Address for this transaction. Reflects the entity at the time it was added to the transaction, or its revision if `revised_at` is not `null`. Returned when the `include` parameter is used with the `address` value and the transaction has an `address_id`.',
          ),
        ),
      ),
      adjustments: v.optional(
        v.pipe(
          v.array(AdjustmentSchema),
          v.description(
            'List of adjustments for this transaction. Returned when the `include` parameter is used with the `adjustment` value and the transaction has adjustments.',
          ),
        ),
      ),
      adjustments_totals: v.optional(
        v.pipe(
          TransactionAdjustmentsTotalsIncludeSchema,
          v.description(
            'Object containing totals for all adjustments on a transaction. Returned when the `include` parameter is used with the `adjustments_totals` value.',
          ),
        ),
      ),
      business: v.optional(
        v.pipe(
          BusinessSchema,
          v.description(
            'Business for this transaction. Reflects the entity at the time it was added to the transaction, or its revision if `revised_at` is not `null`. Returned when the `include` parameter is used with the `business` value and the transaction has a `business_id`.',
          ),
        ),
      ),
      customer: v.optional(
        v.pipe(
          CustomerSchema,
          v.description(
            'Customer for this transaction. Reflects the entity at the time it was added to the transaction, or its revision if `revised_at` is not `null`. Returned when the `include` parameter is used with the `customer` value and the transaction has a `customer_id`.',
          ),
        ),
      ),
      discount: v.optional(
        v.pipe(
          DiscountSchema,
          v.description(
            'Discount for this transaction. Reflects the entity at the time it was added to the transaction. Returned when the `include` parameter is used with the `discount` value and the transaction has a `discount_id`.',
          ),
        ),
      ),
      available_payment_methods: v.optional(
        v.pipe(
          v.array(PaymentMethodTypeSchema),
          v.description(
            'List of available payment methods for this transaction. Returned when the `include` parameter is used with the `available_payment_methods` value.',
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
    }),
    v.description('Represents a transaction entity with included entities.'),
  ),
  v.metadata({ ref: 'TransactionIncludes' }),
)

export type TransactionIncludes = v.InferOutput<typeof TransactionIncludesSchema>

export const TransactionIncludeQuerySchema = v.pipe(
  v.picklist([
    'address',
    'adjustments',
    'adjustments_totals',
    'available_payment_methods',
    'business',
    'customer',
    'discount',
  ]),
  v.metadata({ ref: 'TransactionIncludeQuery' }),
)

export type TransactionIncludeQuery = v.InferOutput<typeof TransactionIncludeQuerySchema>

export const TransactionOriginQuerySchema = v.pipe(
  v.picklist([
    'api',
    'subscription_charge',
    'subscription_payment_method_change',
    'subscription_recurring',
    'subscription_update',
    'subscription_import',
    'web',
  ]),
  v.metadata({ ref: 'TransactionOriginQuery' }),
)

export type TransactionOriginQuery = v.InferOutput<typeof TransactionOriginQuerySchema>

export const TransactionStatusQuerySchema = v.pipe(
  v.picklist(['draft', 'ready', 'billed', 'paid', 'completed', 'canceled', 'past_due']),
  v.metadata({ ref: 'TransactionStatusQuery' }),
)

export type TransactionStatusQuery = v.InferOutput<typeof TransactionStatusQuerySchema>

export const TransactionStatusCreateSchema = v.pipe(
  v.pipe(
    v.picklist(['draft', 'ready', 'billed', 'paid', 'completed', 'canceled', 'past_due']),
    v.description(
      'Status of this transaction. You may set a transaction to `billed` or `canceled`, other statuses are set automatically by Paddle. Automatically-collected transactions may return `completed` if payment is captured successfully, or `past_due` if payment failed.',
    ),
  ),
  v.metadata({ ref: 'TransactionStatusCreate' }),
)

export type TransactionStatusCreate = v.InferOutput<typeof TransactionStatusCreateSchema>

export const DiscountCustomSchema = v.pipe(
  v.pipe(
    v.strictObject({
      description: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
        v.description(
          'Short description for this discount for your reference. Not shown to customers.',
        ),
      ),
      type: v.pipe(
        DiscountTypeSchema,
        v.description(
          'Type of discount. Determines how this discount impacts the checkout or transaction total.',
        ),
      ),
      amount: v.pipe(
        v.string(),
        v.description(
          'Amount to discount by. For `percentage` discounts, must be an amount between `0.01` and `100`. For `flat` and `flat_per_seat` discounts, amount in the lowest denomination for a currency.',
        ),
      ),
      recur: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'Whether this discount applies for multiple subscription billing periods (`true`) or not (`false`). If omitted, defaults to `false`.',
        ),
      ),
      maximum_recurring_intervals: v.optional(
        v.pipe(
          v.union([v.pipe(v.number(), v.integer()), v.null()]),
          v.description(
            "Number of subscription billing periods that this discount recurs for. Requires `recur`. `null` if this discount recurs forever.\n\nSubscription renewals, midcycle changes, and one-time charges billed to a subscription aren't considered a redemption. `times_used` is not incremented in these cases.",
          ),
        ),
      ),
      custom_data: v.optional(
        v.pipe(
          v.union([CustomDataSchema, v.null()]),
          v.description('Your own structured key-value data.'),
        ),
      ),
      restrict_to: v.optional(
        v.pipe(
          v.union([v.array(v.string()), v.null()]),
          v.description(
            'Product or price IDs that this discount is for. When including a product ID, all prices for that product can be discounted. `null` if this discount applies to all products and prices.',
          ),
        ),
      ),
    }),
    v.description('Represents a discount entity for a custom, non-catalog discount.'),
  ),
  v.metadata({ ref: 'DiscountCustom' }),
)

export type DiscountCustom = v.InferOutput<typeof DiscountCustomSchema>

export const TransactionItemCreateWithPriceIdSchema = v.pipe(
  v.pipe(
    v.object({
      quantity: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1)),
        v.description('Quantity of this item on the transaction.'),
      ),
      proration: v.optional(
        v.pipe(
          v.union([TransactionItemProrationSchema, v.null()]),
          v.description(
            'How proration was calculated for this item. Populated when a transaction is created from a subscription change, where `proration_billing_mode` was `prorated_immediately` or `prorated_next_billing_period`. Set automatically by Paddle.',
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      price_id: v.pipe(
        PriceIdSchema,
        v.description(
          'Paddle ID of an existing catalog price to add to this transaction, prefixed with `pri_`.',
        ),
        v.metadata({ writeOnly: true }),
      ),
    }),
    v.description(
      "Add a catalog item to a transaction. In this case, the product and price that you're billing for exist in your product catalog in Paddle.",
    ),
  ),
  v.metadata({ ref: 'TransactionItemCreateWithPriceId' }),
)

export type TransactionItemCreateWithPriceId = v.InferOutput<
  typeof TransactionItemCreateWithPriceIdSchema
>

export const TransactionItemCreateWithPriceSchema = v.pipe(
  v.pipe(
    v.object({
      quantity: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1)),
        v.description('Quantity of this item on the transaction.'),
      ),
      proration: v.optional(
        v.pipe(
          v.union([TransactionItemProrationSchema, v.null()]),
          v.description(
            'How proration was calculated for this item. Populated when a transaction is created from a subscription change, where `proration_billing_mode` was `prorated_immediately` or `prorated_next_billing_period`. Set automatically by Paddle.',
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      price: v.pipe(
        TransactionPriceCreateWithProductIdSchema,
        v.description(
          'Price object for a non-catalog item to charge for. Include a `product_id` to relate this non-catalog price to an existing catalog price.',
        ),
      ),
    }),
    v.description(
      "Add a non-catalog price for an existing product in your catalog to a transaction. In this case, the product you're billing for is a catalog product, but you charge a specific price for it.",
    ),
  ),
  v.metadata({ ref: 'TransactionItemCreateWithPrice' }),
)

export type TransactionItemCreateWithPrice = v.InferOutput<
  typeof TransactionItemCreateWithPriceSchema
>

export const TransactionItemCreateWithPriceAndProductSchema = v.pipe(
  v.pipe(
    v.object({
      quantity: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1)),
        v.description('Quantity of this item on the transaction.'),
      ),
      proration: v.optional(
        v.pipe(
          v.union([TransactionItemProrationSchema, v.null()]),
          v.description(
            'How proration was calculated for this item. Populated when a transaction is created from a subscription change, where `proration_billing_mode` was `prorated_immediately` or `prorated_next_billing_period`. Set automatically by Paddle.',
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      price: v.pipe(
        TransactionPriceCreateWithProductSchema,
        v.description(
          'Price object for a non-catalog item to charge for. Include a `product` object to create a non-catalog product for this non-catalog price.',
        ),
      ),
    }),
    v.description(
      "Add a non-catalog price for a non-catalog product in your catalog to a transaction. In this case, the product and price that you're billing for are specific to this transaction.",
    ),
  ),
  v.metadata({ ref: 'TransactionItemCreateWithPriceAndProduct' }),
)

export type TransactionItemCreateWithPriceAndProduct = v.InferOutput<
  typeof TransactionItemCreateWithPriceAndProductSchema
>

export const TransactionItemCreateSchema = v.pipe(
  v.union([
    TransactionItemCreateWithPriceIdSchema,
    TransactionItemCreateWithPriceSchema,
    TransactionItemCreateWithPriceAndProductSchema,
  ]),
  v.metadata({ ref: 'TransactionItemCreate' }),
)

export type TransactionItemCreate = v.InferOutput<typeof TransactionItemCreateSchema>

export const TransactionCheckoutCreateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        url: v.pipe(
          v.union([v.string(), v.null()]),
          v.description(
            'Checkout URL to use for the payment link for this transaction. Pass the URL for an approved domain, or `null` to set to your default payment URL.\n\nPaddle returns a unique payment link composed of the URL passed or your default payment URL + `?_ptxn=` and the Paddle ID for this transaction.',
          ),
        ),
      }),
    ),
    v.description(
      'Paddle Checkout details for this transaction. You may pass a URL when creating or updating an automatically-collected transaction, or when creating or updating a manually-collected transaction where `billing_details.enable_checkout` is `true`.',
    ),
  ),
  v.metadata({ ref: 'TransactionCheckoutCreate' }),
)

export type TransactionCheckoutCreate = v.InferOutput<typeof TransactionCheckoutCreateSchema>

export const TransactionCreateSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.optional(v.pipe(TransactionIdSchema, v.metadata({ readOnly: true }))),
      status: v.optional(
        v.pipe(
          TransactionStatusCreateSchema,
          v.description(
            'Status of this transaction. You may set a transaction to `billed` when creating,\nor omit to let Paddle set the status. Transactions are created as `ready` if they have\nan `address_id`, `customer_id`, and `items`, otherwise they are created as `draft`.\n\nMarking as `billed` when creating is typically used when working with manually-collected\ntransactions as part of an invoicing workflow. Billed transactions cannot be updated, only canceled.',
          ),
        ),
      ),
      customer_id: v.optional(
        v.pipe(
          v.union([CustomerIdSchema, v.null()]),
          v.description(
            'Paddle ID of the customer that this transaction is for, prefixed with `ctm_`. If omitted, transaction status is `draft`.',
          ),
        ),
      ),
      address_id: v.optional(
        v.pipe(
          v.union([AddressIdSchema, v.null()]),
          v.description(
            'Paddle ID of the address that this transaction is for, prefixed with `add_`. Requires `customer_id`. If omitted, transaction status is `draft`.',
          ),
        ),
      ),
      business_id: v.optional(
        v.pipe(
          v.union([BusinessIdSchema, v.null()]),
          v.description(
            'Paddle ID of the business that this transaction is for, prefixed with `biz_`. Requires `customer_id`. ',
          ),
        ),
      ),
      custom_data: v.optional(
        v.pipe(
          v.union([CustomDataSchema, v.null()]),
          v.description('Your own structured key-value data.'),
        ),
      ),
      currency_code: v.optional(
        v.pipe(
          v.union([CurrencyCodeSchema, v.null()]),
          v.description(
            'Supported three-letter ISO 4217 currency code. Must be `USD`, `EUR`, or `GBP` if `collection_mode` is `manual`.',
          ),
        ),
      ),
      origin: v.optional(PublicTransactionOriginSchema),
      subscription_id: v.optional(
        v.pipe(
          v.union([SubscriptionIdSchema, v.null()]),
          v.description(
            'Paddle ID of the subscription that this transaction is for, prefixed with `sub_`.',
          ),
        ),
      ),
      invoice_id: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description(
            'Paddle ID of the invoice that this transaction is related to, prefixed with `inv_`. Used for compatibility with the Paddle Invoice API, which is now deprecated. This field is scheduled to be removed in the next version of the Paddle API.',
          ),
          v.metadata({
            examples: ['inv_01ghbk4xjn4qdsmstcwzgcgg35'],
            deprecated: true,
            readOnly: true,
          }),
        ),
      ),
      invoice_number: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description(
            'Invoice number for this transaction. Automatically generated by Paddle when you mark a transaction as `billed` where `collection_mode` is `manual`.',
          ),
          v.metadata({ examples: ['123-45678'], readOnly: true }),
        ),
      ),
      collection_mode: v.pipe(
        v.optional(CollectionModeSchema, 'automatic'),
        v.description(
          'How payment is collected for this transaction. `automatic` for checkout, `manual` for invoices. If omitted, defaults to `automatic`.',
        ),
      ),
      discount_id: v.optional(
        v.pipe(
          v.union([DiscountIdSchema, v.null()]),
          v.description(
            'Paddle ID of the discount to apply to this transaction, prefixed with `dsc_`. Send one of `discount_id` or `discount`.',
          ),
        ),
      ),
      discount: v.optional(
        v.pipe(
          v.union([DiscountCustomSchema, v.null()]),
          v.description(
            'Apply a non-catalog discount to a transaction. Send one of `discount_id` or `discount`.',
          ),
        ),
      ),
      billing_details: v.optional(
        v.pipe(
          v.union([BillingDetailsCreateSchema, v.null()]),
          v.description('Details for invoicing. Required if `collection_mode` is `manual`.'),
        ),
      ),
      billing_period: v.optional(
        v.pipe(
          v.union([TimePeriodSchema, v.null()]),
          v.description(
            'Time period that this transaction is for. Set automatically by Paddle for subscription renewals to describe the period that charges are for.',
          ),
        ),
      ),
      items: v.pipe(
        v.pipe(v.array(TransactionItemCreateSchema), v.minLength(1), v.maxLength(100)),
        v.description(
          "List of items to charge for. You can charge for items that you've added to your catalog by passing the Paddle ID of an existing price entity, or you can charge for non-catalog items by passing a price object.\n\nNon-catalog items can be for existing products, or you can pass a product object as part of your price to charge for a non-catalog product.",
        ),
      ),
      details: v.optional(v.pipe(TransactionDetailsSchema, v.metadata({ readOnly: true }))),
      payments: v.optional(
        v.pipe(
          v.array(TransactionPaymentAttemptSchema),
          v.description(
            'List of payment attempts for this transaction, including successful payments. Sorted by `created_at` in descending order, so most recent attempts are returned first.',
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      checkout: v.optional(
        v.pipe(
          v.union([TransactionCheckoutCreateSchema, v.null()]),
          v.description(
            'Paddle Checkout details for this transaction. You may pass a URL when creating or updating an automatically-collected transaction, or when creating or updating a manually-collected transaction where `billing_details.enable_checkout` is `true`.',
          ),
        ),
      ),
      created_at: v.optional(v.pipe(CreatedAtSchema, v.metadata({ readOnly: true }))),
      updated_at: v.optional(v.pipe(UpdatedAtSchema, v.metadata({ readOnly: true }))),
      billed_at: v.optional(
        v.pipe(
          v.union([TimestampSchema, v.null()]),
          v.description(
            "RFC 3339 datetime string of when this transaction was marked as `billed`. `null` for transactions that aren't `billed` or `completed`. Set automatically by Paddle.",
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
    }),
    v.description('Represents a transaction entity when creating transactions.'),
  ),
  v.metadata({ ref: 'TransactionCreate' }),
)

export type TransactionCreate = v.InferOutput<typeof TransactionCreateSchema>

export const TransactionItemUpdateSchema = v.pipe(
  v.union([
    TransactionItemCreateWithPriceIdSchema,
    TransactionItemCreateWithPriceSchema,
    TransactionItemCreateWithPriceAndProductSchema,
  ]),
  v.metadata({ ref: 'TransactionItemUpdate' }),
)

export type TransactionItemUpdate = v.InferOutput<typeof TransactionItemUpdateSchema>

export const UpdateTransactionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        id: v.pipe(TransactionIdSchema, v.metadata({ readOnly: true })),
        status: v.pipe(
          TransactionStatusSchema,
          v.description(
            'Status of this transaction. You may set a transaction to `billed` or `canceled`. Billed transactions cannot be updated, only canceled.\n\nFor manually-collected transactions, marking as `billed` is essentially issuing an invoice.\n\nYou can cancel transactions that are `draft`, `ready`, `billed`, or `past_due`, except transactions that Paddle created for a subscription and automatically-collected transactions that are `past_due`.',
          ),
        ),
        customer_id: v.pipe(
          v.union([CustomerIdSchema, v.null()]),
          v.description(
            'Paddle ID of the customer that this transaction is for, prefixed with `ctm_`.',
          ),
        ),
        address_id: v.pipe(
          v.union([AddressIdSchema, v.null()]),
          v.description(
            'Paddle ID of the address that this transaction is for, prefixed with `add_`.',
          ),
        ),
        business_id: v.pipe(
          v.union([BusinessIdSchema, v.null()]),
          v.description(
            'Paddle ID of the business that this transaction is for, prefixed with `biz_`.',
          ),
        ),
        custom_data: v.pipe(
          v.union([CustomDataSchema, v.null()]),
          v.description('Your own structured key-value data.'),
        ),
        currency_code: v.pipe(
          v.union([CurrencyCodeSchema, v.null()]),
          v.description(
            'Supported three-letter ISO 4217 currency code. Must be `USD`, `EUR`, or `GBP` if `collection_mode` is `manual`.',
          ),
        ),
        origin: PublicTransactionOriginSchema,
        subscription_id: v.pipe(
          v.union([SubscriptionIdSchema, v.null()]),
          v.description(
            'Paddle ID of the subscription that this transaction is for, prefixed with `sub_`.',
          ),
        ),
        invoice_id: v.pipe(
          v.union([v.string(), v.null()]),
          v.description(
            'Paddle ID of the invoice that this transaction is related to, prefixed with `inv_`. Used for compatibility with the Paddle Invoice API, which is now deprecated. This field is scheduled to be removed in the next version of the Paddle API.',
          ),
          v.metadata({
            examples: ['inv_01ghbk4xjn4qdsmstcwzgcgg35'],
            deprecated: true,
            readOnly: true,
          }),
        ),
        invoice_number: v.pipe(
          v.union([v.string(), v.null()]),
          v.description(
            'Invoice number for this transaction. Automatically generated by Paddle when you mark a transaction as `billed` where `collection_mode` is `manual`.',
          ),
          v.metadata({ examples: ['123-45678'], readOnly: true }),
        ),
        collection_mode: v.pipe(
          CollectionModeSchema,
          v.description(
            'How payment is collected for this transaction. `automatic` for checkout, `manual` for invoices.',
          ),
        ),
        discount_id: v.pipe(
          v.union([DiscountIdSchema, v.null()]),
          v.description(
            'Paddle ID of the discount to apply to this transaction, prefixed with `dsc_`. Send one of `discount_id` or `discount`.',
          ),
        ),
        discount: v.pipe(
          v.union([DiscountCustomSchema, v.null()]),
          v.description(
            'Apply a non-catalog discount to a transaction. Send one of `discount_id` or `discount`.',
          ),
        ),
        billing_details: v.pipe(
          v.union([BillingDetailsUpdateSchema, v.null()]),
          v.description('Details for invoicing. Required if `collection_mode` is `manual`.'),
        ),
        billing_period: v.pipe(
          v.union([TimePeriodSchema, v.null()]),
          v.description(
            'Time period that this transaction is for. Set automatically by Paddle for subscription renewals to describe the period that charges are for.',
          ),
        ),
        items: v.pipe(
          v.pipe(v.array(TransactionItemUpdateSchema), v.minLength(1), v.maxLength(100)),
          v.description(
            'List of items on this transaction.\n\nWhen making a request, each object must contain either a `price_id` or a `price` object, and a `quantity`.\n\nInclude a `price_id` to charge for an existing catalog item, or a `price` object to charge for a non-catalog item.',
          ),
        ),
        details: v.pipe(TransactionDetailsSchema, v.metadata({ readOnly: true })),
        payments: v.pipe(
          v.array(TransactionPaymentAttemptSchema),
          v.description(
            'List of payment attempts for this transaction, including successful payments. Sorted by `created_at` in descending order, so most recent attempts are returned first.',
          ),
          v.metadata({ readOnly: true }),
        ),
        checkout: v.pipe(
          v.union([TransactionCheckoutCreateSchema, v.null()]),
          v.description(
            'Paddle Checkout details for this transaction. You may pass a URL when creating or updating an automatically-collected transaction, or when creating or updating a manually-collected transaction where `billing_details.enable_checkout` is `true`.',
          ),
        ),
        created_at: v.pipe(CreatedAtSchema, v.metadata({ readOnly: true })),
        updated_at: v.pipe(UpdatedAtSchema, v.metadata({ readOnly: true })),
        billed_at: v.pipe(
          v.union([TimestampSchema, v.null()]),
          v.description(
            "RFC 3339 datetime string of when this transaction was marked as `billed`. `null` for transactions that aren't `billed` or `completed`. Set automatically by Paddle.",
          ),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description('Represents a transaction entity when updating transactions.'),
  ),
  v.metadata({ ref: 'UpdateTransaction' }),
)

export type UpdateTransaction = v.InferOutput<typeof UpdateTransactionSchema>

export const PricePreviewSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(
        v.union([PriceIdSchema, v.null()]),
        v.description(
          'Unique Paddle ID for this price, prefixed with `pri_`.\nThe value is null for custom prices being previewed.',
        ),
        v.metadata({ readOnly: true }),
      ),
      product_id: v.pipe(
        v.union([ProductIdSchema, v.null()]),
        v.description(
          'Paddle ID for the product that this price is for, prefixed with `pro_`.\nThe value is null for custom products being previewed.',
        ),
      ),
      description: v.pipe(
        v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(500)),
        v.description(
          'Internal description for this price, not shown to customers. Typically notes for your team.',
        ),
      ),
      type: v.optional(CatalogTypeSchema, 'standard'),
      name: v.union([PriceNameSchema, v.null()]),
      billing_cycle: v.pipe(
        v.union([DurationSchema, v.null()]),
        v.description(
          'How often this price should be charged. `null` if price is non-recurring (one-time).',
        ),
      ),
      trial_period: v.pipe(
        v.union([PriceTrialDurationSchema, v.null()]),
        v.description(
          'Trial period for the product related to this price. The billing cycle begins once the trial period is over. `null` for no trial period. Requires `billing_cycle`.',
        ),
      ),
      tax_mode: v.optional(TaxModeSchema, 'account_setting'),
      unit_price: v.pipe(
        MoneySchema,
        v.description(
          'Base price. This price applies to all customers, except for customers located in countries where you have `unit_price_overrides`.',
        ),
      ),
      unit_price_overrides: v.pipe(
        v.pipe(v.array(UnitPriceOverrideSchema), v.maxLength(250)),
        v.description(
          'List of unit price overrides. Use to override the base price with a custom price and currency for a country or group of countries.',
        ),
      ),
      quantity: v.pipe(
        PriceQuantitySchema,
        v.description(
          'Limits on how many times the related product can be purchased at this price. Useful for discount campaigns.',
        ),
      ),
      status: v.optional(StatusSchema, 'active'),
      custom_data: v.pipe(
        v.union([CustomDataSchema, v.null()]),
        v.description('Your own structured key-value data.'),
      ),
      import_meta: v.pipe(
        v.union([ImportMetaSchema, v.null()]),
        v.description('Import information for this entity. `null` if this entity is not imported.'),
      ),
      created_at: v.pipe(CreatedAtSchema, v.metadata({ readOnly: true })),
      updated_at: v.pipe(UpdatedAtSchema, v.metadata({ readOnly: true })),
    }),
    v.description('Represents a price preview entity.'),
  ),
  v.metadata({ ref: 'PricePreview' }),
)

export type PricePreview = v.InferOutput<typeof PricePreviewSchema>

export const TransactionPreviewItemSchema = v.pipe(
  v.object({
    quantity: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Quantity of this item on the transaction.'),
    ),
    include_in_totals: v.pipe(
      v.optional(v.boolean(), true),
      v.description(
        'Whether this item should be included in totals for this transaction preview. Typically used to exclude one-time charges from calculations.',
      ),
    ),
    proration: v.pipe(
      v.union([TransactionItemProrationSchema, v.null()]),
      v.description('How proration was calculated for this item. `null` for transaction previews.'),
      v.metadata({ readOnly: true }),
    ),
    price: v.pipe(PricePreviewSchema, v.metadata({ readOnly: true })),
  }),
  v.metadata({ ref: 'TransactionPreviewItem' }),
)

export type TransactionPreviewItem = v.InferOutput<typeof TransactionPreviewItemSchema>

export const TransactionPreviewSchema = v.pipe(
  v.pipe(
    v.object({
      customer_id: v.pipe(
        v.union([CustomerIdSchema, v.null()]),
        v.description(
          'Paddle ID of the customer that this transaction preview is for, prefixed with `ctm_`.',
        ),
      ),
      address_id: v.pipe(
        v.union([AddressIdSchema, v.null()]),
        v.description(
          'Paddle ID of the address that this transaction preview is for, prefixed with `add_`. Send one of `address_id`, `customer_ip_address`, or the `address` object when previewing.',
        ),
      ),
      business_id: v.pipe(
        v.union([BusinessIdSchema, v.null()]),
        v.description(
          'Paddle ID of the business that this transaction preview is for, prefixed with `biz_`.',
        ),
      ),
      currency_code: v.pipe(
        CurrencyCodeSchema,
        v.description('Supported three-letter ISO 4217 currency code.'),
      ),
      discount_id: v.pipe(
        v.union([DiscountIdSchema, v.null()]),
        v.description(
          'Paddle ID of the discount applied to this transaction preview, prefixed with `dsc_`.',
        ),
      ),
      customer_ip_address: v.pipe(
        v.union([v.string(), v.null()]),
        v.description(
          'IP address for this transaction preview. Send one of `address_id`, `customer_ip_address`, or the `address` object when previewing.',
        ),
      ),
      address: v.pipe(
        v.union([AddressPreviewSchema, v.null()]),
        v.description(
          'Address for this transaction preview. Send one of `address_id`, `customer_ip_address`, or the `address` object when previewing.',
        ),
      ),
      ignore_trials: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'Whether trials should be ignored for transaction preview calculations.\n\nBy default, recurring items with trials are considered to have a zero charge when previewing. Set to `true` to disable this.',
        ),
      ),
      items: v.pipe(
        v.pipe(v.array(TransactionPreviewItemSchema), v.minLength(1), v.maxLength(100)),
        v.description('List of items to preview transaction calculations for.'),
      ),
      details: v.pipe(TransactionPreviewDetailsSchema, v.metadata({ readOnly: true })),
      available_payment_methods: v.pipe(
        v.array(PaymentMethodTypeSchema),
        v.description(
          'List of available payment methods for Paddle Checkout given the price and location information passed.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
    v.description('Represents a transaction entity when previewing transactions.'),
  ),
  v.metadata({ ref: 'TransactionPreview' }),
)

export type TransactionPreview = v.InferOutput<typeof TransactionPreviewSchema>

export const TransactionPreviewItemWithPriceIdRequestSchema = v.pipe(
  v.pipe(
    v.object({
      quantity: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Quantity of this item on the transaction.'),
      ),
      include_in_totals: v.pipe(
        v.optional(v.boolean(), true),
        v.description(
          'Whether this item should be included in totals for this transaction preview. Typically used to exclude one-time charges from calculations.',
        ),
      ),
      proration: v.optional(
        v.pipe(
          v.union([TransactionItemProrationSchema, v.null()]),
          v.description(
            'How proration was calculated for this item. `null` for transaction previews.',
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      price_id: v.pipe(
        PriceIdSchema,
        v.description(
          'Paddle ID of an existing catalog price to preview charging for, prefixed with `pri_`.',
        ),
        v.metadata({ writeOnly: true }),
      ),
    }),
    v.description(
      "Add a catalog item to a transaction. In this case, the product and price that you're billing for exist in your product catalog in Paddle.",
    ),
  ),
  v.metadata({ ref: 'TransactionPreviewItemWithPriceIdRequest' }),
)

export type TransactionPreviewItemWithPriceIdRequest = v.InferOutput<
  typeof TransactionPreviewItemWithPriceIdRequestSchema
>

export const TransactionPreviewItemWithPriceRequestSchema = v.pipe(
  v.pipe(
    v.object({
      quantity: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Quantity of this item on the transaction.'),
      ),
      include_in_totals: v.pipe(
        v.optional(v.boolean(), true),
        v.description(
          'Whether this item should be included in totals for this transaction preview. Typically used to exclude one-time charges from calculations.',
        ),
      ),
      proration: v.optional(
        v.pipe(
          v.union([TransactionItemProrationSchema, v.null()]),
          v.description(
            'How proration was calculated for this item. `null` for transaction previews.',
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      price: v.pipe(
        TransactionPriceCreateWithProductIdSchema,
        v.description(
          'Price object for a non-catalog item to preview charging for. Include a `product_id` to relate this non-catalog price to an existing catalog price.',
        ),
      ),
    }),
    v.description(
      "Add a non-catalog price for an existing product in your catalog to a transaction. In this case, the product you're billing for is a catalog product, but you charge a specific price for it.",
    ),
  ),
  v.metadata({ ref: 'TransactionPreviewItemWithPriceRequest' }),
)

export type TransactionPreviewItemWithPriceRequest = v.InferOutput<
  typeof TransactionPreviewItemWithPriceRequestSchema
>

export const TransactionPreviewItemWithPriceAndProductRequestSchema = v.pipe(
  v.pipe(
    v.object({
      quantity: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Quantity of this item on the transaction.'),
      ),
      include_in_totals: v.pipe(
        v.optional(v.boolean(), true),
        v.description(
          'Whether this item should be included in totals for this transaction preview. Typically used to exclude one-time charges from calculations.',
        ),
      ),
      proration: v.optional(
        v.pipe(
          v.union([TransactionItemProrationSchema, v.null()]),
          v.description(
            'How proration was calculated for this item. `null` for transaction previews.',
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      price: v.pipe(
        TransactionPriceCreateWithProductSchema,
        v.description(
          'Price object for a non-catalog item to preview charging for. Include a `product` object to create a non-catalog product for this non-catalog price.',
        ),
      ),
    }),
    v.description(
      "Add a non-catalog price for a non-catalog product in your catalog to a transaction. In this case, the product and price that you're billing for are specific to this transaction.",
    ),
  ),
  v.metadata({ ref: 'TransactionPreviewItemWithPriceAndProductRequest' }),
)

export type TransactionPreviewItemWithPriceAndProductRequest = v.InferOutput<
  typeof TransactionPreviewItemWithPriceAndProductRequestSchema
>

export const TransactionPreviewCreateItemsSchema = v.pipe(
  v.union([
    TransactionPreviewItemWithPriceIdRequestSchema,
    TransactionPreviewItemWithPriceRequestSchema,
    TransactionPreviewItemWithPriceAndProductRequestSchema,
  ]),
  v.metadata({ ref: 'TransactionPreviewCreateItems' }),
)

export type TransactionPreviewCreateItems = v.InferOutput<
  typeof TransactionPreviewCreateItemsSchema
>

export const TransactionPreviewCreateWithoutAddressSchema = v.pipe(
  v.pipe(
    v.object({
      customer_id: v.optional(
        v.pipe(
          v.union([CustomerIdSchema, v.null()]),
          v.description(
            'Paddle ID of the customer that this transaction preview is for, prefixed with `ctm_`.',
          ),
        ),
      ),
      currency_code: v.optional(
        v.pipe(
          v.union([CurrencyCodeSchema, v.null()]),
          v.description('Supported three-letter ISO 4217 currency code.'),
        ),
      ),
      discount_id: v.optional(
        v.pipe(
          v.union([DiscountIdSchema, v.null()]),
          v.description(
            'Paddle ID of the discount to apply to this transaction preview, prefixed with `dsc_`. Send one of `discount_id` or `discount`.',
          ),
        ),
      ),
      discount: v.optional(
        v.pipe(
          v.union([DiscountCustomSchema, v.null()]),
          v.description(
            'Apply a non-catalog discount to a transaction. Send one of `discount_id` or `discount`.',
          ),
        ),
      ),
      ignore_trials: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'Whether trials should be ignored for transaction preview calculations.\n\nBy default, recurring items with trials are considered to have a zero charge when previewing. Set to `true` to disable this.',
        ),
      ),
      items: v.pipe(
        v.array(TransactionPreviewCreateItemsSchema),
        v.description(
          "List of items to preview charging for. You can preview charging for items that you've added to your catalog by passing the Paddle ID of an existing price entity, or you can preview charging for non-catalog items by passing a price object.\n\nNon-catalog items can be for existing products, or you can pass a product object as part of your price to preview charging for a non-catalog product.",
        ),
      ),
    }),
    v.description('Preview a transaction without using any address information.'),
  ),
  v.metadata({ ref: 'TransactionPreviewCreateWithoutAddress' }),
)

export type TransactionPreviewCreateWithoutAddress = v.InferOutput<
  typeof TransactionPreviewCreateWithoutAddressSchema
>

export const TransactionPreviewCreateAddressSchema = v.pipe(
  v.pipe(
    v.object({
      customer_id: v.optional(
        v.pipe(
          v.union([CustomerIdSchema, v.null()]),
          v.description(
            'Paddle ID of the customer that this transaction preview is for, prefixed with `ctm_`.',
          ),
        ),
      ),
      currency_code: v.optional(
        v.pipe(
          v.union([CurrencyCodeSchema, v.null()]),
          v.description('Supported three-letter ISO 4217 currency code.'),
        ),
      ),
      discount_id: v.optional(
        v.pipe(
          v.union([DiscountIdSchema, v.null()]),
          v.description(
            'Paddle ID of the discount to apply to this transaction preview, prefixed with `dsc_`. Send one of `discount_id` or `discount`.',
          ),
        ),
      ),
      discount: v.optional(
        v.pipe(
          v.union([DiscountCustomSchema, v.null()]),
          v.description(
            'Apply a non-catalog discount to a transaction. Send one of `discount_id` or `discount`.',
          ),
        ),
      ),
      ignore_trials: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'Whether trials should be ignored for transaction preview calculations.\n\nBy default, recurring items with trials are considered to have a zero charge when previewing. Set to `true` to disable this.',
        ),
      ),
      items: v.pipe(
        v.array(TransactionPreviewCreateItemsSchema),
        v.description(
          "List of items to preview charging for. You can preview charging for items that you've added to your catalog by passing the Paddle ID of an existing price entity, or you can preview charging for non-catalog items by passing a price object.\n\nNon-catalog items can be for existing products, or you can pass a product object as part of your price to preview charging for a non-catalog product.",
        ),
      ),
      address: v.pipe(
        AddressPreviewCreateSchema,
        v.description('Address for this transaction preview.'),
      ),
    }),
    v.description('Paddle uses the country and ZIP code (where supplied) to calculate totals.'),
  ),
  v.metadata({ ref: 'TransactionPreviewCreateAddress' }),
)

export type TransactionPreviewCreateAddress = v.InferOutput<
  typeof TransactionPreviewCreateAddressSchema
>

export const TransactionPreviewCreateIpAddressSchema = v.pipe(
  v.pipe(
    v.object({
      customer_id: v.optional(
        v.pipe(
          v.union([CustomerIdSchema, v.null()]),
          v.description(
            'Paddle ID of the customer that this transaction preview is for, prefixed with `ctm_`.',
          ),
        ),
      ),
      currency_code: v.optional(
        v.pipe(
          v.union([CurrencyCodeSchema, v.null()]),
          v.description('Supported three-letter ISO 4217 currency code.'),
        ),
      ),
      discount_id: v.optional(
        v.pipe(
          v.union([DiscountIdSchema, v.null()]),
          v.description(
            'Paddle ID of the discount to apply to this transaction preview, prefixed with `dsc_`. Send one of `discount_id` or `discount`.',
          ),
        ),
      ),
      discount: v.optional(
        v.pipe(
          v.union([DiscountCustomSchema, v.null()]),
          v.description(
            'Apply a non-catalog discount to a transaction. Send one of `discount_id` or `discount`.',
          ),
        ),
      ),
      ignore_trials: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'Whether trials should be ignored for transaction preview calculations.\n\nBy default, recurring items with trials are considered to have a zero charge when previewing. Set to `true` to disable this.',
        ),
      ),
      items: v.pipe(
        v.array(TransactionPreviewCreateItemsSchema),
        v.description(
          "List of items to preview charging for. You can preview charging for items that you've added to your catalog by passing the Paddle ID of an existing price entity, or you can preview charging for non-catalog items by passing a price object.\n\nNon-catalog items can be for existing products, or you can pass a product object as part of your price to preview charging for a non-catalog product.",
        ),
      ),
      customer_ip_address: v.pipe(
        v.string(),
        v.description('IP address for this transaction preview.'),
      ),
    }),
    v.description('Paddle fetches location using the IP address to calculate totals.'),
  ),
  v.metadata({ ref: 'TransactionPreviewCreateIpAddress' }),
)

export type TransactionPreviewCreateIpAddress = v.InferOutput<
  typeof TransactionPreviewCreateIpAddressSchema
>

export const TransactionPreviewCreatePaddleIdsSchema = v.pipe(
  v.pipe(
    v.object({
      currency_code: v.optional(
        v.pipe(
          v.union([CurrencyCodeSchema, v.null()]),
          v.description('Supported three-letter ISO 4217 currency code.'),
        ),
      ),
      discount_id: v.optional(
        v.pipe(
          v.union([DiscountIdSchema, v.null()]),
          v.description(
            'Paddle ID of the discount to apply to this transaction preview, prefixed with `dsc_`. Send one of `discount_id` or `discount`.',
          ),
        ),
      ),
      discount: v.optional(
        v.pipe(
          v.union([DiscountCustomSchema, v.null()]),
          v.description(
            'Apply a non-catalog discount to a transaction. Send one of `discount_id` or `discount`.',
          ),
        ),
      ),
      ignore_trials: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'Whether trials should be ignored for transaction preview calculations.\n\nBy default, recurring items with trials are considered to have a zero charge when previewing. Set to `true` to disable this.',
        ),
      ),
      items: v.pipe(
        v.array(TransactionPreviewCreateItemsSchema),
        v.description(
          "List of items to preview charging for. You can preview charging for items that you've added to your catalog by passing the Paddle ID of an existing price entity, or you can preview charging for non-catalog items by passing a price object.\n\nNon-catalog items can be for existing products, or you can pass a product object as part of your price to preview charging for a non-catalog product.",
        ),
      ),
      customer_id: v.pipe(
        CustomerIdSchema,
        v.description(
          'Paddle ID of the customer that this transaction preview is for, prefixed with `ctm_`.',
        ),
      ),
      address_id: v.pipe(
        AddressIdSchema,
        v.description(
          'Paddle ID of the address that this transaction preview is for, prefixed with `add_`. Requires `customer_id`.',
        ),
      ),
      business_id: v.optional(
        v.pipe(
          v.union([BusinessIdSchema, v.null()]),
          v.description(
            'Paddle ID of the business that this transaction preview is for, prefixed with `biz_`.',
          ),
        ),
      ),
    }),
    v.description(
      'Paddle uses existing customer data to calculate totals. Typically used for logged-in customers.',
    ),
  ),
  v.metadata({ ref: 'TransactionPreviewCreatePaddleIds' }),
)

export type TransactionPreviewCreatePaddleIds = v.InferOutput<
  typeof TransactionPreviewCreatePaddleIdsSchema
>

export const TransactionPreviewCreateSchema = v.pipe(
  v.union([
    TransactionPreviewCreateWithoutAddressSchema,
    TransactionPreviewCreateAddressSchema,
    TransactionPreviewCreateIpAddressSchema,
    TransactionPreviewCreatePaddleIdsSchema,
  ]),
  v.metadata({ ref: 'TransactionPreviewCreate' }),
)

export type TransactionPreviewCreate = v.InferOutput<typeof TransactionPreviewCreateSchema>

export const TransactionReviseCustomerSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(
          NameSchema,
          v.description('Revised name of the customer for this transaction.'),
          v.metadata({ examples: ['Sam Miller'] }),
        ),
      }),
    ),
    v.description('Revised customer information for this transaction.'),
  ),
  v.metadata({ ref: 'TransactionReviseCustomer' }),
)

export type TransactionReviseCustomer = v.InferOutput<typeof TransactionReviseCustomerSchema>

export const TransactionReviseBusinessSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(
          NameSchema,
          v.description('Revised name of the business for this transaction.'),
          v.metadata({ examples: ['ChatApp Inc.'] }),
        ),
        tax_identifier: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(1024)),
          v.description(
            "Revised tax or VAT number for this transaction. You can't remove a valid tax or VAT number, only replace it with another valid one. Paddle automatically creates an adjustment to refund any tax where applicable.",
          ),
          v.metadata({ examples: ['AB0123456789'] }),
        ),
      }),
    ),
    v.description('Revised business information for this transaction.'),
  ),
  v.metadata({ ref: 'TransactionReviseBusiness' }),
)

export type TransactionReviseBusiness = v.InferOutput<typeof TransactionReviseBusinessSchema>

export const TransactionReviseAddressSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        first_line: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(1024)),
          v.description('Revised first line of the address for this transaction.'),
          v.metadata({ examples: ['3811 Ditmars Blvd'] }),
        ),
        second_line: v.pipe(
          v.union([v.string(), v.null()]),
          v.description('Revised second line of the address for this transaction.'),
        ),
        city: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(200)),
          v.description('Revised city of the address for this transaction.'),
          v.metadata({ examples: ['Astoria'] }),
        ),
        region: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(200)),
          v.description('Revised state, county, or region of the address for this transaction.'),
          v.metadata({ examples: ['NY'] }),
        ),
      }),
    ),
    v.description('Revised address information for this transaction.'),
  ),
  v.metadata({ ref: 'TransactionReviseAddress' }),
)

export type TransactionReviseAddress = v.InferOutput<typeof TransactionReviseAddressSchema>

export const TransactionReviseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        customer: v.pipe(
          TransactionReviseCustomerSchema,
          v.description('Revised customer information for this transaction.'),
        ),
        business: v.pipe(
          TransactionReviseBusinessSchema,
          v.description('Revised business information for this transaction.'),
        ),
        address: v.pipe(
          TransactionReviseAddressSchema,
          v.description('Revised address information for this transaction.'),
        ),
      }),
    ),
    v.description('Represents a customer information revision for a transaction.'),
  ),
  v.metadata({ ref: 'TransactionRevise' }),
)

export type TransactionRevise = v.InferOutput<typeof TransactionReviseSchema>

export const GetInvoicePdfSchema = v.pipe(
  v.object({ url: v.pipe(v.string(), v.description('URL of the requested resource.')) }),
  v.metadata({ ref: 'GetInvoicePdf' }),
)

export type GetInvoicePdf = v.InferOutput<typeof GetInvoicePdfSchema>

export const GetInvoicePdfResponseSchema = v.pipe(
  v.object({ meta: MetaSchema, data: GetInvoicePdfSchema }),
  v.metadata({ ref: 'GetInvoicePdfResponse' }),
)

export type GetInvoicePdfResponse = v.InferOutput<typeof GetInvoicePdfResponseSchema>

export const VerificationIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^slrvrf_[a-z\d]{26}$/)),
    v.description('Unique Paddle ID for this verification entity, prefixed with `slrvrf_`.'),
    v.metadata({ examples: ['slrvrf_01gjn16x6xxb6vkznqwfphthxb'] }),
  ),
  v.metadata({ ref: 'VerificationId' }),
)

export type VerificationId = v.InferOutput<typeof VerificationIdSchema>

export const VerificationStatusSchema = v.pipe(
  v.pipe(
    v.picklist([
      'pending',
      'in_progress',
      'in_review',
      'action_required',
      'completed',
      'failed',
      'canceled',
    ]),
    v.description('Overall status of the verification, derived from the status of its steps.'),
  ),
  v.metadata({ ref: 'VerificationStatus' }),
)

export type VerificationStatus = v.InferOutput<typeof VerificationStatusSchema>

export const VerificationStepIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^slrvrfstp_[a-z\d]{26}$/)),
    v.description(
      'Unique Paddle ID for this verification step entity, prefixed with `slrvrfstp_`.',
    ),
    v.metadata({ examples: ['slrvrfstp_01hksn4p20bgwhe1szzep44dmt'] }),
  ),
  v.metadata({ ref: 'VerificationStepId' }),
)

export type VerificationStepId = v.InferOutput<typeof VerificationStepIdSchema>

export const VerificationStepKeySchema = v.pipe(
  v.pipe(
    v.picklist([
      'account_setup',
      'domain_review',
      'business_identification',
      'identity_verification',
      'final_review',
      'automated_review',
    ]),
    v.description('Key of the verification step.'),
  ),
  v.metadata({ ref: 'VerificationStepKey' }),
)

export type VerificationStepKey = v.InferOutput<typeof VerificationStepKeySchema>

export const VerificationStepStatusSchema = v.pipe(
  v.pipe(
    v.picklist([
      'pending',
      'in_progress',
      'in_review',
      'action_required',
      'failed',
      'completed',
      'canceled',
    ]),
    v.description(
      'Status of the verification step.\n\nSteps are created as `pending` initially, then move through `in_progress` and `in_review` states as Paddle processes each step.',
    ),
  ),
  v.metadata({ ref: 'VerificationStepStatus' }),
)

export type VerificationStepStatus = v.InferOutput<typeof VerificationStepStatusSchema>

export const VerificationStepSchema = v.pipe(
  v.pipe(
    v.strictObject({
      id: v.pipe(VerificationStepIdSchema, v.metadata({ readOnly: true })),
      key: v.pipe(VerificationStepKeySchema, v.metadata({ readOnly: true })),
      status: v.pipe(VerificationStepStatusSchema, v.metadata({ readOnly: true })),
      expires_at: v.pipe(
        v.union([TimestampSchema, v.null()]),
        v.description(
          'RFC 3339 datetime string of when this step expires. `null` if this step never expires.',
        ),
        v.metadata({ readOnly: true }),
      ),
      created_at: v.pipe(CreatedAtSchema, v.metadata({ readOnly: true })),
      updated_at: v.pipe(UpdatedAtSchema, v.metadata({ readOnly: true })),
    }),
    v.description('Represents a verification step entity.'),
  ),
  v.metadata({ ref: 'VerificationStep' }),
)

export type VerificationStep = v.InferOutput<typeof VerificationStepSchema>

export const VerificationSchema = v.pipe(
  v.pipe(
    v.strictObject({
      id: v.pipe(VerificationIdSchema, v.metadata({ readOnly: true })),
      status: v.pipe(
        VerificationStatusSchema,
        v.description(
          'Overall status of the verification, derived from the status of its steps. `pending` until the first step exists.',
        ),
        v.metadata({ readOnly: true }),
      ),
      verification_type: v.pipe(
        VerificationTypeSchema,
        v.description(
          'Type of verification. An account has at most one `onboarding` verification.',
        ),
        v.metadata({ readOnly: true }),
      ),
      created_at: v.pipe(CreatedAtSchema, v.metadata({ readOnly: true })),
      updated_at: v.pipe(UpdatedAtSchema, v.metadata({ readOnly: true })),
      steps: v.pipe(
        v.array(VerificationStepSchema),
        v.description('Verification steps that make up this verification.'),
        v.metadata({ readOnly: true }),
      ),
    }),
    v.description('Represents a verification entity.'),
  ),
  v.metadata({ ref: 'Verification' }),
)

export type Verification = v.InferOutput<typeof VerificationSchema>

export const FilterIdParamParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => {
      if (typeof input !== 'string') return input
      const text = input
      return text === '' ? [] : text.split(',')
    }),
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.string()),
  ),
)
export const PaginationParamsAfterParamsSchema = resolver(v.string())
export const PaginationParamsPerPageParamsSchema = resolver(
  v.pipe(
    v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 200 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(200),
      ),
      '50',
    ),
    v.metadata({ default: 50 }),
  ),
)
export const ListAddressesQueryParamsOrderByParamsSchema = resolver(
  v.optional(v.string(), 'id[DESC]'),
)
export const DefaultStatusQueryParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => {
      if (typeof input !== 'string') return input
      const text = input
      return text === '' ? [] : text.split(',')
    }),
    v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(StatusQuerySchema),
      ),
      ['active'],
    ),
  ),
)
export const ListAddressesQueryParamsSearchParamsSchema = resolver(
  v.pipe(v.string(), v.maxCodePoints(100)),
)
export const CustomerIdPathParamParamsSchema = resolver(CustomerIdSchema)
export const SkipCountHeaderParamsSchema = resolver(v.string())
export const AddressIdPathParamParamsSchema = resolver(v.string())
export const ListAdjustmentsQueryParamsActionParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => {
      if (typeof input !== 'string') return input
      const text = input
      return text === '' ? [] : text.split(',')
    }),
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(AdjustmentActionQuerySchema),
  ),
)
export const ListAdjustmentsQueryParamsCustomerIdParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => {
      if (typeof input !== 'string') return input
      const text = input
      return text === '' ? [] : text.split(',')
    }),
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.string()),
  ),
)
export const ListAdjustmentsQueryParamsOrderByParamsSchema = resolver(
  v.optional(v.string(), 'id[DESC]'),
)
export const ListAdjustmentsQueryParamsPerPageParamsSchema = resolver(
  v.pipe(
    v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 50 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(50),
      ),
      '10',
    ),
    v.metadata({ default: 10 }),
  ),
)
export const ListAdjustmentsQueryParamsStatusParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => {
      if (typeof input !== 'string') return input
      const text = input
      return text === '' ? [] : text.split(',')
    }),
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(AdjustmentStatusQuerySchema),
  ),
)
export const ListAdjustmentsQueryParamsSubscriptionIdParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => {
      if (typeof input !== 'string') return input
      const text = input
      return text === '' ? [] : text.split(',')
    }),
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.string()),
  ),
)
export const ListAdjustmentsQueryParamsTransactionIdParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => {
      if (typeof input !== 'string') return input
      const text = input
      return text === '' ? [] : text.split(',')
    }),
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.string()),
  ),
)
export const AdjustmentIdPathParamParamsSchema = resolver(v.string())
export const GetCreditNoteParamsParamsSchema = resolver(v.optional(DispositionSchema, 'attachment'))
export const ListBusinessesQueryParamsOrderByParamsSchema = resolver(
  v.optional(v.string(), 'id[DESC]'),
)
export const ListBusinessesQueryParamsSearchParamsSchema = resolver(
  v.pipe(v.string(), v.maxCodePoints(100)),
)
export const BusinessIdPathParamParamsSchema = resolver(v.string())
export const ListCheckoutDomainsQueryParamsDomainParamsSchema = resolver(v.string())
export const ListCheckoutDomainsQueryParamsOrderByParamsSchema = resolver(
  v.optional(v.string(), 'id[DESC]'),
)
export const ListCheckoutDomainsQueryParamsStatusParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => {
      if (typeof input !== 'string') return input
      const text = input
      return text === '' ? [] : text.split(',')
    }),
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(CheckoutDomainApprovalStatusQuerySchema),
  ),
)
export const DomainIdPathParamParamsSchema = resolver(v.string())
export const ListClientTokensQueryParamsOrderByParamsSchema = resolver(
  v.optional(v.string(), 'id[DESC]'),
)
export const ListClientTokensQueryParamsStatusParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => {
      if (typeof input !== 'string') return input
      const text = input
      return text === '' ? [] : text.split(',')
    }),
    v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ClientTokensStatusQuerySchema),
      ),
      ['active'],
    ),
  ),
)
export const ClientTokenIdPathParamParamsSchema = resolver(v.string())
export const ListCustomersQueryParamsEmailParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => {
      if (typeof input !== 'string') return input
      const text = input
      return text === '' ? [] : text.split(',')
    }),
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.string()),
    v.maxLength(100),
  ),
)
export const ListCustomersQueryParamsOrderByParamsSchema = resolver(
  v.optional(v.string(), 'id[DESC]'),
)
export const ListCustomersQueryParamsSearchParamsSchema = resolver(
  v.pipe(v.string(), v.maxCodePoints(100)),
)
export const ListCreditBalancesQueryParamsParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => {
      if (typeof input !== 'string') return input
      const text = input
      return text === '' ? [] : text.split(',')
    }),
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.string()),
  ),
)
export const ListDiscountGroupsQueryParamsOrderByParamsSchema = resolver(
  v.optional(v.string(), 'id[DESC]'),
)
export const DiscountGroupIdPathParamParamsSchema = resolver(
  v.pipe(v.string(), v.regex(/^dsg_[a-z\d]{26}$/)),
)
export const DiscountIncludeQueryParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => {
      if (typeof input !== 'string') return input
      const text = input
      return text === '' ? [] : text.split(',')
    }),
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(DiscountIncludeEnumSchema),
  ),
)
export const ListDiscountsQueryParamsCodeParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => {
      if (typeof input !== 'string') return input
      const text = input
      return text === '' ? [] : text.split(',')
    }),
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.string()),
  ),
)
export const ListDiscountsQueryParamsOrderByParamsSchema = resolver(
  v.optional(v.string(), 'id[DESC]'),
)
export const DiscountStatusQueryParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => {
      if (typeof input !== 'string') return input
      const text = input
      return text === '' ? [] : text.split(',')
    }),
    v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(DiscountStatusQueryEnumSchema),
      ),
      ['active'],
    ),
  ),
)
export const DiscountModeQueryParamsSchema = resolver(DiscountModeQueryEnumSchema)
export const ListDiscountsQueryParamsDiscountGroupIdParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => {
      if (typeof input !== 'string') return input
      const text = input
      return text === '' ? [] : text.split(',')
    }),
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.string()),
  ),
)
export const DiscountIdPathParamParamsSchema = resolver(
  v.pipe(v.string(), v.regex(/^dsc_[a-z\d]{26}$/)),
)
export const ListEventsQueryParamsOrderByParamsSchema = resolver(v.optional(v.string(), 'id[DESC]'))
export const ListEventsQueryParamsEventTypeParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => {
      if (typeof input !== 'string') return input
      const text = input
      return text === '' ? [] : text.split(',')
    }),
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(EventTypeNameSchema),
  ),
)
export const ListEventsQueryParamsFilterParamsSchema = resolver(v.string())
export const ListEventsQueryParamsToParamsSchema = resolver(v.string())
export const ListEventsQueryParamsFromParamsSchema = resolver(v.string())
export const MetricsExploreEntitiesQueryParamsParamsSchema = resolver(MetricEntitySchema)
export const MetricsExploreQueryParamsParamsSchema = resolver(MetricsExploreCursorSchema)
export const MetricsQueryParamsFromParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
)
export const MetricsQueryParamsToParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
)
export const ListNotificationSettingsQueryParamsPerPageParamsSchema = resolver(
  v.pipe(
    v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 200 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(200),
      ),
      '200',
    ),
    v.metadata({ default: 200 }),
  ),
)
export const ListNotificationSettingsQueryParamsOrderByParamsSchema = resolver(
  v.optional(v.string(), 'id[DESC]'),
)
export const ListNotificationSettingsQueryParamsActiveParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const ListNotificationSettingsQueryParamsTrafficSourceParamsSchema = resolver(
  NotificationSettingTrafficSourceSchema,
)
export const NotificationSettingIdPathParamParamsSchema = resolver(v.string())
export const ListNotificationsQueryParamsNotificationSettingIdParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => {
      if (typeof input !== 'string') return input
      const text = input
      return text === '' ? [] : text.split(',')
    }),
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.string()),
  ),
)
export const ListNotificationsQueryParamsOrderByParamsSchema = resolver(
  v.optional(v.string(), 'id[DESC]'),
)
export const ListNotificationsQueryParamsSearchParamsSchema = resolver(
  v.pipe(v.string(), v.maxCodePoints(100)),
)
export const NotificationStatusQueryParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => {
      if (typeof input !== 'string') return input
      const text = input
      return text === '' ? [] : text.split(',')
    }),
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(NotificationStatusQueryEnumSchema),
  ),
)
export const ListNotificationsQueryParamsFilterParamsSchema = resolver(v.string())
export const ListNotificationsQueryParamsToParamsSchema = resolver(v.string())
export const ListNotificationsQueryParamsFromParamsSchema = resolver(v.string())
export const NotificationIdPathParamParamsSchema = resolver(v.string())
export const ListCustomerPaymentMethodsQueryParamsAddressIdParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => {
      if (typeof input !== 'string') return input
      const text = input
      return text === '' ? [] : text.split(',')
    }),
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.string()),
  ),
)
export const ListCustomerPaymentMethodsQueryParamsOrderByParamsSchema = resolver(
  v.optional(v.string(), 'id[DESC]'),
)
export const ListCustomerPaymentMethodsQueryParamsSupportsCheckoutParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const PaymentMethodIdPathParamParamsSchema = resolver(v.string())
export const PriceListIncludeQueryParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => {
      if (typeof input !== 'string') return input
      const text = input
      return text === '' ? [] : text.split(',')
    }),
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(PriceListIncludeEnumSchema),
  ),
)
export const ListPricesQueryParamsOrderByParamsSchema = resolver(v.optional(v.string(), 'id[DESC]'))
export const ListPricesQueryParamsProductIdParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => {
      if (typeof input !== 'string') return input
      const text = input
      return text === '' ? [] : text.split(',')
    }),
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.string()),
  ),
)
export const ListPricesQueryParamsRecurringParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const ListPricesQueryParamsPriceBillingCycleIntervalParamsSchema =
  resolver(DurationIntervalSchema)
export const ListPricesQueryParamsPriceBillingCycleFrequencyParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer', minimum: 1 }),
    v.transform((input) => Number(input)),
    v.number(),
    v.safeInteger(),
    v.minValue(1),
  ),
)
export const CatalogTypeQueryParamsSchema = resolver(CatalogTypeQueryEnumSchema)
export const PriceIncludeQueryParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => {
      if (typeof input !== 'string') return input
      const text = input
      return text === '' ? [] : text.split(',')
    }),
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(PriceIncludeEnumSchema),
  ),
)
export const PriceIdPathParamParamsSchema = resolver(v.string())
export const ProductIncludeQueryParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => {
      if (typeof input !== 'string') return input
      const text = input
      return text === '' ? [] : text.split(',')
    }),
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(ProductIncludeEnumSchema),
  ),
)
export const ListProductsQueryParamsOrderByParamsSchema = resolver(
  v.optional(v.string(), 'id[DESC]'),
)
export const TaxCategoryQueryParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => {
      if (typeof input !== 'string') return input
      const text = input
      return text === '' ? [] : text.split(',')
    }),
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(TaxCategoryQueryEnumSchema),
  ),
)
export const ProductIdPathParamParamsSchema = resolver(v.string())
export const ListReportsQueryParamsOrderByParamsSchema = resolver(
  v.optional(v.string(), 'id[DESC]'),
)
export const ReportStatusQueryParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => {
      if (typeof input !== 'string') return input
      const text = input
      return text === '' ? [] : text.split(',')
    }),
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(ReportStatusQueryEnumSchema),
  ),
)
export const ReportIdPathParamParamsSchema = resolver(v.string())
export const ListSimulationsQueryParamsNotificationSettingIdParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => {
      if (typeof input !== 'string') return input
      const text = input
      return text === '' ? [] : text.split(',')
    }),
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.string()),
  ),
)
export const ListSimulationsQueryParamsOrderByParamsSchema = resolver(
  v.optional(v.string(), 'id[DESC]'),
)
export const SimulationIdPathParamParamsSchema = resolver(v.string())
export const SimulationsRunIncludeQueryParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => {
      if (typeof input !== 'string') return input
      const text = input
      return text === '' ? [] : text.split(',')
    }),
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(SimulationsRunIncludeEnumSchema),
  ),
)
export const ListSimulationRunsQueryParamsOrderByParamsSchema = resolver(
  v.optional(v.string(), 'id[DESC]'),
)
export const SimulationRunIdPathParamParamsSchema = resolver(v.string())
export const ListSimulationEventsQueryParamsOrderByParamsSchema = resolver(
  v.optional(v.string(), 'id[DESC]'),
)
export const SimulationEventIdPathParamParamsSchema = resolver(v.string())
export const ListSubscriptionHistoryQueryParamsActionParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => {
      if (typeof input !== 'string') return input
      const text = input
      return text === '' ? [] : text.split(',')
    }),
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(SubscriptionHistoryActionQuerySchema),
  ),
)
export const ListSubscriptionHistoryQueryParamsSourceParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => {
      if (typeof input !== 'string') return input
      const text = input
      return text === '' ? [] : text.split(',')
    }),
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(SubscriptionHistorySourceQuerySchema),
  ),
)
export const ListSubscriptionHistoryQueryParamsActorTypeParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => {
      if (typeof input !== 'string') return input
      const text = input
      return text === '' ? [] : text.split(',')
    }),
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(SubscriptionHistoryActorTypeQuerySchema),
  ),
)
export const ListSubscriptionHistoryQueryParamsActorIdParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => {
      if (typeof input !== 'string') return input
      const text = input
      return text === '' ? [] : text.split(',')
    }),
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.string()),
  ),
)
export const ListSubscriptionHistoryQueryParamsReasonParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => {
      if (typeof input !== 'string') return input
      const text = input
      return text === '' ? [] : text.split(',')
    }),
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(SubscriptionHistoryReasonQuerySchema),
  ),
)
export const ListSubscriptionHistoryQueryParamsOccurredAtParamsSchema = resolver(v.string())
export const ListSubscriptionHistoryQueryParamsOrderByParamsSchema = resolver(
  v.optional(v.string(), 'id[DESC]'),
)
export const ListSubscriptionsQueryParamsAddressIdParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => {
      if (typeof input !== 'string') return input
      const text = input
      return text === '' ? [] : text.split(',')
    }),
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.string()),
  ),
)
export const ListSubscriptionsQueryParamsCollectionModeParamsSchema =
  resolver(CollectionModeQuerySchema)
export const ListSubscriptionsQueryParamsCustomerIdParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => {
      if (typeof input !== 'string') return input
      const text = input
      return text === '' ? [] : text.split(',')
    }),
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.string()),
  ),
)
export const ListSubscriptionsQueryParamsOrderByParamsSchema = resolver(
  v.optional(v.string(), 'id[DESC]'),
)
export const ListSubscriptionsQueryParamsPriceIdParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => {
      if (typeof input !== 'string') return input
      const text = input
      return text === '' ? [] : text.split(',')
    }),
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.string()),
  ),
)
export const ListSubscriptionsQueryParamsScheduledChangeActionParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => {
      if (typeof input !== 'string') return input
      const text = input
      return text === '' ? [] : text.split(',')
    }),
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(ScheduledChangeActionQuerySchema),
  ),
)
export const ListSubscriptionsQueryParamsNextBilledAtParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => (input === 'null' ? null : input)),
    v.nullable(
      v.union([
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.null(),
        ),
      ]),
    ),
  ),
)
export const ListSubscriptionsQueryParamsStatusParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => {
      if (typeof input !== 'string') return input
      const text = input
      return text === '' ? [] : text.split(',')
    }),
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(SubscriptionStatusQuerySchema),
  ),
)
export const SubscriptionIncludeQueryParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => {
      if (typeof input !== 'string') return input
      const text = input
      return text === '' ? [] : text.split(',')
    }),
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(SubscriptionIncludeEnumSchema),
  ),
)
export const SubscriptionIdPathParamParamsSchema = resolver(v.string())
export const TransactionIdPathParamParamsSchema = resolver(v.string())
export const BaseTransactionParamsParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => {
      if (typeof input !== 'string') return input
      const text = input
      return text === '' ? [] : text.split(',')
    }),
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(TransactionIncludeQuerySchema),
  ),
)
export const ListTransactionsQueryParamsBilledAtParamsSchema = resolver(v.string())
export const ListTransactionsQueryParamsCollectionModeParamsSchema = resolver(CollectionModeSchema)
export const ListTransactionsQueryParamsCreatedAtParamsSchema = resolver(v.string())
export const ListTransactionsQueryParamsCustomerIdParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => {
      if (typeof input !== 'string') return input
      const text = input
      return text === '' ? [] : text.split(',')
    }),
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.string()),
  ),
)
export const ListTransactionsQueryParamsInvoiceNumberParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => {
      if (typeof input !== 'string') return input
      const text = input
      return text === '' ? [] : text.split(',')
    }),
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.string()),
  ),
)
export const ListTransactionsQueryParamsOriginParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => {
      if (typeof input !== 'string') return input
      const text = input
      return text === '' ? [] : text.split(',')
    }),
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(TransactionOriginQuerySchema),
  ),
)
export const ListTransactionsQueryParamsOrderByParamsSchema = resolver(
  v.optional(v.string(), 'id[DESC]'),
)
export const ListTransactionsQueryParamsStatusParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => {
      if (typeof input !== 'string') return input
      const text = input
      return text === '' ? [] : text.split(',')
    }),
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(TransactionStatusQuerySchema),
  ),
)
export const ListTransactionsQueryParamsSubscriptionIdParamsSchema = resolver(
  v.pipe(
    v.unknown(),
    v.transform((input) => (input === 'null' ? null : input)),
    v.nullable(
      v.union([
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.null(),
        ),
      ]),
    ),
  ),
)
export const ListTransactionsQueryParamsPerPageParamsSchema = resolver(
  v.pipe(
    v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', maximum: 30 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.maxValue(30),
      ),
      '30',
    ),
    v.metadata({ default: 30 }),
  ),
)
export const ListTransactionsQueryParamsUpdatedAtParamsSchema = resolver(v.string())
export const GetInvoicePdfParamsParamsSchema = resolver(v.optional(DispositionSchema, 'attachment'))
export const ListVerificationsQueryParamsVerificationTypeParamsSchema =
  resolver(VerificationTypeSchema)
export const ListVerificationsQueryParamsOrderByParamsSchema = resolver(
  v.optional(v.string(), 'id[DESC]'),
)
export const PaddleSignatureHeaderParamsSchema = resolver(v.string())

export const BearerAuthSecurityScheme = {
  type: 'http',
  scheme: 'Bearer',
  description:
    'Requests are authenticated with API keys. Provide your API key as a Bearer token in the Authorization header.\n\nAPI keys are assigned permissions, granting them access to entities and operations.\nEach endpoint may require one or more permissions, defined with the `x-permissions` extension.\nValues for include parameters may require specific permissions as defined in the `x-enum-permissions` extension.\nSee all available permissions in the apikey-permission schema or [documentation](https://developer.paddle.com/api-reference/about/permissions).\n\nGet an API key and select the permissions you need from the Paddle dashboard under [Paddle > My account > Settings > Authentication](https://vendors.paddle.com/settings/authentication).',
}
