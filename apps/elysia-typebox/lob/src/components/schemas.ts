import { t } from 'elysia'

export const AdrIdSchema = t.String({
  pattern: '^adr_[a-zA-Z0-9]+$',
  description: 'Unique identifier prefixed with `adr_`.',
})

export const AddressFieldsUsSchema = t.Object({
  address_line1: t.String({
    maxLength: 64,
    description: 'The primary number, street name, and directional information.',
  }),
  address_line2: t.Optional(
    t.Union([
      t.String({
        maxLength: 64,
        description: "An optional field containing any information which can't fit into line 1.",
      }),
      t.Null(),
    ]),
  ),
  address_city: t.String({ maxLength: 200 }),
  address_state: t.String({
    pattern: '^[a-zA-Z]{2}$',
    description: '2 letter state short-name code',
  }),
  address_zip: t.String({
    pattern: '^\\d{5}(-\\d{4})?$',
    description: 'Must follow the ZIP format of `12345` or ZIP+4 format of `12345-1234`.\n',
  }),
})

export const ResourceDescriptionSchema = t.Union([
  t.String({
    maxLength: 255,
    description:
      'An internal description that identifies this resource. Must be no longer than 255 characters.\n',
  }),
  t.Null(),
])

export const CompanySchema = t.Union([
  t.String({
    maxLength: 40,
    description:
      'Either `name` or `company` is required, you may also add both. Must be no longer than 40 characters. If both `name` and `company` are provided, they will be printed on two separate lines above the rest of the address. This field can be used for any secondary recipient information which is not part of the actual mailing address (Company Name, Department, Attention Line, etc).\n',
  }),
  t.Null(),
])

export const MetadataSchema = t.Record(t.String(), t.String(), {
  description:
    'Use metadata to store custom information for tagging and labeling back to your internal systems. Must be an object with up to 20 key-value pairs. Keys must be at most 40 characters and values must be at most 500 characters. Neither can contain the characters `"` and `\\`. i.e. \'{"customer_id" : "NEWYORK2015"}\' Nested objects are not supported.  See [Metadata](#section/Metadata) for more information.',
})

export const AddressEditableUsSchema = t.Intersect([
  AddressFieldsUsSchema,
  t.Union([t.Unknown(), t.Unknown()]),
])

export const InlineAddressUsSchema = t.Intersect([AddressEditableUsSchema, t.Object({})])

export const AddressFieldsIntlSchema = t.Object({
  address_line1: t.String({
    maxLength: 200,
    description: 'The primary number, street name, and directional information.',
  }),
  address_line2: t.Optional(
    t.Union([
      t.String({
        maxLength: 200,
        description: "An optional field containing any information which can't fit into line 1.",
      }),
      t.Null(),
    ]),
  ),
  address_city: t.Optional(t.Union([t.String({ maxLength: 200 }), t.Null()])),
  address_state: t.Optional(t.Union([t.String({ maxLength: 200 }), t.Null()])),
  address_zip: t.Optional(
    t.Union([t.String({ maxLength: 40, description: 'Optional postal code.' }), t.Null()]),
  ),
})

export const CountryExtendedSchema = t.UnionEnum(
  [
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
  ],
  {
    description:
      'Must be a 2 letter country short-name code (ISO 3166). Does not accept `US`, `AS`, `PR`, `FM`, `GU`, `MH`, `MP`, `PW`, or `VI`. For these addresses, please use the US verification API. Also does not accept `PS`, which is not currently supported.',
    default: undefined,
  },
)

export const AddressEditableIntlSchema = t.Intersect([
  AddressFieldsIntlSchema,
  t.Union([t.Unknown(), t.Unknown()]),
])

export const InlineAddressIntlSchema = t.Intersect([
  AddressEditableIntlSchema,
  t.Object({}),
  t.Union([t.Unknown(), t.Unknown()]),
])

export const InlineAddressSchema = t.Union([InlineAddressUsSchema, InlineAddressIntlSchema])

export const InputToSchema = t.Object({
  to: t.Optional(
    t.Union([AdrIdSchema, InlineAddressSchema], {
      description:
        'Must either be an address ID or an inline object with correct address parameters. If an object is used, an address will be created, corrected, and standardized for free whenever possible using our US Address Verification engine (if it is a US address), and returned back with an ID. Depending on your <a href="https://dashboard.lob.com/#/settings/editions" target="_blank">Print & Mail Edition</a>, US addresses may also be run through <a href="#tag/National-Change-of-Address">National Change of Address Linkage(NCOALink)</a>. Non-US addresses will be standardized into uppercase only. If a US address used does not meet your account’s <a href="https://dashboard.lob.com/#/settings/account" target="_blank">US Mail strictness setting</a>, the request will fail. <a href="https://help.lob.com/print-and-mail/all-about-addresses" target="_blank">Lob Guide: Verification of Mailing Addresses</a>',
    }),
  ),
})

export const InputFromUsSchema = t.Object({
  from: t.Optional(
    t.Union([AdrIdSchema, InlineAddressUsSchema], {
      description:
        '*Required* if `to` address is international. Must either be an address ID or an inline object with correct address parameters. Must either be an address ID or an inline object with correct address parameters. All addresses will be standardized into uppercase without being modified by verification.',
    }),
  ),
})

export const PostcardSizeSchema = t.UnionEnum(['4x6', '6x9', '6x11'], {
  description:
    'Specifies the size of the postcard. Only `4x6` postcards can be sent to international destinations.\n',
  default: '4x6',
})

export const MergeVariablesSchema = t.Union([
  t.Object(
    {},
    {
      description:
        'You can input a merge variable payload object to your template or QR code redirect URLs to render dynamic content. For example, if you have a template like: `{{variable_name}}`, pass in `{"variable_name": "Harry"}` to render `Harry`. `merge_variables` must be an object. Any type of value is accepted as long as the object is valid JSON; you can use `strings`, `numbers`, `booleans`, `arrays`, `objects`, or `null`. The max length of the object is 25,000 characters. If you call `JSON.stringify` on your object, it can be no longer than 25,000 characters. Your variable names cannot contain any whitespace or any of the following special characters: `!`, `"`, `#`, `%`, `&`, `\'`, `(`, `)`, `*`, `+`, `,`, `/`, `;`, `<`, `=`, `>`, `@`, `[`, `\\`, `]`, `^`, `` ` ``, `{`, `|`, `}`, `~`. More instructions can be found in <a href="https://help.lob.com/print-and-mail/designing-mail-creatives/dynamic-personalization#using-html-and-merge-variables-10" target="_blank">our guide to using html and merge variables</a>. Depending on your <a href="https://dashboard.lob.com/#/settings/account" target="_blank">Merge Variable strictness</a> setting, if you define variables in your HTML but do not pass them here, you will either receive an error or the variable will render as an empty string. These settings only apply on HTML templates and not on QR code redirect URLs.',
    },
  ),
  t.Null(),
])

export const HtmlStringSchema = t.String({
  pattern: '<',
  maxLength: 10000,
  description: 'An HTML string of under 10,000 characters.',
})

export const TmplIdSchema = t.String({
  pattern: '^tmpl_[a-zA-Z0-9]+$',
  description:
    'Unique identifier prefixed with `tmpl_`. ID of a saved [HTML template](#section/HTML-Templates).',
})

export const RemoteFileUrlSchema = t.String({
  pattern: '^https://[-a-zA-Z0-9@:%._+~#=/]{1,256}.(html?|pdf|png|jpg)$',
  description:
    'The location of a remote file. Remote URLs have a 5 MB file size limit and must be downloaded within 40 seconds.\n',
})

export const LocalFilePathSchema = t.String({
  pattern: '^(?!https://)[a-zA-Z0-9@:%._+~#=/]{1,256}.(html?|pdf|png|jpg)$',
  description: 'The path to a local file.',
})

export const PscFrontSchema = t.Union(
  [HtmlStringSchema, TmplIdSchema, RemoteFileUrlSchema, LocalFilePathSchema],
  {
    description:
      'The artwork to use as the front of your postcard.\n\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- PDF, PNG, and JPGs must be sized at 4.25"x6.25", 6.25"x9.25", or 6.25"x11.25" at 300 DPI, while supplied HTML will be rendered to the specified `size`.\n\nSee [here](#section/HTML-Examples) for HTML examples.\n',
  },
)

export const PscBackSchema = t.Union(
  [HtmlStringSchema, TmplIdSchema, RemoteFileUrlSchema, LocalFilePathSchema],
  {
    description:
      'The artwork to use as the back of your postcard.\n\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- PDF, PNG, and JPGs must be sized at 4.25"x6.25", 6.25"x9.25", or 6.25"x11.25" at 300 DPI, while supplied HTML will be rendered to the specified `size`.\n- Be sure to leave room for address and postage information by following the templates provided here:\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/postcards/4x6_postcard.pdf" target="_blank">4x6 template</a>\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/postcards/6x9_postcard.pdf" target="_blank">6x9 template</a>\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/postcards/6x11_postcard.pdf" target="_blank">6x11 template</a>\n\n\nSee [here](#section/HTML-Examples) for HTML examples.\n',
  },
)

export const PostcardResourceParametersSchema = t.Intersect([
  InputToSchema,
  InputFromUsSchema,
  t.Object({
    size: t.Optional(PostcardSizeSchema),
    merge_variables: t.Optional(MergeVariablesSchema),
    front: PscFrontSchema,
    back: PscBackSchema,
  }),
])

export const _0Schema = t.Object(
  {
    template_id: t.Optional(
      t.Union([
        t.String({ description: 'The template ID to associate with the resource proof.' }),
        t.Null(),
      ]),
    ),
    resource_type: t.Optional(
      t.Literal('postcard', { description: 'The type of resource to generate a proof for.' }),
    ),
    resource_parameters: t.Optional(PostcardResourceParametersSchema),
  },
  { title: 'Postcard Resource Proof' },
)

export const InputFromSchema = t.Object({
  from: t.Optional(
    t.Union([AdrIdSchema, InlineAddressSchema], {
      description:
        'Must either be an address ID or an inline object with correct address parameters. Must be a US address unless using a `custom_envelope`. All addresses will be standardized into uppercase without being modified by verification.',
    }),
  ),
})

export const LtrFileSchema = t.Union(
  [
    HtmlStringSchema,
    TmplIdSchema,
    RemoteFileUrlSchema,
    t.String({ pattern: '^(?!https://)[a-zA-Z0-9@:%._+~#=/]{1,256}.(html?|pdf)$' }),
  ],
  {
    description:
      'Notes:\n- HTML merge variables should not include delimiting whitespace.\n- All pages of a supplied PDF file must be sized at 8.5"x11", while supplied HTML will be rendered and trimmed to as many 8.5"x11" pages as necessary.\n- For design specifications, please see our <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/letter_template.pdf" target="_blank">PDF</a> and [HTML](#section/HTML-Examples) templates.\n- If a `custom_envelope` is used, follow <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/letter_custom_envelope.pdf" target="_blank">this template</a>.\n- For domestic destinations, the file limit is 60 pages single-sided or 120 pages double-sided. For international destinations, the file limit is 6 pages single-sided or 12 pages double-sided. PDFs that surpass the file limit will error, while HTML that renders more pages than the file limit will be trimmed.\n- Any letters over 6 pages single-sided or 12 pages double-sided will be placed in a <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/letter_flat_template.pdf" target="_blank">flat envelope</a> instead of the standard double window envelope.\n\nSee <a href="https://lob.com/pricing/print-mail#compare" target="_blank">pricing</a> for extra costs incurred.',
  },
)

export const ColorSchema = t.Boolean({
  description:
    'Set this key to `true` if you would like to print in color. Set to `false` if you would like to print in black and white.',
})

export const DoubleSidedSchema = t.Boolean({
  description:
    'Set this attribute to `true` for double sided printing, or `false` for for single sided printing. Defaults to `true`.',
  default: true,
})

export const AddressPlacementSchema = t.UnionEnum(
  ['top_first_page', 'insert_blank_page', 'bottom_first_page_center', 'bottom_first_page'],
  {
    description:
      'Specifies the location of the address information that will show through the double-window envelope. To see how this will impact your letter design, view our letter template.\nSome values are exclusive to certain customers. Upgrade to the appropriate <a href="https://dashboard.lob.com/#/settings/editions" target="_blank">Print & Mail Edition</a> to gain access.\n  * `top_first_page` - (default) print address information at the top of your provided first page\n  * `insert_blank_page` - insert a blank address page at the beginning of your file (you will be charged for the extra page)\n  * `bottom_first_page_center` - **(exclusive, deprecation planned within a few months)** print address information at the bottom center of your provided first page\n  * `bottom_first_page` - **(exclusive)** print address information at the bottom of your provided first page\n',
    default: 'top_first_page',
  },
)

export const LtrSizeSchema = t.UnionEnum(['us_letter', 'us_legal'], {
  description:
    'Specifies the size of the letter. It accepts two values `us_letter` and `us_legal`. If the [Lob-Version header](#tag/Versioning-and-Changelog) in the request is set to `2024-01-01` and above, the `size` property is automatically included with the default value of `us_letter`, unless explicitly specified.\n\nPlease note that attempting to include the `size` property in the request with the `Lob-Version` header predating to `2024-01-01` will result in an error.\n',
  default: 'us_letter',
})

export const LetterResourceParametersSchema = t.Intersect([
  InputToSchema,
  InputFromSchema,
  t.Object({
    merge_variables: t.Optional(MergeVariablesSchema),
    file: LtrFileSchema,
    color: t.Intersect([ColorSchema, t.Unknown()]),
    double_sided: t.Optional(DoubleSidedSchema),
    address_placement: t.Optional(AddressPlacementSchema),
    size: t.Optional(LtrSizeSchema),
  }),
])

export const _1Schema = t.Object(
  {
    template_id: t.Optional(
      t.Union([
        t.String({ description: 'The template ID to associate with the resource proof.' }),
        t.Null(),
      ]),
    ),
    resource_type: t.Optional(
      t.Literal('letter', { description: 'The type of resource to generate a proof for.' }),
    ),
    resource_parameters: t.Optional(LetterResourceParametersSchema),
  },
  { title: 'Letter Resource Proof' },
)

export const SelfMailerSizeSchema = t.UnionEnum(
  ['6x18_bifold', '11x9_bifold', '12x9_bifold', '17.75x9_trifold'],
  {
    description:
      'Specifies the size of the self mailer. The `17.75x9_trifold` size is in beta. Contact support@lob.com or your account contact to learn more.',
    default: '6x18_bifold',
  },
)

export const SelfMailerResourceParametersSchema = t.Intersect([
  InputToSchema,
  InputFromUsSchema,
  t.Object({
    size: t.Optional(SelfMailerSizeSchema),
    merge_variables: t.Optional(MergeVariablesSchema),
    inside: t.Union([HtmlStringSchema, TmplIdSchema, RemoteFileUrlSchema, LocalFilePathSchema], {
      description:
        'The artwork to use as the inside of your self mailer.\n\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- PDF, PNG, and JPGs must be sized at 6"x18" at 300 DPI, while supplied HTML will be rendered to the specified `size`.\n- Be sure to leave room for address and postage information by following the templates provided here:\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/self_mailers/6x18_sfm_bifold_template.pdf" target="_blank">6x18 bifold template</a>\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/self_mailers/12x9_sfm_bifold_template.pdf" target="_blank">12x9 bifold template</a>\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/self_mailers/17_75x9_trifold_sfm_template.pdf" target="_blank">17.75x9 trifold template</a>\n\n\nSee [here](#section/HTML-Examples) for HTML examples.\n',
    }),
    outside: t.Union([HtmlStringSchema, TmplIdSchema, RemoteFileUrlSchema, LocalFilePathSchema], {
      description:
        'The artwork to use as the outside of your self mailer.\n\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- PDF, PNG, and JPGs must be sized at 6"x18" at 300 DPI, while supplied HTML will be rendered to the specified `size`.\n\nSee [here](#section/HTML-Examples) for HTML examples.\n',
    }),
  }),
])

export const _2Schema = t.Object(
  {
    template_id: t.Optional(
      t.Union([
        t.String({ description: 'The template ID to associate with the resource proof.' }),
        t.Null(),
      ]),
    ),
    resource_type: t.Optional(
      t.Literal('self_mailer', { description: 'The type of resource to generate a proof for.' }),
    ),
    resource_parameters: t.Optional(SelfMailerResourceParametersSchema),
  },
  { title: 'Self Mailer Resource Proof' },
)

export const LobCreditsBalanceSchema = t.Object({
  balance: t.Number({
    example: 1000,
    description: "Account's current balance of Lob Credits. Can be positive, negative, or zero.",
  }),
})

export const DateFilterSchema = t.Record(t.String(), t.String(), {
  description:
    'Filter by ISO-8601 date or datetime, e.g. `{ "gt": "2012-01-01", "lt": "2012-01-31T12:34:56Z" }` where `gt` is >, `lt` is <, `gte` is ≥, and `lte` is ≤.',
})

export const FailureStatusCodeSchema = t.UnionEnum([401, 403, 404, 413, 422, 429, 500], {
  description:
    'A conventional HTTP status code:\n  * `401` - Authorization error with your API key or account\n  * `403` - Forbidden error with your API key or account\n  * `404` - The requested item does not exist\n  * `413` - Payload too large\n  * `422` - The query or body parameters did not pass validation\n  * `429` - Too many requests have been sent with an API key in a given amount of time\n  * `500` - An internal server error occurred, please contact support@lob.com\n',
  default: undefined,
})

export const ErrorSchema = t.Object(
  {
    error: t.Object({
      message: t.String({
        example: 'Rate limit exceeded. Please wait 5 seconds and try your request again.',
        description: 'A human-readable message with more details about the error',
      }),
      status_code: FailureStatusCodeSchema,
      code: t.UnionEnum(
        [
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
        ],
        {
          description:
            'A pre-defined string identifying an error. Error codes fall into three categories:\n\n**GENERIC**\n* `bad_request` - 422: an invalid request was made. See error message for details.\n* `conflict` - 409/422: this operation would leave data in a conflicted state.\n* `feature_limit_reached` - 403: the account has reached its resource limit and requires upgrading to add more.\n* `internal_server_error` - 500: an error has occured on Lob\'s servers. Please try request again.\n* `invalid` - 422: an invalid request was made. See error message for details.\n* `not_deletable` - 422: an attempt was made to delete a resource, but the resource cannot be deleted.\n* `not_found` - 404: the requested resource was not found.\n* `request_timeout` - 408: the request took too long. Please try again.\n* `service_unavailable` - 503: the Lob servers are temporarily unavailable. Please try agian.\n* `unrecognized_endpoint` - 404: the requested endpoint doesn\'t exist.\n* `unsupported_lob_version` - 422: an unsupported Lob API version was requested.\n\n**ADVANCED**\n* `address_length_exceeds_limit` - 422: the sum of to.address_line1 and to.address_line2 cannot surpass 50 characters.\n* `bank_account_already_verified` - 422: the bank account has already been verified.\n* `bank_error` - 422: there\'s an issue with the bank account.\n* `billing_address_required` - 403: in order to create a live mail piece, your account needs to set up a billing address.\n* `custom_envelope_inventory_depleted` - 422: custom envelope inventory is depleted, and more will need to be ordered.\n* `deleted_bank_account` - 404: checks cannot be created with a deleted bank account.\n* `failed_deliverability_strictness` - 422: the `to` address doesn\'t meet strictness requirements. See <a href="https://dashboard.lob.com/#/settings/account" target="_blank">Account Settings</a> to configure strictness.\n* `file_pages_below_min` - 422: not enough pages.\n* `file_pages_exceed_max` - 422: too many pages.\n* `file_size_exceeds_limit` - 422: the file size is too large. See description for details.\n* `foreign_return_address` - 422: the `from` address must be a US address.\n* `inconsistent_page_dimensions` - 422: all pages of the input file must have the same dimensions.\n* `invalid_bank_account` - 422: the provided bank routing number is invalid.\n* `invalid_bank_account_verification` - 422: verification amounts do not match.\n* `invalid_check_international` - 422: checks cannot be sent internationally.\n* `invalid_country_covid` - 422: the postal service in the specified country is currently unable to process the request due to COVID-19 restrictions.\n* `invalid_file` - 422: the file is invalid.\n* `invalid_file_dimensions` - 422: file dimensions are incorrect for the selected mail type.\n* `invalid_file_download_time` - 422: file download from remote server took too long.\n* `invalid_file_url` - 422: the file URL when creating a resource is invalid.\n* `invalid_image_dpi` - 422: DPI must be at least 300.\n* `invalid_international_feature` - 422: the specified product cannot be sent to the destination.\n* `invalid_perforation_return_envelope` - 422: both `return_envelope` and `perforation` must be used together.\n* `invalid_template_html` - 422: the provided HTML is invalid.\n* `mail_use_type_can_not_be_null` - 422: use_type must be one of "marketing" or "operational". Alternatively, an admin can set the account default use type in Account Settings.\n* `merge_variable_required` - 422: a required merge variable is missing.\n* `merge_variable_whitespace` - 422: merge variable names cannot contain whitespace.\n* `payment_method_unverified` - 401: you must have a verified bank account or credit card to submit live requests.\n* `pdf_encrypted` - 422: an encrypted PDF was provided.\n* `special_characters_restricted` - 422: cannot use special characters for merge variable names.\n* `unembedded_fonts` - 422: the provided PDF contains non-standard unembedded fonts. See description for details.\n\n**AUTHENTICATION**\n* `email_required` - 401: account must have a verified email address before creating live resources.\n* `invalid_api_key` - 401/403: the API key is invalid.\n* `publishable_key_not_allowed` - 403: the requested operation needs a secret key, not a publishable key. See [API Keys](#section/API-Keys) for more information.\n* `rate_limit_exceeded` - 429: requests were sent too quickly and must be slowed down.\n* `unauthorized` - 401: the request isn\'t authorized.\n* `unauthorized_token` - 401: token isn\'t authorized.\n',
          default: undefined,
        },
      ),
    }),
  },
  {
    description:
      "Lob uses RESTful HTTP response codes to indicate success or failure of an API request. In general, 2xx indicates success, 4xx indicate an input error, and 5xx indicates an error on Lob's end.",
  },
)

export const ObjectSchema = t.String({ description: 'Value is resource type.' })

export const CountSchema = t.Integer({
  maximum: 9007199254740991,
  description: 'number of resources in a set',
})

export const ListSchema = t.Object(
  {
    object: t.Optional(ObjectSchema),
    next_url: t.Optional(
      t.Union([t.String({ description: 'Url of next page of items in list.' }), t.Null()]),
    ),
    previous_url: t.Optional(
      t.Union([t.String({ description: 'Url of previous page of items in list.' }), t.Null()]),
    ),
    count: t.Optional(CountSchema),
    total_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Indicates the total number of records. Provided when the request specifies an "include" query parameter',
      }),
    ),
  },
  { description: 'Multiple items returned in order' },
)

export const DateCreatedSchema = t.Date({
  description: 'A timestamp in ISO 8601 format of the date the resource was created.',
})

export const DateModifiedSchema = t.Date({
  description: 'A timestamp in ISO 8601 format of the date the resource was last modified.',
})

export const DeletedSchema = t.Boolean({
  description: 'Only returned if the resource has been successfully deleted.',
})

export const LobBaseSchema = t.Object({
  date_created: DateCreatedSchema,
  date_modified: DateModifiedSchema,
  deleted: t.Optional(DeletedSchema),
  object: ObjectSchema,
})

export const AddressUsSchema = t.Intersect([
  LobBaseSchema,
  t.Union([t.Unknown(), t.Unknown()], {
    example: {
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
  }),
])

export const AddressIntlSchema = t.Intersect([
  LobBaseSchema,
  t.Union([t.Unknown(), t.Unknown()], {
    example: {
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
  }),
])

export const AddressSchema = t.Union([AddressUsSchema, AddressIntlSchema])

export const AddressEditableSchema = t.Union([AddressEditableUsSchema, AddressEditableIntlSchema])

export const AddressDeletionSchema = t.Object(
  { id: t.Optional(AdrIdSchema), deleted: t.Optional(DeletedSchema) },
  {
    description:
      "Lob uses RESTful HTTP response codes to indicate success or failure of an API request. In general, 2xx indicates success, 4xx indicate an input error, and 5xx indicates an error on Lob's end.",
  },
)

export const BankIdNoDescriptionSchema = t.String({ pattern: '^bank_[a-zA-Z0-9]+$' })

export const BankIdSchema = t.Intersect([
  BankIdNoDescriptionSchema,
  t.String({ description: 'Unique identifier prefixed with `bank_`.' }),
])

export const CentsSchema = t.Integer({ minimum: 1, maximum: 100 })

export const BankAccountVerifySchema = t.Union([
  t.Object(
    {
      amounts: t.Array(CentsSchema, {
        minItems: 2,
        maxItems: 2,
        description:
          'In live mode, an array containing the two microdeposit amounts (in cents) placed in the bank account. In test mode, no microdeposits will be placed, so any two integers between `1` and `100` will work.',
      }),
    },
    { additionalProperties: false, title: 'BankAccountVerifyAmounts' },
  ),
  t.Object(
    {
      descriptor_code: t.String({
        pattern: '^[Ss][Mm][A-Za-z0-9]{4}$',
        minLength: 6,
        maxLength: 6,
        description:
          'The 6-character code (beginning with `SM`) found in the statement descriptor of the $0.01 microdeposit placed in the bank account.',
      }),
    },
    { additionalProperties: false, title: 'BankAccountVerifyDescriptorCode' },
  ),
])

export const BankAccountBaseSchema = t.Object({
  description: t.Optional(ResourceDescriptionSchema),
  routing_number: t.String({
    minLength: 9,
    maxLength: 9,
    description:
      'Must be a <a href="https://www.frbservices.org/index.html" target="_blank">valid US routing number</a>.',
  }),
  account_number: t.String({ maxLength: 17 }),
  account_type: t.UnionEnum(['company', 'individual'], {
    description: 'The type of entity that holds the account.',
    default: undefined,
  }),
  signatory: t.String({
    maxLength: 30,
    description:
      'The signatory associated with your account. This name will be printed on checks created with this bank account. If you prefer to use a custom signature image on your checks instead, please create your bank account from the <a href="https://dashboard.lob.com/#/login" target="_blank">Dashboard</a>.',
  }),
  check_template: t.Optional(
    t.UnionEnum(['common', 'jpm'], {
      description:
        'The check template used for printing. The defualt value is `common`. If you bank with JP Morgan Chase and wish to use Positive Pay use the `jpm` template. `jpm` requires additional information to be provided.',
      default: undefined,
    }),
  ),
  fractional_routing_number: t.Optional(
    t.String({
      description:
        'The fractional routing number for your home bank account. Required for the `jpm` check template only. Please contact a bank representative if you do not know the fractional routing number associated with your home bank institution.',
    }),
  ),
  city: t.Optional(
    t.String({
      description:
        'The city associated with your home bank account. Required for the `jpm` check template only. Please contact a bank representative if you do not know the city associated with your home bank institution.',
    }),
  ),
  state: t.Optional(
    t.String({
      description:
        'The state associated with your home bank account. Required for the `jpm` check template only. Please contact a bank representative if you do not know the state associated with your home bank institution.',
    }),
  ),
  zipcode: t.Optional(
    t.String({
      description:
        'The zipcode associated with your home bank account. Required for the `jpm` check template only. Please contact a bank representative if you do not know the zipcode associated with your home bank institution.',
    }),
  ),
  metadata: t.Optional(MetadataSchema),
})

export const SignedLinkSchema = t.String({
  pattern:
    "^https://lob-assets.com/(letters|postcards|bank-accounts|checks|self-mailers|cards|order-creatives)/([a-z]{3,4}_[a-z0-9]{15,16}|[a-z]{3}_[a-z0-9]{26}_[a-z]{4}_[a-z0-9]{26})('|_signature)(.pdf|_thumb_[a-z]+_[0-9]+.png|.png)?(version=[a-z0-9]*&)expires=[0-9]{10}&signature=[a-zA-Z0-9-_]+",
  description:
    'A [signed link](#section/Asset-URLs) served over HTTPS. The link returned will expire in 30 days to prevent mis-sharing. Each time a GET request is initiated, a new signed URL will be generated.',
})

export const BankAccountSchema = t.Intersect(
  [
    BankAccountBaseSchema,
    LobBaseSchema,
    t.Object({
      id: BankIdSchema,
      signature_url: t.Optional(
        t.Intersect([
          t.Union([
            t.String({
              description: 'A [signed link](#section/Asset-URLs) to the signature image.',
            }),
            t.Null(),
          ]),
          SignedLinkSchema,
        ]),
      ),
      bank_name: t.Optional(
        t.String({
          description:
            'The name of the bank based on the provided routing number, e.g. `JPMORGAN CHASE BANK`.',
        }),
      ),
      verified: t.Optional(
        t.Boolean({
          description:
            'A bank account must be verified before a check can be created. More info [here](#operation/bank_account_verify).',
          default: false,
        }),
      ),
      microdeposit_type: t.Optional(
        t.Union([
          t.UnionEnum(['amounts', 'descriptor_code'], {
            description:
              'The type of microdeposit verification required for this bank account. Always present when `verified` is `false`; `null` once the account is verified. Use this value to determine which field to submit to `POST /v1/bank_accounts/:id/verify`: `amounts` (an array of two integers) or `descriptor_code` (the 6-character code from the bank statement).',
            default: undefined,
          }),
          t.Null(),
        ]),
      ),
      object: t.Optional(
        t.Literal('bank_account', {
          description: 'Value is resource type.',
          default: 'bank_account',
        }),
      ),
    }),
  ],
  {
    example: {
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
  },
)

export const BankDeletionSchema = t.Object(
  { id: t.Optional(BankIdSchema), deleted: t.Optional(DeletedSchema) },
  {
    description:
      "Lob uses RESTful HTTP response codes to indicate success or failure of an API request. In general, 2xx indicates success, 4xx indicate an input error, and 5xx indicates an error on Lob's end.",
  },
)

export const BgIdSchema = t.String({
  pattern: '^bg_[a-zA-Z0-9]+$',
  description: 'Unique identifier prefixed with `bg_`.',
})

export const BgDescriptionSchema = t.String({
  maxLength: 255,
  description: 'Description of the billing group.',
})

export const NameSchema = t.String({ maxLength: 255, description: 'Name of the billing group.' })

export const BillingGroupBaseSchema = t.Object({
  description: t.Optional(BgDescriptionSchema),
  name: t.Optional(NameSchema),
})

export const BillingGroupSchema = t.Intersect([
  BillingGroupBaseSchema,
  t.Object({
    id: t.Optional(BgIdSchema),
    date_created: t.Optional(DateCreatedSchema),
    date_modified: t.Optional(DateModifiedSchema),
    object: t.Optional(
      t.Literal('billing_group', {
        description: 'Value is resource type.',
        default: 'billing_group',
      }),
    ),
  }),
])

export const BillingGroupEditableSchema = t.Intersect([BillingGroupBaseSchema, t.Unknown()])

export const BookletIdSchema = t.String({
  pattern: '^ord_[0-9a-f]{26}$',
  description: 'Unique identifier prefixed with `ord_`.',
})

export const EvntIdSchema = t.String({
  pattern: '^evnt_[a-zA-Z0-9]+$',
  description: 'Unique identifier prefixed with `evnt_`.',
})

export const TrackingEventBaseSchema = t.Object(
  {
    id: EvntIdSchema,
    time: t.Optional(
      t.Date({
        description: 'A timestamp in ISO 8601 format of the date USPS registered the event.',
      }),
    ),
    date_created: DateCreatedSchema,
    date_modified: DateModifiedSchema,
    object: t.Intersect([ObjectSchema, t.Literal('tracking_event', { default: 'tracking_event' })]),
  },
  {
    description:
      'As mail pieces travel through the mail stream, USPS scans their unique barcodes, and Lob processes these mail scans to generate tracking events.',
  },
)

export const TrackingEventNormalSchema = t.Intersect([
  TrackingEventBaseSchema,
  t.Object({
    type: t.Literal('normal', {
      description: 'non-Certified postcards, self mailers, letters, checks and snap packs',
    }),
    name: t.UnionEnum(
      [
        'Mailed',
        'In Transit',
        'In Local Area',
        'Processed for Delivery',
        'Delivered',
        'Re-Routed',
        'Returned to Sender',
        'International Exit',
      ],
      {
        description:
          'Name of tracking event (for normal postcards, self mailers, letters, checks and snap packs):\n\n  * `Mailed` - The mailpiece has been handed off to and accepted by USPS\n    and is en route. <a href="https://help.lob.com/print-and-mail/getting-data-and-results/tracking-your-mail#mailed-tracking-events-4" target="_blank">More about\n    Mailed.</a>\n    Note this data is only available in Enterprise editions of\n    Lob. <a href="https://lob.com/support/contact#contact" target="_blank">Contact Sales</a> if\n    you want access to this feature.\n\n  * `In Transit` - The mailpiece is being processed at the entry/origin facility.\n\n  * `In Local Area` - The mailpiece is being processed at the destination facility.\n\n  * `Processed for Delivery` - The mailpiece has been greenlit for\n    delivery at the recipient\'s nearest postal facility. The mailpiece\n    should reach the mailbox within 1 business day of this tracking\n    event.\n\n  * `Delivered` - The mail piece has been delivered to \n    the recipient’s address. The final scan is generated when the mail \n    carrier\'s GPS unit leaves the delivery area.\n\n  * `Re-Routed` - The mailpiece is re-routed due to recipient change of\n    address, address errors, or USPS relabeling of barcode/ID tag\n    area.\n\n  * `Returned to Sender` - The mailpiece is being returned to sender due\n    to barcode, ID tag area, or address errors.\n  \n  * `International Exit` - The mail piece has been processed to \n    ship to a destination abroad. This is typically the last \n    scan a US-originated international mail piece will receive \n    from the USPS.\n\n<a href="https://help.lob.com/print-and-mail/getting-data-and-results/tracking-your-mail#mailed-tracking-events-4" target="_blank">More about tracking</a>\n',
        default: undefined,
      },
    ),
    details: t.Optional(
      t.Union([t.Null({ description: 'Will be `null` for `type=normal` events' }), t.Null()]),
    ),
    location: t.Optional(
      t.Union([
        t.String({
          description: 'The zip code in which the scan event occurred. Null for `Mailed` events.\n',
        }),
        t.Null(),
      ]),
    ),
  }),
])

export const SendDateSchema = t.Union([t.Unknown(), t.Unknown()], {
  description:
    'A timestamp in ISO 8601 format which specifies a date after the current time and up to 180 days in the future to send the letter off for production. Setting a send date overrides the default [cancellation window](#section/Cancellation-Windows) applied to the mailpiece. Until the `send_date` has passed, the mailpiece can be canceled. If a date in the format `2017-11-01` is passed, it will evaluate to midnight UTC of that date (`2017-11-01T00:00:00.000Z`). If a datetime is passed, that exact time will be used. A `send_date` passed with no time zone will default to UTC, while a `send_date` passed with a time zone will be converted to UTC.',
})

export const MailTypeSchema = t.UnionEnum(['usps_first_class', 'usps_standard'], {
  description:
    'A string designating the mail postage type:\n* `usps_first_class` - (default)\n* `usps_standard` - a <a href="https://lob.com/pricing/print-mail#compare" target="_blank">cheaper option</a> which is\nless predictable and takes longer to deliver. `usps_standard` cannot be used with `4x6`\npostcards or for any postcards sent outside of the United States.\n',
  default: 'usps_first_class',
})

export const ThumbnailSchema = t.Object({
  small: t.Optional(SignedLinkSchema),
  medium: t.Optional(SignedLinkSchema),
  large: t.Optional(SignedLinkSchema),
})

export const ExpectedDeliveryDateSchema = t.Date({
  description:
    "A date in YYYY-MM-DD format of the mailpiece's expected delivery date based on its `send_date`.",
})

export const GeneratedSchema = t.Object({
  to: AddressSchema,
  carrier: t.Literal('USPS', { default: 'USPS' }),
  thumbnails: t.Optional(t.Array(ThumbnailSchema)),
  expected_delivery_date: t.Optional(ExpectedDeliveryDateSchema),
  date_created: t.Optional(DateCreatedSchema),
  date_modified: t.Optional(DateModifiedSchema),
  deleted: t.Optional(DeletedSchema),
})

export const FromSchema = t.Object({ from: t.Optional(AddressSchema) })

export const VrsnIdSchema = t.String({
  pattern: '^vrsn_[a-zA-Z0-9]+$',
  description: 'Unique identifier prefixed with `vrsn_`.',
})

export const CampaignIdSchema = t.Union([
  t.String({
    pattern: '^(cmp|camp)_[a-zA-Z0-9]+$',
    title: 'campaign_id',
    description:
      'Denotes resources created by the provided campaign id, prefixed with `cmp_`. In the case of snap packs, booklets, and letters with size `us_legal`, however, the campaign id is prefixed with `camp_` instead of `cmp_`.',
  }),
  t.Null(),
])

export const BookletUseTypeSchema = t.Union([
  t.Union([t.Literal('marketing'), t.Literal('operational'), t.Null()], {
    description:
      'The use type for each mailpiece. Can be one of marketing, operational, or null. Null use_type is only allowed if an account default use_type is selected in Account Settings. For more information on use_type, see our  [Help Center article](https://help.lob.com/print-and-mail/building-a-mail-strategy/managing-mail-settings/declaring-mail-use-type).',
  }),
  t.Null(),
])

export const BookletSizeSchema = t.Literal('8.375x5.375', {
  description: 'Specifies the size of the booklet.\n',
  default: '8.375x5.375',
})

export const BookletPagesSchema = t.Integer({
  maximum: 9007199254740991,
  description:
    'Pages specifies the total number of pages in a booklet, where four pages make up one sheet. Pages must always be in increments of four to maintain booklet integrity. For a booklet with dimensions of 8.375x5.375 inches, we allow for 8, 12, 16, 20, 24, 28, or 32 pages.',
})

export const StatusSchema = t.UnionEnum(['processed', 'rendered', 'failed'], {
  description:
    'A string describing the PDF render status:\n* `processed` - the rendering process is currently in progress.\n* `rendered` - a PDF has been successfully rendered of the mailpiece.\n* `failed` - one or more issues has caused the rendering process to fail.\n',
  default: undefined,
})

export const BookletSourceMaterialSchema = t.Literal('60# Gloss Text', {
  description:
    "Defines the material used to create the mail piece, specifically for booklets.  This property is directly tied to the size of the booklet, ensuring that the appropriate material is selected based on the booklet's dimensions. For booklets with `size` equal to `8.375x5.375` inches, the default source material is `60# Gloss Text`.",
  default: '60# Gloss Text',
})

export const FailureReasonErrorSchema = t.Object(
  {
    url: t.Optional(t.Union([t.String({ description: 'Failed URL of asset' }), t.Null()])),
    host: t.Optional(t.Union([t.String({ description: 'URL host' }), t.Null()])),
    path: t.Optional(t.Union([t.String({ description: 'URL path' }), t.Null()])),
    protocol: t.Optional(t.Union([t.String({ description: 'Network protocol' }), t.Null()])),
    remediation: t.Optional(
      t.Union([t.String({ description: 'Instructions on how to resolve the error' }), t.Null()]),
    ),
    error_type: t.Optional(
      t.Union([
        t.String({ description: 'HTTP response status code message or service defined error' }),
        t.Null(),
      ]),
    ),
    status_code: t.Optional(
      t.Union([
        t.Number({ description: 'HTTP response status codes if the error is asset related' }),
        t.Null(),
      ]),
    ),
  },
  { description: 'Failure error details' },
)

export const FailureReasonSchema = t.Object(
  {
    remediation: t.Optional(t.String({ description: 'Instructions on how to resolve the error' })),
    failure_reason: t.Optional(t.String({ description: 'Reason failure occurred' })),
    errors: t.Optional(t.Union([t.Array(FailureReasonErrorSchema), t.Null()])),
  },
  { description: 'An object describing the reason for failure if the resource failed to render.' },
)

export const BookletGeneratedBaseSchema = t.Intersect([
  GeneratedSchema,
  FromSchema,
  t.Object({
    url: t.Optional(SignedLinkSchema),
    id: BookletIdSchema,
    template_id: t.Optional(t.Intersect([t.Unknown(), TmplIdSchema])),
    template_version_id: t.Optional(
      t.Intersect([
        t.String({
          description:
            'The unique ID of the specific version of the HTML template used for the booklet.',
        }),
        VrsnIdSchema,
      ]),
    ),
    campaign_id: t.Optional(CampaignIdSchema),
    use_type: BookletUseTypeSchema,
    size: t.Optional(BookletSizeSchema),
    pages: t.Optional(BookletPagesSchema),
    fsc: t.Optional(
      t.Boolean({
        description:
          'This is in beta. Contact support@lob.com or your account contact to learn more.',
        default: false,
      }),
    ),
    status: t.Optional(StatusSchema),
    source_material: t.Optional(BookletSourceMaterialSchema),
    failure_reason: t.Optional(t.Union([FailureReasonSchema, t.Null()])),
    object: t.Optional(
      t.Literal('booklet', { description: 'Value is resource type.', default: 'booklet' }),
    ),
  }),
])

export const BookletSchema = t.Intersect([
  t.Object({
    tracking_events: t.Optional(
      t.Array(TrackingEventNormalSchema, {
        description: 'An array of tracking events ordered by ascending `time`.',
      }),
    ),
    description: t.Optional(ResourceDescriptionSchema),
    metadata: t.Optional(MetadataSchema),
    merge_variables: t.Optional(MergeVariablesSchema),
    send_date: t.Optional(SendDateSchema),
    mail_type: t.Optional(MailTypeSchema),
  }),
  BookletGeneratedBaseSchema,
])

export const BookletDeletionSchema = t.Object(
  { id: t.Optional(BookletIdSchema), deleted: t.Optional(DeletedSchema) },
  {
    description:
      "Lob uses RESTful HTTP response codes to indicate success or failure of an API request. In general, 2xx indicates success, 4xx indicate an input error, and 5xx indicates an error on Lob's end.",
  },
)

export const PrintSpeedSchema = t.Union([
  t.Literal('core', {
    description:
      'A string designating the mail speed type:\n* `core` - 2 production business days\n',
    default: 'core',
  }),
  t.Null(),
])

export const EditableSchema = t.Object({
  description: t.Optional(ResourceDescriptionSchema),
  metadata: t.Optional(MetadataSchema),
  mail_type: t.Optional(MailTypeSchema),
  merge_variables: t.Optional(MergeVariablesSchema),
  send_date: t.Optional(SendDateSchema),
  print_speed: t.Optional(PrintSpeedSchema),
})

export const BookletFileSchema = t.Union(
  [
    HtmlStringSchema,
    TmplIdSchema,
    RemoteFileUrlSchema,
    t.String({ pattern: '^(?!https://)[a-zA-Z0-9@:%._+~#=/]{1,256}.(html?|pdf)$' }),
  ],
  {
    description:
      'Notes:\n- HTML merge variables should not include delimiting whitespace.\n- All pages of a supplied PDF file must be sized per the `size` attribute, while supplied HTML will be rendered and trimmed to as many `size` pages as necessary.\n- For design specifications, please see our <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/letter_template.pdf" target="_blank">PDF</a> and [HTML](#section/HTML-Examples) templates.\nSee <a href="https://lob.com/pricing/print-mail#compare" target="_blank">pricing</a> for extra costs incurred.',
  },
)

export const BillingGroupIdSchema = t.String({
  description:
    'An optional string with the billing group ID to tag your usage with. Is used for billing purposes. Requires special activation to use. See <a href="#tag/Billing-Groups">Billing Group API</a> for more information.',
})

export const QrCodeSchema = t.Object(
  {
    position: t.Literal('relative', {
      description:
        "Sets how a QR code is being positioned in the document. Together with this, you should provide one of 'top' or 'bottom', and one of 'left' or 'right'.",
    }),
    top: t.Optional(
      t.Number({
        description:
          'Vertical distance (in inches) to place QR code from the top. Only allowed if "bottom" isn\'t provided.',
      }),
    ),
    right: t.Optional(
      t.Number({
        description:
          'Horizontal distance (in inches) to place QR code from the right. Only allowed if "left" isn\'t provided.',
      }),
    ),
    left: t.Optional(
      t.Number({
        description:
          'Horizontal distance (in inches) to place QR code from the left. Only allowed if "right" isn\'t provided.',
      }),
    ),
    bottom: t.Optional(
      t.Number({
        description:
          'Vertical distance (in inches) to place QR code from the bottom. Only allowed if "top" isn\'t provided.',
      }),
    ),
    redirect_url: t.String({
      description:
        'The url to redirect the user when a QR code is scanned. The URL can be a literal URL, a template URL containing merge variables, or consist entirely of merge variables. For example, `https://www.example.com` or `https://www.example.com?q={{name}}` or `{{name}}`, respectively. When a merge variable exists in the URL, it is replaced with data from merge_variables. If the variable does not exist, then nothing with be replaced and the destination URL will be the same as the input URL. More details on merge variables can be found in <a href="https://help.lob.com/print-and-mail/designing-mail-creatives/adding-qr-codes#destination-url-and-redirects" target="_blank">our help center</a>.',
    }),
    width: t.Number({
      description:
        'The size (in inches) of the QR code with a minimum of 1 inch. All QR codes are generated as a square.',
    }),
    pages: t.Optional(
      t.String({
        description:
          'Specify the pages where the QR code should be stamped in a comma separated format. Your QR code can be printed in the same position on multiple pages. For postcards, the values should either be "front", "back" (for either front or back) or "front,back" (for the QR code to be printed on both sides). For self-mailers and snap packs, the values should either be "inside", "outside" (for either inside or outside) or "inside,outside" (for the QR code to be printed on both sides). For letters and booklets, the values can be specific page numbers ("1", "3"), page number ranges such as "1-3", or a comma separated combination of both ("1,3,5-7").',
      }),
    ),
    logo: t.Optional(
      t.Object(
        {
          url: t.Optional(
            t.String({
              pattern: '^https://[-a-zA-Z0-9@:%._+~#=/]{1,256}.(png|jpe?g)$',
              description:
                'The public URL of the logo image to be retrieved and placed over the center of the QR code.',
            }),
          ),
        },
        {
          description:
            'Allows specifying a logo to be placed over the center of the QR code.  Logos must be in PNG or JPEG format and have a maximum file size of 1 MB.',
        },
      ),
    ),
    style: t.Optional(
      t.Object(
        {
          background_color: t.Optional(
            t.String({
              pattern: '^#[A-Fa-f0-9]{6}$',
              description:
                'The background color of the QR code in hexadecimal format. For example, `#000000` is black and `#FFFFFF` is white.',
            }),
          ),
          foreground_color: t.Optional(
            t.String({
              pattern: '^#[A-Fa-f0-9]{6}$',
              description:
                'The foreground color of the QR code in hexadecimal format. For example, `#000000` is black and `#FFFFFF` is white.',
            }),
          ),
        },
        { description: 'Customizes the appearance of the QR code.' },
      ),
    ),
  },
  { description: 'Customize and place a QR code on the creative at the required position.' },
)

export const BookletEditableSchema = t.Intersect([
  InputToSchema,
  InputFromSchema,
  EditableSchema,
  t.Object({
    file: BookletFileSchema,
    mail_type: t.Optional(MailTypeSchema),
    billing_group_id: t.Optional(BillingGroupIdSchema),
    qr_code: t.Optional(QrCodeSchema),
    use_type: BookletUseTypeSchema,
    fsc: t.Optional(
      t.Boolean({
        description:
          'This is in beta. Contact support@lob.com or your account contact to learn more. Not available for `A4` and `us_legal` letter size.',
        default: false,
      }),
    ),
    size: BookletSizeSchema,
    pages: BookletPagesSchema,
    source_material: t.Optional(BookletSourceMaterialSchema),
    print_speed: t.Optional(PrintSpeedSchema),
  }),
])

export const BuckslipDescriptionSchema = t.Union([
  t.String({ maxLength: 255, description: 'Description of the buckslip.' }),
  t.Null(),
])

export const BuckslipBaseSchema = t.Object({
  description: t.Optional(BuckslipDescriptionSchema),
  size: t.Optional(
    t.Literal('8.75x3.75', { description: 'The size of the buckslip', default: '8.75x3.75' }),
  ),
})

export const BuckslipIdSchema = t.String({
  pattern: '^bck_[a-zA-Z0-9]+$',
  description: 'Unique identifier prefixed with `bck_`.',
})

export const BoIdSchema = t.String({
  pattern: '^bo_[a-zA-Z0-9]+$',
  description: 'Unique identifier prefixed with `bo_`.',
})

export const BuckslipOrderSchema = t.Intersect([
  LobBaseSchema,
  t.Object({
    id: t.Optional(BoIdSchema),
    buckslip_id: t.Optional(BuckslipIdSchema),
    status: t.Optional(
      t.UnionEnum(['pending', 'printing', 'available', 'cancelled', 'depleted'], {
        description: 'The status of the buckslip order.',
        default: undefined,
      }),
    ),
    quantity_ordered: t.Optional(
      t.Number({ description: 'The quantity of buckslips ordered.', default: 0 }),
    ),
    unit_price: t.Optional(
      t.Number({ description: 'The unit price for the buckslip order.', default: 0 }),
    ),
    inventory: t.Optional(
      t.Number({ description: 'The inventory of the buckslip order.', default: 0 }),
    ),
    cancelled_reason: t.Optional(t.String({ description: 'The reason for cancellation.' })),
    availability_date: t.Optional(
      t.Date({
        description: 'A timestamp in ISO 8601 format of the date the resource was created.',
      }),
    ),
    expected_availability_date: t.Optional(
      t.Date({ description: 'The fixed deadline for the buckslips to be printed.' }),
    ),
  }),
])

export const BuckslipSchema = t.Intersect([
  LobBaseSchema,
  BuckslipBaseSchema,
  t.Unknown(),
  t.Object({
    id: BuckslipIdSchema,
    auto_reorder: t.Boolean({
      description: 'True if the buckslips should be auto-reordered.',
      default: false,
    }),
    reorder_quantity: t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description: 'The number of buckslips to be reordered.',
      }),
      t.Null(),
    ]),
    threshold_amount: t.Integer({
      maximum: 9007199254740991,
      description: 'The threshold amount of the buckslip',
      default: 0,
    }),
    url: t.String({
      format: 'uri',
      minLength: 1,
      maxLength: 2083,
      description: 'The signed link for the buckslip.',
    }),
    raw_url: t.String({
      format: 'uri',
      minLength: 1,
      maxLength: 2083,
      description: 'The raw URL of the buckslip.',
    }),
    front_original_url: t.String({
      format: 'uri',
      minLength: 1,
      maxLength: 2083,
      description: 'The original URL of the front template.',
    }),
    back_original_url: t.String({
      format: 'uri',
      minLength: 1,
      maxLength: 2083,
      description: 'The original URL of the back template.',
    }),
    thumbnails: t.Array(ThumbnailSchema),
    available_quantity: t.Number({
      description: 'The available quantity of buckslips.',
      default: 0,
    }),
    allocated_quantity: t.Number({
      description: 'The allocated quantity of buckslips.',
      default: 0,
    }),
    onhand_quantity: t.Number({ description: 'The onhand quantity of buckslips.', default: 0 }),
    pending_quantity: t.Number({ description: 'The pending quantity of buckslips.', default: 0 }),
    projected_quantity: t.Number({
      description: 'The sum of pending and onhand quantities of buckslips.',
      default: 0,
    }),
    buckslip_orders: t.Array(BuckslipOrderSchema, {
      minItems: 0,
      description: 'An array of buckslip orders that are associated with the buckslip.',
    }),
    stock: t.UnionEnum(['text', 'cover'], {
      title: 'The stock of the buckslip.',
      default: undefined,
    }),
    weight: t.Literal('80#', { title: 'The weight of the buckslip.' }),
    finish: t.UnionEnum(['gloss', 'matte'], {
      title: 'The finish of the buckslip.',
      default: undefined,
    }),
    status: t.UnionEnum(['processed', 'rendered', 'failed'], {
      title: 'The status of the buckslip.',
      default: undefined,
    }),
    object: t.Literal('buckslip', { description: 'object', default: 'buckslip' }),
  }),
])

export const BuckslipEditableSchema = t.Intersect([
  BuckslipBaseSchema,
  t.Object({
    front: t.Union([RemoteFileUrlSchema, LocalFilePathSchema], {
      description: 'A PDF template for the front of the buckslip',
    }),
    back: t.Optional(
      t.Union([RemoteFileUrlSchema, LocalFilePathSchema], {
        description: 'A PDF template for the back of the buckslip',
      }),
    ),
  }),
])

export const BuckslipDeletionSchema = t.Object(
  { id: t.Optional(BuckslipIdSchema), deleted: t.Optional(DeletedSchema) },
  {
    description:
      "Lob uses RESTful HTTP response codes to indicate success or failure of an API request. In general, 2xx indicates success, 4xx indicate an input error, and 5xx indicates an error on Lob's end.",
  },
)

export const BuckslipUpdatableSchema = t.Object({
  description: t.Optional(BuckslipDescriptionSchema),
  auto_reorder: t.Optional(t.Boolean({ description: 'Allows for auto reordering' })),
  reorder_quantity: t.Optional(
    t.Number({
      minimum: 5000,
      maximum: 10000000,
      description:
        'The quantity of items to be reordered (only required when auto_reorder is true).',
    }),
  ),
})

export const BuckslipOrderEditableSchema = t.Object({
  quantity: t.Integer({
    minimum: 5000,
    maximum: 10000000,
    description: 'The quantity of buckslips in the order (minimum 5,000).',
  }),
})

export const RecipientSchema = t.Union([
  t.String({
    maxLength: 500,
    description: "The intended recipient, typically a person's or firm's name.",
  }),
  t.Null(),
])

export const PrimaryLineUsSchema = t.String({
  maxLength: 200,
  description:
    'The primary delivery line (usually the street address) of the address.\nCombination of the following applicable `components`:\n* `primary_number`\n* `street_predirection`\n* `street_name`\n* `street_suffix`\n* `street_postdirection`\n* `secondary_designator`\n* `secondary_number`\n* `pmb_designator`\n* `pmb_number`\n',
})

export const SecondaryLineSchema = t.String({
  maxLength: 200,
  description:
    'The secondary delivery line of the address. This field is typically empty but may contain information if `primary_line` is too long.\n',
})

export const UrbanizationSchema = t.String({
  maxLength: 200,
  description:
    'Only present for addresses in Puerto Rico. An urbanization refers to an area, sector, or development within a city. See <a href="https://pe.usps.com/text/pub28/28api_008.htm#:~:text=I51.,-4%20Urbanizations&text=In%20Puerto%20Rico%2C%20identical%20street,placed%20before%20the%20urbanization%20name." target="_blank">USPS documentation</a> for clarification.\n',
})

export const CityNoDescriptionSchema = t.String({ maxLength: 200 })

export const ZipCodeSchema = t.String({ pattern: '^\\d{5}((-)?\\d{4})?$' })

export const MultipleComponentsSchema = t.Intersect([
  t.Union([t.Unknown(), t.Unknown()]),
  t.Object({
    recipient: t.Optional(RecipientSchema),
    primary_line: PrimaryLineUsSchema,
    secondary_line: t.Optional(SecondaryLineSchema),
    urbanization: t.Optional(UrbanizationSchema),
    city: t.Optional(
      t.Intersect([
        CityNoDescriptionSchema,
        t.String({
          description:
            'The name of the city. `city` and `state` are required if no `zip_code` is passed.',
        }),
      ]),
    ),
    state: t.Optional(
      t.String({
        maxLength: 50,
        description:
          'The <a href="https://en.wikipedia.org/wiki/ISO_3166-2:US" target="_blank">ISO 3166-2</a> two letter code or subdivision name for the state. `city` and `state` are required if no `zip_code` is passed.',
      }),
    ),
    zip_code: t.Optional(t.Intersect([t.Unknown(), ZipCodeSchema])),
  }),
])

export const MultipleComponentsListSchema = t.Object({
  addresses: t.Array(MultipleComponentsSchema, { minItems: 1, maxItems: 20 }),
})

export const UsVerIdSchema = t.String({
  pattern: '^us_ver_[a-zA-Z0-9_]+$',
  description: 'Unique identifier prefixed with `us_ver_`.',
})

export const PrimaryNumberSchema = t.String({
  description:
    'The numeric or alphanumeric part of an address preceding the street name. Often the house, building, or PO Box number.',
})

export const StreetNameSchema = t.String({ description: 'The name of the street.' })

export const CitySchema = t.Intersect([
  CityNoDescriptionSchema,
  t.String({ description: 'The name of the city.' }),
])

export const StateSchema = t.String({
  maxLength: 2,
  description:
    'The <a href="https://en.wikipedia.org/wiki/ISO_3166-2" target="_blank">ISO 3166-2</a> two letter code for the state.\n',
})

export const ZipCodePlus4Schema = t.String({ pattern: '^\\d{4}$' })

export const ZipCodeTypeSchema = t.UnionEnum(['standard', 'po_box', 'unique', 'military', ''], {
  description:
    'A description of the ZIP code type. For more detailed information about\neach ZIP code type, see [US Verification Details](#tag/US-Verification-Types).\n',
  default: undefined,
})

export const CountySchema = t.String({ description: 'County name of the address city.' })

export const CountyFipsSchema = t.String({
  pattern: '\\d{5}',
  description:
    'A 5-digit <a href="https://en.wikipedia.org/wiki/FIPS_county_code" target="_blank">FIPS county code</a> which uniquely identifies `components[county]`. It consists of a 2-digit state code and a 3-digit county code.\n',
})

export const UsComponentsSchema = t.Object(
  {
    primary_number: PrimaryNumberSchema,
    street_predirection: t.UnionEnum(['N', 'S', 'E', 'W', 'NE', 'SW', 'SE', 'NW', ''], {
      description:
        'Geographic direction preceding a street name (`N`, `S`, `E`, `W`, `NE`, `SW`, `SE`, `NW`).\n',
      default: undefined,
    }),
    street_name: StreetNameSchema,
    street_suffix: t.String({
      description:
        'The standard USPS abbreviation for the street suffix (`ST`, `AVE`, `BLVD`, etc).\n',
    }),
    street_postdirection: t.UnionEnum(['N', 'S', 'E', 'W', 'NE', 'SW', 'SE', 'NW', ''], {
      description:
        'Geographic direction following a street name (`N`, `S`, `E`, `W`, `NE`, `SW`, `SE`, `NW`).\n',
      default: undefined,
    }),
    secondary_designator: t.String({
      description:
        'The standard USPS abbreviation describing the `components[secondary_number]` (`STE`, `APT`, `BLDG`, etc).\n',
    }),
    secondary_number: t.String({ description: 'Number of the apartment/unit/etc.\n' }),
    pmb_designator: t.String({
      description:
        'Designator of a <a href="https://en.wikipedia.org/wiki/Commercial_mail_receiving_agency" target="_blank">CMRA-authorized</a> private mailbox.\n',
    }),
    pmb_number: t.String({
      description:
        'Number of a <a href="https://en.wikipedia.org/wiki/Commercial_mail_receiving_agency" target="_blank">CMRA-authorized</a> private mailbox.\n',
    }),
    extra_secondary_designator: t.String({
      description:
        'An extra (often unnecessary) secondary designator provided with the input address.\n',
    }),
    extra_secondary_number: t.String({
      description:
        'An extra (often unnecessary) secondary number provided with the input address.\n',
    }),
    city: CitySchema,
    state: StateSchema,
    zip_code: t.String({ pattern: '^\\d{5}$', description: 'The 5-digit ZIP code' }),
    zip_code_plus_4: t.Intersect([t.Unknown(), ZipCodePlus4Schema]),
    zip_code_type: ZipCodeTypeSchema,
    delivery_point_barcode: t.String({
      description:
        'A 12-digit identifier that uniquely identifies a delivery point (location where mail can be sent and received). It consists of the 5-digit ZIP code (`zip_code`), 4-digit ZIP+4 add-on (`zip_code_plus_4`), 2-digit delivery point, and 1-digit delivery point check digit.\n',
    }),
    address_type: t.UnionEnum(['residential', 'commercial', ''], {
      description:
        'Uses USPS\'s <a href="https://www.usps.com/nationalpremieraccounts/rdi.htm" target="_blank">Residential Delivery Indicator (RDI)</a> to identify\nwhether an address is classified as residential or\nbusiness. Possible values are:\n* `residential` –– The address is residential or a PO Box.\n* `commercial` –– The address is commercial.\n* `\'\'` –– Not enough information provided to be determined.\n',
      default: undefined,
    }),
    record_type: t.UnionEnum(
      ['street', 'highrise', 'firm', 'po_box', 'rural_route', 'general_delivery', ''],
      {
        description:
          'A description of the type of address. Populated if a DPV match is made (`deliverability_analysis[dpv_confirmation]`\nis `Y`, `S`, or `D`). For more detailed information about each record type, see\n[US Verification Details](#tag/US-Verification-Types).\n',
        default: undefined,
      },
    ),
    default_building_address: t.Boolean({
      description:
        'Designates whether or not the address is the default address for a building containing multiple delivery points.\n',
    }),
    county: CountySchema,
    county_fips: CountyFipsSchema,
    carrier_route: t.String({
      description: 'A 4-character code assigned to a mail delivery route within a ZIP code.\n',
    }),
    carrier_route_type: t.UnionEnum(
      ['city_delivery', 'rural_route', 'highway_contract', 'po_box', 'general_delivery'],
      {
        description:
          'The type of `components[carrier_route]`. For more detailed information about\neach carrier route type, see [US Verification Details](#tag/US-Verification-Types).\n',
        default: undefined,
      },
    ),
    po_box_only_flag: t.UnionEnum(['Y', 'N', ''], {
      description:
        'Indicates the mailing facility for an address only supports PO Box deliveries and other forms of mail delivery are not available.\n',
      default: undefined,
    }),
    latitude: t.Optional(
      t.Union([
        t.Number({
          format: 'float',
          description:
            'A positive or negative decimal indicating the geographic latitude of the address, specifying the north-to-south position of a location. This should be used with `longitude` to pinpoint locations on a map. Will not be returned for undeliverable addresses or military addresses (state is `AA`, `AE`, or `AP`).\n',
        }),
        t.Null(),
      ]),
    ),
    longitude: t.Optional(
      t.Union([
        t.Number({
          format: 'float',
          description:
            'A positive or negative decimal indicating the geographic longitude of the address, specifying the north-to-south position of a location. This should be used with `latitude` to pinpoint locations on a map. Will not be returned for undeliverable addresses or military addresses (state is `AA`, `AE`, or `AP`).\n',
        }),
        t.Null(),
      ]),
    ),
  },
  { description: 'A nested object containing a breakdown of each component of an address.' },
)

export const DpvFootnoteSchema = t.UnionEnum(
  ['AA', 'A1', 'BB', 'CC', 'N1', 'F1', 'G1', 'U1', 'M1', 'M3', 'P1', 'P3', 'R1', 'R7', 'RR'],
  { example: 'AA', default: undefined },
)

export const DeliverabilityAnalysisSchema = t.Object(
  {
    dpv_confirmation: t.UnionEnum(['Y', 'S', 'D', 'N', ''], {
      example: 'Y',
      description:
        "Result of Delivery Point Validation (DPV), which determines whether or not the address is deliverable by the USPS. Possible values are:\n* `Y` –– The address is deliverable by the USPS.\n* `S` –– The address is deliverable by removing the provided secondary unit designator. This information may be incorrect or unnecessary.\n* `D` –– The address is deliverable to the building's default address but is missing a secondary unit designator and/or number.\n  There is a chance the mail will not reach the intended recipient.\n* `N` –– The address is not deliverable according to the USPS, but parts of the address are valid (such as the street and ZIP code).\n* `''` –– This address is not deliverable. No matching street could be found within the city or ZIP code.\n",
      default: undefined,
    }),
    dpv_cmra: t.UnionEnum(['Y', 'N', ''], {
      example: 'N',
      description:
        'Indicates whether or not the address is <a href="https://en.wikipedia.org/wiki/Commercial_mail_receiving_agency" target="_blank">CMRA-authorized</a>. Possible values are:\n* `Y` –– Address is CMRA-authorized.\n* `N` –– Address is not CMRA-authorized.\n* `\'\'` –– A DPV match is not made (`deliverability_analysis[dpv_confirmation]` is `N` or an empty string).\n',
      default: undefined,
    }),
    dpv_vacant: t.UnionEnum(['Y', 'N', ''], {
      example: 'N',
      description:
        "Indicates that an address was once deliverable, but has become vacant and is no longer receiving deliveries. Possible values are:\n* `Y` –– Address is vacant.\n* `N` –– Address is not vacant.\n* `''` –– A DPV match is not made (`deliverability_analysis[dpv_confirmation]` is `N` or an empty string).\n",
      default: undefined,
    }),
    dpv_active: t.UnionEnum(['Y', 'N', ''], {
      example: 'Y',
      description:
        "Corresponds to the USPS field `dpv_no_stat`. Indicates that an address has been vacated in the recent past, and is no longer receiving deliveries. If it's been unoccupied for 90+ days, or temporarily vacant, this will be flagged. Possible values are:\n* `Y` –– Address is active.\n* `N` –– Address is not active.\n* `''` –– A DPV match is not made (`deliverability_analysis[dpv_confirmation]` is `N` or an empty string).\n",
      default: undefined,
    }),
    dpv_inactive_reason: t.UnionEnum(['01', '02', '03', '04', '05', '06', ''], {
      example: '06',
      description:
        "Indicates the reason why an address is vacant or no longer receiving deliveries. Possible values are:\n* `01` –– Address does not receive mail from the USPS directly, but is serviced by a drop address.\n* `02` –– Address not yet deliverable.\n* `03` –– A DPV match is not made (`deliverability_analysis[dpv_confirmation]` is `N` or an empty string).\n* `04` –– Address is a College, Military Zone, or other type.\n* `05` –– Address no longer receives deliveries.\n* `06` –– Address is missing required secondary information.\n* `''` –– A DPV match is not made or the address is active.\n",
      default: undefined,
    }),
    dpv_throwback: t.UnionEnum(['Y', 'N', ''], {
      example: 'N',
      description:
        "Indicates a street address for which mail is delivered to a PO Box. Possible values are:\n* `Y` –– Address is a PO Box throwback delivery point.\n* `N` –– Address is not a PO Box throwback delivery point.\n* `''` –– A DPV match is not made (`deliverability_analysis[dpv_confirmation]` is `N` or an empty string).\n",
      default: undefined,
    }),
    dpv_non_delivery_day_flag: t.UnionEnum(['Y', 'N', ''], {
      example: 'N',
      description:
        "Indicates whether deliveries are not performed on one or more days of the week at an address. Possible values are:\n* `Y` –– Mail delivery does not occur on some days of the week.\n* `N` –– Mail delivery occurs every day of the week.\n* `''` –– A DPV match is not made (`deliverability_analysis[dpv_confirmation]` is `N` or an empty string).\n",
      default: undefined,
    }),
    dpv_non_delivery_day_values: t.String({
      example: 'YNNNNNN',
      description:
        "Indicates days of the week (starting on Sunday) deliveries are not performed at an address. For example:\n* `YNNNNNN` –– Mail delivery does not occur on Sunday's.\n* `NYNNNYN` –– Mail delivery does not occur on Monday's or Friday's.\n* `''` –– A DPV match is not made (`deliverability_analysis[dpv_confirmation]` is `N` or an empty string) or address receives mail every day of the week (`deliverability_analysis[dpv_non_delivery_day_flag]` is `N` or an empty string).\n",
    }),
    dpv_no_secure_location: t.UnionEnum(['Y', 'N', ''], {
      example: 'N',
      description:
        "Indicates packages to this address will not be left due to security concerns. Possible values are:\n* `Y` –– Address does not have a secure mailbox.\n* `N` –– Address has a secure mailbox.\n* `''` –– A DPV match is not made (`deliverability_analysis[dpv_confirmation]` is `N` or an empty string).\n",
      default: undefined,
    }),
    dpv_door_not_accessible: t.UnionEnum(['Y', 'N', ''], {
      example: 'N',
      description:
        "Indicates the door of the address is not accessible for mail delivery. Possible values are:\n* `Y` –– Door is not accessible.\n* `N` –– Door is accessible.\n* `''` –– A DPV match is not made (`deliverability_analysis[dpv_confirmation]` is `N` or an empty string).\n",
      default: undefined,
    }),
    dpv_footnotes: t.Array(DpvFootnoteSchema, {
      example: ['AA', 'BB'],
      description:
        'An array of 2-character strings that gives more insight into how `deliverability_analysis[dpv_confirmation]` was determined. Will always include at least 1 string, and can include up to 3. For details, see [US Verification Details](#tag/US-Verification-Types).\n',
    }),
    ews_match: t.Boolean({
      example: false,
      description:
        'Indicates whether or not an address has been flagged in the <a href="https://docs.informatica.com/data-engineering/data-engineering-quality/10-4-0/address-validator-port-reference/postal-carrier-certification-data-ports/early-warning-system-return-code.html" target="_blank">Early Warning System</a>, meaning the address is under development and not yet ready to receive mail. However, it should become available in a few months.\n',
    }),
    lacs_indicator: t.UnionEnum(['Y', 'N', ''], {
      example: '',
      description:
        'Indicates whether this address has been converted by\n<a href="https://postalpro.usps.com/address-quality/lacslink" target="_blank">LACS<sup>Link</sup></a>.\nLACS<sup>Link</sup> corrects outdated addresses into their modern counterparts.\nPossible values are:\n* `Y` –– New address produced with a matching record in LACS<sup>Link</sup>.\n* `N` –– New address could not be produced with a matching record in LACS<sup>Link</sup>.\n* `\'\'` –– A DPV match is not made (`deliverability_analysis[dpv_confirmation]` is `N` or an empty string).\n',
      default: undefined,
    }),
    lacs_return_code: t.String({
      example: '',
      description:
        "A code indicating how `deliverability_analysis[lacs_indicator]` was determined.\nPossible values are:\n* `A` — A new address was produced because a match was found in LACS<sup>Link</sup>.\n* `92` — A LACS<sup>Link</sup> record was matched after dropping secondary information.\n* `14` — A match was found in LACS<sup>Link</sup>, but could not be converted to a deliverable address.\n* `00` — A match was not found in LACS<sup>Link</sup>, and no new address was produced.\n* `''` — LACS<sup>Link</sup> was not attempted.\n",
    }),
    suite_return_code: t.UnionEnum(['A', '00', ''], {
      example: '',
      description:
        'A return code that indicates whether the address was matched and corrected by\n<a href="https://postalpro.usps.com/address-quality-solutions/suitelink" target="_blank">Suite<sup>Link</sup></a>.\nSuite<sup>Link</sup> attempts to provide secondary information to business addresses.\nPossible values are:\n* `A` –– A Suite<sup>Link</sup> match was found and secondary information was added.\n* `00` –– A Suite<sup>Link</sup> match could not be found and no secondary information was added.\n* `\'\'` –– Suite<sup>Link</sup> lookup was not attempted.\n',
      default: undefined,
    }),
  },
  { description: 'A nested object containing a breakdown of the deliverability of an address.' },
)

export const LobConfidenceScoreSchema = t.Object(
  {
    score: t.Union([
      t.Number({
        format: 'float',
        minimum: 0,
        maximum: 100,
        description:
          'A numerical score between 0 and 100 that represents the percentage of mailpieces Lob has sent to this addresses that have been delivered successfully over the past 2 years. Will be `null` if no tracking data exists for this address.\n',
        default: null,
      }),
      t.Null(),
    ]),
    level: t.UnionEnum(['high', 'medium', 'low', ''], {
      description:
        'Indicates the likelihood that the address is a valid, mail-receiving address. Possible values are:\n  - `high` — Over 70% of mailpieces Lob has sent to this address were delivered successfully and recent mailings were also successful.\n  - `medium` — Between 40% and 70% of mailpieces Lob has sent to this address were delivered successfully.\n  - `low` — Less than 40% of mailpieces Lob has sent to this address were delivered successfully and recent mailings weren\'t successful.\n  - `""` — No tracking data exists for this address or lob deliverability was unable to find a corresponding level of mail success.\n',
      default: undefined,
    }),
  },
  {
    description:
      'Lob Confidence Score is a nested object that provides a numerical value between 0-100 of the likelihood that an address is deliverable based on Lob’s mail delivery data to over half of US households.',
  },
)

export const UsVerificationSchema = t.Object({
  id: t.Optional(UsVerIdSchema),
  recipient: t.Optional(RecipientSchema),
  primary_line: t.Optional(PrimaryLineUsSchema),
  secondary_line: t.Optional(SecondaryLineSchema),
  urbanization: t.Optional(UrbanizationSchema),
  last_line: t.Optional(
    t.String({
      description:
        'Combination of the following applicable `components`:\n* City (`city`)\n* State (`state`)\n* ZIP code (`zip_code`)\n* ZIP+4 (`zip_code_plus_4`)\n',
    }),
  ),
  deliverability: t.Optional(
    t.UnionEnum(
      [
        'deliverable',
        'deliverable_unnecessary_unit',
        'deliverable_incorrect_unit',
        'deliverable_missing_unit',
        'undeliverable',
      ],
      {
        description:
          "Summarizes the deliverability of the `us_verification` object.\nFor full details, see the `deliverability_analysis` field. Possible values are:\n* `deliverable` – The address is deliverable by the USPS.\n* `deliverable_unnecessary_unit` – The address is deliverable, but the secondary unit information is unnecessary.\n* `deliverable_incorrect_unit` – The address is deliverable to the building's default address but the secondary unit provided may not exist. There is a chance the mail will not reach the intended recipient.\n* `deliverable_missing_unit` – The address is deliverable to the building's default address but is missing secondary unit information. There is a chance the mail will not reach the intended recipient.\n* `undeliverable` – The address is not deliverable according to the USPS.\n",
        default: undefined,
      },
    ),
  ),
  valid_address: t.Optional(
    t.Union([t.Literal(true), t.Literal(false)], {
      description:
        'This field indicates whether an address was found in a more comprehensive address dataset that includes sources from the USPS, open source mapping data, and our proprietary mail delivery data.\nThis field can be interpreted as a representation of whether an address is a real location or not. Additionally a valid address may contradict the deliverability field since an address can be a real valid location but the USPS may not deliver to that address.\n',
    }),
  ),
  components: t.Optional(UsComponentsSchema),
  deliverability_analysis: t.Optional(DeliverabilityAnalysisSchema),
  lob_confidence_score: t.Optional(LobConfidenceScoreSchema),
  object: t.Optional(
    t.Literal('us_verification', {
      description: 'Value is resource type.',
      default: 'us_verification',
    }),
  ),
})

export const UsVerificationsSchema = t.Object({
  addresses: t.Array(t.Union([UsVerificationSchema, ErrorSchema])),
  errors: t.Boolean({
    description: 'Indicates whether any errors occurred during the verification process.',
  }),
})

export const PrimaryLineSchema = t.String({
  maxLength: 200,
  description: 'The primary delivery line (usually the street address) of the address.\n',
})

export const IntlVerificationBaseSchema = t.Object({
  recipient: t.Optional(RecipientSchema),
  primary_line: t.Optional(PrimaryLineSchema),
  secondary_line: t.Optional(SecondaryLineSchema),
})

export const PostalCodeSchema = t.String({ maxLength: 12, description: 'The postal code.' })

export const MultipleComponentsIntlSchema = t.Intersect([
  IntlVerificationBaseSchema,
  t.Object({
    city: t.Optional(CitySchema),
    state: t.Optional(t.String({ description: 'The name of the state.' })),
    postal_code: t.Optional(PostalCodeSchema),
    country: CountryExtendedSchema,
  }),
])

export const IntlVerificationsPayloadSchema = t.Object({
  addresses: t.Array(MultipleComponentsIntlSchema, { minItems: 1, maxItems: 20 }),
})

export const IntlVerIdSchema = t.String({
  pattern: '^intl_ver_[a-zA-Z0-9]+$',
  description: 'Unique identifier prefixed with `intl_ver_`.',
})

export const CountryShortSchema = t.String({
  example: 'CA',
  description:
    'The country of the address. Will be returned as a 2 letter country short-name code (ISO 3166).',
})

export const IntlComponentsSchema = t.Object(
  {
    primary_number: t.Optional(PrimaryNumberSchema),
    street_name: t.Optional(StreetNameSchema),
    city: t.Optional(CitySchema),
    state: t.Optional(StateSchema),
    postal_code: t.Optional(PostalCodeSchema),
  },
  { description: 'A nested object containing a breakdown of each component of an address.' },
)

export const IntlVerificationSchema = t.Intersect([
  IntlVerificationBaseSchema,
  t.Object({
    id: t.Optional(IntlVerIdSchema),
    last_line: t.Optional(
      t.String({
        description:
          'Combination of the following applicable `components`:\n* `city`\n* `state`\n* `zip_code`\n* `zip_code_plus_4`\n',
      }),
    ),
    country: t.Optional(CountryShortSchema),
    coverage: t.Optional(
      t.UnionEnum(['SUBBUILDING', 'HOUSENUMBER/BUILDING', 'STREET', 'LOCALITY', 'SPARSE'], {
        description:
          'The coverage level for the country. This represents the maximum level of\naccuracy an input address can be verified to.\n\n* `SUBBUILDING` - Coverage down to unit numbers. For example, in an apartment or a large building\n* `HOUSENUMBER/BUILDING` - Coverage down to house number. For example, the address where a house or building may be located\n* `STREET` - Coverage down to street. This means that we can verify that an street exists in a city, state, country\n* `LOCALITY` - Coverage down to city, state, or village or province. This means that we can verify that a city, village, province, or state exists in a country. Countries differ in how they define what is a province, state, city, village, etc. This attempts to group eveyrthing together.\n* `SPARSE` - Some addresses for this country exist in our databases\n',
        default: undefined,
      }),
    ),
    deliverability: t.Optional(
      t.UnionEnum(['deliverable', 'deliverable_missing_info', 'undeliverable', 'no_match'], {
        description:
          'Summarizes the deliverability of the `intl_verification` object. Possible values are:\n* `deliverable` — The address is deliverable.\n* `deliverable_missing_info` — The address is missing some information, but is most likely deliverable.\n* `undeliverable` — The address is most likely not deliverable. Some components of the address (such as city or postal code) may have been found.\n* `no_match` — This address is not deliverable. No matching street could be found within the city or postal code.\n',
        default: undefined,
      }),
    ),
    status: t.Optional(
      t.UnionEnum(
        ['LV4', 'LV3', 'LV2', 'LV1', 'LF4', 'LF3', 'LF2', 'LF1', 'LM4', 'LM3', 'LM2', 'LU1'],
        {
          description:
            'The status level for the country. This represents the maximum level of\naccuracy an input address can be verified to.\n\n* `LV4` - Verified. The input data is correct. All input data was able to match in databases.\n* `LV3` - Verified. The input data is correct. All input data was able to match in databases <em>after</em> some or all elements were standarized. The input data may also be using outdated city, state, or country names.\n* `LV2` - Verified. The input data is correct although some input data is unverifiable due to incomplete data.\n* `LV1` - Verified. The input data is acceptable but in an attempt to standarize user input, errors were introduced.\n* `LF4` - Fixed. The input data is matched and fixed. (Example: Brighon, UK -> Brighton, UK)\n* `LF3` - Fixed. The input data is matched and fixed but some elements such as Subbuilding number and house number cannot be checked.\n* `LF2` - Fixed. The input data is matched but some elements such as Street cannot be checked.\n* `LF1` - Fixed. The input data is acceptable but in an attempt to standarize user input, errors were introduced.\n* `LM4` - Missing Info. The input data cannot be corrected completely.\n* `LM3` - Missing Info. The input data cannot be corrected completely and there were multiple matches found in databases.\n* `LM2` - Missing Info. The input data cannot be corrected completely and only some elements were found.\n* `LU1` - Unverified. The input data cannot be corrected or matched.\n',
          default: undefined,
        },
      ),
    ),
    components: t.Optional(IntlComponentsSchema),
    object: t.Optional(
      t.Literal('intl_verification', {
        description: 'Value is resource type.',
        default: 'intl_verification',
      }),
    ),
  }),
])

export const IntlVerificationsSchema = t.Object({
  addresses: t.Array(t.Union([IntlVerificationSchema, ErrorSchema])),
  errors: t.Boolean({
    description: 'Indicates whether any errors occurred during the verification process.',
  }),
})

export const CmpScheduleTypeSchema = t.Literal('immediate', {
  description: 'How the campaign should be scheduled. Only value available today is `immediate`.',
})

export const CmpUseTypeSchema = t.Union([
  t.Union([t.Literal('marketing'), t.Literal('operational'), t.Null()], {
    description:
      'The use type for each mailpiece. Can be one of marketing, operational, or null. Null use_type is only allowed if an account default use_type is selected in Account Settings. For more information on use_type, see our  [Help Center article](https://help.lob.com/print-and-mail/building-a-mail-strategy/managing-mail-settings/declaring-mail-use-type).',
  }),
  t.Null(),
])

export const CampaignWritableSchema = t.Object({
  billing_group_id: t.Optional(
    t.Union([
      t.String({
        pattern: '^bg_[a-zA-Z0-9]+$',
        description: 'Unique identifier prefixed with `bg_`.',
      }),
      t.Null(),
    ]),
  ),
  name: t.String({ description: 'Name of the campaign.' }),
  description: t.Optional(ResourceDescriptionSchema),
  schedule_type: CmpScheduleTypeSchema,
  target_delivery_date: t.Optional(
    t.Union([
      t.Date({
        description:
          'If `schedule_type` is `target_delivery_date`, provide a targeted delivery date for mail pieces in this campaign.',
      }),
      t.Null(),
    ]),
  ),
  send_date: t.Optional(
    t.Union([
      t.Date({
        description:
          'If `schedule_type` is `scheduled_send_date`, provide a date to send this campaign.',
      }),
      t.Null(),
    ]),
  ),
  cancel_window_campaign_minutes: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description: 'A window, in minutes, within which the campaign can be canceled.',
      }),
      t.Null(),
    ]),
  ),
  metadata: t.Optional(MetadataSchema),
  use_type: CmpUseTypeSchema,
  auto_cancel_if_ncoa: t.Optional(
    t.Boolean({
      description:
        'Whether or not a mail piece should be automatically canceled and not sent if the address is updated via NCOA.',
    }),
  ),
  print_speed: t.Optional(PrintSpeedSchema),
})

export const CmpIdSchema = t.String({
  pattern: '^cmp_[a-zA-Z0-9]+$',
  title: 'Campaign id',
  description: 'Unique identifier prefixed with `cmp_`.',
})

export const ReturnedSchema = t.Object(
  {
    mail_type: t.Optional(MailTypeSchema),
    size: t.Optional(PostcardSizeSchema),
    front_original_url: t.Optional(
      t.String({
        format: 'uri',
        minLength: 1,
        maxLength: 2083,
        description: 'The original URL of the `front` template.',
      }),
    ),
    back_original_url: t.Optional(
      t.String({
        format: 'uri',
        minLength: 1,
        maxLength: 2083,
        description: 'The original URL of the `back` template.',
      }),
    ),
  },
  {
    description:
      'Properties that the postcards in your Creative should have. See the `qr_code` attribute below to add a QR code to your creative.',
  },
)

export const FromAttributeSchema = t.Union([AdrIdSchema, InlineAddressUsSchema], {
  title: 'From',
  description:
    'Must either be an address ID or an inline object with correct address parameters. All addresses will be standardized into uppercase without being modified by verification.',
})

export const CreativeBaseSchema = t.Object({
  from: t.Optional(FromAttributeSchema),
  description: t.Optional(ResourceDescriptionSchema),
  metadata: t.Optional(MetadataSchema),
})

export const CardIdSchema = t.String({
  pattern: '^card_[a-zA-Z0-9]+$',
  description: 'Unique identifier prefixed with `card_`.',
})

export const Returned2Schema = t.Union([
  t.Object(
    {
      id: t.String({
        maxLength: 40,
        description: 'The unique identifier of the custom envelope used.',
      }),
      url: t.String({ description: 'The url of the envelope asset used.' }),
      object: t.Literal('envelope', { default: 'envelope' }),
    },
    {
      description:
        'A nested custom envelope object containing more information about the custom envelope used or `null` if a custom envelope was not used.',
    },
  ),
  t.Null(),
])

export const ExtraServiceSchema = t.Union([
  t.Union(
    [
      t.Literal('certified'),
      t.Literal('certified_return_receipt'),
      t.Literal('registered'),
      t.Null(),
    ],
    {
      description:
        'Add an extra service to your letter. Can only be non-`null` if `mail_type` isn\'t `usps_standard`. See <a href="https://www.lob.com/pricing/print-mail#compare" target="_blank">pricing</a> for extra costs incurred.\n  * `certified` - track and confirm delivery for domestic destinations. An extra sheet (1 PDF page single-sided or 2 PDF pages double-sided) is added to the beginning of your letter for address and barcode information. See here for templates: <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/letter_certified_template.pdf" target="_blank">#10 envelope</a> and <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/letter_certified_flat_template.pdf" target="_blank">flat envelope</a> (used for letters over 6 pages single-sided or 12 pages double-sided). You will not be charged for this extra sheet.\n  * `certified_return_receipt` - request an electronic copy of the recipient\'s signature to prove delivery of your certified letter\n  * `registered` - provides tracking and confirmation for international addresses\n  \nNot available for `us_legal` letter size.\n',
    },
  ),
  t.Null(),
])

export const Returned3Schema = t.Object(
  {
    address_placement: t.Optional(AddressPlacementSchema),
    buckslips: t.Optional(
      t.Union([
        t.Array(BuckslipIdSchema, {
          minItems: 0,
          maxItems: 1,
          description:
            'A single-element array containing an existing buckslip id in a string format. See [buckslips](#tag/Buckslips) for more information.',
        }),
        t.Null(),
      ]),
    ),
    cards: t.Optional(
      t.Union([
        t.Array(CardIdSchema, {
          minItems: 0,
          maxItems: 1,
          description:
            'A single-element array containing an existing card id in a string format. See [cards](#tag/Cards) for more information.',
        }),
        t.Null(),
      ]),
    ),
    custom_envelope: t.Optional(Returned2Schema),
    color: t.Optional(ColorSchema),
    double_sided: t.Optional(DoubleSidedSchema),
    extra_service: t.Optional(ExtraServiceSchema),
    file_original_url: t.Optional(
      t.String({ description: 'The original URL of the `file` template.' }),
    ),
    mail_type: t.Optional(MailTypeSchema),
  },
  {
    description:
      'Properties that the letters in your Creative should have. See the `qr_code` attribute below to add a QR code to your creative.',
  },
)

export const Returned4Schema = t.Object(
  {
    mail_type: t.Optional(MailTypeSchema),
    size: t.Optional(SelfMailerSizeSchema),
    inside_original_url: t.Optional(
      t.String({
        format: 'uri',
        minLength: 1,
        maxLength: 2083,
        description: 'The original URL of the `inside` template.',
      }),
    ),
    outside_original_url: t.Optional(
      t.String({
        format: 'uri',
        minLength: 1,
        maxLength: 2083,
        description: 'The original URL of the `outside` template.',
      }),
    ),
  },
  {
    description:
      'Properties that the self mailers in your Creative should have. See the `qr_code` attribute below to add a QR code to your creative.',
  },
)

export const ReturnedResourceSchema = t.Union([
  t.Intersect([
    t.Object(
      {
        resource_type: t.Literal('postcard', { description: 'Mailpiece type for the creative' }),
        details: ReturnedSchema,
      },
      { title: 'Postcard Creative' },
    ),
    CreativeBaseSchema,
  ]),
  t.Intersect([
    t.Object(
      {
        resource_type: t.Literal('letter', { description: 'Mailpiece type for the creative' }),
        details: Returned3Schema,
      },
      { title: 'Letter Creative' },
    ),
    CreativeBaseSchema,
  ]),
  t.Intersect([
    t.Object(
      {
        resource_type: t.Literal('self_mailer', { description: 'Mailpiece type for the creative' }),
        details: Returned4Schema,
      },
      { title: 'Self Mailer Creative' },
    ),
    CreativeBaseSchema,
  ]),
])

export const CrvIdSchema = t.String({
  pattern: '^crv_[a-zA-Z0-9]+$',
  example: 'crv_2a3b096c409b32c',
  description: 'Unique identifier prefixed with `crv_`.',
})

export const CampaignItemSchema = t.Intersect([
  CampaignWritableSchema,
  t.Object({
    id: CmpIdSchema,
    is_draft: t.Boolean({
      description: 'Whether or not the campaign is still a draft.',
      default: true,
    }),
    creatives: t.Array(t.Unknown(), {
      description: 'An array of creatives that have been associated with this campaign.',
    }),
    uploads: t.Array(t.Unknown(), {
      minItems: 0,
      maxItems: 1,
      description:
        'A single-element array containing the upload object that is assocated with this campaign.',
    }),
    object: t.Literal('campaign', { description: 'Value is resource type.', default: 'campaign' }),
    date_created: DateCreatedSchema,
    date_modified: DateModifiedSchema,
    deleted: t.Optional(DeletedSchema),
  }),
])

export const CampaignListSchema = t.Array(CampaignItemSchema, {
  example: [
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
  description: 'Array of campaigns associated with the creative ID',
})

export const CreativeSchema = t.Intersect([
  LobBaseSchema,
  ReturnedResourceSchema,
  t.Object({
    deleted: t.Boolean({ description: 'Whether the resource has been deleted.' }),
    id: CrvIdSchema,
    template_preview_urls: t.Object(
      {},
      {
        title: 'Template Preview URLs',
        description:
          "Preview URLs associated with a creative's artwork asset(s) if the creative uses HTML templates as assets. An empty object will be returned if no `template_preview`s have been generated.",
      },
    ),
    template_previews: t.Array(t.Object({}), {
      title: 'Template Previews',
      description:
        'A list of template preview objects if the creative uses HTML template(s) as artwork asset(s). An empty array will be returned if no `template_preview`s have been generated for the creative.',
    }),
    campaigns: CampaignListSchema,
    object: t.Literal('creative', { description: 'Value is resource type.', default: 'creative' }),
  }),
])

export const RequiredAddressColumnMappingSchema = t.Object(
  {
    name: t.Union([
      t.String({
        description:
          'The column header from the csv file that should be mapped to the required field `name`',
        default: null,
      }),
      t.Null(),
    ]),
    address_line1: t.Union([
      t.String({
        description:
          'The column header from the csv file that should be mapped to the required field `address_line1`',
        default: null,
      }),
      t.Null(),
    ]),
    address_city: t.Union([
      t.String({
        description:
          'The column header from the csv file that should be mapped to the required field `address_city`',
        default: null,
      }),
      t.Null(),
    ]),
    address_state: t.Union([
      t.String({
        description:
          'The column header from the csv file that should be mapped to the required field `address_state`',
        default: null,
      }),
      t.Null(),
    ]),
    address_zip: t.Union([
      t.String({
        description:
          'The column header from the csv file that should be mapped to the required field `address_zip`',
        default: null,
      }),
      t.Null(),
    ]),
  },
  {
    example: {
      name: 'recipient_name',
      address_line1: 'primary_line',
      address_city: 'city',
      address_state: 'state',
      address_zip: 'zip_code',
    },
    title: 'Required Address Columns',
    description:
      'The mapping of column headers in your file to Lob-required fields for the resource created. See our <a href="https://help.lob.com/print-and-mail/building-a-mail-strategy/campaign-or-triggered-sends/campaign-audience-guide#required-columns-2" target="_blank">Campaign Audience Guide</a> for additional details.',
  },
)

export const OptionalAddressColumnMappingSchema = t.Object(
  {
    address_line2: t.Union([
      t.String({
        description:
          'The column header from the csv file that should be mapped to the optional field "address_line2"',
        default: null,
      }),
      t.Null(),
    ]),
    company: t.Union([
      t.String({
        description:
          'The column header from the csv file that should be mapped to the optional field "company"',
        default: null,
      }),
      t.Null(),
    ]),
    address_country: t.Union([
      t.String({
        description:
          'The column header from the csv file that should be mapped to the optional field "address_country"',
        default: null,
      }),
      t.Null(),
    ]),
  },
  {
    example: { address_line2: 'secondary_line', company: 'company', address_country: 'country,' },
    title: 'Optional Address Columns',
    description:
      'The mapping of column headers in your file to Lob-optional fields for the resource created. See our <a href="https://help.lob.com/print-and-mail/building-a-mail-strategy/campaign-or-triggered-sends/campaign-audience-guide#optional-columns-3" target="_blank">Campaign Audience Guide</a> for additional details.',
  },
)

export const UploadsMetadataSchema = t.Object(
  {
    columns: t.Array(t.String(), {
      description:
        'The list of column names from the csv file which you want associated with each of your mailpieces',
      default: [],
    }),
  },
  {
    example: { columns: ['recipient_name'] },
    title: 'Metadata',
    description:
      'The list of column headers in your file as an array that you want as metadata associated with each mailpiece. See our <a href="https://help.lob.com/print-and-mail/building-a-mail-strategy/campaign-or-triggered-sends/campaign-audience-guide#required-columns-2" target="_blank">Campaign Audience Guide</a> for additional details.',
    default: { columns: [] },
  },
)

export const MergeVariableColumnMappingSchema = t.Union([
  t.Object(
    {},
    {
      example: { name: 'recipient_name', gift_code: 'code', qr_code_redirect_url: 'redirect_url' },
      title: 'Merge Variable Mapping',
      description:
        'The mapping of column headers in your file to the merge variables present in your creative. See our <a href="https://help.lob.com/print-and-mail/building-a-mail-strategy/campaign-or-triggered-sends/campaign-audience-guide#step-3-map-merge-variable-data-if-applicable-7" target="_blank">Campaign Audience Guide</a> for additional details. <br />If a merge variable has the same "name" as a "key" in the `requiredAddressColumnMapping` or `optionalAddressColumnMapping` objects, then they **CANNOT** have a different value in this object. If a different value is provided, then when the campaign is processing it will get overwritten with the mapped value present in the `requiredAddressColumnMapping` or `optionalAddressColumnMapping` objects. The redirect URLs for QR codes can also be customized using this mapping. If the URL has a variable and the variable mapping existsing here, then data from the respective column in the audience file will be merged into the URL template.',
      default: null,
    },
  ),
  t.Null(),
])

export const UploadWritableSchema = t.Object({
  campaignId: t.Intersect([
    CmpIdSchema,
    t.String({ example: 'cmp_1933ad629bae1408', description: 'Associated Campaign ID' }),
  ]),
  requiredAddressColumnMapping: t.Optional(RequiredAddressColumnMappingSchema),
  optionalAddressColumnMapping: t.Optional(OptionalAddressColumnMappingSchema),
  metadata: t.Optional(UploadsMetadataSchema),
  mergeVariableColumnMapping: t.Optional(MergeVariableColumnMappingSchema),
})

export const UplIdSchema = t.String({
  pattern: '^upl_[a-zA-Z0-9]+$',
  description: 'Unique identifier prefixed with `upl_`.',
})

export const UploadStateSchema = t.UnionEnum(
  [
    'Preprocessing',
    'Draft',
    'Ready for Validation',
    'Validating',
    'Scheduled',
    'Cancelled',
    'Errored',
  ],
  {
    title: 'Upload State',
    description:
      'The `state` property on the `upload` object. As the file is processed, the `state` will change from `Ready for Validation` to `Validating` and then will be either `Scheduled` (successfully processed) or `Errored` (Unsuccessfully processed).',
    default: 'Draft',
  },
)

export const UploadSchema = t.Intersect([
  UploadWritableSchema,
  t.Object({
    id: UplIdSchema,
    accountId: t.String({
      example: 'fa9ea650fc7b31a89f92',
      title: 'Account ID',
      description: 'Account ID that made the request',
    }),
    mode: t.UnionEnum(['test', 'live'], {
      description:
        'The environment in which the mailpieces were created. Today, will only be `live`.',
      default: undefined,
    }),
    failuresUrl: t.Optional(
      t.String({
        example: 'https://www.example.com',
        title: 'Failures URL',
        description: 'Url where your campaign mailpiece failures can be retrieved',
      }),
    ),
    originalFilename: t.Optional(
      t.String({
        example: 'my_audience.csv',
        title: 'Original Filename',
        description: 'Filename of the upload',
      }),
    ),
    state: UploadStateSchema,
    totalMailpieces: t.Integer({
      maximum: 9007199254740991,
      example: 100,
      title: 'Total Mailpieces',
      description: 'Total number of recipients for the campaign',
    }),
    failedMailpieces: t.Integer({
      maximum: 9007199254740991,
      example: 5,
      title: 'Failed Mailpieces',
      description: 'Number of mailpieces that failed to create',
    }),
    validatedMailpieces: t.Integer({
      maximum: 9007199254740991,
      example: 95,
      title: 'Validated Mailpieces',
      description: 'Number of mailpieces that were successfully created',
    }),
    bytesProcessed: t.Integer({
      maximum: 9007199254740991,
      example: 17268,
      title: 'Bytes Processed',
      description: 'Number of bytes processed in your CSV',
    }),
    dateCreated: t.Date({
      title: 'Date Created',
      description: 'A timestamp in ISO 8601 format of the date the upload was created',
    }),
    dateModified: t.Date({
      title: 'Date Modified',
      description: 'A timestamp in ISO 8601 format of the date the upload was last modified',
    }),
  }),
])

export const CampaignSchema = t.Intersect([
  LobBaseSchema,
  CampaignWritableSchema,
  t.Object({
    id: CmpIdSchema,
    is_draft: t.Boolean({
      description: 'Whether or not the campaign is still a draft.',
      default: true,
    }),
    creatives: t.Array(CreativeSchema, {
      minItems: 0,
      description: 'An array of creatives that have been associated with this campaign.',
    }),
    uploads: t.Array(UploadSchema, {
      minItems: 0,
      maxItems: 1,
      description:
        'A single-element array containing the upload object that is assocated with this campaign.',
    }),
    object: t.Literal('campaign', { description: 'Value is resource type.', default: 'campaign' }),
    use_type: CmpUseTypeSchema,
  }),
])

export const CampaignUpdatableSchema = t.Object({
  name: t.Optional(t.String({ title: 'Name' })),
  description: t.Optional(ResourceDescriptionSchema),
  schedule_type: t.Optional(CmpScheduleTypeSchema),
  target_delivery_date: t.Optional(
    t.Date({
      description:
        'If `schedule_type` is `target_delivery_date`, provide a targeted delivery date for mail pieces in this campaign.',
    }),
  ),
  send_date: t.Optional(
    t.Date({
      description:
        'If `schedule_type` is `scheduled_send_date`, provide a date to send this campaign.',
    }),
  ),
  cancel_window_campaign_minutes: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'A window, in minutes, within which the campaign can be canceled.',
    }),
  ),
  metadata: t.Optional(MetadataSchema),
  is_draft: t.Optional(
    t.Boolean({
      description:
        'Whether or not the campaign is still a draft. Can either be excluded or `false`.',
    }),
  ),
  use_type: t.Optional(CmpUseTypeSchema),
  auto_cancel_if_ncoa: t.Optional(
    t.Boolean({
      description:
        'Whether or not a mail piece should be automatically canceled and not sent if the address is updated via NCOA.',
    }),
  ),
})

export const CardDescriptionSchema = t.Union([
  t.String({ maxLength: 255, description: 'Description of the card.' }),
  t.Null(),
])

export const CardBaseSchema = t.Object({
  description: t.Optional(CardDescriptionSchema),
  size: t.Optional(
    t.UnionEnum(['3.375x2.125', '2.125x3.375'], {
      description: 'The size of the card',
      default: '2.125x3.375',
    }),
  ),
})

export const CardSchema = t.Intersect([
  LobBaseSchema,
  CardBaseSchema,
  t.Unknown(),
  t.Object({
    id: CardIdSchema,
    url: t.String({
      format: 'uri',
      minLength: 1,
      maxLength: 2083,
      description: 'The signed link for the card.',
    }),
    auto_reorder: t.Boolean({
      description: 'True if the cards should be auto-reordered.',
      default: false,
    }),
    reorder_quantity: t.Union([
      t.Integer({ maximum: 9007199254740991, description: 'The number of cards to be reordered.' }),
      t.Null(),
    ]),
    raw_url: t.String({
      format: 'uri',
      minLength: 1,
      maxLength: 2083,
      description: 'The raw URL of the card.',
    }),
    front_original_url: t.String({
      format: 'uri',
      minLength: 1,
      maxLength: 2083,
      description: 'The original URL of the front template.',
    }),
    back_original_url: t.String({
      format: 'uri',
      minLength: 1,
      maxLength: 2083,
      description: 'The original URL of the back template.',
    }),
    thumbnails: t.Array(ThumbnailSchema),
    available_quantity: t.Integer({
      maximum: 9007199254740991,
      description: 'The available quantity of cards.',
      default: 0,
    }),
    pending_quantity: t.Integer({
      maximum: 9007199254740991,
      description: 'The pending quantity of cards.',
      default: 0,
    }),
    status: t.UnionEnum(['processed', 'rendered'], {
      title: 'The status of the card.',
      default: undefined,
    }),
    orientation: t.UnionEnum(['horizontal', 'vertical'], {
      description: 'The orientation of the card.',
      default: 'horizontal',
    }),
    threshold_amount: t.Integer({
      maximum: 9007199254740991,
      description: 'The threshold amount of the card',
      default: 0,
    }),
    object: t.Literal('card', { description: 'object', default: 'card' }),
  }),
])

export const CardEditableSchema = t.Intersect([
  CardBaseSchema,
  t.Object({
    front: t.Union([RemoteFileUrlSchema, LocalFilePathSchema], {
      description: 'A PDF template for the front of the card',
    }),
    back: t.Optional(
      t.Union([RemoteFileUrlSchema, LocalFilePathSchema], {
        description: 'A PDF template for the back of the card',
        default:
          'https://s3.us-west-2.amazonaws.com/public.lob.com/assets/card_blank_horizontal.pdf',
      }),
    ),
  }),
])

export const CardUpdatableSchema = t.Object({
  description: t.Optional(CardDescriptionSchema),
  auto_reorder: t.Optional(t.Boolean({ description: 'Allows for auto reordering' })),
  reorder_quantity: t.Optional(
    t.Number({
      minimum: 10000,
      maximum: 10000000,
      description:
        'The quantity of items to be reordered (only required when auto_reorder is true).',
    }),
  ),
})

export const CardDeletionSchema = t.Object(
  { id: t.Optional(CardIdSchema), deleted: t.Optional(DeletedSchema) },
  {
    description:
      "Lob uses RESTful HTTP response codes to indicate success or failure of an API request. In general, 2xx indicates success, 4xx indicate an input error, and 5xx indicates an error on Lob's end.",
  },
)

export const CoIdSchema = t.String({
  pattern: '^co_[a-zA-Z0-9]+$',
  description: 'Unique identifier prefixed with `co_`.',
})

export const CardOrderSchema = t.Intersect([
  LobBaseSchema,
  t.Object({
    id: t.Optional(CoIdSchema),
    card_id: t.Optional(CardIdSchema),
    status: t.Optional(
      t.UnionEnum(['pending', 'printing', 'available', 'cancelled', 'depleted'], {
        description: 'The status of the card order.',
        default: undefined,
      }),
    ),
    inventory: t.Optional(
      t.Number({ description: 'The inventory of the card order.', default: 0 }),
    ),
    quantity_ordered: t.Optional(
      t.Number({ description: 'The quantity of cards ordered', default: 0 }),
    ),
    unit_price: t.Optional(
      t.Number({ description: 'The unit price for the card order.', default: 0 }),
    ),
    cancelled_reason: t.Optional(t.String({ description: 'The reason for cancellation.' })),
    availability_date: t.Optional(
      t.Date({
        description: 'A timestamp in ISO 8601 format of the date the resource was created.',
      }),
    ),
    expected_availability_date: t.Optional(
      t.Date({ description: 'The fixed deadline for the cards to be printed.' }),
    ),
  }),
])

export const CardOrderEditableSchema = t.Object({
  quantity: t.Integer({
    minimum: 10000,
    maximum: 10000000,
    description: 'The quantity of cards in the order (minimum 10,000).',
  }),
})

export const EditableNoMailtypeSchema = t.Object({
  description: t.Optional(ResourceDescriptionSchema),
  metadata: t.Optional(MetadataSchema),
  merge_variables: t.Optional(MergeVariablesSchema),
  send_date: t.Optional(SendDateSchema),
})

export const ChkUseTypeSchema = t.Union([
  t.Union([t.Literal('marketing'), t.Literal('operational'), t.Null()], {
    description:
      'TThe use type for each mailpiece. Can be one of marketing, operational, or null. Null use_type is only allowed if an account default use_type is selected in Account Settings. For more information on use_type, see our  [Help Center article](https://help.lob.com/print-and-mail/building-a-mail-strategy/managing-mail-settings/declaring-mail-use-type).',
  }),
  t.Null(),
])

export const CheckBaseSchema = t.Intersect([
  EditableNoMailtypeSchema,
  t.Object({
    mail_type: t.Optional(
      t.Literal('usps_first_class', {
        description: 'Checks must be sent `usps_first_class`',
        default: 'usps_first_class',
      }),
    ),
    memo: t.Optional(
      t.Union([
        t.String({ maxLength: 40, description: 'Text to include on the memo line of the check.' }),
        t.Null(),
      ]),
    ),
    check_number: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 500000000,
        description:
          'An integer that designates the check number.\nIf `check_number` is not provided, checks created from a new `bank_account` will start at `10000` and increment with each check created with the `bank_account`.\nA provided `check_number` overrides the defaults. Subsequent checks created with the same `bank_account` will increment from the provided check number.',
      }),
    ),
    message: t.Optional(
      t.String({
        maxLength: 400,
        description: 'Max of 400 characters to be included at the bottom of the check page.',
      }),
    ),
    use_type: t.Optional(ChkUseTypeSchema),
  }),
])

export const FromUsSchema = t.Object({ from: t.Optional(AddressUsSchema) })

export const ChkIdSchema = t.String({
  pattern: '^chk_[a-zA-Z0-9]+$',
  description: 'Unique identifier prefixed with `chk_`.',
})

export const ToAddressUsChkSchema = t.Intersect([
  LobBaseSchema,
  t.Union([t.Unknown(), t.Unknown()], {
    example: {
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
  }),
])

export const CheckSchema = t.Intersect([
  CheckBaseSchema,
  FromUsSchema,
  t.Object({
    id: ChkIdSchema,
    amount: t.Number({
      format: 'float',
      maximum: 999999.99,
      multipleOf: 0.01,
      description: 'The payment amount to be sent in US dollars.',
    }),
    bank_account: BankAccountSchema,
    check_bottom_template_id: t.Optional(t.Intersect([t.Unknown(), TmplIdSchema])),
    attachment_template_id: t.Optional(t.Intersect([t.Unknown(), TmplIdSchema])),
    check_bottom_template_version_id: t.Optional(
      t.Intersect([
        t.String({
          description:
            'The unique ID of the specific version of the HTML template used for the check bottom.',
        }),
        VrsnIdSchema,
      ]),
    ),
    attachment_template_version_id: t.Optional(
      t.Intersect([
        t.String({
          description:
            'The unique ID of the specific version of the HTML template used for the attachment.',
        }),
        VrsnIdSchema,
      ]),
    ),
    url: SignedLinkSchema,
    to: ToAddressUsChkSchema,
    carrier: t.Literal('USPS', { default: 'USPS' }),
    thumbnails: t.Optional(t.Array(ThumbnailSchema)),
    expected_delivery_date: t.Optional(ExpectedDeliveryDateSchema),
    tracking_events: t.Optional(
      t.Union([
        t.Array(TrackingEventNormalSchema, {
          description:
            'An array of tracking_event objects ordered by ascending `time`. Will not be populated for checks created in test mode.',
        }),
        t.Null(),
      ]),
    ),
    use_type: ChkUseTypeSchema,
    status: t.Optional(StatusSchema),
    failure_reason: t.Optional(t.Union([FailureReasonSchema, t.Null()])),
    object: t.Optional(
      t.Literal('check', { description: 'Value is resource type.', default: 'check' }),
    ),
    date_created: DateCreatedSchema,
    date_modified: DateModifiedSchema,
    deleted: t.Optional(DeletedSchema),
  }),
])

export const InlineAddressUsChkSchema = t.Union([t.Unknown(), t.Unknown()])

export const CheckInputToSchema = t.Object({
  to: t.Optional(
    t.Union([AdrIdSchema, InlineAddressUsChkSchema], {
      description:
        'Must either be an address ID or an inline object with correct address parameters. Checks cannot be sent internationally (`address_country` must be `US`). The total string of the sum of `address_line1` and `address_line2` must be no longer than 50 characters combined. If an object is used, an address will be created, corrected, and standardized for free whenever possible using our US Address Verification engine, and returned back with an ID. Depending on your <a href="https://dashboard.lob.com/#/settings/editions" target="_blank">Print & Mail Edition</a>, addresses may also be run through [National Change of Address (NCOALink)](#tag/National-Change-of-Address). If an address used does not meet your account’s <a href="https://dashboard.lob.com/#/settings/account" target="_blank">US Mail Strictness Setting</a>, the request will fail. <a href="https://help.lob.com/print-and-mail/all-about-addresses" target="_blank">More about verification of mailing addresses</a>',
    }),
  ),
})

export const CheckBottomSchema = t.Union(
  [HtmlStringSchema, TmplIdSchema, RemoteFileUrlSchema, LocalFilePathSchema],
  {
    description:
      'The artwork to use on the bottom of the check page.\n\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- PDF, PNG, and JPGs must be sized at 8.5"x11" at 300 DPI, while supplied HTML will be rendered and trimmed to fit on a 8.5"x11" page.\n- The check bottom will always be printed in black & white.\n- Must conform to <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/check_bottom_template.pdf" target="_blank">this template</a>.\n\nNeed more help? Consult our [HTML examples](#section/HTML-Examples).',
  },
)

export const ServiceRequestNumberSchema = t.Union([
  t.String({
    description:
      'The service request number (SR#) of an approved USPS promotion (for example, the Integrated Technology promotion) to apply to this mailpiece. Supported on letters, postcards, self mailers, and checks.\n\nThis must be a **top-level** field in the create request, alongside `size`, `front`, and `back` — **not** nested inside `merge_variables` or any other object. A misplaced `service_request_number` is silently ignored: the mailpiece is created successfully with no promotion applied and no error returned.\n\nThe SR# must be approved for your account and cover the resource type, size, and mail type of this mailpiece for the promotion to apply. If omitted, no promotion is applied. See our <a href="https://help.lob.com/print-and-mail/building-a-mail-strategy/usps-promotions-through-lob" target="_blank">guide to USPS promotions through Lob</a> for more information.',
  }),
  t.Null(),
])

export const CheckEditablePropsSchema = t.Intersect([
  CheckBaseSchema,
  CheckInputToSchema,
  t.Object({
    from: t.Union([AdrIdSchema, InlineAddressUsSchema], {
      description:
        'Must either be an address ID or an inline object with correct address parameters. Must either be an address ID or an inline object with correct address parameters. All addresses will be standardized into uppercase without being modified by verification.',
    }),
    bank_account: t.Intersect([
      BankIdNoDescriptionSchema,
      t.String({ description: 'The id for a verified bank account.' }),
    ]),
    amount: t.Number({
      format: 'float',
      maximum: 999999.99,
      description:
        'The payment amount to be sent in US dollars. Amounts will be rounded to two decimal places.',
    }),
    logo: t.Optional(
      t.Union(
        [
          t.String({ pattern: '^https://[-a-zA-Z0-9@:%._+~#=/]{1,256}.(png|jpg)$' }),
          t.String({ pattern: '^(?!https://)[a-zA-Z0-9@:%._+~#=/]{1,256}.(png|jpg)$' }),
        ],
        {
          description:
            'Accepts a remote URL or local file upload to an image to print (in grayscale) in the upper-left corner of your check. Image requirements:\n\n  * RGB or CMYK\n\n  * square\n\n  * minimum size: 100px x 100px\n\n  * transparent backgrond\n\n  * `png` or `jpg`',
        },
      ),
    ),
    check_bottom: t.Optional(CheckBottomSchema),
    attachment: t.Optional(
      t.Union([HtmlStringSchema, TmplIdSchema, RemoteFileUrlSchema, LocalFilePathSchema], {
        description:
          'A document to include with the check.\n\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- All pages of PDF, PNG, and JPGs must be sized at 8.5"x11" at 300 DPI, while supplied HTML will be rendered and trimmed to as many 8.5"x11" pages as necessary.\n- If a PDF is provided, it must be 6 pages or fewer.\n- The attachment will be printed double-sided in black & white and will be included in the envelope after the check page.\n- Please follow these <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/check_attachment_template.pdf" target="_blank">design guidelines</a>.\n\nSee <a href="https://lob.com/pricing/print-mail#compare" target="_blank">pricing</a> for extra costs incurred. Need more help? Consult our [HTML examples](#section/HTML-Examples).',
      }),
    ),
    billing_group_id: t.Optional(BillingGroupIdSchema),
    use_type: ChkUseTypeSchema,
    service_request_number: t.Optional(ServiceRequestNumberSchema),
    print_speed: t.Optional(PrintSpeedSchema),
  }),
])

export const CheckEditableSchema = t.Union([
  t.Intersect([t.Unknown(), CheckEditablePropsSchema], { title: 'words at check bottom' }),
  t.Intersect([t.Unknown(), CheckEditablePropsSchema], { title: 'image at check bottom' }),
])

export const CheckDeletionSchema = t.Object(
  { id: t.Optional(ChkIdSchema), deleted: t.Optional(DeletedSchema) },
  {
    description:
      "Lob uses RESTful HTTP response codes to indicate success or failure of an API request. In general, 2xx indicates success, 4xx indicate an input error, and 5xx indicates an error on Lob's end.",
  },
)

export const CrvFrontSchema = t.Union([TmplIdSchema, LocalFilePathSchema], {
  description:
    'The artwork to use as the front of your postcard.\n\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- PDF, PNG, and JPGs must be sized at 4.25"x6.25", 6.25"x9.25", or 6.25"x11.25" at 300 DPI, while supplied HTML template will be rendered to the specified `size`.\n\nSee [here](#section/HTML-Examples) for HTML examples.\n',
})

export const CrvBackSchema = t.Union([TmplIdSchema, LocalFilePathSchema], {
  description:
    'The artwork to use as the back of your postcard creative.\n\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- PDF, PNG, and JPGs must be sized at 4.25"x6.25", 6.25"x9.25", or 6.25"x11.25" at 300 DPI, while supplied HTML template will be rendered to the specified `size`.\n- Be sure to leave room for address and postage information by following the templates provided here:\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/postcards/4x6_postcard.pdf" target="_blank">4x6 template</a>\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/postcards/6x9_postcard.pdf" target="_blank">6x9 template</a>\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/postcards/6x11_postcard.pdf" target="_blank">6x11 template</a>\n\n\nSee [here](#section/HTML-Examples) for HTML examples.\n',
})

export const QrCodeCampaignsSchema = t.Object(
  {
    position: t.Literal('relative', {
      description:
        "Sets how a QR code is being positioned in the document. Together with this, you should provide one of 'top' or 'bottom', and one of 'left' or 'right'.",
    }),
    top: t.Optional(
      t.String({
        description:
          'Vertical distance (in inches) to place QR code from the top. Only allowed if "bottom" isn\'t provided.',
      }),
    ),
    right: t.Optional(
      t.String({
        description:
          'Horizontal distance (in inches) to place QR code from the right. Only allowed if "left" isn\'t provided.',
      }),
    ),
    left: t.Optional(
      t.String({
        description:
          'Horizontal distance (in inches) to place QR code from the left. Only allowed if "right" isn\'t provided.',
      }),
    ),
    bottom: t.Optional(
      t.String({
        description:
          'Vertical distance (in inches) to place QR code from the bottom. Only allowed if "top" isn\'t provided.',
      }),
    ),
    redirect_url: t.Optional(t.Unknown()),
    width: t.String({
      description:
        'The size (in inches) of the QR code with a minimum of 1 inch. All QR codes are generated as a square.',
    }),
    pages: t.Optional(
      t.String({
        description:
          'Specify the pages where the QR code should be stamped in a comma separated format. Your QR code can be printed in the same position on multiple pages. For postcards, the values should either be "front", "back" (for either front or back) or "front,back" (for the QR code to be printed on both sides). For self-mailers and snap packs, the values should either be "inside", "outside" (for either inside or outside) or "inside,outside" (for the QR code to be printed on both sides). For letters and booklets, the values can be specific page numbers ("1", "3"), page number ranges such as "1-3", or a comma separated combination of both ("1,3,5-7").',
      }),
    ),
  },
  {
    description:
      'Customize and place a QR code on all the postcards, letters or self mailers in a campaign. Redirect URLs are fully customizable i.e. they can be standard single URLs for the whole campaign, or variables can be used to customize them for each recipient. More details on customizing redirect URLs can be found in <a href="https://help.lob.com/print-and-mail/designing-mail-creatives/adding-qr-codes#destination-url-and-redirects" target="_blank">our help center.</a>',
  },
)

export const WritableSchema = t.Object(
  {
    mail_type: t.Optional(MailTypeSchema),
    size: t.Optional(PostcardSizeSchema),
    qr_code: t.Optional(QrCodeCampaignsSchema),
  },
  {
    description:
      'Properties that the postcards in your Creative should have. See the `qr_code` attribute below to add a QR code to your creative.',
  },
)

export const LetterAddOnTypesSchema = t.UnionEnum(['buckslips', 'cards', 'custom_envelope'], {
  default: undefined,
})

export const UserProvidedSchema = t.Union([
  t.String({
    pattern: '^env_[a-zA-Z0-9]+$',
    description:
      'Accepts an envelope ID for any customized envelope with available inventory. If no inventory is available for the specified ID, the letter will not be sent, and an error will be returned. If the letter has more than 6 sheets, it will be sent in a blank flat envelope. Custom envelopes may be created and ordered from the dashboard. This feature is exclusive to certain customers. Upgrade to the appropriate <a href="https://dashboard.lob.com/#/settings/editions" target="_blank">Print & Mail Edition</a> to gain access.',
  }),
  t.Null(),
])

export const Writable2Schema = t.Object(
  {
    address_placement: t.Optional(AddressPlacementSchema),
    add_on_types: t.Optional(
      t.Union([
        t.Array(LetterAddOnTypesSchema, {
          minItems: 0,
          maxItems: 3,
          description: 'An array containing the types of add-ons for the Letter Creative.',
        }),
        t.Null(),
      ]),
    ),
    buckslips: t.Optional(
      t.Union([
        t.Array(BuckslipIdSchema, {
          minItems: 0,
          maxItems: 1,
          description:
            'A single-element array containing an existing buckslip id in a string format. See [buckslips](#tag/Buckslips) for more information. Note that buckslip letter campaigns require a minimum send quantity of 5,000 letters per campaign.',
        }),
        t.Null(),
      ]),
    ),
    cards: t.Optional(
      t.Union([
        t.Array(CardIdSchema, {
          minItems: 0,
          maxItems: 1,
          description:
            'A single-element array containing an existing card id in a string format. See [cards](#tag/Cards) for more information.',
        }),
        t.Null(),
      ]),
    ),
    color: ColorSchema,
    custom_envelope: t.Optional(UserProvidedSchema),
    double_sided: t.Optional(DoubleSidedSchema),
    extra_service: t.Optional(ExtraServiceSchema),
    mail_type: t.Optional(MailTypeSchema),
    qr_code: t.Optional(QrCodeCampaignsSchema),
  },
  {
    description:
      'Properties that the letters in your Creative should have. See the `qr_code` attribute below to add a QR code to your creative.',
  },
)

export const CrvFileSchema = t.Union([TmplIdSchema, LocalFilePathSchema], {
  description:
    'Notes:\n- HTML merge variables should not include delimiting whitespace.\n- All pages of a supplied PDF file must be sized at 8.5"x11", while supplied HTML will be rendered and trimmed to as many 8.5"x11" pages as necessary.\n- For design specifications, please see our <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/letter_template.pdf" target="_blank">PDF</a> and [HTML](#section/HTML-Examples) templates.\n- If a `custom_envelope` is used, follow <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/letter_custom_envelope.pdf" target="_blank">this template</a>.\n- For domestic destinations, the file limit is 60 pages single-sided or 120 pages double-sided. For international destinations, the file limit is 6 pages single-sided or 12 pages double-sided. PDFs that surpass the file limit will error, while HTML that renders more pages than the file limit will be trimmed.\n- Any letters over 6 pages single-sided or 12 pages double-sided will be placed in a <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/letter_flat_template.pdf" target="_blank">flat envelope</a> instead of the standard double window envelope.\n\nSee <a href="https://lob.com/pricing/print-mail#compare" target="_blank">pricing</a> for extra costs incurred.',
})

export const CrvInsideSchema = t.Union([TmplIdSchema, LocalFilePathSchema], {
  description:
    'The artwork to use as the inside of your self mailer creative.\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- PDF, PNG, and JPGs must be sized at 6.25"x18.25", 12.25"x9.25" or 11.25"x9.25" at 300 DPI, while supplied HTML template will be rendered to the specified `size`.\n- Be sure to leave room for address and postage information by following the templates provided here:\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/self_mailers/6x18_sfm_bifold_template.pdf" target="_blank">6x18 bifold template</a>\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/self_mailers/11x9_sfm_bifold_template.pdf" target="_blank">11x9 bifold template</a>\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/self_mailers/12x9_sfm_bifold_template.pdf" target="_blank">12x9 bifold template</a>\n\n\nSee [here](#section/HTML-Examples) for HTML examples.\n',
})

export const CrvOutsideSchema = t.Union([TmplIdSchema, LocalFilePathSchema], {
  description:
    'The artwork to use as the outside of your self mailer creative.\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- PDF, PNG, and JPGs must be sized at 6.25"x18.25", 12.25"x9.25" or 11.25"x9.25" at 300 DPI, while supplied HTML template will be rendered to the specified `size`.\n- Be sure to leave room for address and postage information by following the templates provided here:\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/self_mailers/6x18_sfm_bifold_template.pdf" target="_blank">6x18 bifold template</a>\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/self_mailers/11x9_sfm_bifold_template.pdf" target="_blank">11x9 bifold template</a>\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/self_mailers/12x9_sfm_bifold_template.pdf" target="_blank">12x9 bifold template</a>\n\n\nSee [here](#section/HTML-Examples) for HTML examples.\n',
})

export const Writable3Schema = t.Object(
  {
    mail_type: t.Optional(MailTypeSchema),
    size: t.Optional(SelfMailerSizeSchema),
    qr_code: t.Optional(QrCodeCampaignsSchema),
  },
  {
    description:
      'Properties that the self mailers in your Creative should have. See the `qr_code` attribute below to add a QR code to your creative.',
  },
)

export const CreativeWritableSchema = t.Union([
  t.Intersect([
    t.Object(
      {
        resource_type: t.Literal('postcard', { description: 'Mailpiece type for the creative' }),
        campaign_id: CmpIdSchema,
        front: CrvFrontSchema,
        back: CrvBackSchema,
        details: WritableSchema,
      },
      { title: 'Postcard Creative' },
    ),
    CreativeBaseSchema,
  ]),
  t.Intersect([
    t.Object(
      {
        resource_type: t.Literal('letter', { description: 'Mailpiece type for the creative' }),
        campaign_id: CmpIdSchema,
        details: Writable2Schema,
        file: CrvFileSchema,
      },
      { title: 'Letter Creative' },
    ),
    CreativeBaseSchema,
  ]),
  t.Intersect([
    t.Object(
      {
        resource_type: t.Literal('self_mailer', { description: 'Mailpiece type for the creative' }),
        campaign_id: CmpIdSchema,
        inside: CrvInsideSchema,
        outside: CrvOutsideSchema,
        details: Writable3Schema,
      },
      { title: 'Self Mailer Creative' },
    ),
    CreativeBaseSchema,
  ]),
])

export const RecipientInputSchema = t.Intersect([
  t.Union([t.Unknown(), t.Unknown()]),
  t.Object({
    recipient: RecipientSchema,
    primary_line: PrimaryLineUsSchema,
    secondary_line: t.Optional(SecondaryLineSchema),
    urbanization: t.Optional(UrbanizationSchema),
    city: t.Optional(
      t.Intersect([
        CityNoDescriptionSchema,
        t.String({
          description:
            'The name of the city. `city` and `state` are required if no `zip_code` is passed.',
        }),
      ]),
    ),
    state: t.Optional(
      t.String({
        maxLength: 50,
        description:
          'The <a href="https://en.wikipedia.org/wiki/ISO_3166-2:US" target="_blank">ISO 3166-2</a> two letter code or subdivision name for the state. `city` and `state` are required if no `zip_code` is passed.',
      }),
    ),
    zip_code: t.Optional(t.Intersect([t.Unknown(), ZipCodeSchema])),
  }),
])

export const IdentityValidationCompanySchema = t.Union([
  t.String({ maxLength: 500, description: 'The name of the company or firm.' }),
  t.Null(),
])

export const CompanyInputSchema = t.Intersect([
  t.Union([t.Unknown(), t.Unknown()]),
  t.Object({
    company: IdentityValidationCompanySchema,
    primary_line: PrimaryLineUsSchema,
    secondary_line: t.Optional(SecondaryLineSchema),
    urbanization: t.Optional(UrbanizationSchema),
    city: t.Optional(
      t.Intersect([
        CityNoDescriptionSchema,
        t.String({
          description:
            'The name of the city. `city` and `state` are required if no `zip_code` is passed.',
        }),
      ]),
    ),
    state: t.Optional(
      t.String({
        maxLength: 50,
        description:
          'The <a href="https://en.wikipedia.org/wiki/ISO_3166-2:US" target="_blank">ISO 3166-2</a> two letter code or subdivision name for the state. `city` and `state` are required if no `zip_code` is passed.',
      }),
    ),
    zip_code: t.Optional(
      t.Intersect([
        t.String({
          description:
            'Required if `city` and `state` are not passed in. If included, must be formatted as a US ZIP or ZIP+4 (e.g. `94107`, `941072282`, `94107-2282`).',
        }),
        ZipCodeSchema,
      ]),
    ),
  }),
])

export const IdentityValidationWritableSchema = t.Union([RecipientInputSchema, CompanyInputSchema])

export const IdentityValidationIdSchema = t.String({
  pattern: '^id_validation_[a-zA-Z0-9_]+$',
  description: 'Unique identifier prefixed with `id_validation_`.',
})

export const IdentityValidationRecipientSchema = t.Union([
  t.String({
    maxLength: 500,
    description: 'The name of the person whose identity is being validated.',
  }),
  t.Null(),
])

export const RecipientValidationSchema = t.Object({
  id: t.Optional(IdentityValidationIdSchema),
  recipient: t.Optional(IdentityValidationRecipientSchema),
  primary_line: t.Optional(PrimaryLineUsSchema),
  secondary_line: t.Optional(SecondaryLineSchema),
  urbanization: t.Optional(UrbanizationSchema),
  last_line: t.Optional(
    t.String({
      description:
        'Combination of the following applicable `components`:\n* City (`city`)\n* State (`state`)\n* ZIP code (`zip_code`)\n* ZIP+4 (`zip_code_plus_4`)\n',
    }),
  ),
  score: t.Optional(
    t.Union([
      t.Number({
        format: 'float',
        minimum: 0,
        maximum: 100,
        description:
          'A numerical score between 0 and 100 that represents the likelihood the provided name is associated with a physical address.\n',
        default: null,
      }),
      t.Null(),
    ]),
  ),
  confidence: t.Optional(
    t.UnionEnum(['high', 'medium', 'low', ''], {
      description:
        'Indicates the likelihood the recipient name and address match based on our custom internal calculation. Possible values are:\n- `high` — Has a Lob confidence score greater than 70.\n- `medium` — Has a Lob confidence score between 40 and 70.\n- `low` — Has a Lob confidence score less than 40.\n- `""` — No tracking data exists for this address.\n',
      default: undefined,
    }),
  ),
  object: t.Optional(
    t.Literal('id_validation', {
      description: 'Value is resource type.',
      default: 'id_validation',
    }),
  ),
})

export const CompanyValidationSchema = t.Object({
  id: t.Optional(IdentityValidationIdSchema),
  company: t.Optional(IdentityValidationCompanySchema),
  primary_line: t.Optional(PrimaryLineUsSchema),
  secondary_line: t.Optional(SecondaryLineSchema),
  urbanization: t.Optional(UrbanizationSchema),
  last_line: t.Optional(
    t.String({
      description:
        'Combination of the following applicable `components`:\n* City (`city`)\n* State (`state`)\n* ZIP code (`zip_code`)\n* ZIP+4 (`zip_code_plus_4`)\n',
    }),
  ),
  score: t.Optional(
    t.Union([
      t.Number({
        format: 'float',
        minimum: 0,
        maximum: 100,
        description:
          'A numerical score between 0 and 100 that represents the likelihood the provided name is associated with a physical address.\n',
        default: null,
      }),
      t.Null(),
    ]),
  ),
  confidence: t.Optional(
    t.UnionEnum(['high', 'medium', 'low', ''], {
      description:
        'Indicates the likelihood the recipient name and address match based on our custom internal calculation. Possible values are:\n- `high` — Has a Lob confidence score greater than 70.\n- `medium` — Has a Lob confidence score between 40 and 70.\n- `low` — Has a Lob confidence score less than 40.\n- `""` — No tracking data exists for this address.\n',
      default: undefined,
    }),
  ),
  object: t.Optional(
    t.Literal('id_validation', {
      description: 'Value is resource type.',
      default: 'id_validation',
    }),
  ),
})

export const IdentityValidationSchema = t.Union([
  RecipientValidationSchema,
  CompanyValidationSchema,
])

export const CommonSchema = t.Object({
  quantity: t.Optional(
    t.Integer({
      minimum: 2,
      maximum: 10000000,
      description:
        'The number of mail pieces that will be part of this Informed Delivery campaign. USPS requires that IMB Codes are in sequence, so any mail pieces sent beyond this quantity will be rejected.\n',
    }),
  ),
  status: t.Optional(t.String()),
  ride_along_url: t.Optional(
    t.String({
      pattern: '^https:\\/\\/.{5,247}$',
      minLength: 10,
      maxLength: 255,
      description:
        'To qualify as part of a promotion, the base domain must match the domain used to register the promotion.\nI.e. If the promo was registered with https://lob.com then you could use any variation of https://lob.com such as\nhttps://lob.com/promotions/promo_123\n',
    }),
  ),
  start_date: t.Optional(
    t.Date({
      description:
        'The first date that mail can be handed off to USPS and still included in the informed delivery campaign.\nThe start date must be at least two days in the future. The end date will be automatically calculated to be 45 days from the start.\nFor Target Delivery Date, recommended to set the start date to the earliest possible date (2 days from now).\n',
    }),
  ),
  brand_name: t.Optional(
    t.String({
      description:
        'The brand name you would like included in the informed delivery email. Will default to the “company” on the users account.',
    }),
  ),
  usps_title: t.Optional(
    t.String({
      description: 'Unique title for the campaign. One will be auto generated if not provided.',
    }),
  ),
  lob_campaign_id: t.Optional(
    t.Union([
      t.String({
        pattern: '^cmp_[a-zA-Z0-9]+$',
        description:
          'When sending as part of Lob’s campaign workflow, include the lob_campaign_id as part of the request to associate this Informed Delivery campaign with the Lob campaign\n',
      }),
      t.Null(),
    ]),
  ),
})

export const InfdIdSchema = t.String({
  pattern: '^infd_[a-zA-Z0-9]+$',
  example: 'infd_23g423g4234g342',
  description: 'Unique identifier prefixed with `infd_`.',
})

export const UspsCampaignIdSchema = t.String({
  pattern: '^[0-9]+$',
  example: '1200772869',
  description: 'A numberical string up to 12 characters long.',
})

export const ResponseSchema = t.Intersect([
  CommonSchema,
  t.Object({
    id: InfdIdSchema,
    object: t.Literal('informed_delivery_campaign', { description: 'Value is the resource type.' }),
    account_id: t.String({ description: 'Your Lob account id.' }),
    usps_campaign_id: UspsCampaignIdSchema,
    end_date: t.Date({
      description: 'A timestamp in ISO 8601 format of the date the campaign ends.',
    }),
    start_serial: t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The first serial number in the range of serial numbers for this campaign.\nOnly non-null when campaign is approved.\n',
      }),
      t.Null(),
    ]),
    end_serial: t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The last serial number in the range of serial numbers for this campaign.\nOnly non-null when campaign is approved.\n',
      }),
      t.Null(),
    ]),
    ride_along_image_s3_link: t.String({
      description: 'A URL link to the campaigns ride along image.',
    }),
    representative_image_s3_link: t.Union([
      t.String({ description: 'A URL link to the campaigns representative image.' }),
      t.Null(),
    ]),
    date_created: DateCreatedSchema,
    date_modified: DateModifiedSchema,
    mode: t.UnionEnum(['live', 'test'], {
      description:
        'The mode of the Informed Delivery campaign. This is set by the API token you used to create the campaign.',
      default: undefined,
    }),
    deleted: t.Boolean({ description: 'Whether the resource has been deleted.' }),
    campaign_code: t.String({
      description: 'The campaign code associated with the Informed Delivery campaign.',
    }),
    service_request_number: t.Union([
      t.String({
        description:
          'The USPS promotion service request number used to create this campaign (if there was one used).',
      }),
      t.Null(),
    ]),
  }),
])

export const WritableBaseSchema = t.Intersect([
  CommonSchema,
  t.Object({
    ride_along_image: t.Optional(
      t.Object(
        {},
        {
          description:
            'JPG Image. Maximum file size is 200 KBs. Maximum pixel size is 300 pixels wide x 200 pixels high',
        },
      ),
    ),
    representative_image: t.Optional(
      t.Object(
        {},
        {
          description:
            'JPG Image. Maximum file size is 200 KBs. Maximum pixel size is 300 pixels wide x 200 pixels high',
        },
      ),
    ),
  }),
])

export const CreateSchema = t.Intersect([
  WritableBaseSchema,
  t.Object({
    status: t.Optional(
      t.Literal('pending_approval', {
        description:
          'If setting a campaign to `pending_approval` the Informed Delivery campaign will not be active, and you can not send mail using it.\nIt will be editable in this status however, and changes can be made until `approved`.\n**NOTE** that the default status is `approved` which makes the campaign active, but un-editable.\n',
      }),
    ),
  }),
])

export const UpdateSchema = t.Intersect([
  WritableBaseSchema,
  t.Object({
    status: t.Optional(
      t.Literal('approved', {
        description:
          'After setting an Informed Delivery campaign to “approved” said campaign will activate, and you can start sending mail using it.\nYou will no longer be able to edit an Informed Delivery campaign in this status.\n',
      }),
    ),
  }),
])

export const SingleLineAddressIntlSchema = t.Object({
  address: t.String({
    maxLength: 500,
    description: 'The entire address in one string (e.g., "370 Water St C1N 1C4").\n',
  }),
  country: CountryExtendedSchema,
})

export const IntlVerificationWritableSchema = t.Union([
  MultipleComponentsIntlSchema,
  SingleLineAddressIntlSchema,
])

export const LtrIdSchema = t.String({
  pattern: '^ltr_[a-zA-Z0-9]+$',
  description: 'Unique identifier prefixed with `ltr_`.',
})

export const ReturnAddressSchema = t.Union([AdrIdSchema, InlineAddressSchema], {
  description:
    'Specifies the address the return envelope will be sent back to. This is an optional argument that is available if an account is signed up for the return envelope tracking beta, and has `return_envelope`, and `perforated_page` fields populated in the API request.',
})

export const Returned5Schema = t.Union([t.Boolean(), t.Object({})])

export const LtrUseTypeSchema = t.Union([
  t.Union([t.Literal('marketing'), t.Literal('operational'), t.Null()], {
    description:
      'The use type for each mailpiece. Can be one of marketing, operational, or null. Null use_type is only allowed if an account default use_type is selected in Account Settings. For more information on use_type, see our  [Help Center article](https://help.lob.com/print-and-mail/building-a-mail-strategy/managing-mail-settings/declaring-mail-use-type).',
  }),
  t.Null(),
])

export const LetterGeneratedBaseSchema = t.Intersect([
  GeneratedSchema,
  FromSchema,
  t.Object({
    url: t.Optional(SignedLinkSchema),
    id: LtrIdSchema,
    template_id: t.Optional(t.Intersect([t.Unknown(), TmplIdSchema])),
    template_version_id: t.Optional(
      t.Intersect([
        t.String({
          description:
            'The unique ID of the specific version of the HTML template used for the letter.',
        }),
        VrsnIdSchema,
      ]),
    ),
    campaign_id: t.Optional(CampaignIdSchema),
    use_type: LtrUseTypeSchema,
    fsc: t.Optional(
      t.Boolean({
        description:
          'This is in beta. Contact support@lob.com or your account contact to learn more. Not available for `A4` letter size.',
        default: false,
      }),
    ),
    status: t.Optional(StatusSchema),
    failure_reason: t.Optional(t.Union([FailureReasonSchema, t.Null()])),
    object: t.Optional(
      t.Literal('letter', { description: 'Value is resource type.', default: 'letter' }),
    ),
  }),
])

export const NoExtraServiceSchema = t.Intersect([
  t.Object({
    tracking_events: t.Optional(
      t.Array(TrackingEventNormalSchema, {
        description: 'An array of tracking events ordered by ascending `time`.',
      }),
    ),
    cards: t.Optional(
      t.Union([
        t.Array(CardSchema, { description: 'An array of cards associated with a specific letter' }),
        t.Null(),
      ]),
    ),
    buckslips: t.Optional(
      t.Union([
        t.Array(BuckslipSchema, {
          description: 'An array of buckslip(s) associated with a specific letter',
        }),
        t.Null(),
      ]),
    ),
    return_address: t.Optional(ReturnAddressSchema),
    description: t.Optional(ResourceDescriptionSchema),
    metadata: t.Optional(MetadataSchema),
    merge_variables: t.Optional(MergeVariablesSchema),
    send_date: t.Optional(SendDateSchema),
    mail_type: t.Optional(MailTypeSchema),
    color: ColorSchema,
    double_sided: t.Optional(DoubleSidedSchema),
    address_placement: t.Optional(AddressPlacementSchema),
    return_envelope: t.Optional(Returned5Schema),
    perforated_page: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description:
            'Required if `return_envelope` is `true`. The number of the page that should be perforated for use with the return envelope. Must be greater than or equal to `1`. The blank page added by `address_placement=insert_blank_page` will be ignored when considering the perforated page number. To see how perforation will impact your letter design, view our <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/letter_perf_template.pdf" target="_blank">perforation guide</a>.',
        }),
        t.Null(),
      ]),
    ),
    custom_envelope: t.Optional(Returned2Schema),
  }),
  LetterGeneratedBaseSchema,
])

export const RegisteredSchema = t.Intersect([
  t.Object({
    extra_service: t.Literal('registered', {
      description:
        'Add an extra service to your letter. See <a href="https://www.lob.com/pricing/print-mail#compare" target="_blank">pricing</a> for extra costs incurred.\n  * registered - provides tracking and confirmation for international addresses\n',
    }),
    tracking_number: t.Optional(
      t.Union([
        t.String({
          description:
            'The tracking number will appear here when it becomes available.\nDummy tracking numbers are not created in test mode.',
        }),
        t.Null(),
      ]),
    ),
    tracking_events: t.Optional(
      t.Array(TrackingEventNormalSchema, {
        maxItems: 0,
        description: 'Tracking events are not populated for registered letters.',
      }),
    ),
    return_address: t.Optional(ReturnAddressSchema),
    description: t.Optional(ResourceDescriptionSchema),
    metadata: t.Optional(MetadataSchema),
    merge_variables: t.Optional(MergeVariablesSchema),
    send_date: t.Optional(SendDateSchema),
    mail_type: t.Optional(MailTypeSchema),
    color: ColorSchema,
    double_sided: t.Optional(DoubleSidedSchema),
    address_placement: t.Optional(AddressPlacementSchema),
    return_envelope: t.Optional(Returned5Schema),
    perforated_page: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description:
            'Required if `return_envelope` is `true`. The number of the page that should be perforated for use with the return envelope. Must be greater than or equal to `1`. The blank page added by `address_placement=insert_blank_page` will be ignored when considering the perforated page number. To see how perforation will impact your letter design, view our <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/letter_perf_template.pdf" target="_blank">perforation guide</a>.',
        }),
        t.Null(),
      ]),
    ),
    custom_envelope: t.Optional(Returned2Schema),
  }),
  LetterGeneratedBaseSchema,
])

export const TrackingEventDetailsSchema = t.Object({
  event: t.UnionEnum(
    [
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
    ],
    {
      description:
        'Find the full table [here](#tag/Tracking-Events). A detailed substatus about the event:\n* `package_accepted` - Package has been accepted into the carrier network for delivery.\n* `package_arrived` - Package has arrived at an intermediate location in the carrier network.\n* `package_departed` - Package has departed from an intermediate location in the carrier network.\n* `package_processing` - Package is processing at an intermediate location in the carrier network.\n* `package_processed` - Package has been processed at an intermediate location.\n* `package_in_local_area` - Package is at a location near the end destination.\n* `delivery_scheduled` - Package is scheduled for delivery.\n* `out_for_delivery` - Package is out for delivery.\n* `pickup_available` - Package is available for pickup at carrier location.\n* `delivered` - Package has been delivered.\n* `package_forwarded` - Package has been forwarded.\n* `returned_to_sender` - Package is to be returned to sender.\n* `address_issue` - Address information is incorrect. Contact carrier to ensure delivery.\n* `contact_carrier` - Contact the carrier for more information.\n* `delayed` - Delivery of package is delayed.\n* `delivery_attempted` - Delivery of package has been attempted. Contact carrier to ensure delivery.\n* `delivery_rescheduled` - Delivery of package has been rescheduled.\n* `location_inaccessible` - Delivery location inaccessible to carrier. Contact carrier to ensure delivery.\n* `notice_left` - Carrier left notice during attempted delivery. Follow carrier instructions on notice.\n* `package_damaged` - Package has been damaged. Contact carrier for more details.\n* `package_disposed` - Package has been disposed.\n* `package_held` - Package held at carrier location. Contact carrier for more details.\n* `package_lost` - Package has been lost. Contact carrier for more details.\n* `package_unclaimed` - Package is unclaimed.\n* `package_undeliverable` - Package is not able to be delivered.\n* `reschedule_delivery` - Contact carrier to reschedule delivery.\n* `other` - Unrecognized carrier status.\n',
      default: undefined,
    },
  ),
  description: t.String({ description: 'The description as listed in the description for event.' }),
  notes: t.Optional(
    t.String({ description: 'Event-specific notes from USPS about the tracking event.' }),
  ),
  action_required: t.Boolean({
    description: '`true` if action is required by the end recipient, `false` otherwise.\n',
  }),
})

export const TrackingEventCertifiedSchema = t.Intersect([
  TrackingEventBaseSchema,
  t.Object({
    type: t.Literal('certified', { description: 'a Certified letter tracking event' }),
    name: t.UnionEnum(
      [
        'Mailed',
        'In Transit',
        'In Local Area',
        'Processed for Delivery',
        'Pickup Available',
        'Delivered',
        'Re-Routed',
        'Returned to Sender',
        'Issue',
      ],
      {
        description:
          'Name of tracking event for Certified letters. Letters sent with USPS Certified Mail are fully tracked by USPS, therefore their tracking events have an additional details object with more detailed information about the tracking event. Some certified tracking event names have multiple meanings, noted in the list here. See the description of the details object for the full set of combined certified tracking event name meanings.\n\n  * `Mailed` - Package has been accepted into the carrier network for delivery.\n\n  * `In Transit` - Maps to four distinct stages of transit.\n\n  * `In Local Area` - Package is at a location near the end destination.\n\n  * `Processed for Delivery` - Maps to two distinct stages of delivery.\n\n  * `Pickup Available` - Package is available for pickup at carrier location.\n\n  * `Delivered` - Package has been delivered.\n\n  * `Re-Routed` - Package has been forwarded.\n\n  * `Returned to Sender` - Package is to be returned to sender.\n\n  * `Issue` - Maps to (at least) 15 possible issues, some of which are actionable.\n',
        default: undefined,
      },
    ),
    details: t.Optional(TrackingEventDetailsSchema),
    location: t.Optional(
      t.Union([
        t.String({
          description:
            'The zip code in which the event occurred if it exists, otherwise will be the name of a Regional Distribution Center if it exists, otherwise will be null.\n',
        }),
        t.Null(),
      ]),
    ),
  }),
])

export const CertifiedSchema = t.Intersect([
  t.Object({
    extra_service: t.UnionEnum(['certified', 'certified_return_receipt'], {
      description:
        'Add an extra service to your letter. See <a href="https://www.lob.com/pricing/print-mail#compare" target="_blank">pricing</a> for extra costs incurred.\n  * `certified` - track and confirm delivery for domestic destinations. An extra sheet (1 PDF page single-sided or 2 PDF pages double-sided) is added to the beginning of your letter for address and barcode information. See here for templates: <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/letter_certified_template.pdf" target="_blank">#10 envelope</a> and <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/letter_certified_flat_template.pdf" target="_blank">flat envelope</a> (used for letters over 6 pages single-sided or 12 pages double-sided). You will not be charged for this extra sheet.\n  * `certified_return_receipt` - request an electronic copy of the recipient\'s signature to prove delivery of your certified letter\n',
      default: undefined,
    }),
    tracking_number: t.Optional(
      t.Union([
        t.String({
          description:
            'The tracking number will be here immediately upon creation.\nDummy tracking numbers are created in test mode.',
        }),
        t.Null(),
      ]),
    ),
    tracking_events: t.Array(TrackingEventCertifiedSchema, {
      description:
        'An array of certified tracking events ordered by ascending `time`. Not populated in test mode.',
    }),
    return_address: t.Optional(ReturnAddressSchema),
    description: t.Optional(ResourceDescriptionSchema),
    metadata: t.Optional(MetadataSchema),
    merge_variables: t.Optional(MergeVariablesSchema),
    send_date: t.Optional(SendDateSchema),
    mail_type: t.Optional(MailTypeSchema),
    color: ColorSchema,
    double_sided: t.Optional(DoubleSidedSchema),
    address_placement: t.Optional(AddressPlacementSchema),
    return_envelope: t.Optional(Returned5Schema),
    perforated_page: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description:
            'Required if `return_envelope` is `true`. The number of the page that should be perforated for use with the return envelope. Must be greater than or equal to `1`. The blank page added by `address_placement=insert_blank_page` will be ignored when considering the perforated page number. To see how perforation will impact your letter design, view our <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/letter_perf_template.pdf" target="_blank">perforation guide</a>.',
        }),
        t.Null(),
      ]),
    ),
    custom_envelope: t.Optional(Returned2Schema),
  }),
  LetterGeneratedBaseSchema,
])

export const LetterSchema = t.Union([
  t.Intersect([t.Unknown(), NoExtraServiceSchema]),
  t.Intersect([t.Unknown(), RegisteredSchema]),
  t.Intersect([t.Unknown(), CertifiedSchema]),
])

export const LetterDeletionSchema = t.Object(
  { id: t.Optional(LtrIdSchema), deleted: t.Optional(DeletedSchema) },
  {
    description:
      "Lob uses RESTful HTTP response codes to indicate success or failure of an API request. In general, 2xx indicates success, 4xx indicate an input error, and 5xx indicates an error on Lob's end.",
  },
)

export const UserProvided2Schema = t.Union([t.Boolean(), t.String()], {
  description:
    'Indicates if a return envelope is requested for the letter. The value corresponding to this field is by default a boolean. But if the account is signed up for custom return envelopes, the value is of type string and is `no_9_single_window` for a standard return envelope and a custom `return_envelope_id` for non-standard return envelopes.\n\nTo include a return envelope with your letter, set to `true` and specify the `perforated_page`. See <a href="https://www.lob.com/pricing/print-mail#compare" target="_blank">pricing</a> for extra costs incurred.',
  default: false,
})

export const LetterEditableSchema = t.Intersect([
  InputToSchema,
  InputFromSchema,
  EditableSchema,
  t.Object({
    file: LtrFileSchema,
    extra_service: t.Optional(ExtraServiceSchema),
    cards: t.Optional(
      t.Union([
        t.Array(CardIdSchema, {
          minItems: 0,
          maxItems: 1,
          description:
            'A single-element array containing an existing card id in a string format. See [cards](#tag/Cards) for more information. Not available for `us_legal` letter size.',
        }),
        t.Null(),
      ]),
    ),
    mail_type: t.Optional(MailTypeSchema),
    color: t.Intersect([ColorSchema, t.Unknown()]),
    double_sided: t.Optional(DoubleSidedSchema),
    address_placement: t.Optional(AddressPlacementSchema),
    return_envelope: t.Optional(UserProvided2Schema),
    perforated_page: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description:
            'Required if `return_envelope` is `true`. The number of the page that should be perforated for use with the return envelope. Must be greater than or equal to `1`. The blank page added by `address_placement=insert_blank_page` will be ignored when considering the perforated page number. To see how perforation will impact your letter design, view our <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/letter_perf_template.pdf" target="_blank">perforation guide</a>.',
        }),
        t.Null(),
      ]),
    ),
    custom_envelope: t.Optional(UserProvidedSchema),
    billing_group_id: t.Optional(BillingGroupIdSchema),
    qr_code: t.Optional(QrCodeSchema),
    use_type: LtrUseTypeSchema,
    service_request_number: t.Optional(ServiceRequestNumberSchema),
    fsc: t.Optional(
      t.Boolean({
        description:
          'This is in beta. Contact support@lob.com or your account contact to learn more. Not available for `A4` and `us_legal` letter size.',
        default: false,
      }),
    ),
    size: t.Optional(LtrSizeSchema),
    print_speed: t.Optional(PrintSpeedSchema),
  }),
])

export const PscIdSchema = t.String({
  pattern: '^psc_[a-zA-Z0-9]+$',
  description: 'Unique identifier prefixed with `psc_`.',
})

export const PostcardBaseSchema = t.Intersect([
  EditableSchema,
  t.Object({ size: t.Optional(PostcardSizeSchema) }),
])

export const PscUseTypeSchema = t.Union([
  t.Union([t.Literal('marketing'), t.Literal('operational'), t.Null()], {
    description:
      'The use type for each mailpiece. Can be one of marketing, operational, or null. Null use_type is only allowed if an account default use_type is selected in Account Settings. For more information on use_type, see our  [Help Center article](https://help.lob.com/print-and-mail/building-a-mail-strategy/managing-mail-settings/declaring-mail-use-type).',
  }),
  t.Null(),
])

export const PostcardSchema = t.Intersect([
  PostcardBaseSchema,
  GeneratedSchema,
  FromUsSchema,
  t.Object({
    id: PscIdSchema,
    front_template_id: t.Union([
      t.String({
        pattern: '^tmpl_[a-zA-Z0-9]+$',
        description:
          'The unique ID of the HTML template used for the front of the postcard. Only filled out when the request contains a valid postcard template ID.',
      }),
      t.Null(),
    ]),
    back_template_id: t.Union([
      t.String({
        pattern: '^tmpl_[a-zA-Z0-9]+$',
        description:
          'The unique ID of the HTML template used for the back of the postcard. Only filled out when the request contains a valid postcard template ID.',
      }),
      t.Null(),
    ]),
    front_template_version_id: t.Optional(
      t.Union([
        t.String({
          pattern: '^vrsn_[a-zA-Z0-9]+$',
          description:
            'The unique ID of the specific version of the HTML template used for the front of the postcard. Only filled out when the request contains a valid postcard template ID.',
        }),
        t.Null(),
      ]),
    ),
    back_template_version_id: t.Optional(
      t.Union([
        t.String({
          pattern: '^vrsn_[a-zA-Z0-9]+$',
          description:
            'The unique ID of the specific version of the HTML template used for the back of the postcard. Only filled out when the request contains a valid postcard template ID.',
        }),
        t.Null(),
      ]),
    ),
    tracking_events: t.Optional(
      t.Union([
        t.Array(TrackingEventNormalSchema, {
          description:
            'An array of tracking_event objects ordered by ascending `time`. Will not be populated for postcards created in test mode.',
        }),
        t.Null(),
      ]),
    ),
    url: SignedLinkSchema,
    campaign_id: t.Optional(CampaignIdSchema),
    use_type: t.Optional(PscUseTypeSchema),
    fsc: t.Optional(
      t.Boolean({
        description:
          'This is in beta. Contact support@lob.com or your account contact to learn more. Not available for `4x6` or `A5` postcard sizes.',
        default: false,
      }),
    ),
    status: t.Optional(StatusSchema),
    failure_reason: t.Optional(t.Union([FailureReasonSchema, t.Null()])),
    object: t.Optional(
      t.Literal('postcard', { description: 'Value is resource type.', default: 'postcard' }),
    ),
  }),
])

export const PostcardDeletionSchema = t.Object(
  { id: t.Optional(PscIdSchema), deleted: t.Optional(DeletedSchema) },
  {
    description:
      "Lob uses RESTful HTTP response codes to indicate success or failure of an API request. In general, 2xx indicates success, 4xx indicate an input error, and 5xx indicates an error on Lob's end.",
  },
)

export const PostcardEditableSchema = t.Intersect([
  PostcardBaseSchema,
  InputToSchema,
  InputFromUsSchema,
  t.Object({
    front: PscFrontSchema,
    back: PscBackSchema,
    billing_group_id: t.Optional(BillingGroupIdSchema),
    qr_code: t.Optional(QrCodeSchema),
    use_type: PscUseTypeSchema,
    service_request_number: t.Optional(ServiceRequestNumberSchema),
    fsc: t.Optional(
      t.Boolean({
        description:
          'This is in beta. Contact support@lob.com or your account contact to learn more. Not available for `4x6` or `A5` postcard sizes.',
        default: false,
      }),
    ),
    print_speed: t.Optional(PrintSpeedSchema),
  }),
])

export const ScansSchema = t.Object({
  ip_location: t.Optional(t.String()),
  scan_date: t.Optional(t.String()),
})

export const QrCodeScansSchema = t.Object({
  resource_id: t.Optional(t.String({ description: 'Unique identifier for each mail piece.' })),
  date_created: t.Optional(DateCreatedSchema),
  number_of_scans: t.Optional(
    t.Number({
      description: 'Number of times the QR Code associated with this mail piece was scanned.',
    }),
  ),
  scans: t.Optional(
    t.Array(ScansSchema, {
      description: 'Detailed scan information associated with each mail piece.',
    }),
  ),
})

export const DomainResponseSchema = t.Object({
  id: t.Optional(t.String({ description: 'Unique identifier for a domain.' })),
  domain: t.Optional(t.String({ description: 'The registered domain/hostname.' })),
  error_redirect_link: t.Optional(
    t.String({ description: 'URL to redirect customers if a short link is broken or inactive.' }),
  ),
  status: t.Optional(
    t.UnionEnum(['configured', 'not_configured'], {
      description: 'The configuration status of the domain.',
      default: undefined,
    }),
  ),
  created_at: t.Optional(t.String({ description: 'The date and time the domain was created.' })),
  updated_at: t.Optional(
    t.String({ description: 'The date and time the domain was last updated.' }),
  ),
})

export const DomainDeleteSchema = t.Object({
  id: t.Optional(t.String({ description: 'Unique identifier for a domain.' })),
  deleted: t.Optional(
    t.Boolean({ description: 'Only returned if the domain was successfully deleted.' }),
  ),
})

export const DomainsResponseSchema = t.Intersect([
  ListSchema,
  t.Object({
    data: t.Optional(t.Array(DomainResponseSchema, { description: 'List of domains.' })),
  }),
])

export const DomainSchema = t.String({ description: 'The registered domain/hostname.' })

export const ErrorRedirectLinkSchema = t.String({
  description: 'URL to redirect customers if a short link is broken or inactive.',
})

export const DomainsSchema = t.Object({
  domain: DomainSchema,
  error_redirect_link: t.Optional(ErrorRedirectLinkSchema),
})

export const RedirectLinkSchema = t.String({ description: 'The original target URL.' })

export const LinkResponseSchema = t.Object({
  id: t.Optional(t.String({ description: 'Unique identifier prefixed with `lnk_`.' })),
  title: t.Optional(t.String({ description: 'The title of the URL.' })),
  domain_id: t.Optional(
    t.String({ description: 'A unique identifier for the registered domain.' }),
  ),
  redirect_link: t.Optional(RedirectLinkSchema),
  short_link: t.Optional(
    t.String({ description: 'The shortened URL for the associated original URL.' }),
  ),
  metadata: t.Optional(MetadataSchema),
  created_at: t.Optional(t.String({ description: 'The date and time the link was created.' })),
  updated_at: t.Optional(t.String({ description: 'The date and time the link was last updated.' })),
})

export const LinkDeleteResponseSchema = t.Object({
  id: t.Optional(t.String({ description: 'Unique identifier for a link.' })),
  deleted: t.Optional(
    t.Boolean({ description: 'Only returned if the link was successfully deleted.' }),
  ),
})

export const LinkUpdateSchema = t.Object({
  title: t.Optional(t.String({ description: 'The title of the URL.' })),
  redirect_link: RedirectLinkSchema,
  metadata: t.Optional(MetadataSchema),
})

export const LinksResponseSchema = t.Intersect([
  ListSchema,
  t.Object({ data: t.Optional(t.Array(LinkResponseSchema, { description: 'List of links' })) }),
])

export const LinkSingleSchema = t.Object({
  title: t.Optional(t.String({ description: 'The title of the URL.' })),
  redirect_link: RedirectLinkSchema,
  domain: t.Optional(
    t.String({
      description: 'The registered domain to be used for the short URL.',
      default: 'lob.st',
    }),
  ),
  slug: t.Optional(
    t.String({
      description: 'The unique path for the shortened URL, if empty a unique path will be used.',
    }),
  ),
  metadata: t.Optional(MetadataSchema),
})

export const ResPrfIdSchema = t.String({
  pattern: '^res_prf_[a-zA-Z0-9]+$',
  description: 'Unique identifier prefixed with `res_prf_`.',
})

export const ResPrfResourceTypeSchema = t.UnionEnum(['postcard', 'letter', 'self_mailer'], {
  description: 'The type of resource to generate a proof for.',
  default: undefined,
})

export const ResPrfStatusSchema = t.UnionEnum(['processing', 'completed', 'failed'], {
  description: 'The processing status of the resource proof.',
  default: undefined,
})

export const IssueEntrySchema = t.Object({
  code: t.String({ description: 'A machine-readable error code.' }),
  message: t.String({ description: 'A human-readable description of the issue.' }),
  urls: t.Optional(t.Array(t.String(), { description: 'Relevant URLs for more information.' })),
})

export const ResourceProofBaseSchema = t.Object({
  template_id: t.Optional(
    t.Union([
      t.String({ description: 'The template ID associated with the resource proof, if any.' }),
      t.Null(),
    ]),
  ),
  resource_type: t.Optional(ResPrfResourceTypeSchema),
  status: t.Optional(ResPrfStatusSchema),
  thumbnails: t.Optional(
    t.Array(ThumbnailSchema, { description: 'Thumbnail images of the resource proof.' }),
  ),
  url: t.Optional(
    t.Union([t.String({ description: 'A URL to the resource proof PDF.' }), t.Null()]),
  ),
  errors: t.Optional(
    t.Array(IssueEntrySchema, { description: 'Errors encountered during processing.' }),
  ),
})

export const ResourceProofSchema = t.Intersect([
  ResourceProofBaseSchema,
  t.Object({
    id: ResPrfIdSchema,
    date_created: DateCreatedSchema,
    date_modified: DateModifiedSchema,
    object: t.String({ description: 'Value is resource type.', default: 'resource_proof' }),
  }),
])

export const ResourceProofUpdatableSchema = t.Object({
  template_id: t.Optional(
    t.Union([
      t.String({ description: 'The template ID to associate with the resource proof.' }),
      t.Null(),
    ]),
  ),
})

export const ResourceProofEditableSchema = t.Union([
  t.Object(
    {
      template_id: t.Optional(
        t.Union([
          t.String({ description: 'The template ID to associate with the resource proof.' }),
          t.Null(),
        ]),
      ),
      resource_type: t.Optional(
        t.Literal('postcard', { description: 'The type of resource to generate a proof for.' }),
      ),
      resource_parameters: t.Optional(PostcardResourceParametersSchema),
    },
    { title: 'Postcard Resource Proof' },
  ),
  t.Object(
    {
      template_id: t.Optional(
        t.Union([
          t.String({ description: 'The template ID to associate with the resource proof.' }),
          t.Null(),
        ]),
      ),
      resource_type: t.Optional(
        t.Literal('letter', { description: 'The type of resource to generate a proof for.' }),
      ),
      resource_parameters: t.Optional(LetterResourceParametersSchema),
    },
    { title: 'Letter Resource Proof' },
  ),
  t.Object(
    {
      template_id: t.Optional(
        t.Union([
          t.String({ description: 'The template ID to associate with the resource proof.' }),
          t.Null(),
        ]),
      ),
      resource_type: t.Optional(
        t.Literal('self_mailer', { description: 'The type of resource to generate a proof for.' }),
      ),
      resource_parameters: t.Optional(SelfMailerResourceParametersSchema),
    },
    { title: 'Self Mailer Resource Proof' },
  ),
])

export const SfmIdSchema = t.String({
  pattern: '^sfm_[a-zA-Z0-9]+$',
  description: 'Unique identifier prefixed with `sfm_`.',
})

export const SelfMailerBaseSchema = t.Intersect([
  EditableSchema,
  t.Object({ size: t.Optional(SelfMailerSizeSchema) }),
])

export const SfmUseTypeSchema = t.Union([
  t.Union([t.Literal('marketing'), t.Literal('operational'), t.Null()], {
    description:
      'The use type for each mailpiece. Can be one of marketing, operational, or null. Null use_type is only allowed if an account default use_type is selected in Account Settings. For more information on use_type, see our  [Help Center article](https://help.lob.com/print-and-mail/building-a-mail-strategy/managing-mail-settings/declaring-mail-use-type).',
  }),
  t.Null(),
])

export const SelfMailerSchema = t.Intersect([
  SelfMailerBaseSchema,
  GeneratedSchema,
  FromUsSchema,
  t.Object({
    id: SfmIdSchema,
    outside_template_id: t.Optional(
      t.Intersect([TmplIdSchema, t.Union([t.String(), t.Null()])], {
        description: 'The unique ID of the HTML template used for the outside of the self mailer.',
      }),
    ),
    inside_template_id: t.Optional(
      t.Intersect([TmplIdSchema, t.Union([t.String(), t.Null()])], {
        description: 'The unique ID of the HTML template used for the inside of the self mailer.',
      }),
    ),
    outside_template_version_id: t.Optional(
      t.Intersect([VrsnIdSchema, t.Union([t.String(), t.Null()])], {
        description:
          'The unique ID of the specific version of the HTML template used for the outside of the self mailer.',
      }),
    ),
    inside_template_version_id: t.Optional(
      t.Intersect([VrsnIdSchema, t.Union([t.String(), t.Null()])], {
        description:
          'The unique ID of the specific version of the HTML template used for the inside of the self mailer.',
      }),
    ),
    object: t.Optional(
      t.Literal('self_mailer', { description: 'Value is resource type.', default: 'self_mailer' }),
    ),
    tracking_events: t.Optional(
      t.Array(TrackingEventCertifiedSchema, {
        description:
          'An array of certified tracking events ordered by ascending `time`. Not populated in test mode.',
      }),
    ),
    use_type: SfmUseTypeSchema,
    url: SignedLinkSchema,
    fsc: t.Optional(
      t.Boolean({
        description:
          'This is in beta. Contact support@lob.com or your account contact to learn more. Not available for `11x9_bifold` self-mailer size.',
        default: false,
      }),
    ),
    status: t.Optional(StatusSchema),
    campaign_id: t.Optional(CampaignIdSchema),
    failure_reason: t.Optional(t.Union([FailureReasonSchema, t.Null()])),
  }),
])

export const SelfMailerDeletionSchema = t.Object(
  { id: t.Optional(SfmIdSchema), deleted: t.Optional(DeletedSchema) },
  {
    description:
      "Lob uses RESTful HTTP response codes to indicate success or failure of an API request. In general, 2xx indicates success, 4xx indicate an input error, and 5xx indicates an error on Lob's end.",
  },
)

export const SelfMailerEditableSchema = t.Intersect([
  SelfMailerBaseSchema,
  InputToSchema,
  InputFromUsSchema,
  t.Object({
    inside: t.Union([HtmlStringSchema, TmplIdSchema, RemoteFileUrlSchema, LocalFilePathSchema], {
      description:
        'The artwork to use as the inside of your self mailer.\n\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- PDF, PNG, and JPGs must be sized at 6"x18" at 300 DPI, while supplied HTML will be rendered to the specified `size`.\n- Be sure to leave room for address and postage information by following the templates provided here:\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/self_mailers/6x18_sfm_bifold_template.pdf" target="_blank">6x18 bifold template</a>\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/self_mailers/12x9_sfm_bifold_template.pdf" target="_blank">12x9 bifold template</a>\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/self_mailers/17_75x9_trifold_sfm_template.pdf" target="_blank">17.75x9 trifold template</a>\n\n\nSee [here](#section/HTML-Examples) for HTML examples.\n',
    }),
    outside: t.Union([HtmlStringSchema, TmplIdSchema, RemoteFileUrlSchema, LocalFilePathSchema], {
      description:
        'The artwork to use as the outside of your self mailer.\n\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- PDF, PNG, and JPGs must be sized at 6"x18" at 300 DPI, while supplied HTML will be rendered to the specified `size`.\n\nSee [here](#section/HTML-Examples) for HTML examples.\n',
    }),
    billing_group_id: t.Optional(BillingGroupIdSchema),
    qr_code: t.Optional(QrCodeSchema),
    use_type: SfmUseTypeSchema,
    service_request_number: t.Optional(ServiceRequestNumberSchema),
    fsc: t.Optional(
      t.Boolean({
        description:
          'This is in beta. Contact support@lob.com or your account contact to learn more. Not available for `11x9_bifold` self-mailer size.',
        default: false,
      }),
    ),
    print_speed: t.Optional(PrintSpeedSchema),
  }),
])

export const SnapPackIdSchema = t.String({
  pattern: '^ord_[0-9a-f]{26}$',
  description: 'Unique identifier prefixed with `ord_`.',
})

export const SnapPackSizeSchema = t.Literal('8.5x11', {
  description: 'Specifies the size of the snap pack.',
  default: '8.5x11',
})

export const SnapPackBaseSchema = t.Intersect([
  EditableSchema,
  t.Object({ size: t.Optional(SnapPackSizeSchema) }),
])

export const SnapPackUseTypeSchema = t.Union([
  t.Union([t.Literal('marketing'), t.Literal('operational'), t.Null()], {
    description:
      'The use type for each mailpiece. Can be one of marketing, operational, or null. Null use_type is only allowed if an account default use_type is selected in Account Settings. For more information on use_type, see our  [Help Center article](https://help.lob.com/print-and-mail/building-a-mail-strategy/managing-mail-settings/declaring-mail-use-type).',
  }),
  t.Null(),
])

export const SnapPackSchema = t.Intersect([
  SnapPackBaseSchema,
  GeneratedSchema,
  FromUsSchema,
  t.Object({
    id: SnapPackIdSchema,
    outside_template_id: t.Optional(
      t.Intersect([TmplIdSchema, t.Union([t.String(), t.Null()])], {
        description: 'The unique ID of the HTML template used for the outside of the snap pack.',
      }),
    ),
    inside_template_id: t.Optional(
      t.Intersect([TmplIdSchema, t.Union([t.String(), t.Null()])], {
        description: 'The unique ID of the HTML template used for the inside of the snap pack.',
      }),
    ),
    outside_template_version_id: t.Optional(
      t.Intersect([VrsnIdSchema, t.Union([t.String(), t.Null()])], {
        description:
          'The unique ID of the specific version of the HTML template used for the outside of the snap pack.',
      }),
    ),
    inside_template_version_id: t.Optional(
      t.Intersect([VrsnIdSchema, t.Union([t.String(), t.Null()])], {
        description:
          'The unique ID of the specific version of the HTML template used for the inside of the snap pack.',
      }),
    ),
    object: t.Optional(
      t.Literal('snap_pack', { description: 'Value is resource type.', default: 'snap_pack' }),
    ),
    tracking_events: t.Optional(
      t.Array(TrackingEventNormalSchema, {
        description:
          'An array of tracking events ordered by ascending `time`. Not populated in test mode.',
      }),
    ),
    use_type: SnapPackUseTypeSchema,
    url: SignedLinkSchema,
    fsc: t.Optional(
      t.Boolean({
        description:
          'Contact support@lob.com or your account contact to learn more. Not available for snap_pack currently.',
        default: false,
      }),
    ),
    status: t.Optional(StatusSchema),
    campaign_id: t.Optional(CampaignIdSchema),
    failure_reason: t.Optional(t.Union([FailureReasonSchema, t.Null()])),
    color: t.Optional(ColorSchema),
  }),
])

export const SnapPackDeletionSchema = t.Object(
  { id: t.Optional(SnapPackIdSchema), deleted: t.Optional(DeletedSchema) },
  {
    description:
      "Lob uses RESTful HTTP response codes to indicate success or failure of an API request. In general, 2xx indicates success, 4xx indicate an input error, and 5xx indicates an error on Lob's end.",
  },
)

export const SnapPackEditableSchema = t.Intersect([
  SnapPackBaseSchema,
  InputToSchema,
  InputFromUsSchema,
  t.Object({
    inside: t.Union([HtmlStringSchema, TmplIdSchema, RemoteFileUrlSchema, LocalFilePathSchema], {
      description:
        'The artwork to use as the inside of your snap pack.\n\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- PDF, PNG, and JPGs must be sized at 8.5"x11" at 300 DPI, while supplied HTML will be rendered to the specified `size`.\n- Be sure to leave room for address and postage information by following the template provided here:\n  - <a href="https://s3.us-west-2.amazonaws.com/public.lob.com/assets/8.5x11_Snappack_template_address.pdf" target="_blank">8.5x11 snap pack template</a>\n\n\nSee [here](#section/HTML-Examples) for HTML examples.\n',
    }),
    outside: t.Union([HtmlStringSchema, TmplIdSchema, RemoteFileUrlSchema, LocalFilePathSchema], {
      description:
        'The artwork to use as the outside of your snap pack.\n\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- PDF, PNG, and JPGs must be sized at 6"x18" at 300 DPI, while supplied HTML will be rendered to the specified `size`.\n\nSee [here](#section/HTML-Examples) for HTML examples.\n',
    }),
    billing_group_id: t.Optional(BillingGroupIdSchema),
    use_type: SnapPackUseTypeSchema,
    color: t.Optional(t.Intersect([ColorSchema, t.Unknown()])),
    qr_code: t.Optional(QrCodeSchema),
    print_speed: t.Optional(PrintSpeedSchema),
  }),
])

export const TemplateHtmlSchema = t.String({
  maxLength: 100000,
  description:
    'An HTML string of less than 100,000 characters to be used as the `published_version` of this template. See [here](#section/HTML-Examples) for guidance on designing HTML templates. Please see endpoint specific documentation for any other product-specific HTML details:\n- [Postcards](#operation/postcard_create) - `front` and `back`\n- [Self Mailers](#operation/self_mailer_create) - `inside` and `outside`\n- [Letters](#operation/letter_create) - `file`\n- [Checks](#operation/check_create) - `check_bottom` and `attachment`\n- [Cards](#operation/card_create) - `front` and `back`\n\nIf there is a syntax error with your variable names within your HTML, then an error will be thrown, e.g. using a `{{#users}}` opening tag without the corresponding closing tag `{{/users}}`.\n',
})

export const EngineSchema = t.Union([
  t.UnionEnum(['legacy', 'handlebars'], {
    description:
      "The engine used to combine HTML template with merge variables.\n  * `legacy` - Lob's original engine\n  * `handlebars`\n",
    default: 'legacy',
  }),
  t.Null(),
])

export const TemplateRequiredVarsSchema = t.Array(t.String(), {
  description:
    'An array of required variables to be used in a template. Only available for `handlebars` templates.\n',
})

export const TemplateVersionWritableSchema = t.Object({
  description: t.Optional(ResourceDescriptionSchema),
  html: TemplateHtmlSchema,
  engine: t.Optional(EngineSchema),
  required_vars: t.Optional(TemplateRequiredVarsSchema),
})

export const TemplateVersionSchema = t.Intersect([
  TemplateVersionWritableSchema,
  LobBaseSchema,
  t.Object({
    id: VrsnIdSchema,
    suggest_json_editor: t.Optional(
      t.Boolean({
        description: 'Used by frontend, true if the template uses advanced features.\n',
      }),
    ),
    merge_variables: t.Optional(
      t.Object(
        {},
        {
          description:
            "Object representing the keys of every merge variable present in the template. It has one key named 'keys', and its value is an array of strings.\n",
        },
      ),
    ),
    object: t.Optional(
      t.Literal('version', { description: 'Value is resource type.', default: 'version' }),
    ),
  }),
])

export const TemplateVersionUpdatableSchema = t.Object({
  description: t.Optional(ResourceDescriptionSchema),
  engine: t.Optional(EngineSchema),
  required_vars: t.Optional(TemplateRequiredVarsSchema),
})

export const TemplateVersionDeletionSchema = t.Object(
  { id: t.Optional(VrsnIdSchema), deleted: t.Optional(DeletedSchema) },
  {
    description:
      "Lob uses RESTful HTTP response codes to indicate success or failure of an API request. In general, 2xx indicates success, 4xx indicate an input error, and 5xx indicates an error on Lob's end.",
  },
)

export const TemplateSchema = t.Object({
  description: t.Optional(ResourceDescriptionSchema),
  id: TmplIdSchema,
  versions: t.Array(TemplateVersionSchema, {
    description:
      'An array of all non-deleted [version objects](#tag/Template-Versions) associated with the template.',
  }),
  published_version: t.Intersect([t.Unknown(), TemplateVersionSchema]),
  object: t.Optional(
    t.Literal('template', { description: 'Value is resource type.', default: 'template' }),
  ),
  metadata: t.Optional(MetadataSchema),
  date_created: t.Optional(DateCreatedSchema),
  date_modified: t.Optional(DateModifiedSchema),
  deleted: t.Optional(DeletedSchema),
})

export const TemplateUpdateSchema = t.Object({
  description: t.Optional(ResourceDescriptionSchema),
  published_version: t.Optional(
    t.Intersect([
      t.String({
        description:
          "The ID of the published version of a template you'd like to update. The published version is the one that will be used in any Print & Mail API requests that reference the specified template. Will err if the referenced `published_version` has been deleted or does not exist.",
      }),
      VrsnIdSchema,
    ]),
  ),
})

export const TemplateDeletionSchema = t.Object(
  { id: t.Optional(TmplIdSchema), deleted: t.Optional(DeletedSchema) },
  {
    description:
      "Lob uses RESTful HTTP response codes to indicate success or failure of an API request. In general, 2xx indicates success, 4xx indicate an input error, and 5xx indicates an error on Lob's end.",
  },
)

export const TemplateWritableSchema = t.Object({
  description: t.Optional(ResourceDescriptionSchema),
  html: TemplateHtmlSchema,
  metadata: t.Optional(MetadataSchema),
  engine: t.Optional(EngineSchema),
  required_vars: t.Optional(TemplateRequiredVarsSchema),
})

export const UploadUpdatableSchema = t.Object({
  originalFilename: t.Optional(
    t.String({
      title: 'Original Filename',
      description: 'Original filename provided when the upload is created.',
    }),
  ),
  requiredAddressColumnMapping: t.Optional(RequiredAddressColumnMappingSchema),
  optionalAddressColumnMapping: t.Optional(OptionalAddressColumnMappingSchema),
  metadata: t.Optional(UploadsMetadataSchema),
  mergeVariableColumnMapping: t.Optional(MergeVariableColumnMappingSchema),
})

export const UploadFileSchema = t.Object({
  message: t.Literal('File uploaded successfully', {
    title: 'Message',
    default: 'File uploaded successfully',
  }),
  filename: t.String({ title: 'Filename' }),
})

export const UploadCreateExportSchema = t.Object({
  message: t.Literal('Export is processing', { title: 'Message', default: 'Export is processing' }),
  exportId: t.String({ example: 'ex_2dafd758ed3da9c43', title: 'Export ID' }),
})

export const ExIdSchema = t.String({
  pattern: '^ex_[a-zA-Z0-9]+$',
  description: 'Unique identifier prefixed with `ex_`.',
})

export const UsAutocompletionsWritableSchema = t.Object({
  address_prefix: t.String({
    description: 'Only accepts numbers and street names in an alphanumeric format.\n',
  }),
  city: t.Optional(
    t.String({
      description:
        'An optional city input used to filter suggestions. Case insensitive and does not match partial abbreviations.\n',
    }),
  ),
  state: t.Optional(
    t.String({
      description:
        'An optional state input used to filter suggestions. Case insensitive and does not match partial abbreviations.\n',
    }),
  ),
  zip_code: t.Optional(
    t.String({
      description:
        'An optional ZIP Code input used to filter suggestions. Matches partial entries.\n',
    }),
  ),
  geo_ip_sort: t.Optional(
    t.Boolean({
      description:
        'If `true`, sort suggestions by proximity to the IP set in the `X-Forwarded-For` header.\n',
    }),
  ),
})

export const UsAutoIdSchema = t.String({
  pattern: '^us_auto_[a-zA-Z0-9]+$',
  description: 'Unique identifier prefixed with `us_auto_`.',
})

export const SuggestionsSchema = t.Object({
  primary_line: t.String({
    description:
      'The primary delivery line (usually the street address) of the address.\nCombination of the following applicable `components` (primary number &\nsecondary information may be missing or inaccurate):\n* `primary_number`\n* `street_predirection`\n* `street_name`\n* `street_suffix`\n* `street_postdirection`\n* `secondary_designator`\n* `secondary_number`\n* `pmb_designator`\n* `pmb_number`\n',
  }),
  city: CitySchema,
  state: StateSchema,
  zip_code: t.Intersect([t.Unknown(), ZipCodeSchema]),
  object: t.Optional(
    t.Literal('us_autocompletion', {
      description: 'Value is resource type.',
      default: 'us_autocompletion',
    }),
  ),
})

export const UsAutocompletionsSchema = t.Object({
  id: t.Optional(UsAutoIdSchema),
  suggestions: t.Optional(
    t.Array(SuggestionsSchema, {
      minItems: 0,
      maxItems: 10,
      description: 'An array of objects representing suggested addresses.\n',
    }),
  ),
  object: t.Optional(
    t.Literal('us_autocompletion', {
      description: 'Value is resource type.',
      default: 'us_autocompletion',
    }),
  ),
})

export const LocationSchema = t.Object({
  latitude: t.Union([
    t.Number({
      format: 'float',
      minimum: -90,
      maximum: 90,
      description:
        'A positive or negative decimal indicating the geographic latitude of the address, specifying the north-to-south position of a location. This should be input with `longitude` to pinpoint locations on a map.\n',
    }),
    t.Null(),
  ]),
  longitude: t.Union([
    t.Number({
      format: 'float',
      minimum: -180,
      maximum: 180,
      description:
        'A positive or negative decimal indicating the geographic longitude of the address, specifying the north-to-south position of a location. This should be input with `latitude` to pinpoint locations on a map.\n',
    }),
    t.Null(),
  ]),
})

export const ReverseGeocodeIdSchema = t.String({
  pattern: '^us_reverse_geocode_[a-zA-Z0-9_]+$',
  description: 'Unique identifier prefixed with `us_reverse_geocode_`.',
})

export const ComponentsSchema = t.Object(
  {
    zip_code: t.String({ pattern: '^\\d{5}$', description: 'The 5-digit ZIP code' }),
    zip_code_plus_4: t.Intersect([t.Unknown(), ZipCodePlus4Schema]),
  },
  {
    description:
      'A nested object containing a breakdown of each component of a reverse geocoded response.',
  },
)

export const LocationAnalysisSchema = t.Object(
  {
    latitude: t.Union([
      t.Number({
        format: 'float',
        minimum: -90,
        maximum: 90,
        description:
          'A positive or negative decimal indicating the geographic latitude of the address, specifying the north-to-south position of a location. This should be used with `longitude` to pinpoint locations on a map. Will not be returned for undeliverable addresses or military addresses (state is `AA`, `AE`, or `AP`).\n',
      }),
      t.Null(),
    ]),
    longitude: t.Union([
      t.Number({
        format: 'float',
        minimum: -180,
        maximum: 180,
        description:
          'A positive or negative decimal indicating the geographic longitude of the address, specifying the north-to-south position of a location. This should be used with `latitude` to pinpoint locations on a map. Will not be returned for undeliverable addresses or military addresses (state is `AA`, `AE`, or `AP`).\n',
      }),
      t.Null(),
    ]),
    distance: t.Number({
      format: 'float',
      description: 'The distance from the input location to this exact zip code in miles.\n',
    }),
  },
  {
    description:
      'A nested object containing a breakdown of the analysis of a reverse geocoded location.',
  },
)

export const AddressesSchema = t.Object({
  components: t.Optional(ComponentsSchema),
  location_analysis: t.Optional(LocationAnalysisSchema),
})

export const ReverseGeocodeSchema = t.Object({
  id: t.Optional(ReverseGeocodeIdSchema),
  addresses: t.Optional(t.Array(AddressesSchema, { description: 'list of addresses\n' })),
  object: t.Optional(
    t.Literal('us_reverse_geocode_lookup', {
      description: 'Value is resource type.',
      default: 'us_reverse_geocode_lookup',
    }),
  ),
})

export const SingleLineAddressSchema = t.Object({
  address: t.String({
    maxLength: 500,
    description:
      'The entire address in one string (e.g., "210 King Street 94107"). _Does not support a recipient and will error when other payload parameters are provided._\n',
  }),
})

export const UsVerificationsWritableSchema = t.Union([
  MultipleComponentsSchema,
  SingleLineAddressSchema,
])

export const Zip5Schema = t.Object({
  zip_code: t.String({ pattern: '^\\d{5}$', example: '94107', description: 'A 5-digit ZIP code.' }),
})

export const ZipIdSchema = t.String({
  pattern: '^us_zip_[a-zA-Z0-9]+$',
  description: 'Unique identifier prefixed with `us_zip_`.',
})

export const ZipLookupCitySchema = t.Object({
  city: CitySchema,
  state: StateSchema,
  county: CountySchema,
  county_fips: CountyFipsSchema,
  preferred: t.Boolean({
    example: true,
    description:
      'Indicates whether or not the city is the <a href="https://en.wikipedia.org/wiki/ZIP_Code#ZIP_Codes_and_previous_zoning_lines" target="_blank">USPS default city</a> (preferred city) of a ZIP code. There is only one preferred city per ZIP code, which will always be in position 0 in the array of cities.\n',
  }),
})

export const ZipSchema = t.Intersect([
  Zip5Schema,
  t.Object({
    id: ZipIdSchema,
    cities: t.Array(ZipLookupCitySchema, {
      description:
        'An array of city objects containing valid cities for the `zip_code`. Multiple cities will be returned if more than one city is associated with the input ZIP code.\n',
    }),
    zip_code_type: ZipCodeTypeSchema,
    object: t.Literal('us_zip_lookup', {
      description: 'Value is resource type.',
      default: 'us_zip_lookup',
    }),
  }),
])

export const PostcardTypesSchema = t.UnionEnum(
  [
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
  ],
  { description: 'Unique identifier referring to status of postcard', default: undefined },
)

export const SelfMailerTypesSchema = t.UnionEnum(
  [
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
  ],
  { description: 'Unique identifier referring to status of self mailer', default: undefined },
)

export const LetterTypesSchema = t.UnionEnum(
  [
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
  ],
  { description: 'Unique identifier referring to status of letter', default: undefined },
)

export const CheckTypesSchema = t.UnionEnum(
  [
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
  ],
  { description: 'Unique identifier referring to status of check', default: undefined },
)

export const AddressTypesSchema = t.UnionEnum(['address.created', 'address.deleted'], {
  description: 'Unique identifier referring to status of address',
  default: undefined,
})

export const BankAccountTypesSchema = t.UnionEnum(
  ['bank_account.created', 'bank_account.deleted', 'bank_account.verified'],
  { description: 'Unique identifier referring to status of bank account', default: undefined },
)

export const EventTypeSchema = t.Object({
  id: t.Union([
    PostcardTypesSchema,
    SelfMailerTypesSchema,
    LetterTypesSchema,
    CheckTypesSchema,
    AddressTypesSchema,
    BankAccountTypesSchema,
  ]),
  enabled_for_test: t.Boolean({
    description:
      'Value is `true` if the event type is enabled in both the test and live environments and `false` if it is only enabled in the live environment.',
  }),
  resource: t.UnionEnum(
    ['postcards', 'self mailers', 'letters', 'checks', 'addresses', 'bank accounts'],
    { default: undefined },
  ),
  object: t.Literal('event_type', {
    description: 'Value is resource type.',
    default: 'event_type',
  }),
})

export const EventsSchema = t.Object({
  id: t.String({
    pattern: '^evt_[a-zA-Z0-9_]+$',
    description: 'Unique identifier prefixed with `evt_`.',
  }),
  body: t.Object(
    {},
    {
      description:
        'The body of the associated resource as they were at the time of the event, i.e. the [postcard object](#operation/postcard_retrieve), [the letter object](#operation/letter_retrieve), [the check object](#operation/check_retrieve), [the address object](#operation/address_retrieve), or [the bank account object](#operation/bank_account_retrieve). For `.deleted` events, the body matches the response for the corresponding delete endpoint for that resource (e.g. the [postcard delete response](#operation/postcard_delete)).',
    },
  ),
  reference_id: t.String({
    description: 'Unique identifier of the related resource for the event.',
  }),
  event_type: EventTypeSchema,
  date_created: DateCreatedSchema,
  object: t.Literal('event', { description: 'Value is resource type.', default: 'event' }),
})
