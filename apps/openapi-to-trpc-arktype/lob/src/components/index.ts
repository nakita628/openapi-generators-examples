import { type } from 'arktype'

export const AdrIdSchema = type('string')
  .and(/^adr_[a-zA-Z0-9]+$/)
  .describe('Unique identifier prefixed with `adr_`.')

export type AdrIdSchema = typeof AdrIdSchema.infer

export const AddressFieldsUsSchema = type({
  address_line1: type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('The primary number, street name, and directional information.'),
  'address_line2?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
    ),
  )
    .or('null')
    .describe("An optional field containing any information which can't fit into line 1."),
  address_city: type('string').narrow(
    (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
  ),
  address_state: type('string')
    .and(/^[a-zA-Z]{2}$/)
    .describe('2 letter state short-name code'),
  address_zip: type('string')
    .and(/^\d{5}(-\d{4})?$/)
    .describe('Must follow the ZIP format of `12345` or ZIP+4 format of `12345-1234`.\n'),
})

export type AddressFieldsUsSchema = typeof AddressFieldsUsSchema.infer

export const ResourceDescriptionSchema = type(
  type('string').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
)
  .or('null')
  .describe(
    'An internal description that identifies this resource. Must be no longer than 255 characters.\n',
  )

export type ResourceDescriptionSchema = typeof ResourceDescriptionSchema.infer

export const CompanySchema = type(
  type('string').narrow(
    (data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'),
  ),
)
  .or('null')
  .describe(
    'Either `name` or `company` is required, you may also add both. Must be no longer than 40 characters. If both `name` and `company` are provided, they will be printed on two separate lines above the rest of the address. This field can be used for any secondary recipient information which is not part of the actual mailing address (Company Name, Department, Attention Line, etc).\n',
  )

export type CompanySchema = typeof CompanySchema.infer

export const MetadataSchema = type({ '[string]': 'string' }).describe(
  'Use metadata to store custom information for tagging and labeling back to your internal systems. Must be an object with up to 20 key-value pairs. Keys must be at most 40 characters and values must be at most 500 characters. Neither can contain the characters `"` and `\\`. i.e. \'{"customer_id" : "NEWYORK2015"}\' Nested objects are not supported.  See [Metadata](#section/Metadata) for more information.',
)

export type MetadataSchema = typeof MetadataSchema.infer

export const AddressEditableUsSchema = type(AddressFieldsUsSchema).and('unknown | unknown')

export type AddressEditableUsSchema = typeof AddressEditableUsSchema.infer

export const InlineAddressUsSchema = type(AddressEditableUsSchema).and(
  type({
    address_line1: 'unknown',
    address_city: 'unknown',
    address_state: 'unknown',
    address_zip: 'unknown',
  }),
)

export type InlineAddressUsSchema = typeof InlineAddressUsSchema.infer

export const AddressFieldsIntlSchema = type({
  address_line1: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The primary number, street name, and directional information.'),
  'address_line2?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
    ),
  )
    .or('null')
    .describe("An optional field containing any information which can't fit into line 1."),
  'address_city?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
    ),
  ).or('null'),
  'address_state?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
    ),
  ).or('null'),
  'address_zip?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'),
    ),
  )
    .or('null')
    .describe('Optional postal code.'),
  address_country: 'unknown',
})

export type AddressFieldsIntlSchema = typeof AddressFieldsIntlSchema.infer

export const CountryExtendedSchema = type
  .enumerated(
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
  )
  .describe(
    'Must be a 2 letter country short-name code (ISO 3166). Does not accept `US`, `AS`, `PR`, `FM`, `GU`, `MH`, `MP`, `PW`, or `VI`. For these addresses, please use the US verification API. Also does not accept `PS`, which is not currently supported.',
  )

export type CountryExtendedSchema = typeof CountryExtendedSchema.infer

export const AddressEditableIntlSchema = type(AddressFieldsIntlSchema).and('unknown | unknown')

export type AddressEditableIntlSchema = typeof AddressEditableIntlSchema.infer

export const InlineAddressIntlSchema = type(
  type(AddressEditableIntlSchema).and(
    type({ address_line1: 'unknown', address_country: 'unknown' }),
  ),
).and('unknown | unknown')

export type InlineAddressIntlSchema = typeof InlineAddressIntlSchema.infer

export const InlineAddressSchema = type(InlineAddressUsSchema).or(InlineAddressIntlSchema)

export type InlineAddressSchema = typeof InlineAddressSchema.infer

export const InputToSchema = type({
  'to?': type(AdrIdSchema)
    .or(InlineAddressSchema)
    .describe(
      'Must either be an address ID or an inline object with correct address parameters. If an object is used, an address will be created, corrected, and standardized for free whenever possible using our US Address Verification engine (if it is a US address), and returned back with an ID. Depending on your <a href="https://dashboard.lob.com/#/settings/editions" target="_blank">Print & Mail Edition</a>, US addresses may also be run through <a href="#tag/National-Change-of-Address">National Change of Address Linkage(NCOALink)</a>. Non-US addresses will be standardized into uppercase only. If a US address used does not meet your account’s <a href="https://dashboard.lob.com/#/settings/account" target="_blank">US Mail strictness setting</a>, the request will fail. <a href="https://help.lob.com/print-and-mail/all-about-addresses" target="_blank">Lob Guide: Verification of Mailing Addresses</a>',
    ),
})

export type InputToSchema = typeof InputToSchema.infer

export const InputFromUsSchema = type({
  'from?': type(AdrIdSchema)
    .or(InlineAddressUsSchema)
    .describe(
      '*Required* if `to` address is international. Must either be an address ID or an inline object with correct address parameters. Must either be an address ID or an inline object with correct address parameters. All addresses will be standardized into uppercase without being modified by verification.',
    ),
})

export type InputFromUsSchema = typeof InputFromUsSchema.infer

export const PostcardSizeSchema = type("'4x6' | '6x9' | '6x11'").describe(
  'Specifies the size of the postcard. Only `4x6` postcards can be sent to international destinations.\n',
)

export type PostcardSizeSchema = typeof PostcardSizeSchema.infer

export const MergeVariablesSchema = type(type({}))
  .or('null')
  .describe(
    'You can input a merge variable payload object to your template or QR code redirect URLs to render dynamic content. For example, if you have a template like: `{{variable_name}}`, pass in `{"variable_name": "Harry"}` to render `Harry`. `merge_variables` must be an object. Any type of value is accepted as long as the object is valid JSON; you can use `strings`, `numbers`, `booleans`, `arrays`, `objects`, or `null`. The max length of the object is 25,000 characters. If you call `JSON.stringify` on your object, it can be no longer than 25,000 characters. Your variable names cannot contain any whitespace or any of the following special characters: `!`, `"`, `#`, `%`, `&`, `\'`, `(`, `)`, `*`, `+`, `,`, `/`, `;`, `<`, `=`, `>`, `@`, `[`, `\\`, `]`, `^`, `` ` ``, `{`, `|`, `}`, `~`. More instructions can be found in <a href="https://help.lob.com/print-and-mail/designing-mail-creatives/dynamic-personalization#using-html-and-merge-variables-10" target="_blank">our guide to using html and merge variables</a>. Depending on your <a href="https://dashboard.lob.com/#/settings/account" target="_blank">Merge Variable strictness</a> setting, if you define variables in your HTML but do not pass them here, you will either receive an error or the variable will render as an empty string. These settings only apply on HTML templates and not on QR code redirect URLs.',
  )

export type MergeVariablesSchema = typeof MergeVariablesSchema.infer

export const HtmlStringSchema = type('string')
  .and(/</)
  .narrow((data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'))
  .describe('An HTML string of under 10,000 characters.')

export type HtmlStringSchema = typeof HtmlStringSchema.infer

export const TmplIdSchema = type('string')
  .and(/^tmpl_[a-zA-Z0-9]+$/)
  .describe(
    'Unique identifier prefixed with `tmpl_`. ID of a saved [HTML template](#section/HTML-Templates).',
  )

export type TmplIdSchema = typeof TmplIdSchema.infer

export const RemoteFileUrlSchema = type('string')
  .and(/^https:\/\/[-a-zA-Z0-9@:%._+~#=\/]{1,256}.(html?|pdf|png|jpg)$/)
  .describe(
    'The location of a remote file. Remote URLs have a 5 MB file size limit and must be downloaded within 40 seconds.\n',
  )

export type RemoteFileUrlSchema = typeof RemoteFileUrlSchema.infer

export const LocalFilePathSchema = type('string')
  .and(/^(?!https:\/\/)[a-zA-Z0-9@:%._+~#=\/]{1,256}.(html?|pdf|png|jpg)$/)
  .describe('The path to a local file.')

export type LocalFilePathSchema = typeof LocalFilePathSchema.infer

export const PscFrontSchema = type(
  type(type(HtmlStringSchema).or(TmplIdSchema)).or(RemoteFileUrlSchema),
)
  .or(LocalFilePathSchema)
  .describe(
    'The artwork to use as the front of your postcard.\n\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- PDF, PNG, and JPGs must be sized at 4.25"x6.25", 6.25"x9.25", or 6.25"x11.25" at 300 DPI, while supplied HTML will be rendered to the specified `size`.\n\nSee [here](#section/HTML-Examples) for HTML examples.\n',
  )

export type PscFrontSchema = typeof PscFrontSchema.infer

export const PscBackSchema = type(
  type(type(HtmlStringSchema).or(TmplIdSchema)).or(RemoteFileUrlSchema),
)
  .or(LocalFilePathSchema)
  .describe(
    'The artwork to use as the back of your postcard.\n\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- PDF, PNG, and JPGs must be sized at 4.25"x6.25", 6.25"x9.25", or 6.25"x11.25" at 300 DPI, while supplied HTML will be rendered to the specified `size`.\n- Be sure to leave room for address and postage information by following the templates provided here:\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/postcards/4x6_postcard.pdf" target="_blank">4x6 template</a>\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/postcards/6x9_postcard.pdf" target="_blank">6x9 template</a>\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/postcards/6x11_postcard.pdf" target="_blank">6x11 template</a>\n\n\nSee [here](#section/HTML-Examples) for HTML examples.\n',
  )

export type PscBackSchema = typeof PscBackSchema.infer

export const PostcardResourceParametersSchema = type(
  type(InputToSchema).and(InputFromUsSchema),
).and(
  type({
    'size?': PostcardSizeSchema,
    'merge_variables?': MergeVariablesSchema,
    front: PscFrontSchema,
    back: PscBackSchema,
    to: 'unknown',
  }),
)

export type PostcardResourceParametersSchema = typeof PostcardResourceParametersSchema.infer

export const _0Schema = type({
  'template_id?': type('string | null').describe(
    'The template ID to associate with the resource proof.',
  ),
  'resource_type?': type("'postcard'").describe('The type of resource to generate a proof for.'),
  'resource_parameters?': PostcardResourceParametersSchema,
})

export type _0Schema = typeof _0Schema.infer

export const InputFromSchema = type({
  'from?': type(AdrIdSchema)
    .or(InlineAddressSchema)
    .describe(
      'Must either be an address ID or an inline object with correct address parameters. Must be a US address unless using a `custom_envelope`. All addresses will be standardized into uppercase without being modified by verification.',
    ),
})

export type InputFromSchema = typeof InputFromSchema.infer

export const LtrFileSchema = type(
  type(type(HtmlStringSchema).or(TmplIdSchema)).or(RemoteFileUrlSchema),
)
  .or(type('string').and(/^(?!https:\/\/)[a-zA-Z0-9@:%._+~#=\/]{1,256}.(html?|pdf)$/))
  .describe(
    'Notes:\n- HTML merge variables should not include delimiting whitespace.\n- All pages of a supplied PDF file must be sized at 8.5"x11", while supplied HTML will be rendered and trimmed to as many 8.5"x11" pages as necessary.\n- For design specifications, please see our <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/letter_template.pdf" target="_blank">PDF</a> and [HTML](#section/HTML-Examples) templates.\n- If a `custom_envelope` is used, follow <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/letter_custom_envelope.pdf" target="_blank">this template</a>.\n- For domestic destinations, the file limit is 60 pages single-sided or 120 pages double-sided. For international destinations, the file limit is 6 pages single-sided or 12 pages double-sided. PDFs that surpass the file limit will error, while HTML that renders more pages than the file limit will be trimmed.\n- Any letters over 6 pages single-sided or 12 pages double-sided will be placed in a <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/letter_flat_template.pdf" target="_blank">flat envelope</a> instead of the standard double window envelope.\n\nSee <a href="https://lob.com/pricing/print-mail#compare" target="_blank">pricing</a> for extra costs incurred.',
  )

export type LtrFileSchema = typeof LtrFileSchema.infer

export const ColorSchema = type('boolean').describe(
  'Set this key to `true` if you would like to print in color. Set to `false` if you would like to print in black and white.',
)

export type ColorSchema = typeof ColorSchema.infer

export const DoubleSidedSchema = type('boolean').describe(
  'Set this attribute to `true` for double sided printing, or `false` for for single sided printing. Defaults to `true`.',
)

export type DoubleSidedSchema = typeof DoubleSidedSchema.infer

export const AddressPlacementSchema = type(
  "'top_first_page' | 'insert_blank_page' | 'bottom_first_page_center' | 'bottom_first_page'",
).describe(
  'Specifies the location of the address information that will show through the double-window envelope. To see how this will impact your letter design, view our letter template.\nSome values are exclusive to certain customers. Upgrade to the appropriate <a href="https://dashboard.lob.com/#/settings/editions" target="_blank">Print & Mail Edition</a> to gain access.\n  * `top_first_page` - (default) print address information at the top of your provided first page\n  * `insert_blank_page` - insert a blank address page at the beginning of your file (you will be charged for the extra page)\n  * `bottom_first_page_center` - **(exclusive, deprecation planned within a few months)** print address information at the bottom center of your provided first page\n  * `bottom_first_page` - **(exclusive)** print address information at the bottom of your provided first page\n',
)

export type AddressPlacementSchema = typeof AddressPlacementSchema.infer

export const LtrSizeSchema = type("'us_letter' | 'us_legal'").describe(
  'Specifies the size of the letter. It accepts two values `us_letter` and `us_legal`. If the [Lob-Version header](#tag/Versioning-and-Changelog) in the request is set to `2024-01-01` and above, the `size` property is automatically included with the default value of `us_letter`, unless explicitly specified.\n\nPlease note that attempting to include the `size` property in the request with the `Lob-Version` header predating to `2024-01-01` will result in an error.\n',
)

export type LtrSizeSchema = typeof LtrSizeSchema.infer

export const LetterResourceParametersSchema = type(type(InputToSchema).and(InputFromSchema)).and(
  type({
    'merge_variables?': MergeVariablesSchema,
    file: LtrFileSchema,
    color: ColorSchema,
    'double_sided?': DoubleSidedSchema,
    'address_placement?': AddressPlacementSchema,
    'size?': LtrSizeSchema,
    to: 'unknown',
    from: 'unknown',
  }),
)

export type LetterResourceParametersSchema = typeof LetterResourceParametersSchema.infer

export const _1Schema = type({
  'template_id?': type('string | null').describe(
    'The template ID to associate with the resource proof.',
  ),
  'resource_type?': type("'letter'").describe('The type of resource to generate a proof for.'),
  'resource_parameters?': LetterResourceParametersSchema,
})

export type _1Schema = typeof _1Schema.infer

export const SelfMailerSizeSchema = type(
  "'6x18_bifold' | '11x9_bifold' | '12x9_bifold' | '17.75x9_trifold'",
).describe(
  'Specifies the size of the self mailer. The `17.75x9_trifold` size is in beta. Contact support@lob.com or your account contact to learn more.',
)

export type SelfMailerSizeSchema = typeof SelfMailerSizeSchema.infer

export const SelfMailerResourceParametersSchema = type(
  type(InputToSchema).and(InputFromUsSchema),
).and(
  type({
    'size?': SelfMailerSizeSchema,
    'merge_variables?': MergeVariablesSchema,
    inside: type(type(type(HtmlStringSchema).or(TmplIdSchema)).or(RemoteFileUrlSchema))
      .or(LocalFilePathSchema)
      .describe(
        'The artwork to use as the inside of your self mailer.\n\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- PDF, PNG, and JPGs must be sized at 6"x18" at 300 DPI, while supplied HTML will be rendered to the specified `size`.\n- Be sure to leave room for address and postage information by following the templates provided here:\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/self_mailers/6x18_sfm_bifold_template.pdf" target="_blank">6x18 bifold template</a>\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/self_mailers/12x9_sfm_bifold_template.pdf" target="_blank">12x9 bifold template</a>\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/self_mailers/17_75x9_trifold_sfm_template.pdf" target="_blank">17.75x9 trifold template</a>\n\n\nSee [here](#section/HTML-Examples) for HTML examples.\n',
      ),
    outside: type(type(type(HtmlStringSchema).or(TmplIdSchema)).or(RemoteFileUrlSchema))
      .or(LocalFilePathSchema)
      .describe(
        'The artwork to use as the outside of your self mailer.\n\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- PDF, PNG, and JPGs must be sized at 6"x18" at 300 DPI, while supplied HTML will be rendered to the specified `size`.\n\nSee [here](#section/HTML-Examples) for HTML examples.\n',
      ),
    to: 'unknown',
  }),
)

export type SelfMailerResourceParametersSchema = typeof SelfMailerResourceParametersSchema.infer

export const _2Schema = type({
  'template_id?': type('string | null').describe(
    'The template ID to associate with the resource proof.',
  ),
  'resource_type?': type("'self_mailer'").describe('The type of resource to generate a proof for.'),
  'resource_parameters?': SelfMailerResourceParametersSchema,
})

export type _2Schema = typeof _2Schema.infer

export const LobCreditsBalanceSchema = type({
  balance: type('number').describe(
    "Account's current balance of Lob Credits. Can be positive, negative, or zero.",
  ),
})

export type LobCreditsBalanceSchema = typeof LobCreditsBalanceSchema.infer

export const DateFilterSchema = type({ '[string]': 'string' }).describe(
  'Filter by ISO-8601 date or datetime, e.g. `{ "gt": "2012-01-01", "lt": "2012-01-31T12:34:56Z" }` where `gt` is >, `lt` is <, `gte` is ≥, and `lte` is ≤.',
)

export type DateFilterSchema = typeof DateFilterSchema.infer

export const FailureStatusCodeSchema = type('401 | 403 | 404 | 413 | 422 | 429 | 500').describe(
  'A conventional HTTP status code:\n  * `401` - Authorization error with your API key or account\n  * `403` - Forbidden error with your API key or account\n  * `404` - The requested item does not exist\n  * `413` - Payload too large\n  * `422` - The query or body parameters did not pass validation\n  * `429` - Too many requests have been sent with an API key in a given amount of time\n  * `500` - An internal server error occurred, please contact support@lob.com\n',
)

export type FailureStatusCodeSchema = typeof FailureStatusCodeSchema.infer

export const ErrorSchema = type({
  error: type({
    message: type('string').describe('A human-readable message with more details about the error'),
    status_code: FailureStatusCodeSchema,
    code: type
      .enumerated(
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
      )
      .describe(
        'A pre-defined string identifying an error. Error codes fall into three categories:\n\n**GENERIC**\n* `bad_request` - 422: an invalid request was made. See error message for details.\n* `conflict` - 409/422: this operation would leave data in a conflicted state.\n* `feature_limit_reached` - 403: the account has reached its resource limit and requires upgrading to add more.\n* `internal_server_error` - 500: an error has occured on Lob\'s servers. Please try request again.\n* `invalid` - 422: an invalid request was made. See error message for details.\n* `not_deletable` - 422: an attempt was made to delete a resource, but the resource cannot be deleted.\n* `not_found` - 404: the requested resource was not found.\n* `request_timeout` - 408: the request took too long. Please try again.\n* `service_unavailable` - 503: the Lob servers are temporarily unavailable. Please try agian.\n* `unrecognized_endpoint` - 404: the requested endpoint doesn\'t exist.\n* `unsupported_lob_version` - 422: an unsupported Lob API version was requested.\n\n**ADVANCED**\n* `address_length_exceeds_limit` - 422: the sum of to.address_line1 and to.address_line2 cannot surpass 50 characters.\n* `bank_account_already_verified` - 422: the bank account has already been verified.\n* `bank_error` - 422: there\'s an issue with the bank account.\n* `billing_address_required` - 403: in order to create a live mail piece, your account needs to set up a billing address.\n* `custom_envelope_inventory_depleted` - 422: custom envelope inventory is depleted, and more will need to be ordered.\n* `deleted_bank_account` - 404: checks cannot be created with a deleted bank account.\n* `failed_deliverability_strictness` - 422: the `to` address doesn\'t meet strictness requirements. See <a href="https://dashboard.lob.com/#/settings/account" target="_blank">Account Settings</a> to configure strictness.\n* `file_pages_below_min` - 422: not enough pages.\n* `file_pages_exceed_max` - 422: too many pages.\n* `file_size_exceeds_limit` - 422: the file size is too large. See description for details.\n* `foreign_return_address` - 422: the `from` address must be a US address.\n* `inconsistent_page_dimensions` - 422: all pages of the input file must have the same dimensions.\n* `invalid_bank_account` - 422: the provided bank routing number is invalid.\n* `invalid_bank_account_verification` - 422: verification amounts do not match.\n* `invalid_check_international` - 422: checks cannot be sent internationally.\n* `invalid_country_covid` - 422: the postal service in the specified country is currently unable to process the request due to COVID-19 restrictions.\n* `invalid_file` - 422: the file is invalid.\n* `invalid_file_dimensions` - 422: file dimensions are incorrect for the selected mail type.\n* `invalid_file_download_time` - 422: file download from remote server took too long.\n* `invalid_file_url` - 422: the file URL when creating a resource is invalid.\n* `invalid_image_dpi` - 422: DPI must be at least 300.\n* `invalid_international_feature` - 422: the specified product cannot be sent to the destination.\n* `invalid_perforation_return_envelope` - 422: both `return_envelope` and `perforation` must be used together.\n* `invalid_template_html` - 422: the provided HTML is invalid.\n* `mail_use_type_can_not_be_null` - 422: use_type must be one of "marketing" or "operational". Alternatively, an admin can set the account default use type in Account Settings.\n* `merge_variable_required` - 422: a required merge variable is missing.\n* `merge_variable_whitespace` - 422: merge variable names cannot contain whitespace.\n* `payment_method_unverified` - 401: you must have a verified bank account or credit card to submit live requests.\n* `pdf_encrypted` - 422: an encrypted PDF was provided.\n* `special_characters_restricted` - 422: cannot use special characters for merge variable names.\n* `unembedded_fonts` - 422: the provided PDF contains non-standard unembedded fonts. See description for details.\n\n**AUTHENTICATION**\n* `email_required` - 401: account must have a verified email address before creating live resources.\n* `invalid_api_key` - 401/403: the API key is invalid.\n* `publishable_key_not_allowed` - 403: the requested operation needs a secret key, not a publishable key. See [API Keys](#section/API-Keys) for more information.\n* `rate_limit_exceeded` - 429: requests were sent too quickly and must be slowed down.\n* `unauthorized` - 401: the request isn\'t authorized.\n* `unauthorized_token` - 401: token isn\'t authorized.\n',
      ),
  }),
}).describe(
  "Lob uses RESTful HTTP response codes to indicate success or failure of an API request. In general, 2xx indicates success, 4xx indicate an input error, and 5xx indicates an error on Lob's end.",
)

export type ErrorSchema = typeof ErrorSchema.infer

export const ObjectSchema = type('string').describe('Value is resource type.')

export type ObjectSchema = typeof ObjectSchema.infer

export const CountSchema = type('number.integer').describe('number of resources in a set')

export type CountSchema = typeof CountSchema.infer

export const ListSchema = type({
  'object?': ObjectSchema,
  'next_url?': type('string | null').describe('Url of next page of items in list.'),
  'previous_url?': type('string | null').describe('Url of previous page of items in list.'),
  'count?': CountSchema,
  'total_count?': type('number.integer').describe(
    'Indicates the total number of records. Provided when the request specifies an "include" query parameter',
  ),
}).describe('Multiple items returned in order')

export type ListSchema = typeof ListSchema.infer

export const DateCreatedSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).describe('A timestamp in ISO 8601 format of the date the resource was created.')

export type DateCreatedSchema = typeof DateCreatedSchema.infer

export const DateModifiedSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).describe('A timestamp in ISO 8601 format of the date the resource was last modified.')

export type DateModifiedSchema = typeof DateModifiedSchema.infer

export const DeletedSchema = type('boolean').describe(
  'Only returned if the resource has been successfully deleted.',
)

export type DeletedSchema = typeof DeletedSchema.infer

export const LobBaseSchema = type({
  date_created: DateCreatedSchema,
  date_modified: DateModifiedSchema,
  'deleted?': DeletedSchema,
  object: ObjectSchema,
})

export type LobBaseSchema = typeof LobBaseSchema.infer

export const AddressUsSchema = type(LobBaseSchema).and('unknown | unknown')

export type AddressUsSchema = typeof AddressUsSchema.infer

export const AddressIntlSchema = type(LobBaseSchema).and('unknown | unknown')

export type AddressIntlSchema = typeof AddressIntlSchema.infer

export const AddressSchema = type(AddressUsSchema).or(AddressIntlSchema)

export type AddressSchema = typeof AddressSchema.infer

export const AddressEditableSchema = type(AddressEditableUsSchema).or(AddressEditableIntlSchema)

export type AddressEditableSchema = typeof AddressEditableSchema.infer

export const AddressDeletionSchema = type({
  'id?': AdrIdSchema,
  'deleted?': DeletedSchema,
}).describe(
  "Lob uses RESTful HTTP response codes to indicate success or failure of an API request. In general, 2xx indicates success, 4xx indicate an input error, and 5xx indicates an error on Lob's end.",
)

export type AddressDeletionSchema = typeof AddressDeletionSchema.infer

export const BankIdNoDescriptionSchema = type('string').and(/^bank_[a-zA-Z0-9]+$/)

export type BankIdNoDescriptionSchema = typeof BankIdNoDescriptionSchema.infer

export const BankIdSchema = type(BankIdNoDescriptionSchema).and(
  type('string').describe('Unique identifier prefixed with `bank_`.'),
)

export type BankIdSchema = typeof BankIdSchema.infer

export const CentsSchema = type('number.integer >= 1 & number.integer <= 100')

export type CentsSchema = typeof CentsSchema.infer

export const BankAccountVerifySchema = type(
  type({
    amounts: type(type(CentsSchema).array())
      .and(type('unknown[] == 2'))
      .describe(
        'In live mode, an array containing the two microdeposit amounts (in cents) placed in the bank account. In test mode, no microdeposits will be placed, so any two integers between `1` and `100` will work.',
      ),
    '+': 'reject',
  }),
).or(
  type({
    descriptor_code: type('string')
      .and(/^[Ss][Mm][A-Za-z0-9]{4}$/)
      .narrow((data, ctx) => [...data].length === 6 || ctx.mustBe('exactly 6 characters'))
      .describe(
        'The 6-character code (beginning with `SM`) found in the statement descriptor of the $0.01 microdeposit placed in the bank account.',
      ),
    '+': 'reject',
  }),
)

export type BankAccountVerifySchema = typeof BankAccountVerifySchema.infer

export const BankAccountBaseSchema = type({
  'description?': ResourceDescriptionSchema,
  routing_number: type('string')
    .narrow((data, ctx) => [...data].length === 9 || ctx.mustBe('exactly 9 characters'))
    .describe(
      'Must be a <a href="https://www.frbservices.org/index.html" target="_blank">valid US routing number</a>.',
    ),
  account_number: type('string').narrow(
    (data, ctx) => [...data].length <= 17 || ctx.mustBe('at most 17 characters'),
  ),
  account_type: type("'company' | 'individual'").describe(
    'The type of entity that holds the account.',
  ),
  signatory: type('string')
    .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
    .describe(
      'The signatory associated with your account. This name will be printed on checks created with this bank account. If you prefer to use a custom signature image on your checks instead, please create your bank account from the <a href="https://dashboard.lob.com/#/login" target="_blank">Dashboard</a>.',
    ),
  'check_template?': type("'common' | 'jpm'").describe(
    'The check template used for printing. The defualt value is `common`. If you bank with JP Morgan Chase and wish to use Positive Pay use the `jpm` template. `jpm` requires additional information to be provided.',
  ),
  'fractional_routing_number?': type('string').describe(
    'The fractional routing number for your home bank account. Required for the `jpm` check template only. Please contact a bank representative if you do not know the fractional routing number associated with your home bank institution.',
  ),
  'city?': type('string').describe(
    'The city associated with your home bank account. Required for the `jpm` check template only. Please contact a bank representative if you do not know the city associated with your home bank institution.',
  ),
  'state?': type('string').describe(
    'The state associated with your home bank account. Required for the `jpm` check template only. Please contact a bank representative if you do not know the state associated with your home bank institution.',
  ),
  'zipcode?': type('string').describe(
    'The zipcode associated with your home bank account. Required for the `jpm` check template only. Please contact a bank representative if you do not know the zipcode associated with your home bank institution.',
  ),
  'metadata?': MetadataSchema,
})

export type BankAccountBaseSchema = typeof BankAccountBaseSchema.infer

export const SignedLinkSchema = type('string')
  .and(
    /^https:\/\/lob-assets.com\/(letters|postcards|bank-accounts|checks|self-mailers|cards|order-creatives)\/([a-z]{3,4}_[a-z0-9]{15,16}|[a-z]{3}_[a-z0-9]{26}_[a-z]{4}_[a-z0-9]{26})('|_signature)(.pdf|_thumb_[a-z]+_[0-9]+.png|.png)?(version=[a-z0-9]*&)expires=[0-9]{10}&signature=[a-zA-Z0-9-_]+/,
  )
  .describe(
    'A [signed link](#section/Asset-URLs) served over HTTPS. The link returned will expire in 30 days to prevent mis-sharing. Each time a GET request is initiated, a new signed URL will be generated.',
  )

export type SignedLinkSchema = typeof SignedLinkSchema.infer

export const BankAccountSchema = type(type(BankAccountBaseSchema).and(LobBaseSchema)).and(
  type({
    id: BankIdSchema,
    'signature_url?': type(
      type('string | null').describe(
        'A [signed link](#section/Asset-URLs) to the signature image.',
      ),
    ).and(SignedLinkSchema),
    'bank_name?': type('string').describe(
      'The name of the bank based on the provided routing number, e.g. `JPMORGAN CHASE BANK`.',
    ),
    'verified?': type('boolean').describe(
      'A bank account must be verified before a check can be created. More info [here](#operation/bank_account_verify).',
    ),
    'microdeposit_type?': type("'amounts' | 'descriptor_code' | null").describe(
      'The type of microdeposit verification required for this bank account. Always present when `verified` is `false`; `null` once the account is verified. Use this value to determine which field to submit to `POST /v1/bank_accounts/:id/verify`: `amounts` (an array of two integers) or `descriptor_code` (the 6-character code from the bank statement).',
    ),
    'object?': type("'bank_account'").describe('Value is resource type.'),
  }),
)

export type BankAccountSchema = typeof BankAccountSchema.infer

export const BankDeletionSchema = type({ 'id?': BankIdSchema, 'deleted?': DeletedSchema }).describe(
  "Lob uses RESTful HTTP response codes to indicate success or failure of an API request. In general, 2xx indicates success, 4xx indicate an input error, and 5xx indicates an error on Lob's end.",
)

export type BankDeletionSchema = typeof BankDeletionSchema.infer

export const BgIdSchema = type('string')
  .and(/^bg_[a-zA-Z0-9]+$/)
  .describe('Unique identifier prefixed with `bg_`.')

export type BgIdSchema = typeof BgIdSchema.infer

export const BgDescriptionSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .describe('Description of the billing group.')

export type BgDescriptionSchema = typeof BgDescriptionSchema.infer

export const NameSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .describe('Name of the billing group.')

export type NameSchema = typeof NameSchema.infer

export const BillingGroupBaseSchema = type({
  'description?': BgDescriptionSchema,
  'name?': NameSchema,
})

export type BillingGroupBaseSchema = typeof BillingGroupBaseSchema.infer

export const BillingGroupSchema = type(BillingGroupBaseSchema).and(
  type({
    'id?': BgIdSchema,
    'date_created?': DateCreatedSchema,
    'date_modified?': DateModifiedSchema,
    'object?': type("'billing_group'").describe('Value is resource type.'),
  }),
)

export type BillingGroupSchema = typeof BillingGroupSchema.infer

export const BillingGroupEditableSchema = type(BillingGroupBaseSchema).and('unknown')

export type BillingGroupEditableSchema = typeof BillingGroupEditableSchema.infer

export const BookletIdSchema = type('string')
  .and(/^ord_[0-9a-f]{26}$/)
  .describe('Unique identifier prefixed with `ord_`.')

export type BookletIdSchema = typeof BookletIdSchema.infer

export const EvntIdSchema = type('string')
  .and(/^evnt_[a-zA-Z0-9]+$/)
  .describe('Unique identifier prefixed with `evnt_`.')

export type EvntIdSchema = typeof EvntIdSchema.infer

export const TrackingEventBaseSchema = type({
  id: EvntIdSchema,
  'time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('A timestamp in ISO 8601 format of the date USPS registered the event.'),
  date_created: DateCreatedSchema,
  date_modified: DateModifiedSchema,
  object: type(ObjectSchema).and("'tracking_event'"),
}).describe(
  'As mail pieces travel through the mail stream, USPS scans their unique barcodes, and Lob processes these mail scans to generate tracking events.',
)

export type TrackingEventBaseSchema = typeof TrackingEventBaseSchema.infer

export const TrackingEventNormalSchema = type(TrackingEventBaseSchema).and(
  type({
    type: type("'normal'").describe(
      'non-Certified postcards, self mailers, letters, checks and snap packs',
    ),
    name: type(
      "'Mailed' | 'In Transit' | 'In Local Area' | 'Processed for Delivery' | 'Delivered' | 'Re-Routed' | 'Returned to Sender' | 'International Exit'",
    ).describe(
      'Name of tracking event (for normal postcards, self mailers, letters, checks and snap packs):\n\n  * `Mailed` - The mailpiece has been handed off to and accepted by USPS\n    and is en route. <a href="https://help.lob.com/print-and-mail/getting-data-and-results/tracking-your-mail#mailed-tracking-events-4" target="_blank">More about\n    Mailed.</a>\n    Note this data is only available in Enterprise editions of\n    Lob. <a href="https://lob.com/support/contact#contact" target="_blank">Contact Sales</a> if\n    you want access to this feature.\n\n  * `In Transit` - The mailpiece is being processed at the entry/origin facility.\n\n  * `In Local Area` - The mailpiece is being processed at the destination facility.\n\n  * `Processed for Delivery` - The mailpiece has been greenlit for\n    delivery at the recipient\'s nearest postal facility. The mailpiece\n    should reach the mailbox within 1 business day of this tracking\n    event.\n\n  * `Delivered` - The mail piece has been delivered to \n    the recipient’s address. The final scan is generated when the mail \n    carrier\'s GPS unit leaves the delivery area.\n\n  * `Re-Routed` - The mailpiece is re-routed due to recipient change of\n    address, address errors, or USPS relabeling of barcode/ID tag\n    area.\n\n  * `Returned to Sender` - The mailpiece is being returned to sender due\n    to barcode, ID tag area, or address errors.\n  \n  * `International Exit` - The mail piece has been processed to \n    ship to a destination abroad. This is typically the last \n    scan a US-originated international mail piece will receive \n    from the USPS.\n\n<a href="https://help.lob.com/print-and-mail/getting-data-and-results/tracking-your-mail#mailed-tracking-events-4" target="_blank">More about tracking</a>\n',
    ),
    'details?': type('null | null').describe('Will be `null` for `type=normal` events'),
    'location?': type('string | null').describe(
      'The zip code in which the scan event occurred. Null for `Mailed` events.\n',
    ),
  }),
)

export type TrackingEventNormalSchema = typeof TrackingEventNormalSchema.infer

export const SendDateSchema = type('unknown | unknown').describe(
  'A timestamp in ISO 8601 format which specifies a date after the current time and up to 180 days in the future to send the letter off for production. Setting a send date overrides the default [cancellation window](#section/Cancellation-Windows) applied to the mailpiece. Until the `send_date` has passed, the mailpiece can be canceled. If a date in the format `2017-11-01` is passed, it will evaluate to midnight UTC of that date (`2017-11-01T00:00:00.000Z`). If a datetime is passed, that exact time will be used. A `send_date` passed with no time zone will default to UTC, while a `send_date` passed with a time zone will be converted to UTC.',
)

export type SendDateSchema = typeof SendDateSchema.infer

export const MailTypeSchema = type("'usps_first_class' | 'usps_standard'").describe(
  'A string designating the mail postage type:\n* `usps_first_class` - (default)\n* `usps_standard` - a <a href="https://lob.com/pricing/print-mail#compare" target="_blank">cheaper option</a> which is\nless predictable and takes longer to deliver. `usps_standard` cannot be used with `4x6`\npostcards or for any postcards sent outside of the United States.\n',
)

export type MailTypeSchema = typeof MailTypeSchema.infer

export const ThumbnailSchema = type({
  'small?': SignedLinkSchema,
  'medium?': SignedLinkSchema,
  'large?': SignedLinkSchema,
})

export type ThumbnailSchema = typeof ThumbnailSchema.infer

export const ExpectedDeliveryDateSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
).describe(
  "A date in YYYY-MM-DD format of the mailpiece's expected delivery date based on its `send_date`.",
)

export type ExpectedDeliveryDateSchema = typeof ExpectedDeliveryDateSchema.infer

export const GeneratedSchema = type({
  to: AddressSchema,
  carrier: "'USPS'",
  'thumbnails?': type(ThumbnailSchema).array(),
  'expected_delivery_date?': ExpectedDeliveryDateSchema,
  'date_created?': DateCreatedSchema,
  'date_modified?': DateModifiedSchema,
  'deleted?': DeletedSchema,
})

export type GeneratedSchema = typeof GeneratedSchema.infer

export const FromSchema = type({ 'from?': AddressSchema })

export type FromSchema = typeof FromSchema.infer

export const VrsnIdSchema = type('string')
  .and(/^vrsn_[a-zA-Z0-9]+$/)
  .describe('Unique identifier prefixed with `vrsn_`.')

export type VrsnIdSchema = typeof VrsnIdSchema.infer

export const CampaignIdSchema = type(type('string').and(/^(cmp|camp)_[a-zA-Z0-9]+$/))
  .or('null')
  .describe(
    'Denotes resources created by the provided campaign id, prefixed with `cmp_`. In the case of snap packs, booklets, and letters with size `us_legal`, however, the campaign id is prefixed with `camp_` instead of `cmp_`.',
  )

export type CampaignIdSchema = typeof CampaignIdSchema.infer

export const BookletUseTypeSchema = type("'marketing' | 'operational' | null").describe(
  'The use type for each mailpiece. Can be one of marketing, operational, or null. Null use_type is only allowed if an account default use_type is selected in Account Settings. For more information on use_type, see our  [Help Center article](https://help.lob.com/print-and-mail/building-a-mail-strategy/managing-mail-settings/declaring-mail-use-type).',
)

export type BookletUseTypeSchema = typeof BookletUseTypeSchema.infer

export const BookletSizeSchema = type("'8.375x5.375'").describe(
  'Specifies the size of the booklet.\n',
)

export type BookletSizeSchema = typeof BookletSizeSchema.infer

export const BookletPagesSchema = type('number.integer').describe(
  'Pages specifies the total number of pages in a booklet, where four pages make up one sheet. Pages must always be in increments of four to maintain booklet integrity. For a booklet with dimensions of 8.375x5.375 inches, we allow for 8, 12, 16, 20, 24, 28, or 32 pages.',
)

export type BookletPagesSchema = typeof BookletPagesSchema.infer

export const StatusSchema = type("'processed' | 'rendered' | 'failed'").describe(
  'A string describing the PDF render status:\n* `processed` - the rendering process is currently in progress.\n* `rendered` - a PDF has been successfully rendered of the mailpiece.\n* `failed` - one or more issues has caused the rendering process to fail.\n',
)

export type StatusSchema = typeof StatusSchema.infer

export const BookletSourceMaterialSchema = type("'60# Gloss Text'").describe(
  "Defines the material used to create the mail piece, specifically for booklets.  This property is directly tied to the size of the booklet, ensuring that the appropriate material is selected based on the booklet's dimensions. For booklets with `size` equal to `8.375x5.375` inches, the default source material is `60# Gloss Text`.",
)

export type BookletSourceMaterialSchema = typeof BookletSourceMaterialSchema.infer

export const FailureReasonErrorSchema = type({
  'url?': type('string | null').describe('Failed URL of asset'),
  'host?': type('string | null').describe('URL host'),
  'path?': type('string | null').describe('URL path'),
  'protocol?': type('string | null').describe('Network protocol'),
  'remediation?': type('string | null').describe('Instructions on how to resolve the error'),
  'error_type?': type('string | null').describe(
    'HTTP response status code message or service defined error',
  ),
  'status_code?': type('number | null').describe(
    'HTTP response status codes if the error is asset related',
  ),
}).describe('Failure error details')

export type FailureReasonErrorSchema = typeof FailureReasonErrorSchema.infer

export const FailureReasonSchema = type({
  'remediation?': type('string').describe('Instructions on how to resolve the error'),
  'failure_reason?': type('string').describe('Reason failure occurred'),
  'errors?': type(type(FailureReasonErrorSchema).array()).or('null'),
}).describe('An object describing the reason for failure if the resource failed to render.')

export type FailureReasonSchema = typeof FailureReasonSchema.infer

export const BookletGeneratedBaseSchema = type(type(GeneratedSchema).and(FromSchema)).and(
  type({
    'url?': SignedLinkSchema,
    id: BookletIdSchema,
    'template_id?': type(
      type('unknown').describe('The unique ID of the HTML template used for the booklet.'),
    ).and(TmplIdSchema),
    'template_version_id?': type(
      type('string').describe(
        'The unique ID of the specific version of the HTML template used for the booklet.',
      ),
    ).and(VrsnIdSchema),
    'campaign_id?': CampaignIdSchema,
    use_type: BookletUseTypeSchema,
    'size?': BookletSizeSchema,
    'pages?': BookletPagesSchema,
    'fsc?': type('boolean').describe(
      'This is in beta. Contact support@lob.com or your account contact to learn more.',
    ),
    'status?': StatusSchema,
    'source_material?': BookletSourceMaterialSchema,
    'failure_reason?': type(FailureReasonSchema).or('null'),
    'object?': type("'booklet'").describe('Value is resource type.'),
    from: 'unknown',
  }),
)

export type BookletGeneratedBaseSchema = typeof BookletGeneratedBaseSchema.infer

export const BookletSchema = type(
  type({
    'tracking_events?': type(TrackingEventNormalSchema)
      .array()
      .describe('An array of tracking events ordered by ascending `time`.'),
    'description?': ResourceDescriptionSchema,
    'metadata?': MetadataSchema,
    'merge_variables?': MergeVariablesSchema,
    'send_date?': SendDateSchema,
    'mail_type?': MailTypeSchema,
  }),
).and(BookletGeneratedBaseSchema)

export type BookletSchema = typeof BookletSchema.infer

export const BookletDeletionSchema = type({
  'id?': BookletIdSchema,
  'deleted?': DeletedSchema,
}).describe(
  "Lob uses RESTful HTTP response codes to indicate success or failure of an API request. In general, 2xx indicates success, 4xx indicate an input error, and 5xx indicates an error on Lob's end.",
)

export type BookletDeletionSchema = typeof BookletDeletionSchema.infer

export const PrintSpeedSchema = type("'core' | null").describe(
  'A string designating the mail speed type:\n* `core` - 2 production business days\n',
)

export type PrintSpeedSchema = typeof PrintSpeedSchema.infer

export const EditableSchema = type({
  'description?': ResourceDescriptionSchema,
  'metadata?': MetadataSchema,
  'mail_type?': MailTypeSchema,
  'merge_variables?': MergeVariablesSchema,
  'send_date?': SendDateSchema,
  'print_speed?': PrintSpeedSchema,
})

export type EditableSchema = typeof EditableSchema.infer

export const BookletFileSchema = type(
  type(type(HtmlStringSchema).or(TmplIdSchema)).or(RemoteFileUrlSchema),
)
  .or(type('string').and(/^(?!https:\/\/)[a-zA-Z0-9@:%._+~#=\/]{1,256}.(html?|pdf)$/))
  .describe(
    'Notes:\n- HTML merge variables should not include delimiting whitespace.\n- All pages of a supplied PDF file must be sized per the `size` attribute, while supplied HTML will be rendered and trimmed to as many `size` pages as necessary.\n- For design specifications, please see our <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/letter_template.pdf" target="_blank">PDF</a> and [HTML](#section/HTML-Examples) templates.\nSee <a href="https://lob.com/pricing/print-mail#compare" target="_blank">pricing</a> for extra costs incurred.',
  )

export type BookletFileSchema = typeof BookletFileSchema.infer

export const BillingGroupIdSchema = type('string').describe(
  'An optional string with the billing group ID to tag your usage with. Is used for billing purposes. Requires special activation to use. See <a href="#tag/Billing-Groups">Billing Group API</a> for more information.',
)

export type BillingGroupIdSchema = typeof BillingGroupIdSchema.infer

export const QrCodeSchema = type({
  position: type("'relative'").describe(
    "Sets how a QR code is being positioned in the document. Together with this, you should provide one of 'top' or 'bottom', and one of 'left' or 'right'.",
  ),
  'top?': type('number').describe(
    'Vertical distance (in inches) to place QR code from the top. Only allowed if "bottom" isn\'t provided.',
  ),
  'right?': type('number').describe(
    'Horizontal distance (in inches) to place QR code from the right. Only allowed if "left" isn\'t provided.',
  ),
  'left?': type('number').describe(
    'Horizontal distance (in inches) to place QR code from the left. Only allowed if "right" isn\'t provided.',
  ),
  'bottom?': type('number').describe(
    'Vertical distance (in inches) to place QR code from the bottom. Only allowed if "top" isn\'t provided.',
  ),
  redirect_url: type('string').describe(
    'The url to redirect the user when a QR code is scanned. The URL can be a literal URL, a template URL containing merge variables, or consist entirely of merge variables. For example, `https://www.example.com` or `https://www.example.com?q={{name}}` or `{{name}}`, respectively. When a merge variable exists in the URL, it is replaced with data from merge_variables. If the variable does not exist, then nothing with be replaced and the destination URL will be the same as the input URL. More details on merge variables can be found in <a href="https://help.lob.com/print-and-mail/designing-mail-creatives/adding-qr-codes#destination-url-and-redirects" target="_blank">our help center</a>.',
  ),
  width: type('number').describe(
    'The size (in inches) of the QR code with a minimum of 1 inch. All QR codes are generated as a square.',
  ),
  'pages?': type('string').describe(
    'Specify the pages where the QR code should be stamped in a comma separated format. Your QR code can be printed in the same position on multiple pages. For postcards, the values should either be "front", "back" (for either front or back) or "front,back" (for the QR code to be printed on both sides). For self-mailers and snap packs, the values should either be "inside", "outside" (for either inside or outside) or "inside,outside" (for the QR code to be printed on both sides). For letters and booklets, the values can be specific page numbers ("1", "3"), page number ranges such as "1-3", or a comma separated combination of both ("1,3,5-7").',
  ),
  'logo?': type({
    'url?': type('string')
      .and(/^https:\/\/[-a-zA-Z0-9@:%._+~#=\/]{1,256}.(png|jpe?g)$/)
      .describe(
        'The public URL of the logo image to be retrieved and placed over the center of the QR code.',
      ),
  }).describe(
    'Allows specifying a logo to be placed over the center of the QR code.  Logos must be in PNG or JPEG format and have a maximum file size of 1 MB.',
  ),
  'style?': type({
    'background_color?': type('string')
      .and(/^#[A-Fa-f0-9]{6}$/)
      .describe(
        'The background color of the QR code in hexadecimal format. For example, `#000000` is black and `#FFFFFF` is white.',
      ),
    'foreground_color?': type('string')
      .and(/^#[A-Fa-f0-9]{6}$/)
      .describe(
        'The foreground color of the QR code in hexadecimal format. For example, `#000000` is black and `#FFFFFF` is white.',
      ),
  }).describe('Customizes the appearance of the QR code.'),
}).describe('Customize and place a QR code on the creative at the required position.')

export type QrCodeSchema = typeof QrCodeSchema.infer

export const BookletEditableSchema = type(
  type(type(InputToSchema).and(InputFromSchema)).and(EditableSchema),
).and(
  type({
    file: BookletFileSchema,
    'mail_type?': MailTypeSchema,
    'billing_group_id?': BillingGroupIdSchema,
    'qr_code?': QrCodeSchema,
    use_type: BookletUseTypeSchema,
    'fsc?': type('boolean').describe(
      'This is in beta. Contact support@lob.com or your account contact to learn more. Not available for `A4` and `us_legal` letter size.',
    ),
    size: BookletSizeSchema,
    pages: BookletPagesSchema,
    'source_material?': BookletSourceMaterialSchema,
    'print_speed?': PrintSpeedSchema,
    to: 'unknown',
    from: 'unknown',
  }),
)

export type BookletEditableSchema = typeof BookletEditableSchema.infer

export const BuckslipDescriptionSchema = type(
  type('string').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
)
  .or('null')
  .describe('Description of the buckslip.')

export type BuckslipDescriptionSchema = typeof BuckslipDescriptionSchema.infer

export const BuckslipBaseSchema = type({
  'description?': BuckslipDescriptionSchema,
  'size?': type("'8.75x3.75'").describe('The size of the buckslip'),
})

export type BuckslipBaseSchema = typeof BuckslipBaseSchema.infer

export const BuckslipIdSchema = type('string')
  .and(/^bck_[a-zA-Z0-9]+$/)
  .describe('Unique identifier prefixed with `bck_`.')

export type BuckslipIdSchema = typeof BuckslipIdSchema.infer

export const BoIdSchema = type('string')
  .and(/^bo_[a-zA-Z0-9]+$/)
  .describe('Unique identifier prefixed with `bo_`.')

export type BoIdSchema = typeof BoIdSchema.infer

export const BuckslipOrderSchema = type(LobBaseSchema).and(
  type({
    'id?': BoIdSchema,
    'buckslip_id?': BuckslipIdSchema,
    'status?': type("'pending' | 'printing' | 'available' | 'cancelled' | 'depleted'").describe(
      'The status of the buckslip order.',
    ),
    'quantity_ordered?': type('number').describe('The quantity of buckslips ordered.'),
    'unit_price?': type('number').describe('The unit price for the buckslip order.'),
    'inventory?': type('number').describe('The inventory of the buckslip order.'),
    'cancelled_reason?': type('string').describe('The reason for cancellation.'),
    'availability_date?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('A timestamp in ISO 8601 format of the date the resource was created.'),
    'expected_availability_date?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('The fixed deadline for the buckslips to be printed.'),
  }),
)

export type BuckslipOrderSchema = typeof BuckslipOrderSchema.infer

export const BuckslipSchema = type(
  type(type(LobBaseSchema).and(BuckslipBaseSchema)).and('unknown'),
).and(
  type({
    id: BuckslipIdSchema,
    auto_reorder: type('boolean').describe('True if the buckslips should be auto-reordered.'),
    reorder_quantity: type('number.integer | null').describe(
      'The number of buckslips to be reordered.',
    ),
    threshold_amount: type('number.integer').describe('The threshold amount of the buckslip'),
    url: type('string.url')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 2083 || ctx.mustBe('at most 2083 characters'))
      .describe('The signed link for the buckslip.'),
    raw_url: type('string.url')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 2083 || ctx.mustBe('at most 2083 characters'))
      .describe('The raw URL of the buckslip.'),
    front_original_url: type('string.url')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 2083 || ctx.mustBe('at most 2083 characters'))
      .describe('The original URL of the front template.'),
    back_original_url: type('string.url')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 2083 || ctx.mustBe('at most 2083 characters'))
      .describe('The original URL of the back template.'),
    thumbnails: type(ThumbnailSchema).array(),
    available_quantity: type('number').describe('The available quantity of buckslips.'),
    allocated_quantity: type('number').describe('The allocated quantity of buckslips.'),
    onhand_quantity: type('number').describe('The onhand quantity of buckslips.'),
    pending_quantity: type('number').describe('The pending quantity of buckslips.'),
    projected_quantity: type('number').describe(
      'The sum of pending and onhand quantities of buckslips.',
    ),
    buckslip_orders: type(type(BuckslipOrderSchema).array())
      .and(type('unknown[] >= 0'))
      .describe('An array of buckslip orders that are associated with the buckslip.'),
    stock: "'text' | 'cover'",
    weight: "'80#'",
    finish: "'gloss' | 'matte'",
    status: "'processed' | 'rendered' | 'failed'",
    object: type("'buckslip'").describe('object'),
  }),
)

export type BuckslipSchema = typeof BuckslipSchema.infer

export const BuckslipEditableSchema = type(BuckslipBaseSchema).and(
  type({
    front: type(RemoteFileUrlSchema)
      .or(LocalFilePathSchema)
      .describe('A PDF template for the front of the buckslip'),
    'back?': type(RemoteFileUrlSchema)
      .or(LocalFilePathSchema)
      .describe('A PDF template for the back of the buckslip'),
  }),
)

export type BuckslipEditableSchema = typeof BuckslipEditableSchema.infer

export const BuckslipDeletionSchema = type({
  'id?': BuckslipIdSchema,
  'deleted?': DeletedSchema,
}).describe(
  "Lob uses RESTful HTTP response codes to indicate success or failure of an API request. In general, 2xx indicates success, 4xx indicate an input error, and 5xx indicates an error on Lob's end.",
)

export type BuckslipDeletionSchema = typeof BuckslipDeletionSchema.infer

export const BuckslipUpdatableSchema = type({
  'description?': BuckslipDescriptionSchema,
  'auto_reorder?': type('boolean').describe('Allows for auto reordering'),
  'reorder_quantity?': type('number >= 5000 & number <= 10000000').describe(
    'The quantity of items to be reordered (only required when auto_reorder is true).',
  ),
})

export type BuckslipUpdatableSchema = typeof BuckslipUpdatableSchema.infer

export const BuckslipOrderEditableSchema = type({
  quantity: type('number.integer >= 5000 & number.integer <= 10000000').describe(
    'The quantity of buckslips in the order (minimum 5,000).',
  ),
})

export type BuckslipOrderEditableSchema = typeof BuckslipOrderEditableSchema.infer

export const RecipientSchema = type(
  type('string').narrow(
    (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
  ),
)
  .or('null')
  .describe("The intended recipient, typically a person's or firm's name.")

export type RecipientSchema = typeof RecipientSchema.infer

export const PrimaryLineUsSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
  .describe(
    'The primary delivery line (usually the street address) of the address.\nCombination of the following applicable `components`:\n* `primary_number`\n* `street_predirection`\n* `street_name`\n* `street_suffix`\n* `street_postdirection`\n* `secondary_designator`\n* `secondary_number`\n* `pmb_designator`\n* `pmb_number`\n',
  )

export type PrimaryLineUsSchema = typeof PrimaryLineUsSchema.infer

export const SecondaryLineSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
  .describe(
    'The secondary delivery line of the address. This field is typically empty but may contain information if `primary_line` is too long.\n',
  )

export type SecondaryLineSchema = typeof SecondaryLineSchema.infer

export const UrbanizationSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
  .describe(
    'Only present for addresses in Puerto Rico. An urbanization refers to an area, sector, or development within a city. See <a href="https://pe.usps.com/text/pub28/28api_008.htm#:~:text=I51.,-4%20Urbanizations&text=In%20Puerto%20Rico%2C%20identical%20street,placed%20before%20the%20urbanization%20name." target="_blank">USPS documentation</a> for clarification.\n',
  )

export type UrbanizationSchema = typeof UrbanizationSchema.infer

export const CityNoDescriptionSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
)

export type CityNoDescriptionSchema = typeof CityNoDescriptionSchema.infer

export const ZipCodeSchema = type('string').and(/^\d{5}((-)?\d{4})?$/)

export type ZipCodeSchema = typeof ZipCodeSchema.infer

export const MultipleComponentsSchema = type('unknown | unknown').and(
  type({
    'recipient?': RecipientSchema,
    primary_line: PrimaryLineUsSchema,
    'secondary_line?': SecondaryLineSchema,
    'urbanization?': UrbanizationSchema,
    'city?': type(CityNoDescriptionSchema).and(
      type('string').describe(
        'The name of the city. `city` and `state` are required if no `zip_code` is passed.',
      ),
    ),
    'state?': type('string')
      .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
      .describe(
        'The <a href="https://en.wikipedia.org/wiki/ISO_3166-2:US" target="_blank">ISO 3166-2</a> two letter code or subdivision name for the state. `city` and `state` are required if no `zip_code` is passed.',
      ),
    'zip_code?': type(
      type('unknown').describe(
        'Required if `city` and `state` are not passed in. If included, must be formatted as a US ZIP or ZIP+4 (e.g. `94107`, `941072282`, `94107-2282`).',
      ),
    ).and(ZipCodeSchema),
  }),
)

export type MultipleComponentsSchema = typeof MultipleComponentsSchema.infer

export const MultipleComponentsListSchema = type({
  addresses: type(type(MultipleComponentsSchema).array()).and(type('1 <= unknown[] <= 20')),
})

export type MultipleComponentsListSchema = typeof MultipleComponentsListSchema.infer

export const UsVerIdSchema = type('string')
  .and(/^us_ver_[a-zA-Z0-9_]+$/)
  .describe('Unique identifier prefixed with `us_ver_`.')

export type UsVerIdSchema = typeof UsVerIdSchema.infer

export const PrimaryNumberSchema = type('string').describe(
  'The numeric or alphanumeric part of an address preceding the street name. Often the house, building, or PO Box number.',
)

export type PrimaryNumberSchema = typeof PrimaryNumberSchema.infer

export const StreetNameSchema = type('string').describe('The name of the street.')

export type StreetNameSchema = typeof StreetNameSchema.infer

export const CitySchema = type(CityNoDescriptionSchema).and(
  type('string').describe('The name of the city.'),
)

export type CitySchema = typeof CitySchema.infer

export const StateSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'))
  .describe(
    'The <a href="https://en.wikipedia.org/wiki/ISO_3166-2" target="_blank">ISO 3166-2</a> two letter code for the state.\n',
  )

export type StateSchema = typeof StateSchema.infer

export const ZipCodePlus4Schema = type('string').and(/^\d{4}$/)

export type ZipCodePlus4Schema = typeof ZipCodePlus4Schema.infer

export const ZipCodeTypeSchema = type(
  "'standard' | 'po_box' | 'unique' | 'military' | ''",
).describe(
  'A description of the ZIP code type. For more detailed information about\neach ZIP code type, see [US Verification Details](#tag/US-Verification-Types).\n',
)

export type ZipCodeTypeSchema = typeof ZipCodeTypeSchema.infer

export const CountySchema = type('string').describe('County name of the address city.')

export type CountySchema = typeof CountySchema.infer

export const CountyFipsSchema = type('string')
  .and(/\d{5}/)
  .describe(
    'A 5-digit <a href="https://en.wikipedia.org/wiki/FIPS_county_code" target="_blank">FIPS county code</a> which uniquely identifies `components[county]`. It consists of a 2-digit state code and a 3-digit county code.\n',
  )

export type CountyFipsSchema = typeof CountyFipsSchema.infer

export const UsComponentsSchema = type({
  primary_number: PrimaryNumberSchema,
  street_predirection: type("'N' | 'S' | 'E' | 'W' | 'NE' | 'SW' | 'SE' | 'NW' | ''").describe(
    'Geographic direction preceding a street name (`N`, `S`, `E`, `W`, `NE`, `SW`, `SE`, `NW`).\n',
  ),
  street_name: StreetNameSchema,
  street_suffix: type('string').describe(
    'The standard USPS abbreviation for the street suffix (`ST`, `AVE`, `BLVD`, etc).\n',
  ),
  street_postdirection: type("'N' | 'S' | 'E' | 'W' | 'NE' | 'SW' | 'SE' | 'NW' | ''").describe(
    'Geographic direction following a street name (`N`, `S`, `E`, `W`, `NE`, `SW`, `SE`, `NW`).\n',
  ),
  secondary_designator: type('string').describe(
    'The standard USPS abbreviation describing the `components[secondary_number]` (`STE`, `APT`, `BLDG`, etc).\n',
  ),
  secondary_number: type('string').describe('Number of the apartment/unit/etc.\n'),
  pmb_designator: type('string').describe(
    'Designator of a <a href="https://en.wikipedia.org/wiki/Commercial_mail_receiving_agency" target="_blank">CMRA-authorized</a> private mailbox.\n',
  ),
  pmb_number: type('string').describe(
    'Number of a <a href="https://en.wikipedia.org/wiki/Commercial_mail_receiving_agency" target="_blank">CMRA-authorized</a> private mailbox.\n',
  ),
  extra_secondary_designator: type('string').describe(
    'An extra (often unnecessary) secondary designator provided with the input address.\n',
  ),
  extra_secondary_number: type('string').describe(
    'An extra (often unnecessary) secondary number provided with the input address.\n',
  ),
  city: CitySchema,
  state: StateSchema,
  zip_code: type('string')
    .and(/^\d{5}$/)
    .describe('The 5-digit ZIP code'),
  zip_code_plus_4: type(type('unknown').describe('The 4-digit ZIP add-on code')).and(
    ZipCodePlus4Schema,
  ),
  zip_code_type: ZipCodeTypeSchema,
  delivery_point_barcode: type('string').describe(
    'A 12-digit identifier that uniquely identifies a delivery point (location where mail can be sent and received). It consists of the 5-digit ZIP code (`zip_code`), 4-digit ZIP+4 add-on (`zip_code_plus_4`), 2-digit delivery point, and 1-digit delivery point check digit.\n',
  ),
  address_type: type("'residential' | 'commercial' | ''").describe(
    'Uses USPS\'s <a href="https://www.usps.com/nationalpremieraccounts/rdi.htm" target="_blank">Residential Delivery Indicator (RDI)</a> to identify\nwhether an address is classified as residential or\nbusiness. Possible values are:\n* `residential` –– The address is residential or a PO Box.\n* `commercial` –– The address is commercial.\n* `\'\'` –– Not enough information provided to be determined.\n',
  ),
  record_type: type(
    "'street' | 'highrise' | 'firm' | 'po_box' | 'rural_route' | 'general_delivery' | ''",
  ).describe(
    'A description of the type of address. Populated if a DPV match is made (`deliverability_analysis[dpv_confirmation]`\nis `Y`, `S`, or `D`). For more detailed information about each record type, see\n[US Verification Details](#tag/US-Verification-Types).\n',
  ),
  default_building_address: type('boolean').describe(
    'Designates whether or not the address is the default address for a building containing multiple delivery points.\n',
  ),
  county: CountySchema,
  county_fips: CountyFipsSchema,
  carrier_route: type('string').describe(
    'A 4-character code assigned to a mail delivery route within a ZIP code.\n',
  ),
  carrier_route_type: type(
    "'city_delivery' | 'rural_route' | 'highway_contract' | 'po_box' | 'general_delivery'",
  ).describe(
    'The type of `components[carrier_route]`. For more detailed information about\neach carrier route type, see [US Verification Details](#tag/US-Verification-Types).\n',
  ),
  po_box_only_flag: type("'Y' | 'N' | ''").describe(
    'Indicates the mailing facility for an address only supports PO Box deliveries and other forms of mail delivery are not available.\n',
  ),
  'latitude?': type(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
    .or('null')
    .describe(
      'A positive or negative decimal indicating the geographic latitude of the address, specifying the north-to-south position of a location. This should be used with `longitude` to pinpoint locations on a map. Will not be returned for undeliverable addresses or military addresses (state is `AA`, `AE`, or `AP`).\n',
    ),
  'longitude?': type(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
    .or('null')
    .describe(
      'A positive or negative decimal indicating the geographic longitude of the address, specifying the north-to-south position of a location. This should be used with `latitude` to pinpoint locations on a map. Will not be returned for undeliverable addresses or military addresses (state is `AA`, `AE`, or `AP`).\n',
    ),
}).describe('A nested object containing a breakdown of each component of an address.')

export type UsComponentsSchema = typeof UsComponentsSchema.infer

export const DpvFootnoteSchema = type(
  "'AA' | 'A1' | 'BB' | 'CC' | 'N1' | 'F1' | 'G1' | 'U1' | 'M1' | 'M3' | 'P1' | 'P3' | 'R1' | 'R7' | 'RR'",
)

export type DpvFootnoteSchema = typeof DpvFootnoteSchema.infer

export const DeliverabilityAnalysisSchema = type({
  dpv_confirmation: type("'Y' | 'S' | 'D' | 'N' | ''").describe(
    "Result of Delivery Point Validation (DPV), which determines whether or not the address is deliverable by the USPS. Possible values are:\n* `Y` –– The address is deliverable by the USPS.\n* `S` –– The address is deliverable by removing the provided secondary unit designator. This information may be incorrect or unnecessary.\n* `D` –– The address is deliverable to the building's default address but is missing a secondary unit designator and/or number.\n  There is a chance the mail will not reach the intended recipient.\n* `N` –– The address is not deliverable according to the USPS, but parts of the address are valid (such as the street and ZIP code).\n* `''` –– This address is not deliverable. No matching street could be found within the city or ZIP code.\n",
  ),
  dpv_cmra: type("'Y' | 'N' | ''").describe(
    'Indicates whether or not the address is <a href="https://en.wikipedia.org/wiki/Commercial_mail_receiving_agency" target="_blank">CMRA-authorized</a>. Possible values are:\n* `Y` –– Address is CMRA-authorized.\n* `N` –– Address is not CMRA-authorized.\n* `\'\'` –– A DPV match is not made (`deliverability_analysis[dpv_confirmation]` is `N` or an empty string).\n',
  ),
  dpv_vacant: type("'Y' | 'N' | ''").describe(
    "Indicates that an address was once deliverable, but has become vacant and is no longer receiving deliveries. Possible values are:\n* `Y` –– Address is vacant.\n* `N` –– Address is not vacant.\n* `''` –– A DPV match is not made (`deliverability_analysis[dpv_confirmation]` is `N` or an empty string).\n",
  ),
  dpv_active: type("'Y' | 'N' | ''").describe(
    "Corresponds to the USPS field `dpv_no_stat`. Indicates that an address has been vacated in the recent past, and is no longer receiving deliveries. If it's been unoccupied for 90+ days, or temporarily vacant, this will be flagged. Possible values are:\n* `Y` –– Address is active.\n* `N` –– Address is not active.\n* `''` –– A DPV match is not made (`deliverability_analysis[dpv_confirmation]` is `N` or an empty string).\n",
  ),
  dpv_inactive_reason: type("'01' | '02' | '03' | '04' | '05' | '06' | ''").describe(
    "Indicates the reason why an address is vacant or no longer receiving deliveries. Possible values are:\n* `01` –– Address does not receive mail from the USPS directly, but is serviced by a drop address.\n* `02` –– Address not yet deliverable.\n* `03` –– A DPV match is not made (`deliverability_analysis[dpv_confirmation]` is `N` or an empty string).\n* `04` –– Address is a College, Military Zone, or other type.\n* `05` –– Address no longer receives deliveries.\n* `06` –– Address is missing required secondary information.\n* `''` –– A DPV match is not made or the address is active.\n",
  ),
  dpv_throwback: type("'Y' | 'N' | ''").describe(
    "Indicates a street address for which mail is delivered to a PO Box. Possible values are:\n* `Y` –– Address is a PO Box throwback delivery point.\n* `N` –– Address is not a PO Box throwback delivery point.\n* `''` –– A DPV match is not made (`deliverability_analysis[dpv_confirmation]` is `N` or an empty string).\n",
  ),
  dpv_non_delivery_day_flag: type("'Y' | 'N' | ''").describe(
    "Indicates whether deliveries are not performed on one or more days of the week at an address. Possible values are:\n* `Y` –– Mail delivery does not occur on some days of the week.\n* `N` –– Mail delivery occurs every day of the week.\n* `''` –– A DPV match is not made (`deliverability_analysis[dpv_confirmation]` is `N` or an empty string).\n",
  ),
  dpv_non_delivery_day_values: type('string').describe(
    "Indicates days of the week (starting on Sunday) deliveries are not performed at an address. For example:\n* `YNNNNNN` –– Mail delivery does not occur on Sunday's.\n* `NYNNNYN` –– Mail delivery does not occur on Monday's or Friday's.\n* `''` –– A DPV match is not made (`deliverability_analysis[dpv_confirmation]` is `N` or an empty string) or address receives mail every day of the week (`deliverability_analysis[dpv_non_delivery_day_flag]` is `N` or an empty string).\n",
  ),
  dpv_no_secure_location: type("'Y' | 'N' | ''").describe(
    "Indicates packages to this address will not be left due to security concerns. Possible values are:\n* `Y` –– Address does not have a secure mailbox.\n* `N` –– Address has a secure mailbox.\n* `''` –– A DPV match is not made (`deliverability_analysis[dpv_confirmation]` is `N` or an empty string).\n",
  ),
  dpv_door_not_accessible: type("'Y' | 'N' | ''").describe(
    "Indicates the door of the address is not accessible for mail delivery. Possible values are:\n* `Y` –– Door is not accessible.\n* `N` –– Door is accessible.\n* `''` –– A DPV match is not made (`deliverability_analysis[dpv_confirmation]` is `N` or an empty string).\n",
  ),
  dpv_footnotes: type(DpvFootnoteSchema)
    .array()
    .describe(
      'An array of 2-character strings that gives more insight into how `deliverability_analysis[dpv_confirmation]` was determined. Will always include at least 1 string, and can include up to 3. For details, see [US Verification Details](#tag/US-Verification-Types).\n',
    ),
  ews_match: type('boolean').describe(
    'Indicates whether or not an address has been flagged in the <a href="https://docs.informatica.com/data-engineering/data-engineering-quality/10-4-0/address-validator-port-reference/postal-carrier-certification-data-ports/early-warning-system-return-code.html" target="_blank">Early Warning System</a>, meaning the address is under development and not yet ready to receive mail. However, it should become available in a few months.\n',
  ),
  lacs_indicator: type("'Y' | 'N' | ''").describe(
    'Indicates whether this address has been converted by\n<a href="https://postalpro.usps.com/address-quality/lacslink" target="_blank">LACS<sup>Link</sup></a>.\nLACS<sup>Link</sup> corrects outdated addresses into their modern counterparts.\nPossible values are:\n* `Y` –– New address produced with a matching record in LACS<sup>Link</sup>.\n* `N` –– New address could not be produced with a matching record in LACS<sup>Link</sup>.\n* `\'\'` –– A DPV match is not made (`deliverability_analysis[dpv_confirmation]` is `N` or an empty string).\n',
  ),
  lacs_return_code: type('string').describe(
    "A code indicating how `deliverability_analysis[lacs_indicator]` was determined.\nPossible values are:\n* `A` — A new address was produced because a match was found in LACS<sup>Link</sup>.\n* `92` — A LACS<sup>Link</sup> record was matched after dropping secondary information.\n* `14` — A match was found in LACS<sup>Link</sup>, but could not be converted to a deliverable address.\n* `00` — A match was not found in LACS<sup>Link</sup>, and no new address was produced.\n* `''` — LACS<sup>Link</sup> was not attempted.\n",
  ),
  suite_return_code: type("'A' | '00' | ''").describe(
    'A return code that indicates whether the address was matched and corrected by\n<a href="https://postalpro.usps.com/address-quality-solutions/suitelink" target="_blank">Suite<sup>Link</sup></a>.\nSuite<sup>Link</sup> attempts to provide secondary information to business addresses.\nPossible values are:\n* `A` –– A Suite<sup>Link</sup> match was found and secondary information was added.\n* `00` –– A Suite<sup>Link</sup> match could not be found and no secondary information was added.\n* `\'\'` –– Suite<sup>Link</sup> lookup was not attempted.\n',
  ),
}).describe('A nested object containing a breakdown of the deliverability of an address.')

export type DeliverabilityAnalysisSchema = typeof DeliverabilityAnalysisSchema.infer

export const LobConfidenceScoreSchema = type({
  score: type(
    type('number')
      .atLeast(-3.4028234663852886e38)
      .atMost(3.4028234663852886e38)
      .atLeast(0)
      .atMost(100),
  )
    .or('null')
    .describe(
      'A numerical score between 0 and 100 that represents the percentage of mailpieces Lob has sent to this addresses that have been delivered successfully over the past 2 years. Will be `null` if no tracking data exists for this address.\n',
    ),
  level: type("'high' | 'medium' | 'low' | ''").describe(
    'Indicates the likelihood that the address is a valid, mail-receiving address. Possible values are:\n  - `high` — Over 70% of mailpieces Lob has sent to this address were delivered successfully and recent mailings were also successful.\n  - `medium` — Between 40% and 70% of mailpieces Lob has sent to this address were delivered successfully.\n  - `low` — Less than 40% of mailpieces Lob has sent to this address were delivered successfully and recent mailings weren\'t successful.\n  - `""` — No tracking data exists for this address or lob deliverability was unable to find a corresponding level of mail success.\n',
  ),
}).describe(
  'Lob Confidence Score is a nested object that provides a numerical value between 0-100 of the likelihood that an address is deliverable based on Lob’s mail delivery data to over half of US households.',
)

export type LobConfidenceScoreSchema = typeof LobConfidenceScoreSchema.infer

export const UsVerificationSchema = type({
  'id?': UsVerIdSchema,
  'recipient?': RecipientSchema,
  'primary_line?': PrimaryLineUsSchema,
  'secondary_line?': SecondaryLineSchema,
  'urbanization?': UrbanizationSchema,
  'last_line?': type('string').describe(
    'Combination of the following applicable `components`:\n* City (`city`)\n* State (`state`)\n* ZIP code (`zip_code`)\n* ZIP+4 (`zip_code_plus_4`)\n',
  ),
  'deliverability?': type(
    "'deliverable' | 'deliverable_unnecessary_unit' | 'deliverable_incorrect_unit' | 'deliverable_missing_unit' | 'undeliverable'",
  ).describe(
    "Summarizes the deliverability of the `us_verification` object.\nFor full details, see the `deliverability_analysis` field. Possible values are:\n* `deliverable` – The address is deliverable by the USPS.\n* `deliverable_unnecessary_unit` – The address is deliverable, but the secondary unit information is unnecessary.\n* `deliverable_incorrect_unit` – The address is deliverable to the building's default address but the secondary unit provided may not exist. There is a chance the mail will not reach the intended recipient.\n* `deliverable_missing_unit` – The address is deliverable to the building's default address but is missing secondary unit information. There is a chance the mail will not reach the intended recipient.\n* `undeliverable` – The address is not deliverable according to the USPS.\n",
  ),
  'valid_address?': type('true | false').describe(
    'This field indicates whether an address was found in a more comprehensive address dataset that includes sources from the USPS, open source mapping data, and our proprietary mail delivery data.\nThis field can be interpreted as a representation of whether an address is a real location or not. Additionally a valid address may contradict the deliverability field since an address can be a real valid location but the USPS may not deliver to that address.\n',
  ),
  'components?': UsComponentsSchema,
  'deliverability_analysis?': DeliverabilityAnalysisSchema,
  'lob_confidence_score?': LobConfidenceScoreSchema,
  'object?': type("'us_verification'").describe('Value is resource type.'),
})

export type UsVerificationSchema = typeof UsVerificationSchema.infer

export const UsVerificationsSchema = type({
  addresses: type(type(UsVerificationSchema).or(ErrorSchema)).array(),
  errors: type('boolean').describe(
    'Indicates whether any errors occurred during the verification process.',
  ),
})

export type UsVerificationsSchema = typeof UsVerificationsSchema.infer

export const PrimaryLineSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
  .describe('The primary delivery line (usually the street address) of the address.\n')

export type PrimaryLineSchema = typeof PrimaryLineSchema.infer

export const IntlVerificationBaseSchema = type({
  'recipient?': RecipientSchema,
  'primary_line?': PrimaryLineSchema,
  'secondary_line?': SecondaryLineSchema,
})

export type IntlVerificationBaseSchema = typeof IntlVerificationBaseSchema.infer

export const PostalCodeSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 12 || ctx.mustBe('at most 12 characters'))
  .describe('The postal code.')

export type PostalCodeSchema = typeof PostalCodeSchema.infer

export const MultipleComponentsIntlSchema = type(IntlVerificationBaseSchema).and(
  type({
    'city?': CitySchema,
    'state?': type('string').describe('The name of the state.'),
    'postal_code?': PostalCodeSchema,
    country: CountryExtendedSchema,
    primary_line: 'unknown',
  }),
)

export type MultipleComponentsIntlSchema = typeof MultipleComponentsIntlSchema.infer

export const IntlVerificationsPayloadSchema = type({
  addresses: type(type(MultipleComponentsIntlSchema).array()).and(type('1 <= unknown[] <= 20')),
})

export type IntlVerificationsPayloadSchema = typeof IntlVerificationsPayloadSchema.infer

export const IntlVerIdSchema = type('string')
  .and(/^intl_ver_[a-zA-Z0-9]+$/)
  .describe('Unique identifier prefixed with `intl_ver_`.')

export type IntlVerIdSchema = typeof IntlVerIdSchema.infer

export const CountryShortSchema = type('string').describe(
  'The country of the address. Will be returned as a 2 letter country short-name code (ISO 3166).',
)

export type CountryShortSchema = typeof CountryShortSchema.infer

export const IntlComponentsSchema = type({
  'primary_number?': PrimaryNumberSchema,
  'street_name?': StreetNameSchema,
  'city?': CitySchema,
  'state?': StateSchema,
  'postal_code?': PostalCodeSchema,
}).describe('A nested object containing a breakdown of each component of an address.')

export type IntlComponentsSchema = typeof IntlComponentsSchema.infer

export const IntlVerificationSchema = type(IntlVerificationBaseSchema).and(
  type({
    'id?': IntlVerIdSchema,
    'last_line?': type('string').describe(
      'Combination of the following applicable `components`:\n* `city`\n* `state`\n* `zip_code`\n* `zip_code_plus_4`\n',
    ),
    'country?': CountryShortSchema,
    'coverage?': type(
      "'SUBBUILDING' | 'HOUSENUMBER/BUILDING' | 'STREET' | 'LOCALITY' | 'SPARSE'",
    ).describe(
      'The coverage level for the country. This represents the maximum level of\naccuracy an input address can be verified to.\n\n* `SUBBUILDING` - Coverage down to unit numbers. For example, in an apartment or a large building\n* `HOUSENUMBER/BUILDING` - Coverage down to house number. For example, the address where a house or building may be located\n* `STREET` - Coverage down to street. This means that we can verify that an street exists in a city, state, country\n* `LOCALITY` - Coverage down to city, state, or village or province. This means that we can verify that a city, village, province, or state exists in a country. Countries differ in how they define what is a province, state, city, village, etc. This attempts to group eveyrthing together.\n* `SPARSE` - Some addresses for this country exist in our databases\n',
    ),
    'deliverability?': type(
      "'deliverable' | 'deliverable_missing_info' | 'undeliverable' | 'no_match'",
    ).describe(
      'Summarizes the deliverability of the `intl_verification` object. Possible values are:\n* `deliverable` — The address is deliverable.\n* `deliverable_missing_info` — The address is missing some information, but is most likely deliverable.\n* `undeliverable` — The address is most likely not deliverable. Some components of the address (such as city or postal code) may have been found.\n* `no_match` — This address is not deliverable. No matching street could be found within the city or postal code.\n',
    ),
    'status?': type(
      "'LV4' | 'LV3' | 'LV2' | 'LV1' | 'LF4' | 'LF3' | 'LF2' | 'LF1' | 'LM4' | 'LM3' | 'LM2' | 'LU1'",
    ).describe(
      'The status level for the country. This represents the maximum level of\naccuracy an input address can be verified to.\n\n* `LV4` - Verified. The input data is correct. All input data was able to match in databases.\n* `LV3` - Verified. The input data is correct. All input data was able to match in databases <em>after</em> some or all elements were standarized. The input data may also be using outdated city, state, or country names.\n* `LV2` - Verified. The input data is correct although some input data is unverifiable due to incomplete data.\n* `LV1` - Verified. The input data is acceptable but in an attempt to standarize user input, errors were introduced.\n* `LF4` - Fixed. The input data is matched and fixed. (Example: Brighon, UK -> Brighton, UK)\n* `LF3` - Fixed. The input data is matched and fixed but some elements such as Subbuilding number and house number cannot be checked.\n* `LF2` - Fixed. The input data is matched but some elements such as Street cannot be checked.\n* `LF1` - Fixed. The input data is acceptable but in an attempt to standarize user input, errors were introduced.\n* `LM4` - Missing Info. The input data cannot be corrected completely.\n* `LM3` - Missing Info. The input data cannot be corrected completely and there were multiple matches found in databases.\n* `LM2` - Missing Info. The input data cannot be corrected completely and only some elements were found.\n* `LU1` - Unverified. The input data cannot be corrected or matched.\n',
    ),
    'components?': IntlComponentsSchema,
    'object?': type("'intl_verification'").describe('Value is resource type.'),
  }),
)

export type IntlVerificationSchema = typeof IntlVerificationSchema.infer

export const IntlVerificationsSchema = type({
  addresses: type(type(IntlVerificationSchema).or(ErrorSchema)).array(),
  errors: type('boolean').describe(
    'Indicates whether any errors occurred during the verification process.',
  ),
})

export type IntlVerificationsSchema = typeof IntlVerificationsSchema.infer

export const CmpScheduleTypeSchema = type("'immediate'").describe(
  'How the campaign should be scheduled. Only value available today is `immediate`.',
)

export type CmpScheduleTypeSchema = typeof CmpScheduleTypeSchema.infer

export const CmpUseTypeSchema = type("'marketing' | 'operational' | null").describe(
  'The use type for each mailpiece. Can be one of marketing, operational, or null. Null use_type is only allowed if an account default use_type is selected in Account Settings. For more information on use_type, see our  [Help Center article](https://help.lob.com/print-and-mail/building-a-mail-strategy/managing-mail-settings/declaring-mail-use-type).',
)

export type CmpUseTypeSchema = typeof CmpUseTypeSchema.infer

export const CampaignWritableSchema = type({
  'billing_group_id?': type(type('string').and(/^bg_[a-zA-Z0-9]+$/))
    .or('null')
    .describe('Unique identifier prefixed with `bg_`.'),
  name: type('string').describe('Name of the campaign.'),
  'description?': ResourceDescriptionSchema,
  schedule_type: CmpScheduleTypeSchema,
  'target_delivery_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'If `schedule_type` is `target_delivery_date`, provide a targeted delivery date for mail pieces in this campaign.',
    ),
  'send_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('If `schedule_type` is `scheduled_send_date`, provide a date to send this campaign.'),
  'cancel_window_campaign_minutes?': type('number.integer | null').describe(
    'A window, in minutes, within which the campaign can be canceled.',
  ),
  'metadata?': MetadataSchema,
  use_type: CmpUseTypeSchema,
  'auto_cancel_if_ncoa?': type('boolean').describe(
    'Whether or not a mail piece should be automatically canceled and not sent if the address is updated via NCOA.',
  ),
  'print_speed?': PrintSpeedSchema,
})

export type CampaignWritableSchema = typeof CampaignWritableSchema.infer

export const CmpIdSchema = type('string')
  .and(/^cmp_[a-zA-Z0-9]+$/)
  .describe('Unique identifier prefixed with `cmp_`.')

export type CmpIdSchema = typeof CmpIdSchema.infer

export const ReturnedSchema = type({
  'mail_type?': MailTypeSchema,
  'size?': PostcardSizeSchema,
  'front_original_url?': type('string.url')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 2083 || ctx.mustBe('at most 2083 characters'))
    .describe('The original URL of the `front` template.'),
  'back_original_url?': type('string.url')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 2083 || ctx.mustBe('at most 2083 characters'))
    .describe('The original URL of the `back` template.'),
}).describe(
  'Properties that the postcards in your Creative should have. See the `qr_code` attribute below to add a QR code to your creative.',
)

export type ReturnedSchema = typeof ReturnedSchema.infer

export const FromAttributeSchema = type(AdrIdSchema)
  .or(InlineAddressUsSchema)
  .describe(
    'Must either be an address ID or an inline object with correct address parameters. All addresses will be standardized into uppercase without being modified by verification.',
  )

export type FromAttributeSchema = typeof FromAttributeSchema.infer

export const CreativeBaseSchema = type({
  'from?': FromAttributeSchema,
  'description?': ResourceDescriptionSchema,
  'metadata?': MetadataSchema,
})

export type CreativeBaseSchema = typeof CreativeBaseSchema.infer

export const CardIdSchema = type('string')
  .and(/^card_[a-zA-Z0-9]+$/)
  .describe('Unique identifier prefixed with `card_`.')

export type CardIdSchema = typeof CardIdSchema.infer

export const Returned2Schema = type(
  type({
    id: type('string')
      .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
      .describe('The unique identifier of the custom envelope used.'),
    url: type('string').describe('The url of the envelope asset used.'),
    object: "'envelope'",
  }),
)
  .or('null')
  .describe(
    'A nested custom envelope object containing more information about the custom envelope used or `null` if a custom envelope was not used.',
  )

export type Returned2Schema = typeof Returned2Schema.infer

export const ExtraServiceSchema = type(
  "'certified' | 'certified_return_receipt' | 'registered' | null",
).describe(
  'Add an extra service to your letter. Can only be non-`null` if `mail_type` isn\'t `usps_standard`. See <a href="https://www.lob.com/pricing/print-mail#compare" target="_blank">pricing</a> for extra costs incurred.\n  * `certified` - track and confirm delivery for domestic destinations. An extra sheet (1 PDF page single-sided or 2 PDF pages double-sided) is added to the beginning of your letter for address and barcode information. See here for templates: <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/letter_certified_template.pdf" target="_blank">#10 envelope</a> and <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/letter_certified_flat_template.pdf" target="_blank">flat envelope</a> (used for letters over 6 pages single-sided or 12 pages double-sided). You will not be charged for this extra sheet.\n  * `certified_return_receipt` - request an electronic copy of the recipient\'s signature to prove delivery of your certified letter\n  * `registered` - provides tracking and confirmation for international addresses\n  \nNot available for `us_legal` letter size.\n',
)

export type ExtraServiceSchema = typeof ExtraServiceSchema.infer

export const Returned3Schema = type({
  'address_placement?': AddressPlacementSchema,
  'buckslips?': type(type(type(BuckslipIdSchema).array()).and(type('0 <= unknown[] <= 1')))
    .or('null')
    .describe(
      'A single-element array containing an existing buckslip id in a string format. See [buckslips](#tag/Buckslips) for more information.',
    ),
  'cards?': type(type(type(CardIdSchema).array()).and(type('0 <= unknown[] <= 1')))
    .or('null')
    .describe(
      'A single-element array containing an existing card id in a string format. See [cards](#tag/Cards) for more information.',
    ),
  'custom_envelope?': Returned2Schema,
  'color?': ColorSchema,
  'double_sided?': DoubleSidedSchema,
  'extra_service?': ExtraServiceSchema,
  'file_original_url?': type('string').describe('The original URL of the `file` template.'),
  'mail_type?': MailTypeSchema,
}).describe(
  'Properties that the letters in your Creative should have. See the `qr_code` attribute below to add a QR code to your creative.',
)

export type Returned3Schema = typeof Returned3Schema.infer

export const Returned4Schema = type({
  'mail_type?': MailTypeSchema,
  'size?': SelfMailerSizeSchema,
  'inside_original_url?': type('string.url')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 2083 || ctx.mustBe('at most 2083 characters'))
    .describe('The original URL of the `inside` template.'),
  'outside_original_url?': type('string.url')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 2083 || ctx.mustBe('at most 2083 characters'))
    .describe('The original URL of the `outside` template.'),
}).describe(
  'Properties that the self mailers in your Creative should have. See the `qr_code` attribute below to add a QR code to your creative.',
)

export type Returned4Schema = typeof Returned4Schema.infer

export const ReturnedResourceSchema = type(
  type(
    type(
      type({
        resource_type: type("'postcard'").describe('Mailpiece type for the creative'),
        details: ReturnedSchema,
      }),
    ).and(CreativeBaseSchema),
  ).or(
    type(
      type({
        resource_type: type("'letter'").describe('Mailpiece type for the creative'),
        details: Returned3Schema,
        from: 'unknown',
      }),
    ).and(CreativeBaseSchema),
  ),
).or(
  type(
    type({
      resource_type: type("'self_mailer'").describe('Mailpiece type for the creative'),
      details: Returned4Schema,
    }),
  ).and(CreativeBaseSchema),
)

export type ReturnedResourceSchema = typeof ReturnedResourceSchema.infer

export const CrvIdSchema = type('string')
  .and(/^crv_[a-zA-Z0-9]+$/)
  .describe('Unique identifier prefixed with `crv_`.')

export type CrvIdSchema = typeof CrvIdSchema.infer

export const CampaignItemSchema = type(CampaignWritableSchema).and(
  type({
    id: CmpIdSchema,
    is_draft: type('boolean').describe('Whether or not the campaign is still a draft.'),
    creatives: type('unknown[]').describe(
      'An array of creatives that have been associated with this campaign.',
    ),
    uploads: type('unknown[]')
      .and(type('0 <= unknown[] <= 1'))
      .describe(
        'A single-element array containing the upload object that is assocated with this campaign.',
      ),
    object: type("'campaign'").describe('Value is resource type.'),
    date_created: DateCreatedSchema,
    date_modified: DateModifiedSchema,
    'deleted?': DeletedSchema,
    name: 'unknown',
    description: 'unknown',
    schedule_type: 'unknown',
    use_type: 'unknown',
    auto_cancel_if_ncoa: 'unknown',
  }),
)

export type CampaignItemSchema = typeof CampaignItemSchema.infer

export const CampaignListSchema = type(CampaignItemSchema)
  .array()
  .describe('Array of campaigns associated with the creative ID')

export type CampaignListSchema = typeof CampaignListSchema.infer

export const CreativeSchema = type(type(LobBaseSchema).and(ReturnedResourceSchema)).and(
  type({
    deleted: type('boolean').describe('Whether the resource has been deleted.'),
    id: CrvIdSchema,
    template_preview_urls: type({}).describe(
      "Preview URLs associated with a creative's artwork asset(s) if the creative uses HTML templates as assets. An empty object will be returned if no `template_preview`s have been generated.",
    ),
    template_previews: type(type({}))
      .array()
      .describe(
        'A list of template preview objects if the creative uses HTML template(s) as artwork asset(s). An empty array will be returned if no `template_preview`s have been generated for the creative.',
      ),
    campaigns: CampaignListSchema,
    object: type("'creative'").describe('Value is resource type.'),
    description: 'unknown',
    from: 'unknown',
    resource_type: 'unknown',
    details: 'unknown',
    metadata: 'unknown',
    date_created: 'unknown',
    date_modified: 'unknown',
  }),
)

export type CreativeSchema = typeof CreativeSchema.infer

export const RequiredAddressColumnMappingSchema = type({
  name: type('string | null').describe(
    'The column header from the csv file that should be mapped to the required field `name`',
  ),
  address_line1: type('string | null').describe(
    'The column header from the csv file that should be mapped to the required field `address_line1`',
  ),
  address_city: type('string | null').describe(
    'The column header from the csv file that should be mapped to the required field `address_city`',
  ),
  address_state: type('string | null').describe(
    'The column header from the csv file that should be mapped to the required field `address_state`',
  ),
  address_zip: type('string | null').describe(
    'The column header from the csv file that should be mapped to the required field `address_zip`',
  ),
}).describe(
  'The mapping of column headers in your file to Lob-required fields for the resource created. See our <a href="https://help.lob.com/print-and-mail/building-a-mail-strategy/campaign-or-triggered-sends/campaign-audience-guide#required-columns-2" target="_blank">Campaign Audience Guide</a> for additional details.',
)

export type RequiredAddressColumnMappingSchema = typeof RequiredAddressColumnMappingSchema.infer

export const OptionalAddressColumnMappingSchema = type({
  address_line2: type('string | null').describe(
    'The column header from the csv file that should be mapped to the optional field "address_line2"',
  ),
  company: type('string | null').describe(
    'The column header from the csv file that should be mapped to the optional field "company"',
  ),
  address_country: type('string | null').describe(
    'The column header from the csv file that should be mapped to the optional field "address_country"',
  ),
}).describe(
  'The mapping of column headers in your file to Lob-optional fields for the resource created. See our <a href="https://help.lob.com/print-and-mail/building-a-mail-strategy/campaign-or-triggered-sends/campaign-audience-guide#optional-columns-3" target="_blank">Campaign Audience Guide</a> for additional details.',
)

export type OptionalAddressColumnMappingSchema = typeof OptionalAddressColumnMappingSchema.infer

export const UploadsMetadataSchema = type({
  columns: type('string[]').describe(
    'The list of column names from the csv file which you want associated with each of your mailpieces',
  ),
}).describe(
  'The list of column headers in your file as an array that you want as metadata associated with each mailpiece. See our <a href="https://help.lob.com/print-and-mail/building-a-mail-strategy/campaign-or-triggered-sends/campaign-audience-guide#required-columns-2" target="_blank">Campaign Audience Guide</a> for additional details.',
)

export type UploadsMetadataSchema = typeof UploadsMetadataSchema.infer

export const MergeVariableColumnMappingSchema = type(type({}))
  .or('null')
  .describe(
    'The mapping of column headers in your file to the merge variables present in your creative. See our <a href="https://help.lob.com/print-and-mail/building-a-mail-strategy/campaign-or-triggered-sends/campaign-audience-guide#step-3-map-merge-variable-data-if-applicable-7" target="_blank">Campaign Audience Guide</a> for additional details. <br />If a merge variable has the same "name" as a "key" in the `requiredAddressColumnMapping` or `optionalAddressColumnMapping` objects, then they **CANNOT** have a different value in this object. If a different value is provided, then when the campaign is processing it will get overwritten with the mapped value present in the `requiredAddressColumnMapping` or `optionalAddressColumnMapping` objects. The redirect URLs for QR codes can also be customized using this mapping. If the URL has a variable and the variable mapping existsing here, then data from the respective column in the audience file will be merged into the URL template.',
  )

export type MergeVariableColumnMappingSchema = typeof MergeVariableColumnMappingSchema.infer

export const UploadWritableSchema = type({
  campaignId: type(CmpIdSchema).and(type('string').describe('Associated Campaign ID')),
  'requiredAddressColumnMapping?': RequiredAddressColumnMappingSchema,
  'optionalAddressColumnMapping?': OptionalAddressColumnMappingSchema,
  'metadata?': UploadsMetadataSchema,
  'mergeVariableColumnMapping?': MergeVariableColumnMappingSchema.describe('test'),
})

export type UploadWritableSchema = typeof UploadWritableSchema.infer

export const UplIdSchema = type('string')
  .and(/^upl_[a-zA-Z0-9]+$/)
  .describe('Unique identifier prefixed with `upl_`.')

export type UplIdSchema = typeof UplIdSchema.infer

export const UploadStateSchema = type(
  "'Preprocessing' | 'Draft' | 'Ready for Validation' | 'Validating' | 'Scheduled' | 'Cancelled' | 'Errored'",
).describe(
  'The `state` property on the `upload` object. As the file is processed, the `state` will change from `Ready for Validation` to `Validating` and then will be either `Scheduled` (successfully processed) or `Errored` (Unsuccessfully processed).',
)

export type UploadStateSchema = typeof UploadStateSchema.infer

export const UploadSchema = type(UploadWritableSchema).and(
  type({
    id: UplIdSchema,
    accountId: type('string').describe('Account ID that made the request'),
    mode: type("'test' | 'live'").describe(
      'The environment in which the mailpieces were created. Today, will only be `live`.',
    ),
    'failuresUrl?': type('string').describe(
      'Url where your campaign mailpiece failures can be retrieved',
    ),
    'originalFilename?': type('string').describe('Filename of the upload'),
    state: UploadStateSchema,
    totalMailpieces: type('number.integer').describe('Total number of recipients for the campaign'),
    failedMailpieces: type('number.integer').describe('Number of mailpieces that failed to create'),
    validatedMailpieces: type('number.integer').describe(
      'Number of mailpieces that were successfully created',
    ),
    bytesProcessed: type('number.integer').describe('Number of bytes processed in your CSV'),
    dateCreated: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('A timestamp in ISO 8601 format of the date the upload was created'),
    dateModified: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('A timestamp in ISO 8601 format of the date the upload was last modified'),
    campaignId: 'unknown',
    requiredAddressColumnMapping: 'unknown',
    optionalAddressColumnMapping: 'unknown',
    metadata: 'unknown',
    mergeVariableColumnMapping: 'unknown',
  }),
)

export type UploadSchema = typeof UploadSchema.infer

export const CampaignSchema = type(type(LobBaseSchema).and(CampaignWritableSchema)).and(
  type({
    id: CmpIdSchema,
    is_draft: type('boolean').describe('Whether or not the campaign is still a draft.'),
    creatives: type(type(CreativeSchema).array())
      .and(type('unknown[] >= 0'))
      .describe('An array of creatives that have been associated with this campaign.'),
    uploads: type(type(UploadSchema).array())
      .and(type('0 <= unknown[] <= 1'))
      .describe(
        'A single-element array containing the upload object that is assocated with this campaign.',
      ),
    object: type("'campaign'").describe('Value is resource type.'),
    use_type: CmpUseTypeSchema,
    name: 'unknown',
    description: 'unknown',
    schedule_type: 'unknown',
    auto_cancel_if_ncoa: 'unknown',
    date_created: 'unknown',
    date_modified: 'unknown',
  }),
)

export type CampaignSchema = typeof CampaignSchema.infer

export const CampaignUpdatableSchema = type({
  'name?': 'string',
  'description?': ResourceDescriptionSchema,
  'schedule_type?': CmpScheduleTypeSchema,
  'target_delivery_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'If `schedule_type` is `target_delivery_date`, provide a targeted delivery date for mail pieces in this campaign.',
  ),
  'send_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('If `schedule_type` is `scheduled_send_date`, provide a date to send this campaign.'),
  'cancel_window_campaign_minutes?': type('number.integer').describe(
    'A window, in minutes, within which the campaign can be canceled.',
  ),
  'metadata?': MetadataSchema,
  'is_draft?': type('boolean').describe(
    'Whether or not the campaign is still a draft. Can either be excluded or `false`.',
  ),
  'use_type?': CmpUseTypeSchema,
  'auto_cancel_if_ncoa?': type('boolean').describe(
    'Whether or not a mail piece should be automatically canceled and not sent if the address is updated via NCOA.',
  ),
})

export type CampaignUpdatableSchema = typeof CampaignUpdatableSchema.infer

export const CardDescriptionSchema = type(
  type('string').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
)
  .or('null')
  .describe('Description of the card.')

export type CardDescriptionSchema = typeof CardDescriptionSchema.infer

export const CardBaseSchema = type({
  'description?': CardDescriptionSchema,
  'size?': type("'3.375x2.125' | '2.125x3.375'").describe('The size of the card'),
})

export type CardBaseSchema = typeof CardBaseSchema.infer

export const CardSchema = type(type(type(LobBaseSchema).and(CardBaseSchema)).and('unknown')).and(
  type({
    id: CardIdSchema,
    url: type('string.url')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 2083 || ctx.mustBe('at most 2083 characters'))
      .describe('The signed link for the card.'),
    auto_reorder: type('boolean').describe('True if the cards should be auto-reordered.'),
    reorder_quantity: type('number.integer | null').describe(
      'The number of cards to be reordered.',
    ),
    raw_url: type('string.url')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 2083 || ctx.mustBe('at most 2083 characters'))
      .describe('The raw URL of the card.'),
    front_original_url: type('string.url')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 2083 || ctx.mustBe('at most 2083 characters'))
      .describe('The original URL of the front template.'),
    back_original_url: type('string.url')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 2083 || ctx.mustBe('at most 2083 characters'))
      .describe('The original URL of the back template.'),
    thumbnails: type(ThumbnailSchema).array(),
    available_quantity: type('number.integer').describe('The available quantity of cards.'),
    pending_quantity: type('number.integer').describe('The pending quantity of cards.'),
    status: "'processed' | 'rendered'",
    orientation: type("'horizontal' | 'vertical'").describe('The orientation of the card.'),
    threshold_amount: type('number.integer').describe('The threshold amount of the card'),
    object: type("'card'").describe('object'),
  }),
)

export type CardSchema = typeof CardSchema.infer

export const CardEditableSchema = type(CardBaseSchema).and(
  type({
    front: type(RemoteFileUrlSchema)
      .or(LocalFilePathSchema)
      .describe('A PDF template for the front of the card'),
    'back?': type(RemoteFileUrlSchema)
      .or(LocalFilePathSchema)
      .describe('A PDF template for the back of the card'),
  }),
)

export type CardEditableSchema = typeof CardEditableSchema.infer

export const CardUpdatableSchema = type({
  'description?': CardDescriptionSchema,
  'auto_reorder?': type('boolean').describe('Allows for auto reordering'),
  'reorder_quantity?': type('number >= 10000 & number <= 10000000').describe(
    'The quantity of items to be reordered (only required when auto_reorder is true).',
  ),
})

export type CardUpdatableSchema = typeof CardUpdatableSchema.infer

export const CardDeletionSchema = type({ 'id?': CardIdSchema, 'deleted?': DeletedSchema }).describe(
  "Lob uses RESTful HTTP response codes to indicate success or failure of an API request. In general, 2xx indicates success, 4xx indicate an input error, and 5xx indicates an error on Lob's end.",
)

export type CardDeletionSchema = typeof CardDeletionSchema.infer

export const CoIdSchema = type('string')
  .and(/^co_[a-zA-Z0-9]+$/)
  .describe('Unique identifier prefixed with `co_`.')

export type CoIdSchema = typeof CoIdSchema.infer

export const CardOrderSchema = type(LobBaseSchema).and(
  type({
    'id?': CoIdSchema,
    'card_id?': CardIdSchema,
    'status?': type("'pending' | 'printing' | 'available' | 'cancelled' | 'depleted'").describe(
      'The status of the card order.',
    ),
    'inventory?': type('number').describe('The inventory of the card order.'),
    'quantity_ordered?': type('number').describe('The quantity of cards ordered'),
    'unit_price?': type('number').describe('The unit price for the card order.'),
    'cancelled_reason?': type('string').describe('The reason for cancellation.'),
    'availability_date?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('A timestamp in ISO 8601 format of the date the resource was created.'),
    'expected_availability_date?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('The fixed deadline for the cards to be printed.'),
  }),
)

export type CardOrderSchema = typeof CardOrderSchema.infer

export const CardOrderEditableSchema = type({
  quantity: type('number.integer >= 10000 & number.integer <= 10000000').describe(
    'The quantity of cards in the order (minimum 10,000).',
  ),
})

export type CardOrderEditableSchema = typeof CardOrderEditableSchema.infer

export const EditableNoMailtypeSchema = type({
  'description?': ResourceDescriptionSchema,
  'metadata?': MetadataSchema,
  'merge_variables?': MergeVariablesSchema,
  'send_date?': SendDateSchema,
})

export type EditableNoMailtypeSchema = typeof EditableNoMailtypeSchema.infer

export const ChkUseTypeSchema = type("'marketing' | 'operational' | null").describe(
  'TThe use type for each mailpiece. Can be one of marketing, operational, or null. Null use_type is only allowed if an account default use_type is selected in Account Settings. For more information on use_type, see our  [Help Center article](https://help.lob.com/print-and-mail/building-a-mail-strategy/managing-mail-settings/declaring-mail-use-type).',
)

export type ChkUseTypeSchema = typeof ChkUseTypeSchema.infer

export const CheckBaseSchema = type(EditableNoMailtypeSchema).and(
  type({
    'mail_type?': type("'usps_first_class'").describe('Checks must be sent `usps_first_class`'),
    'memo?': type(
      type('string').narrow(
        (data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'),
      ),
    )
      .or('null')
      .describe('Text to include on the memo line of the check.'),
    'check_number?': type('number.integer >= 1 & number.integer <= 500000000').describe(
      'An integer that designates the check number.\nIf `check_number` is not provided, checks created from a new `bank_account` will start at `10000` and increment with each check created with the `bank_account`.\nA provided `check_number` overrides the defaults. Subsequent checks created with the same `bank_account` will increment from the provided check number.',
    ),
    'message?': type('string')
      .narrow((data, ctx) => [...data].length <= 400 || ctx.mustBe('at most 400 characters'))
      .describe('Max of 400 characters to be included at the bottom of the check page.'),
    'use_type?': ChkUseTypeSchema,
  }),
)

export type CheckBaseSchema = typeof CheckBaseSchema.infer

export const FromUsSchema = type({ 'from?': AddressUsSchema })

export type FromUsSchema = typeof FromUsSchema.infer

export const ChkIdSchema = type('string')
  .and(/^chk_[a-zA-Z0-9]+$/)
  .describe('Unique identifier prefixed with `chk_`.')

export type ChkIdSchema = typeof ChkIdSchema.infer

export const ToAddressUsChkSchema = type(LobBaseSchema).and('unknown | unknown')

export type ToAddressUsChkSchema = typeof ToAddressUsChkSchema.infer

export const CheckSchema = type(type(CheckBaseSchema).and(FromUsSchema)).and(
  type({
    id: ChkIdSchema,
    amount: type('number')
      .atLeast(-3.4028234663852886e38)
      .atMost(3.4028234663852886e38)
      .atMost(999999.99)
      .divisibleBy(0.01)
      .describe('The payment amount to be sent in US dollars.'),
    bank_account: BankAccountSchema,
    'check_bottom_template_id?': type(
      type('unknown').describe('The unique ID of the HTML template used for the check bottom.'),
    ).and(TmplIdSchema),
    'attachment_template_id?': type(
      type('unknown').describe('The unique ID of the HTML template used for the attachment.'),
    ).and(TmplIdSchema),
    'check_bottom_template_version_id?': type(
      type('string').describe(
        'The unique ID of the specific version of the HTML template used for the check bottom.',
      ),
    ).and(VrsnIdSchema),
    'attachment_template_version_id?': type(
      type('string').describe(
        'The unique ID of the specific version of the HTML template used for the attachment.',
      ),
    ).and(VrsnIdSchema),
    url: SignedLinkSchema,
    to: ToAddressUsChkSchema,
    carrier: "'USPS'",
    'thumbnails?': type(ThumbnailSchema).array(),
    'expected_delivery_date?': ExpectedDeliveryDateSchema,
    'tracking_events?': type(type(TrackingEventNormalSchema).array())
      .or('null')
      .describe(
        'An array of tracking_event objects ordered by ascending `time`. Will not be populated for checks created in test mode.',
      ),
    use_type: ChkUseTypeSchema,
    'status?': StatusSchema,
    'failure_reason?': type(FailureReasonSchema).or('null'),
    'object?': type("'check'").describe('Value is resource type.'),
    date_created: DateCreatedSchema,
    date_modified: DateModifiedSchema,
    'deleted?': DeletedSchema,
  }),
)

export type CheckSchema = typeof CheckSchema.infer

export const InlineAddressUsChkSchema = type('unknown | unknown')

export type InlineAddressUsChkSchema = typeof InlineAddressUsChkSchema.infer

export const CheckInputToSchema = type({
  'to?': type(AdrIdSchema)
    .or(InlineAddressUsChkSchema)
    .describe(
      'Must either be an address ID or an inline object with correct address parameters. Checks cannot be sent internationally (`address_country` must be `US`). The total string of the sum of `address_line1` and `address_line2` must be no longer than 50 characters combined. If an object is used, an address will be created, corrected, and standardized for free whenever possible using our US Address Verification engine, and returned back with an ID. Depending on your <a href="https://dashboard.lob.com/#/settings/editions" target="_blank">Print & Mail Edition</a>, addresses may also be run through [National Change of Address (NCOALink)](#tag/National-Change-of-Address). If an address used does not meet your account’s <a href="https://dashboard.lob.com/#/settings/account" target="_blank">US Mail Strictness Setting</a>, the request will fail. <a href="https://help.lob.com/print-and-mail/all-about-addresses" target="_blank">More about verification of mailing addresses</a>',
    ),
})

export type CheckInputToSchema = typeof CheckInputToSchema.infer

export const CheckBottomSchema = type(
  type(type(HtmlStringSchema).or(TmplIdSchema)).or(RemoteFileUrlSchema),
)
  .or(LocalFilePathSchema)
  .describe(
    'The artwork to use on the bottom of the check page.\n\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- PDF, PNG, and JPGs must be sized at 8.5"x11" at 300 DPI, while supplied HTML will be rendered and trimmed to fit on a 8.5"x11" page.\n- The check bottom will always be printed in black & white.\n- Must conform to <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/check_bottom_template.pdf" target="_blank">this template</a>.\n\nNeed more help? Consult our [HTML examples](#section/HTML-Examples).',
  )

export type CheckBottomSchema = typeof CheckBottomSchema.infer

export const ServiceRequestNumberSchema = type('string | null').describe(
  'The service request number (SR#) of an approved USPS promotion (for example, the Integrated Technology promotion) to apply to this mailpiece. Supported on letters, postcards, self mailers, and checks.\n\nThis must be a **top-level** field in the create request, alongside `size`, `front`, and `back` — **not** nested inside `merge_variables` or any other object. A misplaced `service_request_number` is silently ignored: the mailpiece is created successfully with no promotion applied and no error returned.\n\nThe SR# must be approved for your account and cover the resource type, size, and mail type of this mailpiece for the promotion to apply. If omitted, no promotion is applied. See our <a href="https://help.lob.com/print-and-mail/building-a-mail-strategy/usps-promotions-through-lob" target="_blank">guide to USPS promotions through Lob</a> for more information.',
)

export type ServiceRequestNumberSchema = typeof ServiceRequestNumberSchema.infer

export const CheckEditablePropsSchema = type(type(CheckBaseSchema).and(CheckInputToSchema)).and(
  type({
    from: type(AdrIdSchema)
      .or(InlineAddressUsSchema)
      .describe(
        'Must either be an address ID or an inline object with correct address parameters. Must either be an address ID or an inline object with correct address parameters. All addresses will be standardized into uppercase without being modified by verification.',
      ),
    bank_account: type(BankIdNoDescriptionSchema).and(
      type('string').describe('The id for a verified bank account.'),
    ),
    amount: type('number')
      .atLeast(-3.4028234663852886e38)
      .atMost(3.4028234663852886e38)
      .atMost(999999.99)
      .describe(
        'The payment amount to be sent in US dollars. Amounts will be rounded to two decimal places.',
      ),
    'logo?': type(type('string').and(/^https:\/\/[-a-zA-Z0-9@:%._+~#=\/]{1,256}.(png|jpg)$/))
      .or(type('string').and(/^(?!https:\/\/)[a-zA-Z0-9@:%._+~#=\/]{1,256}.(png|jpg)$/))
      .describe(
        'Accepts a remote URL or local file upload to an image to print (in grayscale) in the upper-left corner of your check. Image requirements:\n\n  * RGB or CMYK\n\n  * square\n\n  * minimum size: 100px x 100px\n\n  * transparent backgrond\n\n  * `png` or `jpg`',
      ),
    'check_bottom?': CheckBottomSchema,
    'attachment?': type(type(type(HtmlStringSchema).or(TmplIdSchema)).or(RemoteFileUrlSchema))
      .or(LocalFilePathSchema)
      .describe(
        'A document to include with the check.\n\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- All pages of PDF, PNG, and JPGs must be sized at 8.5"x11" at 300 DPI, while supplied HTML will be rendered and trimmed to as many 8.5"x11" pages as necessary.\n- If a PDF is provided, it must be 6 pages or fewer.\n- The attachment will be printed double-sided in black & white and will be included in the envelope after the check page.\n- Please follow these <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/check_attachment_template.pdf" target="_blank">design guidelines</a>.\n\nSee <a href="https://lob.com/pricing/print-mail#compare" target="_blank">pricing</a> for extra costs incurred. Need more help? Consult our [HTML examples](#section/HTML-Examples).',
      ),
    'billing_group_id?': BillingGroupIdSchema,
    use_type: ChkUseTypeSchema,
    'service_request_number?': ServiceRequestNumberSchema,
    'print_speed?': PrintSpeedSchema,
    to: 'unknown',
  }),
)

export type CheckEditablePropsSchema = typeof CheckEditablePropsSchema.infer

export const CheckEditableSchema = type(type('unknown').and(CheckEditablePropsSchema)).or(
  type('unknown').and(CheckEditablePropsSchema),
)

export type CheckEditableSchema = typeof CheckEditableSchema.infer

export const CheckDeletionSchema = type({ 'id?': ChkIdSchema, 'deleted?': DeletedSchema }).describe(
  "Lob uses RESTful HTTP response codes to indicate success or failure of an API request. In general, 2xx indicates success, 4xx indicate an input error, and 5xx indicates an error on Lob's end.",
)

export type CheckDeletionSchema = typeof CheckDeletionSchema.infer

export const CrvFrontSchema = type(TmplIdSchema)
  .or(LocalFilePathSchema)
  .describe(
    'The artwork to use as the front of your postcard.\n\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- PDF, PNG, and JPGs must be sized at 4.25"x6.25", 6.25"x9.25", or 6.25"x11.25" at 300 DPI, while supplied HTML template will be rendered to the specified `size`.\n\nSee [here](#section/HTML-Examples) for HTML examples.\n',
  )

export type CrvFrontSchema = typeof CrvFrontSchema.infer

export const CrvBackSchema = type(TmplIdSchema)
  .or(LocalFilePathSchema)
  .describe(
    'The artwork to use as the back of your postcard creative.\n\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- PDF, PNG, and JPGs must be sized at 4.25"x6.25", 6.25"x9.25", or 6.25"x11.25" at 300 DPI, while supplied HTML template will be rendered to the specified `size`.\n- Be sure to leave room for address and postage information by following the templates provided here:\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/postcards/4x6_postcard.pdf" target="_blank">4x6 template</a>\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/postcards/6x9_postcard.pdf" target="_blank">6x9 template</a>\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/postcards/6x11_postcard.pdf" target="_blank">6x11 template</a>\n\n\nSee [here](#section/HTML-Examples) for HTML examples.\n',
  )

export type CrvBackSchema = typeof CrvBackSchema.infer

export const QrCodeCampaignsSchema = type({
  position: type("'relative'").describe(
    "Sets how a QR code is being positioned in the document. Together with this, you should provide one of 'top' or 'bottom', and one of 'left' or 'right'.",
  ),
  'top?': type('string').describe(
    'Vertical distance (in inches) to place QR code from the top. Only allowed if "bottom" isn\'t provided.',
  ),
  'right?': type('string').describe(
    'Horizontal distance (in inches) to place QR code from the right. Only allowed if "left" isn\'t provided.',
  ),
  'left?': type('string').describe(
    'Horizontal distance (in inches) to place QR code from the left. Only allowed if "right" isn\'t provided.',
  ),
  'bottom?': type('string').describe(
    'Vertical distance (in inches) to place QR code from the bottom. Only allowed if "top" isn\'t provided.',
  ),
  'redirect_url?': type('unknown').describe(
    'The url to redirect the user when a QR code is scanned. The URL can be a standard URL for all recipients in the campaign or customized per recipient. To customize for each recipient, use a mustache style template with merge variables enclosed in curly braces(for example, `https://www.example.com` or `{{name}}` or `https://www.example.com?q={{name}}`). If a merge variable is used in the URL, a mapping to that merge variable should be provided in the `mergeVariableColumnMapping` property when creating an upload. If the variable is not provided/does not exist, then the templated URL will be used. More details on customizing redirect URLs can be found in <a href="https://help.lob.com/print-and-mail/designing-mail-creatives/adding-qr-codes#destination-url-and-redirects" target="_blank">our help center.</a>.\nNote: Please use unique variable names between HTML templates and Redirect URLs to avoid conflicts. For example, if you are using `{{name}}` in the HTML template, use `{{name_redirect}}` in the Redirect URL. They can still be mapped to the same column in the audience file. Failing to set or map the redirect URL when using QR codes may lead to errors in generating mail pieces.\n',
  ),
  width: type('string').describe(
    'The size (in inches) of the QR code with a minimum of 1 inch. All QR codes are generated as a square.',
  ),
  'pages?': type('string').describe(
    'Specify the pages where the QR code should be stamped in a comma separated format. Your QR code can be printed in the same position on multiple pages. For postcards, the values should either be "front", "back" (for either front or back) or "front,back" (for the QR code to be printed on both sides). For self-mailers and snap packs, the values should either be "inside", "outside" (for either inside or outside) or "inside,outside" (for the QR code to be printed on both sides). For letters and booklets, the values can be specific page numbers ("1", "3"), page number ranges such as "1-3", or a comma separated combination of both ("1,3,5-7").',
  ),
}).describe(
  'Customize and place a QR code on all the postcards, letters or self mailers in a campaign. Redirect URLs are fully customizable i.e. they can be standard single URLs for the whole campaign, or variables can be used to customize them for each recipient. More details on customizing redirect URLs can be found in <a href="https://help.lob.com/print-and-mail/designing-mail-creatives/adding-qr-codes#destination-url-and-redirects" target="_blank">our help center.</a>',
)

export type QrCodeCampaignsSchema = typeof QrCodeCampaignsSchema.infer

export const WritableSchema = type({
  'mail_type?': MailTypeSchema,
  'size?': PostcardSizeSchema,
  'qr_code?': QrCodeCampaignsSchema,
  color: 'unknown',
}).describe(
  'Properties that the postcards in your Creative should have. See the `qr_code` attribute below to add a QR code to your creative.',
)

export type WritableSchema = typeof WritableSchema.infer

export const LetterAddOnTypesSchema = type("'buckslips' | 'cards' | 'custom_envelope'")

export type LetterAddOnTypesSchema = typeof LetterAddOnTypesSchema.infer

export const UserProvidedSchema = type(type('string').and(/^env_[a-zA-Z0-9]+$/))
  .or('null')
  .describe(
    'Accepts an envelope ID for any customized envelope with available inventory. If no inventory is available for the specified ID, the letter will not be sent, and an error will be returned. If the letter has more than 6 sheets, it will be sent in a blank flat envelope. Custom envelopes may be created and ordered from the dashboard. This feature is exclusive to certain customers. Upgrade to the appropriate <a href="https://dashboard.lob.com/#/settings/editions" target="_blank">Print & Mail Edition</a> to gain access.',
  )

export type UserProvidedSchema = typeof UserProvidedSchema.infer

export const Writable2Schema = type({
  'address_placement?': AddressPlacementSchema,
  'add_on_types?': type(type(type(LetterAddOnTypesSchema).array()).and(type('0 <= unknown[] <= 3')))
    .or('null')
    .describe('An array containing the types of add-ons for the Letter Creative.'),
  'buckslips?': type(type(type(BuckslipIdSchema).array()).and(type('0 <= unknown[] <= 1')))
    .or('null')
    .describe(
      'A single-element array containing an existing buckslip id in a string format. See [buckslips](#tag/Buckslips) for more information. Note that buckslip letter campaigns require a minimum send quantity of 5,000 letters per campaign.',
    ),
  'cards?': type(type(type(CardIdSchema).array()).and(type('0 <= unknown[] <= 1')))
    .or('null')
    .describe(
      'A single-element array containing an existing card id in a string format. See [cards](#tag/Cards) for more information.',
    ),
  color: ColorSchema,
  'custom_envelope?': UserProvidedSchema,
  'double_sided?': DoubleSidedSchema,
  'extra_service?': ExtraServiceSchema,
  'mail_type?': MailTypeSchema,
  'qr_code?': QrCodeCampaignsSchema,
}).describe(
  'Properties that the letters in your Creative should have. See the `qr_code` attribute below to add a QR code to your creative.',
)

export type Writable2Schema = typeof Writable2Schema.infer

export const CrvFileSchema = type(TmplIdSchema)
  .or(LocalFilePathSchema)
  .describe(
    'Notes:\n- HTML merge variables should not include delimiting whitespace.\n- All pages of a supplied PDF file must be sized at 8.5"x11", while supplied HTML will be rendered and trimmed to as many 8.5"x11" pages as necessary.\n- For design specifications, please see our <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/letter_template.pdf" target="_blank">PDF</a> and [HTML](#section/HTML-Examples) templates.\n- If a `custom_envelope` is used, follow <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/letter_custom_envelope.pdf" target="_blank">this template</a>.\n- For domestic destinations, the file limit is 60 pages single-sided or 120 pages double-sided. For international destinations, the file limit is 6 pages single-sided or 12 pages double-sided. PDFs that surpass the file limit will error, while HTML that renders more pages than the file limit will be trimmed.\n- Any letters over 6 pages single-sided or 12 pages double-sided will be placed in a <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/letter_flat_template.pdf" target="_blank">flat envelope</a> instead of the standard double window envelope.\n\nSee <a href="https://lob.com/pricing/print-mail#compare" target="_blank">pricing</a> for extra costs incurred.',
  )

export type CrvFileSchema = typeof CrvFileSchema.infer

export const CrvInsideSchema = type(TmplIdSchema)
  .or(LocalFilePathSchema)
  .describe(
    'The artwork to use as the inside of your self mailer creative.\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- PDF, PNG, and JPGs must be sized at 6.25"x18.25", 12.25"x9.25" or 11.25"x9.25" at 300 DPI, while supplied HTML template will be rendered to the specified `size`.\n- Be sure to leave room for address and postage information by following the templates provided here:\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/self_mailers/6x18_sfm_bifold_template.pdf" target="_blank">6x18 bifold template</a>\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/self_mailers/11x9_sfm_bifold_template.pdf" target="_blank">11x9 bifold template</a>\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/self_mailers/12x9_sfm_bifold_template.pdf" target="_blank">12x9 bifold template</a>\n\n\nSee [here](#section/HTML-Examples) for HTML examples.\n',
  )

export type CrvInsideSchema = typeof CrvInsideSchema.infer

export const CrvOutsideSchema = type(TmplIdSchema)
  .or(LocalFilePathSchema)
  .describe(
    'The artwork to use as the outside of your self mailer creative.\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- PDF, PNG, and JPGs must be sized at 6.25"x18.25", 12.25"x9.25" or 11.25"x9.25" at 300 DPI, while supplied HTML template will be rendered to the specified `size`.\n- Be sure to leave room for address and postage information by following the templates provided here:\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/self_mailers/6x18_sfm_bifold_template.pdf" target="_blank">6x18 bifold template</a>\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/self_mailers/11x9_sfm_bifold_template.pdf" target="_blank">11x9 bifold template</a>\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/self_mailers/12x9_sfm_bifold_template.pdf" target="_blank">12x9 bifold template</a>\n\n\nSee [here](#section/HTML-Examples) for HTML examples.\n',
  )

export type CrvOutsideSchema = typeof CrvOutsideSchema.infer

export const Writable3Schema = type({
  'mail_type?': MailTypeSchema,
  'size?': SelfMailerSizeSchema,
  'qr_code?': QrCodeCampaignsSchema,
  color: 'unknown',
}).describe(
  'Properties that the self mailers in your Creative should have. See the `qr_code` attribute below to add a QR code to your creative.',
)

export type Writable3Schema = typeof Writable3Schema.infer

export const CreativeWritableSchema = type(
  type(
    type(
      type({
        resource_type: type("'postcard'").describe('Mailpiece type for the creative'),
        campaign_id: CmpIdSchema,
        front: CrvFrontSchema,
        back: CrvBackSchema,
        details: WritableSchema,
      }),
    ).and(CreativeBaseSchema),
  ).or(
    type(
      type({
        resource_type: type("'letter'").describe('Mailpiece type for the creative'),
        campaign_id: CmpIdSchema,
        details: Writable2Schema,
        file: CrvFileSchema,
        from: 'unknown',
      }),
    ).and(CreativeBaseSchema),
  ),
).or(
  type(
    type({
      resource_type: type("'self_mailer'").describe('Mailpiece type for the creative'),
      campaign_id: CmpIdSchema,
      inside: CrvInsideSchema,
      outside: CrvOutsideSchema,
      details: Writable3Schema,
    }),
  ).and(CreativeBaseSchema),
)

export type CreativeWritableSchema = typeof CreativeWritableSchema.infer

export const RecipientInputSchema = type('unknown | unknown').and(
  type({
    recipient: RecipientSchema,
    primary_line: PrimaryLineUsSchema,
    'secondary_line?': SecondaryLineSchema,
    'urbanization?': UrbanizationSchema,
    'city?': type(CityNoDescriptionSchema).and(
      type('string').describe(
        'The name of the city. `city` and `state` are required if no `zip_code` is passed.',
      ),
    ),
    'state?': type('string')
      .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
      .describe(
        'The <a href="https://en.wikipedia.org/wiki/ISO_3166-2:US" target="_blank">ISO 3166-2</a> two letter code or subdivision name for the state. `city` and `state` are required if no `zip_code` is passed.',
      ),
    'zip_code?': type(
      type('unknown').describe(
        'Required if `city` and `state` are not passed in. If included, must be formatted as a US ZIP or ZIP+4 (e.g. `94107`, `941072282`, `94107-2282`).',
      ),
    ).and(ZipCodeSchema),
  }),
)

export type RecipientInputSchema = typeof RecipientInputSchema.infer

export const IdentityValidationCompanySchema = type(
  type('string').narrow(
    (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
  ),
)
  .or('null')
  .describe('The name of the company or firm.')

export type IdentityValidationCompanySchema = typeof IdentityValidationCompanySchema.infer

export const CompanyInputSchema = type('unknown | unknown').and(
  type({
    company: IdentityValidationCompanySchema,
    primary_line: PrimaryLineUsSchema,
    'secondary_line?': SecondaryLineSchema,
    'urbanization?': UrbanizationSchema,
    'city?': type(CityNoDescriptionSchema).and(
      type('string').describe(
        'The name of the city. `city` and `state` are required if no `zip_code` is passed.',
      ),
    ),
    'state?': type('string')
      .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
      .describe(
        'The <a href="https://en.wikipedia.org/wiki/ISO_3166-2:US" target="_blank">ISO 3166-2</a> two letter code or subdivision name for the state. `city` and `state` are required if no `zip_code` is passed.',
      ),
    'zip_code?': type(
      type('string').describe(
        'Required if `city` and `state` are not passed in. If included, must be formatted as a US ZIP or ZIP+4 (e.g. `94107`, `941072282`, `94107-2282`).',
      ),
    ).and(ZipCodeSchema),
  }),
)

export type CompanyInputSchema = typeof CompanyInputSchema.infer

export const IdentityValidationWritableSchema = type(RecipientInputSchema).or(CompanyInputSchema)

export type IdentityValidationWritableSchema = typeof IdentityValidationWritableSchema.infer

export const IdentityValidationIdSchema = type('string')
  .and(/^id_validation_[a-zA-Z0-9_]+$/)
  .describe('Unique identifier prefixed with `id_validation_`.')

export type IdentityValidationIdSchema = typeof IdentityValidationIdSchema.infer

export const IdentityValidationRecipientSchema = type(
  type('string').narrow(
    (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
  ),
)
  .or('null')
  .describe('The name of the person whose identity is being validated.')

export type IdentityValidationRecipientSchema = typeof IdentityValidationRecipientSchema.infer

export const RecipientValidationSchema = type({
  'id?': IdentityValidationIdSchema,
  'recipient?': IdentityValidationRecipientSchema,
  'primary_line?': PrimaryLineUsSchema,
  'secondary_line?': SecondaryLineSchema,
  'urbanization?': UrbanizationSchema,
  'last_line?': type('string').describe(
    'Combination of the following applicable `components`:\n* City (`city`)\n* State (`state`)\n* ZIP code (`zip_code`)\n* ZIP+4 (`zip_code_plus_4`)\n',
  ),
  'score?': type(
    type('number')
      .atLeast(-3.4028234663852886e38)
      .atMost(3.4028234663852886e38)
      .atLeast(0)
      .atMost(100),
  )
    .or('null')
    .describe(
      'A numerical score between 0 and 100 that represents the likelihood the provided name is associated with a physical address.\n',
    ),
  'confidence?': type("'high' | 'medium' | 'low' | ''").describe(
    'Indicates the likelihood the recipient name and address match based on our custom internal calculation. Possible values are:\n- `high` — Has a Lob confidence score greater than 70.\n- `medium` — Has a Lob confidence score between 40 and 70.\n- `low` — Has a Lob confidence score less than 40.\n- `""` — No tracking data exists for this address.\n',
  ),
  'object?': type("'id_validation'").describe('Value is resource type.'),
})

export type RecipientValidationSchema = typeof RecipientValidationSchema.infer

export const CompanyValidationSchema = type({
  'id?': IdentityValidationIdSchema,
  'company?': IdentityValidationCompanySchema,
  'primary_line?': PrimaryLineUsSchema,
  'secondary_line?': SecondaryLineSchema,
  'urbanization?': UrbanizationSchema,
  'last_line?': type('string').describe(
    'Combination of the following applicable `components`:\n* City (`city`)\n* State (`state`)\n* ZIP code (`zip_code`)\n* ZIP+4 (`zip_code_plus_4`)\n',
  ),
  'score?': type(
    type('number')
      .atLeast(-3.4028234663852886e38)
      .atMost(3.4028234663852886e38)
      .atLeast(0)
      .atMost(100),
  )
    .or('null')
    .describe(
      'A numerical score between 0 and 100 that represents the likelihood the provided name is associated with a physical address.\n',
    ),
  'confidence?': type("'high' | 'medium' | 'low' | ''").describe(
    'Indicates the likelihood the recipient name and address match based on our custom internal calculation. Possible values are:\n- `high` — Has a Lob confidence score greater than 70.\n- `medium` — Has a Lob confidence score between 40 and 70.\n- `low` — Has a Lob confidence score less than 40.\n- `""` — No tracking data exists for this address.\n',
  ),
  'object?': type("'id_validation'").describe('Value is resource type.'),
})

export type CompanyValidationSchema = typeof CompanyValidationSchema.infer

export const IdentityValidationSchema = type(RecipientValidationSchema).or(CompanyValidationSchema)

export type IdentityValidationSchema = typeof IdentityValidationSchema.infer

export const CommonSchema = type({
  'quantity?': type('number.integer >= 2 & number.integer <= 10000000').describe(
    'The number of mail pieces that will be part of this Informed Delivery campaign. USPS requires that IMB Codes are in sequence, so any mail pieces sent beyond this quantity will be rejected.\n',
  ),
  'status?': 'string',
  'ride_along_url?': type('string')
    .and(/^https:\/\/.{5,247}$/)
    .narrow((data, ctx) => [...data].length >= 10 || ctx.mustBe('at least 10 characters'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      'To qualify as part of a promotion, the base domain must match the domain used to register the promotion.\nI.e. If the promo was registered with https://lob.com then you could use any variation of https://lob.com such as\nhttps://lob.com/promotions/promo_123\n',
    ),
  'start_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    'The first date that mail can be handed off to USPS and still included in the informed delivery campaign.\nThe start date must be at least two days in the future. The end date will be automatically calculated to be 45 days from the start.\nFor Target Delivery Date, recommended to set the start date to the earliest possible date (2 days from now).\n',
  ),
  'brand_name?': type('string').describe(
    'The brand name you would like included in the informed delivery email. Will default to the “company” on the users account.',
  ),
  'usps_title?': type('string').describe(
    'Unique title for the campaign. One will be auto generated if not provided.',
  ),
  'lob_campaign_id?': type(type('string').and(/^cmp_[a-zA-Z0-9]+$/))
    .or('null')
    .describe(
      'When sending as part of Lob’s campaign workflow, include the lob_campaign_id as part of the request to associate this Informed Delivery campaign with the Lob campaign\n',
    ),
})

export type CommonSchema = typeof CommonSchema.infer

export const InfdIdSchema = type('string')
  .and(/^infd_[a-zA-Z0-9]+$/)
  .describe('Unique identifier prefixed with `infd_`.')

export type InfdIdSchema = typeof InfdIdSchema.infer

export const UspsCampaignIdSchema = type('string')
  .and(/^[0-9]+$/)
  .describe('A numberical string up to 12 characters long.')

export type UspsCampaignIdSchema = typeof UspsCampaignIdSchema.infer

export const ResponseSchema = type(CommonSchema).and(
  type({
    id: InfdIdSchema,
    object: type("'informed_delivery_campaign'").describe('Value is the resource type.'),
    account_id: type('string').describe('Your Lob account id.'),
    usps_campaign_id: UspsCampaignIdSchema,
    end_date: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('A timestamp in ISO 8601 format of the date the campaign ends.'),
    start_serial: type('number.integer | null').describe(
      'The first serial number in the range of serial numbers for this campaign.\nOnly non-null when campaign is approved.\n',
    ),
    end_serial: type('number.integer | null').describe(
      'The last serial number in the range of serial numbers for this campaign.\nOnly non-null when campaign is approved.\n',
    ),
    ride_along_image_s3_link: type('string').describe(
      'A URL link to the campaigns ride along image.',
    ),
    representative_image_s3_link: type('string | null').describe(
      'A URL link to the campaigns representative image.',
    ),
    date_created: DateCreatedSchema,
    date_modified: DateModifiedSchema,
    mode: type("'live' | 'test'").describe(
      'The mode of the Informed Delivery campaign. This is set by the API token you used to create the campaign.',
    ),
    deleted: type('boolean').describe('Whether the resource has been deleted.'),
    campaign_code: type('string').describe(
      'The campaign code associated with the Informed Delivery campaign.',
    ),
    service_request_number: type('string | null').describe(
      'The USPS promotion service request number used to create this campaign (if there was one used).',
    ),
    quantity: 'unknown',
    usps_title: 'unknown',
    start_date: 'unknown',
    ride_along_url: 'unknown',
    status: 'unknown',
    lob_campaign_id: 'unknown',
    brand_name: 'unknown',
  }),
)

export type ResponseSchema = typeof ResponseSchema.infer

export const WritableBaseSchema = type(CommonSchema).and(
  type({
    'ride_along_image?': type({}).describe(
      'JPG Image. Maximum file size is 200 KBs. Maximum pixel size is 300 pixels wide x 200 pixels high',
    ),
    'representative_image?': type({}).describe(
      'JPG Image. Maximum file size is 200 KBs. Maximum pixel size is 300 pixels wide x 200 pixels high',
    ),
  }),
)

export type WritableBaseSchema = typeof WritableBaseSchema.infer

export const CreateSchema = type(WritableBaseSchema).and(
  type({
    'status?': type("'pending_approval'").describe(
      'If setting a campaign to `pending_approval` the Informed Delivery campaign will not be active, and you can not send mail using it.\nIt will be editable in this status however, and changes can be made until `approved`.\n**NOTE** that the default status is `approved` which makes the campaign active, but un-editable.\n',
    ),
    quantity: 'unknown',
    ride_along_image: 'unknown',
    ride_along_url: 'unknown',
    start_date: 'unknown',
  }),
)

export type CreateSchema = typeof CreateSchema.infer

export const UpdateSchema = type(WritableBaseSchema).and(
  type({
    'status?': type("'approved'").describe(
      'After setting an Informed Delivery campaign to “approved” said campaign will activate, and you can start sending mail using it.\nYou will no longer be able to edit an Informed Delivery campaign in this status.\n',
    ),
  }),
)

export type UpdateSchema = typeof UpdateSchema.infer

export const SingleLineAddressIntlSchema = type({
  address: type('string')
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe('The entire address in one string (e.g., "370 Water St C1N 1C4").\n'),
  country: CountryExtendedSchema,
})

export type SingleLineAddressIntlSchema = typeof SingleLineAddressIntlSchema.infer

export const IntlVerificationWritableSchema = type(MultipleComponentsIntlSchema).or(
  SingleLineAddressIntlSchema,
)

export type IntlVerificationWritableSchema = typeof IntlVerificationWritableSchema.infer

export const LtrIdSchema = type('string')
  .and(/^ltr_[a-zA-Z0-9]+$/)
  .describe('Unique identifier prefixed with `ltr_`.')

export type LtrIdSchema = typeof LtrIdSchema.infer

export const ReturnAddressSchema = type(AdrIdSchema)
  .or(InlineAddressSchema)
  .describe(
    'Specifies the address the return envelope will be sent back to. This is an optional argument that is available if an account is signed up for the return envelope tracking beta, and has `return_envelope`, and `perforated_page` fields populated in the API request.',
  )

export type ReturnAddressSchema = typeof ReturnAddressSchema.infer

export const Returned5Schema = type('boolean').or(type({}))

export type Returned5Schema = typeof Returned5Schema.infer

export const LtrUseTypeSchema = type("'marketing' | 'operational' | null").describe(
  'The use type for each mailpiece. Can be one of marketing, operational, or null. Null use_type is only allowed if an account default use_type is selected in Account Settings. For more information on use_type, see our  [Help Center article](https://help.lob.com/print-and-mail/building-a-mail-strategy/managing-mail-settings/declaring-mail-use-type).',
)

export type LtrUseTypeSchema = typeof LtrUseTypeSchema.infer

export const LetterGeneratedBaseSchema = type(type(GeneratedSchema).and(FromSchema)).and(
  type({
    'url?': SignedLinkSchema,
    id: LtrIdSchema,
    'template_id?': type(
      type('unknown').describe('The unique ID of the HTML template used for the letter.'),
    ).and(TmplIdSchema),
    'template_version_id?': type(
      type('string').describe(
        'The unique ID of the specific version of the HTML template used for the letter.',
      ),
    ).and(VrsnIdSchema),
    'campaign_id?': CampaignIdSchema,
    use_type: LtrUseTypeSchema,
    'fsc?': type('boolean').describe(
      'This is in beta. Contact support@lob.com or your account contact to learn more. Not available for `A4` letter size.',
    ),
    'status?': StatusSchema,
    'failure_reason?': type(FailureReasonSchema).or('null'),
    'object?': type("'letter'").describe('Value is resource type.'),
    from: 'unknown',
  }),
)

export type LetterGeneratedBaseSchema = typeof LetterGeneratedBaseSchema.infer

export const NoExtraServiceSchema = type(
  type({
    'tracking_events?': type(TrackingEventNormalSchema)
      .array()
      .describe('An array of tracking events ordered by ascending `time`.'),
    'cards?': type(type(CardSchema).array())
      .or('null')
      .describe('An array of cards associated with a specific letter'),
    'buckslips?': type(type(BuckslipSchema).array())
      .or('null')
      .describe('An array of buckslip(s) associated with a specific letter'),
    'return_address?': ReturnAddressSchema,
    'description?': ResourceDescriptionSchema,
    'metadata?': MetadataSchema,
    'merge_variables?': MergeVariablesSchema,
    'send_date?': SendDateSchema,
    'mail_type?': MailTypeSchema,
    color: ColorSchema,
    'double_sided?': DoubleSidedSchema,
    'address_placement?': AddressPlacementSchema,
    'return_envelope?': Returned5Schema,
    'perforated_page?': type('number.integer | null').describe(
      'Required if `return_envelope` is `true`. The number of the page that should be perforated for use with the return envelope. Must be greater than or equal to `1`. The blank page added by `address_placement=insert_blank_page` will be ignored when considering the perforated page number. To see how perforation will impact your letter design, view our <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/letter_perf_template.pdf" target="_blank">perforation guide</a>.',
    ),
    'custom_envelope?': Returned2Schema,
  }),
).and(LetterGeneratedBaseSchema)

export type NoExtraServiceSchema = typeof NoExtraServiceSchema.infer

export const RegisteredSchema = type(
  type({
    extra_service: type("'registered'").describe(
      'Add an extra service to your letter. See <a href="https://www.lob.com/pricing/print-mail#compare" target="_blank">pricing</a> for extra costs incurred.\n  * registered - provides tracking and confirmation for international addresses\n',
    ),
    'tracking_number?': type('string | null').describe(
      'The tracking number will appear here when it becomes available.\nDummy tracking numbers are not created in test mode.',
    ),
    'tracking_events?': type(type(TrackingEventNormalSchema).array())
      .and(type('unknown[] <= 0'))
      .describe('Tracking events are not populated for registered letters.'),
    'return_address?': ReturnAddressSchema,
    'description?': ResourceDescriptionSchema,
    'metadata?': MetadataSchema,
    'merge_variables?': MergeVariablesSchema,
    'send_date?': SendDateSchema,
    'mail_type?': MailTypeSchema,
    color: ColorSchema,
    'double_sided?': DoubleSidedSchema,
    'address_placement?': AddressPlacementSchema,
    'return_envelope?': Returned5Schema,
    'perforated_page?': type('number.integer | null').describe(
      'Required if `return_envelope` is `true`. The number of the page that should be perforated for use with the return envelope. Must be greater than or equal to `1`. The blank page added by `address_placement=insert_blank_page` will be ignored when considering the perforated page number. To see how perforation will impact your letter design, view our <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/letter_perf_template.pdf" target="_blank">perforation guide</a>.',
    ),
    'custom_envelope?': Returned2Schema,
  }),
).and(LetterGeneratedBaseSchema)

export type RegisteredSchema = typeof RegisteredSchema.infer

export const TrackingEventDetailsSchema = type({
  event: type
    .enumerated(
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
    )
    .describe(
      'Find the full table [here](#tag/Tracking-Events). A detailed substatus about the event:\n* `package_accepted` - Package has been accepted into the carrier network for delivery.\n* `package_arrived` - Package has arrived at an intermediate location in the carrier network.\n* `package_departed` - Package has departed from an intermediate location in the carrier network.\n* `package_processing` - Package is processing at an intermediate location in the carrier network.\n* `package_processed` - Package has been processed at an intermediate location.\n* `package_in_local_area` - Package is at a location near the end destination.\n* `delivery_scheduled` - Package is scheduled for delivery.\n* `out_for_delivery` - Package is out for delivery.\n* `pickup_available` - Package is available for pickup at carrier location.\n* `delivered` - Package has been delivered.\n* `package_forwarded` - Package has been forwarded.\n* `returned_to_sender` - Package is to be returned to sender.\n* `address_issue` - Address information is incorrect. Contact carrier to ensure delivery.\n* `contact_carrier` - Contact the carrier for more information.\n* `delayed` - Delivery of package is delayed.\n* `delivery_attempted` - Delivery of package has been attempted. Contact carrier to ensure delivery.\n* `delivery_rescheduled` - Delivery of package has been rescheduled.\n* `location_inaccessible` - Delivery location inaccessible to carrier. Contact carrier to ensure delivery.\n* `notice_left` - Carrier left notice during attempted delivery. Follow carrier instructions on notice.\n* `package_damaged` - Package has been damaged. Contact carrier for more details.\n* `package_disposed` - Package has been disposed.\n* `package_held` - Package held at carrier location. Contact carrier for more details.\n* `package_lost` - Package has been lost. Contact carrier for more details.\n* `package_unclaimed` - Package is unclaimed.\n* `package_undeliverable` - Package is not able to be delivered.\n* `reschedule_delivery` - Contact carrier to reschedule delivery.\n* `other` - Unrecognized carrier status.\n',
    ),
  description: type('string').describe('The description as listed in the description for event.'),
  'notes?': type('string').describe('Event-specific notes from USPS about the tracking event.'),
  action_required: type('boolean').describe(
    '`true` if action is required by the end recipient, `false` otherwise.\n',
  ),
})

export type TrackingEventDetailsSchema = typeof TrackingEventDetailsSchema.infer

export const TrackingEventCertifiedSchema = type(TrackingEventBaseSchema).and(
  type({
    type: type("'certified'").describe('a Certified letter tracking event'),
    name: type(
      "'Mailed' | 'In Transit' | 'In Local Area' | 'Processed for Delivery' | 'Pickup Available' | 'Delivered' | 'Re-Routed' | 'Returned to Sender' | 'Issue'",
    ).describe(
      'Name of tracking event for Certified letters. Letters sent with USPS Certified Mail are fully tracked by USPS, therefore their tracking events have an additional details object with more detailed information about the tracking event. Some certified tracking event names have multiple meanings, noted in the list here. See the description of the details object for the full set of combined certified tracking event name meanings.\n\n  * `Mailed` - Package has been accepted into the carrier network for delivery.\n\n  * `In Transit` - Maps to four distinct stages of transit.\n\n  * `In Local Area` - Package is at a location near the end destination.\n\n  * `Processed for Delivery` - Maps to two distinct stages of delivery.\n\n  * `Pickup Available` - Package is available for pickup at carrier location.\n\n  * `Delivered` - Package has been delivered.\n\n  * `Re-Routed` - Package has been forwarded.\n\n  * `Returned to Sender` - Package is to be returned to sender.\n\n  * `Issue` - Maps to (at least) 15 possible issues, some of which are actionable.\n',
    ),
    'details?': TrackingEventDetailsSchema,
    'location?': type('string | null').describe(
      'The zip code in which the event occurred if it exists, otherwise will be the name of a Regional Distribution Center if it exists, otherwise will be null.\n',
    ),
  }),
)

export type TrackingEventCertifiedSchema = typeof TrackingEventCertifiedSchema.infer

export const CertifiedSchema = type(
  type({
    extra_service: type("'certified' | 'certified_return_receipt'").describe(
      'Add an extra service to your letter. See <a href="https://www.lob.com/pricing/print-mail#compare" target="_blank">pricing</a> for extra costs incurred.\n  * `certified` - track and confirm delivery for domestic destinations. An extra sheet (1 PDF page single-sided or 2 PDF pages double-sided) is added to the beginning of your letter for address and barcode information. See here for templates: <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/letter_certified_template.pdf" target="_blank">#10 envelope</a> and <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/letter_certified_flat_template.pdf" target="_blank">flat envelope</a> (used for letters over 6 pages single-sided or 12 pages double-sided). You will not be charged for this extra sheet.\n  * `certified_return_receipt` - request an electronic copy of the recipient\'s signature to prove delivery of your certified letter\n',
    ),
    'tracking_number?': type('string | null').describe(
      'The tracking number will be here immediately upon creation.\nDummy tracking numbers are created in test mode.',
    ),
    tracking_events: type(TrackingEventCertifiedSchema)
      .array()
      .describe(
        'An array of certified tracking events ordered by ascending `time`. Not populated in test mode.',
      ),
    'return_address?': ReturnAddressSchema,
    'description?': ResourceDescriptionSchema,
    'metadata?': MetadataSchema,
    'merge_variables?': MergeVariablesSchema,
    'send_date?': SendDateSchema,
    'mail_type?': MailTypeSchema,
    color: ColorSchema,
    'double_sided?': DoubleSidedSchema,
    'address_placement?': AddressPlacementSchema,
    'return_envelope?': Returned5Schema,
    'perforated_page?': type('number.integer | null').describe(
      'Required if `return_envelope` is `true`. The number of the page that should be perforated for use with the return envelope. Must be greater than or equal to `1`. The blank page added by `address_placement=insert_blank_page` will be ignored when considering the perforated page number. To see how perforation will impact your letter design, view our <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/letter_perf_template.pdf" target="_blank">perforation guide</a>.',
    ),
    'custom_envelope?': Returned2Schema,
  }),
).and(LetterGeneratedBaseSchema)

export type CertifiedSchema = typeof CertifiedSchema.infer

export const LetterSchema = type(
  type(type('unknown').and(NoExtraServiceSchema)).or(type('unknown').and(RegisteredSchema)),
).or(type('unknown').and(CertifiedSchema))

export type LetterSchema = typeof LetterSchema.infer

export const LetterDeletionSchema = type({
  'id?': LtrIdSchema,
  'deleted?': DeletedSchema,
}).describe(
  "Lob uses RESTful HTTP response codes to indicate success or failure of an API request. In general, 2xx indicates success, 4xx indicate an input error, and 5xx indicates an error on Lob's end.",
)

export type LetterDeletionSchema = typeof LetterDeletionSchema.infer

export const UserProvided2Schema = type('boolean | string').describe(
  'Indicates if a return envelope is requested for the letter. The value corresponding to this field is by default a boolean. But if the account is signed up for custom return envelopes, the value is of type string and is `no_9_single_window` for a standard return envelope and a custom `return_envelope_id` for non-standard return envelopes.\n\nTo include a return envelope with your letter, set to `true` and specify the `perforated_page`. See <a href="https://www.lob.com/pricing/print-mail#compare" target="_blank">pricing</a> for extra costs incurred.',
)

export type UserProvided2Schema = typeof UserProvided2Schema.infer

export const LetterEditableSchema = type(
  type(type(InputToSchema).and(InputFromSchema)).and(EditableSchema),
).and(
  type({
    file: LtrFileSchema,
    'extra_service?': ExtraServiceSchema,
    'cards?': type(type(type(CardIdSchema).array()).and(type('0 <= unknown[] <= 1')))
      .or('null')
      .describe(
        'A single-element array containing an existing card id in a string format. See [cards](#tag/Cards) for more information. Not available for `us_legal` letter size.',
      ),
    'mail_type?': MailTypeSchema,
    color: ColorSchema,
    'double_sided?': DoubleSidedSchema,
    'address_placement?': AddressPlacementSchema,
    'return_envelope?': UserProvided2Schema,
    'perforated_page?': type('number.integer | null').describe(
      'Required if `return_envelope` is `true`. The number of the page that should be perforated for use with the return envelope. Must be greater than or equal to `1`. The blank page added by `address_placement=insert_blank_page` will be ignored when considering the perforated page number. To see how perforation will impact your letter design, view our <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/letter_perf_template.pdf" target="_blank">perforation guide</a>.',
    ),
    'custom_envelope?': UserProvidedSchema,
    'billing_group_id?': BillingGroupIdSchema,
    'qr_code?': QrCodeSchema,
    use_type: LtrUseTypeSchema,
    'service_request_number?': ServiceRequestNumberSchema,
    'fsc?': type('boolean').describe(
      'This is in beta. Contact support@lob.com or your account contact to learn more. Not available for `A4` and `us_legal` letter size.',
    ),
    'size?': LtrSizeSchema,
    'print_speed?': PrintSpeedSchema,
    to: 'unknown',
    from: 'unknown',
  }),
)

export type LetterEditableSchema = typeof LetterEditableSchema.infer

export const PscIdSchema = type('string')
  .and(/^psc_[a-zA-Z0-9]+$/)
  .describe('Unique identifier prefixed with `psc_`.')

export type PscIdSchema = typeof PscIdSchema.infer

export const PostcardBaseSchema = type(EditableSchema).and(type({ 'size?': PostcardSizeSchema }))

export type PostcardBaseSchema = typeof PostcardBaseSchema.infer

export const PscUseTypeSchema = type("'marketing' | 'operational' | null").describe(
  'The use type for each mailpiece. Can be one of marketing, operational, or null. Null use_type is only allowed if an account default use_type is selected in Account Settings. For more information on use_type, see our  [Help Center article](https://help.lob.com/print-and-mail/building-a-mail-strategy/managing-mail-settings/declaring-mail-use-type).',
)

export type PscUseTypeSchema = typeof PscUseTypeSchema.infer

export const PostcardSchema = type(
  type(type(PostcardBaseSchema).and(GeneratedSchema)).and(FromUsSchema),
).and(
  type({
    id: PscIdSchema,
    front_template_id: type(type('string').and(/^tmpl_[a-zA-Z0-9]+$/))
      .or('null')
      .describe(
        'The unique ID of the HTML template used for the front of the postcard. Only filled out when the request contains a valid postcard template ID.',
      ),
    back_template_id: type(type('string').and(/^tmpl_[a-zA-Z0-9]+$/))
      .or('null')
      .describe(
        'The unique ID of the HTML template used for the back of the postcard. Only filled out when the request contains a valid postcard template ID.',
      ),
    'front_template_version_id?': type(type('string').and(/^vrsn_[a-zA-Z0-9]+$/))
      .or('null')
      .describe(
        'The unique ID of the specific version of the HTML template used for the front of the postcard. Only filled out when the request contains a valid postcard template ID.',
      ),
    'back_template_version_id?': type(type('string').and(/^vrsn_[a-zA-Z0-9]+$/))
      .or('null')
      .describe(
        'The unique ID of the specific version of the HTML template used for the back of the postcard. Only filled out when the request contains a valid postcard template ID.',
      ),
    'tracking_events?': type(type(TrackingEventNormalSchema).array())
      .or('null')
      .describe(
        'An array of tracking_event objects ordered by ascending `time`. Will not be populated for postcards created in test mode.',
      ),
    url: SignedLinkSchema,
    'campaign_id?': CampaignIdSchema,
    'use_type?': PscUseTypeSchema,
    'fsc?': type('boolean').describe(
      'This is in beta. Contact support@lob.com or your account contact to learn more. Not available for `4x6` or `A5` postcard sizes.',
    ),
    'status?': StatusSchema,
    'failure_reason?': type(FailureReasonSchema).or('null'),
    'object?': type("'postcard'").describe('Value is resource type.'),
  }),
)

export type PostcardSchema = typeof PostcardSchema.infer

export const PostcardDeletionSchema = type({
  'id?': PscIdSchema,
  'deleted?': DeletedSchema,
}).describe(
  "Lob uses RESTful HTTP response codes to indicate success or failure of an API request. In general, 2xx indicates success, 4xx indicate an input error, and 5xx indicates an error on Lob's end.",
)

export type PostcardDeletionSchema = typeof PostcardDeletionSchema.infer

export const PostcardEditableSchema = type(
  type(type(PostcardBaseSchema).and(InputToSchema)).and(InputFromUsSchema),
).and(
  type({
    front: PscFrontSchema,
    back: PscBackSchema,
    'billing_group_id?': BillingGroupIdSchema,
    'qr_code?': QrCodeSchema,
    use_type: PscUseTypeSchema,
    'service_request_number?': ServiceRequestNumberSchema,
    'fsc?': type('boolean').describe(
      'This is in beta. Contact support@lob.com or your account contact to learn more. Not available for `4x6` or `A5` postcard sizes.',
    ),
    'print_speed?': PrintSpeedSchema,
    to: 'unknown',
  }),
)

export type PostcardEditableSchema = typeof PostcardEditableSchema.infer

export const ScansSchema = type({ 'ip_location?': 'string', 'scan_date?': 'string' })

export type ScansSchema = typeof ScansSchema.infer

export const QrCodeScansSchema = type({
  'resource_id?': type('string').describe('Unique identifier for each mail piece.'),
  'date_created?': DateCreatedSchema,
  'number_of_scans?': type('number').describe(
    'Number of times the QR Code associated with this mail piece was scanned.',
  ),
  'scans?': type(ScansSchema)
    .array()
    .describe('Detailed scan information associated with each mail piece.'),
})

export type QrCodeScansSchema = typeof QrCodeScansSchema.infer

export const DomainResponseSchema = type({
  'id?': type('string').describe('Unique identifier for a domain.'),
  'domain?': type('string').describe('The registered domain/hostname.'),
  'error_redirect_link?': type('string').describe(
    'URL to redirect customers if a short link is broken or inactive.',
  ),
  'status?': type("'configured' | 'not_configured'").describe(
    'The configuration status of the domain.',
  ),
  'created_at?': type('string').describe('The date and time the domain was created.'),
  'updated_at?': type('string').describe('The date and time the domain was last updated.'),
})

export type DomainResponseSchema = typeof DomainResponseSchema.infer

export const DomainDeleteSchema = type({
  'id?': type('string').describe('Unique identifier for a domain.'),
  'deleted?': type('boolean').describe('Only returned if the domain was successfully deleted.'),
})

export type DomainDeleteSchema = typeof DomainDeleteSchema.infer

export const DomainsResponseSchema = type(ListSchema).and(
  type({ 'data?': type(DomainResponseSchema).array().describe('List of domains.') }),
)

export type DomainsResponseSchema = typeof DomainsResponseSchema.infer

export const DomainSchema = type('string').describe('The registered domain/hostname.')

export type DomainSchema = typeof DomainSchema.infer

export const ErrorRedirectLinkSchema = type('string').describe(
  'URL to redirect customers if a short link is broken or inactive.',
)

export type ErrorRedirectLinkSchema = typeof ErrorRedirectLinkSchema.infer

export const DomainsSchema = type({
  domain: DomainSchema,
  'error_redirect_link?': ErrorRedirectLinkSchema,
})

export type DomainsSchema = typeof DomainsSchema.infer

export const RedirectLinkSchema = type('string').describe('The original target URL.')

export type RedirectLinkSchema = typeof RedirectLinkSchema.infer

export const LinkResponseSchema = type({
  'id?': type('string').describe('Unique identifier prefixed with `lnk_`.'),
  'title?': type('string').describe('The title of the URL.'),
  'domain_id?': type('string').describe('A unique identifier for the registered domain.'),
  'redirect_link?': RedirectLinkSchema,
  'short_link?': type('string').describe('The shortened URL for the associated original URL.'),
  'metadata?': MetadataSchema,
  'created_at?': type('string').describe('The date and time the link was created.'),
  'updated_at?': type('string').describe('The date and time the link was last updated.'),
})

export type LinkResponseSchema = typeof LinkResponseSchema.infer

export const LinkDeleteResponseSchema = type({
  'id?': type('string').describe('Unique identifier for a link.'),
  'deleted?': type('boolean').describe('Only returned if the link was successfully deleted.'),
})

export type LinkDeleteResponseSchema = typeof LinkDeleteResponseSchema.infer

export const LinkUpdateSchema = type({
  'title?': type('string').describe('The title of the URL.'),
  redirect_link: RedirectLinkSchema,
  'metadata?': MetadataSchema,
})

export type LinkUpdateSchema = typeof LinkUpdateSchema.infer

export const LinksResponseSchema = type(ListSchema).and(
  type({ 'data?': type(LinkResponseSchema).array().describe('List of links') }),
)

export type LinksResponseSchema = typeof LinksResponseSchema.infer

export const LinkSingleSchema = type({
  'title?': type('string').describe('The title of the URL.'),
  redirect_link: RedirectLinkSchema,
  'domain?': type('string').describe('The registered domain to be used for the short URL.'),
  'slug?': type('string').describe(
    'The unique path for the shortened URL, if empty a unique path will be used.',
  ),
  'metadata?': MetadataSchema,
})

export type LinkSingleSchema = typeof LinkSingleSchema.infer

export const ResPrfIdSchema = type('string')
  .and(/^res_prf_[a-zA-Z0-9]+$/)
  .describe('Unique identifier prefixed with `res_prf_`.')

export type ResPrfIdSchema = typeof ResPrfIdSchema.infer

export const ResPrfResourceTypeSchema = type("'postcard' | 'letter' | 'self_mailer'").describe(
  'The type of resource to generate a proof for.',
)

export type ResPrfResourceTypeSchema = typeof ResPrfResourceTypeSchema.infer

export const ResPrfStatusSchema = type("'processing' | 'completed' | 'failed'").describe(
  'The processing status of the resource proof.',
)

export type ResPrfStatusSchema = typeof ResPrfStatusSchema.infer

export const IssueEntrySchema = type({
  code: type('string').describe('A machine-readable error code.'),
  message: type('string').describe('A human-readable description of the issue.'),
  'urls?': type('string[]').describe('Relevant URLs for more information.'),
})

export type IssueEntrySchema = typeof IssueEntrySchema.infer

export const ResourceProofBaseSchema = type({
  'template_id?': type('string | null').describe(
    'The template ID associated with the resource proof, if any.',
  ),
  'resource_type?': ResPrfResourceTypeSchema,
  'status?': ResPrfStatusSchema,
  'thumbnails?': type(ThumbnailSchema).array().describe('Thumbnail images of the resource proof.'),
  'url?': type('string | null').describe('A URL to the resource proof PDF.'),
  'errors?': type(IssueEntrySchema).array().describe('Errors encountered during processing.'),
})

export type ResourceProofBaseSchema = typeof ResourceProofBaseSchema.infer

export const ResourceProofSchema = type(ResourceProofBaseSchema).and(
  type({
    id: ResPrfIdSchema,
    date_created: DateCreatedSchema,
    date_modified: DateModifiedSchema,
    object: type('string').describe('Value is resource type.'),
    resource_type: 'unknown',
    status: 'unknown',
    thumbnails: 'unknown',
    errors: 'unknown',
  }),
)

export type ResourceProofSchema = typeof ResourceProofSchema.infer

export const ResourceProofUpdatableSchema = type({
  'template_id?': type('string | null').describe(
    'The template ID to associate with the resource proof.',
  ),
})

export type ResourceProofUpdatableSchema = typeof ResourceProofUpdatableSchema.infer

export const ResourceProofEditableSchema = type(
  type(
    type({
      'template_id?': type('string | null').describe(
        'The template ID to associate with the resource proof.',
      ),
      'resource_type?': type("'postcard'").describe(
        'The type of resource to generate a proof for.',
      ),
      'resource_parameters?': PostcardResourceParametersSchema,
    }),
  ).or(
    type({
      'template_id?': type('string | null').describe(
        'The template ID to associate with the resource proof.',
      ),
      'resource_type?': type("'letter'").describe('The type of resource to generate a proof for.'),
      'resource_parameters?': LetterResourceParametersSchema,
    }),
  ),
).or(
  type({
    'template_id?': type('string | null').describe(
      'The template ID to associate with the resource proof.',
    ),
    'resource_type?': type("'self_mailer'").describe(
      'The type of resource to generate a proof for.',
    ),
    'resource_parameters?': SelfMailerResourceParametersSchema,
  }),
)

export type ResourceProofEditableSchema = typeof ResourceProofEditableSchema.infer

export const SfmIdSchema = type('string')
  .and(/^sfm_[a-zA-Z0-9]+$/)
  .describe('Unique identifier prefixed with `sfm_`.')

export type SfmIdSchema = typeof SfmIdSchema.infer

export const SelfMailerBaseSchema = type(EditableSchema).and(
  type({ 'size?': SelfMailerSizeSchema }),
)

export type SelfMailerBaseSchema = typeof SelfMailerBaseSchema.infer

export const SfmUseTypeSchema = type("'marketing' | 'operational' | null").describe(
  'The use type for each mailpiece. Can be one of marketing, operational, or null. Null use_type is only allowed if an account default use_type is selected in Account Settings. For more information on use_type, see our  [Help Center article](https://help.lob.com/print-and-mail/building-a-mail-strategy/managing-mail-settings/declaring-mail-use-type).',
)

export type SfmUseTypeSchema = typeof SfmUseTypeSchema.infer

export const SelfMailerSchema = type(
  type(type(SelfMailerBaseSchema).and(GeneratedSchema)).and(FromUsSchema),
).and(
  type({
    id: SfmIdSchema,
    'outside_template_id?': type(TmplIdSchema)
      .and('string | null')
      .describe('The unique ID of the HTML template used for the outside of the self mailer.'),
    'inside_template_id?': type(TmplIdSchema)
      .and('string | null')
      .describe('The unique ID of the HTML template used for the inside of the self mailer.'),
    'outside_template_version_id?': type(VrsnIdSchema)
      .and('string | null')
      .describe(
        'The unique ID of the specific version of the HTML template used for the outside of the self mailer.',
      ),
    'inside_template_version_id?': type(VrsnIdSchema)
      .and('string | null')
      .describe(
        'The unique ID of the specific version of the HTML template used for the inside of the self mailer.',
      ),
    'object?': type("'self_mailer'").describe('Value is resource type.'),
    'tracking_events?': type(TrackingEventCertifiedSchema)
      .array()
      .describe(
        'An array of certified tracking events ordered by ascending `time`. Not populated in test mode.',
      ),
    use_type: SfmUseTypeSchema,
    url: SignedLinkSchema,
    'fsc?': type('boolean').describe(
      'This is in beta. Contact support@lob.com or your account contact to learn more. Not available for `11x9_bifold` self-mailer size.',
    ),
    'status?': StatusSchema,
    'campaign_id?': CampaignIdSchema,
    'failure_reason?': type(FailureReasonSchema).or('null'),
  }),
)

export type SelfMailerSchema = typeof SelfMailerSchema.infer

export const SelfMailerDeletionSchema = type({
  'id?': SfmIdSchema,
  'deleted?': DeletedSchema,
}).describe(
  "Lob uses RESTful HTTP response codes to indicate success or failure of an API request. In general, 2xx indicates success, 4xx indicate an input error, and 5xx indicates an error on Lob's end.",
)

export type SelfMailerDeletionSchema = typeof SelfMailerDeletionSchema.infer

export const SelfMailerEditableSchema = type(
  type(type(SelfMailerBaseSchema).and(InputToSchema)).and(InputFromUsSchema),
).and(
  type({
    inside: type(type(type(HtmlStringSchema).or(TmplIdSchema)).or(RemoteFileUrlSchema))
      .or(LocalFilePathSchema)
      .describe(
        'The artwork to use as the inside of your self mailer.\n\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- PDF, PNG, and JPGs must be sized at 6"x18" at 300 DPI, while supplied HTML will be rendered to the specified `size`.\n- Be sure to leave room for address and postage information by following the templates provided here:\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/self_mailers/6x18_sfm_bifold_template.pdf" target="_blank">6x18 bifold template</a>\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/self_mailers/12x9_sfm_bifold_template.pdf" target="_blank">12x9 bifold template</a>\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/self_mailers/17_75x9_trifold_sfm_template.pdf" target="_blank">17.75x9 trifold template</a>\n\n\nSee [here](#section/HTML-Examples) for HTML examples.\n',
      ),
    outside: type(type(type(HtmlStringSchema).or(TmplIdSchema)).or(RemoteFileUrlSchema))
      .or(LocalFilePathSchema)
      .describe(
        'The artwork to use as the outside of your self mailer.\n\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- PDF, PNG, and JPGs must be sized at 6"x18" at 300 DPI, while supplied HTML will be rendered to the specified `size`.\n\nSee [here](#section/HTML-Examples) for HTML examples.\n',
      ),
    'billing_group_id?': BillingGroupIdSchema,
    'qr_code?': QrCodeSchema,
    use_type: SfmUseTypeSchema,
    'service_request_number?': ServiceRequestNumberSchema,
    'fsc?': type('boolean').describe(
      'This is in beta. Contact support@lob.com or your account contact to learn more. Not available for `11x9_bifold` self-mailer size.',
    ),
    'print_speed?': PrintSpeedSchema,
    to: 'unknown',
  }),
)

export type SelfMailerEditableSchema = typeof SelfMailerEditableSchema.infer

export const SnapPackIdSchema = type('string')
  .and(/^ord_[0-9a-f]{26}$/)
  .describe('Unique identifier prefixed with `ord_`.')

export type SnapPackIdSchema = typeof SnapPackIdSchema.infer

export const SnapPackSizeSchema = type("'8.5x11'").describe('Specifies the size of the snap pack.')

export type SnapPackSizeSchema = typeof SnapPackSizeSchema.infer

export const SnapPackBaseSchema = type(EditableSchema).and(type({ 'size?': SnapPackSizeSchema }))

export type SnapPackBaseSchema = typeof SnapPackBaseSchema.infer

export const SnapPackUseTypeSchema = type("'marketing' | 'operational' | null").describe(
  'The use type for each mailpiece. Can be one of marketing, operational, or null. Null use_type is only allowed if an account default use_type is selected in Account Settings. For more information on use_type, see our  [Help Center article](https://help.lob.com/print-and-mail/building-a-mail-strategy/managing-mail-settings/declaring-mail-use-type).',
)

export type SnapPackUseTypeSchema = typeof SnapPackUseTypeSchema.infer

export const SnapPackSchema = type(
  type(type(SnapPackBaseSchema).and(GeneratedSchema)).and(FromUsSchema),
).and(
  type({
    id: SnapPackIdSchema,
    'outside_template_id?': type(TmplIdSchema)
      .and('string | null')
      .describe('The unique ID of the HTML template used for the outside of the snap pack.'),
    'inside_template_id?': type(TmplIdSchema)
      .and('string | null')
      .describe('The unique ID of the HTML template used for the inside of the snap pack.'),
    'outside_template_version_id?': type(VrsnIdSchema)
      .and('string | null')
      .describe(
        'The unique ID of the specific version of the HTML template used for the outside of the snap pack.',
      ),
    'inside_template_version_id?': type(VrsnIdSchema)
      .and('string | null')
      .describe(
        'The unique ID of the specific version of the HTML template used for the inside of the snap pack.',
      ),
    'object?': type("'snap_pack'").describe('Value is resource type.'),
    'tracking_events?': type(TrackingEventNormalSchema)
      .array()
      .describe(
        'An array of tracking events ordered by ascending `time`. Not populated in test mode.',
      ),
    use_type: SnapPackUseTypeSchema,
    url: SignedLinkSchema,
    'fsc?': type('boolean').describe(
      'Contact support@lob.com or your account contact to learn more. Not available for snap_pack currently.',
    ),
    'status?': StatusSchema,
    'campaign_id?': CampaignIdSchema,
    'failure_reason?': type(FailureReasonSchema).or('null'),
    'color?': ColorSchema,
  }),
)

export type SnapPackSchema = typeof SnapPackSchema.infer

export const SnapPackDeletionSchema = type({
  'id?': SnapPackIdSchema,
  'deleted?': DeletedSchema,
}).describe(
  "Lob uses RESTful HTTP response codes to indicate success or failure of an API request. In general, 2xx indicates success, 4xx indicate an input error, and 5xx indicates an error on Lob's end.",
)

export type SnapPackDeletionSchema = typeof SnapPackDeletionSchema.infer

export const SnapPackEditableSchema = type(
  type(type(SnapPackBaseSchema).and(InputToSchema)).and(InputFromUsSchema),
).and(
  type({
    inside: type(type(type(HtmlStringSchema).or(TmplIdSchema)).or(RemoteFileUrlSchema))
      .or(LocalFilePathSchema)
      .describe(
        'The artwork to use as the inside of your snap pack.\n\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- PDF, PNG, and JPGs must be sized at 8.5"x11" at 300 DPI, while supplied HTML will be rendered to the specified `size`.\n- Be sure to leave room for address and postage information by following the template provided here:\n  - <a href="https://s3.us-west-2.amazonaws.com/public.lob.com/assets/8.5x11_Snappack_template_address.pdf" target="_blank">8.5x11 snap pack template</a>\n\n\nSee [here](#section/HTML-Examples) for HTML examples.\n',
      ),
    outside: type(type(type(HtmlStringSchema).or(TmplIdSchema)).or(RemoteFileUrlSchema))
      .or(LocalFilePathSchema)
      .describe(
        'The artwork to use as the outside of your snap pack.\n\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- PDF, PNG, and JPGs must be sized at 6"x18" at 300 DPI, while supplied HTML will be rendered to the specified `size`.\n\nSee [here](#section/HTML-Examples) for HTML examples.\n',
      ),
    'billing_group_id?': BillingGroupIdSchema,
    use_type: SnapPackUseTypeSchema,
    'color?': ColorSchema,
    'qr_code?': QrCodeSchema,
    'print_speed?': PrintSpeedSchema,
    to: 'unknown',
  }),
)

export type SnapPackEditableSchema = typeof SnapPackEditableSchema.infer

export const TemplateHtmlSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 100000 || ctx.mustBe('at most 100000 characters'))
  .describe(
    'An HTML string of less than 100,000 characters to be used as the `published_version` of this template. See [here](#section/HTML-Examples) for guidance on designing HTML templates. Please see endpoint specific documentation for any other product-specific HTML details:\n- [Postcards](#operation/postcard_create) - `front` and `back`\n- [Self Mailers](#operation/self_mailer_create) - `inside` and `outside`\n- [Letters](#operation/letter_create) - `file`\n- [Checks](#operation/check_create) - `check_bottom` and `attachment`\n- [Cards](#operation/card_create) - `front` and `back`\n\nIf there is a syntax error with your variable names within your HTML, then an error will be thrown, e.g. using a `{{#users}}` opening tag without the corresponding closing tag `{{/users}}`.\n',
  )

export type TemplateHtmlSchema = typeof TemplateHtmlSchema.infer

export const EngineSchema = type("'legacy' | 'handlebars' | null").describe(
  "The engine used to combine HTML template with merge variables.\n  * `legacy` - Lob's original engine\n  * `handlebars`\n",
)

export type EngineSchema = typeof EngineSchema.infer

export const TemplateRequiredVarsSchema = type('string[]').describe(
  'An array of required variables to be used in a template. Only available for `handlebars` templates.\n',
)

export type TemplateRequiredVarsSchema = typeof TemplateRequiredVarsSchema.infer

export const TemplateVersionWritableSchema = type({
  'description?': ResourceDescriptionSchema,
  html: TemplateHtmlSchema,
  'engine?': EngineSchema,
  'required_vars?': TemplateRequiredVarsSchema,
})

export type TemplateVersionWritableSchema = typeof TemplateVersionWritableSchema.infer

export const TemplateVersionSchema = type(
  type(TemplateVersionWritableSchema).and(LobBaseSchema),
).and(
  type({
    id: VrsnIdSchema,
    'suggest_json_editor?': type('boolean').describe(
      'Used by frontend, true if the template uses advanced features.\n',
    ),
    'merge_variables?': type({}).describe(
      "Object representing the keys of every merge variable present in the template. It has one key named 'keys', and its value is an array of strings.\n",
    ),
    'object?': type("'version'").describe('Value is resource type.'),
  }),
)

export type TemplateVersionSchema = typeof TemplateVersionSchema.infer

export const TemplateVersionUpdatableSchema = type({
  'description?': ResourceDescriptionSchema,
  'engine?': EngineSchema,
  'required_vars?': TemplateRequiredVarsSchema,
})

export type TemplateVersionUpdatableSchema = typeof TemplateVersionUpdatableSchema.infer

export const TemplateVersionDeletionSchema = type({
  'id?': VrsnIdSchema,
  'deleted?': DeletedSchema,
}).describe(
  "Lob uses RESTful HTTP response codes to indicate success or failure of an API request. In general, 2xx indicates success, 4xx indicate an input error, and 5xx indicates an error on Lob's end.",
)

export type TemplateVersionDeletionSchema = typeof TemplateVersionDeletionSchema.infer

export const TemplateSchema = type({
  'description?': ResourceDescriptionSchema,
  id: TmplIdSchema,
  versions: type(TemplateVersionSchema)
    .array()
    .describe(
      'An array of all non-deleted [version objects](#tag/Template-Versions) associated with the template.',
    ),
  published_version: type(
    type('unknown').describe(
      "The template's currently published version. This version will be used in any Print & Mail API requests that reference the specified template.",
    ),
  ).and(TemplateVersionSchema),
  'object?': type("'template'").describe('Value is resource type.'),
  'metadata?': MetadataSchema,
  'date_created?': DateCreatedSchema,
  'date_modified?': DateModifiedSchema,
  'deleted?': DeletedSchema,
})

export type TemplateSchema = typeof TemplateSchema.infer

export const TemplateUpdateSchema = type({
  'description?': ResourceDescriptionSchema,
  'published_version?': type(
    type('string').describe(
      "The ID of the published version of a template you'd like to update. The published version is the one that will be used in any Print & Mail API requests that reference the specified template. Will err if the referenced `published_version` has been deleted or does not exist.",
    ),
  ).and(VrsnIdSchema),
})

export type TemplateUpdateSchema = typeof TemplateUpdateSchema.infer

export const TemplateDeletionSchema = type({
  'id?': TmplIdSchema,
  'deleted?': DeletedSchema,
}).describe(
  "Lob uses RESTful HTTP response codes to indicate success or failure of an API request. In general, 2xx indicates success, 4xx indicate an input error, and 5xx indicates an error on Lob's end.",
)

export type TemplateDeletionSchema = typeof TemplateDeletionSchema.infer

export const TemplateWritableSchema = type({
  'description?': ResourceDescriptionSchema,
  html: TemplateHtmlSchema,
  'metadata?': MetadataSchema,
  'engine?': EngineSchema,
  'required_vars?': TemplateRequiredVarsSchema,
})

export type TemplateWritableSchema = typeof TemplateWritableSchema.infer

export const UploadUpdatableSchema = type({
  'originalFilename?': type('string').describe(
    'Original filename provided when the upload is created.',
  ),
  'requiredAddressColumnMapping?': RequiredAddressColumnMappingSchema,
  'optionalAddressColumnMapping?': OptionalAddressColumnMappingSchema,
  'metadata?': UploadsMetadataSchema,
  'mergeVariableColumnMapping?': MergeVariableColumnMappingSchema,
})

export type UploadUpdatableSchema = typeof UploadUpdatableSchema.infer

export const UploadFileSchema = type({
  message: "'File uploaded successfully'",
  filename: 'string',
})

export type UploadFileSchema = typeof UploadFileSchema.infer

export const UploadCreateExportSchema = type({
  message: "'Export is processing'",
  exportId: 'string',
})

export type UploadCreateExportSchema = typeof UploadCreateExportSchema.infer

export const ExIdSchema = type('string')
  .and(/^ex_[a-zA-Z0-9]+$/)
  .describe('Unique identifier prefixed with `ex_`.')

export type ExIdSchema = typeof ExIdSchema.infer

export const UsAutocompletionsWritableSchema = type({
  address_prefix: type('string').describe(
    'Only accepts numbers and street names in an alphanumeric format.\n',
  ),
  'city?': type('string').describe(
    'An optional city input used to filter suggestions. Case insensitive and does not match partial abbreviations.\n',
  ),
  'state?': type('string').describe(
    'An optional state input used to filter suggestions. Case insensitive and does not match partial abbreviations.\n',
  ),
  'zip_code?': type('string').describe(
    'An optional ZIP Code input used to filter suggestions. Matches partial entries.\n',
  ),
  'geo_ip_sort?': type('boolean').describe(
    'If `true`, sort suggestions by proximity to the IP set in the `X-Forwarded-For` header.\n',
  ),
})

export type UsAutocompletionsWritableSchema = typeof UsAutocompletionsWritableSchema.infer

export const UsAutoIdSchema = type('string')
  .and(/^us_auto_[a-zA-Z0-9]+$/)
  .describe('Unique identifier prefixed with `us_auto_`.')

export type UsAutoIdSchema = typeof UsAutoIdSchema.infer

export const SuggestionsSchema = type({
  primary_line: type('string').describe(
    'The primary delivery line (usually the street address) of the address.\nCombination of the following applicable `components` (primary number &\nsecondary information may be missing or inaccurate):\n* `primary_number`\n* `street_predirection`\n* `street_name`\n* `street_suffix`\n* `street_postdirection`\n* `secondary_designator`\n* `secondary_number`\n* `pmb_designator`\n* `pmb_number`\n',
  ),
  city: CitySchema,
  state: StateSchema,
  zip_code: type(
    type('unknown').describe(
      'Must be formatted as a US ZIP or ZIP+4 (e.g. `94107`, `941072282`, `94107-2282`).\n',
    ),
  ).and(ZipCodeSchema),
  'object?': type("'us_autocompletion'").describe('Value is resource type.'),
})

export type SuggestionsSchema = typeof SuggestionsSchema.infer

export const UsAutocompletionsSchema = type({
  'id?': UsAutoIdSchema,
  'suggestions?': type(type(SuggestionsSchema).array())
    .and(type('0 <= unknown[] <= 10'))
    .describe('An array of objects representing suggested addresses.\n'),
  'object?': type("'us_autocompletion'").describe('Value is resource type.'),
})

export type UsAutocompletionsSchema = typeof UsAutocompletionsSchema.infer

export const LocationSchema = type({
  latitude: type(
    type('number')
      .atLeast(-3.4028234663852886e38)
      .atMost(3.4028234663852886e38)
      .atLeast(-90)
      .atMost(90),
  )
    .or('null')
    .describe(
      'A positive or negative decimal indicating the geographic latitude of the address, specifying the north-to-south position of a location. This should be input with `longitude` to pinpoint locations on a map.\n',
    ),
  longitude: type(
    type('number')
      .atLeast(-3.4028234663852886e38)
      .atMost(3.4028234663852886e38)
      .atLeast(-180)
      .atMost(180),
  )
    .or('null')
    .describe(
      'A positive or negative decimal indicating the geographic longitude of the address, specifying the north-to-south position of a location. This should be input with `latitude` to pinpoint locations on a map.\n',
    ),
})

export type LocationSchema = typeof LocationSchema.infer

export const ReverseGeocodeIdSchema = type('string')
  .and(/^us_reverse_geocode_[a-zA-Z0-9_]+$/)
  .describe('Unique identifier prefixed with `us_reverse_geocode_`.')

export type ReverseGeocodeIdSchema = typeof ReverseGeocodeIdSchema.infer

export const ComponentsSchema = type({
  zip_code: type('string')
    .and(/^\d{5}$/)
    .describe('The 5-digit ZIP code'),
  zip_code_plus_4: type(type('unknown').describe('A 4-digit ZIP add-on code')).and(
    ZipCodePlus4Schema,
  ),
}).describe(
  'A nested object containing a breakdown of each component of a reverse geocoded response.',
)

export type ComponentsSchema = typeof ComponentsSchema.infer

export const LocationAnalysisSchema = type({
  latitude: type(
    type('number')
      .atLeast(-3.4028234663852886e38)
      .atMost(3.4028234663852886e38)
      .atLeast(-90)
      .atMost(90),
  )
    .or('null')
    .describe(
      'A positive or negative decimal indicating the geographic latitude of the address, specifying the north-to-south position of a location. This should be used with `longitude` to pinpoint locations on a map. Will not be returned for undeliverable addresses or military addresses (state is `AA`, `AE`, or `AP`).\n',
    ),
  longitude: type(
    type('number')
      .atLeast(-3.4028234663852886e38)
      .atMost(3.4028234663852886e38)
      .atLeast(-180)
      .atMost(180),
  )
    .or('null')
    .describe(
      'A positive or negative decimal indicating the geographic longitude of the address, specifying the north-to-south position of a location. This should be used with `latitude` to pinpoint locations on a map. Will not be returned for undeliverable addresses or military addresses (state is `AA`, `AE`, or `AP`).\n',
    ),
  distance: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The distance from the input location to this exact zip code in miles.\n'),
}).describe(
  'A nested object containing a breakdown of the analysis of a reverse geocoded location.',
)

export type LocationAnalysisSchema = typeof LocationAnalysisSchema.infer

export const AddressesSchema = type({
  'components?': ComponentsSchema,
  'location_analysis?': LocationAnalysisSchema,
})

export type AddressesSchema = typeof AddressesSchema.infer

export const ReverseGeocodeSchema = type({
  'id?': ReverseGeocodeIdSchema,
  'addresses?': type(AddressesSchema).array().describe('list of addresses\n'),
  'object?': type("'us_reverse_geocode_lookup'").describe('Value is resource type.'),
})

export type ReverseGeocodeSchema = typeof ReverseGeocodeSchema.infer

export const SingleLineAddressSchema = type({
  address: type('string')
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe(
      'The entire address in one string (e.g., "210 King Street 94107"). _Does not support a recipient and will error when other payload parameters are provided._\n',
    ),
})

export type SingleLineAddressSchema = typeof SingleLineAddressSchema.infer

export const UsVerificationsWritableSchema =
  type(MultipleComponentsSchema).or(SingleLineAddressSchema)

export type UsVerificationsWritableSchema = typeof UsVerificationsWritableSchema.infer

export const Zip5Schema = type({
  zip_code: type('string')
    .and(/^\d{5}$/)
    .describe('A 5-digit ZIP code.'),
})

export type Zip5Schema = typeof Zip5Schema.infer

export const ZipIdSchema = type('string')
  .and(/^us_zip_[a-zA-Z0-9]+$/)
  .describe('Unique identifier prefixed with `us_zip_`.')

export type ZipIdSchema = typeof ZipIdSchema.infer

export const ZipLookupCitySchema = type({
  city: CitySchema,
  state: StateSchema,
  county: CountySchema,
  county_fips: CountyFipsSchema,
  preferred: type('boolean').describe(
    'Indicates whether or not the city is the <a href="https://en.wikipedia.org/wiki/ZIP_Code#ZIP_Codes_and_previous_zoning_lines" target="_blank">USPS default city</a> (preferred city) of a ZIP code. There is only one preferred city per ZIP code, which will always be in position 0 in the array of cities.\n',
  ),
})

export type ZipLookupCitySchema = typeof ZipLookupCitySchema.infer

export const ZipSchema = type(Zip5Schema).and(
  type({
    id: ZipIdSchema,
    cities: type(ZipLookupCitySchema)
      .array()
      .describe(
        'An array of city objects containing valid cities for the `zip_code`. Multiple cities will be returned if more than one city is associated with the input ZIP code.\n',
      ),
    zip_code_type: ZipCodeTypeSchema,
    object: type("'us_zip_lookup'").describe('Value is resource type.'),
  }),
)

export type ZipSchema = typeof ZipSchema.infer

export const PostcardTypesSchema = type(
  "'postcard.created' | 'postcard.rejected' | 'postcard.rendered_pdf' | 'postcard.rendered_thumbnails' | 'postcard.deleted' | 'postcard.delivered' | 'postcard.failed' | 'postcard.mailed' | 'postcard.in_transit' | 'postcard.in_local_area' | 'postcard.international_exit' | 'postcard.processed_for_delivery' | 'postcard.re-routed' | 'postcard.returned_to_sender' | 'postcard.viewed'",
).describe('Unique identifier referring to status of postcard')

export type PostcardTypesSchema = typeof PostcardTypesSchema.infer

export const SelfMailerTypesSchema = type(
  "'self_mailer.created' | 'self_mailer.rejected' | 'self_mailer.rendered_pdf' | 'self_mailer.rendered_thumbnails' | 'self_mailer.deleted' | 'self_mailer.delivered' | 'self_mailer.failed' | 'self_mailer.mailed' | 'self_mailer.in_transit' | 'self_mailer.in_local_area' | 'self_mailer.international_exit' | 'self_mailer.processed_for_delivery' | 'self_mailer.re-routed' | 'self_mailer.returned_to_sender' | 'self_mailer.viewed'",
).describe('Unique identifier referring to status of self mailer')

export type SelfMailerTypesSchema = typeof SelfMailerTypesSchema.infer

export const LetterTypesSchema = type
  .enumerated(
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
  )
  .describe('Unique identifier referring to status of letter')

export type LetterTypesSchema = typeof LetterTypesSchema.infer

export const CheckTypesSchema = type(
  "'check.created' | 'check.rejected' | 'check.rendered_pdf' | 'check.rendered_thumbnails' | 'check.deleted' | 'check.delivered' | 'check.failed' | 'check.mailed' | 'check.in_transit' | 'check.in_local_area' | 'check.international_exit' | 'check.processed_for_delivery' | 'check.re-routed' | 'check.returned_to_sender'",
).describe('Unique identifier referring to status of check')

export type CheckTypesSchema = typeof CheckTypesSchema.infer

export const AddressTypesSchema = type("'address.created' | 'address.deleted'").describe(
  'Unique identifier referring to status of address',
)

export type AddressTypesSchema = typeof AddressTypesSchema.infer

export const BankAccountTypesSchema = type(
  "'bank_account.created' | 'bank_account.deleted' | 'bank_account.verified'",
).describe('Unique identifier referring to status of bank account')

export type BankAccountTypesSchema = typeof BankAccountTypesSchema.infer

export const EventTypeSchema = type({
  id: type(
    type(
      type(type(type(PostcardTypesSchema).or(SelfMailerTypesSchema)).or(LetterTypesSchema)).or(
        CheckTypesSchema,
      ),
    ).or(AddressTypesSchema),
  ).or(BankAccountTypesSchema),
  enabled_for_test: type('boolean').describe(
    'Value is `true` if the event type is enabled in both the test and live environments and `false` if it is only enabled in the live environment.',
  ),
  resource: "'postcards' | 'self mailers' | 'letters' | 'checks' | 'addresses' | 'bank accounts'",
  object: type("'event_type'").describe('Value is resource type.'),
})

export type EventTypeSchema = typeof EventTypeSchema.infer

export const EventsSchema = type({
  id: type('string')
    .and(/^evt_[a-zA-Z0-9_]+$/)
    .describe('Unique identifier prefixed with `evt_`.'),
  body: type({}).describe(
    'The body of the associated resource as they were at the time of the event, i.e. the [postcard object](#operation/postcard_retrieve), [the letter object](#operation/letter_retrieve), [the check object](#operation/check_retrieve), [the address object](#operation/address_retrieve), or [the bank account object](#operation/bank_account_retrieve). For `.deleted` events, the body matches the response for the corresponding delete endpoint for that resource (e.g. the [postcard delete response](#operation/postcard_delete)).',
  ),
  reference_id: type('string').describe('Unique identifier of the related resource for the event.'),
  event_type: EventTypeSchema,
  date_created: DateCreatedSchema,
  object: type("'event'").describe('Value is resource type.'),
})

export type EventsSchema = typeof EventsSchema.infer
