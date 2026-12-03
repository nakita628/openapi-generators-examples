import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AdrIdSchema = z
  .string()
  .regex(/^adr_[a-zA-Z0-9]+$/)
  .meta({ description: 'Unique identifier prefixed with `adr_`.' })

export type AdrId = z.infer<typeof AdrIdSchema>

export const AddressFieldsUsSchema = z.object({
  address_line1: z
    .string()
    .max(64)
    .meta({ description: 'The primary number, street name, and directional information.' }),
  address_line2: z
    .string()
    .max(64)
    .nullable()
    .meta({
      description: "An optional field containing any information which can't fit into line 1.",
    })
    .exactOptional(),
  address_city: z.string().max(200),
  address_state: z
    .string()
    .regex(/^[a-zA-Z]{2}$/)
    .meta({ description: '2 letter state short-name code' }),
  address_zip: z
    .string()
    .regex(/^\d{5}(-\d{4})?$/)
    .meta({
      description: 'Must follow the ZIP format of `12345` or ZIP+4 format of `12345-1234`.\n',
    }),
})

export type AddressFieldsUs = z.infer<typeof AddressFieldsUsSchema>

export const ResourceDescriptionSchema = z
  .string()
  .max(255)
  .nullable()
  .meta({
    description:
      'An internal description that identifies this resource. Must be no longer than 255 characters.\n',
  })

export type ResourceDescription = z.infer<typeof ResourceDescriptionSchema>

export const CompanySchema = z
  .string()
  .max(40)
  .nullable()
  .meta({
    description:
      'Either `name` or `company` is required, you may also add both. Must be no longer than 40 characters. If both `name` and `company` are provided, they will be printed on two separate lines above the rest of the address. This field can be used for any secondary recipient information which is not part of the actual mailing address (Company Name, Department, Attention Line, etc).\n',
  })

export type Company = z.infer<typeof CompanySchema>

export const MetadataSchema = z
  .record(z.string(), z.string())
  .meta({
    description:
      'Use metadata to store custom information for tagging and labeling back to your internal systems. Must be an object with up to 20 key-value pairs. Keys must be at most 40 characters and values must be at most 500 characters. Neither can contain the characters `"` and `\\`. i.e. \'{"customer_id" : "NEWYORK2015"}\' Nested objects are not supported.  See [Metadata](#section/Metadata) for more information.',
  })

export type Metadata = z.infer<typeof MetadataSchema>

export const AddressEditableUsSchema = z.intersection(
  AddressFieldsUsSchema,
  z.union([z.any(), z.any()]),
)

export type AddressEditableUs = z.infer<typeof AddressEditableUsSchema>

export const InlineAddressUsSchema = z.intersection(
  AddressEditableUsSchema,
  z
    .looseObject({})
    .refine((val) =>
      ['address_line1', 'address_city', 'address_state', 'address_zip'].every((key) => key in val),
    ),
)

export type InlineAddressUs = z.infer<typeof InlineAddressUsSchema>

export const AddressFieldsIntlSchema = z
  .looseObject({
    address_line1: z
      .string()
      .max(200)
      .meta({ description: 'The primary number, street name, and directional information.' }),
    address_line2: z
      .string()
      .max(200)
      .nullable()
      .meta({
        description: "An optional field containing any information which can't fit into line 1.",
      })
      .exactOptional(),
    address_city: z.string().max(200).nullable().exactOptional(),
    address_state: z.string().max(200).nullable().exactOptional(),
    address_zip: z
      .string()
      .max(40)
      .nullable()
      .meta({ description: 'Optional postal code.' })
      .exactOptional(),
  })
  .refine((val) => ['address_country'].every((key) => key in val))

export type AddressFieldsIntl = z.infer<typeof AddressFieldsIntlSchema>

export const CountryExtendedSchema = z
  .enum([
    'AD',
    'AE',
    'AF',
    'AG',
    'AI',
    'AL',
    'AN',
    'AO',
    'AQ',
    'AR',
    'AT',
    'AU',
    'AW',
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
    'BM',
    'BN',
    'BO',
    'BQ',
    'BR',
    'BS',
    'BT',
    'BW',
    'BY',
    'BZ',
    'CA',
    'CD',
    'CG',
    'CH',
    'CI',
    'CK',
    'CL',
    'CM',
    'CN',
    'CO',
    'CR',
    'CS',
    'CU',
    'CV',
    'CW',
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
    'FO',
    'FR',
    'GA',
    'GB',
    'GD',
    'GE',
    'GH',
    'GI',
    'GL',
    'GM',
    'GN',
    'GQ',
    'GR',
    'GS',
    'GT',
    'GW',
    'GY',
    'HK',
    'HN',
    'HR',
    'HT',
    'HU',
    'ID',
    'IE',
    'IL',
    'IN',
    'IO',
    'IQ',
    'IR',
    'IS',
    'IT',
    'JM',
    'JO',
    'JP',
    'KE',
    'KG',
    'KH',
    'KI',
    'KM',
    'KN',
    'KP',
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
    'LY',
    'MA',
    'MC',
    'MD',
    'ME',
    'MG',
    'MK',
    'ML',
    'MM',
    'MN',
    'MO',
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
    'NE',
    'NF',
    'NG',
    'NI',
    'NL',
    'NO',
    'NP',
    'NR',
    'NU',
    'NZ',
    'OM',
    'PA',
    'PE',
    'PG',
    'PH',
    'PK',
    'PL',
    'PN',
    'PT',
    'PY',
    'QA',
    'RO',
    'RS',
    'RU',
    'RW',
    'SA',
    'SB',
    'SC',
    'SD',
    'SE',
    'SG',
    'SH',
    'SI',
    'SK',
    'SL',
    'SM',
    'SN',
    'SO',
    'SR',
    'SS',
    'ST',
    'SV',
    'SX',
    'SY',
    'SZ',
    'TC',
    'TD',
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
    'UY',
    'UZ',
    'VA',
    'VC',
    'VE',
    'VG',
    'VN',
    'VU',
    'WS',
    'YE',
    'ZA',
    'ZM',
    'ZW',
  ])
  .meta({
    description:
      'Must be a 2 letter country short-name code (ISO 3166). Does not accept `US`, `AS`, `PR`, `FM`, `GU`, `MH`, `MP`, `PW`, or `VI`. For these addresses, please use the US verification API. Also does not accept `PS`, which is not currently supported.',
  })

export type CountryExtended = z.infer<typeof CountryExtendedSchema>

export const AddressEditableIntlSchema = z.intersection(
  AddressFieldsIntlSchema,
  z.union([z.any(), z.any()]),
)

export type AddressEditableIntl = z.infer<typeof AddressEditableIntlSchema>

export const InlineAddressIntlSchema = z.intersection(
  z.intersection(
    AddressEditableIntlSchema,
    z
      .looseObject({})
      .refine((val) => ['address_line1', 'address_country'].every((key) => key in val)),
  ),
  z.xor([z.any(), z.any()]),
)

export type InlineAddressIntl = z.infer<typeof InlineAddressIntlSchema>

export const InlineAddressSchema = z.xor([InlineAddressUsSchema, InlineAddressIntlSchema])

export type InlineAddress = z.infer<typeof InlineAddressSchema>

export const InputToSchema = z.object({
  to: z
    .xor([AdrIdSchema, InlineAddressSchema])
    .meta({
      description:
        'Must either be an address ID or an inline object with correct address parameters. If an object is used, an address will be created, corrected, and standardized for free whenever possible using our US Address Verification engine (if it is a US address), and returned back with an ID. Depending on your <a href="https://dashboard.lob.com/#/settings/editions" target="_blank">Print & Mail Edition</a>, US addresses may also be run through <a href="#tag/National-Change-of-Address">National Change of Address Linkage(NCOALink)</a>. Non-US addresses will be standardized into uppercase only. If a US address used does not meet your account’s <a href="https://dashboard.lob.com/#/settings/account" target="_blank">US Mail strictness setting</a>, the request will fail. <a href="https://help.lob.com/print-and-mail/all-about-addresses" target="_blank">Lob Guide: Verification of Mailing Addresses</a>',
    })
    .exactOptional(),
})

export type InputTo = z.infer<typeof InputToSchema>

export const InputFromUsSchema = z.object({
  from: z
    .xor([AdrIdSchema, InlineAddressUsSchema])
    .meta({
      description:
        '*Required* if `to` address is international. Must either be an address ID or an inline object with correct address parameters. Must either be an address ID or an inline object with correct address parameters. All addresses will be standardized into uppercase without being modified by verification.',
    })
    .exactOptional(),
})

export type InputFromUs = z.infer<typeof InputFromUsSchema>

export const PostcardSizeSchema = z
  .enum(['4x6', '6x9', '6x11'])
  .default('4x6')
  .meta({
    description:
      'Specifies the size of the postcard. Only `4x6` postcards can be sent to international destinations.\n',
  })

export type PostcardSize = z.infer<typeof PostcardSizeSchema>

export const MergeVariablesSchema = z
  .object({})
  .nullable()
  .meta({
    description:
      'You can input a merge variable payload object to your template or QR code redirect URLs to render dynamic content. For example, if you have a template like: `{{variable_name}}`, pass in `{"variable_name": "Harry"}` to render `Harry`. `merge_variables` must be an object. Any type of value is accepted as long as the object is valid JSON; you can use `strings`, `numbers`, `booleans`, `arrays`, `objects`, or `null`. The max length of the object is 25,000 characters. If you call `JSON.stringify` on your object, it can be no longer than 25,000 characters. Your variable names cannot contain any whitespace or any of the following special characters: `!`, `"`, `#`, `%`, `&`, `\'`, `(`, `)`, `*`, `+`, `,`, `/`, `;`, `<`, `=`, `>`, `@`, `[`, `\\`, `]`, `^`, `` ` ``, `{`, `|`, `}`, `~`. More instructions can be found in <a href="https://help.lob.com/print-and-mail/designing-mail-creatives/dynamic-personalization#using-html-and-merge-variables-10" target="_blank">our guide to using html and merge variables</a>. Depending on your <a href="https://dashboard.lob.com/#/settings/account" target="_blank">Merge Variable strictness</a> setting, if you define variables in your HTML but do not pass them here, you will either receive an error or the variable will render as an empty string. These settings only apply on HTML templates and not on QR code redirect URLs.',
  })

export type MergeVariables = z.infer<typeof MergeVariablesSchema>

export const HtmlStringSchema = z
  .string()
  .regex(/</)
  .max(10000)
  .meta({ description: 'An HTML string of under 10,000 characters.' })

export type HtmlString = z.infer<typeof HtmlStringSchema>

export const TmplIdSchema = z
  .string()
  .regex(/^tmpl_[a-zA-Z0-9]+$/)
  .meta({
    description:
      'Unique identifier prefixed with `tmpl_`. ID of a saved [HTML template](#section/HTML-Templates).',
  })

export type TmplId = z.infer<typeof TmplIdSchema>

export const RemoteFileUrlSchema = z
  .string()
  .regex(/^https:\/\/[-a-zA-Z0-9@:%._+~#=\/]{1,256}.(html?|pdf|png|jpg)$/)
  .meta({
    description:
      'The location of a remote file. Remote URLs have a 5 MB file size limit and must be downloaded within 40 seconds.\n',
  })

export type RemoteFileUrl = z.infer<typeof RemoteFileUrlSchema>

export const LocalFilePathSchema = z
  .string()
  .regex(/^(?!https:\/\/)[a-zA-Z0-9@:%._+~#=\/]{1,256}.(html?|pdf|png|jpg)$/)
  .meta({ description: 'The path to a local file.' })

export type LocalFilePath = z.infer<typeof LocalFilePathSchema>

export const PscFrontSchema = z
  .xor([HtmlStringSchema, TmplIdSchema, RemoteFileUrlSchema, LocalFilePathSchema])
  .meta({
    description:
      'The artwork to use as the front of your postcard.\n\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- PDF, PNG, and JPGs must be sized at 4.25"x6.25", 6.25"x9.25", or 6.25"x11.25" at 300 DPI, while supplied HTML will be rendered to the specified `size`.\n\nSee [here](#section/HTML-Examples) for HTML examples.\n',
  })

export type PscFront = z.infer<typeof PscFrontSchema>

export const PscBackSchema = z
  .xor([HtmlStringSchema, TmplIdSchema, RemoteFileUrlSchema, LocalFilePathSchema])
  .meta({
    description:
      'The artwork to use as the back of your postcard.\n\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- PDF, PNG, and JPGs must be sized at 4.25"x6.25", 6.25"x9.25", or 6.25"x11.25" at 300 DPI, while supplied HTML will be rendered to the specified `size`.\n- Be sure to leave room for address and postage information by following the templates provided here:\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/postcards/4x6_postcard.pdf" target="_blank">4x6 template</a>\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/postcards/6x9_postcard.pdf" target="_blank">6x9 template</a>\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/postcards/6x11_postcard.pdf" target="_blank">6x11 template</a>\n\n\nSee [here](#section/HTML-Examples) for HTML examples.\n',
  })

export type PscBack = z.infer<typeof PscBackSchema>

export const PostcardResourceParametersSchema = z.intersection(
  z.intersection(InputToSchema, InputFromUsSchema),
  z
    .looseObject({
      size: PostcardSizeSchema.exactOptional(),
      merge_variables: MergeVariablesSchema.exactOptional(),
      front: PscFrontSchema,
      back: PscBackSchema,
    })
    .refine((val) => ['to'].every((key) => key in val)),
)

export type PostcardResourceParameters = z.infer<typeof PostcardResourceParametersSchema>

export const _0Schema = z.object({
  template_id: z
    .string()
    .nullable()
    .meta({ description: 'The template ID to associate with the resource proof.' })
    .exactOptional(),
  resource_type: z
    .literal('postcard')
    .meta({ description: 'The type of resource to generate a proof for.' })
    .exactOptional(),
  resource_parameters: PostcardResourceParametersSchema.exactOptional(),
})

export type _0 = z.infer<typeof _0Schema>

export const InputFromSchema = z.object({
  from: z
    .xor([AdrIdSchema, InlineAddressSchema])
    .meta({
      description:
        'Must either be an address ID or an inline object with correct address parameters. Must be a US address unless using a `custom_envelope`. All addresses will be standardized into uppercase without being modified by verification.',
    })
    .exactOptional(),
})

export type InputFrom = z.infer<typeof InputFromSchema>

export const LtrFileSchema = z
  .xor([
    HtmlStringSchema,
    TmplIdSchema,
    RemoteFileUrlSchema,
    z.string().regex(/^(?!https:\/\/)[a-zA-Z0-9@:%._+~#=\/]{1,256}.(html?|pdf)$/),
  ])
  .meta({
    description:
      'Notes:\n- HTML merge variables should not include delimiting whitespace.\n- All pages of a supplied PDF file must be sized at 8.5"x11", while supplied HTML will be rendered and trimmed to as many 8.5"x11" pages as necessary.\n- For design specifications, please see our <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/letter_template.pdf" target="_blank">PDF</a> and [HTML](#section/HTML-Examples) templates.\n- If a `custom_envelope` is used, follow <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/letter_custom_envelope.pdf" target="_blank">this template</a>.\n- For domestic destinations, the file limit is 60 pages single-sided or 120 pages double-sided. For international destinations, the file limit is 6 pages single-sided or 12 pages double-sided. PDFs that surpass the file limit will error, while HTML that renders more pages than the file limit will be trimmed.\n- Any letters over 6 pages single-sided or 12 pages double-sided will be placed in a <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/letter_flat_template.pdf" target="_blank">flat envelope</a> instead of the standard double window envelope.\n\nSee <a href="https://lob.com/pricing/print-mail#compare" target="_blank">pricing</a> for extra costs incurred.',
  })

export type LtrFile = z.infer<typeof LtrFileSchema>

export const ColorSchema = z
  .boolean()
  .meta({
    description:
      'Set this key to `true` if you would like to print in color. Set to `false` if you would like to print in black and white.',
  })

export type Color = z.infer<typeof ColorSchema>

export const DoubleSidedSchema = z
  .boolean()
  .default(true)
  .meta({
    description:
      'Set this attribute to `true` for double sided printing, or `false` for for single sided printing. Defaults to `true`.',
  })

export type DoubleSided = z.infer<typeof DoubleSidedSchema>

export const AddressPlacementSchema = z
  .enum(['top_first_page', 'insert_blank_page', 'bottom_first_page_center', 'bottom_first_page'])
  .default('top_first_page')
  .meta({
    description:
      'Specifies the location of the address information that will show through the double-window envelope. To see how this will impact your letter design, view our letter template.\nSome values are exclusive to certain customers. Upgrade to the appropriate <a href="https://dashboard.lob.com/#/settings/editions" target="_blank">Print & Mail Edition</a> to gain access.\n  * `top_first_page` - (default) print address information at the top of your provided first page\n  * `insert_blank_page` - insert a blank address page at the beginning of your file (you will be charged for the extra page)\n  * `bottom_first_page_center` - **(exclusive, deprecation planned within a few months)** print address information at the bottom center of your provided first page\n  * `bottom_first_page` - **(exclusive)** print address information at the bottom of your provided first page\n',
  })

export type AddressPlacement = z.infer<typeof AddressPlacementSchema>

export const LtrSizeSchema = z
  .enum(['us_letter', 'us_legal'])
  .default('us_letter')
  .meta({
    description:
      'Specifies the size of the letter. It accepts two values `us_letter` and `us_legal`. If the [Lob-Version header](#tag/Versioning-and-Changelog) in the request is set to `2024-01-01` and above, the `size` property is automatically included with the default value of `us_letter`, unless explicitly specified.\n\nPlease note that attempting to include the `size` property in the request with the `Lob-Version` header predating to `2024-01-01` will result in an error.\n',
  })

export type LtrSize = z.infer<typeof LtrSizeSchema>

export const LetterResourceParametersSchema = z.intersection(
  z.intersection(InputToSchema, InputFromSchema),
  z
    .looseObject({
      merge_variables: MergeVariablesSchema.exactOptional(),
      file: LtrFileSchema,
      color: ColorSchema.default(false),
      double_sided: DoubleSidedSchema.exactOptional(),
      address_placement: AddressPlacementSchema.exactOptional(),
      size: LtrSizeSchema.exactOptional(),
    })
    .refine((val) => ['to', 'from'].every((key) => key in val)),
)

export type LetterResourceParameters = z.infer<typeof LetterResourceParametersSchema>

export const _1Schema = z.object({
  template_id: z
    .string()
    .nullable()
    .meta({ description: 'The template ID to associate with the resource proof.' })
    .exactOptional(),
  resource_type: z
    .literal('letter')
    .meta({ description: 'The type of resource to generate a proof for.' })
    .exactOptional(),
  resource_parameters: LetterResourceParametersSchema.exactOptional(),
})

export type _1 = z.infer<typeof _1Schema>

export const SelfMailerSizeSchema = z
  .enum(['6x18_bifold', '11x9_bifold', '12x9_bifold', '17.75x9_trifold'])
  .default('6x18_bifold')
  .meta({
    description:
      'Specifies the size of the self mailer. The `17.75x9_trifold` size is in beta. Contact support@lob.com or your account contact to learn more.',
  })

export type SelfMailerSize = z.infer<typeof SelfMailerSizeSchema>

export const SelfMailerResourceParametersSchema = z.intersection(
  z.intersection(InputToSchema, InputFromUsSchema),
  z
    .looseObject({
      size: SelfMailerSizeSchema.exactOptional(),
      merge_variables: MergeVariablesSchema.exactOptional(),
      inside: z
        .xor([HtmlStringSchema, TmplIdSchema, RemoteFileUrlSchema, LocalFilePathSchema])
        .meta({
          description:
            'The artwork to use as the inside of your self mailer.\n\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- PDF, PNG, and JPGs must be sized at 6"x18" at 300 DPI, while supplied HTML will be rendered to the specified `size`.\n- Be sure to leave room for address and postage information by following the templates provided here:\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/self_mailers/6x18_sfm_bifold_template.pdf" target="_blank">6x18 bifold template</a>\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/self_mailers/12x9_sfm_bifold_template.pdf" target="_blank">12x9 bifold template</a>\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/self_mailers/17_75x9_trifold_sfm_template.pdf" target="_blank">17.75x9 trifold template</a>\n\n\nSee [here](#section/HTML-Examples) for HTML examples.\n',
        }),
      outside: z
        .xor([HtmlStringSchema, TmplIdSchema, RemoteFileUrlSchema, LocalFilePathSchema])
        .meta({
          description:
            'The artwork to use as the outside of your self mailer.\n\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- PDF, PNG, and JPGs must be sized at 6"x18" at 300 DPI, while supplied HTML will be rendered to the specified `size`.\n\nSee [here](#section/HTML-Examples) for HTML examples.\n',
        }),
    })
    .refine((val) => ['to'].every((key) => key in val)),
)

export type SelfMailerResourceParameters = z.infer<typeof SelfMailerResourceParametersSchema>

export const _2Schema = z.object({
  template_id: z
    .string()
    .nullable()
    .meta({ description: 'The template ID to associate with the resource proof.' })
    .exactOptional(),
  resource_type: z
    .literal('self_mailer')
    .meta({ description: 'The type of resource to generate a proof for.' })
    .exactOptional(),
  resource_parameters: SelfMailerResourceParametersSchema.exactOptional(),
})

export type _2 = z.infer<typeof _2Schema>

export const LobCreditsBalanceSchema = z.object({
  balance: z
    .number()
    .meta({
      description: "Account's current balance of Lob Credits. Can be positive, negative, or zero.",
      examples: [1000],
    }),
})

export type LobCreditsBalance = z.infer<typeof LobCreditsBalanceSchema>

export const DateFilterSchema = z
  .record(z.string(), z.string())
  .meta({
    description:
      'Filter by ISO-8601 date or datetime, e.g. `{ "gt": "2012-01-01", "lt": "2012-01-31T12:34:56Z" }` where `gt` is >, `lt` is <, `gte` is ≥, and `lte` is ≤.',
  })

export type DateFilter = z.infer<typeof DateFilterSchema>

export const FailureStatusCodeSchema = z
  .union([
    z.literal(401),
    z.literal(403),
    z.literal(404),
    z.literal(413),
    z.literal(422),
    z.literal(429),
    z.literal(500),
  ])
  .meta({
    description:
      'A conventional HTTP status code:\n  * `401` - Authorization error with your API key or account\n  * `403` - Forbidden error with your API key or account\n  * `404` - The requested item does not exist\n  * `413` - Payload too large\n  * `422` - The query or body parameters did not pass validation\n  * `429` - Too many requests have been sent with an API key in a given amount of time\n  * `500` - An internal server error occurred, please contact support@lob.com\n',
  })

export type FailureStatusCode = z.infer<typeof FailureStatusCodeSchema>

export const ErrorSchema = z
  .object({
    error: z.object({
      message: z
        .string()
        .meta({
          description: 'A human-readable message with more details about the error',
          examples: ['Rate limit exceeded. Please wait 5 seconds and try your request again.'],
        }),
      status_code: FailureStatusCodeSchema,
      code: z
        .enum([
          'bad_request',
          'conflict',
          'feature_limit_reached',
          'internal_server_error',
          'invalid',
          'not_deletable',
          'not_found',
          'request_timeout',
          'service_unavailable',
          'unrecognized_endpoint',
          'unsupported_lob_version',
          'address_length_exceeds_limit',
          'bank_account_already_verified',
          'bank_error',
          'billing_address_required',
          'custom_envelope_inventory_depleted',
          'deleted_bank_account',
          'failed_deliverability_strictness',
          'file_pages_below_min',
          'file_pages_exceed_max',
          'file_size_exceeds_limit',
          'foreign_return_address',
          'inconsistent_page_dimensions',
          'invalid_bank_account',
          'invalid_bank_account_verification',
          'invalid_check_international',
          'invalid_country_covid',
          'invalid_file',
          'invalid_file_dimensions',
          'invalid_file_download_time',
          'invalid_file_url',
          'invalid_image_dpi',
          'invalid_international_feature',
          'invalid_perforation_return_envelope',
          'invalid_template_html',
          'mail_use_type_can_not_be_null',
          'merge_variable_required',
          'merge_variable_whitespace',
          'payment_method_unverified',
          'pdf_encrypted',
          'special_characters_restricted',
          'unembedded_fonts',
          'email_required',
          'invalid_api_key',
          'publishable_key_not_allowed',
          'rate_limit_exceeded',
          'unauthorized',
          'unauthorized_token',
        ])
        .meta({
          description:
            'A pre-defined string identifying an error. Error codes fall into three categories:\n\n**GENERIC**\n* `bad_request` - 422: an invalid request was made. See error message for details.\n* `conflict` - 409/422: this operation would leave data in a conflicted state.\n* `feature_limit_reached` - 403: the account has reached its resource limit and requires upgrading to add more.\n* `internal_server_error` - 500: an error has occured on Lob\'s servers. Please try request again.\n* `invalid` - 422: an invalid request was made. See error message for details.\n* `not_deletable` - 422: an attempt was made to delete a resource, but the resource cannot be deleted.\n* `not_found` - 404: the requested resource was not found.\n* `request_timeout` - 408: the request took too long. Please try again.\n* `service_unavailable` - 503: the Lob servers are temporarily unavailable. Please try agian.\n* `unrecognized_endpoint` - 404: the requested endpoint doesn\'t exist.\n* `unsupported_lob_version` - 422: an unsupported Lob API version was requested.\n\n**ADVANCED**\n* `address_length_exceeds_limit` - 422: the sum of to.address_line1 and to.address_line2 cannot surpass 50 characters.\n* `bank_account_already_verified` - 422: the bank account has already been verified.\n* `bank_error` - 422: there\'s an issue with the bank account.\n* `billing_address_required` - 403: in order to create a live mail piece, your account needs to set up a billing address.\n* `custom_envelope_inventory_depleted` - 422: custom envelope inventory is depleted, and more will need to be ordered.\n* `deleted_bank_account` - 404: checks cannot be created with a deleted bank account.\n* `failed_deliverability_strictness` - 422: the `to` address doesn\'t meet strictness requirements. See <a href="https://dashboard.lob.com/#/settings/account" target="_blank">Account Settings</a> to configure strictness.\n* `file_pages_below_min` - 422: not enough pages.\n* `file_pages_exceed_max` - 422: too many pages.\n* `file_size_exceeds_limit` - 422: the file size is too large. See description for details.\n* `foreign_return_address` - 422: the `from` address must be a US address.\n* `inconsistent_page_dimensions` - 422: all pages of the input file must have the same dimensions.\n* `invalid_bank_account` - 422: the provided bank routing number is invalid.\n* `invalid_bank_account_verification` - 422: verification amounts do not match.\n* `invalid_check_international` - 422: checks cannot be sent internationally.\n* `invalid_country_covid` - 422: the postal service in the specified country is currently unable to process the request due to COVID-19 restrictions.\n* `invalid_file` - 422: the file is invalid.\n* `invalid_file_dimensions` - 422: file dimensions are incorrect for the selected mail type.\n* `invalid_file_download_time` - 422: file download from remote server took too long.\n* `invalid_file_url` - 422: the file URL when creating a resource is invalid.\n* `invalid_image_dpi` - 422: DPI must be at least 300.\n* `invalid_international_feature` - 422: the specified product cannot be sent to the destination.\n* `invalid_perforation_return_envelope` - 422: both `return_envelope` and `perforation` must be used together.\n* `invalid_template_html` - 422: the provided HTML is invalid.\n* `mail_use_type_can_not_be_null` - 422: use_type must be one of "marketing" or "operational". Alternatively, an admin can set the account default use type in Account Settings.\n* `merge_variable_required` - 422: a required merge variable is missing.\n* `merge_variable_whitespace` - 422: merge variable names cannot contain whitespace.\n* `payment_method_unverified` - 401: you must have a verified bank account or credit card to submit live requests.\n* `pdf_encrypted` - 422: an encrypted PDF was provided.\n* `special_characters_restricted` - 422: cannot use special characters for merge variable names.\n* `unembedded_fonts` - 422: the provided PDF contains non-standard unembedded fonts. See description for details.\n\n**AUTHENTICATION**\n* `email_required` - 401: account must have a verified email address before creating live resources.\n* `invalid_api_key` - 401/403: the API key is invalid.\n* `publishable_key_not_allowed` - 403: the requested operation needs a secret key, not a publishable key. See [API Keys](#section/API-Keys) for more information.\n* `rate_limit_exceeded` - 429: requests were sent too quickly and must be slowed down.\n* `unauthorized` - 401: the request isn\'t authorized.\n* `unauthorized_token` - 401: token isn\'t authorized.\n',
        }),
    }),
  })
  .meta({
    description:
      "Lob uses RESTful HTTP response codes to indicate success or failure of an API request. In general, 2xx indicates success, 4xx indicate an input error, and 5xx indicates an error on Lob's end.",
  })

export type Error = z.infer<typeof ErrorSchema>

export const ObjectSchema = z.string().meta({ description: 'Value is resource type.' })

export type Object = z.infer<typeof ObjectSchema>

export const CountSchema = z.int().meta({ description: 'number of resources in a set' })

export type Count = z.infer<typeof CountSchema>

export const ListSchema = z
  .object({
    object: ObjectSchema.exactOptional(),
    next_url: z
      .string()
      .nullable()
      .meta({ description: 'Url of next page of items in list.' })
      .exactOptional(),
    previous_url: z
      .string()
      .nullable()
      .meta({ description: 'Url of previous page of items in list.' })
      .exactOptional(),
    count: CountSchema.exactOptional(),
    total_count: z
      .int()
      .meta({
        description:
          'Indicates the total number of records. Provided when the request specifies an "include" query parameter',
      })
      .exactOptional(),
  })
  .meta({ description: 'Multiple items returned in order' })

export type List = z.infer<typeof ListSchema>

export const DateCreatedSchema = z.iso
  .datetime({ offset: true })
  .meta({ description: 'A timestamp in ISO 8601 format of the date the resource was created.' })

export type DateCreated = z.infer<typeof DateCreatedSchema>

export const DateModifiedSchema = z.iso
  .datetime({ offset: true })
  .meta({
    description: 'A timestamp in ISO 8601 format of the date the resource was last modified.',
  })

export type DateModified = z.infer<typeof DateModifiedSchema>

export const DeletedSchema = z
  .boolean()
  .meta({ description: 'Only returned if the resource has been successfully deleted.' })

export type Deleted = z.infer<typeof DeletedSchema>

export const LobBaseSchema = z.object({
  date_created: DateCreatedSchema,
  date_modified: DateModifiedSchema,
  deleted: DeletedSchema.exactOptional(),
  object: ObjectSchema,
})

export type LobBase = z.infer<typeof LobBaseSchema>

export const AddressUsSchema = z.intersection(
  LobBaseSchema,
  z
    .union([z.any(), z.any()])
    .meta({
      examples: [
        {
          id: 'adr_e68217bd744d65c8',
          description: 'Harry - Office',
          name: 'HARRY ZHANG',
          company: 'LOB',
          phone: '5555555555',
          email: 'harry@lob.com',
          address_line1: '210 KING ST STE 6100',
          address_line2: null,
          address_city: 'SAN FRANCISCO',
          address_state: 'CA',
          address_zip: '94107-1741',
          address_country: 'UNITED STATES',
          metadata: {},
          recipient_moved: false,
          date_created: '2019-08-12T00:16:00.361Z',
          date_modified: '2019-08-12T00:16:00.361Z',
          object: 'address',
        },
      ],
    }),
)

export type AddressUs = z.infer<typeof AddressUsSchema>

export const AddressIntlSchema = z.intersection(
  LobBaseSchema,
  z
    .union([z.any(), z.any()])
    .meta({
      examples: [
        {
          id: 'adr_e68217bd744d65c8',
          description: 'Harry - Office',
          name: 'Harry Zhang',
          company: 'Lob',
          phone: '5555555555',
          email: 'harry@lob.com',
          metadata: {},
          address_line1: '370 WATER ST',
          address_line2: '',
          address_city: 'SUMMERSIDE',
          address_state: 'PRINCE EDWARD ISLAND',
          address_zip: 'C1N 1C4',
          address_country: 'CANADA',
        },
      ],
    }),
)

export type AddressIntl = z.infer<typeof AddressIntlSchema>

export const AddressSchema = z.xor([AddressUsSchema, AddressIntlSchema])

export type Address = z.infer<typeof AddressSchema>

export const AddressEditableSchema = z.xor([AddressEditableUsSchema, AddressEditableIntlSchema])

export type AddressEditable = z.infer<typeof AddressEditableSchema>

export const AddressDeletionSchema = z
  .object({ id: AdrIdSchema.exactOptional(), deleted: DeletedSchema.exactOptional() })
  .meta({
    description:
      "Lob uses RESTful HTTP response codes to indicate success or failure of an API request. In general, 2xx indicates success, 4xx indicate an input error, and 5xx indicates an error on Lob's end.",
  })

export type AddressDeletion = z.infer<typeof AddressDeletionSchema>

export const BankIdNoDescriptionSchema = z.string().regex(/^bank_[a-zA-Z0-9]+$/)

export type BankIdNoDescription = z.infer<typeof BankIdNoDescriptionSchema>

export const BankIdSchema = z.intersection(
  BankIdNoDescriptionSchema,
  z.string().meta({ description: 'Unique identifier prefixed with `bank_`.' }),
)

export type BankId = z.infer<typeof BankIdSchema>

export const CentsSchema = z.int().min(1).max(100)

export type Cents = z.infer<typeof CentsSchema>

export const BankAccountVerifySchema = z.xor([
  z.strictObject({
    amounts: z
      .array(CentsSchema)
      .length(2)
      .meta({
        description:
          'In live mode, an array containing the two microdeposit amounts (in cents) placed in the bank account. In test mode, no microdeposits will be placed, so any two integers between `1` and `100` will work.',
      }),
  }),
  z.strictObject({
    descriptor_code: z
      .string()
      .regex(/^[Ss][Mm][A-Za-z0-9]{4}$/)
      .length(6)
      .meta({
        description:
          'The 6-character code (beginning with `SM`) found in the statement descriptor of the $0.01 microdeposit placed in the bank account.',
      }),
  }),
])

export type BankAccountVerify = z.infer<typeof BankAccountVerifySchema>

export const BankAccountBaseSchema = z.object({
  description: ResourceDescriptionSchema.exactOptional(),
  routing_number: z
    .string()
    .length(9)
    .meta({
      description:
        'Must be a <a href="https://www.frbservices.org/index.html" target="_blank">valid US routing number</a>.',
    }),
  account_number: z.string().max(17),
  account_type: z
    .enum(['company', 'individual'])
    .meta({ description: 'The type of entity that holds the account.' }),
  signatory: z
    .string()
    .max(30)
    .meta({
      description:
        'The signatory associated with your account. This name will be printed on checks created with this bank account. If you prefer to use a custom signature image on your checks instead, please create your bank account from the <a href="https://dashboard.lob.com/#/login" target="_blank">Dashboard</a>.',
    }),
  check_template: z
    .enum(['common', 'jpm'])
    .meta({
      description:
        'The check template used for printing. The defualt value is `common`. If you bank with JP Morgan Chase and wish to use Positive Pay use the `jpm` template. `jpm` requires additional information to be provided.',
    })
    .exactOptional(),
  fractional_routing_number: z
    .string()
    .meta({
      description:
        'The fractional routing number for your home bank account. Required for the `jpm` check template only. Please contact a bank representative if you do not know the fractional routing number associated with your home bank institution.',
    })
    .exactOptional(),
  city: z
    .string()
    .meta({
      description:
        'The city associated with your home bank account. Required for the `jpm` check template only. Please contact a bank representative if you do not know the city associated with your home bank institution.',
    })
    .exactOptional(),
  state: z
    .string()
    .meta({
      description:
        'The state associated with your home bank account. Required for the `jpm` check template only. Please contact a bank representative if you do not know the state associated with your home bank institution.',
    })
    .exactOptional(),
  zipcode: z
    .string()
    .meta({
      description:
        'The zipcode associated with your home bank account. Required for the `jpm` check template only. Please contact a bank representative if you do not know the zipcode associated with your home bank institution.',
    })
    .exactOptional(),
  metadata: MetadataSchema.exactOptional(),
})

export type BankAccountBase = z.infer<typeof BankAccountBaseSchema>

export const SignedLinkSchema = z
  .string()
  .regex(
    /^https:\/\/lob-assets.com\/(letters|postcards|bank-accounts|checks|self-mailers|cards|order-creatives)\/([a-z]{3,4}_[a-z0-9]{15,16}|[a-z]{3}_[a-z0-9]{26}_[a-z]{4}_[a-z0-9]{26})('|_signature)(.pdf|_thumb_[a-z]+_[0-9]+.png|.png)?(version=[a-z0-9]*&)expires=[0-9]{10}&signature=[a-zA-Z0-9-_]+/,
  )
  .meta({
    description:
      'A [signed link](#section/Asset-URLs) served over HTTPS. The link returned will expire in 30 days to prevent mis-sharing. Each time a GET request is initiated, a new signed URL will be generated.',
  })

export type SignedLink = z.infer<typeof SignedLinkSchema>

export const BankAccountSchema = z
  .intersection(
    z.intersection(BankAccountBaseSchema, LobBaseSchema),
    z.object({
      id: BankIdSchema,
      signature_url: z
        .intersection(
          z
            .string()
            .nullable()
            .meta({ description: 'A [signed link](#section/Asset-URLs) to the signature image.' }),
          SignedLinkSchema,
        )
        .exactOptional(),
      bank_name: z
        .string()
        .meta({
          description:
            'The name of the bank based on the provided routing number, e.g. `JPMORGAN CHASE BANK`.',
        })
        .exactOptional(),
      verified: z
        .boolean()
        .default(false)
        .meta({
          description:
            'A bank account must be verified before a check can be created. More info [here](#operation/bank_account_verify).',
        })
        .exactOptional(),
      microdeposit_type: z
        .enum(['amounts', 'descriptor_code'])
        .nullable()
        .meta({
          description:
            'The type of microdeposit verification required for this bank account. Always present when `verified` is `false`; `null` once the account is verified. Use this value to determine which field to submit to `POST /v1/bank_accounts/:id/verify`: `amounts` (an array of two integers) or `descriptor_code` (the 6-character code from the bank statement).',
        })
        .exactOptional(),
      object: z
        .literal('bank_account')
        .default('bank_account')
        .meta({ description: 'Value is resource type.' })
        .exactOptional(),
    }),
  )
  .meta({
    examples: [
      {
        id: 'bank_a',
        signature_url:
          'https://lob-assets.com/bank-accounts/asd_asdfghjkqwertyui.pdf?expires=1234567890&signature=aksdf',
        bank_name: 'JPMORGAN CHASE BANK',
        verified: false,
        microdeposit_type: 'amounts',
        object: 'bank_account',
        description: 'Test Bank Account',
        routing_number: '322271627',
        account_number: '123456789',
        signatory: 'Jane Doe',
        account_type: 'individual',
        metadata: { spiffy: 'true' },
        date_created: '2019-08-08T19:34:47.571Z',
        date_modified: '2019-08-08T19:34:47.571Z',
      },
    ],
  })

export type BankAccount = z.infer<typeof BankAccountSchema>

export const BankDeletionSchema = z
  .object({ id: BankIdSchema.exactOptional(), deleted: DeletedSchema.exactOptional() })
  .meta({
    description:
      "Lob uses RESTful HTTP response codes to indicate success or failure of an API request. In general, 2xx indicates success, 4xx indicate an input error, and 5xx indicates an error on Lob's end.",
  })

export type BankDeletion = z.infer<typeof BankDeletionSchema>

export const BgIdSchema = z
  .string()
  .regex(/^bg_[a-zA-Z0-9]+$/)
  .meta({ description: 'Unique identifier prefixed with `bg_`.' })

export type BgId = z.infer<typeof BgIdSchema>

export const BgDescriptionSchema = z
  .string()
  .max(255)
  .meta({ description: 'Description of the billing group.' })

export type BgDescription = z.infer<typeof BgDescriptionSchema>

export const NameSchema = z.string().max(255).meta({ description: 'Name of the billing group.' })

export type Name = z.infer<typeof NameSchema>

export const BillingGroupBaseSchema = z.object({
  description: BgDescriptionSchema.exactOptional(),
  name: NameSchema.exactOptional(),
})

export type BillingGroupBase = z.infer<typeof BillingGroupBaseSchema>

export const BillingGroupSchema = z.intersection(
  BillingGroupBaseSchema,
  z.object({
    id: BgIdSchema.exactOptional(),
    date_created: DateCreatedSchema.exactOptional(),
    date_modified: DateModifiedSchema.exactOptional(),
    object: z
      .literal('billing_group')
      .default('billing_group')
      .meta({ description: 'Value is resource type.' })
      .exactOptional(),
  }),
)

export type BillingGroup = z.infer<typeof BillingGroupSchema>

export const BillingGroupEditableSchema = z.intersection(BillingGroupBaseSchema, z.any())

export type BillingGroupEditable = z.infer<typeof BillingGroupEditableSchema>

export const BookletIdSchema = z
  .string()
  .regex(/^ord_[0-9a-f]{26}$/)
  .meta({ description: 'Unique identifier prefixed with `ord_`.' })

export type BookletId = z.infer<typeof BookletIdSchema>

export const EvntIdSchema = z
  .string()
  .regex(/^evnt_[a-zA-Z0-9]+$/)
  .meta({ description: 'Unique identifier prefixed with `evnt_`.' })

export type EvntId = z.infer<typeof EvntIdSchema>

export const TrackingEventBaseSchema = z
  .object({
    id: EvntIdSchema,
    time: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'A timestamp in ISO 8601 format of the date USPS registered the event.',
      })
      .exactOptional(),
    date_created: DateCreatedSchema,
    date_modified: DateModifiedSchema,
    object: z.intersection(ObjectSchema, z.literal('tracking_event').default('tracking_event')),
  })
  .meta({
    description:
      'As mail pieces travel through the mail stream, USPS scans their unique barcodes, and Lob processes these mail scans to generate tracking events.',
  })

export type TrackingEventBase = z.infer<typeof TrackingEventBaseSchema>

export const TrackingEventNormalSchema = z.intersection(
  TrackingEventBaseSchema,
  z.object({
    type: z
      .literal('normal')
      .meta({
        description: 'non-Certified postcards, self mailers, letters, checks and snap packs',
      }),
    name: z
      .enum([
        'Mailed',
        'In Transit',
        'In Local Area',
        'Processed for Delivery',
        'Delivered',
        'Re-Routed',
        'Returned to Sender',
        'International Exit',
      ])
      .meta({
        description:
          'Name of tracking event (for normal postcards, self mailers, letters, checks and snap packs):\n\n  * `Mailed` - The mailpiece has been handed off to and accepted by USPS\n    and is en route. <a href="https://help.lob.com/print-and-mail/getting-data-and-results/tracking-your-mail#mailed-tracking-events-4" target="_blank">More about\n    Mailed.</a>\n    Note this data is only available in Enterprise editions of\n    Lob. <a href="https://lob.com/support/contact#contact" target="_blank">Contact Sales</a> if\n    you want access to this feature.\n\n  * `In Transit` - The mailpiece is being processed at the entry/origin facility.\n\n  * `In Local Area` - The mailpiece is being processed at the destination facility.\n\n  * `Processed for Delivery` - The mailpiece has been greenlit for\n    delivery at the recipient\'s nearest postal facility. The mailpiece\n    should reach the mailbox within 1 business day of this tracking\n    event.\n\n  * `Delivered` - The mail piece has been delivered to \n    the recipient’s address. The final scan is generated when the mail \n    carrier\'s GPS unit leaves the delivery area.\n\n  * `Re-Routed` - The mailpiece is re-routed due to recipient change of\n    address, address errors, or USPS relabeling of barcode/ID tag\n    area.\n\n  * `Returned to Sender` - The mailpiece is being returned to sender due\n    to barcode, ID tag area, or address errors.\n  \n  * `International Exit` - The mail piece has been processed to \n    ship to a destination abroad. This is typically the last \n    scan a US-originated international mail piece will receive \n    from the USPS.\n\n<a href="https://help.lob.com/print-and-mail/getting-data-and-results/tracking-your-mail#mailed-tracking-events-4" target="_blank">More about tracking</a>\n',
      }),
    details: z
      .literal(null)
      .nullable()
      .meta({ description: 'Will be `null` for `type=normal` events' })
      .exactOptional(),
    location: z
      .string()
      .nullable()
      .meta({
        description: 'The zip code in which the scan event occurred. Null for `Mailed` events.\n',
      })
      .exactOptional(),
  }),
)

export type TrackingEventNormal = z.infer<typeof TrackingEventNormalSchema>

export const SendDateSchema = z
  .union([z.any(), z.any()])
  .meta({
    description:
      'A timestamp in ISO 8601 format which specifies a date after the current time and up to 180 days in the future to send the letter off for production. Setting a send date overrides the default [cancellation window](#section/Cancellation-Windows) applied to the mailpiece. Until the `send_date` has passed, the mailpiece can be canceled. If a date in the format `2017-11-01` is passed, it will evaluate to midnight UTC of that date (`2017-11-01T00:00:00.000Z`). If a datetime is passed, that exact time will be used. A `send_date` passed with no time zone will default to UTC, while a `send_date` passed with a time zone will be converted to UTC.',
  })

export type SendDate = z.infer<typeof SendDateSchema>

export const MailTypeSchema = z
  .enum(['usps_first_class', 'usps_standard'])
  .default('usps_first_class')
  .meta({
    description:
      'A string designating the mail postage type:\n* `usps_first_class` - (default)\n* `usps_standard` - a <a href="https://lob.com/pricing/print-mail#compare" target="_blank">cheaper option</a> which is\nless predictable and takes longer to deliver. `usps_standard` cannot be used with `4x6`\npostcards or for any postcards sent outside of the United States.\n',
  })

export type MailType = z.infer<typeof MailTypeSchema>

export const ThumbnailSchema = z.object({
  small: SignedLinkSchema.exactOptional(),
  medium: SignedLinkSchema.exactOptional(),
  large: SignedLinkSchema.exactOptional(),
})

export type Thumbnail = z.infer<typeof ThumbnailSchema>

export const ExpectedDeliveryDateSchema = z.iso
  .date()
  .meta({
    description:
      "A date in YYYY-MM-DD format of the mailpiece's expected delivery date based on its `send_date`.",
  })

export type ExpectedDeliveryDate = z.infer<typeof ExpectedDeliveryDateSchema>

export const GeneratedSchema = z.object({
  to: AddressSchema,
  carrier: z.literal('USPS').default('USPS'),
  thumbnails: z.array(ThumbnailSchema).exactOptional(),
  expected_delivery_date: ExpectedDeliveryDateSchema.exactOptional(),
  date_created: DateCreatedSchema.exactOptional(),
  date_modified: DateModifiedSchema.exactOptional(),
  deleted: DeletedSchema.exactOptional(),
})

export type Generated = z.infer<typeof GeneratedSchema>

export const FromSchema = z.object({ from: AddressSchema.exactOptional() })

export type From = z.infer<typeof FromSchema>

export const VrsnIdSchema = z
  .string()
  .regex(/^vrsn_[a-zA-Z0-9]+$/)
  .meta({ description: 'Unique identifier prefixed with `vrsn_`.' })

export type VrsnId = z.infer<typeof VrsnIdSchema>

export const CampaignIdSchema = z
  .string()
  .regex(/^(cmp|camp)_[a-zA-Z0-9]+$/)
  .nullable()
  .meta({
    description:
      'Denotes resources created by the provided campaign id, prefixed with `cmp_`. In the case of snap packs, booklets, and letters with size `us_legal`, however, the campaign id is prefixed with `camp_` instead of `cmp_`.',
  })

export type CampaignId = z.infer<typeof CampaignIdSchema>

export const BookletUseTypeSchema = z
  .enum(['marketing', 'operational'])
  .nullable()
  .meta({
    description:
      'The use type for each mailpiece. Can be one of marketing, operational, or null. Null use_type is only allowed if an account default use_type is selected in Account Settings. For more information on use_type, see our  [Help Center article](https://help.lob.com/print-and-mail/building-a-mail-strategy/managing-mail-settings/declaring-mail-use-type).',
  })

export type BookletUseType = z.infer<typeof BookletUseTypeSchema>

export const BookletSizeSchema = z
  .literal('8.375x5.375')
  .default('8.375x5.375')
  .meta({ description: 'Specifies the size of the booklet.\n' })

export type BookletSize = z.infer<typeof BookletSizeSchema>

export const BookletPagesSchema = z
  .int()
  .meta({
    description:
      'Pages specifies the total number of pages in a booklet, where four pages make up one sheet. Pages must always be in increments of four to maintain booklet integrity. For a booklet with dimensions of 8.375x5.375 inches, we allow for 8, 12, 16, 20, 24, 28, or 32 pages.',
  })

export type BookletPages = z.infer<typeof BookletPagesSchema>

export const StatusSchema = z
  .enum(['processed', 'rendered', 'failed'])
  .meta({
    description:
      'A string describing the PDF render status:\n* `processed` - the rendering process is currently in progress.\n* `rendered` - a PDF has been successfully rendered of the mailpiece.\n* `failed` - one or more issues has caused the rendering process to fail.\n',
  })

export type Status = z.infer<typeof StatusSchema>

export const BookletSourceMaterialSchema = z
  .literal('60# Gloss Text')
  .default('60# Gloss Text')
  .meta({
    description:
      "Defines the material used to create the mail piece, specifically for booklets.  This property is directly tied to the size of the booklet, ensuring that the appropriate material is selected based on the booklet's dimensions. For booklets with `size` equal to `8.375x5.375` inches, the default source material is `60# Gloss Text`.",
  })

export type BookletSourceMaterial = z.infer<typeof BookletSourceMaterialSchema>

export const FailureReasonErrorSchema = z
  .object({
    url: z.string().nullable().meta({ description: 'Failed URL of asset' }).exactOptional(),
    host: z.string().nullable().meta({ description: 'URL host' }).exactOptional(),
    path: z.string().nullable().meta({ description: 'URL path' }).exactOptional(),
    protocol: z.string().nullable().meta({ description: 'Network protocol' }).exactOptional(),
    remediation: z
      .string()
      .nullable()
      .meta({ description: 'Instructions on how to resolve the error' })
      .exactOptional(),
    error_type: z
      .string()
      .nullable()
      .meta({ description: 'HTTP response status code message or service defined error' })
      .exactOptional(),
    status_code: z
      .number()
      .nullable()
      .meta({ description: 'HTTP response status codes if the error is asset related' })
      .exactOptional(),
  })
  .meta({ description: 'Failure error details' })

export type FailureReasonError = z.infer<typeof FailureReasonErrorSchema>

export const FailureReasonSchema = z
  .object({
    remediation: z
      .string()
      .meta({ description: 'Instructions on how to resolve the error' })
      .exactOptional(),
    failure_reason: z.string().meta({ description: 'Reason failure occurred' }).exactOptional(),
    errors: z.array(FailureReasonErrorSchema).nullable().exactOptional(),
  })
  .meta({
    description: 'An object describing the reason for failure if the resource failed to render.',
  })

export type FailureReason = z.infer<typeof FailureReasonSchema>

export const BookletGeneratedBaseSchema = z.intersection(
  z.intersection(GeneratedSchema, FromSchema),
  z
    .looseObject({
      url: SignedLinkSchema.exactOptional(),
      id: BookletIdSchema,
      template_id: z
        .intersection(
          z.any().meta({ description: 'The unique ID of the HTML template used for the booklet.' }),
          TmplIdSchema,
        )
        .exactOptional(),
      template_version_id: z
        .intersection(
          z
            .string()
            .meta({
              description:
                'The unique ID of the specific version of the HTML template used for the booklet.',
            }),
          VrsnIdSchema,
        )
        .exactOptional(),
      campaign_id: CampaignIdSchema.exactOptional(),
      use_type: BookletUseTypeSchema,
      size: BookletSizeSchema.exactOptional(),
      pages: BookletPagesSchema.exactOptional(),
      fsc: z
        .boolean()
        .default(false)
        .meta({
          description:
            'This is in beta. Contact support@lob.com or your account contact to learn more.',
        })
        .exactOptional(),
      status: StatusSchema.exactOptional(),
      source_material: BookletSourceMaterialSchema.exactOptional(),
      failure_reason: FailureReasonSchema.nullable().exactOptional(),
      object: z
        .literal('booklet')
        .default('booklet')
        .meta({ description: 'Value is resource type.' })
        .exactOptional(),
    })
    .refine((val) => ['from'].every((key) => key in val)),
)

export type BookletGeneratedBase = z.infer<typeof BookletGeneratedBaseSchema>

export const BookletSchema = z.intersection(
  z.object({
    tracking_events: z
      .array(TrackingEventNormalSchema)
      .meta({ description: 'An array of tracking events ordered by ascending `time`.' })
      .exactOptional(),
    description: ResourceDescriptionSchema.exactOptional(),
    metadata: MetadataSchema.exactOptional(),
    merge_variables: MergeVariablesSchema.exactOptional(),
    send_date: SendDateSchema.exactOptional(),
    mail_type: MailTypeSchema.exactOptional(),
  }),
  BookletGeneratedBaseSchema,
)

export type Booklet = z.infer<typeof BookletSchema>

export const BookletDeletionSchema = z
  .object({ id: BookletIdSchema.exactOptional(), deleted: DeletedSchema.exactOptional() })
  .meta({
    description:
      "Lob uses RESTful HTTP response codes to indicate success or failure of an API request. In general, 2xx indicates success, 4xx indicate an input error, and 5xx indicates an error on Lob's end.",
  })

export type BookletDeletion = z.infer<typeof BookletDeletionSchema>

export const PrintSpeedSchema = z
  .literal('core')
  .nullable()
  .default('core')
  .meta({
    description:
      'A string designating the mail speed type:\n* `core` - 2 production business days\n',
  })

export type PrintSpeed = z.infer<typeof PrintSpeedSchema>

export const EditableSchema = z.object({
  description: ResourceDescriptionSchema.exactOptional(),
  metadata: MetadataSchema.exactOptional(),
  mail_type: MailTypeSchema.exactOptional(),
  merge_variables: MergeVariablesSchema.exactOptional(),
  send_date: SendDateSchema.exactOptional(),
  print_speed: PrintSpeedSchema.exactOptional(),
})

export type Editable = z.infer<typeof EditableSchema>

export const BookletFileSchema = z
  .xor([
    HtmlStringSchema,
    TmplIdSchema,
    RemoteFileUrlSchema,
    z.string().regex(/^(?!https:\/\/)[a-zA-Z0-9@:%._+~#=\/]{1,256}.(html?|pdf)$/),
  ])
  .meta({
    description:
      'Notes:\n- HTML merge variables should not include delimiting whitespace.\n- All pages of a supplied PDF file must be sized per the `size` attribute, while supplied HTML will be rendered and trimmed to as many `size` pages as necessary.\n- For design specifications, please see our <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/letter_template.pdf" target="_blank">PDF</a> and [HTML](#section/HTML-Examples) templates.\nSee <a href="https://lob.com/pricing/print-mail#compare" target="_blank">pricing</a> for extra costs incurred.',
  })

export type BookletFile = z.infer<typeof BookletFileSchema>

export const BillingGroupIdSchema = z
  .string()
  .meta({
    description:
      'An optional string with the billing group ID to tag your usage with. Is used for billing purposes. Requires special activation to use. See <a href="#tag/Billing-Groups">Billing Group API</a> for more information.',
  })

export type BillingGroupId = z.infer<typeof BillingGroupIdSchema>

export const QrCodeSchema = z
  .object({
    position: z
      .literal('relative')
      .meta({
        description:
          "Sets how a QR code is being positioned in the document. Together with this, you should provide one of 'top' or 'bottom', and one of 'left' or 'right'.",
      }),
    top: z
      .number()
      .meta({
        description:
          'Vertical distance (in inches) to place QR code from the top. Only allowed if "bottom" isn\'t provided.',
      })
      .exactOptional(),
    right: z
      .number()
      .meta({
        description:
          'Horizontal distance (in inches) to place QR code from the right. Only allowed if "left" isn\'t provided.',
      })
      .exactOptional(),
    left: z
      .number()
      .meta({
        description:
          'Horizontal distance (in inches) to place QR code from the left. Only allowed if "right" isn\'t provided.',
      })
      .exactOptional(),
    bottom: z
      .number()
      .meta({
        description:
          'Vertical distance (in inches) to place QR code from the bottom. Only allowed if "top" isn\'t provided.',
      })
      .exactOptional(),
    redirect_url: z
      .string()
      .meta({
        description:
          'The url to redirect the user when a QR code is scanned. The URL can be a literal URL, a template URL containing merge variables, or consist entirely of merge variables. For example, `https://www.example.com` or `https://www.example.com?q={{name}}` or `{{name}}`, respectively. When a merge variable exists in the URL, it is replaced with data from merge_variables. If the variable does not exist, then nothing with be replaced and the destination URL will be the same as the input URL. More details on merge variables can be found in <a href="https://help.lob.com/print-and-mail/designing-mail-creatives/adding-qr-codes#destination-url-and-redirects" target="_blank">our help center</a>.',
      }),
    width: z
      .number()
      .meta({
        description:
          'The size (in inches) of the QR code with a minimum of 1 inch. All QR codes are generated as a square.',
      }),
    pages: z
      .string()
      .meta({
        description:
          'Specify the pages where the QR code should be stamped in a comma separated format. Your QR code can be printed in the same position on multiple pages. For postcards, the values should either be "front", "back" (for either front or back) or "front,back" (for the QR code to be printed on both sides). For self-mailers and snap packs, the values should either be "inside", "outside" (for either inside or outside) or "inside,outside" (for the QR code to be printed on both sides). For letters and booklets, the values can be specific page numbers ("1", "3"), page number ranges such as "1-3", or a comma separated combination of both ("1,3,5-7").',
      })
      .exactOptional(),
    logo: z
      .object({
        url: z
          .string()
          .regex(/^https:\/\/[-a-zA-Z0-9@:%._+~#=\/]{1,256}.(png|jpe?g)$/)
          .meta({
            description:
              'The public URL of the logo image to be retrieved and placed over the center of the QR code.',
          })
          .exactOptional(),
      })
      .meta({
        description:
          'Allows specifying a logo to be placed over the center of the QR code.  Logos must be in PNG or JPEG format and have a maximum file size of 1 MB.',
      })
      .exactOptional(),
    style: z
      .object({
        background_color: z
          .string()
          .regex(/^#[A-Fa-f0-9]{6}$/)
          .meta({
            description:
              'The background color of the QR code in hexadecimal format. For example, `#000000` is black and `#FFFFFF` is white.',
          })
          .exactOptional(),
        foreground_color: z
          .string()
          .regex(/^#[A-Fa-f0-9]{6}$/)
          .meta({
            description:
              'The foreground color of the QR code in hexadecimal format. For example, `#000000` is black and `#FFFFFF` is white.',
          })
          .exactOptional(),
      })
      .meta({ description: 'Customizes the appearance of the QR code.' })
      .exactOptional(),
  })
  .meta({ description: 'Customize and place a QR code on the creative at the required position.' })

export type QrCode = z.infer<typeof QrCodeSchema>

export const BookletEditableSchema = z.intersection(
  z.intersection(z.intersection(InputToSchema, InputFromSchema), EditableSchema),
  z
    .looseObject({
      file: BookletFileSchema,
      mail_type: MailTypeSchema.exactOptional(),
      billing_group_id: BillingGroupIdSchema.exactOptional(),
      qr_code: QrCodeSchema.exactOptional(),
      use_type: BookletUseTypeSchema,
      fsc: z
        .boolean()
        .default(false)
        .meta({
          description:
            'This is in beta. Contact support@lob.com or your account contact to learn more. Not available for `A4` and `us_legal` letter size.',
        })
        .exactOptional(),
      size: BookletSizeSchema,
      pages: BookletPagesSchema,
      source_material: BookletSourceMaterialSchema.exactOptional(),
      print_speed: PrintSpeedSchema.exactOptional(),
    })
    .refine((val) => ['to', 'from'].every((key) => key in val)),
)

export type BookletEditable = z.infer<typeof BookletEditableSchema>

export const BuckslipDescriptionSchema = z
  .string()
  .max(255)
  .nullable()
  .meta({ description: 'Description of the buckslip.' })

export type BuckslipDescription = z.infer<typeof BuckslipDescriptionSchema>

export const BuckslipBaseSchema = z.object({
  description: BuckslipDescriptionSchema.exactOptional(),
  size: z
    .literal('8.75x3.75')
    .default('8.75x3.75')
    .meta({ description: 'The size of the buckslip' })
    .exactOptional(),
})

export type BuckslipBase = z.infer<typeof BuckslipBaseSchema>

export const BuckslipIdSchema = z
  .string()
  .regex(/^bck_[a-zA-Z0-9]+$/)
  .meta({ description: 'Unique identifier prefixed with `bck_`.' })

export type BuckslipId = z.infer<typeof BuckslipIdSchema>

export const BoIdSchema = z
  .string()
  .regex(/^bo_[a-zA-Z0-9]+$/)
  .meta({ description: 'Unique identifier prefixed with `bo_`.' })

export type BoId = z.infer<typeof BoIdSchema>

export const BuckslipOrderSchema = z.intersection(
  LobBaseSchema,
  z.object({
    id: BoIdSchema.exactOptional(),
    buckslip_id: BuckslipIdSchema.exactOptional(),
    status: z
      .enum(['pending', 'printing', 'available', 'cancelled', 'depleted'])
      .meta({ description: 'The status of the buckslip order.' })
      .exactOptional(),
    quantity_ordered: z
      .number()
      .default(0)
      .meta({ description: 'The quantity of buckslips ordered.' })
      .exactOptional(),
    unit_price: z
      .number()
      .default(0)
      .meta({ description: 'The unit price for the buckslip order.' })
      .exactOptional(),
    inventory: z
      .number()
      .default(0)
      .meta({ description: 'The inventory of the buckslip order.' })
      .exactOptional(),
    cancelled_reason: z
      .string()
      .meta({ description: 'The reason for cancellation.' })
      .exactOptional(),
    availability_date: z.iso
      .datetime({ offset: true })
      .meta({ description: 'A timestamp in ISO 8601 format of the date the resource was created.' })
      .exactOptional(),
    expected_availability_date: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The fixed deadline for the buckslips to be printed.' })
      .exactOptional(),
  }),
)

export type BuckslipOrder = z.infer<typeof BuckslipOrderSchema>

export const BuckslipSchema = z.intersection(
  z.intersection(z.intersection(LobBaseSchema, BuckslipBaseSchema), z.any()),
  z.object({
    id: BuckslipIdSchema,
    auto_reorder: z
      .boolean()
      .default(false)
      .meta({ description: 'True if the buckslips should be auto-reordered.' }),
    reorder_quantity: z
      .int()
      .nullable()
      .meta({ description: 'The number of buckslips to be reordered.' }),
    threshold_amount: z
      .int()
      .default(0)
      .meta({ description: 'The threshold amount of the buckslip' }),
    url: z.url().min(1).max(2083).meta({ description: 'The signed link for the buckslip.' }),
    raw_url: z.url().min(1).max(2083).meta({ description: 'The raw URL of the buckslip.' }),
    front_original_url: z
      .url()
      .min(1)
      .max(2083)
      .meta({ description: 'The original URL of the front template.' }),
    back_original_url: z
      .url()
      .min(1)
      .max(2083)
      .meta({ description: 'The original URL of the back template.' }),
    thumbnails: z.array(ThumbnailSchema),
    available_quantity: z
      .number()
      .default(0)
      .meta({ description: 'The available quantity of buckslips.' }),
    allocated_quantity: z
      .number()
      .default(0)
      .meta({ description: 'The allocated quantity of buckslips.' }),
    onhand_quantity: z
      .number()
      .default(0)
      .meta({ description: 'The onhand quantity of buckslips.' }),
    pending_quantity: z
      .number()
      .default(0)
      .meta({ description: 'The pending quantity of buckslips.' }),
    projected_quantity: z
      .number()
      .default(0)
      .meta({ description: 'The sum of pending and onhand quantities of buckslips.' }),
    buckslip_orders: z
      .array(BuckslipOrderSchema)
      .min(0)
      .meta({ description: 'An array of buckslip orders that are associated with the buckslip.' }),
    stock: z.enum(['text', 'cover']),
    weight: z.literal('80#'),
    finish: z.enum(['gloss', 'matte']),
    status: z.enum(['processed', 'rendered', 'failed']),
    object: z.literal('buckslip').default('buckslip').meta({ description: 'object' }),
  }),
)

export type Buckslip = z.infer<typeof BuckslipSchema>

export const BuckslipEditableSchema = z.intersection(
  BuckslipBaseSchema,
  z.object({
    front: z
      .xor([RemoteFileUrlSchema, LocalFilePathSchema])
      .meta({ description: 'A PDF template for the front of the buckslip' }),
    back: z
      .xor([RemoteFileUrlSchema, LocalFilePathSchema])
      .meta({ description: 'A PDF template for the back of the buckslip' })
      .exactOptional(),
  }),
)

export type BuckslipEditable = z.infer<typeof BuckslipEditableSchema>

export const BuckslipDeletionSchema = z
  .object({ id: BuckslipIdSchema.exactOptional(), deleted: DeletedSchema.exactOptional() })
  .meta({
    description:
      "Lob uses RESTful HTTP response codes to indicate success or failure of an API request. In general, 2xx indicates success, 4xx indicate an input error, and 5xx indicates an error on Lob's end.",
  })

export type BuckslipDeletion = z.infer<typeof BuckslipDeletionSchema>

export const BuckslipUpdatableSchema = z.object({
  description: BuckslipDescriptionSchema.exactOptional(),
  auto_reorder: z.boolean().meta({ description: 'Allows for auto reordering' }).exactOptional(),
  reorder_quantity: z
    .number()
    .min(5000)
    .max(10000000)
    .meta({
      description:
        'The quantity of items to be reordered (only required when auto_reorder is true).',
    })
    .exactOptional(),
})

export type BuckslipUpdatable = z.infer<typeof BuckslipUpdatableSchema>

export const BuckslipOrderEditableSchema = z.object({
  quantity: z
    .int()
    .min(5000)
    .max(10000000)
    .meta({ description: 'The quantity of buckslips in the order (minimum 5,000).' }),
})

export type BuckslipOrderEditable = z.infer<typeof BuckslipOrderEditableSchema>

export const RecipientSchema = z
  .string()
  .max(500)
  .nullable()
  .meta({ description: "The intended recipient, typically a person's or firm's name." })

export type Recipient = z.infer<typeof RecipientSchema>

export const PrimaryLineUsSchema = z
  .string()
  .max(200)
  .meta({
    description:
      'The primary delivery line (usually the street address) of the address.\nCombination of the following applicable `components`:\n* `primary_number`\n* `street_predirection`\n* `street_name`\n* `street_suffix`\n* `street_postdirection`\n* `secondary_designator`\n* `secondary_number`\n* `pmb_designator`\n* `pmb_number`\n',
  })

export type PrimaryLineUs = z.infer<typeof PrimaryLineUsSchema>

export const SecondaryLineSchema = z
  .string()
  .max(200)
  .meta({
    description:
      'The secondary delivery line of the address. This field is typically empty but may contain information if `primary_line` is too long.\n',
  })

export type SecondaryLine = z.infer<typeof SecondaryLineSchema>

export const UrbanizationSchema = z
  .string()
  .max(200)
  .meta({
    description:
      'Only present for addresses in Puerto Rico. An urbanization refers to an area, sector, or development within a city. See <a href="https://pe.usps.com/text/pub28/28api_008.htm#:~:text=I51.,-4%20Urbanizations&text=In%20Puerto%20Rico%2C%20identical%20street,placed%20before%20the%20urbanization%20name." target="_blank">USPS documentation</a> for clarification.\n',
  })

export type Urbanization = z.infer<typeof UrbanizationSchema>

export const CityNoDescriptionSchema = z.string().max(200)

export type CityNoDescription = z.infer<typeof CityNoDescriptionSchema>

export const ZipCodeSchema = z.string().regex(/^\d{5}((-)?\d{4})?$/)

export type ZipCode = z.infer<typeof ZipCodeSchema>

export const MultipleComponentsSchema = z.intersection(
  z.union([z.any(), z.any()]),
  z.object({
    recipient: RecipientSchema.exactOptional(),
    primary_line: PrimaryLineUsSchema,
    secondary_line: SecondaryLineSchema.exactOptional(),
    urbanization: UrbanizationSchema.exactOptional(),
    city: z
      .intersection(
        CityNoDescriptionSchema,
        z
          .string()
          .meta({
            description:
              'The name of the city. `city` and `state` are required if no `zip_code` is passed.',
          }),
      )
      .exactOptional(),
    state: z
      .string()
      .max(50)
      .meta({
        description:
          'The <a href="https://en.wikipedia.org/wiki/ISO_3166-2:US" target="_blank">ISO 3166-2</a> two letter code or subdivision name for the state. `city` and `state` are required if no `zip_code` is passed.',
      })
      .exactOptional(),
    zip_code: z
      .intersection(
        z
          .any()
          .meta({
            description:
              'Required if `city` and `state` are not passed in. If included, must be formatted as a US ZIP or ZIP+4 (e.g. `94107`, `941072282`, `94107-2282`).',
          }),
        ZipCodeSchema,
      )
      .exactOptional(),
  }),
)

export type MultipleComponents = z.infer<typeof MultipleComponentsSchema>

export const MultipleComponentsListSchema = z.object({
  addresses: z.array(MultipleComponentsSchema).min(1).max(20),
})

export type MultipleComponentsList = z.infer<typeof MultipleComponentsListSchema>

export const UsVerIdSchema = z
  .string()
  .regex(/^us_ver_[a-zA-Z0-9_]+$/)
  .meta({ description: 'Unique identifier prefixed with `us_ver_`.' })

export type UsVerId = z.infer<typeof UsVerIdSchema>

export const PrimaryNumberSchema = z
  .string()
  .meta({
    description:
      'The numeric or alphanumeric part of an address preceding the street name. Often the house, building, or PO Box number.',
  })

export type PrimaryNumber = z.infer<typeof PrimaryNumberSchema>

export const StreetNameSchema = z.string().meta({ description: 'The name of the street.' })

export type StreetName = z.infer<typeof StreetNameSchema>

export const CitySchema = z.intersection(
  CityNoDescriptionSchema,
  z.string().meta({ description: 'The name of the city.' }),
)

export type City = z.infer<typeof CitySchema>

export const StateSchema = z
  .string()
  .max(2)
  .meta({
    description:
      'The <a href="https://en.wikipedia.org/wiki/ISO_3166-2" target="_blank">ISO 3166-2</a> two letter code for the state.\n',
  })

export type State = z.infer<typeof StateSchema>

export const ZipCodePlus4Schema = z.string().regex(/^\d{4}$/)

export type ZipCodePlus4 = z.infer<typeof ZipCodePlus4Schema>

export const ZipCodeTypeSchema = z
  .enum(['standard', 'po_box', 'unique', 'military', ''])
  .meta({
    description:
      'A description of the ZIP code type. For more detailed information about\neach ZIP code type, see [US Verification Details](#tag/US-Verification-Types).\n',
  })

export type ZipCodeType = z.infer<typeof ZipCodeTypeSchema>

export const CountySchema = z.string().meta({ description: 'County name of the address city.' })

export type County = z.infer<typeof CountySchema>

export const CountyFipsSchema = z
  .string()
  .regex(/\d{5}/)
  .meta({
    description:
      'A 5-digit <a href="https://en.wikipedia.org/wiki/FIPS_county_code" target="_blank">FIPS county code</a> which uniquely identifies `components[county]`. It consists of a 2-digit state code and a 3-digit county code.\n',
  })

export type CountyFips = z.infer<typeof CountyFipsSchema>

export const UsComponentsSchema = z
  .object({
    primary_number: PrimaryNumberSchema,
    street_predirection: z
      .enum(['N', 'S', 'E', 'W', 'NE', 'SW', 'SE', 'NW', ''])
      .meta({
        description:
          'Geographic direction preceding a street name (`N`, `S`, `E`, `W`, `NE`, `SW`, `SE`, `NW`).\n',
      }),
    street_name: StreetNameSchema,
    street_suffix: z
      .string()
      .meta({
        description:
          'The standard USPS abbreviation for the street suffix (`ST`, `AVE`, `BLVD`, etc).\n',
      }),
    street_postdirection: z
      .enum(['N', 'S', 'E', 'W', 'NE', 'SW', 'SE', 'NW', ''])
      .meta({
        description:
          'Geographic direction following a street name (`N`, `S`, `E`, `W`, `NE`, `SW`, `SE`, `NW`).\n',
      }),
    secondary_designator: z
      .string()
      .meta({
        description:
          'The standard USPS abbreviation describing the `components[secondary_number]` (`STE`, `APT`, `BLDG`, etc).\n',
      }),
    secondary_number: z.string().meta({ description: 'Number of the apartment/unit/etc.\n' }),
    pmb_designator: z
      .string()
      .meta({
        description:
          'Designator of a <a href="https://en.wikipedia.org/wiki/Commercial_mail_receiving_agency" target="_blank">CMRA-authorized</a> private mailbox.\n',
      }),
    pmb_number: z
      .string()
      .meta({
        description:
          'Number of a <a href="https://en.wikipedia.org/wiki/Commercial_mail_receiving_agency" target="_blank">CMRA-authorized</a> private mailbox.\n',
      }),
    extra_secondary_designator: z
      .string()
      .meta({
        description:
          'An extra (often unnecessary) secondary designator provided with the input address.\n',
      }),
    extra_secondary_number: z
      .string()
      .meta({
        description:
          'An extra (often unnecessary) secondary number provided with the input address.\n',
      }),
    city: CitySchema,
    state: StateSchema,
    zip_code: z
      .string()
      .regex(/^\d{5}$/)
      .meta({ description: 'The 5-digit ZIP code' }),
    zip_code_plus_4: z.intersection(
      z.any().meta({ description: 'The 4-digit ZIP add-on code' }),
      ZipCodePlus4Schema,
    ),
    zip_code_type: ZipCodeTypeSchema,
    delivery_point_barcode: z
      .string()
      .meta({
        description:
          'A 12-digit identifier that uniquely identifies a delivery point (location where mail can be sent and received). It consists of the 5-digit ZIP code (`zip_code`), 4-digit ZIP+4 add-on (`zip_code_plus_4`), 2-digit delivery point, and 1-digit delivery point check digit.\n',
      }),
    address_type: z
      .enum(['residential', 'commercial', ''])
      .meta({
        description:
          'Uses USPS\'s <a href="https://www.usps.com/nationalpremieraccounts/rdi.htm" target="_blank">Residential Delivery Indicator (RDI)</a> to identify\nwhether an address is classified as residential or\nbusiness. Possible values are:\n* `residential` –– The address is residential or a PO Box.\n* `commercial` –– The address is commercial.\n* `\'\'` –– Not enough information provided to be determined.\n',
      }),
    record_type: z
      .enum(['street', 'highrise', 'firm', 'po_box', 'rural_route', 'general_delivery', ''])
      .meta({
        description:
          'A description of the type of address. Populated if a DPV match is made (`deliverability_analysis[dpv_confirmation]`\nis `Y`, `S`, or `D`). For more detailed information about each record type, see\n[US Verification Details](#tag/US-Verification-Types).\n',
      }),
    default_building_address: z
      .boolean()
      .meta({
        description:
          'Designates whether or not the address is the default address for a building containing multiple delivery points.\n',
      }),
    county: CountySchema,
    county_fips: CountyFipsSchema,
    carrier_route: z
      .string()
      .meta({
        description: 'A 4-character code assigned to a mail delivery route within a ZIP code.\n',
      }),
    carrier_route_type: z
      .enum(['city_delivery', 'rural_route', 'highway_contract', 'po_box', 'general_delivery'])
      .meta({
        description:
          'The type of `components[carrier_route]`. For more detailed information about\neach carrier route type, see [US Verification Details](#tag/US-Verification-Types).\n',
      }),
    po_box_only_flag: z
      .enum(['Y', 'N', ''])
      .meta({
        description:
          'Indicates the mailing facility for an address only supports PO Box deliveries and other forms of mail delivery are not available.\n',
      }),
    latitude: z
      .float32()
      .nullable()
      .meta({
        description:
          'A positive or negative decimal indicating the geographic latitude of the address, specifying the north-to-south position of a location. This should be used with `longitude` to pinpoint locations on a map. Will not be returned for undeliverable addresses or military addresses (state is `AA`, `AE`, or `AP`).\n',
      })
      .exactOptional(),
    longitude: z
      .float32()
      .nullable()
      .meta({
        description:
          'A positive or negative decimal indicating the geographic longitude of the address, specifying the north-to-south position of a location. This should be used with `latitude` to pinpoint locations on a map. Will not be returned for undeliverable addresses or military addresses (state is `AA`, `AE`, or `AP`).\n',
      })
      .exactOptional(),
  })
  .meta({ description: 'A nested object containing a breakdown of each component of an address.' })

export type UsComponents = z.infer<typeof UsComponentsSchema>

export const DpvFootnoteSchema = z
  .enum(['AA', 'A1', 'BB', 'CC', 'N1', 'F1', 'G1', 'U1', 'M1', 'M3', 'P1', 'P3', 'R1', 'R7', 'RR'])
  .meta({ examples: ['AA'] })

export type DpvFootnote = z.infer<typeof DpvFootnoteSchema>

export const DeliverabilityAnalysisSchema = z
  .object({
    dpv_confirmation: z
      .enum(['Y', 'S', 'D', 'N', ''])
      .meta({
        description:
          "Result of Delivery Point Validation (DPV), which determines whether or not the address is deliverable by the USPS. Possible values are:\n* `Y` –– The address is deliverable by the USPS.\n* `S` –– The address is deliverable by removing the provided secondary unit designator. This information may be incorrect or unnecessary.\n* `D` –– The address is deliverable to the building's default address but is missing a secondary unit designator and/or number.\n  There is a chance the mail will not reach the intended recipient.\n* `N` –– The address is not deliverable according to the USPS, but parts of the address are valid (such as the street and ZIP code).\n* `''` –– This address is not deliverable. No matching street could be found within the city or ZIP code.\n",
        examples: ['Y'],
      }),
    dpv_cmra: z
      .enum(['Y', 'N', ''])
      .meta({
        description:
          'Indicates whether or not the address is <a href="https://en.wikipedia.org/wiki/Commercial_mail_receiving_agency" target="_blank">CMRA-authorized</a>. Possible values are:\n* `Y` –– Address is CMRA-authorized.\n* `N` –– Address is not CMRA-authorized.\n* `\'\'` –– A DPV match is not made (`deliverability_analysis[dpv_confirmation]` is `N` or an empty string).\n',
        examples: ['N'],
      }),
    dpv_vacant: z
      .enum(['Y', 'N', ''])
      .meta({
        description:
          "Indicates that an address was once deliverable, but has become vacant and is no longer receiving deliveries. Possible values are:\n* `Y` –– Address is vacant.\n* `N` –– Address is not vacant.\n* `''` –– A DPV match is not made (`deliverability_analysis[dpv_confirmation]` is `N` or an empty string).\n",
        examples: ['N'],
      }),
    dpv_active: z
      .enum(['Y', 'N', ''])
      .meta({
        description:
          "Corresponds to the USPS field `dpv_no_stat`. Indicates that an address has been vacated in the recent past, and is no longer receiving deliveries. If it's been unoccupied for 90+ days, or temporarily vacant, this will be flagged. Possible values are:\n* `Y` –– Address is active.\n* `N` –– Address is not active.\n* `''` –– A DPV match is not made (`deliverability_analysis[dpv_confirmation]` is `N` or an empty string).\n",
        examples: ['Y'],
      }),
    dpv_inactive_reason: z
      .enum(['01', '02', '03', '04', '05', '06', ''])
      .meta({
        description:
          "Indicates the reason why an address is vacant or no longer receiving deliveries. Possible values are:\n* `01` –– Address does not receive mail from the USPS directly, but is serviced by a drop address.\n* `02` –– Address not yet deliverable.\n* `03` –– A DPV match is not made (`deliverability_analysis[dpv_confirmation]` is `N` or an empty string).\n* `04` –– Address is a College, Military Zone, or other type.\n* `05` –– Address no longer receives deliveries.\n* `06` –– Address is missing required secondary information.\n* `''` –– A DPV match is not made or the address is active.\n",
        examples: ['06'],
      }),
    dpv_throwback: z
      .enum(['Y', 'N', ''])
      .meta({
        description:
          "Indicates a street address for which mail is delivered to a PO Box. Possible values are:\n* `Y` –– Address is a PO Box throwback delivery point.\n* `N` –– Address is not a PO Box throwback delivery point.\n* `''` –– A DPV match is not made (`deliverability_analysis[dpv_confirmation]` is `N` or an empty string).\n",
        examples: ['N'],
      }),
    dpv_non_delivery_day_flag: z
      .enum(['Y', 'N', ''])
      .meta({
        description:
          "Indicates whether deliveries are not performed on one or more days of the week at an address. Possible values are:\n* `Y` –– Mail delivery does not occur on some days of the week.\n* `N` –– Mail delivery occurs every day of the week.\n* `''` –– A DPV match is not made (`deliverability_analysis[dpv_confirmation]` is `N` or an empty string).\n",
        examples: ['N'],
      }),
    dpv_non_delivery_day_values: z
      .string()
      .meta({
        description:
          "Indicates days of the week (starting on Sunday) deliveries are not performed at an address. For example:\n* `YNNNNNN` –– Mail delivery does not occur on Sunday's.\n* `NYNNNYN` –– Mail delivery does not occur on Monday's or Friday's.\n* `''` –– A DPV match is not made (`deliverability_analysis[dpv_confirmation]` is `N` or an empty string) or address receives mail every day of the week (`deliverability_analysis[dpv_non_delivery_day_flag]` is `N` or an empty string).\n",
        examples: ['YNNNNNN'],
      }),
    dpv_no_secure_location: z
      .enum(['Y', 'N', ''])
      .meta({
        description:
          "Indicates packages to this address will not be left due to security concerns. Possible values are:\n* `Y` –– Address does not have a secure mailbox.\n* `N` –– Address has a secure mailbox.\n* `''` –– A DPV match is not made (`deliverability_analysis[dpv_confirmation]` is `N` or an empty string).\n",
        examples: ['N'],
      }),
    dpv_door_not_accessible: z
      .enum(['Y', 'N', ''])
      .meta({
        description:
          "Indicates the door of the address is not accessible for mail delivery. Possible values are:\n* `Y` –– Door is not accessible.\n* `N` –– Door is accessible.\n* `''` –– A DPV match is not made (`deliverability_analysis[dpv_confirmation]` is `N` or an empty string).\n",
        examples: ['N'],
      }),
    dpv_footnotes: z
      .array(DpvFootnoteSchema)
      .meta({
        description:
          'An array of 2-character strings that gives more insight into how `deliverability_analysis[dpv_confirmation]` was determined. Will always include at least 1 string, and can include up to 3. For details, see [US Verification Details](#tag/US-Verification-Types).\n',
        examples: [['AA', 'BB']],
      }),
    ews_match: z
      .boolean()
      .meta({
        description:
          'Indicates whether or not an address has been flagged in the <a href="https://docs.informatica.com/data-engineering/data-engineering-quality/10-4-0/address-validator-port-reference/postal-carrier-certification-data-ports/early-warning-system-return-code.html" target="_blank">Early Warning System</a>, meaning the address is under development and not yet ready to receive mail. However, it should become available in a few months.\n',
        examples: [false],
      }),
    lacs_indicator: z
      .enum(['Y', 'N', ''])
      .meta({
        description:
          'Indicates whether this address has been converted by\n<a href="https://postalpro.usps.com/address-quality/lacslink" target="_blank">LACS<sup>Link</sup></a>.\nLACS<sup>Link</sup> corrects outdated addresses into their modern counterparts.\nPossible values are:\n* `Y` –– New address produced with a matching record in LACS<sup>Link</sup>.\n* `N` –– New address could not be produced with a matching record in LACS<sup>Link</sup>.\n* `\'\'` –– A DPV match is not made (`deliverability_analysis[dpv_confirmation]` is `N` or an empty string).\n',
        examples: [''],
      }),
    lacs_return_code: z
      .string()
      .meta({
        description:
          "A code indicating how `deliverability_analysis[lacs_indicator]` was determined.\nPossible values are:\n* `A` — A new address was produced because a match was found in LACS<sup>Link</sup>.\n* `92` — A LACS<sup>Link</sup> record was matched after dropping secondary information.\n* `14` — A match was found in LACS<sup>Link</sup>, but could not be converted to a deliverable address.\n* `00` — A match was not found in LACS<sup>Link</sup>, and no new address was produced.\n* `''` — LACS<sup>Link</sup> was not attempted.\n",
        examples: [''],
      }),
    suite_return_code: z
      .enum(['A', '00', ''])
      .meta({
        description:
          'A return code that indicates whether the address was matched and corrected by\n<a href="https://postalpro.usps.com/address-quality-solutions/suitelink" target="_blank">Suite<sup>Link</sup></a>.\nSuite<sup>Link</sup> attempts to provide secondary information to business addresses.\nPossible values are:\n* `A` –– A Suite<sup>Link</sup> match was found and secondary information was added.\n* `00` –– A Suite<sup>Link</sup> match could not be found and no secondary information was added.\n* `\'\'` –– Suite<sup>Link</sup> lookup was not attempted.\n',
        examples: [''],
      }),
  })
  .meta({
    description: 'A nested object containing a breakdown of the deliverability of an address.',
  })

export type DeliverabilityAnalysis = z.infer<typeof DeliverabilityAnalysisSchema>

export const LobConfidenceScoreSchema = z
  .object({
    score: z
      .float32()
      .min(0)
      .max(100)
      .nullable()
      .default(null)
      .meta({
        description:
          'A numerical score between 0 and 100 that represents the percentage of mailpieces Lob has sent to this addresses that have been delivered successfully over the past 2 years. Will be `null` if no tracking data exists for this address.\n',
      }),
    level: z
      .enum(['high', 'medium', 'low', ''])
      .meta({
        description:
          'Indicates the likelihood that the address is a valid, mail-receiving address. Possible values are:\n  - `high` — Over 70% of mailpieces Lob has sent to this address were delivered successfully and recent mailings were also successful.\n  - `medium` — Between 40% and 70% of mailpieces Lob has sent to this address were delivered successfully.\n  - `low` — Less than 40% of mailpieces Lob has sent to this address were delivered successfully and recent mailings weren\'t successful.\n  - `""` — No tracking data exists for this address or lob deliverability was unable to find a corresponding level of mail success.\n',
      }),
  })
  .meta({
    description:
      'Lob Confidence Score is a nested object that provides a numerical value between 0-100 of the likelihood that an address is deliverable based on Lob’s mail delivery data to over half of US households.',
  })

export type LobConfidenceScore = z.infer<typeof LobConfidenceScoreSchema>

export const UsVerificationSchema = z.object({
  id: UsVerIdSchema.exactOptional(),
  recipient: RecipientSchema.exactOptional(),
  primary_line: PrimaryLineUsSchema.exactOptional(),
  secondary_line: SecondaryLineSchema.exactOptional(),
  urbanization: UrbanizationSchema.exactOptional(),
  last_line: z
    .string()
    .meta({
      description:
        'Combination of the following applicable `components`:\n* City (`city`)\n* State (`state`)\n* ZIP code (`zip_code`)\n* ZIP+4 (`zip_code_plus_4`)\n',
    })
    .exactOptional(),
  deliverability: z
    .enum([
      'deliverable',
      'deliverable_unnecessary_unit',
      'deliverable_incorrect_unit',
      'deliverable_missing_unit',
      'undeliverable',
    ])
    .meta({
      description:
        "Summarizes the deliverability of the `us_verification` object.\nFor full details, see the `deliverability_analysis` field. Possible values are:\n* `deliverable` – The address is deliverable by the USPS.\n* `deliverable_unnecessary_unit` – The address is deliverable, but the secondary unit information is unnecessary.\n* `deliverable_incorrect_unit` – The address is deliverable to the building's default address but the secondary unit provided may not exist. There is a chance the mail will not reach the intended recipient.\n* `deliverable_missing_unit` – The address is deliverable to the building's default address but is missing secondary unit information. There is a chance the mail will not reach the intended recipient.\n* `undeliverable` – The address is not deliverable according to the USPS.\n",
    })
    .exactOptional(),
  valid_address: z
    .union([z.literal(true), z.literal(false)])
    .meta({
      description:
        'This field indicates whether an address was found in a more comprehensive address dataset that includes sources from the USPS, open source mapping data, and our proprietary mail delivery data.\nThis field can be interpreted as a representation of whether an address is a real location or not. Additionally a valid address may contradict the deliverability field since an address can be a real valid location but the USPS may not deliver to that address.\n',
    })
    .exactOptional(),
  components: UsComponentsSchema.exactOptional(),
  deliverability_analysis: DeliverabilityAnalysisSchema.exactOptional(),
  lob_confidence_score: LobConfidenceScoreSchema.exactOptional(),
  object: z
    .literal('us_verification')
    .default('us_verification')
    .meta({ description: 'Value is resource type.' })
    .exactOptional(),
})

export type UsVerification = z.infer<typeof UsVerificationSchema>

export const UsVerificationsSchema = z.object({
  addresses: z.array(z.xor([UsVerificationSchema, ErrorSchema])),
  errors: z
    .boolean()
    .meta({
      description: 'Indicates whether any errors occurred during the verification process.',
    }),
})

export type UsVerifications = z.infer<typeof UsVerificationsSchema>

export const PrimaryLineSchema = z
  .string()
  .max(200)
  .meta({ description: 'The primary delivery line (usually the street address) of the address.\n' })

export type PrimaryLine = z.infer<typeof PrimaryLineSchema>

export const IntlVerificationBaseSchema = z.object({
  recipient: RecipientSchema.exactOptional(),
  primary_line: PrimaryLineSchema.exactOptional(),
  secondary_line: SecondaryLineSchema.exactOptional(),
})

export type IntlVerificationBase = z.infer<typeof IntlVerificationBaseSchema>

export const PostalCodeSchema = z.string().max(12).meta({ description: 'The postal code.' })

export type PostalCode = z.infer<typeof PostalCodeSchema>

export const MultipleComponentsIntlSchema = z.intersection(
  IntlVerificationBaseSchema,
  z
    .looseObject({
      city: CitySchema.exactOptional(),
      state: z.string().meta({ description: 'The name of the state.' }).exactOptional(),
      postal_code: PostalCodeSchema.exactOptional(),
      country: CountryExtendedSchema,
    })
    .refine((val) => ['primary_line'].every((key) => key in val)),
)

export type MultipleComponentsIntl = z.infer<typeof MultipleComponentsIntlSchema>

export const IntlVerificationsPayloadSchema = z.object({
  addresses: z.array(MultipleComponentsIntlSchema).min(1).max(20),
})

export type IntlVerificationsPayload = z.infer<typeof IntlVerificationsPayloadSchema>

export const IntlVerIdSchema = z
  .string()
  .regex(/^intl_ver_[a-zA-Z0-9]+$/)
  .meta({ description: 'Unique identifier prefixed with `intl_ver_`.' })

export type IntlVerId = z.infer<typeof IntlVerIdSchema>

export const CountryShortSchema = z
  .string()
  .meta({
    description:
      'The country of the address. Will be returned as a 2 letter country short-name code (ISO 3166).',
    examples: ['CA'],
  })

export type CountryShort = z.infer<typeof CountryShortSchema>

export const IntlComponentsSchema = z
  .object({
    primary_number: PrimaryNumberSchema.exactOptional(),
    street_name: StreetNameSchema.exactOptional(),
    city: CitySchema.exactOptional(),
    state: StateSchema.exactOptional(),
    postal_code: PostalCodeSchema.exactOptional(),
  })
  .meta({ description: 'A nested object containing a breakdown of each component of an address.' })

export type IntlComponents = z.infer<typeof IntlComponentsSchema>

export const IntlVerificationSchema = z.intersection(
  IntlVerificationBaseSchema,
  z.object({
    id: IntlVerIdSchema.exactOptional(),
    last_line: z
      .string()
      .meta({
        description:
          'Combination of the following applicable `components`:\n* `city`\n* `state`\n* `zip_code`\n* `zip_code_plus_4`\n',
      })
      .exactOptional(),
    country: CountryShortSchema.exactOptional(),
    coverage: z
      .enum(['SUBBUILDING', 'HOUSENUMBER/BUILDING', 'STREET', 'LOCALITY', 'SPARSE'])
      .meta({
        description:
          'The coverage level for the country. This represents the maximum level of\naccuracy an input address can be verified to.\n\n* `SUBBUILDING` - Coverage down to unit numbers. For example, in an apartment or a large building\n* `HOUSENUMBER/BUILDING` - Coverage down to house number. For example, the address where a house or building may be located\n* `STREET` - Coverage down to street. This means that we can verify that an street exists in a city, state, country\n* `LOCALITY` - Coverage down to city, state, or village or province. This means that we can verify that a city, village, province, or state exists in a country. Countries differ in how they define what is a province, state, city, village, etc. This attempts to group eveyrthing together.\n* `SPARSE` - Some addresses for this country exist in our databases\n',
      })
      .exactOptional(),
    deliverability: z
      .enum(['deliverable', 'deliverable_missing_info', 'undeliverable', 'no_match'])
      .meta({
        description:
          'Summarizes the deliverability of the `intl_verification` object. Possible values are:\n* `deliverable` — The address is deliverable.\n* `deliverable_missing_info` — The address is missing some information, but is most likely deliverable.\n* `undeliverable` — The address is most likely not deliverable. Some components of the address (such as city or postal code) may have been found.\n* `no_match` — This address is not deliverable. No matching street could be found within the city or postal code.\n',
      })
      .exactOptional(),
    status: z
      .enum(['LV4', 'LV3', 'LV2', 'LV1', 'LF4', 'LF3', 'LF2', 'LF1', 'LM4', 'LM3', 'LM2', 'LU1'])
      .meta({
        description:
          'The status level for the country. This represents the maximum level of\naccuracy an input address can be verified to.\n\n* `LV4` - Verified. The input data is correct. All input data was able to match in databases.\n* `LV3` - Verified. The input data is correct. All input data was able to match in databases <em>after</em> some or all elements were standarized. The input data may also be using outdated city, state, or country names.\n* `LV2` - Verified. The input data is correct although some input data is unverifiable due to incomplete data.\n* `LV1` - Verified. The input data is acceptable but in an attempt to standarize user input, errors were introduced.\n* `LF4` - Fixed. The input data is matched and fixed. (Example: Brighon, UK -> Brighton, UK)\n* `LF3` - Fixed. The input data is matched and fixed but some elements such as Subbuilding number and house number cannot be checked.\n* `LF2` - Fixed. The input data is matched but some elements such as Street cannot be checked.\n* `LF1` - Fixed. The input data is acceptable but in an attempt to standarize user input, errors were introduced.\n* `LM4` - Missing Info. The input data cannot be corrected completely.\n* `LM3` - Missing Info. The input data cannot be corrected completely and there were multiple matches found in databases.\n* `LM2` - Missing Info. The input data cannot be corrected completely and only some elements were found.\n* `LU1` - Unverified. The input data cannot be corrected or matched.\n',
      })
      .exactOptional(),
    components: IntlComponentsSchema.exactOptional(),
    object: z
      .literal('intl_verification')
      .default('intl_verification')
      .meta({ description: 'Value is resource type.' })
      .exactOptional(),
  }),
)

export type IntlVerification = z.infer<typeof IntlVerificationSchema>

export const IntlVerificationsSchema = z.object({
  addresses: z.array(z.xor([IntlVerificationSchema, ErrorSchema])),
  errors: z
    .boolean()
    .meta({
      description: 'Indicates whether any errors occurred during the verification process.',
    }),
})

export type IntlVerifications = z.infer<typeof IntlVerificationsSchema>

export const CmpScheduleTypeSchema = z
  .literal('immediate')
  .meta({
    description: 'How the campaign should be scheduled. Only value available today is `immediate`.',
  })

export type CmpScheduleType = z.infer<typeof CmpScheduleTypeSchema>

export const CmpUseTypeSchema = z
  .enum(['marketing', 'operational'])
  .nullable()
  .meta({
    description:
      'The use type for each mailpiece. Can be one of marketing, operational, or null. Null use_type is only allowed if an account default use_type is selected in Account Settings. For more information on use_type, see our  [Help Center article](https://help.lob.com/print-and-mail/building-a-mail-strategy/managing-mail-settings/declaring-mail-use-type).',
  })

export type CmpUseType = z.infer<typeof CmpUseTypeSchema>

export const CampaignWritableSchema = z.object({
  billing_group_id: z
    .string()
    .regex(/^bg_[a-zA-Z0-9]+$/)
    .nullable()
    .meta({ description: 'Unique identifier prefixed with `bg_`.' })
    .exactOptional(),
  name: z.string().meta({ description: 'Name of the campaign.' }),
  description: ResourceDescriptionSchema.exactOptional(),
  schedule_type: CmpScheduleTypeSchema,
  target_delivery_date: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description:
        'If `schedule_type` is `target_delivery_date`, provide a targeted delivery date for mail pieces in this campaign.',
    })
    .exactOptional(),
  send_date: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description:
        'If `schedule_type` is `scheduled_send_date`, provide a date to send this campaign.',
    })
    .exactOptional(),
  cancel_window_campaign_minutes: z
    .int()
    .nullable()
    .meta({ description: 'A window, in minutes, within which the campaign can be canceled.' })
    .exactOptional(),
  metadata: MetadataSchema.exactOptional(),
  use_type: CmpUseTypeSchema,
  auto_cancel_if_ncoa: z
    .boolean()
    .meta({
      description:
        'Whether or not a mail piece should be automatically canceled and not sent if the address is updated via NCOA.',
    })
    .exactOptional(),
  print_speed: PrintSpeedSchema.exactOptional(),
})

export type CampaignWritable = z.infer<typeof CampaignWritableSchema>

export const CmpIdSchema = z
  .string()
  .regex(/^cmp_[a-zA-Z0-9]+$/)
  .meta({ description: 'Unique identifier prefixed with `cmp_`.' })

export type CmpId = z.infer<typeof CmpIdSchema>

export const ReturnedSchema = z
  .object({
    mail_type: MailTypeSchema.exactOptional(),
    size: PostcardSizeSchema.exactOptional(),
    front_original_url: z
      .url()
      .min(1)
      .max(2083)
      .meta({ description: 'The original URL of the `front` template.' })
      .exactOptional(),
    back_original_url: z
      .url()
      .min(1)
      .max(2083)
      .meta({ description: 'The original URL of the `back` template.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Properties that the postcards in your Creative should have. See the `qr_code` attribute below to add a QR code to your creative.',
  })

export type Returned = z.infer<typeof ReturnedSchema>

export const FromAttributeSchema = z
  .xor([AdrIdSchema, InlineAddressUsSchema])
  .meta({
    description:
      'Must either be an address ID or an inline object with correct address parameters. All addresses will be standardized into uppercase without being modified by verification.',
  })

export type FromAttribute = z.infer<typeof FromAttributeSchema>

export const CreativeBaseSchema = z.object({
  from: FromAttributeSchema.exactOptional(),
  description: ResourceDescriptionSchema.exactOptional(),
  metadata: MetadataSchema.exactOptional(),
})

export type CreativeBase = z.infer<typeof CreativeBaseSchema>

export const CardIdSchema = z
  .string()
  .regex(/^card_[a-zA-Z0-9]+$/)
  .meta({ description: 'Unique identifier prefixed with `card_`.' })

export type CardId = z.infer<typeof CardIdSchema>

export const Returned2Schema = z
  .object({
    id: z
      .string()
      .max(40)
      .meta({ description: 'The unique identifier of the custom envelope used.' }),
    url: z.string().meta({ description: 'The url of the envelope asset used.' }),
    object: z.literal('envelope').default('envelope'),
  })
  .nullable()
  .meta({
    description:
      'A nested custom envelope object containing more information about the custom envelope used or `null` if a custom envelope was not used.',
  })

export type Returned2 = z.infer<typeof Returned2Schema>

export const ExtraServiceSchema = z
  .enum(['certified', 'certified_return_receipt', 'registered'])
  .nullable()
  .meta({
    description:
      'Add an extra service to your letter. Can only be non-`null` if `mail_type` isn\'t `usps_standard`. See <a href="https://www.lob.com/pricing/print-mail#compare" target="_blank">pricing</a> for extra costs incurred.\n  * `certified` - track and confirm delivery for domestic destinations. An extra sheet (1 PDF page single-sided or 2 PDF pages double-sided) is added to the beginning of your letter for address and barcode information. See here for templates: <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/letter_certified_template.pdf" target="_blank">#10 envelope</a> and <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/letter_certified_flat_template.pdf" target="_blank">flat envelope</a> (used for letters over 6 pages single-sided or 12 pages double-sided). You will not be charged for this extra sheet.\n  * `certified_return_receipt` - request an electronic copy of the recipient\'s signature to prove delivery of your certified letter\n  * `registered` - provides tracking and confirmation for international addresses\n  \nNot available for `us_legal` letter size.\n',
  })

export type ExtraService = z.infer<typeof ExtraServiceSchema>

export const Returned3Schema = z
  .object({
    address_placement: AddressPlacementSchema.exactOptional(),
    buckslips: z
      .array(BuckslipIdSchema)
      .min(0)
      .max(1)
      .nullable()
      .meta({
        description:
          'A single-element array containing an existing buckslip id in a string format. See [buckslips](#tag/Buckslips) for more information.',
      })
      .exactOptional(),
    cards: z
      .array(CardIdSchema)
      .min(0)
      .max(1)
      .nullable()
      .meta({
        description:
          'A single-element array containing an existing card id in a string format. See [cards](#tag/Cards) for more information.',
      })
      .exactOptional(),
    custom_envelope: Returned2Schema.exactOptional(),
    color: ColorSchema.exactOptional(),
    double_sided: DoubleSidedSchema.exactOptional(),
    extra_service: ExtraServiceSchema.exactOptional(),
    file_original_url: z
      .string()
      .meta({ description: 'The original URL of the `file` template.' })
      .exactOptional(),
    mail_type: MailTypeSchema.exactOptional(),
  })
  .meta({
    description:
      'Properties that the letters in your Creative should have. See the `qr_code` attribute below to add a QR code to your creative.',
  })

export type Returned3 = z.infer<typeof Returned3Schema>

export const Returned4Schema = z
  .object({
    mail_type: MailTypeSchema.exactOptional(),
    size: SelfMailerSizeSchema.exactOptional(),
    inside_original_url: z
      .url()
      .min(1)
      .max(2083)
      .meta({ description: 'The original URL of the `inside` template.' })
      .exactOptional(),
    outside_original_url: z
      .url()
      .min(1)
      .max(2083)
      .meta({ description: 'The original URL of the `outside` template.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Properties that the self mailers in your Creative should have. See the `qr_code` attribute below to add a QR code to your creative.',
  })

export type Returned4 = z.infer<typeof Returned4Schema>

export const ReturnedResourceSchema = z.xor([
  z.intersection(
    z.object({
      resource_type: z.literal('postcard').meta({ description: 'Mailpiece type for the creative' }),
      details: ReturnedSchema,
    }),
    CreativeBaseSchema,
  ),
  z.intersection(
    z
      .looseObject({
        resource_type: z.literal('letter').meta({ description: 'Mailpiece type for the creative' }),
        details: Returned3Schema,
      })
      .refine((val) => ['from'].every((key) => key in val)),
    CreativeBaseSchema,
  ),
  z.intersection(
    z.object({
      resource_type: z
        .literal('self_mailer')
        .meta({ description: 'Mailpiece type for the creative' }),
      details: Returned4Schema,
    }),
    CreativeBaseSchema,
  ),
])

export type ReturnedResource = z.infer<typeof ReturnedResourceSchema>

export const CrvIdSchema = z
  .string()
  .regex(/^crv_[a-zA-Z0-9]+$/)
  .meta({
    description: 'Unique identifier prefixed with `crv_`.',
    examples: ['crv_2a3b096c409b32c'],
  })

export type CrvId = z.infer<typeof CrvIdSchema>

export const CampaignItemSchema = z.intersection(
  CampaignWritableSchema,
  z
    .looseObject({
      id: CmpIdSchema,
      is_draft: z
        .boolean()
        .default(true)
        .meta({ description: 'Whether or not the campaign is still a draft.' }),
      creatives: z
        .array(z.any())
        .meta({
          description: 'An array of creatives that have been associated with this campaign.',
        }),
      uploads: z
        .array(z.any())
        .min(0)
        .max(1)
        .meta({
          description:
            'A single-element array containing the upload object that is assocated with this campaign.',
        }),
      object: z
        .literal('campaign')
        .default('campaign')
        .meta({ description: 'Value is resource type.' }),
      date_created: DateCreatedSchema,
      date_modified: DateModifiedSchema,
      deleted: DeletedSchema.exactOptional(),
    })
    .refine((val) =>
      ['name', 'description', 'schedule_type', 'use_type', 'auto_cancel_if_ncoa'].every(
        (key) => key in val,
      ),
    ),
)

export type CampaignItem = z.infer<typeof CampaignItemSchema>

export const CampaignListSchema = z
  .array(CampaignItemSchema)
  .meta({
    description: 'Array of campaigns associated with the creative ID',
    examples: [
      [
        {
          id: 'cmp_ed76e33e7ac4d0bd',
          name: 'My postman Campaign 2',
          description: 'Created via postman again',
          schedule_type: 'immediate',
          send_date: null,
          target_delivery_date: null,
          cancel_window_campaign_minutes: null,
          metadata: {},
          use_type: null,
          is_draft: true,
          deleted: false,
          creatives: [],
          uploads: [],
          auto_cancel_if_ncoa: false,
          date_created: '2022-07-26T20:20:25.016Z',
          date_modified: '2022-07-26T20:20:25.016Z',
          object: 'campaign',
        },
      ],
    ],
  })

export type CampaignList = z.infer<typeof CampaignListSchema>

export const CreativeSchema = z.intersection(
  z.intersection(LobBaseSchema, ReturnedResourceSchema),
  z
    .looseObject({
      deleted: z.boolean().meta({ description: 'Whether the resource has been deleted.' }),
      id: CrvIdSchema,
      template_preview_urls: z
        .object({})
        .meta({
          description:
            "Preview URLs associated with a creative's artwork asset(s) if the creative uses HTML templates as assets. An empty object will be returned if no `template_preview`s have been generated.",
        }),
      template_previews: z
        .array(z.object({}))
        .meta({
          description:
            'A list of template preview objects if the creative uses HTML template(s) as artwork asset(s). An empty array will be returned if no `template_preview`s have been generated for the creative.',
        }),
      campaigns: CampaignListSchema,
      object: z
        .literal('creative')
        .default('creative')
        .meta({ description: 'Value is resource type.' }),
    })
    .refine((val) =>
      [
        'description',
        'from',
        'resource_type',
        'details',
        'metadata',
        'date_created',
        'date_modified',
      ].every((key) => key in val),
    ),
)

export type Creative = z.infer<typeof CreativeSchema>

export const RequiredAddressColumnMappingSchema = z
  .object({
    name: z
      .string()
      .nullable()
      .default(null)
      .meta({
        description:
          'The column header from the csv file that should be mapped to the required field `name`',
      }),
    address_line1: z
      .string()
      .nullable()
      .default(null)
      .meta({
        description:
          'The column header from the csv file that should be mapped to the required field `address_line1`',
      }),
    address_city: z
      .string()
      .nullable()
      .default(null)
      .meta({
        description:
          'The column header from the csv file that should be mapped to the required field `address_city`',
      }),
    address_state: z
      .string()
      .nullable()
      .default(null)
      .meta({
        description:
          'The column header from the csv file that should be mapped to the required field `address_state`',
      }),
    address_zip: z
      .string()
      .nullable()
      .default(null)
      .meta({
        description:
          'The column header from the csv file that should be mapped to the required field `address_zip`',
      }),
  })
  .meta({
    description:
      'The mapping of column headers in your file to Lob-required fields for the resource created. See our <a href="https://help.lob.com/print-and-mail/building-a-mail-strategy/campaign-or-triggered-sends/campaign-audience-guide#required-columns-2" target="_blank">Campaign Audience Guide</a> for additional details.',
    examples: [
      {
        name: 'recipient_name',
        address_line1: 'primary_line',
        address_city: 'city',
        address_state: 'state',
        address_zip: 'zip_code',
      },
    ],
  })

export type RequiredAddressColumnMapping = z.infer<typeof RequiredAddressColumnMappingSchema>

export const OptionalAddressColumnMappingSchema = z
  .object({
    address_line2: z
      .string()
      .nullable()
      .default(null)
      .meta({
        description:
          'The column header from the csv file that should be mapped to the optional field "address_line2"',
      }),
    company: z
      .string()
      .nullable()
      .default(null)
      .meta({
        description:
          'The column header from the csv file that should be mapped to the optional field "company"',
      }),
    address_country: z
      .string()
      .nullable()
      .default(null)
      .meta({
        description:
          'The column header from the csv file that should be mapped to the optional field "address_country"',
      }),
  })
  .meta({
    description:
      'The mapping of column headers in your file to Lob-optional fields for the resource created. See our <a href="https://help.lob.com/print-and-mail/building-a-mail-strategy/campaign-or-triggered-sends/campaign-audience-guide#optional-columns-3" target="_blank">Campaign Audience Guide</a> for additional details.',
    examples: [
      { address_line2: 'secondary_line', company: 'company', address_country: 'country,' },
    ],
  })

export type OptionalAddressColumnMapping = z.infer<typeof OptionalAddressColumnMappingSchema>

export const UploadsMetadataSchema = z
  .object({
    columns: z
      .array(z.string())
      .default([])
      .meta({
        description:
          'The list of column names from the csv file which you want associated with each of your mailpieces',
      }),
  })
  .default({ columns: [] })
  .meta({
    description:
      'The list of column headers in your file as an array that you want as metadata associated with each mailpiece. See our <a href="https://help.lob.com/print-and-mail/building-a-mail-strategy/campaign-or-triggered-sends/campaign-audience-guide#required-columns-2" target="_blank">Campaign Audience Guide</a> for additional details.',
    examples: [{ columns: ['recipient_name'] }],
  })

export type UploadsMetadata = z.infer<typeof UploadsMetadataSchema>

export const MergeVariableColumnMappingSchema = z
  .object({})
  .nullable()
  .default(null)
  .meta({
    description:
      'The mapping of column headers in your file to the merge variables present in your creative. See our <a href="https://help.lob.com/print-and-mail/building-a-mail-strategy/campaign-or-triggered-sends/campaign-audience-guide#step-3-map-merge-variable-data-if-applicable-7" target="_blank">Campaign Audience Guide</a> for additional details. <br />If a merge variable has the same "name" as a "key" in the `requiredAddressColumnMapping` or `optionalAddressColumnMapping` objects, then they **CANNOT** have a different value in this object. If a different value is provided, then when the campaign is processing it will get overwritten with the mapped value present in the `requiredAddressColumnMapping` or `optionalAddressColumnMapping` objects. The redirect URLs for QR codes can also be customized using this mapping. If the URL has a variable and the variable mapping existsing here, then data from the respective column in the audience file will be merged into the URL template.',
    examples: [{ name: 'recipient_name', gift_code: 'code', qr_code_redirect_url: 'redirect_url' }],
  })

export type MergeVariableColumnMapping = z.infer<typeof MergeVariableColumnMappingSchema>

export const UploadWritableSchema = z.object({
  campaignId: z.intersection(
    CmpIdSchema,
    z.string().meta({ description: 'Associated Campaign ID', examples: ['cmp_1933ad629bae1408'] }),
  ),
  requiredAddressColumnMapping: RequiredAddressColumnMappingSchema.exactOptional(),
  optionalAddressColumnMapping: OptionalAddressColumnMappingSchema.exactOptional(),
  metadata: UploadsMetadataSchema.exactOptional(),
  mergeVariableColumnMapping: MergeVariableColumnMappingSchema.meta({
    description: 'test',
  }).exactOptional(),
})

export type UploadWritable = z.infer<typeof UploadWritableSchema>

export const UplIdSchema = z
  .string()
  .regex(/^upl_[a-zA-Z0-9]+$/)
  .meta({ description: 'Unique identifier prefixed with `upl_`.' })

export type UplId = z.infer<typeof UplIdSchema>

export const UploadStateSchema = z
  .enum([
    'Preprocessing',
    'Draft',
    'Ready for Validation',
    'Validating',
    'Scheduled',
    'Cancelled',
    'Errored',
  ])
  .default('Draft')
  .meta({
    description:
      'The `state` property on the `upload` object. As the file is processed, the `state` will change from `Ready for Validation` to `Validating` and then will be either `Scheduled` (successfully processed) or `Errored` (Unsuccessfully processed).',
  })

export type UploadState = z.infer<typeof UploadStateSchema>

export const UploadSchema = z.intersection(
  UploadWritableSchema,
  z
    .looseObject({
      id: UplIdSchema,
      accountId: z
        .string()
        .meta({
          description: 'Account ID that made the request',
          examples: ['fa9ea650fc7b31a89f92'],
        }),
      mode: z
        .enum(['test', 'live'])
        .meta({
          description:
            'The environment in which the mailpieces were created. Today, will only be `live`.',
        }),
      failuresUrl: z
        .string()
        .meta({
          description: 'Url where your campaign mailpiece failures can be retrieved',
          examples: ['https://www.example.com'],
        })
        .exactOptional(),
      originalFilename: z
        .string()
        .meta({ description: 'Filename of the upload', examples: ['my_audience.csv'] })
        .exactOptional(),
      state: UploadStateSchema,
      totalMailpieces: z
        .int()
        .meta({ description: 'Total number of recipients for the campaign', examples: [100] }),
      failedMailpieces: z
        .int()
        .meta({ description: 'Number of mailpieces that failed to create', examples: [5] }),
      validatedMailpieces: z
        .int()
        .meta({
          description: 'Number of mailpieces that were successfully created',
          examples: [95],
        }),
      bytesProcessed: z
        .int()
        .meta({ description: 'Number of bytes processed in your CSV', examples: [17268] }),
      dateCreated: z.iso
        .datetime({ offset: true })
        .meta({ description: 'A timestamp in ISO 8601 format of the date the upload was created' }),
      dateModified: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'A timestamp in ISO 8601 format of the date the upload was last modified',
        }),
    })
    .refine((val) =>
      [
        'campaignId',
        'requiredAddressColumnMapping',
        'optionalAddressColumnMapping',
        'metadata',
        'mergeVariableColumnMapping',
      ].every((key) => key in val),
    ),
)

export type Upload = z.infer<typeof UploadSchema>

export const CampaignSchema = z.intersection(
  z.intersection(LobBaseSchema, CampaignWritableSchema),
  z
    .looseObject({
      id: CmpIdSchema,
      is_draft: z
        .boolean()
        .default(true)
        .meta({ description: 'Whether or not the campaign is still a draft.' }),
      creatives: z
        .array(CreativeSchema)
        .min(0)
        .meta({
          description: 'An array of creatives that have been associated with this campaign.',
        }),
      uploads: z
        .array(UploadSchema)
        .min(0)
        .max(1)
        .meta({
          description:
            'A single-element array containing the upload object that is assocated with this campaign.',
        }),
      object: z
        .literal('campaign')
        .default('campaign')
        .meta({ description: 'Value is resource type.' }),
      use_type: CmpUseTypeSchema,
    })
    .refine((val) =>
      [
        'name',
        'description',
        'schedule_type',
        'auto_cancel_if_ncoa',
        'date_created',
        'date_modified',
      ].every((key) => key in val),
    ),
)

export type Campaign = z.infer<typeof CampaignSchema>

export const CampaignUpdatableSchema = z.object({
  name: z.string().exactOptional(),
  description: ResourceDescriptionSchema.exactOptional(),
  schedule_type: CmpScheduleTypeSchema.exactOptional(),
  target_delivery_date: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'If `schedule_type` is `target_delivery_date`, provide a targeted delivery date for mail pieces in this campaign.',
    })
    .exactOptional(),
  send_date: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'If `schedule_type` is `scheduled_send_date`, provide a date to send this campaign.',
    })
    .exactOptional(),
  cancel_window_campaign_minutes: z
    .int()
    .meta({ description: 'A window, in minutes, within which the campaign can be canceled.' })
    .exactOptional(),
  metadata: MetadataSchema.exactOptional(),
  is_draft: z
    .boolean()
    .meta({
      description:
        'Whether or not the campaign is still a draft. Can either be excluded or `false`.',
    })
    .exactOptional(),
  use_type: CmpUseTypeSchema.exactOptional(),
  auto_cancel_if_ncoa: z
    .boolean()
    .meta({
      description:
        'Whether or not a mail piece should be automatically canceled and not sent if the address is updated via NCOA.',
    })
    .exactOptional(),
})

export type CampaignUpdatable = z.infer<typeof CampaignUpdatableSchema>

export const CardDescriptionSchema = z
  .string()
  .max(255)
  .nullable()
  .meta({ description: 'Description of the card.' })

export type CardDescription = z.infer<typeof CardDescriptionSchema>

export const CardBaseSchema = z.object({
  description: CardDescriptionSchema.exactOptional(),
  size: z
    .enum(['3.375x2.125', '2.125x3.375'])
    .default('2.125x3.375')
    .meta({ description: 'The size of the card' })
    .exactOptional(),
})

export type CardBase = z.infer<typeof CardBaseSchema>

export const CardSchema = z.intersection(
  z.intersection(z.intersection(LobBaseSchema, CardBaseSchema), z.any()),
  z.object({
    id: CardIdSchema,
    url: z.url().min(1).max(2083).meta({ description: 'The signed link for the card.' }),
    auto_reorder: z
      .boolean()
      .default(false)
      .meta({ description: 'True if the cards should be auto-reordered.' }),
    reorder_quantity: z
      .int()
      .nullable()
      .meta({ description: 'The number of cards to be reordered.' }),
    raw_url: z.url().min(1).max(2083).meta({ description: 'The raw URL of the card.' }),
    front_original_url: z
      .url()
      .min(1)
      .max(2083)
      .meta({ description: 'The original URL of the front template.' }),
    back_original_url: z
      .url()
      .min(1)
      .max(2083)
      .meta({ description: 'The original URL of the back template.' }),
    thumbnails: z.array(ThumbnailSchema),
    available_quantity: z
      .int()
      .default(0)
      .meta({ description: 'The available quantity of cards.' }),
    pending_quantity: z.int().default(0).meta({ description: 'The pending quantity of cards.' }),
    status: z.enum(['processed', 'rendered']),
    orientation: z
      .enum(['horizontal', 'vertical'])
      .default('horizontal')
      .meta({ description: 'The orientation of the card.' }),
    threshold_amount: z.int().default(0).meta({ description: 'The threshold amount of the card' }),
    object: z.literal('card').default('card').meta({ description: 'object' }),
  }),
)

export type Card = z.infer<typeof CardSchema>

export const CardEditableSchema = z.intersection(
  CardBaseSchema,
  z.object({
    front: z
      .xor([RemoteFileUrlSchema, LocalFilePathSchema])
      .meta({ description: 'A PDF template for the front of the card' }),
    back: z
      .xor([RemoteFileUrlSchema, LocalFilePathSchema])
      .default('https://s3.us-west-2.amazonaws.com/public.lob.com/assets/card_blank_horizontal.pdf')
      .meta({ description: 'A PDF template for the back of the card' })
      .exactOptional(),
  }),
)

export type CardEditable = z.infer<typeof CardEditableSchema>

export const CardUpdatableSchema = z.object({
  description: CardDescriptionSchema.exactOptional(),
  auto_reorder: z.boolean().meta({ description: 'Allows for auto reordering' }).exactOptional(),
  reorder_quantity: z
    .number()
    .min(10000)
    .max(10000000)
    .meta({
      description:
        'The quantity of items to be reordered (only required when auto_reorder is true).',
    })
    .exactOptional(),
})

export type CardUpdatable = z.infer<typeof CardUpdatableSchema>

export const CardDeletionSchema = z
  .object({ id: CardIdSchema.exactOptional(), deleted: DeletedSchema.exactOptional() })
  .meta({
    description:
      "Lob uses RESTful HTTP response codes to indicate success or failure of an API request. In general, 2xx indicates success, 4xx indicate an input error, and 5xx indicates an error on Lob's end.",
  })

export type CardDeletion = z.infer<typeof CardDeletionSchema>

export const CoIdSchema = z
  .string()
  .regex(/^co_[a-zA-Z0-9]+$/)
  .meta({ description: 'Unique identifier prefixed with `co_`.' })

export type CoId = z.infer<typeof CoIdSchema>

export const CardOrderSchema = z.intersection(
  LobBaseSchema,
  z.object({
    id: CoIdSchema.exactOptional(),
    card_id: CardIdSchema.exactOptional(),
    status: z
      .enum(['pending', 'printing', 'available', 'cancelled', 'depleted'])
      .meta({ description: 'The status of the card order.' })
      .exactOptional(),
    inventory: z
      .number()
      .default(0)
      .meta({ description: 'The inventory of the card order.' })
      .exactOptional(),
    quantity_ordered: z
      .number()
      .default(0)
      .meta({ description: 'The quantity of cards ordered' })
      .exactOptional(),
    unit_price: z
      .number()
      .default(0)
      .meta({ description: 'The unit price for the card order.' })
      .exactOptional(),
    cancelled_reason: z
      .string()
      .meta({ description: 'The reason for cancellation.' })
      .exactOptional(),
    availability_date: z.iso
      .datetime({ offset: true })
      .meta({ description: 'A timestamp in ISO 8601 format of the date the resource was created.' })
      .exactOptional(),
    expected_availability_date: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The fixed deadline for the cards to be printed.' })
      .exactOptional(),
  }),
)

export type CardOrder = z.infer<typeof CardOrderSchema>

export const CardOrderEditableSchema = z.object({
  quantity: z
    .int()
    .min(10000)
    .max(10000000)
    .meta({ description: 'The quantity of cards in the order (minimum 10,000).' }),
})

export type CardOrderEditable = z.infer<typeof CardOrderEditableSchema>

export const EditableNoMailtypeSchema = z.object({
  description: ResourceDescriptionSchema.exactOptional(),
  metadata: MetadataSchema.exactOptional(),
  merge_variables: MergeVariablesSchema.exactOptional(),
  send_date: SendDateSchema.exactOptional(),
})

export type EditableNoMailtype = z.infer<typeof EditableNoMailtypeSchema>

export const ChkUseTypeSchema = z
  .enum(['marketing', 'operational'])
  .nullable()
  .meta({
    description:
      'TThe use type for each mailpiece. Can be one of marketing, operational, or null. Null use_type is only allowed if an account default use_type is selected in Account Settings. For more information on use_type, see our  [Help Center article](https://help.lob.com/print-and-mail/building-a-mail-strategy/managing-mail-settings/declaring-mail-use-type).',
  })

export type ChkUseType = z.infer<typeof ChkUseTypeSchema>

export const CheckBaseSchema = z.intersection(
  EditableNoMailtypeSchema,
  z.object({
    mail_type: z
      .literal('usps_first_class')
      .default('usps_first_class')
      .meta({ description: 'Checks must be sent `usps_first_class`' })
      .exactOptional(),
    memo: z
      .string()
      .max(40)
      .nullable()
      .meta({ description: 'Text to include on the memo line of the check.' })
      .exactOptional(),
    check_number: z
      .int()
      .min(1)
      .max(500000000)
      .meta({
        description:
          'An integer that designates the check number.\nIf `check_number` is not provided, checks created from a new `bank_account` will start at `10000` and increment with each check created with the `bank_account`.\nA provided `check_number` overrides the defaults. Subsequent checks created with the same `bank_account` will increment from the provided check number.',
      })
      .exactOptional(),
    message: z
      .string()
      .max(400)
      .meta({
        description: 'Max of 400 characters to be included at the bottom of the check page.',
      })
      .exactOptional(),
    use_type: ChkUseTypeSchema.exactOptional(),
  }),
)

export type CheckBase = z.infer<typeof CheckBaseSchema>

export const FromUsSchema = z.object({ from: AddressUsSchema.exactOptional() })

export type FromUs = z.infer<typeof FromUsSchema>

export const ChkIdSchema = z
  .string()
  .regex(/^chk_[a-zA-Z0-9]+$/)
  .meta({ description: 'Unique identifier prefixed with `chk_`.' })

export type ChkId = z.infer<typeof ChkIdSchema>

export const ToAddressUsChkSchema = z.intersection(
  LobBaseSchema,
  z
    .union([z.any(), z.any()])
    .meta({
      examples: [
        {
          id: 'adr_e68217bd744d65c8',
          description: 'Harry - Office',
          name: 'HARRY ZHANG',
          company: 'LOB',
          phone: '5555555555',
          email: 'harry@lob.com',
          address_line1: '210 KING ST STE 6100',
          address_line2: null,
          address_city: 'SAN FRANCISCO',
          address_state: 'CA',
          address_zip: '94107-1741',
          address_country: 'UNITED STATES',
          metadata: {},
          recipient_moved: false,
          date_created: '2019-08-12T00:16:00.361Z',
          date_modified: '2019-08-12T00:16:00.361Z',
          object: 'address',
        },
      ],
    }),
)

export type ToAddressUsChk = z.infer<typeof ToAddressUsChkSchema>

export const CheckSchema = z.intersection(
  z.intersection(CheckBaseSchema, FromUsSchema),
  z.object({
    id: ChkIdSchema,
    amount: z
      .float32()
      .max(999999.99)
      .multipleOf(0.01)
      .meta({ description: 'The payment amount to be sent in US dollars.' }),
    bank_account: BankAccountSchema,
    check_bottom_template_id: z
      .intersection(
        z
          .any()
          .meta({ description: 'The unique ID of the HTML template used for the check bottom.' }),
        TmplIdSchema,
      )
      .exactOptional(),
    attachment_template_id: z
      .intersection(
        z
          .any()
          .meta({ description: 'The unique ID of the HTML template used for the attachment.' }),
        TmplIdSchema,
      )
      .exactOptional(),
    check_bottom_template_version_id: z
      .intersection(
        z
          .string()
          .meta({
            description:
              'The unique ID of the specific version of the HTML template used for the check bottom.',
          }),
        VrsnIdSchema,
      )
      .exactOptional(),
    attachment_template_version_id: z
      .intersection(
        z
          .string()
          .meta({
            description:
              'The unique ID of the specific version of the HTML template used for the attachment.',
          }),
        VrsnIdSchema,
      )
      .exactOptional(),
    url: SignedLinkSchema,
    to: ToAddressUsChkSchema,
    carrier: z.literal('USPS').default('USPS'),
    thumbnails: z.array(ThumbnailSchema).exactOptional(),
    expected_delivery_date: ExpectedDeliveryDateSchema.exactOptional(),
    tracking_events: z
      .array(TrackingEventNormalSchema)
      .nullable()
      .meta({
        description:
          'An array of tracking_event objects ordered by ascending `time`. Will not be populated for checks created in test mode.',
      })
      .exactOptional(),
    use_type: ChkUseTypeSchema,
    status: StatusSchema.exactOptional(),
    failure_reason: FailureReasonSchema.nullable().exactOptional(),
    object: z
      .literal('check')
      .default('check')
      .meta({ description: 'Value is resource type.' })
      .exactOptional(),
    date_created: DateCreatedSchema,
    date_modified: DateModifiedSchema,
    deleted: DeletedSchema.exactOptional(),
  }),
)

export type Check = z.infer<typeof CheckSchema>

export const InlineAddressUsChkSchema = z.union([z.any(), z.any()])

export type InlineAddressUsChk = z.infer<typeof InlineAddressUsChkSchema>

export const CheckInputToSchema = z.object({
  to: z
    .xor([AdrIdSchema, InlineAddressUsChkSchema])
    .meta({
      description:
        'Must either be an address ID or an inline object with correct address parameters. Checks cannot be sent internationally (`address_country` must be `US`). The total string of the sum of `address_line1` and `address_line2` must be no longer than 50 characters combined. If an object is used, an address will be created, corrected, and standardized for free whenever possible using our US Address Verification engine, and returned back with an ID. Depending on your <a href="https://dashboard.lob.com/#/settings/editions" target="_blank">Print & Mail Edition</a>, addresses may also be run through [National Change of Address (NCOALink)](#tag/National-Change-of-Address). If an address used does not meet your account’s <a href="https://dashboard.lob.com/#/settings/account" target="_blank">US Mail Strictness Setting</a>, the request will fail. <a href="https://help.lob.com/print-and-mail/all-about-addresses" target="_blank">More about verification of mailing addresses</a>',
    })
    .exactOptional(),
})

export type CheckInputTo = z.infer<typeof CheckInputToSchema>

export const CheckBottomSchema = z
  .xor([HtmlStringSchema, TmplIdSchema, RemoteFileUrlSchema, LocalFilePathSchema])
  .meta({
    description:
      'The artwork to use on the bottom of the check page.\n\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- PDF, PNG, and JPGs must be sized at 8.5"x11" at 300 DPI, while supplied HTML will be rendered and trimmed to fit on a 8.5"x11" page.\n- The check bottom will always be printed in black & white.\n- Must conform to <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/check_bottom_template.pdf" target="_blank">this template</a>.\n\nNeed more help? Consult our [HTML examples](#section/HTML-Examples).',
  })

export type CheckBottom = z.infer<typeof CheckBottomSchema>

export const ServiceRequestNumberSchema = z
  .string()
  .nullable()
  .meta({
    description:
      'The service request number (SR#) of an approved USPS promotion (for example, the Integrated Technology promotion) to apply to this mailpiece. Supported on letters, postcards, self mailers, and checks.\n\nThis must be a **top-level** field in the create request, alongside `size`, `front`, and `back` — **not** nested inside `merge_variables` or any other object. A misplaced `service_request_number` is silently ignored: the mailpiece is created successfully with no promotion applied and no error returned.\n\nThe SR# must be approved for your account and cover the resource type, size, and mail type of this mailpiece for the promotion to apply. If omitted, no promotion is applied. See our <a href="https://help.lob.com/print-and-mail/building-a-mail-strategy/usps-promotions-through-lob" target="_blank">guide to USPS promotions through Lob</a> for more information.',
  })

export type ServiceRequestNumber = z.infer<typeof ServiceRequestNumberSchema>

export const CheckEditablePropsSchema = z.intersection(
  z.intersection(CheckBaseSchema, CheckInputToSchema),
  z
    .looseObject({
      from: z
        .xor([AdrIdSchema, InlineAddressUsSchema])
        .meta({
          description:
            'Must either be an address ID or an inline object with correct address parameters. Must either be an address ID or an inline object with correct address parameters. All addresses will be standardized into uppercase without being modified by verification.',
        }),
      bank_account: z.intersection(
        BankIdNoDescriptionSchema,
        z.string().meta({ description: 'The id for a verified bank account.' }),
      ),
      amount: z
        .float32()
        .max(999999.99)
        .meta({
          description:
            'The payment amount to be sent in US dollars. Amounts will be rounded to two decimal places.',
        }),
      logo: z
        .xor([
          z.string().regex(/^https:\/\/[-a-zA-Z0-9@:%._+~#=\/]{1,256}.(png|jpg)$/),
          z.string().regex(/^(?!https:\/\/)[a-zA-Z0-9@:%._+~#=\/]{1,256}.(png|jpg)$/),
        ])
        .meta({
          description:
            'Accepts a remote URL or local file upload to an image to print (in grayscale) in the upper-left corner of your check. Image requirements:\n\n  * RGB or CMYK\n\n  * square\n\n  * minimum size: 100px x 100px\n\n  * transparent backgrond\n\n  * `png` or `jpg`',
        })
        .exactOptional(),
      check_bottom: CheckBottomSchema.exactOptional(),
      attachment: z
        .xor([HtmlStringSchema, TmplIdSchema, RemoteFileUrlSchema, LocalFilePathSchema])
        .meta({
          description:
            'A document to include with the check.\n\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- All pages of PDF, PNG, and JPGs must be sized at 8.5"x11" at 300 DPI, while supplied HTML will be rendered and trimmed to as many 8.5"x11" pages as necessary.\n- If a PDF is provided, it must be 6 pages or fewer.\n- The attachment will be printed double-sided in black & white and will be included in the envelope after the check page.\n- Please follow these <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/check_attachment_template.pdf" target="_blank">design guidelines</a>.\n\nSee <a href="https://lob.com/pricing/print-mail#compare" target="_blank">pricing</a> for extra costs incurred. Need more help? Consult our [HTML examples](#section/HTML-Examples).',
        })
        .exactOptional(),
      billing_group_id: BillingGroupIdSchema.exactOptional(),
      use_type: ChkUseTypeSchema,
      service_request_number: ServiceRequestNumberSchema.exactOptional(),
      print_speed: PrintSpeedSchema.exactOptional(),
    })
    .refine((val) => ['to'].every((key) => key in val)),
)

export type CheckEditableProps = z.infer<typeof CheckEditablePropsSchema>

export const CheckEditableSchema = z.xor([
  z.intersection(z.any(), CheckEditablePropsSchema),
  z.intersection(z.any(), CheckEditablePropsSchema),
])

export type CheckEditable = z.infer<typeof CheckEditableSchema>

export const CheckDeletionSchema = z
  .object({ id: ChkIdSchema.exactOptional(), deleted: DeletedSchema.exactOptional() })
  .meta({
    description:
      "Lob uses RESTful HTTP response codes to indicate success or failure of an API request. In general, 2xx indicates success, 4xx indicate an input error, and 5xx indicates an error on Lob's end.",
  })

export type CheckDeletion = z.infer<typeof CheckDeletionSchema>

export const CrvFrontSchema = z
  .xor([TmplIdSchema, LocalFilePathSchema])
  .meta({
    description:
      'The artwork to use as the front of your postcard.\n\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- PDF, PNG, and JPGs must be sized at 4.25"x6.25", 6.25"x9.25", or 6.25"x11.25" at 300 DPI, while supplied HTML template will be rendered to the specified `size`.\n\nSee [here](#section/HTML-Examples) for HTML examples.\n',
  })

export type CrvFront = z.infer<typeof CrvFrontSchema>

export const CrvBackSchema = z
  .xor([TmplIdSchema, LocalFilePathSchema])
  .meta({
    description:
      'The artwork to use as the back of your postcard creative.\n\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- PDF, PNG, and JPGs must be sized at 4.25"x6.25", 6.25"x9.25", or 6.25"x11.25" at 300 DPI, while supplied HTML template will be rendered to the specified `size`.\n- Be sure to leave room for address and postage information by following the templates provided here:\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/postcards/4x6_postcard.pdf" target="_blank">4x6 template</a>\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/postcards/6x9_postcard.pdf" target="_blank">6x9 template</a>\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/postcards/6x11_postcard.pdf" target="_blank">6x11 template</a>\n\n\nSee [here](#section/HTML-Examples) for HTML examples.\n',
  })

export type CrvBack = z.infer<typeof CrvBackSchema>

export const QrCodeCampaignsSchema = z
  .object({
    position: z
      .literal('relative')
      .meta({
        description:
          "Sets how a QR code is being positioned in the document. Together with this, you should provide one of 'top' or 'bottom', and one of 'left' or 'right'.",
      }),
    top: z
      .string()
      .meta({
        description:
          'Vertical distance (in inches) to place QR code from the top. Only allowed if "bottom" isn\'t provided.',
      })
      .exactOptional(),
    right: z
      .string()
      .meta({
        description:
          'Horizontal distance (in inches) to place QR code from the right. Only allowed if "left" isn\'t provided.',
      })
      .exactOptional(),
    left: z
      .string()
      .meta({
        description:
          'Horizontal distance (in inches) to place QR code from the left. Only allowed if "right" isn\'t provided.',
      })
      .exactOptional(),
    bottom: z
      .string()
      .meta({
        description:
          'Vertical distance (in inches) to place QR code from the bottom. Only allowed if "top" isn\'t provided.',
      })
      .exactOptional(),
    redirect_url: z
      .any()
      .meta({
        description:
          'The url to redirect the user when a QR code is scanned. The URL can be a standard URL for all recipients in the campaign or customized per recipient. To customize for each recipient, use a mustache style template with merge variables enclosed in curly braces(for example, `https://www.example.com` or `{{name}}` or `https://www.example.com?q={{name}}`). If a merge variable is used in the URL, a mapping to that merge variable should be provided in the `mergeVariableColumnMapping` property when creating an upload. If the variable is not provided/does not exist, then the templated URL will be used. More details on customizing redirect URLs can be found in <a href="https://help.lob.com/print-and-mail/designing-mail-creatives/adding-qr-codes#destination-url-and-redirects" target="_blank">our help center.</a>.\nNote: Please use unique variable names between HTML templates and Redirect URLs to avoid conflicts. For example, if you are using `{{name}}` in the HTML template, use `{{name_redirect}}` in the Redirect URL. They can still be mapped to the same column in the audience file. Failing to set or map the redirect URL when using QR codes may lead to errors in generating mail pieces.\n',
      })
      .exactOptional(),
    width: z
      .string()
      .meta({
        description:
          'The size (in inches) of the QR code with a minimum of 1 inch. All QR codes are generated as a square.',
      }),
    pages: z
      .string()
      .meta({
        description:
          'Specify the pages where the QR code should be stamped in a comma separated format. Your QR code can be printed in the same position on multiple pages. For postcards, the values should either be "front", "back" (for either front or back) or "front,back" (for the QR code to be printed on both sides). For self-mailers and snap packs, the values should either be "inside", "outside" (for either inside or outside) or "inside,outside" (for the QR code to be printed on both sides). For letters and booklets, the values can be specific page numbers ("1", "3"), page number ranges such as "1-3", or a comma separated combination of both ("1,3,5-7").',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Customize and place a QR code on all the postcards, letters or self mailers in a campaign. Redirect URLs are fully customizable i.e. they can be standard single URLs for the whole campaign, or variables can be used to customize them for each recipient. More details on customizing redirect URLs can be found in <a href="https://help.lob.com/print-and-mail/designing-mail-creatives/adding-qr-codes#destination-url-and-redirects" target="_blank">our help center.</a>',
  })

export type QrCodeCampaigns = z.infer<typeof QrCodeCampaignsSchema>

export const WritableSchema = z
  .looseObject({
    mail_type: MailTypeSchema.exactOptional(),
    size: PostcardSizeSchema.exactOptional(),
    qr_code: QrCodeCampaignsSchema.exactOptional(),
  })
  .refine((val) => ['color'].every((key) => key in val))
  .meta({
    description:
      'Properties that the postcards in your Creative should have. See the `qr_code` attribute below to add a QR code to your creative.',
  })

export type Writable = z.infer<typeof WritableSchema>

export const LetterAddOnTypesSchema = z.enum(['buckslips', 'cards', 'custom_envelope'])

export type LetterAddOnTypes = z.infer<typeof LetterAddOnTypesSchema>

export const UserProvidedSchema = z
  .string()
  .regex(/^env_[a-zA-Z0-9]+$/)
  .nullable()
  .meta({
    description:
      'Accepts an envelope ID for any customized envelope with available inventory. If no inventory is available for the specified ID, the letter will not be sent, and an error will be returned. If the letter has more than 6 sheets, it will be sent in a blank flat envelope. Custom envelopes may be created and ordered from the dashboard. This feature is exclusive to certain customers. Upgrade to the appropriate <a href="https://dashboard.lob.com/#/settings/editions" target="_blank">Print & Mail Edition</a> to gain access.',
  })

export type UserProvided = z.infer<typeof UserProvidedSchema>

export const Writable2Schema = z
  .object({
    address_placement: AddressPlacementSchema.exactOptional(),
    add_on_types: z
      .array(LetterAddOnTypesSchema)
      .min(0)
      .max(3)
      .nullable()
      .meta({ description: 'An array containing the types of add-ons for the Letter Creative.' })
      .exactOptional(),
    buckslips: z
      .array(BuckslipIdSchema)
      .min(0)
      .max(1)
      .nullable()
      .meta({
        description:
          'A single-element array containing an existing buckslip id in a string format. See [buckslips](#tag/Buckslips) for more information. Note that buckslip letter campaigns require a minimum send quantity of 5,000 letters per campaign.',
      })
      .exactOptional(),
    cards: z
      .array(CardIdSchema)
      .min(0)
      .max(1)
      .nullable()
      .meta({
        description:
          'A single-element array containing an existing card id in a string format. See [cards](#tag/Cards) for more information.',
      })
      .exactOptional(),
    color: ColorSchema,
    custom_envelope: UserProvidedSchema.exactOptional(),
    double_sided: DoubleSidedSchema.exactOptional(),
    extra_service: ExtraServiceSchema.exactOptional(),
    mail_type: MailTypeSchema.exactOptional(),
    qr_code: QrCodeCampaignsSchema.exactOptional(),
  })
  .meta({
    description:
      'Properties that the letters in your Creative should have. See the `qr_code` attribute below to add a QR code to your creative.',
  })

export type Writable2 = z.infer<typeof Writable2Schema>

export const CrvFileSchema = z
  .xor([TmplIdSchema, LocalFilePathSchema])
  .meta({
    description:
      'Notes:\n- HTML merge variables should not include delimiting whitespace.\n- All pages of a supplied PDF file must be sized at 8.5"x11", while supplied HTML will be rendered and trimmed to as many 8.5"x11" pages as necessary.\n- For design specifications, please see our <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/letter_template.pdf" target="_blank">PDF</a> and [HTML](#section/HTML-Examples) templates.\n- If a `custom_envelope` is used, follow <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/letter_custom_envelope.pdf" target="_blank">this template</a>.\n- For domestic destinations, the file limit is 60 pages single-sided or 120 pages double-sided. For international destinations, the file limit is 6 pages single-sided or 12 pages double-sided. PDFs that surpass the file limit will error, while HTML that renders more pages than the file limit will be trimmed.\n- Any letters over 6 pages single-sided or 12 pages double-sided will be placed in a <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/letter_flat_template.pdf" target="_blank">flat envelope</a> instead of the standard double window envelope.\n\nSee <a href="https://lob.com/pricing/print-mail#compare" target="_blank">pricing</a> for extra costs incurred.',
  })

export type CrvFile = z.infer<typeof CrvFileSchema>

export const CrvInsideSchema = z
  .xor([TmplIdSchema, LocalFilePathSchema])
  .meta({
    description:
      'The artwork to use as the inside of your self mailer creative.\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- PDF, PNG, and JPGs must be sized at 6.25"x18.25", 12.25"x9.25" or 11.25"x9.25" at 300 DPI, while supplied HTML template will be rendered to the specified `size`.\n- Be sure to leave room for address and postage information by following the templates provided here:\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/self_mailers/6x18_sfm_bifold_template.pdf" target="_blank">6x18 bifold template</a>\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/self_mailers/11x9_sfm_bifold_template.pdf" target="_blank">11x9 bifold template</a>\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/self_mailers/12x9_sfm_bifold_template.pdf" target="_blank">12x9 bifold template</a>\n\n\nSee [here](#section/HTML-Examples) for HTML examples.\n',
  })

export type CrvInside = z.infer<typeof CrvInsideSchema>

export const CrvOutsideSchema = z
  .xor([TmplIdSchema, LocalFilePathSchema])
  .meta({
    description:
      'The artwork to use as the outside of your self mailer creative.\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- PDF, PNG, and JPGs must be sized at 6.25"x18.25", 12.25"x9.25" or 11.25"x9.25" at 300 DPI, while supplied HTML template will be rendered to the specified `size`.\n- Be sure to leave room for address and postage information by following the templates provided here:\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/self_mailers/6x18_sfm_bifold_template.pdf" target="_blank">6x18 bifold template</a>\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/self_mailers/11x9_sfm_bifold_template.pdf" target="_blank">11x9 bifold template</a>\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/self_mailers/12x9_sfm_bifold_template.pdf" target="_blank">12x9 bifold template</a>\n\n\nSee [here](#section/HTML-Examples) for HTML examples.\n',
  })

export type CrvOutside = z.infer<typeof CrvOutsideSchema>

export const Writable3Schema = z
  .looseObject({
    mail_type: MailTypeSchema.exactOptional(),
    size: SelfMailerSizeSchema.exactOptional(),
    qr_code: QrCodeCampaignsSchema.exactOptional(),
  })
  .refine((val) => ['color'].every((key) => key in val))
  .meta({
    description:
      'Properties that the self mailers in your Creative should have. See the `qr_code` attribute below to add a QR code to your creative.',
  })

export type Writable3 = z.infer<typeof Writable3Schema>

export const CreativeWritableSchema = z.xor([
  z.intersection(
    z.object({
      resource_type: z.literal('postcard').meta({ description: 'Mailpiece type for the creative' }),
      campaign_id: CmpIdSchema,
      front: CrvFrontSchema,
      back: CrvBackSchema,
      details: WritableSchema,
    }),
    CreativeBaseSchema,
  ),
  z.intersection(
    z
      .looseObject({
        resource_type: z.literal('letter').meta({ description: 'Mailpiece type for the creative' }),
        campaign_id: CmpIdSchema,
        details: Writable2Schema,
        file: CrvFileSchema,
      })
      .refine((val) => ['from'].every((key) => key in val)),
    CreativeBaseSchema,
  ),
  z.intersection(
    z.object({
      resource_type: z
        .literal('self_mailer')
        .meta({ description: 'Mailpiece type for the creative' }),
      campaign_id: CmpIdSchema,
      inside: CrvInsideSchema,
      outside: CrvOutsideSchema,
      details: Writable3Schema,
    }),
    CreativeBaseSchema,
  ),
])

export type CreativeWritable = z.infer<typeof CreativeWritableSchema>

export const RecipientInputSchema = z.intersection(
  z.union([z.any(), z.any()]),
  z.object({
    recipient: RecipientSchema,
    primary_line: PrimaryLineUsSchema,
    secondary_line: SecondaryLineSchema.exactOptional(),
    urbanization: UrbanizationSchema.exactOptional(),
    city: z
      .intersection(
        CityNoDescriptionSchema,
        z
          .string()
          .meta({
            description:
              'The name of the city. `city` and `state` are required if no `zip_code` is passed.',
          }),
      )
      .exactOptional(),
    state: z
      .string()
      .max(50)
      .meta({
        description:
          'The <a href="https://en.wikipedia.org/wiki/ISO_3166-2:US" target="_blank">ISO 3166-2</a> two letter code or subdivision name for the state. `city` and `state` are required if no `zip_code` is passed.',
      })
      .exactOptional(),
    zip_code: z
      .intersection(
        z
          .any()
          .meta({
            description:
              'Required if `city` and `state` are not passed in. If included, must be formatted as a US ZIP or ZIP+4 (e.g. `94107`, `941072282`, `94107-2282`).',
          }),
        ZipCodeSchema,
      )
      .exactOptional(),
  }),
)

export type RecipientInput = z.infer<typeof RecipientInputSchema>

export const IdentityValidationCompanySchema = z
  .string()
  .max(500)
  .nullable()
  .meta({ description: 'The name of the company or firm.' })

export type IdentityValidationCompany = z.infer<typeof IdentityValidationCompanySchema>

export const CompanyInputSchema = z.intersection(
  z.union([z.any(), z.any()]),
  z.object({
    company: IdentityValidationCompanySchema,
    primary_line: PrimaryLineUsSchema,
    secondary_line: SecondaryLineSchema.exactOptional(),
    urbanization: UrbanizationSchema.exactOptional(),
    city: z
      .intersection(
        CityNoDescriptionSchema,
        z
          .string()
          .meta({
            description:
              'The name of the city. `city` and `state` are required if no `zip_code` is passed.',
          }),
      )
      .exactOptional(),
    state: z
      .string()
      .max(50)
      .meta({
        description:
          'The <a href="https://en.wikipedia.org/wiki/ISO_3166-2:US" target="_blank">ISO 3166-2</a> two letter code or subdivision name for the state. `city` and `state` are required if no `zip_code` is passed.',
      })
      .exactOptional(),
    zip_code: z
      .intersection(
        z
          .string()
          .meta({
            description:
              'Required if `city` and `state` are not passed in. If included, must be formatted as a US ZIP or ZIP+4 (e.g. `94107`, `941072282`, `94107-2282`).',
          }),
        ZipCodeSchema,
      )
      .exactOptional(),
  }),
)

export type CompanyInput = z.infer<typeof CompanyInputSchema>

export const IdentityValidationWritableSchema = z.xor([RecipientInputSchema, CompanyInputSchema])

export type IdentityValidationWritable = z.infer<typeof IdentityValidationWritableSchema>

export const IdentityValidationIdSchema = z
  .string()
  .regex(/^id_validation_[a-zA-Z0-9_]+$/)
  .meta({ description: 'Unique identifier prefixed with `id_validation_`.' })

export type IdentityValidationId = z.infer<typeof IdentityValidationIdSchema>

export const IdentityValidationRecipientSchema = z
  .string()
  .max(500)
  .nullable()
  .meta({ description: 'The name of the person whose identity is being validated.' })

export type IdentityValidationRecipient = z.infer<typeof IdentityValidationRecipientSchema>

export const RecipientValidationSchema = z.object({
  id: IdentityValidationIdSchema.exactOptional(),
  recipient: IdentityValidationRecipientSchema.exactOptional(),
  primary_line: PrimaryLineUsSchema.exactOptional(),
  secondary_line: SecondaryLineSchema.exactOptional(),
  urbanization: UrbanizationSchema.exactOptional(),
  last_line: z
    .string()
    .meta({
      description:
        'Combination of the following applicable `components`:\n* City (`city`)\n* State (`state`)\n* ZIP code (`zip_code`)\n* ZIP+4 (`zip_code_plus_4`)\n',
    })
    .exactOptional(),
  score: z
    .float32()
    .min(0)
    .max(100)
    .nullable()
    .default(null)
    .meta({
      description:
        'A numerical score between 0 and 100 that represents the likelihood the provided name is associated with a physical address.\n',
    })
    .exactOptional(),
  confidence: z
    .enum(['high', 'medium', 'low', ''])
    .meta({
      description:
        'Indicates the likelihood the recipient name and address match based on our custom internal calculation. Possible values are:\n- `high` — Has a Lob confidence score greater than 70.\n- `medium` — Has a Lob confidence score between 40 and 70.\n- `low` — Has a Lob confidence score less than 40.\n- `""` — No tracking data exists for this address.\n',
    })
    .exactOptional(),
  object: z
    .literal('id_validation')
    .default('id_validation')
    .meta({ description: 'Value is resource type.' })
    .exactOptional(),
})

export type RecipientValidation = z.infer<typeof RecipientValidationSchema>

export const CompanyValidationSchema = z.object({
  id: IdentityValidationIdSchema.exactOptional(),
  company: IdentityValidationCompanySchema.exactOptional(),
  primary_line: PrimaryLineUsSchema.exactOptional(),
  secondary_line: SecondaryLineSchema.exactOptional(),
  urbanization: UrbanizationSchema.exactOptional(),
  last_line: z
    .string()
    .meta({
      description:
        'Combination of the following applicable `components`:\n* City (`city`)\n* State (`state`)\n* ZIP code (`zip_code`)\n* ZIP+4 (`zip_code_plus_4`)\n',
    })
    .exactOptional(),
  score: z
    .float32()
    .min(0)
    .max(100)
    .nullable()
    .default(null)
    .meta({
      description:
        'A numerical score between 0 and 100 that represents the likelihood the provided name is associated with a physical address.\n',
    })
    .exactOptional(),
  confidence: z
    .enum(['high', 'medium', 'low', ''])
    .meta({
      description:
        'Indicates the likelihood the recipient name and address match based on our custom internal calculation. Possible values are:\n- `high` — Has a Lob confidence score greater than 70.\n- `medium` — Has a Lob confidence score between 40 and 70.\n- `low` — Has a Lob confidence score less than 40.\n- `""` — No tracking data exists for this address.\n',
    })
    .exactOptional(),
  object: z
    .literal('id_validation')
    .default('id_validation')
    .meta({ description: 'Value is resource type.' })
    .exactOptional(),
})

export type CompanyValidation = z.infer<typeof CompanyValidationSchema>

export const IdentityValidationSchema = z.xor([RecipientValidationSchema, CompanyValidationSchema])

export type IdentityValidation = z.infer<typeof IdentityValidationSchema>

export const CommonSchema = z.object({
  quantity: z
    .int()
    .min(2)
    .max(10000000)
    .meta({
      description:
        'The number of mail pieces that will be part of this Informed Delivery campaign. USPS requires that IMB Codes are in sequence, so any mail pieces sent beyond this quantity will be rejected.\n',
    })
    .exactOptional(),
  status: z.string().exactOptional(),
  ride_along_url: z
    .string()
    .regex(/^https:\/\/.{5,247}$/)
    .min(10)
    .max(255)
    .meta({
      description:
        'To qualify as part of a promotion, the base domain must match the domain used to register the promotion.\nI.e. If the promo was registered with https://lob.com then you could use any variation of https://lob.com such as\nhttps://lob.com/promotions/promo_123\n',
    })
    .exactOptional(),
  start_date: z.iso
    .date()
    .meta({
      description:
        'The first date that mail can be handed off to USPS and still included in the informed delivery campaign.\nThe start date must be at least two days in the future. The end date will be automatically calculated to be 45 days from the start.\nFor Target Delivery Date, recommended to set the start date to the earliest possible date (2 days from now).\n',
    })
    .exactOptional(),
  brand_name: z
    .string()
    .meta({
      description:
        'The brand name you would like included in the informed delivery email. Will default to the “company” on the users account.',
    })
    .exactOptional(),
  usps_title: z
    .string()
    .meta({
      description: 'Unique title for the campaign. One will be auto generated if not provided.',
    })
    .exactOptional(),
  lob_campaign_id: z
    .string()
    .regex(/^cmp_[a-zA-Z0-9]+$/)
    .nullable()
    .meta({
      description:
        'When sending as part of Lob’s campaign workflow, include the lob_campaign_id as part of the request to associate this Informed Delivery campaign with the Lob campaign\n',
    })
    .exactOptional(),
})

export type Common = z.infer<typeof CommonSchema>

export const InfdIdSchema = z
  .string()
  .regex(/^infd_[a-zA-Z0-9]+$/)
  .meta({
    description: 'Unique identifier prefixed with `infd_`.',
    examples: ['infd_23g423g4234g342'],
  })

export type InfdId = z.infer<typeof InfdIdSchema>

export const UspsCampaignIdSchema = z
  .string()
  .regex(/^[0-9]+$/)
  .meta({ description: 'A numberical string up to 12 characters long.', examples: ['1200772869'] })

export type UspsCampaignId = z.infer<typeof UspsCampaignIdSchema>

export const ResponseSchema = z.intersection(
  CommonSchema,
  z
    .looseObject({
      id: InfdIdSchema,
      object: z
        .literal('informed_delivery_campaign')
        .meta({ description: 'Value is the resource type.' }),
      account_id: z.string().meta({ description: 'Your Lob account id.' }),
      usps_campaign_id: UspsCampaignIdSchema,
      end_date: z.iso
        .datetime({ offset: true })
        .meta({ description: 'A timestamp in ISO 8601 format of the date the campaign ends.' }),
      start_serial: z
        .int()
        .nullable()
        .meta({
          description:
            'The first serial number in the range of serial numbers for this campaign.\nOnly non-null when campaign is approved.\n',
        }),
      end_serial: z
        .int()
        .nullable()
        .meta({
          description:
            'The last serial number in the range of serial numbers for this campaign.\nOnly non-null when campaign is approved.\n',
        }),
      ride_along_image_s3_link: z
        .string()
        .meta({ description: 'A URL link to the campaigns ride along image.' }),
      representative_image_s3_link: z
        .string()
        .nullable()
        .meta({ description: 'A URL link to the campaigns representative image.' }),
      date_created: DateCreatedSchema,
      date_modified: DateModifiedSchema,
      mode: z
        .enum(['live', 'test'])
        .meta({
          description:
            'The mode of the Informed Delivery campaign. This is set by the API token you used to create the campaign.',
        }),
      deleted: z.boolean().meta({ description: 'Whether the resource has been deleted.' }),
      campaign_code: z
        .string()
        .meta({ description: 'The campaign code associated with the Informed Delivery campaign.' }),
      service_request_number: z
        .string()
        .nullable()
        .meta({
          description:
            'The USPS promotion service request number used to create this campaign (if there was one used).',
        }),
    })
    .refine((val) =>
      [
        'quantity',
        'usps_title',
        'start_date',
        'ride_along_url',
        'status',
        'lob_campaign_id',
        'brand_name',
      ].every((key) => key in val),
    ),
)

export type Response = z.infer<typeof ResponseSchema>

export const WritableBaseSchema = z.intersection(
  CommonSchema,
  z.object({
    ride_along_image: z
      .object({})
      .meta({
        description:
          'JPG Image. Maximum file size is 200 KBs. Maximum pixel size is 300 pixels wide x 200 pixels high',
      })
      .exactOptional(),
    representative_image: z
      .object({})
      .meta({
        description:
          'JPG Image. Maximum file size is 200 KBs. Maximum pixel size is 300 pixels wide x 200 pixels high',
      })
      .exactOptional(),
  }),
)

export type WritableBase = z.infer<typeof WritableBaseSchema>

export const CreateSchema = z.intersection(
  WritableBaseSchema,
  z
    .looseObject({
      status: z
        .literal('pending_approval')
        .meta({
          description:
            'If setting a campaign to `pending_approval` the Informed Delivery campaign will not be active, and you can not send mail using it.\nIt will be editable in this status however, and changes can be made until `approved`.\n**NOTE** that the default status is `approved` which makes the campaign active, but un-editable.\n',
        })
        .exactOptional(),
    })
    .refine((val) =>
      ['quantity', 'ride_along_image', 'ride_along_url', 'start_date'].every((key) => key in val),
    ),
)

export type Create = z.infer<typeof CreateSchema>

export const UpdateSchema = z.intersection(
  WritableBaseSchema,
  z.object({
    status: z
      .literal('approved')
      .meta({
        description:
          'After setting an Informed Delivery campaign to “approved” said campaign will activate, and you can start sending mail using it.\nYou will no longer be able to edit an Informed Delivery campaign in this status.\n',
      })
      .exactOptional(),
  }),
)

export type Update = z.infer<typeof UpdateSchema>

export const SingleLineAddressIntlSchema = z.object({
  address: z
    .string()
    .max(500)
    .meta({ description: 'The entire address in one string (e.g., "370 Water St C1N 1C4").\n' }),
  country: CountryExtendedSchema,
})

export type SingleLineAddressIntl = z.infer<typeof SingleLineAddressIntlSchema>

export const IntlVerificationWritableSchema = z.xor([
  MultipleComponentsIntlSchema,
  SingleLineAddressIntlSchema,
])

export type IntlVerificationWritable = z.infer<typeof IntlVerificationWritableSchema>

export const LtrIdSchema = z
  .string()
  .regex(/^ltr_[a-zA-Z0-9]+$/)
  .meta({ description: 'Unique identifier prefixed with `ltr_`.' })

export type LtrId = z.infer<typeof LtrIdSchema>

export const ReturnAddressSchema = z
  .xor([AdrIdSchema, InlineAddressSchema])
  .meta({
    description:
      'Specifies the address the return envelope will be sent back to. This is an optional argument that is available if an account is signed up for the return envelope tracking beta, and has `return_envelope`, and `perforated_page` fields populated in the API request.',
  })

export type ReturnAddress = z.infer<typeof ReturnAddressSchema>

export const Returned5Schema = z.xor([z.boolean(), z.object({})])

export type Returned5 = z.infer<typeof Returned5Schema>

export const LtrUseTypeSchema = z
  .enum(['marketing', 'operational'])
  .nullable()
  .meta({
    description:
      'The use type for each mailpiece. Can be one of marketing, operational, or null. Null use_type is only allowed if an account default use_type is selected in Account Settings. For more information on use_type, see our  [Help Center article](https://help.lob.com/print-and-mail/building-a-mail-strategy/managing-mail-settings/declaring-mail-use-type).',
  })

export type LtrUseType = z.infer<typeof LtrUseTypeSchema>

export const LetterGeneratedBaseSchema = z.intersection(
  z.intersection(GeneratedSchema, FromSchema),
  z
    .looseObject({
      url: SignedLinkSchema.exactOptional(),
      id: LtrIdSchema,
      template_id: z
        .intersection(
          z.any().meta({ description: 'The unique ID of the HTML template used for the letter.' }),
          TmplIdSchema,
        )
        .exactOptional(),
      template_version_id: z
        .intersection(
          z
            .string()
            .meta({
              description:
                'The unique ID of the specific version of the HTML template used for the letter.',
            }),
          VrsnIdSchema,
        )
        .exactOptional(),
      campaign_id: CampaignIdSchema.exactOptional(),
      use_type: LtrUseTypeSchema,
      fsc: z
        .boolean()
        .default(false)
        .meta({
          description:
            'This is in beta. Contact support@lob.com or your account contact to learn more. Not available for `A4` letter size.',
        })
        .exactOptional(),
      status: StatusSchema.exactOptional(),
      failure_reason: FailureReasonSchema.nullable().exactOptional(),
      object: z
        .literal('letter')
        .default('letter')
        .meta({ description: 'Value is resource type.' })
        .exactOptional(),
    })
    .refine((val) => ['from'].every((key) => key in val)),
)

export type LetterGeneratedBase = z.infer<typeof LetterGeneratedBaseSchema>

export const NoExtraServiceSchema = z.intersection(
  z.object({
    tracking_events: z
      .array(TrackingEventNormalSchema)
      .meta({ description: 'An array of tracking events ordered by ascending `time`.' })
      .exactOptional(),
    cards: z
      .array(CardSchema)
      .nullable()
      .meta({ description: 'An array of cards associated with a specific letter' })
      .exactOptional(),
    buckslips: z
      .array(BuckslipSchema)
      .nullable()
      .meta({ description: 'An array of buckslip(s) associated with a specific letter' })
      .exactOptional(),
    return_address: ReturnAddressSchema.exactOptional(),
    description: ResourceDescriptionSchema.exactOptional(),
    metadata: MetadataSchema.exactOptional(),
    merge_variables: MergeVariablesSchema.exactOptional(),
    send_date: SendDateSchema.exactOptional(),
    mail_type: MailTypeSchema.exactOptional(),
    color: ColorSchema,
    double_sided: DoubleSidedSchema.exactOptional(),
    address_placement: AddressPlacementSchema.exactOptional(),
    return_envelope: Returned5Schema.exactOptional(),
    perforated_page: z
      .int()
      .nullable()
      .meta({
        description:
          'Required if `return_envelope` is `true`. The number of the page that should be perforated for use with the return envelope. Must be greater than or equal to `1`. The blank page added by `address_placement=insert_blank_page` will be ignored when considering the perforated page number. To see how perforation will impact your letter design, view our <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/letter_perf_template.pdf" target="_blank">perforation guide</a>.',
      })
      .exactOptional(),
    custom_envelope: Returned2Schema.exactOptional(),
  }),
  LetterGeneratedBaseSchema,
)

export type NoExtraService = z.infer<typeof NoExtraServiceSchema>

export const RegisteredSchema = z.intersection(
  z.object({
    extra_service: z
      .literal('registered')
      .meta({
        description:
          'Add an extra service to your letter. See <a href="https://www.lob.com/pricing/print-mail#compare" target="_blank">pricing</a> for extra costs incurred.\n  * registered - provides tracking and confirmation for international addresses\n',
      }),
    tracking_number: z
      .string()
      .nullable()
      .meta({
        description:
          'The tracking number will appear here when it becomes available.\nDummy tracking numbers are not created in test mode.',
      })
      .exactOptional(),
    tracking_events: z
      .array(TrackingEventNormalSchema)
      .max(0)
      .meta({ description: 'Tracking events are not populated for registered letters.' })
      .exactOptional(),
    return_address: ReturnAddressSchema.exactOptional(),
    description: ResourceDescriptionSchema.exactOptional(),
    metadata: MetadataSchema.exactOptional(),
    merge_variables: MergeVariablesSchema.exactOptional(),
    send_date: SendDateSchema.exactOptional(),
    mail_type: MailTypeSchema.exactOptional(),
    color: ColorSchema,
    double_sided: DoubleSidedSchema.exactOptional(),
    address_placement: AddressPlacementSchema.exactOptional(),
    return_envelope: Returned5Schema.exactOptional(),
    perforated_page: z
      .int()
      .nullable()
      .meta({
        description:
          'Required if `return_envelope` is `true`. The number of the page that should be perforated for use with the return envelope. Must be greater than or equal to `1`. The blank page added by `address_placement=insert_blank_page` will be ignored when considering the perforated page number. To see how perforation will impact your letter design, view our <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/letter_perf_template.pdf" target="_blank">perforation guide</a>.',
      })
      .exactOptional(),
    custom_envelope: Returned2Schema.exactOptional(),
  }),
  LetterGeneratedBaseSchema,
)

export type Registered = z.infer<typeof RegisteredSchema>

export const TrackingEventDetailsSchema = z.object({
  event: z
    .enum([
      'package_accepted',
      'package_arrived',
      'package_departed',
      'package_processing',
      'package_processed',
      'package_in_local_area',
      'delivery_scheduled',
      'out_for_delivery',
      'pickup_available',
      'delivered',
      'package_forwarded',
      'returned_to_sender',
      'address_issue',
      'contact_carrier',
      'delayed',
      'delivery_attempted',
      'delivery_rescheduled',
      'location_inaccessible',
      'notice_left',
      'package_damaged',
      'package_disposed',
      'package_held',
      'package_lost',
      'package_unclaimed',
      'package_undeliverable',
      'reschedule_delivery',
      'other',
    ])
    .meta({
      description:
        'Find the full table [here](#tag/Tracking-Events). A detailed substatus about the event:\n* `package_accepted` - Package has been accepted into the carrier network for delivery.\n* `package_arrived` - Package has arrived at an intermediate location in the carrier network.\n* `package_departed` - Package has departed from an intermediate location in the carrier network.\n* `package_processing` - Package is processing at an intermediate location in the carrier network.\n* `package_processed` - Package has been processed at an intermediate location.\n* `package_in_local_area` - Package is at a location near the end destination.\n* `delivery_scheduled` - Package is scheduled for delivery.\n* `out_for_delivery` - Package is out for delivery.\n* `pickup_available` - Package is available for pickup at carrier location.\n* `delivered` - Package has been delivered.\n* `package_forwarded` - Package has been forwarded.\n* `returned_to_sender` - Package is to be returned to sender.\n* `address_issue` - Address information is incorrect. Contact carrier to ensure delivery.\n* `contact_carrier` - Contact the carrier for more information.\n* `delayed` - Delivery of package is delayed.\n* `delivery_attempted` - Delivery of package has been attempted. Contact carrier to ensure delivery.\n* `delivery_rescheduled` - Delivery of package has been rescheduled.\n* `location_inaccessible` - Delivery location inaccessible to carrier. Contact carrier to ensure delivery.\n* `notice_left` - Carrier left notice during attempted delivery. Follow carrier instructions on notice.\n* `package_damaged` - Package has been damaged. Contact carrier for more details.\n* `package_disposed` - Package has been disposed.\n* `package_held` - Package held at carrier location. Contact carrier for more details.\n* `package_lost` - Package has been lost. Contact carrier for more details.\n* `package_unclaimed` - Package is unclaimed.\n* `package_undeliverable` - Package is not able to be delivered.\n* `reschedule_delivery` - Contact carrier to reschedule delivery.\n* `other` - Unrecognized carrier status.\n',
    }),
  description: z
    .string()
    .meta({ description: 'The description as listed in the description for event.' }),
  notes: z
    .string()
    .meta({ description: 'Event-specific notes from USPS about the tracking event.' })
    .exactOptional(),
  action_required: z
    .boolean()
    .meta({
      description: '`true` if action is required by the end recipient, `false` otherwise.\n',
    }),
})

export type TrackingEventDetails = z.infer<typeof TrackingEventDetailsSchema>

export const TrackingEventCertifiedSchema = z.intersection(
  TrackingEventBaseSchema,
  z.object({
    type: z.literal('certified').meta({ description: 'a Certified letter tracking event' }),
    name: z
      .enum([
        'Mailed',
        'In Transit',
        'In Local Area',
        'Processed for Delivery',
        'Pickup Available',
        'Delivered',
        'Re-Routed',
        'Returned to Sender',
        'Issue',
      ])
      .meta({
        description:
          'Name of tracking event for Certified letters. Letters sent with USPS Certified Mail are fully tracked by USPS, therefore their tracking events have an additional details object with more detailed information about the tracking event. Some certified tracking event names have multiple meanings, noted in the list here. See the description of the details object for the full set of combined certified tracking event name meanings.\n\n  * `Mailed` - Package has been accepted into the carrier network for delivery.\n\n  * `In Transit` - Maps to four distinct stages of transit.\n\n  * `In Local Area` - Package is at a location near the end destination.\n\n  * `Processed for Delivery` - Maps to two distinct stages of delivery.\n\n  * `Pickup Available` - Package is available for pickup at carrier location.\n\n  * `Delivered` - Package has been delivered.\n\n  * `Re-Routed` - Package has been forwarded.\n\n  * `Returned to Sender` - Package is to be returned to sender.\n\n  * `Issue` - Maps to (at least) 15 possible issues, some of which are actionable.\n',
      }),
    details: TrackingEventDetailsSchema.exactOptional(),
    location: z
      .string()
      .nullable()
      .meta({
        description:
          'The zip code in which the event occurred if it exists, otherwise will be the name of a Regional Distribution Center if it exists, otherwise will be null.\n',
      })
      .exactOptional(),
  }),
)

export type TrackingEventCertified = z.infer<typeof TrackingEventCertifiedSchema>

export const CertifiedSchema = z.intersection(
  z.object({
    extra_service: z
      .enum(['certified', 'certified_return_receipt'])
      .meta({
        description:
          'Add an extra service to your letter. See <a href="https://www.lob.com/pricing/print-mail#compare" target="_blank">pricing</a> for extra costs incurred.\n  * `certified` - track and confirm delivery for domestic destinations. An extra sheet (1 PDF page single-sided or 2 PDF pages double-sided) is added to the beginning of your letter for address and barcode information. See here for templates: <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/letter_certified_template.pdf" target="_blank">#10 envelope</a> and <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/letter_certified_flat_template.pdf" target="_blank">flat envelope</a> (used for letters over 6 pages single-sided or 12 pages double-sided). You will not be charged for this extra sheet.\n  * `certified_return_receipt` - request an electronic copy of the recipient\'s signature to prove delivery of your certified letter\n',
      }),
    tracking_number: z
      .string()
      .nullable()
      .meta({
        description:
          'The tracking number will be here immediately upon creation.\nDummy tracking numbers are created in test mode.',
      })
      .exactOptional(),
    tracking_events: z
      .array(TrackingEventCertifiedSchema)
      .meta({
        description:
          'An array of certified tracking events ordered by ascending `time`. Not populated in test mode.',
      }),
    return_address: ReturnAddressSchema.exactOptional(),
    description: ResourceDescriptionSchema.exactOptional(),
    metadata: MetadataSchema.exactOptional(),
    merge_variables: MergeVariablesSchema.exactOptional(),
    send_date: SendDateSchema.exactOptional(),
    mail_type: MailTypeSchema.exactOptional(),
    color: ColorSchema,
    double_sided: DoubleSidedSchema.exactOptional(),
    address_placement: AddressPlacementSchema.exactOptional(),
    return_envelope: Returned5Schema.exactOptional(),
    perforated_page: z
      .int()
      .nullable()
      .meta({
        description:
          'Required if `return_envelope` is `true`. The number of the page that should be perforated for use with the return envelope. Must be greater than or equal to `1`. The blank page added by `address_placement=insert_blank_page` will be ignored when considering the perforated page number. To see how perforation will impact your letter design, view our <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/letter_perf_template.pdf" target="_blank">perforation guide</a>.',
      })
      .exactOptional(),
    custom_envelope: Returned2Schema.exactOptional(),
  }),
  LetterGeneratedBaseSchema,
)

export type Certified = z.infer<typeof CertifiedSchema>

export const LetterSchema = z.xor([
  z.intersection(z.any(), NoExtraServiceSchema),
  z.intersection(z.any(), RegisteredSchema),
  z.intersection(z.any(), CertifiedSchema),
])

export type Letter = z.infer<typeof LetterSchema>

export const LetterDeletionSchema = z
  .object({ id: LtrIdSchema.exactOptional(), deleted: DeletedSchema.exactOptional() })
  .meta({
    description:
      "Lob uses RESTful HTTP response codes to indicate success or failure of an API request. In general, 2xx indicates success, 4xx indicate an input error, and 5xx indicates an error on Lob's end.",
  })

export type LetterDeletion = z.infer<typeof LetterDeletionSchema>

export const UserProvided2Schema = z
  .xor([z.boolean(), z.string()])
  .default(false)
  .meta({
    description:
      'Indicates if a return envelope is requested for the letter. The value corresponding to this field is by default a boolean. But if the account is signed up for custom return envelopes, the value is of type string and is `no_9_single_window` for a standard return envelope and a custom `return_envelope_id` for non-standard return envelopes.\n\nTo include a return envelope with your letter, set to `true` and specify the `perforated_page`. See <a href="https://www.lob.com/pricing/print-mail#compare" target="_blank">pricing</a> for extra costs incurred.',
  })

export type UserProvided2 = z.infer<typeof UserProvided2Schema>

export const LetterEditableSchema = z.intersection(
  z.intersection(z.intersection(InputToSchema, InputFromSchema), EditableSchema),
  z
    .looseObject({
      file: LtrFileSchema,
      extra_service: ExtraServiceSchema.exactOptional(),
      cards: z
        .array(CardIdSchema)
        .min(0)
        .max(1)
        .nullable()
        .meta({
          description:
            'A single-element array containing an existing card id in a string format. See [cards](#tag/Cards) for more information. Not available for `us_legal` letter size.',
        })
        .exactOptional(),
      mail_type: MailTypeSchema.exactOptional(),
      color: ColorSchema.default(false),
      double_sided: DoubleSidedSchema.exactOptional(),
      address_placement: AddressPlacementSchema.exactOptional(),
      return_envelope: UserProvided2Schema.exactOptional(),
      perforated_page: z
        .int()
        .nullable()
        .meta({
          description:
            'Required if `return_envelope` is `true`. The number of the page that should be perforated for use with the return envelope. Must be greater than or equal to `1`. The blank page added by `address_placement=insert_blank_page` will be ignored when considering the perforated page number. To see how perforation will impact your letter design, view our <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/letter_perf_template.pdf" target="_blank">perforation guide</a>.',
        })
        .exactOptional(),
      custom_envelope: UserProvidedSchema.exactOptional(),
      billing_group_id: BillingGroupIdSchema.exactOptional(),
      qr_code: QrCodeSchema.exactOptional(),
      use_type: LtrUseTypeSchema,
      service_request_number: ServiceRequestNumberSchema.exactOptional(),
      fsc: z
        .boolean()
        .default(false)
        .meta({
          description:
            'This is in beta. Contact support@lob.com or your account contact to learn more. Not available for `A4` and `us_legal` letter size.',
        })
        .exactOptional(),
      size: LtrSizeSchema.exactOptional(),
      print_speed: PrintSpeedSchema.exactOptional(),
    })
    .refine((val) => ['to', 'from'].every((key) => key in val)),
)

export type LetterEditable = z.infer<typeof LetterEditableSchema>

export const PscIdSchema = z
  .string()
  .regex(/^psc_[a-zA-Z0-9]+$/)
  .meta({ description: 'Unique identifier prefixed with `psc_`.' })

export type PscId = z.infer<typeof PscIdSchema>

export const PostcardBaseSchema = z.intersection(
  EditableSchema,
  z.object({ size: PostcardSizeSchema.exactOptional() }),
)

export type PostcardBase = z.infer<typeof PostcardBaseSchema>

export const PscUseTypeSchema = z
  .enum(['marketing', 'operational'])
  .nullable()
  .meta({
    description:
      'The use type for each mailpiece. Can be one of marketing, operational, or null. Null use_type is only allowed if an account default use_type is selected in Account Settings. For more information on use_type, see our  [Help Center article](https://help.lob.com/print-and-mail/building-a-mail-strategy/managing-mail-settings/declaring-mail-use-type).',
  })

export type PscUseType = z.infer<typeof PscUseTypeSchema>

export const PostcardSchema = z.intersection(
  z.intersection(z.intersection(PostcardBaseSchema, GeneratedSchema), FromUsSchema),
  z.object({
    id: PscIdSchema,
    front_template_id: z
      .string()
      .regex(/^tmpl_[a-zA-Z0-9]+$/)
      .nullable()
      .meta({
        description:
          'The unique ID of the HTML template used for the front of the postcard. Only filled out when the request contains a valid postcard template ID.',
      }),
    back_template_id: z
      .string()
      .regex(/^tmpl_[a-zA-Z0-9]+$/)
      .nullable()
      .meta({
        description:
          'The unique ID of the HTML template used for the back of the postcard. Only filled out when the request contains a valid postcard template ID.',
      }),
    front_template_version_id: z
      .string()
      .regex(/^vrsn_[a-zA-Z0-9]+$/)
      .nullable()
      .meta({
        description:
          'The unique ID of the specific version of the HTML template used for the front of the postcard. Only filled out when the request contains a valid postcard template ID.',
      })
      .exactOptional(),
    back_template_version_id: z
      .string()
      .regex(/^vrsn_[a-zA-Z0-9]+$/)
      .nullable()
      .meta({
        description:
          'The unique ID of the specific version of the HTML template used for the back of the postcard. Only filled out when the request contains a valid postcard template ID.',
      })
      .exactOptional(),
    tracking_events: z
      .array(TrackingEventNormalSchema)
      .nullable()
      .meta({
        description:
          'An array of tracking_event objects ordered by ascending `time`. Will not be populated for postcards created in test mode.',
      })
      .exactOptional(),
    url: SignedLinkSchema,
    campaign_id: CampaignIdSchema.exactOptional(),
    use_type: PscUseTypeSchema.exactOptional(),
    fsc: z
      .boolean()
      .default(false)
      .meta({
        description:
          'This is in beta. Contact support@lob.com or your account contact to learn more. Not available for `4x6` or `A5` postcard sizes.',
      })
      .exactOptional(),
    status: StatusSchema.exactOptional(),
    failure_reason: FailureReasonSchema.nullable().exactOptional(),
    object: z
      .literal('postcard')
      .default('postcard')
      .meta({ description: 'Value is resource type.' })
      .exactOptional(),
  }),
)

export type Postcard = z.infer<typeof PostcardSchema>

export const PostcardDeletionSchema = z
  .object({ id: PscIdSchema.exactOptional(), deleted: DeletedSchema.exactOptional() })
  .meta({
    description:
      "Lob uses RESTful HTTP response codes to indicate success or failure of an API request. In general, 2xx indicates success, 4xx indicate an input error, and 5xx indicates an error on Lob's end.",
  })

export type PostcardDeletion = z.infer<typeof PostcardDeletionSchema>

export const PostcardEditableSchema = z.intersection(
  z.intersection(z.intersection(PostcardBaseSchema, InputToSchema), InputFromUsSchema),
  z
    .looseObject({
      front: PscFrontSchema,
      back: PscBackSchema,
      billing_group_id: BillingGroupIdSchema.exactOptional(),
      qr_code: QrCodeSchema.exactOptional(),
      use_type: PscUseTypeSchema,
      service_request_number: ServiceRequestNumberSchema.exactOptional(),
      fsc: z
        .boolean()
        .default(false)
        .meta({
          description:
            'This is in beta. Contact support@lob.com or your account contact to learn more. Not available for `4x6` or `A5` postcard sizes.',
        })
        .exactOptional(),
      print_speed: PrintSpeedSchema.exactOptional(),
    })
    .refine((val) => ['to'].every((key) => key in val)),
)

export type PostcardEditable = z.infer<typeof PostcardEditableSchema>

export const ScansSchema = z.object({
  ip_location: z.string().exactOptional(),
  scan_date: z.string().exactOptional(),
})

export type Scans = z.infer<typeof ScansSchema>

export const QrCodeScansSchema = z.object({
  resource_id: z
    .string()
    .meta({ description: 'Unique identifier for each mail piece.' })
    .exactOptional(),
  date_created: DateCreatedSchema.exactOptional(),
  number_of_scans: z
    .number()
    .meta({
      description: 'Number of times the QR Code associated with this mail piece was scanned.',
    })
    .exactOptional(),
  scans: z
    .array(ScansSchema)
    .meta({ description: 'Detailed scan information associated with each mail piece.' })
    .exactOptional(),
})

export type QrCodeScans = z.infer<typeof QrCodeScansSchema>

export const DomainResponseSchema = z.object({
  id: z.string().meta({ description: 'Unique identifier for a domain.' }).exactOptional(),
  domain: z.string().meta({ description: 'The registered domain/hostname.' }).exactOptional(),
  error_redirect_link: z
    .string()
    .meta({ description: 'URL to redirect customers if a short link is broken or inactive.' })
    .exactOptional(),
  status: z
    .enum(['configured', 'not_configured'])
    .meta({ description: 'The configuration status of the domain.' })
    .exactOptional(),
  created_at: z
    .string()
    .meta({ description: 'The date and time the domain was created.' })
    .exactOptional(),
  updated_at: z
    .string()
    .meta({ description: 'The date and time the domain was last updated.' })
    .exactOptional(),
})

export type DomainResponse = z.infer<typeof DomainResponseSchema>

export const DomainDeleteSchema = z.object({
  id: z.string().meta({ description: 'Unique identifier for a domain.' }).exactOptional(),
  deleted: z
    .boolean()
    .meta({ description: 'Only returned if the domain was successfully deleted.' })
    .exactOptional(),
})

export type DomainDelete = z.infer<typeof DomainDeleteSchema>

export const DomainsResponseSchema = z.intersection(
  ListSchema,
  z.object({
    data: z.array(DomainResponseSchema).meta({ description: 'List of domains.' }).exactOptional(),
  }),
)

export type DomainsResponse = z.infer<typeof DomainsResponseSchema>

export const DomainSchema = z.string().meta({ description: 'The registered domain/hostname.' })

export type Domain = z.infer<typeof DomainSchema>

export const ErrorRedirectLinkSchema = z
  .string()
  .meta({ description: 'URL to redirect customers if a short link is broken or inactive.' })

export type ErrorRedirectLink = z.infer<typeof ErrorRedirectLinkSchema>

export const DomainsSchema = z.object({
  domain: DomainSchema,
  error_redirect_link: ErrorRedirectLinkSchema.exactOptional(),
})

export type Domains = z.infer<typeof DomainsSchema>

export const RedirectLinkSchema = z.string().meta({ description: 'The original target URL.' })

export type RedirectLink = z.infer<typeof RedirectLinkSchema>

export const LinkResponseSchema = z.object({
  id: z.string().meta({ description: 'Unique identifier prefixed with `lnk_`.' }).exactOptional(),
  title: z.string().meta({ description: 'The title of the URL.' }).exactOptional(),
  domain_id: z
    .string()
    .meta({ description: 'A unique identifier for the registered domain.' })
    .exactOptional(),
  redirect_link: RedirectLinkSchema.exactOptional(),
  short_link: z
    .string()
    .meta({ description: 'The shortened URL for the associated original URL.' })
    .exactOptional(),
  metadata: MetadataSchema.exactOptional(),
  created_at: z
    .string()
    .meta({ description: 'The date and time the link was created.' })
    .exactOptional(),
  updated_at: z
    .string()
    .meta({ description: 'The date and time the link was last updated.' })
    .exactOptional(),
})

export type LinkResponse = z.infer<typeof LinkResponseSchema>

export const LinkDeleteResponseSchema = z.object({
  id: z.string().meta({ description: 'Unique identifier for a link.' }).exactOptional(),
  deleted: z
    .boolean()
    .meta({ description: 'Only returned if the link was successfully deleted.' })
    .exactOptional(),
})

export type LinkDeleteResponse = z.infer<typeof LinkDeleteResponseSchema>

export const LinkUpdateSchema = z.object({
  title: z.string().meta({ description: 'The title of the URL.' }).exactOptional(),
  redirect_link: RedirectLinkSchema,
  metadata: MetadataSchema.exactOptional(),
})

export type LinkUpdate = z.infer<typeof LinkUpdateSchema>

export const LinksResponseSchema = z.intersection(
  ListSchema,
  z.object({
    data: z.array(LinkResponseSchema).meta({ description: 'List of links' }).exactOptional(),
  }),
)

export type LinksResponse = z.infer<typeof LinksResponseSchema>

export const LinkSingleSchema = z.object({
  title: z.string().meta({ description: 'The title of the URL.' }).exactOptional(),
  redirect_link: RedirectLinkSchema,
  domain: z
    .string()
    .default('lob.st')
    .meta({ description: 'The registered domain to be used for the short URL.' })
    .exactOptional(),
  slug: z
    .string()
    .meta({
      description: 'The unique path for the shortened URL, if empty a unique path will be used.',
    })
    .exactOptional(),
  metadata: MetadataSchema.exactOptional(),
})

export type LinkSingle = z.infer<typeof LinkSingleSchema>

export const ResPrfIdSchema = z
  .string()
  .regex(/^res_prf_[a-zA-Z0-9]+$/)
  .meta({ description: 'Unique identifier prefixed with `res_prf_`.' })

export type ResPrfId = z.infer<typeof ResPrfIdSchema>

export const ResPrfResourceTypeSchema = z
  .enum(['postcard', 'letter', 'self_mailer'])
  .meta({ description: 'The type of resource to generate a proof for.' })

export type ResPrfResourceType = z.infer<typeof ResPrfResourceTypeSchema>

export const ResPrfStatusSchema = z
  .enum(['processing', 'completed', 'failed'])
  .meta({ description: 'The processing status of the resource proof.' })

export type ResPrfStatus = z.infer<typeof ResPrfStatusSchema>

export const IssueEntrySchema = z.object({
  code: z.string().meta({ description: 'A machine-readable error code.' }),
  message: z.string().meta({ description: 'A human-readable description of the issue.' }),
  urls: z
    .array(z.string())
    .meta({ description: 'Relevant URLs for more information.' })
    .exactOptional(),
})

export type IssueEntry = z.infer<typeof IssueEntrySchema>

export const ResourceProofBaseSchema = z.object({
  template_id: z
    .string()
    .nullable()
    .meta({ description: 'The template ID associated with the resource proof, if any.' })
    .exactOptional(),
  resource_type: ResPrfResourceTypeSchema.exactOptional(),
  status: ResPrfStatusSchema.exactOptional(),
  thumbnails: z
    .array(ThumbnailSchema)
    .meta({ description: 'Thumbnail images of the resource proof.' })
    .exactOptional(),
  url: z
    .string()
    .nullable()
    .meta({ description: 'A URL to the resource proof PDF.' })
    .exactOptional(),
  errors: z
    .array(IssueEntrySchema)
    .meta({ description: 'Errors encountered during processing.' })
    .exactOptional(),
})

export type ResourceProofBase = z.infer<typeof ResourceProofBaseSchema>

export const ResourceProofSchema = z.intersection(
  ResourceProofBaseSchema,
  z
    .looseObject({
      id: ResPrfIdSchema,
      date_created: DateCreatedSchema,
      date_modified: DateModifiedSchema,
      object: z.string().default('resource_proof').meta({ description: 'Value is resource type.' }),
    })
    .refine((val) =>
      ['resource_type', 'status', 'thumbnails', 'errors'].every((key) => key in val),
    ),
)

export type ResourceProof = z.infer<typeof ResourceProofSchema>

export const ResourceProofUpdatableSchema = z.object({
  template_id: z
    .string()
    .nullable()
    .meta({ description: 'The template ID to associate with the resource proof.' })
    .exactOptional(),
})

export type ResourceProofUpdatable = z.infer<typeof ResourceProofUpdatableSchema>

export const ResourceProofEditableSchema = z.discriminatedUnion('resource_type', [
  z.object({
    template_id: z
      .string()
      .nullable()
      .meta({ description: 'The template ID to associate with the resource proof.' })
      .exactOptional(),
    resource_type: z
      .literal('postcard')
      .meta({ description: 'The type of resource to generate a proof for.' })
      .exactOptional(),
    resource_parameters: PostcardResourceParametersSchema.exactOptional(),
  }),
  z.object({
    template_id: z
      .string()
      .nullable()
      .meta({ description: 'The template ID to associate with the resource proof.' })
      .exactOptional(),
    resource_type: z
      .literal('letter')
      .meta({ description: 'The type of resource to generate a proof for.' })
      .exactOptional(),
    resource_parameters: LetterResourceParametersSchema.exactOptional(),
  }),
  z.object({
    template_id: z
      .string()
      .nullable()
      .meta({ description: 'The template ID to associate with the resource proof.' })
      .exactOptional(),
    resource_type: z
      .literal('self_mailer')
      .meta({ description: 'The type of resource to generate a proof for.' })
      .exactOptional(),
    resource_parameters: SelfMailerResourceParametersSchema.exactOptional(),
  }),
])

export type ResourceProofEditable = z.infer<typeof ResourceProofEditableSchema>

export const SfmIdSchema = z
  .string()
  .regex(/^sfm_[a-zA-Z0-9]+$/)
  .meta({ description: 'Unique identifier prefixed with `sfm_`.' })

export type SfmId = z.infer<typeof SfmIdSchema>

export const SelfMailerBaseSchema = z.intersection(
  EditableSchema,
  z.object({ size: SelfMailerSizeSchema.exactOptional() }),
)

export type SelfMailerBase = z.infer<typeof SelfMailerBaseSchema>

export const SfmUseTypeSchema = z
  .enum(['marketing', 'operational'])
  .nullable()
  .meta({
    description:
      'The use type for each mailpiece. Can be one of marketing, operational, or null. Null use_type is only allowed if an account default use_type is selected in Account Settings. For more information on use_type, see our  [Help Center article](https://help.lob.com/print-and-mail/building-a-mail-strategy/managing-mail-settings/declaring-mail-use-type).',
  })

export type SfmUseType = z.infer<typeof SfmUseTypeSchema>

export const SelfMailerSchema = z.intersection(
  z.intersection(z.intersection(SelfMailerBaseSchema, GeneratedSchema), FromUsSchema),
  z.object({
    id: SfmIdSchema,
    outside_template_id: z
      .intersection(TmplIdSchema, z.string().nullable())
      .meta({
        description: 'The unique ID of the HTML template used for the outside of the self mailer.',
      })
      .exactOptional(),
    inside_template_id: z
      .intersection(TmplIdSchema, z.string().nullable())
      .meta({
        description: 'The unique ID of the HTML template used for the inside of the self mailer.',
      })
      .exactOptional(),
    outside_template_version_id: z
      .intersection(VrsnIdSchema, z.string().nullable())
      .meta({
        description:
          'The unique ID of the specific version of the HTML template used for the outside of the self mailer.',
      })
      .exactOptional(),
    inside_template_version_id: z
      .intersection(VrsnIdSchema, z.string().nullable())
      .meta({
        description:
          'The unique ID of the specific version of the HTML template used for the inside of the self mailer.',
      })
      .exactOptional(),
    object: z
      .literal('self_mailer')
      .default('self_mailer')
      .meta({ description: 'Value is resource type.' })
      .exactOptional(),
    tracking_events: z
      .array(TrackingEventCertifiedSchema)
      .meta({
        description:
          'An array of certified tracking events ordered by ascending `time`. Not populated in test mode.',
      })
      .exactOptional(),
    use_type: SfmUseTypeSchema,
    url: SignedLinkSchema,
    fsc: z
      .boolean()
      .default(false)
      .meta({
        description:
          'This is in beta. Contact support@lob.com or your account contact to learn more. Not available for `11x9_bifold` self-mailer size.',
      })
      .exactOptional(),
    status: StatusSchema.exactOptional(),
    campaign_id: CampaignIdSchema.exactOptional(),
    failure_reason: FailureReasonSchema.nullable().exactOptional(),
  }),
)

export type SelfMailer = z.infer<typeof SelfMailerSchema>

export const SelfMailerDeletionSchema = z
  .object({ id: SfmIdSchema.exactOptional(), deleted: DeletedSchema.exactOptional() })
  .meta({
    description:
      "Lob uses RESTful HTTP response codes to indicate success or failure of an API request. In general, 2xx indicates success, 4xx indicate an input error, and 5xx indicates an error on Lob's end.",
  })

export type SelfMailerDeletion = z.infer<typeof SelfMailerDeletionSchema>

export const SelfMailerEditableSchema = z.intersection(
  z.intersection(z.intersection(SelfMailerBaseSchema, InputToSchema), InputFromUsSchema),
  z
    .looseObject({
      inside: z
        .xor([HtmlStringSchema, TmplIdSchema, RemoteFileUrlSchema, LocalFilePathSchema])
        .meta({
          description:
            'The artwork to use as the inside of your self mailer.\n\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- PDF, PNG, and JPGs must be sized at 6"x18" at 300 DPI, while supplied HTML will be rendered to the specified `size`.\n- Be sure to leave room for address and postage information by following the templates provided here:\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/self_mailers/6x18_sfm_bifold_template.pdf" target="_blank">6x18 bifold template</a>\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/self_mailers/12x9_sfm_bifold_template.pdf" target="_blank">12x9 bifold template</a>\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/self_mailers/17_75x9_trifold_sfm_template.pdf" target="_blank">17.75x9 trifold template</a>\n\n\nSee [here](#section/HTML-Examples) for HTML examples.\n',
        }),
      outside: z
        .xor([HtmlStringSchema, TmplIdSchema, RemoteFileUrlSchema, LocalFilePathSchema])
        .meta({
          description:
            'The artwork to use as the outside of your self mailer.\n\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- PDF, PNG, and JPGs must be sized at 6"x18" at 300 DPI, while supplied HTML will be rendered to the specified `size`.\n\nSee [here](#section/HTML-Examples) for HTML examples.\n',
        }),
      billing_group_id: BillingGroupIdSchema.exactOptional(),
      qr_code: QrCodeSchema.exactOptional(),
      use_type: SfmUseTypeSchema,
      service_request_number: ServiceRequestNumberSchema.exactOptional(),
      fsc: z
        .boolean()
        .default(false)
        .meta({
          description:
            'This is in beta. Contact support@lob.com or your account contact to learn more. Not available for `11x9_bifold` self-mailer size.',
        })
        .exactOptional(),
      print_speed: PrintSpeedSchema.exactOptional(),
    })
    .refine((val) => ['to'].every((key) => key in val)),
)

export type SelfMailerEditable = z.infer<typeof SelfMailerEditableSchema>

export const SnapPackIdSchema = z
  .string()
  .regex(/^ord_[0-9a-f]{26}$/)
  .meta({ description: 'Unique identifier prefixed with `ord_`.' })

export type SnapPackId = z.infer<typeof SnapPackIdSchema>

export const SnapPackSizeSchema = z
  .literal('8.5x11')
  .default('8.5x11')
  .meta({ description: 'Specifies the size of the snap pack.' })

export type SnapPackSize = z.infer<typeof SnapPackSizeSchema>

export const SnapPackBaseSchema = z.intersection(
  EditableSchema,
  z.object({ size: SnapPackSizeSchema.exactOptional() }),
)

export type SnapPackBase = z.infer<typeof SnapPackBaseSchema>

export const SnapPackUseTypeSchema = z
  .enum(['marketing', 'operational'])
  .nullable()
  .meta({
    description:
      'The use type for each mailpiece. Can be one of marketing, operational, or null. Null use_type is only allowed if an account default use_type is selected in Account Settings. For more information on use_type, see our  [Help Center article](https://help.lob.com/print-and-mail/building-a-mail-strategy/managing-mail-settings/declaring-mail-use-type).',
  })

export type SnapPackUseType = z.infer<typeof SnapPackUseTypeSchema>

export const SnapPackSchema = z.intersection(
  z.intersection(z.intersection(SnapPackBaseSchema, GeneratedSchema), FromUsSchema),
  z.object({
    id: SnapPackIdSchema,
    outside_template_id: z
      .intersection(TmplIdSchema, z.string().nullable())
      .meta({
        description: 'The unique ID of the HTML template used for the outside of the snap pack.',
      })
      .exactOptional(),
    inside_template_id: z
      .intersection(TmplIdSchema, z.string().nullable())
      .meta({
        description: 'The unique ID of the HTML template used for the inside of the snap pack.',
      })
      .exactOptional(),
    outside_template_version_id: z
      .intersection(VrsnIdSchema, z.string().nullable())
      .meta({
        description:
          'The unique ID of the specific version of the HTML template used for the outside of the snap pack.',
      })
      .exactOptional(),
    inside_template_version_id: z
      .intersection(VrsnIdSchema, z.string().nullable())
      .meta({
        description:
          'The unique ID of the specific version of the HTML template used for the inside of the snap pack.',
      })
      .exactOptional(),
    object: z
      .literal('snap_pack')
      .default('snap_pack')
      .meta({ description: 'Value is resource type.' })
      .exactOptional(),
    tracking_events: z
      .array(TrackingEventNormalSchema)
      .meta({
        description:
          'An array of tracking events ordered by ascending `time`. Not populated in test mode.',
      })
      .exactOptional(),
    use_type: SnapPackUseTypeSchema,
    url: SignedLinkSchema,
    fsc: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Contact support@lob.com or your account contact to learn more. Not available for snap_pack currently.',
      })
      .exactOptional(),
    status: StatusSchema.exactOptional(),
    campaign_id: CampaignIdSchema.exactOptional(),
    failure_reason: FailureReasonSchema.nullable().exactOptional(),
    color: ColorSchema.exactOptional(),
  }),
)

export type SnapPack = z.infer<typeof SnapPackSchema>

export const SnapPackDeletionSchema = z
  .object({ id: SnapPackIdSchema.exactOptional(), deleted: DeletedSchema.exactOptional() })
  .meta({
    description:
      "Lob uses RESTful HTTP response codes to indicate success or failure of an API request. In general, 2xx indicates success, 4xx indicate an input error, and 5xx indicates an error on Lob's end.",
  })

export type SnapPackDeletion = z.infer<typeof SnapPackDeletionSchema>

export const SnapPackEditableSchema = z.intersection(
  z.intersection(z.intersection(SnapPackBaseSchema, InputToSchema), InputFromUsSchema),
  z
    .looseObject({
      inside: z
        .xor([HtmlStringSchema, TmplIdSchema, RemoteFileUrlSchema, LocalFilePathSchema])
        .meta({
          description:
            'The artwork to use as the inside of your snap pack.\n\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- PDF, PNG, and JPGs must be sized at 8.5"x11" at 300 DPI, while supplied HTML will be rendered to the specified `size`.\n- Be sure to leave room for address and postage information by following the template provided here:\n  - <a href="https://s3.us-west-2.amazonaws.com/public.lob.com/assets/8.5x11_Snappack_template_address.pdf" target="_blank">8.5x11 snap pack template</a>\n\n\nSee [here](#section/HTML-Examples) for HTML examples.\n',
        }),
      outside: z
        .xor([HtmlStringSchema, TmplIdSchema, RemoteFileUrlSchema, LocalFilePathSchema])
        .meta({
          description:
            'The artwork to use as the outside of your snap pack.\n\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- PDF, PNG, and JPGs must be sized at 6"x18" at 300 DPI, while supplied HTML will be rendered to the specified `size`.\n\nSee [here](#section/HTML-Examples) for HTML examples.\n',
        }),
      billing_group_id: BillingGroupIdSchema.exactOptional(),
      use_type: SnapPackUseTypeSchema,
      color: ColorSchema.default(false).exactOptional(),
      qr_code: QrCodeSchema.exactOptional(),
      print_speed: PrintSpeedSchema.exactOptional(),
    })
    .refine((val) => ['to'].every((key) => key in val)),
)

export type SnapPackEditable = z.infer<typeof SnapPackEditableSchema>

export const TemplateHtmlSchema = z
  .string()
  .max(100000)
  .meta({
    description:
      'An HTML string of less than 100,000 characters to be used as the `published_version` of this template. See [here](#section/HTML-Examples) for guidance on designing HTML templates. Please see endpoint specific documentation for any other product-specific HTML details:\n- [Postcards](#operation/postcard_create) - `front` and `back`\n- [Self Mailers](#operation/self_mailer_create) - `inside` and `outside`\n- [Letters](#operation/letter_create) - `file`\n- [Checks](#operation/check_create) - `check_bottom` and `attachment`\n- [Cards](#operation/card_create) - `front` and `back`\n\nIf there is a syntax error with your variable names within your HTML, then an error will be thrown, e.g. using a `{{#users}}` opening tag without the corresponding closing tag `{{/users}}`.\n',
  })

export type TemplateHtml = z.infer<typeof TemplateHtmlSchema>

export const EngineSchema = z
  .enum(['legacy', 'handlebars'])
  .nullable()
  .default('legacy')
  .meta({
    description:
      "The engine used to combine HTML template with merge variables.\n  * `legacy` - Lob's original engine\n  * `handlebars`\n",
  })

export type Engine = z.infer<typeof EngineSchema>

export const TemplateRequiredVarsSchema = z
  .array(z.string())
  .meta({
    description:
      'An array of required variables to be used in a template. Only available for `handlebars` templates.\n',
  })

export type TemplateRequiredVars = z.infer<typeof TemplateRequiredVarsSchema>

export const TemplateVersionWritableSchema = z.object({
  description: ResourceDescriptionSchema.exactOptional(),
  html: TemplateHtmlSchema,
  engine: EngineSchema.exactOptional(),
  required_vars: TemplateRequiredVarsSchema.exactOptional(),
})

export type TemplateVersionWritable = z.infer<typeof TemplateVersionWritableSchema>

export const TemplateVersionSchema = z.intersection(
  z.intersection(TemplateVersionWritableSchema, LobBaseSchema),
  z.object({
    id: VrsnIdSchema,
    suggest_json_editor: z
      .boolean()
      .meta({ description: 'Used by frontend, true if the template uses advanced features.\n' })
      .exactOptional(),
    merge_variables: z
      .object({})
      .meta({
        description:
          "Object representing the keys of every merge variable present in the template. It has one key named 'keys', and its value is an array of strings.\n",
      })
      .exactOptional(),
    object: z
      .literal('version')
      .default('version')
      .meta({ description: 'Value is resource type.' })
      .exactOptional(),
  }),
)

export type TemplateVersion = z.infer<typeof TemplateVersionSchema>

export const TemplateVersionUpdatableSchema = z.object({
  description: ResourceDescriptionSchema.exactOptional(),
  engine: EngineSchema.exactOptional(),
  required_vars: TemplateRequiredVarsSchema.exactOptional(),
})

export type TemplateVersionUpdatable = z.infer<typeof TemplateVersionUpdatableSchema>

export const TemplateVersionDeletionSchema = z
  .object({ id: VrsnIdSchema.exactOptional(), deleted: DeletedSchema.exactOptional() })
  .meta({
    description:
      "Lob uses RESTful HTTP response codes to indicate success or failure of an API request. In general, 2xx indicates success, 4xx indicate an input error, and 5xx indicates an error on Lob's end.",
  })

export type TemplateVersionDeletion = z.infer<typeof TemplateVersionDeletionSchema>

export const TemplateSchema = z.object({
  description: ResourceDescriptionSchema.exactOptional(),
  id: TmplIdSchema,
  versions: z
    .array(TemplateVersionSchema)
    .meta({
      description:
        'An array of all non-deleted [version objects](#tag/Template-Versions) associated with the template.',
    }),
  published_version: z.intersection(
    z
      .any()
      .meta({
        description:
          "The template's currently published version. This version will be used in any Print & Mail API requests that reference the specified template.",
      }),
    TemplateVersionSchema,
  ),
  object: z
    .literal('template')
    .default('template')
    .meta({ description: 'Value is resource type.' })
    .exactOptional(),
  metadata: MetadataSchema.exactOptional(),
  date_created: DateCreatedSchema.exactOptional(),
  date_modified: DateModifiedSchema.exactOptional(),
  deleted: DeletedSchema.exactOptional(),
})

export type Template = z.infer<typeof TemplateSchema>

export const TemplateUpdateSchema = z.object({
  description: ResourceDescriptionSchema.exactOptional(),
  published_version: z
    .intersection(
      z
        .string()
        .meta({
          description:
            "The ID of the published version of a template you'd like to update. The published version is the one that will be used in any Print & Mail API requests that reference the specified template. Will err if the referenced `published_version` has been deleted or does not exist.",
        }),
      VrsnIdSchema,
    )
    .exactOptional(),
})

export type TemplateUpdate = z.infer<typeof TemplateUpdateSchema>

export const TemplateDeletionSchema = z
  .object({ id: TmplIdSchema.exactOptional(), deleted: DeletedSchema.exactOptional() })
  .meta({
    description:
      "Lob uses RESTful HTTP response codes to indicate success or failure of an API request. In general, 2xx indicates success, 4xx indicate an input error, and 5xx indicates an error on Lob's end.",
  })

export type TemplateDeletion = z.infer<typeof TemplateDeletionSchema>

export const TemplateWritableSchema = z.object({
  description: ResourceDescriptionSchema.exactOptional(),
  html: TemplateHtmlSchema,
  metadata: MetadataSchema.exactOptional(),
  engine: EngineSchema.exactOptional(),
  required_vars: TemplateRequiredVarsSchema.exactOptional(),
})

export type TemplateWritable = z.infer<typeof TemplateWritableSchema>

export const UploadUpdatableSchema = z.object({
  originalFilename: z
    .string()
    .meta({ description: 'Original filename provided when the upload is created.' })
    .exactOptional(),
  requiredAddressColumnMapping: RequiredAddressColumnMappingSchema.exactOptional(),
  optionalAddressColumnMapping: OptionalAddressColumnMappingSchema.exactOptional(),
  metadata: UploadsMetadataSchema.exactOptional(),
  mergeVariableColumnMapping: MergeVariableColumnMappingSchema.exactOptional(),
})

export type UploadUpdatable = z.infer<typeof UploadUpdatableSchema>

export const UploadFileSchema = z.object({
  message: z.literal('File uploaded successfully').default('File uploaded successfully'),
  filename: z.string(),
})

export type UploadFile = z.infer<typeof UploadFileSchema>

export const UploadCreateExportSchema = z.object({
  message: z.literal('Export is processing').default('Export is processing'),
  exportId: z.string().meta({ examples: ['ex_2dafd758ed3da9c43'] }),
})

export type UploadCreateExport = z.infer<typeof UploadCreateExportSchema>

export const ExIdSchema = z
  .string()
  .regex(/^ex_[a-zA-Z0-9]+$/)
  .meta({ description: 'Unique identifier prefixed with `ex_`.' })

export type ExId = z.infer<typeof ExIdSchema>

export const UsAutocompletionsWritableSchema = z.object({
  address_prefix: z
    .string()
    .meta({ description: 'Only accepts numbers and street names in an alphanumeric format.\n' }),
  city: z
    .string()
    .meta({
      description:
        'An optional city input used to filter suggestions. Case insensitive and does not match partial abbreviations.\n',
    })
    .exactOptional(),
  state: z
    .string()
    .meta({
      description:
        'An optional state input used to filter suggestions. Case insensitive and does not match partial abbreviations.\n',
    })
    .exactOptional(),
  zip_code: z
    .string()
    .meta({
      description:
        'An optional ZIP Code input used to filter suggestions. Matches partial entries.\n',
    })
    .exactOptional(),
  geo_ip_sort: z
    .boolean()
    .meta({
      description:
        'If `true`, sort suggestions by proximity to the IP set in the `X-Forwarded-For` header.\n',
    })
    .exactOptional(),
})

export type UsAutocompletionsWritable = z.infer<typeof UsAutocompletionsWritableSchema>

export const UsAutoIdSchema = z
  .string()
  .regex(/^us_auto_[a-zA-Z0-9]+$/)
  .meta({ description: 'Unique identifier prefixed with `us_auto_`.' })

export type UsAutoId = z.infer<typeof UsAutoIdSchema>

export const SuggestionsSchema = z.object({
  primary_line: z
    .string()
    .meta({
      description:
        'The primary delivery line (usually the street address) of the address.\nCombination of the following applicable `components` (primary number &\nsecondary information may be missing or inaccurate):\n* `primary_number`\n* `street_predirection`\n* `street_name`\n* `street_suffix`\n* `street_postdirection`\n* `secondary_designator`\n* `secondary_number`\n* `pmb_designator`\n* `pmb_number`\n',
    }),
  city: CitySchema,
  state: StateSchema,
  zip_code: z.intersection(
    z
      .any()
      .meta({
        description:
          'Must be formatted as a US ZIP or ZIP+4 (e.g. `94107`, `941072282`, `94107-2282`).\n',
      }),
    ZipCodeSchema,
  ),
  object: z
    .literal('us_autocompletion')
    .default('us_autocompletion')
    .meta({ description: 'Value is resource type.' })
    .exactOptional(),
})

export type Suggestions = z.infer<typeof SuggestionsSchema>

export const UsAutocompletionsSchema = z.object({
  id: UsAutoIdSchema.exactOptional(),
  suggestions: z
    .array(SuggestionsSchema)
    .min(0)
    .max(10)
    .meta({ description: 'An array of objects representing suggested addresses.\n' })
    .exactOptional(),
  object: z
    .literal('us_autocompletion')
    .default('us_autocompletion')
    .meta({ description: 'Value is resource type.' })
    .exactOptional(),
})

export type UsAutocompletions = z.infer<typeof UsAutocompletionsSchema>

export const LocationSchema = z.object({
  latitude: z
    .float32()
    .min(-90)
    .max(90)
    .nullable()
    .meta({
      description:
        'A positive or negative decimal indicating the geographic latitude of the address, specifying the north-to-south position of a location. This should be input with `longitude` to pinpoint locations on a map.\n',
    }),
  longitude: z
    .float32()
    .min(-180)
    .max(180)
    .nullable()
    .meta({
      description:
        'A positive or negative decimal indicating the geographic longitude of the address, specifying the north-to-south position of a location. This should be input with `latitude` to pinpoint locations on a map.\n',
    }),
})

export type Location = z.infer<typeof LocationSchema>

export const ReverseGeocodeIdSchema = z
  .string()
  .regex(/^us_reverse_geocode_[a-zA-Z0-9_]+$/)
  .meta({ description: 'Unique identifier prefixed with `us_reverse_geocode_`.' })

export type ReverseGeocodeId = z.infer<typeof ReverseGeocodeIdSchema>

export const ComponentsSchema = z
  .object({
    zip_code: z
      .string()
      .regex(/^\d{5}$/)
      .meta({ description: 'The 5-digit ZIP code' }),
    zip_code_plus_4: z.intersection(
      z.any().meta({ description: 'A 4-digit ZIP add-on code' }),
      ZipCodePlus4Schema,
    ),
  })
  .meta({
    description:
      'A nested object containing a breakdown of each component of a reverse geocoded response.',
  })

export type Components = z.infer<typeof ComponentsSchema>

export const LocationAnalysisSchema = z
  .object({
    latitude: z
      .float32()
      .min(-90)
      .max(90)
      .nullable()
      .meta({
        description:
          'A positive or negative decimal indicating the geographic latitude of the address, specifying the north-to-south position of a location. This should be used with `longitude` to pinpoint locations on a map. Will not be returned for undeliverable addresses or military addresses (state is `AA`, `AE`, or `AP`).\n',
      }),
    longitude: z
      .float32()
      .min(-180)
      .max(180)
      .nullable()
      .meta({
        description:
          'A positive or negative decimal indicating the geographic longitude of the address, specifying the north-to-south position of a location. This should be used with `latitude` to pinpoint locations on a map. Will not be returned for undeliverable addresses or military addresses (state is `AA`, `AE`, or `AP`).\n',
      }),
    distance: z
      .float32()
      .meta({
        description: 'The distance from the input location to this exact zip code in miles.\n',
      }),
  })
  .meta({
    description:
      'A nested object containing a breakdown of the analysis of a reverse geocoded location.',
  })

export type LocationAnalysis = z.infer<typeof LocationAnalysisSchema>

export const AddressesSchema = z.object({
  components: ComponentsSchema.exactOptional(),
  location_analysis: LocationAnalysisSchema.exactOptional(),
})

export type Addresses = z.infer<typeof AddressesSchema>

export const ReverseGeocodeSchema = z.object({
  id: ReverseGeocodeIdSchema.exactOptional(),
  addresses: z.array(AddressesSchema).meta({ description: 'list of addresses\n' }).exactOptional(),
  object: z
    .literal('us_reverse_geocode_lookup')
    .default('us_reverse_geocode_lookup')
    .meta({ description: 'Value is resource type.' })
    .exactOptional(),
})

export type ReverseGeocode = z.infer<typeof ReverseGeocodeSchema>

export const SingleLineAddressSchema = z.object({
  address: z
    .string()
    .max(500)
    .meta({
      description:
        'The entire address in one string (e.g., "210 King Street 94107"). _Does not support a recipient and will error when other payload parameters are provided._\n',
    }),
})

export type SingleLineAddress = z.infer<typeof SingleLineAddressSchema>

export const UsVerificationsWritableSchema = z.xor([
  MultipleComponentsSchema,
  SingleLineAddressSchema,
])

export type UsVerificationsWritable = z.infer<typeof UsVerificationsWritableSchema>

export const Zip5Schema = z.object({
  zip_code: z
    .string()
    .regex(/^\d{5}$/)
    .meta({ description: 'A 5-digit ZIP code.', examples: ['94107'] }),
})

export type Zip5 = z.infer<typeof Zip5Schema>

export const ZipIdSchema = z
  .string()
  .regex(/^us_zip_[a-zA-Z0-9]+$/)
  .meta({ description: 'Unique identifier prefixed with `us_zip_`.' })

export type ZipId = z.infer<typeof ZipIdSchema>

export const ZipLookupCitySchema = z.object({
  city: CitySchema,
  state: StateSchema,
  county: CountySchema,
  county_fips: CountyFipsSchema,
  preferred: z
    .boolean()
    .meta({
      description:
        'Indicates whether or not the city is the <a href="https://en.wikipedia.org/wiki/ZIP_Code#ZIP_Codes_and_previous_zoning_lines" target="_blank">USPS default city</a> (preferred city) of a ZIP code. There is only one preferred city per ZIP code, which will always be in position 0 in the array of cities.\n',
      examples: [true],
    }),
})

export type ZipLookupCity = z.infer<typeof ZipLookupCitySchema>

export const ZipSchema = z.intersection(
  Zip5Schema,
  z.object({
    id: ZipIdSchema,
    cities: z
      .array(ZipLookupCitySchema)
      .meta({
        description:
          'An array of city objects containing valid cities for the `zip_code`. Multiple cities will be returned if more than one city is associated with the input ZIP code.\n',
      }),
    zip_code_type: ZipCodeTypeSchema,
    object: z
      .literal('us_zip_lookup')
      .default('us_zip_lookup')
      .meta({ description: 'Value is resource type.' }),
  }),
)

export type Zip = z.infer<typeof ZipSchema>

export const PostcardTypesSchema = z
  .enum([
    'postcard.created',
    'postcard.rejected',
    'postcard.rendered_pdf',
    'postcard.rendered_thumbnails',
    'postcard.deleted',
    'postcard.delivered',
    'postcard.failed',
    'postcard.mailed',
    'postcard.in_transit',
    'postcard.in_local_area',
    'postcard.international_exit',
    'postcard.processed_for_delivery',
    'postcard.re-routed',
    'postcard.returned_to_sender',
    'postcard.viewed',
  ])
  .meta({ description: 'Unique identifier referring to status of postcard' })

export type PostcardTypes = z.infer<typeof PostcardTypesSchema>

export const SelfMailerTypesSchema = z
  .enum([
    'self_mailer.created',
    'self_mailer.rejected',
    'self_mailer.rendered_pdf',
    'self_mailer.rendered_thumbnails',
    'self_mailer.deleted',
    'self_mailer.delivered',
    'self_mailer.failed',
    'self_mailer.mailed',
    'self_mailer.in_transit',
    'self_mailer.in_local_area',
    'self_mailer.international_exit',
    'self_mailer.processed_for_delivery',
    'self_mailer.re-routed',
    'self_mailer.returned_to_sender',
    'self_mailer.viewed',
  ])
  .meta({ description: 'Unique identifier referring to status of self mailer' })

export type SelfMailerTypes = z.infer<typeof SelfMailerTypesSchema>

export const LetterTypesSchema = z
  .enum([
    'letter.created',
    'letter.rejected',
    'letter.rendered_pdf',
    'letter.rendered_thumbnails',
    'letter.deleted',
    'letter.delivered',
    'letter.failed',
    'letter.mailed',
    'letter.in_transit',
    'letter.in_local_area',
    'letter.international_exit',
    'letter.processed_for_delivery',
    'letter.re-routed',
    'letter.returned_to_sender',
    'letter.certified.mailed',
    'letter.certified.in_transit',
    'letter.certified.in_local_area',
    'letter.certified.processed_for_delivery',
    'letter.certified.re-routed',
    'letter.certified.returned_to_sender',
    'letter.certified.delivered',
    'letter.certified.pickup_available',
    'letter.certified.issue',
    'letter.return_envelope.created',
    'letter.return_envelope.delivered',
    'letter.return_envelope.in_transit',
    'letter.return_envelope.in_local_area',
    'letter.return_envelope.international_exit',
    'letter.return_envelope.processed_for_delivery',
    'letter.return_envelope.re_routed',
    'letter.return_envelope.returned_to_sender',
    'letter.viewed',
  ])
  .meta({ description: 'Unique identifier referring to status of letter' })

export type LetterTypes = z.infer<typeof LetterTypesSchema>

export const CheckTypesSchema = z
  .enum([
    'check.created',
    'check.rejected',
    'check.rendered_pdf',
    'check.rendered_thumbnails',
    'check.deleted',
    'check.delivered',
    'check.failed',
    'check.mailed',
    'check.in_transit',
    'check.in_local_area',
    'check.international_exit',
    'check.processed_for_delivery',
    'check.re-routed',
    'check.returned_to_sender',
  ])
  .meta({ description: 'Unique identifier referring to status of check' })

export type CheckTypes = z.infer<typeof CheckTypesSchema>

export const AddressTypesSchema = z
  .enum(['address.created', 'address.deleted'])
  .meta({ description: 'Unique identifier referring to status of address' })

export type AddressTypes = z.infer<typeof AddressTypesSchema>

export const BankAccountTypesSchema = z
  .enum(['bank_account.created', 'bank_account.deleted', 'bank_account.verified'])
  .meta({ description: 'Unique identifier referring to status of bank account' })

export type BankAccountTypes = z.infer<typeof BankAccountTypesSchema>

export const EventTypeSchema = z.object({
  id: z.xor([
    PostcardTypesSchema,
    SelfMailerTypesSchema,
    LetterTypesSchema,
    CheckTypesSchema,
    AddressTypesSchema,
    BankAccountTypesSchema,
  ]),
  enabled_for_test: z
    .boolean()
    .meta({
      description:
        'Value is `true` if the event type is enabled in both the test and live environments and `false` if it is only enabled in the live environment.',
    }),
  resource: z.enum([
    'postcards',
    'self mailers',
    'letters',
    'checks',
    'addresses',
    'bank accounts',
  ]),
  object: z
    .literal('event_type')
    .default('event_type')
    .meta({ description: 'Value is resource type.' }),
})

export type EventType = z.infer<typeof EventTypeSchema>

export const EventsSchema = z.object({
  id: z
    .string()
    .regex(/^evt_[a-zA-Z0-9_]+$/)
    .meta({ description: 'Unique identifier prefixed with `evt_`.' }),
  body: z
    .object({})
    .meta({
      description:
        'The body of the associated resource as they were at the time of the event, i.e. the [postcard object](#operation/postcard_retrieve), [the letter object](#operation/letter_retrieve), [the check object](#operation/check_retrieve), [the address object](#operation/address_retrieve), or [the bank account object](#operation/bank_account_retrieve). For `.deleted` events, the body matches the response for the corresponding delete endpoint for that resource (e.g. the [postcard delete response](#operation/postcard_delete)).',
    }),
  reference_id: z
    .string()
    .meta({ description: 'Unique identifier of the related resource for the event.' }),
  event_type: EventTypeSchema,
  date_created: DateCreatedSchema,
  object: z.literal('event').default('event').meta({ description: 'Value is resource type.' }),
})

export type Events = z.infer<typeof EventsSchema>

export const LimitParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int().min(1).max(100),
  )
  .default(10)
  .meta({ examples: [10] })
export const BeforeAfterParamsSchema = z.intersection(
  z.object({
    before: z
      .string()
      .meta({
        description:
          'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
      })
      .exactOptional(),
    after: z
      .string()
      .meta({
        description:
          'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
      })
      .exactOptional(),
  }),
  z.union([z.any(), z.any()]),
)
export const IncludeParamsSchema = z.preprocess(
  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
  z.array(z.string()),
)
export const DateCreatedParamsSchema = DateFilterSchema
export const MetadataParamsSchema = MetadataSchema
export const OffsetParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  )
  .default(0)
export const DateModifiedParamsSchema = DateFilterSchema
export const SendDateParamsSchema = SendDateSchema
export const MailTypeParamsSchema = MailTypeSchema
export const SortByParamsSchema = z.intersection(
  z.object({
    date_created: z.enum(['asc', 'desc']).exactOptional(),
    send_date: z.enum(['asc', 'desc']).exactOptional(),
  }),
  z.union([z.any(), z.any()]),
)
export const CampaignIdParamsSchema = CampaignIdSchema
export const StatusParamsSchema = StatusSchema
export const IdemHeaderParamsSchema = z
  .string()
  .max(256)
  .meta({ examples: ['026e7634-24d7-486c-a0bb-4a17fd0eebc5'] })
export const IdemQueryParamsSchema = z
  .string()
  .max(256)
  .meta({ examples: ['026e7634-24d7-486c-a0bb-4a17fd0eebc5'] })
export const LangSpecParamsSchema = z.enum(['native', 'match'])
export const ScheduledParamsSchema = z.stringbool()
export const LobVersionParamsSchema = z
  .string()
  .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
  .meta({ examples: ['2024-01-01'] })

export const RatelimitLimitHeaderSchema = z.int().meta({ examples: [150] })
export const RatelimitRemainingHeaderSchema = z.int().meta({ examples: [100] })
export const RatelimitResetHeaderSchema = z.int().meta({ examples: [1528749846] })

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }

export const _404Response = {
  description: 'Error',
  content: {
    'application/json': {
      schema: ErrorSchema,
      example: {
        error: {
          code: 'not_found',
          message: 'informed delivery campaign not found',
          status_code: 404,
        },
      },
    },
  },
}
export const AddressErrorResponse = {
  description: 'Error',
  content: {
    'application/json': {
      schema: ErrorSchema,
      example: { error: { code: 'not_found', message: 'address not found', status_code: 404 } },
    },
  },
}
export const AllAddressesResponse = {
  description:
    'A dictionary with a data property that contains an array of up to `limit` addresses. Each entry in the array is a separate address object. The previous and next page of address entries can be retrieved by calling the endpoint contained in the `previous_url` and `next_url` fields in the API response respectively.<br>If no more addresses are available beyond the current set of returned results, the `next_url` field will be empty.',
  content: {
    'application/json': {
      schema: z.intersection(
        ListSchema,
        z.object({
          data: z.array(AddressSchema).meta({ description: 'list of addresses' }).exactOptional(),
        }),
      ),
      example: {
        data: [
          {
            id: 'adr_e68217bd744d65c8',
            description: 'Harry - Office',
            name: 'HARRY ZHANG',
            company: 'LOB',
            phone: '5555555555',
            email: 'harry@lob.com',
            address_line1: '210 KING ST STE 6100',
            address_line2: null,
            address_city: 'SAN FRANCISCO',
            address_state: 'CA',
            address_zip: '94107-1741',
            address_country: 'UNITED STATES',
            metadata: {},
            date_created: '2019-08-12T00:16:00.361Z',
            date_modified: '2019-08-12T00:16:00.361Z',
            object: 'address',
          },
          {
            id: 'adr_asdi2y3riuasasoi',
            description: 'Harry - Office',
            name: 'Harry Zhang',
            company: 'Lob',
            phone: '5555555555',
            email: 'harry@lob.com',
            metadata: {},
            address_line1: '370 WATER ST',
            address_line2: '',
            address_city: 'SUMMERSIDE',
            address_state: 'PRINCE EDWARD ISLAND',
            address_zip: 'C1N 1C4',
            address_country: 'CANADA',
            date_created: '2019-09-20T00:14:00.361Z',
            date_modified: '2019-09-20T00:14:00.361Z',
            object: 'address',
          },
        ],
        object: 'list',
        next_url:
          'https://api.lob.com/v1/addresses?limit=2&after=eyJkYXRlT2Zmc2V0IjoiMjAxOS0wOC0wN1QyMTo1OTo0Ni43NjRaIiwiaWRPZmZzZXQiOiJhZHJfODMwYmYwZWFiZGFhYTQwOSJ9',
        previous_url: null,
        count: 2,
      },
    },
  },
}
export const PostAddressResponse = {
  description: 'Echos the writable fields of a newly created address object.',
  headers: {
    'ratelimit-limit': { $ref: '#/components/headers/ratelimit-limit' },
    'ratelimit-remaining': { $ref: '#/components/headers/ratelimit-remaining' },
    'ratelimit-reset': { $ref: '#/components/headers/ratelimit-reset' },
  },
  content: {
    'application/json': {
      schema: AddressSchema,
      examples: {
        full_us: {
          value: {
            id: 'adr_d3489cd64c791ab5',
            description: 'Harry - Office',
            name: 'HARRY ZHANG',
            company: 'LOB',
            phone: '5555555555',
            email: 'harry@lob.com',
            address_line1: '210 KING ST STE 6100',
            address_city: 'SAN FRANCISCO',
            address_state: 'CA',
            address_zip: '94107',
            address_country: 'UNITED STATES',
            metadata: {},
            date_created: '2017-09-05T17:47:53.767Z',
            date_modified: '2017-09-05T17:47:53.767Z',
            object: 'address',
          },
        },
        full_intl: {
          value: {
            id: 'adr_b9f49f464c836203',
            description: 'Harry - Office',
            name: 'HARRY ZHANG',
            company: 'LOB',
            phone: '5555555555',
            email: 'harry@lob.com',
            address_line1: '370 WATER ST',
            address_city: 'SUMMERSIDE',
            address_state: 'PRINCE EDWARD ISLAND',
            address_zip: 'C1N 1C4',
            address_country: 'CANADA',
            metadata: {},
            date_created: '2021-11-29T20:55:46.843Z',
            date_modified: '2021-11-29T20:56:46.843Z',
            object: 'address',
          },
        },
        ncoa_us_live: {
          value: {
            id: 'adr_d3489cd64c791ab5',
            description: 'Harry - Office',
            name: 'HARRY ZHANG',
            company: 'LOB',
            phone: '5555555555',
            email: 'harry@lob.com',
            address_line1: '████',
            address_line2: '████',
            address_city: 'SAN FRANCISCO',
            address_state: 'CA',
            address_zip: '94107',
            address_country: 'UNITED STATES',
            metadata: {},
            date_created: '2017-09-05T17:47:53.767Z',
            date_modified: '2017-09-05T17:47:53.767Z',
            recipient_moved: true,
            inline: false,
            object: 'address',
          },
        },
        ncoa_us_test: {
          value: {
            id: 'adr_e463565030210e12',
            description: null,
            name: 'TEST KEYS DO NOT VERIFY ADDRESSES',
            company: null,
            phone: null,
            email: null,
            address_line1: '████',
            address_line2: '████',
            address_city: 'SAN FRANCISCO',
            address_state: 'CA',
            address_zip: '94107',
            address_country: 'UNITED STATES',
            metadata: {},
            date_created: '2019-12-05T19:39:19.932Z',
            date_modified: '2019-12-05T19:39:19.932Z',
            recipient_moved: true,
            inline: false,
            object: 'address',
          },
        },
      },
    },
  },
}
export const AddressResponse = {
  description: 'Returns an address object if a valid identifier was provided.',
  content: { 'application/json': { schema: AddressSchema } },
}
export const AddressDeletedResponse = {
  description: 'Deleted',
  content: {
    'application/json': {
      schema: AddressDeletionSchema,
      example: { id: 'adr_123456789', deleted: true },
    },
  },
}
export const BankAccountErrorResponse = {
  description: 'Error',
  content: {
    'application/json': {
      schema: ErrorSchema,
      example: {
        error: { code: 'invalid', message: 'routing_number is required', status_code: 422 },
      },
    },
  },
}
export const PostBankAccountResponse = {
  description: 'Returns a bank_account object',
  headers: {
    'ratelimit-limit': { $ref: '#/components/headers/ratelimit-limit' },
    'ratelimit-remaining': { $ref: '#/components/headers/ratelimit-remaining' },
    'ratelimit-reset': { $ref: '#/components/headers/ratelimit-reset' },
  },
  content: { $ref: '#/components/mediaTypes/bank_account' },
}
export const BankAccountDeletedResponse = {
  description: 'Deleted',
  content: {
    'application/json': {
      schema: BankDeletionSchema,
      example: { id: 'bank_123456789', deleted: true },
    },
  },
}
export const AllBankAccountsResponse = {
  description:
    'A dictionary with a data property that contains an array of up to `limit` bank_accounts. Each entry in the array is a separate bank_account. The previous and next page of bank_accounts can be retrieved by calling the endpoint contained in the `previous_url` and `next_url` fields in the API response respectively.<br>If no more bank_accounts are available beyond the current set of returned results, the `next_url` field will be empty.',
  content: {
    'application/json': {
      schema: z.intersection(
        ListSchema,
        z.object({
          data: z
            .array(BankAccountSchema)
            .meta({ description: 'list of bank_accounts' })
            .exactOptional(),
        }),
      ),
      example: {
        data: [
          {
            id: 'bank_0e3fb07eba0b35b',
            signature_url:
              'https://lob-assets.com/letters/asd_asdfghjklqwertyu.pdf?version=45&expires=1234567890&signature=a',
            description: 'Example bank account',
            metadata: {},
            routing_number: '122100024',
            account_number: '1234564789',
            account_type: 'company',
            signatory: 'John Doe',
            bank_name: 'JPMORGAN CHASE BANK, NA',
            verified: true,
            date_created: '2019-03-30T13:13:22.200Z',
            date_modified: '2019-03-30T13:13:23.385Z',
            object: 'bank_account',
          },
          {
            id: 'bank_eba93f7de3c02d9',
            description: 'Example bank account',
            metadata: {},
            routing_number: '122100024',
            account_number: '1234564789',
            account_type: 'company',
            signatory: 'John Doe',
            bank_name: 'JPMORGAN CHASE BANK, NA',
            verified: true,
            date_created: '2019-03-30T13:11:06.809Z',
            date_modified: '2019-03-30T13:11:07.872Z',
            object: 'bank_account',
          },
        ],
        object: 'list',
        next_url:
          'https://api.lob.com/v1/bank_accounts?limit=2&after=eyJkYXRlT2Zmc2V0IjoiMjAxOS0wMy0zMFQxMzoxMTowNi44MDlaIiwiaWRPZmZzZXQiOiJiYW5rX2ViYTkzZjdkZTNjMDJkOSJ9',
        previous_url: null,
        count: 2,
      },
    },
  },
}
export const BillingGroupListErrorResponse = {
  description: 'Error',
  content: {
    'application/json': {
      schema: ErrorSchema,
      example: {
        error: { code: 'not_found', message: 'billing_group not found', status_code: 404 },
      },
    },
  },
}
export const BillingGroupErrorResponse = {
  description: 'Error',
  content: {
    'application/json': {
      schema: ErrorSchema,
      example: {
        error: { code: 'invalid', message: 'message about incorrect parameter', status_code: 422 },
      },
    },
  },
}
export const PostBillingGroupResponse = {
  description: 'Returns a billing group object',
  headers: {
    'ratelimit-limit': { $ref: '#/components/headers/ratelimit-limit' },
    'ratelimit-remaining': { $ref: '#/components/headers/ratelimit-remaining' },
    'ratelimit-reset': { $ref: '#/components/headers/ratelimit-reset' },
  },
  content: { $ref: '#/components/mediaTypes/billing_group' },
}
export const MailpieceErrorResponse = {
  description: 'Error',
  content: {
    'application/json': {
      schema: ErrorSchema,
      example: { error: { code: 'not_found', message: 'to address not found', status_code: 404 } },
    },
  },
}
export const BookletDeletedResponse = {
  description: 'Deleted',
  content: {
    'application/json': {
      schema: BookletDeletionSchema,
      example: { id: 'ord_0d6a16a3fff6318ac8f8008dc1', deleted: true },
    },
  },
}
export const AllBookletsResponse = {
  description:
    'A dictionary with a data property that contains an array of up to `limit` booklets. Each entry in the array is a separate booklet. The previous and next page of booklets can be retrieved by calling the endpoint contained in the `previous_url` and `next_url` fields in the API response respectively. If no more booklets are available beyond the current set of returned results, the `next_url` field will be empty.',
  content: {
    'application/json': {
      schema: z.intersection(
        ListSchema,
        z.object({
          data: z.array(BookletSchema).meta({ description: 'list of booklets' }).exactOptional(),
        }),
      ),
      example: {
        data: [
          {
            id: 'ord_0d6a16a3fff6318ac8f8008dc1',
            description: 'April Campaign',
            metadata: {},
            to: {
              id: 'adr_d3489cd64c791ab5',
              description: null,
              name: 'HARRY ZHANG',
              company: null,
              phone: null,
              email: null,
              address_line1: '210 KING ST STE 6100',
              address_line2: null,
              address_city: 'SAN FRANCISCO',
              address_state: 'CA',
              address_zip: '94107-1741',
              address_country: 'UNITED STATES',
              metadata: {},
              date_created: '2017-09-05T15:54:53.264Z',
              date_modified: '2017-09-05T15:54:53.264Z',
              deleted: true,
              object: 'address',
            },
            from: {
              id: 'adr_b8fb5acf3a2b55db',
              description: null,
              name: 'LEORE AVIDAR',
              company: null,
              phone: null,
              email: null,
              address_line1: '210 KING ST STE 6100',
              address_line2: null,
              address_city: 'SAN FRANCISCO',
              address_state: 'CA',
              address_zip: '94107-1741',
              address_country: 'UNITED STATES',
              metadata: {},
              date_created: '2017-09-05T15:54:53.264Z',
              date_modified: '2017-09-05T15:54:53.264Z',
              deleted: true,
              object: 'address',
            },
            mail_type: 'usps_first_class',
            url: 'https://lob-assets.com/order-creatives/ord_0d6a16a3fff6318ac8f8008dc1_comp_a20fd48ba4efda76ee827400d.pdf?version=v1&expires=1618512040&signature=qvyCqXI1ndBvc4AjvG8FlirqLXEcfmYo4sDrRtabaXMOsX88to9G3K49uIk_aqevvZXe8HoRYD_nWydbQHqaCA',
            carrier: 'USPS',
            tracking_number: null,
            tracking_events: [],
            thumbnails: [
              {
                small:
                  'https://lob-assets.com/order-creatives/ord_0d6a16a3fff6318ac8f8008dc1_comp_a20fd48ba4efda76ee827400d_thumb_small_1.png?version=v1&expires=1618512040&signature=-bipeUHP-hAMcCBSrWM0ZH1VwRdSPNVGGZN9hAZKr6Lh4ly6uxvratVd5LXJCK_zOEMYk_mTWASt0ge7OY6SDA',
                medium:
                  'https://lob-assets.com/order-creatives/ord_0d6a16a3fff6318ac8f8008dc1_comp_a20fd48ba4efda76ee827400d_thumb_medium_1.png?version=v1&expires=1618512040&signature=ryxN7bsXGtw_GRFSP3Cs3A3IYjxZi3cW9BHDCNgMt6p3nobVmsc_iFHt2e-S7ndAXhhN7nP-MQVov3bt3r37BQ',
                large:
                  'https://lob-assets.com/order-creatives/ord_0d6a16a3fff6318ac8f8008dc1_comp_a20fd48ba4efda76ee827400d_thumb_large_1.png?version=v1&expires=1618512040&signature=kBrm00xkyCkJNJRHxH8HshFaebtOxnzjVWOs1VVmGMuw8H6OBNcMAMxt9s49K0jlpHoh3Nr9uSncEZMQaaNjAg',
              },
            ],
            merge_variables: { name: 'Harry' },
            size: '8.375x5.375',
            pages: 8,
            source_material: '60# Gloss Text',
            expected_delivery_date: '2021-03-24',
            date_created: '2021-03-16T18:40:40.504Z',
            date_modified: '2021-03-16T18:40:40.504Z',
            send_date: '2021-03-16T18:45:40.493Z',
            use_type: 'marketing',
            fsc: false,
            object: 'booklet',
          },
          {
            id: 'ord_851100000f31bb1a872f794cee',
            description: 'April Campaign',
            metadata: {},
            to: {
              id: 'adr_f9228b743884ff98',
              description: null,
              name: 'AYA',
              company: null,
              phone: null,
              email: null,
              address_line1: '2812 PARK RD',
              address_line2: null,
              address_city: 'CHARLOTTE',
              address_state: 'NC',
              address_zip: '28209-1314',
              address_country: 'UNITED STATES',
              metadata: {},
              date_created: '2021-03-16T18:40:40.410Z',
              date_modified: '2021-03-16T18:40:40.410Z',
              deleted: true,
              object: 'address',
            },
            from: {
              id: 'adr_210a8d4b0b76d77b',
              description: null,
              name: null,
              company: 'LOB',
              phone: null,
              email: null,
              address_line1: '210 KING ST STE 6100',
              address_line2: null,
              address_city: 'SAN FRANCISCO',
              address_state: 'CA',
              address_zip: '94107-1741',
              address_country: 'UNITED STATES',
              metadata: {},
              date_created: '2018-12-08T03:01:07.651Z',
              date_modified: '2018-12-08T03:01:07.651Z',
              object: 'address',
            },
            mail_type: 'usps_first_class',
            url: 'https://lob-assets.com/order-creatives/ord_851100000f31bb1a872f794cee_comp_a20fd48ba4efda76ee827400d.pdf?version=v1&expires=1618512040&signature=qvyCqXI1ndBvc4AjvG8FlirqLXEcfmYo4sDrRtabaXMOsX88to9G3K49uIk_aqevvZXe8HoRYD_nWydbQHqaCA',
            carrier: 'USPS',
            tracking_number: null,
            tracking_events: [],
            thumbnails: [
              {
                small:
                  'https://lob-assets.com/order-creatives/ord_851100000f31bb1a872f794cee_comp_a20fd48ba4efda76ee827400d_thumb_small_1.png?version=v1&expires=1618512040&signature=-bipeUHP-hAMcCBSrWM0ZH1VwRdSPNVGGZN9hAZKr6Lh4ly6uxvratVd5LXJCK_zOEMYk_mTWASt0ge7OY6SDA',
                medium:
                  'https://lob-assets.com/order-creatives/ord_851100000f31bb1a872f794cee_comp_a20fd48ba4efda76ee827400d_thumb_medium_1.png?version=v1&expires=1618512040&signature=ryxN7bsXGtw_GRFSP3Cs3A3IYjxZi3cW9BHDCNgMt6p3nobVmsc_iFHt2e-S7ndAXhhN7nP-MQVov3bt3r37BQ',
                large:
                  'https://lob-assets.com/order-creatives/ord_851100000f31bb1a872f794cee_comp_a20fd48ba4efda76ee827400d_thumb_large_1.png?version=v1&expires=1618512040&signature=kBrm00xkyCkJNJRHxH8HshFaebtOxnzjVWOs1VVmGMuw8H6OBNcMAMxt9s49K0jlpHoh3Nr9uSncEZMQaaNjAg',
              },
            ],
            merge_variables: { name: 'Harry' },
            size: '8.375x5.375',
            pages: 8,
            source_material: '60# Gloss Text',
            expected_delivery_date: '2021-03-24',
            date_created: '2021-03-16T18:40:40.504Z',
            date_modified: '2021-03-16T18:40:40.504Z',
            send_date: '2021-03-16T18:45:40.493Z',
            use_type: 'marketing',
            fsc: false,
            object: 'booklet',
          },
        ],
        object: 'list',
        next_url: null,
        previous_url: null,
        count: 2,
      },
    },
  },
}
export const PostBookletResponse = {
  description: 'Returns a booklet object',
  headers: {
    'ratelimit-limit': { $ref: '#/components/headers/ratelimit-limit' },
    'ratelimit-remaining': { $ref: '#/components/headers/ratelimit-remaining' },
    'ratelimit-reset': { $ref: '#/components/headers/ratelimit-reset' },
  },
  content: { $ref: '#/components/mediaTypes/booklet' },
}
export const BuckslipErrorResponse = {
  description: 'Error',
  content: {
    'application/json': {
      schema: ErrorSchema,
      example: {
        error: { code: 'invalid', message: 'message about incorrect parameter', status_code: 422 },
      },
    },
  },
}
export const BuckslipDeletedResponse = {
  description: 'Deleted the buckslip',
  content: {
    'application/json': {
      schema: BuckslipDeletionSchema,
      example: { id: 'buckslip_123456789', deleted: true },
    },
  },
}
export const BuckslipOrderErrorResponse = {
  description: 'Error',
  content: {
    'application/json': {
      schema: ErrorSchema,
      example: { error: { code: 'not_found', message: 'buckslip not found', status_code: 404 } },
    },
  },
}
export const UsVerificationsErrorResponse = {
  description: 'Error',
  content: {
    'application/json': {
      schema: ErrorSchema,
      example: {
        error: {
          code: 'invalid',
          message: 'primary_line is required or address is required',
          status_code: 422,
        },
      },
    },
  },
}
export const BulkUsVerificationsResponse = {
  description: 'Returns a list of US verification objects.',
  headers: {
    'ratelimit-limit': { $ref: '#/components/headers/ratelimit-limit' },
    'ratelimit-remaining': { $ref: '#/components/headers/ratelimit-remaining' },
    'ratelimit-reset': { $ref: '#/components/headers/ratelimit-reset' },
  },
  content: {
    'application/json': {
      schema: UsVerificationsSchema,
      example: {
        addresses: [
          {
            id: 'us_ver_c7cb63d68f8d6',
            recipient: 'LOB.COM',
            primary_line: '210 KING ST',
            secondary_line: '',
            urbanization: '',
            last_line: 'SAN FRANCISCO CA 94107-1702',
            deliverability: 'deliverable',
            valid_address: true,
            components: {
              primary_number: '210',
              street_predirection: '',
              street_name: 'KING',
              street_suffix: 'ST',
              street_postdirection: '',
              secondary_designator: '',
              secondary_number: '',
              pmb_designator: '',
              pmb_number: '',
              extra_secondary_designator: '',
              extra_secondary_number: '',
              city: 'SAN FRANCISCO',
              state: 'CA',
              zip_code: '94107',
              zip_code_plus_4: '1702',
              zip_code_type: 'standard',
              delivery_point_barcode: '941071728506',
              address_type: 'commercial',
              record_type: 'street',
              default_building_address: false,
              county: 'SAN FRANCISCO',
              county_fips: '06075',
              carrier_route: 'C032',
              carrier_route_type: 'city_delivery',
              po_box_only_flag: 'N',
              latitude: 37.77597542841264,
              longitude: -122.3929557343685,
            },
            deliverability_analysis: {
              dpv_confirmation: 'Y',
              dpv_cmra: 'N',
              dpv_vacant: 'N',
              dpv_active: 'Y',
              dpv_inactive_reason: '',
              dpv_throwback: 'N',
              dpv_non_delivery_day_flag: 'N',
              dpv_non_delivery_day_values: '',
              dpv_no_secure_location: 'N',
              dpv_door_not_accessible: 'N',
              dpv_footnotes: ['AA', 'BB'],
              ews_match: false,
              lacs_indicator: '',
              lacs_return_code: '',
              suite_return_code: '',
            },
            lob_confidence_score: { score: 100, level: 'high' },
            object: 'us_verification',
          },
        ],
        errors: false,
      },
    },
  },
}
export const IntlVerificationsErrorResponse = {
  description: 'Error',
  content: {
    'application/json': {
      schema: ErrorSchema,
      example: { error: { code: 'invalid', message: 'country is required', status_code: 422 } },
    },
  },
}
export const BulkIntlVerificationsResponse = {
  description: 'Returns an array of international verification objects.',
  headers: {
    'ratelimit-limit': { $ref: '#/components/headers/ratelimit-limit' },
    'ratelimit-remaining': { $ref: '#/components/headers/ratelimit-remaining' },
    'ratelimit-reset': { $ref: '#/components/headers/ratelimit-reset' },
  },
  content: {
    'application/json': {
      schema: IntlVerificationsSchema,
      example: {
        addresses: [
          {
            id: 'intl_ver_c7cb63d68f8d6',
            recipient: null,
            primary_line: '370 WATER ST',
            secondary_line: '',
            last_line: 'SUMMERSIDE PE C1N 1C4',
            country: 'CA',
            coverage: 'SUBBUILDING',
            deliverability: 'deliverable',
            status: 'LV4',
            components: {
              primary_number: '370',
              street_name: 'WATER ST',
              city: 'SUMMERSIDE',
              state: 'PE',
              postal_code: 'C1N 1C4',
            },
            object: 'intl_verification',
          },
        ],
        errors: false,
      },
    },
  },
}
export const AllCampaignsResponse = {
  description:
    'A dictionary with a data property that contains an array of up to `limit` campaigns. Each entry in the array is a separate campaign. The previous and next page of campaigns can be retrieved by calling the endpoint contained in the `previous_url` and `next_url` fields in the API response respectively.<br>If no more campaigns are available beyond the current set of returned results, the `next_url` field will be empty.',
  content: {
    'application/json': {
      schema: z.intersection(
        ListSchema,
        z.object({
          data: z.array(CampaignSchema).meta({ description: 'list of campaigns' }).exactOptional(),
        }),
      ),
      example: {
        data: [
          {
            id: 'cmp_e05ee61ff80764b',
            billing_group_id: 'bg_fe3079dcdd80e5ae',
            name: 'My Campaign',
            description: "My Campaign's description",
            schedule_type: 'immediate',
            send_date: null,
            target_delivery_date: null,
            cancel_window_campaign_minutes: 60,
            metadata: {},
            use_type: 'marketing',
            is_draft: true,
            deleted: false,
            creatives: [],
            uploads: [],
            auto_cancel_if_ncoa: false,
            date_created: '2017-09-05T17:47:53.767Z',
            date_modified: '2017-09-05T17:47:53.767Z',
            object: 'campaign',
          },
        ],
        object: 'list',
        previous_url: null,
        next_url: null,
        count: 1,
      },
    },
  },
}
export const CampaignsErrorResponse = {
  description: 'Error',
  content: {
    'application/json': {
      schema: ErrorSchema,
      example: { error: { code: 'not_found', message: 'campaign not found', status_code: 404 } },
    },
  },
}
export const CampaignDeletedResponse = {
  description: 'Deleted the campaign.',
  content: {
    'application/json': {
      schema: z
        .object({
          id: CmpIdSchema.exactOptional(),
          deleted: z
            .boolean()
            .meta({ description: 'True if the resource has been successfully deleted.' })
            .exactOptional(),
        })
        .meta({
          description:
            "Lob uses RESTful HTTP response codes to indicate success or failure of an API request. In general, 2xx indicates success, 4xx indicate an input error, and 5xx indicates an error on Lob's end.",
        }),
      example: { id: 'cmp_e05ee61ff80764b', deleted: true },
    },
  },
}
export const CardDeletedResponse = {
  description: 'Deleted the card',
  content: {
    'application/json': {
      schema: CardDeletionSchema,
      example: { id: 'card_123456789', deleted: true },
    },
  },
}
export const CardOrderErrorResponse = {
  description: 'Error',
  content: {
    'application/json': {
      schema: ErrorSchema,
      example: { error: { code: 'not_found', message: 'card not found', status_code: 404 } },
    },
  },
}
export const AllChecksResponse = {
  description:
    'A dictionary with a data property that contains an array of up to `limit` checks. Each entry in the array is a separate check. The previous and next page of checks can be retrieved by calling the endpoint contained in the `previous_url` and `next_url` fields in the API response respectively.<br>If no more checks are available beyond the current set of returned results, the `next_url` field will be empty.',
  content: {
    'application/json': {
      schema: z.intersection(
        ListSchema,
        z.object({
          data: z.array(CheckSchema).meta({ description: 'list of checks' }).exactOptional(),
        }),
      ),
      example: {
        data: [
          {
            id: 'chk_0176bf6197100185',
            description: 'Demo Check',
            metadata: {},
            check_number: 12559,
            memo: 'rent',
            amount: 22.5,
            url: 'https://lob-assets.com/checks/chk_0176bf6197100185.pdf?version=v1&expires=1568239682&signature=aqKV5lmg_ktxzyl-qEwIf8-7DbvcguLO0LrfFcyMrUDDt6hxX_da0MEEpElxKR876VUaZrpHq_i_ayDWrsK3BA',
            to: {
              id: 'adr_bae820679f3f536b',
              description: 'Harry - Office',
              name: 'HARRY ZHANG',
              company: 'LOB',
              email: 'harry@lob.com',
              phone: '5555555555',
              address_line1: '210 KING ST STE 6100',
              address_line2: '',
              address_city: 'SAN FRANCISCO',
              address_state: 'CA',
              address_zip: '94107-1741',
              address_country: 'UNITED STATES',
              metadata: {},
              date_created: '2018-12-08T03:08:43.446Z',
              date_modified: '2018-12-08T03:08:43.446Z',
              object: 'address',
              recipient_moved: false,
            },
            from: {
              id: 'adr_210a8d4b0b76d77b',
              name: 'LEORE AVIDAR',
              address_line1: '210 KING ST STE 6100',
              address_city: 'SAN FRANCISCO',
              address_state: 'CA',
              address_zip: '94107-1741',
              address_country: 'UNITED STATES',
              metadata: {},
              date_created: '2018-12-08T03:01:07.651Z',
              date_modified: '2018-12-08T03:01:07.651Z',
              object: 'address',
            },
            bank_account: {
              id: 'bank_8cad8df5354d33f',
              description: 'Test Bank Account',
              metadata: {},
              routing_number: '322271627',
              account_number: '123456789',
              account_type: 'individual',
              signatory: 'John Doe',
              bank_name: 'J.P. MORGAN CHASE BANK, N.A.',
              verified: true,
              date_created: '2015-11-06T19:24:24.440Z',
              date_modified: '2015-11-06T19:41:28.312Z',
              object: 'bank_account',
              signature_url:
                'https://lob-assets.com/bank-accounts/asd_asdfghjkqwertyui.pdf?expires=1234567890&signature=aksdf',
            },
            carrier: 'USPS',
            tracking_events: [],
            thumbnails: [
              {
                small:
                  'https://lob-assets.com/checks/chk_0176bf6197100185_thumb_small_1.png?version=v1&expires=1568239682&signature=T8DfMm_mxJJzIPgm8I0lvYY4Z6I8aFjsGsrEAicEqw8Ei_FaOtiGQKGeY16rdugAt8lmS_iX0lveBoG2RgWDDw',
                medium:
                  'https://lob-assets.com/checks/chk_0176bf6197100185_thumb_medium_1.png?version=v1&expires=1568239682&signature=-iJD7C58xOCD8eQ01StqSlw9WbDymL0Ygze9twfTs9s17zQppr2Zx363_Z4bP3ATHNhF3osjHuAxIasI2Wf6DQ',
                large:
                  'https://lob-assets.com/checks/chk_0176bf6197100185_thumb_large_1.png?version=v1&expires=1568239682&signature=VJlOkVDPKZThstdd632r3Grm2WhoyPkC-pffpcePTw1i1NkpAObDSRaItKMOQgeWkAcUud3SH0tYcVOadaNiCw',
              },
              {
                small:
                  'https://lob-assets.com/checks/chk_0176bf6197100185_thumb_small_2.png?version=v1&expires=1568239682&signature=XpCkOjy2zIKXkuc0s-UAYGNwpD_pgt7c9FKTDUCYbyqXupAg1MV1l2tdqevr0L0LT5FJqrGZH9khD5QRMQTkAA',
                medium:
                  'https://lob-assets.com/checks/chk_0176bf6197100185_thumb_medium_2.png?version=v1&expires=1568239682&signature=sdgnJMzusEfndu7dNmk37eKc0AV7Hmqev6TQAqkCESs5pg7j6dDTsp7v4pnDvhsj8d7SIMcahl1aGiysoom0CA',
                large:
                  'https://lob-assets.com/checks/chk_0176bf6197100185_thumb_large_2.png?version=v1&expires=1568239682&signature=ybe8ovBh8Gf-AWKGRs4CB4XkU-erPVbY66umXARhTiJG2Dg1QlyCb9WmBXWt0tBCwD5NGMl20mHeAgHwecLxBA',
              },
            ],
            expected_delivery_date: '2019-08-16',
            mail_type: 'usps_first_class',
            date_created: '2019-08-08T19:34:47.571Z',
            date_modified: '2019-08-08T19:34:49.612Z',
            send_date: '2019-08-08',
            message: 'pancakes are good',
            object: 'check',
            check_bottom_template_id: 'tmpl_a',
            attachment_template_id: 'tmpl_a',
            check_bottom_template_version_id: 'vrsn_a',
            attachment_template_version_id: 'vrsn_a',
            merge_variables: {},
            use_type: 'operational',
            deleted: true,
          },
          {
            id: 'chk_92b9a6714bc0557c',
            description: 'Demo Check',
            metadata: {},
            check_number: 12558,
            memo: 'rent',
            amount: 22.5,
            url: 'https://lob-assets.com/checks/chk_92b9a6714bc0557c.pdf?version=v1&expires=1568239682&signature=jCct5PvzU58Iz2pSo58nf6rgsMRcJfMbUWThmm6lztFl5Vn2Y204b9h7gvw0vJvkDK2ThfaYqaUbWc0KzTpvAg',
            to: {
              id: 'adr_bae820679f3f536b',
              name: 'HARRY ZHANG',
              address_line1: '210 KING ST STE 6100',
              address_city: 'SAN FRANCISCO',
              address_state: 'CA',
              address_zip: '94107-1741',
              address_country: 'UNITED STATES',
              metadata: {},
              date_created: '2018-12-08T03:08:43.446Z',
              date_modified: '2018-12-08T03:08:43.446Z',
              object: 'address',
            },
            from: {
              id: 'adr_210a8d4b0b76d77b',
              name: 'LEORE AVIDAR',
              address_line1: '210 KING ST STE 6100',
              address_city: 'SAN FRANCISCO',
              address_state: 'CA',
              address_zip: '94107-1741',
              address_country: 'UNITED STATES',
              metadata: {},
              date_created: '2018-12-08T03:01:07.651Z',
              date_modified: '2018-12-08T03:01:07.651Z',
              object: 'address',
            },
            bank_account: {
              id: 'bank_8cad8df5354d33f',
              description: 'Test Bank Account',
              metadata: {},
              routing_number: '322271627',
              account_number: '123456789',
              account_type: 'individual',
              signatory: 'John Doe',
              bank_name: 'J.P. MORGAN CHASE BANK, N.A.',
              verified: true,
              date_created: '2015-11-06T19:24:24.440Z',
              date_modified: '2015-11-06T19:41:28.312Z',
              object: 'bank_account',
            },
            carrier: 'USPS',
            tracking_events: [],
            thumbnails: [
              {
                small:
                  'https://lob-assets.com/checks/chk_92b9a6714bc0557c_thumb_small_1.png?version=v1&expires=1568239682&signature=ublquO_xAdvAkAwGJuOjgZQwcz7c3Ao4NHWHeDVTBEBjcrQr8LavxWEwUc1KU105Zex3SajRQLd6hqJOrDl0Bw',
                medium:
                  'https://lob-assets.com/checks/chk_92b9a6714bc0557c_thumb_medium_1.png?version=v1&expires=1568239682&signature=vHyuOtsanX4HnY_0LNft6ZJ8C67JnbI8ZVCjA2d9nR0Rd6lCl0Nk1s6BAhefbBkzecX9Yp0B8NWN9Q5v1Z4ICw',
                large:
                  'https://lob-assets.com/checks/chk_92b9a6714bc0557c_thumb_large_1.png?version=v1&expires=1568239682&signature=SzCLKJ5m_TKJPLlL9PMw-zW9wo5mVYEK1jCtHwWRwwEaNU2v4Aehy-YHtus3TFJIt8RD2M-0Y3MtCxHwhqSABg',
              },
              {
                small:
                  'https://lob-assets.com/checks/chk_92b9a6714bc0557c_thumb_small_2.png?version=v1&expires=1568239682&signature=iElagODaOCkF_lCUxIw-lK50GhEU1ar_odmslCazZqD4Fsd_rQLx3M4Q5HzYWp4evfzuCoFvk4oAQVuIAaguAw',
                medium:
                  'https://lob-assets.com/checks/chk_92b9a6714bc0557c_thumb_medium_2.png?version=v1&expires=1568239682&signature=2vwvm_QsfmdtkAa-_F4uk-0yeUPRascyhfwOr-OX1ya9i_8gdFQAxMTrP-FfNBVSYFXeknFm6IUPJHggfgeiBg',
                large:
                  'https://lob-assets.com/checks/chk_92b9a6714bc0557c_thumb_large_2.png?version=v1&expires=1568239682&signature=NQf7tP9F4rP66S16hQ8duFpZSbTjaGBGK61Sr3H5D4CWtRyaPdoQlIpT2Jw-eKRcuYRkDEtQse_oWtL5gPqXDQ',
              },
              {
                small:
                  'https://lob-assets.com/checks/chk_92b9a6714bc0557c_thumb_small_3.png?version=v1&expires=1568239682&signature=dbjFd44H9TyZsc3d0fqKon5e0GqZ6GA1dT26MH6WnoX8lrQor2CA6sZJ5qmu0Z4SAFlMKAzb-twqN7faLjEbDQ',
                medium:
                  'https://lob-assets.com/checks/chk_92b9a6714bc0557c_thumb_medium_3.png?version=v1&expires=1568239682&signature=vSgwVs7T9E6KKBK7XU-6jRL9i0jvgTqvNxkdRARFf0UNlryJFm8l_t_x5mPH0sCTFZcLp7ouRaR5hhdHC6vZBQ',
                large:
                  'https://lob-assets.com/checks/chk_92b9a6714bc0557c_thumb_large_3.png?version=v1&expires=1568239682&signature=If4tXlN13WYy7JDPpFkWw0HAQpYNJHqi2UstiPHxUA_8IAj6vXORb-22acI124Pd1bR1QSjBHAW1gbiJ0kjiAQ',
              },
            ],
            merge_variables: null,
            expected_delivery_date: '2019-08-16',
            mail_type: 'usps_first_class',
            date_created: '2019-08-08T19:34:27.802Z',
            date_modified: '2019-08-08T19:34:30.582Z',
            send_date: '2019-08-08T19:34:27.802Z',
            use_type: 'operational',
            object: 'check',
          },
        ],
        object: 'list',
        next_url:
          'https://api.lob.com/v1/checks?limit=2&after=eyJkYXRlT2Zmc2V0IjoiMjAxOS0wOC0wOFQxOTozNDoyNy44MDJaIiwiaWRPZmZzZXQiOiJjaGtfOTJiOWE2NzE0YmMwNTU3YyJ9',
        previous_url: null,
        count: 2,
      },
    },
  },
}
export const PostCheckResponse = {
  description: 'Returns a check object',
  headers: {
    'ratelimit-limit': { $ref: '#/components/headers/ratelimit-limit' },
    'ratelimit-remaining': { $ref: '#/components/headers/ratelimit-remaining' },
    'ratelimit-reset': { $ref: '#/components/headers/ratelimit-reset' },
  },
  content: { $ref: '#/components/mediaTypes/check' },
}
export const CheckCanceledResponse = {
  description: 'Deleted',
  content: {
    'application/json': {
      schema: CheckDeletionSchema,
      example: { id: 'chk_123456789', deleted: true },
    },
  },
}
export const CreativesErrorResponse = {
  description: 'Error',
  content: {
    'application/json': {
      schema: ErrorSchema,
      example: { error: { code: 'not_found', message: 'creative not found', status_code: 404 } },
    },
  },
}
export const IdentityValidationErrorResponse = {
  description: 'Error',
  content: {
    'application/json': {
      schema: ErrorSchema,
      example: { error: { code: 'invalid', message: 'recipient is required', status_code: 422 } },
    },
  },
}
export const IdentityValidationResponse = {
  description: 'Returns the likelihood a given name is associated with an address.',
  headers: {
    'ratelimit-limit': { $ref: '#/components/headers/ratelimit-limit' },
    'ratelimit-remaining': { $ref: '#/components/headers/ratelimit-remaining' },
    'ratelimit-reset': { $ref: '#/components/headers/ratelimit-reset' },
  },
  content: {
    'application/json': {
      schema: IdentityValidationSchema,
      example: {
        id: 'id_validation_8a013f3e',
        recipient: 'LARRY LOBSTER',
        primary_line: '210 KING ST.',
        secondary_line: '',
        urbanization: '',
        last_line: 'SAN FRANCISCO CA 94107-1728',
        score: 100,
        confidence: 'high',
        object: 'id_validation',
      },
    },
  },
}
export const AllInformedDeliveryCampaignsResponse = {
  description:
    'A dictionary with a data property that contains an array of up to `limit` Informed Delivery campaigns. Each entry in the array is a separate campaign. The previous and next page of campaigns can be retrieved by calling the endpoint contained in the `previous_url` and `next_url` fields in the API response respectively. If no more campaigns are available beyond the current set of returned results, the `next_url` field will be empty.',
  content: {
    'application/json': {
      schema: z.intersection(
        ListSchema,
        z.object({
          data: z
            .array(ResponseSchema)
            .meta({ description: 'list of Informed Delivery campaigns' })
            .exactOptional(),
        }),
      ),
      example: {
        data: [
          {
            id: 'infd_234g5324g324g23',
            object: 'informed_delivery_campaign',
            account_id: 'xxxxxxxxxxxxxxxxxxxx',
            quantity: 20,
            usps_campaign_id: '1234567890',
            usps_title: 'Campaign: 1a1a1a1a-9657-423b-b3c7-2',
            start_date: '2024-08-31T00:00:00.000Z',
            end_date: '2024-10-15T00:00:00.000Z',
            start_serial: 3183487,
            end_serial: 3183506,
            ride_along_url: 'https://www.lob.com',
            ride_along_image_s3_link:
              'https://lob-assets.com/informed-delivery/infd_234g5324g324g23_ride_along.jpg',
            representative_image_s3_link: null,
            status: 'approved',
            date_created: '2024-08-30T23:30:02.980Z',
            date_modified: '2024-08-30T23:30:05.027Z',
            mode: 'live',
            lob_campaign_id: null,
            deleted: false,
            campaign_code: '1a1a1a1a-9657-423b-b3c7-2+Code',
            brand_name: 'Lob',
            service_request_number: null,
          },
          {
            id: 'infd_23g23g234g23g42',
            object: 'informed_delivery_campaign',
            account_id: 'xxxxxxxxxxxxxxxxxxxx',
            quantity: 5,
            usps_campaign_id: '23452345',
            usps_title: 'Campaign: 133d228e-f9e9-4056-aaea-f',
            start_date: '2024-08-31T00:00:00.000Z',
            end_date: '2024-10-15T00:00:00.000Z',
            start_serial: null,
            end_serial: null,
            ride_along_url: 'https://www.lob.com',
            ride_along_image_s3_link:
              'https://lob-assets.com/informed-delivery/infd_23g23g234g23g42_ride_along.jpg',
            representative_image_s3_link: null,
            status: 'pending_approval',
            date_created: '2024-08-30T23:30:02.980Z',
            date_modified: '2024-09-30T23:30:05.027Z',
            mode: 'live',
            lob_campaign_id: null,
            deleted: false,
            campaign_code: '133d228e-f9e9-4056-aaea-f+Code',
            brand_name: 'Lob',
            service_request_number: null,
          },
        ],
        object: 'list',
        next_url: null,
        previous_url: null,
        count: 2,
      },
    },
  },
}
export const Writeable422Response = {
  description: 'Error',
  content: {
    'application/json': {
      schema: ErrorSchema,
      example: {
        error: {
          code: 'invalid',
          message: 'quantity must be greater than or equal to 2',
          status_code: 422,
        },
      },
    },
  },
}
export const IntlVerificationsResponse = {
  description: 'Returns an international verification object.',
  headers: {
    'ratelimit-limit': { $ref: '#/components/headers/ratelimit-limit' },
    'ratelimit-remaining': { $ref: '#/components/headers/ratelimit-remaining' },
    'ratelimit-reset': { $ref: '#/components/headers/ratelimit-reset' },
  },
  content: {
    'application/json': {
      schema: IntlVerificationSchema,
      examples: {
        full: {
          value: {
            id: 'intl_ver_c7cb63d68f8d6',
            recipient: null,
            primary_line: '370 WATER ST',
            secondary_line: '',
            last_line: 'SUMMERSIDE PE C1N 1C4',
            country: 'CA',
            coverage: 'SUBBUILDING',
            deliverability: 'deliverable',
            status: 'LV4',
            components: {
              primary_number: '370',
              street_name: 'WATER ST',
              city: 'SUMMERSIDE',
              state: 'PE',
              postal_code: 'C1N 1C4',
            },
            object: 'intl_verification',
          },
        },
        test: {
          value: {
            id: 'intl_ver_c7cb63d68f8d6',
            recipient: 'TEST KEYS DO NOT VERIFY ADDRESSES',
            primary_line: '370 WATER ST',
            secondary_line: '',
            last_line: 'SUMMERSIDE PE C1N 1C4',
            country: 'CA',
            coverage: 'SUBBUILDING',
            deliverability: 'deliverable',
            status: 'LV4',
            components: {
              primary_number: '370',
              street_name: 'WATER ST',
              city: 'SUMMERSIDE',
              state: 'PE',
              postal_code: 'C1N 1C4',
            },
            object: 'intl_verification',
          },
        },
      },
    },
  },
}
export const LetterDeletedResponse = {
  description: 'Deleted',
  content: {
    'application/json': {
      schema: LetterDeletionSchema,
      example: { id: 'ltr_123456789', deleted: true },
    },
  },
}
export const AllLettersResponse = {
  description:
    'A dictionary with a data property that contains an array of up to `limit` letters. Each entry in the array is a separate letter. The previous and next page of letters can be retrieved by calling the endpoint contained in the `previous_url` and `next_url` fields in the API response respectively. If no more letters are available beyond the current set of returned results, the `next_url` field will be empty.',
  content: {
    'application/json': {
      schema: z.intersection(
        ListSchema,
        z.object({
          data: z.array(LetterSchema).meta({ description: 'list of letters' }).exactOptional(),
        }),
      ),
      example: {
        data: [
          {
            id: 'ltr_5ba44b462c79f07c',
            description: 'Demo Letter',
            metadata: {},
            to: {
              id: 'adr_asdi2y3riuasasoi',
              description: 'Harry - Office',
              name: 'Harry Zhang',
              company: 'Lob',
              phone: '5555555555',
              email: 'harry@lob.com',
              metadata: {},
              address_line1: '370 WATER ST',
              address_line2: '',
              address_city: 'SUMMERSIDE',
              address_state: 'PRINCE EDWARD ISLAND',
              address_zip: 'C1N 1C4',
              address_country: 'CANADA',
              recipient_moved: false,
              date_created: '2019-09-20T00:14:00.361Z',
              date_modified: '2019-09-20T00:14:00.361Z',
              object: 'address',
            },
            from: {
              id: 'adr_210a8d4b0b76d77b',
              description: null,
              name: 'LEORE AVIDAR',
              company: null,
              phone: null,
              email: null,
              address_line1: '210 KING ST STE 6100',
              address_line2: null,
              address_city: 'SAN FRANCISCO',
              address_state: 'CA',
              address_zip: '94107-1741',
              address_country: 'UNITED STATES',
              metadata: {},
              date_created: '2018-12-08T03:01:07.651Z',
              date_modified: '2018-12-08T03:01:07.651Z',
              object: 'address',
            },
            color: true,
            double_sided: false,
            address_placement: 'top_first_page',
            return_envelope: false,
            perforated_page: null,
            extra_service: 'certified',
            custom_envelope: null,
            template_id: 'tmpl_a',
            template_version_id: 'vrsn_a',
            mail_type: 'usps_first_class',
            url: 'https://lob-assets.com/letters/ltr_5ba44b462c79f07c.pdf?version=v1&expires=1568239830&signature=Ob-DUPLJLM4scWQeCDNadPJ4j33MZw16pykOxwv2us-bA7utTYi6oZ8WrEtBYDBBo09XkapR3gdJf0NEr90xAA',
            merge_variables: null,
            carrier: 'USPS',
            tracking_number: '92071902358909000011275538',
            tracking_events: [
              {
                id: 'evnt_9e84094c9368cfb',
                type: 'certified',
                name: 'Delivered',
                details: {
                  event: 'delivered',
                  description: 'Package has been delivered.',
                  notes: 'Delivered, Front Desk/Reception/Mail Room',
                  action_required: false,
                },
                location: '33408',
                time: '2019-10-08T19:41:00Z',
                date_created: '2019-10-08T19:41:00Z',
                date_modified: '2019-10-08T19:41:00Z',
                object: 'tracking_event',
              },
            ],
            thumbnails: [
              {
                small:
                  'https://lob-assets.com/letters/ltr_5ba44b462c79f07c_thumb_small_1.png?version=v1&expires=1568239830&signature=xZUmE8rq8wSECHPEb9c37cUDZBzGUO3XK5LsIPZhI6dOXgm6zJEn8_7tKuZ3JWBmvNJNXdTl_ufkNu4avjQUDw',
                medium:
                  'https://lob-assets.com/letters/ltr_5ba44b462c79f07c_thumb_medium_1.png?version=v1&expires=1568239830&signature=H7354Qpcm9S4aXbrMsBe6QJ6lSNi9IWPgMJtLWLi4Kyx9tHF8Mp9YEc_IL9x89Jfw4-yRzKDXA410X4W0PssBQ',
                large:
                  'https://lob-assets.com/letters/ltr_5ba44b462c79f07c_thumb_large_1.png?version=v1&expires=1568239830&signature=54LUIDKZyItA9pnC87d1pJVAuw8bhKLCsMpNWkB3LgdVWxPxxb_c1IyIWAbSR-dyOYEOlDBCc40J4Kns-O_mAg',
              },
            ],
            expected_delivery_date: '2019-08-16',
            date_created: '2019-08-08T17:09:14.514Z',
            date_modified: '2019-08-08T17:09:16.850Z',
            send_date: '2019-08-08',
            use_type: 'marketing',
            fsc: false,
            object: 'letter',
          },
          {
            id: 'ltr_da8267c6a6545cd6',
            description: 'Demo Letter',
            metadata: {},
            to: {
              id: 'adr_210a8d4b0b76d77b',
              description: null,
              name: 'LEORE AVIDAR',
              company: null,
              phone: null,
              email: null,
              address_line1: '210 KING ST STE 6100',
              address_line2: null,
              address_city: 'SAN FRANCISCO',
              address_state: 'CA',
              address_zip: '94107-1741',
              address_country: 'UNITED STATES',
              metadata: {},
              date_created: '2018-12-08T03:01:07.651Z',
              date_modified: '2018-12-08T03:01:07.651Z',
              object: 'address',
            },
            from: {
              id: 'adr_210a8d4b0b76d77b',
              description: null,
              name: 'LEORE AVIDAR',
              company: null,
              phone: null,
              email: null,
              address_line1: '210 KING ST STE 6100',
              address_line2: null,
              address_city: 'SAN FRANCISCO',
              address_state: 'CA',
              address_zip: '94107-1741',
              address_country: 'UNITED STATES',
              metadata: {},
              date_created: '2018-12-08T03:01:07.651Z',
              date_modified: '2018-12-08T03:01:07.651Z',
              object: 'address',
            },
            color: true,
            double_sided: false,
            address_placement: 'top_first_page',
            return_envelope: false,
            perforated_page: null,
            extra_service: null,
            custom_envelope: null,
            mail_type: 'usps_first_class',
            url: 'https://lob-assets.com/letters/ltr_da8267c6a6545cd6.pdf?version=v1&expires=1568239830&signature=HH-5RnbD4x0eJcnEC9HhqKSvQGsbkjovzvqSKgBijUHKIXwEKQJ4CbYhKs_U2q2A1k20Xefcaw7bfdPKozuqCQ',
            merge_variables: null,
            carrier: 'USPS',
            tracking_number: null,
            tracking_events: [],
            thumbnails: [
              {
                small:
                  'https://lob-assets.com/letters/ltr_da8267c6a6545cd6_thumb_small_1.png?version=v1&expires=1568239830&signature=C1Rs83187HpWGhsg_pJIOhDIKlDtC_IgBBxHiocCEzJ8CncJwqrq5yHke-p97Dv7o81G_pfhFmirai589O6DCw',
                medium:
                  'https://lob-assets.com/letters/ltr_da8267c6a6545cd6_thumb_medium_1.png?version=v1&expires=1568239830&signature=gz63l0yi3sK_sXjYfIVdLSvkknJFr_O5TWRulo_iKIgS-PosIl6J0tDR6bx_Tv5Ab_w7DABg3qdKZ846MZ7TCw',
                large:
                  'https://lob-assets.com/letters/ltr_da8267c6a6545cd6_thumb_large_1.png?version=v1&expires=1568239830&signature=4Y1OIymaWkSO3aBIHCeshFAVnF-pDcF2FFqkx_jovaUFuk4FT1SI24L7_POwTRXQHlETMGlzkP_CGgqselRUAA',
              },
            ],
            expected_delivery_date: '2019-08-16',
            date_created: '2019-08-08T17:08:12.224Z',
            date_modified: '2019-08-08T17:08:13.990Z',
            send_date: '2019-08-08T17:08:12.224Z',
            cards: null,
            use_type: 'marketing',
            fsc: true,
            object: 'letter',
          },
        ],
        object: 'list',
        next_url:
          'https://api.lob.com/v1/letters?limit=2&after=eyJkYXRlT2Zmc2V0IjoiMjAxOS0wOC0wOFQxNzowODoxMi4yMjRaIiwiaWRPZmZzZXQiOiJsdHJfZGE4MjY3YzZhNjU0NWNkNiJ9',
        previous_url: null,
        count: 2,
      },
    },
  },
}
export const PostLetterResponse = {
  description: 'Returns a letter object',
  headers: {
    'ratelimit-limit': { $ref: '#/components/headers/ratelimit-limit' },
    'ratelimit-remaining': { $ref: '#/components/headers/ratelimit-remaining' },
    'ratelimit-reset': { $ref: '#/components/headers/ratelimit-reset' },
  },
  content: { $ref: '#/components/mediaTypes/letter' },
}
export const PostcardDeletedResponse = {
  description: 'Deleted',
  content: {
    'application/json': {
      schema: PostcardDeletionSchema,
      example: { id: 'psc_123456789', deleted: true },
    },
  },
}
export const AllPostcardsResponse = {
  description:
    'A dictionary with a data property that contains an array of up to `limit` postcards. Each entry in the array is a separate postcard. The previous and next page of postcards can be retrieved by calling the endpoint contained in the `previous_url` and `next_url` fields in the API response respectively.<br>If no more postcards are available beyond the current set of returned results, the `next_url` field will be empty.',
  content: {
    'application/json': {
      schema: z.intersection(
        ListSchema,
        z.object({
          data: z.array(PostcardSchema).meta({ description: 'list of postcards' }).exactOptional(),
        }),
      ),
      example: {
        data: [
          {
            id: 'psc_208e45e48d271294',
            description: null,
            metadata: {},
            to: {
              id: 'adr_210a8d4b0b76d77b',
              description: null,
              name: 'LEORE AVIDAR',
              company: null,
              phone: null,
              email: null,
              address_line1: '210 KING ST STE 6100',
              address_line2: null,
              address_city: 'SAN FRANCISCO',
              address_state: 'CA',
              address_zip: '94107-1741',
              address_country: 'UNITED STATES',
              metadata: {},
              date_created: '2018-12-08T03:01:07.651Z',
              date_modified: '2018-12-08T03:01:07.651Z',
              object: 'address',
            },
            url: 'https://lob-assets.com/postcards/psc_208e45e48d271294.pdf?version=v1&expires=1619218302&signature=NfHHLBSr5tOHA_Z4kij4dKqZG8f3vMDtwvuFVeeF9pV_lylcjLsVVODhNCE5hR6-2slUr6t9WMNsi429Pj7_DA',
            carrier: 'USPS',
            front_template_id: null,
            back_template_id: null,
            front_template_version_id: null,
            back_template_version_id: null,
            date_created: '2021-03-24T22:51:42.838Z',
            date_modified: '2021-03-24T22:51:42.838Z',
            send_date: '2021-03-24T22:51:42.838Z',
            use_type: 'marketing',
            fsc: false,
            object: 'postcard',
          },
          {
            id: 'psc_0e03d1ad7d31f151',
            description: null,
            metadata: {},
            to: {
              id: 'adr_c7cb63d68f8d6',
              description: null,
              name: 'JANE DOE',
              company: 'LOB',
              phone: '5555555555',
              email: 'jane.doe@lob.com',
              address_line1: '370 WATER ST',
              address_line2: '',
              address_city: 'SUMMERSIDE',
              address_state: 'PE',
              address_zip: 'C1N 1C4',
              address_country: 'CANADA',
              metadata: {},
              date_created: '2018-12-08T03:01:07.651Z',
              date_modified: '2018-12-08T03:01:07.651Z',
              object: 'address',
              recipient_moved: false,
            },
            from: {
              id: 'adr_210a8d4b0b76d77b',
              description: null,
              name: 'LEORE AVIDAR',
              company: null,
              phone: null,
              email: null,
              address_line1: '210 KING ST STE 6100',
              address_line2: null,
              address_city: 'SAN FRANCISCO',
              address_state: 'CA',
              address_zip: '94107-1741',
              address_country: 'UNITED STATES',
              metadata: {},
              date_created: '2018-12-08T03:01:07.651Z',
              date_modified: '2018-12-08T03:01:07.651Z',
              object: 'address',
            },
            url: 'https://lob-assets.com/postcards/psc_208e45e48d271294.pdf?version=v1&expires=1619218302&signature=NfHHLBSr5tOHA_Z4kij4dKqZG8f3vMDtwvuFVeeF9pV_lylcjLsVVODhNCE5hR6-2slUr6t9WMNsi429Pj7_DA',
            carrier: 'USPS',
            front_template_id: null,
            back_template_id: null,
            front_template_version_id: null,
            back_template_version_id: null,
            tracking_events: [],
            size: '6x11',
            mail_type: 'usps_first_class',
            merge_variables: {},
            thumbnails: [
              {
                small:
                  'https://lob-assets.com/letters/ltr_4868c3b754655f90_thumb_small_1.png?expires=1540372221&signature=a5fRBJ22ZA78Vgpg34M9UfmHWTS3eha',
                medium:
                  'https://lob-assets.com/letters/ltr_4868c3b754655f90_thumb_medium_1.png?expires=1540372221&signature=bAzL8sv935PY09FWSkpDpWKkyvGSWYF',
                large:
                  'https://lob-assets.com/letters/ltr_4868c3b754655f90_thumb_large_1.png?expires=1540372221&signature=gsKvxXgrm4v4iZD3bOibK7jApNkEMdW',
              },
            ],
            expected_delivery_date: '2021-03-30',
            date_created: '2021-03-24T22:51:42.838Z',
            date_modified: '2021-03-24T22:51:42.838Z',
            send_date: '2021-03-24T22:51:42.838Z',
            use_type: 'marketing',
            fsc: false,
            object: 'postcard',
          },
        ],
        object: 'list',
        previous_url: null,
        next_url: null,
        count: 2,
      },
    },
  },
}
export const PostPostcardResponse = {
  description: 'Returns a postcard object',
  headers: {
    'ratelimit-limit': { $ref: '#/components/headers/ratelimit-limit' },
    'ratelimit-remaining': { $ref: '#/components/headers/ratelimit-remaining' },
    'ratelimit-reset': { $ref: '#/components/headers/ratelimit-reset' },
  },
  content: { $ref: '#/components/mediaTypes/postcard' },
}
export const PostResourceProofResponse = {
  description: 'Returns a resource proof object',
  headers: {
    'ratelimit-limit': { $ref: '#/components/headers/ratelimit-limit' },
    'ratelimit-remaining': { $ref: '#/components/headers/ratelimit-remaining' },
    'ratelimit-reset': { $ref: '#/components/headers/ratelimit-reset' },
  },
  content: { $ref: '#/components/mediaTypes/resource_proof' },
}
export const SelfMailerDeletedResponse = {
  description: 'Deleted',
  content: {
    'application/json': {
      schema: SelfMailerDeletionSchema,
      example: { id: 'sfm_123456789', deleted: true },
    },
  },
}
export const AllSelfMailersResponse = {
  description:
    'A dictionary with a data property that contains an array of up to `limit` self_mailers. Each entry in the array is a separate self_mailer. The previous and next page of self_mailers can be retrieved by calling the endpoint contained in the `previous_url` and `next_url` fields in the API response respectively.<br>If no more self_mailers are available beyond the current set of returned results, the `next_url` field will be empty.',
  content: {
    'application/json': {
      schema: z.intersection(
        ListSchema,
        z.object({
          data: z
            .array(SelfMailerSchema)
            .meta({ description: 'list of self_mailers' })
            .exactOptional(),
        }),
      ),
      example: {
        data: [
          {
            id: 'sfm_7239rhwqkrfaskas',
            description: 'April Campaign',
            metadata: {},
            to: {
              id: 'adr_asdi2y3riuasasoi',
              description: 'Harry - Office',
              name: 'Harry Zhang',
              company: 'Lob',
              phone: '5555555555',
              email: 'harry@lob.com',
              metadata: {},
              address_line1: '370 WATER ST',
              address_line2: '',
              address_city: 'SUMMERSIDE',
              address_state: 'PRINCE EDWARD ISLAND',
              address_zip: 'C1N 1C4',
              address_country: 'CANADA',
              recipient_moved: false,
              date_created: '2019-09-20T00:14:00.361Z',
              date_modified: '2019-09-20T00:14:00.361Z',
              object: 'address',
            },
            from: {
              id: 'adr_210a8d4b0b76d77b',
              description: null,
              name: null,
              company: 'LOB',
              phone: null,
              email: null,
              address_line1: '210 KING ST STE 6100',
              address_line2: null,
              address_city: 'SAN FRANCISCO',
              address_state: 'CA',
              address_zip: '94107-1741',
              address_country: 'UNITED STATES',
              metadata: {},
              date_created: '2018-12-08T03:01:07.651Z',
              date_modified: '2018-12-08T03:01:07.651Z',
              object: 'address',
            },
            url: 'https://lob-assets.com/self-mailers/sfm_8ffbe811dea49dcf.pdf?version=v1&expires=1618781264&signature=YP_bCwrgVA2lz1Gr1YVCJN1f-WspUGsH0aJp2ihjfLXU7lDUV12_xRv4uPch0mfWeOOxEqpyP8hGpgvjmQKNAw',
            outside_template_id: 'tmpl_a3cb937f26d7eec',
            inside_template_id: 'tmpl_a3cb937f26d7eec',
            inside_template_version_id: 'vrsn_bfdf70893b00a85',
            outside_template_version_id: 'vrsn_bfdf70893b00a85',
            carrier: 'USPS',
            tracking_events: [],
            thumbnails: [
              {
                small:
                  'https://lob-assets.com/self-mailers/sfm_8ffbe811dea49dcf_thumb_small_1.png?version=v1&expires=1618781264&signature=A7q5HbRO53sUYYnwGlmP5mTS6ylLE7kS2mYhfcEOdexjyqG7UseK0MD26DppE4Q0aE4u2msDVMxd5ukjMerYCg',
                medium:
                  'https://lob-assets.com/self-mailers/sfm_8ffbe811dea49dcf_thumb_medium_1.png?version=v1&expires=1618781264&signature=b9pynuawVpU_vrhnT_mTpksdE-FLF_ZjdIBOFR_ltIzEGlx-VKD4VvZrqP98lG2D8V7UKQ7SdRr2nUAk4LxvCg',
                large:
                  'https://lob-assets.com/self-mailers/sfm_8ffbe811dea49dcf_thumb_large_1.png?version=v1&expires=1618781264&signature=g2jifhCselPqIj8au6lsbJMNFN8ZX3aM6GkLoAXiHBCS8X5mF9nhVbmO0odpnmwNlV1CWIp-MXVsZkC3NmxqBQ',
              },
              {
                small:
                  'https://lob-assets.com/self-mailers/sfm_8ffbe811dea49dcf_thumb_small_2.png?version=v1&expires=1618781264&signature=biJY4-ZbNNRydPYg3cZkq7wxjILbPBK_nIVyoyQsg5X5q4jlsa-2fzeMa48V9jprUetsC6WEuYvasHosRfG_DQ',
                medium:
                  'https://lob-assets.com/self-mailers/sfm_8ffbe811dea49dcf_thumb_medium_2.png?version=v1&expires=1618781264&signature=xEAX7bURyc8fSphacuo5yb7iVIpT8Xvq05KgMaNQS4r3aCpx0z1p42wbPmW758B5Ae0li1YDYvVyzS7qJIoWAw',
                large:
                  'https://lob-assets.com/self-mailers/sfm_8ffbe811dea49dcf_thumb_large_2.png?version=v1&expires=1618781264&signature=NieHDnoQ7STZUvofHrFt7S987CzIkUJWpaSgpVQPZw-C3_wwTPsIrvxYdXEuFrr6ciTUcxRBFPlE0lurmMkyCA',
              },
            ],
            merge_variables: { name: null },
            size: '6x18_bifold',
            mail_type: 'usps_first_class',
            expected_delivery_date: '2021-03-24',
            date_created: '2021-03-16T18:40:40.504Z',
            date_modified: '2021-03-16T18:41:06.691Z',
            send_date: '2021-03-16T18:45:40.493Z',
            deleted: true,
            use_type: 'marketing',
            fsc: false,
            object: 'self_mailer',
          },
          {
            id: 'sfm_8ffbe811dea49dcf',
            description: 'April Campaign',
            metadata: {},
            to: {
              id: 'adr_f9228b743884ff98',
              description: null,
              name: 'AYA',
              company: null,
              phone: null,
              email: null,
              address_line1: '2812 PARK RD',
              address_line2: null,
              address_city: 'CHARLOTTE',
              address_state: 'NC',
              address_zip: '28209-1314',
              address_country: 'UNITED STATES',
              metadata: {},
              date_created: '2021-03-16T18:40:40.410Z',
              date_modified: '2021-03-16T18:40:40.410Z',
              deleted: true,
              object: 'address',
            },
            from: {
              id: 'adr_210a8d4b0b76d77b',
              description: null,
              name: null,
              company: 'LOB',
              phone: null,
              email: null,
              address_line1: '210 KING ST STE 6100',
              address_line2: null,
              address_city: 'SAN FRANCISCO',
              address_state: 'CA',
              address_zip: '94107-1741',
              address_country: 'UNITED STATES',
              metadata: {},
              date_created: '2018-12-08T03:01:07.651Z',
              date_modified: '2018-12-08T03:01:07.651Z',
              object: 'address',
            },
            url: 'https://lob-assets.com/self-mailers/sfm_8ffbe811dea49dcf.pdf?version=v1&expires=1618781264&signature=YP_bCwrgVA2lz1Gr1YVCJN1f-WspUGsH0aJp2ihjfLXU7lDUV12_xRv4uPch0mfWeOOxEqpyP8hGpgvjmQKNAw',
            outside_template_id: 'tmpl_a3cb937f26d7eec',
            inside_template_id: 'tmpl_a3cb937f26d7eec',
            inside_template_version_id: 'vrsn_bfdf70893b00a85',
            outside_template_version_id: 'vrsn_bfdf70893b00a85',
            carrier: 'USPS',
            tracking_events: [],
            thumbnails: [
              {
                small:
                  'https://lob-assets.com/self-mailers/sfm_8ffbe811dea49dcf_thumb_small_1.png?version=v1&expires=1618781264&signature=A7q5HbRO53sUYYnwGlmP5mTS6ylLE7kS2mYhfcEOdexjyqG7UseK0MD26DppE4Q0aE4u2msDVMxd5ukjMerYCg',
                medium:
                  'https://lob-assets.com/self-mailers/sfm_8ffbe811dea49dcf_thumb_medium_1.png?version=v1&expires=1618781264&signature=b9pynuawVpU_vrhnT_mTpksdE-FLF_ZjdIBOFR_ltIzEGlx-VKD4VvZrqP98lG2D8V7UKQ7SdRr2nUAk4LxvCg',
                large:
                  'https://lob-assets.com/self-mailers/sfm_8ffbe811dea49dcf_thumb_large_1.png?version=v1&expires=1618781264&signature=g2jifhCselPqIj8au6lsbJMNFN8ZX3aM6GkLoAXiHBCS8X5mF9nhVbmO0odpnmwNlV1CWIp-MXVsZkC3NmxqBQ',
              },
              {
                small:
                  'https://lob-assets.com/self-mailers/sfm_8ffbe811dea49dcf_thumb_small_2.png?version=v1&expires=1618781264&signature=biJY4-ZbNNRydPYg3cZkq7wxjILbPBK_nIVyoyQsg5X5q4jlsa-2fzeMa48V9jprUetsC6WEuYvasHosRfG_DQ',
                medium:
                  'https://lob-assets.com/self-mailers/sfm_8ffbe811dea49dcf_thumb_medium_2.png?version=v1&expires=1618781264&signature=xEAX7bURyc8fSphacuo5yb7iVIpT8Xvq05KgMaNQS4r3aCpx0z1p42wbPmW758B5Ae0li1YDYvVyzS7qJIoWAw',
                large:
                  'https://lob-assets.com/self-mailers/sfm_8ffbe811dea49dcf_thumb_large_2.png?version=v1&expires=1618781264&signature=NieHDnoQ7STZUvofHrFt7S987CzIkUJWpaSgpVQPZw-C3_wwTPsIrvxYdXEuFrr6ciTUcxRBFPlE0lurmMkyCA',
              },
            ],
            merge_variables: { name: null },
            size: '6x18_bifold',
            mail_type: 'usps_first_class',
            expected_delivery_date: '2021-03-24',
            date_created: '2021-03-16T18:40:40.504Z',
            date_modified: '2021-03-16T18:41:06.691Z',
            send_date: '2021-03-16T18:45:40.493Z',
            deleted: true,
            use_type: 'marketing',
            fsc: true,
            object: 'self_mailer',
          },
        ],
        object: 'list',
        next_url: null,
        previous_url: null,
        count: 2,
      },
    },
  },
}
export const PostSelfMailerResponse = {
  description: 'Returns a self_mailer object',
  headers: {
    'ratelimit-limit': { $ref: '#/components/headers/ratelimit-limit' },
    'ratelimit-remaining': { $ref: '#/components/headers/ratelimit-remaining' },
    'ratelimit-reset': { $ref: '#/components/headers/ratelimit-reset' },
  },
  content: { $ref: '#/components/mediaTypes/self_mailer' },
}
export const SnapPackDeletedResponse = {
  description: 'Deleted',
  content: {
    'application/json': {
      schema: SnapPackDeletionSchema,
      example: { id: 'ord_0d6a16a3fff6318ac8f8008dc1', deleted: true },
    },
  },
}
export const AllSnapPacksResponse = {
  description:
    'A dictionary with a data property that contains an array of up to `limit` snap_packs. Each entry in the array is a separate self_mailer. The previous and next page of snap_packs can be retrieved by calling the endpoint contained in the `previous_url` and `next_url` fields in the API response respectively.<br>If no more snap_packs are available beyond the current set of returned results, the `next_url` field will be empty.',
  content: {
    'application/json': {
      schema: z.intersection(
        ListSchema,
        z.object({
          data: z.array(SnapPackSchema).meta({ description: 'list of snap_packs' }).exactOptional(),
        }),
      ),
      example: {
        data: [
          {
            id: 'ord_0d6a16a3fff6318ac8f8008dc1',
            description: 'April Campaign',
            to: {
              id: 'adr_bae820679f3f536b',
              description: null,
              name: 'HARRY ZHANG',
              company: null,
              phone: null,
              email: null,
              address_line1: '210 KING ST STE 6100',
              address_line2: null,
              address_city: 'SAN FRANCISCO',
              address_state: 'CA',
              address_zip: '94107-1741',
              address_country: 'UNITED STATES',
              metadata: {},
              date_created: '2017-09-05T17:47:53.767Z',
              date_modified: '2017-09-05T17:47:53.767Z',
              deleted: true,
              object: 'address',
            },
            from: {
              id: 'adr_210a8d4b0b76d77b',
              description: null,
              name: 'LEORE AVIDAR',
              company: null,
              phone: null,
              email: null,
              address_line1: '210 KING ST STE 6100',
              address_line2: null,
              address_city: 'SAN FRANCISCO',
              address_state: 'CA',
              address_zip: '94107-1741',
              address_country: 'UNITED STATES',
              metadata: {},
              date_created: '2017-09-05T17:47:53.767Z',
              date_modified: '2017-09-05T17:47:53.767Z',
              deleted: true,
              object: 'address',
            },
            url: 'https://lob-assets.com/order-creatives/ord_0d6a16a3fff6318ac8f8008dc1_comp_a20fd48ba4efda76ee827400d.pdf?version=v1&expires=1618512040&signature=qvyCqXI1ndBvc4AjvG8FlirqLXEcfmYo4sDrRtabaXMOsX88to9G3K49uIk_aqevvZXe8HoRYD_nWydbQHqaCA',
            outside_template_id: 'tmpl_a3cb937f26d7eec',
            inside_template_id: 'tmpl_a3cb937f26d7eec',
            inside_template_version_id: 'vrsn_bfdf70893b00a85',
            outside_template_version_id: 'vrsn_bfdf70893b00a85',
            carrier: 'USPS',
            tracking_events: [],
            thumbnails: [
              {
                small:
                  'https://lob-assets.com/order-creatives/ord_0d6a16a3fff6318ac8f8008dc1_comp_a20fd48ba4efda76ee827400d_thumb_small_1.png?version=v1&expires=1618512040&signature=-bipeUHP-hAMcCBSrWM0ZH1VwRdSPNVGGZN9hAZKr6Lh4ly6uxvratVd5LXJCK_zOEMYk_mTWASt0ge7OY6SDA',
                medium:
                  'https://lob-assets.com/order-creatives/ord_0d6a16a3fff6318ac8f8008dc1_comp_a20fd48ba4efda76ee827400d_thumb_medium_1.png?version=v1&expires=1618512040&signature=ryxN7bsXGtw_GRFSP3Cs3A3IYjxZi3cW9BHDCNgMt6p3nobVmsc_iFHt2e-S7ndAXhhN7nP-MQVov3bt3r37BQ',
                large:
                  'https://lob-assets.com/order-creatives/ord_0d6a16a3fff6318ac8f8008dc1_comp_a20fd48ba4efda76ee827400d_thumb_large_1.png?version=v1&expires=1618512040&signature=kBrm00xkyCkJNJRHxH8HshFaebtOxnzjVWOs1VVmGMuw8H6OBNcMAMxt9s49K0jlpHoh3Nr9uSncEZMQaaNjAg',
              },
              {
                small:
                  'https://lob-assets.com/order-creatives/ord_0d6a16a3fff6318ac8f8008dc1_comp_a20fd48ba4efda76ee827400d_thumb_small_2.png?version=v1&expires=1618512040&signature=3gTgU7Fd3KoT_vNlQnTGptRps5ZgnkhSnPrAwk7L98higIzSwfKoLvuu_DIpMM48dHbxckKT9waR8euJ4KSDBQ',
                medium:
                  'https://lob-assets.com/order-creatives/ord_0d6a16a3fff6318ac8f8008dc1_comp_a20fd48ba4efda76ee827400d_thumb_medium_2.png?version=v1&expires=1618512040&signature=Ue1lw5CMj7KRx6cMQL8xPeazaHCdJzWcACd1w3acuYPnWkVIpSt62OIO7hAtpAQK9xm1dhhlFj0rqRZMdRMMBA',
                large:
                  'https://lob-assets.com/order-creatives/ord_0d6a16a3fff6318ac8f8008dc1_comp_a20fd48ba4efda76ee827400d_thumb_large_2.png?version=v1&expires=1618512040&signature=cICc7HEm1xG_eyM4a_wtvPk2FqoLRmtgGa29kJisWnMIYBL0OkyzG4ZCYGMhp-5cZpJlSpXfTgGKh_Qmeo1TDw',
              },
            ],
            merge_variables: { name: null },
            size: '8.5x11',
            mail_type: 'usps_first_class',
            expected_delivery_date: '2021-03-24',
            date_created: '2021-03-16T18:40:40.504Z',
            date_modified: '2021-03-16T18:40:40.504Z',
            send_date: '2021-03-16T18:45:40.493Z',
            use_type: 'marketing',
            fsc: false,
            color: false,
            object: 'snap_pack',
          },
          {
            id: 'ord_851100000f31bb1a872f794cee',
            description: 'April Campaign',
            to: {
              id: 'adr_f9228b743884ff98',
              description: null,
              name: 'AYA',
              company: null,
              phone: null,
              email: null,
              address_line1: '2812 PARK RD',
              address_line2: null,
              address_city: 'CHARLOTTE',
              address_state: 'NC',
              address_zip: '28209-1314',
              address_country: 'UNITED STATES',
              metadata: {},
              date_created: '2021-03-16T18:40:40.410Z',
              date_modified: '2021-03-16T18:40:40.410Z',
              deleted: true,
              object: 'address',
            },
            from: {
              id: 'adr_210a8d4b0b76d77b',
              description: null,
              name: null,
              company: 'LOB',
              phone: null,
              email: null,
              address_line1: '210 KING ST STE 6100',
              address_line2: null,
              address_city: 'SAN FRANCISCO',
              address_state: 'CA',
              address_zip: '94107-1741',
              address_country: 'UNITED STATES',
              metadata: {},
              date_created: '2018-12-08T03:01:07.651Z',
              date_modified: '2018-12-08T03:01:07.651Z',
              object: 'address',
            },
            url: 'https://lob-assets.com/order-creatives/ord_851100000f31bb1a872f794cee_comp_a20fd48ba4efda76ee827400d.pdf?version=v1&expires=1618512040&signature=qvyCqXI1ndBvc4AjvG8FlirqLXEcfmYo4sDrRtabaXMOsX88to9G3K49uIk_aqevvZXe8HoRYD_nWydbQHqaCA',
            outside_template_id: 'tmpl_a3cb937f26d7eec',
            inside_template_id: 'tmpl_a3cb937f26d7eec',
            inside_template_version_id: 'vrsn_bfdf70893b00a85',
            outside_template_version_id: 'vrsn_bfdf70893b00a85',
            carrier: 'USPS',
            tracking_events: [],
            thumbnails: [
              {
                small:
                  'https://lob-assets.com/order-creatives/ord_851100000f31bb1a872f794cee_comp_a20fd48ba4efda76ee827400d_thumb_small_1.png?version=v1&expires=1618512040&signature=-bipeUHP-hAMcCBSrWM0ZH1VwRdSPNVGGZN9hAZKr6Lh4ly6uxvratVd5LXJCK_zOEMYk_mTWASt0ge7OY6SDA',
                medium:
                  'https://lob-assets.com/order-creatives/ord_851100000f31bb1a872f794cee_comp_a20fd48ba4efda76ee827400d_thumb_medium_1.png?version=v1&expires=1618512040&signature=ryxN7bsXGtw_GRFSP3Cs3A3IYjxZi3cW9BHDCNgMt6p3nobVmsc_iFHt2e-S7ndAXhhN7nP-MQVov3bt3r37BQ',
                large:
                  'https://lob-assets.com/order-creatives/ord_851100000f31bb1a872f794cee_comp_a20fd48ba4efda76ee827400d_thumb_large_1.png?version=v1&expires=1618512040&signature=kBrm00xkyCkJNJRHxH8HshFaebtOxnzjVWOs1VVmGMuw8H6OBNcMAMxt9s49K0jlpHoh3Nr9uSncEZMQaaNjAg',
              },
              {
                small:
                  'https://lob-assets.com/order-creatives/ord_851100000f31bb1a872f794cee_comp_a20fd48ba4efda76ee827400d_thumb_small_2.png?version=v1&expires=1618512040&signature=3gTgU7Fd3KoT_vNlQnTGptRps5ZgnkhSnPrAwk7L98higIzSwfKoLvuu_DIpMM48dHbxckKT9waR8euJ4KSDBQ',
                medium:
                  'https://lob-assets.com/order-creatives/ord_851100000f31bb1a872f794cee_comp_a20fd48ba4efda76ee827400d_thumb_medium_2.png?version=v1&expires=1618512040&signature=Ue1lw5CMj7KRx6cMQL8xPeazaHCdJzWcACd1w3acuYPnWkVIpSt62OIO7hAtpAQK9xm1dhhlFj0rqRZMdRMMBA',
                large:
                  'https://lob-assets.com/order-creatives/ord_851100000f31bb1a872f794cee_comp_a20fd48ba4efda76ee827400d_thumb_large_2.png?version=v1&expires=1618512040&signature=cICc7HEm1xG_eyM4a_wtvPk2FqoLRmtgGa29kJisWnMIYBL0OkyzG4ZCYGMhp-5cZpJlSpXfTgGKh_Qmeo1TDw',
              },
            ],
            merge_variables: { name: null },
            size: '8.5x11',
            mail_type: 'usps_first_class',
            expected_delivery_date: '2021-03-24',
            date_created: '2021-03-16T18:40:40.504Z',
            date_modified: '2021-03-16T18:40:40.504Z',
            send_date: '2021-03-16T18:45:40.493Z',
            use_type: 'marketing',
            fsc: false,
            color: false,
            object: 'snap_pack',
          },
        ],
        object: 'list',
        next_url: null,
        previous_url: null,
        count: 2,
      },
    },
  },
}
export const PostSnapPackResponse = {
  description: 'Returns a snap_pack object',
  headers: {
    'ratelimit-limit': { $ref: '#/components/headers/ratelimit-limit' },
    'ratelimit-remaining': { $ref: '#/components/headers/ratelimit-remaining' },
    'ratelimit-reset': { $ref: '#/components/headers/ratelimit-reset' },
  },
  content: { $ref: '#/components/mediaTypes/snap_pack' },
}
export const TemplateErrorResponse = {
  description: 'Error',
  content: {
    'application/json': {
      schema: ErrorSchema,
      example: { error: { code: 'invalid', message: 'html is required', status_code: 422 } },
    },
  },
}
export const PostTemplateVersionResponse = {
  description: 'Returns the template version with the given template and version ids.',
  headers: {
    'ratelimit-limit': { $ref: '#/components/headers/ratelimit-limit' },
    'ratelimit-remaining': { $ref: '#/components/headers/ratelimit-remaining' },
    'ratelimit-reset': { $ref: '#/components/headers/ratelimit-reset' },
  },
  content: { $ref: '#/components/mediaTypes/template_version' },
}
export const TemplateVersionDeletedResponse = {
  description: 'Deleted',
  content: {
    'application/json': {
      schema: TemplateVersionDeletionSchema,
      example: { value: { id: 'vrsn_123456789', deleted: true } },
    },
  },
}
export const AllTemplateVersionsResponse = {
  description:
    'A dictionary with a data property that contains an array of up to `limit` template versions. Each entry in the array is a separate template version object. The previous and next page of template versions can be retrieved by calling the endpoint contained in the `previous_url` and `next_url` fields in the API response respectively.<br>If no more template versions are available beyond the current set of returned results, the `next_url` field will be empty.',
  content: {
    'application/json': {
      schema: z.intersection(
        ListSchema,
        z.object({
          data: z
            .array(TemplateVersionSchema)
            .meta({ description: 'list of template versions' })
            .exactOptional(),
        }),
      ),
      example: {
        data: [
          {
            id: 'vrsn_4d6ff5d868bf630',
            description: 'Second Version',
            html: 'Second HTML for ',
            date_created: '2017-11-09T05:09:03.665Z',
            date_modified: '2018-05-22T22:01:10.479Z',
            object: 'version',
          },
          {
            id: 'vrsn_2a17159c1911919',
            description: 'Test Template',
            html: 'HTML for ',
            date_created: '2017-11-09T05:08:40.004Z',
            date_modified: '2018-05-22T22:01:11.309Z',
            object: 'version',
          },
        ],
        object: 'list',
        count: 2,
      },
    },
  },
}
export const TemplateDeletedResponse = {
  description: 'Deleted',
  content: {
    'application/json': {
      schema: TemplateDeletionSchema,
      example: { value: { id: 'tmpl_123456789', deleted: true } },
    },
  },
}
export const AllTemplatesResponse = {
  description:
    'A dictionary with a data property that contains an array of up to `limit` templates. Each entry in the array is a separate template. The previous and next page of templates can be retrieved by calling the endpoint contained in the `previous_url` and `next_url` fields in the API response respectively.<br>If no more templates are available beyond the current set of returned results, the `next_url` field will be empty.',
  content: {
    'application/json': {
      schema: z.intersection(
        ListSchema,
        z.object({
          data: z.array(TemplateSchema).meta({ description: 'list of templates' }).exactOptional(),
        }),
      ),
      example: {
        data: [
          {
            id: 'tmpl_d5a5a89da9106f8',
            description: 'Test Template',
            versions: [
              {
                id: 'vrsn_232a02fb8224791',
                suggest_json_editor: true,
                description: 'Test Template',
                engine: 'legacy',
                html: 'HTML for ',
                date_created: '2019-07-27T23:49:01.512Z',
                date_modified: '2019-07-27T23:49:01.512Z',
                object: 'version',
              },
            ],
            published_version: {
              id: 'vrsn_232a02fb8224791',
              suggest_json_editor: false,
              description: 'Test Template',
              engine: 'handlebars',
              html: 'HTML for ',
              date_created: '2019-07-27T23:49:01.512Z',
              date_modified: '2019-07-27T23:49:01.512Z',
              object: 'version',
            },
            metadata: {},
            date_created: '2019-07-27T23:49:01.511Z',
            date_modified: '2019-07-27T23:49:01.511Z',
            object: 'template',
          },
          {
            id: 'tmpl_59b2150ae120887',
            description: 'Test Template',
            versions: [
              {
                id: 'vrsn_2a7eb63ccb795b9',
                description: 'Test Template',
                html: 'HTML for ',
                date_created: '2019-03-29T10:22:34.643Z',
                date_modified: '2019-03-29T10:22:34.643Z',
                object: 'version',
              },
            ],
            published_version: {
              id: 'vrsn_2a7eb63ccb795b9',
              description: 'Test Template',
              html: 'HTML for ',
              date_created: '2019-03-29T10:22:34.643Z',
              date_modified: '2019-03-29T10:22:34.643Z',
              object: 'version',
            },
            metadata: {},
            date_created: '2019-03-29T10:22:34.642Z',
            date_modified: '2019-03-29T10:22:34.642Z',
            object: 'template',
          },
        ],
        object: 'list',
        previous_url: null,
        next_url:
          'https://api.lob.com/v1/templates?limit=2&after=eyJkYXRlT2Zmc2V0IjoiMjAxOS0wMy0yOVQxMDoyMjozNC42NDJaIiwiaWRPZmZzZXQiOiJ0bXBsXzU5YjIxNTBhZTEyMDg4NyJ9',
        count: 2,
      },
    },
  },
}
export const AllUploadsResponse = {
  description: 'An array of matching uploads. Each entry in the array is a separate upload.',
  content: {
    'application/json': {
      schema: z.array(UploadSchema),
      example: [
        {
          id: 'upl_71be866e430b11e9',
          accountId: 'fa9ea650fc7b31a89f92',
          campaignId: 'cmp_1933ad629bae1408',
          mode: 'test',
          failuresUrl: 'https://www.example.com',
          originalFilename: 'my_audience.csv',
          state: 'Draft',
          totalMailpieces: 100,
          failedMailpieces: 5,
          validatedMailpieces: 95,
          bytesProcessed: 17268,
          dateCreated: '2017-09-05T17:47:53.767Z',
          dateModified: '2017-09-05T17:47:53.767Z',
          requiredAddressColumnMapping: {
            name: 'recipient_name',
            address_line1: 'primary_line',
            address_city: 'city',
            address_state: 'state',
            address_zip: 'zip_code',
          },
          optionalAddressColumnMapping: {
            address_line2: 'secondary_line',
            company: 'company',
            address_country: 'country',
          },
          mergeVariableColumnMapping: { gift_code: 'code' },
          metadata: { columns: ['recipient_name', 'zip_code'] },
        },
      ],
    },
  },
}
export const UploadValidationErrorResponse = {
  description: 'Validation Error',
  content: {
    'application/json': {
      schema: z.object({
        detail: z
          .array(
            z.object({
              loc: z.array(z.union([z.string(), z.int()])),
              msg: z.string(),
              type: z.string(),
            }),
          )
          .exactOptional(),
      }),
    },
  },
}
export const UploadNotFoundResponse = {
  description: 'Not Found Error',
  content: {
    'application/json': {
      schema: ErrorSchema,
      example: { error: { code: 'not_found', message: 'upload not found', status_code: 404 } },
    },
  },
}
export const UploadExportErrorResponse = {
  description: 'Create Export Error',
  content: {
    'application/json': {
      schema: z
        .object({
          code: z
            .union([z.literal(400), z.literal(404)])
            .meta({ description: 'A conventional HTTP status code' }),
          message: z
            .string()
            .meta({ description: 'A human-readable message with more details about the error' }),
          errors: z
            .array(z.string())
            .meta({ description: 'An array of pre-defined strings that identify an error' }),
        })
        .meta({
          examples: [
            {
              code: 400,
              message: "Invalid body, check 'errors' property for more info.",
              errors: ['type must be a string'],
            },
          ],
        }),
    },
  },
}
export const UsAutocompletionsErrorResponse = {
  description: 'Error',
  content: {
    'application/json': {
      schema: ErrorSchema,
      example: {
        error: { code: 'invalid', message: 'address_prefix is required', status_code: 422 },
      },
    },
  },
}
export const UsAutocompletionsResponse = {
  description: 'Returns a US autocompletion object.',
  headers: {
    'ratelimit-limit': { $ref: '#/components/headers/ratelimit-limit' },
    'ratelimit-remaining': { $ref: '#/components/headers/ratelimit-remaining' },
    'ratelimit-reset': { $ref: '#/components/headers/ratelimit-reset' },
  },
  content: {
    'application/json': {
      schema: UsAutocompletionsSchema,
      examples: {
        basic: {
          value: {
            id: 'us_auto_a3ac97bcfbb2460ab20c',
            suggestions: [
              {
                primary_line: '185 BAYSIDE VILLAGE PL',
                city: 'SAN FRANCISCO',
                state: 'CA',
                zip_code: '94107',
              },
              {
                primary_line: '185 BRANNAN ST',
                city: 'SAN FRANCISCO',
                state: 'CA',
                zip_code: '94107',
              },
              {
                primary_line: '185 BONIFACIO ST',
                city: 'SAN FRANCISCO',
                state: 'CA',
                zip_code: '94107',
              },
              {
                primary_line: '185 BLAIR TER',
                city: 'SAN FRANCISCO',
                state: 'CA',
                zip_code: '94107',
              },
              {
                primary_line: '185 BLUXOME ST',
                city: 'SAN FRANCISCO',
                state: 'CA',
                zip_code: '94107',
              },
              {
                primary_line: '210 KING ST',
                city: 'SAN FRANCISCO',
                state: 'CA',
                zip_code: '94107',
              },
              {
                primary_line: '185 BRYANT ST',
                city: 'SAN FRANCISCO',
                state: 'CA',
                zip_code: '94107',
              },
            ],
            object: 'us_autocompletion',
          },
        },
        test: {
          value: {
            id: 'us_auto_a3ac97bcfbb2460ab20c',
            suggestions: [
              { primary_line: '1 TELEPHONE RD', city: 'OXFORD', state: 'AR', zip_code: '72565' },
              { primary_line: '1 TELEGA PL', city: 'PALMDALE', state: 'CA', zip_code: '93550' },
              { primary_line: '1 TELEGRAM AVE', city: 'ELMONT', state: 'NY', zip_code: '11003' },
              {
                primary_line: '1 TELEGRAM AVE',
                city: 'GARDEN CITY',
                state: 'KS',
                zip_code: '67846',
              },
              {
                primary_line: '1 TELEGRAPH HILL RD',
                city: 'HOLMDEL',
                state: 'NJ',
                zip_code: '07733',
              },
              {
                primary_line: '1 TELEGRAPH HILL RD S',
                city: 'HOLMDEL',
                state: 'NJ',
                zip_code: '07733',
              },
              {
                primary_line: '1 TELEGRAPH HILL BLVD',
                city: 'SAN FRANCISCO',
                state: 'CA',
                zip_code: '94133',
              },
            ],
            object: 'us_autocompletion',
          },
        },
      },
    },
  },
}
export const ReverseGeocodeLookupsErrorResponse = {
  description: 'Error',
  content: {
    'application/json': {
      schema: ErrorSchema,
      example: { error: { code: 'invalid', message: 'latitude is required', status_code: 422 } },
    },
  },
}
export const ReverseGeocodeLookupsResponse = {
  description: 'Returns a zip lookup object if a valid zip was provided.',
  headers: {
    'ratelimit-limit': { $ref: '#/components/headers/ratelimit-limit' },
    'ratelimit-remaining': { $ref: '#/components/headers/ratelimit-remaining' },
    'ratelimit-reset': { $ref: '#/components/headers/ratelimit-reset' },
  },
  content: {
    'application/json': {
      schema: ReverseGeocodeSchema,
      example: {
        id: 'us_reverse_geocode_8a013f3e',
        addresses: [
          {
            components: { zip_code: '94107', zip_code_plus_4: '1702' },
            location_analysis: { latitude: 37.78271, longitude: -122.416202, distance: 1.32 },
          },
          {
            components: { zip_code: '94107', zip_code_plus_4: '1702' },
            location_analysis: { latitude: 37.782917, longitude: -122.416131, distance: 1.33 },
          },
        ],
      },
    },
  },
}
export const UsVerificationsResponse = {
  description: 'Returns a US verification object.',
  headers: {
    'ratelimit-limit': { $ref: '#/components/headers/ratelimit-limit' },
    'ratelimit-remaining': { $ref: '#/components/headers/ratelimit-remaining' },
    'ratelimit-reset': { $ref: '#/components/headers/ratelimit-reset' },
  },
  content: {
    'application/json': {
      schema: UsVerificationSchema,
      examples: {
        basic: {
          value: {
            id: 'us_ver_c7cb63d68f8d6',
            recipient: 'LOB.COM',
            primary_line: '210 KING ST',
            secondary_line: '',
            urbanization: '',
            last_line: 'SAN FRANCISCO CA 94107-1702',
            deliverability: 'deliverable',
            valid_address: true,
            components: {
              primary_number: '210',
              street_predirection: '',
              street_name: 'KING',
              street_suffix: 'ST',
              street_postdirection: '',
              secondary_designator: '',
              secondary_number: '',
              pmb_designator: '',
              pmb_number: '',
              extra_secondary_designator: '',
              extra_secondary_number: '',
              city: 'SAN FRANCISCO',
              state: 'CA',
              zip_code: '94107',
              zip_code_plus_4: '1702',
              zip_code_type: 'standard',
              delivery_point_barcode: '941071702108',
              address_type: 'commercial',
              record_type: 'street',
              default_building_address: false,
              county: 'SAN FRANCISCO',
              county_fips: '06075',
              carrier_route: 'C032',
              carrier_route_type: 'city_delivery',
              po_box_only_flag: 'N',
              latitude: 37.77597542841264,
              longitude: -122.3929557343685,
            },
            deliverability_analysis: {
              dpv_confirmation: 'Y',
              dpv_cmra: 'N',
              dpv_vacant: 'N',
              dpv_active: 'Y',
              dpv_inactive_reason: '',
              dpv_throwback: 'N',
              dpv_non_delivery_day_flag: 'N',
              dpv_non_delivery_day_values: '',
              dpv_no_secure_location: 'N',
              dpv_door_not_accessible: 'N',
              dpv_footnotes: ['AA', 'BB'],
              ews_match: false,
              lacs_indicator: '',
              lacs_return_code: '',
              suite_return_code: '',
            },
            lob_confidence_score: { score: 100, level: 'high' },
            object: 'us_verification',
          },
        },
        test: {
          value: {
            id: 'us_ver_po_box',
            recipient: 'TEST KEYS DO NOT VERIFY ADDRESSES',
            primary_line: 'PO BOX 720114',
            secondary_line: '',
            urbanization: '',
            last_line: 'SAN FRANCISCO CA 94172-0114',
            deliverability: 'deliverable',
            valid_address: true,
            components: {
              primary_number: '720114',
              street_predirection: '',
              street_name: 'PO BOX',
              street_suffix: '',
              street_postdirection: '',
              secondary_designator: '',
              secondary_number: '',
              pmb_designator: '',
              pmb_number: '',
              extra_secondary_designator: '',
              extra_secondary_number: '',
              city: 'SAN FRANCISCO',
              state: 'CA',
              zip_code: '94172',
              zip_code_plus_4: '0114',
              zip_code_type: 'po_box',
              delivery_point_barcode: '941720114146',
              address_type: 'residential',
              record_type: 'po_box',
              default_building_address: false,
              county: 'SAN FRANCISCO',
              county_fips: '06075',
              carrier_route: 'BOO2',
              carrier_route_type: 'po_box',
              po_box_only_flag: '',
              latitude: 37.75971500260575,
              longitude: -122.69397561170017,
            },
            deliverability_analysis: {
              dpv_confirmation: 'Y',
              dpv_cmra: 'N',
              dpv_vacant: 'N',
              dpv_active: 'Y',
              dpv_inactive_reason: '',
              dpv_throwback: '',
              dpv_non_delivery_day_flag: '',
              dpv_non_delivery_day_values: '',
              dpv_no_secure_location: '',
              dpv_door_not_accessible: '',
              dpv_footnotes: ['AA', 'BB'],
              ews_match: false,
              lacs_indicator: '',
              lacs_return_code: '',
              suite_return_code: '',
            },
            object: 'us_verification',
          },
        },
      },
    },
  },
}
export const ZipLookupsErrorResponse = {
  description: 'Error',
  content: {
    'application/json': {
      schema: ErrorSchema,
      example: { error: { code: 'invalid', message: 'zip_code is required', status_code: 422 } },
    },
  },
}
export const ZipLookupsResponse = {
  description: 'Returns a zip lookup object if a valid zip was provided.',
  headers: {
    'ratelimit-limit': { $ref: '#/components/headers/ratelimit-limit' },
    'ratelimit-remaining': { $ref: '#/components/headers/ratelimit-remaining' },
    'ratelimit-reset': { $ref: '#/components/headers/ratelimit-reset' },
  },
  content: {
    'application/json': {
      schema: ZipSchema,
      example: {
        id: 'us_zip_c7cb63d68f8d6',
        cities: [
          {
            city: 'SAN FRANCISCO',
            state: 'CA',
            county: 'SAN FRANCISCO',
            county_fips: '06075',
            preferred: true,
          },
        ],
        zip_code_type: 'standard',
        object: 'us_zip_lookup',
        zip_code: '94107',
      },
    },
  },
}
export const EventsResponse = {
  description: 'Returns an `event` object to the specified server.',
  content: {
    'application/json': {
      schema: EventsSchema,
      example: {
        event_type: {
          resource: 'postcards',
          enabled_for_test: true,
          id: 'postcard.created',
          object: 'event_type',
        },
        reference_id: 'psc_d2d10a2e9cba991c',
        id: 'evt_d95ff8ffd2b5cfb4',
        date_created: '2016-12-04T22:50:08.180Z',
        body: {
          id: 'psc_d2d10a2e9cba991c',
          description: 'Test Postcard',
          metadata: {},
          to: {
            id: 'adr_8e783523dd7f0e70',
            description: 'Test Recipient Address',
            name: 'Harry Zhang',
            company: 'LOB',
            phone: null,
            email: null,
            address_line1: '123 TEST ST',
            address_line2: 'UNIT 1',
            address_city: 'SAN FRANCISCO',
            address_state: 'CA',
            address_zip: '94107',
            address_country: 'UNITED STATES',
            metadata: {},
            date_created: '2016-12-04T10:51:51.844Z',
            date_modified: '2016-12-04T10:51:51.844Z',
            object: 'address',
          },
          from: {
            id: 'adr_d2e26faf793ed422',
            description: 'Test Sender Address',
            name: 'Harry Zhang',
            company: 'LOB',
            phone: null,
            email: null,
            address_line1: '123 TEST ST',
            address_line2: 'UNIT 1',
            address_city: 'SAN FRANCISCO',
            address_state: 'CA',
            address_zip: '94107',
            address_country: 'UNITED STATES',
            metadata: {},
            date_created: '2016-12-04T10:51:51.845Z',
            date_modified: '2016-12-04T10:51:51.845Z',
            object: 'address',
          },
          url: 'https://lob-assets.com/postcards/psc_d2d10a2e9cba991c.pdf?expires=1540372221&signature=dNE8OtbDymujUxBIMYle4H1cv1aZNFk',
          front_template_id: null,
          back_template_id: null,
          carrier: 'USPS',
          tracking_events: [],
          thumbnails: [
            {
              small:
                'https://lob-assets.com/postcards/psc_d2d10a2e9cba991c_thumb_small_1.png?expires=1540372221&signature=McmqScxPgbe7yQY5X31U3vhU8VUlfA1',
              medium:
                'https://lob-assets.com/postcards/psc_d2d10a2e9cba991c_thumb_medium_1.png?expires=1540372221&signature=VBClptOuCcj9Ybay6gE5aetT5j3C7KS',
              large:
                'https://lob-assets.com/postcards/psc_d2d10a2e9cba991c_thumb_large_1.png?expires=1540372221&signature=RAHpIwoYKYM17f0bbaoOiamCkjpzYfH',
            },
            {
              small:
                'https://lob-assets.com/postcards/psc_d2d10a2e9cba991c_thumb_small_1.png?expires=1540372221&signature=5biHoaCmkphQaGJymOZxmTF0hHdiH4N',
              medium:
                'https://lob-assets.com/postcards/psc_d2d10a2e9cba991c_thumb_medium_1.png?expires=1540372221&signature=1ApGx0kn5EO4qQKGJzCe6zEPnQpzpRY',
              large:
                'https://lob-assets.com/postcards/psc_d2d10a2e9cba991c_thumb_large_1.png?expires=1540372221&signature=z80p90RBak6T26IAfg5yg7a6qKF53a8',
            },
          ],
          merge_variables: null,
          mail_type: 'usps_first_class',
          size: '4x6',
          expected_delivery_date: '2016-12-09',
          date_created: '2016-12-04T10:51:51.843Z',
          date_modified: '2016-12-04T10:51:51.843Z',
          send_date: '2016-12-04T10:56:51.843Z',
          object: 'postcard',
        },
        object: 'event',
      },
    },
  },
}
export const TrackingEventsResponse = {
  description: 'Returns a `tracking_event` object to the specified server.',
  content: {
    'application/json': {
      schema: z.xor([TrackingEventNormalSchema, TrackingEventCertifiedSchema]),
      examples: {
        normal: {
          value: {
            id: 'evnt_9e84094c9368cfb',
            type: 'normal',
            name: 'In Local Area',
            details: null,
            location: '72231',
            time: '2016-06-30T15:51:41.000Z',
            date_created: '2016-06-30T17:41:59.771Z',
            date_modified: '2016-06-30T17:41:59.771Z',
            object: 'tracking_event',
          },
        },
        certified: {
          value: {
            id: 'evnt_9e84094c9368cfb',
            type: 'certified',
            name: 'Delivered',
            details: {
              event: 'delivered',
              description: 'Package has been delivered.',
              notes: 'Delivered, Front Desk/Reception/Mail Room',
              action_required: false,
            },
            location: '33408',
            time: '2019-10-08T19:41:00Z',
            date_created: '2019-10-08T19:41:00Z',
            date_modified: '2019-10-08T19:41:00Z',
            object: 'tracking_event',
          },
        },
      },
    },
  },
}

export const getAccountsHandler = defineHandler({})

export const getAddressesHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(10)
      .meta({ examples: [10] })
      .exactOptional(),
    'before/after': z
      .intersection(
        z.object({
          before: z
            .string()
            .meta({
              description:
                'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
            })
            .exactOptional(),
          after: z
            .string()
            .meta({
              description:
                'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
            })
            .exactOptional(),
        }),
        z.union([z.any(), z.any()]),
      )
      .exactOptional(),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    date_created: DateFilterSchema.exactOptional(),
    metadata: MetadataSchema.exactOptional(),
  }),
  response: z.intersection(
    ListSchema,
    z.object({
      data: z.array(AddressSchema).meta({ description: 'list of addresses' }).exactOptional(),
    }),
  ),
})

export const postAddressesHandler = defineHandler({
  form: z.union([AddressEditableUsSchema, AddressEditableIntlSchema]),
  json: AddressEditableSchema,
  response: AddressSchema,
})

export const getAddressesAdrIdHandler = defineHandler({
  param: z.object({ adr_id: AdrIdSchema }),
  response: AddressSchema,
})

export const deleteAddressesAdrIdHandler = defineHandler({
  param: z.object({ adr_id: AdrIdSchema }),
  response: AddressDeletionSchema,
})

export const postBankAccountsBankIdVerifyHandler = defineHandler({
  param: z.object({ bank_id: BankIdSchema }),
  form: z.union([
    z.strictObject({
      amounts: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z
            .array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(1).max(100),
              ),
            )
            .length(2),
        )
        .meta({
          description:
            'In live mode, an array containing the two microdeposit amounts (in cents) placed in the bank account. In test mode, no microdeposits will be placed, so any two integers between `1` and `100` will work.',
        }),
    }),
    z.strictObject({
      descriptor_code: z
        .string()
        .regex(/^[Ss][Mm][A-Za-z0-9]{4}$/)
        .length(6)
        .meta({
          description:
            'The 6-character code (beginning with `SM`) found in the statement descriptor of the $0.01 microdeposit placed in the bank account.',
        }),
    }),
  ]),
  json: BankAccountVerifySchema,
})

export const getBankAccountsBankIdHandler = defineHandler({
  param: z.object({ bank_id: BankIdSchema }),
})

export const deleteBankAccountsBankIdHandler = defineHandler({
  param: z.object({ bank_id: BankIdSchema }),
  response: BankDeletionSchema,
})

export const getBankAccountsHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(10)
      .meta({ examples: [10] })
      .exactOptional(),
    'before/after': z
      .intersection(
        z.object({
          before: z
            .string()
            .meta({
              description:
                'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
            })
            .exactOptional(),
          after: z
            .string()
            .meta({
              description:
                'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
            })
            .exactOptional(),
        }),
        z.union([z.any(), z.any()]),
      )
      .exactOptional(),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    date_created: DateFilterSchema.exactOptional(),
    metadata: MetadataSchema.exactOptional(),
  }),
  response: z.intersection(
    ListSchema,
    z.object({
      data: z
        .array(BankAccountSchema)
        .meta({ description: 'list of bank_accounts' })
        .exactOptional(),
    }),
  ),
})

export const postBankAccountsHandler = defineHandler({
  form: BankAccountBaseSchema,
  json: BankAccountBaseSchema,
})

export const getBillingGroupsBgIdHandler = defineHandler({ param: z.object({ bg_id: BgIdSchema }) })

export const postBillingGroupsBgIdHandler = defineHandler({
  param: z.object({ bg_id: BgIdSchema }),
  form: BillingGroupBaseSchema,
  json: BillingGroupBaseSchema,
})

export const getBillingGroupsHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(10)
      .meta({ examples: [10] })
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    date_created: DateFilterSchema.exactOptional(),
    date_modified: DateFilterSchema.exactOptional(),
    sort_by: z
      .intersection(
        z.object({
          date_created: z.enum(['asc', 'desc']).exactOptional(),
          date_modified: z.enum(['asc', 'desc']).exactOptional(),
        }),
        z.union([z.any(), z.any()]),
      )
      .exactOptional(),
  }),
})

export const postBillingGroupsHandler = defineHandler({
  form: BillingGroupEditableSchema,
  json: BillingGroupEditableSchema,
})

export const getBookletsBookletIdHandler = defineHandler({
  param: z.object({ booklet_id: BookletIdSchema }),
})

export const deleteBookletsBookletIdHandler = defineHandler({
  param: z.object({ booklet_id: BookletIdSchema }),
  response: BookletDeletionSchema,
})

export const getBookletsHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(10)
      .meta({ examples: [10] })
      .exactOptional(),
    'before/after': z
      .intersection(
        z.object({
          before: z
            .string()
            .meta({
              description:
                'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
            })
            .exactOptional(),
          after: z
            .string()
            .meta({
              description:
                'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
            })
            .exactOptional(),
        }),
        z.union([z.any(), z.any()]),
      )
      .exactOptional(),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    date_created: DateFilterSchema.exactOptional(),
    metadata: MetadataSchema.exactOptional(),
    send_date: SendDateSchema.exactOptional(),
    mail_type: MailTypeSchema.exactOptional(),
    sort_by: z
      .intersection(
        z.object({
          date_created: z.enum(['asc', 'desc']).exactOptional(),
          send_date: z.enum(['asc', 'desc']).exactOptional(),
        }),
        z.union([z.any(), z.any()]),
      )
      .exactOptional(),
    campaign_id: CampaignIdSchema.exactOptional(),
    status: StatusSchema.exactOptional(),
  }),
  response: z.intersection(
    ListSchema,
    z.object({
      data: z.array(BookletSchema).meta({ description: 'list of booklets' }).exactOptional(),
    }),
  ),
})

export const postBookletsHandler = defineHandler({
  query: z.object({
    idempotency_key: z
      .string()
      .max(256)
      .meta({ examples: ['026e7634-24d7-486c-a0bb-4a17fd0eebc5'] })
      .exactOptional(),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .max(256)
      .meta({ examples: ['026e7634-24d7-486c-a0bb-4a17fd0eebc5'] })
      .exactOptional(),
  }),
  form: z.intersection(
    z.intersection(
      z.intersection(
        z.object({
          to: z
            .union([
              AdrIdSchema,
              z.union([
                InlineAddressUsSchema,
                z.intersection(
                  z.intersection(
                    AddressEditableIntlSchema,
                    z
                      .looseObject({})
                      .refine((val) =>
                        ['address_line1', 'address_country'].every((key) => key in val),
                      ),
                  ),
                  z.union([z.any(), z.any()]),
                ),
              ]),
            ])
            .meta({
              description:
                'Must either be an address ID or an inline object with correct address parameters. If an object is used, an address will be created, corrected, and standardized for free whenever possible using our US Address Verification engine (if it is a US address), and returned back with an ID. Depending on your <a href="https://dashboard.lob.com/#/settings/editions" target="_blank">Print & Mail Edition</a>, US addresses may also be run through <a href="#tag/National-Change-of-Address">National Change of Address Linkage(NCOALink)</a>. Non-US addresses will be standardized into uppercase only. If a US address used does not meet your account’s <a href="https://dashboard.lob.com/#/settings/account" target="_blank">US Mail strictness setting</a>, the request will fail. <a href="https://help.lob.com/print-and-mail/all-about-addresses" target="_blank">Lob Guide: Verification of Mailing Addresses</a>',
            })
            .exactOptional(),
        }),
        z.object({
          from: z
            .union([
              AdrIdSchema,
              z.union([
                InlineAddressUsSchema,
                z.intersection(
                  z.intersection(
                    AddressEditableIntlSchema,
                    z
                      .looseObject({})
                      .refine((val) =>
                        ['address_line1', 'address_country'].every((key) => key in val),
                      ),
                  ),
                  z.union([z.any(), z.any()]),
                ),
              ]),
            ])
            .meta({
              description:
                'Must either be an address ID or an inline object with correct address parameters. Must be a US address unless using a `custom_envelope`. All addresses will be standardized into uppercase without being modified by verification.',
            })
            .exactOptional(),
        }),
      ),
      z.object({
        description: ResourceDescriptionSchema.exactOptional(),
        metadata: MetadataSchema.exactOptional(),
        mail_type: MailTypeSchema.exactOptional(),
        merge_variables: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .object({})
              .nullable()
              .meta({
                description:
                  'You can input a merge variable payload object to your template or QR code redirect URLs to render dynamic content. For example, if you have a template like: `{{variable_name}}`, pass in `{"variable_name": "Harry"}` to render `Harry`. `merge_variables` must be an object. Any type of value is accepted as long as the object is valid JSON; you can use `strings`, `numbers`, `booleans`, `arrays`, `objects`, or `null`. The max length of the object is 25,000 characters. If you call `JSON.stringify` on your object, it can be no longer than 25,000 characters. Your variable names cannot contain any whitespace or any of the following special characters: `!`, `"`, `#`, `%`, `&`, `\'`, `(`, `)`, `*`, `+`, `,`, `/`, `;`, `<`, `=`, `>`, `@`, `[`, `\\`, `]`, `^`, `` ` ``, `{`, `|`, `}`, `~`. More instructions can be found in <a href="https://help.lob.com/print-and-mail/designing-mail-creatives/dynamic-personalization#using-html-and-merge-variables-10" target="_blank">our guide to using html and merge variables</a>. Depending on your <a href="https://dashboard.lob.com/#/settings/account" target="_blank">Merge Variable strictness</a> setting, if you define variables in your HTML but do not pass them here, you will either receive an error or the variable will render as an empty string. These settings only apply on HTML templates and not on QR code redirect URLs.',
              }),
          )
          .exactOptional(),
        send_date: SendDateSchema.exactOptional(),
        print_speed: PrintSpeedSchema.exactOptional(),
      }),
    ),
    z
      .looseObject({
        file: z
          .union([
            HtmlStringSchema,
            TmplIdSchema,
            RemoteFileUrlSchema,
            z.string().regex(/^(?!https:\/\/)[a-zA-Z0-9@:%._+~#=\/]{1,256}.(html?|pdf)$/),
          ])
          .meta({
            description:
              'Notes:\n- HTML merge variables should not include delimiting whitespace.\n- All pages of a supplied PDF file must be sized per the `size` attribute, while supplied HTML will be rendered and trimmed to as many `size` pages as necessary.\n- For design specifications, please see our <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/letter_template.pdf" target="_blank">PDF</a> and [HTML](#section/HTML-Examples) templates.\nSee <a href="https://lob.com/pricing/print-mail#compare" target="_blank">pricing</a> for extra costs incurred.',
          }),
        mail_type: MailTypeSchema.exactOptional(),
        billing_group_id: BillingGroupIdSchema.exactOptional(),
        qr_code: z
          .object({
            position: z
              .literal('relative')
              .meta({
                description:
                  "Sets how a QR code is being positioned in the document. Together with this, you should provide one of 'top' or 'bottom', and one of 'left' or 'right'.",
              }),
            top: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({
                description:
                  'Vertical distance (in inches) to place QR code from the top. Only allowed if "bottom" isn\'t provided.',
              })
              .exactOptional(),
            right: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({
                description:
                  'Horizontal distance (in inches) to place QR code from the right. Only allowed if "left" isn\'t provided.',
              })
              .exactOptional(),
            left: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({
                description:
                  'Horizontal distance (in inches) to place QR code from the left. Only allowed if "right" isn\'t provided.',
              })
              .exactOptional(),
            bottom: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({
                description:
                  'Vertical distance (in inches) to place QR code from the bottom. Only allowed if "top" isn\'t provided.',
              })
              .exactOptional(),
            redirect_url: z
              .string()
              .meta({
                description:
                  'The url to redirect the user when a QR code is scanned. The URL can be a literal URL, a template URL containing merge variables, or consist entirely of merge variables. For example, `https://www.example.com` or `https://www.example.com?q={{name}}` or `{{name}}`, respectively. When a merge variable exists in the URL, it is replaced with data from merge_variables. If the variable does not exist, then nothing with be replaced and the destination URL will be the same as the input URL. More details on merge variables can be found in <a href="https://help.lob.com/print-and-mail/designing-mail-creatives/adding-qr-codes#destination-url-and-redirects" target="_blank">our help center</a>.',
              }),
            width: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({
                description:
                  'The size (in inches) of the QR code with a minimum of 1 inch. All QR codes are generated as a square.',
              }),
            pages: z
              .string()
              .meta({
                description:
                  'Specify the pages where the QR code should be stamped in a comma separated format. Your QR code can be printed in the same position on multiple pages. For postcards, the values should either be "front", "back" (for either front or back) or "front,back" (for the QR code to be printed on both sides). For self-mailers and snap packs, the values should either be "inside", "outside" (for either inside or outside) or "inside,outside" (for the QR code to be printed on both sides). For letters and booklets, the values can be specific page numbers ("1", "3"), page number ranges such as "1-3", or a comma separated combination of both ("1,3,5-7").',
              })
              .exactOptional(),
            logo: z
              .object({
                url: z
                  .string()
                  .regex(/^https:\/\/[-a-zA-Z0-9@:%._+~#=\/]{1,256}.(png|jpe?g)$/)
                  .meta({
                    description:
                      'The public URL of the logo image to be retrieved and placed over the center of the QR code.',
                  })
                  .exactOptional(),
              })
              .meta({
                description:
                  'Allows specifying a logo to be placed over the center of the QR code.  Logos must be in PNG or JPEG format and have a maximum file size of 1 MB.',
              })
              .exactOptional(),
            style: z
              .object({
                background_color: z
                  .string()
                  .regex(/^#[A-Fa-f0-9]{6}$/)
                  .meta({
                    description:
                      'The background color of the QR code in hexadecimal format. For example, `#000000` is black and `#FFFFFF` is white.',
                  })
                  .exactOptional(),
                foreground_color: z
                  .string()
                  .regex(/^#[A-Fa-f0-9]{6}$/)
                  .meta({
                    description:
                      'The foreground color of the QR code in hexadecimal format. For example, `#000000` is black and `#FFFFFF` is white.',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'Customizes the appearance of the QR code.' })
              .exactOptional(),
          })
          .meta({
            description: 'Customize and place a QR code on the creative at the required position.',
          })
          .exactOptional(),
        use_type: BookletUseTypeSchema,
        fsc: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'This is in beta. Contact support@lob.com or your account contact to learn more. Not available for `A4` and `us_legal` letter size.',
          })
          .exactOptional(),
        size: BookletSizeSchema,
        pages: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description:
              'Pages specifies the total number of pages in a booklet, where four pages make up one sheet. Pages must always be in increments of four to maintain booklet integrity. For a booklet with dimensions of 8.375x5.375 inches, we allow for 8, 12, 16, 20, 24, 28, or 32 pages.',
          }),
        source_material: BookletSourceMaterialSchema.exactOptional(),
        print_speed: PrintSpeedSchema.exactOptional(),
      })
      .refine((val) => ['to', 'from'].every((key) => key in val)),
  ),
  json: BookletEditableSchema,
})

export const getBuckslipsHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(10)
      .meta({ examples: [10] })
      .exactOptional(),
    'before/after': z
      .intersection(
        z.object({
          before: z
            .string()
            .meta({
              description:
                'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
            })
            .exactOptional(),
          after: z
            .string()
            .meta({
              description:
                'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
            })
            .exactOptional(),
        }),
        z.union([z.any(), z.any()]),
      )
      .exactOptional(),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
})

export const postBuckslipsHandler = defineHandler({
  form: z.intersection(
    BuckslipBaseSchema,
    z.object({
      front: z
        .union([RemoteFileUrlSchema, LocalFilePathSchema])
        .meta({ description: 'A PDF template for the front of the buckslip' }),
      back: z
        .union([RemoteFileUrlSchema, LocalFilePathSchema])
        .meta({ description: 'A PDF template for the back of the buckslip' })
        .exactOptional(),
    }),
  ),
  json: BuckslipEditableSchema,
})

export const getBuckslipsBuckslipIdHandler = defineHandler({
  param: z.object({ buckslip_id: BuckslipIdSchema }),
})

export const deleteBuckslipsBuckslipIdHandler = defineHandler({
  param: z.object({ buckslip_id: BuckslipIdSchema }),
  response: BuckslipDeletionSchema,
})

export const patchBuckslipsBuckslipIdHandler = defineHandler({
  param: z.object({ buckslip_id: BuckslipIdSchema }),
  form: z.object({
    description: BuckslipDescriptionSchema.exactOptional(),
    auto_reorder: z
      .stringbool()
      .meta({ description: 'Allows for auto reordering' })
      .exactOptional(),
    reorder_quantity: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number().min(5000).max(10000000),
      )
      .meta({
        description:
          'The quantity of items to be reordered (only required when auto_reorder is true).',
      })
      .exactOptional(),
  }),
  json: BuckslipUpdatableSchema,
})

export const getBuckslipsBuckslipIdOrdersHandler = defineHandler({
  param: z.object({ buckslip_id: BuckslipIdSchema }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(10)
      .meta({ examples: [10] })
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
  }),
})

export const postBuckslipsBuckslipIdOrdersHandler = defineHandler({
  param: z.object({ buckslip_id: BuckslipIdSchema }),
  form: z.object({
    quantity: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(5000).max(10000000),
      )
      .meta({ description: 'The quantity of buckslips in the order (minimum 5,000).' }),
  }),
  json: BuckslipOrderEditableSchema,
})

export const postBulkUsVerificationsHandler = defineHandler({
  query: z.object({ case: z.enum(['upper', 'proper']).default('upper').exactOptional() }),
  form: z.object({
    addresses: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(MultipleComponentsSchema).min(1).max(20),
    ),
  }),
  json: MultipleComponentsListSchema,
  response: UsVerificationsSchema,
})

export const postBulkIntlVerificationsHandler = defineHandler({
  form: z.object({
    addresses: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(MultipleComponentsIntlSchema).min(1).max(20),
    ),
  }),
  json: IntlVerificationsPayloadSchema,
  response: IntlVerificationsSchema,
})

export const getCampaignsHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(10)
      .meta({ examples: [10] })
      .exactOptional(),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    'before/after': z
      .intersection(
        z.object({
          before: z
            .string()
            .meta({
              description:
                'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
            })
            .exactOptional(),
          after: z
            .string()
            .meta({
              description:
                'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
            })
            .exactOptional(),
        }),
        z.union([z.any(), z.any()]),
      )
      .exactOptional(),
  }),
  response: z.intersection(
    ListSchema,
    z.object({
      data: z.array(CampaignSchema).meta({ description: 'list of campaigns' }).exactOptional(),
    }),
  ),
})

export const postCampaignsHandler = defineHandler({
  header: z.object({ 'x-lang-output': z.enum(['native', 'match']).exactOptional() }),
  form: z.object({
    billing_group_id: z
      .string()
      .regex(/^bg_[a-zA-Z0-9]+$/)
      .nullable()
      .meta({ description: 'Unique identifier prefixed with `bg_`.' })
      .exactOptional(),
    name: z.string().meta({ description: 'Name of the campaign.' }),
    description: ResourceDescriptionSchema.exactOptional(),
    schedule_type: CmpScheduleTypeSchema,
    target_delivery_date: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'If `schedule_type` is `target_delivery_date`, provide a targeted delivery date for mail pieces in this campaign.',
      })
      .exactOptional(),
    send_date: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description:
          'If `schedule_type` is `scheduled_send_date`, provide a date to send this campaign.',
      })
      .exactOptional(),
    cancel_window_campaign_minutes: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .nullable()
          .meta({
            description: 'A window, in minutes, within which the campaign can be canceled.',
          }),
      )
      .exactOptional(),
    metadata: MetadataSchema.exactOptional(),
    use_type: CmpUseTypeSchema,
    auto_cancel_if_ncoa: z
      .stringbool()
      .meta({
        description:
          'Whether or not a mail piece should be automatically canceled and not sent if the address is updated via NCOA.',
      })
      .exactOptional(),
    print_speed: PrintSpeedSchema.exactOptional(),
  }),
  json: CampaignWritableSchema,
})

export const getCampaignsCmpIdHandler = defineHandler({ param: z.object({ cmp_id: CmpIdSchema }) })

export const deleteCampaignsCmpIdHandler = defineHandler({
  param: z.object({ cmp_id: CmpIdSchema }),
  response: z
    .object({
      id: CmpIdSchema.exactOptional(),
      deleted: z
        .boolean()
        .meta({ description: 'True if the resource has been successfully deleted.' })
        .exactOptional(),
    })
    .meta({
      description:
        "Lob uses RESTful HTTP response codes to indicate success or failure of an API request. In general, 2xx indicates success, 4xx indicate an input error, and 5xx indicates an error on Lob's end.",
    }),
})

export const patchCampaignsCmpIdHandler = defineHandler({
  param: z.object({ cmp_id: CmpIdSchema }),
  form: z.object({
    name: z.string().exactOptional(),
    description: ResourceDescriptionSchema.exactOptional(),
    schedule_type: CmpScheduleTypeSchema.exactOptional(),
    target_delivery_date: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'If `schedule_type` is `target_delivery_date`, provide a targeted delivery date for mail pieces in this campaign.',
      })
      .exactOptional(),
    send_date: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'If `schedule_type` is `scheduled_send_date`, provide a date to send this campaign.',
      })
      .exactOptional(),
    cancel_window_campaign_minutes: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: 'A window, in minutes, within which the campaign can be canceled.' })
      .exactOptional(),
    metadata: MetadataSchema.exactOptional(),
    is_draft: z
      .stringbool()
      .meta({
        description:
          'Whether or not the campaign is still a draft. Can either be excluded or `false`.',
      })
      .exactOptional(),
    use_type: CmpUseTypeSchema.exactOptional(),
    auto_cancel_if_ncoa: z
      .stringbool()
      .meta({
        description:
          'Whether or not a mail piece should be automatically canceled and not sent if the address is updated via NCOA.',
      })
      .exactOptional(),
  }),
  json: CampaignUpdatableSchema,
})

export const postCampaignsCmpIdSendHandler = defineHandler({
  param: z.object({ cmp_id: CmpIdSchema }),
})

export const getCardsHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(10)
      .meta({ examples: [10] })
      .exactOptional(),
    'before/after': z
      .intersection(
        z.object({
          before: z
            .string()
            .meta({
              description:
                'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
            })
            .exactOptional(),
          after: z
            .string()
            .meta({
              description:
                'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
            })
            .exactOptional(),
        }),
        z.union([z.any(), z.any()]),
      )
      .exactOptional(),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
})

export const postCardsHandler = defineHandler({
  form: z.intersection(
    CardBaseSchema,
    z.object({
      front: z
        .union([RemoteFileUrlSchema, LocalFilePathSchema])
        .meta({ description: 'A PDF template for the front of the card' }),
      back: z
        .union([RemoteFileUrlSchema, LocalFilePathSchema])
        .default(
          'https://s3.us-west-2.amazonaws.com/public.lob.com/assets/card_blank_horizontal.pdf',
        )
        .meta({ description: 'A PDF template for the back of the card' })
        .exactOptional(),
    }),
  ),
  json: CardEditableSchema,
})

export const getCardsCardIdHandler = defineHandler({ param: z.object({ card_id: CardIdSchema }) })

export const postCardsCardIdHandler = defineHandler({
  param: z.object({ card_id: CardIdSchema }),
  form: z.object({
    description: CardDescriptionSchema.exactOptional(),
    auto_reorder: z
      .stringbool()
      .meta({ description: 'Allows for auto reordering' })
      .exactOptional(),
    reorder_quantity: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number().min(10000).max(10000000),
      )
      .meta({
        description:
          'The quantity of items to be reordered (only required when auto_reorder is true).',
      })
      .exactOptional(),
  }),
  json: CardUpdatableSchema,
})

export const deleteCardsCardIdHandler = defineHandler({
  param: z.object({ card_id: CardIdSchema }),
  response: CardDeletionSchema,
})

export const getCardsCardIdOrdersHandler = defineHandler({
  param: z.object({ card_id: CardIdSchema }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(10)
      .meta({ examples: [10] })
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
  }),
})

export const postCardsCardIdOrdersHandler = defineHandler({
  param: z.object({ card_id: CardIdSchema }),
  form: z.object({
    quantity: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(10000).max(10000000),
      )
      .meta({ description: 'The quantity of cards in the order (minimum 10,000).' }),
  }),
  json: CardOrderEditableSchema,
})

export const getChecksHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(10)
      .meta({ examples: [10] })
      .exactOptional(),
    'before/after': z
      .intersection(
        z.object({
          before: z
            .string()
            .meta({
              description:
                'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
            })
            .exactOptional(),
          after: z
            .string()
            .meta({
              description:
                'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
            })
            .exactOptional(),
        }),
        z.union([z.any(), z.any()]),
      )
      .exactOptional(),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    date_created: DateFilterSchema.exactOptional(),
    metadata: MetadataSchema.exactOptional(),
    scheduled: z.stringbool().exactOptional(),
    send_date: SendDateSchema.exactOptional(),
    mail_type: MailTypeSchema.exactOptional(),
    sort_by: z
      .intersection(
        z.object({
          date_created: z.enum(['asc', 'desc']).exactOptional(),
          send_date: z.enum(['asc', 'desc']).exactOptional(),
        }),
        z.union([z.any(), z.any()]),
      )
      .exactOptional(),
    status: StatusSchema.exactOptional(),
  }),
  response: z.intersection(
    ListSchema,
    z.object({
      data: z.array(CheckSchema).meta({ description: 'list of checks' }).exactOptional(),
    }),
  ),
})

export const postChecksHandler = defineHandler({
  query: z.object({
    idempotency_key: z
      .string()
      .max(256)
      .meta({ examples: ['026e7634-24d7-486c-a0bb-4a17fd0eebc5'] })
      .exactOptional(),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .max(256)
      .meta({ examples: ['026e7634-24d7-486c-a0bb-4a17fd0eebc5'] })
      .exactOptional(),
  }),
  form: z.union([
    z.intersection(
      z.any(),
      z.intersection(
        z.intersection(
          z.intersection(
            z.object({
              description: ResourceDescriptionSchema.exactOptional(),
              metadata: MetadataSchema.exactOptional(),
              merge_variables: z
                .preprocess(
                  (val) => (val === 'null' ? null : val),
                  z
                    .object({})
                    .nullable()
                    .meta({
                      description:
                        'You can input a merge variable payload object to your template or QR code redirect URLs to render dynamic content. For example, if you have a template like: `{{variable_name}}`, pass in `{"variable_name": "Harry"}` to render `Harry`. `merge_variables` must be an object. Any type of value is accepted as long as the object is valid JSON; you can use `strings`, `numbers`, `booleans`, `arrays`, `objects`, or `null`. The max length of the object is 25,000 characters. If you call `JSON.stringify` on your object, it can be no longer than 25,000 characters. Your variable names cannot contain any whitespace or any of the following special characters: `!`, `"`, `#`, `%`, `&`, `\'`, `(`, `)`, `*`, `+`, `,`, `/`, `;`, `<`, `=`, `>`, `@`, `[`, `\\`, `]`, `^`, `` ` ``, `{`, `|`, `}`, `~`. More instructions can be found in <a href="https://help.lob.com/print-and-mail/designing-mail-creatives/dynamic-personalization#using-html-and-merge-variables-10" target="_blank">our guide to using html and merge variables</a>. Depending on your <a href="https://dashboard.lob.com/#/settings/account" target="_blank">Merge Variable strictness</a> setting, if you define variables in your HTML but do not pass them here, you will either receive an error or the variable will render as an empty string. These settings only apply on HTML templates and not on QR code redirect URLs.',
                    }),
                )
                .exactOptional(),
              send_date: SendDateSchema.exactOptional(),
            }),
            z.object({
              mail_type: z
                .literal('usps_first_class')
                .default('usps_first_class')
                .meta({ description: 'Checks must be sent `usps_first_class`' })
                .exactOptional(),
              memo: z
                .string()
                .max(40)
                .nullable()
                .meta({ description: 'Text to include on the memo line of the check.' })
                .exactOptional(),
              check_number: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(1).max(500000000),
                )
                .meta({
                  description:
                    'An integer that designates the check number.\nIf `check_number` is not provided, checks created from a new `bank_account` will start at `10000` and increment with each check created with the `bank_account`.\nA provided `check_number` overrides the defaults. Subsequent checks created with the same `bank_account` will increment from the provided check number.',
                })
                .exactOptional(),
              message: z
                .string()
                .max(400)
                .meta({
                  description:
                    'Max of 400 characters to be included at the bottom of the check page.',
                })
                .exactOptional(),
              use_type: ChkUseTypeSchema.exactOptional(),
            }),
          ),
          z.object({
            to: z
              .union([AdrIdSchema, InlineAddressUsChkSchema])
              .meta({
                description:
                  'Must either be an address ID or an inline object with correct address parameters. Checks cannot be sent internationally (`address_country` must be `US`). The total string of the sum of `address_line1` and `address_line2` must be no longer than 50 characters combined. If an object is used, an address will be created, corrected, and standardized for free whenever possible using our US Address Verification engine, and returned back with an ID. Depending on your <a href="https://dashboard.lob.com/#/settings/editions" target="_blank">Print & Mail Edition</a>, addresses may also be run through [National Change of Address (NCOALink)](#tag/National-Change-of-Address). If an address used does not meet your account’s <a href="https://dashboard.lob.com/#/settings/account" target="_blank">US Mail Strictness Setting</a>, the request will fail. <a href="https://help.lob.com/print-and-mail/all-about-addresses" target="_blank">More about verification of mailing addresses</a>',
              })
              .exactOptional(),
          }),
        ),
        z
          .looseObject({
            from: z
              .union([AdrIdSchema, InlineAddressUsSchema])
              .meta({
                description:
                  'Must either be an address ID or an inline object with correct address parameters. Must either be an address ID or an inline object with correct address parameters. All addresses will be standardized into uppercase without being modified by verification.',
              }),
            bank_account: z.intersection(
              BankIdNoDescriptionSchema,
              z.string().meta({ description: 'The id for a verified bank account.' }),
            ),
            amount: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.float32().max(999999.99),
              )
              .meta({
                description:
                  'The payment amount to be sent in US dollars. Amounts will be rounded to two decimal places.',
              }),
            logo: z
              .union([
                z.string().regex(/^https:\/\/[-a-zA-Z0-9@:%._+~#=\/]{1,256}.(png|jpg)$/),
                z.string().regex(/^(?!https:\/\/)[a-zA-Z0-9@:%._+~#=\/]{1,256}.(png|jpg)$/),
              ])
              .meta({
                description:
                  'Accepts a remote URL or local file upload to an image to print (in grayscale) in the upper-left corner of your check. Image requirements:\n\n  * RGB or CMYK\n\n  * square\n\n  * minimum size: 100px x 100px\n\n  * transparent backgrond\n\n  * `png` or `jpg`',
              })
              .exactOptional(),
            check_bottom: z
              .union([HtmlStringSchema, TmplIdSchema, RemoteFileUrlSchema, LocalFilePathSchema])
              .meta({
                description:
                  'The artwork to use on the bottom of the check page.\n\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- PDF, PNG, and JPGs must be sized at 8.5"x11" at 300 DPI, while supplied HTML will be rendered and trimmed to fit on a 8.5"x11" page.\n- The check bottom will always be printed in black & white.\n- Must conform to <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/check_bottom_template.pdf" target="_blank">this template</a>.\n\nNeed more help? Consult our [HTML examples](#section/HTML-Examples).',
              })
              .exactOptional(),
            attachment: z
              .union([HtmlStringSchema, TmplIdSchema, RemoteFileUrlSchema, LocalFilePathSchema])
              .meta({
                description:
                  'A document to include with the check.\n\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- All pages of PDF, PNG, and JPGs must be sized at 8.5"x11" at 300 DPI, while supplied HTML will be rendered and trimmed to as many 8.5"x11" pages as necessary.\n- If a PDF is provided, it must be 6 pages or fewer.\n- The attachment will be printed double-sided in black & white and will be included in the envelope after the check page.\n- Please follow these <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/check_attachment_template.pdf" target="_blank">design guidelines</a>.\n\nSee <a href="https://lob.com/pricing/print-mail#compare" target="_blank">pricing</a> for extra costs incurred. Need more help? Consult our [HTML examples](#section/HTML-Examples).',
              })
              .exactOptional(),
            billing_group_id: BillingGroupIdSchema.exactOptional(),
            use_type: ChkUseTypeSchema,
            service_request_number: ServiceRequestNumberSchema.exactOptional(),
            print_speed: PrintSpeedSchema.exactOptional(),
          })
          .refine((val) => ['to'].every((key) => key in val)),
      ),
    ),
    z.intersection(
      z.any(),
      z.intersection(
        z.intersection(
          z.intersection(
            z.object({
              description: ResourceDescriptionSchema.exactOptional(),
              metadata: MetadataSchema.exactOptional(),
              merge_variables: z
                .preprocess(
                  (val) => (val === 'null' ? null : val),
                  z
                    .object({})
                    .nullable()
                    .meta({
                      description:
                        'You can input a merge variable payload object to your template or QR code redirect URLs to render dynamic content. For example, if you have a template like: `{{variable_name}}`, pass in `{"variable_name": "Harry"}` to render `Harry`. `merge_variables` must be an object. Any type of value is accepted as long as the object is valid JSON; you can use `strings`, `numbers`, `booleans`, `arrays`, `objects`, or `null`. The max length of the object is 25,000 characters. If you call `JSON.stringify` on your object, it can be no longer than 25,000 characters. Your variable names cannot contain any whitespace or any of the following special characters: `!`, `"`, `#`, `%`, `&`, `\'`, `(`, `)`, `*`, `+`, `,`, `/`, `;`, `<`, `=`, `>`, `@`, `[`, `\\`, `]`, `^`, `` ` ``, `{`, `|`, `}`, `~`. More instructions can be found in <a href="https://help.lob.com/print-and-mail/designing-mail-creatives/dynamic-personalization#using-html-and-merge-variables-10" target="_blank">our guide to using html and merge variables</a>. Depending on your <a href="https://dashboard.lob.com/#/settings/account" target="_blank">Merge Variable strictness</a> setting, if you define variables in your HTML but do not pass them here, you will either receive an error or the variable will render as an empty string. These settings only apply on HTML templates and not on QR code redirect URLs.',
                    }),
                )
                .exactOptional(),
              send_date: SendDateSchema.exactOptional(),
            }),
            z.object({
              mail_type: z
                .literal('usps_first_class')
                .default('usps_first_class')
                .meta({ description: 'Checks must be sent `usps_first_class`' })
                .exactOptional(),
              memo: z
                .string()
                .max(40)
                .nullable()
                .meta({ description: 'Text to include on the memo line of the check.' })
                .exactOptional(),
              check_number: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(1).max(500000000),
                )
                .meta({
                  description:
                    'An integer that designates the check number.\nIf `check_number` is not provided, checks created from a new `bank_account` will start at `10000` and increment with each check created with the `bank_account`.\nA provided `check_number` overrides the defaults. Subsequent checks created with the same `bank_account` will increment from the provided check number.',
                })
                .exactOptional(),
              message: z
                .string()
                .max(400)
                .meta({
                  description:
                    'Max of 400 characters to be included at the bottom of the check page.',
                })
                .exactOptional(),
              use_type: ChkUseTypeSchema.exactOptional(),
            }),
          ),
          z.object({
            to: z
              .union([AdrIdSchema, InlineAddressUsChkSchema])
              .meta({
                description:
                  'Must either be an address ID or an inline object with correct address parameters. Checks cannot be sent internationally (`address_country` must be `US`). The total string of the sum of `address_line1` and `address_line2` must be no longer than 50 characters combined. If an object is used, an address will be created, corrected, and standardized for free whenever possible using our US Address Verification engine, and returned back with an ID. Depending on your <a href="https://dashboard.lob.com/#/settings/editions" target="_blank">Print & Mail Edition</a>, addresses may also be run through [National Change of Address (NCOALink)](#tag/National-Change-of-Address). If an address used does not meet your account’s <a href="https://dashboard.lob.com/#/settings/account" target="_blank">US Mail Strictness Setting</a>, the request will fail. <a href="https://help.lob.com/print-and-mail/all-about-addresses" target="_blank">More about verification of mailing addresses</a>',
              })
              .exactOptional(),
          }),
        ),
        z
          .looseObject({
            from: z
              .union([AdrIdSchema, InlineAddressUsSchema])
              .meta({
                description:
                  'Must either be an address ID or an inline object with correct address parameters. Must either be an address ID or an inline object with correct address parameters. All addresses will be standardized into uppercase without being modified by verification.',
              }),
            bank_account: z.intersection(
              BankIdNoDescriptionSchema,
              z.string().meta({ description: 'The id for a verified bank account.' }),
            ),
            amount: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.float32().max(999999.99),
              )
              .meta({
                description:
                  'The payment amount to be sent in US dollars. Amounts will be rounded to two decimal places.',
              }),
            logo: z
              .union([
                z.string().regex(/^https:\/\/[-a-zA-Z0-9@:%._+~#=\/]{1,256}.(png|jpg)$/),
                z.string().regex(/^(?!https:\/\/)[a-zA-Z0-9@:%._+~#=\/]{1,256}.(png|jpg)$/),
              ])
              .meta({
                description:
                  'Accepts a remote URL or local file upload to an image to print (in grayscale) in the upper-left corner of your check. Image requirements:\n\n  * RGB or CMYK\n\n  * square\n\n  * minimum size: 100px x 100px\n\n  * transparent backgrond\n\n  * `png` or `jpg`',
              })
              .exactOptional(),
            check_bottom: z
              .union([HtmlStringSchema, TmplIdSchema, RemoteFileUrlSchema, LocalFilePathSchema])
              .meta({
                description:
                  'The artwork to use on the bottom of the check page.\n\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- PDF, PNG, and JPGs must be sized at 8.5"x11" at 300 DPI, while supplied HTML will be rendered and trimmed to fit on a 8.5"x11" page.\n- The check bottom will always be printed in black & white.\n- Must conform to <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/check_bottom_template.pdf" target="_blank">this template</a>.\n\nNeed more help? Consult our [HTML examples](#section/HTML-Examples).',
              })
              .exactOptional(),
            attachment: z
              .union([HtmlStringSchema, TmplIdSchema, RemoteFileUrlSchema, LocalFilePathSchema])
              .meta({
                description:
                  'A document to include with the check.\n\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- All pages of PDF, PNG, and JPGs must be sized at 8.5"x11" at 300 DPI, while supplied HTML will be rendered and trimmed to as many 8.5"x11" pages as necessary.\n- If a PDF is provided, it must be 6 pages or fewer.\n- The attachment will be printed double-sided in black & white and will be included in the envelope after the check page.\n- Please follow these <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/check_attachment_template.pdf" target="_blank">design guidelines</a>.\n\nSee <a href="https://lob.com/pricing/print-mail#compare" target="_blank">pricing</a> for extra costs incurred. Need more help? Consult our [HTML examples](#section/HTML-Examples).',
              })
              .exactOptional(),
            billing_group_id: BillingGroupIdSchema.exactOptional(),
            use_type: ChkUseTypeSchema,
            service_request_number: ServiceRequestNumberSchema.exactOptional(),
            print_speed: PrintSpeedSchema.exactOptional(),
          })
          .refine((val) => ['to'].every((key) => key in val)),
      ),
    ),
  ]),
  json: CheckEditableSchema,
})

export const getChecksChkIdHandler = defineHandler({ param: z.object({ chk_id: ChkIdSchema }) })

export const deleteChecksChkIdHandler = defineHandler({
  param: z.object({ chk_id: ChkIdSchema }),
  response: CheckDeletionSchema,
})

export const postCreativesHandler = defineHandler({
  header: z.object({ 'x-lang-output': z.enum(['native', 'match']).exactOptional() }),
  form: z.union([
    z.intersection(
      z.object({
        resource_type: z
          .literal('postcard')
          .meta({ description: 'Mailpiece type for the creative' }),
        campaign_id: CmpIdSchema,
        front: z
          .union([TmplIdSchema, LocalFilePathSchema])
          .meta({
            description:
              'The artwork to use as the front of your postcard.\n\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- PDF, PNG, and JPGs must be sized at 4.25"x6.25", 6.25"x9.25", or 6.25"x11.25" at 300 DPI, while supplied HTML template will be rendered to the specified `size`.\n\nSee [here](#section/HTML-Examples) for HTML examples.\n',
          }),
        back: z
          .union([TmplIdSchema, LocalFilePathSchema])
          .meta({
            description:
              'The artwork to use as the back of your postcard creative.\n\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- PDF, PNG, and JPGs must be sized at 4.25"x6.25", 6.25"x9.25", or 6.25"x11.25" at 300 DPI, while supplied HTML template will be rendered to the specified `size`.\n- Be sure to leave room for address and postage information by following the templates provided here:\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/postcards/4x6_postcard.pdf" target="_blank">4x6 template</a>\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/postcards/6x9_postcard.pdf" target="_blank">6x9 template</a>\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/postcards/6x11_postcard.pdf" target="_blank">6x11 template</a>\n\n\nSee [here](#section/HTML-Examples) for HTML examples.\n',
          }),
        details: WritableSchema,
      }),
      z.object({
        from: z
          .union([AdrIdSchema, InlineAddressUsSchema])
          .meta({
            description:
              'Must either be an address ID or an inline object with correct address parameters. All addresses will be standardized into uppercase without being modified by verification.',
          })
          .exactOptional(),
        description: ResourceDescriptionSchema.exactOptional(),
        metadata: MetadataSchema.exactOptional(),
      }),
    ),
    z.intersection(
      z
        .looseObject({
          resource_type: z
            .literal('letter')
            .meta({ description: 'Mailpiece type for the creative' }),
          campaign_id: CmpIdSchema,
          details: z
            .object({
              address_placement: AddressPlacementSchema.exactOptional(),
              add_on_types: z
                .preprocess(
                  (val) => (val === 'null' ? null : val),
                  z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(LetterAddOnTypesSchema).min(0).max(3),
                    )
                    .nullable()
                    .meta({
                      description:
                        'An array containing the types of add-ons for the Letter Creative.',
                    }),
                )
                .exactOptional(),
              buckslips: z
                .preprocess(
                  (val) => (val === 'null' ? null : val),
                  z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(BuckslipIdSchema).min(0).max(1),
                    )
                    .nullable()
                    .meta({
                      description:
                        'A single-element array containing an existing buckslip id in a string format. See [buckslips](#tag/Buckslips) for more information. Note that buckslip letter campaigns require a minimum send quantity of 5,000 letters per campaign.',
                    }),
                )
                .exactOptional(),
              cards: z
                .preprocess(
                  (val) => (val === 'null' ? null : val),
                  z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(CardIdSchema).min(0).max(1),
                    )
                    .nullable()
                    .meta({
                      description:
                        'A single-element array containing an existing card id in a string format. See [cards](#tag/Cards) for more information.',
                    }),
                )
                .exactOptional(),
              color: z
                .stringbool()
                .meta({
                  description:
                    'Set this key to `true` if you would like to print in color. Set to `false` if you would like to print in black and white.',
                }),
              custom_envelope: UserProvidedSchema.exactOptional(),
              double_sided: z
                .stringbool()
                .default(true)
                .meta({
                  description:
                    'Set this attribute to `true` for double sided printing, or `false` for for single sided printing. Defaults to `true`.',
                })
                .exactOptional(),
              extra_service: ExtraServiceSchema.exactOptional(),
              mail_type: MailTypeSchema.exactOptional(),
              qr_code: QrCodeCampaignsSchema.exactOptional(),
            })
            .meta({
              description:
                'Properties that the letters in your Creative should have. See the `qr_code` attribute below to add a QR code to your creative.',
            }),
          file: z
            .union([TmplIdSchema, LocalFilePathSchema])
            .meta({
              description:
                'Notes:\n- HTML merge variables should not include delimiting whitespace.\n- All pages of a supplied PDF file must be sized at 8.5"x11", while supplied HTML will be rendered and trimmed to as many 8.5"x11" pages as necessary.\n- For design specifications, please see our <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/letter_template.pdf" target="_blank">PDF</a> and [HTML](#section/HTML-Examples) templates.\n- If a `custom_envelope` is used, follow <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/letter_custom_envelope.pdf" target="_blank">this template</a>.\n- For domestic destinations, the file limit is 60 pages single-sided or 120 pages double-sided. For international destinations, the file limit is 6 pages single-sided or 12 pages double-sided. PDFs that surpass the file limit will error, while HTML that renders more pages than the file limit will be trimmed.\n- Any letters over 6 pages single-sided or 12 pages double-sided will be placed in a <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/letter_flat_template.pdf" target="_blank">flat envelope</a> instead of the standard double window envelope.\n\nSee <a href="https://lob.com/pricing/print-mail#compare" target="_blank">pricing</a> for extra costs incurred.',
            }),
        })
        .refine((val) => ['from'].every((key) => key in val)),
      z.object({
        from: z
          .union([AdrIdSchema, InlineAddressUsSchema])
          .meta({
            description:
              'Must either be an address ID or an inline object with correct address parameters. All addresses will be standardized into uppercase without being modified by verification.',
          })
          .exactOptional(),
        description: ResourceDescriptionSchema.exactOptional(),
        metadata: MetadataSchema.exactOptional(),
      }),
    ),
    z.intersection(
      z.object({
        resource_type: z
          .literal('self_mailer')
          .meta({ description: 'Mailpiece type for the creative' }),
        campaign_id: CmpIdSchema,
        inside: z
          .union([TmplIdSchema, LocalFilePathSchema])
          .meta({
            description:
              'The artwork to use as the inside of your self mailer creative.\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- PDF, PNG, and JPGs must be sized at 6.25"x18.25", 12.25"x9.25" or 11.25"x9.25" at 300 DPI, while supplied HTML template will be rendered to the specified `size`.\n- Be sure to leave room for address and postage information by following the templates provided here:\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/self_mailers/6x18_sfm_bifold_template.pdf" target="_blank">6x18 bifold template</a>\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/self_mailers/11x9_sfm_bifold_template.pdf" target="_blank">11x9 bifold template</a>\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/self_mailers/12x9_sfm_bifold_template.pdf" target="_blank">12x9 bifold template</a>\n\n\nSee [here](#section/HTML-Examples) for HTML examples.\n',
          }),
        outside: z
          .union([TmplIdSchema, LocalFilePathSchema])
          .meta({
            description:
              'The artwork to use as the outside of your self mailer creative.\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- PDF, PNG, and JPGs must be sized at 6.25"x18.25", 12.25"x9.25" or 11.25"x9.25" at 300 DPI, while supplied HTML template will be rendered to the specified `size`.\n- Be sure to leave room for address and postage information by following the templates provided here:\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/self_mailers/6x18_sfm_bifold_template.pdf" target="_blank">6x18 bifold template</a>\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/self_mailers/11x9_sfm_bifold_template.pdf" target="_blank">11x9 bifold template</a>\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/self_mailers/12x9_sfm_bifold_template.pdf" target="_blank">12x9 bifold template</a>\n\n\nSee [here](#section/HTML-Examples) for HTML examples.\n',
          }),
        details: Writable3Schema,
      }),
      z.object({
        from: z
          .union([AdrIdSchema, InlineAddressUsSchema])
          .meta({
            description:
              'Must either be an address ID or an inline object with correct address parameters. All addresses will be standardized into uppercase without being modified by verification.',
          })
          .exactOptional(),
        description: ResourceDescriptionSchema.exactOptional(),
        metadata: MetadataSchema.exactOptional(),
      }),
    ),
  ]),
  json: CreativeWritableSchema,
})

export const getCreativesCrvIdHandler = defineHandler({ param: z.object({ crv_id: CrvIdSchema }) })

export const patchCreativesCrvIdHandler = defineHandler({
  param: z.object({ crv_id: CrvIdSchema }),
  form: z.object({
    from: z
      .union([AdrIdSchema, InlineAddressUsSchema])
      .meta({
        description:
          'Must either be an address ID or an inline object with correct address parameters. All addresses will be standardized into uppercase without being modified by verification.',
      })
      .exactOptional(),
    description: ResourceDescriptionSchema.exactOptional(),
    metadata: MetadataSchema.exactOptional(),
  }),
  json: CreativeBaseSchema,
})

export const postIdentityValidationHandler = defineHandler({
  form: z.union([RecipientInputSchema, CompanyInputSchema]),
  json: IdentityValidationWritableSchema,
  response: IdentityValidationSchema,
})

export const getInformedDeliveryCampaignsHandler = defineHandler({
  response: z.intersection(
    ListSchema,
    z.object({
      data: z
        .array(ResponseSchema)
        .meta({ description: 'list of Informed Delivery campaigns' })
        .exactOptional(),
    }),
  ),
})

export const postInformedDeliveryCampaignsHandler = defineHandler({
  form: z.intersection(
    z.intersection(
      z.object({
        quantity: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(2).max(10000000),
          )
          .meta({
            description:
              'The number of mail pieces that will be part of this Informed Delivery campaign. USPS requires that IMB Codes are in sequence, so any mail pieces sent beyond this quantity will be rejected.\n',
          })
          .exactOptional(),
        status: z.string().exactOptional(),
        ride_along_url: z
          .string()
          .regex(/^https:\/\/.{5,247}$/)
          .min(10)
          .max(255)
          .meta({
            description:
              'To qualify as part of a promotion, the base domain must match the domain used to register the promotion.\nI.e. If the promo was registered with https://lob.com then you could use any variation of https://lob.com such as\nhttps://lob.com/promotions/promo_123\n',
          })
          .exactOptional(),
        start_date: z.iso
          .date()
          .meta({
            description:
              'The first date that mail can be handed off to USPS and still included in the informed delivery campaign.\nThe start date must be at least two days in the future. The end date will be automatically calculated to be 45 days from the start.\nFor Target Delivery Date, recommended to set the start date to the earliest possible date (2 days from now).\n',
          })
          .exactOptional(),
        brand_name: z
          .string()
          .meta({
            description:
              'The brand name you would like included in the informed delivery email. Will default to the “company” on the users account.',
          })
          .exactOptional(),
        usps_title: z
          .string()
          .meta({
            description:
              'Unique title for the campaign. One will be auto generated if not provided.',
          })
          .exactOptional(),
        lob_campaign_id: z
          .string()
          .regex(/^cmp_[a-zA-Z0-9]+$/)
          .nullable()
          .meta({
            description:
              'When sending as part of Lob’s campaign workflow, include the lob_campaign_id as part of the request to associate this Informed Delivery campaign with the Lob campaign\n',
          })
          .exactOptional(),
      }),
      z.object({
        ride_along_image: z
          .object({})
          .meta({
            description:
              'JPG Image. Maximum file size is 200 KBs. Maximum pixel size is 300 pixels wide x 200 pixels high',
          })
          .exactOptional(),
        representative_image: z
          .object({})
          .meta({
            description:
              'JPG Image. Maximum file size is 200 KBs. Maximum pixel size is 300 pixels wide x 200 pixels high',
          })
          .exactOptional(),
      }),
    ),
    z
      .looseObject({
        status: z
          .literal('pending_approval')
          .meta({
            description:
              'If setting a campaign to `pending_approval` the Informed Delivery campaign will not be active, and you can not send mail using it.\nIt will be editable in this status however, and changes can be made until `approved`.\n**NOTE** that the default status is `approved` which makes the campaign active, but un-editable.\n',
          })
          .exactOptional(),
      })
      .refine((val) =>
        ['quantity', 'ride_along_image', 'ride_along_url', 'start_date'].every((key) => key in val),
      ),
  ),
})

export const getInformedDeliveryCampaignsUspsCampaignIdHandler = defineHandler({
  param: z.object({ usps_campaign_id: UspsCampaignIdSchema }),
})

export const patchInformedDeliveryCampaignsUspsCampaignIdHandler = defineHandler({
  param: z.object({ usps_campaign_id: UspsCampaignIdSchema }),
  form: z.intersection(
    z.intersection(
      z.object({
        quantity: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(2).max(10000000),
          )
          .meta({
            description:
              'The number of mail pieces that will be part of this Informed Delivery campaign. USPS requires that IMB Codes are in sequence, so any mail pieces sent beyond this quantity will be rejected.\n',
          })
          .exactOptional(),
        status: z.string().exactOptional(),
        ride_along_url: z
          .string()
          .regex(/^https:\/\/.{5,247}$/)
          .min(10)
          .max(255)
          .meta({
            description:
              'To qualify as part of a promotion, the base domain must match the domain used to register the promotion.\nI.e. If the promo was registered with https://lob.com then you could use any variation of https://lob.com such as\nhttps://lob.com/promotions/promo_123\n',
          })
          .exactOptional(),
        start_date: z.iso
          .date()
          .meta({
            description:
              'The first date that mail can be handed off to USPS and still included in the informed delivery campaign.\nThe start date must be at least two days in the future. The end date will be automatically calculated to be 45 days from the start.\nFor Target Delivery Date, recommended to set the start date to the earliest possible date (2 days from now).\n',
          })
          .exactOptional(),
        brand_name: z
          .string()
          .meta({
            description:
              'The brand name you would like included in the informed delivery email. Will default to the “company” on the users account.',
          })
          .exactOptional(),
        usps_title: z
          .string()
          .meta({
            description:
              'Unique title for the campaign. One will be auto generated if not provided.',
          })
          .exactOptional(),
        lob_campaign_id: z
          .string()
          .regex(/^cmp_[a-zA-Z0-9]+$/)
          .nullable()
          .meta({
            description:
              'When sending as part of Lob’s campaign workflow, include the lob_campaign_id as part of the request to associate this Informed Delivery campaign with the Lob campaign\n',
          })
          .exactOptional(),
      }),
      z.object({
        ride_along_image: z
          .object({})
          .meta({
            description:
              'JPG Image. Maximum file size is 200 KBs. Maximum pixel size is 300 pixels wide x 200 pixels high',
          })
          .exactOptional(),
        representative_image: z
          .object({})
          .meta({
            description:
              'JPG Image. Maximum file size is 200 KBs. Maximum pixel size is 300 pixels wide x 200 pixels high',
          })
          .exactOptional(),
      }),
    ),
    z.object({
      status: z
        .literal('approved')
        .meta({
          description:
            'After setting an Informed Delivery campaign to “approved” said campaign will activate, and you can start sending mail using it.\nYou will no longer be able to edit an Informed Delivery campaign in this status.\n',
        })
        .exactOptional(),
    }),
  ),
})

export const postIntlVerificationsHandler = defineHandler({
  header: z.object({ 'x-lang-output': z.enum(['native', 'match']).exactOptional() }),
  form: z.union([MultipleComponentsIntlSchema, SingleLineAddressIntlSchema]),
  json: IntlVerificationWritableSchema,
  response: IntlVerificationSchema,
})

export const getLettersLtrIdHandler = defineHandler({ param: z.object({ ltr_id: LtrIdSchema }) })

export const deleteLettersLtrIdHandler = defineHandler({
  param: z.object({ ltr_id: LtrIdSchema }),
  response: LetterDeletionSchema,
})

export const getLettersHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(10)
      .meta({ examples: [10] })
      .exactOptional(),
    'before/after': z
      .intersection(
        z.object({
          before: z
            .string()
            .meta({
              description:
                'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
            })
            .exactOptional(),
          after: z
            .string()
            .meta({
              description:
                'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
            })
            .exactOptional(),
        }),
        z.union([z.any(), z.any()]),
      )
      .exactOptional(),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    date_created: DateFilterSchema.exactOptional(),
    metadata: MetadataSchema.exactOptional(),
    campaign_id: CampaignIdSchema.exactOptional(),
    status: StatusSchema.exactOptional(),
    color: z.stringbool().exactOptional(),
    scheduled: z.stringbool().exactOptional(),
    send_date: SendDateSchema.exactOptional(),
    mail_type: MailTypeSchema.exactOptional(),
    sort_by: z
      .intersection(
        z.object({
          date_created: z.enum(['asc', 'desc']).exactOptional(),
          send_date: z.enum(['asc', 'desc']).exactOptional(),
        }),
        z.union([z.any(), z.any()]),
      )
      .exactOptional(),
  }),
  response: z.intersection(
    ListSchema,
    z.object({
      data: z.array(LetterSchema).meta({ description: 'list of letters' }).exactOptional(),
    }),
  ),
})

export const postLettersHandler = defineHandler({
  query: z.object({
    idempotency_key: z
      .string()
      .max(256)
      .meta({ examples: ['026e7634-24d7-486c-a0bb-4a17fd0eebc5'] })
      .exactOptional(),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .max(256)
      .meta({ examples: ['026e7634-24d7-486c-a0bb-4a17fd0eebc5'] })
      .exactOptional(),
    'lob-version': z
      .string()
      .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
      .meta({ examples: ['2024-01-01'] })
      .exactOptional(),
  }),
  form: z.intersection(
    z.intersection(
      z.intersection(
        z.object({
          to: z
            .union([
              AdrIdSchema,
              z.union([
                InlineAddressUsSchema,
                z.intersection(
                  z.intersection(
                    AddressEditableIntlSchema,
                    z
                      .looseObject({})
                      .refine((val) =>
                        ['address_line1', 'address_country'].every((key) => key in val),
                      ),
                  ),
                  z.union([z.any(), z.any()]),
                ),
              ]),
            ])
            .meta({
              description:
                'Must either be an address ID or an inline object with correct address parameters. If an object is used, an address will be created, corrected, and standardized for free whenever possible using our US Address Verification engine (if it is a US address), and returned back with an ID. Depending on your <a href="https://dashboard.lob.com/#/settings/editions" target="_blank">Print & Mail Edition</a>, US addresses may also be run through <a href="#tag/National-Change-of-Address">National Change of Address Linkage(NCOALink)</a>. Non-US addresses will be standardized into uppercase only. If a US address used does not meet your account’s <a href="https://dashboard.lob.com/#/settings/account" target="_blank">US Mail strictness setting</a>, the request will fail. <a href="https://help.lob.com/print-and-mail/all-about-addresses" target="_blank">Lob Guide: Verification of Mailing Addresses</a>',
            })
            .exactOptional(),
        }),
        z.object({
          from: z
            .union([
              AdrIdSchema,
              z.union([
                InlineAddressUsSchema,
                z.intersection(
                  z.intersection(
                    AddressEditableIntlSchema,
                    z
                      .looseObject({})
                      .refine((val) =>
                        ['address_line1', 'address_country'].every((key) => key in val),
                      ),
                  ),
                  z.union([z.any(), z.any()]),
                ),
              ]),
            ])
            .meta({
              description:
                'Must either be an address ID or an inline object with correct address parameters. Must be a US address unless using a `custom_envelope`. All addresses will be standardized into uppercase without being modified by verification.',
            })
            .exactOptional(),
        }),
      ),
      z.object({
        description: ResourceDescriptionSchema.exactOptional(),
        metadata: MetadataSchema.exactOptional(),
        mail_type: MailTypeSchema.exactOptional(),
        merge_variables: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .object({})
              .nullable()
              .meta({
                description:
                  'You can input a merge variable payload object to your template or QR code redirect URLs to render dynamic content. For example, if you have a template like: `{{variable_name}}`, pass in `{"variable_name": "Harry"}` to render `Harry`. `merge_variables` must be an object. Any type of value is accepted as long as the object is valid JSON; you can use `strings`, `numbers`, `booleans`, `arrays`, `objects`, or `null`. The max length of the object is 25,000 characters. If you call `JSON.stringify` on your object, it can be no longer than 25,000 characters. Your variable names cannot contain any whitespace or any of the following special characters: `!`, `"`, `#`, `%`, `&`, `\'`, `(`, `)`, `*`, `+`, `,`, `/`, `;`, `<`, `=`, `>`, `@`, `[`, `\\`, `]`, `^`, `` ` ``, `{`, `|`, `}`, `~`. More instructions can be found in <a href="https://help.lob.com/print-and-mail/designing-mail-creatives/dynamic-personalization#using-html-and-merge-variables-10" target="_blank">our guide to using html and merge variables</a>. Depending on your <a href="https://dashboard.lob.com/#/settings/account" target="_blank">Merge Variable strictness</a> setting, if you define variables in your HTML but do not pass them here, you will either receive an error or the variable will render as an empty string. These settings only apply on HTML templates and not on QR code redirect URLs.',
              }),
          )
          .exactOptional(),
        send_date: SendDateSchema.exactOptional(),
        print_speed: PrintSpeedSchema.exactOptional(),
      }),
    ),
    z
      .looseObject({
        file: z
          .union([
            HtmlStringSchema,
            TmplIdSchema,
            RemoteFileUrlSchema,
            z.string().regex(/^(?!https:\/\/)[a-zA-Z0-9@:%._+~#=\/]{1,256}.(html?|pdf)$/),
          ])
          .meta({
            description:
              'Notes:\n- HTML merge variables should not include delimiting whitespace.\n- All pages of a supplied PDF file must be sized at 8.5"x11", while supplied HTML will be rendered and trimmed to as many 8.5"x11" pages as necessary.\n- For design specifications, please see our <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/letter_template.pdf" target="_blank">PDF</a> and [HTML](#section/HTML-Examples) templates.\n- If a `custom_envelope` is used, follow <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/letter_custom_envelope.pdf" target="_blank">this template</a>.\n- For domestic destinations, the file limit is 60 pages single-sided or 120 pages double-sided. For international destinations, the file limit is 6 pages single-sided or 12 pages double-sided. PDFs that surpass the file limit will error, while HTML that renders more pages than the file limit will be trimmed.\n- Any letters over 6 pages single-sided or 12 pages double-sided will be placed in a <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/letter_flat_template.pdf" target="_blank">flat envelope</a> instead of the standard double window envelope.\n\nSee <a href="https://lob.com/pricing/print-mail#compare" target="_blank">pricing</a> for extra costs incurred.',
          }),
        extra_service: ExtraServiceSchema.exactOptional(),
        cards: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(CardIdSchema).min(0).max(1),
              )
              .nullable()
              .meta({
                description:
                  'A single-element array containing an existing card id in a string format. See [cards](#tag/Cards) for more information. Not available for `us_legal` letter size.',
              }),
          )
          .exactOptional(),
        mail_type: MailTypeSchema.exactOptional(),
        color: z
          .stringbool()
          .meta({
            description:
              'Set this key to `true` if you would like to print in color. Set to `false` if you would like to print in black and white.',
          })
          .default(false),
        double_sided: z
          .stringbool()
          .default(true)
          .meta({
            description:
              'Set this attribute to `true` for double sided printing, or `false` for for single sided printing. Defaults to `true`.',
          })
          .exactOptional(),
        address_placement: AddressPlacementSchema.exactOptional(),
        return_envelope: z
          .union([z.stringbool(), z.string()])
          .default(false)
          .meta({
            description:
              'Indicates if a return envelope is requested for the letter. The value corresponding to this field is by default a boolean. But if the account is signed up for custom return envelopes, the value is of type string and is `no_9_single_window` for a standard return envelope and a custom `return_envelope_id` for non-standard return envelopes.\n\nTo include a return envelope with your letter, set to `true` and specify the `perforated_page`. See <a href="https://www.lob.com/pricing/print-mail#compare" target="_blank">pricing</a> for extra costs incurred.',
          })
          .exactOptional(),
        perforated_page: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .nullable()
              .meta({
                description:
                  'Required if `return_envelope` is `true`. The number of the page that should be perforated for use with the return envelope. Must be greater than or equal to `1`. The blank page added by `address_placement=insert_blank_page` will be ignored when considering the perforated page number. To see how perforation will impact your letter design, view our <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/letter_perf_template.pdf" target="_blank">perforation guide</a>.',
              }),
          )
          .exactOptional(),
        custom_envelope: UserProvidedSchema.exactOptional(),
        billing_group_id: BillingGroupIdSchema.exactOptional(),
        qr_code: z
          .object({
            position: z
              .literal('relative')
              .meta({
                description:
                  "Sets how a QR code is being positioned in the document. Together with this, you should provide one of 'top' or 'bottom', and one of 'left' or 'right'.",
              }),
            top: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({
                description:
                  'Vertical distance (in inches) to place QR code from the top. Only allowed if "bottom" isn\'t provided.',
              })
              .exactOptional(),
            right: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({
                description:
                  'Horizontal distance (in inches) to place QR code from the right. Only allowed if "left" isn\'t provided.',
              })
              .exactOptional(),
            left: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({
                description:
                  'Horizontal distance (in inches) to place QR code from the left. Only allowed if "right" isn\'t provided.',
              })
              .exactOptional(),
            bottom: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({
                description:
                  'Vertical distance (in inches) to place QR code from the bottom. Only allowed if "top" isn\'t provided.',
              })
              .exactOptional(),
            redirect_url: z
              .string()
              .meta({
                description:
                  'The url to redirect the user when a QR code is scanned. The URL can be a literal URL, a template URL containing merge variables, or consist entirely of merge variables. For example, `https://www.example.com` or `https://www.example.com?q={{name}}` or `{{name}}`, respectively. When a merge variable exists in the URL, it is replaced with data from merge_variables. If the variable does not exist, then nothing with be replaced and the destination URL will be the same as the input URL. More details on merge variables can be found in <a href="https://help.lob.com/print-and-mail/designing-mail-creatives/adding-qr-codes#destination-url-and-redirects" target="_blank">our help center</a>.',
              }),
            width: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({
                description:
                  'The size (in inches) of the QR code with a minimum of 1 inch. All QR codes are generated as a square.',
              }),
            pages: z
              .string()
              .meta({
                description:
                  'Specify the pages where the QR code should be stamped in a comma separated format. Your QR code can be printed in the same position on multiple pages. For postcards, the values should either be "front", "back" (for either front or back) or "front,back" (for the QR code to be printed on both sides). For self-mailers and snap packs, the values should either be "inside", "outside" (for either inside or outside) or "inside,outside" (for the QR code to be printed on both sides). For letters and booklets, the values can be specific page numbers ("1", "3"), page number ranges such as "1-3", or a comma separated combination of both ("1,3,5-7").',
              })
              .exactOptional(),
            logo: z
              .object({
                url: z
                  .string()
                  .regex(/^https:\/\/[-a-zA-Z0-9@:%._+~#=\/]{1,256}.(png|jpe?g)$/)
                  .meta({
                    description:
                      'The public URL of the logo image to be retrieved and placed over the center of the QR code.',
                  })
                  .exactOptional(),
              })
              .meta({
                description:
                  'Allows specifying a logo to be placed over the center of the QR code.  Logos must be in PNG or JPEG format and have a maximum file size of 1 MB.',
              })
              .exactOptional(),
            style: z
              .object({
                background_color: z
                  .string()
                  .regex(/^#[A-Fa-f0-9]{6}$/)
                  .meta({
                    description:
                      'The background color of the QR code in hexadecimal format. For example, `#000000` is black and `#FFFFFF` is white.',
                  })
                  .exactOptional(),
                foreground_color: z
                  .string()
                  .regex(/^#[A-Fa-f0-9]{6}$/)
                  .meta({
                    description:
                      'The foreground color of the QR code in hexadecimal format. For example, `#000000` is black and `#FFFFFF` is white.',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'Customizes the appearance of the QR code.' })
              .exactOptional(),
          })
          .meta({
            description: 'Customize and place a QR code on the creative at the required position.',
          })
          .exactOptional(),
        use_type: LtrUseTypeSchema,
        service_request_number: ServiceRequestNumberSchema.exactOptional(),
        fsc: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'This is in beta. Contact support@lob.com or your account contact to learn more. Not available for `A4` and `us_legal` letter size.',
          })
          .exactOptional(),
        size: LtrSizeSchema.exactOptional(),
        print_speed: PrintSpeedSchema.exactOptional(),
      })
      .refine((val) => ['to', 'from'].every((key) => key in val)),
  ),
  json: LetterEditableSchema,
})

export const getPostcardsPscIdHandler = defineHandler({ param: z.object({ psc_id: PscIdSchema }) })

export const deletePostcardsPscIdHandler = defineHandler({
  param: z.object({ psc_id: PscIdSchema }),
  response: PostcardDeletionSchema,
})

export const getPostcardsHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(10)
      .meta({ examples: [10] })
      .exactOptional(),
    'before/after': z
      .intersection(
        z.object({
          before: z
            .string()
            .meta({
              description:
                'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
            })
            .exactOptional(),
          after: z
            .string()
            .meta({
              description:
                'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
            })
            .exactOptional(),
        }),
        z.union([z.any(), z.any()]),
      )
      .exactOptional(),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    date_created: DateFilterSchema.exactOptional(),
    metadata: MetadataSchema.exactOptional(),
    campaign_id: CampaignIdSchema.exactOptional(),
    status: StatusSchema.exactOptional(),
    size: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(PostcardSizeSchema),
      )
      .exactOptional(),
    scheduled: z.stringbool().exactOptional(),
    send_date: SendDateSchema.exactOptional(),
    mail_type: MailTypeSchema.exactOptional(),
    sort_by: z
      .intersection(
        z.object({
          date_created: z.enum(['asc', 'desc']).exactOptional(),
          send_date: z.enum(['asc', 'desc']).exactOptional(),
        }),
        z.union([z.any(), z.any()]),
      )
      .exactOptional(),
  }),
  response: z.intersection(
    ListSchema,
    z.object({
      data: z.array(PostcardSchema).meta({ description: 'list of postcards' }).exactOptional(),
    }),
  ),
})

export const postPostcardsHandler = defineHandler({
  query: z.object({
    idempotency_key: z
      .string()
      .max(256)
      .meta({ examples: ['026e7634-24d7-486c-a0bb-4a17fd0eebc5'] })
      .exactOptional(),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .max(256)
      .meta({ examples: ['026e7634-24d7-486c-a0bb-4a17fd0eebc5'] })
      .exactOptional(),
  }),
  form: z.intersection(
    z.intersection(
      z.intersection(
        z.intersection(
          z.object({
            description: ResourceDescriptionSchema.exactOptional(),
            metadata: MetadataSchema.exactOptional(),
            mail_type: MailTypeSchema.exactOptional(),
            merge_variables: z
              .preprocess(
                (val) => (val === 'null' ? null : val),
                z
                  .object({})
                  .nullable()
                  .meta({
                    description:
                      'You can input a merge variable payload object to your template or QR code redirect URLs to render dynamic content. For example, if you have a template like: `{{variable_name}}`, pass in `{"variable_name": "Harry"}` to render `Harry`. `merge_variables` must be an object. Any type of value is accepted as long as the object is valid JSON; you can use `strings`, `numbers`, `booleans`, `arrays`, `objects`, or `null`. The max length of the object is 25,000 characters. If you call `JSON.stringify` on your object, it can be no longer than 25,000 characters. Your variable names cannot contain any whitespace or any of the following special characters: `!`, `"`, `#`, `%`, `&`, `\'`, `(`, `)`, `*`, `+`, `,`, `/`, `;`, `<`, `=`, `>`, `@`, `[`, `\\`, `]`, `^`, `` ` ``, `{`, `|`, `}`, `~`. More instructions can be found in <a href="https://help.lob.com/print-and-mail/designing-mail-creatives/dynamic-personalization#using-html-and-merge-variables-10" target="_blank">our guide to using html and merge variables</a>. Depending on your <a href="https://dashboard.lob.com/#/settings/account" target="_blank">Merge Variable strictness</a> setting, if you define variables in your HTML but do not pass them here, you will either receive an error or the variable will render as an empty string. These settings only apply on HTML templates and not on QR code redirect URLs.',
                  }),
              )
              .exactOptional(),
            send_date: SendDateSchema.exactOptional(),
            print_speed: PrintSpeedSchema.exactOptional(),
          }),
          z.object({ size: PostcardSizeSchema.exactOptional() }),
        ),
        z.object({
          to: z
            .union([
              AdrIdSchema,
              z.union([
                InlineAddressUsSchema,
                z.intersection(
                  z.intersection(
                    AddressEditableIntlSchema,
                    z
                      .looseObject({})
                      .refine((val) =>
                        ['address_line1', 'address_country'].every((key) => key in val),
                      ),
                  ),
                  z.union([z.any(), z.any()]),
                ),
              ]),
            ])
            .meta({
              description:
                'Must either be an address ID or an inline object with correct address parameters. If an object is used, an address will be created, corrected, and standardized for free whenever possible using our US Address Verification engine (if it is a US address), and returned back with an ID. Depending on your <a href="https://dashboard.lob.com/#/settings/editions" target="_blank">Print & Mail Edition</a>, US addresses may also be run through <a href="#tag/National-Change-of-Address">National Change of Address Linkage(NCOALink)</a>. Non-US addresses will be standardized into uppercase only. If a US address used does not meet your account’s <a href="https://dashboard.lob.com/#/settings/account" target="_blank">US Mail strictness setting</a>, the request will fail. <a href="https://help.lob.com/print-and-mail/all-about-addresses" target="_blank">Lob Guide: Verification of Mailing Addresses</a>',
            })
            .exactOptional(),
        }),
      ),
      z.object({
        from: z
          .union([AdrIdSchema, InlineAddressUsSchema])
          .meta({
            description:
              '*Required* if `to` address is international. Must either be an address ID or an inline object with correct address parameters. Must either be an address ID or an inline object with correct address parameters. All addresses will be standardized into uppercase without being modified by verification.',
          })
          .exactOptional(),
      }),
    ),
    z
      .looseObject({
        front: z
          .union([HtmlStringSchema, TmplIdSchema, RemoteFileUrlSchema, LocalFilePathSchema])
          .meta({
            description:
              'The artwork to use as the front of your postcard.\n\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- PDF, PNG, and JPGs must be sized at 4.25"x6.25", 6.25"x9.25", or 6.25"x11.25" at 300 DPI, while supplied HTML will be rendered to the specified `size`.\n\nSee [here](#section/HTML-Examples) for HTML examples.\n',
          }),
        back: z
          .union([HtmlStringSchema, TmplIdSchema, RemoteFileUrlSchema, LocalFilePathSchema])
          .meta({
            description:
              'The artwork to use as the back of your postcard.\n\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- PDF, PNG, and JPGs must be sized at 4.25"x6.25", 6.25"x9.25", or 6.25"x11.25" at 300 DPI, while supplied HTML will be rendered to the specified `size`.\n- Be sure to leave room for address and postage information by following the templates provided here:\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/postcards/4x6_postcard.pdf" target="_blank">4x6 template</a>\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/postcards/6x9_postcard.pdf" target="_blank">6x9 template</a>\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/postcards/6x11_postcard.pdf" target="_blank">6x11 template</a>\n\n\nSee [here](#section/HTML-Examples) for HTML examples.\n',
          }),
        billing_group_id: BillingGroupIdSchema.exactOptional(),
        qr_code: z
          .object({
            position: z
              .literal('relative')
              .meta({
                description:
                  "Sets how a QR code is being positioned in the document. Together with this, you should provide one of 'top' or 'bottom', and one of 'left' or 'right'.",
              }),
            top: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({
                description:
                  'Vertical distance (in inches) to place QR code from the top. Only allowed if "bottom" isn\'t provided.',
              })
              .exactOptional(),
            right: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({
                description:
                  'Horizontal distance (in inches) to place QR code from the right. Only allowed if "left" isn\'t provided.',
              })
              .exactOptional(),
            left: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({
                description:
                  'Horizontal distance (in inches) to place QR code from the left. Only allowed if "right" isn\'t provided.',
              })
              .exactOptional(),
            bottom: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({
                description:
                  'Vertical distance (in inches) to place QR code from the bottom. Only allowed if "top" isn\'t provided.',
              })
              .exactOptional(),
            redirect_url: z
              .string()
              .meta({
                description:
                  'The url to redirect the user when a QR code is scanned. The URL can be a literal URL, a template URL containing merge variables, or consist entirely of merge variables. For example, `https://www.example.com` or `https://www.example.com?q={{name}}` or `{{name}}`, respectively. When a merge variable exists in the URL, it is replaced with data from merge_variables. If the variable does not exist, then nothing with be replaced and the destination URL will be the same as the input URL. More details on merge variables can be found in <a href="https://help.lob.com/print-and-mail/designing-mail-creatives/adding-qr-codes#destination-url-and-redirects" target="_blank">our help center</a>.',
              }),
            width: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({
                description:
                  'The size (in inches) of the QR code with a minimum of 1 inch. All QR codes are generated as a square.',
              }),
            pages: z
              .string()
              .meta({
                description:
                  'Specify the pages where the QR code should be stamped in a comma separated format. Your QR code can be printed in the same position on multiple pages. For postcards, the values should either be "front", "back" (for either front or back) or "front,back" (for the QR code to be printed on both sides). For self-mailers and snap packs, the values should either be "inside", "outside" (for either inside or outside) or "inside,outside" (for the QR code to be printed on both sides). For letters and booklets, the values can be specific page numbers ("1", "3"), page number ranges such as "1-3", or a comma separated combination of both ("1,3,5-7").',
              })
              .exactOptional(),
            logo: z
              .object({
                url: z
                  .string()
                  .regex(/^https:\/\/[-a-zA-Z0-9@:%._+~#=\/]{1,256}.(png|jpe?g)$/)
                  .meta({
                    description:
                      'The public URL of the logo image to be retrieved and placed over the center of the QR code.',
                  })
                  .exactOptional(),
              })
              .meta({
                description:
                  'Allows specifying a logo to be placed over the center of the QR code.  Logos must be in PNG or JPEG format and have a maximum file size of 1 MB.',
              })
              .exactOptional(),
            style: z
              .object({
                background_color: z
                  .string()
                  .regex(/^#[A-Fa-f0-9]{6}$/)
                  .meta({
                    description:
                      'The background color of the QR code in hexadecimal format. For example, `#000000` is black and `#FFFFFF` is white.',
                  })
                  .exactOptional(),
                foreground_color: z
                  .string()
                  .regex(/^#[A-Fa-f0-9]{6}$/)
                  .meta({
                    description:
                      'The foreground color of the QR code in hexadecimal format. For example, `#000000` is black and `#FFFFFF` is white.',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'Customizes the appearance of the QR code.' })
              .exactOptional(),
          })
          .meta({
            description: 'Customize and place a QR code on the creative at the required position.',
          })
          .exactOptional(),
        use_type: PscUseTypeSchema,
        service_request_number: ServiceRequestNumberSchema.exactOptional(),
        fsc: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'This is in beta. Contact support@lob.com or your account contact to learn more. Not available for `4x6` or `A5` postcard sizes.',
          })
          .exactOptional(),
        print_speed: PrintSpeedSchema.exactOptional(),
      })
      .refine((val) => ['to'].every((key) => key in val)),
  ),
  json: PostcardEditableSchema,
})

export const getQrCodeAnalyticsHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(10)
      .meta({ examples: [10] })
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    date_created: DateFilterSchema.exactOptional(),
    scanned: z.stringbool().exactOptional(),
    resource_ids: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.any()).max(100),
      )
      .default([])
      .exactOptional(),
  }),
})

export const getDomainsDomainIdHandler = defineHandler({
  param: z.object({ domain_id: z.string() }),
  response: DomainResponseSchema,
})

export const deleteDomainsDomainIdHandler = defineHandler({
  param: z.object({ domain_id: z.string() }),
  response: DomainDeleteSchema,
})

export const getDomainsHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(10)
      .meta({ examples: [10] })
      .exactOptional(),
    'before/after': z
      .intersection(
        z.object({
          before: z
            .string()
            .meta({
              description:
                'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
            })
            .exactOptional(),
          after: z
            .string()
            .meta({
              description:
                'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
            })
            .exactOptional(),
        }),
        z.union([z.any(), z.any()]),
      )
      .exactOptional(),
    status: z.enum(['configured', 'not_configured']).exactOptional(),
  }),
  response: DomainsResponseSchema,
})

export const postDomainsHandler = defineHandler({
  form: DomainsSchema,
  json: DomainsSchema,
  response: DomainResponseSchema,
})

export const getLinksLinkIdHandler = defineHandler({
  param: z.object({ link_id: z.string() }),
  response: LinkResponseSchema,
})

export const deleteLinksLinkIdHandler = defineHandler({
  param: z.object({ link_id: z.string() }),
  response: LinkDeleteResponseSchema,
})

export const patchLinksLinkIdHandler = defineHandler({
  param: z.object({ link_id: z.string() }),
  form: LinkUpdateSchema,
  json: LinkUpdateSchema,
  response: LinkResponseSchema,
})

export const getLinksHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(10)
      .meta({ examples: [10] })
      .exactOptional(),
    'before/after': z
      .intersection(
        z.object({
          before: z
            .string()
            .meta({
              description:
                'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
            })
            .exactOptional(),
          after: z
            .string()
            .meta({
              description:
                'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
            })
            .exactOptional(),
        }),
        z.union([z.any(), z.any()]),
      )
      .exactOptional(),
    campaign_id: CampaignIdSchema.exactOptional(),
    domain_id: z
      .string()
      .regex(/^(dom)_[a-zA-Z0-9]+$/)
      .exactOptional(),
  }),
  response: LinksResponseSchema,
})

export const postLinksHandler = defineHandler({
  form: LinkSingleSchema,
  json: LinkSingleSchema,
  response: LinkResponseSchema,
})

export const getResourceProofsResPrfIdHandler = defineHandler({
  param: z.object({ res_prf_id: ResPrfIdSchema }),
})

export const patchResourceProofsResPrfIdHandler = defineHandler({
  param: z.object({ res_prf_id: ResPrfIdSchema }),
  json: ResourceProofUpdatableSchema,
})

export const postResourceProofsHandler = defineHandler({ json: ResourceProofEditableSchema })

export const getSelfMailersSfmIdHandler = defineHandler({
  param: z.object({ sfm_id: SfmIdSchema }),
})

export const deleteSelfMailersSfmIdHandler = defineHandler({
  param: z.object({ sfm_id: SfmIdSchema }),
  response: SelfMailerDeletionSchema,
})

export const getSelfMailersHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(10)
      .meta({ examples: [10] })
      .exactOptional(),
    'before/after': z
      .intersection(
        z.object({
          before: z
            .string()
            .meta({
              description:
                'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
            })
            .exactOptional(),
          after: z
            .string()
            .meta({
              description:
                'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
            })
            .exactOptional(),
        }),
        z.union([z.any(), z.any()]),
      )
      .exactOptional(),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    date_created: DateFilterSchema.exactOptional(),
    metadata: MetadataSchema.exactOptional(),
    size: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(SelfMailerSizeSchema),
      )
      .exactOptional(),
    scheduled: z.stringbool().exactOptional(),
    send_date: SendDateSchema.exactOptional(),
    mail_type: MailTypeSchema.exactOptional(),
    sort_by: z
      .intersection(
        z.object({
          date_created: z.enum(['asc', 'desc']).exactOptional(),
          send_date: z.enum(['asc', 'desc']).exactOptional(),
        }),
        z.union([z.any(), z.any()]),
      )
      .exactOptional(),
    campaign_id: CampaignIdSchema.exactOptional(),
    status: StatusSchema.exactOptional(),
  }),
  response: z.intersection(
    ListSchema,
    z.object({
      data: z.array(SelfMailerSchema).meta({ description: 'list of self_mailers' }).exactOptional(),
    }),
  ),
})

export const postSelfMailersHandler = defineHandler({
  query: z.object({
    idempotency_key: z
      .string()
      .max(256)
      .meta({ examples: ['026e7634-24d7-486c-a0bb-4a17fd0eebc5'] })
      .exactOptional(),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .max(256)
      .meta({ examples: ['026e7634-24d7-486c-a0bb-4a17fd0eebc5'] })
      .exactOptional(),
  }),
  form: z.intersection(
    z.intersection(
      z.intersection(
        z.intersection(
          z.object({
            description: ResourceDescriptionSchema.exactOptional(),
            metadata: MetadataSchema.exactOptional(),
            mail_type: MailTypeSchema.exactOptional(),
            merge_variables: z
              .preprocess(
                (val) => (val === 'null' ? null : val),
                z
                  .object({})
                  .nullable()
                  .meta({
                    description:
                      'You can input a merge variable payload object to your template or QR code redirect URLs to render dynamic content. For example, if you have a template like: `{{variable_name}}`, pass in `{"variable_name": "Harry"}` to render `Harry`. `merge_variables` must be an object. Any type of value is accepted as long as the object is valid JSON; you can use `strings`, `numbers`, `booleans`, `arrays`, `objects`, or `null`. The max length of the object is 25,000 characters. If you call `JSON.stringify` on your object, it can be no longer than 25,000 characters. Your variable names cannot contain any whitespace or any of the following special characters: `!`, `"`, `#`, `%`, `&`, `\'`, `(`, `)`, `*`, `+`, `,`, `/`, `;`, `<`, `=`, `>`, `@`, `[`, `\\`, `]`, `^`, `` ` ``, `{`, `|`, `}`, `~`. More instructions can be found in <a href="https://help.lob.com/print-and-mail/designing-mail-creatives/dynamic-personalization#using-html-and-merge-variables-10" target="_blank">our guide to using html and merge variables</a>. Depending on your <a href="https://dashboard.lob.com/#/settings/account" target="_blank">Merge Variable strictness</a> setting, if you define variables in your HTML but do not pass them here, you will either receive an error or the variable will render as an empty string. These settings only apply on HTML templates and not on QR code redirect URLs.',
                  }),
              )
              .exactOptional(),
            send_date: SendDateSchema.exactOptional(),
            print_speed: PrintSpeedSchema.exactOptional(),
          }),
          z.object({ size: SelfMailerSizeSchema.exactOptional() }),
        ),
        z.object({
          to: z
            .union([
              AdrIdSchema,
              z.union([
                InlineAddressUsSchema,
                z.intersection(
                  z.intersection(
                    AddressEditableIntlSchema,
                    z
                      .looseObject({})
                      .refine((val) =>
                        ['address_line1', 'address_country'].every((key) => key in val),
                      ),
                  ),
                  z.union([z.any(), z.any()]),
                ),
              ]),
            ])
            .meta({
              description:
                'Must either be an address ID or an inline object with correct address parameters. If an object is used, an address will be created, corrected, and standardized for free whenever possible using our US Address Verification engine (if it is a US address), and returned back with an ID. Depending on your <a href="https://dashboard.lob.com/#/settings/editions" target="_blank">Print & Mail Edition</a>, US addresses may also be run through <a href="#tag/National-Change-of-Address">National Change of Address Linkage(NCOALink)</a>. Non-US addresses will be standardized into uppercase only. If a US address used does not meet your account’s <a href="https://dashboard.lob.com/#/settings/account" target="_blank">US Mail strictness setting</a>, the request will fail. <a href="https://help.lob.com/print-and-mail/all-about-addresses" target="_blank">Lob Guide: Verification of Mailing Addresses</a>',
            })
            .exactOptional(),
        }),
      ),
      z.object({
        from: z
          .union([AdrIdSchema, InlineAddressUsSchema])
          .meta({
            description:
              '*Required* if `to` address is international. Must either be an address ID or an inline object with correct address parameters. Must either be an address ID or an inline object with correct address parameters. All addresses will be standardized into uppercase without being modified by verification.',
          })
          .exactOptional(),
      }),
    ),
    z
      .looseObject({
        inside: z
          .union([HtmlStringSchema, TmplIdSchema, RemoteFileUrlSchema, LocalFilePathSchema])
          .meta({
            description:
              'The artwork to use as the inside of your self mailer.\n\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- PDF, PNG, and JPGs must be sized at 6"x18" at 300 DPI, while supplied HTML will be rendered to the specified `size`.\n- Be sure to leave room for address and postage information by following the templates provided here:\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/self_mailers/6x18_sfm_bifold_template.pdf" target="_blank">6x18 bifold template</a>\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/self_mailers/12x9_sfm_bifold_template.pdf" target="_blank">12x9 bifold template</a>\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/self_mailers/17_75x9_trifold_sfm_template.pdf" target="_blank">17.75x9 trifold template</a>\n\n\nSee [here](#section/HTML-Examples) for HTML examples.\n',
          }),
        outside: z
          .union([HtmlStringSchema, TmplIdSchema, RemoteFileUrlSchema, LocalFilePathSchema])
          .meta({
            description:
              'The artwork to use as the outside of your self mailer.\n\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- PDF, PNG, and JPGs must be sized at 6"x18" at 300 DPI, while supplied HTML will be rendered to the specified `size`.\n\nSee [here](#section/HTML-Examples) for HTML examples.\n',
          }),
        billing_group_id: BillingGroupIdSchema.exactOptional(),
        qr_code: z
          .object({
            position: z
              .literal('relative')
              .meta({
                description:
                  "Sets how a QR code is being positioned in the document. Together with this, you should provide one of 'top' or 'bottom', and one of 'left' or 'right'.",
              }),
            top: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({
                description:
                  'Vertical distance (in inches) to place QR code from the top. Only allowed if "bottom" isn\'t provided.',
              })
              .exactOptional(),
            right: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({
                description:
                  'Horizontal distance (in inches) to place QR code from the right. Only allowed if "left" isn\'t provided.',
              })
              .exactOptional(),
            left: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({
                description:
                  'Horizontal distance (in inches) to place QR code from the left. Only allowed if "right" isn\'t provided.',
              })
              .exactOptional(),
            bottom: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({
                description:
                  'Vertical distance (in inches) to place QR code from the bottom. Only allowed if "top" isn\'t provided.',
              })
              .exactOptional(),
            redirect_url: z
              .string()
              .meta({
                description:
                  'The url to redirect the user when a QR code is scanned. The URL can be a literal URL, a template URL containing merge variables, or consist entirely of merge variables. For example, `https://www.example.com` or `https://www.example.com?q={{name}}` or `{{name}}`, respectively. When a merge variable exists in the URL, it is replaced with data from merge_variables. If the variable does not exist, then nothing with be replaced and the destination URL will be the same as the input URL. More details on merge variables can be found in <a href="https://help.lob.com/print-and-mail/designing-mail-creatives/adding-qr-codes#destination-url-and-redirects" target="_blank">our help center</a>.',
              }),
            width: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({
                description:
                  'The size (in inches) of the QR code with a minimum of 1 inch. All QR codes are generated as a square.',
              }),
            pages: z
              .string()
              .meta({
                description:
                  'Specify the pages where the QR code should be stamped in a comma separated format. Your QR code can be printed in the same position on multiple pages. For postcards, the values should either be "front", "back" (for either front or back) or "front,back" (for the QR code to be printed on both sides). For self-mailers and snap packs, the values should either be "inside", "outside" (for either inside or outside) or "inside,outside" (for the QR code to be printed on both sides). For letters and booklets, the values can be specific page numbers ("1", "3"), page number ranges such as "1-3", or a comma separated combination of both ("1,3,5-7").',
              })
              .exactOptional(),
            logo: z
              .object({
                url: z
                  .string()
                  .regex(/^https:\/\/[-a-zA-Z0-9@:%._+~#=\/]{1,256}.(png|jpe?g)$/)
                  .meta({
                    description:
                      'The public URL of the logo image to be retrieved and placed over the center of the QR code.',
                  })
                  .exactOptional(),
              })
              .meta({
                description:
                  'Allows specifying a logo to be placed over the center of the QR code.  Logos must be in PNG or JPEG format and have a maximum file size of 1 MB.',
              })
              .exactOptional(),
            style: z
              .object({
                background_color: z
                  .string()
                  .regex(/^#[A-Fa-f0-9]{6}$/)
                  .meta({
                    description:
                      'The background color of the QR code in hexadecimal format. For example, `#000000` is black and `#FFFFFF` is white.',
                  })
                  .exactOptional(),
                foreground_color: z
                  .string()
                  .regex(/^#[A-Fa-f0-9]{6}$/)
                  .meta({
                    description:
                      'The foreground color of the QR code in hexadecimal format. For example, `#000000` is black and `#FFFFFF` is white.',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'Customizes the appearance of the QR code.' })
              .exactOptional(),
          })
          .meta({
            description: 'Customize and place a QR code on the creative at the required position.',
          })
          .exactOptional(),
        use_type: SfmUseTypeSchema,
        service_request_number: ServiceRequestNumberSchema.exactOptional(),
        fsc: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'This is in beta. Contact support@lob.com or your account contact to learn more. Not available for `11x9_bifold` self-mailer size.',
          })
          .exactOptional(),
        print_speed: PrintSpeedSchema.exactOptional(),
      })
      .refine((val) => ['to'].every((key) => key in val)),
  ),
  json: SelfMailerEditableSchema,
})

export const getSnapPacksSnapPackIdHandler = defineHandler({
  param: z.object({ snap_pack_id: SnapPackIdSchema }),
})

export const deleteSnapPacksSnapPackIdHandler = defineHandler({
  param: z.object({ snap_pack_id: SnapPackIdSchema }),
  response: SnapPackDeletionSchema,
})

export const getSnapPacksHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(10)
      .meta({ examples: [10] })
      .exactOptional(),
    'before/after': z
      .intersection(
        z.object({
          before: z
            .string()
            .meta({
              description:
                'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
            })
            .exactOptional(),
          after: z
            .string()
            .meta({
              description:
                'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
            })
            .exactOptional(),
        }),
        z.union([z.any(), z.any()]),
      )
      .exactOptional(),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    date_created: DateFilterSchema.exactOptional(),
    metadata: MetadataSchema.exactOptional(),
    send_date: SendDateSchema.exactOptional(),
    mail_type: MailTypeSchema.exactOptional(),
    sort_by: z
      .intersection(
        z.object({
          date_created: z.enum(['asc', 'desc']).exactOptional(),
          send_date: z.enum(['asc', 'desc']).exactOptional(),
        }),
        z.union([z.any(), z.any()]),
      )
      .exactOptional(),
    campaign_id: CampaignIdSchema.exactOptional(),
    status: StatusSchema.exactOptional(),
  }),
  response: z.intersection(
    ListSchema,
    z.object({
      data: z.array(SnapPackSchema).meta({ description: 'list of snap_packs' }).exactOptional(),
    }),
  ),
})

export const postSnapPacksHandler = defineHandler({
  query: z.object({
    idempotency_key: z
      .string()
      .max(256)
      .meta({ examples: ['026e7634-24d7-486c-a0bb-4a17fd0eebc5'] })
      .exactOptional(),
  }),
  header: z.object({
    'idempotency-key': z
      .string()
      .max(256)
      .meta({ examples: ['026e7634-24d7-486c-a0bb-4a17fd0eebc5'] })
      .exactOptional(),
  }),
  form: z.intersection(
    z.intersection(
      z.intersection(
        z.intersection(
          z.object({
            description: ResourceDescriptionSchema.exactOptional(),
            metadata: MetadataSchema.exactOptional(),
            mail_type: MailTypeSchema.exactOptional(),
            merge_variables: z
              .preprocess(
                (val) => (val === 'null' ? null : val),
                z
                  .object({})
                  .nullable()
                  .meta({
                    description:
                      'You can input a merge variable payload object to your template or QR code redirect URLs to render dynamic content. For example, if you have a template like: `{{variable_name}}`, pass in `{"variable_name": "Harry"}` to render `Harry`. `merge_variables` must be an object. Any type of value is accepted as long as the object is valid JSON; you can use `strings`, `numbers`, `booleans`, `arrays`, `objects`, or `null`. The max length of the object is 25,000 characters. If you call `JSON.stringify` on your object, it can be no longer than 25,000 characters. Your variable names cannot contain any whitespace or any of the following special characters: `!`, `"`, `#`, `%`, `&`, `\'`, `(`, `)`, `*`, `+`, `,`, `/`, `;`, `<`, `=`, `>`, `@`, `[`, `\\`, `]`, `^`, `` ` ``, `{`, `|`, `}`, `~`. More instructions can be found in <a href="https://help.lob.com/print-and-mail/designing-mail-creatives/dynamic-personalization#using-html-and-merge-variables-10" target="_blank">our guide to using html and merge variables</a>. Depending on your <a href="https://dashboard.lob.com/#/settings/account" target="_blank">Merge Variable strictness</a> setting, if you define variables in your HTML but do not pass them here, you will either receive an error or the variable will render as an empty string. These settings only apply on HTML templates and not on QR code redirect URLs.',
                  }),
              )
              .exactOptional(),
            send_date: SendDateSchema.exactOptional(),
            print_speed: PrintSpeedSchema.exactOptional(),
          }),
          z.object({ size: SnapPackSizeSchema.exactOptional() }),
        ),
        z.object({
          to: z
            .union([
              AdrIdSchema,
              z.union([
                InlineAddressUsSchema,
                z.intersection(
                  z.intersection(
                    AddressEditableIntlSchema,
                    z
                      .looseObject({})
                      .refine((val) =>
                        ['address_line1', 'address_country'].every((key) => key in val),
                      ),
                  ),
                  z.union([z.any(), z.any()]),
                ),
              ]),
            ])
            .meta({
              description:
                'Must either be an address ID or an inline object with correct address parameters. If an object is used, an address will be created, corrected, and standardized for free whenever possible using our US Address Verification engine (if it is a US address), and returned back with an ID. Depending on your <a href="https://dashboard.lob.com/#/settings/editions" target="_blank">Print & Mail Edition</a>, US addresses may also be run through <a href="#tag/National-Change-of-Address">National Change of Address Linkage(NCOALink)</a>. Non-US addresses will be standardized into uppercase only. If a US address used does not meet your account’s <a href="https://dashboard.lob.com/#/settings/account" target="_blank">US Mail strictness setting</a>, the request will fail. <a href="https://help.lob.com/print-and-mail/all-about-addresses" target="_blank">Lob Guide: Verification of Mailing Addresses</a>',
            })
            .exactOptional(),
        }),
      ),
      z.object({
        from: z
          .union([AdrIdSchema, InlineAddressUsSchema])
          .meta({
            description:
              '*Required* if `to` address is international. Must either be an address ID or an inline object with correct address parameters. Must either be an address ID or an inline object with correct address parameters. All addresses will be standardized into uppercase without being modified by verification.',
          })
          .exactOptional(),
      }),
    ),
    z
      .looseObject({
        inside: z
          .union([HtmlStringSchema, TmplIdSchema, RemoteFileUrlSchema, LocalFilePathSchema])
          .meta({
            description:
              'The artwork to use as the inside of your snap pack.\n\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- PDF, PNG, and JPGs must be sized at 8.5"x11" at 300 DPI, while supplied HTML will be rendered to the specified `size`.\n- Be sure to leave room for address and postage information by following the template provided here:\n  - <a href="https://s3.us-west-2.amazonaws.com/public.lob.com/assets/8.5x11_Snappack_template_address.pdf" target="_blank">8.5x11 snap pack template</a>\n\n\nSee [here](#section/HTML-Examples) for HTML examples.\n',
          }),
        outside: z
          .union([HtmlStringSchema, TmplIdSchema, RemoteFileUrlSchema, LocalFilePathSchema])
          .meta({
            description:
              'The artwork to use as the outside of your snap pack.\n\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- PDF, PNG, and JPGs must be sized at 6"x18" at 300 DPI, while supplied HTML will be rendered to the specified `size`.\n\nSee [here](#section/HTML-Examples) for HTML examples.\n',
          }),
        billing_group_id: BillingGroupIdSchema.exactOptional(),
        use_type: SnapPackUseTypeSchema,
        color: z
          .stringbool()
          .meta({
            description:
              'Set this key to `true` if you would like to print in color. Set to `false` if you would like to print in black and white.',
          })
          .default(false)
          .exactOptional(),
        qr_code: z
          .object({
            position: z
              .literal('relative')
              .meta({
                description:
                  "Sets how a QR code is being positioned in the document. Together with this, you should provide one of 'top' or 'bottom', and one of 'left' or 'right'.",
              }),
            top: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({
                description:
                  'Vertical distance (in inches) to place QR code from the top. Only allowed if "bottom" isn\'t provided.',
              })
              .exactOptional(),
            right: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({
                description:
                  'Horizontal distance (in inches) to place QR code from the right. Only allowed if "left" isn\'t provided.',
              })
              .exactOptional(),
            left: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({
                description:
                  'Horizontal distance (in inches) to place QR code from the left. Only allowed if "right" isn\'t provided.',
              })
              .exactOptional(),
            bottom: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({
                description:
                  'Vertical distance (in inches) to place QR code from the bottom. Only allowed if "top" isn\'t provided.',
              })
              .exactOptional(),
            redirect_url: z
              .string()
              .meta({
                description:
                  'The url to redirect the user when a QR code is scanned. The URL can be a literal URL, a template URL containing merge variables, or consist entirely of merge variables. For example, `https://www.example.com` or `https://www.example.com?q={{name}}` or `{{name}}`, respectively. When a merge variable exists in the URL, it is replaced with data from merge_variables. If the variable does not exist, then nothing with be replaced and the destination URL will be the same as the input URL. More details on merge variables can be found in <a href="https://help.lob.com/print-and-mail/designing-mail-creatives/adding-qr-codes#destination-url-and-redirects" target="_blank">our help center</a>.',
              }),
            width: z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .meta({
                description:
                  'The size (in inches) of the QR code with a minimum of 1 inch. All QR codes are generated as a square.',
              }),
            pages: z
              .string()
              .meta({
                description:
                  'Specify the pages where the QR code should be stamped in a comma separated format. Your QR code can be printed in the same position on multiple pages. For postcards, the values should either be "front", "back" (for either front or back) or "front,back" (for the QR code to be printed on both sides). For self-mailers and snap packs, the values should either be "inside", "outside" (for either inside or outside) or "inside,outside" (for the QR code to be printed on both sides). For letters and booklets, the values can be specific page numbers ("1", "3"), page number ranges such as "1-3", or a comma separated combination of both ("1,3,5-7").',
              })
              .exactOptional(),
            logo: z
              .object({
                url: z
                  .string()
                  .regex(/^https:\/\/[-a-zA-Z0-9@:%._+~#=\/]{1,256}.(png|jpe?g)$/)
                  .meta({
                    description:
                      'The public URL of the logo image to be retrieved and placed over the center of the QR code.',
                  })
                  .exactOptional(),
              })
              .meta({
                description:
                  'Allows specifying a logo to be placed over the center of the QR code.  Logos must be in PNG or JPEG format and have a maximum file size of 1 MB.',
              })
              .exactOptional(),
            style: z
              .object({
                background_color: z
                  .string()
                  .regex(/^#[A-Fa-f0-9]{6}$/)
                  .meta({
                    description:
                      'The background color of the QR code in hexadecimal format. For example, `#000000` is black and `#FFFFFF` is white.',
                  })
                  .exactOptional(),
                foreground_color: z
                  .string()
                  .regex(/^#[A-Fa-f0-9]{6}$/)
                  .meta({
                    description:
                      'The foreground color of the QR code in hexadecimal format. For example, `#000000` is black and `#FFFFFF` is white.',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'Customizes the appearance of the QR code.' })
              .exactOptional(),
          })
          .meta({
            description: 'Customize and place a QR code on the creative at the required position.',
          })
          .exactOptional(),
        print_speed: PrintSpeedSchema.exactOptional(),
      })
      .refine((val) => ['to'].every((key) => key in val)),
  ),
  json: SnapPackEditableSchema,
})

export const getTemplatesTmplIdVersionsVrsnIdHandler = defineHandler({
  param: z.object({ tmpl_id: TmplIdSchema, vrsn_id: VrsnIdSchema }),
})

export const postTemplatesTmplIdVersionsVrsnIdHandler = defineHandler({
  param: z.object({ tmpl_id: TmplIdSchema, vrsn_id: VrsnIdSchema }),
  form: z.object({
    description: ResourceDescriptionSchema.exactOptional(),
    engine: EngineSchema.exactOptional(),
    required_vars: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({
        description:
          'An array of required variables to be used in a template. Only available for `handlebars` templates.\n',
      })
      .exactOptional(),
  }),
  json: TemplateVersionUpdatableSchema,
})

export const deleteTemplatesTmplIdVersionsVrsnIdHandler = defineHandler({
  param: z.object({ tmpl_id: TmplIdSchema, vrsn_id: VrsnIdSchema }),
  response: TemplateVersionDeletionSchema,
})

export const getTemplatesTmplIdVersionsHandler = defineHandler({
  param: z.object({ tmpl_id: TmplIdSchema }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(10)
      .meta({ examples: [10] })
      .exactOptional(),
    'before/after': z
      .intersection(
        z.object({
          before: z
            .string()
            .meta({
              description:
                'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
            })
            .exactOptional(),
          after: z
            .string()
            .meta({
              description:
                'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
            })
            .exactOptional(),
        }),
        z.union([z.any(), z.any()]),
      )
      .exactOptional(),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    date_created: DateFilterSchema.exactOptional(),
  }),
  response: z.intersection(
    ListSchema,
    z.object({
      data: z
        .array(TemplateVersionSchema)
        .meta({ description: 'list of template versions' })
        .exactOptional(),
    }),
  ),
})

export const postTemplatesTmplIdVersionsHandler = defineHandler({
  param: z.object({ tmpl_id: TmplIdSchema }),
  form: z.object({
    description: ResourceDescriptionSchema.exactOptional(),
    html: TemplateHtmlSchema,
    engine: EngineSchema.exactOptional(),
    required_vars: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({
        description:
          'An array of required variables to be used in a template. Only available for `handlebars` templates.\n',
      })
      .exactOptional(),
  }),
  json: TemplateVersionWritableSchema,
})

export const getTemplatesTmplIdHandler = defineHandler({
  param: z.object({ tmpl_id: TmplIdSchema }),
})

export const postTemplatesTmplIdHandler = defineHandler({
  param: z.object({ tmpl_id: TmplIdSchema }),
  form: TemplateUpdateSchema,
  json: TemplateUpdateSchema,
})

export const deleteTemplatesTmplIdHandler = defineHandler({
  param: z.object({ tmpl_id: TmplIdSchema }),
  response: TemplateDeletionSchema,
})

export const getTemplatesHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(10)
      .meta({ examples: [10] })
      .exactOptional(),
    'before/after': z
      .intersection(
        z.object({
          before: z
            .string()
            .meta({
              description:
                'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
            })
            .exactOptional(),
          after: z
            .string()
            .meta({
              description:
                'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
            })
            .exactOptional(),
        }),
        z.union([z.any(), z.any()]),
      )
      .exactOptional(),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    date_created: DateFilterSchema.exactOptional(),
    metadata: MetadataSchema.exactOptional(),
  }),
  response: z.intersection(
    ListSchema,
    z.object({
      data: z.array(TemplateSchema).meta({ description: 'list of templates' }).exactOptional(),
    }),
  ),
})

export const postTemplatesHandler = defineHandler({
  form: z.object({
    description: ResourceDescriptionSchema.exactOptional(),
    html: TemplateHtmlSchema,
    metadata: MetadataSchema.exactOptional(),
    engine: EngineSchema.exactOptional(),
    required_vars: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .meta({
        description:
          'An array of required variables to be used in a template. Only available for `handlebars` templates.\n',
      })
      .exactOptional(),
  }),
  json: TemplateWritableSchema,
})

export const getUploadsHandler = defineHandler({
  query: z.object({ campaignId: CmpIdSchema.exactOptional() }),
  response: z.array(UploadSchema),
})

export const postUploadsHandler = defineHandler({ json: UploadWritableSchema })

export const getUploadsUplIdHandler = defineHandler({ param: z.object({ upl_id: UplIdSchema }) })

export const deleteUploadsUplIdHandler = defineHandler({ param: z.object({ upl_id: UplIdSchema }) })

export const patchUploadsUplIdHandler = defineHandler({
  param: z.object({ upl_id: UplIdSchema }),
  json: UploadUpdatableSchema,
})

export const postUploadsUplIdFileHandler = defineHandler({
  param: z.object({ upl_id: UplIdSchema }),
  form: z.object({ file: z.file().exactOptional() }),
  response: UploadFileSchema,
})

export const postUploadsUplIdExportsHandler = defineHandler({
  param: z.object({ upl_id: UplIdSchema }),
  json: z.object({ type: z.enum(['all', 'failures', 'successes']).exactOptional() }),
  response: UploadCreateExportSchema,
})

export const getUploadsUplIdReportHandler = defineHandler({
  param: z.object({ upl_id: UplIdSchema }),
  query: z.object({
    status: z.enum(['Validated', 'Failed', 'Processing']).exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(100)
      .meta({ examples: [10] })
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
  }),
  response: z
    .looseObject({
      data: z.array(
        z.object({
          rowNumber: z
            .number()
            .meta({ description: 'The row number of the csv file containing this data.' })
            .exactOptional(),
          status: z
            .enum(['Validated', 'Failed', 'Processing'])
            .meta({ description: 'The processing status of line item.' })
            .exactOptional(),
          errorMessage: z
            .string()
            .nullable()
            .meta({
              description:
                'The error message detailing the reason why processing the line item failed.',
            })
            .exactOptional(),
          mailpieceId: z
            .string()
            .nullable()
            .meta({
              description: 'The mailpiece id created from the line item when it was validated.',
            })
            .exactOptional(),
          originalData: z
            .object({})
            .meta({
              description:
                'Key-value pairs where each key is the column header and each value is the value of the column for the row.',
            })
            .exactOptional(),
        }),
      ),
      next_url: z
        .string()
        .nullable()
        .meta({ description: 'Url of next page of items in list.' })
        .exactOptional(),
      prev_url: z
        .string()
        .nullable()
        .meta({ description: 'Url of previous page of items in list.' })
        .exactOptional(),
      count: CountSchema,
      total_count: z
        .int()
        .meta({
          description:
            'Indicates the total number of records. Provided when the request specifies an "include" query parameter',
        }),
    })
    .refine((val) => ['offset'].every((key) => key in val)),
})

export const getUploadsUplIdExportsExIdHandler = defineHandler({
  param: z.object({ upl_id: UplIdSchema, ex_id: ExIdSchema }),
  response: z.object({
    id: ExIdSchema,
    dateCreated: z.iso
      .datetime({ offset: true })
      .meta({ description: 'A timestamp in ISO 8601 format of the date the export was created' }),
    dateModified: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'A timestamp in ISO 8601 format of the date the export was last modified',
      }),
    deleted: z
      .boolean()
      .meta({ description: 'Returns as `true` if the resource has been successfully deleted.' }),
    s3Url: z.string().meta({ description: 'The URL for the generated export file.' }),
    state: z
      .enum(['in_progress', 'failed', 'succeeded'])
      .meta({
        description:
          'The state of the export file, which can be `in_progress`, `failed` or `succeeded`.',
      }),
    type: z
      .enum(['all', 'failures', 'successes'])
      .meta({
        description: 'The export file type, which can be `all`, `failures` or `successes`.',
      }),
    uploadId: UplIdSchema,
  }),
})

export const postUsAutocompletionsHandler = defineHandler({
  query: z.object({
    case: z.enum(['upper', 'proper']).default('upper').exactOptional(),
    valid_addresses: z
      .stringbool()
      .pipe(z.union([z.literal(true), z.literal(false)]))
      .default(false)
      .exactOptional(),
  }),
  form: z.object({
    address_prefix: z
      .string()
      .meta({ description: 'Only accepts numbers and street names in an alphanumeric format.\n' }),
    city: z
      .string()
      .meta({
        description:
          'An optional city input used to filter suggestions. Case insensitive and does not match partial abbreviations.\n',
      })
      .exactOptional(),
    state: z
      .string()
      .meta({
        description:
          'An optional state input used to filter suggestions. Case insensitive and does not match partial abbreviations.\n',
      })
      .exactOptional(),
    zip_code: z
      .string()
      .meta({
        description:
          'An optional ZIP Code input used to filter suggestions. Matches partial entries.\n',
      })
      .exactOptional(),
    geo_ip_sort: z
      .stringbool()
      .meta({
        description:
          'If `true`, sort suggestions by proximity to the IP set in the `X-Forwarded-For` header.\n',
      })
      .exactOptional(),
  }),
  json: UsAutocompletionsWritableSchema,
  response: UsAutocompletionsSchema,
})

export const postUsReverseGeocodeLookupsHandler = defineHandler({
  query: z.object({
    size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(50),
      )
      .default(5)
      .meta({ examples: [5] })
      .exactOptional(),
  }),
  form: z.object({
    latitude: z.preprocess(
      (val) => (val === 'null' ? null : val),
      z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32().min(-90).max(90),
        )
        .nullable()
        .meta({
          description:
            'A positive or negative decimal indicating the geographic latitude of the address, specifying the north-to-south position of a location. This should be input with `longitude` to pinpoint locations on a map.\n',
        }),
    ),
    longitude: z.preprocess(
      (val) => (val === 'null' ? null : val),
      z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32().min(-180).max(180),
        )
        .nullable()
        .meta({
          description:
            'A positive or negative decimal indicating the geographic longitude of the address, specifying the north-to-south position of a location. This should be input with `latitude` to pinpoint locations on a map.\n',
        }),
    ),
  }),
  json: LocationSchema,
  response: ReverseGeocodeSchema,
})

export const postUsVerificationsHandler = defineHandler({
  query: z.object({ case: z.enum(['upper', 'proper']).default('upper').exactOptional() }),
  form: z.union([MultipleComponentsSchema, SingleLineAddressSchema]),
  json: UsVerificationsWritableSchema,
  response: UsVerificationSchema,
})

export const postUsZipLookupsHandler = defineHandler({
  form: Zip5Schema,
  json: Zip5Schema,
  response: ZipSchema,
})
