import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const RequestIdSchema = z
  .string()
  .meta({
    description:
      'Unique ID for the request relating to this response. Provide this when contacting Paddle support about a specific request.',
    examples: ['b15ec92e-8688-40d4-a04d-f44cbec93355'],
  })
  .meta({ ref: 'RequestId' })

export type RequestId = z.infer<typeof RequestIdSchema>

export const AccountIdSchema = z
  .string()
  .regex(/^slr_[a-z\d]{26}$/)
  .meta({
    description: 'Unique Paddle ID for this account, prefixed with `slr_`.',
    examples: ['slr_01k1e8w9df9pz73s399svdkxtg'],
  })
  .meta({ ref: 'AccountId' })

export type AccountId = z.infer<typeof AccountIdSchema>

export const EmailSchema = z
  .email()
  .min(1)
  .max(320)
  .meta({ description: 'Email address for this entity.', examples: ['test@paddle.com'] })
  .meta({ ref: 'Email' })

export type Email = z.infer<typeof EmailSchema>

export const AccountDetailsSchema = z
  .object({
    id: AccountIdSchema.meta({
      description: 'Unique Paddle ID for this account, prefixed with `slr_`.',
      readOnly: true,
    }),
    legacy_id: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'Numeric ID for this account. Include this value when contacting Paddle support. Use `id` to identify this account programmatically.',
        readOnly: true,
      }),
    legal_name: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'Registered legal name of the business that operates this account. Shown at checkout. Only Paddle can change this, so contact Paddle support to update it.',
      }),
    display_name: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'Name shown to customers on invoices, receipts, and in the Paddle customer portal. Only Paddle can change this, so contact Paddle support to update it.',
      }),
    website: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'Website for the product or service sold through this account. Only Paddle can change this, so contact Paddle support to update it.',
      }),
    email: z
      .union([EmailSchema, z.null()])
      .meta({
        description:
          'Contact email address for this account. Paddle uses it for account and payout correspondence, and it may be shown to customers as a support contact.',
      }),
  })
  .meta({ description: 'Represents the business identity of an account.' })
  .meta({ ref: 'AccountDetails' })

export type AccountDetails = z.infer<typeof AccountDetailsSchema>

export const MetaSchema = z
  .object({
    request_id: z
      .string()
      .meta({
        description:
          'Unique ID for the request relating to this response. Provide this when contacting Paddle support about a specific request.',
        examples: ['b15ec92e-8688-40d4-a04d-f44cbec93355'],
        readOnly: true,
      }),
  })
  .meta({ description: 'Information about this response.' })
  .meta({ ref: 'Meta' })

export type Meta = z.infer<typeof MetaSchema>

export const ErrorResponseTypeSchema = z
  .enum(['request_error', 'api_error'])
  .meta({ description: 'Represents an error.' })
  .meta({ ref: 'ErrorResponseType' })

export type ErrorResponseType = z.infer<typeof ErrorResponseTypeSchema>

export const ErrorItemSchema = z
  .strictObject({
    field: z
      .string()
      .meta({
        description: 'Field where validation error occurred.',
        examples: ['image_url', 'name'],
      }),
    message: z
      .string()
      .meta({
        description: 'Information about how the field failed validation.',
        examples: [
          'must be a valid image',
          'max length of 200 exceeded, provided value length 220',
        ],
      }),
  })
  .meta({ ref: 'ErrorItem' })

export type ErrorItem = z.infer<typeof ErrorItemSchema>

export const ApiErrorSchema = z
  .strictObject({
    type: ErrorResponseTypeSchema.meta({ description: 'Type of error encountered.' }),
    code: z
      .string()
      .meta({
        description:
          'Short snake case string that describes this error. Use to search the error reference.',
        examples: ['not_found'],
      }),
    detail: z
      .string()
      .meta({
        description: 'Some information about what went wrong as a human-readable string.',
        examples: ['Entity pro_01gsz97mq9pa4fkyy0wqenepkz not found'],
      }),
    documentation_url: z
      .url()
      .meta({
        description: 'Link to a page in the error reference for this specific error.',
        examples: ['https://developer.paddle.com/errors/shared/not_found'],
      }),
    errors: z
      .array(ErrorItemSchema)
      .meta({
        description: "List of validation errors. Only returned when there's a validation error.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents an error.' })
  .meta({ ref: 'ApiError' })

export type ApiError = z.infer<typeof ApiErrorSchema>

export const ErrorResponseSchema = z
  .object({ error: ApiErrorSchema.meta({ description: 'Represents an error.' }), meta: MetaSchema })
  .meta({
    description:
      'An error occurred. Check the `type`, `code`, and `detail` in the returned error object for more information.\n\nValidation errors include an array of `errors` with information about which fields failed validation.',
  })
  .meta({ ref: 'ErrorResponse' })

export type ErrorResponse = z.infer<typeof ErrorResponseSchema>

export const AccountDetailsUpdateSchema = z
  .strictObject({
    email: EmailSchema.meta({
      description:
        "Contact email address for this account. Must be unique across Paddle accounts, so a value already in use returns an `account_email_conflict` error. You can't clear it, because Paddle uses it for account and payout correspondence.",
    }).exactOptional(),
  })
  .meta({ description: 'Represents the business identity of your account when updating it.' })
  .meta({ ref: 'AccountDetailsUpdate' })

export type AccountDetailsUpdate = z.infer<typeof AccountDetailsUpdateSchema>

export const CreatedAtSchema = z.iso
  .datetime({ offset: true })
  .meta({
    description:
      'RFC 3339 datetime string of when this entity was created. Set automatically by Paddle.',
    examples: ['2024-10-12T07:20:50.52Z'],
    readOnly: true,
  })
  .meta({ ref: 'CreatedAt' })

export type CreatedAt = z.infer<typeof CreatedAtSchema>

export const UpdatedAtSchema = z.iso
  .datetime({ offset: true })
  .meta({
    description:
      'RFC 3339 datetime string of when this entity was updated. Set automatically by Paddle.',
    examples: ['2024-10-13T07:20:50.52Z'],
    readOnly: true,
  })
  .meta({ ref: 'UpdatedAt' })

export type UpdatedAt = z.infer<typeof UpdatedAtSchema>

export const CountryCodeSupportedSchema = z
  .enum([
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
  ])
  .meta({
    description:
      "Two-letter code for a country that Paddle supports sales to. Typically an ISO 3166-1 alpha-2 code, though Paddle uses a small number of codes that ISO doesn't currently assign.",
  })
  .meta({ ref: 'CountryCodeSupported' })

export type CountryCodeSupported = z.infer<typeof CountryCodeSupportedSchema>

export const CountryCodeNonSupportedSchema = z
  .enum([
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
  ])
  .meta({
    description:
      "Two-letter code for a country that Paddle doesn't support sales to. Typically an ISO 3166-1 alpha-2 code, though Paddle uses a small number of codes that ISO doesn't currently assign.",
  })
  .meta({ ref: 'CountryCodeNonSupported' })

export type CountryCodeNonSupported = z.infer<typeof CountryCodeNonSupportedSchema>

export const CountryCodeSchema = z
  .xor([CountryCodeSupportedSchema, CountryCodeNonSupportedSchema])
  .meta({ ref: 'CountryCode' })

export type CountryCode = z.infer<typeof CountryCodeSchema>

export const NameSchema = z
  .string()
  .max(1024)
  .meta({ description: 'Full name.' })
  .meta({ ref: 'Name' })

export type Name = z.infer<typeof NameSchema>

export const AddressIdSchema = z
  .string()
  .regex(/^add_[a-z\d]{26}$/)
  .meta({
    description: 'Unique Paddle ID for this address entity, prefixed with `add_`.',
    examples: ['add_01gm302t81w94gyjpjpqypkzkf'],
  })
  .meta({ ref: 'AddressId' })

export type AddressId = z.infer<typeof AddressIdSchema>

export const CustomDataSchema = z
  .looseObject({})
  .refine((val) => Object.values(val).every((value) => z.any().safeParse(value).success))
  .meta({
    description: 'Your own structured key-value data.',
    examples: [{ customer_reference_id: 'abcd1234' }],
  })
  .meta({ ref: 'CustomData' })

export type CustomData = z.infer<typeof CustomDataSchema>

export const ExternalIdSchema = z
  .string()
  .min(1)
  .max(200)
  .meta({
    description:
      'Reference or identifier for this entity from the provider where it was imported from.',
    examples: ['9b95b0b8-e10f-441a-862e-1936a6d818ab'],
    readOnly: true,
  })
  .meta({ ref: 'ExternalId' })

export type ExternalId = z.infer<typeof ExternalIdSchema>

export const ImportMetaSchema = z
  .object({
    external_id: z.union([ExternalIdSchema, z.null()]).exactOptional(),
    imported_from: z
      .string()
      .min(1)
      .max(200)
      .meta({
        description: 'Name of the platform or provider where this entity was imported from.',
        examples: ['paddle_classic'],
      }),
  })
  .meta({
    description: 'Import information for this entity. `null` if this entity is not imported.',
  })
  .meta({ ref: 'ImportMeta' })

export type ImportMeta = z.infer<typeof ImportMetaSchema>

export const AddressCreateSchema = z
  .strictObject({
    id: AddressIdSchema.meta({ readOnly: true }).exactOptional(),
    description: z
      .union([z.string(), z.null()])
      .meta({ description: 'Memorable description for this address.', examples: ['Paddle.com'] })
      .exactOptional(),
    first_line: z
      .union([z.string(), z.null()])
      .meta({ description: 'First line of this address.', examples: ['3811 Ditmars Blvd'] })
      .exactOptional(),
    second_line: z
      .union([z.string(), z.null()])
      .meta({ description: 'Second line of this address.' })
      .exactOptional(),
    city: z
      .union([z.string(), z.null()])
      .meta({ description: 'City of this address.', examples: ['Astoria'] })
      .exactOptional(),
    postal_code: z
      .union([z.string(), z.null()])
      .meta({
        description: 'ZIP or postal code of this address. Required for some countries.',
        examples: ['11105-1803'],
      })
      .exactOptional(),
    region: z
      .union([z.string(), z.null()])
      .meta({ description: 'State, county, or region of this address.', examples: ['NY'] })
      .exactOptional(),
    country_code: CountryCodeSchema.meta({
      description: 'Supported two-letter ISO 3166-1 alpha-2 country code for this address.',
    }),
    custom_data: z
      .union([CustomDataSchema, z.null()])
      .meta({ description: 'Your own structured key-value data.' })
      .exactOptional(),
    import_meta: z
      .union([ImportMetaSchema, z.null()])
      .meta({
        description: 'Import information for this entity. `null` if this entity is not imported.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents an address entity when creating addresses.' })
  .meta({ ref: 'AddressCreate' })

export type AddressCreate = z.infer<typeof AddressCreateSchema>

export const CustomerIdSchema = z
  .string()
  .regex(/^ctm_[a-z\d]{26}$/)
  .meta({
    description: 'Unique Paddle ID for this customer entity, prefixed with `ctm_`.',
    examples: ['ctm_01grnn4zta5a1mf02jjze7y2ys'],
  })
  .meta({ ref: 'CustomerId' })

export type CustomerId = z.infer<typeof CustomerIdSchema>

export const AddressDescriptionSchema = z
  .string()
  .max(1024)
  .meta({ description: 'Memorable description for this address.', examples: ['Paddle.com'] })
  .meta({ ref: 'AddressDescription' })

export type AddressDescription = z.infer<typeof AddressDescriptionSchema>

export const AddressFirstLineSchema = z
  .string()
  .max(1024)
  .meta({ description: 'First line of this address.', examples: ['3811 Ditmars Blvd'] })
  .meta({ ref: 'AddressFirstLine' })

export type AddressFirstLine = z.infer<typeof AddressFirstLineSchema>

export const AddressSecondLineSchema = z
  .string()
  .max(1024)
  .meta({ description: 'Second line of this address.' })
  .meta({ ref: 'AddressSecondLine' })

export type AddressSecondLine = z.infer<typeof AddressSecondLineSchema>

export const AddressCitySchema = z
  .string()
  .max(200)
  .meta({ description: 'City of this address.', examples: ['Astoria'] })
  .meta({ ref: 'AddressCity' })

export type AddressCity = z.infer<typeof AddressCitySchema>

export const AddressPostalCodeSchema = z
  .string()
  .max(200)
  .meta({
    description: 'ZIP or postal code of this address. Required for some countries.',
    examples: ['11105-1803'],
  })
  .meta({ ref: 'AddressPostalCode' })

export type AddressPostalCode = z.infer<typeof AddressPostalCodeSchema>

export const AddressRegionSchema = z
  .string()
  .max(200)
  .meta({ description: 'State, county, or region of this address.', examples: ['NY'] })
  .meta({ ref: 'AddressRegion' })

export type AddressRegion = z.infer<typeof AddressRegionSchema>

export const StatusSchema = z
  .enum(['active', 'archived'])
  .meta({ description: 'Whether this entity can be used in Paddle.' })
  .meta({ ref: 'Status' })

export type Status = z.infer<typeof StatusSchema>

export const AddressSchema = z
  .object({
    id: AddressIdSchema.meta({ readOnly: true }),
    customer_id: CustomerIdSchema.meta({
      description: 'Paddle ID for the customer related to this address, prefixed with `ctm_`.',
      readOnly: true,
    }),
    description: z.union([AddressDescriptionSchema, z.null()]),
    first_line: z.union([AddressFirstLineSchema, z.null()]),
    second_line: z.union([AddressSecondLineSchema, z.null()]),
    city: z.union([AddressCitySchema, z.null()]),
    postal_code: z.union([AddressPostalCodeSchema, z.null()]),
    region: z.union([AddressRegionSchema, z.null()]),
    country_code: CountryCodeSchema.meta({
      description: 'Supported two-letter ISO 3166-1 alpha-2 country code for this address.',
    }),
    custom_data: z
      .union([CustomDataSchema, z.null()])
      .meta({ description: 'Your own structured key-value data.' }),
    status: StatusSchema.default('active'),
    created_at: CreatedAtSchema.meta({ readOnly: true }),
    updated_at: UpdatedAtSchema.meta({ readOnly: true }),
    import_meta: z.union([ImportMetaSchema, z.null()]),
  })
  .meta({ description: 'Represents an address entity.' })
  .meta({ ref: 'Address' })

export type Address = z.infer<typeof AddressSchema>

export const StatusQuerySchema = z
  .enum(['active', 'archived'])
  .meta({ description: 'Whether this entity can be used in Paddle.' })
  .meta({ ref: 'StatusQuery' })

export type StatusQuery = z.infer<typeof StatusQuerySchema>

export const PaginationSchema = z
  .object({
    per_page: z
      .int()
      .meta({
        description:
          'Number of entities per page for this response. May differ from the number requested if the requested number is greater than the maximum.',
        readOnly: true,
      }),
    next: z
      .url()
      .meta({
        description:
          'URL containing the query parameters of the original request, along with the `after` parameter that marks the starting point of the next page. Always returned, even if `has_more` is `false`.',
        readOnly: true,
      }),
    has_more: z
      .boolean()
      .meta({ description: 'Whether this response has another page.', readOnly: true }),
    estimated_total: z
      .int()
      .meta({
        description:
          "Estimated number of entities for this response.\n\nFor datasets with 100,000 or fewer matches, returns the exact count. For datasets with more than 100,000 matches, returns `100001` to indicate that more than 100,000 entities match. Returns `-1` when counting is skipped or couldn't be calculated.\n\nUse `has_more` and `next` to page through all results rather than relying on `estimated_total` for an exact count.",
        examples: [999],
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Keys used for working with paginated results.' })
  .meta({ ref: 'Pagination' })

export type Pagination = z.infer<typeof PaginationSchema>

export const PaginatedMetaSchema = z
  .object({
    request_id: z
      .string()
      .meta({
        description:
          'Unique ID for the request relating to this response. Provide this when contacting Paddle support about a specific request.',
        examples: ['b15ec92e-8688-40d4-a04d-f44cbec93355'],
        readOnly: true,
      }),
    pagination: PaginationSchema,
  })
  .meta({ description: 'Information about this response.' })
  .meta({ ref: 'PaginatedMeta' })

export type PaginatedMeta = z.infer<typeof PaginatedMetaSchema>

export const AddressUpdateSchema = z
  .strictObject({
    description: z
      .union([z.string(), z.null()])
      .meta({ description: 'Memorable description for this address.', examples: ['Paddle.com'] })
      .exactOptional(),
    first_line: z
      .union([z.string(), z.null()])
      .meta({ description: 'First line of this address.', examples: ['3811 Ditmars Blvd'] })
      .exactOptional(),
    second_line: z
      .union([z.string(), z.null()])
      .meta({ description: 'Second line of this address.' })
      .exactOptional(),
    city: z
      .union([z.string(), z.null()])
      .meta({ description: 'City of this address.', examples: ['Astoria'] })
      .exactOptional(),
    postal_code: z
      .union([z.string(), z.null()])
      .meta({
        description: 'ZIP or postal code of this address. Required for some countries.',
        examples: ['11105-1803'],
      })
      .exactOptional(),
    region: z
      .union([z.string(), z.null()])
      .meta({ description: 'State, county, or region of this address.', examples: ['NY'] })
      .exactOptional(),
    country_code: CountryCodeSchema.meta({
      description: 'Supported two-letter ISO 3166-1 alpha-2 country code for this address.',
    }).exactOptional(),
    custom_data: z
      .union([CustomDataSchema, z.null()])
      .meta({ description: 'Your own structured key-value data.' })
      .exactOptional(),
    status: StatusSchema.exactOptional(),
  })
  .meta({ description: 'Represents an address entity when updating addresses.' })
  .meta({ ref: 'AddressUpdate' })

export type AddressUpdate = z.infer<typeof AddressUpdateSchema>

export const AdjustmentIdSchema = z
  .string()
  .regex(/^adj_[a-z\d]{26}$/)
  .meta({
    description: 'Unique Paddle ID for this adjustment entity, prefixed with `adj_`.',
    examples: ['adj_01gya6twkp8y0tv1e19rsgst9m'],
  })
  .meta({ ref: 'AdjustmentId' })

export type AdjustmentId = z.infer<typeof AdjustmentIdSchema>

export const AdjustmentActionSchema = z
  .enum([
    'credit',
    'refund',
    'chargeback',
    'chargeback_reverse',
    'chargeback_warning',
    'chargeback_warning_reverse',
    'credit_reverse',
  ])
  .meta({ description: 'How this adjustment impacts the related transaction.' })
  .meta({ ref: 'AdjustmentAction' })

export type AdjustmentAction = z.infer<typeof AdjustmentActionSchema>

export const AdjustmentTypeSchema = z
  .enum(['full', 'partial'])
  .meta({
    description:
      'Type of adjustment. Use `full` to adjust the grand total for the related transaction. Include an `items` array when creating a `partial` adjustment. If omitted, defaults to `partial`.',
    examples: ['partial'],
  })
  .meta({ ref: 'AdjustmentType' })

export type AdjustmentType = z.infer<typeof AdjustmentTypeSchema>

export const TransactionIdSchema = z
  .string()
  .regex(/^txn_[a-z\d]{26}$/)
  .meta({
    description: 'Unique Paddle ID for this transaction entity, prefixed with `txn_`.',
    examples: ['txn_01h04vsbhqc62t8hmd4z3b578c'],
  })
  .meta({ ref: 'TransactionId' })

export type TransactionId = z.infer<typeof TransactionIdSchema>

export const SubscriptionIdSchema = z
  .string()
  .regex(/^sub_[a-z\d]{26}$/)
  .meta({
    description: 'Unique Paddle ID for this subscription entity, prefixed with `sub_`.',
    examples: ['sub_01h04vsc0qhwtsbsxh3422wjs4'],
  })
  .meta({ ref: 'SubscriptionId' })

export type SubscriptionId = z.infer<typeof SubscriptionIdSchema>

export const CurrencyCodeSchema = z
  .enum([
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
  ])
  .meta({ description: 'Supported three-letter ISO 4217 currency code.' })
  .meta({ ref: 'CurrencyCode' })

export type CurrencyCode = z.infer<typeof CurrencyCodeSchema>

export const AdjustmentStatusSchema = z
  .enum(['pending_approval', 'approved', 'rejected', 'reversed'])
  .meta({
    description:
      "Status of this adjustment. Set automatically by Paddle.\n\nMost refunds for live accounts are created with the status of `pending_approval` until reviewed by Paddle, but some are automatically approved. For sandbox accounts, Paddle automatically approves refunds every ten minutes.\n\nCredit adjustments don't require approval from Paddle, so they're created as `approved`.",
  })
  .meta({ ref: 'AdjustmentStatus' })

export type AdjustmentStatus = z.infer<typeof AdjustmentStatusSchema>

export const AdjustmentItemIdSchema = z
  .string()
  .regex(/^adjitm_[a-z\d]{26}$/)
  .meta({
    description: 'Unique Paddle ID for this adjustment item, prefixed with `adjitm_`.',
    examples: ['adjitm_01gw4rs4kex0prncwfne87ft8x'],
  })
  .meta({ ref: 'AdjustmentItemId' })

export type AdjustmentItemId = z.infer<typeof AdjustmentItemIdSchema>

export const TransactionItemIdSchema = z
  .string()
  .regex(/^txnitm_[a-z\d]{26}$/)
  .meta({
    description:
      'Unique Paddle ID for this transaction item, prefixed with `txnitm_`. Used when working with [adjustments](https://developer.paddle.com/build/transactions/create-transaction-adjustments).',
    examples: ['txnitm_01gm302t81w94gyjpjpqypkzkf'],
  })
  .meta({ ref: 'TransactionItemId' })

export type TransactionItemId = z.infer<typeof TransactionItemIdSchema>

export const AdjustmentItemTypeSchema = z
  .enum(['full', 'partial', 'tax', 'proration'])
  .meta({
    description:
      'Type of adjustment for this transaction item. `tax` adjustments are automatically created by Paddle.\nInclude `amount` when creating a `partial` adjustment.',
    examples: ['full'],
  })
  .meta({ ref: 'AdjustmentItemType' })

export type AdjustmentItemType = z.infer<typeof AdjustmentItemTypeSchema>

export const TimestampSchema = z.iso
  .datetime({ offset: true })
  .meta({ description: 'RFC 3339 datetime string.', examples: ['2024-10-12T07:20:50.52Z'] })
  .meta({ ref: 'Timestamp' })

export type Timestamp = z.infer<typeof TimestampSchema>

export const TimePeriodSchema = z
  .object({
    starts_at: TimestampSchema.meta({
      description: 'RFC 3339 datetime string of when this period starts.',
    }),
    ends_at: TimestampSchema.meta({
      description: 'RFC 3339 datetime string of when this period ends.',
    }),
  })
  .meta({ ref: 'TimePeriod' })

export type TimePeriod = z.infer<typeof TimePeriodSchema>

export const TransactionItemProrationSchema = z
  .object({
    rate: z.string().meta({ description: 'Rate used to calculate proration.' }),
    billing_period: TimePeriodSchema.meta({
      description: 'Billing period that proration is based on.',
    }),
  })
  .meta({
    description:
      'How proration was calculated for this item. Populated when a transaction is created from a subscription change, where `proration_billing_mode` was `prorated_immediately` or `prorated_next_billing_period`. Set automatically by Paddle.',
    readOnly: true,
  })
  .meta({ ref: 'TransactionItemProration' })

export type TransactionItemProration = z.infer<typeof TransactionItemProrationSchema>

export const AdjustmentItemTotalsSchema = z
  .object({
    subtotal: z
      .string()
      .meta({ description: 'Amount multiplied by quantity.', examples: ['15000'], readOnly: true }),
    tax: z
      .string()
      .meta({ description: 'Total tax on the subtotal.', examples: ['1500'], readOnly: true }),
    total: z
      .string()
      .meta({ description: 'Total after tax.', examples: ['16500'], readOnly: true }),
  })
  .meta({ description: 'Breakdown of the total for an adjustment item.', readOnly: true })
  .meta({ ref: 'AdjustmentItemTotals' })

export type AdjustmentItemTotals = z.infer<typeof AdjustmentItemTotalsSchema>

export const AdjustmentTotalsSchema = z
  .object({
    subtotal: z
      .string()
      .meta({
        description: 'Total before tax. For tax adjustments, the value is 0.',
        examples: ['15000'],
        readOnly: true,
      }),
    tax: z
      .string()
      .meta({ description: 'Total tax on the subtotal.', examples: ['1500'], readOnly: true }),
    total: z
      .string()
      .meta({ description: 'Total after tax.', examples: ['16500'], readOnly: true }),
    fee: z
      .string()
      .meta({
        description: 'Total fee taken by Paddle for this adjustment.',
        examples: ['300'],
        readOnly: true,
      }),
    retained_fee: z
      .string()
      .meta({
        description: 'Paddle fees retained for this adjustment.',
        examples: ['300'],
        readOnly: true,
      })
      .exactOptional(),
    earnings: z
      .string()
      .meta({
        description:
          'Total earnings. This is the subtotal minus the fee.\nFor tax adjustments, this value is negative, which means a positive effect in the transaction earnings.\nThis is because the fee is originally calculated from the transaction total, so if a tax adjustment is made,\nthen the fee portion of it is returned.',
        examples: ['14700'],
        readOnly: true,
      }),
    currency_code: CurrencyCodeSchema.meta({
      description: 'Three-letter ISO 4217 currency code used for this adjustment.',
      examples: ['USD'],
      readOnly: true,
    }),
  })
  .meta({ description: 'Breakdown of the total for an adjustment.', readOnly: true })
  .meta({ ref: 'AdjustmentTotals' })

export type AdjustmentTotals = z.infer<typeof AdjustmentTotalsSchema>

export const CurrencyCodeChargebackSchema = z
  .enum(['AUD', 'CAD', 'EUR', 'GBP', 'USD'])
  .meta({ description: 'Three-letter ISO 4217 currency code for chargeback fees.' })
  .meta({ ref: 'CurrencyCodeChargeback' })

export type CurrencyCodeChargeback = z.infer<typeof CurrencyCodeChargebackSchema>

export const AdjustmentPayoutTotalsChargebackFeeOriginalSchema = z
  .object({
    amount: z
      .string()
      .meta({
        description: 'Fee amount for this chargeback in the original currency.',
        examples: ['1500'],
      }),
    currency_code: CurrencyCodeChargebackSchema.meta({
      description: 'Three-letter ISO 4217 currency code for the original chargeback fee.',
      examples: ['USD'],
    }),
  })
  .meta({ ref: 'AdjustmentPayoutTotalsChargebackFeeOriginal' })

export type AdjustmentPayoutTotalsChargebackFeeOriginal = z.infer<
  typeof AdjustmentPayoutTotalsChargebackFeeOriginalSchema
>

export const AdjustmentPayoutTotalsChargebackFeeSchema = z
  .object({
    amount: z
      .string()
      .meta({
        description: 'Chargeback fee converted into the payout currency.',
        examples: ['1680'],
      }),
    original: z
      .union([AdjustmentPayoutTotalsChargebackFeeOriginalSchema, z.null()])
      .meta({
        description:
          'Chargeback fee before conversion to the payout currency. `null` when the chargeback fee is the same as the payout currency.',
      }),
  })
  .meta({ ref: 'AdjustmentPayoutTotalsChargebackFee' })

export type AdjustmentPayoutTotalsChargebackFee = z.infer<
  typeof AdjustmentPayoutTotalsChargebackFeeSchema
>

export const CurrencyCodePayoutSchema = z
  .enum(['AUD', 'CAD', 'CHF', 'CNY', 'CZK', 'DKK', 'EUR', 'GBP', 'HUF', 'PLN', 'SEK', 'USD', 'ZAR'])
  .meta({ description: 'Supported three-letter ISO 4217 currency code for payouts from Paddle.' })
  .meta({ ref: 'CurrencyCodePayout' })

export type CurrencyCodePayout = z.infer<typeof CurrencyCodePayoutSchema>

export const AdjustmentPayoutTotalsSchema = z
  .object({
    subtotal: z
      .string()
      .meta({ description: 'Adjustment total before tax and fees.', examples: ['15000'] }),
    tax: z
      .string()
      .meta({ description: 'Total tax on the adjustment subtotal.', examples: ['1500'] }),
    total: z.string().meta({ description: 'Adjustment total after tax.', examples: ['16500'] }),
    fee: z.string().meta({ description: 'Adjusted Paddle fee.', examples: ['300'] }),
    retained_fee: z
      .string()
      .meta({
        description: 'Paddle fees retained for this adjustment.',
        examples: ['300'],
        readOnly: true,
      }),
    chargeback_fee: AdjustmentPayoutTotalsChargebackFeeSchema.meta({
      description:
        'Chargeback fees incurred for this adjustment. Only returned when the adjustment `action` is `chargeback` or `chargeback_warning`.',
    }).exactOptional(),
    earnings: z
      .string()
      .meta({
        description: 'Adjusted payout earnings. This is the adjustment total plus adjusted fees.',
        examples: ['15120'],
      }),
    currency_code: CurrencyCodePayoutSchema.meta({
      description:
        'Three-letter ISO 4217 currency code used for the payout for this transaction. If your primary currency has changed, this reflects the primary currency at the time the transaction was billed.',
    }),
  })
  .meta({ description: 'Breakdown of how this adjustment affects your payout balance.' })
  .meta({ ref: 'AdjustmentPayoutTotals' })

export type AdjustmentPayoutTotals = z.infer<typeof AdjustmentPayoutTotalsSchema>

export const AdjustmentTaxRatesUsedItemTotalsSchema = z
  .object({
    subtotal: z
      .string()
      .meta({
        description: 'Total before tax. For tax adjustments, the value is 0.',
        examples: ['15000'],
        readOnly: true,
      }),
    tax: z
      .string()
      .meta({ description: 'Total tax on the subtotal.', examples: ['1500'], readOnly: true }),
    total: z
      .string()
      .meta({ description: 'Total after tax.', examples: ['16500'], readOnly: true }),
  })
  .meta({
    description: 'Calculated totals for the tax applied to this adjustment.',
    readOnly: true,
  })
  .meta({ ref: 'AdjustmentTaxRatesUsedItemTotals' })

export type AdjustmentTaxRatesUsedItemTotals = z.infer<
  typeof AdjustmentTaxRatesUsedItemTotalsSchema
>

export const AdjustmentTaxRatesUsedSchema = z
  .object({
    tax_rate: z
      .string()
      .meta({
        description: 'Rate used to calculate tax for this adjustment.',
        examples: ['0.2'],
        readOnly: true,
      }),
    totals: AdjustmentTaxRatesUsedItemTotalsSchema.meta({
      description: 'Calculated totals for the tax applied to this adjustment.',
      readOnly: true,
    }),
  })
  .meta({ description: 'List of tax rates applied for this adjustment.' })
  .meta({ ref: 'AdjustmentTaxRatesUsed' })

export type AdjustmentTaxRatesUsed = z.infer<typeof AdjustmentTaxRatesUsedSchema>

export const AdjustmentSchema = z
  .object({
    id: AdjustmentIdSchema.meta({ readOnly: true }),
    action: AdjustmentActionSchema,
    type: AdjustmentTypeSchema.default('partial'),
    transaction_id: TransactionIdSchema.meta({
      description:
        'Paddle ID of the transaction that this adjustment is for, prefixed with `txn_`.',
    }),
    subscription_id: z
      .union([SubscriptionIdSchema, z.null()])
      .meta({
        description:
          'Paddle ID for the subscription related to this adjustment, prefixed with `sub_`.\nSet automatically by Paddle based on the `subscription_id` of the related transaction.',
        readOnly: true,
      }),
    customer_id: CustomerIdSchema.meta({
      description:
        'Paddle ID for the customer related to this adjustment, prefixed with `ctm_`.\nSet automatically by Paddle based on the `customer_id` of the related transaction.',
      readOnly: true,
    }),
    reason: z
      .string()
      .meta({
        description:
          'Why this adjustment was created. Appears in the Paddle dashboard. Retained for record-keeping purposes.',
      }),
    credit_applied_to_balance: z
      .union([z.boolean(), z.null()])
      .meta({
        description:
          "Whether this adjustment was applied to the related customer's credit balance. Only returned for `credit` adjustments.",
        readOnly: true,
      })
      .exactOptional(),
    currency_code: CurrencyCodeSchema.meta({
      description:
        'Three-letter ISO 4217 currency code for this adjustment. Set automatically by Paddle based on the `currency_code` of the related transaction.',
      readOnly: true,
    }),
    status: AdjustmentStatusSchema.meta({ readOnly: true }),
    items: z
      .array(
        z.object({
          id: AdjustmentItemIdSchema.meta({
            description: 'Unique Paddle ID for this adjustment item, prefixed with `adjitm_`.',
            readOnly: true,
          }),
          item_id: TransactionItemIdSchema.meta({
            description:
              'Paddle ID for the transaction item that this adjustment item relates to, prefixed with `txnitm_`.',
          }),
          type: AdjustmentItemTypeSchema.meta({
            description:
              'Type of adjustment for this transaction item. `tax` adjustments are automatically created by Paddle.\nInclude `amount` when creating a `partial` adjustment.',
          }),
          amount: z
            .union([z.string(), z.null()])
            .meta({
              description:
                'Amount adjusted for this transaction item. Required when item `type` is `partial`.',
            }),
          proration: z
            .union([TransactionItemProrationSchema, z.null()])
            .meta({
              description: 'How proration was calculated for this adjustment item.',
              readOnly: true,
            }),
          totals: AdjustmentItemTotalsSchema.meta({ readOnly: true }),
        }),
      )
      .min(1)
      .max(100)
      .meta({
        description:
          'List of items on this adjustment. Required if `type` is not populated or set to `partial`.',
      }),
    totals: AdjustmentTotalsSchema.meta({ readOnly: true }),
    payout_totals: z
      .union([AdjustmentPayoutTotalsSchema, z.null()])
      .meta({
        description: 'Breakdown of how this adjustment affects your payout balance.',
        readOnly: true,
      }),
    tax_rates_used: z.array(AdjustmentTaxRatesUsedSchema).meta({ readOnly: true }),
    created_at: CreatedAtSchema.meta({ readOnly: true }),
    updated_at: UpdatedAtSchema.meta({ readOnly: true }),
  })
  .meta({ description: 'Represents an adjustment entity.' })
  .meta({ ref: 'Adjustment' })

export type Adjustment = z.infer<typeof AdjustmentSchema>

export const AdjustmentItemSchema = z
  .object({
    item_id: TransactionItemIdSchema.meta({
      description:
        'Paddle ID for the transaction item that this adjustment item relates to, prefixed with `txnitm_`.',
    }),
    type: AdjustmentItemTypeSchema.meta({
      description:
        'Type of adjustment for this transaction item. `tax` adjustments are automatically created by Paddle.\nInclude `amount` when creating a `partial` adjustment.',
    }),
    amount: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'Amount adjusted for this transaction item. Required when item `type` is `partial`.',
      }),
    proration: z
      .union([TransactionItemProrationSchema, z.null()])
      .meta({
        description: 'How proration was calculated for this adjustment item.',
        readOnly: true,
      }),
    totals: AdjustmentItemTotalsSchema.meta({ readOnly: true }),
  })
  .meta({ ref: 'AdjustmentItem' })

export type AdjustmentItem = z.infer<typeof AdjustmentItemSchema>

export const AdjustmentActionQuerySchema = z
  .enum([
    'credit',
    'refund',
    'chargeback',
    'chargeback_reverse',
    'chargeback_warning',
    'chargeback_warning_reverse',
    'credit_reverse',
  ])
  .meta({ description: 'How this adjustment impacts the related transaction.' })
  .meta({ ref: 'AdjustmentActionQuery' })

export type AdjustmentActionQuery = z.infer<typeof AdjustmentActionQuerySchema>

export const AdjustmentStatusQuerySchema = z
  .enum(['pending_approval', 'approved', 'rejected', 'reversed'])
  .meta({
    description:
      'Return entities that match the specified status. Use a comma-separated list to specify multiple status values.',
  })
  .meta({ ref: 'AdjustmentStatusQuery' })

export type AdjustmentStatusQuery = z.infer<typeof AdjustmentStatusQuerySchema>

export const AdjustmentTaxModeSchema = z
  .enum(['external', 'internal'])
  .meta({
    description:
      'Whether the amounts to be adjusted are inclusive or exclusive of tax. If `internal`, adjusted amounts are considered to be inclusive of tax. If `external`, Paddle calculates the tax and adds it to the amounts provided.\n\nOnly valid for adjustments where the `type` is `partial`.\n\nIf omitted, defaults to `internal`.',
    writeOnly: true,
  })
  .meta({ ref: 'AdjustmentTaxMode' })

export type AdjustmentTaxMode = z.infer<typeof AdjustmentTaxModeSchema>

export const AdjustmentItemCreateSchema = z
  .object({
    item_id: TransactionItemIdSchema.meta({
      description:
        'Paddle ID for the transaction item that this adjustment item relates to, prefixed with `txnitm_`.',
    }),
    type: AdjustmentItemTypeSchema.meta({
      description:
        'Type of adjustment for this transaction item. `tax` adjustments are automatically created by Paddle.\nInclude `amount` when creating a `partial` adjustment.',
    }),
    amount: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'Amount adjusted for this transaction item. Required when item `type` is `partial`.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'AdjustmentItemCreate' })

export type AdjustmentItemCreate = z.infer<typeof AdjustmentItemCreateSchema>

export const AdjustmentCreateSchema = z
  .object({
    action: AdjustmentActionSchema,
    type: AdjustmentTypeSchema.default('partial').exactOptional(),
    tax_mode: AdjustmentTaxModeSchema.default('internal').meta({ writeOnly: true }).exactOptional(),
    transaction_id: TransactionIdSchema.meta({
      description:
        "Paddle ID of the transaction that this adjustment is for, prefixed with `txn_`.\n\nAutomatically-collected transactions must be `completed`; manually-collected transactions must have a status of `billed` or `past_due`\n\nYou can't create an adjustment for a transaction that has a refund that's pending approval.",
    }),
    reason: z
      .string()
      .regex(/.*\S.*/)
      .meta({
        description:
          'Why this adjustment was created. Appears in the Paddle dashboard. Retained for recordkeeping purposes.',
      }),
    items: z
      .union([z.array(AdjustmentItemCreateSchema), z.null()])
      .meta({
        description:
          'List of transaction items to adjust. Required if `type` is not populated or set to `partial`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents an adjustment entity when creating adjustments.' })
  .meta({ ref: 'AdjustmentCreate' })

export type AdjustmentCreate = z.infer<typeof AdjustmentCreateSchema>

export const DispositionSchema = z.enum(['attachment', 'inline']).meta({ ref: 'Disposition' })

export type Disposition = z.infer<typeof DispositionSchema>

export const AdjustmentCreditNotePdfSchema = z
  .object({ url: z.string().meta({ description: 'URL of the requested resource.' }) })
  .meta({ ref: 'AdjustmentCreditNotePdf' })

export type AdjustmentCreditNotePdf = z.infer<typeof AdjustmentCreditNotePdfSchema>

export const ImageUrlSchema = z
  .url()
  .min(1)
  .meta({ description: 'A URL to an image.' })
  .meta({ ref: 'ImageUrl' })

export type ImageUrl = z.infer<typeof ImageUrlSchema>

export const BalanceCurrencyCodeSchema = z
  .enum(['AUD', 'CAD', 'EUR', 'GBP', 'USD'])
  .meta({ description: 'Supported three-letter ISO 4217 currency code for balance currencies.' })
  .meta({ ref: 'BalanceCurrencyCode' })

export type BalanceCurrencyCode = z.infer<typeof BalanceCurrencyCodeSchema>

export const BalanceCurrencySchema = z
  .object({
    primary: BalanceCurrencyCodeSchema.meta({
      description:
        "Currency that your Paddle balance is currently held in and paid out from. Set by Paddle. When you change `preferred`, Paddle updates this to match. That's immediately if more than one currency is in `enabled` or your balance is zero, otherwise after your next payout.",
      readOnly: true,
    }),
    preferred: BalanceCurrencyCodeSchema.meta({
      description: "Currency that you'd like your Paddle balance to be held in and paid out from.",
    }),
    enabled: z
      .array(BalanceCurrencyCodeSchema)
      .meta({
        description:
          'Currencies that are enabled to hold a balance for this account. Set by Paddle.',
        readOnly: true,
      }),
  })
  .meta({ description: 'Represents the balance currency settings for your account.' })
  .meta({ ref: 'BalanceCurrency' })

export type BalanceCurrency = z.infer<typeof BalanceCurrencySchema>

export const BalanceCurrencyUpdateSchema = z
  .strictObject({
    preferred: BalanceCurrencyCodeSchema.meta({
      description:
        "Currency that you'd like your Paddle balance to be held in and paid out from. If more than one currency is in `enabled`, it must be one of them.",
    }).exactOptional(),
  })
  .meta({
    description: 'Represents the balance currency settings for your account when updating them.',
  })
  .meta({ ref: 'BalanceCurrencyUpdate' })

export type BalanceCurrencyUpdate = z.infer<typeof BalanceCurrencyUpdateSchema>

export const CheckoutDomainHostSchema = z
  .hostname()
  .meta({ description: 'Checkout domain name.', examples: ['example.com'] })
  .meta({ ref: 'CheckoutDomainHost' })

export type CheckoutDomainHost = z.infer<typeof CheckoutDomainHostSchema>

export const BusinessIdSchema = z
  .string()
  .regex(/^biz_[a-z\d]{26}$/)
  .meta({
    description: 'Unique Paddle ID for this business entity, prefixed with `biz_`.',
    examples: ['biz_01grrebrzaee2qj2fqqhmcyzaj'],
  })
  .meta({ ref: 'BusinessId' })

export type BusinessId = z.infer<typeof BusinessIdSchema>

export const ContactsCreateSchema = z
  .object({
    name: NameSchema.meta({ description: 'Full name of this contact.' }).exactOptional(),
    email: EmailSchema.meta({ description: 'Email address for this contact.' }),
  })
  .meta({ ref: 'ContactsCreate' })

export type ContactsCreate = z.infer<typeof ContactsCreateSchema>

export const BusinessCreateSchema = z
  .strictObject({
    id: BusinessIdSchema.meta({ readOnly: true }).exactOptional(),
    name: NameSchema.meta({ description: 'Name of this business.' }),
    company_number: z
      .union([z.string(), z.null()])
      .meta({ description: 'Company number for this business.', examples: ['123456789'] })
      .exactOptional(),
    tax_identifier: z
      .union([z.string(), z.null()])
      .meta({ description: 'Tax or VAT Number for this business.', examples: ['AB0123456789'] })
      .exactOptional(),
    contacts: z
      .union([z.array(ContactsCreateSchema), z.null()])
      .meta({
        description:
          'List of contacts related to this business, typically used for sending invoices.',
      })
      .exactOptional(),
    custom_data: z
      .union([CustomDataSchema, z.null()])
      .meta({ description: 'Your own structured key-value data.' })
      .exactOptional(),
    import_meta: z
      .union([ImportMetaSchema, z.null()])
      .meta({
        description: 'Import information for this entity. `null` if this entity is not imported.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents a business entity when creating businesses.' })
  .meta({ ref: 'BusinessCreate' })

export type BusinessCreate = z.infer<typeof BusinessCreateSchema>

export const BusinessContactsItemSchema = z
  .object({
    name: NameSchema.meta({ description: 'Full name of this contact.' }),
    email: EmailSchema.meta({ description: 'Email address for this contact.' }),
  })
  .meta({ ref: 'BusinessContactsItem' })

export type BusinessContactsItem = z.infer<typeof BusinessContactsItemSchema>

export const BusinessSchema = z
  .object({
    id: BusinessIdSchema.meta({ readOnly: true }),
    customer_id: CustomerIdSchema.meta({
      description: 'Paddle ID for the customer related to this business, prefixed with `ctm_`.',
      readOnly: true,
    }),
    name: NameSchema.meta({ description: 'Name of this business.' }),
    company_number: z
      .union([z.string(), z.null()])
      .meta({ description: 'Company number for this business.', examples: ['123456789'] }),
    tax_identifier: z
      .union([z.string(), z.null()])
      .meta({ description: 'Tax or VAT Number for this business.', examples: ['AB0123456789'] }),
    status: StatusSchema.default('active'),
    contacts: z
      .array(BusinessContactsItemSchema)
      .max(100)
      .refine((val) => new Set(val).size === val.length)
      .meta({
        description:
          'List of contacts related to this business, typically used for sending invoices.',
      }),
    created_at: CreatedAtSchema.meta({ readOnly: true }),
    updated_at: UpdatedAtSchema.meta({ readOnly: true }),
    custom_data: z
      .union([CustomDataSchema, z.null()])
      .meta({ description: 'Your own structured key-value data.' }),
    import_meta: z
      .union([ImportMetaSchema, z.null()])
      .meta({
        description: 'Import information for this entity. `null` if this entity is not imported.',
      }),
  })
  .meta({ description: 'Represents a business entity.' })
  .meta({ ref: 'Business' })

export type Business = z.infer<typeof BusinessSchema>

export const BusinessUpdateSchema = z
  .strictObject({
    name: NameSchema.meta({ description: 'Name of this business.' }).exactOptional(),
    company_number: z
      .union([z.string(), z.null()])
      .meta({ description: 'Company number for this business.', examples: ['123456789'] })
      .exactOptional(),
    tax_identifier: z
      .union([z.string(), z.null()])
      .meta({ description: 'Tax or VAT Number for this business.', examples: ['AB0123456789'] })
      .exactOptional(),
    status: StatusSchema.exactOptional(),
    contacts: z
      .union([z.array(ContactsCreateSchema), z.null()])
      .meta({
        description:
          'List of contacts related to this business, typically used for sending invoices.',
      })
      .exactOptional(),
    custom_data: z
      .union([CustomDataSchema, z.null()])
      .meta({ description: 'Your own structured key-value data.' })
      .exactOptional(),
  })
  .meta({ description: 'Represents a business entity when updating businesses.' })
  .meta({ ref: 'BusinessUpdate' })

export type BusinessUpdate = z.infer<typeof BusinessUpdateSchema>

export const PriceNameSchema = z
  .string()
  .min(1)
  .max(150)
  .meta({
    description:
      'Name of this price, shown to customers at checkout and on invoices. Typically describes how often the related product bills.',
  })
  .meta({ ref: 'PriceName' })

export type PriceName = z.infer<typeof PriceNameSchema>

export const EventIdSchema = z
  .string()
  .regex(/^evt_[a-z\d]{26}$/)
  .meta({
    description: 'Unique Paddle ID for this event, prefixed with `evt_`.',
    examples: ['evt_01gks14ge726w50ch2tmaw2a1x'],
    readOnly: true,
  })
  .meta({ ref: 'EventId' })

export type EventId = z.infer<typeof EventIdSchema>

export const PaymentMethodIdSchema = z
  .string()
  .regex(/^paymtd_[a-z\d]{26}$/)
  .meta({
    description: 'Unique Paddle ID for this payment method entity, prefixed with `paymtd_`.',
    examples: ['paymtd_01hkm9xwqpbbpr1ksmvg3sx3v1'],
  })
  .meta({ ref: 'PaymentMethodId' })

export type PaymentMethodId = z.infer<typeof PaymentMethodIdSchema>

export const ClientTokenIdSchema = z
  .string()
  .regex(/^ctkn_[a-z\d]{26}$/)
  .meta({
    description: 'Unique Paddle ID for this client-side token entity, prefixed with `ctkn_`.',
    examples: ['ctkn_01ghbkd0frb9k95cnhwd1bxpvk'],
  })
  .meta({ ref: 'ClientTokenId' })

export type ClientTokenId = z.infer<typeof ClientTokenIdSchema>

export const ClientTokenTokenSchema = z
  .string()
  .meta({
    description:
      'A client-side token, prefixed with `test` or `live` depending on the environment of your account.  Pass as the `token` parameter when initializing Paddle.js to authenticate.',
  })
  .meta({ ref: 'ClientTokenToken' })

export type ClientTokenToken = z.infer<typeof ClientTokenTokenSchema>

export const ClientTokenNameSchema = z
  .string()
  .min(1)
  .max(150)
  .meta({
    description: 'Short name of this client-side token. Typically unique and human-identifiable.',
  })
  .meta({ ref: 'ClientTokenName' })

export type ClientTokenName = z.infer<typeof ClientTokenNameSchema>

export const ClientTokenDescriptionSchema = z
  .string()
  .min(1)
  .max(500)
  .meta({
    description:
      "Short description of this client-side token. Typically gives details about what the token is used for and where it's used.",
  })
  .meta({ ref: 'ClientTokenDescription' })

export type ClientTokenDescription = z.infer<typeof ClientTokenDescriptionSchema>

export const ClientTokenStatusSchema = z
  .enum(['active', 'revoked'])
  .meta({ description: 'Status of this client-side token.' })
  .meta({ ref: 'ClientTokenStatus' })

export type ClientTokenStatus = z.infer<typeof ClientTokenStatusSchema>

export const TaxCategorySchema = z
  .enum([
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
  .meta({
    description:
      'Tax category for this product. Used for charging the correct rate of tax. Selected tax category must be enabled on your Paddle account.',
  })
  .meta({ ref: 'TaxCategory' })

export type TaxCategory = z.infer<typeof TaxCategorySchema>

export const DiscountIdSchema = z
  .string()
  .regex(/^dsc_[a-z\d]{26}$/)
  .meta({
    description: 'Unique Paddle ID for this discount, prefixed with `dsc_`.',
    examples: ['dsc_01gv5kpg05xp104ek2fmgjwttf'],
  })
  .meta({ ref: 'DiscountId' })

export type DiscountId = z.infer<typeof DiscountIdSchema>

export const DiscountStatusSchema = z
  .enum(['active', 'archived'])
  .meta({ description: 'Whether this entity can be used in Paddle.' })
  .meta({ ref: 'DiscountStatus' })

export type DiscountStatus = z.infer<typeof DiscountStatusSchema>

export const DiscountCodeSchema = z
  .string()
  .regex(/^[a-zA-Z0-9]{1,32}$/)
  .min(1)
  .max(32)
  .meta({
    description:
      'Unique code that customers can use to apply this discount at checkout. Use letters and numbers only, up to 32 characters. Not case-sensitive.',
  })
  .meta({ ref: 'DiscountCode' })

export type DiscountCode = z.infer<typeof DiscountCodeSchema>

export const DiscountTypeSchema = z
  .enum(['flat', 'flat_per_seat', 'percentage'])
  .meta({
    description:
      'Type of discount. Determines how this discount impacts the checkout or transaction total.',
  })
  .meta({ ref: 'DiscountType' })

export type DiscountType = z.infer<typeof DiscountTypeSchema>

export const DiscountRestrictToSchema = z
  .string()
  .regex(/^(pri|pro)_[a-z\d]{26}$/)
  .meta({ ref: 'DiscountRestrictTo' })

export type DiscountRestrictTo = z.infer<typeof DiscountRestrictToSchema>

export const DiscountModeSchema = z
  .enum(['standard', 'custom'])
  .meta({
    description:
      'Discount mode. Standard discounts are considered part of your catalog and are shown in the Paddle dashboard.',
  })
  .meta({ ref: 'DiscountMode' })

export type DiscountMode = z.infer<typeof DiscountModeSchema>

export const DiscountGroupIdSchema = z
  .string()
  .regex(/^dsg_[a-z\d]{26}$/)
  .meta({
    description: 'Unique Paddle ID for this discount group, prefixed with `dsg_`.',
    examples: ['dsg_01js2gqehzccfkywgx1jk2mtsp'],
  })
  .meta({ ref: 'DiscountGroupId' })

export type DiscountGroupId = z.infer<typeof DiscountGroupIdSchema>

export const PublicTransactionOriginSchema = z
  .enum([
    'api',
    'subscription_charge',
    'subscription_payment_method_change',
    'subscription_recurring',
    'subscription_update',
    'web',
  ])
  .meta({ ref: 'PublicTransactionOrigin' })

export type PublicTransactionOrigin = z.infer<typeof PublicTransactionOriginSchema>

export const TransactionOriginSchema = PublicTransactionOriginSchema

export type TransactionOrigin = z.infer<typeof TransactionOriginSchema>

export const CollectionModeSchema = z
  .enum(['automatic', 'manual'])
  .meta({
    description: 'How payment is collected. `automatic` for checkout, `manual` for invoices.',
  })
  .meta({ ref: 'CollectionMode' })

export type CollectionMode = z.infer<typeof CollectionModeSchema>

export const DurationIntervalSchema = z
  .enum(['day', 'week', 'month', 'year'])
  .meta({ ref: 'DurationInterval' })

export type DurationInterval = z.infer<typeof DurationIntervalSchema>

export const DurationSchema = z
  .object({
    interval: DurationIntervalSchema.meta({ description: 'Unit of time.' }),
    frequency: z.int().min(1).meta({ description: 'Amount of time.' }),
  })
  .meta({ ref: 'Duration' })

export type Duration = z.infer<typeof DurationSchema>

export const BillingDetailsSchema = z
  .object({
    enable_checkout: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Whether the related transaction may be paid using Paddle Checkout. If omitted when creating a transaction, defaults to `false`.',
      }),
    purchase_order_number: z
      .string()
      .max(100)
      .meta({ description: 'Customer purchase order number. Appears on invoice documents.' }),
    additional_information: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'Notes or other information to include on this invoice. Appears on invoice documents.',
      }),
    payment_terms: DurationSchema.meta({
      description:
        'How long a customer has to pay this invoice once issued. The invoice is due at the end of its payment terms, and is marked as `past_due` 24 hours after its due date if unpaid.',
    }),
  })
  .meta({ description: 'Details for invoicing. Required if `collection_mode` is `manual`.' })
  .meta({ ref: 'BillingDetails' })

export type BillingDetails = z.infer<typeof BillingDetailsSchema>

export const PriceIdSchema = z
  .string()
  .regex(/^pri_[a-z\d]{26}$/)
  .meta({
    description: 'Unique Paddle ID for this price, prefixed with `pri_`.',
    examples: ['pri_01gsz8z1q1n00f12qt82y31smh'],
  })
  .meta({ ref: 'PriceId' })

export type PriceId = z.infer<typeof PriceIdSchema>

export const ProductIdSchema = z
  .string()
  .regex(/^pro_[a-z\d]{26}$/)
  .meta({
    description: 'Unique Paddle ID for this product, prefixed with `pro_`.',
    examples: ['pro_01gsz97mq9pa4fkyy0wqenepkz'],
  })
  .meta({ ref: 'ProductId' })

export type ProductId = z.infer<typeof ProductIdSchema>

export const CatalogTypeSchema = z
  .enum(['custom', 'standard'])
  .meta({
    description:
      'Type of item. Standard items are considered part of your catalog and are shown in the Paddle dashboard.',
  })
  .meta({ ref: 'CatalogType' })

export type CatalogType = z.infer<typeof CatalogTypeSchema>

export const PriceRequiresPaymentMethodSchema = z
  .boolean()
  .meta({
    description:
      'Whether this price requires a payment method (`true`) or not (`false`) when trialing. If `false`, customers can sign up for subscription without entering their payment details, often referred to as a "cardless trial."',
  })
  .meta({ ref: 'PriceRequiresPaymentMethod' })

export type PriceRequiresPaymentMethod = z.infer<typeof PriceRequiresPaymentMethodSchema>

export const MoneyOptionalCurrencySchema = z
  .object({
    amount: z
      .string()
      .meta({
        description:
          'Amount in the lowest denomination for the currency, e.g. 10 USD = 1000 (cents). Although represented as a string, this value must be a valid integer.',
      }),
    currency_code: CurrencyCodeSchema.exactOptional(),
  })
  .meta({
    description:
      'A representation of monetary value unformatted in the lowest denomination with optional currency code.',
  })
  .meta({ ref: 'MoneyOptionalCurrency' })

export type MoneyOptionalCurrency = z.infer<typeof MoneyOptionalCurrencySchema>

export const PriceTrialUnitPriceOverrideSchema = z
  .strictObject({
    country_codes: z
      .array(CountryCodeSchema)
      .min(1)
      .refine((val) => new Set(val).size === val.length)
      .meta({
        description:
          'Supported two-letter ISO 3166-1 alpha-2 country code. Customers located in the listed countries are charged the override price.',
      }),
    unit_price: MoneyOptionalCurrencySchema.meta({
      description:
        'Override price. This price applies to customers located in the countries for this unit price override.',
    }),
  })
  .meta({
    description:
      'Override price for the trial period. Customers located in the listed countries are charged the override price during the trial.',
  })
  .meta({ ref: 'PriceTrialUnitPriceOverride' })

export type PriceTrialUnitPriceOverride = z.infer<typeof PriceTrialUnitPriceOverrideSchema>

export const PriceTrialDurationSchema = z
  .object({
    interval: DurationIntervalSchema.meta({ description: 'Unit of time.' }),
    frequency: z.int().min(1).meta({ description: 'Amount of time.' }),
    requires_payment_method: PriceRequiresPaymentMethodSchema.default(true),
    unit_price: z
      .union([MoneyOptionalCurrencySchema, z.null()])
      .meta({
        description:
          'Trial price. Customers are billed this amount for the duration of the trial period. Applies to all customers except those in countries with `unit_price_overrides`. If `null`, customers are not charged during the trial.',
      })
      .exactOptional(),
    unit_price_overrides: z
      .array(PriceTrialUnitPriceOverrideSchema)
      .max(250)
      .meta({
        description:
          'List of unit price overrides for trial pricing. Use to override base trial price with a custom trial price and currency for a country or group of countries.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'PriceTrialDuration' })

export type PriceTrialDuration = z.infer<typeof PriceTrialDurationSchema>

export const TaxModeSchema = z
  .enum(['account_setting', 'external', 'internal', 'location'])
  .meta({ description: 'How tax is calculated for this price.' })
  .meta({ ref: 'TaxMode' })

export type TaxMode = z.infer<typeof TaxModeSchema>

export const MoneySchema = z
  .object({
    amount: z
      .string()
      .meta({
        description:
          'Amount in the lowest denomination for the currency, e.g. 10 USD = 1000 (cents). Although represented as a string, this value must be a valid integer.',
      }),
    currency_code: CurrencyCodeSchema,
  })
  .meta({
    description:
      'A base representation of monetary value unformatted in the lowest denomination with currency code.',
  })
  .meta({ ref: 'Money' })

export type Money = z.infer<typeof MoneySchema>

export const UnitPriceOverrideSchema = z
  .strictObject({
    country_codes: z
      .array(CountryCodeSchema)
      .min(1)
      .refine((val) => new Set(val).size === val.length)
      .meta({
        description:
          'Supported two-letter ISO 3166-1 alpha-2 country code. Customers located in the listed countries are charged the override price.',
      }),
    unit_price: MoneySchema.meta({
      description:
        'Override price. This price applies to customers located in the countries for this unit price override.',
    }),
  })
  .meta({ ref: 'UnitPriceOverride' })

export type UnitPriceOverride = z.infer<typeof UnitPriceOverrideSchema>

export const PriceQuantitySchema = z
  .object({
    minimum: z
      .int()
      .min(1)
      .max(999999999)
      .default(1)
      .meta({
        description:
          'Minimum quantity of the product related to this price that can be bought. Required if `maximum` set.',
        examples: [1],
      }),
    maximum: z
      .int()
      .min(1)
      .max(999999999)
      .default(100)
      .meta({
        description:
          'Maximum quantity of the product related to this price that can be bought. Required if `minimum` set. Must be greater than or equal to the `minimum` value.',
        examples: [100],
      }),
  })
  .meta({ examples: [{ minimum: 1, maximum: 100 }] })
  .meta({ ref: 'PriceQuantity' })

export type PriceQuantity = z.infer<typeof PriceQuantitySchema>

export const TotalsSchema = z
  .object({
    subtotal: z
      .string()
      .meta({
        description:
          'Subtotal before discount, tax, and deductions. If an item, unit price multiplied by quantity.',
        examples: ['15000'],
        readOnly: true,
      }),
    discount: z
      .string()
      .meta({
        description:
          'Total discount as a result of any discounts applied.\n\nExcept for percentage discounts, Paddle applies tax to discounts based on the line item `price.tax_mode`. If `price.tax_mode` for a line item is `internal`, Paddle removes tax from the discount applied.',
        examples: ['0'],
        readOnly: true,
      }),
    tax: z
      .string()
      .meta({ description: 'Total tax on the subtotal.', examples: ['1500'], readOnly: true }),
    total: z
      .string()
      .meta({ description: 'Total after discount and tax.', examples: ['16500'], readOnly: true }),
  })
  .meta({
    description:
      'Breakdown of a charge in the lowest denomination of a currency (e.g. cents for USD).',
    readOnly: true,
  })
  .meta({ ref: 'Totals' })

export type Totals = z.infer<typeof TotalsSchema>

export const TransactionDetailsTaxRatesUsedItemSchema = z
  .object({
    tax_rate: z
      .string()
      .meta({
        description: 'Rate used to calculate tax for this transaction.',
        examples: ['0.2'],
        readOnly: true,
      }),
    totals: TotalsSchema.meta({
      description: 'Calculated totals for the tax applied to this transaction.',
    }),
  })
  .meta({ ref: 'TransactionDetailsTaxRatesUsedItem' })

export type TransactionDetailsTaxRatesUsedItem = z.infer<
  typeof TransactionDetailsTaxRatesUsedItemSchema
>

export const TransactionTotalsSchema = z
  .object({
    subtotal: z
      .string()
      .meta({
        description:
          'Subtotal before discount, tax, and deductions. If an item, unit price multiplied by quantity.',
        examples: ['15000'],
        readOnly: true,
      }),
    discount: z
      .string()
      .meta({
        description:
          'Total discount as a result of any discounts applied.\n\nExcept for percentage discounts, Paddle applies tax to discounts based on the line item `price.tax_mode`. If `price.tax_mode` for a line item is `internal`, Paddle removes tax from the discount applied.',
        examples: ['0'],
        readOnly: true,
      }),
    tax: z
      .string()
      .meta({ description: 'Total tax on the subtotal.', examples: ['1500'], readOnly: true }),
    total: z
      .string()
      .meta({ description: 'Total after discount and tax.', examples: ['16500'], readOnly: true }),
    credit: z
      .string()
      .meta({
        description:
          "Total credit applied to this transaction. This includes credits applied using a customer's credit balance and adjustments to a `billed` transaction.",
        examples: ['0'],
      }),
    credit_to_balance: z
      .string()
      .meta({
        description:
          'Additional credit generated from negative `details.line_items`. This credit is added to the customer balance.',
        examples: ['0'],
      }),
    balance: z
      .string()
      .meta({
        description: 'Total due on a transaction after credits and any payments.',
        examples: ['16500'],
      }),
    grand_total: z
      .string()
      .meta({
        description: 'Total due on a transaction after credits but before any payments.',
        examples: ['16500'],
      }),
    grand_total_tax: z
      .string()
      .meta({
        description:
          'Net tax amount included in `grand_total`. Equals the full `tax` amount unless credits are applied, in which case this value is proportionally reduced.',
        examples: ['83'],
        readOnly: true,
      }),
    fee: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'Total fee taken by Paddle for this transaction. `null` until the transaction is `completed` and the fee is processed.',
        examples: ['825'],
      }),
    earnings: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'Total earnings for this transaction. This is the total minus the Paddle fee. `null` until the transaction is `completed` and the fee is processed.',
        examples: ['15675'],
      }),
    currency_code: CurrencyCodeSchema.meta({
      description: 'Three-letter ISO 4217 currency code of the currency used for this transaction.',
    }),
  })
  .meta({
    description:
      'Breakdown of the total for a transaction. These numbers can be negative when dealing with subscription updates that result in credit.',
  })
  .meta({ ref: 'TransactionTotals' })

export type TransactionTotals = z.infer<typeof TransactionTotalsSchema>

export const TransactionTotalsAdjustedSchema = z
  .object({
    subtotal: z
      .string()
      .meta({
        description:
          'Subtotal before discount, tax, and deductions. If an item, unit price multiplied by quantity.',
        examples: ['15000'],
      }),
    tax: z.string().meta({ description: 'Total tax on the subtotal.', examples: ['1500'] }),
    total: z.string().meta({ description: 'Total after tax.', examples: ['16500'] }),
    grand_total: z
      .string()
      .meta({
        description: 'Total due after credits but before any payments.',
        examples: ['16500'],
      }),
    grand_total_tax: z
      .string()
      .meta({
        description:
          'Net tax amount included in `grand_total`. Equals the full `tax` amount unless credits are applied, in which case this value is proportionally reduced.',
        examples: ['83'],
        readOnly: true,
      }),
    fee: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'Total fee taken by Paddle for this transaction. `null` until the transaction is `completed` and the fee is processed.',
        examples: ['825'],
      }),
    retained_fee: z
      .string()
      .meta({
        description: 'Total Paddle fees retained for this adjustment.',
        examples: ['300'],
        readOnly: true,
      }),
    earnings: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'Total earnings for this transaction. This is the total minus the fee.\n`null` until the transaction is `completed` and the fee is processed.',
        examples: ['15675'],
      }),
    currency_code: CurrencyCodeSchema.meta({
      description: 'Three-letter ISO 4217 currency code of the currency used for this transaction.',
    }),
  })
  .meta({
    description: 'Breakdown of the totals for a transaction after adjustments.',
    readOnly: true,
  })
  .meta({ ref: 'TransactionTotalsAdjusted' })

export type TransactionTotalsAdjusted = z.infer<typeof TransactionTotalsAdjustedSchema>

export const CurrencyExchangeRateSchema = z
  .string()
  .meta({
    description:
      'Currency exchange rate, including margin if applicable. `1.0` if the transaction currency matches your payout currency.',
    examples: ['1.0513135'],
  })
  .meta({ ref: 'CurrencyExchangeRate' })

export type CurrencyExchangeRate = z.infer<typeof CurrencyExchangeRateSchema>

export const TransactionPayoutTotalsSchema = z
  .object({
    subtotal: z.string().meta({ description: 'Total before tax and fees.', examples: ['15000'] }),
    discount: z
      .string()
      .meta({
        description:
          'Total discount as a result of any discounts applied.\nExcept for percentage discounts, Paddle applies tax to discounts based on the line item `price.tax_mode`. If `price.tax_mode` for a line item is `internal`, Paddle removes tax from the discount applied.',
        examples: ['0'],
      }),
    tax: z.string().meta({ description: 'Total tax on the subtotal.', examples: ['1500'] }),
    total: z.string().meta({ description: 'Total after tax.', examples: ['16500'] }),
    credit: z
      .string()
      .meta({
        description:
          "Total credit applied to this transaction. This includes credits applied using a customer's credit balance and adjustments to a `billed` transaction.",
        examples: ['0'],
      }),
    credit_to_balance: z
      .string()
      .meta({
        description:
          'Additional credit generated from negative `details.line_items`. This credit is added to the customer balance.',
        examples: ['0'],
      }),
    balance: z
      .string()
      .meta({
        description: 'Total due on a transaction after credits and any payments.',
        examples: ['16500'],
      }),
    grand_total: z
      .string()
      .meta({
        description: 'Total due on a transaction after credits but before any payments.',
        examples: ['16500'],
      }),
    grand_total_tax: z
      .string()
      .meta({
        description:
          'Net tax amount included in `grand_total`. Equals the full `tax` amount unless credits are applied, in which case this value is proportionally reduced.',
        examples: ['83'],
        readOnly: true,
      }),
    fee: z
      .string()
      .meta({ description: 'Total fee taken by Paddle for this payout.', examples: ['825'] }),
    earnings: z
      .string()
      .meta({
        description: 'Total earnings for this payout. This is the subtotal minus the Paddle fee.',
        examples: ['15675'],
      }),
    currency_code: CurrencyCodePayoutSchema.meta({
      description:
        'Three-letter ISO 4217 currency code used for the payout for this transaction. If your primary currency has changed, this reflects the primary currency at the time the transaction was billed.',
    }),
    exchange_rate: CurrencyExchangeRateSchema.default('1'),
    fee_rate: z
      .string()
      .meta({
        description: 'Paddle fee rate that was applied to this transaction.',
        examples: ['0.05'],
      }),
  })
  .meta({
    description:
      'Breakdown of the payout total for a transaction. `null` until the transaction is `completed`. Returned in your payout currency.',
    readOnly: true,
  })
  .meta({ ref: 'TransactionPayoutTotals' })

export type TransactionPayoutTotals = z.infer<typeof TransactionPayoutTotalsSchema>

export const TransactionPayoutTotalsAdjustedChargebackFeeOriginalSchema = z
  .object({
    amount: z
      .string()
      .meta({
        description: 'Fee amount for this chargeback in the original currency.',
        examples: ['1500'],
      }),
    currency_code: CurrencyCodeChargebackSchema.meta({
      description: 'Three-letter ISO 4217 currency code for the original chargeback fee.',
      examples: ['USD'],
    }),
  })
  .meta({
    description:
      'Chargeback fee before conversion to the payout currency. `null` when the chargeback fee is the same as the payout currency.',
  })
  .meta({ ref: 'TransactionPayoutTotalsAdjustedChargebackFeeOriginal' })

export type TransactionPayoutTotalsAdjustedChargebackFeeOriginal = z.infer<
  typeof TransactionPayoutTotalsAdjustedChargebackFeeOriginalSchema
>

export const TransactionPayoutTotalsAdjustedChargebackFeeSchema = z
  .object({
    amount: z
      .string()
      .meta({
        description: 'Chargeback fee converted into the payout currency.',
        examples: ['1680'],
      }),
    original: z
      .union([TransactionPayoutTotalsAdjustedChargebackFeeOriginalSchema, z.null()])
      .meta({
        description:
          'Chargeback fee before conversion to the payout currency. `null` when the chargeback fee is the same as the payout currency.',
      }),
  })
  .meta({ description: 'Details of any chargeback fees incurred for this transaction.' })
  .meta({ ref: 'TransactionPayoutTotalsAdjustedChargebackFee' })

export type TransactionPayoutTotalsAdjustedChargebackFee = z.infer<
  typeof TransactionPayoutTotalsAdjustedChargebackFeeSchema
>

export const TransactionPayoutTotalsAdjustedSchema = z
  .object({
    subtotal: z.string().meta({ description: 'Total before tax and fees.', examples: ['15000'] }),
    tax: z.string().meta({ description: 'Total tax on the subtotal.', examples: ['1500'] }),
    total: z.string().meta({ description: 'Total after tax.', examples: ['16500'] }),
    fee: z
      .string()
      .meta({ description: 'Total fee taken by Paddle for this payout.', examples: ['825'] }),
    retained_fee: z
      .string()
      .meta({
        description: 'Paddle fees retained for this adjustment.',
        examples: ['300'],
        readOnly: true,
      }),
    chargeback_fee: TransactionPayoutTotalsAdjustedChargebackFeeSchema.meta({
      description: 'Details of any chargeback fees incurred for this transaction.',
    }),
    earnings: z
      .string()
      .meta({
        description: 'Total earnings for this payout. This is the subtotal minus the fee.',
        examples: ['15675'],
      }),
    currency_code: CurrencyCodePayoutSchema.meta({
      description:
        'Three-letter ISO 4217 currency code used for the payout for this transaction. If your primary currency has changed, this reflects the primary currency at the time the transaction was billed.',
    }),
    exchange_rate: CurrencyExchangeRateSchema,
  })
  .meta({
    description:
      'Breakdown of the payout total for a transaction after adjustments. `null` until the transaction is `completed`.',
    readOnly: true,
  })
  .meta({ ref: 'TransactionPayoutTotalsAdjusted' })

export type TransactionPayoutTotalsAdjusted = z.infer<typeof TransactionPayoutTotalsAdjustedSchema>

export const ProductNameSchema = z
  .string()
  .min(1)
  .max(200)
  .meta({ description: 'Name of this product.' })
  .meta({ ref: 'ProductName' })

export type ProductName = z.infer<typeof ProductNameSchema>

export const EmptyStringSchema = z.string().length(0).meta({ ref: 'EmptyString' })

export type EmptyString = z.infer<typeof EmptyStringSchema>

export const ProductSchema = z
  .object({
    id: ProductIdSchema.meta({ readOnly: true }),
    name: ProductNameSchema,
    description: z
      .union([z.string(), z.null()])
      .meta({ description: 'Short description for this product.' }),
    type: CatalogTypeSchema.default('standard'),
    tax_category: TaxCategorySchema,
    image_url: z
      .union([ImageUrlSchema, z.null(), EmptyStringSchema])
      .meta({
        description:
          'Image for this product. Included in the checkout and on some customer documents.',
      }),
    custom_data: z
      .union([CustomDataSchema, z.null()])
      .meta({ description: 'Your own structured key-value data.' }),
    status: StatusSchema.default('active'),
    import_meta: z
      .union([ImportMetaSchema, z.null()])
      .meta({
        description: 'Import information for this entity. `null` if this entity is not imported.',
      }),
    created_at: CreatedAtSchema.meta({ readOnly: true }),
    updated_at: UpdatedAtSchema.meta({ readOnly: true }),
  })
  .meta({ description: 'Represents a product entity.' })
  .meta({ ref: 'Product' })

export type Product = z.infer<typeof ProductSchema>

export const PaymentAttemptStatusSchema = z
  .enum([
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
  ])
  .meta({ description: 'Status of this payment attempt.', readOnly: true })
  .meta({ ref: 'PaymentAttemptStatus' })

export type PaymentAttemptStatus = z.infer<typeof PaymentAttemptStatusSchema>

export const ErrorCodeSchema = z
  .enum([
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
  ])
  .meta({
    description:
      'Reason why a payment attempt failed. Returns `null` if payment captured successfully.',
  })
  .meta({ ref: 'ErrorCode' })

export type ErrorCode = z.infer<typeof ErrorCodeSchema>

export const TransactionPaymentMethodTypeSchema = z
  .enum([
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
  ])
  .meta({ description: 'Type of payment method used for this payment attempt.' })
  .meta({ ref: 'TransactionPaymentMethodType' })

export type TransactionPaymentMethodType = z.infer<typeof TransactionPaymentMethodTypeSchema>

export const KoreaLocalUnderlyingPaymentMethodTypeSchema = z
  .enum([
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
  ])
  .meta({
    description:
      'Type of Korean payment method used to pay. Deprecated - use top-level type objects instead.',
    deprecated: true,
    readOnly: true,
  })
  .meta({ ref: 'KoreaLocalUnderlyingPaymentMethodType' })

export type KoreaLocalUnderlyingPaymentMethodType = z.infer<
  typeof KoreaLocalUnderlyingPaymentMethodTypeSchema
>

export const KoreaLocalUnderlyingDetailsSchema = z
  .object({
    type: KoreaLocalUnderlyingPaymentMethodTypeSchema.meta({ deprecated: true, readOnly: true }),
  })
  .meta({
    description:
      'Information about the Korean payment method used to pay. `null` unless the type is `korea_local`. Deprecated - use top-level type objects instead.',
    deprecated: true,
  })
  .meta({ ref: 'KoreaLocalUnderlyingDetails' })

export type KoreaLocalUnderlyingDetails = z.infer<typeof KoreaLocalUnderlyingDetailsSchema>

export const UnderlyingDetailsSchema = z
  .object({
    korea_local: z.union([KoreaLocalUnderlyingDetailsSchema, z.null()]).meta({ readOnly: true }),
  })
  .meta({
    description:
      'Information about the underlying payment method used to pay. Populated for payment methods that offer multiple payment options, like `korea_local`. Deprecated - use top-level type objects instead.',
    deprecated: true,
  })
  .meta({ ref: 'UnderlyingDetails' })

export type UnderlyingDetails = z.infer<typeof UnderlyingDetailsSchema>

export const SouthKoreaLocalCardTypeSchema = z
  .enum([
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
  ])
  .meta({ description: 'Type of Korean credit or debit card used to pay.' })
  .meta({ ref: 'SouthKoreaLocalCardType' })

export type SouthKoreaLocalCardType = z.infer<typeof SouthKoreaLocalCardTypeSchema>

export const CardLast4Schema = z
  .string()
  .meta({ description: 'Last four digits of the card used to pay.', examples: ['4242'] })
  .meta({ ref: 'CardLast4' })

export type CardLast4 = z.infer<typeof CardLast4Schema>

export const SouthKoreaLocalCardSchema = z
  .object({
    type: SouthKoreaLocalCardTypeSchema.exactOptional(),
    last4: CardLast4Schema.exactOptional(),
  })
  .meta({ description: 'Information about the Korean credit or debit card used to pay.' })
  .meta({ ref: 'SouthKoreaLocalCard' })

export type SouthKoreaLocalCard = z.infer<typeof SouthKoreaLocalCardSchema>

export const CardTypeSchema = z
  .enum([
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
  ])
  .meta({ description: 'Type of credit or debit card used to pay.' })
  .meta({ ref: 'CardType' })

export type CardType = z.infer<typeof CardTypeSchema>

export const CardExpiryMonthSchema = z
  .int()
  .meta({ description: 'Month of the expiry date of the card used to pay.', examples: [12] })
  .meta({ ref: 'CardExpiryMonth' })

export type CardExpiryMonth = z.infer<typeof CardExpiryMonthSchema>

export const CardExpiryYearSchema = z
  .int()
  .meta({ description: 'Year of the expiry date of the card used to pay.', examples: [2028] })
  .meta({ ref: 'CardExpiryYear' })

export type CardExpiryYear = z.infer<typeof CardExpiryYearSchema>

export const CardCardholderNameSchema = z
  .string()
  .meta({ description: 'The name on the card used to pay.' })
  .meta({ ref: 'CardCardholderName' })

export type CardCardholderName = z.infer<typeof CardCardholderNameSchema>

export const CardSchema = z
  .object({
    type: CardTypeSchema,
    last4: CardLast4Schema,
    expiry_month: CardExpiryMonthSchema,
    expiry_year: CardExpiryYearSchema,
    cardholder_name: CardCardholderNameSchema,
  })
  .meta({ description: 'Card metadata' })
  .meta({ ref: 'Card' })

export type Card = z.infer<typeof CardSchema>

export const TransactionPaypalSchema = z
  .object({
    email: z
      .string()
      .meta({
        description: 'Email address associated with the PayPal account.',
        examples: ['john.doe@example.com'],
      }),
    reference: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'PayPal billing agreement identifier. Only populated for subscription payments where a billing agreement was created between the customer and PayPal. `null` for one-off PayPal payments.',
      }),
  })
  .meta({ description: 'PayPal payment attempt metadata' })
  .meta({ ref: 'TransactionPaypal' })

export type TransactionPaypal = z.infer<typeof TransactionPaypalSchema>

export const MethodDetailsSchema = z
  .object({
    type: TransactionPaymentMethodTypeSchema,
    underlying_details: z
      .union([UnderlyingDetailsSchema, z.null()])
      .meta({ deprecated: true, readOnly: true }),
    south_korea_local_card: z
      .union([SouthKoreaLocalCardSchema, z.null()])
      .meta({
        description:
          'Information about the Korean credit or debit card used to pay. `null` unless `type` is `south_korea_local_card`.',
      }),
    card: z
      .union([CardSchema, z.null()])
      .meta({
        description:
          'Information about the credit or debit card used to pay. `null` unless `type` is `card`.',
      }),
    paypal: z
      .union([TransactionPaypalSchema, z.null()])
      .meta({
        description:
          'Information about the PayPal account used to pay. `null` unless `type` is `paypal`.',
      }),
  })
  .meta({ description: 'Information about the payment method used for a payment attempt.' })
  .meta({ ref: 'MethodDetails' })

export type MethodDetails = z.infer<typeof MethodDetailsSchema>

export const TransactionPaymentAttemptSchema = z
  .object({
    payment_attempt_id: z
      .string()
      .meta({
        description: 'UUID for this payment attempt.',
        examples: ['497f776b-851d-4ebf-89ab-8ba0f75d2d6a'],
      }),
    stored_payment_method_id: z
      .string()
      .meta({
        description:
          'UUID for the stored payment method used for this payment attempt. Deprecated - use `payment_method_id` instead.',
        examples: ['7636e781-3969-49f4-9c77-8226232e28a6'],
        deprecated: true,
      }),
    payment_method_id: z
      .union([PaymentMethodIdSchema, z.null()])
      .meta({
        description:
          'Paddle ID of the payment method used for this payment attempt, prefixed with `paymtd_`.',
      }),
    amount: z
      .string()
      .meta({
        description:
          'Amount for collection in the lowest denomination of a currency (e.g. cents for USD).',
        examples: ['1050'],
      }),
    status: PaymentAttemptStatusSchema,
    error_code: z
      .union([ErrorCodeSchema, z.null()])
      .meta({
        description:
          'Reason why a payment attempt failed. Returns `null` if payment captured successfully.',
      }),
    method_details: MethodDetailsSchema,
    created_at: CreatedAtSchema,
    captured_at: z
      .union([TimestampSchema, z.null()])
      .meta({
        description:
          'RFC 3339 datetime string of when this payment was captured. `null` if `status` is not `captured`.',
      }),
  })
  .meta({ readOnly: true })
  .meta({ ref: 'TransactionPaymentAttempt' })

export type TransactionPaymentAttempt = z.infer<typeof TransactionPaymentAttemptSchema>

export const TransactionCheckoutSchema = z
  .object({
    url: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'Paddle Checkout URL for this transaction, composed of the URL passed in the request or your default payment URL + `?_ptxn=` and the Paddle ID for this transaction.',
      }),
  })
  .meta({
    description:
      'Paddle Checkout details for this transaction. Returned for automatically-collected transactions and where `billing_details.enable_checkout` is `true` for manually-collected transactions; `null` otherwise.',
  })
  .meta({ ref: 'TransactionCheckout' })

export type TransactionCheckout = z.infer<typeof TransactionCheckoutSchema>

export const CustomerPaymentMethodTypeSchema = z
  .enum([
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
  ])
  .meta({ description: 'Type of payment method saved.' })
  .meta({ ref: 'CustomerPaymentMethodType' })

export type CustomerPaymentMethodType = z.infer<typeof CustomerPaymentMethodTypeSchema>

export const CustomerPaymentMethodOriginSchema = z
  .enum(['saved_during_purchase', 'subscription', 'subscription_saved_during_purchase'])
  .meta({ description: 'Describes how this payment method was saved.' })
  .meta({ ref: 'CustomerPaymentMethodOrigin' })

export type CustomerPaymentMethodOrigin = z.infer<typeof CustomerPaymentMethodOriginSchema>

export const SavedAtSchema = z.iso
  .datetime({ offset: true })
  .meta({
    description:
      'RFC 3339 datetime string of when this entity was saved. Set automatically by Paddle.',
    examples: ['2024-10-12T07:20:50.52Z'],
    readOnly: true,
  })
  .meta({ ref: 'SavedAt' })

export type SavedAt = z.infer<typeof SavedAtSchema>

export const PaddleIdSchema = z
  .string()
  .regex(/^[a-z]{3,10}_[a-z\d]{26}$/)
  .meta({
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
  .meta({ ref: 'PaddleId' })

export type PaddleId = z.infer<typeof PaddleIdSchema>

export const ReportStatusSchema = z
  .enum(['pending', 'ready', 'failed', 'expired'])
  .meta({
    description:
      "Status of this report. Set automatically by Paddle.\n\nReports are created as `pending` initially, then move to `ready` when they're available to download.",
    readOnly: true,
  })
  .meta({ ref: 'ReportStatus' })

export type ReportStatus = z.infer<typeof ReportStatusSchema>

export const VerificationTypeSchema = z
  .enum(['onboarding', 'domain'])
  .meta({ description: 'Type of verification.' })
  .meta({ ref: 'VerificationType' })

export type VerificationType = z.infer<typeof VerificationTypeSchema>

export const SubscriptionDiscountTypeSchema = z
  .enum(['recurring', 'one-off'])
  .meta({ description: 'Whether this discount applies for multiple billing periods.' })
  .meta({ ref: 'SubscriptionDiscountType' })

export type SubscriptionDiscountType = z.infer<typeof SubscriptionDiscountTypeSchema>

export const SubscriptionDiscountSchema = z
  .object({
    id: DiscountIdSchema,
    starts_at: z
      .union([TimestampSchema, z.null()])
      .meta({
        description:
          'RFC 3339 datetime string of when this discount was first applied. `null` for canceled subscriptions where a discount was redeemed but never applied to a transaction.',
      }),
    ends_at: z
      .union([TimestampSchema, z.null()])
      .meta({
        description:
          'RFC 3339 datetime string of when this discount no longer applies. Where a discount has `maximum_recurring_intervals`, this is the date of the last billing period where this discount applies. `null` where a discount recurs forever.',
      }),
    type: SubscriptionDiscountTypeSchema,
  })
  .meta({ description: 'Details of the discount applied to this subscription.' })
  .meta({ ref: 'SubscriptionDiscount' })

export type SubscriptionDiscount = z.infer<typeof SubscriptionDiscountSchema>

export const SubscriptionScheduledChangeActionSchema = z
  .enum(['cancel', 'pause', 'resume'])
  .meta({
    description: "Kind of change that's scheduled to be applied to this subscription.",
    readOnly: true,
  })
  .meta({ ref: 'SubscriptionScheduledChangeAction' })

export type SubscriptionScheduledChangeAction = z.infer<
  typeof SubscriptionScheduledChangeActionSchema
>

export const PriceSchema = z
  .object({
    id: PriceIdSchema.meta({ readOnly: true }),
    product_id: ProductIdSchema.meta({
      description: 'Paddle ID for the product that this price is for, prefixed with `pro_`.',
    }),
    description: z
      .string()
      .min(2)
      .max(500)
      .meta({
        description:
          'Internal description for this price, not shown to customers. Typically notes for your team.',
      }),
    type: CatalogTypeSchema.default('standard'),
    name: z.union([PriceNameSchema, z.null()]),
    billing_cycle: z
      .union([DurationSchema, z.null()])
      .meta({
        description:
          'How often this price should be charged. `null` if price is non-recurring (one-time).',
      }),
    trial_period: z
      .union([PriceTrialDurationSchema, z.null()])
      .meta({
        description:
          'Trial period for the product related to this price. The billing cycle begins once the trial period is over. `null` for no trial period. Requires `billing_cycle`.',
      }),
    tax_mode: TaxModeSchema.default('account_setting'),
    unit_price: MoneySchema.meta({
      description:
        'Base price. This price applies to all customers, except for customers located in countries where you have `unit_price_overrides`.',
    }),
    unit_price_overrides: z
      .array(UnitPriceOverrideSchema)
      .max(250)
      .meta({
        description:
          'List of unit price overrides. Use to override the base price with a custom price and currency for a country or group of countries.',
      }),
    quantity: PriceQuantitySchema.meta({
      description:
        'Limits on how many times the related product can be purchased at this price. Useful for discount campaigns.',
    }),
    status: StatusSchema.default('active'),
    custom_data: z
      .union([CustomDataSchema, z.null()])
      .meta({ description: 'Your own structured key-value data.' }),
    import_meta: z
      .union([ImportMetaSchema, z.null()])
      .meta({
        description: 'Import information for this entity. `null` if this entity is not imported.',
      }),
    created_at: CreatedAtSchema.meta({ readOnly: true }),
    updated_at: UpdatedAtSchema.meta({ readOnly: true }),
  })
  .meta({ description: 'Represents a price entity.' })
  .meta({ ref: 'Price' })

export type Price = z.infer<typeof PriceSchema>

export const SubscriptionScheduledChangeSchema = z
  .object({
    action: SubscriptionScheduledChangeActionSchema.meta({
      description: "Kind of change that's scheduled to be applied to this subscription.",
      readOnly: true,
    }),
    effective_at: TimestampSchema.meta({
      description: 'RFC 3339 datetime string of when this scheduled change takes effect.',
      readOnly: true,
    }),
    resume_at: z
      .union([TimestampSchema, z.null()])
      .meta({
        description:
          'RFC 3339 datetime string of when a paused subscription should resume. Only used for `pause` scheduled changes.',
        readOnly: true,
      }),
  })
  .meta({
    description:
      "Change that's scheduled to be applied to a subscription. Use the pause subscription, cancel subscription, and resume subscription operations to create scheduled changes. `null` if no scheduled changes.",
  })
  .meta({ ref: 'SubscriptionScheduledChange' })

export type SubscriptionScheduledChange = z.infer<typeof SubscriptionScheduledChangeSchema>

export const SubscriptionManagementUrlsSchema = z
  .object({
    update_payment_method: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'Link to the page for this subscription in the customer portal with the payment method update form pre-opened. Use as part of workflows to let customers update their payment details. `null` for manually-collected subscriptions.',
        examples: [
          'https://buyer-portal.paddle.com/subscriptions/sub_01gtewvbsyeqyhtp2vtc2mctq8/update-payment-method?token=',
        ],
      }),
    cancel: z
      .url()
      .meta({
        description:
          'Link to the page for this subscription in the customer portal with the subscription cancellation form pre-opened. Use as part of cancel subscription workflows.',
        examples: [
          'https://buyer-portal.paddle.com/subscriptions/sub_01gtewvbsyeqyhtp2vtc2mctq8/cancel?token=',
        ],
      }),
    view_subscription: z
      .url()
      .meta({
        description:
          'Link to the page for this subscription in the customer portal, with no form pre-opened. Use to let customers manage the subscription themselves rather than sending them into one specific action.',
        examples: [
          'https://buyer-portal.paddle.com/subscriptions/sub_01gtewvbsyeqyhtp2vtc2mctq8/view-subscription?token=',
        ],
      }),
  })
  .meta({
    description:
      "Customer portal deep links for this subscription.\n\nAuthenticated links are only returned when your API key has Customer portal session (Write) permission. For security, the `token` appended to authenticated links is temporary. You shouldn't store them.",
    readOnly: true,
  })
  .meta({ ref: 'SubscriptionManagementUrls' })

export type SubscriptionManagementUrls = z.infer<typeof SubscriptionManagementUrlsSchema>

export const ItemSubscriptionStatusSchema = z
  .enum(['active', 'inactive', 'trialing'])
  .meta({
    description: 'Status of this subscription item. Set automatically by Paddle.',
    readOnly: true,
  })
  .meta({ ref: 'ItemSubscriptionStatus' })

export type ItemSubscriptionStatus = z.infer<typeof ItemSubscriptionStatusSchema>

export const ItemSubscriptionSchema = z
  .object({
    status: ItemSubscriptionStatusSchema.meta({
      description: 'Status of this subscription item. Set automatically by Paddle.',
      readOnly: true,
    }),
    quantity: z.number().min(1).meta({ description: 'Quantity of this item on the subscription.' }),
    recurring: z
      .boolean()
      .meta({
        description: 'Whether this is a recurring item. `false` if one-time.',
        readOnly: true,
      }),
    created_at: CreatedAtSchema.meta({
      description: 'RFC 3339 datetime string of when this item was added to this subscription.',
      readOnly: true,
    }),
    updated_at: UpdatedAtSchema.meta({
      description:
        'RFC 3339 datetime string of when this item was last updated on this subscription.',
      readOnly: true,
    }),
    previously_billed_at: z
      .union([TimestampSchema, z.null()])
      .meta({
        description: 'RFC 3339 datetime string of when this item was last billed.',
        readOnly: true,
      }),
    next_billed_at: z
      .union([TimestampSchema, z.null()])
      .meta({
        description: 'RFC 3339 datetime string of when this item is next scheduled to be billed.',
        readOnly: true,
      }),
    trial_dates: z
      .union([TimePeriodSchema, z.null()])
      .meta({ description: 'Trial dates for this item.', readOnly: true }),
    price: PriceSchema.meta({
      description:
        'Related price entity for this item. This reflects the price entity at the time it was added to the subscription.',
      readOnly: true,
    }),
    product: ProductSchema.meta({
      description:
        'Related product entity for this item. This reflects the product entity at the time it was added to the subscription.',
      readOnly: true,
    }),
  })
  .meta({ description: 'Represents a subscription item.' })
  .meta({ ref: 'ItemSubscription' })

export type ItemSubscription = z.infer<typeof ItemSubscriptionSchema>

export const TransactionPreviewDetailsTaxRatesUsedItemSchema = z
  .object({
    tax_rate: z
      .string()
      .meta({
        description: 'Rate used to calculate tax for this transaction preview.',
        examples: ['0.2'],
        readOnly: true,
      }),
    totals: TotalsSchema.meta({
      description: 'Calculated totals for the tax applied to this transaction preview.',
    }),
  })
  .meta({ ref: 'TransactionPreviewDetailsTaxRatesUsedItem' })

export type TransactionPreviewDetailsTaxRatesUsedItem = z.infer<
  typeof TransactionPreviewDetailsTaxRatesUsedItemSchema
>

export const ProductPreviewSchema = z
  .object({
    id: z
      .union([ProductIdSchema, z.null()])
      .meta({
        description:
          'Unique Paddle ID for this product, prefixed with `pro_`.\nThe value is null for custom products being previewed.',
        readOnly: true,
      }),
    name: ProductNameSchema,
    description: z
      .union([z.string(), z.null()])
      .meta({ description: 'Short description for this product.' }),
    type: CatalogTypeSchema.default('standard'),
    tax_category: TaxCategorySchema,
    image_url: z
      .union([ImageUrlSchema, z.null(), EmptyStringSchema])
      .meta({
        description:
          'Image for this product. Included in the checkout and on some customer documents.',
      }),
    custom_data: z
      .union([CustomDataSchema, z.null()])
      .meta({ description: 'Your own structured key-value data.' }),
    status: StatusSchema.default('active'),
    import_meta: z
      .union([ImportMetaSchema, z.null()])
      .meta({
        description: 'Import information for this entity. `null` if this entity is not imported.',
      }),
    created_at: CreatedAtSchema.meta({ readOnly: true }),
    updated_at: UpdatedAtSchema.meta({ readOnly: true }),
  })
  .meta({ description: 'Represents a product (preview) entity.' })
  .meta({ ref: 'ProductPreview' })

export type ProductPreview = z.infer<typeof ProductPreviewSchema>

export const TransactionPreviewLineItemSchema = z
  .object({
    price_id: z
      .union([PriceIdSchema, z.null()])
      .meta({
        description:
          'Paddle ID for the price related to this transaction line item, prefixed with `pri_`.\nThe value is null for custom prices being previewed.',
        readOnly: true,
      }),
    quantity: z
      .int()
      .meta({ description: 'Quantity of this transaction line item.', readOnly: true }),
    tax_rate: z
      .string()
      .meta({
        description: 'Rate used to calculate tax for this transaction line item.',
        examples: ['0.2'],
        readOnly: true,
      }),
    unit_totals: TotalsSchema.meta({
      description:
        'Breakdown of the charge for one unit in the lowest denomination of a currency (e.g. cents for USD).',
      readOnly: true,
    }),
    totals: TotalsSchema.meta({ readOnly: true }),
    product: ProductPreviewSchema.meta({
      description: 'Related product entity for this transaction line item price.',
      readOnly: true,
    }),
    proration: z
      .union([TransactionItemProrationSchema, z.null()])
      .meta({ description: 'How proration was calculated for this item.' }),
  })
  .meta({
    description:
      'Information about line items for this transaction preview. Different from transaction preview `items` as they include totals calculated by Paddle. Considered the source of truth for line item totals.',
  })
  .meta({ ref: 'TransactionPreviewLineItem' })

export type TransactionPreviewLineItem = z.infer<typeof TransactionPreviewLineItemSchema>

export const TransactionPreviewDetailsSchema = z
  .object({
    tax_rates_used: z
      .array(TransactionPreviewDetailsTaxRatesUsedItemSchema)
      .meta({
        description: 'List of tax rates applied to this transaction preview.',
        readOnly: true,
      }),
    totals: TransactionTotalsSchema.meta({
      description:
        'Breakdown of the total for a transaction preview. `fee` and `earnings` always return `null` for transaction previews.',
    }),
    line_items: z
      .array(TransactionPreviewLineItemSchema)
      .meta({
        description:
          'Information about line items for this transaction preview. Different from transaction preview `items` as they include totals calculated by Paddle. Considered the source of truth for line item totals.',
      }),
  })
  .meta({
    description:
      'Calculated totals for a transaction preview, including discounts, tax, and currency conversion. Considered the source of truth for totals on a transaction preview.',
    readOnly: true,
  })
  .meta({ ref: 'TransactionPreviewDetails' })

export type TransactionPreviewDetails = z.infer<typeof TransactionPreviewDetailsSchema>

export const AdjustmentPreviewSchema = z
  .object({
    transaction_id: TransactionIdSchema.meta({
      description:
        'Paddle ID for this transaction entity that this adjustment relates to, prefixed with `txn_`.',
    }),
    items: z
      .array(AdjustmentItemSchema)
      .max(100)
      .meta({ description: 'List of transaction items that this adjustment is for.' }),
    totals: AdjustmentTotalsSchema.meta({ description: 'Calculated totals for this adjustment.' }),
  })
  .meta({ description: 'Represents an adjustment entity when previewing adjustments.' })
  .meta({ ref: 'AdjustmentPreview' })

export type AdjustmentPreview = z.infer<typeof AdjustmentPreviewSchema>

export const SubscriptionNextTransactionSchema = z
  .object({
    billing_period: TimePeriodSchema.meta({
      description: 'Billing period for the next transaction.',
    }),
    details: TransactionPreviewDetailsSchema,
    adjustments: z
      .array(AdjustmentPreviewSchema)
      .meta({ description: 'Preview of adjustments for the next transaction.' }),
  })
  .meta({
    description:
      "Preview of the next transaction for this subscription. May include prorated charges that aren't yet billed and one-time charges. `null` if the subscription is scheduled to cancel or pause.",
    readOnly: true,
  })
  .meta({ ref: 'SubscriptionNextTransaction' })

export type SubscriptionNextTransaction = z.infer<typeof SubscriptionNextTransactionSchema>

export const ImportMetaSubscriptionSchema = z
  .object({
    external_id: z.union([ExternalIdSchema, z.null()]).exactOptional(),
    imported_from: z
      .string()
      .min(1)
      .max(200)
      .meta({
        description: 'Name of the platform or provider where this entity was imported from.',
        examples: ['paddle_classic'],
      }),
  })
  .meta({
    description:
      'Import information for the subscription entity. `null` if this entity is not imported.',
  })
  .meta({ ref: 'ImportMetaSubscription' })

export type ImportMetaSubscription = z.infer<typeof ImportMetaSubscriptionSchema>

export const SubscriptionConsentRequirementIdSchema = z
  .string()
  .regex(/^subconreq_[a-z\d]{26}$/)
  .meta({
    description:
      'Unique Paddle ID for this subscription consent requirement entity, prefixed with `subconreq_`.',
    examples: ['subconreq_01gm302t81w94gyjpjpqypkzkf'],
  })
  .meta({ ref: 'SubscriptionConsentRequirementId' })

export type SubscriptionConsentRequirementId = z.infer<
  typeof SubscriptionConsentRequirementIdSchema
>

export const SubscriptionConsentRequirementTypeSchema = z
  .enum(['trial_ending', 'introductory_discount_ending'])
  .meta({ description: 'Type of consent required for successful renewal.' })
  .meta({ ref: 'SubscriptionConsentRequirementType' })

export type SubscriptionConsentRequirementType = z.infer<
  typeof SubscriptionConsentRequirementTypeSchema
>

export const SubscriptionConsentRequirementStatusSchema = z
  .enum(['pending', 'granted', 'voided'])
  .meta({ description: 'Status of this consent requirement.' })
  .meta({ ref: 'SubscriptionConsentRequirementStatus' })

export type SubscriptionConsentRequirementStatus = z.infer<
  typeof SubscriptionConsentRequirementStatusSchema
>

export const SubscriptionConsentRequirementSchema = z
  .object({
    id: SubscriptionConsentRequirementIdSchema,
    requirement: SubscriptionConsentRequirementTypeSchema.meta({
      description: 'Type of consent required for successful renewal.',
    }),
    status: SubscriptionConsentRequirementStatusSchema.meta({
      description: 'Status of this consent requirement.',
    }),
    created_at: CreatedAtSchema.meta({ readOnly: true }),
    consent_period: z
      .union([TimePeriodSchema, z.null()])
      .meta({
        description:
          'Period during which consent for this subscription can be granted. `null` if there is no `next_billed_at` or the consent requirement does not apply to the current billing period.',
      }),
    granted_at: z
      .union([TimestampSchema, z.null()])
      .meta({
        description:
          'RFC 3339 datetime string of when the customer granted their consent. `null` if not yet granted.',
      }),
    voided_at: z
      .union([TimestampSchema, z.null()])
      .meta({
        description:
          'RFC 3339 datetime string of when consent was voided or no longer required. `null` if not voided.',
      }),
  })
  .meta({
    description:
      'Represents a specific condition under which explicit customer consent is, or was, mandated for a subscription renewal.',
  })
  .meta({ ref: 'SubscriptionConsentRequirement' })

export type SubscriptionConsentRequirement = z.infer<typeof SubscriptionConsentRequirementSchema>

export const CountryCodeIso3SupportedSchema = z
  .enum([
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
  ])
  .meta({
    description:
      "Three-letter code for a country that Paddle supports sales to. Typically an ISO 3166-1 alpha-3 code, though Paddle uses a small number of codes that ISO doesn't currently assign.",
  })
  .meta({ ref: 'CountryCodeIso3Supported' })

export type CountryCodeIso3Supported = z.infer<typeof CountryCodeIso3SupportedSchema>

export const CountryCodeIso3NonSupportedSchema = z
  .enum([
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
  ])
  .meta({
    description:
      "Three-letter code for a country that Paddle doesn't support sales to. Typically an ISO 3166-1 alpha-3 code, though Paddle uses a small number of codes that ISO doesn't currently assign.",
  })
  .meta({ ref: 'CountryCodeIso3NonSupported' })

export type CountryCodeIso3NonSupported = z.infer<typeof CountryCodeIso3NonSupportedSchema>

export const CountryCodeIso3Schema = z
  .xor([CountryCodeIso3SupportedSchema, CountryCodeIso3NonSupportedSchema])
  .meta({
    description:
      "Three-letter code for the country. Typically an ISO 3166-1 alpha-3 code, though Paddle uses a small number of codes that ISO doesn't currently assign.",
  })
  .meta({ ref: 'CountryCodeIso3' })

export type CountryCodeIso3 = z.infer<typeof CountryCodeIso3Schema>

export const CheckoutDomainApprovalStatusQuerySchema = z
  .enum(['pending_review', 'approved', 'rejected', 'in_review', 'action_required'])
  .meta({ description: 'Status filter for listing checkout domains.' })
  .meta({ ref: 'CheckoutDomainApprovalStatusQuery' })

export type CheckoutDomainApprovalStatusQuery = z.infer<
  typeof CheckoutDomainApprovalStatusQuerySchema
>

export const CheckoutDomainIdSchema = z
  .string()
  .regex(/^chedom_[a-z\d]{26}$/)
  .meta({
    description: 'Unique Paddle ID for this checkout domain entity, prefixed with `chedom_`.',
    examples: ['chedom_01kkertpke0gv2t61p1pq8v23x'],
  })
  .meta({ ref: 'CheckoutDomainId' })

export type CheckoutDomainId = z.infer<typeof CheckoutDomainIdSchema>

export const CheckoutDomainApprovalStatusSchema = z
  .enum(['pending_review', 'approved', 'rejected', 'in_review', 'action_required'])
  .meta({
    description:
      'Approval status of this checkout domain. Checkout domains are created as `pending_review`. It can be `pending_review`, `approved`, `rejected`, `in_review`, or `action_required`.',
  })
  .meta({ ref: 'CheckoutDomainApprovalStatus' })

export type CheckoutDomainApprovalStatus = z.infer<typeof CheckoutDomainApprovalStatusSchema>

export const CheckoutDomainPaymentMethodVerificationStatusSchema = z
  .enum(['verified', 'unverified'])
  .meta({ description: 'Payment method verification status for this checkout domain.' })
  .meta({ ref: 'CheckoutDomainPaymentMethodVerificationStatus' })

export type CheckoutDomainPaymentMethodVerificationStatus = z.infer<
  typeof CheckoutDomainPaymentMethodVerificationStatusSchema
>

export const CheckoutDomainApplePayVerificationSchema = z
  .object({ status: CheckoutDomainPaymentMethodVerificationStatusSchema })
  .meta({ description: 'Apple Pay verification status for this checkout domain.' })
  .meta({ ref: 'CheckoutDomainApplePayVerification' })

export type CheckoutDomainApplePayVerification = z.infer<
  typeof CheckoutDomainApplePayVerificationSchema
>

export const CheckoutDomainPaymentMethodVerificationSchema = z
  .object({ apple_pay: CheckoutDomainApplePayVerificationSchema })
  .meta({ description: 'Payment method verification status for this checkout domain.' })
  .meta({ ref: 'CheckoutDomainPaymentMethodVerification' })

export type CheckoutDomainPaymentMethodVerification = z.infer<
  typeof CheckoutDomainPaymentMethodVerificationSchema
>

export const CheckoutDomainSchema = z
  .object({
    id: CheckoutDomainIdSchema.meta({ readOnly: true }),
    domain: CheckoutDomainHostSchema,
    status: CheckoutDomainApprovalStatusSchema,
    payment_method_verification: CheckoutDomainPaymentMethodVerificationSchema.meta({
      readOnly: true,
    }),
    created_at: CreatedAtSchema.meta({ readOnly: true }),
    updated_at: UpdatedAtSchema.meta({ readOnly: true }),
  })
  .meta({ description: 'Represents a checkout domain entity.' })
  .meta({ ref: 'CheckoutDomain' })

export type CheckoutDomain = z.infer<typeof CheckoutDomainSchema>

export const CheckoutDomainPaymentMethodSchema = z
  .literal('apple_pay')
  .meta({ description: 'Payment method to verify. Currently only apple_pay is supported.' })
  .meta({ ref: 'CheckoutDomainPaymentMethod' })

export type CheckoutDomainPaymentMethod = z.infer<typeof CheckoutDomainPaymentMethodSchema>

export const CheckoutDomainVerifyPaymentMethodSchema = z
  .strictObject({ payment_method: CheckoutDomainPaymentMethodSchema })
  .meta({ description: 'Represents a request to verify a payment method for a checkout domain.' })
  .meta({ ref: 'CheckoutDomainVerifyPaymentMethod' })

export type CheckoutDomainVerifyPaymentMethod = z.infer<
  typeof CheckoutDomainVerifyPaymentMethodSchema
>

export const AudienceOptInSchema = z
  .enum(['never', 'choice'])
  .meta({ description: 'Whether the marketing consent checkbox is shown at checkout.' })
  .meta({ ref: 'AudienceOptIn' })

export type AudienceOptIn = z.infer<typeof AudienceOptInSchema>

export const CheckoutFeaturesSchema = z
  .object({
    discounts_enabled: z
      .boolean()
      .meta({ description: 'Whether customers can enter discount codes at checkout.' }),
    audience_opt_in: AudienceOptInSchema.meta({
      description: 'Whether the marketing consent checkbox is shown at checkout.',
    }),
    saved_payment_methods_enabled: z
      .boolean()
      .meta({
        description: 'Whether customers can save payment methods at checkout for future purchases.',
      }),
  })
  .meta({ description: 'Represents the checkout feature settings for your account.' })
  .meta({ ref: 'CheckoutFeatures' })

export type CheckoutFeatures = z.infer<typeof CheckoutFeaturesSchema>

export const CheckoutFeaturesUpdateSchema = z
  .strictObject({
    discounts_enabled: z
      .boolean()
      .meta({ description: 'Whether customers can enter discount codes at checkout.' })
      .exactOptional(),
    audience_opt_in: AudienceOptInSchema.meta({
      description: 'Whether the marketing consent checkbox is shown at checkout.',
    }).exactOptional(),
    saved_payment_methods_enabled: z
      .boolean()
      .meta({
        description: 'Whether customers can save payment methods at checkout for future purchases.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Represents the checkout feature settings for your account when updating them.',
  })
  .meta({ ref: 'CheckoutFeaturesUpdate' })

export type CheckoutFeaturesUpdate = z.infer<typeof CheckoutFeaturesUpdateSchema>

export const CheckoutPaymentMethodSettingSchema = z
  .object({
    enabled: z
      .boolean()
      .meta({
        description:
          'Whether this payment method is enabled for checkout. A payment method is offered at checkout only when `enabled` and `available` are both `true`. The stored preference is returned even while `available` is `false`.',
      }),
    available: z
      .boolean()
      .meta({
        description: 'Whether Paddle offers this payment method on your account. Set by Paddle.',
        readOnly: true,
      }),
  })
  .meta({ description: 'Settings for an individual payment method at checkout.' })
  .meta({ ref: 'CheckoutPaymentMethodSetting' })

export type CheckoutPaymentMethodSetting = z.infer<typeof CheckoutPaymentMethodSettingSchema>

export const CheckoutPaymentMethodsSchema = z
  .object({
    alipay: CheckoutPaymentMethodSettingSchema.meta({
      description: 'Settings for the Alipay payment method.',
    }),
    apple_pay: CheckoutPaymentMethodSettingSchema.meta({
      description: 'Settings for the Apple Pay payment method.',
    }),
    bancontact: CheckoutPaymentMethodSettingSchema.meta({
      description: 'Settings for the Bancontact payment method.',
    }),
    blik: CheckoutPaymentMethodSettingSchema.meta({
      description: 'Settings for the BLIK payment method.',
    }),
    card: CheckoutPaymentMethodSettingSchema.meta({
      description: 'Settings for the card payment method.',
    }),
    google_pay: CheckoutPaymentMethodSettingSchema.meta({
      description: 'Settings for the Google Pay payment method.',
    }),
    ideal: CheckoutPaymentMethodSettingSchema.meta({
      description: 'Settings for the iDEAL payment method.',
    }),
    kakao_pay: CheckoutPaymentMethodSettingSchema.meta({
      description: 'Settings for the KakaoPay payment method.',
    }),
    mb_way: CheckoutPaymentMethodSettingSchema.meta({
      description: 'Settings for the MB WAY payment method.',
    }),
    naver_pay: CheckoutPaymentMethodSettingSchema.meta({
      description: 'Settings for the Naver Pay payment method.',
    }),
    payco: CheckoutPaymentMethodSettingSchema.meta({
      description: 'Settings for the Payco payment method.',
    }),
    paypal: CheckoutPaymentMethodSettingSchema.meta({
      description: 'Settings for the PayPal payment method.',
    }),
    pix: CheckoutPaymentMethodSettingSchema.meta({
      description: 'Settings for the Pix payment method.',
    }),
    samsung_pay: CheckoutPaymentMethodSettingSchema.meta({
      description: 'Settings for the Samsung Pay payment method.',
    }),
    south_korea_local_card: CheckoutPaymentMethodSettingSchema.meta({
      description: 'Settings for the South Korea local card payment method.',
    }),
    upi: CheckoutPaymentMethodSettingSchema.meta({
      description: 'Settings for the UPI payment method.',
    }),
    wechat_pay: CheckoutPaymentMethodSettingSchema.meta({
      description: 'Settings for the WeChat Pay payment method.',
    }),
  })
  .meta({
    description:
      'Settings for each supported payment method. Every supported payment method is always present; new payment methods appear as new keys when Paddle adds them.',
  })
  .meta({ ref: 'CheckoutPaymentMethods' })

export type CheckoutPaymentMethods = z.infer<typeof CheckoutPaymentMethodsSchema>

export const CheckoutPaymentMethodSettingsSchema = z
  .object({
    payment_methods: CheckoutPaymentMethodsSchema.meta({
      description:
        'Settings for each payment method available at checkout, keyed by payment method. Every supported payment method is always present.',
    }),
  })
  .meta({ description: 'Represents the checkout payment method settings for your account.' })
  .meta({ ref: 'CheckoutPaymentMethodSettings' })

export type CheckoutPaymentMethodSettings = z.infer<typeof CheckoutPaymentMethodSettingsSchema>

export const CheckoutPaymentMethodSettingUpdateSchema = z
  .strictObject({
    enabled: z
      .boolean()
      .meta({ description: 'Whether this payment method is enabled for checkout.' }),
  })
  .meta({ description: 'Settings to update for an individual payment method at checkout.' })
  .meta({ ref: 'CheckoutPaymentMethodSettingUpdate' })

export type CheckoutPaymentMethodSettingUpdate = z.infer<
  typeof CheckoutPaymentMethodSettingUpdateSchema
>

export const CheckoutPaymentMethodsUpdateSchema = z
  .object({
    alipay: CheckoutPaymentMethodSettingUpdateSchema.meta({
      description: 'Settings to update for the Alipay payment method.',
    }).exactOptional(),
    apple_pay: CheckoutPaymentMethodSettingUpdateSchema.meta({
      description: 'Settings to update for the Apple Pay payment method.',
    }).exactOptional(),
    bancontact: CheckoutPaymentMethodSettingUpdateSchema.meta({
      description: 'Settings to update for the Bancontact payment method.',
    }).exactOptional(),
    blik: CheckoutPaymentMethodSettingUpdateSchema.meta({
      description: 'Settings to update for the BLIK payment method.',
    }).exactOptional(),
    card: CheckoutPaymentMethodSettingUpdateSchema.meta({
      description: 'Settings to update for the card payment method.',
    }).exactOptional(),
    google_pay: CheckoutPaymentMethodSettingUpdateSchema.meta({
      description: 'Settings to update for the Google Pay payment method.',
    }).exactOptional(),
    ideal: CheckoutPaymentMethodSettingUpdateSchema.meta({
      description: 'Settings to update for the iDEAL payment method.',
    }).exactOptional(),
    kakao_pay: CheckoutPaymentMethodSettingUpdateSchema.meta({
      description: 'Settings to update for the KakaoPay payment method.',
    }).exactOptional(),
    mb_way: CheckoutPaymentMethodSettingUpdateSchema.meta({
      description: 'Settings to update for the MB WAY payment method.',
    }).exactOptional(),
    naver_pay: CheckoutPaymentMethodSettingUpdateSchema.meta({
      description: 'Settings to update for the Naver Pay payment method.',
    }).exactOptional(),
    payco: CheckoutPaymentMethodSettingUpdateSchema.meta({
      description: 'Settings to update for the Payco payment method.',
    }).exactOptional(),
    paypal: CheckoutPaymentMethodSettingUpdateSchema.meta({
      description: 'Settings to update for the PayPal payment method.',
    }).exactOptional(),
    pix: CheckoutPaymentMethodSettingUpdateSchema.meta({
      description: 'Settings to update for the Pix payment method.',
    }).exactOptional(),
    samsung_pay: CheckoutPaymentMethodSettingUpdateSchema.meta({
      description: 'Settings to update for the Samsung Pay payment method.',
    }).exactOptional(),
    south_korea_local_card: CheckoutPaymentMethodSettingUpdateSchema.meta({
      description: 'Settings to update for the South Korea local card payment method.',
    }).exactOptional(),
    upi: CheckoutPaymentMethodSettingUpdateSchema.meta({
      description: 'Settings to update for the UPI payment method.',
    }).exactOptional(),
    wechat_pay: CheckoutPaymentMethodSettingUpdateSchema.meta({
      description: 'Settings to update for the WeChat Pay payment method.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Payment methods to update, keyed by payment method. Send only the payment methods that you want to change. Payment methods that you omit keep their current value.',
  })
  .meta({ ref: 'CheckoutPaymentMethodsUpdate' })

export type CheckoutPaymentMethodsUpdate = z.infer<typeof CheckoutPaymentMethodsUpdateSchema>

export const CheckoutPaymentMethodSettingsUpdateSchema = z
  .strictObject({
    payment_methods: CheckoutPaymentMethodsUpdateSchema.meta({
      description:
        'Settings to update for each payment method, keyed by payment method. Send only the payment methods that you want to change.',
    }),
  })
  .meta({
    description:
      'Represents the checkout payment method settings for your account when updating them.',
  })
  .meta({ ref: 'CheckoutPaymentMethodSettingsUpdate' })

export type CheckoutPaymentMethodSettingsUpdate = z.infer<
  typeof CheckoutPaymentMethodSettingsUpdateSchema
>

export const CheckoutRecoveryDiscountTypeSchema = z
  .literal('percentage')
  .meta({ description: 'Kind of discount offered in a checkout recovery email.' })
  .meta({ ref: 'CheckoutRecoveryDiscountType' })

export type CheckoutRecoveryDiscountType = z.infer<typeof CheckoutRecoveryDiscountTypeSchema>

export const CheckoutRecoveryDiscountSchema = z
  .strictObject({
    type: CheckoutRecoveryDiscountTypeSchema.meta({
      description: 'Kind of discount. `percentage` is the only kind.',
    }),
    amount: z
      .string()
      .regex(/^(100|[1-9][0-9]?)$/)
      .meta({
        description:
          'Percentage taken off the transaction total, as a string containing a whole number from `1` to `100`.\n\n`"10"` means 10%.',
        examples: ['10'],
      }),
  })
  .meta({ description: 'Discount offered in a checkout recovery email.' })
  .meta({ ref: 'CheckoutRecoveryDiscount' })

export type CheckoutRecoveryDiscount = z.infer<typeof CheckoutRecoveryDiscountSchema>

export const CheckoutRecoverySchema = z
  .strictObject({
    enabled: z
      .boolean()
      .meta({ description: 'Whether Paddle emails customers who abandon a checkout.' }),
    discount: z
      .union([CheckoutRecoveryDiscountSchema, z.null()])
      .meta({
        description:
          'Discount offered in the recovery email, or `null` when no discount is offered.',
      }),
  })
  .meta({ description: 'Represents the checkout recovery settings for your account.' })
  .meta({ ref: 'CheckoutRecovery' })

export type CheckoutRecovery = z.infer<typeof CheckoutRecoverySchema>

export const CheckoutRecoveryDiscountUpdateSchema = z
  .strictObject({
    type: CheckoutRecoveryDiscountTypeSchema.meta({
      description: 'Kind of discount. `percentage` is the only kind.',
    }),
    amount: z
      .string()
      .regex(/^(100|[1-9][0-9]?)$/)
      .meta({
        description:
          'Percentage taken off the transaction total, as a string containing a whole number from `1` to `100`.\n\n`"10"` means 10%.',
        examples: ['10'],
      }),
  })
  .meta({ description: 'Discount to offer in a checkout recovery email.' })
  .meta({ ref: 'CheckoutRecoveryDiscountUpdate' })

export type CheckoutRecoveryDiscountUpdate = z.infer<typeof CheckoutRecoveryDiscountUpdateSchema>

export const CheckoutRecoveryUpdateSchema = z
  .strictObject({
    enabled: z
      .boolean()
      .meta({ description: 'Whether Paddle emails customers who abandon a checkout.' })
      .exactOptional(),
    discount: z
      .union([CheckoutRecoveryDiscountUpdateSchema, z.null()])
      .meta({
        description: 'Discount offered in the recovery email. Pass `null` to stop offering one.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Represents the checkout recovery settings for your account when updating them.',
  })
  .meta({ ref: 'CheckoutRecoveryUpdate' })

export type CheckoutRecoveryUpdate = z.infer<typeof CheckoutRecoveryUpdateSchema>

export const CheckoutStylesOverlaySchema = z
  .object({
    primary_checkout_color: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'Brand color for overlay checkout, as a six-digit hex code including the leading `#`.\n\n`null` when no brand color is set, in which case the default checkout color applies.',
      }),
  })
  .meta({ description: 'Represents the overlay checkout style settings for your account.' })
  .meta({ ref: 'CheckoutStylesOverlay' })

export type CheckoutStylesOverlay = z.infer<typeof CheckoutStylesOverlaySchema>

export const CheckoutStylesOverlayUpdateSchema = z
  .strictObject({
    primary_checkout_color: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'Brand color for overlay checkout, as a six-digit hex code including the leading `#`.\n\nPass `null` to clear the brand color and fall back to the default checkout color.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents the overlay checkout style settings for your account when updating them.',
  })
  .meta({ ref: 'CheckoutStylesOverlayUpdate' })

export type CheckoutStylesOverlayUpdate = z.infer<typeof CheckoutStylesOverlayUpdateSchema>

export const CheckoutUrlSchema = z
  .object({
    default_url: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'URL that Paddle opens when a checkout is created without a URL of its own. `null` until set.\n\nMust use `https`. In live accounts, its domain must also be an approved checkout domain for your account.\n\nPaddle appends `?_ptxn=` and the transaction ID to this URL. The page must have Paddle.js set up to read it and open the checkout.',
      }),
  })
  .meta({ description: 'Represents the checkout URL settings for your account.' })
  .meta({ ref: 'CheckoutUrl' })

export type CheckoutUrl = z.infer<typeof CheckoutUrlSchema>

export const CheckoutUrlUpdateSchema = z
  .strictObject({
    default_url: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'URL that Paddle opens when a checkout is created without a URL of its own. Pass `null` to clear it.\n\nMust use `https`. In live accounts, its domain must also be an approved checkout domain for your account.\n\nPaddle appends `?_ptxn=` and the transaction ID to this URL. The page must have Paddle.js set up to read it and open the checkout.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Represents the checkout URL settings for your account when updating them.',
  })
  .meta({ ref: 'CheckoutUrlUpdate' })

export type CheckoutUrlUpdate = z.infer<typeof CheckoutUrlUpdateSchema>

export const ClientTokensStatusQuerySchema = z
  .enum(['active', 'revoked'])
  .meta({ ref: 'ClientTokensStatusQuery' })

export type ClientTokensStatusQuery = z.infer<typeof ClientTokensStatusQuerySchema>

export const ClientTokenSchema = z
  .strictObject({
    id: ClientTokenIdSchema.meta({
      description:
        'Unique Paddle ID for this client-side token entity, prefixed with `ctkn_`. Not used for Paddle.js authentication; use `token` for authentication.',
      readOnly: true,
    }),
    token: ClientTokenTokenSchema.meta({ readOnly: true }),
    name: ClientTokenNameSchema,
    description: z.union([ClientTokenDescriptionSchema, z.null()]),
    status: ClientTokenStatusSchema.default('active'),
    revoked_at: z
      .union([TimestampSchema, z.null()])
      .meta({
        description:
          'RFC 3339 datetime string of when this client-side token was revoked. `null` if not revoked.',
        readOnly: true,
      }),
    created_at: CreatedAtSchema.meta({ readOnly: true }),
    updated_at: UpdatedAtSchema.meta({ readOnly: true }),
  })
  .meta({ description: 'Represents a client-side token entity.' })
  .meta({ ref: 'ClientToken' })

export type ClientToken = z.infer<typeof ClientTokenSchema>

export const ClientTokenCreateSchema = z
  .strictObject({
    name: ClientTokenNameSchema,
    description: z.union([ClientTokenDescriptionSchema, z.null()]).exactOptional(),
  })
  .meta({ description: 'Represents a client-side token entity.' })
  .meta({ ref: 'ClientTokenCreate' })

export type ClientTokenCreate = z.infer<typeof ClientTokenCreateSchema>

export const ClientTokenUpdateSchema = z
  .strictObject({ status: ClientTokenStatusSchema.default('active') })
  .meta({ description: 'Represents a client-side token entity.' })
  .meta({ ref: 'ClientTokenUpdate' })

export type ClientTokenUpdate = z.infer<typeof ClientTokenUpdateSchema>

export const CountryDefinitionTaxModeSchema = z
  .enum(['internal', 'external'])
  .meta({
    description: 'How tax is presented for prices to customers in this country by default.',
    readOnly: true,
  })
  .meta({ ref: 'CountryDefinitionTaxMode' })

export type CountryDefinitionTaxMode = z.infer<typeof CountryDefinitionTaxModeSchema>

export const CountryDefinitionSchema = z
  .object({
    iso: CountryCodeSchema.meta({
      description:
        "Two-letter code for the country. Typically an ISO 3166-1 alpha-2 code, though Paddle uses a small number of codes that ISO doesn't currently assign.",
      readOnly: true,
    }),
    iso3: CountryCodeIso3Schema.meta({
      description:
        "Three-letter code for the country. Typically an ISO 3166-1 alpha-3 code, though Paddle uses a small number of codes that ISO doesn't currently assign.",
      readOnly: true,
    }),
    name: z
      .string()
      .meta({
        description:
          'Formal English name of the country, in uppercase ASCII characters only. Typically the ISO 3166-1 name. Use `printable_name` for display.',
        readOnly: true,
      }),
    printable_name: z
      .string()
      .meta({
        description: 'Common English name of the country, formatted for display.',
        readOnly: true,
      }),
    uses_postal_code: z
      .boolean()
      .meta({
        description: 'Whether Paddle requires a postal code as part of addresses in this country.',
        readOnly: true,
      }),
    transaction_currency: CurrencyCodeSchema.meta({
      description:
        'Currency used for automatic price conversion when the customer is in this country.',
      readOnly: true,
    }),
    payout_currency: CurrencyCodePayoutSchema.meta({
      description:
        'Default payout currency for this country. You can set your payout currency in the dashboard, so it may differ from this default.',
      readOnly: true,
    }),
    allow_sales: z
      .boolean()
      .meta({
        description:
          "Whether Paddle supports sales to customers in this country. `false` means sales aren't permitted. This typically means a country is restricted by sanctions or policy, uses a withdrawn ISO 3166-1 code, or has no commercial applicability. Other risk and compliance checks may still prevent an individual sale.",
        readOnly: true,
      }),
    has_regions: z
      .boolean()
      .meta({
        description:
          'Whether Paddle holds region data for this country. Regions are only defined where sales are restricted below country level.',
        readOnly: true,
      }),
    tax_mode: CountryDefinitionTaxModeSchema.meta({
      description: 'How tax is presented for prices to customers in this country by default.',
      readOnly: true,
    }),
  })
  .meta({ description: 'Metadata about a country that Paddle knows about.' })
  .meta({ ref: 'CountryDefinition' })

export type CountryDefinition = z.infer<typeof CountryDefinitionSchema>

export const CurrencyDefinitionSchema = z
  .object({
    code: CurrencyCodeSchema.meta({
      description: 'Three-letter ISO 4217 code for the currency.',
      readOnly: true,
    }),
    name: z.string().meta({ description: 'Full name of the currency.', readOnly: true }),
    decimal_places: z
      .int()
      .meta({
        description: 'The number of decimal places in the common notation of the currency.',
        readOnly: true,
      }),
    can_be_balance: z
      .boolean()
      .meta({
        description:
          'Whether you can hold your balance in this currency. You can set your balance currency in the dashboard.',
        readOnly: true,
      }),
    applicable_countries: z
      .array(CountryCodeSupportedSchema)
      .meta({
        description:
          'Countries where this currency is used for automatic price conversion. Only includes countries that Paddle supports sales to. You can set up automatic currency conversion in the dashboard.',
        readOnly: true,
      }),
    minimum_payment_amount: z
      .string()
      .meta({
        description:
          "Minimum charge for this currency in the lowest denomination for this currency, for example 10 USD = 1000 (cents). Payment can't be attempted for a transaction or checkout below this amount.",
        readOnly: true,
      }),
  })
  .meta({ description: 'Metadata about a currency that Paddle supports.', readOnly: true })
  .meta({ ref: 'CurrencyDefinition' })

export type CurrencyDefinition = z.infer<typeof CurrencyDefinitionSchema>

export const CurrencyConversionSchema = z
  .object({
    enabled: z
      .boolean()
      .meta({
        description:
          "Whether Paddle automatically converts prices into this currency for a customer whose local currency it is. It doesn't control which currencies you can price in, and it isn't a charge permission.",
      }),
  })
  .meta({ description: 'Conversion settings for one currency.' })
  .meta({ ref: 'CurrencyConversion' })

export type CurrencyConversion = z.infer<typeof CurrencyConversionSchema>

export const CurrencyConversionsSchema = z
  .record(z.string(), CurrencyConversionSchema)
  .meta({
    description:
      'Represents the currency conversion settings for your account, keyed by currency code. Includes every currency that Paddle supports.',
  })
  .meta({ ref: 'CurrencyConversions' })

export type CurrencyConversions = z.infer<typeof CurrencyConversionsSchema>

export const CurrencyConversionUpdateSchema = z
  .strictObject({
    enabled: z
      .boolean()
      .meta({
        description:
          "Whether Paddle automatically converts prices into this currency for a customer whose local currency it is. It doesn't control which currencies you can price in, and it isn't a charge permission.",
      }),
  })
  .meta({ description: 'Conversion settings to change for one currency.' })
  .meta({ ref: 'CurrencyConversionUpdate' })

export type CurrencyConversionUpdate = z.infer<typeof CurrencyConversionUpdateSchema>

export const CurrencyConversionsUpdateSchema = z
  .record(z.string(), CurrencyConversionUpdateSchema)
  .meta({
    description:
      'Represents the currency conversion settings for your account when updating them, keyed by currency code. Send only the currency codes that you want to change. Currency codes that you omit keep their current value.',
  })
  .meta({ ref: 'CurrencyConversionsUpdate' })

export type CurrencyConversionsUpdate = z.infer<typeof CurrencyConversionsUpdateSchema>

export const CustomerCreateSchema = z
  .strictObject({
    id: CustomerIdSchema.meta({ readOnly: true }).exactOptional(),
    name: z
      .union([NameSchema, z.null()])
      .meta({
        description:
          'Full name of this customer. Required when creating transactions where `collection_mode` is `manual` (invoices).',
      })
      .exactOptional(),
    email: EmailSchema.meta({ description: 'Email address for this customer.' }),
    marketing_consent: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Whether this customer opted into marketing from you. `false` unless customers check the marketing consent box\nwhen using Paddle Checkout. Set automatically by Paddle.',
      })
      .exactOptional(),
    custom_data: z
      .union([CustomDataSchema, z.null()])
      .meta({ description: 'Your own structured key-value data.' })
      .exactOptional(),
    locale: z
      .string()
      .default('en')
      .meta({
        description: 'Valid IETF BCP 47 short form locale tag. If omitted, defaults to `en`.',
      })
      .exactOptional(),
    import_meta: z
      .union([ImportMetaSchema, z.null()])
      .meta({
        description: 'Import information for this entity. `null` if this entity is not imported.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents a customer entity when creating customers.' })
  .meta({ ref: 'CustomerCreate' })

export type CustomerCreate = z.infer<typeof CustomerCreateSchema>

export const CustomerSchema = z
  .object({
    id: CustomerIdSchema.meta({ readOnly: true }),
    name: z
      .union([NameSchema, z.null()])
      .meta({
        description:
          'Full name of this customer. Required when creating transactions where `collection_mode` is `manual` (invoices).',
      }),
    email: EmailSchema.meta({ description: 'Email address for this customer.' }),
    marketing_consent: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Whether this customer opted into marketing from you. `false` unless customers check the marketing consent box\nwhen using Paddle Checkout. Set automatically by Paddle.',
      }),
    status: StatusSchema.default('active'),
    custom_data: z
      .union([CustomDataSchema, z.null()])
      .meta({ description: 'Your own structured key-value data.' }),
    locale: z
      .string()
      .default('en')
      .meta({
        description: 'Valid IETF BCP 47 short form locale tag. If omitted, defaults to `en`.',
      }),
    created_at: CreatedAtSchema.meta({ readOnly: true }),
    updated_at: UpdatedAtSchema.meta({ readOnly: true }),
    import_meta: z
      .union([ImportMetaSchema, z.null()])
      .meta({
        description: 'Import information for this entity. `null` if this entity is not imported.',
      }),
  })
  .meta({ description: 'Represents a customer entity.' })
  .meta({ ref: 'Customer' })

export type Customer = z.infer<typeof CustomerSchema>

export const TransactionStatusSchema = z
  .enum(['draft', 'ready', 'billed', 'paid', 'completed', 'canceled', 'past_due'])
  .meta({
    description:
      'Status of this transaction. You may set a transaction to `billed` or `canceled`, other statuses are set automatically by Paddle. Automatically-collected transactions may return `completed` if payment is captured successfully, or `past_due` if payment failed.',
  })
  .meta({ ref: 'TransactionStatus' })

export type TransactionStatus = z.infer<typeof TransactionStatusSchema>

export const DocumentNumberSchema = z
  .string()
  .meta({
    description: 'Document number that is automatically generated by Paddle.',
    examples: ['123-45678'],
    readOnly: true,
  })
  .meta({ ref: 'DocumentNumber' })

export type DocumentNumber = z.infer<typeof DocumentNumberSchema>

export const TransactionItemSchema = z
  .object({
    price: PriceSchema.meta({ readOnly: true }),
    quantity: z.int().meta({ description: 'Quantity of this item on the transaction.' }),
    proration: z
      .union([TransactionItemProrationSchema, z.null()])
      .meta({
        description:
          'How proration was calculated for this item. Populated when a transaction is created from a subscription change, where `proration_billing_mode` was `prorated_immediately` or `prorated_next_billing_period`. Set automatically by Paddle.',
        readOnly: true,
      }),
  })
  .meta({ ref: 'TransactionItem' })

export type TransactionItem = z.infer<typeof TransactionItemSchema>

export const TransactionDetailsLineItemSchema = z
  .object({
    price_id: PriceIdSchema.meta({
      description:
        'Paddle ID for the price related to this transaction line item, prefixed with `pri_`.',
      readOnly: true,
    }),
    quantity: z
      .int()
      .meta({ description: 'Quantity of this transaction line item.', readOnly: true }),
    proration: z
      .union([TransactionItemProrationSchema, z.null()])
      .meta({
        description:
          'How proration was calculated for this item. Populated when a transaction is created from a subscription change, where `proration_billing_mode` was `prorated_immediately` or `prorated_next_billing_period`. Set automatically by Paddle.',
        readOnly: true,
      }),
    tax_rate: z
      .string()
      .meta({
        description: 'Rate used to calculate tax for this transaction line item.',
        examples: ['0.2'],
        readOnly: true,
      }),
    unit_totals: TotalsSchema.meta({
      description:
        'Breakdown of the charge for one unit in the lowest denomination of a currency (e.g. cents for USD).',
      readOnly: true,
    }),
    totals: TotalsSchema.meta({ readOnly: true }),
    product: ProductSchema.meta({
      description:
        'Related product entity for this transaction line item price. Reflects the entity at the time it was added to the transaction.',
      readOnly: true,
    }),
    id: TransactionItemIdSchema.meta({ readOnly: true }),
  })
  .meta({ ref: 'TransactionDetailsLineItem' })

export type TransactionDetailsLineItem = z.infer<typeof TransactionDetailsLineItemSchema>

export const TransactionDetailsSchema = z
  .object({
    tax_rates_used: z
      .array(TransactionDetailsTaxRatesUsedItemSchema)
      .meta({ description: 'List of tax rates applied for this transaction.', readOnly: true }),
    totals: TransactionTotalsSchema,
    adjusted_totals: TransactionTotalsAdjustedSchema,
    payout_totals: z
      .union([TransactionPayoutTotalsSchema, z.null()])
      .meta({
        description:
          'Breakdown of the payout total for a transaction. `null` until the transaction is `completed`. Returned in your payout currency.',
      }),
    adjusted_payout_totals: z
      .union([TransactionPayoutTotalsAdjustedSchema, z.null()])
      .meta({
        description:
          'Breakdown of the payout total for a transaction after adjustments. `null` until the transaction is `completed`.',
      }),
    line_items: z
      .array(TransactionDetailsLineItemSchema)
      .meta({
        description:
          'Information about line items for this transaction. Different from transaction `items` as they include totals calculated by Paddle. Considered the source of truth for line item totals.',
      }),
  })
  .meta({
    description:
      'Calculated totals for a transaction, including proration, discounts, tax, and currency conversion. Considered the source of truth for totals on a transaction.',
    readOnly: true,
  })
  .meta({ ref: 'TransactionDetails' })

export type TransactionDetails = z.infer<typeof TransactionDetailsSchema>

export const TransactionSchema = z
  .object({
    id: TransactionIdSchema.meta({ readOnly: true }),
    status: TransactionStatusSchema,
    customer_id: z
      .union([CustomerIdSchema, z.null()])
      .meta({
        description:
          'Paddle ID of the customer that this transaction is for, prefixed with `ctm_`.',
      }),
    address_id: z
      .union([AddressIdSchema, z.null()])
      .meta({
        description: 'Paddle ID of the address that this transaction is for, prefixed with `add_`.',
      }),
    business_id: z
      .union([BusinessIdSchema, z.null()])
      .meta({
        description:
          'Paddle ID of the business that this transaction is for, prefixed with `biz_`.',
      }),
    custom_data: z
      .union([CustomDataSchema, z.null()])
      .meta({ description: 'Your own structured key-value data.' }),
    currency_code: CurrencyCodeSchema.meta({
      description:
        'Supported three-letter ISO 4217 currency code. Must be `USD`, `EUR`, or `GBP` if `collection_mode` is `manual`.',
    }),
    origin: PublicTransactionOriginSchema.meta({
      description: 'Describes how this transaction was created.',
    }),
    subscription_id: z
      .union([SubscriptionIdSchema, z.null()])
      .meta({
        description:
          'Paddle ID of the subscription that this transaction is for, prefixed with `sub_`.',
      }),
    invoice_id: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'Paddle ID of the invoice that this transaction is related to, prefixed with `inv_`. Used for compatibility with the Paddle Invoice API, which is now deprecated. This field is scheduled to be removed in the next version of the Paddle API.',
        examples: ['inv_01ghbk4xjn4qdsmstcwzgcgg35'],
        deprecated: true,
        readOnly: true,
      }),
    invoice_number: z
      .union([DocumentNumberSchema, z.null()])
      .meta({
        description:
          'Invoice number for this transaction. Automatically generated by Paddle when you mark a transaction as `billed` where `collection_mode` is `manual`.',
      }),
    collection_mode: CollectionModeSchema.default('automatic').meta({
      description:
        'How payment is collected for this transaction. `automatic` for checkout, `manual` for invoices.',
    }),
    discount_id: z
      .union([DiscountIdSchema, z.null()])
      .meta({
        description: 'Paddle ID of the discount applied to this transaction, prefixed with `dsc_`.',
      }),
    billing_details: z
      .union([BillingDetailsSchema, z.null()])
      .meta({ description: 'Details for invoicing. Required if `collection_mode` is `manual`.' }),
    billing_period: z
      .union([TimePeriodSchema, z.null()])
      .meta({
        description:
          'Time period that this transaction is for. Set automatically by Paddle for subscription renewals to describe the period that charges are for.',
      }),
    items: z
      .array(TransactionItemSchema)
      .min(1)
      .max(100)
      .meta({
        description:
          'List of items on this transaction. For calculated totals, use `details.line_items`.',
      }),
    details: TransactionDetailsSchema.meta({ readOnly: true }),
    payments: z
      .array(TransactionPaymentAttemptSchema)
      .meta({
        description:
          'List of payment attempts for this transaction, including successful payments. Sorted by `created_at` in descending order, so most recent attempts are returned first.',
        readOnly: true,
      }),
    checkout: z.union([TransactionCheckoutSchema, z.null()]),
    created_at: CreatedAtSchema.meta({ readOnly: true }),
    updated_at: UpdatedAtSchema.meta({ readOnly: true }),
    billed_at: z
      .union([TimestampSchema, z.null()])
      .meta({
        description:
          "RFC 3339 datetime string of when this transaction was marked as `billed`. `null` for transactions that aren't `billed` or `completed`. Set automatically by Paddle.",
        readOnly: true,
      }),
    revised_at: z
      .union([TimestampSchema, z.null()])
      .meta({
        description:
          'RFC 3339 datetime string of when a transaction was revised. Revisions describe an update to customer information for a billed or completed transaction. `null` if not revised. Set automatically by Paddle.',
        readOnly: true,
      }),
  })
  .meta({ description: 'Represents a transaction entity.' })
  .meta({ ref: 'Transaction' })

export type Transaction = z.infer<typeof TransactionSchema>

export const CustomerIncludesSchema = z
  .object({
    id: CustomerIdSchema.meta({ readOnly: true }),
    name: z
      .union([NameSchema, z.null()])
      .meta({
        description:
          'Full name of this customer. Required when creating transactions where `collection_mode` is `manual` (invoices).',
      }),
    email: EmailSchema.meta({ description: 'Email address for this customer.' }),
    marketing_consent: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Whether this customer opted into marketing from you. `false` unless customers check the marketing consent box\nwhen using Paddle Checkout. Set automatically by Paddle.',
      }),
    status: StatusSchema.default('active'),
    custom_data: z
      .union([CustomDataSchema, z.null()])
      .meta({ description: 'Your own structured key-value data.' }),
    locale: z
      .string()
      .default('en')
      .meta({
        description: 'Valid IETF BCP 47 short form locale tag. If omitted, defaults to `en`.',
      }),
    created_at: CreatedAtSchema.meta({ readOnly: true }),
    updated_at: UpdatedAtSchema.meta({ readOnly: true }),
    import_meta: z
      .union([ImportMetaSchema, z.null()])
      .meta({
        description: 'Import information for this entity. `null` if this entity is not imported.',
      }),
  })
  .meta({ description: 'Represents a customer entity with included entities.' })
  .meta({ ref: 'CustomerIncludes' })

export type CustomerIncludes = z.infer<typeof CustomerIncludesSchema>

export const CustomerUpdateSchema = z
  .strictObject({
    name: z
      .union([NameSchema, z.null()])
      .meta({
        description:
          'Full name of this customer. Required when creating transactions where `collection_mode` is `manual` (invoices).',
      })
      .exactOptional(),
    email: EmailSchema.meta({ description: 'Email address for this customer.' }).exactOptional(),
    marketing_consent: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Whether this customer opted into marketing from you. `false` unless customers check the marketing consent box\nwhen using Paddle Checkout. Set automatically by Paddle.',
      })
      .exactOptional(),
    status: StatusSchema.exactOptional(),
    custom_data: z
      .union([CustomDataSchema, z.null()])
      .meta({ description: 'Your own structured key-value data.' })
      .exactOptional(),
    locale: z
      .string()
      .default('en')
      .meta({ description: 'Valid IETF BCP 47 short form locale tag.' })
      .exactOptional(),
    import_meta: z
      .union([ImportMetaSchema, z.null()])
      .meta({
        description: 'Import information for this entity. `null` if this entity is not imported.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents a customer entity when updating customers.' })
  .meta({ ref: 'CustomerUpdate' })

export type CustomerUpdate = z.infer<typeof CustomerUpdateSchema>

export const CustomerBalanceSchema = z
  .object({
    available: z
      .string()
      .meta({ description: 'Total amount of credit available to use.', examples: ['200'] }),
    reserved: z
      .string()
      .meta({
        description: 'Total amount of credit temporarily reserved for `billed` transactions.',
        examples: ['400'],
      }),
    used: z.string().meta({ description: 'Total amount of credit used.', examples: ['600'] }),
  })
  .meta({ ref: 'CustomerBalance' })

export type CustomerBalance = z.infer<typeof CustomerBalanceSchema>

export const CreditBalanceSchema = z
  .object({
    customer_id: CustomerIdSchema.meta({
      description:
        'Paddle ID of the customer that this credit balance is for, prefixed with `ctm_`.',
    }),
    currency_code: CurrencyCodeSchema.meta({
      description: 'Three-letter ISO 4217 currency code for this credit balance.',
    }),
    balance: CustomerBalanceSchema.meta({
      description:
        'Totals for this credit balance. Where a customer has more than one subscription in this currency with a credit balance, includes totals for all subscriptions.',
    }),
  })
  .meta({ description: 'Represents a credit balance for a customer.' })
  .meta({ ref: 'CreditBalance' })

export type CreditBalance = z.infer<typeof CreditBalanceSchema>

export const CustomerAuthTokenSchema = z
  .string()
  .meta({
    description:
      'Authentication token generated by Paddle for this customer. Pass to Paddle.js when opening a checkout to let customers work with saved payment methods.',
    examples: [
      'pca_01hstrngzv6v4ard25jgvywwqq_01hsgrwf0ev6gxm74bp0gebxas_o7scuiadqtvbtspkmbwfnyrvyrq3zig6',
    ],
  })
  .meta({ ref: 'CustomerAuthToken' })

export type CustomerAuthToken = z.infer<typeof CustomerAuthTokenSchema>

export const CustomerAuthenticationTokenSchema = z
  .object({
    customer_auth_token: CustomerAuthTokenSchema,
    expires_at: TimestampSchema.meta({
      description:
        'RFC 3339 datetime string of when this customer authentication token expires. The token is no longer valid after this date.',
    }),
  })
  .meta({ description: 'Represents a customer authentication token.' })
  .meta({ ref: 'CustomerAuthenticationToken' })

export type CustomerAuthenticationToken = z.infer<typeof CustomerAuthenticationTokenSchema>

export const CustomerPortalSessionIdSchema = z
  .string()
  .regex(/^cpls_[a-z\d]{26}$/)
  .meta({
    description: 'Unique Paddle ID for this customer portal session entity, prefixed with `cpls_`.',
    examples: ['cpls_01h4ge9r64c22exjsx0fy8b48b'],
  })
  .meta({ ref: 'CustomerPortalSessionId' })

export type CustomerPortalSessionId = z.infer<typeof CustomerPortalSessionIdSchema>

export const CustomerPortalSessionUrlsGeneralSchema = z
  .strictObject({
    overview: z
      .string()
      .meta({
        description: 'Link to the overview page in the customer portal.',
        examples: [
          'https://customer-portal.paddle.com/cpl_01j7zbyqs3vah3aafp4jf62qaw?action=overview&token=',
        ],
      }),
  })
  .meta({
    description:
      "Authenticated customer portal deep links that aren't associated with a specific entity.",
  })
  .meta({ ref: 'CustomerPortalSessionUrlsGeneral' })

export type CustomerPortalSessionUrlsGeneral = z.infer<
  typeof CustomerPortalSessionUrlsGeneralSchema
>

export const CustomerPortalSessionUrlsSubscriptionsItemSchema = z
  .strictObject({
    id: SubscriptionIdSchema.meta({
      description:
        'Paddle ID of the subscription that the authenticated customer portal deep links are for.',
    }),
    cancel_subscription: z
      .string()
      .meta({
        description:
          'Link to the page for this subscription in the customer portal with the subscription cancellation form pre-opened. Use as part of cancel subscription workflows.',
        examples: [
          'https://customer-portal.paddle.com/cpl_01j7zbyqs3vah3aafp4jf62qaw?action=cancel_subscription&subscription_id=sub_01h04vsc0qhwtsbsxh3422wjs4&token=',
        ],
      }),
    update_subscription_payment_method: z
      .string()
      .meta({
        description:
          'Link to the page for this subscription in the customer portal with the payment method update form pre-opened. Use as part of workflows to let customers update their payment details.\n\nIf a manually-collected subscription, opens the overview page for this subscription.',
        examples: [
          'https://customer-portal.paddle.com/cpl_01j7zbyqs3vah3aafp4jf62qaw?action=update_subscription_payment_method&subscription_id=sub_01h04vsc0qhwtsbsxh3422wjs4&token=',
        ],
      }),
    view_subscription: z
      .string()
      .meta({
        description:
          'Link to the page for this subscription in the customer portal, with no form pre-opened. Use to let customers manage the subscription themselves rather than sending them into one specific action.',
        examples: [
          'https://customer-portal.paddle.com/cpl_01j7zbyqs3vah3aafp4jf62qaw?action=view_subscription&subscription_id=sub_01h04vsc0qhwtsbsxh3422wjs4&token=',
        ],
      }),
  })
  .meta({ ref: 'CustomerPortalSessionUrlsSubscriptionsItem' })

export type CustomerPortalSessionUrlsSubscriptionsItem = z.infer<
  typeof CustomerPortalSessionUrlsSubscriptionsItemSchema
>

export const CustomerPortalSessionUrlsSchema = z
  .strictObject({
    general: CustomerPortalSessionUrlsGeneralSchema.meta({
      description:
        "Authenticated customer portal deep links that aren't associated with a specific entity.",
    }),
    subscriptions: z
      .array(CustomerPortalSessionUrlsSubscriptionsItemSchema)
      .max(25)
      .meta({
        description:
          'List of generated authenticated customer portal deep links for the subscriptions passed in the `subscription_ids` array in the request.\n\nIf subscriptions are paused or canceled, links open the overview page for a subscription.\n\nEmpty if no subscriptions passed in the request.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Authenticated customer portal deep links. For security, the `token` appended to each link is temporary. You shouldn't store these links.",
  })
  .meta({ ref: 'CustomerPortalSessionUrls' })

export type CustomerPortalSessionUrls = z.infer<typeof CustomerPortalSessionUrlsSchema>

export const CustomerPortalSessionSchema = z
  .strictObject({
    id: CustomerPortalSessionIdSchema.meta({ readOnly: true }),
    customer_id: CustomerIdSchema.meta({
      description:
        'Paddle ID of the customer that this customer portal sessions is for, prefixed with `ctm_`.',
    }),
    urls: CustomerPortalSessionUrlsSchema.meta({
      description:
        "Authenticated customer portal deep links. For security, the `token` appended to each link is temporary. You shouldn't store these links.",
    }),
    created_at: TimestampSchema.meta({
      description: 'RFC 3339 datetime string of when this customer portal session was created.',
    }),
  })
  .meta({ description: 'Represents a customer portal session.' })
  .meta({ ref: 'CustomerPortalSession' })

export type CustomerPortalSession = z.infer<typeof CustomerPortalSessionSchema>

export const CustomerPortalSessionCreateSchema = z
  .strictObject({
    subscription_ids: z
      .array(SubscriptionIdSchema)
      .max(25)
      .refine((val) => new Set(val).size === val.length)
      .meta({
        description:
          'List of subscriptions to create authenticated customer portal deep links for.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents a customer portal session creation request.' })
  .meta({ ref: 'CustomerPortalSessionCreate' })

export type CustomerPortalSessionCreate = z.infer<typeof CustomerPortalSessionCreateSchema>

export const DiscountGroupSchema = z
  .object({
    id: DiscountGroupIdSchema.meta({ readOnly: true }),
    name: z
      .string()
      .min(1)
      .max(500)
      .meta({
        description:
          'Unique name of this discount group, typically something short and memorable for categorization. Not shown to customers.',
      }),
    status: StatusSchema,
    created_at: CreatedAtSchema.meta({ readOnly: true }),
    updated_at: UpdatedAtSchema.meta({ readOnly: true }),
    import_meta: z
      .union([ImportMetaSchema, z.null()])
      .meta({
        description: 'Import information for this entity. `null` if this entity is not imported.',
      }),
  })
  .meta({ description: 'Represents a discount group entity.' })
  .meta({ ref: 'DiscountGroup' })

export type DiscountGroup = z.infer<typeof DiscountGroupSchema>

export const DiscountGroupCreateSchema = z
  .strictObject({
    name: z
      .string()
      .min(1)
      .max(500)
      .meta({
        description:
          'Name of this discount group, typically something short and memorable for categorization. Not shown to customers.',
      }),
  })
  .meta({ description: 'Represents a discount group entity when creating discount groups.' })
  .meta({ ref: 'DiscountGroupCreate' })

export type DiscountGroupCreate = z.infer<typeof DiscountGroupCreateSchema>

export const DiscountGroupUpdateSchema = z
  .strictObject({
    status: StatusSchema.exactOptional(),
    name: z
      .string()
      .min(1)
      .max(500)
      .meta({
        description:
          'Name of this discount group, typically something short and memorable for categorization. Not shown to customers.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents a discount group entity when updating discount groups.' })
  .meta({ ref: 'DiscountGroupUpdate' })

export type DiscountGroupUpdate = z.infer<typeof DiscountGroupUpdateSchema>

export const DiscountCreateSchema = z
  .strictObject({
    id: DiscountIdSchema.meta({ readOnly: true }).exactOptional(),
    status: DiscountStatusSchema.default('active').meta({ readOnly: true }).exactOptional(),
    description: z
      .string()
      .min(1)
      .max(500)
      .meta({
        description:
          'Short description for this discount for your reference. Not shown to customers.',
      }),
    enabled_for_checkout: z
      .boolean()
      .default(true)
      .meta({
        description:
          'Whether this discount can be redeemed by customers at checkout (`true`) or not (`false`).',
      })
      .exactOptional(),
    code: z
      .union([DiscountCodeSchema, z.null()])
      .meta({
        description:
          'Unique code that customers can use to redeem this discount at checkout. Use letters and numbers only, up to 32 characters. Not case-sensitive.\n\nIf omitted and `enabled_for_checkout` is `true`, Paddle generates a random 10-character code.',
      })
      .exactOptional(),
    type: DiscountTypeSchema.meta({
      description:
        'Type of discount. Determines how this discount impacts the checkout or transaction total.',
    }),
    mode: DiscountModeSchema.default('standard')
      .meta({
        description:
          'Discount mode. Standard discounts are considered part of your catalog and are shown in the Paddle dashboard. If omitted, defaults to `standard`.',
      })
      .exactOptional(),
    amount: z
      .string()
      .meta({
        description:
          'Amount to discount by. For `percentage` discounts, must be an amount between `0.01` and `100`. For `flat` and `flat_per_seat` discounts, amount in the lowest denomination for a currency.',
      }),
    currency_code: z
      .union([CurrencyCodeSchema, z.null()])
      .meta({
        description:
          'Supported three-letter ISO 4217 currency code. Required where discount type is `flat` or `flat_per_seat`.',
      })
      .exactOptional(),
    recur: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Whether this discount applies for multiple subscription billing periods (`true`) or not (`false`). If omitted, defaults to `false`.',
      })
      .exactOptional(),
    maximum_recurring_intervals: z
      .union([z.int(), z.null()])
      .meta({
        description:
          "Number of subscription billing periods that this discount recurs for. Requires `recur`. `null` if this discount recurs forever.\n\nSubscription renewals, midcycle changes, and one-time charges billed to a subscription aren't considered a redemption. `times_used` is not incremented in these cases.",
      })
      .exactOptional(),
    usage_limit: z
      .union([z.int(), z.null()])
      .meta({
        description:
          "Maximum number of times this discount can be redeemed. This is an overall limit for this discount, rather than a per-customer limit. `null` if this discount can be redeemed an unlimited amount of times.\n\nPaddle counts a usage as a redemption on a checkout, transaction, or the initial application against a subscription. Transactions created for subscription renewals, midcycle changes, and one-time charges aren't considered a redemption.\n\nPaddle checks this limit when a discount is applied to a checkout or transaction, comparing it against `times_used` at that moment. As `times_used` only increments when a transaction completes, checkouts that are open at the same time can each pass this check, so in some cases a discount may be redeemed more times than this limit allows.",
      })
      .exactOptional(),
    restrict_to: z
      .union([z.array(DiscountRestrictToSchema), z.null()])
      .meta({
        description:
          'Product or price IDs that this discount is for. When including a product ID, all prices for that product can be discounted. `null` if this discount applies to all products and prices.',
      })
      .exactOptional(),
    expires_at: z
      .union([TimestampSchema, z.null()])
      .meta({
        description:
          "RFC 3339 datetime string of when this discount expires. Discount can no longer be redeemed after this date has elapsed. `null` if this discount can be redeemed forever.\n\nExpired discounts can't be redeemed against transactions or checkouts, but can be applied when updating subscriptions.",
      })
      .exactOptional(),
    custom_data: z
      .union([CustomDataSchema, z.null()])
      .meta({ description: 'Your own structured key-value data.' })
      .exactOptional(),
    times_used: z
      .int()
      .meta({
        description:
          "How many times this discount has been redeemed. Automatically incremented by Paddle.\n\nPaddle counts a usage as a redemption on a checkout, transaction, or subscription. Transactions created for subscription renewals, midcycle changes, and one-time charges aren't considered a redemption.\n\nIncremented when a transaction completes, rather than when a discount is applied to a checkout. See `usage_limit` for how this affects enforcement of the limit.",
        readOnly: true,
      })
      .exactOptional(),
    created_at: CreatedAtSchema.meta({ readOnly: true }).exactOptional(),
    updated_at: UpdatedAtSchema.meta({ readOnly: true }).exactOptional(),
    discount_group_id: z
      .union([DiscountGroupIdSchema, z.null()])
      .meta({
        description:
          'Paddle ID for the discount group related to this discount, prefixed with `dsg_`. `null` if not in a discount group.',
      })
      .exactOptional(),
    import_meta: z
      .union([ImportMetaSchema, z.null()])
      .meta({
        description: 'Import information for this entity. `null` if this entity is not imported.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents a discount entity when creating discounts.' })
  .meta({ ref: 'DiscountCreate' })

export type DiscountCreate = z.infer<typeof DiscountCreateSchema>

export const DiscountIncludeEnumSchema = z
  .literal('discount_group')
  .meta({ ref: 'DiscountIncludeEnum' })

export type DiscountIncludeEnum = z.infer<typeof DiscountIncludeEnumSchema>

export const DiscountStatusQueryEnumSchema = z
  .enum(['active', 'archived'])
  .meta({ description: 'Whether this entity can be used in Paddle.' })
  .meta({ ref: 'DiscountStatusQueryEnum' })

export type DiscountStatusQueryEnum = z.infer<typeof DiscountStatusQueryEnumSchema>

export const DiscountModeQueryEnumSchema = z
  .enum(['standard', 'custom'])
  .meta({ ref: 'DiscountModeQueryEnum' })

export type DiscountModeQueryEnum = z.infer<typeof DiscountModeQueryEnumSchema>

export const DiscountIncludesSchema = z
  .object({
    id: DiscountIdSchema.meta({ readOnly: true }),
    status: DiscountStatusSchema.default('active'),
    description: z
      .string()
      .min(1)
      .max(500)
      .meta({
        description:
          'Short description for this discount for your reference. Not shown to customers.',
      }),
    enabled_for_checkout: z
      .boolean()
      .default(true)
      .meta({
        description:
          'Whether this discount can be redeemed by customers at checkout (`true`) or not (`false`).',
      }),
    code: z
      .union([DiscountCodeSchema, z.null()])
      .meta({
        description:
          'Unique code that customers can use to redeem this discount at checkout. Not case-sensitive.',
      }),
    type: DiscountTypeSchema,
    mode: DiscountModeSchema.default('standard'),
    amount: z
      .string()
      .meta({
        description:
          'Amount to discount by. For `percentage` discounts, must be an amount between `0.01` and `100`. For `flat` and `flat_per_seat` discounts, amount in the lowest denomination for a currency.',
      }),
    currency_code: z
      .union([CurrencyCodeSchema, z.null()])
      .meta({
        description:
          'Supported three-letter ISO 4217 currency code. Required where discount type is `flat` or `flat_per_seat`.',
      }),
    recur: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Whether this discount applies for multiple subscription billing periods (`true`) or not (`false`).',
      }),
    maximum_recurring_intervals: z
      .union([z.int(), z.null()])
      .meta({
        description:
          "Number of subscription billing periods that this discount recurs for. Requires `recur`. `null` if this discount recurs forever.\n\nSubscription renewals, midcycle changes, and one-time charges billed to a subscription aren't considered a redemption. `times_used` is not incremented in these cases.",
      }),
    usage_limit: z
      .union([z.int(), z.null()])
      .meta({
        description:
          "Maximum number of times this discount can be redeemed. This is an overall limit for this discount, rather than a per-customer limit. `null` if this discount can be redeemed an unlimited amount of times.\n\nPaddle counts a usage as a redemption on a checkout, transaction, or the initial application against a subscription. Transactions created for subscription renewals, midcycle changes, and one-time charges aren't considered a redemption.\n\nPaddle checks this limit when a discount is applied to a checkout or transaction, comparing it against `times_used` at that moment. As `times_used` only increments when a transaction completes, checkouts that are open at the same time can each pass this check, so in some cases a discount may be redeemed more times than this limit allows.",
      }),
    restrict_to: z
      .union([z.array(DiscountRestrictToSchema), z.null()])
      .meta({
        description:
          'Product or price IDs that this discount is for. When including a product ID, all prices for that product can be discounted. `null` if this discount applies to all products and prices.',
      }),
    expires_at: z
      .union([TimestampSchema, z.null()])
      .meta({
        description:
          "RFC 3339 datetime string of when this discount expires. Discount can no longer be redeemed after this date has elapsed. `null` if this discount can be redeemed forever.\n\nExpired discounts can't be redeemed against transactions or checkouts, but can be applied when updating subscriptions.",
      }),
    custom_data: z.union([CustomDataSchema, z.null()]),
    times_used: z
      .int()
      .meta({
        description:
          "How many times this discount has been redeemed. Automatically incremented by Paddle.\n\nPaddle counts a usage as a redemption on a checkout, transaction, or subscription. Transactions created for subscription renewals, midcycle changes, and one-time charges aren't considered a redemption.\n\nIncremented when a transaction completes, rather than when a discount is applied to a checkout. See `usage_limit` for how this affects enforcement of the limit.",
        readOnly: true,
      }),
    discount_group_id: z
      .union([DiscountGroupIdSchema, z.null()])
      .meta({
        description:
          'Paddle ID for the discount group related to this discount, prefixed with `dsg_`. `null` if not in a discount group.',
      }),
    created_at: CreatedAtSchema.meta({ readOnly: true }),
    updated_at: UpdatedAtSchema.meta({ readOnly: true }),
    import_meta: z
      .union([ImportMetaSchema, z.null()])
      .meta({
        description: 'Import information for this entity. `null` if this entity is not imported.',
      }),
    discount_group: DiscountGroupSchema.meta({
      description:
        'Discount group for this discount. Returned when the `include` parameter is used with the `discount_group` value and the discount has a `discount_group_id`.',
    }).exactOptional(),
  })
  .meta({ description: 'Represents a discount entity with included entities.' })
  .meta({ ref: 'DiscountIncludes' })

export type DiscountIncludes = z.infer<typeof DiscountIncludesSchema>

export const DiscountSchema = z
  .object({
    id: DiscountIdSchema.meta({ readOnly: true }),
    status: DiscountStatusSchema.default('active'),
    description: z
      .string()
      .min(1)
      .max(500)
      .meta({
        description:
          'Short description for this discount for your reference. Not shown to customers.',
      }),
    enabled_for_checkout: z
      .boolean()
      .default(true)
      .meta({
        description:
          'Whether this discount can be redeemed by customers at checkout (`true`) or not (`false`).',
      }),
    code: z
      .union([DiscountCodeSchema, z.null()])
      .meta({
        description:
          'Unique code that customers can use to redeem this discount at checkout. Not case-sensitive.',
      }),
    type: DiscountTypeSchema,
    mode: DiscountModeSchema.default('standard'),
    amount: z
      .string()
      .meta({
        description:
          'Amount to discount by. For `percentage` discounts, must be an amount between `0.01` and `100`. For `flat` and `flat_per_seat` discounts, amount in the lowest denomination for a currency.',
      }),
    currency_code: z
      .union([CurrencyCodeSchema, z.null()])
      .meta({
        description:
          'Supported three-letter ISO 4217 currency code. Required where discount type is `flat` or `flat_per_seat`.',
      }),
    recur: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Whether this discount applies for multiple subscription billing periods (`true`) or not (`false`).',
      }),
    maximum_recurring_intervals: z
      .union([z.int(), z.null()])
      .meta({
        description:
          "Number of subscription billing periods that this discount recurs for. Requires `recur`. `null` if this discount recurs forever.\n\nSubscription renewals, midcycle changes, and one-time charges billed to a subscription aren't considered a redemption. `times_used` is not incremented in these cases.",
      }),
    usage_limit: z
      .union([z.int(), z.null()])
      .meta({
        description:
          "Maximum number of times this discount can be redeemed. This is an overall limit for this discount, rather than a per-customer limit. `null` if this discount can be redeemed an unlimited amount of times.\n\nPaddle counts a usage as a redemption on a checkout, transaction, or the initial application against a subscription. Transactions created for subscription renewals, midcycle changes, and one-time charges aren't considered a redemption.\n\nPaddle checks this limit when a discount is applied to a checkout or transaction, comparing it against `times_used` at that moment. As `times_used` only increments when a transaction completes, checkouts that are open at the same time can each pass this check, so in some cases a discount may be redeemed more times than this limit allows.",
      }),
    restrict_to: z
      .union([z.array(DiscountRestrictToSchema), z.null()])
      .meta({
        description:
          'Product or price IDs that this discount is for. When including a product ID, all prices for that product can be discounted. `null` if this discount applies to all products and prices.',
      }),
    expires_at: z
      .union([TimestampSchema, z.null()])
      .meta({
        description:
          "RFC 3339 datetime string of when this discount expires. Discount can no longer be redeemed after this date has elapsed. `null` if this discount can be redeemed forever.\n\nExpired discounts can't be redeemed against transactions or checkouts, but can be applied when updating subscriptions.",
      }),
    custom_data: z.union([CustomDataSchema, z.null()]),
    times_used: z
      .int()
      .meta({
        description:
          "How many times this discount has been redeemed. Automatically incremented by Paddle.\n\nPaddle counts a usage as a redemption on a checkout, transaction, or subscription. Transactions created for subscription renewals, midcycle changes, and one-time charges aren't considered a redemption.\n\nIncremented when a transaction completes, rather than when a discount is applied to a checkout. See `usage_limit` for how this affects enforcement of the limit.",
        readOnly: true,
      }),
    discount_group_id: z
      .union([DiscountGroupIdSchema, z.null()])
      .meta({
        description:
          'Paddle ID for the discount group related to this discount, prefixed with `dsg_`. `null` if not in a discount group.',
      }),
    created_at: CreatedAtSchema.meta({ readOnly: true }),
    updated_at: UpdatedAtSchema.meta({ readOnly: true }),
    import_meta: z
      .union([ImportMetaSchema, z.null()])
      .meta({
        description: 'Import information for this entity. `null` if this entity is not imported.',
      }),
  })
  .meta({ description: 'Represents a discount entity.' })
  .meta({ ref: 'Discount' })

export type Discount = z.infer<typeof DiscountSchema>

export const DiscountUpdateSchema = z
  .strictObject({
    id: DiscountIdSchema.meta({ readOnly: true }).exactOptional(),
    status: DiscountStatusSchema.exactOptional(),
    description: z
      .string()
      .min(1)
      .max(500)
      .meta({
        description:
          'Short description for this discount for your reference. Not shown to customers.',
      })
      .exactOptional(),
    enabled_for_checkout: z
      .boolean()
      .default(true)
      .meta({
        description:
          'Whether this discount can be redeemed by customers at checkout (`true`) or not (`false`).',
      })
      .exactOptional(),
    code: z
      .union([DiscountCodeSchema, z.null()])
      .meta({
        description:
          'Unique code that customers can use to redeem this discount at checkout. Not case-sensitive.',
      })
      .exactOptional(),
    type: DiscountTypeSchema.meta({
      description:
        'Type of discount. Determines how this discount impacts the checkout or transaction total.',
    }).exactOptional(),
    mode: DiscountModeSchema.default('standard')
      .meta({
        description:
          'Discount mode. Standard discounts are considered part of your catalog and are shown in the Paddle dashboard.',
      })
      .exactOptional(),
    amount: z
      .string()
      .meta({
        description:
          'Amount to discount by. For `percentage` discounts, must be an amount between `0.01` and `100`. For `flat` and `flat_per_seat` discounts, amount in the lowest denomination for a currency.',
      })
      .exactOptional(),
    currency_code: z
      .union([CurrencyCodeSchema, z.null()])
      .meta({
        description:
          'Supported three-letter ISO 4217 currency code. Required where discount type is `flat` or `flat_per_seat`.',
      })
      .exactOptional(),
    recur: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Whether this discount applies for multiple subscription billing periods (`true`) or not (`false`).',
      })
      .exactOptional(),
    maximum_recurring_intervals: z
      .union([z.int(), z.null()])
      .meta({
        description:
          "Number of subscription billing periods that this discount recurs for. Requires `recur`. `null` if this discount recurs forever.\n\nSubscription renewals, midcycle changes, and one-time charges billed to a subscription aren't considered a redemption. `times_used` is not incremented in these cases.",
      })
      .exactOptional(),
    usage_limit: z
      .union([z.int(), z.null()])
      .meta({
        description:
          "Maximum number of times this discount can be redeemed. This is an overall limit for this discount, rather than a per-customer limit. `null` if this discount can be redeemed an unlimited amount of times.\n\nPaddle counts a usage as a redemption on a checkout, transaction, or the initial application against a subscription. Transactions created for subscription renewals, midcycle changes, and one-time charges aren't considered a redemption.\n\nPaddle checks this limit when a discount is applied to a checkout or transaction, comparing it against `times_used` at that moment. As `times_used` only increments when a transaction completes, checkouts that are open at the same time can each pass this check, so in some cases a discount may be redeemed more times than this limit allows.",
      })
      .exactOptional(),
    restrict_to: z
      .union([z.array(DiscountRestrictToSchema), z.null()])
      .meta({
        description:
          'Product or price IDs that this discount is for. When including a product ID, all prices for that product can be discounted. `null` if this discount applies to all products and prices.',
      })
      .exactOptional(),
    expires_at: z
      .union([TimestampSchema, z.null()])
      .meta({
        description:
          "RFC 3339 datetime string of when this discount expires. Discount can no longer be redeemed after this date has elapsed. `null` if this discount can be redeemed forever.\n\nExpired discounts can't be redeemed against transactions or checkouts, but can be applied when updating subscriptions.",
      })
      .exactOptional(),
    custom_data: z
      .union([CustomDataSchema, z.null()])
      .meta({ description: 'Your own structured key-value data.' })
      .exactOptional(),
    times_used: z
      .int()
      .meta({
        description:
          "How many times this discount has been redeemed. Automatically incremented by Paddle.\n\nPaddle counts a usage as a redemption on a checkout, transaction, or subscription. Transactions created for subscription renewals, midcycle changes, and one-time charges aren't considered a redemption.\n\nIncremented when a transaction completes, rather than when a discount is applied to a checkout. See `usage_limit` for how this affects enforcement of the limit.",
        readOnly: true,
      })
      .exactOptional(),
    created_at: CreatedAtSchema.meta({ readOnly: true }).exactOptional(),
    updated_at: UpdatedAtSchema.meta({ readOnly: true }).exactOptional(),
    discount_group_id: z
      .union([DiscountGroupIdSchema, z.null()])
      .meta({
        description:
          'Paddle ID for the discount group related to this discount, prefixed with `dsg_`. `null` if not in a discount group.',
      })
      .exactOptional(),
    import_meta: z
      .union([ImportMetaSchema, z.null()])
      .meta({
        description: 'Import information for this entity. `null` if this entity is not imported.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents a discount entity when updating discounts.' })
  .meta({ ref: 'DiscountUpdate' })

export type DiscountUpdate = z.infer<typeof DiscountUpdateSchema>

export const EventTypeNameSchema = z
  .enum([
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
  ])
  .meta({ description: 'Type of event sent by Paddle, in the format `entity.event_type`.' })
  .meta({ ref: 'EventTypeName' })

export type EventTypeName = z.infer<typeof EventTypeNameSchema>

export const EventTypeSchema = z
  .object({
    name: EventTypeNameSchema.meta({ readOnly: true }),
    description: z
      .string()
      .meta({
        description: 'Short description of this event type.',
        examples: ['The subscription.created alert is fired when a new subscription is created.'],
        readOnly: true,
      }),
    group: z
      .string()
      .meta({
        description: 'Group for this event type. Typically the entity that this event relates to.',
        examples: ['Subscriptions'],
        readOnly: true,
      }),
    available_versions: z
      .array(z.int())
      .meta({ description: 'List of API versions that this event type supports.', readOnly: true }),
  })
  .meta({ description: 'Represents an event type.' })
  .meta({ ref: 'EventType' })

export type EventType = z.infer<typeof EventTypeSchema>

export const EventDataSchema = z
  .looseObject({})
  .refine((val) => Object.values(val).every((value) => z.any().safeParse(value).success))
  .meta({ description: 'New or changed entity.', readOnly: true })
  .meta({ ref: 'EventData' })

export type EventData = z.infer<typeof EventDataSchema>

export const EventSchema = z
  .object({
    event_id: EventIdSchema.meta({ readOnly: true }),
    event_type: EventTypeNameSchema.meta({ readOnly: true }),
    occurred_at: TimestampSchema.meta({
      description: 'RFC 3339 datetime string of when this event occurred.',
      readOnly: true,
    }),
    data: EventDataSchema.meta({ description: 'New or changed entity.', readOnly: true }),
  })
  .meta({ description: 'Represents an event entity.' })
  .meta({ ref: 'Event' })

export type Event = z.infer<typeof EventSchema>

export const AddressPreviewSchema = z
  .object({
    postal_code: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'ZIP or postal code of this address. Include for more accurate tax calculations.',
        examples: ['11105-1803'],
      }),
    country_code: CountryCodeSchema.meta({
      description: 'Supported two-letter ISO 3166-1 alpha-2 country code for this address.',
    }),
  })
  .meta({ description: 'Represents an address entity when previewing addresses.' })
  .meta({ ref: 'AddressPreview' })

export type AddressPreview = z.infer<typeof AddressPreviewSchema>

export const PriceTrialDurationCreateSchema = z
  .object({
    interval: DurationIntervalSchema.meta({ description: 'Unit of time.' }),
    frequency: z.int().min(1).meta({ description: 'Amount of time.' }),
    requires_payment_method: PriceRequiresPaymentMethodSchema.default(true).exactOptional(),
    unit_price: z
      .union([MoneyOptionalCurrencySchema, z.null()])
      .meta({
        description:
          'Trial price. Customers are billed this amount for the duration of the trial period. Applies to all customers except those in countries with `unit_price_overrides`. If `null`, customers are not charged during the trial.',
      })
      .exactOptional(),
    unit_price_overrides: z
      .array(PriceTrialUnitPriceOverrideSchema)
      .max(250)
      .meta({
        description:
          'List of unit price overrides for trial pricing. Use to override base trial price with a custom trial price and currency for a country or group of countries.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'PriceTrialDurationCreate' })

export type PriceTrialDurationCreate = z.infer<typeof PriceTrialDurationCreateSchema>

export const TransactionPriceCreateWithProductIdSchema = z
  .object({
    description: z
      .string()
      .min(2)
      .max(500)
      .meta({
        description:
          'Internal description for this price, not shown to customers. Typically notes for your team.',
      }),
    name: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'Name of this price, shown to customers at checkout and on invoices. Typically describes how often the related product bills.',
      })
      .exactOptional(),
    billing_cycle: z
      .union([DurationSchema, z.null()])
      .meta({
        description:
          'How often this price should be charged. `null` if price is non-recurring (one-time).',
      })
      .exactOptional(),
    trial_period: z
      .union([PriceTrialDurationCreateSchema, z.null()])
      .meta({
        description:
          'Trial period for the product related to this price. The billing cycle begins once the trial period is over. `null` for no trial period. Requires `billing_cycle`.',
      })
      .exactOptional(),
    tax_mode: TaxModeSchema.default('account_setting').exactOptional(),
    unit_price: MoneySchema.meta({
      description:
        'Base price. This price applies to all customers, except for customers located in countries where you have `unit_price_overrides`.',
    }),
    unit_price_overrides: z
      .array(UnitPriceOverrideSchema)
      .max(250)
      .meta({
        description:
          'List of unit price overrides. Use to override the base price with a custom price and currency for a country or group of countries.',
      })
      .exactOptional(),
    quantity: PriceQuantitySchema.meta({
      description:
        'Limits on how many times the related product can be purchased at this price. Useful for discount campaigns. If omitted, defaults to 1-100.',
    }).exactOptional(),
    custom_data: z
      .union([CustomDataSchema, z.null()])
      .meta({ description: 'Your own structured key-value data.' })
      .exactOptional(),
    product_id: ProductIdSchema.meta({
      description: 'Paddle ID for the product that this price is for, prefixed with `pro_`.',
    }),
  })
  .meta({ ref: 'TransactionPriceCreateWithProductId' })

export type TransactionPriceCreateWithProductId = z.infer<
  typeof TransactionPriceCreateWithProductIdSchema
>

export const IpAddressResponseDataSchema = z
  .object({ ipv4_cidrs: z.array(z.string()).meta({ description: 'List of Paddle IPv4 CIDRs.' }) })
  .meta({ ref: 'IpAddressResponseData' })

export type IpAddressResponseData = z.infer<typeof IpAddressResponseDataSchema>

export const IpAddressResponseSchema = z
  .object({ data: IpAddressResponseDataSchema, meta: MetaSchema })
  .meta({ ref: 'IpAddressResponse' })

export type IpAddressResponse = z.infer<typeof IpAddressResponseSchema>

export const MetricEntitySchema = z
  .enum([
    'transactions.completed',
    'adjustments.refunds',
    'adjustments.chargebacks',
    'checkouts',
    'subscriptions',
  ])
  .meta({
    description:
      "Entity name for a queryable Explore metric. Pass it as the `entity` when you query.\n\n`subscriptions` isn't available in sandbox, where it's treated as `unknown_entity`.",
  })
  .meta({ ref: 'MetricEntity' })

export type MetricEntity = z.infer<typeof MetricEntitySchema>

export const MetricsBucketIntervalSchema = z
  .enum(['day', 'week', 'month'])
  .meta({
    description:
      'Interval that a metric query is bucketed by. Buckets are UTC, and weeks start on Monday.',
  })
  .meta({ ref: 'MetricsBucketInterval' })

export type MetricsBucketInterval = z.infer<typeof MetricsBucketIntervalSchema>

export const MetricEntityTimeDimensionSchema = z
  .object({
    intervals: z
      .array(MetricsBucketIntervalSchema)
      .meta({ description: "Allowed grouping intervals for the metric's time dimension." }),
    max_lookback_days: z
      .int()
      .meta({
        description: 'Maximum supported look-back window, in days, when querying this metric.',
        examples: [1096],
      }),
  })
  .meta({ description: "The metric's time axis and the bucketing it allows when querying." })
  .meta({ ref: 'MetricEntityTimeDimension' })

export type MetricEntityTimeDimension = z.infer<typeof MetricEntityTimeDimensionSchema>

export const MetricsFieldTypeSchema = z
  .enum(['string', 'integer', 'decimal', 'currency'])
  .meta({
    description:
      'Value type of a metrics field, whether a dimension or a measure. Numeric values are returned as strings to preserve precision.',
  })
  .meta({ ref: 'MetricsFieldType' })

export type MetricsFieldType = z.infer<typeof MetricsFieldTypeSchema>

export const MetricsFilterOperatorSchema = z
  .literal('in')
  .meta({
    description:
      "Filter operator for a metric query. Each entity lists the operators valid for each dimension, and an operator that isn't valid for a field returns `invalid_operator`. Only `in` is supported.",
  })
  .meta({ ref: 'MetricsFilterOperator' })

export type MetricsFilterOperator = z.infer<typeof MetricsFilterOperatorSchema>

export const MetricEntityDimensionSchema = z
  .object({
    name: z.string().meta({ description: 'Dimension identifier.', examples: ['country'] }),
    type: MetricsFieldTypeSchema.meta({ description: 'Value type for the dimension.' }),
    filter_ops: z
      .array(MetricsFilterOperatorSchema)
      .meta({ description: 'Filter operators supported for this dimension.' }),
    multi_valued: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Whether the dimension can hold more than one value per record. When `true`, a single record can appear under more than one value, so a breakdown on this dimension can total more than the figure with no breakdown applied. `false` if omitted.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A dimension field available to group and filter a metric by.' })
  .meta({ ref: 'MetricEntityDimension' })

export type MetricEntityDimension = z.infer<typeof MetricEntityDimensionSchema>

export const MetricsAggregationSchema = z
  .enum(['count', 'count_distinct', 'sum'])
  .meta({
    description:
      "Aggregation applied to a measure field. Each entity defines which aggregations are allowed for each field. An aggregation that isn't allowed returns `invalid_aggregation`.",
  })
  .meta({ ref: 'MetricsAggregation' })

export type MetricsAggregation = z.infer<typeof MetricsAggregationSchema>

export const MetricEntityMeasureSchema = z
  .object({
    name: z.string().meta({ description: 'Measure identifier.', examples: ['gross_revenue'] }),
    type: MetricsFieldTypeSchema.meta({ description: 'Value type for the measure.' }),
    aggs: z
      .union([z.array(MetricsAggregationSchema), z.null()])
      .meta({
        description:
          'Allowed aggregations for this measure. `null` means the field is returned as-is and cannot be aggregated.',
      }),
  })
  .meta({ description: 'A measure field you can select and aggregate when querying this entity.' })
  .meta({ ref: 'MetricEntityMeasure' })

export type MetricEntityMeasure = z.infer<typeof MetricEntityMeasureSchema>

export const MetricEntityDefinitionSchema = z
  .object({
    entity: MetricEntitySchema.meta({
      description: 'Entity name for this metric. Pass it as the `entity` when you query.',
    }),
    time_dimension: MetricEntityTimeDimensionSchema.meta({
      description: "The metric's time axis and allowed bucketing.",
    }),
    dimensions: z
      .array(MetricEntityDimensionSchema)
      .meta({ description: 'Dimensions available to group and filter this metric by.' }),
    measures: z
      .array(MetricEntityMeasureSchema)
      .meta({ description: 'Measures available to select and aggregate.' }),
  })
  .meta({ description: 'Metadata describing a single queryable metric entity.' })
  .meta({ ref: 'MetricEntityDefinition' })

export type MetricEntityDefinition = z.infer<typeof MetricEntityDefinitionSchema>

export const MetricsExploreCursorSchema = z
  .string()
  .meta({
    description:
      'Base64-encoded pagination cursor returned in `meta.pagination.next`. Send it back unchanged as the `after` query parameter, along with the same request body, to get the next page. A cursor is only valid for the query that produced it. It expires after an hour, extended each time you use it, up to a maximum of 24 hours.',
  })
  .meta({ ref: 'MetricsExploreCursor' })

export type MetricsExploreCursor = z.infer<typeof MetricsExploreCursorSchema>

export const MetricsExploreFieldDimensionSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: "Dimension identifier. Matches the keys in each series' `dimensions` map.",
        examples: ['country'],
      }),
    type: MetricsFieldTypeSchema.meta({ description: 'Value type for the dimension.' }),
  })
  .meta({
    description: 'Describes one dimension field, in the same order as the request `dimensions`.',
  })
  .meta({ ref: 'MetricsExploreFieldDimension' })

export type MetricsExploreFieldDimension = z.infer<typeof MetricsExploreFieldDimensionSchema>

export const MetricsExploreFieldMeasureSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          "Generated measure name: `{agg}_{field}` (e.g. `sum_gross_revenue`), or just `{field}` for derived measures (e.g. `mrr`, `checkout_conversion`). Matches the keys in each datapoint's `measures` map.",
        examples: ['sum_gross_revenue'],
      }),
    type: MetricsFieldTypeSchema.meta({ description: 'Value type for the measure.' }),
    field: z
      .string()
      .meta({
        description: 'Measure field this column was computed from. Omitted for derived measures.',
        examples: ['gross_revenue'],
      })
      .exactOptional(),
    agg: MetricsAggregationSchema.meta({
      description:
        "Aggregation applied. Omitted for derived measures (`aggs: null` in the entity's metadata).",
    }).exactOptional(),
  })
  .meta({ description: 'Describes one measure field.' })
  .meta({ ref: 'MetricsExploreFieldMeasure' })

export type MetricsExploreFieldMeasure = z.infer<typeof MetricsExploreFieldMeasureSchema>

export const MetricsExploreFieldsSchema = z
  .object({
    dimensions: z
      .array(MetricsExploreFieldDimensionSchema)
      .meta({ description: 'One entry per requested dimension.' }),
    measures: z
      .array(MetricsExploreFieldMeasureSchema)
      .meta({ description: 'One entry per requested measure.' }),
  })
  .meta({
    description:
      'Describes the dimension and measure fields in this result, so you can format and parse values without knowing the entity in advance.',
  })
  .meta({ ref: 'MetricsExploreFields' })

export type MetricsExploreFields = z.infer<typeof MetricsExploreFieldsSchema>

export const MetricsExploreDataPointSchema = z
  .object({
    timestamp: z
      .string()
      .meta({
        description:
          'RFC 3339 datetime string or `YYYY-MM-DD` date for the start of this time bucket, in UTC. The Monday for weekly intervals, and the 1st for monthly intervals.',
        examples: ['2026-02-01'],
      }),
    measures: z
      .looseObject({})
      .refine((val) => Object.values(val).every((value) => z.string().safeParse(value).success))
      .meta({
        description:
          'Measure values for this bucket, keyed by the measure `name` from `fields.measures`. Numeric values are strings to preserve precision.',
      }),
  })
  .meta({ description: 'A single point in a time series: one time bucket and its measure values.' })
  .meta({ ref: 'MetricsExploreDataPoint' })

export type MetricsExploreDataPoint = z.infer<typeof MetricsExploreDataPointSchema>

export const MetricsExploreSeriesSchema = z
  .object({
    dimensions: z
      .looseObject({})
      .refine((val) => Object.values(val).every((value) => z.string().safeParse(value).success))
      .meta({
        description:
          'Dimension values for this segment, keyed by a subset of the requested dimensions. Empty for a result with no breakdown applied.',
      }),
    timeseries: z
      .array(MetricsExploreDataPointSchema)
      .meta({
        description:
          'Time series for this segment. One entry per time bucket, ordered chronologically.',
      }),
  })
  .meta({
    description:
      'One segment (dimension combination) and its full time series. `per_page` caps the number of series, never the number of datapoints within a series.',
  })
  .meta({ ref: 'MetricsExploreSeries' })

export type MetricsExploreSeries = z.infer<typeof MetricsExploreSeriesSchema>

export const MetricsExploreDataSchema = z
  .object({
    entity: MetricEntitySchema.meta({
      description: 'Entity name for the metric that was queried.',
    }),
    interval: MetricsBucketIntervalSchema.meta({
      description: 'Time bucketing applied to the result.',
    }),
    currency_code: CurrencyCodeSchema.meta({
      description:
        'Three-letter ISO 4217 currency code for values in the response. Derived from your balance currency. Omitted when the response has no currency values.',
    }).exactOptional(),
    starts_at: TimestampSchema.meta({
      description:
        'RFC 3339 datetime string of the start of the queried range, in UTC. Matches the `from` in your request.',
    }),
    ends_at: TimestampSchema.meta({
      description:
        "RFC 3339 datetime string of the end of the queried range, in UTC. Matches the `to` in your request, clamped to the current time if it's in the future.",
    }),
    updated_at: TimestampSchema.meta({
      description:
        'RFC 3339 datetime string of when the data behind this metric was last refreshed, in UTC. Set automatically by Paddle.',
    }),
    fields: MetricsExploreFieldsSchema.meta({
      description: 'Describes the dimension and measure fields in this result.',
    }),
    series: z
      .array(MetricsExploreSeriesSchema)
      .meta({
        description:
          'One entry per segment (dimension combination), each carrying its full time series. Capped by `per_page`.',
      }),
  })
  .meta({
    description:
      'Result set for an Explore query: a self-describing schema plus one timeseries per segment, with optional totals.',
  })
  .meta({ ref: 'MetricsExploreData' })

export type MetricsExploreData = z.infer<typeof MetricsExploreDataSchema>

export const MetricsExplorePaginationSchema = z
  .object({
    per_page: z
      .int()
      .meta({
        description:
          'Number of series per page for this response. May differ from the number requested if the requested number is greater than the maximum.',
      }),
    next: z
      .url()
      .meta({
        description:
          'URL for the next page, including the `after` query parameter. Always returned, even when `has_more` is `false`. Re-POST the unchanged query body to this URL. Use `has_more` to decide whether another page exists.',
      }),
    has_more: z.boolean().meta({ description: 'Whether this response has another page.' }),
    estimated_total: z
      .int()
      .meta({
        description:
          "Total number of series for this response. Returns the exact count, even when the query's result set was truncated by its 1,000,000 row cap.",
        examples: [42],
      }),
  })
  .meta({
    description:
      'Pagination state for the list of segments. Because this operation paginates with `POST`, `next` is a URL carrying an `after` query parameter. Send the same request body to it to get the next page.',
  })
  .meta({ ref: 'MetricsExplorePagination' })

export type MetricsExplorePagination = z.infer<typeof MetricsExplorePaginationSchema>

export const MetricsExplorePaginatedMetaSchema = z
  .object({
    request_id: z
      .string()
      .meta({
        description:
          'Unique ID for the request relating to this response. Provide this when contacting Paddle support about a specific request.',
        examples: ['b15ec92e-8688-40d4-a04d-f44cbec93355'],
      }),
    pagination: MetricsExplorePaginationSchema,
  })
  .meta({ description: 'Information about this response.' })
  .meta({ ref: 'MetricsExplorePaginatedMeta' })

export type MetricsExplorePaginatedMeta = z.infer<typeof MetricsExplorePaginatedMetaSchema>

export const MetricsExploreResponseSchema = z
  .object({ data: MetricsExploreDataSchema, meta: MetricsExplorePaginatedMetaSchema })
  .meta({
    description: 'A successful Explore query response: the result set plus pagination metadata.',
  })
  .meta({ ref: 'MetricsExploreResponse' })

export type MetricsExploreResponse = z.infer<typeof MetricsExploreResponseSchema>

export const MetricsExploreMeasureSchema = z
  .object({
    field: z
      .string()
      .meta({
        description: 'Measure field. An unknown field returns `unknown_field`.',
        examples: ['gross_revenue'],
      }),
    agg: z
      .union([MetricsAggregationSchema, z.null()])
      .meta({
        description:
          'Aggregation to apply. Must be allowed for this field, otherwise `invalid_aggregation`. Omit for derived measures.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "A measure to compute: a measure `field`, optionally with the `agg` to apply. Each entity defines which aggregations are allowed for each field. Derived measures (`aggs: null` in the entity's metadata) omit `agg`. Paddle names the returned measure `{agg}_{field}`, or `{field}` for derived measures.",
  })
  .meta({ ref: 'MetricsExploreMeasure' })

export type MetricsExploreMeasure = z.infer<typeof MetricsExploreMeasureSchema>

export const MetricsExploreFilterSchema = z
  .object({
    field: z
      .string()
      .meta({
        description: 'Dimension field to filter on. An unknown field returns `unknown_field`.',
        examples: ['country'],
      }),
    op: MetricsFilterOperatorSchema.meta({
      description:
        'Comparison operator. Must be valid for the field, otherwise `invalid_operator`. Only `in` is supported for now.',
    }),
    value: z
      .array(z.string())
      .meta({ description: 'The array of values to match for the `in` operator.' }),
  })
  .meta({
    description:
      'A filter applied to a dimensional field. With the `in` operator, `value` is the array of values to match.',
  })
  .meta({ ref: 'MetricsExploreFilter' })

export type MetricsExploreFilter = z.infer<typeof MetricsExploreFilterSchema>

export const MetricsSortDirectionSchema = z
  .enum(['asc', 'desc'])
  .meta({ description: 'Sort direction for a metric ordering.' })
  .meta({ ref: 'MetricsSortDirection' })

export type MetricsSortDirection = z.infer<typeof MetricsSortDirectionSchema>

export const MetricsExploreOrderBySchema = z
  .object({
    field: z
      .string()
      .meta({ description: 'Measure or dimension to order by.', examples: ['gross_revenue'] }),
    dir: MetricsSortDirectionSchema.meta({ description: 'Sort direction.' }),
  })
  .meta({
    description:
      'An `order_by` entry. Sorts by a measure or a dimension. No field may be repeated.',
  })
  .meta({ ref: 'MetricsExploreOrderBy' })

export type MetricsExploreOrderBy = z.infer<typeof MetricsExploreOrderBySchema>

export const MetricsExploreRequestSchema = z
  .object({
    entity: MetricEntitySchema.meta({
      description:
        'Entity name for the metric to query. One metric per request. An unknown value, including `subscriptions` in sandbox, returns `unknown_entity`.',
    }),
    from: z
      .string()
      .meta({
        description:
          "RFC 3339 datetime string or `YYYY-MM-DD` date for the start of the range, interpreted at 00:00 UTC. Inclusive. Must be within the metric's `max_lookback_days`, otherwise Paddle returns `max_lookback_exceeded`.",
        examples: ['2026-01-01'],
      }),
    to: z
      .string()
      .meta({
        description:
          'RFC 3339 datetime string or `YYYY-MM-DD` date for the end of the range, interpreted at 00:00 UTC. Exclusive. Clamped to the current time if in the future.',
        examples: ['2026-04-01'],
      }),
    measures: z
      .array(MetricsExploreMeasureSchema)
      .min(1)
      .meta({ description: 'One or more measures to compute.' }),
    interval: MetricsBucketIntervalSchema.default('month')
      .meta({
        description:
          'Interval that results are bucketed by. Every query is bucketed, so each entry in `timeseries` carries a `timestamp`.',
      })
      .exactOptional(),
    dimensions: z
      .array(z.string())
      .refine((val) => new Set(val).size === val.length)
      .default([])
      .meta({
        description:
          "Dimensions to group results by. Each combination of values returns as a segment. `timestamp` is implied by `interval`, so don't include it here.",
      })
      .exactOptional(),
    filters: z
      .array(MetricsExploreFilterSchema)
      .default([])
      .meta({
        description:
          'Filters to narrow results by dimension. Multiple filters are combined, so results must match all of them.',
      })
      .exactOptional(),
    order_by: z
      .array(MetricsExploreOrderBySchema)
      .meta({
        description:
          'Ordering. Required when you pass `dimensions`, because it decides which segments land on the page. Omitting it on a query with dimensions returns `invalid_field`.',
      })
      .exactOptional(),
    per_page: z
      .int()
      .min(1)
      .max(50)
      .default(5)
      .meta({
        description:
          'Number of segments returned per page, not datapoints. Each segment carries its complete timeseries. Paddle returns the maximum if you request more, so check `meta.pagination.per_page` to see how many came back. A page can hold at most 10,000 datapoints (`per_page` multiplied by the time buckets in your range), otherwise Paddle returns `too_many_datapoints`.\n\nDefault: `5`; Maximum: `50`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A JSON query against a single metric entity. Results are automatically scoped to your account.',
  })
  .meta({ ref: 'MetricsExploreRequest' })

export type MetricsExploreRequest = z.infer<typeof MetricsExploreRequestSchema>

export const MetricsIntervalSchema = z
  .literal('day')
  .meta({ description: 'Time granularity for the datapoints.' })
  .meta({ ref: 'MetricsInterval' })

export type MetricsInterval = z.infer<typeof MetricsIntervalSchema>

export const MetricsTimeseriesMonthlyRecurringRevenueDatapointSchema = z
  .object({
    timestamp: TimestampSchema.meta({
      description: 'RFC 3339 datetime string for this datapoint.',
    }),
    amount: z
      .string()
      .meta({
        description: 'Amount for this datapoint in the lowest denomination for a currency.',
        examples: ['391308'],
      }),
  })
  .meta({
    description:
      'A single datapoint in a monthly recurring revenue metrics timeseries. Used by both MRR and MRR change endpoints.',
  })
  .meta({ ref: 'MetricsTimeseriesMonthlyRecurringRevenueDatapoint' })

export type MetricsTimeseriesMonthlyRecurringRevenueDatapoint = z.infer<
  typeof MetricsTimeseriesMonthlyRecurringRevenueDatapointSchema
>

export const MetricsTimeseriesMonthlyRecurringRevenueSchema = z
  .object({
    currency_code: CurrencyCodeSchema.meta({
      description:
        'Supported three-letter ISO 4217 currency code for this metric. Returned in your primary balance currency, converted using the exchange rate at the time of each transaction. If your primary balance currency changes, amounts continue to be returned in the previous currency until the next payout period begins.',
    }),
    timeseries: z
      .array(MetricsTimeseriesMonthlyRecurringRevenueDatapointSchema)
      .meta({ description: 'Array of datapoints. Empty if `to` and `from` are the same.' }),
    starts_at: TimestampSchema.meta({
      description: 'RFC 3339 datetime string for when this timeseries starts (inclusive).',
    }),
    ends_at: TimestampSchema.meta({
      description: 'RFC 3339 datetime string for when this timeseries ends (exclusive).',
    }),
    interval: MetricsIntervalSchema.meta({ description: 'Granularity for this timeseries.' }),
    updated_at: UpdatedAtSchema.meta({
      description: 'RFC 3339 datetime string of the last successful data refresh for this metric.',
    }),
  })
  .meta({
    description: 'Monthly recurring revenue metrics timeseries with amount for each datapoint.',
  })
  .meta({ ref: 'MetricsTimeseriesMonthlyRecurringRevenue' })

export type MetricsTimeseriesMonthlyRecurringRevenue = z.infer<
  typeof MetricsTimeseriesMonthlyRecurringRevenueSchema
>

export const MetricsTimeseriesActiveSubscribersDatapointSchema = z
  .object({
    timestamp: TimestampSchema.meta({
      description: 'RFC 3339 datetime string for this datapoint.',
    }),
    count: z
      .int()
      .meta({ description: 'Number of active subscribers for this datapoint.', examples: [20] }),
  })
  .meta({ description: 'A single datapoint in an active subscribers metrics timeseries.' })
  .meta({ ref: 'MetricsTimeseriesActiveSubscribersDatapoint' })

export type MetricsTimeseriesActiveSubscribersDatapoint = z.infer<
  typeof MetricsTimeseriesActiveSubscribersDatapointSchema
>

export const MetricsTimeseriesActiveSubscribersSchema = z
  .object({
    timeseries: z
      .array(MetricsTimeseriesActiveSubscribersDatapointSchema)
      .meta({ description: 'Array of datapoints. Empty if `to` and `from` are the same.' }),
    starts_at: TimestampSchema.meta({
      description: 'RFC 3339 datetime string for when this timeseries starts (inclusive).',
    }),
    ends_at: TimestampSchema.meta({
      description: 'RFC 3339 datetime string for when this timeseries ends (exclusive).',
    }),
    interval: MetricsIntervalSchema.meta({ description: 'Granularity for this timeseries.' }),
    updated_at: UpdatedAtSchema.meta({
      description: 'RFC 3339 datetime string of the last successful data refresh for this metric.',
    }),
  })
  .meta({ description: 'Active subscribers metrics timeseries with count for each datapoint.' })
  .meta({ ref: 'MetricsTimeseriesActiveSubscribers' })

export type MetricsTimeseriesActiveSubscribers = z.infer<
  typeof MetricsTimeseriesActiveSubscribersSchema
>

export const MetricsTimeseriesMonthlyRecurringRevenueChangeSchema = z
  .object({
    currency_code: CurrencyCodeSchema.meta({
      description:
        'Supported three-letter ISO 4217 currency code for this metric. Returned in your primary balance currency, converted using the exchange rate at the time of each transaction. If your primary balance currency changes, amounts continue to be returned in the previous currency until the next payout period begins.',
    }),
    timeseries: z
      .array(MetricsTimeseriesMonthlyRecurringRevenueDatapointSchema)
      .meta({ description: 'Array of datapoints. Empty if `to` and `from` are the same.' }),
    starts_at: TimestampSchema.meta({
      description: 'RFC 3339 datetime string for when this timeseries starts (inclusive).',
    }),
    ends_at: TimestampSchema.meta({
      description: 'RFC 3339 datetime string for when this timeseries ends (exclusive).',
    }),
    interval: MetricsIntervalSchema.meta({ description: 'Granularity for this timeseries.' }),
    updated_at: UpdatedAtSchema.meta({
      description: 'RFC 3339 datetime string of the last successful data refresh for this metric.',
    }),
  })
  .meta({
    description:
      'Monthly recurring revenue change metrics timeseries with amount for each datapoint.',
  })
  .meta({ ref: 'MetricsTimeseriesMonthlyRecurringRevenueChange' })

export type MetricsTimeseriesMonthlyRecurringRevenueChange = z.infer<
  typeof MetricsTimeseriesMonthlyRecurringRevenueChangeSchema
>

export const MetricsTimeseriesRevenueDatapointSchema = z
  .object({
    timestamp: TimestampSchema.meta({
      description: 'RFC 3339 datetime string for this datapoint.',
    }),
    amount: z
      .string()
      .meta({
        description: 'Amount for this datapoint in the lowest denomination for a currency.',
        examples: ['391308'],
      }),
    count: z
      .int()
      .meta({ description: 'Number of transactions for this datapoint.', examples: [65] }),
  })
  .meta({ description: 'A single datapoint in a revenue metrics timeseries.' })
  .meta({ ref: 'MetricsTimeseriesRevenueDatapoint' })

export type MetricsTimeseriesRevenueDatapoint = z.infer<
  typeof MetricsTimeseriesRevenueDatapointSchema
>

export const MetricsTimeseriesRevenueSchema = z
  .object({
    currency_code: CurrencyCodeSchema.meta({
      description:
        'Supported three-letter ISO 4217 currency code for this metric. Returned in your primary balance currency, converted using the current exchange rate.',
    }),
    timeseries: z
      .array(MetricsTimeseriesRevenueDatapointSchema)
      .meta({ description: 'Array of datapoints. Empty if `to` and `from` are the same.' }),
    starts_at: TimestampSchema.meta({
      description: 'RFC 3339 datetime string for when this timeseries starts (inclusive).',
    }),
    ends_at: TimestampSchema.meta({
      description: 'RFC 3339 datetime string for when this timeseries ends (exclusive).',
    }),
    interval: MetricsIntervalSchema.meta({ description: 'Granularity for this timeseries.' }),
    updated_at: UpdatedAtSchema.meta({
      description: 'RFC 3339 datetime string of the last successful data refresh for this metric.',
    }),
  })
  .meta({
    description: 'Revenue metrics timeseries with amount and transaction count for each datapoint.',
  })
  .meta({ ref: 'MetricsTimeseriesRevenue' })

export type MetricsTimeseriesRevenue = z.infer<typeof MetricsTimeseriesRevenueSchema>

export const MetricsTimeseriesRefundsDatapointSchema = z
  .object({
    timestamp: TimestampSchema.meta({
      description: 'RFC 3339 datetime string for this datapoint.',
    }),
    amount: z
      .string()
      .meta({
        description: 'Amount for this datapoint in the lowest denomination for a currency.',
        examples: ['0'],
      }),
  })
  .meta({ description: 'A single datapoint in a refund metrics timeseries.' })
  .meta({ ref: 'MetricsTimeseriesRefundsDatapoint' })

export type MetricsTimeseriesRefundsDatapoint = z.infer<
  typeof MetricsTimeseriesRefundsDatapointSchema
>

export const MetricsTimeseriesRefundsSchema = z
  .object({
    currency_code: CurrencyCodeSchema.meta({
      description:
        'Supported three-letter ISO 4217 currency code for this metric. Returned in your primary balance currency, converted using the current exchange rate.',
    }),
    timeseries: z
      .array(MetricsTimeseriesRefundsDatapointSchema)
      .meta({ description: 'Array of datapoints. Empty if `to` and `from` are the same.' }),
    starts_at: TimestampSchema.meta({
      description: 'RFC 3339 datetime string for when this timeseries starts (inclusive).',
    }),
    ends_at: TimestampSchema.meta({
      description: 'RFC 3339 datetime string for when this timeseries ends (exclusive).',
    }),
    interval: MetricsIntervalSchema.meta({ description: 'Granularity for this timeseries.' }),
    updated_at: UpdatedAtSchema.meta({
      description: 'RFC 3339 datetime string of the last successful data refresh for this metric.',
    }),
  })
  .meta({ description: 'Refund metrics timeseries with amount for each datapoint.' })
  .meta({ ref: 'MetricsTimeseriesRefunds' })

export type MetricsTimeseriesRefunds = z.infer<typeof MetricsTimeseriesRefundsSchema>

export const MetricsTimeseriesChargebacksDatapointSchema = z
  .object({
    timestamp: TimestampSchema.meta({
      description: 'RFC 3339 datetime string for this datapoint.',
    }),
    count: z
      .int()
      .meta({ description: 'Number of chargebacks for this datapoint.', examples: [0] }),
  })
  .meta({ description: 'A single datapoint in a chargeback metrics timeseries.' })
  .meta({ ref: 'MetricsTimeseriesChargebacksDatapoint' })

export type MetricsTimeseriesChargebacksDatapoint = z.infer<
  typeof MetricsTimeseriesChargebacksDatapointSchema
>

export const MetricsTimeseriesChargebacksSchema = z
  .object({
    timeseries: z
      .array(MetricsTimeseriesChargebacksDatapointSchema)
      .meta({ description: 'Array of datapoints. Empty if `to` and `from` are the same.' }),
    starts_at: TimestampSchema.meta({
      description: 'RFC 3339 datetime string for when this timeseries starts (inclusive).',
    }),
    ends_at: TimestampSchema.meta({
      description: 'RFC 3339 datetime string for when this timeseries ends (exclusive).',
    }),
    interval: MetricsIntervalSchema.meta({ description: 'Granularity for this timeseries.' }),
    updated_at: UpdatedAtSchema.meta({
      description: 'RFC 3339 datetime string of the last successful data refresh for this metric.',
    }),
  })
  .meta({ description: 'Chargeback metrics timeseries with count for each datapoint.' })
  .meta({ ref: 'MetricsTimeseriesChargebacks' })

export type MetricsTimeseriesChargebacks = z.infer<typeof MetricsTimeseriesChargebacksSchema>

export const MetricsTimeseriesCheckoutConversionDatapointSchema = z
  .object({
    timestamp: TimestampSchema.meta({
      description: 'RFC 3339 datetime string for this datapoint.',
    }),
    count: z
      .int()
      .meta({ description: 'Total number of checkouts in this period.', examples: [151] }),
    completed_count: z
      .int()
      .meta({ description: 'Number of checkouts completed in this period.', examples: [5] }),
    rate: z
      .string()
      .meta({
        description:
          'Conversion rate for this period. Calculated by dividing `completed_count` by `count`.',
        examples: ['0.033113'],
      }),
  })
  .meta({ description: 'A single datapoint in a checkout conversion metrics timeseries.' })
  .meta({ ref: 'MetricsTimeseriesCheckoutConversionDatapoint' })

export type MetricsTimeseriesCheckoutConversionDatapoint = z.infer<
  typeof MetricsTimeseriesCheckoutConversionDatapointSchema
>

export const MetricsTimeseriesCheckoutConversionSchema = z
  .object({
    timeseries: z
      .array(MetricsTimeseriesCheckoutConversionDatapointSchema)
      .meta({ description: 'Array of datapoints. Empty if `to` and `from` are the same.' }),
    starts_at: TimestampSchema.meta({
      description: 'RFC 3339 datetime string for when this timeseries starts (inclusive).',
    }),
    ends_at: TimestampSchema.meta({
      description: 'RFC 3339 datetime string for when this timeseries ends (exclusive).',
    }),
    interval: MetricsIntervalSchema.meta({ description: 'Granularity for this timeseries.' }),
    updated_at: UpdatedAtSchema.meta({
      description: 'RFC 3339 datetime string of the last successful data refresh for this metric.',
    }),
  })
  .meta({
    description:
      'Checkout conversion metrics timeseries with count, completed count, and rate for each datapoint.',
  })
  .meta({ ref: 'MetricsTimeseriesCheckoutConversion' })

export type MetricsTimeseriesCheckoutConversion = z.infer<
  typeof MetricsTimeseriesCheckoutConversionSchema
>

export const NotificationSettingTrafficSourceSchema = z
  .enum(['platform', 'simulation', 'all'])
  .meta({
    description:
      'Whether Paddle should deliver real platform events, simulation events or both to this notification destination.',
  })
  .meta({ ref: 'NotificationSettingTrafficSource' })

export type NotificationSettingTrafficSource = z.infer<
  typeof NotificationSettingTrafficSourceSchema
>

export const NotificationSettingIdSchema = z
  .string()
  .regex(/^ntfset_[a-z\d]{26}$/)
  .meta({
    description: 'Unique Paddle ID for this notification setting, prefixed with `ntfset_`.',
    examples: ['ntfset_01gt21c5pdx9q1e4mh1xrsjjn6'],
  })
  .meta({ ref: 'NotificationSettingId' })

export type NotificationSettingId = z.infer<typeof NotificationSettingIdSchema>

export const NotificationSettingTypeSchema = z
  .enum(['email', 'url'])
  .meta({ description: 'Where notifications should be sent for this destination.' })
  .meta({ ref: 'NotificationSettingType' })

export type NotificationSettingType = z.infer<typeof NotificationSettingTypeSchema>

export const NotificationSettingSchema = z
  .object({
    id: NotificationSettingIdSchema.meta({ readOnly: true }),
    description: z
      .string()
      .min(1)
      .max(500)
      .meta({
        description:
          'Short description for this notification destination. Shown in the Paddle dashboard.',
      }),
    type: NotificationSettingTypeSchema.meta({
      description: 'Where notifications should be sent for this destination.',
    }),
    destination: z
      .string()
      .min(1)
      .max(2048)
      .meta({ description: 'Webhook endpoint URL or email address.' }),
    active: z
      .boolean()
      .default(true)
      .meta({
        description:
          'Whether Paddle should try to deliver events to this notification destination.',
      }),
    api_version: z
      .int()
      .min(1)
      .meta({
        description:
          "API version that returned objects for events should conform to. Must be a valid version of the Paddle API. Can't be a version older than your account default.",
      }),
    include_sensitive_fields: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Whether potentially sensitive fields should be sent to this notification destination.',
      }),
    subscribed_events: z
      .array(EventTypeSchema)
      .meta({ description: 'Subscribed events for this notification destination.' }),
    endpoint_secret_key: z
      .string()
      .regex(/^pdl_ntfset_[a-zA-Z0-9]{26}_[a-zA-Z0-9]{32}$/)
      .meta({
        description:
          'Webhook destination secret key, prefixed with `pdl_ntfset_`. Used for signature verification.',
        readOnly: true,
      }),
    traffic_source: NotificationSettingTrafficSourceSchema.meta({
      description:
        'Whether Paddle should deliver real platform events, simulation events or both to this notification destination.',
    }),
  })
  .meta({ description: 'Represents a notification destination.' })
  .meta({ ref: 'NotificationSetting' })

export type NotificationSetting = z.infer<typeof NotificationSettingSchema>

export const NotificationSettingCreateSchema = z
  .object({
    id: NotificationSettingIdSchema.meta({ readOnly: true }).exactOptional(),
    description: z
      .string()
      .min(1)
      .max(256)
      .meta({
        description:
          'Short description for this notification destination. Shown in the Paddle Dashboard.',
      }),
    type: NotificationSettingTypeSchema.meta({
      description: 'Where notifications should be sent for this destination.',
    }),
    destination: z
      .string()
      .min(1)
      .max(2048)
      .meta({ description: 'Webhook endpoint URL or email address.' }),
    active: z
      .boolean()
      .default(true)
      .meta({
        description:
          'Whether Paddle should try to deliver events to this notification destination.',
        readOnly: true,
      })
      .exactOptional(),
    api_version: z
      .int()
      .min(1)
      .meta({
        description:
          "API version that returned objects for events should conform to. Must be a valid version of the Paddle API. Can't be a version older than your account default. If omitted, defaults to your account default version.",
      })
      .exactOptional(),
    include_sensitive_fields: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Whether potentially sensitive fields should be sent to this notification destination. If omitted, defaults to `false`.',
      })
      .exactOptional(),
    subscribed_events: z
      .array(EventTypeNameSchema)
      .meta({
        description:
          'Subscribed events for this notification destination. When creating or updating a notification destination, pass an array of event type names only. Paddle returns the complete event type object.',
      }),
    endpoint_secret_key: z
      .string()
      .regex(/^pdl_ntfset_[a-zA-Z0-9]{26}_[a-zA-Z0-9]{32}$/)
      .meta({
        description:
          'Webhook destination secret key, prefixed with `pdl_ntfset_`. Used for signature verification.',
        readOnly: true,
      })
      .exactOptional(),
    traffic_source: NotificationSettingTrafficSourceSchema.default('platform')
      .meta({
        description:
          'Whether Paddle should deliver real platform events, simulation events or both to this notification destination. If omitted, defaults to `platform`.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Represents a notification destination when creating notification destinations.',
  })
  .meta({ ref: 'NotificationSettingCreate' })

export type NotificationSettingCreate = z.infer<typeof NotificationSettingCreateSchema>

export const NotificationSettingUpdateSchema = z
  .object({
    description: z
      .string()
      .min(1)
      .max(256)
      .meta({
        description:
          'Short description for this notification destination. Shown in the Paddle Dashboard.',
      })
      .exactOptional(),
    destination: z
      .string()
      .min(1)
      .max(2048)
      .meta({ description: 'Webhook endpoint URL or email address.' })
      .exactOptional(),
    active: z
      .boolean()
      .default(true)
      .meta({
        description:
          'Whether Paddle should try to deliver events to this notification destination.',
      })
      .exactOptional(),
    api_version: z
      .int()
      .min(1)
      .meta({
        description:
          "API version that returned objects for events should conform to. Must be a valid version of the Paddle API. Can't be a version older than your account default. Defaults to your account default if omitted.",
      })
      .exactOptional(),
    include_sensitive_fields: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Whether potentially sensitive fields should be sent to this notification destination.',
      })
      .exactOptional(),
    subscribed_events: z
      .array(EventTypeNameSchema)
      .meta({
        description:
          'Subscribed events for this notification destination. When creating or updating a notification destination, pass an array of event type names only. Paddle returns the complete event type object.',
      })
      .exactOptional(),
    traffic_source: NotificationSettingTrafficSourceSchema.meta({
      description:
        'Whether Paddle should deliver real platform events, simulation events or both to this notification destination.',
    }).exactOptional(),
  })
  .meta({
    description: 'Represents a notification destination when updating notification destinations.',
  })
  .meta({ ref: 'NotificationSettingUpdate' })

export type NotificationSettingUpdate = z.infer<typeof NotificationSettingUpdateSchema>

export const NotificationStatusQueryEnumSchema = z
  .enum(['delivered', 'failed', 'needs_retry', 'not_attempted'])
  .meta({ ref: 'NotificationStatusQueryEnum' })

export type NotificationStatusQueryEnum = z.infer<typeof NotificationStatusQueryEnumSchema>

export const NotificationIdSchema = z
  .string()
  .regex(/^ntf_[a-z\d]{26}$/)
  .meta({
    description: 'Unique Paddle ID for this notification, prefixed with `ntf_`.',
    examples: ['ntf_01ghbkd0frb9k95cnhwd1bxpvk'],
    readOnly: true,
  })
  .meta({ ref: 'NotificationId' })

export type NotificationId = z.infer<typeof NotificationIdSchema>

export const NotificationStatusSchema = z
  .enum(['not_attempted', 'needs_retry', 'delivered', 'failed'])
  .meta({ description: 'Status of this notification.', readOnly: true })
  .meta({ ref: 'NotificationStatus' })

export type NotificationStatus = z.infer<typeof NotificationStatusSchema>

export const NotificationPayloadSchema = z
  .object({
    event_id: EventIdSchema.meta({ readOnly: true }),
    event_type: EventTypeNameSchema.meta({ readOnly: true }),
    occurred_at: TimestampSchema.meta({
      description: 'RFC 3339 datetime string of when this event occurred.',
      readOnly: true,
    }),
    data: EventDataSchema.meta({ description: 'New or changed entity.', readOnly: true }),
    notification_id: NotificationIdSchema.exactOptional(),
  })
  .meta({ description: 'Notification payload. Includes the new or changed event.' })
  .meta({ ref: 'NotificationPayload' })

export type NotificationPayload = z.infer<typeof NotificationPayloadSchema>

export const NotificationOriginSchema = z
  .enum(['event', 'replay'])
  .meta({ description: 'Describes how this notification was created.', readOnly: true })
  .meta({ ref: 'NotificationOrigin' })

export type NotificationOrigin = z.infer<typeof NotificationOriginSchema>

export const NotificationSchema = z
  .object({
    id: NotificationIdSchema.meta({ readOnly: true }),
    type: EventTypeNameSchema.meta({ readOnly: true }),
    status: NotificationStatusSchema.meta({ readOnly: true }),
    payload: NotificationPayloadSchema.meta({
      description: 'Notification payload. Includes the new or changed event.',
      readOnly: true,
    }),
    occurred_at: TimestampSchema.meta({
      description: 'RFC 3339 datetime string of when this notification occurred.',
      readOnly: true,
    }),
    delivered_at: z
      .union([TimestampSchema, z.null()])
      .meta({
        description:
          'RFC 3339 datetime string of when this notification was delivered. `null` if not yet delivered successfully.',
        readOnly: true,
      }),
    replayed_at: z
      .union([TimestampSchema, z.null()])
      .meta({
        description:
          'RFC 3339 datetime string of when this notification was replayed. `null` if not replayed.',
        readOnly: true,
      }),
    origin: NotificationOriginSchema.meta({ readOnly: true }),
    last_attempt_at: z
      .union([TimestampSchema, z.null()])
      .meta({
        description: 'RFC 3339 datetime string of when this notification was last attempted.',
        readOnly: true,
      }),
    retry_at: z
      .union([TimestampSchema, z.null()])
      .meta({
        description:
          'RFC 3339 datetime string of when this notification is scheduled to be retried.',
        readOnly: true,
      }),
    times_attempted: z
      .int()
      .meta({
        description:
          'How many times delivery of this notification has been attempted. Automatically incremented by Paddle after an attempt.',
        readOnly: true,
      }),
    notification_setting_id: NotificationSettingIdSchema.meta({ readOnly: true }),
  })
  .meta({ description: 'Represents a notification entity.' })
  .meta({ ref: 'Notification' })

export type Notification = z.infer<typeof NotificationSchema>

export const NotificationLogIdSchema = z
  .string()
  .regex(/^ntflog_[a-z\d]{26}$/)
  .meta({
    description: 'Unique Paddle ID for this notification log, prefixed with `ntflog_`.',
    examples: ['ntflog_01gyfq570sy1nsv2123sbs68kv'],
    readOnly: true,
  })
  .meta({ ref: 'NotificationLogId' })

export type NotificationLogId = z.infer<typeof NotificationLogIdSchema>

export const NotificationLogSchema = z
  .object({
    id: NotificationLogIdSchema.meta({ readOnly: true }),
    response_code: z
      .int()
      .meta({
        description: 'HTTP code sent by the responding server.',
        examples: [200],
        readOnly: true,
      }),
    response_content_type: z
      .union([z.string(), z.null()])
      .meta({
        description: 'Content-Type sent by the responding server.',
        examples: ['text/plain; charset=UTF-8'],
        readOnly: true,
      }),
    response_body: z
      .string()
      .meta({
        description:
          'Response body sent by the responding server. Typically empty for success responses.',
        readOnly: true,
      }),
    attempted_at: TimestampSchema.meta({
      description:
        'RFC 3339 datetime string of when Paddle attempted to deliver the related notification.',
      readOnly: true,
    }),
  })
  .meta({ description: 'Represents a notification log entity.' })
  .meta({ ref: 'NotificationLog' })

export type NotificationLog = z.infer<typeof NotificationLogSchema>

export const NotificationReplaySchema = z
  .object({ notification_id: NotificationIdSchema })
  .meta({ description: 'Represents a notification replay entity.' })
  .meta({ ref: 'NotificationReplay' })

export type NotificationReplay = z.infer<typeof NotificationReplaySchema>

export const PaypalSchema = z
  .object({
    email: z
      .string()
      .meta({
        description: 'Email address associated with the PayPal account.',
        examples: ['john.doe@example.com'],
      }),
    reference: z.string().meta({ description: 'PayPal payment method identifier.' }),
  })
  .meta({ description: 'PayPal metadata' })
  .meta({ ref: 'Paypal' })

export type Paypal = z.infer<typeof PaypalSchema>

export const CustomerPaymentMethodSchema = z
  .object({
    id: PaymentMethodIdSchema.meta({ readOnly: true }),
    customer_id: CustomerIdSchema.meta({
      description:
        'Paddle ID of the customer that this payment method is saved for, prefixed with `ctm_`.',
      readOnly: true,
    }),
    address_id: AddressIdSchema.meta({
      description: 'Paddle ID of the address for this payment method, prefixed with `add_`.',
      readOnly: true,
    }),
    type: CustomerPaymentMethodTypeSchema.meta({
      description: 'Type of payment method saved.',
      readOnly: true,
    }),
    card: z
      .union([CardSchema, z.null()])
      .meta({
        description:
          'Information about the credit or debit card saved. `null` unless `type` is `card`.',
        readOnly: true,
      }),
    paypal: z
      .union([PaypalSchema, z.null()])
      .meta({
        description:
          'Information about the PayPal payment method saved. `null` unless `type` is `paypal`.',
        readOnly: true,
      }),
    underlying_details: z
      .union([UnderlyingDetailsSchema, z.null()])
      .meta({ readOnly: true })
      .exactOptional(),
    south_korea_local_card: z
      .union([SouthKoreaLocalCardSchema, z.null()])
      .meta({
        description:
          'Information about the Korean payment method used to pay. `null` unless `type` is `south_korea_local_card`.',
        readOnly: true,
      }),
    origin: CustomerPaymentMethodOriginSchema.meta({
      description: 'Describes how this payment method was saved.',
      readOnly: true,
    }),
    saved_at: SavedAtSchema.meta({ readOnly: true }),
    updated_at: UpdatedAtSchema.meta({ readOnly: true }),
  })
  .meta({ description: 'Represents a customer payment method entity.' })
  .meta({ ref: 'CustomerPaymentMethod' })

export type CustomerPaymentMethod = z.infer<typeof CustomerPaymentMethodSchema>

export const PriceCreateSchema = z
  .strictObject({
    id: PriceIdSchema.exactOptional(),
    description: z
      .string()
      .regex(/.*\S.*/)
      .min(2)
      .max(500)
      .meta({
        description:
          'Internal description for this price, not shown to customers. Typically notes for your team.',
      }),
    type: CatalogTypeSchema.default('standard')
      .meta({
        description:
          'Type of item. Standard items are considered part of your catalog and are shown in the Paddle dashboard. If omitted, defaults to `standard`.',
      })
      .exactOptional(),
    name: z.union([PriceNameSchema, z.null()]).exactOptional(),
    product_id: ProductIdSchema.meta({
      description: 'Paddle ID for the product that this price is for, prefixed with `pro_`.',
    }),
    billing_cycle: z
      .union([DurationSchema, z.null()])
      .meta({
        description:
          'How often this price should be charged. `null` if price is non-recurring (one-time). If omitted, defaults to `null`.',
      })
      .exactOptional(),
    trial_period: z
      .union([PriceTrialDurationCreateSchema, z.null()])
      .meta({
        description:
          'Trial period for the product related to this price. The billing cycle begins once the trial period is over.\n`null` for no trial period. Requires `billing_cycle`. If omitted, defaults to `null`.',
      })
      .exactOptional(),
    tax_mode: TaxModeSchema.default('account_setting')
      .meta({
        description:
          'How tax is calculated for this price. If omitted, defaults to `account_setting`.',
      })
      .exactOptional(),
    unit_price: MoneySchema.meta({
      description:
        'Base price. This price applies to all customers, except for customers located in countries where you have `unit_price_overrides`.',
    }),
    unit_price_overrides: z
      .array(UnitPriceOverrideSchema)
      .max(250)
      .meta({
        description:
          'List of unit price overrides. Use to override the base price with a custom price and currency for a country or group of countries.',
      })
      .exactOptional(),
    quantity: PriceQuantitySchema.meta({
      description:
        'Limits on how many times the related product can be purchased at this price. Useful for discount campaigns. If omitted, defaults to 1-100.',
    }).exactOptional(),
    custom_data: z
      .union([CustomDataSchema, z.null()])
      .meta({ description: 'Your own structured key-value data.' })
      .exactOptional(),
    import_meta: z
      .union([ImportMetaSchema, z.null()])
      .meta({
        description: 'Import information for this entity. `null` if this entity is not imported.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents a price entity when creating prices.' })
  .meta({ ref: 'PriceCreate' })

export type PriceCreate = z.infer<typeof PriceCreateSchema>

export const ProductCreateSchema = z
  .strictObject({
    id: ProductIdSchema.exactOptional(),
    name: z
      .string()
      .regex(/.*\S.*/)
      .min(1)
      .max(200)
      .meta({ description: 'Name of this product.' }),
    description: z
      .union([z.string(), z.null()])
      .meta({ description: 'Short description for this product.' })
      .exactOptional(),
    type: CatalogTypeSchema.default('standard')
      .meta({
        description:
          'Type of item. Standard items are considered part of your catalog and are shown in the Paddle dashboard. If omitted, defaults to `standard`.',
      })
      .exactOptional(),
    tax_category: TaxCategorySchema,
    image_url: z
      .union([ImageUrlSchema, z.null(), EmptyStringSchema])
      .meta({
        description:
          'Image for this product. Included in the checkout and on some customer documents.',
      })
      .exactOptional(),
    custom_data: z
      .union([CustomDataSchema, z.null()])
      .meta({ description: 'Your own structured key-value data.' })
      .exactOptional(),
    import_meta: z
      .union([ImportMetaSchema, z.null()])
      .meta({
        description: 'Import information for this entity. `null` if this entity is not imported.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents a product entity when creating products.' })
  .meta({ ref: 'ProductCreate' })

export type ProductCreate = z.infer<typeof ProductCreateSchema>

export const PriceListIncludeEnumSchema = z.literal('product').meta({ ref: 'PriceListIncludeEnum' })

export type PriceListIncludeEnum = z.infer<typeof PriceListIncludeEnumSchema>

export const CatalogTypeQueryEnumSchema = z
  .enum(['custom', 'standard'])
  .meta({
    description:
      'Type of item. Standard items are considered part of your catalog and are shown in the Paddle dashboard.',
  })
  .meta({ ref: 'CatalogTypeQueryEnum' })

export type CatalogTypeQueryEnum = z.infer<typeof CatalogTypeQueryEnumSchema>

export const PriceIncludesSchema = z
  .object({
    id: PriceIdSchema.meta({ readOnly: true }),
    product_id: ProductIdSchema.meta({
      description: 'Paddle ID for the product that this price is for, prefixed with `pro_`.',
    }),
    description: z
      .string()
      .min(2)
      .max(500)
      .meta({
        description:
          'Internal description for this price, not shown to customers. Typically notes for your team.',
      }),
    type: CatalogTypeSchema.default('standard'),
    name: z.union([PriceNameSchema, z.null()]),
    billing_cycle: z
      .union([DurationSchema, z.null()])
      .meta({
        description:
          'How often this price should be charged. `null` if price is non-recurring (one-time).',
      }),
    trial_period: z
      .union([PriceTrialDurationSchema, z.null()])
      .meta({
        description:
          'Trial period for the product related to this price. The billing cycle begins once the trial period is over. `null` for no trial period. Requires `billing_cycle`.',
      }),
    tax_mode: TaxModeSchema.default('account_setting'),
    unit_price: MoneySchema.meta({
      description:
        'Base price. This price applies to all customers, except for customers located in countries where you have `unit_price_overrides`.',
    }),
    unit_price_overrides: z
      .array(UnitPriceOverrideSchema)
      .max(250)
      .meta({
        description:
          'List of unit price overrides. Use to override the base price with a custom price and currency for a country or group of countries.',
      }),
    quantity: PriceQuantitySchema.meta({
      description:
        'Limits on how many times the related product can be purchased at this price. Useful for discount campaigns.',
    }),
    status: StatusSchema.default('active'),
    custom_data: z
      .union([CustomDataSchema, z.null()])
      .meta({ description: 'Your own structured key-value data.' }),
    import_meta: z
      .union([ImportMetaSchema, z.null()])
      .meta({
        description: 'Import information for this entity. `null` if this entity is not imported.',
      }),
    created_at: CreatedAtSchema.meta({ readOnly: true }),
    updated_at: UpdatedAtSchema.meta({ readOnly: true }),
    product: ProductSchema.meta({
      description:
        'Related product for this price. Returned when the `include` parameter is used with the `product` value.',
    }).exactOptional(),
  })
  .meta({ description: 'Represents a price entity with included entities.' })
  .meta({ ref: 'PriceIncludes' })

export type PriceIncludes = z.infer<typeof PriceIncludesSchema>

export const PriceIncludeEnumSchema = z.literal('product').meta({ ref: 'PriceIncludeEnum' })

export type PriceIncludeEnum = z.infer<typeof PriceIncludeEnumSchema>

export const PriceWithProductCollectionIncludesSchema = z
  .object({
    id: PriceIdSchema.meta({ readOnly: true }),
    product_id: ProductIdSchema.meta({
      description: 'Paddle ID for the product that this price is for, prefixed with `pro_`.',
    }),
    description: z
      .string()
      .min(2)
      .max(500)
      .meta({
        description:
          'Internal description for this price, not shown to customers. Typically notes for your team.',
      }),
    type: CatalogTypeSchema.default('standard'),
    name: z.union([PriceNameSchema, z.null()]),
    billing_cycle: z
      .union([DurationSchema, z.null()])
      .meta({
        description:
          'How often this price should be charged. `null` if price is non-recurring (one-time).',
      }),
    trial_period: z
      .union([PriceTrialDurationSchema, z.null()])
      .meta({
        description:
          'Trial period for the product related to this price. The billing cycle begins once the trial period is over. `null` for no trial period. Requires `billing_cycle`.',
      }),
    tax_mode: TaxModeSchema.default('account_setting'),
    unit_price: MoneySchema.meta({
      description:
        'Base price. This price applies to all customers, except for customers located in countries where you have `unit_price_overrides`.',
    }),
    unit_price_overrides: z
      .array(UnitPriceOverrideSchema)
      .max(250)
      .meta({
        description:
          'List of unit price overrides. Use to override the base price with a custom price and currency for a country or group of countries.',
      }),
    quantity: PriceQuantitySchema.meta({
      description:
        'Limits on how many times the related product can be purchased at this price. Useful for discount campaigns.',
    }),
    status: StatusSchema.default('active'),
    custom_data: z
      .union([CustomDataSchema, z.null()])
      .meta({ description: 'Your own structured key-value data.' }),
    import_meta: z
      .union([ImportMetaSchema, z.null()])
      .meta({
        description: 'Import information for this entity. `null` if this entity is not imported.',
      }),
    created_at: CreatedAtSchema.meta({ readOnly: true }),
    updated_at: UpdatedAtSchema.meta({ readOnly: true }),
    product: ProductSchema.meta({
      description:
        'Related product for this price. Returned when the `include` parameter is used with the `product` value.',
    }).exactOptional(),
  })
  .meta({
    description: 'Represents a price entity with included entities, including product collections.',
  })
  .meta({ ref: 'PriceWithProductCollectionIncludes' })

export type PriceWithProductCollectionIncludes = z.infer<
  typeof PriceWithProductCollectionIncludesSchema
>

export const PriceTrialDurationUpdateSchema = z
  .object({
    interval: DurationIntervalSchema.meta({ description: 'Unit of time.' }).exactOptional(),
    frequency: z.int().min(1).meta({ description: 'Amount of time.' }).exactOptional(),
    requires_payment_method: PriceRequiresPaymentMethodSchema.default(true).exactOptional(),
    unit_price: z
      .union([MoneyOptionalCurrencySchema, z.null()])
      .meta({
        description:
          'Trial price. Customers are billed this amount for the duration of the trial period. Applies to all customers except those in countries with `unit_price_overrides`. If `null`, customers are not charged during the trial.',
      })
      .exactOptional(),
    unit_price_overrides: z
      .array(PriceTrialUnitPriceOverrideSchema)
      .max(250)
      .meta({
        description:
          'List of unit price overrides for trial pricing. Use to override base trial price with a custom trial price and currency for a country or group of countries.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'PriceTrialDurationUpdate' })

export type PriceTrialDurationUpdate = z.infer<typeof PriceTrialDurationUpdateSchema>

export const PriceUpdateSchema = z
  .strictObject({
    description: z
      .string()
      .regex(/.*\S.*/)
      .min(2)
      .max(500)
      .meta({
        description:
          'Internal description for this price, not shown to customers. Typically notes for your team.',
      })
      .exactOptional(),
    type: CatalogTypeSchema.default('standard').exactOptional(),
    name: z.union([PriceNameSchema, z.null()]).exactOptional(),
    billing_cycle: z
      .union([DurationSchema, z.null()])
      .meta({
        description:
          'How often this price should be charged. `null` if price is non-recurring (one-time).',
      })
      .exactOptional(),
    trial_period: z
      .union([PriceTrialDurationUpdateSchema, z.null()])
      .meta({
        description:
          'Trial period for the product related to this price. The billing cycle begins once the trial period is over. `null` for no trial period. Requires `billing_cycle`.',
      })
      .exactOptional(),
    tax_mode: TaxModeSchema.default('account_setting').exactOptional(),
    unit_price: MoneySchema.meta({
      description:
        'Base price. This price applies to all customers, except for customers located in countries where you have `unit_price_overrides`.',
    }).exactOptional(),
    unit_price_overrides: z
      .array(UnitPriceOverrideSchema)
      .max(250)
      .meta({
        description:
          'List of unit price overrides. Use to override the base price with a custom price and currency for a country or group of countries.',
      })
      .exactOptional(),
    quantity: PriceQuantitySchema.meta({
      description:
        'Limits on how many times the related product can be purchased at this price. Useful for discount campaigns.',
    }).exactOptional(),
    status: StatusSchema.exactOptional(),
    custom_data: z
      .union([CustomDataSchema, z.null()])
      .meta({ description: 'Your own structured key-value data.' })
      .exactOptional(),
  })
  .meta({ description: 'Represents a price entity when updating prices.' })
  .meta({ ref: 'PriceUpdate' })

export type PriceUpdate = z.infer<typeof PriceUpdateSchema>

export const TransactionPricingPreviewLineItemDiscountSchema = z
  .object({
    discount: DiscountSchema.meta({
      description: 'Related discount entity for this preview line item.',
    }),
    total: z
      .string()
      .meta({
        description: 'Total amount discounted as a result of this discount.',
        examples: ['0'],
      }),
    formatted_total: z
      .string()
      .meta({
        description:
          "Total amount discounted as a result of this discount in the format of a given currency. '",
        examples: ['$0'],
      }),
  })
  .meta({
    description:
      'Array of discounts applied to this preview line item. Empty if no discounts applied.',
  })
  .meta({ ref: 'TransactionPricingPreviewLineItemDiscount' })

export type TransactionPricingPreviewLineItemDiscount = z.infer<
  typeof TransactionPricingPreviewLineItemDiscountSchema
>

export const TransactionPricingPreviewLineItemSchema = z
  .object({
    price: PriceSchema.meta({ description: 'Related price entity for this preview line item.' }),
    quantity: z.int().meta({ description: 'Quantity of this preview line item.' }),
    tax_rate: z
      .string()
      .meta({
        description: 'Rate used to calculate tax for this preview line item.',
        examples: ['0.2'],
      }),
    unit_totals: TotalsSchema.meta({
      description:
        'Breakdown of the charge for one unit in the lowest denomination of a currency (e.g. cents for USD).',
    }),
    formatted_unit_totals: TotalsSchema.meta({
      description: 'Breakdown of the charge for one unit in the format of a given currency.',
    }),
    totals: TotalsSchema,
    formatted_totals: TotalsSchema.meta({
      description: 'The financial breakdown of a charge in the format of a given currency.',
    }),
    product: ProductSchema.meta({
      description: 'Related product entity for this preview line item price.',
    }),
    discounts: z.array(TransactionPricingPreviewLineItemDiscountSchema),
  })
  .meta({
    description:
      'Information about line items for this preview. Includes totals calculated by Paddle. Considered the source of truth for line item totals.',
  })
  .meta({ ref: 'TransactionPricingPreviewLineItem' })

export type TransactionPricingPreviewLineItem = z.infer<
  typeof TransactionPricingPreviewLineItemSchema
>

export const TransactionPricingPreviewDetailsSchema = z
  .object({ line_items: z.array(TransactionPricingPreviewLineItemSchema) })
  .meta({
    description:
      'Calculated totals for a price preview, including discounts, tax, and currency conversion.',
    readOnly: true,
  })
  .meta({ ref: 'TransactionPricingPreviewDetails' })

export type TransactionPricingPreviewDetails = z.infer<
  typeof TransactionPricingPreviewDetailsSchema
>

export const PaymentMethodTypeSchema = z
  .enum([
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
  ])
  .meta({ description: 'Type of payment method available for use in the checkout.' })
  .meta({ ref: 'PaymentMethodType' })

export type PaymentMethodType = z.infer<typeof PaymentMethodTypeSchema>

export const TransactionPricingPreviewResponseSchema = z
  .object({
    customer_id: z
      .union([CustomerIdSchema, z.null()])
      .meta({
        description: 'Paddle ID of the customer that this preview is for, prefixed with `ctm_`.',
      }),
    address_id: z
      .union([AddressIdSchema, z.null()])
      .meta({
        description:
          'Paddle ID of the address that this preview is for, prefixed with `add_`. Send one of `address_id`, `customer_ip_address`, or the `address` object when previewing.',
      }),
    business_id: z
      .union([BusinessIdSchema, z.null()])
      .meta({
        description: 'Paddle ID of the business that this preview is for, prefixed with `biz_`.',
      }),
    currency_code: z
      .union([CurrencyCodeSchema, z.null()])
      .meta({ description: 'Supported three-letter ISO 4217 currency code.' }),
    discount_id: z
      .union([DiscountIdSchema, z.null()])
      .meta({
        description: 'Paddle ID of the discount applied to this preview, prefixed with `dsc_`.',
      }),
    address: z
      .union([AddressPreviewSchema, z.null()])
      .meta({
        description:
          'Address for this preview. Send one of `address_id`, `customer_ip_address`, or the `address` object when previewing.',
      }),
    customer_ip_address: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'IP address for this transaction preview. Send one of `address_id`, `customer_ip_address`, or the `address` object when previewing.',
      }),
    details: TransactionPricingPreviewDetailsSchema.meta({ readOnly: true }),
    available_payment_methods: z.array(PaymentMethodTypeSchema).meta({ readOnly: true }),
  })
  .meta({ ref: 'TransactionPricingPreviewResponse' })

export type TransactionPricingPreviewResponse = z.infer<
  typeof TransactionPricingPreviewResponseSchema
>

export const AddressPreviewCreateSchema = z
  .object({
    postal_code: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'ZIP or postal code of this address. Include for more accurate tax calculations.',
        examples: ['11105-1803'],
      })
      .exactOptional(),
    country_code: CountryCodeSchema.meta({
      description: 'Supported two-letter ISO 3166-1 alpha-2 country code for this address.',
    }),
  })
  .meta({ description: 'Represents an address entity when previewing addresses.' })
  .meta({ ref: 'AddressPreviewCreate' })

export type AddressPreviewCreate = z.infer<typeof AddressPreviewCreateSchema>

export const TransactionPricingPreviewItemSchema = z
  .object({
    price_id: PriceIdSchema.meta({
      description: 'Paddle ID for the price to add to this transaction, prefixed with `pri_`.',
    }).exactOptional(),
    quantity: z.int().min(1).meta({ description: 'Quantity of the item to preview.' }),
  })
  .meta({ writeOnly: true })
  .meta({ ref: 'TransactionPricingPreviewItem' })

export type TransactionPricingPreviewItem = z.infer<typeof TransactionPricingPreviewItemSchema>

export const TransactionPricingPreviewRequestSchema = z
  .object({
    customer_id: z
      .union([CustomerIdSchema, z.null()])
      .meta({
        description: 'Paddle ID of the customer that this preview is for, prefixed with `ctm_`.',
      })
      .exactOptional(),
    address_id: z
      .union([AddressIdSchema, z.null()])
      .meta({
        description:
          'Paddle ID of the address that this preview is for, prefixed with `add_`. Send one of `address_id`, `customer_ip_address`, or the `address` object when previewing.',
      })
      .exactOptional(),
    business_id: z
      .union([BusinessIdSchema, z.null()])
      .meta({
        description: 'Paddle ID of the business that this preview is for, prefixed with `biz_`.',
      })
      .exactOptional(),
    currency_code: z
      .union([CurrencyCodeSchema, z.null()])
      .meta({ description: 'Supported three-letter ISO 4217 currency code.' })
      .exactOptional(),
    discount_id: z
      .union([DiscountIdSchema, z.null()])
      .meta({
        description: 'Paddle ID of the discount applied to this preview, prefixed with `dsc_`.',
      })
      .exactOptional(),
    address: z
      .union([AddressPreviewCreateSchema, z.null()])
      .meta({
        description:
          'Address for this preview. Send one of `address_id`, `customer_ip_address`, or the `address` object when previewing.',
      })
      .exactOptional(),
    customer_ip_address: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'IP address for this transaction preview. Send one of `address_id`, `customer_ip_address`, or the `address` object when previewing.',
      })
      .exactOptional(),
    items: z
      .array(TransactionPricingPreviewItemSchema)
      .min(1)
      .max(100)
      .meta({ description: 'List of items to preview price calculations for.', writeOnly: true }),
  })
  .meta({ ref: 'TransactionPricingPreviewRequest' })

export type TransactionPricingPreviewRequest = z.infer<
  typeof TransactionPricingPreviewRequestSchema
>

export const ProductIncludeEnumSchema = z.literal('prices').meta({ ref: 'ProductIncludeEnum' })

export type ProductIncludeEnum = z.infer<typeof ProductIncludeEnumSchema>

export const TaxCategoryQueryEnumSchema = z
  .enum([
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
  .meta({ ref: 'TaxCategoryQueryEnum' })

export type TaxCategoryQueryEnum = z.infer<typeof TaxCategoryQueryEnumSchema>

export const ProductIncludesSchema = z
  .object({
    id: ProductIdSchema.meta({ readOnly: true }),
    name: ProductNameSchema,
    description: z
      .union([z.string(), z.null()])
      .meta({ description: 'Short description for this product.' }),
    type: CatalogTypeSchema.default('standard'),
    tax_category: TaxCategorySchema,
    image_url: z
      .union([ImageUrlSchema, z.null(), EmptyStringSchema])
      .meta({
        description:
          'Image for this product. Included in the checkout and on some customer documents.',
      }),
    custom_data: z
      .union([CustomDataSchema, z.null()])
      .meta({ description: 'Your own structured key-value data.' }),
    status: StatusSchema.default('active'),
    import_meta: z
      .union([ImportMetaSchema, z.null()])
      .meta({
        description: 'Import information for this entity. `null` if this entity is not imported.',
      }),
    created_at: CreatedAtSchema.meta({ readOnly: true }),
    updated_at: UpdatedAtSchema.meta({ readOnly: true }),
    prices: z
      .array(PriceSchema)
      .meta({
        description:
          'Prices for this product. Returned when the `include` parameter is used with the `prices` value.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents a product entity with included entities.' })
  .meta({ ref: 'ProductIncludes' })

export type ProductIncludes = z.infer<typeof ProductIncludesSchema>

export const ProductUpdateSchema = z
  .strictObject({
    name: z
      .string()
      .regex(/.*\S.*/)
      .min(1)
      .max(200)
      .meta({ description: 'Name of this product.' })
      .exactOptional(),
    description: z
      .union([z.string(), z.null()])
      .meta({ description: 'Short description for this product.' })
      .exactOptional(),
    type: CatalogTypeSchema.default('standard').exactOptional(),
    tax_category: TaxCategorySchema.exactOptional(),
    image_url: z
      .union([ImageUrlSchema, z.null(), EmptyStringSchema])
      .meta({
        description:
          'Image for this product. Included in the checkout and on some customer documents.',
      })
      .exactOptional(),
    custom_data: z
      .union([CustomDataSchema, z.null()])
      .meta({ description: 'Your own structured key-value data.' })
      .exactOptional(),
    status: StatusSchema.exactOptional(),
  })
  .meta({ description: 'Represents a product entity when updating products.' })
  .meta({ ref: 'ProductUpdate' })

export type ProductUpdate = z.infer<typeof ProductUpdateSchema>

export const ReportStatusQueryEnumSchema = z
  .enum(['pending', 'ready', 'failed', 'expired'])
  .meta({ ref: 'ReportStatusQueryEnum' })

export type ReportStatusQueryEnum = z.infer<typeof ReportStatusQueryEnumSchema>

export const ReportTypeAdjustmentsSchema = z
  .enum(['adjustments', 'adjustment_line_items'])
  .meta({ description: 'Type of report.', examples: ['adjustments'] })
  .meta({ ref: 'ReportTypeAdjustments' })

export type ReportTypeAdjustments = z.infer<typeof ReportTypeAdjustmentsSchema>

export const ReportFilterAdjustmentsNameSchema = z
  .enum(['action', 'currency_code', 'status', 'updated_at'])
  .meta({ ref: 'ReportFilterAdjustmentsName' })

export type ReportFilterAdjustmentsName = z.infer<typeof ReportFilterAdjustmentsNameSchema>

export const OperatorSchema = z
  .enum(['lt', 'gte'])
  .meta({ description: 'Operator to use when filtering.', examples: ['lt'] })
  .meta({ ref: 'Operator' })

export type Operator = z.infer<typeof OperatorSchema>

export const ReportFilterAdjustmentsSchema = z
  .object({
    name: ReportFilterAdjustmentsNameSchema.meta({ description: 'Field name to filter by.' }),
    operator: z
      .union([OperatorSchema, z.null()])
      .meta({
        description:
          'Operator to use when filtering. Valid when filtering by `updated_at`, `null` otherwise.',
      }),
    value: z
      .union([
        z.array(AdjustmentStatusSchema),
        z.array(AdjustmentActionSchema),
        TimestampSchema,
        z.iso.date(),
        z.array(z.string()),
        z.string(),
      ])
      .meta({
        description:
          'Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.',
      }),
  })
  .meta({
    description:
      'Filter criteria for this report. If no `gte` filter for `updated_at` is passed when creating, reports are filtered to include data updated in the last month. This means `updated_at` is greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month.',
  })
  .meta({ ref: 'ReportFilterAdjustments' })

export type ReportFilterAdjustments = z.infer<typeof ReportFilterAdjustmentsSchema>

export const ReportAdjustmentsModelSchema = z
  .object({
    id: PaddleIdSchema.meta({
      description: 'Unique Paddle ID for this report, prefixed with `rep_`',
      readOnly: true,
    }),
    status: ReportStatusSchema.default('pending').meta({ readOnly: true }),
    rows: z
      .union([z.int(), z.null()])
      .meta({
        description: 'Number of records in this report. `null` if the report is `pending`.',
        readOnly: true,
      }),
    expires_at: z
      .union([TimestampSchema, z.null()])
      .meta({
        description:
          'RFC 3339 datetime string of when this report expires. The report is no longer available to download after this date.',
        readOnly: true,
      }),
    updated_at: UpdatedAtSchema.meta({
      description: 'RFC 3339 datetime string of when this report was last updated.',
      readOnly: true,
    }),
    created_at: CreatedAtSchema.meta({
      description: 'RFC 3339 datetime string of when this report was created.',
      readOnly: true,
    }),
    type: ReportTypeAdjustmentsSchema.meta({ description: 'Type of report to create.' }),
    filters: z
      .array(ReportFilterAdjustmentsSchema)
      .max(10)
      .meta({
        description:
          'Filter criteria for this report. If no `gte` filter for `updated_at` is passed, reports are filtered to include data updated in the last month. This means `updated_at` is greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month.',
      }),
  })
  .meta({
    description: 'Entity when working with reports for adjustments or adjustment line items.',
  })
  .meta({ ref: 'ReportAdjustmentsModel' })

export type ReportAdjustmentsModel = z.infer<typeof ReportAdjustmentsModelSchema>

export const ReportTypeTransactionsSchema = z
  .enum(['transactions', 'transaction_line_items'])
  .meta({ description: 'Type of report.', examples: ['transactions'] })
  .meta({ ref: 'ReportTypeTransactions' })

export type ReportTypeTransactions = z.infer<typeof ReportTypeTransactionsSchema>

export const ReportFilterTransactionsItemNameSchema = z
  .enum(['collection_mode', 'currency_code', 'origin', 'status', 'updated_at'])
  .meta({ description: 'Field name to filter by.' })
  .meta({ ref: 'ReportFilterTransactionsItemName' })

export type ReportFilterTransactionsItemName = z.infer<
  typeof ReportFilterTransactionsItemNameSchema
>

export const ReportFilterTransactionsSchema = z
  .object({
    name: ReportFilterTransactionsItemNameSchema.meta({ description: 'Field name to filter by.' }),
    operator: z
      .union([OperatorSchema, z.null()])
      .meta({
        description:
          'Operator to use when filtering. Valid when filtering by `updated_at`, `null` otherwise.',
      }),
    value: z
      .union([z.array(z.string()), z.string()])
      .meta({
        description:
          'Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.',
      }),
  })
  .meta({ ref: 'ReportFilterTransactions' })

export type ReportFilterTransactions = z.infer<typeof ReportFilterTransactionsSchema>

export const ReportTransactionsModelSchema = z
  .object({
    id: PaddleIdSchema.meta({
      description: 'Unique Paddle ID for this report, prefixed with `rep_`',
      readOnly: true,
    }),
    status: ReportStatusSchema.default('pending').meta({ readOnly: true }),
    rows: z
      .union([z.int(), z.null()])
      .meta({
        description: 'Number of records in this report. `null` if the report is `pending`.',
        readOnly: true,
      }),
    expires_at: z
      .union([TimestampSchema, z.null()])
      .meta({
        description:
          'RFC 3339 datetime string of when this report expires. The report is no longer available to download after this date.',
        readOnly: true,
      }),
    updated_at: UpdatedAtSchema.meta({
      description: 'RFC 3339 datetime string of when this report was last updated.',
      readOnly: true,
    }),
    created_at: CreatedAtSchema.meta({
      description: 'RFC 3339 datetime string of when this report was created.',
      readOnly: true,
    }),
    type: ReportTypeTransactionsSchema.meta({ description: 'Type of report to create.' }),
    filters: z
      .array(ReportFilterTransactionsSchema)
      .max(10)
      .meta({
        description:
          'Filter criteria for this report. If no `gte` filter for `updated_at` is passed, reports are filtered to include data updated in the last month. This means `updated_at` is greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month.',
      }),
  })
  .meta({
    description: 'Entity when working with reports for transaction or transaction line items.',
  })
  .meta({ ref: 'ReportTransactionsModel' })

export type ReportTransactionsModel = z.infer<typeof ReportTransactionsModelSchema>

export const ReportTypeProductsPricesSchema = z
  .literal('products_prices')
  .meta({ description: 'Type of report.', examples: ['products_prices'] })
  .meta({ ref: 'ReportTypeProductsPrices' })

export type ReportTypeProductsPrices = z.infer<typeof ReportTypeProductsPricesSchema>

export const ReportFilterProductsPricesNameSchema = z
  .enum([
    'product_status',
    'price_status',
    'product_type',
    'price_type',
    'product_updated_at',
    'price_updated_at',
  ])
  .meta({ description: 'Field name to filter by.' })
  .meta({ ref: 'ReportFilterProductsPricesName' })

export type ReportFilterProductsPricesName = z.infer<typeof ReportFilterProductsPricesNameSchema>

export const ReportFilterProductsPricesSchema = z
  .object({
    name: ReportFilterProductsPricesNameSchema.meta({ description: 'Field name to filter by.' }),
    operator: z
      .union([OperatorSchema, z.null()])
      .meta({
        description:
          'Operator to use when filtering. Valid when filtering by `updated_at`, `null` otherwise.',
      }),
    value: z.union([z.array(z.string()), z.string()]).meta({ description: 'Value to filter by.' }),
  })
  .meta({ description: 'List of filters applied to this report.' })
  .meta({ ref: 'ReportFilterProductsPrices' })

export type ReportFilterProductsPrices = z.infer<typeof ReportFilterProductsPricesSchema>

export const ReportProductsPricesModelSchema = z
  .object({
    id: PaddleIdSchema.meta({
      description: 'Unique Paddle ID for this report, prefixed with `rep_`',
      readOnly: true,
    }),
    status: ReportStatusSchema.default('pending').meta({ readOnly: true }),
    rows: z
      .union([z.int(), z.null()])
      .meta({
        description: 'Number of records in this report. `null` if the report is `pending`.',
        readOnly: true,
      }),
    expires_at: z
      .union([TimestampSchema, z.null()])
      .meta({
        description:
          'RFC 3339 datetime string of when this report expires. The report is no longer available to download after this date.',
        readOnly: true,
      }),
    updated_at: UpdatedAtSchema.meta({
      description: 'RFC 3339 datetime string of when this report was last updated.',
      readOnly: true,
    }),
    created_at: CreatedAtSchema.meta({
      description: 'RFC 3339 datetime string of when this report was created.',
      readOnly: true,
    }),
    type: ReportTypeProductsPricesSchema.meta({
      description: 'Type of report to create.',
      examples: ['products_prices'],
    }),
    filters: z
      .array(ReportFilterProductsPricesSchema)
      .max(10)
      .meta({
        description:
          'Filter criteria for this report. `product_updated_at` and `price_updated_at` are defaulted independently: a field with no `gte` filter is filtered to include data updated in the last month, even when the other field has one. This means the field is set to greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month.',
      }),
  })
  .meta({ description: 'Entity when working with a products and prices report.' })
  .meta({ ref: 'ReportProductsPricesModel' })

export type ReportProductsPricesModel = z.infer<typeof ReportProductsPricesModelSchema>

export const ReportTypeDiscountsSchema = z
  .literal('discounts')
  .meta({ description: 'Type of report.', examples: ['discounts'] })
  .meta({ ref: 'ReportTypeDiscounts' })

export type ReportTypeDiscounts = z.infer<typeof ReportTypeDiscountsSchema>

export const ReportFilterDiscountsItemNameSchema = z
  .enum(['type', 'status', 'updated_at'])
  .meta({ description: 'Field name to filter by.' })
  .meta({ ref: 'ReportFilterDiscountsItemName' })

export type ReportFilterDiscountsItemName = z.infer<typeof ReportFilterDiscountsItemNameSchema>

export const ReportFilterDiscountsSchema = z
  .object({
    name: ReportFilterDiscountsItemNameSchema.meta({ description: 'Field name to filter by.' }),
    operator: z
      .union([OperatorSchema, z.null()])
      .meta({
        description:
          'Operator to use when filtering. Valid when filtering by `updated_at`, `null` otherwise.',
      }),
    value: z
      .union([z.array(z.string()), z.string()])
      .meta({
        description:
          'Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.',
      }),
  })
  .meta({ description: 'List of filters applied to this report.' })
  .meta({ ref: 'ReportFilterDiscounts' })

export type ReportFilterDiscounts = z.infer<typeof ReportFilterDiscountsSchema>

export const ReportDiscountsModelSchema = z
  .object({
    id: PaddleIdSchema.meta({
      description: 'Unique Paddle ID for this report, prefixed with `rep_`',
      readOnly: true,
    }),
    status: ReportStatusSchema.default('pending').meta({ readOnly: true }),
    rows: z
      .union([z.int(), z.null()])
      .meta({
        description: 'Number of records in this report. `null` if the report is `pending`.',
        readOnly: true,
      }),
    expires_at: z
      .union([TimestampSchema, z.null()])
      .meta({
        description:
          'RFC 3339 datetime string of when this report expires. The report is no longer available to download after this date.',
        readOnly: true,
      }),
    updated_at: UpdatedAtSchema.meta({
      description: 'RFC 3339 datetime string of when this report was last updated.',
      readOnly: true,
    }),
    created_at: CreatedAtSchema.meta({
      description: 'RFC 3339 datetime string of when this report was created.',
      readOnly: true,
    }),
    type: ReportTypeDiscountsSchema.meta({
      description: 'Type of report to create.',
      examples: ['discounts'],
    }),
    filters: z
      .array(ReportFilterDiscountsSchema)
      .max(10)
      .meta({
        description:
          'Filter criteria for this report. If no `gte` filter for `updated_at` is passed, reports are filtered to include data updated in the last month. This means `updated_at` is greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month.',
      }),
  })
  .meta({ description: 'Entity when working with a discounts report.' })
  .meta({ ref: 'ReportDiscountsModel' })

export type ReportDiscountsModel = z.infer<typeof ReportDiscountsModelSchema>

export const ReportTypeBalanceSchema = z
  .literal('balance')
  .meta({ description: 'Type of report.', examples: ['balance'], deprecated: true })
  .meta({ ref: 'ReportTypeBalance' })

export type ReportTypeBalance = z.infer<typeof ReportTypeBalanceSchema>

export const ReportFilterBalanceNameSchema = z
  .literal('updated_at')
  .meta({ description: 'Field name to filter by.' })
  .meta({ ref: 'ReportFilterBalanceName' })

export type ReportFilterBalanceName = z.infer<typeof ReportFilterBalanceNameSchema>

export const ReportFilterBalanceSchema = z
  .object({
    name: ReportFilterBalanceNameSchema.meta({ description: 'Field name to filter by.' }),
    operator: z
      .union([OperatorSchema, z.null()])
      .meta({
        description:
          'Operator to use when filtering. Valid when filtering by `updated_at`, `null` otherwise.',
      }),
    value: z
      .union([z.array(z.string()), z.string()])
      .meta({
        description:
          'Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.',
      }),
  })
  .meta({ description: 'List of filters applied to this report.' })
  .meta({ ref: 'ReportFilterBalance' })

export type ReportFilterBalance = z.infer<typeof ReportFilterBalanceSchema>

export const ReportBalanceModelSchema = z
  .object({
    id: PaddleIdSchema.meta({
      description: 'Unique Paddle ID for this report, prefixed with `rep_`',
      readOnly: true,
    }),
    status: ReportStatusSchema.default('pending').meta({ readOnly: true }),
    rows: z
      .union([z.int(), z.null()])
      .meta({
        description: 'Number of records in this report. `null` if the report is `pending`.',
        readOnly: true,
      }),
    expires_at: z
      .union([TimestampSchema, z.null()])
      .meta({
        description:
          'RFC 3339 datetime string of when this report expires. The report is no longer available to download after this date.',
        readOnly: true,
      }),
    updated_at: UpdatedAtSchema.meta({
      description: 'RFC 3339 datetime string of when this report was last updated.',
      readOnly: true,
    }),
    created_at: CreatedAtSchema.meta({
      description: 'RFC 3339 datetime string of when this report was created.',
      readOnly: true,
    }),
    type: ReportTypeBalanceSchema.meta({
      description: 'Type of report to create.',
      examples: ['balance'],
    }),
    filters: z
      .array(ReportFilterBalanceSchema)
      .max(10)
      .meta({
        description:
          'Filter criteria for this report. If no `gte` filter for `updated_at` is passed, reports are filtered to include data updated in the last month. This means `updated_at` is greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month.',
      }),
  })
  .meta({ description: 'Entity when working with a balance report. Deprecated.', deprecated: true })
  .meta({ ref: 'ReportBalanceModel' })

export type ReportBalanceModel = z.infer<typeof ReportBalanceModelSchema>

export const ReportTypePayoutReconciliationSchema = z
  .literal('payout_reconciliation')
  .meta({ description: 'Type of report.', examples: ['payout_reconciliation'] })
  .meta({ ref: 'ReportTypePayoutReconciliation' })

export type ReportTypePayoutReconciliation = z.infer<typeof ReportTypePayoutReconciliationSchema>

export const ReportFilterReconciliationNameSchema = z
  .enum([
    'remittance_reference',
    'transaction_updated_at',
    'balance_movement_date',
    'balance_movement_type',
  ])
  .meta({ description: 'Field name to filter by.' })
  .meta({ ref: 'ReportFilterReconciliationName' })

export type ReportFilterReconciliationName = z.infer<typeof ReportFilterReconciliationNameSchema>

export const BalanceMovementTypeSchema = z
  .enum([
    'rebate',
    'swift_fee',
    'sale',
    'refund',
    'chargeback_warning',
    'chargeback_warning_reverse',
    'chargeback',
    'chargeback_reverse',
    'credit',
  ])
  .meta({ description: 'Type of balance movement to filter by.' })
  .meta({ ref: 'BalanceMovementType' })

export type BalanceMovementType = z.infer<typeof BalanceMovementTypeSchema>

export const ReportFilterReconciliationSchema = z
  .object({
    name: ReportFilterReconciliationNameSchema.meta({ description: 'Field name to filter by.' }),
    operator: z
      .union([OperatorSchema, z.null()])
      .meta({
        description:
          'Operator to use when filtering. Valid when filtering by `transaction_updated_at` or `balance_movement_date`, must be `null` otherwise.',
      }),
    value: z
      .union([z.array(z.string()), z.string(), z.array(BalanceMovementTypeSchema)])
      .meta({
        description:
          'Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.',
      }),
  })
  .meta({ description: 'List of filters applied to this report.' })
  .meta({ ref: 'ReportFilterReconciliation' })

export type ReportFilterReconciliation = z.infer<typeof ReportFilterReconciliationSchema>

export const ReportPayoutReconciliationModelSchema = z
  .object({
    id: PaddleIdSchema.meta({
      description: 'Unique Paddle ID for this report, prefixed with `rep_`',
      readOnly: true,
    }),
    status: ReportStatusSchema.default('pending').meta({ readOnly: true }),
    rows: z
      .union([z.int(), z.null()])
      .meta({
        description: 'Number of records in this report. `null` if the report is `pending`.',
        readOnly: true,
      }),
    expires_at: z
      .union([TimestampSchema, z.null()])
      .meta({
        description:
          'RFC 3339 datetime string of when this report expires. The report is no longer available to download after this date.',
        readOnly: true,
      }),
    updated_at: UpdatedAtSchema.meta({
      description: 'RFC 3339 datetime string of when this report was last updated.',
      readOnly: true,
    }),
    created_at: CreatedAtSchema.meta({
      description: 'RFC 3339 datetime string of when this report was created.',
      readOnly: true,
    }),
    type: ReportTypePayoutReconciliationSchema.meta({
      description: 'Type of report to create.',
      examples: ['payout_reconciliation'],
    }),
    filters: z
      .array(ReportFilterReconciliationSchema)
      .max(10)
      .meta({
        description:
          'Filter criteria for this report. If none of a `gte` filter for `transaction_updated_at`, a `remittance_reference` filter, or a `balance_movement_date` filter is passed, reports are filtered to include data updated in the last month. This means `transaction_updated_at` is greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month.',
      }),
  })
  .meta({ description: 'Entity when working with a reconciliation report.' })
  .meta({ ref: 'ReportPayoutReconciliationModel' })

export type ReportPayoutReconciliationModel = z.infer<typeof ReportPayoutReconciliationModelSchema>

export const ReportTypeCheckoutsSchema = z
  .literal('checkouts')
  .meta({ description: 'Type of report.', examples: ['checkouts'] })
  .meta({ ref: 'ReportTypeCheckouts' })

export type ReportTypeCheckouts = z.infer<typeof ReportTypeCheckoutsSchema>

export const ReportFilterCheckoutsNameSchema = z
  .enum(['checkout_created_at', 'customer_country_code'])
  .meta({ description: 'Field name to filter by.' })
  .meta({ ref: 'ReportFilterCheckoutsName' })

export type ReportFilterCheckoutsName = z.infer<typeof ReportFilterCheckoutsNameSchema>

export const ReportFilterCheckoutsSchema = z
  .object({
    name: ReportFilterCheckoutsNameSchema.meta({ description: 'Field name to filter by.' }),
    operator: z
      .union([OperatorSchema, z.null()])
      .meta({
        description:
          'Operator to use when filtering. Valid when filtering by `checkout_created_at` (must be `gte` or `lt`), `null` otherwise.',
      }),
    value: z
      .union([z.array(z.string()), z.string()])
      .meta({
        description:
          'Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.',
      }),
  })
  .meta({ description: 'List of filters applied to this report.' })
  .meta({ ref: 'ReportFilterCheckouts' })

export type ReportFilterCheckouts = z.infer<typeof ReportFilterCheckoutsSchema>

export const ReportCheckoutsModelSchema = z
  .object({
    id: PaddleIdSchema.meta({
      description: 'Unique Paddle ID for this report, prefixed with `rep_`',
      readOnly: true,
    }),
    status: ReportStatusSchema.default('pending').meta({ readOnly: true }),
    rows: z
      .union([z.int(), z.null()])
      .meta({
        description: 'Number of records in this report. `null` if the report is `pending`.',
        readOnly: true,
      }),
    expires_at: z
      .union([TimestampSchema, z.null()])
      .meta({
        description:
          'RFC 3339 datetime string of when this report expires. The report is no longer available to download after this date.',
        readOnly: true,
      }),
    updated_at: UpdatedAtSchema.meta({
      description: 'RFC 3339 datetime string of when this report was last updated.',
      readOnly: true,
    }),
    created_at: CreatedAtSchema.meta({
      description: 'RFC 3339 datetime string of when this report was created.',
      readOnly: true,
    }),
    type: ReportTypeCheckoutsSchema.meta({
      description: 'Type of report to create.',
      examples: ['checkouts'],
    }),
    filters: z
      .array(ReportFilterCheckoutsSchema)
      .max(10)
      .meta({
        description:
          'Filter criteria for this report. If no `gte` filter for `checkout_created_at` is passed, reports are filtered to include checkouts created in the last month. This means `checkout_created_at` is greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month. To filter by a specific date range, pass two `checkout_created_at` filters with `gte` and `lt` operators.',
      }),
  })
  .meta({ description: 'Entity when working with a checkouts report.' })
  .meta({ ref: 'ReportCheckoutsModel' })

export type ReportCheckoutsModel = z.infer<typeof ReportCheckoutsModelSchema>

export const ReportTypeSubscriptionsSchema = z
  .literal('subscriptions')
  .meta({ description: 'Type of report.', examples: ['subscriptions'] })
  .meta({ ref: 'ReportTypeSubscriptions' })

export type ReportTypeSubscriptions = z.infer<typeof ReportTypeSubscriptionsSchema>

export const ReportFilterSubscriptionsNameSchema = z
  .enum([
    'subscription_status',
    'subscription_created_at',
    'customer_country_code',
    'subscription_scheduled_change_action',
  ])
  .meta({ description: 'Field name to filter by.' })
  .meta({ ref: 'ReportFilterSubscriptionsName' })

export type ReportFilterSubscriptionsName = z.infer<typeof ReportFilterSubscriptionsNameSchema>

export const SubscriptionStatusFilterSchema = z
  .enum(['active', 'canceled', 'past_due', 'paused', 'trialing'])
  .meta({ description: 'Subscription status to filter by.' })
  .meta({ ref: 'SubscriptionStatusFilter' })

export type SubscriptionStatusFilter = z.infer<typeof SubscriptionStatusFilterSchema>

export const SubscriptionScheduledChangeActionFilterSchema = z
  .enum(['cancel', 'pause', 'resume', 'none'])
  .meta({ description: 'Scheduled change action to filter by.' })
  .meta({ ref: 'SubscriptionScheduledChangeActionFilter' })

export type SubscriptionScheduledChangeActionFilter = z.infer<
  typeof SubscriptionScheduledChangeActionFilterSchema
>

export const ReportFilterSubscriptionsSchema = z
  .object({
    name: ReportFilterSubscriptionsNameSchema.meta({ description: 'Field name to filter by.' }),
    operator: z
      .union([OperatorSchema, z.null()])
      .meta({
        description:
          'Operator to use when filtering. Valid when filtering by `subscription_created_at` (must be `gte` or `lt`), `null` otherwise.',
      }),
    value: z
      .union([
        z.array(z.string()),
        z.string(),
        z.array(SubscriptionStatusFilterSchema),
        z.array(SubscriptionScheduledChangeActionFilterSchema),
      ])
      .meta({
        description:
          'Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.',
      }),
  })
  .meta({ description: 'List of filters applied to this report.' })
  .meta({ ref: 'ReportFilterSubscriptions' })

export type ReportFilterSubscriptions = z.infer<typeof ReportFilterSubscriptionsSchema>

export const ReportSubscriptionsModelSchema = z
  .object({
    id: PaddleIdSchema.meta({
      description: 'Unique Paddle ID for this report, prefixed with `rep_`',
      readOnly: true,
    }),
    status: ReportStatusSchema.default('pending').meta({ readOnly: true }),
    rows: z
      .union([z.int(), z.null()])
      .meta({
        description: 'Number of records in this report. `null` if the report is `pending`.',
        readOnly: true,
      }),
    expires_at: z
      .union([TimestampSchema, z.null()])
      .meta({
        description:
          'RFC 3339 datetime string of when this report expires. The report is no longer available to download after this date.',
        readOnly: true,
      }),
    updated_at: UpdatedAtSchema.meta({
      description: 'RFC 3339 datetime string of when this report was last updated.',
      readOnly: true,
    }),
    created_at: CreatedAtSchema.meta({
      description: 'RFC 3339 datetime string of when this report was created.',
      readOnly: true,
    }),
    type: ReportTypeSubscriptionsSchema.meta({
      description: 'Type of report to create.',
      examples: ['subscriptions'],
    }),
    filters: z
      .array(ReportFilterSubscriptionsSchema)
      .max(10)
      .meta({
        description:
          "Filter criteria for this report. Subscriptions reports have no default date range. If you don't pass a `subscription_created_at` filter, reports include all your subscriptions. To filter by a specific date range, pass two `subscription_created_at` filters with `gte` and `lt` operators.",
      }),
  })
  .meta({ description: 'Entity when working with a subscriptions report.' })
  .meta({ ref: 'ReportSubscriptionsModel' })

export type ReportSubscriptionsModel = z.infer<typeof ReportSubscriptionsModelSchema>

export const ReportSchema = z
  .xor([
    ReportAdjustmentsModelSchema,
    ReportTransactionsModelSchema,
    ReportProductsPricesModelSchema,
    ReportDiscountsModelSchema,
    ReportBalanceModelSchema,
    ReportPayoutReconciliationModelSchema,
    ReportCheckoutsModelSchema,
    ReportSubscriptionsModelSchema,
  ])
  .meta({ description: 'Represents a report entity.' })
  .meta({ ref: 'Report' })

export type Report = z.infer<typeof ReportSchema>

export const ReportFilterAdjustmentsCreateSchema = z
  .object({
    name: ReportFilterAdjustmentsNameSchema.meta({
      description: 'Field name to filter by.',
    }).exactOptional(),
    operator: z
      .union([OperatorSchema, z.null()])
      .meta({
        description:
          'Operator to use when filtering. Valid when filtering by `updated_at`, `null` otherwise.',
      })
      .exactOptional(),
    value: z
      .union([
        z.array(AdjustmentStatusSchema),
        z.array(AdjustmentActionSchema),
        TimestampSchema,
        z.iso.date(),
        z.array(z.string()),
        z.string(),
      ])
      .meta({
        description:
          'Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Filter criteria for this report. If no `gte` filter for `updated_at` is passed when creating, reports are filtered to include data updated in the last month. This means `updated_at` is greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month.',
  })
  .meta({ ref: 'ReportFilterAdjustmentsCreate' })

export type ReportFilterAdjustmentsCreate = z.infer<typeof ReportFilterAdjustmentsCreateSchema>

export const ReportAdjustmentsCreateModelSchema = z
  .object({
    type: ReportTypeAdjustmentsSchema.meta({ description: 'Type of report to create.' }),
    filters: z
      .array(ReportFilterAdjustmentsCreateSchema)
      .max(10)
      .meta({
        description:
          'Filter criteria for this report. If no `gte` filter for `updated_at` is passed, reports are filtered to include data updated in the last month. This means `updated_at` is greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Entity when working with reports for adjustments or adjustment line items.',
  })
  .meta({ ref: 'ReportAdjustmentsCreateModel' })

export type ReportAdjustmentsCreateModel = z.infer<typeof ReportAdjustmentsCreateModelSchema>

export const ReportFilterTransactionsCreateSchema = z
  .object({
    name: ReportFilterTransactionsItemNameSchema.meta({
      description: 'Field name to filter by.',
    }).exactOptional(),
    operator: z
      .union([OperatorSchema, z.null()])
      .meta({
        description:
          'Operator to use when filtering. Valid when filtering by `updated_at`, `null` otherwise.',
      })
      .exactOptional(),
    value: z
      .union([z.array(z.string()), z.string()])
      .meta({
        description:
          'Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'ReportFilterTransactionsCreate' })

export type ReportFilterTransactionsCreate = z.infer<typeof ReportFilterTransactionsCreateSchema>

export const ReportTransactionsCreateModelSchema = z
  .object({
    type: ReportTypeTransactionsSchema.meta({ description: 'Type of report to create.' }),
    filters: z
      .array(ReportFilterTransactionsCreateSchema)
      .max(10)
      .meta({
        description:
          'Filter criteria for this report. If no `gte` filter for `updated_at` is passed, reports are filtered to include data updated in the last month. This means `updated_at` is greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Entity when working with reports for transaction or transaction line items.',
  })
  .meta({ ref: 'ReportTransactionsCreateModel' })

export type ReportTransactionsCreateModel = z.infer<typeof ReportTransactionsCreateModelSchema>

export const ReportFilterProductsPricesCreateSchema = z
  .object({
    name: ReportFilterProductsPricesNameSchema.meta({
      description: 'Field name to filter by.',
    }).exactOptional(),
    operator: z
      .union([OperatorSchema, z.null()])
      .meta({
        description:
          'Operator to use when filtering. Valid when filtering by `updated_at`, `null` otherwise.',
      })
      .exactOptional(),
    value: z
      .union([z.array(z.string()), z.string()])
      .meta({ description: 'Value to filter by.' })
      .exactOptional(),
  })
  .meta({ description: 'List of filters applied to this report.' })
  .meta({ ref: 'ReportFilterProductsPricesCreate' })

export type ReportFilterProductsPricesCreate = z.infer<
  typeof ReportFilterProductsPricesCreateSchema
>

export const ReportProductsPricesCreateModelSchema = z
  .object({
    type: ReportTypeProductsPricesSchema.meta({
      description: 'Type of report to create.',
      examples: ['products_prices'],
    }),
    filters: z
      .array(ReportFilterProductsPricesCreateSchema)
      .max(10)
      .meta({
        description:
          'Filter criteria for this report. `product_updated_at` and `price_updated_at` are defaulted independently: a field with no `gte` filter is filtered to include data updated in the last month, even when the other field has one. This means the field is set to greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Entity when working with a products and prices report.' })
  .meta({ ref: 'ReportProductsPricesCreateModel' })

export type ReportProductsPricesCreateModel = z.infer<typeof ReportProductsPricesCreateModelSchema>

export const ReportFilterDiscountsCreateSchema = z
  .object({
    name: ReportFilterDiscountsItemNameSchema.meta({
      description: 'Field name to filter by.',
    }).exactOptional(),
    operator: z
      .union([OperatorSchema, z.null()])
      .meta({
        description:
          'Operator to use when filtering. Valid when filtering by `updated_at`, `null` otherwise.',
      })
      .exactOptional(),
    value: z
      .union([z.array(z.string()), z.string()])
      .meta({
        description:
          'Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.',
      })
      .exactOptional(),
  })
  .meta({ description: 'List of filters applied to this report.' })
  .meta({ ref: 'ReportFilterDiscountsCreate' })

export type ReportFilterDiscountsCreate = z.infer<typeof ReportFilterDiscountsCreateSchema>

export const ReportDiscountsCreateModelSchema = z
  .object({
    type: ReportTypeDiscountsSchema.meta({
      description: 'Type of report to create.',
      examples: ['discounts'],
    }),
    filters: z
      .array(ReportFilterDiscountsCreateSchema)
      .max(10)
      .meta({
        description:
          'Filter criteria for this report. If no `gte` filter for `updated_at` is passed, reports are filtered to include data updated in the last month. This means `updated_at` is greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Entity when working with a discounts report.' })
  .meta({ ref: 'ReportDiscountsCreateModel' })

export type ReportDiscountsCreateModel = z.infer<typeof ReportDiscountsCreateModelSchema>

export const ReportFilterBalanceCreateSchema = z
  .object({
    name: ReportFilterBalanceNameSchema.meta({
      description: 'Field name to filter by.',
    }).exactOptional(),
    operator: z
      .union([OperatorSchema, z.null()])
      .meta({
        description:
          'Operator to use when filtering. Valid when filtering by `updated_at`, `null` otherwise.',
      })
      .exactOptional(),
    value: z
      .union([z.array(z.string()), z.string()])
      .meta({
        description:
          'Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.',
      })
      .exactOptional(),
  })
  .meta({ description: 'List of filters applied to this report.' })
  .meta({ ref: 'ReportFilterBalanceCreate' })

export type ReportFilterBalanceCreate = z.infer<typeof ReportFilterBalanceCreateSchema>

export const ReportBalanceCreateModelSchema = z
  .object({
    type: ReportTypeBalanceSchema.meta({
      description: 'Type of report to create.',
      examples: ['balance'],
    }),
    filters: z
      .array(ReportFilterBalanceCreateSchema)
      .max(10)
      .meta({
        description:
          'Filter criteria for this report. If no `gte` filter for `updated_at` is passed, reports are filtered to include data updated in the last month. This means `updated_at` is greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Entity when working with a balance report. Deprecated.', deprecated: true })
  .meta({ ref: 'ReportBalanceCreateModel' })

export type ReportBalanceCreateModel = z.infer<typeof ReportBalanceCreateModelSchema>

export const ReportFilterReconciliationCreateSchema = z
  .object({
    name: ReportFilterReconciliationNameSchema.meta({
      description: 'Field name to filter by.',
    }).exactOptional(),
    operator: z
      .union([OperatorSchema, z.null()])
      .meta({
        description:
          'Operator to use when filtering. Valid when filtering by `transaction_updated_at` or `balance_movement_date`, must be `null` otherwise.',
      })
      .exactOptional(),
    value: z
      .union([z.array(z.string()), z.string(), z.array(BalanceMovementTypeSchema)])
      .meta({
        description:
          'Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.',
      })
      .exactOptional(),
  })
  .meta({ description: 'List of filters applied to this report.' })
  .meta({ ref: 'ReportFilterReconciliationCreate' })

export type ReportFilterReconciliationCreate = z.infer<
  typeof ReportFilterReconciliationCreateSchema
>

export const ReportPayoutReconciliationCreateModelSchema = z
  .object({
    type: ReportTypePayoutReconciliationSchema.meta({
      description: 'Type of report to create.',
      examples: ['payout_reconciliation'],
    }),
    filters: z
      .array(ReportFilterReconciliationCreateSchema)
      .max(10)
      .meta({
        description:
          'Filter criteria for this report. If none of a `gte` filter for `transaction_updated_at`, a `remittance_reference` filter, or a `balance_movement_date` filter is passed, reports are filtered to include data updated in the last month. This means `transaction_updated_at` is greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Entity when working with a reconciliation report.' })
  .meta({ ref: 'ReportPayoutReconciliationCreateModel' })

export type ReportPayoutReconciliationCreateModel = z.infer<
  typeof ReportPayoutReconciliationCreateModelSchema
>

export const ReportFilterCheckoutsCreateSchema = z
  .object({
    name: ReportFilterCheckoutsNameSchema.meta({
      description: 'Field name to filter by.',
    }).exactOptional(),
    operator: z
      .union([OperatorSchema, z.null()])
      .meta({
        description:
          'Operator to use when filtering. Valid when filtering by `checkout_created_at` (must be `gte` or `lt`), `null` otherwise.',
      })
      .exactOptional(),
    value: z
      .union([z.array(z.string()), z.string()])
      .meta({
        description:
          'Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.',
      })
      .exactOptional(),
  })
  .meta({ description: 'List of filters applied to this report.' })
  .meta({ ref: 'ReportFilterCheckoutsCreate' })

export type ReportFilterCheckoutsCreate = z.infer<typeof ReportFilterCheckoutsCreateSchema>

export const ReportCheckoutsCreateModelSchema = z
  .object({
    type: ReportTypeCheckoutsSchema.meta({
      description: 'Type of report to create.',
      examples: ['checkouts'],
    }),
    filters: z
      .array(ReportFilterCheckoutsCreateSchema)
      .max(10)
      .meta({
        description:
          'Filter criteria for this report. If no `gte` filter for `checkout_created_at` is passed, reports are filtered to include checkouts created in the last month. This means `checkout_created_at` is greater than or equal to (`gte`) the same date and time one calendar month before the report was generated, so the window is between 28 and 31 days depending on the month. To filter by a specific date range, pass two `checkout_created_at` filters with `gte` and `lt` operators.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Entity when working with a checkouts report.' })
  .meta({ ref: 'ReportCheckoutsCreateModel' })

export type ReportCheckoutsCreateModel = z.infer<typeof ReportCheckoutsCreateModelSchema>

export const ReportFilterSubscriptionsCreateSchema = z
  .object({
    name: ReportFilterSubscriptionsNameSchema.meta({
      description: 'Field name to filter by.',
    }).exactOptional(),
    operator: z
      .union([OperatorSchema, z.null()])
      .meta({
        description:
          'Operator to use when filtering. Valid when filtering by `subscription_created_at` (must be `gte` or `lt`), `null` otherwise.',
      })
      .exactOptional(),
    value: z
      .union([
        z.array(z.string()),
        z.string(),
        z.array(SubscriptionStatusFilterSchema),
        z.array(SubscriptionScheduledChangeActionFilterSchema),
      ])
      .meta({
        description:
          'Value to filter by. Check the allowed values descriptions for the `name` field to see valid values for a field.',
      })
      .exactOptional(),
  })
  .meta({ description: 'List of filters applied to this report.' })
  .meta({ ref: 'ReportFilterSubscriptionsCreate' })

export type ReportFilterSubscriptionsCreate = z.infer<typeof ReportFilterSubscriptionsCreateSchema>

export const ReportSubscriptionsCreateModelSchema = z
  .object({
    type: ReportTypeSubscriptionsSchema.meta({
      description: 'Type of report to create.',
      examples: ['subscriptions'],
    }),
    filters: z
      .array(ReportFilterSubscriptionsCreateSchema)
      .max(10)
      .meta({
        description:
          "Filter criteria for this report. Subscriptions reports have no default date range. If you don't pass a `subscription_created_at` filter, reports include all your subscriptions. To filter by a specific date range, pass two `subscription_created_at` filters with `gte` and `lt` operators.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Entity when working with a subscriptions report.' })
  .meta({ ref: 'ReportSubscriptionsCreateModel' })

export type ReportSubscriptionsCreateModel = z.infer<typeof ReportSubscriptionsCreateModelSchema>

export const ReportCreateSchema = z
  .xor([
    ReportAdjustmentsCreateModelSchema,
    ReportTransactionsCreateModelSchema,
    ReportProductsPricesCreateModelSchema,
    ReportDiscountsCreateModelSchema,
    ReportBalanceCreateModelSchema,
    ReportPayoutReconciliationCreateModelSchema,
    ReportCheckoutsCreateModelSchema,
    ReportSubscriptionsCreateModelSchema,
  ])
  .meta({ description: 'Represents a report entity.' })
  .meta({ ref: 'ReportCreate' })

export type ReportCreate = z.infer<typeof ReportCreateSchema>

export const GetReportCsvDataSchema = z
  .object({ url: z.string().meta({ description: 'URL of the requested resource.' }) })
  .meta({ ref: 'GetReportCsvData' })

export type GetReportCsvData = z.infer<typeof GetReportCsvDataSchema>

export const GetReportCsvResponseSchema = z
  .object({ meta: MetaSchema, data: GetReportCsvDataSchema })
  .meta({ ref: 'GetReportCsvResponse' })

export type GetReportCsvResponse = z.infer<typeof GetReportCsvResponseSchema>

export const RootEnvironmentSchema = z
  .enum(['production', 'sandbox'])
  .meta({ description: 'Environment that the API is serving the request in.' })
  .meta({ ref: 'RootEnvironment' })

export type RootEnvironment = z.infer<typeof RootEnvironmentSchema>

export const RootApiSchema = z
  .object({
    name: z.string().meta({ description: 'Human-readable name of the API.' }),
    version: z.string().meta({ description: 'Version of the API serving this request.' }),
    environment: RootEnvironmentSchema.meta({
      description: 'Environment that the API is serving the request in.',
    }),
    documentation_url: z.url().meta({ description: 'Link to the API reference documentation.' }),
  })
  .meta({
    description:
      'Information about the Paddle API serving this request. Always present, even for requests without valid credentials.',
  })
  .meta({ ref: 'RootApi' })

export type RootApi = z.infer<typeof RootApiSchema>

export const RootAuthTypeSchema = z
  .enum(['api_key', 'oauth', 'client_token', 'session'])
  .meta({
    description:
      "Authentication method used for this request. `null` when the request doesn't have valid credentials.",
  })
  .meta({ ref: 'RootAuthType' })

export type RootAuthType = z.infer<typeof RootAuthTypeSchema>

export const RootCallerAccountSchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'Unique Paddle ID for this account, prefixed with `slr_`.' }),
    name: z.string().meta({ description: 'Name of this account.' }),
  })
  .meta({
    description:
      "Account that the caller is authenticated against. `null` when the request doesn't have valid credentials.",
  })
  .meta({ ref: 'RootCallerAccount' })

export type RootCallerAccount = z.infer<typeof RootCallerAccountSchema>

export const RootCallerSchema = z
  .object({
    auth_type: z
      .union([RootAuthTypeSchema, z.null()])
      .meta({
        description:
          "Authentication method used for this request. `null` when the request doesn't have valid credentials.",
      }),
    account: z
      .union([RootCallerAccountSchema, z.null()])
      .meta({
        description:
          "Account that the caller is authenticated against. `null` when the request doesn't have valid credentials.",
      }),
    permissions: z
      .array(z.string())
      .meta({
        description:
          "Names of the permissions granted to the caller, for example `transaction.read`. Empty when the request doesn't have valid credentials.",
      }),
  })
  .meta({ description: 'Information about the caller making this request.' })
  .meta({ ref: 'RootCaller' })

export type RootCaller = z.infer<typeof RootCallerSchema>

export const RootContextSchema = z
  .object({
    api: RootApiSchema.meta({
      description: 'Information about the Paddle API serving this request.',
    }),
    caller: RootCallerSchema.meta({
      description: 'Information about the caller making this request.',
    }),
  })
  .meta({
    description:
      'Represents the API root entity, with information about the Paddle API and the caller making the request.',
  })
  .meta({ ref: 'RootContext' })

export type RootContext = z.infer<typeof RootContextSchema>

export const DefaultTaxModeSchema = z
  .enum(['exclusive', 'inclusive', 'location'])
  .meta({
    description:
      'Default setting of how tax is calculated for prices. Used when prices have a `tax_mode` of `account_setting`.',
  })
  .meta({ ref: 'DefaultTaxMode' })

export type DefaultTaxMode = z.infer<typeof DefaultTaxModeSchema>

export const StatementDescriptorNameSchema = z
  .string()
  .regex(/^[A-Z\d ][A-Z\d. ]*[A-Z\d ]$/)
  .min(2)
  .max(10)
  .meta({
    description:
      "Name that appears on the customer's bank or card statement. 2-10 characters. May contain uppercase letters, digits, spaces, and dots; must contain at least one letter; dots can't be the first or last character.",
    examples: ['AEROEDIT'],
  })
  .meta({ ref: 'StatementDescriptorName' })

export type StatementDescriptorName = z.infer<typeof StatementDescriptorNameSchema>

export const StatementDescriptorPreviewSchema = z
  .strictObject({
    default: z
      .string()
      .meta({
        description:
          'Descriptor shown for most payments: the Paddle prefix followed directly by `name`.',
        examples: ['PADDLE.NET* AEROEDIT'],
        readOnly: true,
      }),
    paypal: z
      .string()
      .meta({
        description: 'Descriptor shown when the payment is made with PayPal.',
        examples: ['PAYPAL *PADDLE.NET'],
        readOnly: true,
      }),
  })
  .meta({ description: 'Descriptors a customer may see on their statement, composed by Paddle.' })
  .meta({ ref: 'StatementDescriptorPreview' })

export type StatementDescriptorPreview = z.infer<typeof StatementDescriptorPreviewSchema>

export const StatementDescriptorSettingsSchema = z
  .object({
    name: StatementDescriptorNameSchema,
    preview: StatementDescriptorPreviewSchema.meta({
      description:
        "What a customer sees on their statement. Set automatically by Paddle based on `name`.\n\nWhich value applies depends on how the customer pays, which isn't something you choose.",
      readOnly: true,
    }),
  })
  .meta({ description: 'Represents the statement descriptor settings for your account.' })
  .meta({ ref: 'StatementDescriptorSettings' })

export type StatementDescriptorSettings = z.infer<typeof StatementDescriptorSettingsSchema>

export const SimulationKindSchema = z
  .enum(['single_event', 'scenario'])
  .meta({ description: 'Type of simulation.', examples: ['single_event', 'scenario'] })
  .meta({ ref: 'SimulationKind' })

export type SimulationKind = z.infer<typeof SimulationKindSchema>

export const SimulationTypeSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'Type of simulation sent by Paddle. Single event simulations are in the format `entity.event_type`; scenario simulations are in `snake_case`.',
        examples: ['subscription_creation', 'customer.created'],
      }),
    label: z
      .string()
      .meta({
        description:
          'Descriptive label for this simulation type. Typically gives more context about a scenario. Single event simulations are in the format `entity.event_type`.',
        examples: ['Subscription created from a checkout', 'customer.created'],
      }),
    description: z
      .string()
      .meta({
        description: 'Short description of this simulation type.',
        examples: ['`subscription.created` events occur when a subscription is created.'],
      }),
    group: z
      .string()
      .meta({
        description:
          'Group for this simulation type. Typically the entity that this event relates to.',
        examples: ['Subscriptions'],
      }),
    type: SimulationKindSchema.meta({ description: 'Type of simulation.' }),
    events: z
      .array(EventTypeNameSchema)
      .meta({ description: 'List of events that will be sent for this simulation type.' }),
  })
  .meta({ description: 'Represents a simulation type.', readOnly: true })
  .meta({ ref: 'SimulationType' })

export type SimulationType = z.infer<typeof SimulationTypeSchema>

export const SimulationIdSchema = z
  .string()
  .regex(/^ntfsim_[a-z\d]{26}$/)
  .meta({
    description: 'Unique Paddle ID for this simulation, prefixed with `ntfsim_`.',
    examples: ['ntfsim_01ghbkd0frb9k95cnhwd1bxpvk'],
    readOnly: true,
  })
  .meta({ ref: 'SimulationId' })

export type SimulationId = z.infer<typeof SimulationIdSchema>

export const SimulationPayloadSchema = z
  .looseObject({})
  .refine((val) => Object.values(val).every((value) => z.any().safeParse(value).success))
  .meta({
    description: 'Simulation payload. A JSON object that matches the schema for an event type.',
  })
  .meta({ ref: 'SimulationPayload' })

export type SimulationPayload = z.infer<typeof SimulationPayloadSchema>

export const SimulationStandardEventsModelSchema = z
  .object({
    id: SimulationIdSchema,
    status: StatusSchema.default('active'),
    notification_setting_id: NotificationSettingIdSchema.meta({
      description:
        'Paddle ID of the notification setting where this simulation is sent, prefixed with `ntfset_`.',
      readOnly: true,
    }),
    name: z.string().meta({ description: 'Name of this simulation.' }),
    type: EventTypeNameSchema.meta({
      description: 'Single event sent for this simulation, in the format `entity.event_type`.',
    }),
    payload: z
      .union([SimulationPayloadSchema, z.null()])
      .meta({ description: 'Simulation payload.' }),
    config: z
      .null()
      .meta({ description: 'Configuration for scenario simulations. `null` for single events.' }),
    last_run_at: z
      .union([TimestampSchema, z.null()])
      .meta({
        description:
          'RFC 3339 datetime string of when this simulation was last run. `null` until run. Set automatically by Paddle.',
      }),
    created_at: CreatedAtSchema,
    updated_at: UpdatedAtSchema,
  })
  .meta({ description: 'Single event simulations play a single event.' })
  .meta({ ref: 'SimulationStandardEventsModel' })

export type SimulationStandardEventsModel = z.infer<typeof SimulationStandardEventsModelSchema>

export const SimulationScenarioEventsTypeSchema = z
  .enum([
    'subscription_creation',
    'subscription_renewal',
    'subscription_pause',
    'subscription_resume',
    'subscription_cancellation',
  ])
  .meta({ description: 'Scenario for a simulation.' })
  .meta({ ref: 'SimulationScenarioEventsType' })

export type SimulationScenarioEventsType = z.infer<typeof SimulationScenarioEventsTypeSchema>

export const SimulationConfigSubscriptionCancellationEntitiesSchema = z
  .object({
    subscription_id: z
      .union([SubscriptionIdSchema, z.null()])
      .meta({
        description:
          'Paddle ID of a subscription to simulate as canceled. Adds details of that subscription to webhook payloads.',
      }),
  })
  .meta({
    description:
      'Adds details of existing Paddle entities to webhook payloads sent in the simulation.',
  })
  .meta({ ref: 'SimulationConfigSubscriptionCancellationEntities' })

export type SimulationConfigSubscriptionCancellationEntities = z.infer<
  typeof SimulationConfigSubscriptionCancellationEntitiesSchema
>

export const SimulationConfigSubscriptionCancellationOptionsEffectiveFromSchema = z
  .enum(['next_billing_period', 'immediately'])
  .meta({ ref: 'SimulationConfigSubscriptionCancellationOptionsEffectiveFrom' })

export type SimulationConfigSubscriptionCancellationOptionsEffectiveFrom = z.infer<
  typeof SimulationConfigSubscriptionCancellationOptionsEffectiveFromSchema
>

export const SimulationConfigSubscriptionCancellationOptionsSchema = z
  .object({
    effective_from: SimulationConfigSubscriptionCancellationOptionsEffectiveFromSchema.default(
      'immediately',
    ).meta({
      description:
        'Determines which webhooks are sent based on when the subscription is paused or canceled. If omitted, defaults to `immediately`.',
    }),
    has_past_due_transaction: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Whether a simulated subscription has a past due transaction (`true`) or not (`false`), which determines whether events occur for canceling past due transactions. If omitted, defaults to `false`.',
      }),
  })
  .meta({ description: 'Options that determine which webhooks are sent as part of a simulation.' })
  .meta({ ref: 'SimulationConfigSubscriptionCancellationOptions' })

export type SimulationConfigSubscriptionCancellationOptions = z.infer<
  typeof SimulationConfigSubscriptionCancellationOptionsSchema
>

export const SimulationConfigSubscriptionCancellationSchema = z
  .object({
    entities: SimulationConfigSubscriptionCancellationEntitiesSchema.meta({
      description:
        'Adds details of existing Paddle entities to webhook payloads sent in the simulation.',
    }),
    options: SimulationConfigSubscriptionCancellationOptionsSchema.meta({
      description: 'Options that determine which webhooks are sent as part of a simulation.',
    }),
  })
  .meta({ description: 'Configuration for subscription canceled simulations.' })
  .meta({ ref: 'SimulationConfigSubscriptionCancellation' })

export type SimulationConfigSubscriptionCancellation = z.infer<
  typeof SimulationConfigSubscriptionCancellationSchema
>

export const SubscriptionItemWithPriceIdSchema = z
  .object({
    quantity: z
      .int()
      .min(1)
      .meta({ description: 'Quantity to bill for.', examples: [5] }),
    price_id: PriceIdSchema.meta({
      description: 'Paddle ID of an an existing catalog price to bill for.',
    }),
  })
  .meta({ ref: 'SubscriptionItemWithPriceId' })

export type SubscriptionItemWithPriceId = z.infer<typeof SubscriptionItemWithPriceIdSchema>

export const SimulationConfigEntitiesSubscriptionCreationSchema = z
  .object({
    customer_id: z
      .union([CustomerIdSchema, z.null()])
      .meta({ description: 'Paddle ID of a customer. Adds customer details to webhook payloads.' }),
    address_id: z
      .union([AddressIdSchema, z.null()])
      .meta({
        description:
          'Paddle ID of an address. Adds address details to webhook payloads. Requires `customer_id`.',
      }),
    business_id: z
      .union([BusinessIdSchema, z.null()])
      .meta({
        description:
          'Paddle ID of a business. Adds business details to webhook payloads. Requires `customer_id`.',
      }),
    payment_method_id: z
      .union([PaymentMethodIdSchema, z.null()])
      .meta({
        description:
          'Paddle ID of a payment method. Adds payment method details to webhook payloads. Requires `customer_id`.',
      }),
    discount_id: z
      .union([DiscountIdSchema, z.null()])
      .meta({
        description:
          'Paddle ID of a discount. Adds discount details (including price calculations) to webhook payloads. Requires `items` or `transaction_id` for the discount to be applied.',
      }),
    transaction_id: z
      .union([TransactionIdSchema, z.null()])
      .meta({
        description: 'Paddle ID of a transaction. Bases the subscription on the transaction.',
      }),
    items: z
      .union([z.array(SubscriptionItemWithPriceIdSchema), z.null()])
      .meta({
        description:
          "Items to include on the simulated subscription. Only existing products and prices can be simulated. Non-catalog items aren't supported. At least one recurring price must be provided.",
      }),
  })
  .meta({ description: 'Configuration resources for subscription creation simulations' })
  .meta({ ref: 'SimulationConfigEntitiesSubscriptionCreation' })

export type SimulationConfigEntitiesSubscriptionCreation = z.infer<
  typeof SimulationConfigEntitiesSubscriptionCreationSchema
>

export const SimulationConfigSubscriptionCreationOptionsCustomerSimulatedAsSchema = z
  .enum(['new', 'existing_email_matched', 'existing_details_prefilled'])
  .meta({ ref: 'SimulationConfigSubscriptionCreationOptionsCustomerSimulatedAs' })

export type SimulationConfigSubscriptionCreationOptionsCustomerSimulatedAs = z.infer<
  typeof SimulationConfigSubscriptionCreationOptionsCustomerSimulatedAsSchema
>

export const SimulationConfigSubscriptionCreationOptionsBusinessSimulatedAsSchema = z
  .enum(['not_provided', 'new', 'existing_details_prefilled'])
  .meta({ ref: 'SimulationConfigSubscriptionCreationOptionsBusinessSimulatedAs' })

export type SimulationConfigSubscriptionCreationOptionsBusinessSimulatedAs = z.infer<
  typeof SimulationConfigSubscriptionCreationOptionsBusinessSimulatedAsSchema
>

export const SimulationConfigSubscriptionCreationOptionsDiscountSimulatedAsSchema = z
  .enum(['not_provided', 'prefilled', 'entered_by_customer'])
  .meta({ ref: 'SimulationConfigSubscriptionCreationOptionsDiscountSimulatedAs' })

export type SimulationConfigSubscriptionCreationOptionsDiscountSimulatedAs = z.infer<
  typeof SimulationConfigSubscriptionCreationOptionsDiscountSimulatedAsSchema
>

export const SimulationConfigSubscriptionCreationOptionsSchema = z
  .object({
    customer_simulated_as:
      SimulationConfigSubscriptionCreationOptionsCustomerSimulatedAsSchema.default('new').meta({
        description:
          "Determines which webhooks are sent based on whether a new or existing customer subscribes, and how their details are entered if they're an existing customer. If omitted, defaults to `new`.",
      }),
    business_simulated_as:
      SimulationConfigSubscriptionCreationOptionsBusinessSimulatedAsSchema.default(
        'not_provided',
      ).meta({
        description:
          'Determines which webhooks are sent based on whether a new, existing, or no business was provided. If omitted, defaults to `not_provided`.',
      }),
    discount_simulated_as:
      SimulationConfigSubscriptionCreationOptionsDiscountSimulatedAsSchema.default(
        'not_provided',
      ).meta({
        description:
          "Determines which webhooks are sent based on whether a discount is used and how it's entered. If omitted, defaults to `not_provided`.",
      }),
  })
  .meta({ description: 'Options to configure subscription creation simulations.' })
  .meta({ ref: 'SimulationConfigSubscriptionCreationOptions' })

export type SimulationConfigSubscriptionCreationOptions = z.infer<
  typeof SimulationConfigSubscriptionCreationOptionsSchema
>

export const SimulationConfigSubscriptionCreationSchema = z
  .object({
    entities: SimulationConfigEntitiesSubscriptionCreationSchema.meta({
      description:
        'Adds details of existing Paddle entities to webhook payloads sent in the simulation.',
    }),
    options: SimulationConfigSubscriptionCreationOptionsSchema.meta({
      description: 'Options that determine which webhooks are sent as part of a simulation.',
    }),
  })
  .meta({ description: 'Configuration for subscription creation simulations.' })
  .meta({ ref: 'SimulationConfigSubscriptionCreation' })

export type SimulationConfigSubscriptionCreation = z.infer<
  typeof SimulationConfigSubscriptionCreationSchema
>

export const SimulationConfigSubscriptionPauseEntitiesSchema = z
  .object({
    subscription_id: z
      .union([SubscriptionIdSchema, z.null()])
      .meta({
        description:
          'Paddle ID of a subscription to simulate as paused. Adds details of that subscription to webhook payloads.',
      }),
  })
  .meta({
    description:
      'Adds details of existing Paddle entities to webhook payloads sent in the simulation.',
  })
  .meta({ ref: 'SimulationConfigSubscriptionPauseEntities' })

export type SimulationConfigSubscriptionPauseEntities = z.infer<
  typeof SimulationConfigSubscriptionPauseEntitiesSchema
>

export const SimulationConfigSubscriptionPauseOptionsEffectiveFromSchema = z
  .enum(['next_billing_period', 'immediately'])
  .meta({ ref: 'SimulationConfigSubscriptionPauseOptionsEffectiveFrom' })

export type SimulationConfigSubscriptionPauseOptionsEffectiveFrom = z.infer<
  typeof SimulationConfigSubscriptionPauseOptionsEffectiveFromSchema
>

export const SimulationConfigSubscriptionPauseOptionsSchema = z
  .object({
    effective_from: SimulationConfigSubscriptionPauseOptionsEffectiveFromSchema.default(
      'immediately',
    ).meta({
      description:
        'Determines which webhooks are sent based on when the subscription is paused or canceled. If omitted, defaults to `immediately`.',
    }),
    has_past_due_transaction: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Whether a simulated subscription has a past due transaction (`true`) or not (`false`), which determines whether events occur for canceling past due transactions. If omitted, defaults to `false`.',
      }),
  })
  .meta({ description: 'Options that determine which webhooks are sent as part of a simulation.' })
  .meta({ ref: 'SimulationConfigSubscriptionPauseOptions' })

export type SimulationConfigSubscriptionPauseOptions = z.infer<
  typeof SimulationConfigSubscriptionPauseOptionsSchema
>

export const SimulationConfigSubscriptionPauseSchema = z
  .object({
    entities: SimulationConfigSubscriptionPauseEntitiesSchema.meta({
      description:
        'Adds details of existing Paddle entities to webhook payloads sent in the simulation.',
    }),
    options: SimulationConfigSubscriptionPauseOptionsSchema.meta({
      description: 'Options that determine which webhooks are sent as part of a simulation.',
    }),
  })
  .meta({ description: 'Configuration for subscription paused simulations.' })
  .meta({ ref: 'SimulationConfigSubscriptionPause' })

export type SimulationConfigSubscriptionPause = z.infer<
  typeof SimulationConfigSubscriptionPauseSchema
>

export const SimulationConfigSubscriptionRenewalEntitiesSchema = z
  .object({
    subscription_id: z
      .union([SubscriptionIdSchema, z.null()])
      .meta({
        description:
          'Paddle ID of a subscription to simulate as renewed. Adds details of that subscription to webhook payloads.',
      }),
  })
  .meta({
    description:
      'Adds details of existing Paddle entities to webhook payloads sent in the simulation.',
  })
  .meta({ ref: 'SimulationConfigSubscriptionRenewalEntities' })

export type SimulationConfigSubscriptionRenewalEntities = z.infer<
  typeof SimulationConfigSubscriptionRenewalEntitiesSchema
>

export const SimulationConfigOptionsPaymentPaymentOutcomeSchema = z
  .enum([
    'success',
    'recovered_existing_payment_method',
    'recovered_updated_payment_method',
    'failed',
  ])
  .meta({ ref: 'SimulationConfigOptionsPaymentPaymentOutcome' })

export type SimulationConfigOptionsPaymentPaymentOutcome = z.infer<
  typeof SimulationConfigOptionsPaymentPaymentOutcomeSchema
>

export const SimulationConfigOptionsPaymentDunningExhaustedActionSchema = z
  .enum(['subscription_paused', 'subscription_canceled'])
  .meta({ ref: 'SimulationConfigOptionsPaymentDunningExhaustedAction' })

export type SimulationConfigOptionsPaymentDunningExhaustedAction = z.infer<
  typeof SimulationConfigOptionsPaymentDunningExhaustedActionSchema
>

export const SimulationConfigOptionsPaymentSchema = z
  .object({
    payment_outcome: SimulationConfigOptionsPaymentPaymentOutcomeSchema.default('success').meta({
      description:
        'Determines which webhooks are sent based on the outcome of the payment. If omitted, defaults to `success`.',
    }),
    dunning_exhausted_action: z
      .union([SimulationConfigOptionsPaymentDunningExhaustedActionSchema, z.null()])
      .default(null)
      .meta({
        description:
          'Determines which webhooks are sent based on what happens to the subscription when payment recovery attempts are exhausted. Only applies when `payment_outcome` is `failed`. If omitted, defaults to `null`.',
      }),
  })
  .meta({ description: 'Options to configure simulations based on the payment outcome.' })
  .meta({ ref: 'SimulationConfigOptionsPayment' })

export type SimulationConfigOptionsPayment = z.infer<typeof SimulationConfigOptionsPaymentSchema>

export const SimulationConfigSubscriptionRenewalSchema = z
  .object({
    entities: SimulationConfigSubscriptionRenewalEntitiesSchema.meta({
      description:
        'Adds details of existing Paddle entities to webhook payloads sent in the simulation.',
    }),
    options: SimulationConfigOptionsPaymentSchema.meta({
      description: 'Options that determine which webhooks are sent as part of a simulation.',
    }),
  })
  .meta({ description: 'Configuration for subscription renewed simulations.' })
  .meta({ ref: 'SimulationConfigSubscriptionRenewal' })

export type SimulationConfigSubscriptionRenewal = z.infer<
  typeof SimulationConfigSubscriptionRenewalSchema
>

export const SimulationConfigSubscriptionResumeEntitiesSchema = z
  .object({
    subscription_id: z
      .union([SubscriptionIdSchema, z.null()])
      .meta({
        description:
          'Paddle ID of a subscription to simulate as resumed. Adds details of that subscription to webhook payloads.',
      }),
  })
  .meta({
    description:
      'Adds details of existing Paddle entities to webhook payloads sent in the simulation.',
  })
  .meta({ ref: 'SimulationConfigSubscriptionResumeEntities' })

export type SimulationConfigSubscriptionResumeEntities = z.infer<
  typeof SimulationConfigSubscriptionResumeEntitiesSchema
>

export const SimulationConfigSubscriptionResumeSchema = z
  .object({
    entities: SimulationConfigSubscriptionResumeEntitiesSchema.meta({
      description:
        'Adds details of existing Paddle entities to webhook payloads sent in the simulation.',
    }),
    options: SimulationConfigOptionsPaymentSchema.meta({
      description: 'Options that determine which webhooks are sent as part of a simulation.',
    }),
  })
  .meta({ description: 'Configuration for subscription resumed simulations.' })
  .meta({ ref: 'SimulationConfigSubscriptionResume' })

export type SimulationConfigSubscriptionResume = z.infer<
  typeof SimulationConfigSubscriptionResumeSchema
>

export const SimulationScenarioConfigSchema = z
  .object({
    subscription_cancellation: z.union([SimulationConfigSubscriptionCancellationSchema, z.null()]),
    subscription_creation: z.union([SimulationConfigSubscriptionCreationSchema, z.null()]),
    subscription_pause: z.union([SimulationConfigSubscriptionPauseSchema, z.null()]),
    subscription_renewal: z.union([SimulationConfigSubscriptionRenewalSchema, z.null()]),
    subscription_resume: z.union([SimulationConfigSubscriptionResumeSchema, z.null()]),
  })
  .meta({
    description:
      'Configuration for this scenario simulation. Determines which granular flow is simulated and what entities are used to populate webhook payloads with.',
  })
  .meta({ ref: 'SimulationScenarioConfig' })

export type SimulationScenarioConfig = z.infer<typeof SimulationScenarioConfigSchema>

export const SimulationScenarioEventsModelSchema = z
  .object({
    id: SimulationIdSchema,
    status: StatusSchema.default('active'),
    notification_setting_id: NotificationSettingIdSchema.meta({
      description:
        'Paddle ID of the notification setting where this simulation is sent, prefixed with `ntfset_`.',
      readOnly: true,
    }),
    name: z.string().meta({ description: 'Name of this simulation.' }),
    type: SimulationScenarioEventsTypeSchema.meta({
      description:
        'Scenario for this simulation. Scenario simulations play all events sent for a subscription lifecycle event.',
    }),
    payload: z.null().meta({ description: 'Simulation payload. `null` for scenarios.' }),
    config: z
      .union([SimulationScenarioConfigSchema, z.null()])
      .meta({
        description:
          'Configuration for this scenario simulation. Determines which granular flow is simulated and what entities are used to populate webhook payloads with.',
      }),
    last_run_at: z
      .union([TimestampSchema, z.null()])
      .meta({
        description:
          'RFC 3339 datetime string of when this simulation was last run. `null` until run. Set automatically by Paddle.',
      }),
    created_at: CreatedAtSchema,
    updated_at: UpdatedAtSchema,
  })
  .meta({
    description: 'Scenario simulations play all events sent for a subscription lifecycle event.',
  })
  .meta({ ref: 'SimulationScenarioEventsModel' })

export type SimulationScenarioEventsModel = z.infer<typeof SimulationScenarioEventsModelSchema>

export const SimulationSchema = z
  .xor([SimulationStandardEventsModelSchema, SimulationScenarioEventsModelSchema])
  .meta({ description: 'Represents a simulation entity.' })
  .meta({ ref: 'Simulation' })

export type Simulation = z.infer<typeof SimulationSchema>

export const SimulationStandardEventsCreateSchema = z
  .strictObject({
    notification_setting_id: NotificationSettingIdSchema.meta({
      description:
        'Paddle ID of the notification setting where this simulation is sent, prefixed with `ntfset_`.',
    }),
    name: z.string().meta({ description: 'Name of this simulation.' }),
    type: EventTypeNameSchema.meta({
      description: 'Single event sent for this simulation, in the format `entity.event_type`.',
    }),
    payload: z
      .union([SimulationPayloadSchema, z.null()])
      .meta({
        description:
          'Simulation payload. Pass a JSON object that matches the schema for an event type to simulate a custom payload. If omitted, Paddle populates with a demo example.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents a simulation entity for a single event when creating.' })
  .meta({ ref: 'SimulationStandardEventsCreate' })

export type SimulationStandardEventsCreate = z.infer<typeof SimulationStandardEventsCreateSchema>

export const SimulationConfigSubscriptionCancellationEntitiesCreateSchema = z
  .strictObject({
    subscription_id: z
      .union([SubscriptionIdSchema, z.null()])
      .meta({
        description:
          'Paddle ID of a subscription to simulate as canceled. Adds details of that subscription to webhook payloads.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Adds details of existing Paddle entities to webhook payloads sent in the simulation.',
  })
  .meta({ ref: 'SimulationConfigSubscriptionCancellationEntitiesCreate' })

export type SimulationConfigSubscriptionCancellationEntitiesCreate = z.infer<
  typeof SimulationConfigSubscriptionCancellationEntitiesCreateSchema
>

export const SimulationConfigSubscriptionCancellationOptionsCreateSchema = z
  .strictObject({
    effective_from: SimulationConfigSubscriptionCancellationOptionsEffectiveFromSchema.default(
      'immediately',
    )
      .meta({
        description:
          'Determines which webhooks are sent based on when the subscription is paused or canceled. If omitted, defaults to `immediately`.',
      })
      .exactOptional(),
    has_past_due_transaction: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Whether a simulated subscription has a past due transaction (`true`) or not (`false`), which determines whether events occur for canceling past due transactions. If omitted, defaults to `false`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Options that determine which webhooks are sent as part of a simulation.' })
  .meta({ ref: 'SimulationConfigSubscriptionCancellationOptionsCreate' })

export type SimulationConfigSubscriptionCancellationOptionsCreate = z.infer<
  typeof SimulationConfigSubscriptionCancellationOptionsCreateSchema
>

export const SimulationConfigSubscriptionCancellationConfigCreateSchema = z
  .strictObject({
    entities: SimulationConfigSubscriptionCancellationEntitiesCreateSchema.meta({
      description:
        'Adds details of existing Paddle entities to webhook payloads sent in the simulation.',
    }).exactOptional(),
    options: SimulationConfigSubscriptionCancellationOptionsCreateSchema.meta({
      description: 'Options that determine which webhooks are sent as part of a simulation.',
    }).exactOptional(),
  })
  .meta({ description: 'Configuration for subscription canceled simulations.' })
  .meta({ ref: 'SimulationConfigSubscriptionCancellationConfigCreate' })

export type SimulationConfigSubscriptionCancellationConfigCreate = z.infer<
  typeof SimulationConfigSubscriptionCancellationConfigCreateSchema
>

export const SimulationConfigSubscriptionCancellationCreateSchema = z
  .strictObject({
    subscription_cancellation:
      SimulationConfigSubscriptionCancellationConfigCreateSchema.exactOptional(),
    subscription_creation: z.null().meta({ readOnly: true }).exactOptional(),
    subscription_pause: z.null().meta({ readOnly: true }).exactOptional(),
    subscription_renewal: z.null().meta({ readOnly: true }).exactOptional(),
    subscription_resume: z.null().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ description: 'Configuration for subscription canceled simulations.' })
  .meta({ ref: 'SimulationConfigSubscriptionCancellationCreate' })

export type SimulationConfigSubscriptionCancellationCreate = z.infer<
  typeof SimulationConfigSubscriptionCancellationCreateSchema
>

export const SimulationConfigEntitiesSubscriptionCreationNoPricesSchema = z
  .strictObject({
    customer_id: z
      .union([CustomerIdSchema, z.null()])
      .meta({ description: 'Paddle ID of a customer. Adds customer details to webhook payloads.' })
      .exactOptional(),
    address_id: z
      .union([AddressIdSchema, z.null()])
      .meta({
        description:
          'Paddle ID of an address. Adds address details to webhook payloads. Requires `customer_id`.',
      })
      .exactOptional(),
    business_id: z
      .union([BusinessIdSchema, z.null()])
      .meta({
        description:
          'Paddle ID of a business. Adds business details to webhook payloads. Requires `customer_id`.',
      })
      .exactOptional(),
    payment_method_id: z
      .union([PaymentMethodIdSchema, z.null()])
      .meta({
        description:
          'Paddle ID of a payment method. Adds payment method details to webhook payloads. Requires `customer_id`.',
      })
      .exactOptional(),
    discount_id: z
      .union([DiscountIdSchema, z.null()])
      .meta({
        description: 'Paddle ID of an existing discount to apply to the simulated subscription.',
      })
      .exactOptional(),
    items: z
      .null()
      .meta({
        description:
          'Items for the simulated subscription. Only existing products and prices can be simulated. Non-catalog items are not supported',
      })
      .exactOptional(),
    transaction_id: z
      .null()
      .meta({
        description:
          'Paddle ID of an existing transaction. Simulates passing a transaction ID to Paddle.js.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Configuration resources for subscription creation simulations' })
  .meta({ ref: 'SimulationConfigEntitiesSubscriptionCreationNoPrices' })

export type SimulationConfigEntitiesSubscriptionCreationNoPrices = z.infer<
  typeof SimulationConfigEntitiesSubscriptionCreationNoPricesSchema
>

export const SubscriptionItemCreateWithPriceIdSchema = z
  .object({
    quantity: z
      .int()
      .min(1)
      .meta({ description: 'Quantity to bill for.', examples: [5] }),
    price_id: PriceIdSchema.meta({
      description: 'Paddle ID of an an existing catalog price to bill for.',
    }),
  })
  .meta({ ref: 'SubscriptionItemCreateWithPriceId' })

export type SubscriptionItemCreateWithPriceId = z.infer<
  typeof SubscriptionItemCreateWithPriceIdSchema
>

export const SimulationConfigEntitiesSubscriptionCreationItemsSchema = z
  .strictObject({
    customer_id: z
      .union([CustomerIdSchema, z.null()])
      .meta({ description: 'Paddle ID of a customer. Adds customer details to webhook payloads.' })
      .exactOptional(),
    address_id: z
      .union([AddressIdSchema, z.null()])
      .meta({
        description:
          'Paddle ID of an address. Adds address details to webhook payloads. Requires `customer_id`.',
      })
      .exactOptional(),
    business_id: z
      .union([BusinessIdSchema, z.null()])
      .meta({
        description:
          'Paddle ID of a business. Adds business details to webhook payloads. Requires `customer_id`.',
      })
      .exactOptional(),
    payment_method_id: z
      .union([PaymentMethodIdSchema, z.null()])
      .meta({
        description:
          'Paddle ID of a payment method. Adds payment method details to webhook payloads. Requires `customer_id`.',
      })
      .exactOptional(),
    discount_id: z
      .union([DiscountIdSchema, z.null()])
      .meta({
        description:
          'Paddle ID of a discount. Adds discount details (including price calculations) to webhook payloads. Requires `items` or `transaction_id` for the discount to be applied.',
      })
      .exactOptional(),
    items: z
      .array(SubscriptionItemCreateWithPriceIdSchema)
      .min(1)
      .max(100)
      .meta({
        description:
          "Items to include on the simulated subscription. Only existing products and prices can be simulated. Non-catalog items aren't supported. At least one recurring price must be provided.",
      })
      .exactOptional(),
    transaction_id: z
      .null()
      .meta({
        description:
          'Paddle ID of an existing transaction. Simulates passing a transaction ID to Paddle.js.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Configuration resources for subscription creation simulations with items' })
  .meta({ ref: 'SimulationConfigEntitiesSubscriptionCreationItems' })

export type SimulationConfigEntitiesSubscriptionCreationItems = z.infer<
  typeof SimulationConfigEntitiesSubscriptionCreationItemsSchema
>

export const SimulationConfigEntitiesSubscriptionCreationTransactionSchema = z
  .strictObject({
    customer_id: z
      .union([CustomerIdSchema, z.null()])
      .meta({ description: 'Paddle ID of a customer. Adds customer details to webhook payloads.' })
      .exactOptional(),
    address_id: z
      .union([AddressIdSchema, z.null()])
      .meta({
        description:
          'Paddle ID of an address. Adds address details to webhook payloads. Requires `customer_id`.',
      })
      .exactOptional(),
    business_id: z
      .union([BusinessIdSchema, z.null()])
      .meta({
        description:
          'Paddle ID of a business. Adds business details to webhook payloads. Requires `customer_id`.',
      })
      .exactOptional(),
    payment_method_id: z
      .union([PaymentMethodIdSchema, z.null()])
      .meta({
        description:
          'Paddle ID of a payment method. Adds payment method details to webhook payloads. Requires `customer_id`.',
      })
      .exactOptional(),
    discount_id: z
      .union([DiscountIdSchema, z.null()])
      .meta({
        description:
          'Paddle ID of a discount. Adds discount details (including price calculations) to webhook payloads. Requires `items` or `transaction_id` for the discount to be applied.',
      })
      .exactOptional(),
    transaction_id: TransactionIdSchema.meta({
      description: 'Paddle ID of a transaction. Bases the subscription from this transaction.',
    }).exactOptional(),
    items: z
      .null()
      .meta({
        description:
          "Items to include on the simulated subscription. Only existing products and prices can be simulated. Non-catalog items aren't supported. At least one recurring price must be provided.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Configuration resources for subscription creation simulations with existing transaction',
  })
  .meta({ ref: 'SimulationConfigEntitiesSubscriptionCreationTransaction' })

export type SimulationConfigEntitiesSubscriptionCreationTransaction = z.infer<
  typeof SimulationConfigEntitiesSubscriptionCreationTransactionSchema
>

export const SimulationConfigSubscriptionCreationOptionsCreateSchema = z
  .strictObject({
    customer_simulated_as:
      SimulationConfigSubscriptionCreationOptionsCustomerSimulatedAsSchema.default('new')
        .meta({
          description:
            "Determines which webhooks are sent based on whether a new or existing customer subscribes, and how their details are entered if they're an existing customer. If omitted, defaults to `new`.",
        })
        .exactOptional(),
    business_simulated_as:
      SimulationConfigSubscriptionCreationOptionsBusinessSimulatedAsSchema.default('not_provided')
        .meta({
          description:
            'Determines which webhooks are sent based on whether a new, existing, or no business was provided. If omitted, defaults to `not_provided`.',
        })
        .exactOptional(),
    discount_simulated_as:
      SimulationConfigSubscriptionCreationOptionsDiscountSimulatedAsSchema.default('not_provided')
        .meta({
          description:
            "Determines which webhooks are sent based on whether a discount is used and how it's entered. If omitted, defaults to `not_provided`.",
        })
        .exactOptional(),
  })
  .meta({ description: 'Options to configure subscription creation simulations.' })
  .meta({ ref: 'SimulationConfigSubscriptionCreationOptionsCreate' })

export type SimulationConfigSubscriptionCreationOptionsCreate = z.infer<
  typeof SimulationConfigSubscriptionCreationOptionsCreateSchema
>

export const SimulationConfigSubscriptionCreationCreateSubscriptionCreationSchema = z
  .strictObject({
    entities: z
      .union([
        SimulationConfigEntitiesSubscriptionCreationNoPricesSchema,
        SimulationConfigEntitiesSubscriptionCreationItemsSchema,
        SimulationConfigEntitiesSubscriptionCreationTransactionSchema,
      ])
      .meta({
        description:
          'Adds details of existing Paddle entities to webhook payloads sent in the simulation.',
      })
      .exactOptional(),
    options: SimulationConfigSubscriptionCreationOptionsCreateSchema.meta({
      description: 'Options that determine which webhooks are sent as part of a simulation.',
    }).exactOptional(),
  })
  .meta({ description: 'Configuration for subscription creation simulations.' })
  .meta({ ref: 'SimulationConfigSubscriptionCreationCreateSubscriptionCreation' })

export type SimulationConfigSubscriptionCreationCreateSubscriptionCreation = z.infer<
  typeof SimulationConfigSubscriptionCreationCreateSubscriptionCreationSchema
>

export const SimulationConfigSubscriptionCreationCreateSchema = z
  .strictObject({
    subscription_creation:
      SimulationConfigSubscriptionCreationCreateSubscriptionCreationSchema.meta({
        description: 'Configuration for subscription creation simulations.',
      }).exactOptional(),
    subscription_cancellation: z.null().meta({ readOnly: true }).exactOptional(),
    subscription_pause: z.null().meta({ readOnly: true }).exactOptional(),
    subscription_renewal: z.null().meta({ readOnly: true }).exactOptional(),
    subscription_resume: z.null().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ description: 'Configuration for subscription creation simulations.' })
  .meta({ ref: 'SimulationConfigSubscriptionCreationCreate' })

export type SimulationConfigSubscriptionCreationCreate = z.infer<
  typeof SimulationConfigSubscriptionCreationCreateSchema
>

export const SimulationConfigSubscriptionPauseEntitiesConfigCreateSchema = z
  .strictObject({
    subscription_id: z
      .union([SubscriptionIdSchema, z.null()])
      .meta({
        description:
          'Paddle ID of a subscription to simulate as paused. Adds details of that subscription to webhook payloads.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Adds details of existing Paddle entities to webhook payloads sent in the simulation.',
  })
  .meta({ ref: 'SimulationConfigSubscriptionPauseEntitiesConfigCreate' })

export type SimulationConfigSubscriptionPauseEntitiesConfigCreate = z.infer<
  typeof SimulationConfigSubscriptionPauseEntitiesConfigCreateSchema
>

export const SimulationConfigSubscriptionPauseOptionsConfigCreateSchema = z
  .strictObject({
    effective_from: SimulationConfigSubscriptionPauseOptionsEffectiveFromSchema.default(
      'immediately',
    )
      .meta({
        description:
          'Determines which webhooks are sent based on when the subscription is paused or canceled. If omitted, defaults to `immediately`.',
      })
      .exactOptional(),
    has_past_due_transaction: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Whether a simulated subscription has a past due transaction (`true`) or not (`false`), which determines whether events occur for canceling past due transactions. If omitted, defaults to `false`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Options that determine which webhooks are sent as part of a simulation.' })
  .meta({ ref: 'SimulationConfigSubscriptionPauseOptionsConfigCreate' })

export type SimulationConfigSubscriptionPauseOptionsConfigCreate = z.infer<
  typeof SimulationConfigSubscriptionPauseOptionsConfigCreateSchema
>

export const SimulationConfigSubscriptionPauseConfigCreateSchema = z
  .strictObject({
    entities: SimulationConfigSubscriptionPauseEntitiesConfigCreateSchema.meta({
      description:
        'Adds details of existing Paddle entities to webhook payloads sent in the simulation.',
    }).exactOptional(),
    options: SimulationConfigSubscriptionPauseOptionsConfigCreateSchema.meta({
      description: 'Options that determine which webhooks are sent as part of a simulation.',
    }).exactOptional(),
  })
  .meta({ description: 'Configuration for subscription paused simulations.' })
  .meta({ ref: 'SimulationConfigSubscriptionPauseConfigCreate' })

export type SimulationConfigSubscriptionPauseConfigCreate = z.infer<
  typeof SimulationConfigSubscriptionPauseConfigCreateSchema
>

export const SimulationConfigSubscriptionPauseCreateSchema = z
  .strictObject({
    subscription_pause: SimulationConfigSubscriptionPauseConfigCreateSchema.exactOptional(),
    subscription_cancellation: z.null().meta({ readOnly: true }).exactOptional(),
    subscription_creation: z.null().meta({ readOnly: true }).exactOptional(),
    subscription_renewal: z.null().meta({ readOnly: true }).exactOptional(),
    subscription_resume: z.null().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ description: 'Configuration for subscription paused simulations.' })
  .meta({ ref: 'SimulationConfigSubscriptionPauseCreate' })

export type SimulationConfigSubscriptionPauseCreate = z.infer<
  typeof SimulationConfigSubscriptionPauseCreateSchema
>

export const SimulationConfigSubscriptionRenewalCreateSubscriptionRenewalEntitiesSchema = z
  .strictObject({
    subscription_id: z
      .union([SubscriptionIdSchema, z.null()])
      .meta({
        description:
          'Paddle ID of a subscription to simulate as renewed. Adds details of that subscription to webhook payloads.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Adds details of existing Paddle entities to webhook payloads sent in the simulation.',
  })
  .meta({ ref: 'SimulationConfigSubscriptionRenewalCreateSubscriptionRenewalEntities' })

export type SimulationConfigSubscriptionRenewalCreateSubscriptionRenewalEntities = z.infer<
  typeof SimulationConfigSubscriptionRenewalCreateSubscriptionRenewalEntitiesSchema
>

export const SimulationConfigOptionsPaymentSuccessPaymentOutcomeSchema = z
  .literal('success')
  .meta({ ref: 'SimulationConfigOptionsPaymentSuccessPaymentOutcome' })

export type SimulationConfigOptionsPaymentSuccessPaymentOutcome = z.infer<
  typeof SimulationConfigOptionsPaymentSuccessPaymentOutcomeSchema
>

export const SimulationConfigOptionsPaymentSuccessSchema = z
  .strictObject({
    payment_outcome: SimulationConfigOptionsPaymentSuccessPaymentOutcomeSchema.default('success')
      .meta({
        description:
          'Determines which webhooks are sent based on the outcome of the payment. If omitted, defaults to `success`.',
      })
      .exactOptional(),
    dunning_exhausted_action: z
      .null()
      .meta({
        description:
          'Determines which webhooks are sent based on what happens to the subscription when payment recovery attempts are exhausted. Only applies when `payment_outcome` is `failed`. If omitted, defaults to `null`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Options for when the payment outcome is successful.' })
  .meta({ ref: 'SimulationConfigOptionsPaymentSuccess' })

export type SimulationConfigOptionsPaymentSuccess = z.infer<
  typeof SimulationConfigOptionsPaymentSuccessSchema
>

export const SimulationConfigOptionsPaymentFailedPaymentOutcomeSchema = z
  .literal('failed')
  .meta({ ref: 'SimulationConfigOptionsPaymentFailedPaymentOutcome' })

export type SimulationConfigOptionsPaymentFailedPaymentOutcome = z.infer<
  typeof SimulationConfigOptionsPaymentFailedPaymentOutcomeSchema
>

export const SimulationConfigOptionsPaymentFailedDunningExhaustedActionSchema = z
  .enum(['subscription_paused', 'subscription_canceled'])
  .meta({ ref: 'SimulationConfigOptionsPaymentFailedDunningExhaustedAction' })

export type SimulationConfigOptionsPaymentFailedDunningExhaustedAction = z.infer<
  typeof SimulationConfigOptionsPaymentFailedDunningExhaustedActionSchema
>

export const SimulationConfigOptionsPaymentFailedSchema = z
  .strictObject({
    payment_outcome: SimulationConfigOptionsPaymentFailedPaymentOutcomeSchema.meta({
      description:
        'Determines which webhooks are sent based on the outcome of the payment. If omitted, defaults to `success`.',
    }).exactOptional(),
    dunning_exhausted_action:
      SimulationConfigOptionsPaymentFailedDunningExhaustedActionSchema.default(
        'subscription_canceled',
      )
        .meta({
          description:
            'Determines which webhooks are sent based on what happens to the subscription when payment recovery attempts are exhausted. If omitted, defaults to `subscription_canceled`.',
        })
        .exactOptional(),
  })
  .meta({ description: 'Options for when the payment outcome is failed.' })
  .meta({ ref: 'SimulationConfigOptionsPaymentFailed' })

export type SimulationConfigOptionsPaymentFailed = z.infer<
  typeof SimulationConfigOptionsPaymentFailedSchema
>

export const SimulationConfigOptionsPaymentRecoveredExistingPaymentOutcomeSchema = z
  .literal('recovered_existing_payment_method')
  .meta({ ref: 'SimulationConfigOptionsPaymentRecoveredExistingPaymentOutcome' })

export type SimulationConfigOptionsPaymentRecoveredExistingPaymentOutcome = z.infer<
  typeof SimulationConfigOptionsPaymentRecoveredExistingPaymentOutcomeSchema
>

export const SimulationConfigOptionsPaymentRecoveredExistingSchema = z
  .strictObject({
    payment_outcome: SimulationConfigOptionsPaymentRecoveredExistingPaymentOutcomeSchema.meta({
      description:
        'Determines which webhooks are sent based on the outcome of the payment. If omitted, defaults to `success`.',
    }).exactOptional(),
    dunning_exhausted_action: z
      .null()
      .meta({
        description:
          'Determines which webhooks are sent based on what happens to the subscription when payment recovery attempts are exhausted. Only applies when `payment_outcome` is `failed`. If omitted, defaults to `null`.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Options for when the payment is recovered from an existing payment method.',
  })
  .meta({ ref: 'SimulationConfigOptionsPaymentRecoveredExisting' })

export type SimulationConfigOptionsPaymentRecoveredExisting = z.infer<
  typeof SimulationConfigOptionsPaymentRecoveredExistingSchema
>

export const SimulationConfigOptionsPaymentRecoveredUpdatedPaymentOutcomeSchema = z
  .literal('recovered_updated_payment_method')
  .meta({ ref: 'SimulationConfigOptionsPaymentRecoveredUpdatedPaymentOutcome' })

export type SimulationConfigOptionsPaymentRecoveredUpdatedPaymentOutcome = z.infer<
  typeof SimulationConfigOptionsPaymentRecoveredUpdatedPaymentOutcomeSchema
>

export const SimulationConfigOptionsPaymentRecoveredUpdatedSchema = z
  .strictObject({
    payment_outcome: SimulationConfigOptionsPaymentRecoveredUpdatedPaymentOutcomeSchema.meta({
      description:
        'Determines which webhooks are sent based on the outcome of the payment. If omitted, defaults to `success`.',
    }).exactOptional(),
    dunning_exhausted_action: z
      .null()
      .meta({
        description:
          'Determines which webhooks are sent based on what happens to the subscription when payment recovery attempts are exhausted. Only applies when `payment_outcome` is `failed`. If omitted, defaults to `null`.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Options for when the payment is recovered from an updated payment method.',
  })
  .meta({ ref: 'SimulationConfigOptionsPaymentRecoveredUpdated' })

export type SimulationConfigOptionsPaymentRecoveredUpdated = z.infer<
  typeof SimulationConfigOptionsPaymentRecoveredUpdatedSchema
>

export const SimulationConfigSubscriptionRenewalCreateSubscriptionRenewalSchema = z
  .strictObject({
    entities: SimulationConfigSubscriptionRenewalCreateSubscriptionRenewalEntitiesSchema.meta({
      description:
        'Adds details of existing Paddle entities to webhook payloads sent in the simulation.',
    }).exactOptional(),
    options: z
      .xor([
        SimulationConfigOptionsPaymentSuccessSchema,
        SimulationConfigOptionsPaymentFailedSchema,
        SimulationConfigOptionsPaymentRecoveredExistingSchema,
        SimulationConfigOptionsPaymentRecoveredUpdatedSchema,
      ])
      .meta({
        description: 'Options that determine which webhooks are sent as part of a simulation.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Configuration for subscription renewed simulations.' })
  .meta({ ref: 'SimulationConfigSubscriptionRenewalCreateSubscriptionRenewal' })

export type SimulationConfigSubscriptionRenewalCreateSubscriptionRenewal = z.infer<
  typeof SimulationConfigSubscriptionRenewalCreateSubscriptionRenewalSchema
>

export const SimulationConfigSubscriptionRenewalCreateSchema = z
  .strictObject({
    subscription_renewal: SimulationConfigSubscriptionRenewalCreateSubscriptionRenewalSchema.meta({
      description: 'Configuration for subscription renewed simulations.',
    }).exactOptional(),
    subscription_cancellation: z.null().meta({ readOnly: true }).exactOptional(),
    subscription_creation: z.null().meta({ readOnly: true }).exactOptional(),
    subscription_pause: z.null().meta({ readOnly: true }).exactOptional(),
    subscription_resume: z.null().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ description: 'Configuration for subscription renewed simulations.' })
  .meta({ ref: 'SimulationConfigSubscriptionRenewalCreate' })

export type SimulationConfigSubscriptionRenewalCreate = z.infer<
  typeof SimulationConfigSubscriptionRenewalCreateSchema
>

export const SimulationConfigSubscriptionResumeCreateSubscriptionResumeEntitiesSchema = z
  .strictObject({
    subscription_id: z
      .union([SubscriptionIdSchema, z.null()])
      .meta({
        description:
          'Paddle ID of a subscription to simulate as resumed. Adds details of that subscription to webhook payloads.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Adds details of existing Paddle entities to webhook payloads sent in the simulation.',
  })
  .meta({ ref: 'SimulationConfigSubscriptionResumeCreateSubscriptionResumeEntities' })

export type SimulationConfigSubscriptionResumeCreateSubscriptionResumeEntities = z.infer<
  typeof SimulationConfigSubscriptionResumeCreateSubscriptionResumeEntitiesSchema
>

export const SimulationConfigSubscriptionResumeCreateSubscriptionResumeSchema = z
  .strictObject({
    entities: SimulationConfigSubscriptionResumeCreateSubscriptionResumeEntitiesSchema.meta({
      description:
        'Adds details of existing Paddle entities to webhook payloads sent in the simulation.',
    }).exactOptional(),
    options: z
      .xor([
        SimulationConfigOptionsPaymentSuccessSchema,
        SimulationConfigOptionsPaymentFailedSchema,
        SimulationConfigOptionsPaymentRecoveredExistingSchema,
        SimulationConfigOptionsPaymentRecoveredUpdatedSchema,
      ])
      .meta({
        description: 'Options that determine which webhooks are sent as part of a simulation.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Configuration for subscription resumed simulations.' })
  .meta({ ref: 'SimulationConfigSubscriptionResumeCreateSubscriptionResume' })

export type SimulationConfigSubscriptionResumeCreateSubscriptionResume = z.infer<
  typeof SimulationConfigSubscriptionResumeCreateSubscriptionResumeSchema
>

export const SimulationConfigSubscriptionResumeCreateSchema = z
  .strictObject({
    subscription_resume: SimulationConfigSubscriptionResumeCreateSubscriptionResumeSchema.meta({
      description: 'Configuration for subscription resumed simulations.',
    }).exactOptional(),
    subscription_cancellation: z.null().meta({ readOnly: true }).exactOptional(),
    subscription_creation: z.null().meta({ readOnly: true }).exactOptional(),
    subscription_pause: z.null().meta({ readOnly: true }).exactOptional(),
    subscription_renewal: z.null().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ description: 'Configuration for subscription resumed simulations.' })
  .meta({ ref: 'SimulationConfigSubscriptionResumeCreate' })

export type SimulationConfigSubscriptionResumeCreate = z.infer<
  typeof SimulationConfigSubscriptionResumeCreateSchema
>

export const SimulationScenarioCreateConfigSchema = z
  .xor([
    SimulationConfigSubscriptionCancellationCreateSchema,
    SimulationConfigSubscriptionCreationCreateSchema,
    SimulationConfigSubscriptionPauseCreateSchema,
    SimulationConfigSubscriptionRenewalCreateSchema,
    SimulationConfigSubscriptionResumeCreateSchema,
  ])
  .meta({
    description:
      'Configuration for this scenario simulation. Use to simulate more granular flows and populate payloads with your own entity data.',
  })
  .meta({ ref: 'SimulationScenarioCreateConfig' })

export type SimulationScenarioCreateConfig = z.infer<typeof SimulationScenarioCreateConfigSchema>

export const SimulationScenarioEventsCreateSchema = z
  .strictObject({
    notification_setting_id: NotificationSettingIdSchema.meta({
      description:
        'Paddle ID of the notification setting where this simulation is sent, prefixed with `ntfset_`.',
    }),
    name: z.string().meta({ description: 'Name of this simulation.' }),
    type: SimulationScenarioEventsTypeSchema.meta({
      description:
        'Scenario for this simulation. Scenario simulations play all events sent for a subscription lifecycle event.',
    }),
    config: SimulationScenarioCreateConfigSchema.meta({
      description:
        'Configuration for this scenario simulation. Use to simulate more granular flows and populate payloads with your own entity data. If omitted, Paddle simulates the default scenario flow and populates payloads with demo examples.',
    }).exactOptional(),
  })
  .meta({ description: 'Represents a simulation entity for a scenario when creating.' })
  .meta({ ref: 'SimulationScenarioEventsCreate' })

export type SimulationScenarioEventsCreate = z.infer<typeof SimulationScenarioEventsCreateSchema>

export const SimulationCreateSchema = z
  .xor([SimulationStandardEventsCreateSchema, SimulationScenarioEventsCreateSchema])
  .meta({ description: 'Represents a simulation entity when creating.' })
  .meta({ ref: 'SimulationCreate' })

export type SimulationCreate = z.infer<typeof SimulationCreateSchema>

export const SimulationStandardEventsUpdateSchema = z
  .strictObject({
    notification_setting_id: NotificationSettingIdSchema.meta({
      description:
        'Paddle ID of the notification setting where this simulation is sent, prefixed with `ntfset_`.',
    }).exactOptional(),
    name: z.string().meta({ description: 'Name of this simulation.' }).exactOptional(),
    status: StatusSchema.exactOptional(),
    type: EventTypeNameSchema.meta({
      description: 'Single event sent for this simulation, in the format `entity.event_type`.',
    }).exactOptional(),
    payload: z
      .union([SimulationPayloadSchema, z.null()])
      .meta({
        description:
          'Simulation payload. Pass a JSON object that matches the schema for an event type to simulate a custom payload. Set to `null` to clear and populate with a demo example.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents a simulation entity for a single event when updating.' })
  .meta({ ref: 'SimulationStandardEventsUpdate' })

export type SimulationStandardEventsUpdate = z.infer<typeof SimulationStandardEventsUpdateSchema>

export const SimulationScenarioEventsUpdateSchema = z
  .strictObject({
    notification_setting_id: NotificationSettingIdSchema.meta({
      description:
        'Paddle ID of the notification setting where this simulation is sent, prefixed with `ntfset_`.',
    }).exactOptional(),
    name: z.string().meta({ description: 'Name of this simulation.' }).exactOptional(),
    status: StatusSchema.exactOptional(),
    type: SimulationScenarioEventsTypeSchema.meta({
      description:
        'Scenario for this simulation. Scenario simulations play all events sent for a subscription lifecycle event.',
    }).exactOptional(),
    config: SimulationScenarioCreateConfigSchema.meta({
      description:
        'Configuration for this scenario simulation. Use to simulate more granular flows and populate payloads with your own entity data. If omitted, Paddle simulates the default scenario flow and populates payloads with demo examples.',
    }).exactOptional(),
  })
  .meta({ description: 'Represents a simulation entity for a scenario when updating.' })
  .meta({ ref: 'SimulationScenarioEventsUpdate' })

export type SimulationScenarioEventsUpdate = z.infer<typeof SimulationScenarioEventsUpdateSchema>

export const SimulationUpdateSchema = z
  .xor([SimulationStandardEventsUpdateSchema, SimulationScenarioEventsUpdateSchema])
  .meta({ description: 'Represents a simulation entity when updating.' })
  .meta({ ref: 'SimulationUpdate' })

export type SimulationUpdate = z.infer<typeof SimulationUpdateSchema>

export const SimulationsRunIncludeEnumSchema = z
  .literal('events')
  .meta({ ref: 'SimulationsRunIncludeEnum' })

export type SimulationsRunIncludeEnum = z.infer<typeof SimulationsRunIncludeEnumSchema>

export const SimulationRunIdSchema = z
  .string()
  .regex(/^ntfsimrun_[a-z\d]{26}$/)
  .meta({
    description: 'Unique Paddle ID for this simulation run, prefixed with `ntfsimrun_`.',
    examples: ['ntfsimrun_01ghbkd0frb9k95cnhwd1bxpvk'],
    readOnly: true,
  })
  .meta({ ref: 'SimulationRunId' })

export type SimulationRunId = z.infer<typeof SimulationRunIdSchema>

export const SimulationRunStatusSchema = z
  .enum(['pending', 'completed', 'canceled'])
  .meta({ description: 'Status of this simulation run.', readOnly: true })
  .meta({ ref: 'SimulationRunStatus' })

export type SimulationRunStatus = z.infer<typeof SimulationRunStatusSchema>

export const SimulationEventIdSchema = z
  .string()
  .regex(/^ntfsimevt_[a-z\d]{26}$/)
  .meta({
    description: 'Unique Paddle ID for this simulation event, prefixed with `ntfsimevt_`.',
    examples: ['ntfsimevt_01hvg8ykjrcdr4jvv9rqcbkhfa'],
    readOnly: true,
  })
  .meta({ ref: 'SimulationEventId' })

export type SimulationEventId = z.infer<typeof SimulationEventIdSchema>

export const SimulationEventStatusSchema = z
  .enum(['pending', 'success', 'failed', 'aborted'])
  .meta({ description: 'Status of this simulation run log.' })
  .meta({ ref: 'SimulationEventStatus' })

export type SimulationEventStatus = z.infer<typeof SimulationEventStatusSchema>

export const SimulationEventRequestSchema = z
  .object({
    body: z.string().meta({ description: 'Request body sent by Paddle.', readOnly: true }),
  })
  .meta({ description: 'Information about the request. Sent by Paddle as part of the simulation.' })
  .meta({ ref: 'SimulationEventRequest' })

export type SimulationEventRequest = z.infer<typeof SimulationEventRequestSchema>

export const SimulationEventResponseSchema = z
  .object({
    body: z
      .string()
      .meta({
        description:
          'Response body sent by the responding server. May be empty for success responses.',
        readOnly: true,
      }),
    status_code: z
      .number()
      .meta({ description: 'HTTP status code sent by the responding server.', readOnly: true }),
  })
  .meta({
    description:
      'Information about the response. Sent by the responding server for the notification setting.',
  })
  .meta({ ref: 'SimulationEventResponse' })

export type SimulationEventResponse = z.infer<typeof SimulationEventResponseSchema>

export const SimulationEventSchema = z
  .object({
    id: SimulationEventIdSchema.meta({ readOnly: true }),
    status: SimulationEventStatusSchema.meta({ readOnly: true }),
    event_type: EventTypeNameSchema.meta({ readOnly: true }),
    payload: SimulationPayloadSchema.meta({
      description:
        'Simulation payload. Pass a JSON object that matches the schema for an event type to simulate a custom payload. If omitted, Paddle populates with a demo example.',
      readOnly: true,
    }),
    request: z
      .union([SimulationEventRequestSchema, z.null()])
      .meta({
        description: 'Information about the request. Sent by Paddle as part of the simulation.',
      }),
    response: z
      .union([SimulationEventResponseSchema, z.null()])
      .meta({
        description:
          'Information about the response. Sent by the responding server for the notification setting.',
      }),
    created_at: CreatedAtSchema.meta({ readOnly: true }),
    updated_at: UpdatedAtSchema.meta({ readOnly: true }),
  })
  .meta({ description: 'Represents a simulation event.' })
  .meta({ ref: 'SimulationEvent' })

export type SimulationEvent = z.infer<typeof SimulationEventSchema>

export const SimulationRunSingleEventIncludesModelSchema = z
  .object({
    id: SimulationRunIdSchema.meta({ readOnly: true }),
    status: SimulationRunStatusSchema,
    created_at: CreatedAtSchema.meta({ readOnly: true }),
    updated_at: UpdatedAtSchema.meta({ readOnly: true }),
    type: EventTypeNameSchema.meta({
      description: 'Single event sent for this simulation, in the format `entity.event_type`.',
    }),
    events: z
      .array(SimulationEventSchema)
      .meta({
        description:
          'Events associated with this simulation run. Paddle creates a list of events for each simulation runs. Returned when the\n`include` parameter is used with the `events` value.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Single event simulations play a single event.' })
  .meta({ ref: 'SimulationRunSingleEventIncludesModel' })

export type SimulationRunSingleEventIncludesModel = z.infer<
  typeof SimulationRunSingleEventIncludesModelSchema
>

export const SimulationRunScenarioIncludesModelSchema = z
  .object({
    id: SimulationRunIdSchema.meta({ readOnly: true }),
    status: SimulationRunStatusSchema,
    created_at: CreatedAtSchema.meta({ readOnly: true }),
    updated_at: UpdatedAtSchema.meta({ readOnly: true }),
    type: SimulationScenarioEventsTypeSchema.meta({
      description:
        'Scenario for this simulation. Scenario simulations play all events sent for a subscription lifecycle event.',
    }),
    events: z
      .array(SimulationEventSchema)
      .meta({
        description:
          'Events associated with this simulation run. Paddle creates a list of events for each simulation runs. Returned when the\n`include` parameter is used with the `events` value.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Scenario simulations play all events sent for a subscription lifecycle event.',
  })
  .meta({ ref: 'SimulationRunScenarioIncludesModel' })

export type SimulationRunScenarioIncludesModel = z.infer<
  typeof SimulationRunScenarioIncludesModelSchema
>

export const SimulationRunIncludesSchema = z
  .xor([SimulationRunSingleEventIncludesModelSchema, SimulationRunScenarioIncludesModelSchema])
  .meta({ description: 'Represents a simulation run entity.' })
  .meta({ ref: 'SimulationRunIncludes' })

export type SimulationRunIncludes = z.infer<typeof SimulationRunIncludesSchema>

export const SimulationRunSingleEventModelSchema = z
  .object({
    id: SimulationRunIdSchema.meta({ readOnly: true }),
    status: SimulationRunStatusSchema,
    created_at: CreatedAtSchema.meta({ readOnly: true }),
    updated_at: UpdatedAtSchema.meta({ readOnly: true }),
    type: EventTypeNameSchema.meta({
      description: 'Single event sent for this simulation, in the format `entity.event_type`.',
    }),
  })
  .meta({ description: 'Single event simulations play a single event.' })
  .meta({ ref: 'SimulationRunSingleEventModel' })

export type SimulationRunSingleEventModel = z.infer<typeof SimulationRunSingleEventModelSchema>

export const SimulationRunScenarioModelSchema = z
  .object({
    id: SimulationRunIdSchema.meta({ readOnly: true }),
    status: SimulationRunStatusSchema,
    created_at: CreatedAtSchema.meta({ readOnly: true }),
    updated_at: UpdatedAtSchema.meta({ readOnly: true }),
    type: SimulationScenarioEventsTypeSchema.meta({
      description:
        'Scenario for this simulation. Scenario simulations play all events sent for a subscription lifecycle event.',
    }),
  })
  .meta({
    description: 'Scenario simulations play all events sent for a subscription lifecycle event.',
  })
  .meta({ ref: 'SimulationRunScenarioModel' })

export type SimulationRunScenarioModel = z.infer<typeof SimulationRunScenarioModelSchema>

export const SimulationRunSchema = z
  .xor([SimulationRunSingleEventModelSchema, SimulationRunScenarioModelSchema])
  .meta({ description: 'Represents a simulation run entity.' })
  .meta({ ref: 'SimulationRun' })

export type SimulationRun = z.infer<typeof SimulationRunSchema>

export const StatementDescriptorSettingsUpdateSchema = z
  .object({ name: StatementDescriptorNameSchema.exactOptional() })
  .meta({
    description:
      'Represents the statement descriptor settings for your account when updating them.',
  })
  .meta({ ref: 'StatementDescriptorSettingsUpdate' })

export type StatementDescriptorSettingsUpdate = z.infer<
  typeof StatementDescriptorSettingsUpdateSchema
>

export const SubscriptionHistoryActionQuerySchema = z
  .enum([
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
  ])
  .meta({ description: 'Used to filter subscription history entries by action type.' })
  .meta({ ref: 'SubscriptionHistoryActionQuery' })

export type SubscriptionHistoryActionQuery = z.infer<typeof SubscriptionHistoryActionQuerySchema>

export const SubscriptionHistorySourceQuerySchema = z
  .enum([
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
  .meta({ ref: 'SubscriptionHistorySourceQuery' })

export type SubscriptionHistorySourceQuery = z.infer<typeof SubscriptionHistorySourceQuerySchema>

export const SubscriptionHistoryActorTypeQuerySchema = z
  .enum(['customer', 'user', 'api_key', 'paddle_staff', 'publisher', 'system'])
  .meta({ ref: 'SubscriptionHistoryActorTypeQuery' })

export type SubscriptionHistoryActorTypeQuery = z.infer<
  typeof SubscriptionHistoryActorTypeQuerySchema
>

export const SubscriptionHistoryReasonQuerySchema = z
  .enum([
    'cardless_trial_ended',
    'import_issue',
    'missing_consent',
    'seller_request',
    'customer_request',
    'chargeback',
    'eu_withdrawal',
  ])
  .meta({ ref: 'SubscriptionHistoryReasonQuery' })

export type SubscriptionHistoryReasonQuery = z.infer<typeof SubscriptionHistoryReasonQuerySchema>

export const SubscriptionHistoryIdSchema = z
  .string()
  .regex(/^subhis_[a-z\d]{26}$/)
  .meta({
    description: 'Unique Paddle ID for this subscription history entry, prefixed with `subhis_`.',
    examples: ['subhis_01kagxfkdpvsdvnm7xw4avwvsp'],
  })
  .meta({ ref: 'SubscriptionHistoryId' })

export type SubscriptionHistoryId = z.infer<typeof SubscriptionHistoryIdSchema>

export const SubscriptionHistoryGroupIdSchema = z
  .string()
  .regex(/^subhisgrp_[a-z\d]{26}$/)
  .meta({
    description:
      'Unique Paddle ID for this subscription history group. History entries that occurred at the same time, as part of the same request, share the same group ID. Prefixed with `subhisgrp_`.',
    examples: ['subhisgrp_01kagxffkcme9fhd6srqgkmssd'],
  })
  .meta({ ref: 'SubscriptionHistoryGroupId' })

export type SubscriptionHistoryGroupId = z.infer<typeof SubscriptionHistoryGroupIdSchema>

export const ActionSourceSchema = z
  .enum([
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
  .meta({ description: 'Where the entry originated from.' })
  .meta({ ref: 'ActionSource' })

export type ActionSource = z.infer<typeof ActionSourceSchema>

export const ActorTypeSchema = z
  .enum(['customer', 'user', 'api_key', 'paddle_staff', 'publisher', 'system'])
  .meta({ description: 'The type of actor that performed this action.' })
  .meta({ ref: 'ActorType' })

export type ActorType = z.infer<typeof ActorTypeSchema>

export const ActorSchema = z
  .object({
    type: ActorTypeSchema.meta({ description: 'The type of actor that performed this action.' }),
    id: z
      .union([z.string(), z.null()])
      .meta({
        description:
          "The ID of the actor in relation to the `type`. `null` where the type of actor doesn't have an ID.",
      }),
  })
  .meta({ description: 'Details about the actor that performed an action.' })
  .meta({ ref: 'Actor' })

export type Actor = z.infer<typeof ActorSchema>

export const SubscriptionHistoryReasonEnumSchema = z
  .enum([
    'cardless_trial_ended',
    'import_issue',
    'missing_consent',
    'seller_request',
    'customer_request',
    'chargeback',
    'eu_withdrawal',
  ])
  .meta({ description: 'Why the entry was created. Only applicable to certain actions.' })
  .meta({ ref: 'SubscriptionHistoryReasonEnum' })

export type SubscriptionHistoryReasonEnum = z.infer<typeof SubscriptionHistoryReasonEnumSchema>

export const SubscriptionHistoryReasonSchema = z
  .union([SubscriptionHistoryReasonEnumSchema, z.null()])
  .meta({
    description: 'Why the entry was created. Only applicable to certain actions; `null` otherwise.',
  })
  .meta({ ref: 'SubscriptionHistoryReason' })

export type SubscriptionHistoryReason = z.infer<typeof SubscriptionHistoryReasonSchema>

export const StatusSubscriptionSchema = z
  .enum(['active', 'canceled', 'past_due', 'paused', 'trialing'])
  .meta({
    description:
      'Status of this subscription. Set automatically by Paddle. Use the pause subscription or cancel subscription operations to change.',
    readOnly: true,
  })
  .meta({ ref: 'StatusSubscription' })

export type StatusSubscription = z.infer<typeof StatusSubscriptionSchema>

export const SubscriptionHistoryDetailSubscriptionActivatedSchema = z
  .object({
    action: z
      .literal('subscription_activated')
      .meta({ description: 'What happened on the subscription.' }),
    status: StatusSubscriptionSchema.meta({
      description: 'Status of the subscription after activation.',
    }),
    first_billed_at: z
      .union([TimestampSchema, z.null()])
      .meta({
        description:
          'RFC 3339 datetime string of when the subscription was first billed. `null` when the subscription has never been billed — for example, an imported subscription recovering from `past_due`.',
      }),
    next_billed_at: z
      .union([TimestampSchema, z.null()])
      .meta({
        description:
          'RFC 3339 datetime string of when the subscription was next scheduled to be billed at the time of activation. `null` when the subscription has no next billing date — for example, a recovered `past_due` subscription that is scheduled to cancel or pause.',
      }),
    current_billing_period: TimePeriodSchema.meta({
      description: 'Billing period of the subscription at the time of activation.',
    }),
    transaction_id: TransactionIdSchema.meta({
      description:
        'Paddle ID of the transaction that activated the subscription, prefixed with `txn_`.',
    }),
  })
  .meta({ description: 'Details specific to `subscription_activated` actions.' })
  .meta({ ref: 'SubscriptionHistoryDetailSubscriptionActivated' })

export type SubscriptionHistoryDetailSubscriptionActivated = z.infer<
  typeof SubscriptionHistoryDetailSubscriptionActivatedSchema
>

export const SubscriptionHistoryDetailSubscriptionAddressUpdatedSchema = z
  .object({
    action: z
      .literal('subscription_address_updated')
      .meta({ description: 'What happened on the subscription.' }),
    address: AddressSchema.meta({
      description:
        'Updated address against the subscription. This is what the address was changed to.',
    }),
  })
  .meta({ description: 'Details specific to `subscription_address_updated` actions.' })
  .meta({ ref: 'SubscriptionHistoryDetailSubscriptionAddressUpdated' })

export type SubscriptionHistoryDetailSubscriptionAddressUpdated = z.infer<
  typeof SubscriptionHistoryDetailSubscriptionAddressUpdatedSchema
>

export const SubscriptionHistoryDetailSubscriptionBillingCycleUpdatedSchema = z
  .object({
    action: z
      .literal('subscription_billing_cycle_updated')
      .meta({ description: 'What happened on the subscription.' }),
    billing_cycle: DurationSchema.meta({
      description:
        'Updated billing cycle of the subscription. This is what the billing cycle was changed to.',
    }),
    current_billing_period: TimePeriodSchema.meta({
      description: 'Billing period of the subscription after the billing cycle was updated.',
    }),
    next_billed_at: z
      .union([TimestampSchema, z.null()])
      .meta({
        description:
          'RFC 3339 datetime string of when the subscription was next scheduled to be billed after the billing cycle was updated. `null` if the subscription has no next billing date (for example, paused without a scheduled resume).',
      }),
  })
  .meta({ description: 'Details specific to `subscription_billing_cycle_updated` actions.' })
  .meta({ ref: 'SubscriptionHistoryDetailSubscriptionBillingCycleUpdated' })

export type SubscriptionHistoryDetailSubscriptionBillingCycleUpdated = z.infer<
  typeof SubscriptionHistoryDetailSubscriptionBillingCycleUpdatedSchema
>

export const SubscriptionUpdateProrationBillingModeSchema = z
  .enum([
    'prorated_immediately',
    'prorated_next_billing_period',
    'full_immediately',
    'full_next_billing_period',
    'do_not_bill',
  ])
  .meta({
    description:
      'How Paddle should handle proration calculation for changes made to a subscription or its items. Required when making\nchanges that impact billing.\n\nFor automatically-collected subscriptions, responses may take longer than usual if a proration billing mode that\ncollects for payment immediately is used.',
  })
  .meta({ ref: 'SubscriptionUpdateProrationBillingMode' })

export type SubscriptionUpdateProrationBillingMode = z.infer<
  typeof SubscriptionUpdateProrationBillingModeSchema
>

export const SubscriptionHistoryDetailSubscriptionBillingDateUpdatedSchema = z
  .object({
    action: z
      .literal('subscription_billing_date_updated')
      .meta({ description: 'What happened on the subscription.' }),
    next_billed_at: z
      .union([TimestampSchema, z.null()])
      .meta({
        description:
          'RFC 3339 datetime string of the updated billing date. `null` when the subscription has no upcoming billing date, for example when a scheduled pause or cancellation means it will not be billed again.',
      }),
    current_billing_period: TimePeriodSchema.meta({
      description: 'Billing period of the subscription after the billing date was updated.',
    }),
    transaction_id: z
      .union([TransactionIdSchema, z.null()])
      .meta({
        description:
          'Paddle ID of the transaction created as a result of the billing date change, prefixed with `txn_`. `null` if no transaction was created.',
      }),
    proration_billing_mode: SubscriptionUpdateProrationBillingModeSchema.meta({
      description: 'How proration was calculated for this billing date change.',
    }),
  })
  .meta({ description: 'Details specific to `subscription_billing_date_updated` actions.' })
  .meta({ ref: 'SubscriptionHistoryDetailSubscriptionBillingDateUpdated' })

export type SubscriptionHistoryDetailSubscriptionBillingDateUpdated = z.infer<
  typeof SubscriptionHistoryDetailSubscriptionBillingDateUpdatedSchema
>

export const SubscriptionHistoryDetailSubscriptionBillingDetailsUpdatedSchema = z
  .object({
    action: z
      .literal('subscription_billing_details_updated')
      .meta({ description: 'What happened on the subscription.' }),
    billing_details: BillingDetailsSchema.meta({
      description:
        'Updated billing details on the subscription. This is what the billing details were changed to.',
    }),
  })
  .meta({ description: 'Details specific to `subscription_billing_details_updated` actions.' })
  .meta({ ref: 'SubscriptionHistoryDetailSubscriptionBillingDetailsUpdated' })

export type SubscriptionHistoryDetailSubscriptionBillingDetailsUpdated = z.infer<
  typeof SubscriptionHistoryDetailSubscriptionBillingDetailsUpdatedSchema
>

export const SubscriptionHistoryDetailSubscriptionBusinessAddedSchema = z
  .object({
    action: z
      .literal('subscription_business_added')
      .meta({ description: 'What happened on the subscription.' }),
    business: BusinessSchema.meta({ description: 'New business on the subscription.' }),
  })
  .meta({ description: 'Details specific to `subscription_business_added` actions.' })
  .meta({ ref: 'SubscriptionHistoryDetailSubscriptionBusinessAdded' })

export type SubscriptionHistoryDetailSubscriptionBusinessAdded = z.infer<
  typeof SubscriptionHistoryDetailSubscriptionBusinessAddedSchema
>

export const SubscriptionHistoryDetailSubscriptionBusinessRemovedSchema = z
  .object({
    action: z
      .literal('subscription_business_removed')
      .meta({ description: 'What happened on the subscription.' }),
    business: BusinessSchema.meta({
      description: 'Business that was removed from the subscription.',
    }),
  })
  .meta({ description: 'Details specific to `subscription_business_removed` actions.' })
  .meta({ ref: 'SubscriptionHistoryDetailSubscriptionBusinessRemoved' })

export type SubscriptionHistoryDetailSubscriptionBusinessRemoved = z.infer<
  typeof SubscriptionHistoryDetailSubscriptionBusinessRemovedSchema
>

export const SubscriptionHistoryDetailSubscriptionBusinessUpdatedSchema = z
  .object({
    action: z
      .literal('subscription_business_updated')
      .meta({ description: 'What happened on the subscription.' }),
    business: BusinessSchema.meta({
      description:
        'Updated business on the subscription. This is what the business was changed to.',
    }),
  })
  .meta({ description: 'Details specific to `subscription_business_updated` actions.' })
  .meta({ ref: 'SubscriptionHistoryDetailSubscriptionBusinessUpdated' })

export type SubscriptionHistoryDetailSubscriptionBusinessUpdated = z.infer<
  typeof SubscriptionHistoryDetailSubscriptionBusinessUpdatedSchema
>

export const SubscriptionHistoryCanceledEffectiveFromSchema = z
  .enum(['immediately', 'next_billing_period'])
  .meta({ description: 'When the subscription cancellation took effect.' })
  .meta({ ref: 'SubscriptionHistoryCanceledEffectiveFrom' })

export type SubscriptionHistoryCanceledEffectiveFrom = z.infer<
  typeof SubscriptionHistoryCanceledEffectiveFromSchema
>

export const SubscriptionHistoryDetailSubscriptionCanceledSchema = z
  .object({
    action: z
      .literal('subscription_canceled')
      .meta({ description: 'What happened on the subscription.' }),
    effective_from: z
      .union([SubscriptionHistoryCanceledEffectiveFromSchema, z.null()])
      .meta({
        description: 'Whether the subscription was canceled immediately, or scheduled to cancel.',
      }),
  })
  .meta({ description: 'Details specific to `subscription_canceled` actions.' })
  .meta({ ref: 'SubscriptionHistoryDetailSubscriptionCanceled' })

export type SubscriptionHistoryDetailSubscriptionCanceled = z.infer<
  typeof SubscriptionHistoryDetailSubscriptionCanceledSchema
>

export const SubscriptionHistoryDetailSubscriptionCollectionModeUpdatedSchema = z
  .object({
    action: z
      .literal('subscription_collection_mode_updated')
      .meta({ description: 'What happened on the subscription.' }),
    collection_mode: CollectionModeSchema.meta({
      description:
        'How payment is collected for this subscription. This is what the collection mode was changed to.',
    }),
  })
  .meta({ description: 'Details specific to `subscription_collection_mode_updated` actions.' })
  .meta({ ref: 'SubscriptionHistoryDetailSubscriptionCollectionModeUpdated' })

export type SubscriptionHistoryDetailSubscriptionCollectionModeUpdated = z.infer<
  typeof SubscriptionHistoryDetailSubscriptionCollectionModeUpdatedSchema
>

export const SubscriptionHistoryDetailSubscriptionConsentRequirementGrantedSchema = z
  .object({
    action: z
      .literal('subscription_consent_requirement_granted')
      .meta({ description: 'What happened on the subscription.' }),
    consent_requirement: SubscriptionConsentRequirementSchema.meta({
      description: 'Details about the consent requirement that was granted.',
    }),
  })
  .meta({ description: 'Details specific to `subscription_consent_requirement_granted` actions.' })
  .meta({ ref: 'SubscriptionHistoryDetailSubscriptionConsentRequirementGranted' })

export type SubscriptionHistoryDetailSubscriptionConsentRequirementGranted = z.infer<
  typeof SubscriptionHistoryDetailSubscriptionConsentRequirementGrantedSchema
>

export const SubscriptionHistoryDetailItemSchema = z
  .object({
    price: PriceSchema.meta({ description: 'Price on the subscription.' }),
    quantity: z
      .int()
      .meta({
        description: 'Quantity of the item on the subscription at the time of the history entry.',
      }),
  })
  .meta({
    description:
      'Represents a change to an item on the subscription at the time of a history entry.',
  })
  .meta({ ref: 'SubscriptionHistoryDetailItem' })

export type SubscriptionHistoryDetailItem = z.infer<typeof SubscriptionHistoryDetailItemSchema>

export const SubscriptionHistoryDiscountTypeSchema = z
  .enum(['recurring', 'one-off'])
  .meta({ description: 'The type of discount.' })
  .meta({ ref: 'SubscriptionHistoryDiscountType' })

export type SubscriptionHistoryDiscountType = z.infer<typeof SubscriptionHistoryDiscountTypeSchema>

export const SubscriptionHistoryDiscountSchema = z
  .object({
    discount: DiscountSchema.meta({ description: 'Discount on the subscription.' }),
    type: SubscriptionHistoryDiscountTypeSchema.meta({ description: 'The type of discount.' }),
    starts_at: TimestampSchema.meta({
      description:
        'RFC 3339 datetime string of when the discount is effective from on the subscription.',
    }),
    ends_at: z
      .union([TimestampSchema, z.null()])
      .meta({
        description:
          'RFC 3339 datetime string of when the discount stops being effective on the subscription. `null` if the discount does not have an end date.',
      }),
  })
  .meta({ description: 'Details of a discount on a subscription at the time of a history entry.' })
  .meta({ ref: 'SubscriptionHistoryDiscount' })

export type SubscriptionHistoryDiscount = z.infer<typeof SubscriptionHistoryDiscountSchema>

export const SubscriptionHistoryDetailSubscriptionCreatedSchema = z
  .object({
    action: z
      .literal('subscription_created')
      .meta({ description: 'What happened on the subscription.' }),
    status: z
      .union([StatusSubscriptionSchema, z.null()])
      .meta({
        description:
          "Status of the subscription when it was created. `null` if created before history recording began and this couldn't be determined.",
      }),
    collection_mode: z
      .union([CollectionModeSchema, z.null()])
      .meta({ description: 'The collection mode of the subscription when it was created.' }),
    billing_details: z
      .union([BillingDetailsSchema, z.null()])
      .meta({
        description:
          'Details for invoicing. Only returned for manually-collected subscriptions (`collection_mode: manual`).',
      }),
    customer: z
      .union([CustomerSchema, z.null()])
      .meta({ description: 'Customer for the subscription when it was created.' }),
    address: z
      .union([AddressSchema, z.null()])
      .meta({ description: 'Address for the subscription when it was created.' }),
    business: z
      .union([BusinessSchema, z.null()])
      .meta({ description: 'Business for the subscription when it was created.' }),
    currency_code: z
      .union([CurrencyCodeSchema, z.null()])
      .meta({
        description:
          'Supported three-letter ISO 4217 currency code of the subscription when it was created.',
      }),
    current_billing_period: z
      .union([TimePeriodSchema, z.null()])
      .meta({ description: 'Current billing period of the subscription when it was created.' }),
    billing_cycle: z
      .union([DurationSchema, z.null()])
      .meta({ description: 'Billing cycle of the subscription when it was created.' }),
    items: z
      .union([z.array(SubscriptionHistoryDetailItemSchema), z.null()])
      .meta({ description: 'Items on the subscription when it was created.' }),
    custom_data: z
      .union([CustomDataSchema, z.null()])
      .meta({ description: 'Custom data of the subscription when it was created.' }),
    discount: z
      .union([SubscriptionHistoryDiscountSchema, z.null()])
      .meta({ description: 'Discount attached to the subscription when it was created.' }),
    has_payment_method: z
      .union([z.boolean(), z.null()])
      .meta({
        description:
          "Whether the subscription had a payment method when it was created. `null` if this couldn't be determined.",
      }),
  })
  .meta({ description: 'Details specific to `subscription_created` actions.' })
  .meta({ ref: 'SubscriptionHistoryDetailSubscriptionCreated' })

export type SubscriptionHistoryDetailSubscriptionCreated = z.infer<
  typeof SubscriptionHistoryDetailSubscriptionCreatedSchema
>

export const SubscriptionHistoryDetailSubscriptionCurrencyUpdatedSchema = z
  .object({
    action: z
      .literal('subscription_currency_updated')
      .meta({ description: 'What happened on the subscription.' }),
    currency_code: CurrencyCodeSchema.meta({
      description:
        'Updated three-letter ISO 4217 currency code for the currency on this subscription. This is what the currency was changed to.',
    }),
  })
  .meta({ description: 'Details specific to `subscription_currency_updated` actions.' })
  .meta({ ref: 'SubscriptionHistoryDetailSubscriptionCurrencyUpdated' })

export type SubscriptionHistoryDetailSubscriptionCurrencyUpdated = z.infer<
  typeof SubscriptionHistoryDetailSubscriptionCurrencyUpdatedSchema
>

export const SubscriptionHistoryDetailSubscriptionCustomDataUpdatedSchema = z
  .object({
    action: z
      .literal('subscription_custom_data_updated')
      .meta({ description: 'What happened on the subscription.' }),
    custom_data: z
      .union([CustomDataSchema, z.null()])
      .meta({
        description:
          'Updated custom data on the subscription. `null` if custom data was removed. This is what the custom data was changed to.',
      }),
  })
  .meta({ description: 'Details specific to `subscription_custom_data_updated` actions.' })
  .meta({ ref: 'SubscriptionHistoryDetailSubscriptionCustomDataUpdated' })

export type SubscriptionHistoryDetailSubscriptionCustomDataUpdated = z.infer<
  typeof SubscriptionHistoryDetailSubscriptionCustomDataUpdatedSchema
>

export const SubscriptionHistoryDetailSubscriptionCustomerUpdatedSchema = z
  .object({
    action: z
      .literal('subscription_customer_updated')
      .meta({ description: 'What happened on the subscription.' }),
    customer: CustomerSchema.meta({
      description:
        'Updated customer on the subscription. This is what the customer was changed to.',
    }),
  })
  .meta({ description: 'Details specific to `subscription_customer_updated` actions.' })
  .meta({ ref: 'SubscriptionHistoryDetailSubscriptionCustomerUpdated' })

export type SubscriptionHistoryDetailSubscriptionCustomerUpdated = z.infer<
  typeof SubscriptionHistoryDetailSubscriptionCustomerUpdatedSchema
>

export const SubscriptionHistoryDetailSubscriptionDiscountAddedSchema = z
  .object({
    action: z
      .literal('subscription_discount_added')
      .meta({ description: 'What happened on the subscription.' }),
    discount: SubscriptionHistoryDiscountSchema.meta({
      description: 'Discount added to the subscription.',
    }),
  })
  .meta({ description: 'Details specific to `subscription_discount_added` actions.' })
  .meta({ ref: 'SubscriptionHistoryDetailSubscriptionDiscountAdded' })

export type SubscriptionHistoryDetailSubscriptionDiscountAdded = z.infer<
  typeof SubscriptionHistoryDetailSubscriptionDiscountAddedSchema
>

export const SubscriptionHistoryDetailSubscriptionDiscountExpiredSchema = z
  .object({
    action: z
      .literal('subscription_discount_expired')
      .meta({ description: 'What happened on the subscription.' }),
    discount: SubscriptionHistoryDiscountSchema.meta({
      description:
        'Discount that expired on the subscription. `ends_at` reflects when the discount stopped being effective on the subscription. This is the discount that was removed.',
    }),
  })
  .meta({
    description:
      'Details specific to `subscription_discount_expired` actions. Recorded when a discount is no longer eligible — for example, when the maximum number of billing periods for the discount has been reached.',
  })
  .meta({ ref: 'SubscriptionHistoryDetailSubscriptionDiscountExpired' })

export type SubscriptionHistoryDetailSubscriptionDiscountExpired = z.infer<
  typeof SubscriptionHistoryDetailSubscriptionDiscountExpiredSchema
>

export const SubscriptionHistoryDetailSubscriptionDiscountRemovedSchema = z
  .object({
    action: z
      .literal('subscription_discount_removed')
      .meta({ description: 'What happened on the subscription.' }),
    discount: SubscriptionHistoryDiscountSchema.meta({
      description: 'Discount removed from the subscription.',
    }),
  })
  .meta({ description: 'Details specific to `subscription_discount_removed` actions.' })
  .meta({ ref: 'SubscriptionHistoryDetailSubscriptionDiscountRemoved' })

export type SubscriptionHistoryDetailSubscriptionDiscountRemoved = z.infer<
  typeof SubscriptionHistoryDetailSubscriptionDiscountRemovedSchema
>

export const SubscriptionHistoryItemUpdateSummarySchema = z
  .object({
    quantity_delta: z
      .int()
      .meta({
        description:
          'Signed change in quantity. Positive when the quantity increased (or an item was added), negative when the quantity decreased (or an item was removed).',
      }),
  })
  .meta({
    description:
      'Summary of a quantitative change to an item on a subscription, including the direction and magnitude of the change.',
  })
  .meta({ ref: 'SubscriptionHistoryItemUpdateSummary' })

export type SubscriptionHistoryItemUpdateSummary = z.infer<
  typeof SubscriptionHistoryItemUpdateSummarySchema
>

export const SubscriptionOnPaymentFailureSchema = z
  .enum(['prevent_change', 'apply_change'])
  .meta({
    description:
      'How Paddle should handle changes made to a subscription or its items if the payment fails during update. If omitted, defaults to `prevent_change`.',
  })
  .meta({ ref: 'SubscriptionOnPaymentFailure' })

export type SubscriptionOnPaymentFailure = z.infer<typeof SubscriptionOnPaymentFailureSchema>

export const SubscriptionHistoryDetailSubscriptionItemAddedSchema = z
  .object({
    action: z
      .literal('subscription_item_added')
      .meta({ description: 'What happened on the subscription.' }),
    price: PriceSchema.meta({
      description: 'Price of the item that was added to the subscription.',
    }),
    quantity: z
      .int()
      .meta({ description: 'Quantity of the item on the subscription after being added.' }),
    update_summary: SubscriptionHistoryItemUpdateSummarySchema.meta({
      description:
        'Summary of the quantity change. For a new item, `quantity_delta` matches the resulting `quantity` since the previous quantity was zero.',
    }),
    proration_billing_mode: SubscriptionUpdateProrationBillingModeSchema.meta({
      description: 'How Paddle calculated proration for the item added.',
    }),
    on_payment_failure: SubscriptionOnPaymentFailureSchema.meta({
      description: 'How Paddle handled payment failure for the operation.',
    }),
    transaction_id: z
      .union([TransactionIdSchema, z.null()])
      .meta({
        description:
          'Paddle ID of the transaction created as a result of the item being added, prefixed with `txn_`. `null` if no transaction was created.',
      }),
  })
  .meta({ description: 'Details specific to `subscription_item_added` actions.' })
  .meta({ ref: 'SubscriptionHistoryDetailSubscriptionItemAdded' })

export type SubscriptionHistoryDetailSubscriptionItemAdded = z.infer<
  typeof SubscriptionHistoryDetailSubscriptionItemAddedSchema
>

export const SubscriptionHistoryDetailSubscriptionItemQuantityUpdatedSchema = z
  .object({
    action: z
      .literal('subscription_item_quantity_updated')
      .meta({ description: 'What happened on the subscription.' }),
    price: PriceSchema.meta({ description: 'Price of the item where the quantity was updated.' }),
    quantity: z
      .int()
      .meta({ description: 'Total quantity of the item on the subscription after the change.' }),
    update_summary: SubscriptionHistoryItemUpdateSummarySchema.meta({
      description:
        'Summary of the quantity change. `quantity_delta` is positive when the quantity increased, negative when it decreased.',
    }),
    proration_billing_mode: SubscriptionUpdateProrationBillingModeSchema.meta({
      description: 'How Paddle calculated proration for the quantity change.',
    }),
    on_payment_failure: SubscriptionOnPaymentFailureSchema.meta({
      description: 'How Paddle handled payment failure for the operation.',
    }),
    transaction_id: z
      .union([TransactionIdSchema, z.null()])
      .meta({
        description:
          'Paddle ID of the transaction created as a result of the quantity change, prefixed with `txn_`. `null` if no transaction was created.',
      }),
  })
  .meta({ description: 'Details specific to `subscription_item_quantity_updated` actions.' })
  .meta({ ref: 'SubscriptionHistoryDetailSubscriptionItemQuantityUpdated' })

export type SubscriptionHistoryDetailSubscriptionItemQuantityUpdated = z.infer<
  typeof SubscriptionHistoryDetailSubscriptionItemQuantityUpdatedSchema
>

export const SubscriptionHistoryDetailSubscriptionItemRemovedSchema = z
  .object({
    action: z
      .literal('subscription_item_removed')
      .meta({ description: 'What happened on the subscription.' }),
    price: PriceSchema.meta({
      description: 'Price of the item that was removed from the subscription.',
    }),
    quantity: z
      .int()
      .meta({
        description:
          'Quantity of the item on the subscription after the removal. Always `0` since the item no longer exists on the subscription.',
      }),
    update_summary: SubscriptionHistoryItemUpdateSummarySchema.meta({
      description:
        'Summary of the quantity change. `quantity_delta` is negative, reflecting the amount removed.',
    }),
    proration_billing_mode: SubscriptionUpdateProrationBillingModeSchema.meta({
      description: 'How Paddle calculated proration for the item removal.',
    }),
    on_payment_failure: SubscriptionOnPaymentFailureSchema.meta({
      description: 'How Paddle handled payment failure for the operation.',
    }),
    transaction_id: z
      .union([TransactionIdSchema, z.null()])
      .meta({
        description:
          'Paddle ID of the transaction created as a result of the item being removed, prefixed with `txn_`. `null` if no transaction was created.',
      }),
  })
  .meta({ description: 'Details specific to `subscription_item_removed` actions.' })
  .meta({ ref: 'SubscriptionHistoryDetailSubscriptionItemRemoved' })

export type SubscriptionHistoryDetailSubscriptionItemRemoved = z.infer<
  typeof SubscriptionHistoryDetailSubscriptionItemRemovedSchema
>

export const SubscriptionHistoryOneOffChargeAppliedEffectiveFromSchema = z
  .enum(['immediately', 'next_billing_period'])
  .meta({ description: 'When the customer was or will be billed for the one-off charge.' })
  .meta({ ref: 'SubscriptionHistoryOneOffChargeAppliedEffectiveFrom' })

export type SubscriptionHistoryOneOffChargeAppliedEffectiveFrom = z.infer<
  typeof SubscriptionHistoryOneOffChargeAppliedEffectiveFromSchema
>

export const SubscriptionHistoryDetailSubscriptionOneOffChargeAppliedSchema = z
  .object({
    action: z
      .literal('subscription_one_off_charge_applied')
      .meta({ description: 'What happened on the subscription.' }),
    effective_from: SubscriptionHistoryOneOffChargeAppliedEffectiveFromSchema.meta({
      description: 'When the customer was billed for the one-off charge.',
    }),
    items: z
      .array(SubscriptionHistoryDetailItemSchema)
      .meta({ description: 'Items that were charged as part of the one-off charge.' }),
    on_payment_failure: SubscriptionOnPaymentFailureSchema.meta({
      description: 'How Paddle handled payment failure for the one-off charge.',
    }),
    transaction_id: z
      .union([TransactionIdSchema, z.null()])
      .meta({
        description:
          'Paddle ID of the transaction created for the one-off charge, prefixed with `txn_`. `null` if no transaction was created.',
      }),
  })
  .meta({ description: 'Details specific to `subscription_one_off_charge_applied` actions.' })
  .meta({ ref: 'SubscriptionHistoryDetailSubscriptionOneOffChargeApplied' })

export type SubscriptionHistoryDetailSubscriptionOneOffChargeApplied = z.infer<
  typeof SubscriptionHistoryDetailSubscriptionOneOffChargeAppliedSchema
>

export const SubscriptionHistoryDetailSubscriptionPastDueSchema = z
  .object({
    action: z
      .literal('subscription_past_due')
      .meta({ description: 'What happened on the subscription.' }),
    status: StatusSubscriptionSchema.meta({
      description: 'The status of the subscription after becoming past due.',
    }),
    transaction_id: TransactionIdSchema.meta({
      description: 'Paddle ID of the failed transaction, prefixed with `txn_`.',
    }),
  })
  .meta({ description: 'Details specific to `subscription_past_due` actions.' })
  .meta({ ref: 'SubscriptionHistoryDetailSubscriptionPastDue' })

export type SubscriptionHistoryDetailSubscriptionPastDue = z.infer<
  typeof SubscriptionHistoryDetailSubscriptionPastDueSchema
>

export const SubscriptionHistoryPausedEffectiveFromSchema = z
  .enum(['immediately', 'next_billing_period'])
  .meta({ description: 'When the subscription pause took effect.' })
  .meta({ ref: 'SubscriptionHistoryPausedEffectiveFrom' })

export type SubscriptionHistoryPausedEffectiveFrom = z.infer<
  typeof SubscriptionHistoryPausedEffectiveFromSchema
>

export const SubscriptionHistoryDetailSubscriptionPausedSchema = z
  .object({
    action: z
      .literal('subscription_paused')
      .meta({ description: 'What happened on the subscription.' }),
    effective_from: SubscriptionHistoryPausedEffectiveFromSchema.meta({
      description: 'Whether the subscription was paused immediately, or scheduled to pause.',
    }),
    status: StatusSubscriptionSchema.meta({
      description: 'The status of the subscription after pausing.',
    }),
  })
  .meta({ description: 'Details specific to `subscription_paused` actions.' })
  .meta({ ref: 'SubscriptionHistoryDetailSubscriptionPaused' })

export type SubscriptionHistoryDetailSubscriptionPaused = z.infer<
  typeof SubscriptionHistoryDetailSubscriptionPausedSchema
>

export const SubscriptionHistoryPaymentAttemptedOperationSchema = z
  .enum(['subscription_update', 'subscription_one_off_charge', 'subscription_activate'])
  .meta({ description: 'The operation that triggered the failed payment attempt.' })
  .meta({ ref: 'SubscriptionHistoryPaymentAttemptedOperation' })

export type SubscriptionHistoryPaymentAttemptedOperation = z.infer<
  typeof SubscriptionHistoryPaymentAttemptedOperationSchema
>

export const SubscriptionHistoryDetailSubscriptionPaymentAttemptedSchema = z
  .object({
    action: z
      .literal('subscription_payment_attempted')
      .meta({ description: 'What happened on the subscription.' }),
    operation: SubscriptionHistoryPaymentAttemptedOperationSchema.meta({
      description:
        'Operation that resulted in the failed payment attempt. Use the related transaction ID to get the full details of the attempted change.',
    }),
    transaction_id: TransactionIdSchema.meta({
      description: 'Paddle ID of the failed transaction, prefixed with `txn_`.',
    }),
  })
  .meta({
    description:
      'Details specific to `subscription_payment_attempted` actions. Recorded when a payment attempt fails for an operation that attempts a payment, like a subscription update or one-time charge. Successful payment outcomes are captured by the relevant action, like `subscription_item_added`, `subscription_one_off_charge_applied`, or `subscription_activated`.',
  })
  .meta({ ref: 'SubscriptionHistoryDetailSubscriptionPaymentAttempted' })

export type SubscriptionHistoryDetailSubscriptionPaymentAttempted = z.infer<
  typeof SubscriptionHistoryDetailSubscriptionPaymentAttemptedSchema
>

export const SubscriptionHistoryDetailSubscriptionPaymentMethodAddedSchema = z
  .object({
    action: z
      .literal('subscription_payment_method_added')
      .meta({ description: 'What happened on the subscription.' }),
  })
  .meta({ description: 'Details specific to `subscription_payment_method_added` actions.' })
  .meta({ ref: 'SubscriptionHistoryDetailSubscriptionPaymentMethodAdded' })

export type SubscriptionHistoryDetailSubscriptionPaymentMethodAdded = z.infer<
  typeof SubscriptionHistoryDetailSubscriptionPaymentMethodAddedSchema
>

export const SubscriptionHistoryDetailSubscriptionPaymentMethodRemovedSchema = z
  .object({
    action: z
      .literal('subscription_payment_method_removed')
      .meta({ description: 'What happened on the subscription.' }),
  })
  .meta({ description: 'Details specific to `subscription_payment_method_removed` actions.' })
  .meta({ ref: 'SubscriptionHistoryDetailSubscriptionPaymentMethodRemoved' })

export type SubscriptionHistoryDetailSubscriptionPaymentMethodRemoved = z.infer<
  typeof SubscriptionHistoryDetailSubscriptionPaymentMethodRemovedSchema
>

export const SubscriptionHistoryDetailSubscriptionPaymentMethodUpdatedSchema = z
  .object({
    action: z
      .literal('subscription_payment_method_updated')
      .meta({ description: 'What happened on the subscription.' }),
  })
  .meta({ description: 'Details specific to `subscription_payment_method_updated` actions.' })
  .meta({ ref: 'SubscriptionHistoryDetailSubscriptionPaymentMethodUpdated' })

export type SubscriptionHistoryDetailSubscriptionPaymentMethodUpdated = z.infer<
  typeof SubscriptionHistoryDetailSubscriptionPaymentMethodUpdatedSchema
>

export const SubscriptionHistoryDetailSubscriptionRenewedSchema = z
  .object({
    action: z
      .literal('subscription_renewed')
      .meta({ description: 'What happened on the subscription.' }),
    next_billed_at: TimestampSchema.meta({
      description:
        'RFC 3339 datetime string of when the subscription was next scheduled to be billed after this renewal.',
    }),
    current_billing_period: TimePeriodSchema.meta({
      description: 'Billing period of the subscription after renewal.',
    }),
    transaction_id: TransactionIdSchema.meta({
      description: 'Paddle ID of the transaction created for this renewal, prefixed with `txn_`.',
    }),
  })
  .meta({ description: 'Details specific to `subscription_renewed` actions.' })
  .meta({ ref: 'SubscriptionHistoryDetailSubscriptionRenewed' })

export type SubscriptionHistoryDetailSubscriptionRenewed = z.infer<
  typeof SubscriptionHistoryDetailSubscriptionRenewedSchema
>

export const SubscriptionOnResumeSchema = z
  .enum(['continue_existing_billing_period', 'start_new_billing_period'])
  .meta({
    description:
      'How Paddle should set the billing period for the subscription when resuming. If omitted, defaults to `start_new_billing_period`.',
  })
  .meta({ ref: 'SubscriptionOnResume' })

export type SubscriptionOnResume = z.infer<typeof SubscriptionOnResumeSchema>

export const SubscriptionHistoryDetailSubscriptionResumedSchema = z
  .object({
    action: z
      .literal('subscription_resumed')
      .meta({ description: 'What happened on the subscription.' }),
    status: StatusSubscriptionSchema.meta({
      description: 'The status of the subscription after resuming.',
    }),
    on_resume: SubscriptionOnResumeSchema.meta({
      description:
        'How the subscription was resumed. Indicates whether a new billing period was started or the existing one continued.',
    }),
  })
  .meta({ description: 'Details specific to `subscription_resumed` actions.' })
  .meta({ ref: 'SubscriptionHistoryDetailSubscriptionResumed' })

export type SubscriptionHistoryDetailSubscriptionResumed = z.infer<
  typeof SubscriptionHistoryDetailSubscriptionResumedSchema
>

export const SubscriptionHistoryDetailSubscriptionScheduledChangeAddedSchema = z
  .object({
    action: z
      .literal('subscription_scheduled_change_added')
      .meta({ description: 'What happened on the subscription.' }),
    scheduled_change: SubscriptionScheduledChangeSchema.meta({
      description: 'Details of the scheduled change that was added to the subscription.',
    }),
  })
  .meta({ description: 'Details specific to `subscription_scheduled_change_added` actions.' })
  .meta({ ref: 'SubscriptionHistoryDetailSubscriptionScheduledChangeAdded' })

export type SubscriptionHistoryDetailSubscriptionScheduledChangeAdded = z.infer<
  typeof SubscriptionHistoryDetailSubscriptionScheduledChangeAddedSchema
>

export const SubscriptionHistoryDetailSubscriptionScheduledChangeRemovedSchema = z
  .object({
    action: z
      .literal('subscription_scheduled_change_removed')
      .meta({ description: 'What happened on the subscription.' }),
    scheduled_change: SubscriptionScheduledChangeSchema.meta({
      description: 'Details of the scheduled change that was removed from the subscription.',
    }),
  })
  .meta({ description: 'Details specific to `subscription_scheduled_change_removed` actions.' })
  .meta({ ref: 'SubscriptionHistoryDetailSubscriptionScheduledChangeRemoved' })

export type SubscriptionHistoryDetailSubscriptionScheduledChangeRemoved = z.infer<
  typeof SubscriptionHistoryDetailSubscriptionScheduledChangeRemovedSchema
>

export const SubscriptionHistoryDetailSubscriptionScheduledChangeUpdatedSchema = z
  .object({
    action: z
      .literal('subscription_scheduled_change_updated')
      .meta({ description: 'What happened on the subscription.' }),
    scheduled_change: SubscriptionScheduledChangeSchema.meta({
      description:
        'Details of the updated scheduled change on the subscription. This is what the scheduled change was changed to.',
    }),
  })
  .meta({ description: 'Details specific to `subscription_scheduled_change_updated` actions.' })
  .meta({ ref: 'SubscriptionHistoryDetailSubscriptionScheduledChangeUpdated' })

export type SubscriptionHistoryDetailSubscriptionScheduledChangeUpdated = z.infer<
  typeof SubscriptionHistoryDetailSubscriptionScheduledChangeUpdatedSchema
>

export const SubscriptionHistoryDetailSchema = z
  .xor([
    z.intersection(
      SubscriptionHistoryDetailSubscriptionActivatedSchema,
      z.object({ action: z.literal('subscription_activated') }),
    ),
    z.intersection(
      SubscriptionHistoryDetailSubscriptionAddressUpdatedSchema,
      z.object({ action: z.literal('subscription_address_updated') }),
    ),
    z.intersection(
      SubscriptionHistoryDetailSubscriptionBillingCycleUpdatedSchema,
      z.object({ action: z.literal('subscription_billing_cycle_updated') }),
    ),
    z.intersection(
      SubscriptionHistoryDetailSubscriptionBillingDateUpdatedSchema,
      z.object({ action: z.literal('subscription_billing_date_updated') }),
    ),
    z.intersection(
      SubscriptionHistoryDetailSubscriptionBillingDetailsUpdatedSchema,
      z.object({ action: z.literal('subscription_billing_details_updated') }),
    ),
    z.intersection(
      SubscriptionHistoryDetailSubscriptionBusinessAddedSchema,
      z.object({ action: z.literal('subscription_business_added') }),
    ),
    z.intersection(
      SubscriptionHistoryDetailSubscriptionBusinessRemovedSchema,
      z.object({ action: z.literal('subscription_business_removed') }),
    ),
    z.intersection(
      SubscriptionHistoryDetailSubscriptionBusinessUpdatedSchema,
      z.object({ action: z.literal('subscription_business_updated') }),
    ),
    z.intersection(
      SubscriptionHistoryDetailSubscriptionCanceledSchema,
      z.object({ action: z.literal('subscription_canceled') }),
    ),
    z.intersection(
      SubscriptionHistoryDetailSubscriptionCollectionModeUpdatedSchema,
      z.object({ action: z.literal('subscription_collection_mode_updated') }),
    ),
    z.intersection(
      SubscriptionHistoryDetailSubscriptionConsentRequirementGrantedSchema,
      z.object({ action: z.literal('subscription_consent_requirement_granted') }),
    ),
    z.intersection(
      SubscriptionHistoryDetailSubscriptionCreatedSchema,
      z.object({ action: z.literal('subscription_created') }),
    ),
    z.intersection(
      SubscriptionHistoryDetailSubscriptionCurrencyUpdatedSchema,
      z.object({ action: z.literal('subscription_currency_updated') }),
    ),
    z.intersection(
      SubscriptionHistoryDetailSubscriptionCustomDataUpdatedSchema,
      z.object({ action: z.literal('subscription_custom_data_updated') }),
    ),
    z.intersection(
      SubscriptionHistoryDetailSubscriptionCustomerUpdatedSchema,
      z.object({ action: z.literal('subscription_customer_updated') }),
    ),
    z.intersection(
      SubscriptionHistoryDetailSubscriptionDiscountAddedSchema,
      z.object({ action: z.literal('subscription_discount_added') }),
    ),
    z.intersection(
      SubscriptionHistoryDetailSubscriptionDiscountExpiredSchema,
      z.object({ action: z.literal('subscription_discount_expired') }),
    ),
    z.intersection(
      SubscriptionHistoryDetailSubscriptionDiscountRemovedSchema,
      z.object({ action: z.literal('subscription_discount_removed') }),
    ),
    z.intersection(
      SubscriptionHistoryDetailSubscriptionItemAddedSchema,
      z.object({ action: z.literal('subscription_item_added') }),
    ),
    z.intersection(
      SubscriptionHistoryDetailSubscriptionItemQuantityUpdatedSchema,
      z.object({ action: z.literal('subscription_item_quantity_updated') }),
    ),
    z.intersection(
      SubscriptionHistoryDetailSubscriptionItemRemovedSchema,
      z.object({ action: z.literal('subscription_item_removed') }),
    ),
    z.intersection(
      SubscriptionHistoryDetailSubscriptionOneOffChargeAppliedSchema,
      z.object({ action: z.literal('subscription_one_off_charge_applied') }),
    ),
    z.intersection(
      SubscriptionHistoryDetailSubscriptionPastDueSchema,
      z.object({ action: z.literal('subscription_past_due') }),
    ),
    z.intersection(
      SubscriptionHistoryDetailSubscriptionPausedSchema,
      z.object({ action: z.literal('subscription_paused') }),
    ),
    z.intersection(
      SubscriptionHistoryDetailSubscriptionPaymentAttemptedSchema,
      z.object({ action: z.literal('subscription_payment_attempted') }),
    ),
    z.intersection(
      SubscriptionHistoryDetailSubscriptionPaymentMethodAddedSchema,
      z.object({ action: z.literal('subscription_payment_method_added') }),
    ),
    z.intersection(
      SubscriptionHistoryDetailSubscriptionPaymentMethodRemovedSchema,
      z.object({ action: z.literal('subscription_payment_method_removed') }),
    ),
    z.intersection(
      SubscriptionHistoryDetailSubscriptionPaymentMethodUpdatedSchema,
      z.object({ action: z.literal('subscription_payment_method_updated') }),
    ),
    z.intersection(
      SubscriptionHistoryDetailSubscriptionRenewedSchema,
      z.object({ action: z.literal('subscription_renewed') }),
    ),
    z.intersection(
      SubscriptionHistoryDetailSubscriptionResumedSchema,
      z.object({ action: z.literal('subscription_resumed') }),
    ),
    z.intersection(
      SubscriptionHistoryDetailSubscriptionScheduledChangeAddedSchema,
      z.object({ action: z.literal('subscription_scheduled_change_added') }),
    ),
    z.intersection(
      SubscriptionHistoryDetailSubscriptionScheduledChangeRemovedSchema,
      z.object({ action: z.literal('subscription_scheduled_change_removed') }),
    ),
    z.intersection(
      SubscriptionHistoryDetailSubscriptionScheduledChangeUpdatedSchema,
      z.object({ action: z.literal('subscription_scheduled_change_updated') }),
    ),
  ])
  .meta({ ref: 'SubscriptionHistoryDetail' })

export type SubscriptionHistoryDetail = z.infer<typeof SubscriptionHistoryDetailSchema>

export const SubscriptionHistorySchema = z
  .object({
    id: SubscriptionHistoryIdSchema.meta({
      description: 'Unique Paddle ID for this subscription history entry, prefixed with `subhis_`.',
      readOnly: true,
    }),
    group_id: SubscriptionHistoryGroupIdSchema.meta({
      description:
        'Unique Paddle ID for this subscription history group, prefixed with `subhisgrp_`. History entries that occurred as part of the same request share the same group ID.',
      readOnly: true,
    }),
    subscription_id: SubscriptionIdSchema.meta({
      description:
        'Paddle ID of the subscription that this history entry relates to, prefixed with `sub_`.',
      readOnly: true,
    }),
    occurred_at: TimestampSchema.meta({
      description: 'RFC 3339 datetime string of when the entry happened.',
      readOnly: true,
    }),
    source: ActionSourceSchema.meta({
      description: 'Where the entry originated from.',
      readOnly: true,
    }),
    actor: ActorSchema.meta({
      description: 'Details about the actor that performed the action that created this entry.',
      readOnly: true,
    }),
    reason: SubscriptionHistoryReasonSchema.meta({
      description:
        'Why the entry was created. Only applicable to certain actions; `null` otherwise.',
      readOnly: true,
    }),
    detail: SubscriptionHistoryDetailSchema.meta({
      description:
        'Details specific to the action. The fields returned depend on the value of `action`.',
      readOnly: true,
    }),
  })
  .meta({ description: 'Represents a subscription history entry.' })
  .meta({ ref: 'SubscriptionHistory' })

export type SubscriptionHistory = z.infer<typeof SubscriptionHistorySchema>

export const SubscriptionIncludesSchema = z
  .object({
    id: SubscriptionIdSchema,
    status: StatusSubscriptionSchema,
    customer_id: CustomerIdSchema.meta({
      description: 'Paddle ID of the customer that this subscription is for, prefixed with `ctm_`.',
    }),
    address_id: AddressIdSchema.meta({
      description: 'Paddle ID of the address that this subscription is for, prefixed with `add_`.',
    }),
    business_id: z
      .union([BusinessIdSchema, z.null()])
      .meta({
        description:
          'Paddle ID of the business that this subscription is for, prefixed with `biz_`.',
      }),
    currency_code: CurrencyCodeSchema.meta({
      description:
        'Supported three-letter ISO 4217 currency code. Transactions for this subscription are created in this currency. Must be `USD`, `EUR`, or `GBP` if `collection_mode` is `manual`.',
    }),
    created_at: CreatedAtSchema.meta({ readOnly: true }),
    updated_at: UpdatedAtSchema.meta({ readOnly: true }),
    started_at: z
      .union([TimestampSchema, z.null()])
      .meta({
        description:
          'RFC 3339 datetime string of when this subscription started. This may be different from `first_billed_at` if the subscription started in trial.',
        readOnly: true,
      }),
    first_billed_at: z
      .union([TimestampSchema, z.null()])
      .meta({
        description:
          'RFC 3339 datetime string of when this subscription was first billed. This may be different from `started_at` if the subscription started in trial.',
        readOnly: true,
      }),
    next_billed_at: z
      .union([TimestampSchema, z.null()])
      .meta({
        description:
          'RFC 3339 datetime string of when this subscription is next scheduled to be billed.',
      }),
    paused_at: z
      .union([TimestampSchema, z.null()])
      .meta({
        description:
          'RFC 3339 datetime string of when this subscription was paused. Set automatically by Paddle when the pause subscription operation is used. `null` if not paused.',
        readOnly: true,
      }),
    canceled_at: z
      .union([TimestampSchema, z.null()])
      .meta({
        description:
          'RFC 3339 datetime string of when this subscription was canceled. Set automatically by Paddle when the cancel subscription operation is used. `null` if not canceled.',
        readOnly: true,
      }),
    discount: z
      .union([SubscriptionDiscountSchema, z.null()])
      .meta({ description: 'Details of the discount applied to this subscription.' }),
    collection_mode: CollectionModeSchema.default('automatic').meta({
      description:
        'How payment is collected for transactions created for this subscription. `automatic` for checkout, `manual` for invoices.',
    }),
    billing_details: z
      .union([BillingDetailsSchema, z.null()])
      .meta({ description: 'Details for invoicing. Required if `collection_mode` is `manual`.' }),
    current_billing_period: z
      .union([TimePeriodSchema, z.null()])
      .meta({
        description:
          'Current billing period for this subscription. Set automatically by Paddle based on the billing cycle. `null` for `paused` and `canceled` subscriptions.',
        readOnly: true,
      }),
    billing_cycle: DurationSchema.meta({
      description:
        'How often this subscription renews. Set automatically by Paddle based on the prices on this subscription.',
      readOnly: true,
    }),
    scheduled_change: z
      .union([SubscriptionScheduledChangeSchema, z.null()])
      .meta({
        description:
          "Change that's scheduled to be applied to a subscription. Use the pause subscription, cancel subscription, and resume subscription operations to create scheduled changes. `null` if no scheduled changes.",
      }),
    management_urls: SubscriptionManagementUrlsSchema.meta({ readOnly: true }),
    items: z
      .array(ItemSubscriptionSchema)
      .min(1)
      .max(100)
      .meta({
        description: 'List of items on this subscription. Only recurring items are returned.',
        readOnly: true,
      }),
    custom_data: z
      .union([CustomDataSchema, z.null()])
      .meta({ description: 'Your own structured key-value data.' }),
    import_meta: z
      .union([ImportMetaSubscriptionSchema, z.null()])
      .meta({
        description: 'Import information for this entity. `null` if this entity is not imported.',
      }),
    consent_requirements: z
      .array(SubscriptionConsentRequirementSchema)
      .meta({
        description:
          "List of active consent requirements for the subscription's current billing period.",
      }),
    next_transaction: z
      .union([SubscriptionNextTransactionSchema, z.null()])
      .meta({
        description:
          "Preview of the next transaction for this subscription. May include prorated charges that aren't yet billed and one-time charges. Returned when the `include` parameter is used with the `next_transaction` value. `null` if the subscription is scheduled to cancel or pause.",
      })
      .exactOptional(),
    recurring_transaction_details: TransactionPreviewDetailsSchema.meta({
      description:
        'Preview of the recurring transaction for this subscription. This is what the customer can expect to be billed when there are no prorated or one-time charges. Returned when the `include` parameter is used with the `recurring_transaction_details` value.',
    }).exactOptional(),
  })
  .meta({ description: 'Represents a subscription entity with included entities.' })
  .meta({ ref: 'SubscriptionIncludes' })

export type SubscriptionIncludes = z.infer<typeof SubscriptionIncludesSchema>

export const SubscriptionSchema = z
  .object({
    id: SubscriptionIdSchema,
    status: StatusSubscriptionSchema,
    customer_id: CustomerIdSchema.meta({
      description: 'Paddle ID of the customer that this subscription is for, prefixed with `ctm_`.',
    }),
    address_id: AddressIdSchema.meta({
      description: 'Paddle ID of the address that this subscription is for, prefixed with `add_`.',
    }),
    business_id: z
      .union([BusinessIdSchema, z.null()])
      .meta({
        description:
          'Paddle ID of the business that this subscription is for, prefixed with `biz_`.',
      }),
    currency_code: CurrencyCodeSchema.meta({
      description:
        'Supported three-letter ISO 4217 currency code. Transactions for this subscription are created in this currency. Must be `USD`, `EUR`, or `GBP` if `collection_mode` is `manual`.',
    }),
    created_at: CreatedAtSchema.meta({ readOnly: true }),
    updated_at: UpdatedAtSchema.meta({ readOnly: true }),
    started_at: z
      .union([TimestampSchema, z.null()])
      .meta({
        description:
          'RFC 3339 datetime string of when this subscription started. This may be different from `first_billed_at` if the subscription started in trial.',
        readOnly: true,
      }),
    first_billed_at: z
      .union([TimestampSchema, z.null()])
      .meta({
        description:
          'RFC 3339 datetime string of when this subscription was first billed. This may be different from `started_at` if the subscription started in trial.',
        readOnly: true,
      }),
    next_billed_at: z
      .union([TimestampSchema, z.null()])
      .meta({
        description:
          'RFC 3339 datetime string of when this subscription is next scheduled to be billed.',
      }),
    paused_at: z
      .union([TimestampSchema, z.null()])
      .meta({
        description:
          'RFC 3339 datetime string of when this subscription was paused. Set automatically by Paddle when the pause subscription operation is used. `null` if not paused.',
        readOnly: true,
      }),
    canceled_at: z
      .union([TimestampSchema, z.null()])
      .meta({
        description:
          'RFC 3339 datetime string of when this subscription was canceled. Set automatically by Paddle when the cancel subscription operation is used. `null` if not canceled.',
        readOnly: true,
      }),
    discount: z
      .union([SubscriptionDiscountSchema, z.null()])
      .meta({ description: 'Details of the discount applied to this subscription.' }),
    collection_mode: CollectionModeSchema.default('automatic').meta({
      description:
        'How payment is collected for transactions created for this subscription. `automatic` for checkout, `manual` for invoices.',
    }),
    billing_details: z
      .union([BillingDetailsSchema, z.null()])
      .meta({ description: 'Details for invoicing. Required if `collection_mode` is `manual`.' }),
    current_billing_period: z
      .union([TimePeriodSchema, z.null()])
      .meta({
        description:
          'Current billing period for this subscription. Set automatically by Paddle based on the billing cycle. `null` for `paused` and `canceled` subscriptions.',
        readOnly: true,
      }),
    billing_cycle: DurationSchema.meta({
      description:
        'How often this subscription renews. Set automatically by Paddle based on the prices on this subscription.',
      readOnly: true,
    }),
    scheduled_change: z
      .union([SubscriptionScheduledChangeSchema, z.null()])
      .meta({
        description:
          "Change that's scheduled to be applied to a subscription. Use the pause subscription, cancel subscription, and resume subscription operations to create scheduled changes. `null` if no scheduled changes.",
      }),
    management_urls: SubscriptionManagementUrlsSchema.meta({ readOnly: true }),
    items: z
      .array(ItemSubscriptionSchema)
      .min(1)
      .max(100)
      .meta({
        description: 'List of items on this subscription. Only recurring items are returned.',
        readOnly: true,
      }),
    custom_data: z
      .union([CustomDataSchema, z.null()])
      .meta({ description: 'Your own structured key-value data.' }),
    import_meta: z
      .union([ImportMetaSubscriptionSchema, z.null()])
      .meta({
        description: 'Import information for this entity. `null` if this entity is not imported.',
      }),
    consent_requirements: z
      .array(SubscriptionConsentRequirementSchema)
      .meta({
        description:
          "List of active consent requirements for the subscription's current billing period.",
      }),
  })
  .meta({ description: 'Represents a subscription entity.' })
  .meta({ ref: 'Subscription' })

export type Subscription = z.infer<typeof SubscriptionSchema>

export const BillingDetailsCreateSchema = z
  .object({
    enable_checkout: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Whether the related transaction may be paid using Paddle Checkout. If omitted when creating a transaction, defaults to `false`.',
      })
      .exactOptional(),
    purchase_order_number: z
      .string()
      .max(100)
      .meta({ description: 'Customer purchase order number. Appears on invoice documents.' })
      .exactOptional(),
    additional_information: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'Notes or other information to include on this invoice. Appears on invoice documents.',
      })
      .exactOptional(),
    payment_terms: DurationSchema.meta({
      description:
        'How long a customer has to pay this invoice once issued. The invoice is due at the end of its payment terms, and is marked as `past_due` 24 hours after its due date if unpaid.',
    }),
  })
  .meta({ description: 'Details for invoicing. Required if `collection_mode` is `manual`.' })
  .meta({ ref: 'BillingDetailsCreate' })

export type BillingDetailsCreate = z.infer<typeof BillingDetailsCreateSchema>

export const CollectionModeQuerySchema = z
  .enum(['automatic', 'manual'])
  .meta({ ref: 'CollectionModeQuery' })

export type CollectionModeQuery = z.infer<typeof CollectionModeQuerySchema>

export const ScheduledChangeActionQuerySchema = z
  .enum(['cancel', 'pause', 'resume', 'none'])
  .meta({ ref: 'ScheduledChangeActionQuery' })

export type ScheduledChangeActionQuery = z.infer<typeof ScheduledChangeActionQuerySchema>

export const SubscriptionStatusQuerySchema = z
  .enum(['active', 'canceled', 'past_due', 'paused', 'trialing'])
  .meta({ ref: 'SubscriptionStatusQuery' })

export type SubscriptionStatusQuery = z.infer<typeof SubscriptionStatusQuerySchema>

export const SubscriptionIncludeEnumSchema = z
  .enum(['next_transaction', 'recurring_transaction_details'])
  .meta({ ref: 'SubscriptionIncludeEnum' })

export type SubscriptionIncludeEnum = z.infer<typeof SubscriptionIncludeEnumSchema>

export const EffectiveFromSchema = z
  .enum(['next_billing_period', 'immediately'])
  .meta({
    description:
      'When this subscription change should take effect from. Defaults to `next_billing_period`, which creates a\n`scheduled_change` to apply the subscription change at the end of the billing period.',
  })
  .meta({ ref: 'EffectiveFrom' })

export type EffectiveFrom = z.infer<typeof EffectiveFromSchema>

export const SubscriptionUpdateDiscountSchema = z
  .object({
    id: DiscountIdSchema,
    effective_from: EffectiveFromSchema.meta({
      description: 'When this discount should take effect from.',
    }),
  })
  .meta({
    description:
      'Details of the discount applied to this subscription. Include to add a discount to a subscription. `null` to remove a discount.',
  })
  .meta({ ref: 'SubscriptionUpdateDiscount' })

export type SubscriptionUpdateDiscount = z.infer<typeof SubscriptionUpdateDiscountSchema>

export const BillingDetailsUpdateSchema = z
  .object({
    enable_checkout: z
      .boolean()
      .default(false)
      .meta({ description: 'Whether the related transaction may be paid using Paddle Checkout.' })
      .exactOptional(),
    purchase_order_number: z
      .string()
      .max(100)
      .meta({ description: 'Customer purchase order number. Appears on invoice documents.' })
      .exactOptional(),
    additional_information: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'Notes or other information to include on this invoice. Appears on invoice documents.',
      })
      .exactOptional(),
    payment_terms: DurationSchema.meta({
      description:
        'How long a customer has to pay this invoice once issued. The invoice is due at the end of its payment terms, and is marked as `past_due` 24 hours after its due date if unpaid.',
    }).exactOptional(),
  })
  .meta({ description: 'Details for invoicing. Required if `collection_mode` is `manual`.' })
  .meta({ ref: 'BillingDetailsUpdate' })

export type BillingDetailsUpdate = z.infer<typeof BillingDetailsUpdateSchema>

export const SubscriptionUpdateItemSchema = z
  .strictObject({
    price_id: PriceIdSchema.meta({
      description: 'Paddle ID for the price to add to this subscription, prefixed with `pri_`.',
    }),
    quantity: z
      .number()
      .min(1)
      .meta({
        description:
          'Quantity of this item to add to the subscription. If updating an existing item and not changing the quantity, you may omit `quantity`.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'SubscriptionUpdateItem' })

export type SubscriptionUpdateItem = z.infer<typeof SubscriptionUpdateItemSchema>

export const SubscriptionItemCreateWithPriceSchema = z
  .object({
    quantity: z
      .int()
      .min(1)
      .meta({ description: 'Quantity to bill for.', examples: [5] }),
    price: TransactionPriceCreateWithProductIdSchema.meta({
      description:
        'Price object for a non-catalog item to bill for. Include a `product_id` to relate this non-catalog price to an existing catalog price.',
    }),
  })
  .meta({ ref: 'SubscriptionItemCreateWithPrice' })

export type SubscriptionItemCreateWithPrice = z.infer<typeof SubscriptionItemCreateWithPriceSchema>

export const TransactionSubscriptionProductCreateSchema = z
  .strictObject({
    name: z.string().min(1).max(200).meta({ description: 'Name of this product.' }),
    description: z
      .union([z.string(), z.null()])
      .meta({ description: 'Short description for this product.' })
      .exactOptional(),
    tax_category: TaxCategorySchema,
    image_url: z
      .union([ImageUrlSchema, z.null(), EmptyStringSchema])
      .meta({
        description:
          'Image for this product. Included in the checkout and on some customer documents.',
      })
      .exactOptional(),
    custom_data: z
      .union([CustomDataSchema, z.null()])
      .meta({ description: 'Your own structured key-value data.' })
      .exactOptional(),
  })
  .meta({ ref: 'TransactionSubscriptionProductCreate' })

export type TransactionSubscriptionProductCreate = z.infer<
  typeof TransactionSubscriptionProductCreateSchema
>

export const TransactionPriceCreateWithProductSchema = z
  .object({
    description: z
      .string()
      .min(2)
      .max(500)
      .meta({
        description:
          'Internal description for this price, not shown to customers. Typically notes for your team.',
      }),
    name: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'Name of this price, shown to customers at checkout and on invoices. Typically describes how often the related product bills.',
      })
      .exactOptional(),
    billing_cycle: z
      .union([DurationSchema, z.null()])
      .meta({
        description:
          'How often this price should be charged. `null` if price is non-recurring (one-time).',
      })
      .exactOptional(),
    trial_period: z
      .union([PriceTrialDurationCreateSchema, z.null()])
      .meta({
        description:
          'Trial period for the product related to this price. The billing cycle begins once the trial period is over. `null` for no trial period. Requires `billing_cycle`.',
      })
      .exactOptional(),
    tax_mode: TaxModeSchema.default('account_setting').exactOptional(),
    unit_price: MoneySchema.meta({
      description:
        'Base price. This price applies to all customers, except for customers located in countries where you have `unit_price_overrides`.',
    }),
    unit_price_overrides: z
      .array(UnitPriceOverrideSchema)
      .max(250)
      .meta({
        description:
          'List of unit price overrides. Use to override the base price with a custom price and currency for a country or group of countries.',
      })
      .exactOptional(),
    quantity: PriceQuantitySchema.meta({
      description:
        'Limits on how many times the related product can be purchased at this price. Useful for discount campaigns. If omitted, defaults to 1-100.',
    }).exactOptional(),
    custom_data: z
      .union([CustomDataSchema, z.null()])
      .meta({ description: 'Your own structured key-value data.' })
      .exactOptional(),
    product: TransactionSubscriptionProductCreateSchema.meta({
      description: 'Product object for a non-catalog item to charge for.',
    }),
  })
  .meta({ ref: 'TransactionPriceCreateWithProduct' })

export type TransactionPriceCreateWithProduct = z.infer<
  typeof TransactionPriceCreateWithProductSchema
>

export const SubscriptionItemCreateWithPriceAndProductSchema = z
  .object({
    quantity: z
      .int()
      .min(1)
      .meta({ description: 'Quantity to bill for.', examples: [5] }),
    price: TransactionPriceCreateWithProductSchema.meta({
      description:
        'Price object for a non-catalog item to charge for. Include a `product` object to create a non-catalog product for this non-catalog price.',
    }),
  })
  .meta({ ref: 'SubscriptionItemCreateWithPriceAndProduct' })

export type SubscriptionItemCreateWithPriceAndProduct = z.infer<
  typeof SubscriptionItemCreateWithPriceAndProductSchema
>

export const SubscriptionUpdateItemsSchema = z
  .xor([
    SubscriptionUpdateItemSchema,
    SubscriptionItemCreateWithPriceSchema,
    SubscriptionItemCreateWithPriceAndProductSchema,
  ])
  .meta({ ref: 'SubscriptionUpdateItems' })

export type SubscriptionUpdateItems = z.infer<typeof SubscriptionUpdateItemsSchema>

export const SubscriptionUpdateSchema = z
  .object({
    customer_id: CustomerIdSchema.meta({
      description:
        'Paddle ID of the customer that this subscription is for, prefixed with `ctm_`. Include to change the customer for a subscription.',
    }).exactOptional(),
    address_id: AddressIdSchema.meta({
      description:
        'Paddle ID of the address that this subscription is for, prefixed with `add_`. Include to change the address for a subscription.',
    }).exactOptional(),
    business_id: z
      .union([BusinessIdSchema, z.null()])
      .meta({
        description:
          'Paddle ID of the business that this subscription is for, prefixed with `biz_`. Include to change the business for a subscription.',
      })
      .exactOptional(),
    currency_code: CurrencyCodeSchema.meta({
      description:
        'Supported three-letter ISO 4217 currency code. Include to change the currency that a subscription bills in. When changing `collection_mode` to `manual`, you may need to change currency code to `USD`, `EUR`, or `GBP`.',
    }).exactOptional(),
    next_billed_at: TimestampSchema.meta({
      description:
        'RFC 3339 datetime string of when this subscription is next scheduled to be billed. Include to change the next billing date.',
    }).exactOptional(),
    discount: z
      .union([SubscriptionUpdateDiscountSchema, z.null()])
      .meta({
        description:
          'Details of the discount applied to this subscription. Include to add a discount to a subscription. `null` to remove a discount.',
      })
      .exactOptional(),
    collection_mode: CollectionModeSchema.meta({
      description:
        'How payment is collected for transactions created for this subscription. `automatic` for checkout, `manual` for invoices.',
    }).exactOptional(),
    billing_details: z
      .union([BillingDetailsUpdateSchema, z.null()])
      .meta({
        description:
          'Details for invoicing. Required if `collection_mode` is `manual`. `null` if changing `collection_mode` to `automatic`.',
      })
      .exactOptional(),
    scheduled_change: z
      .null()
      .meta({
        description:
          "Change that's scheduled to be applied to a subscription. When updating, you may only set to `null` to remove a scheduled change. Use the pause subscription, cancel subscription, and resume subscription operations to create scheduled changes.",
      })
      .exactOptional(),
    items: z
      .array(SubscriptionUpdateItemsSchema)
      .min(1)
      .max(100)
      .meta({
        description:
          'List of items on this subscription. Only recurring items may be added. Send the complete list of items that should be on this subscription, including existing items to retain.',
      })
      .exactOptional(),
    custom_data: z
      .union([CustomDataSchema, z.null()])
      .meta({ description: 'Your own structured key-value data.' })
      .exactOptional(),
    proration_billing_mode: SubscriptionUpdateProrationBillingModeSchema.exactOptional(),
    on_payment_failure:
      SubscriptionOnPaymentFailureSchema.default('prevent_change').exactOptional(),
  })
  .meta({ description: 'Represents a subscription entity when updating subscriptions.' })
  .meta({ ref: 'SubscriptionUpdate' })

export type SubscriptionUpdate = z.infer<typeof SubscriptionUpdateSchema>

export const UpdateSummaryResultActionSchema = z
  .enum(['credit', 'charge'])
  .meta({
    description: 'Whether the subscription change results in a prorated credit or a charge.',
  })
  .meta({ ref: 'UpdateSummaryResultAction' })

export type UpdateSummaryResultAction = z.infer<typeof UpdateSummaryResultActionSchema>

export const UpdateSummaryResultSchema = z
  .object({
    action: UpdateSummaryResultActionSchema.meta({
      description: 'Whether the subscription change results in a prorated credit or a charge.',
    }),
    amount: z
      .string()
      .meta({
        description: 'Amount representing the result of this update, either a charge or a credit.',
      }),
    currency_code: CurrencyCodeSchema.meta({
      description: 'Three-letter ISO 4217 currency code for the transaction or adjustment.',
    }),
  })
  .meta({
    description:
      'Details of the result of credits and charges. Where the total of any credit adjustments is greater than the total charge, the result is a prorated credit; otherwise, the result is a prorated charge.',
  })
  .meta({ ref: 'UpdateSummaryResult' })

export type UpdateSummaryResult = z.infer<typeof UpdateSummaryResultSchema>

export const UpdateSummarySchema = z
  .object({
    credit: MoneySchema.meta({
      description:
        'Details of any credit adjustments created for this update. Paddle creates adjustments against existing transactions when prorating.',
    }),
    charge: MoneySchema.meta({
      description:
        'Details of the transaction to be created for this update. Paddle creates a transaction to bill for new charges.',
    }),
    result: UpdateSummaryResultSchema.meta({
      description:
        'Details of the result of credits and charges. Where the total of any credit adjustments is greater than the total charge, the result is a prorated credit; otherwise, the result is a prorated charge.',
    }),
  })
  .meta({
    description:
      'Impact of this subscription change. Includes whether the change results in a charge or credit, and totals for prorated amounts.',
  })
  .meta({ ref: 'UpdateSummary' })

export type UpdateSummary = z.infer<typeof UpdateSummarySchema>

export const SubscriptionPreviewSchema = z
  .object({
    status: StatusSubscriptionSchema,
    customer_id: CustomerIdSchema.meta({
      description: 'Paddle ID of the customer that this subscription is for, prefixed with `ctm_`.',
    }),
    address_id: AddressIdSchema.meta({
      description: 'Paddle ID of the address that this subscription is for, prefixed with `add_`.',
    }),
    business_id: z
      .union([BusinessIdSchema, z.null()])
      .meta({
        description:
          'Paddle ID of the business that this subscription is for, prefixed with `biz_`.',
      }),
    currency_code: CurrencyCodeSchema.meta({
      description:
        'Supported three-letter ISO 4217 currency code. Transactions for this subscription are created in this currency. Must be `USD`, `EUR`, or `GBP` if `collection_mode` is `manual`.',
    }),
    created_at: CreatedAtSchema.meta({ readOnly: true }),
    updated_at: UpdatedAtSchema.meta({ readOnly: true }),
    started_at: z
      .union([TimestampSchema, z.null()])
      .meta({
        description:
          'RFC 3339 datetime string of when this subscription started. This may be different from `first_billed_at` if the subscription started in trial.',
        readOnly: true,
      }),
    first_billed_at: z
      .union([TimestampSchema, z.null()])
      .meta({
        description:
          'RFC 3339 datetime string of when this subscription was first billed. This may be different from `started_at` if the subscription started in trial.',
        readOnly: true,
      }),
    next_billed_at: z
      .union([TimestampSchema, z.null()])
      .meta({
        description:
          'RFC 3339 datetime string of when this subscription is next scheduled to be billed.',
      }),
    paused_at: z
      .union([TimestampSchema, z.null()])
      .meta({
        description:
          'RFC 3339 datetime string of when this subscription was paused. Set automatically by Paddle when the pause subscription operation is used. `null` if not paused.',
        readOnly: true,
      }),
    canceled_at: z
      .union([TimestampSchema, z.null()])
      .meta({
        description:
          'RFC 3339 datetime string of when this subscription was canceled. Set automatically by Paddle when the cancel subscription operation is used. `null` if not canceled.',
        readOnly: true,
      }),
    discount: z
      .union([SubscriptionDiscountSchema, z.null()])
      .meta({ description: 'Details of the discount applied to this subscription.' }),
    collection_mode: CollectionModeSchema.default('automatic').meta({
      description:
        'How payment is collected for transactions created for this subscription. `automatic` for checkout, `manual` for invoices.',
    }),
    billing_details: z
      .union([BillingDetailsSchema, z.null()])
      .meta({ description: 'Details for invoicing. Required if `collection_mode` is `manual`.' }),
    current_billing_period: z
      .union([TimePeriodSchema, z.null()])
      .meta({
        description:
          'Current billing period for this subscription. Set automatically by Paddle based on the billing cycle. `null` for `paused` and `canceled` subscriptions.',
        readOnly: true,
      }),
    billing_cycle: DurationSchema.meta({
      description:
        'How often this subscription renews. Set automatically by Paddle based on the prices on this subscription.',
      readOnly: true,
    }),
    scheduled_change: z
      .union([SubscriptionScheduledChangeSchema, z.null()])
      .meta({
        description:
          "Change that's scheduled to be applied to a subscription. Use the pause subscription, cancel subscription, and resume subscription operations to create scheduled changes. `null` if no scheduled changes.",
      }),
    management_urls: SubscriptionManagementUrlsSchema.meta({ readOnly: true }),
    items: z
      .array(ItemSubscriptionSchema)
      .min(1)
      .max(100)
      .meta({
        description: 'List of items on this subscription. Only recurring items are returned.',
        readOnly: true,
      }),
    custom_data: z
      .union([CustomDataSchema, z.null()])
      .meta({ description: 'Your own structured key-value data.' }),
    immediate_transaction: z
      .union([SubscriptionNextTransactionSchema, z.null()])
      .meta({
        description:
          'Preview of the immediate transaction created as a result of changes to the subscription. Returns a complete object where `proration_billing_mode` is `prorated_immediately` or `full_immediately`; `null` otherwise.',
        readOnly: true,
      }),
    next_transaction: z
      .union([SubscriptionNextTransactionSchema, z.null()])
      .meta({
        description:
          'Preview of the next transaction for this subscription. Includes charges created where `proration_billing_mode` is `prorated_next_billing_period` or `full_next_billing_period`, as well as one-time charges. `null` if the subscription is scheduled to cancel or pause.',
        readOnly: true,
      }),
    recurring_transaction_details: TransactionPreviewDetailsSchema.meta({
      description:
        'Preview of the recurring transaction for this subscription. This is what the customer can expect to be billed when there are no prorated or one-time charges.',
      readOnly: true,
    }),
    update_summary: z.union([UpdateSummarySchema, z.null()]).meta({ readOnly: true }),
    import_meta: z
      .union([ImportMetaSubscriptionSchema, z.null()])
      .meta({
        description: 'Import information for this entity. `null` if this entity is not imported.',
      }),
    consent_requirements: z
      .array(SubscriptionConsentRequirementSchema)
      .meta({
        description:
          "List of active consent requirements for the subscription's current billing period.",
      }),
  })
  .meta({ description: 'Represents a subscription preview when previewing a subscription.' })
  .meta({ ref: 'SubscriptionPreview' })

export type SubscriptionPreview = z.infer<typeof SubscriptionPreviewSchema>

export const SubscriptionCancelSchema = z
  .object({
    effective_from: z
      .union([EffectiveFromSchema, z.null()])
      .default('next_billing_period')
      .exactOptional(),
  })
  .meta({ ref: 'SubscriptionCancel' })

export type SubscriptionCancel = z.infer<typeof SubscriptionCancelSchema>

export const SubscriptionPauseSchema = z
  .object({
    effective_from: z
      .union([EffectiveFromSchema, z.null()])
      .default('next_billing_period')
      .exactOptional(),
    resume_at: z
      .union([TimestampSchema, z.null()])
      .meta({
        description:
          'RFC 3339 datetime string of when the paused subscription should resume. Omit to pause indefinitely until resumed.',
      })
      .exactOptional(),
    on_resume: SubscriptionOnResumeSchema.default('start_new_billing_period').exactOptional(),
  })
  .meta({ ref: 'SubscriptionPause' })

export type SubscriptionPause = z.infer<typeof SubscriptionPauseSchema>

export const SubscriptionResumeOnDateSchema = z
  .object({
    effective_from: TimestampSchema.meta({
      description:
        'When this scheduled change should take effect from. RFC 3339 datetime string of when the subscription should resume.\n\nValid where subscriptions are `active` with a scheduled change to pause, or where they have the status of `paused`.',
    }),
    on_resume: SubscriptionOnResumeSchema.default('start_new_billing_period').exactOptional(),
  })
  .meta({ ref: 'SubscriptionResumeOnDate' })

export type SubscriptionResumeOnDate = z.infer<typeof SubscriptionResumeOnDateSchema>

export const EffectiveFromImmediatelySchema = z
  .literal('immediately')
  .meta({ ref: 'EffectiveFromImmediately' })

export type EffectiveFromImmediately = z.infer<typeof EffectiveFromImmediatelySchema>

export const SubscriptionResumeImmediatelySchema = z
  .object({
    effective_from: z
      .union([EffectiveFromImmediatelySchema, z.null()])
      .default('immediately')
      .meta({
        description:
          'When this subscription change should take effect from. You can pass `immediately` to resume immediately.\n\nValid where subscriptions have the status of `paused`.\n\nDefaults to `immediately` if omitted.',
      }),
    on_resume: SubscriptionOnResumeSchema.default('start_new_billing_period').exactOptional(),
  })
  .meta({ ref: 'SubscriptionResumeImmediately' })

export type SubscriptionResumeImmediately = z.infer<typeof SubscriptionResumeImmediatelySchema>

export const EmptyObjectSchema = z.strictObject({}).meta({ ref: 'EmptyObject' })

export type EmptyObject = z.infer<typeof EmptyObjectSchema>

export const SubscriptionResumeSchema = z
  .xor([
    SubscriptionResumeOnDateSchema,
    SubscriptionResumeImmediatelySchema,
    z.null(),
    EmptyObjectSchema,
  ])
  .meta({ ref: 'SubscriptionResume' })

export type SubscriptionResume = z.infer<typeof SubscriptionResumeSchema>

export const TransactionAdjustmentsTotalsIncludeBreakdownSchema = z
  .object({
    credit: z
      .string()
      .meta({ description: 'Total amount of credit adjustments.', examples: ['8250'] }),
    refund: z
      .string()
      .meta({ description: 'Total amount of refund adjustments.', examples: ['8250'] }),
    chargeback: z
      .string()
      .meta({ description: 'Total amount of chargeback adjustments.', examples: ['0'] }),
  })
  .meta({ description: 'Breakdown of the total adjustments by adjustment action.' })
  .meta({ ref: 'TransactionAdjustmentsTotalsIncludeBreakdown' })

export type TransactionAdjustmentsTotalsIncludeBreakdown = z.infer<
  typeof TransactionAdjustmentsTotalsIncludeBreakdownSchema
>

export const TransactionAdjustmentsTotalsIncludeSchema = z
  .object({
    subtotal: z
      .string()
      .meta({ description: 'Total before tax.', examples: ['15000'], readOnly: true }),
    tax: z
      .string()
      .meta({ description: 'Total tax on the subtotal.', examples: ['1500'], readOnly: true }),
    total: z
      .string()
      .meta({ description: 'Total after tax.', examples: ['16500'], readOnly: true }),
    fee: z
      .string()
      .meta({ description: 'Total fee taken by Paddle.', examples: ['300'], readOnly: true }),
    retained_fee: z
      .string()
      .meta({
        description: 'Total gateway fee retained by Paddle.',
        examples: ['300'],
        readOnly: true,
      }),
    earnings: z
      .string()
      .meta({
        description:
          'Total earnings. This is the subtotal minus the fee.\nFor tax adjustments, this value is negative, which means a positive effect in the transaction earnings.\nThis is because the fee is originally calculated from the transaction total, so if a tax adjustment is made,\nthen the fee portion of it is returned.\nAs a result, the earnings from all the adjustments performed could be either negative, positive or zero.',
        examples: ['14700'],
        readOnly: true,
      }),
    breakdown: TransactionAdjustmentsTotalsIncludeBreakdownSchema.meta({
      description: 'Breakdown of the total adjustments by adjustment action.',
    }),
    currency_code: CurrencyCodeSchema.meta({
      description: 'Three-letter ISO 4217 currency code used for adjustments for this transaction.',
    }),
  })
  .meta({
    description:
      'Breakdown of all the adjustments made against a transaction in the transaction currency.',
    readOnly: true,
  })
  .meta({ ref: 'TransactionAdjustmentsTotalsInclude' })

export type TransactionAdjustmentsTotalsInclude = z.infer<
  typeof TransactionAdjustmentsTotalsIncludeSchema
>

export const SubscriptionTransactionIncludesSchema = z
  .object({
    id: TransactionIdSchema.meta({ readOnly: true }),
    status: TransactionStatusSchema,
    customer_id: z
      .union([CustomerIdSchema, z.null()])
      .meta({
        description:
          'Paddle ID of the customer that this transaction is for, prefixed with `ctm_`.',
      }),
    address_id: z
      .union([AddressIdSchema, z.null()])
      .meta({
        description: 'Paddle ID of the address that this transaction is for, prefixed with `add_`.',
      }),
    business_id: z
      .union([BusinessIdSchema, z.null()])
      .meta({
        description:
          'Paddle ID of the business that this transaction is for, prefixed with `biz_`.',
      }),
    custom_data: z
      .union([CustomDataSchema, z.null()])
      .meta({ description: 'Your own structured key-value data.' }),
    currency_code: CurrencyCodeSchema.meta({
      description:
        'Supported three-letter ISO 4217 currency code. Must be `USD`, `EUR`, or `GBP` if `collection_mode` is `manual`.',
    }),
    origin: PublicTransactionOriginSchema.meta({
      description: 'Describes how this transaction was created.',
    }),
    subscription_id: z
      .union([SubscriptionIdSchema, z.null()])
      .meta({
        description:
          'Paddle ID of the subscription that this transaction is for, prefixed with `sub_`.',
      }),
    invoice_id: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'Paddle ID of the invoice that this transaction is related to, prefixed with `inv_`. Used for compatibility with the Paddle Invoice API, which is now deprecated. This field is scheduled to be removed in the next version of the Paddle API.',
        examples: ['inv_01ghbk4xjn4qdsmstcwzgcgg35'],
        deprecated: true,
        readOnly: true,
      }),
    invoice_number: z
      .union([DocumentNumberSchema, z.null()])
      .meta({
        description:
          'Invoice number for this transaction. Automatically generated by Paddle when you mark a transaction as `billed` where `collection_mode` is `manual`.',
      }),
    collection_mode: CollectionModeSchema.default('automatic').meta({
      description:
        'How payment is collected for this transaction. `automatic` for checkout, `manual` for invoices.',
    }),
    discount_id: z
      .union([DiscountIdSchema, z.null()])
      .meta({
        description: 'Paddle ID of the discount applied to this transaction, prefixed with `dsc_`.',
      }),
    billing_details: z
      .union([BillingDetailsSchema, z.null()])
      .meta({ description: 'Details for invoicing. Required if `collection_mode` is `manual`.' }),
    billing_period: z
      .union([TimePeriodSchema, z.null()])
      .meta({
        description:
          'Time period that this transaction is for. Set automatically by Paddle for subscription renewals to describe the period that charges are for.',
      }),
    items: z
      .array(TransactionItemSchema)
      .min(1)
      .max(100)
      .meta({
        description:
          'List of items on this transaction. For calculated totals, use `details.line_items`.',
      }),
    details: TransactionDetailsSchema.meta({ readOnly: true }),
    payments: z
      .array(TransactionPaymentAttemptSchema)
      .meta({
        description:
          'List of payment attempts for this transaction, including successful payments. Sorted by `created_at` in descending order, so most recent attempts are returned first.',
        readOnly: true,
      }),
    checkout: z.union([TransactionCheckoutSchema, z.null()]),
    created_at: CreatedAtSchema.meta({ readOnly: true }),
    updated_at: UpdatedAtSchema.meta({ readOnly: true }),
    billed_at: z
      .union([TimestampSchema, z.null()])
      .meta({
        description:
          "RFC 3339 datetime string of when this transaction was marked as `billed`. `null` for transactions that aren't `billed` or `completed`. Set automatically by Paddle.",
        readOnly: true,
      }),
    revised_at: z
      .union([TimestampSchema, z.null()])
      .meta({
        description:
          'RFC 3339 datetime string of when a transaction was revised. Revisions describe an update to customer information for a billed or completed transaction. `null` if not revised. Set automatically by Paddle.',
        readOnly: true,
      }),
    customer: CustomerSchema.meta({
      description:
        'Related customer for this transaction. Only returned if the API key has a Customers (Read) permission.',
    }).exactOptional(),
    address: AddressSchema.meta({
      description:
        'Related address for this transaction. Only returned if the API key has an Addresses (Read) permission.',
    }).exactOptional(),
    business: BusinessSchema.meta({
      description:
        'Related business for this transaction. Only returned if a business exists for this transaction and the API key has a Businesses (Read) permission.',
    }).exactOptional(),
    discount: DiscountSchema.meta({
      description:
        'Related discount for this transaction. Only returned if a discount exists for this transaction and the API key has a Discounts (Read) permission.',
    }).exactOptional(),
    adjustments: z
      .array(AdjustmentSchema)
      .meta({
        description:
          'Related adjustments for this transaction. Only returned if adjustments exist for this transaction and the API key has an Adjustments (Read) permission.',
      }),
    adjustments_totals: TransactionAdjustmentsTotalsIncludeSchema.meta({
      description:
        'Object containing totals for all adjustments on this transaction. Only returned if the API key has an Adjustments (Read) permission.',
    }).exactOptional(),
    available_payment_methods: z
      .array(PaymentMethodTypeSchema)
      .meta({ description: 'List of payment methods available for this transaction.' }),
  })
  .meta({ ref: 'SubscriptionTransactionIncludes' })

export type SubscriptionTransactionIncludes = z.infer<typeof SubscriptionTransactionIncludesSchema>

export const SubscriptionItemCreateWithPriceIdModelSchema = z
  .object({
    quantity: z
      .int()
      .min(1)
      .meta({ description: 'Quantity to bill for.', examples: [5] }),
    price_id: PriceIdSchema.meta({
      description: 'Paddle ID of an an existing catalog price to bill for.',
    }),
  })
  .meta({
    description:
      "Add a catalog item to a subscription. In this case, the product and price that you're billing for exist in your product catalog in Paddle.",
  })
  .meta({ ref: 'SubscriptionItemCreateWithPriceIdModel' })

export type SubscriptionItemCreateWithPriceIdModel = z.infer<
  typeof SubscriptionItemCreateWithPriceIdModelSchema
>

export const SubscriptionChargeCreateWithPriceInternalPriceModelSchema = z
  .object({
    product_id: ProductIdSchema.meta({
      description: 'Paddle ID for the product that this price is for, prefixed with `pro_`.',
    }),
    description: z
      .string()
      .min(2)
      .max(200)
      .meta({
        description:
          'Internal description for this price, not shown to customers. Typically notes for your team.',
      }),
    name: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'Name of this price, shown to customers at checkout and on invoices. Typically describes how often the related product bills.',
      })
      .exactOptional(),
    tax_mode: TaxModeSchema.default('account_setting').exactOptional(),
    unit_price: MoneySchema.meta({
      description:
        'Base price. This price applies to all customers, except for customers located in countries where you have `unit_price_overrides`.',
    }),
    unit_price_overrides: z
      .array(UnitPriceOverrideSchema)
      .meta({
        description:
          'List of unit price overrides. Use to override the base price with a custom price and currency for a country or group of countries.',
      })
      .exactOptional(),
    quantity: PriceQuantitySchema.meta({
      description:
        'Limits on how many times the related product can be purchased at this price. Useful for discount campaigns. If omitted, defaults to 1-100.',
    }).exactOptional(),
    custom_data: z
      .union([CustomDataSchema, z.null()])
      .meta({ description: 'Your own structured key-value data.' })
      .exactOptional(),
  })
  .meta({ ref: 'SubscriptionChargeCreateWithPriceInternalPriceModel' })

export type SubscriptionChargeCreateWithPriceInternalPriceModel = z.infer<
  typeof SubscriptionChargeCreateWithPriceInternalPriceModelSchema
>

export const SubscriptionChargeCreateWithPriceModelSchema = z
  .object({
    quantity: z
      .int()
      .min(1)
      .meta({ description: 'Quantity to bill for.', examples: [5] }),
    price: SubscriptionChargeCreateWithPriceInternalPriceModelSchema.meta({
      description:
        'Price object for a non-catalog item to bill for. Include a `product_id` to relate this non-catalog price to an existing catalog price.',
    }),
  })
  .meta({
    description:
      "Add a non-catalog price for an existing product in your catalog to a subscription. In this case, the product you're billing for is a catalog product, but you charge a specific price for it.",
  })
  .meta({ ref: 'SubscriptionChargeCreateWithPriceModel' })

export type SubscriptionChargeCreateWithPriceModel = z.infer<
  typeof SubscriptionChargeCreateWithPriceModelSchema
>

export const SubscriptionChargeCreateWithPriceAndProductPriceSchema = z
  .object({
    description: z
      .string()
      .min(2)
      .max(200)
      .meta({
        description:
          'Internal description for this price, not shown to customers. Typically notes for your team.',
      }),
    name: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'Name of this price, shown to customers at checkout and on invoices. Typically describes how often the related product bills.',
      })
      .exactOptional(),
    tax_mode: TaxModeSchema.default('account_setting').exactOptional(),
    unit_price: MoneySchema.meta({
      description:
        'Base price. This price applies to all customers, except for customers located in countries where you have `unit_price_overrides`.',
    }),
    unit_price_overrides: z
      .array(UnitPriceOverrideSchema)
      .meta({
        description:
          'List of unit price overrides. Use to override the base price with a custom price and currency for a country or group of countries.',
      })
      .exactOptional(),
    quantity: PriceQuantitySchema.meta({
      description:
        'Limits on how many times the related product can be purchased at this price. Useful for discount campaigns. If omitted, defaults to 1-100.',
    }).exactOptional(),
    custom_data: z
      .union([CustomDataSchema, z.null()])
      .meta({ description: 'Your own structured key-value data.' })
      .exactOptional(),
    product: TransactionSubscriptionProductCreateSchema.meta({
      description: 'Product object for a non-catalog item to charge for.',
    }),
  })
  .meta({
    description:
      'Price object for a non-catalog item to charge for. Include a `product` object to create a non-catalog product for this non-catalog price.',
  })
  .meta({ ref: 'SubscriptionChargeCreateWithPriceAndProductPrice' })

export type SubscriptionChargeCreateWithPriceAndProductPrice = z.infer<
  typeof SubscriptionChargeCreateWithPriceAndProductPriceSchema
>

export const SubscriptionChargeCreateWithPriceAndProductModelSchema = z
  .object({
    quantity: z
      .int()
      .min(1)
      .meta({ description: 'Quantity to bill for.', examples: [5] }),
    price: SubscriptionChargeCreateWithPriceAndProductPriceSchema.meta({
      description:
        'Price object for a non-catalog item to charge for. Include a `product` object to create a non-catalog product for this non-catalog price.',
    }),
  })
  .meta({
    description:
      "Add a non-catalog price for a non-catalog product in your catalog to a subscription. In this case, the product and price that you're billing for are specific to this transaction.",
  })
  .meta({ ref: 'SubscriptionChargeCreateWithPriceAndProductModel' })

export type SubscriptionChargeCreateWithPriceAndProductModel = z.infer<
  typeof SubscriptionChargeCreateWithPriceAndProductModelSchema
>

export const SubscriptionChargeItemsSchema = z
  .xor([
    SubscriptionItemCreateWithPriceIdModelSchema,
    SubscriptionChargeCreateWithPriceModelSchema,
    SubscriptionChargeCreateWithPriceAndProductModelSchema,
  ])
  .meta({ ref: 'SubscriptionChargeItems' })

export type SubscriptionChargeItems = z.infer<typeof SubscriptionChargeItemsSchema>

export const SubscriptionChargeSchema = z
  .strictObject({
    effective_from: EffectiveFromSchema.meta({
      description: 'When one-time charges should be billed.',
    }),
    items: z
      .array(SubscriptionChargeItemsSchema)
      .min(1)
      .max(100)
      .meta({
        description:
          "List of one-time charges to bill for. Only prices where the `billing_cycle` is `null` may be added.\n\nYou can charge for items that you've added to your catalog by passing the Paddle ID of an existing price entity, or you can charge for non-catalog items by passing a price object.\n\nNon-catalog items can be for existing products, or you can pass a product object as part of your price to charge for a non-catalog product.",
      }),
    on_payment_failure:
      SubscriptionOnPaymentFailureSchema.default('prevent_change').exactOptional(),
  })
  .meta({ description: 'Represents a one-time charge for a subscription.' })
  .meta({ ref: 'SubscriptionCharge' })

export type SubscriptionCharge = z.infer<typeof SubscriptionChargeSchema>

export const TaxSettingsSchema = z
  .object({
    default_tax_mode: DefaultTaxModeSchema.meta({
      description:
        'Default setting of how tax is calculated for prices. Used when prices have a `tax_mode` of `account_setting`.',
    }),
  })
  .meta({ description: 'Represents the tax settings for your account.' })
  .meta({ ref: 'TaxSettings' })

export type TaxSettings = z.infer<typeof TaxSettingsSchema>

export const TaxSettingsUpdateSchema = z
  .strictObject({
    default_tax_mode: DefaultTaxModeSchema.meta({
      description:
        'Default setting of how tax is calculated for prices. Used when prices have a `tax_mode` of `account_setting`.',
    }).exactOptional(),
  })
  .meta({ description: 'Represents the tax settings for your account when updating them.' })
  .meta({ ref: 'TaxSettingsUpdate' })

export type TaxSettingsUpdate = z.infer<typeof TaxSettingsUpdateSchema>

export const TransactionIncludesSchema = z
  .object({
    id: TransactionIdSchema.meta({ readOnly: true }),
    status: TransactionStatusSchema,
    customer_id: z
      .union([CustomerIdSchema, z.null()])
      .meta({
        description:
          'Paddle ID of the customer that this transaction is for, prefixed with `ctm_`.',
      }),
    address_id: z
      .union([AddressIdSchema, z.null()])
      .meta({
        description: 'Paddle ID of the address that this transaction is for, prefixed with `add_`.',
      }),
    business_id: z
      .union([BusinessIdSchema, z.null()])
      .meta({
        description:
          'Paddle ID of the business that this transaction is for, prefixed with `biz_`.',
      }),
    custom_data: z
      .union([CustomDataSchema, z.null()])
      .meta({ description: 'Your own structured key-value data.' }),
    currency_code: CurrencyCodeSchema.meta({
      description:
        'Supported three-letter ISO 4217 currency code. Must be `USD`, `EUR`, or `GBP` if `collection_mode` is `manual`.',
    }),
    origin: PublicTransactionOriginSchema.meta({
      description: 'Describes how this transaction was created.',
    }),
    subscription_id: z
      .union([SubscriptionIdSchema, z.null()])
      .meta({
        description:
          'Paddle ID of the subscription that this transaction is for, prefixed with `sub_`.',
      }),
    invoice_id: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'Paddle ID of the invoice that this transaction is related to, prefixed with `inv_`. Used for compatibility with the Paddle Invoice API, which is now deprecated. This field is scheduled to be removed in the next version of the Paddle API.',
        examples: ['inv_01ghbk4xjn4qdsmstcwzgcgg35'],
        deprecated: true,
        readOnly: true,
      }),
    invoice_number: z
      .union([DocumentNumberSchema, z.null()])
      .meta({
        description:
          'Invoice number for this transaction. Automatically generated by Paddle when you mark a transaction as `billed` where `collection_mode` is `manual`.',
      }),
    collection_mode: CollectionModeSchema.default('automatic').meta({
      description:
        'How payment is collected for this transaction. `automatic` for checkout, `manual` for invoices.',
    }),
    discount_id: z
      .union([DiscountIdSchema, z.null()])
      .meta({
        description: 'Paddle ID of the discount applied to this transaction, prefixed with `dsc_`.',
      }),
    billing_details: z
      .union([BillingDetailsSchema, z.null()])
      .meta({ description: 'Details for invoicing. Required if `collection_mode` is `manual`.' }),
    billing_period: z
      .union([TimePeriodSchema, z.null()])
      .meta({
        description:
          'Time period that this transaction is for. Set automatically by Paddle for subscription renewals to describe the period that charges are for.',
      }),
    items: z
      .array(TransactionItemSchema)
      .min(1)
      .max(100)
      .meta({
        description:
          'List of items on this transaction. For calculated totals, use `details.line_items`.',
      }),
    details: TransactionDetailsSchema.meta({ readOnly: true }),
    payments: z
      .array(TransactionPaymentAttemptSchema)
      .meta({
        description:
          'List of payment attempts for this transaction, including successful payments. Sorted by `created_at` in descending order, so most recent attempts are returned first.',
        readOnly: true,
      }),
    checkout: z.union([TransactionCheckoutSchema, z.null()]),
    created_at: CreatedAtSchema.meta({ readOnly: true }),
    updated_at: UpdatedAtSchema.meta({ readOnly: true }),
    billed_at: z
      .union([TimestampSchema, z.null()])
      .meta({
        description:
          "RFC 3339 datetime string of when this transaction was marked as `billed`. `null` for transactions that aren't `billed` or `completed`. Set automatically by Paddle.",
        readOnly: true,
      }),
    revised_at: z
      .union([TimestampSchema, z.null()])
      .meta({
        description:
          'RFC 3339 datetime string of when a transaction was revised. Revisions describe an update to customer information for a billed or completed transaction. `null` if not revised. Set automatically by Paddle.',
        readOnly: true,
      }),
    address: AddressSchema.meta({
      description:
        'Address for this transaction. Reflects the entity at the time it was added to the transaction, or its revision if `revised_at` is not `null`. Returned when the `include` parameter is used with the `address` value and the transaction has an `address_id`.',
    }).exactOptional(),
    adjustments: z
      .array(AdjustmentSchema)
      .meta({
        description:
          'List of adjustments for this transaction. Returned when the `include` parameter is used with the `adjustment` value and the transaction has adjustments.',
      })
      .exactOptional(),
    adjustments_totals: TransactionAdjustmentsTotalsIncludeSchema.meta({
      description:
        'Object containing totals for all adjustments on a transaction. Returned when the `include` parameter is used with the `adjustments_totals` value.',
    }).exactOptional(),
    business: BusinessSchema.meta({
      description:
        'Business for this transaction. Reflects the entity at the time it was added to the transaction, or its revision if `revised_at` is not `null`. Returned when the `include` parameter is used with the `business` value and the transaction has a `business_id`.',
    }).exactOptional(),
    customer: CustomerSchema.meta({
      description:
        'Customer for this transaction. Reflects the entity at the time it was added to the transaction, or its revision if `revised_at` is not `null`. Returned when the `include` parameter is used with the `customer` value and the transaction has a `customer_id`.',
    }).exactOptional(),
    discount: DiscountSchema.meta({
      description:
        'Discount for this transaction. Reflects the entity at the time it was added to the transaction. Returned when the `include` parameter is used with the `discount` value and the transaction has a `discount_id`.',
    }).exactOptional(),
    available_payment_methods: z
      .array(PaymentMethodTypeSchema)
      .meta({
        description:
          'List of available payment methods for this transaction. Returned when the `include` parameter is used with the `available_payment_methods` value.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents a transaction entity with included entities.' })
  .meta({ ref: 'TransactionIncludes' })

export type TransactionIncludes = z.infer<typeof TransactionIncludesSchema>

export const TransactionIncludeQuerySchema = z
  .enum([
    'address',
    'adjustments',
    'adjustments_totals',
    'available_payment_methods',
    'business',
    'customer',
    'discount',
  ])
  .meta({ ref: 'TransactionIncludeQuery' })

export type TransactionIncludeQuery = z.infer<typeof TransactionIncludeQuerySchema>

export const TransactionOriginQuerySchema = z
  .enum([
    'api',
    'subscription_charge',
    'subscription_payment_method_change',
    'subscription_recurring',
    'subscription_update',
    'subscription_import',
    'web',
  ])
  .meta({ ref: 'TransactionOriginQuery' })

export type TransactionOriginQuery = z.infer<typeof TransactionOriginQuerySchema>

export const TransactionStatusQuerySchema = z
  .enum(['draft', 'ready', 'billed', 'paid', 'completed', 'canceled', 'past_due'])
  .meta({ ref: 'TransactionStatusQuery' })

export type TransactionStatusQuery = z.infer<typeof TransactionStatusQuerySchema>

export const TransactionStatusCreateSchema = z
  .enum(['draft', 'ready', 'billed', 'paid', 'completed', 'canceled', 'past_due'])
  .meta({
    description:
      'Status of this transaction. You may set a transaction to `billed` or `canceled`, other statuses are set automatically by Paddle. Automatically-collected transactions may return `completed` if payment is captured successfully, or `past_due` if payment failed.',
  })
  .meta({ ref: 'TransactionStatusCreate' })

export type TransactionStatusCreate = z.infer<typeof TransactionStatusCreateSchema>

export const DiscountCustomSchema = z
  .strictObject({
    description: z
      .string()
      .min(1)
      .max(500)
      .meta({
        description:
          'Short description for this discount for your reference. Not shown to customers.',
      }),
    type: DiscountTypeSchema.meta({
      description:
        'Type of discount. Determines how this discount impacts the checkout or transaction total.',
    }),
    amount: z
      .string()
      .meta({
        description:
          'Amount to discount by. For `percentage` discounts, must be an amount between `0.01` and `100`. For `flat` and `flat_per_seat` discounts, amount in the lowest denomination for a currency.',
      }),
    recur: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Whether this discount applies for multiple subscription billing periods (`true`) or not (`false`). If omitted, defaults to `false`.',
      })
      .exactOptional(),
    maximum_recurring_intervals: z
      .union([z.int(), z.null()])
      .meta({
        description:
          "Number of subscription billing periods that this discount recurs for. Requires `recur`. `null` if this discount recurs forever.\n\nSubscription renewals, midcycle changes, and one-time charges billed to a subscription aren't considered a redemption. `times_used` is not incremented in these cases.",
      })
      .exactOptional(),
    custom_data: z
      .union([CustomDataSchema, z.null()])
      .meta({ description: 'Your own structured key-value data.' })
      .exactOptional(),
    restrict_to: z
      .union([z.array(z.string()), z.null()])
      .meta({
        description:
          'Product or price IDs that this discount is for. When including a product ID, all prices for that product can be discounted. `null` if this discount applies to all products and prices.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents a discount entity for a custom, non-catalog discount.' })
  .meta({ ref: 'DiscountCustom' })

export type DiscountCustom = z.infer<typeof DiscountCustomSchema>

export const TransactionItemCreateWithPriceIdSchema = z
  .object({
    quantity: z.int().min(1).meta({ description: 'Quantity of this item on the transaction.' }),
    proration: z
      .union([TransactionItemProrationSchema, z.null()])
      .meta({
        description:
          'How proration was calculated for this item. Populated when a transaction is created from a subscription change, where `proration_billing_mode` was `prorated_immediately` or `prorated_next_billing_period`. Set automatically by Paddle.',
        readOnly: true,
      })
      .exactOptional(),
    price_id: PriceIdSchema.meta({
      description:
        'Paddle ID of an existing catalog price to add to this transaction, prefixed with `pri_`.',
      writeOnly: true,
    }),
  })
  .meta({
    description:
      "Add a catalog item to a transaction. In this case, the product and price that you're billing for exist in your product catalog in Paddle.",
  })
  .meta({ ref: 'TransactionItemCreateWithPriceId' })

export type TransactionItemCreateWithPriceId = z.infer<
  typeof TransactionItemCreateWithPriceIdSchema
>

export const TransactionItemCreateWithPriceSchema = z
  .object({
    quantity: z.int().min(1).meta({ description: 'Quantity of this item on the transaction.' }),
    proration: z
      .union([TransactionItemProrationSchema, z.null()])
      .meta({
        description:
          'How proration was calculated for this item. Populated when a transaction is created from a subscription change, where `proration_billing_mode` was `prorated_immediately` or `prorated_next_billing_period`. Set automatically by Paddle.',
        readOnly: true,
      })
      .exactOptional(),
    price: TransactionPriceCreateWithProductIdSchema.meta({
      description:
        'Price object for a non-catalog item to charge for. Include a `product_id` to relate this non-catalog price to an existing catalog price.',
    }),
  })
  .meta({
    description:
      "Add a non-catalog price for an existing product in your catalog to a transaction. In this case, the product you're billing for is a catalog product, but you charge a specific price for it.",
  })
  .meta({ ref: 'TransactionItemCreateWithPrice' })

export type TransactionItemCreateWithPrice = z.infer<typeof TransactionItemCreateWithPriceSchema>

export const TransactionItemCreateWithPriceAndProductSchema = z
  .object({
    quantity: z.int().min(1).meta({ description: 'Quantity of this item on the transaction.' }),
    proration: z
      .union([TransactionItemProrationSchema, z.null()])
      .meta({
        description:
          'How proration was calculated for this item. Populated when a transaction is created from a subscription change, where `proration_billing_mode` was `prorated_immediately` or `prorated_next_billing_period`. Set automatically by Paddle.',
        readOnly: true,
      })
      .exactOptional(),
    price: TransactionPriceCreateWithProductSchema.meta({
      description:
        'Price object for a non-catalog item to charge for. Include a `product` object to create a non-catalog product for this non-catalog price.',
    }),
  })
  .meta({
    description:
      "Add a non-catalog price for a non-catalog product in your catalog to a transaction. In this case, the product and price that you're billing for are specific to this transaction.",
  })
  .meta({ ref: 'TransactionItemCreateWithPriceAndProduct' })

export type TransactionItemCreateWithPriceAndProduct = z.infer<
  typeof TransactionItemCreateWithPriceAndProductSchema
>

export const TransactionItemCreateSchema = z
  .xor([
    TransactionItemCreateWithPriceIdSchema,
    TransactionItemCreateWithPriceSchema,
    TransactionItemCreateWithPriceAndProductSchema,
  ])
  .meta({ ref: 'TransactionItemCreate' })

export type TransactionItemCreate = z.infer<typeof TransactionItemCreateSchema>

export const TransactionCheckoutCreateSchema = z
  .object({
    url: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'Checkout URL to use for the payment link for this transaction. Pass the URL for an approved domain, or `null` to set to your default payment URL.\n\nPaddle returns a unique payment link composed of the URL passed or your default payment URL + `?_ptxn=` and the Paddle ID for this transaction.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Paddle Checkout details for this transaction. You may pass a URL when creating or updating an automatically-collected transaction, or when creating or updating a manually-collected transaction where `billing_details.enable_checkout` is `true`.',
  })
  .meta({ ref: 'TransactionCheckoutCreate' })

export type TransactionCheckoutCreate = z.infer<typeof TransactionCheckoutCreateSchema>

export const TransactionCreateSchema = z
  .object({
    id: TransactionIdSchema.meta({ readOnly: true }).exactOptional(),
    status: TransactionStatusCreateSchema.meta({
      description:
        'Status of this transaction. You may set a transaction to `billed` when creating,\nor omit to let Paddle set the status. Transactions are created as `ready` if they have\nan `address_id`, `customer_id`, and `items`, otherwise they are created as `draft`.\n\nMarking as `billed` when creating is typically used when working with manually-collected\ntransactions as part of an invoicing workflow. Billed transactions cannot be updated, only canceled.',
    }).exactOptional(),
    customer_id: z
      .union([CustomerIdSchema, z.null()])
      .meta({
        description:
          'Paddle ID of the customer that this transaction is for, prefixed with `ctm_`. If omitted, transaction status is `draft`.',
      })
      .exactOptional(),
    address_id: z
      .union([AddressIdSchema, z.null()])
      .meta({
        description:
          'Paddle ID of the address that this transaction is for, prefixed with `add_`. Requires `customer_id`. If omitted, transaction status is `draft`.',
      })
      .exactOptional(),
    business_id: z
      .union([BusinessIdSchema, z.null()])
      .meta({
        description:
          'Paddle ID of the business that this transaction is for, prefixed with `biz_`. Requires `customer_id`. ',
      })
      .exactOptional(),
    custom_data: z
      .union([CustomDataSchema, z.null()])
      .meta({ description: 'Your own structured key-value data.' })
      .exactOptional(),
    currency_code: z
      .union([CurrencyCodeSchema, z.null()])
      .meta({
        description:
          'Supported three-letter ISO 4217 currency code. Must be `USD`, `EUR`, or `GBP` if `collection_mode` is `manual`.',
      })
      .exactOptional(),
    origin: PublicTransactionOriginSchema.exactOptional(),
    subscription_id: z
      .union([SubscriptionIdSchema, z.null()])
      .meta({
        description:
          'Paddle ID of the subscription that this transaction is for, prefixed with `sub_`.',
      })
      .exactOptional(),
    invoice_id: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'Paddle ID of the invoice that this transaction is related to, prefixed with `inv_`. Used for compatibility with the Paddle Invoice API, which is now deprecated. This field is scheduled to be removed in the next version of the Paddle API.',
        examples: ['inv_01ghbk4xjn4qdsmstcwzgcgg35'],
        deprecated: true,
        readOnly: true,
      })
      .exactOptional(),
    invoice_number: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'Invoice number for this transaction. Automatically generated by Paddle when you mark a transaction as `billed` where `collection_mode` is `manual`.',
        examples: ['123-45678'],
        readOnly: true,
      })
      .exactOptional(),
    collection_mode: CollectionModeSchema.default('automatic')
      .meta({
        description:
          'How payment is collected for this transaction. `automatic` for checkout, `manual` for invoices. If omitted, defaults to `automatic`.',
      })
      .exactOptional(),
    discount_id: z
      .union([DiscountIdSchema, z.null()])
      .meta({
        description:
          'Paddle ID of the discount to apply to this transaction, prefixed with `dsc_`. Send one of `discount_id` or `discount`.',
      })
      .exactOptional(),
    discount: z
      .union([DiscountCustomSchema, z.null()])
      .meta({
        description:
          'Apply a non-catalog discount to a transaction. Send one of `discount_id` or `discount`.',
      })
      .exactOptional(),
    billing_details: z
      .union([BillingDetailsCreateSchema, z.null()])
      .meta({ description: 'Details for invoicing. Required if `collection_mode` is `manual`.' })
      .exactOptional(),
    billing_period: z
      .union([TimePeriodSchema, z.null()])
      .meta({
        description:
          'Time period that this transaction is for. Set automatically by Paddle for subscription renewals to describe the period that charges are for.',
      })
      .exactOptional(),
    items: z
      .array(TransactionItemCreateSchema)
      .min(1)
      .max(100)
      .meta({
        description:
          "List of items to charge for. You can charge for items that you've added to your catalog by passing the Paddle ID of an existing price entity, or you can charge for non-catalog items by passing a price object.\n\nNon-catalog items can be for existing products, or you can pass a product object as part of your price to charge for a non-catalog product.",
      }),
    details: TransactionDetailsSchema.meta({ readOnly: true }).exactOptional(),
    payments: z
      .array(TransactionPaymentAttemptSchema)
      .meta({
        description:
          'List of payment attempts for this transaction, including successful payments. Sorted by `created_at` in descending order, so most recent attempts are returned first.',
        readOnly: true,
      })
      .exactOptional(),
    checkout: z
      .union([TransactionCheckoutCreateSchema, z.null()])
      .meta({
        description:
          'Paddle Checkout details for this transaction. You may pass a URL when creating or updating an automatically-collected transaction, or when creating or updating a manually-collected transaction where `billing_details.enable_checkout` is `true`.',
      })
      .exactOptional(),
    created_at: CreatedAtSchema.meta({ readOnly: true }).exactOptional(),
    updated_at: UpdatedAtSchema.meta({ readOnly: true }).exactOptional(),
    billed_at: z
      .union([TimestampSchema, z.null()])
      .meta({
        description:
          "RFC 3339 datetime string of when this transaction was marked as `billed`. `null` for transactions that aren't `billed` or `completed`. Set automatically by Paddle.",
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents a transaction entity when creating transactions.' })
  .meta({ ref: 'TransactionCreate' })

export type TransactionCreate = z.infer<typeof TransactionCreateSchema>

export const TransactionItemUpdateSchema = z
  .xor([
    TransactionItemCreateWithPriceIdSchema,
    TransactionItemCreateWithPriceSchema,
    TransactionItemCreateWithPriceAndProductSchema,
  ])
  .meta({ ref: 'TransactionItemUpdate' })

export type TransactionItemUpdate = z.infer<typeof TransactionItemUpdateSchema>

export const UpdateTransactionSchema = z
  .object({
    id: TransactionIdSchema.meta({ readOnly: true }).exactOptional(),
    status: TransactionStatusSchema.meta({
      description:
        'Status of this transaction. You may set a transaction to `billed` or `canceled`. Billed transactions cannot be updated, only canceled.\n\nFor manually-collected transactions, marking as `billed` is essentially issuing an invoice.\n\nYou can cancel transactions that are `draft`, `ready`, `billed`, or `past_due`, except transactions that Paddle created for a subscription and automatically-collected transactions that are `past_due`.',
    }).exactOptional(),
    customer_id: z
      .union([CustomerIdSchema, z.null()])
      .meta({
        description:
          'Paddle ID of the customer that this transaction is for, prefixed with `ctm_`.',
      })
      .exactOptional(),
    address_id: z
      .union([AddressIdSchema, z.null()])
      .meta({
        description: 'Paddle ID of the address that this transaction is for, prefixed with `add_`.',
      })
      .exactOptional(),
    business_id: z
      .union([BusinessIdSchema, z.null()])
      .meta({
        description:
          'Paddle ID of the business that this transaction is for, prefixed with `biz_`.',
      })
      .exactOptional(),
    custom_data: z
      .union([CustomDataSchema, z.null()])
      .meta({ description: 'Your own structured key-value data.' })
      .exactOptional(),
    currency_code: z
      .union([CurrencyCodeSchema, z.null()])
      .meta({
        description:
          'Supported three-letter ISO 4217 currency code. Must be `USD`, `EUR`, or `GBP` if `collection_mode` is `manual`.',
      })
      .exactOptional(),
    origin: PublicTransactionOriginSchema.exactOptional(),
    subscription_id: z
      .union([SubscriptionIdSchema, z.null()])
      .meta({
        description:
          'Paddle ID of the subscription that this transaction is for, prefixed with `sub_`.',
      })
      .exactOptional(),
    invoice_id: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'Paddle ID of the invoice that this transaction is related to, prefixed with `inv_`. Used for compatibility with the Paddle Invoice API, which is now deprecated. This field is scheduled to be removed in the next version of the Paddle API.',
        examples: ['inv_01ghbk4xjn4qdsmstcwzgcgg35'],
        deprecated: true,
        readOnly: true,
      })
      .exactOptional(),
    invoice_number: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'Invoice number for this transaction. Automatically generated by Paddle when you mark a transaction as `billed` where `collection_mode` is `manual`.',
        examples: ['123-45678'],
        readOnly: true,
      })
      .exactOptional(),
    collection_mode: CollectionModeSchema.meta({
      description:
        'How payment is collected for this transaction. `automatic` for checkout, `manual` for invoices.',
    }).exactOptional(),
    discount_id: z
      .union([DiscountIdSchema, z.null()])
      .meta({
        description:
          'Paddle ID of the discount to apply to this transaction, prefixed with `dsc_`. Send one of `discount_id` or `discount`.',
      })
      .exactOptional(),
    discount: z
      .union([DiscountCustomSchema, z.null()])
      .meta({
        description:
          'Apply a non-catalog discount to a transaction. Send one of `discount_id` or `discount`.',
      })
      .exactOptional(),
    billing_details: z
      .union([BillingDetailsUpdateSchema, z.null()])
      .meta({ description: 'Details for invoicing. Required if `collection_mode` is `manual`.' })
      .exactOptional(),
    billing_period: z
      .union([TimePeriodSchema, z.null()])
      .meta({
        description:
          'Time period that this transaction is for. Set automatically by Paddle for subscription renewals to describe the period that charges are for.',
      })
      .exactOptional(),
    items: z
      .array(TransactionItemUpdateSchema)
      .min(1)
      .max(100)
      .meta({
        description:
          'List of items on this transaction.\n\nWhen making a request, each object must contain either a `price_id` or a `price` object, and a `quantity`.\n\nInclude a `price_id` to charge for an existing catalog item, or a `price` object to charge for a non-catalog item.',
      })
      .exactOptional(),
    details: TransactionDetailsSchema.meta({ readOnly: true }).exactOptional(),
    payments: z
      .array(TransactionPaymentAttemptSchema)
      .meta({
        description:
          'List of payment attempts for this transaction, including successful payments. Sorted by `created_at` in descending order, so most recent attempts are returned first.',
        readOnly: true,
      })
      .exactOptional(),
    checkout: z
      .union([TransactionCheckoutCreateSchema, z.null()])
      .meta({
        description:
          'Paddle Checkout details for this transaction. You may pass a URL when creating or updating an automatically-collected transaction, or when creating or updating a manually-collected transaction where `billing_details.enable_checkout` is `true`.',
      })
      .exactOptional(),
    created_at: CreatedAtSchema.meta({ readOnly: true }).exactOptional(),
    updated_at: UpdatedAtSchema.meta({ readOnly: true }).exactOptional(),
    billed_at: z
      .union([TimestampSchema, z.null()])
      .meta({
        description:
          "RFC 3339 datetime string of when this transaction was marked as `billed`. `null` for transactions that aren't `billed` or `completed`. Set automatically by Paddle.",
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents a transaction entity when updating transactions.' })
  .meta({ ref: 'UpdateTransaction' })

export type UpdateTransaction = z.infer<typeof UpdateTransactionSchema>

export const PricePreviewSchema = z
  .object({
    id: z
      .union([PriceIdSchema, z.null()])
      .meta({
        description:
          'Unique Paddle ID for this price, prefixed with `pri_`.\nThe value is null for custom prices being previewed.',
        readOnly: true,
      }),
    product_id: z
      .union([ProductIdSchema, z.null()])
      .meta({
        description:
          'Paddle ID for the product that this price is for, prefixed with `pro_`.\nThe value is null for custom products being previewed.',
      }),
    description: z
      .string()
      .min(2)
      .max(500)
      .meta({
        description:
          'Internal description for this price, not shown to customers. Typically notes for your team.',
      }),
    type: CatalogTypeSchema.default('standard'),
    name: z.union([PriceNameSchema, z.null()]),
    billing_cycle: z
      .union([DurationSchema, z.null()])
      .meta({
        description:
          'How often this price should be charged. `null` if price is non-recurring (one-time).',
      }),
    trial_period: z
      .union([PriceTrialDurationSchema, z.null()])
      .meta({
        description:
          'Trial period for the product related to this price. The billing cycle begins once the trial period is over. `null` for no trial period. Requires `billing_cycle`.',
      }),
    tax_mode: TaxModeSchema.default('account_setting'),
    unit_price: MoneySchema.meta({
      description:
        'Base price. This price applies to all customers, except for customers located in countries where you have `unit_price_overrides`.',
    }),
    unit_price_overrides: z
      .array(UnitPriceOverrideSchema)
      .max(250)
      .meta({
        description:
          'List of unit price overrides. Use to override the base price with a custom price and currency for a country or group of countries.',
      }),
    quantity: PriceQuantitySchema.meta({
      description:
        'Limits on how many times the related product can be purchased at this price. Useful for discount campaigns.',
    }),
    status: StatusSchema.default('active'),
    custom_data: z
      .union([CustomDataSchema, z.null()])
      .meta({ description: 'Your own structured key-value data.' }),
    import_meta: z
      .union([ImportMetaSchema, z.null()])
      .meta({
        description: 'Import information for this entity. `null` if this entity is not imported.',
      }),
    created_at: CreatedAtSchema.meta({ readOnly: true }),
    updated_at: UpdatedAtSchema.meta({ readOnly: true }),
  })
  .meta({ description: 'Represents a price preview entity.' })
  .meta({ ref: 'PricePreview' })

export type PricePreview = z.infer<typeof PricePreviewSchema>

export const TransactionPreviewItemSchema = z
  .object({
    quantity: z.int().meta({ description: 'Quantity of this item on the transaction.' }),
    include_in_totals: z
      .boolean()
      .default(true)
      .meta({
        description:
          'Whether this item should be included in totals for this transaction preview. Typically used to exclude one-time charges from calculations.',
      }),
    proration: z
      .union([TransactionItemProrationSchema, z.null()])
      .meta({
        description: 'How proration was calculated for this item. `null` for transaction previews.',
        readOnly: true,
      }),
    price: PricePreviewSchema.meta({ readOnly: true }),
  })
  .meta({ ref: 'TransactionPreviewItem' })

export type TransactionPreviewItem = z.infer<typeof TransactionPreviewItemSchema>

export const TransactionPreviewSchema = z
  .object({
    customer_id: z
      .union([CustomerIdSchema, z.null()])
      .meta({
        description:
          'Paddle ID of the customer that this transaction preview is for, prefixed with `ctm_`.',
      }),
    address_id: z
      .union([AddressIdSchema, z.null()])
      .meta({
        description:
          'Paddle ID of the address that this transaction preview is for, prefixed with `add_`. Send one of `address_id`, `customer_ip_address`, or the `address` object when previewing.',
      }),
    business_id: z
      .union([BusinessIdSchema, z.null()])
      .meta({
        description:
          'Paddle ID of the business that this transaction preview is for, prefixed with `biz_`.',
      }),
    currency_code: CurrencyCodeSchema.meta({
      description: 'Supported three-letter ISO 4217 currency code.',
    }),
    discount_id: z
      .union([DiscountIdSchema, z.null()])
      .meta({
        description:
          'Paddle ID of the discount applied to this transaction preview, prefixed with `dsc_`.',
      }),
    customer_ip_address: z
      .union([z.string(), z.null()])
      .meta({
        description:
          'IP address for this transaction preview. Send one of `address_id`, `customer_ip_address`, or the `address` object when previewing.',
      }),
    address: z
      .union([AddressPreviewSchema, z.null()])
      .meta({
        description:
          'Address for this transaction preview. Send one of `address_id`, `customer_ip_address`, or the `address` object when previewing.',
      }),
    ignore_trials: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Whether trials should be ignored for transaction preview calculations.\n\nBy default, recurring items with trials are considered to have a zero charge when previewing. Set to `true` to disable this.',
      }),
    items: z
      .array(TransactionPreviewItemSchema)
      .min(1)
      .max(100)
      .meta({ description: 'List of items to preview transaction calculations for.' }),
    details: TransactionPreviewDetailsSchema.meta({ readOnly: true }),
    available_payment_methods: z
      .array(PaymentMethodTypeSchema)
      .meta({
        description:
          'List of available payment methods for Paddle Checkout given the price and location information passed.',
        readOnly: true,
      }),
  })
  .meta({ description: 'Represents a transaction entity when previewing transactions.' })
  .meta({ ref: 'TransactionPreview' })

export type TransactionPreview = z.infer<typeof TransactionPreviewSchema>

export const TransactionPreviewItemWithPriceIdRequestSchema = z
  .object({
    quantity: z.int().meta({ description: 'Quantity of this item on the transaction.' }),
    include_in_totals: z
      .boolean()
      .default(true)
      .meta({
        description:
          'Whether this item should be included in totals for this transaction preview. Typically used to exclude one-time charges from calculations.',
      })
      .exactOptional(),
    proration: z
      .union([TransactionItemProrationSchema, z.null()])
      .meta({
        description: 'How proration was calculated for this item. `null` for transaction previews.',
        readOnly: true,
      })
      .exactOptional(),
    price_id: PriceIdSchema.meta({
      description:
        'Paddle ID of an existing catalog price to preview charging for, prefixed with `pri_`.',
      writeOnly: true,
    }),
  })
  .meta({
    description:
      "Add a catalog item to a transaction. In this case, the product and price that you're billing for exist in your product catalog in Paddle.",
  })
  .meta({ ref: 'TransactionPreviewItemWithPriceIdRequest' })

export type TransactionPreviewItemWithPriceIdRequest = z.infer<
  typeof TransactionPreviewItemWithPriceIdRequestSchema
>

export const TransactionPreviewItemWithPriceRequestSchema = z
  .object({
    quantity: z.int().meta({ description: 'Quantity of this item on the transaction.' }),
    include_in_totals: z
      .boolean()
      .default(true)
      .meta({
        description:
          'Whether this item should be included in totals for this transaction preview. Typically used to exclude one-time charges from calculations.',
      })
      .exactOptional(),
    proration: z
      .union([TransactionItemProrationSchema, z.null()])
      .meta({
        description: 'How proration was calculated for this item. `null` for transaction previews.',
        readOnly: true,
      })
      .exactOptional(),
    price: TransactionPriceCreateWithProductIdSchema.meta({
      description:
        'Price object for a non-catalog item to preview charging for. Include a `product_id` to relate this non-catalog price to an existing catalog price.',
    }),
  })
  .meta({
    description:
      "Add a non-catalog price for an existing product in your catalog to a transaction. In this case, the product you're billing for is a catalog product, but you charge a specific price for it.",
  })
  .meta({ ref: 'TransactionPreviewItemWithPriceRequest' })

export type TransactionPreviewItemWithPriceRequest = z.infer<
  typeof TransactionPreviewItemWithPriceRequestSchema
>

export const TransactionPreviewItemWithPriceAndProductRequestSchema = z
  .object({
    quantity: z.int().meta({ description: 'Quantity of this item on the transaction.' }),
    include_in_totals: z
      .boolean()
      .default(true)
      .meta({
        description:
          'Whether this item should be included in totals for this transaction preview. Typically used to exclude one-time charges from calculations.',
      })
      .exactOptional(),
    proration: z
      .union([TransactionItemProrationSchema, z.null()])
      .meta({
        description: 'How proration was calculated for this item. `null` for transaction previews.',
        readOnly: true,
      })
      .exactOptional(),
    price: TransactionPriceCreateWithProductSchema.meta({
      description:
        'Price object for a non-catalog item to preview charging for. Include a `product` object to create a non-catalog product for this non-catalog price.',
    }),
  })
  .meta({
    description:
      "Add a non-catalog price for a non-catalog product in your catalog to a transaction. In this case, the product and price that you're billing for are specific to this transaction.",
  })
  .meta({ ref: 'TransactionPreviewItemWithPriceAndProductRequest' })

export type TransactionPreviewItemWithPriceAndProductRequest = z.infer<
  typeof TransactionPreviewItemWithPriceAndProductRequestSchema
>

export const TransactionPreviewCreateItemsSchema = z
  .xor([
    TransactionPreviewItemWithPriceIdRequestSchema,
    TransactionPreviewItemWithPriceRequestSchema,
    TransactionPreviewItemWithPriceAndProductRequestSchema,
  ])
  .meta({ ref: 'TransactionPreviewCreateItems' })

export type TransactionPreviewCreateItems = z.infer<typeof TransactionPreviewCreateItemsSchema>

export const TransactionPreviewCreateWithoutAddressSchema = z
  .object({
    customer_id: z
      .union([CustomerIdSchema, z.null()])
      .meta({
        description:
          'Paddle ID of the customer that this transaction preview is for, prefixed with `ctm_`.',
      })
      .exactOptional(),
    currency_code: z
      .union([CurrencyCodeSchema, z.null()])
      .meta({ description: 'Supported three-letter ISO 4217 currency code.' })
      .exactOptional(),
    discount_id: z
      .union([DiscountIdSchema, z.null()])
      .meta({
        description:
          'Paddle ID of the discount to apply to this transaction preview, prefixed with `dsc_`. Send one of `discount_id` or `discount`.',
      })
      .exactOptional(),
    discount: z
      .union([DiscountCustomSchema, z.null()])
      .meta({
        description:
          'Apply a non-catalog discount to a transaction. Send one of `discount_id` or `discount`.',
      })
      .exactOptional(),
    ignore_trials: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Whether trials should be ignored for transaction preview calculations.\n\nBy default, recurring items with trials are considered to have a zero charge when previewing. Set to `true` to disable this.',
      })
      .exactOptional(),
    items: z
      .array(TransactionPreviewCreateItemsSchema)
      .meta({
        description:
          "List of items to preview charging for. You can preview charging for items that you've added to your catalog by passing the Paddle ID of an existing price entity, or you can preview charging for non-catalog items by passing a price object.\n\nNon-catalog items can be for existing products, or you can pass a product object as part of your price to preview charging for a non-catalog product.",
      }),
  })
  .meta({ description: 'Preview a transaction without using any address information.' })
  .meta({ ref: 'TransactionPreviewCreateWithoutAddress' })

export type TransactionPreviewCreateWithoutAddress = z.infer<
  typeof TransactionPreviewCreateWithoutAddressSchema
>

export const TransactionPreviewCreateAddressSchema = z
  .object({
    customer_id: z
      .union([CustomerIdSchema, z.null()])
      .meta({
        description:
          'Paddle ID of the customer that this transaction preview is for, prefixed with `ctm_`.',
      })
      .exactOptional(),
    currency_code: z
      .union([CurrencyCodeSchema, z.null()])
      .meta({ description: 'Supported three-letter ISO 4217 currency code.' })
      .exactOptional(),
    discount_id: z
      .union([DiscountIdSchema, z.null()])
      .meta({
        description:
          'Paddle ID of the discount to apply to this transaction preview, prefixed with `dsc_`. Send one of `discount_id` or `discount`.',
      })
      .exactOptional(),
    discount: z
      .union([DiscountCustomSchema, z.null()])
      .meta({
        description:
          'Apply a non-catalog discount to a transaction. Send one of `discount_id` or `discount`.',
      })
      .exactOptional(),
    ignore_trials: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Whether trials should be ignored for transaction preview calculations.\n\nBy default, recurring items with trials are considered to have a zero charge when previewing. Set to `true` to disable this.',
      })
      .exactOptional(),
    items: z
      .array(TransactionPreviewCreateItemsSchema)
      .meta({
        description:
          "List of items to preview charging for. You can preview charging for items that you've added to your catalog by passing the Paddle ID of an existing price entity, or you can preview charging for non-catalog items by passing a price object.\n\nNon-catalog items can be for existing products, or you can pass a product object as part of your price to preview charging for a non-catalog product.",
      }),
    address: AddressPreviewCreateSchema.meta({
      description: 'Address for this transaction preview.',
    }),
  })
  .meta({
    description: 'Paddle uses the country and ZIP code (where supplied) to calculate totals.',
  })
  .meta({ ref: 'TransactionPreviewCreateAddress' })

export type TransactionPreviewCreateAddress = z.infer<typeof TransactionPreviewCreateAddressSchema>

export const TransactionPreviewCreateIpAddressSchema = z
  .object({
    customer_id: z
      .union([CustomerIdSchema, z.null()])
      .meta({
        description:
          'Paddle ID of the customer that this transaction preview is for, prefixed with `ctm_`.',
      })
      .exactOptional(),
    currency_code: z
      .union([CurrencyCodeSchema, z.null()])
      .meta({ description: 'Supported three-letter ISO 4217 currency code.' })
      .exactOptional(),
    discount_id: z
      .union([DiscountIdSchema, z.null()])
      .meta({
        description:
          'Paddle ID of the discount to apply to this transaction preview, prefixed with `dsc_`. Send one of `discount_id` or `discount`.',
      })
      .exactOptional(),
    discount: z
      .union([DiscountCustomSchema, z.null()])
      .meta({
        description:
          'Apply a non-catalog discount to a transaction. Send one of `discount_id` or `discount`.',
      })
      .exactOptional(),
    ignore_trials: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Whether trials should be ignored for transaction preview calculations.\n\nBy default, recurring items with trials are considered to have a zero charge when previewing. Set to `true` to disable this.',
      })
      .exactOptional(),
    items: z
      .array(TransactionPreviewCreateItemsSchema)
      .meta({
        description:
          "List of items to preview charging for. You can preview charging for items that you've added to your catalog by passing the Paddle ID of an existing price entity, or you can preview charging for non-catalog items by passing a price object.\n\nNon-catalog items can be for existing products, or you can pass a product object as part of your price to preview charging for a non-catalog product.",
      }),
    customer_ip_address: z
      .string()
      .meta({ description: 'IP address for this transaction preview.' }),
  })
  .meta({ description: 'Paddle fetches location using the IP address to calculate totals.' })
  .meta({ ref: 'TransactionPreviewCreateIpAddress' })

export type TransactionPreviewCreateIpAddress = z.infer<
  typeof TransactionPreviewCreateIpAddressSchema
>

export const TransactionPreviewCreatePaddleIdsSchema = z
  .object({
    currency_code: z
      .union([CurrencyCodeSchema, z.null()])
      .meta({ description: 'Supported three-letter ISO 4217 currency code.' })
      .exactOptional(),
    discount_id: z
      .union([DiscountIdSchema, z.null()])
      .meta({
        description:
          'Paddle ID of the discount to apply to this transaction preview, prefixed with `dsc_`. Send one of `discount_id` or `discount`.',
      })
      .exactOptional(),
    discount: z
      .union([DiscountCustomSchema, z.null()])
      .meta({
        description:
          'Apply a non-catalog discount to a transaction. Send one of `discount_id` or `discount`.',
      })
      .exactOptional(),
    ignore_trials: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Whether trials should be ignored for transaction preview calculations.\n\nBy default, recurring items with trials are considered to have a zero charge when previewing. Set to `true` to disable this.',
      })
      .exactOptional(),
    items: z
      .array(TransactionPreviewCreateItemsSchema)
      .meta({
        description:
          "List of items to preview charging for. You can preview charging for items that you've added to your catalog by passing the Paddle ID of an existing price entity, or you can preview charging for non-catalog items by passing a price object.\n\nNon-catalog items can be for existing products, or you can pass a product object as part of your price to preview charging for a non-catalog product.",
      }),
    customer_id: CustomerIdSchema.meta({
      description:
        'Paddle ID of the customer that this transaction preview is for, prefixed with `ctm_`.',
    }),
    address_id: AddressIdSchema.meta({
      description:
        'Paddle ID of the address that this transaction preview is for, prefixed with `add_`. Requires `customer_id`.',
    }),
    business_id: z
      .union([BusinessIdSchema, z.null()])
      .meta({
        description:
          'Paddle ID of the business that this transaction preview is for, prefixed with `biz_`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Paddle uses existing customer data to calculate totals. Typically used for logged-in customers.',
  })
  .meta({ ref: 'TransactionPreviewCreatePaddleIds' })

export type TransactionPreviewCreatePaddleIds = z.infer<
  typeof TransactionPreviewCreatePaddleIdsSchema
>

export const TransactionPreviewCreateSchema = z
  .union([
    TransactionPreviewCreateWithoutAddressSchema,
    TransactionPreviewCreateAddressSchema,
    TransactionPreviewCreateIpAddressSchema,
    TransactionPreviewCreatePaddleIdsSchema,
  ])
  .meta({ ref: 'TransactionPreviewCreate' })

export type TransactionPreviewCreate = z.infer<typeof TransactionPreviewCreateSchema>

export const TransactionReviseCustomerSchema = z
  .object({
    name: NameSchema.meta({
      description: 'Revised name of the customer for this transaction.',
      examples: ['Sam Miller'],
    }).exactOptional(),
  })
  .meta({ description: 'Revised customer information for this transaction.' })
  .meta({ ref: 'TransactionReviseCustomer' })

export type TransactionReviseCustomer = z.infer<typeof TransactionReviseCustomerSchema>

export const TransactionReviseBusinessSchema = z
  .object({
    name: NameSchema.meta({
      description: 'Revised name of the business for this transaction.',
      examples: ['ChatApp Inc.'],
    }).exactOptional(),
    tax_identifier: z
      .string()
      .max(1024)
      .meta({
        description:
          "Revised tax or VAT number for this transaction. You can't remove a valid tax or VAT number, only replace it with another valid one. Paddle automatically creates an adjustment to refund any tax where applicable.",
        examples: ['AB0123456789'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Revised business information for this transaction.' })
  .meta({ ref: 'TransactionReviseBusiness' })

export type TransactionReviseBusiness = z.infer<typeof TransactionReviseBusinessSchema>

export const TransactionReviseAddressSchema = z
  .object({
    first_line: z
      .string()
      .max(1024)
      .meta({
        description: 'Revised first line of the address for this transaction.',
        examples: ['3811 Ditmars Blvd'],
      })
      .exactOptional(),
    second_line: z
      .union([z.string(), z.null()])
      .meta({ description: 'Revised second line of the address for this transaction.' })
      .exactOptional(),
    city: z
      .string()
      .max(200)
      .meta({
        description: 'Revised city of the address for this transaction.',
        examples: ['Astoria'],
      })
      .exactOptional(),
    region: z
      .string()
      .max(200)
      .meta({
        description: 'Revised state, county, or region of the address for this transaction.',
        examples: ['NY'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Revised address information for this transaction.' })
  .meta({ ref: 'TransactionReviseAddress' })

export type TransactionReviseAddress = z.infer<typeof TransactionReviseAddressSchema>

export const TransactionReviseSchema = z
  .strictObject({
    customer: TransactionReviseCustomerSchema.meta({
      description: 'Revised customer information for this transaction.',
    }).exactOptional(),
    business: TransactionReviseBusinessSchema.meta({
      description: 'Revised business information for this transaction.',
    }).exactOptional(),
    address: TransactionReviseAddressSchema.meta({
      description: 'Revised address information for this transaction.',
    }).exactOptional(),
  })
  .meta({ description: 'Represents a customer information revision for a transaction.' })
  .meta({ ref: 'TransactionRevise' })

export type TransactionRevise = z.infer<typeof TransactionReviseSchema>

export const GetInvoicePdfSchema = z
  .object({ url: z.string().meta({ description: 'URL of the requested resource.' }) })
  .meta({ ref: 'GetInvoicePdf' })

export type GetInvoicePdf = z.infer<typeof GetInvoicePdfSchema>

export const GetInvoicePdfResponseSchema = z
  .object({ meta: MetaSchema, data: GetInvoicePdfSchema })
  .meta({ ref: 'GetInvoicePdfResponse' })

export type GetInvoicePdfResponse = z.infer<typeof GetInvoicePdfResponseSchema>

export const VerificationIdSchema = z
  .string()
  .regex(/^slrvrf_[a-z\d]{26}$/)
  .meta({
    description: 'Unique Paddle ID for this verification entity, prefixed with `slrvrf_`.',
    examples: ['slrvrf_01gjn16x6xxb6vkznqwfphthxb'],
  })
  .meta({ ref: 'VerificationId' })

export type VerificationId = z.infer<typeof VerificationIdSchema>

export const VerificationStatusSchema = z
  .enum([
    'pending',
    'in_progress',
    'in_review',
    'action_required',
    'completed',
    'failed',
    'canceled',
  ])
  .meta({
    description: 'Overall status of the verification, derived from the status of its steps.',
  })
  .meta({ ref: 'VerificationStatus' })

export type VerificationStatus = z.infer<typeof VerificationStatusSchema>

export const VerificationStepIdSchema = z
  .string()
  .regex(/^slrvrfstp_[a-z\d]{26}$/)
  .meta({
    description: 'Unique Paddle ID for this verification step entity, prefixed with `slrvrfstp_`.',
    examples: ['slrvrfstp_01hksn4p20bgwhe1szzep44dmt'],
  })
  .meta({ ref: 'VerificationStepId' })

export type VerificationStepId = z.infer<typeof VerificationStepIdSchema>

export const VerificationStepKeySchema = z
  .enum([
    'account_setup',
    'domain_review',
    'business_identification',
    'identity_verification',
    'final_review',
    'automated_review',
  ])
  .meta({ description: 'Key of the verification step.' })
  .meta({ ref: 'VerificationStepKey' })

export type VerificationStepKey = z.infer<typeof VerificationStepKeySchema>

export const VerificationStepStatusSchema = z
  .enum([
    'pending',
    'in_progress',
    'in_review',
    'action_required',
    'failed',
    'completed',
    'canceled',
  ])
  .meta({
    description:
      'Status of the verification step.\n\nSteps are created as `pending` initially, then move through `in_progress` and `in_review` states as Paddle processes each step.',
  })
  .meta({ ref: 'VerificationStepStatus' })

export type VerificationStepStatus = z.infer<typeof VerificationStepStatusSchema>

export const VerificationStepSchema = z
  .strictObject({
    id: VerificationStepIdSchema.meta({ readOnly: true }),
    key: VerificationStepKeySchema.meta({ readOnly: true }),
    status: VerificationStepStatusSchema.meta({ readOnly: true }),
    expires_at: z
      .union([TimestampSchema, z.null()])
      .meta({
        description:
          'RFC 3339 datetime string of when this step expires. `null` if this step never expires.',
        readOnly: true,
      }),
    created_at: CreatedAtSchema.meta({ readOnly: true }),
    updated_at: UpdatedAtSchema.meta({ readOnly: true }),
  })
  .meta({ description: 'Represents a verification step entity.' })
  .meta({ ref: 'VerificationStep' })

export type VerificationStep = z.infer<typeof VerificationStepSchema>

export const VerificationSchema = z
  .strictObject({
    id: VerificationIdSchema.meta({ readOnly: true }),
    status: VerificationStatusSchema.meta({
      description:
        'Overall status of the verification, derived from the status of its steps. `pending` until the first step exists.',
      readOnly: true,
    }),
    verification_type: VerificationTypeSchema.meta({
      description: 'Type of verification. An account has at most one `onboarding` verification.',
      readOnly: true,
    }),
    created_at: CreatedAtSchema.meta({ readOnly: true }),
    updated_at: UpdatedAtSchema.meta({ readOnly: true }),
    steps: z
      .array(VerificationStepSchema)
      .meta({ description: 'Verification steps that make up this verification.', readOnly: true }),
  })
  .meta({ description: 'Represents a verification entity.' })
  .meta({ ref: 'Verification' })

export type Verification = z.infer<typeof VerificationSchema>

export const FilterIdParamParamsSchema = resolver(
  z.preprocess(
    (val) => {
      if (typeof val !== 'string') return val
      const text = val
      return text === '' ? [] : text.split(',')
    },
    z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
  ),
)
export const PaginationParamsAfterParamsSchema = resolver(z.string())
export const PaginationParamsPerPageParamsSchema = resolver(
  z
    .preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().max(200),
    )
    .default(50),
)
export const ListAddressesQueryParamsOrderByParamsSchema = resolver(z.string().default('id[DESC]'))
export const DefaultStatusQueryParamsSchema = resolver(
  z.preprocess(
    (val) => {
      if (typeof val !== 'string') return val
      const text = val
      return text === '' ? [] : text.split(',')
    },
    z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(StatusQuerySchema),
      )
      .default(['active']),
  ),
)
export const ListAddressesQueryParamsSearchParamsSchema = resolver(z.string().max(100))
export const CustomerIdPathParamParamsSchema = resolver(CustomerIdSchema)
export const SkipCountHeaderParamsSchema = resolver(z.string())
export const AddressIdPathParamParamsSchema = resolver(z.string())
export const ListAdjustmentsQueryParamsActionParamsSchema = resolver(
  z.preprocess(
    (val) => {
      if (typeof val !== 'string') return val
      const text = val
      return text === '' ? [] : text.split(',')
    },
    z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(AdjustmentActionQuerySchema),
    ),
  ),
)
export const ListAdjustmentsQueryParamsCustomerIdParamsSchema = resolver(
  z.preprocess(
    (val) => {
      if (typeof val !== 'string') return val
      const text = val
      return text === '' ? [] : text.split(',')
    },
    z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
  ),
)
export const ListAdjustmentsQueryParamsOrderByParamsSchema = resolver(
  z.string().default('id[DESC]'),
)
export const ListAdjustmentsQueryParamsPerPageParamsSchema = resolver(
  z
    .preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().max(50),
    )
    .default(10),
)
export const ListAdjustmentsQueryParamsStatusParamsSchema = resolver(
  z.preprocess(
    (val) => {
      if (typeof val !== 'string') return val
      const text = val
      return text === '' ? [] : text.split(',')
    },
    z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(AdjustmentStatusQuerySchema),
    ),
  ),
)
export const ListAdjustmentsQueryParamsSubscriptionIdParamsSchema = resolver(
  z.preprocess(
    (val) => {
      if (typeof val !== 'string') return val
      const text = val
      return text === '' ? [] : text.split(',')
    },
    z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
  ),
)
export const ListAdjustmentsQueryParamsTransactionIdParamsSchema = resolver(
  z.preprocess(
    (val) => {
      if (typeof val !== 'string') return val
      const text = val
      return text === '' ? [] : text.split(',')
    },
    z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
  ),
)
export const AdjustmentIdPathParamParamsSchema = resolver(z.string())
export const GetCreditNoteParamsParamsSchema = resolver(DispositionSchema.default('attachment'))
export const ListBusinessesQueryParamsOrderByParamsSchema = resolver(z.string().default('id[DESC]'))
export const ListBusinessesQueryParamsSearchParamsSchema = resolver(z.string().max(100))
export const BusinessIdPathParamParamsSchema = resolver(z.string())
export const ListCheckoutDomainsQueryParamsDomainParamsSchema = resolver(z.string())
export const ListCheckoutDomainsQueryParamsOrderByParamsSchema = resolver(
  z.string().default('id[DESC]'),
)
export const ListCheckoutDomainsQueryParamsStatusParamsSchema = resolver(
  z.preprocess(
    (val) => {
      if (typeof val !== 'string') return val
      const text = val
      return text === '' ? [] : text.split(',')
    },
    z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(CheckoutDomainApprovalStatusQuerySchema),
    ),
  ),
)
export const DomainIdPathParamParamsSchema = resolver(z.string())
export const ListClientTokensQueryParamsOrderByParamsSchema = resolver(
  z.string().default('id[DESC]'),
)
export const ListClientTokensQueryParamsStatusParamsSchema = resolver(
  z.preprocess(
    (val) => {
      if (typeof val !== 'string') return val
      const text = val
      return text === '' ? [] : text.split(',')
    },
    z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(ClientTokensStatusQuerySchema),
      )
      .default(['active']),
  ),
)
export const ClientTokenIdPathParamParamsSchema = resolver(z.string())
export const ListCustomersQueryParamsEmailParamsSchema = resolver(
  z.preprocess(
    (val) => {
      if (typeof val !== 'string') return val
      const text = val
      return text === '' ? [] : text.split(',')
    },
    z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()).max(100),
    ),
  ),
)
export const ListCustomersQueryParamsOrderByParamsSchema = resolver(z.string().default('id[DESC]'))
export const ListCustomersQueryParamsSearchParamsSchema = resolver(z.string().max(100))
export const ListCreditBalancesQueryParamsParamsSchema = resolver(
  z.preprocess(
    (val) => {
      if (typeof val !== 'string') return val
      const text = val
      return text === '' ? [] : text.split(',')
    },
    z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
  ),
)
export const ListDiscountGroupsQueryParamsOrderByParamsSchema = resolver(
  z.string().default('id[DESC]'),
)
export const DiscountGroupIdPathParamParamsSchema = resolver(z.string().regex(/^dsg_[a-z\d]{26}$/))
export const DiscountIncludeQueryParamsSchema = resolver(
  z.preprocess(
    (val) => {
      if (typeof val !== 'string') return val
      const text = val
      return text === '' ? [] : text.split(',')
    },
    z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(DiscountIncludeEnumSchema),
    ),
  ),
)
export const ListDiscountsQueryParamsCodeParamsSchema = resolver(
  z.preprocess(
    (val) => {
      if (typeof val !== 'string') return val
      const text = val
      return text === '' ? [] : text.split(',')
    },
    z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
  ),
)
export const ListDiscountsQueryParamsOrderByParamsSchema = resolver(z.string().default('id[DESC]'))
export const DiscountStatusQueryParamsSchema = resolver(
  z.preprocess(
    (val) => {
      if (typeof val !== 'string') return val
      const text = val
      return text === '' ? [] : text.split(',')
    },
    z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(DiscountStatusQueryEnumSchema),
      )
      .default(['active']),
  ),
)
export const DiscountModeQueryParamsSchema = resolver(DiscountModeQueryEnumSchema)
export const ListDiscountsQueryParamsDiscountGroupIdParamsSchema = resolver(
  z.preprocess(
    (val) => {
      if (typeof val !== 'string') return val
      const text = val
      return text === '' ? [] : text.split(',')
    },
    z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
  ),
)
export const DiscountIdPathParamParamsSchema = resolver(z.string().regex(/^dsc_[a-z\d]{26}$/))
export const ListEventsQueryParamsOrderByParamsSchema = resolver(z.string().default('id[DESC]'))
export const ListEventsQueryParamsEventTypeParamsSchema = resolver(
  z.preprocess(
    (val) => {
      if (typeof val !== 'string') return val
      const text = val
      return text === '' ? [] : text.split(',')
    },
    z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(EventTypeNameSchema),
    ),
  ),
)
export const ListEventsQueryParamsFilterParamsSchema = resolver(z.string())
export const ListEventsQueryParamsToParamsSchema = resolver(z.string())
export const ListEventsQueryParamsFromParamsSchema = resolver(z.string())
export const MetricsExploreEntitiesQueryParamsParamsSchema = resolver(MetricEntitySchema)
export const MetricsExploreQueryParamsParamsSchema = resolver(MetricsExploreCursorSchema)
export const MetricsQueryParamsFromParamsSchema = resolver(z.iso.date())
export const MetricsQueryParamsToParamsSchema = resolver(z.iso.date())
export const ListNotificationSettingsQueryParamsPerPageParamsSchema = resolver(
  z
    .preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().max(200),
    )
    .default(200),
)
export const ListNotificationSettingsQueryParamsOrderByParamsSchema = resolver(
  z.string().default('id[DESC]'),
)
export const ListNotificationSettingsQueryParamsActiveParamsSchema = resolver(z.stringbool())
export const ListNotificationSettingsQueryParamsTrafficSourceParamsSchema = resolver(
  NotificationSettingTrafficSourceSchema,
)
export const NotificationSettingIdPathParamParamsSchema = resolver(z.string())
export const ListNotificationsQueryParamsNotificationSettingIdParamsSchema = resolver(
  z.preprocess(
    (val) => {
      if (typeof val !== 'string') return val
      const text = val
      return text === '' ? [] : text.split(',')
    },
    z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
  ),
)
export const ListNotificationsQueryParamsOrderByParamsSchema = resolver(
  z.string().default('id[DESC]'),
)
export const ListNotificationsQueryParamsSearchParamsSchema = resolver(z.string().max(100))
export const NotificationStatusQueryParamsSchema = resolver(
  z.preprocess(
    (val) => {
      if (typeof val !== 'string') return val
      const text = val
      return text === '' ? [] : text.split(',')
    },
    z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(NotificationStatusQueryEnumSchema),
    ),
  ),
)
export const ListNotificationsQueryParamsFilterParamsSchema = resolver(z.string())
export const ListNotificationsQueryParamsToParamsSchema = resolver(z.string())
export const ListNotificationsQueryParamsFromParamsSchema = resolver(z.string())
export const NotificationIdPathParamParamsSchema = resolver(z.string())
export const ListCustomerPaymentMethodsQueryParamsAddressIdParamsSchema = resolver(
  z.preprocess(
    (val) => {
      if (typeof val !== 'string') return val
      const text = val
      return text === '' ? [] : text.split(',')
    },
    z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
  ),
)
export const ListCustomerPaymentMethodsQueryParamsOrderByParamsSchema = resolver(
  z.string().default('id[DESC]'),
)
export const ListCustomerPaymentMethodsQueryParamsSupportsCheckoutParamsSchema = resolver(
  z.stringbool(),
)
export const PaymentMethodIdPathParamParamsSchema = resolver(z.string())
export const PriceListIncludeQueryParamsSchema = resolver(
  z.preprocess(
    (val) => {
      if (typeof val !== 'string') return val
      const text = val
      return text === '' ? [] : text.split(',')
    },
    z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(PriceListIncludeEnumSchema),
    ),
  ),
)
export const ListPricesQueryParamsOrderByParamsSchema = resolver(z.string().default('id[DESC]'))
export const ListPricesQueryParamsProductIdParamsSchema = resolver(
  z.preprocess(
    (val) => {
      if (typeof val !== 'string') return val
      const text = val
      return text === '' ? [] : text.split(',')
    },
    z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
  ),
)
export const ListPricesQueryParamsRecurringParamsSchema = resolver(z.stringbool())
export const ListPricesQueryParamsPriceBillingCycleIntervalParamsSchema =
  resolver(DurationIntervalSchema)
export const ListPricesQueryParamsPriceBillingCycleFrequencyParamsSchema = resolver(
  z.preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int().min(1),
  ),
)
export const CatalogTypeQueryParamsSchema = resolver(CatalogTypeQueryEnumSchema)
export const PriceIncludeQueryParamsSchema = resolver(
  z.preprocess(
    (val) => {
      if (typeof val !== 'string') return val
      const text = val
      return text === '' ? [] : text.split(',')
    },
    z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(PriceIncludeEnumSchema),
    ),
  ),
)
export const PriceIdPathParamParamsSchema = resolver(z.string())
export const ProductIncludeQueryParamsSchema = resolver(
  z.preprocess(
    (val) => {
      if (typeof val !== 'string') return val
      const text = val
      return text === '' ? [] : text.split(',')
    },
    z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(ProductIncludeEnumSchema),
    ),
  ),
)
export const ListProductsQueryParamsOrderByParamsSchema = resolver(z.string().default('id[DESC]'))
export const TaxCategoryQueryParamsSchema = resolver(
  z.preprocess(
    (val) => {
      if (typeof val !== 'string') return val
      const text = val
      return text === '' ? [] : text.split(',')
    },
    z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(TaxCategoryQueryEnumSchema),
    ),
  ),
)
export const ProductIdPathParamParamsSchema = resolver(z.string())
export const ListReportsQueryParamsOrderByParamsSchema = resolver(z.string().default('id[DESC]'))
export const ReportStatusQueryParamsSchema = resolver(
  z.preprocess(
    (val) => {
      if (typeof val !== 'string') return val
      const text = val
      return text === '' ? [] : text.split(',')
    },
    z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(ReportStatusQueryEnumSchema),
    ),
  ),
)
export const ReportIdPathParamParamsSchema = resolver(z.string())
export const ListSimulationsQueryParamsNotificationSettingIdParamsSchema = resolver(
  z.preprocess(
    (val) => {
      if (typeof val !== 'string') return val
      const text = val
      return text === '' ? [] : text.split(',')
    },
    z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
  ),
)
export const ListSimulationsQueryParamsOrderByParamsSchema = resolver(
  z.string().default('id[DESC]'),
)
export const SimulationIdPathParamParamsSchema = resolver(z.string())
export const SimulationsRunIncludeQueryParamsSchema = resolver(
  z.preprocess(
    (val) => {
      if (typeof val !== 'string') return val
      const text = val
      return text === '' ? [] : text.split(',')
    },
    z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(SimulationsRunIncludeEnumSchema),
    ),
  ),
)
export const ListSimulationRunsQueryParamsOrderByParamsSchema = resolver(
  z.string().default('id[DESC]'),
)
export const SimulationRunIdPathParamParamsSchema = resolver(z.string())
export const ListSimulationEventsQueryParamsOrderByParamsSchema = resolver(
  z.string().default('id[DESC]'),
)
export const SimulationEventIdPathParamParamsSchema = resolver(z.string())
export const ListSubscriptionHistoryQueryParamsActionParamsSchema = resolver(
  z.preprocess(
    (val) => {
      if (typeof val !== 'string') return val
      const text = val
      return text === '' ? [] : text.split(',')
    },
    z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(SubscriptionHistoryActionQuerySchema),
    ),
  ),
)
export const ListSubscriptionHistoryQueryParamsSourceParamsSchema = resolver(
  z.preprocess(
    (val) => {
      if (typeof val !== 'string') return val
      const text = val
      return text === '' ? [] : text.split(',')
    },
    z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(SubscriptionHistorySourceQuerySchema),
    ),
  ),
)
export const ListSubscriptionHistoryQueryParamsActorTypeParamsSchema = resolver(
  z.preprocess(
    (val) => {
      if (typeof val !== 'string') return val
      const text = val
      return text === '' ? [] : text.split(',')
    },
    z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(SubscriptionHistoryActorTypeQuerySchema),
    ),
  ),
)
export const ListSubscriptionHistoryQueryParamsActorIdParamsSchema = resolver(
  z.preprocess(
    (val) => {
      if (typeof val !== 'string') return val
      const text = val
      return text === '' ? [] : text.split(',')
    },
    z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
  ),
)
export const ListSubscriptionHistoryQueryParamsReasonParamsSchema = resolver(
  z.preprocess(
    (val) => {
      if (typeof val !== 'string') return val
      const text = val
      return text === '' ? [] : text.split(',')
    },
    z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(SubscriptionHistoryReasonQuerySchema),
    ),
  ),
)
export const ListSubscriptionHistoryQueryParamsOccurredAtParamsSchema = resolver(z.string())
export const ListSubscriptionHistoryQueryParamsOrderByParamsSchema = resolver(
  z.string().default('id[DESC]'),
)
export const ListSubscriptionsQueryParamsAddressIdParamsSchema = resolver(
  z.preprocess(
    (val) => {
      if (typeof val !== 'string') return val
      const text = val
      return text === '' ? [] : text.split(',')
    },
    z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
  ),
)
export const ListSubscriptionsQueryParamsCollectionModeParamsSchema =
  resolver(CollectionModeQuerySchema)
export const ListSubscriptionsQueryParamsCustomerIdParamsSchema = resolver(
  z.preprocess(
    (val) => {
      if (typeof val !== 'string') return val
      const text = val
      return text === '' ? [] : text.split(',')
    },
    z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
  ),
)
export const ListSubscriptionsQueryParamsOrderByParamsSchema = resolver(
  z.string().default('id[DESC]'),
)
export const ListSubscriptionsQueryParamsPriceIdParamsSchema = resolver(
  z.preprocess(
    (val) => {
      if (typeof val !== 'string') return val
      const text = val
      return text === '' ? [] : text.split(',')
    },
    z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
  ),
)
export const ListSubscriptionsQueryParamsScheduledChangeActionParamsSchema = resolver(
  z.preprocess(
    (val) => {
      if (typeof val !== 'string') return val
      const text = val
      return text === '' ? [] : text.split(',')
    },
    z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(ScheduledChangeActionQuerySchema),
    ),
  ),
)
export const ListSubscriptionsQueryParamsNextBilledAtParamsSchema = resolver(
  z.preprocess(
    (val) => (val === 'null' ? null : val),
    z
      .union([
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .nullable(),
  ),
)
export const ListSubscriptionsQueryParamsStatusParamsSchema = resolver(
  z.preprocess(
    (val) => {
      if (typeof val !== 'string') return val
      const text = val
      return text === '' ? [] : text.split(',')
    },
    z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(SubscriptionStatusQuerySchema),
    ),
  ),
)
export const SubscriptionIncludeQueryParamsSchema = resolver(
  z.preprocess(
    (val) => {
      if (typeof val !== 'string') return val
      const text = val
      return text === '' ? [] : text.split(',')
    },
    z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(SubscriptionIncludeEnumSchema),
    ),
  ),
)
export const SubscriptionIdPathParamParamsSchema = resolver(z.string())
export const TransactionIdPathParamParamsSchema = resolver(z.string())
export const BaseTransactionParamsParamsSchema = resolver(
  z.preprocess(
    (val) => {
      if (typeof val !== 'string') return val
      const text = val
      return text === '' ? [] : text.split(',')
    },
    z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(TransactionIncludeQuerySchema),
    ),
  ),
)
export const ListTransactionsQueryParamsBilledAtParamsSchema = resolver(z.string())
export const ListTransactionsQueryParamsCollectionModeParamsSchema = resolver(CollectionModeSchema)
export const ListTransactionsQueryParamsCreatedAtParamsSchema = resolver(z.string())
export const ListTransactionsQueryParamsCustomerIdParamsSchema = resolver(
  z.preprocess(
    (val) => {
      if (typeof val !== 'string') return val
      const text = val
      return text === '' ? [] : text.split(',')
    },
    z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
  ),
)
export const ListTransactionsQueryParamsInvoiceNumberParamsSchema = resolver(
  z.preprocess(
    (val) => {
      if (typeof val !== 'string') return val
      const text = val
      return text === '' ? [] : text.split(',')
    },
    z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
  ),
)
export const ListTransactionsQueryParamsOriginParamsSchema = resolver(
  z.preprocess(
    (val) => {
      if (typeof val !== 'string') return val
      const text = val
      return text === '' ? [] : text.split(',')
    },
    z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(TransactionOriginQuerySchema),
    ),
  ),
)
export const ListTransactionsQueryParamsOrderByParamsSchema = resolver(
  z.string().default('id[DESC]'),
)
export const ListTransactionsQueryParamsStatusParamsSchema = resolver(
  z.preprocess(
    (val) => {
      if (typeof val !== 'string') return val
      const text = val
      return text === '' ? [] : text.split(',')
    },
    z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(TransactionStatusQuerySchema),
    ),
  ),
)
export const ListTransactionsQueryParamsSubscriptionIdParamsSchema = resolver(
  z.preprocess(
    (val) => (val === 'null' ? null : val),
    z
      .union([
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ])
      .nullable(),
  ),
)
export const ListTransactionsQueryParamsPerPageParamsSchema = resolver(
  z
    .preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().max(30),
    )
    .default(30),
)
export const ListTransactionsQueryParamsUpdatedAtParamsSchema = resolver(z.string())
export const GetInvoicePdfParamsParamsSchema = resolver(DispositionSchema.default('attachment'))
export const ListVerificationsQueryParamsVerificationTypeParamsSchema =
  resolver(VerificationTypeSchema)
export const ListVerificationsQueryParamsOrderByParamsSchema = resolver(
  z.string().default('id[DESC]'),
)
export const PaddleSignatureHeaderParamsSchema = resolver(z.string())

export const BearerAuthSecurityScheme = {
  type: 'http',
  scheme: 'Bearer',
  description:
    'Requests are authenticated with API keys. Provide your API key as a Bearer token in the Authorization header.\n\nAPI keys are assigned permissions, granting them access to entities and operations.\nEach endpoint may require one or more permissions, defined with the `x-permissions` extension.\nValues for include parameters may require specific permissions as defined in the `x-enum-permissions` extension.\nSee all available permissions in the apikey-permission schema or [documentation](https://developer.paddle.com/api-reference/about/permissions).\n\nGet an API key and select the permissions you need from the Paddle dashboard under [Paddle > My account > Settings > Authentication](https://vendors.paddle.com/settings/authentication).',
}
