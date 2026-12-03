import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AdrIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^adr_[a-zA-Z0-9]+$/)),
  v.description('Unique identifier prefixed with `adr_`.'),
)

export type AdrId = v.InferOutput<typeof AdrIdSchema>

export const AddressFieldsUsSchema = v.object({
  address_line1: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(64)),
    v.description('The primary number, street name, and directional information.'),
  ),
  address_line2: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(64))),
      v.description("An optional field containing any information which can't fit into line 1."),
    ),
  ),
  address_city: v.pipe(v.string(), v.maxCodePoints(200)),
  address_state: v.pipe(
    v.pipe(v.string(), v.regex(/^[a-zA-Z]{2}$/)),
    v.description('2 letter state short-name code'),
  ),
  address_zip: v.pipe(
    v.pipe(v.string(), v.regex(/^\d{5}(-\d{4})?$/)),
    v.description('Must follow the ZIP format of `12345` or ZIP+4 format of `12345-1234`.\n'),
  ),
})

export type AddressFieldsUs = v.InferOutput<typeof AddressFieldsUsSchema>

export const ResourceDescriptionSchema = v.pipe(
  v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
  v.description(
    'An internal description that identifies this resource. Must be no longer than 255 characters.\n',
  ),
)

export type ResourceDescription = v.InferOutput<typeof ResourceDescriptionSchema>

export const CompanySchema = v.pipe(
  v.nullable(v.pipe(v.string(), v.maxCodePoints(40))),
  v.description(
    'Either `name` or `company` is required, you may also add both. Must be no longer than 40 characters. If both `name` and `company` are provided, they will be printed on two separate lines above the rest of the address. This field can be used for any secondary recipient information which is not part of the actual mailing address (Company Name, Department, Attention Line, etc).\n',
  ),
)

export type Company = v.InferOutput<typeof CompanySchema>

export const MetadataSchema = v.pipe(
  v.record(v.string(), v.string()),
  v.description(
    'Use metadata to store custom information for tagging and labeling back to your internal systems. Must be an object with up to 20 key-value pairs. Keys must be at most 40 characters and values must be at most 500 characters. Neither can contain the characters `"` and `\\`. i.e. \'{"customer_id" : "NEWYORK2015"}\' Nested objects are not supported.  See [Metadata](#section/Metadata) for more information.',
  ),
)

export type Metadata = v.InferOutput<typeof MetadataSchema>

export const AddressEditableUsSchema = v.intersect([
  AddressFieldsUsSchema,
  v.union([v.any(), v.any()]),
])

export type AddressEditableUs = v.InferOutput<typeof AddressEditableUsSchema>

export const InlineAddressUsSchema = v.intersect([
  AddressEditableUsSchema,
  v.pipe(
    v.looseObject({}),
    v.check((input) =>
      ['address_line1', 'address_city', 'address_state', 'address_zip'].every(
        (key) => key in input,
      ),
    ),
  ),
])

export type InlineAddressUs = v.InferOutput<typeof InlineAddressUsSchema>

export const AddressFieldsIntlSchema = v.pipe(
  v.looseObject({
    address_line1: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(200)),
      v.description('The primary number, street name, and directional information.'),
    ),
    address_line2: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(200))),
        v.description("An optional field containing any information which can't fit into line 1."),
      ),
    ),
    address_city: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(200)))),
    address_state: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(200)))),
    address_zip: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(40))),
        v.description('Optional postal code.'),
      ),
    ),
  }),
  v.check((input) => ['address_country'].every((key) => key in input)),
)

export type AddressFieldsIntl = v.InferOutput<typeof AddressFieldsIntlSchema>

export const CountryExtendedSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description(
    'Must be a 2 letter country short-name code (ISO 3166). Does not accept `US`, `AS`, `PR`, `FM`, `GU`, `MH`, `MP`, `PW`, or `VI`. For these addresses, please use the US verification API. Also does not accept `PS`, which is not currently supported.',
  ),
)

export type CountryExtended = v.InferOutput<typeof CountryExtendedSchema>

export const AddressEditableIntlSchema = v.intersect([
  AddressFieldsIntlSchema,
  v.union([v.any(), v.any()]),
])

export type AddressEditableIntl = v.InferOutput<typeof AddressEditableIntlSchema>

export const InlineAddressIntlSchema = v.intersect([
  AddressEditableIntlSchema,
  v.pipe(
    v.looseObject({}),
    v.check((input) => ['address_line1', 'address_country'].every((key) => key in input)),
  ),
  v.union([v.any(), v.any()]),
])

export type InlineAddressIntl = v.InferOutput<typeof InlineAddressIntlSchema>

export const InlineAddressSchema = v.union([InlineAddressUsSchema, InlineAddressIntlSchema])

export type InlineAddress = v.InferOutput<typeof InlineAddressSchema>

export const InputToSchema = v.partial(
  v.object({
    to: v.pipe(
      v.union([AdrIdSchema, InlineAddressSchema]),
      v.description(
        'Must either be an address ID or an inline object with correct address parameters. If an object is used, an address will be created, corrected, and standardized for free whenever possible using our US Address Verification engine (if it is a US address), and returned back with an ID. Depending on your <a href="https://dashboard.lob.com/#/settings/editions" target="_blank">Print & Mail Edition</a>, US addresses may also be run through <a href="#tag/National-Change-of-Address">National Change of Address Linkage(NCOALink)</a>. Non-US addresses will be standardized into uppercase only. If a US address used does not meet your account’s <a href="https://dashboard.lob.com/#/settings/account" target="_blank">US Mail strictness setting</a>, the request will fail. <a href="https://help.lob.com/print-and-mail/all-about-addresses" target="_blank">Lob Guide: Verification of Mailing Addresses</a>',
      ),
    ),
  }),
)

export type InputTo = v.InferOutput<typeof InputToSchema>

export const InputFromUsSchema = v.partial(
  v.object({
    from: v.pipe(
      v.union([AdrIdSchema, InlineAddressUsSchema]),
      v.description(
        '*Required* if `to` address is international. Must either be an address ID or an inline object with correct address parameters. Must either be an address ID or an inline object with correct address parameters. All addresses will be standardized into uppercase without being modified by verification.',
      ),
    ),
  }),
)

export type InputFromUs = v.InferOutput<typeof InputFromUsSchema>

export const PostcardSizeSchema = v.pipe(
  v.optional(v.picklist(['4x6', '6x9', '6x11']), '4x6'),
  v.description(
    'Specifies the size of the postcard. Only `4x6` postcards can be sent to international destinations.\n',
  ),
)

export type PostcardSize = v.InferOutput<typeof PostcardSizeSchema>

export const MergeVariablesSchema = v.pipe(
  v.nullable(v.object({})),
  v.description(
    'You can input a merge variable payload object to your template or QR code redirect URLs to render dynamic content. For example, if you have a template like: `{{variable_name}}`, pass in `{"variable_name": "Harry"}` to render `Harry`. `merge_variables` must be an object. Any type of value is accepted as long as the object is valid JSON; you can use `strings`, `numbers`, `booleans`, `arrays`, `objects`, or `null`. The max length of the object is 25,000 characters. If you call `JSON.stringify` on your object, it can be no longer than 25,000 characters. Your variable names cannot contain any whitespace or any of the following special characters: `!`, `"`, `#`, `%`, `&`, `\'`, `(`, `)`, `*`, `+`, `,`, `/`, `;`, `<`, `=`, `>`, `@`, `[`, `\\`, `]`, `^`, `` ` ``, `{`, `|`, `}`, `~`. More instructions can be found in <a href="https://help.lob.com/print-and-mail/designing-mail-creatives/dynamic-personalization#using-html-and-merge-variables-10" target="_blank">our guide to using html and merge variables</a>. Depending on your <a href="https://dashboard.lob.com/#/settings/account" target="_blank">Merge Variable strictness</a> setting, if you define variables in your HTML but do not pass them here, you will either receive an error or the variable will render as an empty string. These settings only apply on HTML templates and not on QR code redirect URLs.',
  ),
)

export type MergeVariables = v.InferOutput<typeof MergeVariablesSchema>

export const HtmlStringSchema = v.pipe(
  v.pipe(v.string(), v.regex(/</), v.maxCodePoints(10000)),
  v.description('An HTML string of under 10,000 characters.'),
)

export type HtmlString = v.InferOutput<typeof HtmlStringSchema>

export const TmplIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^tmpl_[a-zA-Z0-9]+$/)),
  v.description(
    'Unique identifier prefixed with `tmpl_`. ID of a saved [HTML template](#section/HTML-Templates).',
  ),
)

export type TmplId = v.InferOutput<typeof TmplIdSchema>

export const RemoteFileUrlSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^https:\/\/[-a-zA-Z0-9@:%._+~#=\/]{1,256}.(html?|pdf|png|jpg)$/)),
  v.description(
    'The location of a remote file. Remote URLs have a 5 MB file size limit and must be downloaded within 40 seconds.\n',
  ),
)

export type RemoteFileUrl = v.InferOutput<typeof RemoteFileUrlSchema>

export const LocalFilePathSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^(?!https:\/\/)[a-zA-Z0-9@:%._+~#=\/]{1,256}.(html?|pdf|png|jpg)$/)),
  v.description('The path to a local file.'),
)

export type LocalFilePath = v.InferOutput<typeof LocalFilePathSchema>

export const PscFrontSchema = v.pipe(
  v.union([HtmlStringSchema, TmplIdSchema, RemoteFileUrlSchema, LocalFilePathSchema]),
  v.description(
    'The artwork to use as the front of your postcard.\n\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- PDF, PNG, and JPGs must be sized at 4.25"x6.25", 6.25"x9.25", or 6.25"x11.25" at 300 DPI, while supplied HTML will be rendered to the specified `size`.\n\nSee [here](#section/HTML-Examples) for HTML examples.\n',
  ),
)

export type PscFront = v.InferOutput<typeof PscFrontSchema>

export const PscBackSchema = v.pipe(
  v.union([HtmlStringSchema, TmplIdSchema, RemoteFileUrlSchema, LocalFilePathSchema]),
  v.description(
    'The artwork to use as the back of your postcard.\n\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- PDF, PNG, and JPGs must be sized at 4.25"x6.25", 6.25"x9.25", or 6.25"x11.25" at 300 DPI, while supplied HTML will be rendered to the specified `size`.\n- Be sure to leave room for address and postage information by following the templates provided here:\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/postcards/4x6_postcard.pdf" target="_blank">4x6 template</a>\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/postcards/6x9_postcard.pdf" target="_blank">6x9 template</a>\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/postcards/6x11_postcard.pdf" target="_blank">6x11 template</a>\n\n\nSee [here](#section/HTML-Examples) for HTML examples.\n',
  ),
)

export type PscBack = v.InferOutput<typeof PscBackSchema>

export const PostcardResourceParametersSchema = v.intersect([
  InputToSchema,
  InputFromUsSchema,
  v.pipe(
    v.looseObject({
      size: v.optional(PostcardSizeSchema),
      merge_variables: v.optional(MergeVariablesSchema),
      front: PscFrontSchema,
      back: PscBackSchema,
    }),
    v.check((input) => ['to'].every((key) => key in input)),
  ),
])

export type PostcardResourceParameters = v.InferOutput<typeof PostcardResourceParametersSchema>

export const _0Schema = v.partial(
  v.object({
    template_id: v.pipe(
      v.nullable(v.string()),
      v.description('The template ID to associate with the resource proof.'),
    ),
    resource_type: v.pipe(
      v.literal('postcard'),
      v.description('The type of resource to generate a proof for.'),
    ),
    resource_parameters: PostcardResourceParametersSchema,
  }),
)

export type _0 = v.InferOutput<typeof _0Schema>

export const InputFromSchema = v.partial(
  v.object({
    from: v.pipe(
      v.union([AdrIdSchema, InlineAddressSchema]),
      v.description(
        'Must either be an address ID or an inline object with correct address parameters. Must be a US address unless using a `custom_envelope`. All addresses will be standardized into uppercase without being modified by verification.',
      ),
    ),
  }),
)

export type InputFrom = v.InferOutput<typeof InputFromSchema>

export const LtrFileSchema = v.pipe(
  v.union([
    HtmlStringSchema,
    TmplIdSchema,
    RemoteFileUrlSchema,
    v.pipe(v.string(), v.regex(/^(?!https:\/\/)[a-zA-Z0-9@:%._+~#=\/]{1,256}.(html?|pdf)$/)),
  ]),
  v.description(
    'Notes:\n- HTML merge variables should not include delimiting whitespace.\n- All pages of a supplied PDF file must be sized at 8.5"x11", while supplied HTML will be rendered and trimmed to as many 8.5"x11" pages as necessary.\n- For design specifications, please see our <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/letter_template.pdf" target="_blank">PDF</a> and [HTML](#section/HTML-Examples) templates.\n- If a `custom_envelope` is used, follow <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/letter_custom_envelope.pdf" target="_blank">this template</a>.\n- For domestic destinations, the file limit is 60 pages single-sided or 120 pages double-sided. For international destinations, the file limit is 6 pages single-sided or 12 pages double-sided. PDFs that surpass the file limit will error, while HTML that renders more pages than the file limit will be trimmed.\n- Any letters over 6 pages single-sided or 12 pages double-sided will be placed in a <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/letter_flat_template.pdf" target="_blank">flat envelope</a> instead of the standard double window envelope.\n\nSee <a href="https://lob.com/pricing/print-mail#compare" target="_blank">pricing</a> for extra costs incurred.',
  ),
)

export type LtrFile = v.InferOutput<typeof LtrFileSchema>

export const ColorSchema = v.pipe(
  v.boolean(),
  v.description(
    'Set this key to `true` if you would like to print in color. Set to `false` if you would like to print in black and white.',
  ),
)

export type Color = v.InferOutput<typeof ColorSchema>

export const DoubleSidedSchema = v.pipe(
  v.optional(v.boolean(), true),
  v.description(
    'Set this attribute to `true` for double sided printing, or `false` for for single sided printing. Defaults to `true`.',
  ),
)

export type DoubleSided = v.InferOutput<typeof DoubleSidedSchema>

export const AddressPlacementSchema = v.pipe(
  v.optional(
    v.picklist([
      'top_first_page',
      'insert_blank_page',
      'bottom_first_page_center',
      'bottom_first_page',
    ]),
    'top_first_page',
  ),
  v.description(
    'Specifies the location of the address information that will show through the double-window envelope. To see how this will impact your letter design, view our letter template.\nSome values are exclusive to certain customers. Upgrade to the appropriate <a href="https://dashboard.lob.com/#/settings/editions" target="_blank">Print & Mail Edition</a> to gain access.\n  * `top_first_page` - (default) print address information at the top of your provided first page\n  * `insert_blank_page` - insert a blank address page at the beginning of your file (you will be charged for the extra page)\n  * `bottom_first_page_center` - **(exclusive, deprecation planned within a few months)** print address information at the bottom center of your provided first page\n  * `bottom_first_page` - **(exclusive)** print address information at the bottom of your provided first page\n',
  ),
)

export type AddressPlacement = v.InferOutput<typeof AddressPlacementSchema>

export const LtrSizeSchema = v.pipe(
  v.optional(v.picklist(['us_letter', 'us_legal']), 'us_letter'),
  v.description(
    'Specifies the size of the letter. It accepts two values `us_letter` and `us_legal`. If the [Lob-Version header](#tag/Versioning-and-Changelog) in the request is set to `2024-01-01` and above, the `size` property is automatically included with the default value of `us_letter`, unless explicitly specified.\n\nPlease note that attempting to include the `size` property in the request with the `Lob-Version` header predating to `2024-01-01` will result in an error.\n',
  ),
)

export type LtrSize = v.InferOutput<typeof LtrSizeSchema>

export const LetterResourceParametersSchema = v.intersect([
  InputToSchema,
  InputFromSchema,
  v.pipe(
    v.looseObject({
      merge_variables: v.optional(MergeVariablesSchema),
      file: LtrFileSchema,
      color: v.optional(ColorSchema, false),
      double_sided: v.optional(DoubleSidedSchema),
      address_placement: v.optional(AddressPlacementSchema),
      size: v.optional(LtrSizeSchema),
    }),
    v.check((input) => ['to', 'from'].every((key) => key in input)),
  ),
])

export type LetterResourceParameters = v.InferOutput<typeof LetterResourceParametersSchema>

export const _1Schema = v.partial(
  v.object({
    template_id: v.pipe(
      v.nullable(v.string()),
      v.description('The template ID to associate with the resource proof.'),
    ),
    resource_type: v.pipe(
      v.literal('letter'),
      v.description('The type of resource to generate a proof for.'),
    ),
    resource_parameters: LetterResourceParametersSchema,
  }),
)

export type _1 = v.InferOutput<typeof _1Schema>

export const SelfMailerSizeSchema = v.pipe(
  v.optional(
    v.picklist(['6x18_bifold', '11x9_bifold', '12x9_bifold', '17.75x9_trifold']),
    '6x18_bifold',
  ),
  v.description(
    'Specifies the size of the self mailer. The `17.75x9_trifold` size is in beta. Contact support@lob.com or your account contact to learn more.',
  ),
)

export type SelfMailerSize = v.InferOutput<typeof SelfMailerSizeSchema>

export const SelfMailerResourceParametersSchema = v.intersect([
  InputToSchema,
  InputFromUsSchema,
  v.pipe(
    v.looseObject({
      size: v.optional(SelfMailerSizeSchema),
      merge_variables: v.optional(MergeVariablesSchema),
      inside: v.pipe(
        v.union([HtmlStringSchema, TmplIdSchema, RemoteFileUrlSchema, LocalFilePathSchema]),
        v.description(
          'The artwork to use as the inside of your self mailer.\n\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- PDF, PNG, and JPGs must be sized at 6"x18" at 300 DPI, while supplied HTML will be rendered to the specified `size`.\n- Be sure to leave room for address and postage information by following the templates provided here:\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/self_mailers/6x18_sfm_bifold_template.pdf" target="_blank">6x18 bifold template</a>\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/self_mailers/12x9_sfm_bifold_template.pdf" target="_blank">12x9 bifold template</a>\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/self_mailers/17_75x9_trifold_sfm_template.pdf" target="_blank">17.75x9 trifold template</a>\n\n\nSee [here](#section/HTML-Examples) for HTML examples.\n',
        ),
      ),
      outside: v.pipe(
        v.union([HtmlStringSchema, TmplIdSchema, RemoteFileUrlSchema, LocalFilePathSchema]),
        v.description(
          'The artwork to use as the outside of your self mailer.\n\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- PDF, PNG, and JPGs must be sized at 6"x18" at 300 DPI, while supplied HTML will be rendered to the specified `size`.\n\nSee [here](#section/HTML-Examples) for HTML examples.\n',
        ),
      ),
    }),
    v.check((input) => ['to'].every((key) => key in input)),
  ),
])

export type SelfMailerResourceParameters = v.InferOutput<typeof SelfMailerResourceParametersSchema>

export const _2Schema = v.partial(
  v.object({
    template_id: v.pipe(
      v.nullable(v.string()),
      v.description('The template ID to associate with the resource proof.'),
    ),
    resource_type: v.pipe(
      v.literal('self_mailer'),
      v.description('The type of resource to generate a proof for.'),
    ),
    resource_parameters: SelfMailerResourceParametersSchema,
  }),
)

export type _2 = v.InferOutput<typeof _2Schema>

export const LobCreditsBalanceSchema = v.object({
  balance: v.pipe(
    v.number(),
    v.description("Account's current balance of Lob Credits. Can be positive, negative, or zero."),
    v.metadata({ examples: [1000] }),
  ),
})

export type LobCreditsBalance = v.InferOutput<typeof LobCreditsBalanceSchema>

export const DateFilterSchema = v.pipe(
  v.record(v.string(), v.string()),
  v.description(
    'Filter by ISO-8601 date or datetime, e.g. `{ "gt": "2012-01-01", "lt": "2012-01-31T12:34:56Z" }` where `gt` is >, `lt` is <, `gte` is ≥, and `lte` is ≤.',
  ),
)

export type DateFilter = v.InferOutput<typeof DateFilterSchema>

export const FailureStatusCodeSchema = v.pipe(
  v.union([
    v.literal(401),
    v.literal(403),
    v.literal(404),
    v.literal(413),
    v.literal(422),
    v.literal(429),
    v.literal(500),
  ]),
  v.description(
    'A conventional HTTP status code:\n  * `401` - Authorization error with your API key or account\n  * `403` - Forbidden error with your API key or account\n  * `404` - The requested item does not exist\n  * `413` - Payload too large\n  * `422` - The query or body parameters did not pass validation\n  * `429` - Too many requests have been sent with an API key in a given amount of time\n  * `500` - An internal server error occurred, please contact support@lob.com\n',
  ),
)

export type FailureStatusCode = v.InferOutput<typeof FailureStatusCodeSchema>

export const ErrorSchema = v.pipe(
  v.object({
    error: v.object({
      message: v.pipe(
        v.string(),
        v.description('A human-readable message with more details about the error'),
        v.metadata({
          examples: ['Rate limit exceeded. Please wait 5 seconds and try your request again.'],
        }),
      ),
      status_code: FailureStatusCodeSchema,
      code: v.pipe(
        v.picklist([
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
        ]),
        v.description(
          'A pre-defined string identifying an error. Error codes fall into three categories:\n\n**GENERIC**\n* `bad_request` - 422: an invalid request was made. See error message for details.\n* `conflict` - 409/422: this operation would leave data in a conflicted state.\n* `feature_limit_reached` - 403: the account has reached its resource limit and requires upgrading to add more.\n* `internal_server_error` - 500: an error has occured on Lob\'s servers. Please try request again.\n* `invalid` - 422: an invalid request was made. See error message for details.\n* `not_deletable` - 422: an attempt was made to delete a resource, but the resource cannot be deleted.\n* `not_found` - 404: the requested resource was not found.\n* `request_timeout` - 408: the request took too long. Please try again.\n* `service_unavailable` - 503: the Lob servers are temporarily unavailable. Please try agian.\n* `unrecognized_endpoint` - 404: the requested endpoint doesn\'t exist.\n* `unsupported_lob_version` - 422: an unsupported Lob API version was requested.\n\n**ADVANCED**\n* `address_length_exceeds_limit` - 422: the sum of to.address_line1 and to.address_line2 cannot surpass 50 characters.\n* `bank_account_already_verified` - 422: the bank account has already been verified.\n* `bank_error` - 422: there\'s an issue with the bank account.\n* `billing_address_required` - 403: in order to create a live mail piece, your account needs to set up a billing address.\n* `custom_envelope_inventory_depleted` - 422: custom envelope inventory is depleted, and more will need to be ordered.\n* `deleted_bank_account` - 404: checks cannot be created with a deleted bank account.\n* `failed_deliverability_strictness` - 422: the `to` address doesn\'t meet strictness requirements. See <a href="https://dashboard.lob.com/#/settings/account" target="_blank">Account Settings</a> to configure strictness.\n* `file_pages_below_min` - 422: not enough pages.\n* `file_pages_exceed_max` - 422: too many pages.\n* `file_size_exceeds_limit` - 422: the file size is too large. See description for details.\n* `foreign_return_address` - 422: the `from` address must be a US address.\n* `inconsistent_page_dimensions` - 422: all pages of the input file must have the same dimensions.\n* `invalid_bank_account` - 422: the provided bank routing number is invalid.\n* `invalid_bank_account_verification` - 422: verification amounts do not match.\n* `invalid_check_international` - 422: checks cannot be sent internationally.\n* `invalid_country_covid` - 422: the postal service in the specified country is currently unable to process the request due to COVID-19 restrictions.\n* `invalid_file` - 422: the file is invalid.\n* `invalid_file_dimensions` - 422: file dimensions are incorrect for the selected mail type.\n* `invalid_file_download_time` - 422: file download from remote server took too long.\n* `invalid_file_url` - 422: the file URL when creating a resource is invalid.\n* `invalid_image_dpi` - 422: DPI must be at least 300.\n* `invalid_international_feature` - 422: the specified product cannot be sent to the destination.\n* `invalid_perforation_return_envelope` - 422: both `return_envelope` and `perforation` must be used together.\n* `invalid_template_html` - 422: the provided HTML is invalid.\n* `mail_use_type_can_not_be_null` - 422: use_type must be one of "marketing" or "operational". Alternatively, an admin can set the account default use type in Account Settings.\n* `merge_variable_required` - 422: a required merge variable is missing.\n* `merge_variable_whitespace` - 422: merge variable names cannot contain whitespace.\n* `payment_method_unverified` - 401: you must have a verified bank account or credit card to submit live requests.\n* `pdf_encrypted` - 422: an encrypted PDF was provided.\n* `special_characters_restricted` - 422: cannot use special characters for merge variable names.\n* `unembedded_fonts` - 422: the provided PDF contains non-standard unembedded fonts. See description for details.\n\n**AUTHENTICATION**\n* `email_required` - 401: account must have a verified email address before creating live resources.\n* `invalid_api_key` - 401/403: the API key is invalid.\n* `publishable_key_not_allowed` - 403: the requested operation needs a secret key, not a publishable key. See [API Keys](#section/API-Keys) for more information.\n* `rate_limit_exceeded` - 429: requests were sent too quickly and must be slowed down.\n* `unauthorized` - 401: the request isn\'t authorized.\n* `unauthorized_token` - 401: token isn\'t authorized.\n',
        ),
      ),
    }),
  }),
  v.description(
    "Lob uses RESTful HTTP response codes to indicate success or failure of an API request. In general, 2xx indicates success, 4xx indicate an input error, and 5xx indicates an error on Lob's end.",
  ),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const ObjectSchema = v.pipe(v.string(), v.description('Value is resource type.'))

export type Object = v.InferOutput<typeof ObjectSchema>

export const CountSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.description('number of resources in a set'),
)

export type Count = v.InferOutput<typeof CountSchema>

export const ListSchema = v.pipe(
  v.partial(
    v.object({
      object: ObjectSchema,
      next_url: v.pipe(v.nullable(v.string()), v.description('Url of next page of items in list.')),
      previous_url: v.pipe(
        v.nullable(v.string()),
        v.description('Url of previous page of items in list.'),
      ),
      count: CountSchema,
      total_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Indicates the total number of records. Provided when the request specifies an "include" query parameter',
        ),
      ),
    }),
  ),
  v.description('Multiple items returned in order'),
)

export type List = v.InferOutput<typeof ListSchema>

export const DateCreatedSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.description('A timestamp in ISO 8601 format of the date the resource was created.'),
)

export type DateCreated = v.InferOutput<typeof DateCreatedSchema>

export const DateModifiedSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.description('A timestamp in ISO 8601 format of the date the resource was last modified.'),
)

export type DateModified = v.InferOutput<typeof DateModifiedSchema>

export const DeletedSchema = v.pipe(
  v.boolean(),
  v.description('Only returned if the resource has been successfully deleted.'),
)

export type Deleted = v.InferOutput<typeof DeletedSchema>

export const LobBaseSchema = v.object({
  date_created: DateCreatedSchema,
  date_modified: DateModifiedSchema,
  deleted: v.optional(DeletedSchema),
  object: ObjectSchema,
})

export type LobBase = v.InferOutput<typeof LobBaseSchema>

export const AddressUsSchema = v.intersect([
  LobBaseSchema,
  v.pipe(
    v.union([v.any(), v.any()]),
    v.metadata({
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
  ),
])

export type AddressUs = v.InferOutput<typeof AddressUsSchema>

export const AddressIntlSchema = v.intersect([
  LobBaseSchema,
  v.pipe(
    v.union([v.any(), v.any()]),
    v.metadata({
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
  ),
])

export type AddressIntl = v.InferOutput<typeof AddressIntlSchema>

export const AddressSchema = v.union([AddressUsSchema, AddressIntlSchema])

export type Address = v.InferOutput<typeof AddressSchema>

export const AddressEditableSchema = v.union([AddressEditableUsSchema, AddressEditableIntlSchema])

export type AddressEditable = v.InferOutput<typeof AddressEditableSchema>

export const AddressDeletionSchema = v.pipe(
  v.partial(v.object({ id: AdrIdSchema, deleted: DeletedSchema })),
  v.description(
    "Lob uses RESTful HTTP response codes to indicate success or failure of an API request. In general, 2xx indicates success, 4xx indicate an input error, and 5xx indicates an error on Lob's end.",
  ),
)

export type AddressDeletion = v.InferOutput<typeof AddressDeletionSchema>

export const BankIdNoDescriptionSchema = v.pipe(v.string(), v.regex(/^bank_[a-zA-Z0-9]+$/))

export type BankIdNoDescription = v.InferOutput<typeof BankIdNoDescriptionSchema>

export const BankIdSchema = v.intersect([
  BankIdNoDescriptionSchema,
  v.pipe(v.string(), v.description('Unique identifier prefixed with `bank_`.')),
])

export type BankId = v.InferOutput<typeof BankIdSchema>

export const CentsSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))

export type Cents = v.InferOutput<typeof CentsSchema>

export const BankAccountVerifySchema = v.union([
  v.strictObject({
    amounts: v.pipe(
      v.pipe(v.array(CentsSchema), v.length(2)),
      v.description(
        'In live mode, an array containing the two microdeposit amounts (in cents) placed in the bank account. In test mode, no microdeposits will be placed, so any two integers between `1` and `100` will work.',
      ),
    ),
  }),
  v.strictObject({
    descriptor_code: v.pipe(
      v.pipe(v.string(), v.regex(/^[Ss][Mm][A-Za-z0-9]{4}$/), v.codePoints(6)),
      v.description(
        'The 6-character code (beginning with `SM`) found in the statement descriptor of the $0.01 microdeposit placed in the bank account.',
      ),
    ),
  }),
])

export type BankAccountVerify = v.InferOutput<typeof BankAccountVerifySchema>

export const BankAccountBaseSchema = v.object({
  description: v.optional(ResourceDescriptionSchema),
  routing_number: v.pipe(
    v.pipe(v.string(), v.codePoints(9)),
    v.description(
      'Must be a <a href="https://www.frbservices.org/index.html" target="_blank">valid US routing number</a>.',
    ),
  ),
  account_number: v.pipe(v.string(), v.maxCodePoints(17)),
  account_type: v.pipe(
    v.picklist(['company', 'individual']),
    v.description('The type of entity that holds the account.'),
  ),
  signatory: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(30)),
    v.description(
      'The signatory associated with your account. This name will be printed on checks created with this bank account. If you prefer to use a custom signature image on your checks instead, please create your bank account from the <a href="https://dashboard.lob.com/#/login" target="_blank">Dashboard</a>.',
    ),
  ),
  check_template: v.optional(
    v.pipe(
      v.picklist(['common', 'jpm']),
      v.description(
        'The check template used for printing. The defualt value is `common`. If you bank with JP Morgan Chase and wish to use Positive Pay use the `jpm` template. `jpm` requires additional information to be provided.',
      ),
    ),
  ),
  fractional_routing_number: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The fractional routing number for your home bank account. Required for the `jpm` check template only. Please contact a bank representative if you do not know the fractional routing number associated with your home bank institution.',
      ),
    ),
  ),
  city: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The city associated with your home bank account. Required for the `jpm` check template only. Please contact a bank representative if you do not know the city associated with your home bank institution.',
      ),
    ),
  ),
  state: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The state associated with your home bank account. Required for the `jpm` check template only. Please contact a bank representative if you do not know the state associated with your home bank institution.',
      ),
    ),
  ),
  zipcode: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The zipcode associated with your home bank account. Required for the `jpm` check template only. Please contact a bank representative if you do not know the zipcode associated with your home bank institution.',
      ),
    ),
  ),
  metadata: v.optional(MetadataSchema),
})

export type BankAccountBase = v.InferOutput<typeof BankAccountBaseSchema>

export const SignedLinkSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^https:\/\/lob-assets.com\/(letters|postcards|bank-accounts|checks|self-mailers|cards|order-creatives)\/([a-z]{3,4}_[a-z0-9]{15,16}|[a-z]{3}_[a-z0-9]{26}_[a-z]{4}_[a-z0-9]{26})('|_signature)(.pdf|_thumb_[a-z]+_[0-9]+.png|.png)?(version=[a-z0-9]*&)expires=[0-9]{10}&signature=[a-zA-Z0-9-_]+/,
    ),
  ),
  v.description(
    'A [signed link](#section/Asset-URLs) served over HTTPS. The link returned will expire in 30 days to prevent mis-sharing. Each time a GET request is initiated, a new signed URL will be generated.',
  ),
)

export type SignedLink = v.InferOutput<typeof SignedLinkSchema>

export const BankAccountSchema = v.pipe(
  v.intersect([
    BankAccountBaseSchema,
    LobBaseSchema,
    v.object({
      id: BankIdSchema,
      signature_url: v.optional(
        v.intersect([
          v.pipe(
            v.nullable(v.string()),
            v.description('A [signed link](#section/Asset-URLs) to the signature image.'),
          ),
          SignedLinkSchema,
        ]),
      ),
      bank_name: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The name of the bank based on the provided routing number, e.g. `JPMORGAN CHASE BANK`.',
          ),
        ),
      ),
      verified: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'A bank account must be verified before a check can be created. More info [here](#operation/bank_account_verify).',
        ),
      ),
      microdeposit_type: v.optional(
        v.pipe(
          v.nullable(v.picklist(['amounts', 'descriptor_code'])),
          v.description(
            'The type of microdeposit verification required for this bank account. Always present when `verified` is `false`; `null` once the account is verified. Use this value to determine which field to submit to `POST /v1/bank_accounts/:id/verify`: `amounts` (an array of two integers) or `descriptor_code` (the 6-character code from the bank statement).',
          ),
        ),
      ),
      object: v.pipe(
        v.optional(v.literal('bank_account'), 'bank_account'),
        v.description('Value is resource type.'),
      ),
    }),
  ]),
  v.metadata({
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
  }),
)

export type BankAccount = v.InferOutput<typeof BankAccountSchema>

export const BankDeletionSchema = v.pipe(
  v.partial(v.object({ id: BankIdSchema, deleted: DeletedSchema })),
  v.description(
    "Lob uses RESTful HTTP response codes to indicate success or failure of an API request. In general, 2xx indicates success, 4xx indicate an input error, and 5xx indicates an error on Lob's end.",
  ),
)

export type BankDeletion = v.InferOutput<typeof BankDeletionSchema>

export const BgIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^bg_[a-zA-Z0-9]+$/)),
  v.description('Unique identifier prefixed with `bg_`.'),
)

export type BgId = v.InferOutput<typeof BgIdSchema>

export const BgDescriptionSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(255)),
  v.description('Description of the billing group.'),
)

export type BgDescription = v.InferOutput<typeof BgDescriptionSchema>

export const NameSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(255)),
  v.description('Name of the billing group.'),
)

export type Name = v.InferOutput<typeof NameSchema>

export const BillingGroupBaseSchema = v.partial(
  v.object({ description: BgDescriptionSchema, name: NameSchema }),
)

export type BillingGroupBase = v.InferOutput<typeof BillingGroupBaseSchema>

export const BillingGroupSchema = v.intersect([
  BillingGroupBaseSchema,
  v.object({
    id: v.optional(BgIdSchema),
    date_created: v.optional(DateCreatedSchema),
    date_modified: v.optional(DateModifiedSchema),
    object: v.pipe(
      v.optional(v.literal('billing_group'), 'billing_group'),
      v.description('Value is resource type.'),
    ),
  }),
])

export type BillingGroup = v.InferOutput<typeof BillingGroupSchema>

export const BillingGroupEditableSchema = v.intersect([BillingGroupBaseSchema, v.any()])

export type BillingGroupEditable = v.InferOutput<typeof BillingGroupEditableSchema>

export const BookletIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^ord_[0-9a-f]{26}$/)),
  v.description('Unique identifier prefixed with `ord_`.'),
)

export type BookletId = v.InferOutput<typeof BookletIdSchema>

export const EvntIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^evnt_[a-zA-Z0-9]+$/)),
  v.description('Unique identifier prefixed with `evnt_`.'),
)

export type EvntId = v.InferOutput<typeof EvntIdSchema>

export const TrackingEventBaseSchema = v.pipe(
  v.object({
    id: EvntIdSchema,
    time: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('A timestamp in ISO 8601 format of the date USPS registered the event.'),
      ),
    ),
    date_created: DateCreatedSchema,
    date_modified: DateModifiedSchema,
    object: v.intersect([ObjectSchema, v.optional(v.literal('tracking_event'), 'tracking_event')]),
  }),
  v.description(
    'As mail pieces travel through the mail stream, USPS scans their unique barcodes, and Lob processes these mail scans to generate tracking events.',
  ),
)

export type TrackingEventBase = v.InferOutput<typeof TrackingEventBaseSchema>

export const TrackingEventNormalSchema = v.intersect([
  TrackingEventBaseSchema,
  v.object({
    type: v.pipe(
      v.literal('normal'),
      v.description('non-Certified postcards, self mailers, letters, checks and snap packs'),
    ),
    name: v.pipe(
      v.picklist([
        'Mailed',
        'In Transit',
        'In Local Area',
        'Processed for Delivery',
        'Delivered',
        'Re-Routed',
        'Returned to Sender',
        'International Exit',
      ]),
      v.description(
        'Name of tracking event (for normal postcards, self mailers, letters, checks and snap packs):\n\n  * `Mailed` - The mailpiece has been handed off to and accepted by USPS\n    and is en route. <a href="https://help.lob.com/print-and-mail/getting-data-and-results/tracking-your-mail#mailed-tracking-events-4" target="_blank">More about\n    Mailed.</a>\n    Note this data is only available in Enterprise editions of\n    Lob. <a href="https://lob.com/support/contact#contact" target="_blank">Contact Sales</a> if\n    you want access to this feature.\n\n  * `In Transit` - The mailpiece is being processed at the entry/origin facility.\n\n  * `In Local Area` - The mailpiece is being processed at the destination facility.\n\n  * `Processed for Delivery` - The mailpiece has been greenlit for\n    delivery at the recipient\'s nearest postal facility. The mailpiece\n    should reach the mailbox within 1 business day of this tracking\n    event.\n\n  * `Delivered` - The mail piece has been delivered to \n    the recipient’s address. The final scan is generated when the mail \n    carrier\'s GPS unit leaves the delivery area.\n\n  * `Re-Routed` - The mailpiece is re-routed due to recipient change of\n    address, address errors, or USPS relabeling of barcode/ID tag\n    area.\n\n  * `Returned to Sender` - The mailpiece is being returned to sender due\n    to barcode, ID tag area, or address errors.\n  \n  * `International Exit` - The mail piece has been processed to \n    ship to a destination abroad. This is typically the last \n    scan a US-originated international mail piece will receive \n    from the USPS.\n\n<a href="https://help.lob.com/print-and-mail/getting-data-and-results/tracking-your-mail#mailed-tracking-events-4" target="_blank">More about tracking</a>\n',
      ),
    ),
    details: v.optional(
      v.pipe(v.nullable(v.null()), v.description('Will be `null` for `type=normal` events')),
    ),
    location: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('The zip code in which the scan event occurred. Null for `Mailed` events.\n'),
      ),
    ),
  }),
])

export type TrackingEventNormal = v.InferOutput<typeof TrackingEventNormalSchema>

export const SendDateSchema = v.pipe(
  v.union([v.any(), v.any()]),
  v.description(
    'A timestamp in ISO 8601 format which specifies a date after the current time and up to 180 days in the future to send the letter off for production. Setting a send date overrides the default [cancellation window](#section/Cancellation-Windows) applied to the mailpiece. Until the `send_date` has passed, the mailpiece can be canceled. If a date in the format `2017-11-01` is passed, it will evaluate to midnight UTC of that date (`2017-11-01T00:00:00.000Z`). If a datetime is passed, that exact time will be used. A `send_date` passed with no time zone will default to UTC, while a `send_date` passed with a time zone will be converted to UTC.',
  ),
)

export type SendDate = v.InferOutput<typeof SendDateSchema>

export const MailTypeSchema = v.pipe(
  v.optional(v.picklist(['usps_first_class', 'usps_standard']), 'usps_first_class'),
  v.description(
    'A string designating the mail postage type:\n* `usps_first_class` - (default)\n* `usps_standard` - a <a href="https://lob.com/pricing/print-mail#compare" target="_blank">cheaper option</a> which is\nless predictable and takes longer to deliver. `usps_standard` cannot be used with `4x6`\npostcards or for any postcards sent outside of the United States.\n',
  ),
)

export type MailType = v.InferOutput<typeof MailTypeSchema>

export const ThumbnailSchema = v.partial(
  v.object({ small: SignedLinkSchema, medium: SignedLinkSchema, large: SignedLinkSchema }),
)

export type Thumbnail = v.InferOutput<typeof ThumbnailSchema>

export const ExpectedDeliveryDateSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  v.description(
    "A date in YYYY-MM-DD format of the mailpiece's expected delivery date based on its `send_date`.",
  ),
)

export type ExpectedDeliveryDate = v.InferOutput<typeof ExpectedDeliveryDateSchema>

export const GeneratedSchema = v.object({
  to: AddressSchema,
  carrier: v.optional(v.literal('USPS'), 'USPS'),
  thumbnails: v.optional(v.array(ThumbnailSchema)),
  expected_delivery_date: v.optional(ExpectedDeliveryDateSchema),
  date_created: v.optional(DateCreatedSchema),
  date_modified: v.optional(DateModifiedSchema),
  deleted: v.optional(DeletedSchema),
})

export type Generated = v.InferOutput<typeof GeneratedSchema>

export const FromSchema = v.partial(v.object({ from: AddressSchema }))

export type From = v.InferOutput<typeof FromSchema>

export const VrsnIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^vrsn_[a-zA-Z0-9]+$/)),
  v.description('Unique identifier prefixed with `vrsn_`.'),
)

export type VrsnId = v.InferOutput<typeof VrsnIdSchema>

export const CampaignIdSchema = v.pipe(
  v.nullable(v.pipe(v.string(), v.regex(/^(cmp|camp)_[a-zA-Z0-9]+$/))),
  v.description(
    'Denotes resources created by the provided campaign id, prefixed with `cmp_`. In the case of snap packs, booklets, and letters with size `us_legal`, however, the campaign id is prefixed with `camp_` instead of `cmp_`.',
  ),
)

export type CampaignId = v.InferOutput<typeof CampaignIdSchema>

export const BookletUseTypeSchema = v.pipe(
  v.nullable(v.picklist(['marketing', 'operational'])),
  v.description(
    'The use type for each mailpiece. Can be one of marketing, operational, or null. Null use_type is only allowed if an account default use_type is selected in Account Settings. For more information on use_type, see our  [Help Center article](https://help.lob.com/print-and-mail/building-a-mail-strategy/managing-mail-settings/declaring-mail-use-type).',
  ),
)

export type BookletUseType = v.InferOutput<typeof BookletUseTypeSchema>

export const BookletSizeSchema = v.pipe(
  v.optional(v.literal('8.375x5.375'), '8.375x5.375'),
  v.description('Specifies the size of the booklet.\n'),
)

export type BookletSize = v.InferOutput<typeof BookletSizeSchema>

export const BookletPagesSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.description(
    'Pages specifies the total number of pages in a booklet, where four pages make up one sheet. Pages must always be in increments of four to maintain booklet integrity. For a booklet with dimensions of 8.375x5.375 inches, we allow for 8, 12, 16, 20, 24, 28, or 32 pages.',
  ),
)

export type BookletPages = v.InferOutput<typeof BookletPagesSchema>

export const StatusSchema = v.pipe(
  v.picklist(['processed', 'rendered', 'failed']),
  v.description(
    'A string describing the PDF render status:\n* `processed` - the rendering process is currently in progress.\n* `rendered` - a PDF has been successfully rendered of the mailpiece.\n* `failed` - one or more issues has caused the rendering process to fail.\n',
  ),
)

export type Status = v.InferOutput<typeof StatusSchema>

export const BookletSourceMaterialSchema = v.pipe(
  v.optional(v.literal('60# Gloss Text'), '60# Gloss Text'),
  v.description(
    "Defines the material used to create the mail piece, specifically for booklets.  This property is directly tied to the size of the booklet, ensuring that the appropriate material is selected based on the booklet's dimensions. For booklets with `size` equal to `8.375x5.375` inches, the default source material is `60# Gloss Text`.",
  ),
)

export type BookletSourceMaterial = v.InferOutput<typeof BookletSourceMaterialSchema>

export const FailureReasonErrorSchema = v.pipe(
  v.partial(
    v.object({
      url: v.pipe(v.nullable(v.string()), v.description('Failed URL of asset')),
      host: v.pipe(v.nullable(v.string()), v.description('URL host')),
      path: v.pipe(v.nullable(v.string()), v.description('URL path')),
      protocol: v.pipe(v.nullable(v.string()), v.description('Network protocol')),
      remediation: v.pipe(
        v.nullable(v.string()),
        v.description('Instructions on how to resolve the error'),
      ),
      error_type: v.pipe(
        v.nullable(v.string()),
        v.description('HTTP response status code message or service defined error'),
      ),
      status_code: v.pipe(
        v.nullable(v.number()),
        v.description('HTTP response status codes if the error is asset related'),
      ),
    }),
  ),
  v.description('Failure error details'),
)

export type FailureReasonError = v.InferOutput<typeof FailureReasonErrorSchema>

export const FailureReasonSchema = v.pipe(
  v.partial(
    v.object({
      remediation: v.pipe(v.string(), v.description('Instructions on how to resolve the error')),
      failure_reason: v.pipe(v.string(), v.description('Reason failure occurred')),
      errors: v.nullable(v.array(FailureReasonErrorSchema)),
    }),
  ),
  v.description('An object describing the reason for failure if the resource failed to render.'),
)

export type FailureReason = v.InferOutput<typeof FailureReasonSchema>

export const BookletGeneratedBaseSchema = v.intersect([
  GeneratedSchema,
  FromSchema,
  v.pipe(
    v.looseObject({
      url: v.optional(SignedLinkSchema),
      id: BookletIdSchema,
      template_id: v.optional(
        v.intersect([
          v.pipe(
            v.any(),
            v.description('The unique ID of the HTML template used for the booklet.'),
          ),
          TmplIdSchema,
        ]),
      ),
      template_version_id: v.optional(
        v.intersect([
          v.pipe(
            v.string(),
            v.description(
              'The unique ID of the specific version of the HTML template used for the booklet.',
            ),
          ),
          VrsnIdSchema,
        ]),
      ),
      campaign_id: v.optional(CampaignIdSchema),
      use_type: BookletUseTypeSchema,
      size: v.optional(BookletSizeSchema),
      pages: v.optional(BookletPagesSchema),
      fsc: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'This is in beta. Contact support@lob.com or your account contact to learn more.',
        ),
      ),
      status: v.optional(StatusSchema),
      source_material: v.optional(BookletSourceMaterialSchema),
      failure_reason: v.optional(v.nullable(FailureReasonSchema)),
      object: v.pipe(
        v.optional(v.literal('booklet'), 'booklet'),
        v.description('Value is resource type.'),
      ),
    }),
    v.check((input) => ['from'].every((key) => key in input)),
  ),
])

export type BookletGeneratedBase = v.InferOutput<typeof BookletGeneratedBaseSchema>

export const BookletSchema = v.intersect([
  v.partial(
    v.object({
      tracking_events: v.pipe(
        v.array(TrackingEventNormalSchema),
        v.description('An array of tracking events ordered by ascending `time`.'),
      ),
      description: ResourceDescriptionSchema,
      metadata: MetadataSchema,
      merge_variables: MergeVariablesSchema,
      send_date: SendDateSchema,
      mail_type: MailTypeSchema,
    }),
  ),
  BookletGeneratedBaseSchema,
])

export type Booklet = v.InferOutput<typeof BookletSchema>

export const BookletDeletionSchema = v.pipe(
  v.partial(v.object({ id: BookletIdSchema, deleted: DeletedSchema })),
  v.description(
    "Lob uses RESTful HTTP response codes to indicate success or failure of an API request. In general, 2xx indicates success, 4xx indicate an input error, and 5xx indicates an error on Lob's end.",
  ),
)

export type BookletDeletion = v.InferOutput<typeof BookletDeletionSchema>

export const PrintSpeedSchema = v.pipe(
  v.optional(v.nullable(v.literal('core')), 'core'),
  v.description(
    'A string designating the mail speed type:\n* `core` - 2 production business days\n',
  ),
)

export type PrintSpeed = v.InferOutput<typeof PrintSpeedSchema>

export const EditableSchema = v.partial(
  v.object({
    description: ResourceDescriptionSchema,
    metadata: MetadataSchema,
    mail_type: MailTypeSchema,
    merge_variables: MergeVariablesSchema,
    send_date: SendDateSchema,
    print_speed: PrintSpeedSchema,
  }),
)

export type Editable = v.InferOutput<typeof EditableSchema>

export const BookletFileSchema = v.pipe(
  v.union([
    HtmlStringSchema,
    TmplIdSchema,
    RemoteFileUrlSchema,
    v.pipe(v.string(), v.regex(/^(?!https:\/\/)[a-zA-Z0-9@:%._+~#=\/]{1,256}.(html?|pdf)$/)),
  ]),
  v.description(
    'Notes:\n- HTML merge variables should not include delimiting whitespace.\n- All pages of a supplied PDF file must be sized per the `size` attribute, while supplied HTML will be rendered and trimmed to as many `size` pages as necessary.\n- For design specifications, please see our <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/letter_template.pdf" target="_blank">PDF</a> and [HTML](#section/HTML-Examples) templates.\nSee <a href="https://lob.com/pricing/print-mail#compare" target="_blank">pricing</a> for extra costs incurred.',
  ),
)

export type BookletFile = v.InferOutput<typeof BookletFileSchema>

export const BillingGroupIdSchema = v.pipe(
  v.string(),
  v.description(
    'An optional string with the billing group ID to tag your usage with. Is used for billing purposes. Requires special activation to use. See <a href="#tag/Billing-Groups">Billing Group API</a> for more information.',
  ),
)

export type BillingGroupId = v.InferOutput<typeof BillingGroupIdSchema>

export const QrCodeSchema = v.pipe(
  v.object({
    position: v.pipe(
      v.literal('relative'),
      v.description(
        "Sets how a QR code is being positioned in the document. Together with this, you should provide one of 'top' or 'bottom', and one of 'left' or 'right'.",
      ),
    ),
    top: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'Vertical distance (in inches) to place QR code from the top. Only allowed if "bottom" isn\'t provided.',
        ),
      ),
    ),
    right: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'Horizontal distance (in inches) to place QR code from the right. Only allowed if "left" isn\'t provided.',
        ),
      ),
    ),
    left: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'Horizontal distance (in inches) to place QR code from the left. Only allowed if "right" isn\'t provided.',
        ),
      ),
    ),
    bottom: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'Vertical distance (in inches) to place QR code from the bottom. Only allowed if "top" isn\'t provided.',
        ),
      ),
    ),
    redirect_url: v.pipe(
      v.string(),
      v.description(
        'The url to redirect the user when a QR code is scanned. The URL can be a literal URL, a template URL containing merge variables, or consist entirely of merge variables. For example, `https://www.example.com` or `https://www.example.com?q={{name}}` or `{{name}}`, respectively. When a merge variable exists in the URL, it is replaced with data from merge_variables. If the variable does not exist, then nothing with be replaced and the destination URL will be the same as the input URL. More details on merge variables can be found in <a href="https://help.lob.com/print-and-mail/designing-mail-creatives/adding-qr-codes#destination-url-and-redirects" target="_blank">our help center</a>.',
      ),
    ),
    width: v.pipe(
      v.number(),
      v.description(
        'The size (in inches) of the QR code with a minimum of 1 inch. All QR codes are generated as a square.',
      ),
    ),
    pages: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Specify the pages where the QR code should be stamped in a comma separated format. Your QR code can be printed in the same position on multiple pages. For postcards, the values should either be "front", "back" (for either front or back) or "front,back" (for the QR code to be printed on both sides). For self-mailers and snap packs, the values should either be "inside", "outside" (for either inside or outside) or "inside,outside" (for the QR code to be printed on both sides). For letters and booklets, the values can be specific page numbers ("1", "3"), page number ranges such as "1-3", or a comma separated combination of both ("1,3,5-7").',
        ),
      ),
    ),
    logo: v.optional(
      v.pipe(
        v.partial(
          v.object({
            url: v.pipe(
              v.pipe(v.string(), v.regex(/^https:\/\/[-a-zA-Z0-9@:%._+~#=\/]{1,256}.(png|jpe?g)$/)),
              v.description(
                'The public URL of the logo image to be retrieved and placed over the center of the QR code.',
              ),
            ),
          }),
        ),
        v.description(
          'Allows specifying a logo to be placed over the center of the QR code.  Logos must be in PNG or JPEG format and have a maximum file size of 1 MB.',
        ),
      ),
    ),
    style: v.optional(
      v.pipe(
        v.partial(
          v.object({
            background_color: v.pipe(
              v.pipe(v.string(), v.regex(/^#[A-Fa-f0-9]{6}$/)),
              v.description(
                'The background color of the QR code in hexadecimal format. For example, `#000000` is black and `#FFFFFF` is white.',
              ),
            ),
            foreground_color: v.pipe(
              v.pipe(v.string(), v.regex(/^#[A-Fa-f0-9]{6}$/)),
              v.description(
                'The foreground color of the QR code in hexadecimal format. For example, `#000000` is black and `#FFFFFF` is white.',
              ),
            ),
          }),
        ),
        v.description('Customizes the appearance of the QR code.'),
      ),
    ),
  }),
  v.description('Customize and place a QR code on the creative at the required position.'),
)

export type QrCode = v.InferOutput<typeof QrCodeSchema>

export const BookletEditableSchema = v.intersect([
  InputToSchema,
  InputFromSchema,
  EditableSchema,
  v.pipe(
    v.looseObject({
      file: BookletFileSchema,
      mail_type: v.optional(MailTypeSchema),
      billing_group_id: v.optional(BillingGroupIdSchema),
      qr_code: v.optional(QrCodeSchema),
      use_type: BookletUseTypeSchema,
      fsc: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'This is in beta. Contact support@lob.com or your account contact to learn more. Not available for `A4` and `us_legal` letter size.',
        ),
      ),
      size: BookletSizeSchema,
      pages: BookletPagesSchema,
      source_material: v.optional(BookletSourceMaterialSchema),
      print_speed: v.optional(PrintSpeedSchema),
    }),
    v.check((input) => ['to', 'from'].every((key) => key in input)),
  ),
])

export type BookletEditable = v.InferOutput<typeof BookletEditableSchema>

export const BuckslipDescriptionSchema = v.pipe(
  v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
  v.description('Description of the buckslip.'),
)

export type BuckslipDescription = v.InferOutput<typeof BuckslipDescriptionSchema>

export const BuckslipBaseSchema = v.object({
  description: v.optional(BuckslipDescriptionSchema),
  size: v.pipe(
    v.optional(v.literal('8.75x3.75'), '8.75x3.75'),
    v.description('The size of the buckslip'),
  ),
})

export type BuckslipBase = v.InferOutput<typeof BuckslipBaseSchema>

export const BuckslipIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^bck_[a-zA-Z0-9]+$/)),
  v.description('Unique identifier prefixed with `bck_`.'),
)

export type BuckslipId = v.InferOutput<typeof BuckslipIdSchema>

export const BoIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^bo_[a-zA-Z0-9]+$/)),
  v.description('Unique identifier prefixed with `bo_`.'),
)

export type BoId = v.InferOutput<typeof BoIdSchema>

export const BuckslipOrderSchema = v.intersect([
  LobBaseSchema,
  v.object({
    id: v.optional(BoIdSchema),
    buckslip_id: v.optional(BuckslipIdSchema),
    status: v.optional(
      v.pipe(
        v.picklist(['pending', 'printing', 'available', 'cancelled', 'depleted']),
        v.description('The status of the buckslip order.'),
      ),
    ),
    quantity_ordered: v.pipe(
      v.optional(v.number(), 0),
      v.description('The quantity of buckslips ordered.'),
    ),
    unit_price: v.pipe(
      v.optional(v.number(), 0),
      v.description('The unit price for the buckslip order.'),
    ),
    inventory: v.pipe(
      v.optional(v.number(), 0),
      v.description('The inventory of the buckslip order.'),
    ),
    cancelled_reason: v.optional(v.pipe(v.string(), v.description('The reason for cancellation.'))),
    availability_date: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('A timestamp in ISO 8601 format of the date the resource was created.'),
      ),
    ),
    expected_availability_date: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The fixed deadline for the buckslips to be printed.'),
      ),
    ),
  }),
])

export type BuckslipOrder = v.InferOutput<typeof BuckslipOrderSchema>

export const BuckslipSchema = v.intersect([
  LobBaseSchema,
  BuckslipBaseSchema,
  v.any(),
  v.object({
    id: BuckslipIdSchema,
    auto_reorder: v.pipe(
      v.optional(v.boolean(), false),
      v.description('True if the buckslips should be auto-reordered.'),
    ),
    reorder_quantity: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('The number of buckslips to be reordered.'),
    ),
    threshold_amount: v.pipe(
      v.optional(v.pipe(v.number(), v.integer()), 0),
      v.description('The threshold amount of the buckslip'),
    ),
    url: v.pipe(
      v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2083)),
      v.description('The signed link for the buckslip.'),
    ),
    raw_url: v.pipe(
      v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2083)),
      v.description('The raw URL of the buckslip.'),
    ),
    front_original_url: v.pipe(
      v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2083)),
      v.description('The original URL of the front template.'),
    ),
    back_original_url: v.pipe(
      v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2083)),
      v.description('The original URL of the back template.'),
    ),
    thumbnails: v.array(ThumbnailSchema),
    available_quantity: v.pipe(
      v.optional(v.number(), 0),
      v.description('The available quantity of buckslips.'),
    ),
    allocated_quantity: v.pipe(
      v.optional(v.number(), 0),
      v.description('The allocated quantity of buckslips.'),
    ),
    onhand_quantity: v.pipe(
      v.optional(v.number(), 0),
      v.description('The onhand quantity of buckslips.'),
    ),
    pending_quantity: v.pipe(
      v.optional(v.number(), 0),
      v.description('The pending quantity of buckslips.'),
    ),
    projected_quantity: v.pipe(
      v.optional(v.number(), 0),
      v.description('The sum of pending and onhand quantities of buckslips.'),
    ),
    buckslip_orders: v.pipe(
      v.pipe(v.array(BuckslipOrderSchema), v.minLength(0)),
      v.description('An array of buckslip orders that are associated with the buckslip.'),
    ),
    stock: v.picklist(['text', 'cover']),
    weight: v.literal('80#'),
    finish: v.picklist(['gloss', 'matte']),
    status: v.picklist(['processed', 'rendered', 'failed']),
    object: v.pipe(v.optional(v.literal('buckslip'), 'buckslip'), v.description('object')),
  }),
])

export type Buckslip = v.InferOutput<typeof BuckslipSchema>

export const BuckslipEditableSchema = v.intersect([
  BuckslipBaseSchema,
  v.object({
    front: v.pipe(
      v.union([RemoteFileUrlSchema, LocalFilePathSchema]),
      v.description('A PDF template for the front of the buckslip'),
    ),
    back: v.optional(
      v.pipe(
        v.union([RemoteFileUrlSchema, LocalFilePathSchema]),
        v.description('A PDF template for the back of the buckslip'),
      ),
    ),
  }),
])

export type BuckslipEditable = v.InferOutput<typeof BuckslipEditableSchema>

export const BuckslipDeletionSchema = v.pipe(
  v.partial(v.object({ id: BuckslipIdSchema, deleted: DeletedSchema })),
  v.description(
    "Lob uses RESTful HTTP response codes to indicate success or failure of an API request. In general, 2xx indicates success, 4xx indicate an input error, and 5xx indicates an error on Lob's end.",
  ),
)

export type BuckslipDeletion = v.InferOutput<typeof BuckslipDeletionSchema>

export const BuckslipUpdatableSchema = v.partial(
  v.object({
    description: BuckslipDescriptionSchema,
    auto_reorder: v.pipe(v.boolean(), v.description('Allows for auto reordering')),
    reorder_quantity: v.pipe(
      v.pipe(v.number(), v.minValue(5000), v.maxValue(10000000)),
      v.description(
        'The quantity of items to be reordered (only required when auto_reorder is true).',
      ),
    ),
  }),
)

export type BuckslipUpdatable = v.InferOutput<typeof BuckslipUpdatableSchema>

export const BuckslipOrderEditableSchema = v.object({
  quantity: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(5000), v.maxValue(10000000)),
    v.description('The quantity of buckslips in the order (minimum 5,000).'),
  ),
})

export type BuckslipOrderEditable = v.InferOutput<typeof BuckslipOrderEditableSchema>

export const RecipientSchema = v.pipe(
  v.nullable(v.pipe(v.string(), v.maxCodePoints(500))),
  v.description("The intended recipient, typically a person's or firm's name."),
)

export type Recipient = v.InferOutput<typeof RecipientSchema>

export const PrimaryLineUsSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(200)),
  v.description(
    'The primary delivery line (usually the street address) of the address.\nCombination of the following applicable `components`:\n* `primary_number`\n* `street_predirection`\n* `street_name`\n* `street_suffix`\n* `street_postdirection`\n* `secondary_designator`\n* `secondary_number`\n* `pmb_designator`\n* `pmb_number`\n',
  ),
)

export type PrimaryLineUs = v.InferOutput<typeof PrimaryLineUsSchema>

export const SecondaryLineSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(200)),
  v.description(
    'The secondary delivery line of the address. This field is typically empty but may contain information if `primary_line` is too long.\n',
  ),
)

export type SecondaryLine = v.InferOutput<typeof SecondaryLineSchema>

export const UrbanizationSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(200)),
  v.description(
    'Only present for addresses in Puerto Rico. An urbanization refers to an area, sector, or development within a city. See <a href="https://pe.usps.com/text/pub28/28api_008.htm#:~:text=I51.,-4%20Urbanizations&text=In%20Puerto%20Rico%2C%20identical%20street,placed%20before%20the%20urbanization%20name." target="_blank">USPS documentation</a> for clarification.\n',
  ),
)

export type Urbanization = v.InferOutput<typeof UrbanizationSchema>

export const CityNoDescriptionSchema = v.pipe(v.string(), v.maxCodePoints(200))

export type CityNoDescription = v.InferOutput<typeof CityNoDescriptionSchema>

export const ZipCodeSchema = v.pipe(v.string(), v.regex(/^\d{5}((-)?\d{4})?$/))

export type ZipCode = v.InferOutput<typeof ZipCodeSchema>

export const MultipleComponentsSchema = v.intersect([
  v.union([v.any(), v.any()]),
  v.object({
    recipient: v.optional(RecipientSchema),
    primary_line: PrimaryLineUsSchema,
    secondary_line: v.optional(SecondaryLineSchema),
    urbanization: v.optional(UrbanizationSchema),
    city: v.optional(
      v.intersect([
        CityNoDescriptionSchema,
        v.pipe(
          v.string(),
          v.description(
            'The name of the city. `city` and `state` are required if no `zip_code` is passed.',
          ),
        ),
      ]),
    ),
    state: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(50)),
        v.description(
          'The <a href="https://en.wikipedia.org/wiki/ISO_3166-2:US" target="_blank">ISO 3166-2</a> two letter code or subdivision name for the state. `city` and `state` are required if no `zip_code` is passed.',
        ),
      ),
    ),
    zip_code: v.optional(
      v.intersect([
        v.pipe(
          v.any(),
          v.description(
            'Required if `city` and `state` are not passed in. If included, must be formatted as a US ZIP or ZIP+4 (e.g. `94107`, `941072282`, `94107-2282`).',
          ),
        ),
        ZipCodeSchema,
      ]),
    ),
  }),
])

export type MultipleComponents = v.InferOutput<typeof MultipleComponentsSchema>

export const MultipleComponentsListSchema = v.object({
  addresses: v.pipe(v.array(MultipleComponentsSchema), v.minLength(1), v.maxLength(20)),
})

export type MultipleComponentsList = v.InferOutput<typeof MultipleComponentsListSchema>

export const UsVerIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^us_ver_[a-zA-Z0-9_]+$/)),
  v.description('Unique identifier prefixed with `us_ver_`.'),
)

export type UsVerId = v.InferOutput<typeof UsVerIdSchema>

export const PrimaryNumberSchema = v.pipe(
  v.string(),
  v.description(
    'The numeric or alphanumeric part of an address preceding the street name. Often the house, building, or PO Box number.',
  ),
)

export type PrimaryNumber = v.InferOutput<typeof PrimaryNumberSchema>

export const StreetNameSchema = v.pipe(v.string(), v.description('The name of the street.'))

export type StreetName = v.InferOutput<typeof StreetNameSchema>

export const CitySchema = v.intersect([
  CityNoDescriptionSchema,
  v.pipe(v.string(), v.description('The name of the city.')),
])

export type City = v.InferOutput<typeof CitySchema>

export const StateSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(2)),
  v.description(
    'The <a href="https://en.wikipedia.org/wiki/ISO_3166-2" target="_blank">ISO 3166-2</a> two letter code for the state.\n',
  ),
)

export type State = v.InferOutput<typeof StateSchema>

export const ZipCodePlus4Schema = v.pipe(v.string(), v.regex(/^\d{4}$/))

export type ZipCodePlus4 = v.InferOutput<typeof ZipCodePlus4Schema>

export const ZipCodeTypeSchema = v.pipe(
  v.picklist(['standard', 'po_box', 'unique', 'military', '']),
  v.description(
    'A description of the ZIP code type. For more detailed information about\neach ZIP code type, see [US Verification Details](#tag/US-Verification-Types).\n',
  ),
)

export type ZipCodeType = v.InferOutput<typeof ZipCodeTypeSchema>

export const CountySchema = v.pipe(v.string(), v.description('County name of the address city.'))

export type County = v.InferOutput<typeof CountySchema>

export const CountyFipsSchema = v.pipe(
  v.pipe(v.string(), v.regex(/\d{5}/)),
  v.description(
    'A 5-digit <a href="https://en.wikipedia.org/wiki/FIPS_county_code" target="_blank">FIPS county code</a> which uniquely identifies `components[county]`. It consists of a 2-digit state code and a 3-digit county code.\n',
  ),
)

export type CountyFips = v.InferOutput<typeof CountyFipsSchema>

export const UsComponentsSchema = v.pipe(
  v.object({
    primary_number: PrimaryNumberSchema,
    street_predirection: v.pipe(
      v.picklist(['N', 'S', 'E', 'W', 'NE', 'SW', 'SE', 'NW', '']),
      v.description(
        'Geographic direction preceding a street name (`N`, `S`, `E`, `W`, `NE`, `SW`, `SE`, `NW`).\n',
      ),
    ),
    street_name: StreetNameSchema,
    street_suffix: v.pipe(
      v.string(),
      v.description(
        'The standard USPS abbreviation for the street suffix (`ST`, `AVE`, `BLVD`, etc).\n',
      ),
    ),
    street_postdirection: v.pipe(
      v.picklist(['N', 'S', 'E', 'W', 'NE', 'SW', 'SE', 'NW', '']),
      v.description(
        'Geographic direction following a street name (`N`, `S`, `E`, `W`, `NE`, `SW`, `SE`, `NW`).\n',
      ),
    ),
    secondary_designator: v.pipe(
      v.string(),
      v.description(
        'The standard USPS abbreviation describing the `components[secondary_number]` (`STE`, `APT`, `BLDG`, etc).\n',
      ),
    ),
    secondary_number: v.pipe(v.string(), v.description('Number of the apartment/unit/etc.\n')),
    pmb_designator: v.pipe(
      v.string(),
      v.description(
        'Designator of a <a href="https://en.wikipedia.org/wiki/Commercial_mail_receiving_agency" target="_blank">CMRA-authorized</a> private mailbox.\n',
      ),
    ),
    pmb_number: v.pipe(
      v.string(),
      v.description(
        'Number of a <a href="https://en.wikipedia.org/wiki/Commercial_mail_receiving_agency" target="_blank">CMRA-authorized</a> private mailbox.\n',
      ),
    ),
    extra_secondary_designator: v.pipe(
      v.string(),
      v.description(
        'An extra (often unnecessary) secondary designator provided with the input address.\n',
      ),
    ),
    extra_secondary_number: v.pipe(
      v.string(),
      v.description(
        'An extra (often unnecessary) secondary number provided with the input address.\n',
      ),
    ),
    city: CitySchema,
    state: StateSchema,
    zip_code: v.pipe(v.pipe(v.string(), v.regex(/^\d{5}$/)), v.description('The 5-digit ZIP code')),
    zip_code_plus_4: v.intersect([
      v.pipe(v.any(), v.description('The 4-digit ZIP add-on code')),
      ZipCodePlus4Schema,
    ]),
    zip_code_type: ZipCodeTypeSchema,
    delivery_point_barcode: v.pipe(
      v.string(),
      v.description(
        'A 12-digit identifier that uniquely identifies a delivery point (location where mail can be sent and received). It consists of the 5-digit ZIP code (`zip_code`), 4-digit ZIP+4 add-on (`zip_code_plus_4`), 2-digit delivery point, and 1-digit delivery point check digit.\n',
      ),
    ),
    address_type: v.pipe(
      v.picklist(['residential', 'commercial', '']),
      v.description(
        'Uses USPS\'s <a href="https://www.usps.com/nationalpremieraccounts/rdi.htm" target="_blank">Residential Delivery Indicator (RDI)</a> to identify\nwhether an address is classified as residential or\nbusiness. Possible values are:\n* `residential` –– The address is residential or a PO Box.\n* `commercial` –– The address is commercial.\n* `\'\'` –– Not enough information provided to be determined.\n',
      ),
    ),
    record_type: v.pipe(
      v.picklist(['street', 'highrise', 'firm', 'po_box', 'rural_route', 'general_delivery', '']),
      v.description(
        'A description of the type of address. Populated if a DPV match is made (`deliverability_analysis[dpv_confirmation]`\nis `Y`, `S`, or `D`). For more detailed information about each record type, see\n[US Verification Details](#tag/US-Verification-Types).\n',
      ),
    ),
    default_building_address: v.pipe(
      v.boolean(),
      v.description(
        'Designates whether or not the address is the default address for a building containing multiple delivery points.\n',
      ),
    ),
    county: CountySchema,
    county_fips: CountyFipsSchema,
    carrier_route: v.pipe(
      v.string(),
      v.description('A 4-character code assigned to a mail delivery route within a ZIP code.\n'),
    ),
    carrier_route_type: v.pipe(
      v.picklist([
        'city_delivery',
        'rural_route',
        'highway_contract',
        'po_box',
        'general_delivery',
      ]),
      v.description(
        'The type of `components[carrier_route]`. For more detailed information about\neach carrier route type, see [US Verification Details](#tag/US-Verification-Types).\n',
      ),
    ),
    po_box_only_flag: v.pipe(
      v.picklist(['Y', 'N', '']),
      v.description(
        'Indicates the mailing facility for an address only supports PO Box deliveries and other forms of mail delivery are not available.\n',
      ),
    ),
    latitude: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        v.description(
          'A positive or negative decimal indicating the geographic latitude of the address, specifying the north-to-south position of a location. This should be used with `longitude` to pinpoint locations on a map. Will not be returned for undeliverable addresses or military addresses (state is `AA`, `AE`, or `AP`).\n',
        ),
      ),
    ),
    longitude: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        v.description(
          'A positive or negative decimal indicating the geographic longitude of the address, specifying the north-to-south position of a location. This should be used with `latitude` to pinpoint locations on a map. Will not be returned for undeliverable addresses or military addresses (state is `AA`, `AE`, or `AP`).\n',
        ),
      ),
    ),
  }),
  v.description('A nested object containing a breakdown of each component of an address.'),
)

export type UsComponents = v.InferOutput<typeof UsComponentsSchema>

export const DpvFootnoteSchema = v.pipe(
  v.picklist([
    'AA',
    'A1',
    'BB',
    'CC',
    'N1',
    'F1',
    'G1',
    'U1',
    'M1',
    'M3',
    'P1',
    'P3',
    'R1',
    'R7',
    'RR',
  ]),
  v.metadata({ examples: ['AA'] }),
)

export type DpvFootnote = v.InferOutput<typeof DpvFootnoteSchema>

export const DeliverabilityAnalysisSchema = v.pipe(
  v.object({
    dpv_confirmation: v.pipe(
      v.picklist(['Y', 'S', 'D', 'N', '']),
      v.description(
        "Result of Delivery Point Validation (DPV), which determines whether or not the address is deliverable by the USPS. Possible values are:\n* `Y` –– The address is deliverable by the USPS.\n* `S` –– The address is deliverable by removing the provided secondary unit designator. This information may be incorrect or unnecessary.\n* `D` –– The address is deliverable to the building's default address but is missing a secondary unit designator and/or number.\n  There is a chance the mail will not reach the intended recipient.\n* `N` –– The address is not deliverable according to the USPS, but parts of the address are valid (such as the street and ZIP code).\n* `''` –– This address is not deliverable. No matching street could be found within the city or ZIP code.\n",
      ),
      v.metadata({ examples: ['Y'] }),
    ),
    dpv_cmra: v.pipe(
      v.picklist(['Y', 'N', '']),
      v.description(
        'Indicates whether or not the address is <a href="https://en.wikipedia.org/wiki/Commercial_mail_receiving_agency" target="_blank">CMRA-authorized</a>. Possible values are:\n* `Y` –– Address is CMRA-authorized.\n* `N` –– Address is not CMRA-authorized.\n* `\'\'` –– A DPV match is not made (`deliverability_analysis[dpv_confirmation]` is `N` or an empty string).\n',
      ),
      v.metadata({ examples: ['N'] }),
    ),
    dpv_vacant: v.pipe(
      v.picklist(['Y', 'N', '']),
      v.description(
        "Indicates that an address was once deliverable, but has become vacant and is no longer receiving deliveries. Possible values are:\n* `Y` –– Address is vacant.\n* `N` –– Address is not vacant.\n* `''` –– A DPV match is not made (`deliverability_analysis[dpv_confirmation]` is `N` or an empty string).\n",
      ),
      v.metadata({ examples: ['N'] }),
    ),
    dpv_active: v.pipe(
      v.picklist(['Y', 'N', '']),
      v.description(
        "Corresponds to the USPS field `dpv_no_stat`. Indicates that an address has been vacated in the recent past, and is no longer receiving deliveries. If it's been unoccupied for 90+ days, or temporarily vacant, this will be flagged. Possible values are:\n* `Y` –– Address is active.\n* `N` –– Address is not active.\n* `''` –– A DPV match is not made (`deliverability_analysis[dpv_confirmation]` is `N` or an empty string).\n",
      ),
      v.metadata({ examples: ['Y'] }),
    ),
    dpv_inactive_reason: v.pipe(
      v.picklist(['01', '02', '03', '04', '05', '06', '']),
      v.description(
        "Indicates the reason why an address is vacant or no longer receiving deliveries. Possible values are:\n* `01` –– Address does not receive mail from the USPS directly, but is serviced by a drop address.\n* `02` –– Address not yet deliverable.\n* `03` –– A DPV match is not made (`deliverability_analysis[dpv_confirmation]` is `N` or an empty string).\n* `04` –– Address is a College, Military Zone, or other type.\n* `05` –– Address no longer receives deliveries.\n* `06` –– Address is missing required secondary information.\n* `''` –– A DPV match is not made or the address is active.\n",
      ),
      v.metadata({ examples: ['06'] }),
    ),
    dpv_throwback: v.pipe(
      v.picklist(['Y', 'N', '']),
      v.description(
        "Indicates a street address for which mail is delivered to a PO Box. Possible values are:\n* `Y` –– Address is a PO Box throwback delivery point.\n* `N` –– Address is not a PO Box throwback delivery point.\n* `''` –– A DPV match is not made (`deliverability_analysis[dpv_confirmation]` is `N` or an empty string).\n",
      ),
      v.metadata({ examples: ['N'] }),
    ),
    dpv_non_delivery_day_flag: v.pipe(
      v.picklist(['Y', 'N', '']),
      v.description(
        "Indicates whether deliveries are not performed on one or more days of the week at an address. Possible values are:\n* `Y` –– Mail delivery does not occur on some days of the week.\n* `N` –– Mail delivery occurs every day of the week.\n* `''` –– A DPV match is not made (`deliverability_analysis[dpv_confirmation]` is `N` or an empty string).\n",
      ),
      v.metadata({ examples: ['N'] }),
    ),
    dpv_non_delivery_day_values: v.pipe(
      v.string(),
      v.description(
        "Indicates days of the week (starting on Sunday) deliveries are not performed at an address. For example:\n* `YNNNNNN` –– Mail delivery does not occur on Sunday's.\n* `NYNNNYN` –– Mail delivery does not occur on Monday's or Friday's.\n* `''` –– A DPV match is not made (`deliverability_analysis[dpv_confirmation]` is `N` or an empty string) or address receives mail every day of the week (`deliverability_analysis[dpv_non_delivery_day_flag]` is `N` or an empty string).\n",
      ),
      v.metadata({ examples: ['YNNNNNN'] }),
    ),
    dpv_no_secure_location: v.pipe(
      v.picklist(['Y', 'N', '']),
      v.description(
        "Indicates packages to this address will not be left due to security concerns. Possible values are:\n* `Y` –– Address does not have a secure mailbox.\n* `N` –– Address has a secure mailbox.\n* `''` –– A DPV match is not made (`deliverability_analysis[dpv_confirmation]` is `N` or an empty string).\n",
      ),
      v.metadata({ examples: ['N'] }),
    ),
    dpv_door_not_accessible: v.pipe(
      v.picklist(['Y', 'N', '']),
      v.description(
        "Indicates the door of the address is not accessible for mail delivery. Possible values are:\n* `Y` –– Door is not accessible.\n* `N` –– Door is accessible.\n* `''` –– A DPV match is not made (`deliverability_analysis[dpv_confirmation]` is `N` or an empty string).\n",
      ),
      v.metadata({ examples: ['N'] }),
    ),
    dpv_footnotes: v.pipe(
      v.array(DpvFootnoteSchema),
      v.description(
        'An array of 2-character strings that gives more insight into how `deliverability_analysis[dpv_confirmation]` was determined. Will always include at least 1 string, and can include up to 3. For details, see [US Verification Details](#tag/US-Verification-Types).\n',
      ),
      v.metadata({ examples: [['AA', 'BB']] }),
    ),
    ews_match: v.pipe(
      v.boolean(),
      v.description(
        'Indicates whether or not an address has been flagged in the <a href="https://docs.informatica.com/data-engineering/data-engineering-quality/10-4-0/address-validator-port-reference/postal-carrier-certification-data-ports/early-warning-system-return-code.html" target="_blank">Early Warning System</a>, meaning the address is under development and not yet ready to receive mail. However, it should become available in a few months.\n',
      ),
      v.metadata({ examples: [false] }),
    ),
    lacs_indicator: v.pipe(
      v.picklist(['Y', 'N', '']),
      v.description(
        'Indicates whether this address has been converted by\n<a href="https://postalpro.usps.com/address-quality/lacslink" target="_blank">LACS<sup>Link</sup></a>.\nLACS<sup>Link</sup> corrects outdated addresses into their modern counterparts.\nPossible values are:\n* `Y` –– New address produced with a matching record in LACS<sup>Link</sup>.\n* `N` –– New address could not be produced with a matching record in LACS<sup>Link</sup>.\n* `\'\'` –– A DPV match is not made (`deliverability_analysis[dpv_confirmation]` is `N` or an empty string).\n',
      ),
      v.metadata({ examples: [''] }),
    ),
    lacs_return_code: v.pipe(
      v.string(),
      v.description(
        "A code indicating how `deliverability_analysis[lacs_indicator]` was determined.\nPossible values are:\n* `A` — A new address was produced because a match was found in LACS<sup>Link</sup>.\n* `92` — A LACS<sup>Link</sup> record was matched after dropping secondary information.\n* `14` — A match was found in LACS<sup>Link</sup>, but could not be converted to a deliverable address.\n* `00` — A match was not found in LACS<sup>Link</sup>, and no new address was produced.\n* `''` — LACS<sup>Link</sup> was not attempted.\n",
      ),
      v.metadata({ examples: [''] }),
    ),
    suite_return_code: v.pipe(
      v.picklist(['A', '00', '']),
      v.description(
        'A return code that indicates whether the address was matched and corrected by\n<a href="https://postalpro.usps.com/address-quality-solutions/suitelink" target="_blank">Suite<sup>Link</sup></a>.\nSuite<sup>Link</sup> attempts to provide secondary information to business addresses.\nPossible values are:\n* `A` –– A Suite<sup>Link</sup> match was found and secondary information was added.\n* `00` –– A Suite<sup>Link</sup> match could not be found and no secondary information was added.\n* `\'\'` –– Suite<sup>Link</sup> lookup was not attempted.\n',
      ),
      v.metadata({ examples: [''] }),
    ),
  }),
  v.description('A nested object containing a breakdown of the deliverability of an address.'),
)

export type DeliverabilityAnalysis = v.InferOutput<typeof DeliverabilityAnalysisSchema>

export const LobConfidenceScoreSchema = v.pipe(
  v.object({
    score: v.pipe(
      v.optional(
        v.nullable(
          v.pipe(
            v.number(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.minValue(0),
            v.maxValue(100),
          ),
        ),
        null,
      ),
      v.description(
        'A numerical score between 0 and 100 that represents the percentage of mailpieces Lob has sent to this addresses that have been delivered successfully over the past 2 years. Will be `null` if no tracking data exists for this address.\n',
      ),
    ),
    level: v.pipe(
      v.picklist(['high', 'medium', 'low', '']),
      v.description(
        'Indicates the likelihood that the address is a valid, mail-receiving address. Possible values are:\n  - `high` — Over 70% of mailpieces Lob has sent to this address were delivered successfully and recent mailings were also successful.\n  - `medium` — Between 40% and 70% of mailpieces Lob has sent to this address were delivered successfully.\n  - `low` — Less than 40% of mailpieces Lob has sent to this address were delivered successfully and recent mailings weren\'t successful.\n  - `""` — No tracking data exists for this address or lob deliverability was unable to find a corresponding level of mail success.\n',
      ),
    ),
  }),
  v.description(
    'Lob Confidence Score is a nested object that provides a numerical value between 0-100 of the likelihood that an address is deliverable based on Lob’s mail delivery data to over half of US households.',
  ),
)

export type LobConfidenceScore = v.InferOutput<typeof LobConfidenceScoreSchema>

export const UsVerificationSchema = v.object({
  id: v.optional(UsVerIdSchema),
  recipient: v.optional(RecipientSchema),
  primary_line: v.optional(PrimaryLineUsSchema),
  secondary_line: v.optional(SecondaryLineSchema),
  urbanization: v.optional(UrbanizationSchema),
  last_line: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Combination of the following applicable `components`:\n* City (`city`)\n* State (`state`)\n* ZIP code (`zip_code`)\n* ZIP+4 (`zip_code_plus_4`)\n',
      ),
    ),
  ),
  deliverability: v.optional(
    v.pipe(
      v.picklist([
        'deliverable',
        'deliverable_unnecessary_unit',
        'deliverable_incorrect_unit',
        'deliverable_missing_unit',
        'undeliverable',
      ]),
      v.description(
        "Summarizes the deliverability of the `us_verification` object.\nFor full details, see the `deliverability_analysis` field. Possible values are:\n* `deliverable` – The address is deliverable by the USPS.\n* `deliverable_unnecessary_unit` – The address is deliverable, but the secondary unit information is unnecessary.\n* `deliverable_incorrect_unit` – The address is deliverable to the building's default address but the secondary unit provided may not exist. There is a chance the mail will not reach the intended recipient.\n* `deliverable_missing_unit` – The address is deliverable to the building's default address but is missing secondary unit information. There is a chance the mail will not reach the intended recipient.\n* `undeliverable` – The address is not deliverable according to the USPS.\n",
      ),
    ),
  ),
  valid_address: v.optional(
    v.pipe(
      v.union([v.literal(true), v.literal(false)]),
      v.description(
        'This field indicates whether an address was found in a more comprehensive address dataset that includes sources from the USPS, open source mapping data, and our proprietary mail delivery data.\nThis field can be interpreted as a representation of whether an address is a real location or not. Additionally a valid address may contradict the deliverability field since an address can be a real valid location but the USPS may not deliver to that address.\n',
      ),
    ),
  ),
  components: v.optional(UsComponentsSchema),
  deliverability_analysis: v.optional(DeliverabilityAnalysisSchema),
  lob_confidence_score: v.optional(LobConfidenceScoreSchema),
  object: v.pipe(
    v.optional(v.literal('us_verification'), 'us_verification'),
    v.description('Value is resource type.'),
  ),
})

export type UsVerification = v.InferOutput<typeof UsVerificationSchema>

export const UsVerificationsSchema = v.object({
  addresses: v.array(v.union([UsVerificationSchema, ErrorSchema])),
  errors: v.pipe(
    v.boolean(),
    v.description('Indicates whether any errors occurred during the verification process.'),
  ),
})

export type UsVerifications = v.InferOutput<typeof UsVerificationsSchema>

export const PrimaryLineSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(200)),
  v.description('The primary delivery line (usually the street address) of the address.\n'),
)

export type PrimaryLine = v.InferOutput<typeof PrimaryLineSchema>

export const IntlVerificationBaseSchema = v.partial(
  v.object({
    recipient: RecipientSchema,
    primary_line: PrimaryLineSchema,
    secondary_line: SecondaryLineSchema,
  }),
)

export type IntlVerificationBase = v.InferOutput<typeof IntlVerificationBaseSchema>

export const PostalCodeSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(12)),
  v.description('The postal code.'),
)

export type PostalCode = v.InferOutput<typeof PostalCodeSchema>

export const MultipleComponentsIntlSchema = v.intersect([
  IntlVerificationBaseSchema,
  v.pipe(
    v.looseObject({
      city: v.optional(CitySchema),
      state: v.optional(v.pipe(v.string(), v.description('The name of the state.'))),
      postal_code: v.optional(PostalCodeSchema),
      country: CountryExtendedSchema,
    }),
    v.check((input) => ['primary_line'].every((key) => key in input)),
  ),
])

export type MultipleComponentsIntl = v.InferOutput<typeof MultipleComponentsIntlSchema>

export const IntlVerificationsPayloadSchema = v.object({
  addresses: v.pipe(v.array(MultipleComponentsIntlSchema), v.minLength(1), v.maxLength(20)),
})

export type IntlVerificationsPayload = v.InferOutput<typeof IntlVerificationsPayloadSchema>

export const IntlVerIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^intl_ver_[a-zA-Z0-9]+$/)),
  v.description('Unique identifier prefixed with `intl_ver_`.'),
)

export type IntlVerId = v.InferOutput<typeof IntlVerIdSchema>

export const CountryShortSchema = v.pipe(
  v.string(),
  v.description(
    'The country of the address. Will be returned as a 2 letter country short-name code (ISO 3166).',
  ),
  v.metadata({ examples: ['CA'] }),
)

export type CountryShort = v.InferOutput<typeof CountryShortSchema>

export const IntlComponentsSchema = v.pipe(
  v.partial(
    v.object({
      primary_number: PrimaryNumberSchema,
      street_name: StreetNameSchema,
      city: CitySchema,
      state: StateSchema,
      postal_code: PostalCodeSchema,
    }),
  ),
  v.description('A nested object containing a breakdown of each component of an address.'),
)

export type IntlComponents = v.InferOutput<typeof IntlComponentsSchema>

export const IntlVerificationSchema = v.intersect([
  IntlVerificationBaseSchema,
  v.object({
    id: v.optional(IntlVerIdSchema),
    last_line: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Combination of the following applicable `components`:\n* `city`\n* `state`\n* `zip_code`\n* `zip_code_plus_4`\n',
        ),
      ),
    ),
    country: v.optional(CountryShortSchema),
    coverage: v.optional(
      v.pipe(
        v.picklist(['SUBBUILDING', 'HOUSENUMBER/BUILDING', 'STREET', 'LOCALITY', 'SPARSE']),
        v.description(
          'The coverage level for the country. This represents the maximum level of\naccuracy an input address can be verified to.\n\n* `SUBBUILDING` - Coverage down to unit numbers. For example, in an apartment or a large building\n* `HOUSENUMBER/BUILDING` - Coverage down to house number. For example, the address where a house or building may be located\n* `STREET` - Coverage down to street. This means that we can verify that an street exists in a city, state, country\n* `LOCALITY` - Coverage down to city, state, or village or province. This means that we can verify that a city, village, province, or state exists in a country. Countries differ in how they define what is a province, state, city, village, etc. This attempts to group eveyrthing together.\n* `SPARSE` - Some addresses for this country exist in our databases\n',
        ),
      ),
    ),
    deliverability: v.optional(
      v.pipe(
        v.picklist(['deliverable', 'deliverable_missing_info', 'undeliverable', 'no_match']),
        v.description(
          'Summarizes the deliverability of the `intl_verification` object. Possible values are:\n* `deliverable` — The address is deliverable.\n* `deliverable_missing_info` — The address is missing some information, but is most likely deliverable.\n* `undeliverable` — The address is most likely not deliverable. Some components of the address (such as city or postal code) may have been found.\n* `no_match` — This address is not deliverable. No matching street could be found within the city or postal code.\n',
        ),
      ),
    ),
    status: v.optional(
      v.pipe(
        v.picklist([
          'LV4',
          'LV3',
          'LV2',
          'LV1',
          'LF4',
          'LF3',
          'LF2',
          'LF1',
          'LM4',
          'LM3',
          'LM2',
          'LU1',
        ]),
        v.description(
          'The status level for the country. This represents the maximum level of\naccuracy an input address can be verified to.\n\n* `LV4` - Verified. The input data is correct. All input data was able to match in databases.\n* `LV3` - Verified. The input data is correct. All input data was able to match in databases <em>after</em> some or all elements were standarized. The input data may also be using outdated city, state, or country names.\n* `LV2` - Verified. The input data is correct although some input data is unverifiable due to incomplete data.\n* `LV1` - Verified. The input data is acceptable but in an attempt to standarize user input, errors were introduced.\n* `LF4` - Fixed. The input data is matched and fixed. (Example: Brighon, UK -> Brighton, UK)\n* `LF3` - Fixed. The input data is matched and fixed but some elements such as Subbuilding number and house number cannot be checked.\n* `LF2` - Fixed. The input data is matched but some elements such as Street cannot be checked.\n* `LF1` - Fixed. The input data is acceptable but in an attempt to standarize user input, errors were introduced.\n* `LM4` - Missing Info. The input data cannot be corrected completely.\n* `LM3` - Missing Info. The input data cannot be corrected completely and there were multiple matches found in databases.\n* `LM2` - Missing Info. The input data cannot be corrected completely and only some elements were found.\n* `LU1` - Unverified. The input data cannot be corrected or matched.\n',
        ),
      ),
    ),
    components: v.optional(IntlComponentsSchema),
    object: v.pipe(
      v.optional(v.literal('intl_verification'), 'intl_verification'),
      v.description('Value is resource type.'),
    ),
  }),
])

export type IntlVerification = v.InferOutput<typeof IntlVerificationSchema>

export const IntlVerificationsSchema = v.object({
  addresses: v.array(v.union([IntlVerificationSchema, ErrorSchema])),
  errors: v.pipe(
    v.boolean(),
    v.description('Indicates whether any errors occurred during the verification process.'),
  ),
})

export type IntlVerifications = v.InferOutput<typeof IntlVerificationsSchema>

export const CmpScheduleTypeSchema = v.pipe(
  v.literal('immediate'),
  v.description('How the campaign should be scheduled. Only value available today is `immediate`.'),
)

export type CmpScheduleType = v.InferOutput<typeof CmpScheduleTypeSchema>

export const CmpUseTypeSchema = v.pipe(
  v.nullable(v.picklist(['marketing', 'operational'])),
  v.description(
    'The use type for each mailpiece. Can be one of marketing, operational, or null. Null use_type is only allowed if an account default use_type is selected in Account Settings. For more information on use_type, see our  [Help Center article](https://help.lob.com/print-and-mail/building-a-mail-strategy/managing-mail-settings/declaring-mail-use-type).',
  ),
)

export type CmpUseType = v.InferOutput<typeof CmpUseTypeSchema>

export const CampaignWritableSchema = v.object({
  billing_group_id: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.regex(/^bg_[a-zA-Z0-9]+$/))),
      v.description('Unique identifier prefixed with `bg_`.'),
    ),
  ),
  name: v.pipe(v.string(), v.description('Name of the campaign.')),
  description: v.optional(ResourceDescriptionSchema),
  schedule_type: CmpScheduleTypeSchema,
  target_delivery_date: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description(
        'If `schedule_type` is `target_delivery_date`, provide a targeted delivery date for mail pieces in this campaign.',
      ),
    ),
  ),
  send_date: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description(
        'If `schedule_type` is `scheduled_send_date`, provide a date to send this campaign.',
      ),
    ),
  ),
  cancel_window_campaign_minutes: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('A window, in minutes, within which the campaign can be canceled.'),
    ),
  ),
  metadata: v.optional(MetadataSchema),
  use_type: CmpUseTypeSchema,
  auto_cancel_if_ncoa: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Whether or not a mail piece should be automatically canceled and not sent if the address is updated via NCOA.',
      ),
    ),
  ),
  print_speed: v.optional(PrintSpeedSchema),
})

export type CampaignWritable = v.InferOutput<typeof CampaignWritableSchema>

export const CmpIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^cmp_[a-zA-Z0-9]+$/)),
  v.description('Unique identifier prefixed with `cmp_`.'),
)

export type CmpId = v.InferOutput<typeof CmpIdSchema>

export const ReturnedSchema = v.pipe(
  v.partial(
    v.object({
      mail_type: MailTypeSchema,
      size: PostcardSizeSchema,
      front_original_url: v.pipe(
        v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2083)),
        v.description('The original URL of the `front` template.'),
      ),
      back_original_url: v.pipe(
        v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2083)),
        v.description('The original URL of the `back` template.'),
      ),
    }),
  ),
  v.description(
    'Properties that the postcards in your Creative should have. See the `qr_code` attribute below to add a QR code to your creative.',
  ),
)

export type Returned = v.InferOutput<typeof ReturnedSchema>

export const FromAttributeSchema = v.pipe(
  v.union([AdrIdSchema, InlineAddressUsSchema]),
  v.description(
    'Must either be an address ID or an inline object with correct address parameters. All addresses will be standardized into uppercase without being modified by verification.',
  ),
)

export type FromAttribute = v.InferOutput<typeof FromAttributeSchema>

export const CreativeBaseSchema = v.partial(
  v.object({
    from: FromAttributeSchema,
    description: ResourceDescriptionSchema,
    metadata: MetadataSchema,
  }),
)

export type CreativeBase = v.InferOutput<typeof CreativeBaseSchema>

export const CardIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^card_[a-zA-Z0-9]+$/)),
  v.description('Unique identifier prefixed with `card_`.'),
)

export type CardId = v.InferOutput<typeof CardIdSchema>

export const Returned2Schema = v.pipe(
  v.nullable(
    v.object({
      id: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(40)),
        v.description('The unique identifier of the custom envelope used.'),
      ),
      url: v.pipe(v.string(), v.description('The url of the envelope asset used.')),
      object: v.optional(v.literal('envelope'), 'envelope'),
    }),
  ),
  v.description(
    'A nested custom envelope object containing more information about the custom envelope used or `null` if a custom envelope was not used.',
  ),
)

export type Returned2 = v.InferOutput<typeof Returned2Schema>

export const ExtraServiceSchema = v.pipe(
  v.nullable(v.picklist(['certified', 'certified_return_receipt', 'registered'])),
  v.description(
    'Add an extra service to your letter. Can only be non-`null` if `mail_type` isn\'t `usps_standard`. See <a href="https://www.lob.com/pricing/print-mail#compare" target="_blank">pricing</a> for extra costs incurred.\n  * `certified` - track and confirm delivery for domestic destinations. An extra sheet (1 PDF page single-sided or 2 PDF pages double-sided) is added to the beginning of your letter for address and barcode information. See here for templates: <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/letter_certified_template.pdf" target="_blank">#10 envelope</a> and <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/letter_certified_flat_template.pdf" target="_blank">flat envelope</a> (used for letters over 6 pages single-sided or 12 pages double-sided). You will not be charged for this extra sheet.\n  * `certified_return_receipt` - request an electronic copy of the recipient\'s signature to prove delivery of your certified letter\n  * `registered` - provides tracking and confirmation for international addresses\n  \nNot available for `us_legal` letter size.\n',
  ),
)

export type ExtraService = v.InferOutput<typeof ExtraServiceSchema>

export const Returned3Schema = v.pipe(
  v.partial(
    v.object({
      address_placement: AddressPlacementSchema,
      buckslips: v.pipe(
        v.nullable(v.pipe(v.array(BuckslipIdSchema), v.minLength(0), v.maxLength(1))),
        v.description(
          'A single-element array containing an existing buckslip id in a string format. See [buckslips](#tag/Buckslips) for more information.',
        ),
      ),
      cards: v.pipe(
        v.nullable(v.pipe(v.array(CardIdSchema), v.minLength(0), v.maxLength(1))),
        v.description(
          'A single-element array containing an existing card id in a string format. See [cards](#tag/Cards) for more information.',
        ),
      ),
      custom_envelope: Returned2Schema,
      color: ColorSchema,
      double_sided: DoubleSidedSchema,
      extra_service: ExtraServiceSchema,
      file_original_url: v.pipe(
        v.string(),
        v.description('The original URL of the `file` template.'),
      ),
      mail_type: MailTypeSchema,
    }),
  ),
  v.description(
    'Properties that the letters in your Creative should have. See the `qr_code` attribute below to add a QR code to your creative.',
  ),
)

export type Returned3 = v.InferOutput<typeof Returned3Schema>

export const Returned4Schema = v.pipe(
  v.partial(
    v.object({
      mail_type: MailTypeSchema,
      size: SelfMailerSizeSchema,
      inside_original_url: v.pipe(
        v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2083)),
        v.description('The original URL of the `inside` template.'),
      ),
      outside_original_url: v.pipe(
        v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2083)),
        v.description('The original URL of the `outside` template.'),
      ),
    }),
  ),
  v.description(
    'Properties that the self mailers in your Creative should have. See the `qr_code` attribute below to add a QR code to your creative.',
  ),
)

export type Returned4 = v.InferOutput<typeof Returned4Schema>

export const ReturnedResourceSchema = v.union([
  v.intersect([
    v.object({
      resource_type: v.pipe(
        v.literal('postcard'),
        v.description('Mailpiece type for the creative'),
      ),
      details: ReturnedSchema,
    }),
    CreativeBaseSchema,
  ]),
  v.intersect([
    v.pipe(
      v.looseObject({
        resource_type: v.pipe(
          v.literal('letter'),
          v.description('Mailpiece type for the creative'),
        ),
        details: Returned3Schema,
      }),
      v.check((input) => ['from'].every((key) => key in input)),
    ),
    CreativeBaseSchema,
  ]),
  v.intersect([
    v.object({
      resource_type: v.pipe(
        v.literal('self_mailer'),
        v.description('Mailpiece type for the creative'),
      ),
      details: Returned4Schema,
    }),
    CreativeBaseSchema,
  ]),
])

export type ReturnedResource = v.InferOutput<typeof ReturnedResourceSchema>

export const CrvIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^crv_[a-zA-Z0-9]+$/)),
  v.description('Unique identifier prefixed with `crv_`.'),
  v.metadata({ examples: ['crv_2a3b096c409b32c'] }),
)

export type CrvId = v.InferOutput<typeof CrvIdSchema>

export const CampaignItemSchema = v.intersect([
  CampaignWritableSchema,
  v.pipe(
    v.looseObject({
      id: CmpIdSchema,
      is_draft: v.pipe(
        v.optional(v.boolean(), true),
        v.description('Whether or not the campaign is still a draft.'),
      ),
      creatives: v.pipe(
        v.array(v.any()),
        v.description('An array of creatives that have been associated with this campaign.'),
      ),
      uploads: v.pipe(
        v.pipe(v.array(v.any()), v.minLength(0), v.maxLength(1)),
        v.description(
          'A single-element array containing the upload object that is assocated with this campaign.',
        ),
      ),
      object: v.pipe(
        v.optional(v.literal('campaign'), 'campaign'),
        v.description('Value is resource type.'),
      ),
      date_created: DateCreatedSchema,
      date_modified: DateModifiedSchema,
      deleted: v.optional(DeletedSchema),
    }),
    v.check((input) =>
      ['name', 'description', 'schedule_type', 'use_type', 'auto_cancel_if_ncoa'].every(
        (key) => key in input,
      ),
    ),
  ),
])

export type CampaignItem = v.InferOutput<typeof CampaignItemSchema>

export const CampaignListSchema = v.pipe(
  v.array(CampaignItemSchema),
  v.description('Array of campaigns associated with the creative ID'),
  v.metadata({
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
  }),
)

export type CampaignList = v.InferOutput<typeof CampaignListSchema>

export const CreativeSchema = v.intersect([
  LobBaseSchema,
  ReturnedResourceSchema,
  v.pipe(
    v.looseObject({
      deleted: v.pipe(v.boolean(), v.description('Whether the resource has been deleted.')),
      id: CrvIdSchema,
      template_preview_urls: v.pipe(
        v.object({}),
        v.description(
          "Preview URLs associated with a creative's artwork asset(s) if the creative uses HTML templates as assets. An empty object will be returned if no `template_preview`s have been generated.",
        ),
      ),
      template_previews: v.pipe(
        v.array(v.object({})),
        v.description(
          'A list of template preview objects if the creative uses HTML template(s) as artwork asset(s). An empty array will be returned if no `template_preview`s have been generated for the creative.',
        ),
      ),
      campaigns: CampaignListSchema,
      object: v.pipe(
        v.optional(v.literal('creative'), 'creative'),
        v.description('Value is resource type.'),
      ),
    }),
    v.check((input) =>
      [
        'description',
        'from',
        'resource_type',
        'details',
        'metadata',
        'date_created',
        'date_modified',
      ].every((key) => key in input),
    ),
  ),
])

export type Creative = v.InferOutput<typeof CreativeSchema>

export const RequiredAddressColumnMappingSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.optional(v.nullable(v.string()), null),
      v.description(
        'The column header from the csv file that should be mapped to the required field `name`',
      ),
    ),
    address_line1: v.pipe(
      v.optional(v.nullable(v.string()), null),
      v.description(
        'The column header from the csv file that should be mapped to the required field `address_line1`',
      ),
    ),
    address_city: v.pipe(
      v.optional(v.nullable(v.string()), null),
      v.description(
        'The column header from the csv file that should be mapped to the required field `address_city`',
      ),
    ),
    address_state: v.pipe(
      v.optional(v.nullable(v.string()), null),
      v.description(
        'The column header from the csv file that should be mapped to the required field `address_state`',
      ),
    ),
    address_zip: v.pipe(
      v.optional(v.nullable(v.string()), null),
      v.description(
        'The column header from the csv file that should be mapped to the required field `address_zip`',
      ),
    ),
  }),
  v.description(
    'The mapping of column headers in your file to Lob-required fields for the resource created. See our <a href="https://help.lob.com/print-and-mail/building-a-mail-strategy/campaign-or-triggered-sends/campaign-audience-guide#required-columns-2" target="_blank">Campaign Audience Guide</a> for additional details.',
  ),
  v.metadata({
    examples: [
      {
        name: 'recipient_name',
        address_line1: 'primary_line',
        address_city: 'city',
        address_state: 'state',
        address_zip: 'zip_code',
      },
    ],
  }),
)

export type RequiredAddressColumnMapping = v.InferOutput<typeof RequiredAddressColumnMappingSchema>

export const OptionalAddressColumnMappingSchema = v.pipe(
  v.object({
    address_line2: v.pipe(
      v.optional(v.nullable(v.string()), null),
      v.description(
        'The column header from the csv file that should be mapped to the optional field "address_line2"',
      ),
    ),
    company: v.pipe(
      v.optional(v.nullable(v.string()), null),
      v.description(
        'The column header from the csv file that should be mapped to the optional field "company"',
      ),
    ),
    address_country: v.pipe(
      v.optional(v.nullable(v.string()), null),
      v.description(
        'The column header from the csv file that should be mapped to the optional field "address_country"',
      ),
    ),
  }),
  v.description(
    'The mapping of column headers in your file to Lob-optional fields for the resource created. See our <a href="https://help.lob.com/print-and-mail/building-a-mail-strategy/campaign-or-triggered-sends/campaign-audience-guide#optional-columns-3" target="_blank">Campaign Audience Guide</a> for additional details.',
  ),
  v.metadata({
    examples: [
      { address_line2: 'secondary_line', company: 'company', address_country: 'country,' },
    ],
  }),
)

export type OptionalAddressColumnMapping = v.InferOutput<typeof OptionalAddressColumnMappingSchema>

export const UploadsMetadataSchema = v.pipe(
  v.optional(
    v.object({
      columns: v.pipe(
        v.optional(v.array(v.string()), []),
        v.description(
          'The list of column names from the csv file which you want associated with each of your mailpieces',
        ),
      ),
    }),
    { columns: [] },
  ),
  v.description(
    'The list of column headers in your file as an array that you want as metadata associated with each mailpiece. See our <a href="https://help.lob.com/print-and-mail/building-a-mail-strategy/campaign-or-triggered-sends/campaign-audience-guide#required-columns-2" target="_blank">Campaign Audience Guide</a> for additional details.',
  ),
  v.metadata({ examples: [{ columns: ['recipient_name'] }] }),
)

export type UploadsMetadata = v.InferOutput<typeof UploadsMetadataSchema>

export const MergeVariableColumnMappingSchema = v.pipe(
  v.optional(v.nullable(v.object({})), null),
  v.description(
    'The mapping of column headers in your file to the merge variables present in your creative. See our <a href="https://help.lob.com/print-and-mail/building-a-mail-strategy/campaign-or-triggered-sends/campaign-audience-guide#step-3-map-merge-variable-data-if-applicable-7" target="_blank">Campaign Audience Guide</a> for additional details. <br />If a merge variable has the same "name" as a "key" in the `requiredAddressColumnMapping` or `optionalAddressColumnMapping` objects, then they **CANNOT** have a different value in this object. If a different value is provided, then when the campaign is processing it will get overwritten with the mapped value present in the `requiredAddressColumnMapping` or `optionalAddressColumnMapping` objects. The redirect URLs for QR codes can also be customized using this mapping. If the URL has a variable and the variable mapping existsing here, then data from the respective column in the audience file will be merged into the URL template.',
  ),
  v.metadata({
    examples: [{ name: 'recipient_name', gift_code: 'code', qr_code_redirect_url: 'redirect_url' }],
  }),
)

export type MergeVariableColumnMapping = v.InferOutput<typeof MergeVariableColumnMappingSchema>

export const UploadWritableSchema = v.object({
  campaignId: v.intersect([
    CmpIdSchema,
    v.pipe(
      v.string(),
      v.description('Associated Campaign ID'),
      v.metadata({ examples: ['cmp_1933ad629bae1408'] }),
    ),
  ]),
  requiredAddressColumnMapping: v.optional(RequiredAddressColumnMappingSchema),
  optionalAddressColumnMapping: v.optional(OptionalAddressColumnMappingSchema),
  metadata: v.optional(UploadsMetadataSchema),
  mergeVariableColumnMapping: v.optional(
    v.pipe(MergeVariableColumnMappingSchema, v.description('test')),
  ),
})

export type UploadWritable = v.InferOutput<typeof UploadWritableSchema>

export const UplIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^upl_[a-zA-Z0-9]+$/)),
  v.description('Unique identifier prefixed with `upl_`.'),
)

export type UplId = v.InferOutput<typeof UplIdSchema>

export const UploadStateSchema = v.pipe(
  v.optional(
    v.picklist([
      'Preprocessing',
      'Draft',
      'Ready for Validation',
      'Validating',
      'Scheduled',
      'Cancelled',
      'Errored',
    ]),
    'Draft',
  ),
  v.description(
    'The `state` property on the `upload` object. As the file is processed, the `state` will change from `Ready for Validation` to `Validating` and then will be either `Scheduled` (successfully processed) or `Errored` (Unsuccessfully processed).',
  ),
)

export type UploadState = v.InferOutput<typeof UploadStateSchema>

export const UploadSchema = v.intersect([
  UploadWritableSchema,
  v.pipe(
    v.looseObject({
      id: UplIdSchema,
      accountId: v.pipe(
        v.string(),
        v.description('Account ID that made the request'),
        v.metadata({ examples: ['fa9ea650fc7b31a89f92'] }),
      ),
      mode: v.pipe(
        v.picklist(['test', 'live']),
        v.description(
          'The environment in which the mailpieces were created. Today, will only be `live`.',
        ),
      ),
      failuresUrl: v.optional(
        v.pipe(
          v.string(),
          v.description('Url where your campaign mailpiece failures can be retrieved'),
          v.metadata({ examples: ['https://www.example.com'] }),
        ),
      ),
      originalFilename: v.optional(
        v.pipe(
          v.string(),
          v.description('Filename of the upload'),
          v.metadata({ examples: ['my_audience.csv'] }),
        ),
      ),
      state: UploadStateSchema,
      totalMailpieces: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total number of recipients for the campaign'),
        v.metadata({ examples: [100] }),
      ),
      failedMailpieces: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of mailpieces that failed to create'),
        v.metadata({ examples: [5] }),
      ),
      validatedMailpieces: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of mailpieces that were successfully created'),
        v.metadata({ examples: [95] }),
      ),
      bytesProcessed: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of bytes processed in your CSV'),
        v.metadata({ examples: [17268] }),
      ),
      dateCreated: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('A timestamp in ISO 8601 format of the date the upload was created'),
      ),
      dateModified: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('A timestamp in ISO 8601 format of the date the upload was last modified'),
      ),
    }),
    v.check((input) =>
      [
        'campaignId',
        'requiredAddressColumnMapping',
        'optionalAddressColumnMapping',
        'metadata',
        'mergeVariableColumnMapping',
      ].every((key) => key in input),
    ),
  ),
])

export type Upload = v.InferOutput<typeof UploadSchema>

export const CampaignSchema = v.intersect([
  LobBaseSchema,
  CampaignWritableSchema,
  v.pipe(
    v.looseObject({
      id: CmpIdSchema,
      is_draft: v.pipe(
        v.optional(v.boolean(), true),
        v.description('Whether or not the campaign is still a draft.'),
      ),
      creatives: v.pipe(
        v.pipe(v.array(CreativeSchema), v.minLength(0)),
        v.description('An array of creatives that have been associated with this campaign.'),
      ),
      uploads: v.pipe(
        v.pipe(v.array(UploadSchema), v.minLength(0), v.maxLength(1)),
        v.description(
          'A single-element array containing the upload object that is assocated with this campaign.',
        ),
      ),
      object: v.pipe(
        v.optional(v.literal('campaign'), 'campaign'),
        v.description('Value is resource type.'),
      ),
      use_type: CmpUseTypeSchema,
    }),
    v.check((input) =>
      [
        'name',
        'description',
        'schedule_type',
        'auto_cancel_if_ncoa',
        'date_created',
        'date_modified',
      ].every((key) => key in input),
    ),
  ),
])

export type Campaign = v.InferOutput<typeof CampaignSchema>

export const CampaignUpdatableSchema = v.partial(
  v.object({
    name: v.string(),
    description: ResourceDescriptionSchema,
    schedule_type: CmpScheduleTypeSchema,
    target_delivery_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'If `schedule_type` is `target_delivery_date`, provide a targeted delivery date for mail pieces in this campaign.',
      ),
    ),
    send_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'If `schedule_type` is `scheduled_send_date`, provide a date to send this campaign.',
      ),
    ),
    cancel_window_campaign_minutes: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('A window, in minutes, within which the campaign can be canceled.'),
    ),
    metadata: MetadataSchema,
    is_draft: v.pipe(
      v.boolean(),
      v.description(
        'Whether or not the campaign is still a draft. Can either be excluded or `false`.',
      ),
    ),
    use_type: CmpUseTypeSchema,
    auto_cancel_if_ncoa: v.pipe(
      v.boolean(),
      v.description(
        'Whether or not a mail piece should be automatically canceled and not sent if the address is updated via NCOA.',
      ),
    ),
  }),
)

export type CampaignUpdatable = v.InferOutput<typeof CampaignUpdatableSchema>

export const CardDescriptionSchema = v.pipe(
  v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
  v.description('Description of the card.'),
)

export type CardDescription = v.InferOutput<typeof CardDescriptionSchema>

export const CardBaseSchema = v.object({
  description: v.optional(CardDescriptionSchema),
  size: v.pipe(
    v.optional(v.picklist(['3.375x2.125', '2.125x3.375']), '2.125x3.375'),
    v.description('The size of the card'),
  ),
})

export type CardBase = v.InferOutput<typeof CardBaseSchema>

export const CardSchema = v.intersect([
  LobBaseSchema,
  CardBaseSchema,
  v.any(),
  v.object({
    id: CardIdSchema,
    url: v.pipe(
      v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2083)),
      v.description('The signed link for the card.'),
    ),
    auto_reorder: v.pipe(
      v.optional(v.boolean(), false),
      v.description('True if the cards should be auto-reordered.'),
    ),
    reorder_quantity: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('The number of cards to be reordered.'),
    ),
    raw_url: v.pipe(
      v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2083)),
      v.description('The raw URL of the card.'),
    ),
    front_original_url: v.pipe(
      v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2083)),
      v.description('The original URL of the front template.'),
    ),
    back_original_url: v.pipe(
      v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2083)),
      v.description('The original URL of the back template.'),
    ),
    thumbnails: v.array(ThumbnailSchema),
    available_quantity: v.pipe(
      v.optional(v.pipe(v.number(), v.integer()), 0),
      v.description('The available quantity of cards.'),
    ),
    pending_quantity: v.pipe(
      v.optional(v.pipe(v.number(), v.integer()), 0),
      v.description('The pending quantity of cards.'),
    ),
    status: v.picklist(['processed', 'rendered']),
    orientation: v.pipe(
      v.optional(v.picklist(['horizontal', 'vertical']), 'horizontal'),
      v.description('The orientation of the card.'),
    ),
    threshold_amount: v.pipe(
      v.optional(v.pipe(v.number(), v.integer()), 0),
      v.description('The threshold amount of the card'),
    ),
    object: v.pipe(v.optional(v.literal('card'), 'card'), v.description('object')),
  }),
])

export type Card = v.InferOutput<typeof CardSchema>

export const CardEditableSchema = v.intersect([
  CardBaseSchema,
  v.object({
    front: v.pipe(
      v.union([RemoteFileUrlSchema, LocalFilePathSchema]),
      v.description('A PDF template for the front of the card'),
    ),
    back: v.pipe(
      v.optional(
        v.union([RemoteFileUrlSchema, LocalFilePathSchema]),
        'https://s3.us-west-2.amazonaws.com/public.lob.com/assets/card_blank_horizontal.pdf',
      ),
      v.description('A PDF template for the back of the card'),
    ),
  }),
])

export type CardEditable = v.InferOutput<typeof CardEditableSchema>

export const CardUpdatableSchema = v.partial(
  v.object({
    description: CardDescriptionSchema,
    auto_reorder: v.pipe(v.boolean(), v.description('Allows for auto reordering')),
    reorder_quantity: v.pipe(
      v.pipe(v.number(), v.minValue(10000), v.maxValue(10000000)),
      v.description(
        'The quantity of items to be reordered (only required when auto_reorder is true).',
      ),
    ),
  }),
)

export type CardUpdatable = v.InferOutput<typeof CardUpdatableSchema>

export const CardDeletionSchema = v.pipe(
  v.partial(v.object({ id: CardIdSchema, deleted: DeletedSchema })),
  v.description(
    "Lob uses RESTful HTTP response codes to indicate success or failure of an API request. In general, 2xx indicates success, 4xx indicate an input error, and 5xx indicates an error on Lob's end.",
  ),
)

export type CardDeletion = v.InferOutput<typeof CardDeletionSchema>

export const CoIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^co_[a-zA-Z0-9]+$/)),
  v.description('Unique identifier prefixed with `co_`.'),
)

export type CoId = v.InferOutput<typeof CoIdSchema>

export const CardOrderSchema = v.intersect([
  LobBaseSchema,
  v.object({
    id: v.optional(CoIdSchema),
    card_id: v.optional(CardIdSchema),
    status: v.optional(
      v.pipe(
        v.picklist(['pending', 'printing', 'available', 'cancelled', 'depleted']),
        v.description('The status of the card order.'),
      ),
    ),
    inventory: v.pipe(v.optional(v.number(), 0), v.description('The inventory of the card order.')),
    quantity_ordered: v.pipe(
      v.optional(v.number(), 0),
      v.description('The quantity of cards ordered'),
    ),
    unit_price: v.pipe(
      v.optional(v.number(), 0),
      v.description('The unit price for the card order.'),
    ),
    cancelled_reason: v.optional(v.pipe(v.string(), v.description('The reason for cancellation.'))),
    availability_date: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('A timestamp in ISO 8601 format of the date the resource was created.'),
      ),
    ),
    expected_availability_date: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The fixed deadline for the cards to be printed.'),
      ),
    ),
  }),
])

export type CardOrder = v.InferOutput<typeof CardOrderSchema>

export const CardOrderEditableSchema = v.object({
  quantity: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(10000), v.maxValue(10000000)),
    v.description('The quantity of cards in the order (minimum 10,000).'),
  ),
})

export type CardOrderEditable = v.InferOutput<typeof CardOrderEditableSchema>

export const EditableNoMailtypeSchema = v.partial(
  v.object({
    description: ResourceDescriptionSchema,
    metadata: MetadataSchema,
    merge_variables: MergeVariablesSchema,
    send_date: SendDateSchema,
  }),
)

export type EditableNoMailtype = v.InferOutput<typeof EditableNoMailtypeSchema>

export const ChkUseTypeSchema = v.pipe(
  v.nullable(v.picklist(['marketing', 'operational'])),
  v.description(
    'TThe use type for each mailpiece. Can be one of marketing, operational, or null. Null use_type is only allowed if an account default use_type is selected in Account Settings. For more information on use_type, see our  [Help Center article](https://help.lob.com/print-and-mail/building-a-mail-strategy/managing-mail-settings/declaring-mail-use-type).',
  ),
)

export type ChkUseType = v.InferOutput<typeof ChkUseTypeSchema>

export const CheckBaseSchema = v.intersect([
  EditableNoMailtypeSchema,
  v.object({
    mail_type: v.pipe(
      v.optional(v.literal('usps_first_class'), 'usps_first_class'),
      v.description('Checks must be sent `usps_first_class`'),
    ),
    memo: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(40))),
        v.description('Text to include on the memo line of the check.'),
      ),
    ),
    check_number: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500000000)),
        v.description(
          'An integer that designates the check number.\nIf `check_number` is not provided, checks created from a new `bank_account` will start at `10000` and increment with each check created with the `bank_account`.\nA provided `check_number` overrides the defaults. Subsequent checks created with the same `bank_account` will increment from the provided check number.',
        ),
      ),
    ),
    message: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(400)),
        v.description('Max of 400 characters to be included at the bottom of the check page.'),
      ),
    ),
    use_type: v.optional(ChkUseTypeSchema),
  }),
])

export type CheckBase = v.InferOutput<typeof CheckBaseSchema>

export const FromUsSchema = v.partial(v.object({ from: AddressUsSchema }))

export type FromUs = v.InferOutput<typeof FromUsSchema>

export const ChkIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^chk_[a-zA-Z0-9]+$/)),
  v.description('Unique identifier prefixed with `chk_`.'),
)

export type ChkId = v.InferOutput<typeof ChkIdSchema>

export const ToAddressUsChkSchema = v.intersect([
  LobBaseSchema,
  v.pipe(
    v.union([v.any(), v.any()]),
    v.metadata({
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
  ),
])

export type ToAddressUsChk = v.InferOutput<typeof ToAddressUsChkSchema>

export const CheckSchema = v.intersect([
  CheckBaseSchema,
  FromUsSchema,
  v.object({
    id: ChkIdSchema,
    amount: v.pipe(
      v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
        v.maxValue(999999.99),
        v.multipleOf(0.01),
      ),
      v.description('The payment amount to be sent in US dollars.'),
    ),
    bank_account: BankAccountSchema,
    check_bottom_template_id: v.optional(
      v.intersect([
        v.pipe(
          v.any(),
          v.description('The unique ID of the HTML template used for the check bottom.'),
        ),
        TmplIdSchema,
      ]),
    ),
    attachment_template_id: v.optional(
      v.intersect([
        v.pipe(
          v.any(),
          v.description('The unique ID of the HTML template used for the attachment.'),
        ),
        TmplIdSchema,
      ]),
    ),
    check_bottom_template_version_id: v.optional(
      v.intersect([
        v.pipe(
          v.string(),
          v.description(
            'The unique ID of the specific version of the HTML template used for the check bottom.',
          ),
        ),
        VrsnIdSchema,
      ]),
    ),
    attachment_template_version_id: v.optional(
      v.intersect([
        v.pipe(
          v.string(),
          v.description(
            'The unique ID of the specific version of the HTML template used for the attachment.',
          ),
        ),
        VrsnIdSchema,
      ]),
    ),
    url: SignedLinkSchema,
    to: ToAddressUsChkSchema,
    carrier: v.optional(v.literal('USPS'), 'USPS'),
    thumbnails: v.optional(v.array(ThumbnailSchema)),
    expected_delivery_date: v.optional(ExpectedDeliveryDateSchema),
    tracking_events: v.optional(
      v.pipe(
        v.nullable(v.array(TrackingEventNormalSchema)),
        v.description(
          'An array of tracking_event objects ordered by ascending `time`. Will not be populated for checks created in test mode.',
        ),
      ),
    ),
    use_type: ChkUseTypeSchema,
    status: v.optional(StatusSchema),
    failure_reason: v.optional(v.nullable(FailureReasonSchema)),
    object: v.pipe(
      v.optional(v.literal('check'), 'check'),
      v.description('Value is resource type.'),
    ),
    date_created: DateCreatedSchema,
    date_modified: DateModifiedSchema,
    deleted: v.optional(DeletedSchema),
  }),
])

export type Check = v.InferOutput<typeof CheckSchema>

export const InlineAddressUsChkSchema = v.union([v.any(), v.any()])

export type InlineAddressUsChk = v.InferOutput<typeof InlineAddressUsChkSchema>

export const CheckInputToSchema = v.partial(
  v.object({
    to: v.pipe(
      v.union([AdrIdSchema, InlineAddressUsChkSchema]),
      v.description(
        'Must either be an address ID or an inline object with correct address parameters. Checks cannot be sent internationally (`address_country` must be `US`). The total string of the sum of `address_line1` and `address_line2` must be no longer than 50 characters combined. If an object is used, an address will be created, corrected, and standardized for free whenever possible using our US Address Verification engine, and returned back with an ID. Depending on your <a href="https://dashboard.lob.com/#/settings/editions" target="_blank">Print & Mail Edition</a>, addresses may also be run through [National Change of Address (NCOALink)](#tag/National-Change-of-Address). If an address used does not meet your account’s <a href="https://dashboard.lob.com/#/settings/account" target="_blank">US Mail Strictness Setting</a>, the request will fail. <a href="https://help.lob.com/print-and-mail/all-about-addresses" target="_blank">More about verification of mailing addresses</a>',
      ),
    ),
  }),
)

export type CheckInputTo = v.InferOutput<typeof CheckInputToSchema>

export const CheckBottomSchema = v.pipe(
  v.union([HtmlStringSchema, TmplIdSchema, RemoteFileUrlSchema, LocalFilePathSchema]),
  v.description(
    'The artwork to use on the bottom of the check page.\n\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- PDF, PNG, and JPGs must be sized at 8.5"x11" at 300 DPI, while supplied HTML will be rendered and trimmed to fit on a 8.5"x11" page.\n- The check bottom will always be printed in black & white.\n- Must conform to <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/check_bottom_template.pdf" target="_blank">this template</a>.\n\nNeed more help? Consult our [HTML examples](#section/HTML-Examples).',
  ),
)

export type CheckBottom = v.InferOutput<typeof CheckBottomSchema>

export const ServiceRequestNumberSchema = v.pipe(
  v.nullable(v.string()),
  v.description(
    'The service request number (SR#) of an approved USPS promotion (for example, the Integrated Technology promotion) to apply to this mailpiece. Supported on letters, postcards, self mailers, and checks.\n\nThis must be a **top-level** field in the create request, alongside `size`, `front`, and `back` — **not** nested inside `merge_variables` or any other object. A misplaced `service_request_number` is silently ignored: the mailpiece is created successfully with no promotion applied and no error returned.\n\nThe SR# must be approved for your account and cover the resource type, size, and mail type of this mailpiece for the promotion to apply. If omitted, no promotion is applied. See our <a href="https://help.lob.com/print-and-mail/building-a-mail-strategy/usps-promotions-through-lob" target="_blank">guide to USPS promotions through Lob</a> for more information.',
  ),
)

export type ServiceRequestNumber = v.InferOutput<typeof ServiceRequestNumberSchema>

export const CheckEditablePropsSchema = v.intersect([
  CheckBaseSchema,
  CheckInputToSchema,
  v.pipe(
    v.looseObject({
      from: v.pipe(
        v.union([AdrIdSchema, InlineAddressUsSchema]),
        v.description(
          'Must either be an address ID or an inline object with correct address parameters. Must either be an address ID or an inline object with correct address parameters. All addresses will be standardized into uppercase without being modified by verification.',
        ),
      ),
      bank_account: v.intersect([
        BankIdNoDescriptionSchema,
        v.pipe(v.string(), v.description('The id for a verified bank account.')),
      ]),
      amount: v.pipe(
        v.pipe(
          v.number(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
          v.maxValue(999999.99),
        ),
        v.description(
          'The payment amount to be sent in US dollars. Amounts will be rounded to two decimal places.',
        ),
      ),
      logo: v.optional(
        v.pipe(
          v.union([
            v.pipe(v.string(), v.regex(/^https:\/\/[-a-zA-Z0-9@:%._+~#=\/]{1,256}.(png|jpg)$/)),
            v.pipe(v.string(), v.regex(/^(?!https:\/\/)[a-zA-Z0-9@:%._+~#=\/]{1,256}.(png|jpg)$/)),
          ]),
          v.description(
            'Accepts a remote URL or local file upload to an image to print (in grayscale) in the upper-left corner of your check. Image requirements:\n\n  * RGB or CMYK\n\n  * square\n\n  * minimum size: 100px x 100px\n\n  * transparent backgrond\n\n  * `png` or `jpg`',
          ),
        ),
      ),
      check_bottom: v.optional(CheckBottomSchema),
      attachment: v.optional(
        v.pipe(
          v.union([HtmlStringSchema, TmplIdSchema, RemoteFileUrlSchema, LocalFilePathSchema]),
          v.description(
            'A document to include with the check.\n\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- All pages of PDF, PNG, and JPGs must be sized at 8.5"x11" at 300 DPI, while supplied HTML will be rendered and trimmed to as many 8.5"x11" pages as necessary.\n- If a PDF is provided, it must be 6 pages or fewer.\n- The attachment will be printed double-sided in black & white and will be included in the envelope after the check page.\n- Please follow these <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/check_attachment_template.pdf" target="_blank">design guidelines</a>.\n\nSee <a href="https://lob.com/pricing/print-mail#compare" target="_blank">pricing</a> for extra costs incurred. Need more help? Consult our [HTML examples](#section/HTML-Examples).',
          ),
        ),
      ),
      billing_group_id: v.optional(BillingGroupIdSchema),
      use_type: ChkUseTypeSchema,
      service_request_number: v.optional(ServiceRequestNumberSchema),
      print_speed: v.optional(PrintSpeedSchema),
    }),
    v.check((input) => ['to'].every((key) => key in input)),
  ),
])

export type CheckEditableProps = v.InferOutput<typeof CheckEditablePropsSchema>

export const CheckEditableSchema = v.union([
  v.intersect([v.any(), CheckEditablePropsSchema]),
  v.intersect([v.any(), CheckEditablePropsSchema]),
])

export type CheckEditable = v.InferOutput<typeof CheckEditableSchema>

export const CheckDeletionSchema = v.pipe(
  v.partial(v.object({ id: ChkIdSchema, deleted: DeletedSchema })),
  v.description(
    "Lob uses RESTful HTTP response codes to indicate success or failure of an API request. In general, 2xx indicates success, 4xx indicate an input error, and 5xx indicates an error on Lob's end.",
  ),
)

export type CheckDeletion = v.InferOutput<typeof CheckDeletionSchema>

export const CrvFrontSchema = v.pipe(
  v.union([TmplIdSchema, LocalFilePathSchema]),
  v.description(
    'The artwork to use as the front of your postcard.\n\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- PDF, PNG, and JPGs must be sized at 4.25"x6.25", 6.25"x9.25", or 6.25"x11.25" at 300 DPI, while supplied HTML template will be rendered to the specified `size`.\n\nSee [here](#section/HTML-Examples) for HTML examples.\n',
  ),
)

export type CrvFront = v.InferOutput<typeof CrvFrontSchema>

export const CrvBackSchema = v.pipe(
  v.union([TmplIdSchema, LocalFilePathSchema]),
  v.description(
    'The artwork to use as the back of your postcard creative.\n\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- PDF, PNG, and JPGs must be sized at 4.25"x6.25", 6.25"x9.25", or 6.25"x11.25" at 300 DPI, while supplied HTML template will be rendered to the specified `size`.\n- Be sure to leave room for address and postage information by following the templates provided here:\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/postcards/4x6_postcard.pdf" target="_blank">4x6 template</a>\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/postcards/6x9_postcard.pdf" target="_blank">6x9 template</a>\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/postcards/6x11_postcard.pdf" target="_blank">6x11 template</a>\n\n\nSee [here](#section/HTML-Examples) for HTML examples.\n',
  ),
)

export type CrvBack = v.InferOutput<typeof CrvBackSchema>

export const QrCodeCampaignsSchema = v.pipe(
  v.object({
    position: v.pipe(
      v.literal('relative'),
      v.description(
        "Sets how a QR code is being positioned in the document. Together with this, you should provide one of 'top' or 'bottom', and one of 'left' or 'right'.",
      ),
    ),
    top: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Vertical distance (in inches) to place QR code from the top. Only allowed if "bottom" isn\'t provided.',
        ),
      ),
    ),
    right: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Horizontal distance (in inches) to place QR code from the right. Only allowed if "left" isn\'t provided.',
        ),
      ),
    ),
    left: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Horizontal distance (in inches) to place QR code from the left. Only allowed if "right" isn\'t provided.',
        ),
      ),
    ),
    bottom: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Vertical distance (in inches) to place QR code from the bottom. Only allowed if "top" isn\'t provided.',
        ),
      ),
    ),
    redirect_url: v.optional(
      v.pipe(
        v.any(),
        v.description(
          'The url to redirect the user when a QR code is scanned. The URL can be a standard URL for all recipients in the campaign or customized per recipient. To customize for each recipient, use a mustache style template with merge variables enclosed in curly braces(for example, `https://www.example.com` or `{{name}}` or `https://www.example.com?q={{name}}`). If a merge variable is used in the URL, a mapping to that merge variable should be provided in the `mergeVariableColumnMapping` property when creating an upload. If the variable is not provided/does not exist, then the templated URL will be used. More details on customizing redirect URLs can be found in <a href="https://help.lob.com/print-and-mail/designing-mail-creatives/adding-qr-codes#destination-url-and-redirects" target="_blank">our help center.</a>.\nNote: Please use unique variable names between HTML templates and Redirect URLs to avoid conflicts. For example, if you are using `{{name}}` in the HTML template, use `{{name_redirect}}` in the Redirect URL. They can still be mapped to the same column in the audience file. Failing to set or map the redirect URL when using QR codes may lead to errors in generating mail pieces.\n',
        ),
      ),
    ),
    width: v.pipe(
      v.string(),
      v.description(
        'The size (in inches) of the QR code with a minimum of 1 inch. All QR codes are generated as a square.',
      ),
    ),
    pages: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Specify the pages where the QR code should be stamped in a comma separated format. Your QR code can be printed in the same position on multiple pages. For postcards, the values should either be "front", "back" (for either front or back) or "front,back" (for the QR code to be printed on both sides). For self-mailers and snap packs, the values should either be "inside", "outside" (for either inside or outside) or "inside,outside" (for the QR code to be printed on both sides). For letters and booklets, the values can be specific page numbers ("1", "3"), page number ranges such as "1-3", or a comma separated combination of both ("1,3,5-7").',
        ),
      ),
    ),
  }),
  v.description(
    'Customize and place a QR code on all the postcards, letters or self mailers in a campaign. Redirect URLs are fully customizable i.e. they can be standard single URLs for the whole campaign, or variables can be used to customize them for each recipient. More details on customizing redirect URLs can be found in <a href="https://help.lob.com/print-and-mail/designing-mail-creatives/adding-qr-codes#destination-url-and-redirects" target="_blank">our help center.</a>',
  ),
)

export type QrCodeCampaigns = v.InferOutput<typeof QrCodeCampaignsSchema>

export const WritableSchema = v.pipe(
  v.pipe(
    v.looseObject({
      mail_type: v.optional(MailTypeSchema),
      size: v.optional(PostcardSizeSchema),
      qr_code: v.optional(QrCodeCampaignsSchema),
    }),
    v.check((input) => ['color'].every((key) => key in input)),
  ),
  v.description(
    'Properties that the postcards in your Creative should have. See the `qr_code` attribute below to add a QR code to your creative.',
  ),
)

export type Writable = v.InferOutput<typeof WritableSchema>

export const LetterAddOnTypesSchema = v.picklist(['buckslips', 'cards', 'custom_envelope'])

export type LetterAddOnTypes = v.InferOutput<typeof LetterAddOnTypesSchema>

export const UserProvidedSchema = v.pipe(
  v.nullable(v.pipe(v.string(), v.regex(/^env_[a-zA-Z0-9]+$/))),
  v.description(
    'Accepts an envelope ID for any customized envelope with available inventory. If no inventory is available for the specified ID, the letter will not be sent, and an error will be returned. If the letter has more than 6 sheets, it will be sent in a blank flat envelope. Custom envelopes may be created and ordered from the dashboard. This feature is exclusive to certain customers. Upgrade to the appropriate <a href="https://dashboard.lob.com/#/settings/editions" target="_blank">Print & Mail Edition</a> to gain access.',
  ),
)

export type UserProvided = v.InferOutput<typeof UserProvidedSchema>

export const Writable2Schema = v.pipe(
  v.object({
    address_placement: v.optional(AddressPlacementSchema),
    add_on_types: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.array(LetterAddOnTypesSchema), v.minLength(0), v.maxLength(3))),
        v.description('An array containing the types of add-ons for the Letter Creative.'),
      ),
    ),
    buckslips: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.array(BuckslipIdSchema), v.minLength(0), v.maxLength(1))),
        v.description(
          'A single-element array containing an existing buckslip id in a string format. See [buckslips](#tag/Buckslips) for more information. Note that buckslip letter campaigns require a minimum send quantity of 5,000 letters per campaign.',
        ),
      ),
    ),
    cards: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.array(CardIdSchema), v.minLength(0), v.maxLength(1))),
        v.description(
          'A single-element array containing an existing card id in a string format. See [cards](#tag/Cards) for more information.',
        ),
      ),
    ),
    color: ColorSchema,
    custom_envelope: v.optional(UserProvidedSchema),
    double_sided: v.optional(DoubleSidedSchema),
    extra_service: v.optional(ExtraServiceSchema),
    mail_type: v.optional(MailTypeSchema),
    qr_code: v.optional(QrCodeCampaignsSchema),
  }),
  v.description(
    'Properties that the letters in your Creative should have. See the `qr_code` attribute below to add a QR code to your creative.',
  ),
)

export type Writable2 = v.InferOutput<typeof Writable2Schema>

export const CrvFileSchema = v.pipe(
  v.union([TmplIdSchema, LocalFilePathSchema]),
  v.description(
    'Notes:\n- HTML merge variables should not include delimiting whitespace.\n- All pages of a supplied PDF file must be sized at 8.5"x11", while supplied HTML will be rendered and trimmed to as many 8.5"x11" pages as necessary.\n- For design specifications, please see our <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/letter_template.pdf" target="_blank">PDF</a> and [HTML](#section/HTML-Examples) templates.\n- If a `custom_envelope` is used, follow <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/letter_custom_envelope.pdf" target="_blank">this template</a>.\n- For domestic destinations, the file limit is 60 pages single-sided or 120 pages double-sided. For international destinations, the file limit is 6 pages single-sided or 12 pages double-sided. PDFs that surpass the file limit will error, while HTML that renders more pages than the file limit will be trimmed.\n- Any letters over 6 pages single-sided or 12 pages double-sided will be placed in a <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/letter_flat_template.pdf" target="_blank">flat envelope</a> instead of the standard double window envelope.\n\nSee <a href="https://lob.com/pricing/print-mail#compare" target="_blank">pricing</a> for extra costs incurred.',
  ),
)

export type CrvFile = v.InferOutput<typeof CrvFileSchema>

export const CrvInsideSchema = v.pipe(
  v.union([TmplIdSchema, LocalFilePathSchema]),
  v.description(
    'The artwork to use as the inside of your self mailer creative.\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- PDF, PNG, and JPGs must be sized at 6.25"x18.25", 12.25"x9.25" or 11.25"x9.25" at 300 DPI, while supplied HTML template will be rendered to the specified `size`.\n- Be sure to leave room for address and postage information by following the templates provided here:\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/self_mailers/6x18_sfm_bifold_template.pdf" target="_blank">6x18 bifold template</a>\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/self_mailers/11x9_sfm_bifold_template.pdf" target="_blank">11x9 bifold template</a>\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/self_mailers/12x9_sfm_bifold_template.pdf" target="_blank">12x9 bifold template</a>\n\n\nSee [here](#section/HTML-Examples) for HTML examples.\n',
  ),
)

export type CrvInside = v.InferOutput<typeof CrvInsideSchema>

export const CrvOutsideSchema = v.pipe(
  v.union([TmplIdSchema, LocalFilePathSchema]),
  v.description(
    'The artwork to use as the outside of your self mailer creative.\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- PDF, PNG, and JPGs must be sized at 6.25"x18.25", 12.25"x9.25" or 11.25"x9.25" at 300 DPI, while supplied HTML template will be rendered to the specified `size`.\n- Be sure to leave room for address and postage information by following the templates provided here:\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/self_mailers/6x18_sfm_bifold_template.pdf" target="_blank">6x18 bifold template</a>\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/self_mailers/11x9_sfm_bifold_template.pdf" target="_blank">11x9 bifold template</a>\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/self_mailers/12x9_sfm_bifold_template.pdf" target="_blank">12x9 bifold template</a>\n\n\nSee [here](#section/HTML-Examples) for HTML examples.\n',
  ),
)

export type CrvOutside = v.InferOutput<typeof CrvOutsideSchema>

export const Writable3Schema = v.pipe(
  v.pipe(
    v.looseObject({
      mail_type: v.optional(MailTypeSchema),
      size: v.optional(SelfMailerSizeSchema),
      qr_code: v.optional(QrCodeCampaignsSchema),
    }),
    v.check((input) => ['color'].every((key) => key in input)),
  ),
  v.description(
    'Properties that the self mailers in your Creative should have. See the `qr_code` attribute below to add a QR code to your creative.',
  ),
)

export type Writable3 = v.InferOutput<typeof Writable3Schema>

export const CreativeWritableSchema = v.union([
  v.intersect([
    v.object({
      resource_type: v.pipe(
        v.literal('postcard'),
        v.description('Mailpiece type for the creative'),
      ),
      campaign_id: CmpIdSchema,
      front: CrvFrontSchema,
      back: CrvBackSchema,
      details: WritableSchema,
    }),
    CreativeBaseSchema,
  ]),
  v.intersect([
    v.pipe(
      v.looseObject({
        resource_type: v.pipe(
          v.literal('letter'),
          v.description('Mailpiece type for the creative'),
        ),
        campaign_id: CmpIdSchema,
        details: Writable2Schema,
        file: CrvFileSchema,
      }),
      v.check((input) => ['from'].every((key) => key in input)),
    ),
    CreativeBaseSchema,
  ]),
  v.intersect([
    v.object({
      resource_type: v.pipe(
        v.literal('self_mailer'),
        v.description('Mailpiece type for the creative'),
      ),
      campaign_id: CmpIdSchema,
      inside: CrvInsideSchema,
      outside: CrvOutsideSchema,
      details: Writable3Schema,
    }),
    CreativeBaseSchema,
  ]),
])

export type CreativeWritable = v.InferOutput<typeof CreativeWritableSchema>

export const RecipientInputSchema = v.intersect([
  v.union([v.any(), v.any()]),
  v.object({
    recipient: RecipientSchema,
    primary_line: PrimaryLineUsSchema,
    secondary_line: v.optional(SecondaryLineSchema),
    urbanization: v.optional(UrbanizationSchema),
    city: v.optional(
      v.intersect([
        CityNoDescriptionSchema,
        v.pipe(
          v.string(),
          v.description(
            'The name of the city. `city` and `state` are required if no `zip_code` is passed.',
          ),
        ),
      ]),
    ),
    state: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(50)),
        v.description(
          'The <a href="https://en.wikipedia.org/wiki/ISO_3166-2:US" target="_blank">ISO 3166-2</a> two letter code or subdivision name for the state. `city` and `state` are required if no `zip_code` is passed.',
        ),
      ),
    ),
    zip_code: v.optional(
      v.intersect([
        v.pipe(
          v.any(),
          v.description(
            'Required if `city` and `state` are not passed in. If included, must be formatted as a US ZIP or ZIP+4 (e.g. `94107`, `941072282`, `94107-2282`).',
          ),
        ),
        ZipCodeSchema,
      ]),
    ),
  }),
])

export type RecipientInput = v.InferOutput<typeof RecipientInputSchema>

export const IdentityValidationCompanySchema = v.pipe(
  v.nullable(v.pipe(v.string(), v.maxCodePoints(500))),
  v.description('The name of the company or firm.'),
)

export type IdentityValidationCompany = v.InferOutput<typeof IdentityValidationCompanySchema>

export const CompanyInputSchema = v.intersect([
  v.union([v.any(), v.any()]),
  v.object({
    company: IdentityValidationCompanySchema,
    primary_line: PrimaryLineUsSchema,
    secondary_line: v.optional(SecondaryLineSchema),
    urbanization: v.optional(UrbanizationSchema),
    city: v.optional(
      v.intersect([
        CityNoDescriptionSchema,
        v.pipe(
          v.string(),
          v.description(
            'The name of the city. `city` and `state` are required if no `zip_code` is passed.',
          ),
        ),
      ]),
    ),
    state: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(50)),
        v.description(
          'The <a href="https://en.wikipedia.org/wiki/ISO_3166-2:US" target="_blank">ISO 3166-2</a> two letter code or subdivision name for the state. `city` and `state` are required if no `zip_code` is passed.',
        ),
      ),
    ),
    zip_code: v.optional(
      v.intersect([
        v.pipe(
          v.string(),
          v.description(
            'Required if `city` and `state` are not passed in. If included, must be formatted as a US ZIP or ZIP+4 (e.g. `94107`, `941072282`, `94107-2282`).',
          ),
        ),
        ZipCodeSchema,
      ]),
    ),
  }),
])

export type CompanyInput = v.InferOutput<typeof CompanyInputSchema>

export const IdentityValidationWritableSchema = v.union([RecipientInputSchema, CompanyInputSchema])

export type IdentityValidationWritable = v.InferOutput<typeof IdentityValidationWritableSchema>

export const IdentityValidationIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^id_validation_[a-zA-Z0-9_]+$/)),
  v.description('Unique identifier prefixed with `id_validation_`.'),
)

export type IdentityValidationId = v.InferOutput<typeof IdentityValidationIdSchema>

export const IdentityValidationRecipientSchema = v.pipe(
  v.nullable(v.pipe(v.string(), v.maxCodePoints(500))),
  v.description('The name of the person whose identity is being validated.'),
)

export type IdentityValidationRecipient = v.InferOutput<typeof IdentityValidationRecipientSchema>

export const RecipientValidationSchema = v.object({
  id: v.optional(IdentityValidationIdSchema),
  recipient: v.optional(IdentityValidationRecipientSchema),
  primary_line: v.optional(PrimaryLineUsSchema),
  secondary_line: v.optional(SecondaryLineSchema),
  urbanization: v.optional(UrbanizationSchema),
  last_line: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Combination of the following applicable `components`:\n* City (`city`)\n* State (`state`)\n* ZIP code (`zip_code`)\n* ZIP+4 (`zip_code_plus_4`)\n',
      ),
    ),
  ),
  score: v.pipe(
    v.optional(
      v.nullable(
        v.pipe(
          v.number(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
          v.minValue(0),
          v.maxValue(100),
        ),
      ),
      null,
    ),
    v.description(
      'A numerical score between 0 and 100 that represents the likelihood the provided name is associated with a physical address.\n',
    ),
  ),
  confidence: v.optional(
    v.pipe(
      v.picklist(['high', 'medium', 'low', '']),
      v.description(
        'Indicates the likelihood the recipient name and address match based on our custom internal calculation. Possible values are:\n- `high` — Has a Lob confidence score greater than 70.\n- `medium` — Has a Lob confidence score between 40 and 70.\n- `low` — Has a Lob confidence score less than 40.\n- `""` — No tracking data exists for this address.\n',
      ),
    ),
  ),
  object: v.pipe(
    v.optional(v.literal('id_validation'), 'id_validation'),
    v.description('Value is resource type.'),
  ),
})

export type RecipientValidation = v.InferOutput<typeof RecipientValidationSchema>

export const CompanyValidationSchema = v.object({
  id: v.optional(IdentityValidationIdSchema),
  company: v.optional(IdentityValidationCompanySchema),
  primary_line: v.optional(PrimaryLineUsSchema),
  secondary_line: v.optional(SecondaryLineSchema),
  urbanization: v.optional(UrbanizationSchema),
  last_line: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Combination of the following applicable `components`:\n* City (`city`)\n* State (`state`)\n* ZIP code (`zip_code`)\n* ZIP+4 (`zip_code_plus_4`)\n',
      ),
    ),
  ),
  score: v.pipe(
    v.optional(
      v.nullable(
        v.pipe(
          v.number(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
          v.minValue(0),
          v.maxValue(100),
        ),
      ),
      null,
    ),
    v.description(
      'A numerical score between 0 and 100 that represents the likelihood the provided name is associated with a physical address.\n',
    ),
  ),
  confidence: v.optional(
    v.pipe(
      v.picklist(['high', 'medium', 'low', '']),
      v.description(
        'Indicates the likelihood the recipient name and address match based on our custom internal calculation. Possible values are:\n- `high` — Has a Lob confidence score greater than 70.\n- `medium` — Has a Lob confidence score between 40 and 70.\n- `low` — Has a Lob confidence score less than 40.\n- `""` — No tracking data exists for this address.\n',
      ),
    ),
  ),
  object: v.pipe(
    v.optional(v.literal('id_validation'), 'id_validation'),
    v.description('Value is resource type.'),
  ),
})

export type CompanyValidation = v.InferOutput<typeof CompanyValidationSchema>

export const IdentityValidationSchema = v.union([
  RecipientValidationSchema,
  CompanyValidationSchema,
])

export type IdentityValidation = v.InferOutput<typeof IdentityValidationSchema>

export const CommonSchema = v.partial(
  v.object({
    quantity: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(2), v.maxValue(10000000)),
      v.description(
        'The number of mail pieces that will be part of this Informed Delivery campaign. USPS requires that IMB Codes are in sequence, so any mail pieces sent beyond this quantity will be rejected.\n',
      ),
    ),
    status: v.string(),
    ride_along_url: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^https:\/\/.{5,247}$/),
        v.minCodePoints(10),
        v.maxCodePoints(255),
      ),
      v.description(
        'To qualify as part of a promotion, the base domain must match the domain used to register the promotion.\nI.e. If the promo was registered with https://lob.com then you could use any variation of https://lob.com such as\nhttps://lob.com/promotions/promo_123\n',
      ),
    ),
    start_date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description(
        'The first date that mail can be handed off to USPS and still included in the informed delivery campaign.\nThe start date must be at least two days in the future. The end date will be automatically calculated to be 45 days from the start.\nFor Target Delivery Date, recommended to set the start date to the earliest possible date (2 days from now).\n',
      ),
    ),
    brand_name: v.pipe(
      v.string(),
      v.description(
        'The brand name you would like included in the informed delivery email. Will default to the “company” on the users account.',
      ),
    ),
    usps_title: v.pipe(
      v.string(),
      v.description('Unique title for the campaign. One will be auto generated if not provided.'),
    ),
    lob_campaign_id: v.pipe(
      v.nullable(v.pipe(v.string(), v.regex(/^cmp_[a-zA-Z0-9]+$/))),
      v.description(
        'When sending as part of Lob’s campaign workflow, include the lob_campaign_id as part of the request to associate this Informed Delivery campaign with the Lob campaign\n',
      ),
    ),
  }),
)

export type Common = v.InferOutput<typeof CommonSchema>

export const InfdIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^infd_[a-zA-Z0-9]+$/)),
  v.description('Unique identifier prefixed with `infd_`.'),
  v.metadata({ examples: ['infd_23g423g4234g342'] }),
)

export type InfdId = v.InferOutput<typeof InfdIdSchema>

export const UspsCampaignIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[0-9]+$/)),
  v.description('A numberical string up to 12 characters long.'),
  v.metadata({ examples: ['1200772869'] }),
)

export type UspsCampaignId = v.InferOutput<typeof UspsCampaignIdSchema>

export const ResponseSchema = v.intersect([
  CommonSchema,
  v.pipe(
    v.looseObject({
      id: InfdIdSchema,
      object: v.pipe(
        v.literal('informed_delivery_campaign'),
        v.description('Value is the resource type.'),
      ),
      account_id: v.pipe(v.string(), v.description('Your Lob account id.')),
      usps_campaign_id: UspsCampaignIdSchema,
      end_date: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('A timestamp in ISO 8601 format of the date the campaign ends.'),
      ),
      start_serial: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description(
          'The first serial number in the range of serial numbers for this campaign.\nOnly non-null when campaign is approved.\n',
        ),
      ),
      end_serial: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description(
          'The last serial number in the range of serial numbers for this campaign.\nOnly non-null when campaign is approved.\n',
        ),
      ),
      ride_along_image_s3_link: v.pipe(
        v.string(),
        v.description('A URL link to the campaigns ride along image.'),
      ),
      representative_image_s3_link: v.pipe(
        v.nullable(v.string()),
        v.description('A URL link to the campaigns representative image.'),
      ),
      date_created: DateCreatedSchema,
      date_modified: DateModifiedSchema,
      mode: v.pipe(
        v.picklist(['live', 'test']),
        v.description(
          'The mode of the Informed Delivery campaign. This is set by the API token you used to create the campaign.',
        ),
      ),
      deleted: v.pipe(v.boolean(), v.description('Whether the resource has been deleted.')),
      campaign_code: v.pipe(
        v.string(),
        v.description('The campaign code associated with the Informed Delivery campaign.'),
      ),
      service_request_number: v.pipe(
        v.nullable(v.string()),
        v.description(
          'The USPS promotion service request number used to create this campaign (if there was one used).',
        ),
      ),
    }),
    v.check((input) =>
      [
        'quantity',
        'usps_title',
        'start_date',
        'ride_along_url',
        'status',
        'lob_campaign_id',
        'brand_name',
      ].every((key) => key in input),
    ),
  ),
])

export type Response = v.InferOutput<typeof ResponseSchema>

export const WritableBaseSchema = v.intersect([
  CommonSchema,
  v.partial(
    v.object({
      ride_along_image: v.pipe(
        v.object({}),
        v.description(
          'JPG Image. Maximum file size is 200 KBs. Maximum pixel size is 300 pixels wide x 200 pixels high',
        ),
      ),
      representative_image: v.pipe(
        v.object({}),
        v.description(
          'JPG Image. Maximum file size is 200 KBs. Maximum pixel size is 300 pixels wide x 200 pixels high',
        ),
      ),
    }),
  ),
])

export type WritableBase = v.InferOutput<typeof WritableBaseSchema>

export const CreateSchema = v.intersect([
  WritableBaseSchema,
  v.pipe(
    v.looseObject({
      status: v.optional(
        v.pipe(
          v.literal('pending_approval'),
          v.description(
            'If setting a campaign to `pending_approval` the Informed Delivery campaign will not be active, and you can not send mail using it.\nIt will be editable in this status however, and changes can be made until `approved`.\n**NOTE** that the default status is `approved` which makes the campaign active, but un-editable.\n',
          ),
        ),
      ),
    }),
    v.check((input) =>
      ['quantity', 'ride_along_image', 'ride_along_url', 'start_date'].every((key) => key in input),
    ),
  ),
])

export type Create = v.InferOutput<typeof CreateSchema>

export const UpdateSchema = v.intersect([
  WritableBaseSchema,
  v.partial(
    v.object({
      status: v.pipe(
        v.literal('approved'),
        v.description(
          'After setting an Informed Delivery campaign to “approved” said campaign will activate, and you can start sending mail using it.\nYou will no longer be able to edit an Informed Delivery campaign in this status.\n',
        ),
      ),
    }),
  ),
])

export type Update = v.InferOutput<typeof UpdateSchema>

export const SingleLineAddressIntlSchema = v.object({
  address: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(500)),
    v.description('The entire address in one string (e.g., "370 Water St C1N 1C4").\n'),
  ),
  country: CountryExtendedSchema,
})

export type SingleLineAddressIntl = v.InferOutput<typeof SingleLineAddressIntlSchema>

export const IntlVerificationWritableSchema = v.union([
  MultipleComponentsIntlSchema,
  SingleLineAddressIntlSchema,
])

export type IntlVerificationWritable = v.InferOutput<typeof IntlVerificationWritableSchema>

export const LtrIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^ltr_[a-zA-Z0-9]+$/)),
  v.description('Unique identifier prefixed with `ltr_`.'),
)

export type LtrId = v.InferOutput<typeof LtrIdSchema>

export const ReturnAddressSchema = v.pipe(
  v.union([AdrIdSchema, InlineAddressSchema]),
  v.description(
    'Specifies the address the return envelope will be sent back to. This is an optional argument that is available if an account is signed up for the return envelope tracking beta, and has `return_envelope`, and `perforated_page` fields populated in the API request.',
  ),
)

export type ReturnAddress = v.InferOutput<typeof ReturnAddressSchema>

export const Returned5Schema = v.union([v.boolean(), v.object({})])

export type Returned5 = v.InferOutput<typeof Returned5Schema>

export const LtrUseTypeSchema = v.pipe(
  v.nullable(v.picklist(['marketing', 'operational'])),
  v.description(
    'The use type for each mailpiece. Can be one of marketing, operational, or null. Null use_type is only allowed if an account default use_type is selected in Account Settings. For more information on use_type, see our  [Help Center article](https://help.lob.com/print-and-mail/building-a-mail-strategy/managing-mail-settings/declaring-mail-use-type).',
  ),
)

export type LtrUseType = v.InferOutput<typeof LtrUseTypeSchema>

export const LetterGeneratedBaseSchema = v.intersect([
  GeneratedSchema,
  FromSchema,
  v.pipe(
    v.looseObject({
      url: v.optional(SignedLinkSchema),
      id: LtrIdSchema,
      template_id: v.optional(
        v.intersect([
          v.pipe(v.any(), v.description('The unique ID of the HTML template used for the letter.')),
          TmplIdSchema,
        ]),
      ),
      template_version_id: v.optional(
        v.intersect([
          v.pipe(
            v.string(),
            v.description(
              'The unique ID of the specific version of the HTML template used for the letter.',
            ),
          ),
          VrsnIdSchema,
        ]),
      ),
      campaign_id: v.optional(CampaignIdSchema),
      use_type: LtrUseTypeSchema,
      fsc: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'This is in beta. Contact support@lob.com or your account contact to learn more. Not available for `A4` letter size.',
        ),
      ),
      status: v.optional(StatusSchema),
      failure_reason: v.optional(v.nullable(FailureReasonSchema)),
      object: v.pipe(
        v.optional(v.literal('letter'), 'letter'),
        v.description('Value is resource type.'),
      ),
    }),
    v.check((input) => ['from'].every((key) => key in input)),
  ),
])

export type LetterGeneratedBase = v.InferOutput<typeof LetterGeneratedBaseSchema>

export const NoExtraServiceSchema = v.intersect([
  v.object({
    tracking_events: v.optional(
      v.pipe(
        v.array(TrackingEventNormalSchema),
        v.description('An array of tracking events ordered by ascending `time`.'),
      ),
    ),
    cards: v.optional(
      v.pipe(
        v.nullable(v.array(CardSchema)),
        v.description('An array of cards associated with a specific letter'),
      ),
    ),
    buckslips: v.optional(
      v.pipe(
        v.nullable(v.array(BuckslipSchema)),
        v.description('An array of buckslip(s) associated with a specific letter'),
      ),
    ),
    return_address: v.optional(ReturnAddressSchema),
    description: v.optional(ResourceDescriptionSchema),
    metadata: v.optional(MetadataSchema),
    merge_variables: v.optional(MergeVariablesSchema),
    send_date: v.optional(SendDateSchema),
    mail_type: v.optional(MailTypeSchema),
    color: ColorSchema,
    double_sided: v.optional(DoubleSidedSchema),
    address_placement: v.optional(AddressPlacementSchema),
    return_envelope: v.optional(Returned5Schema),
    perforated_page: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description(
          'Required if `return_envelope` is `true`. The number of the page that should be perforated for use with the return envelope. Must be greater than or equal to `1`. The blank page added by `address_placement=insert_blank_page` will be ignored when considering the perforated page number. To see how perforation will impact your letter design, view our <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/letter_perf_template.pdf" target="_blank">perforation guide</a>.',
        ),
      ),
    ),
    custom_envelope: v.optional(Returned2Schema),
  }),
  LetterGeneratedBaseSchema,
])

export type NoExtraService = v.InferOutput<typeof NoExtraServiceSchema>

export const RegisteredSchema = v.intersect([
  v.object({
    extra_service: v.pipe(
      v.literal('registered'),
      v.description(
        'Add an extra service to your letter. See <a href="https://www.lob.com/pricing/print-mail#compare" target="_blank">pricing</a> for extra costs incurred.\n  * registered - provides tracking and confirmation for international addresses\n',
      ),
    ),
    tracking_number: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The tracking number will appear here when it becomes available.\nDummy tracking numbers are not created in test mode.',
        ),
      ),
    ),
    tracking_events: v.optional(
      v.pipe(
        v.pipe(v.array(TrackingEventNormalSchema), v.maxLength(0)),
        v.description('Tracking events are not populated for registered letters.'),
      ),
    ),
    return_address: v.optional(ReturnAddressSchema),
    description: v.optional(ResourceDescriptionSchema),
    metadata: v.optional(MetadataSchema),
    merge_variables: v.optional(MergeVariablesSchema),
    send_date: v.optional(SendDateSchema),
    mail_type: v.optional(MailTypeSchema),
    color: ColorSchema,
    double_sided: v.optional(DoubleSidedSchema),
    address_placement: v.optional(AddressPlacementSchema),
    return_envelope: v.optional(Returned5Schema),
    perforated_page: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description(
          'Required if `return_envelope` is `true`. The number of the page that should be perforated for use with the return envelope. Must be greater than or equal to `1`. The blank page added by `address_placement=insert_blank_page` will be ignored when considering the perforated page number. To see how perforation will impact your letter design, view our <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/letter_perf_template.pdf" target="_blank">perforation guide</a>.',
        ),
      ),
    ),
    custom_envelope: v.optional(Returned2Schema),
  }),
  LetterGeneratedBaseSchema,
])

export type Registered = v.InferOutput<typeof RegisteredSchema>

export const TrackingEventDetailsSchema = v.object({
  event: v.pipe(
    v.picklist([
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
    ]),
    v.description(
      'Find the full table [here](#tag/Tracking-Events). A detailed substatus about the event:\n* `package_accepted` - Package has been accepted into the carrier network for delivery.\n* `package_arrived` - Package has arrived at an intermediate location in the carrier network.\n* `package_departed` - Package has departed from an intermediate location in the carrier network.\n* `package_processing` - Package is processing at an intermediate location in the carrier network.\n* `package_processed` - Package has been processed at an intermediate location.\n* `package_in_local_area` - Package is at a location near the end destination.\n* `delivery_scheduled` - Package is scheduled for delivery.\n* `out_for_delivery` - Package is out for delivery.\n* `pickup_available` - Package is available for pickup at carrier location.\n* `delivered` - Package has been delivered.\n* `package_forwarded` - Package has been forwarded.\n* `returned_to_sender` - Package is to be returned to sender.\n* `address_issue` - Address information is incorrect. Contact carrier to ensure delivery.\n* `contact_carrier` - Contact the carrier for more information.\n* `delayed` - Delivery of package is delayed.\n* `delivery_attempted` - Delivery of package has been attempted. Contact carrier to ensure delivery.\n* `delivery_rescheduled` - Delivery of package has been rescheduled.\n* `location_inaccessible` - Delivery location inaccessible to carrier. Contact carrier to ensure delivery.\n* `notice_left` - Carrier left notice during attempted delivery. Follow carrier instructions on notice.\n* `package_damaged` - Package has been damaged. Contact carrier for more details.\n* `package_disposed` - Package has been disposed.\n* `package_held` - Package held at carrier location. Contact carrier for more details.\n* `package_lost` - Package has been lost. Contact carrier for more details.\n* `package_unclaimed` - Package is unclaimed.\n* `package_undeliverable` - Package is not able to be delivered.\n* `reschedule_delivery` - Contact carrier to reschedule delivery.\n* `other` - Unrecognized carrier status.\n',
    ),
  ),
  description: v.pipe(
    v.string(),
    v.description('The description as listed in the description for event.'),
  ),
  notes: v.optional(
    v.pipe(v.string(), v.description('Event-specific notes from USPS about the tracking event.')),
  ),
  action_required: v.pipe(
    v.boolean(),
    v.description('`true` if action is required by the end recipient, `false` otherwise.\n'),
  ),
})

export type TrackingEventDetails = v.InferOutput<typeof TrackingEventDetailsSchema>

export const TrackingEventCertifiedSchema = v.intersect([
  TrackingEventBaseSchema,
  v.object({
    type: v.pipe(v.literal('certified'), v.description('a Certified letter tracking event')),
    name: v.pipe(
      v.picklist([
        'Mailed',
        'In Transit',
        'In Local Area',
        'Processed for Delivery',
        'Pickup Available',
        'Delivered',
        'Re-Routed',
        'Returned to Sender',
        'Issue',
      ]),
      v.description(
        'Name of tracking event for Certified letters. Letters sent with USPS Certified Mail are fully tracked by USPS, therefore their tracking events have an additional details object with more detailed information about the tracking event. Some certified tracking event names have multiple meanings, noted in the list here. See the description of the details object for the full set of combined certified tracking event name meanings.\n\n  * `Mailed` - Package has been accepted into the carrier network for delivery.\n\n  * `In Transit` - Maps to four distinct stages of transit.\n\n  * `In Local Area` - Package is at a location near the end destination.\n\n  * `Processed for Delivery` - Maps to two distinct stages of delivery.\n\n  * `Pickup Available` - Package is available for pickup at carrier location.\n\n  * `Delivered` - Package has been delivered.\n\n  * `Re-Routed` - Package has been forwarded.\n\n  * `Returned to Sender` - Package is to be returned to sender.\n\n  * `Issue` - Maps to (at least) 15 possible issues, some of which are actionable.\n',
      ),
    ),
    details: v.optional(TrackingEventDetailsSchema),
    location: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The zip code in which the event occurred if it exists, otherwise will be the name of a Regional Distribution Center if it exists, otherwise will be null.\n',
        ),
      ),
    ),
  }),
])

export type TrackingEventCertified = v.InferOutput<typeof TrackingEventCertifiedSchema>

export const CertifiedSchema = v.intersect([
  v.object({
    extra_service: v.pipe(
      v.picklist(['certified', 'certified_return_receipt']),
      v.description(
        'Add an extra service to your letter. See <a href="https://www.lob.com/pricing/print-mail#compare" target="_blank">pricing</a> for extra costs incurred.\n  * `certified` - track and confirm delivery for domestic destinations. An extra sheet (1 PDF page single-sided or 2 PDF pages double-sided) is added to the beginning of your letter for address and barcode information. See here for templates: <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/letter_certified_template.pdf" target="_blank">#10 envelope</a> and <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/letter_certified_flat_template.pdf" target="_blank">flat envelope</a> (used for letters over 6 pages single-sided or 12 pages double-sided). You will not be charged for this extra sheet.\n  * `certified_return_receipt` - request an electronic copy of the recipient\'s signature to prove delivery of your certified letter\n',
      ),
    ),
    tracking_number: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The tracking number will be here immediately upon creation.\nDummy tracking numbers are created in test mode.',
        ),
      ),
    ),
    tracking_events: v.pipe(
      v.array(TrackingEventCertifiedSchema),
      v.description(
        'An array of certified tracking events ordered by ascending `time`. Not populated in test mode.',
      ),
    ),
    return_address: v.optional(ReturnAddressSchema),
    description: v.optional(ResourceDescriptionSchema),
    metadata: v.optional(MetadataSchema),
    merge_variables: v.optional(MergeVariablesSchema),
    send_date: v.optional(SendDateSchema),
    mail_type: v.optional(MailTypeSchema),
    color: ColorSchema,
    double_sided: v.optional(DoubleSidedSchema),
    address_placement: v.optional(AddressPlacementSchema),
    return_envelope: v.optional(Returned5Schema),
    perforated_page: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description(
          'Required if `return_envelope` is `true`. The number of the page that should be perforated for use with the return envelope. Must be greater than or equal to `1`. The blank page added by `address_placement=insert_blank_page` will be ignored when considering the perforated page number. To see how perforation will impact your letter design, view our <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/letter_perf_template.pdf" target="_blank">perforation guide</a>.',
        ),
      ),
    ),
    custom_envelope: v.optional(Returned2Schema),
  }),
  LetterGeneratedBaseSchema,
])

export type Certified = v.InferOutput<typeof CertifiedSchema>

export const LetterSchema = v.union([
  v.intersect([v.any(), NoExtraServiceSchema]),
  v.intersect([v.any(), RegisteredSchema]),
  v.intersect([v.any(), CertifiedSchema]),
])

export type Letter = v.InferOutput<typeof LetterSchema>

export const LetterDeletionSchema = v.pipe(
  v.partial(v.object({ id: LtrIdSchema, deleted: DeletedSchema })),
  v.description(
    "Lob uses RESTful HTTP response codes to indicate success or failure of an API request. In general, 2xx indicates success, 4xx indicate an input error, and 5xx indicates an error on Lob's end.",
  ),
)

export type LetterDeletion = v.InferOutput<typeof LetterDeletionSchema>

export const UserProvided2Schema = v.pipe(
  v.optional(v.union([v.boolean(), v.string()]), false),
  v.description(
    'Indicates if a return envelope is requested for the letter. The value corresponding to this field is by default a boolean. But if the account is signed up for custom return envelopes, the value is of type string and is `no_9_single_window` for a standard return envelope and a custom `return_envelope_id` for non-standard return envelopes.\n\nTo include a return envelope with your letter, set to `true` and specify the `perforated_page`. See <a href="https://www.lob.com/pricing/print-mail#compare" target="_blank">pricing</a> for extra costs incurred.',
  ),
)

export type UserProvided2 = v.InferOutput<typeof UserProvided2Schema>

export const LetterEditableSchema = v.intersect([
  InputToSchema,
  InputFromSchema,
  EditableSchema,
  v.pipe(
    v.looseObject({
      file: LtrFileSchema,
      extra_service: v.optional(ExtraServiceSchema),
      cards: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.array(CardIdSchema), v.minLength(0), v.maxLength(1))),
          v.description(
            'A single-element array containing an existing card id in a string format. See [cards](#tag/Cards) for more information. Not available for `us_legal` letter size.',
          ),
        ),
      ),
      mail_type: v.optional(MailTypeSchema),
      color: v.optional(ColorSchema, false),
      double_sided: v.optional(DoubleSidedSchema),
      address_placement: v.optional(AddressPlacementSchema),
      return_envelope: v.optional(UserProvided2Schema),
      perforated_page: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description(
            'Required if `return_envelope` is `true`. The number of the page that should be perforated for use with the return envelope. Must be greater than or equal to `1`. The blank page added by `address_placement=insert_blank_page` will be ignored when considering the perforated page number. To see how perforation will impact your letter design, view our <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/letter_perf_template.pdf" target="_blank">perforation guide</a>.',
          ),
        ),
      ),
      custom_envelope: v.optional(UserProvidedSchema),
      billing_group_id: v.optional(BillingGroupIdSchema),
      qr_code: v.optional(QrCodeSchema),
      use_type: LtrUseTypeSchema,
      service_request_number: v.optional(ServiceRequestNumberSchema),
      fsc: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'This is in beta. Contact support@lob.com or your account contact to learn more. Not available for `A4` and `us_legal` letter size.',
        ),
      ),
      size: v.optional(LtrSizeSchema),
      print_speed: v.optional(PrintSpeedSchema),
    }),
    v.check((input) => ['to', 'from'].every((key) => key in input)),
  ),
])

export type LetterEditable = v.InferOutput<typeof LetterEditableSchema>

export const PscIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^psc_[a-zA-Z0-9]+$/)),
  v.description('Unique identifier prefixed with `psc_`.'),
)

export type PscId = v.InferOutput<typeof PscIdSchema>

export const PostcardBaseSchema = v.intersect([
  EditableSchema,
  v.partial(v.object({ size: PostcardSizeSchema })),
])

export type PostcardBase = v.InferOutput<typeof PostcardBaseSchema>

export const PscUseTypeSchema = v.pipe(
  v.nullable(v.picklist(['marketing', 'operational'])),
  v.description(
    'The use type for each mailpiece. Can be one of marketing, operational, or null. Null use_type is only allowed if an account default use_type is selected in Account Settings. For more information on use_type, see our  [Help Center article](https://help.lob.com/print-and-mail/building-a-mail-strategy/managing-mail-settings/declaring-mail-use-type).',
  ),
)

export type PscUseType = v.InferOutput<typeof PscUseTypeSchema>

export const PostcardSchema = v.intersect([
  PostcardBaseSchema,
  GeneratedSchema,
  FromUsSchema,
  v.object({
    id: PscIdSchema,
    front_template_id: v.pipe(
      v.nullable(v.pipe(v.string(), v.regex(/^tmpl_[a-zA-Z0-9]+$/))),
      v.description(
        'The unique ID of the HTML template used for the front of the postcard. Only filled out when the request contains a valid postcard template ID.',
      ),
    ),
    back_template_id: v.pipe(
      v.nullable(v.pipe(v.string(), v.regex(/^tmpl_[a-zA-Z0-9]+$/))),
      v.description(
        'The unique ID of the HTML template used for the back of the postcard. Only filled out when the request contains a valid postcard template ID.',
      ),
    ),
    front_template_version_id: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.regex(/^vrsn_[a-zA-Z0-9]+$/))),
        v.description(
          'The unique ID of the specific version of the HTML template used for the front of the postcard. Only filled out when the request contains a valid postcard template ID.',
        ),
      ),
    ),
    back_template_version_id: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.regex(/^vrsn_[a-zA-Z0-9]+$/))),
        v.description(
          'The unique ID of the specific version of the HTML template used for the back of the postcard. Only filled out when the request contains a valid postcard template ID.',
        ),
      ),
    ),
    tracking_events: v.optional(
      v.pipe(
        v.nullable(v.array(TrackingEventNormalSchema)),
        v.description(
          'An array of tracking_event objects ordered by ascending `time`. Will not be populated for postcards created in test mode.',
        ),
      ),
    ),
    url: SignedLinkSchema,
    campaign_id: v.optional(CampaignIdSchema),
    use_type: v.optional(PscUseTypeSchema),
    fsc: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'This is in beta. Contact support@lob.com or your account contact to learn more. Not available for `4x6` or `A5` postcard sizes.',
      ),
    ),
    status: v.optional(StatusSchema),
    failure_reason: v.optional(v.nullable(FailureReasonSchema)),
    object: v.pipe(
      v.optional(v.literal('postcard'), 'postcard'),
      v.description('Value is resource type.'),
    ),
  }),
])

export type Postcard = v.InferOutput<typeof PostcardSchema>

export const PostcardDeletionSchema = v.pipe(
  v.partial(v.object({ id: PscIdSchema, deleted: DeletedSchema })),
  v.description(
    "Lob uses RESTful HTTP response codes to indicate success or failure of an API request. In general, 2xx indicates success, 4xx indicate an input error, and 5xx indicates an error on Lob's end.",
  ),
)

export type PostcardDeletion = v.InferOutput<typeof PostcardDeletionSchema>

export const PostcardEditableSchema = v.intersect([
  PostcardBaseSchema,
  InputToSchema,
  InputFromUsSchema,
  v.pipe(
    v.looseObject({
      front: PscFrontSchema,
      back: PscBackSchema,
      billing_group_id: v.optional(BillingGroupIdSchema),
      qr_code: v.optional(QrCodeSchema),
      use_type: PscUseTypeSchema,
      service_request_number: v.optional(ServiceRequestNumberSchema),
      fsc: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'This is in beta. Contact support@lob.com or your account contact to learn more. Not available for `4x6` or `A5` postcard sizes.',
        ),
      ),
      print_speed: v.optional(PrintSpeedSchema),
    }),
    v.check((input) => ['to'].every((key) => key in input)),
  ),
])

export type PostcardEditable = v.InferOutput<typeof PostcardEditableSchema>

export const ScansSchema = v.partial(v.object({ ip_location: v.string(), scan_date: v.string() }))

export type Scans = v.InferOutput<typeof ScansSchema>

export const QrCodeScansSchema = v.partial(
  v.object({
    resource_id: v.pipe(v.string(), v.description('Unique identifier for each mail piece.')),
    date_created: DateCreatedSchema,
    number_of_scans: v.pipe(
      v.number(),
      v.description('Number of times the QR Code associated with this mail piece was scanned.'),
    ),
    scans: v.pipe(
      v.array(ScansSchema),
      v.description('Detailed scan information associated with each mail piece.'),
    ),
  }),
)

export type QrCodeScans = v.InferOutput<typeof QrCodeScansSchema>

export const DomainResponseSchema = v.partial(
  v.object({
    id: v.pipe(v.string(), v.description('Unique identifier for a domain.')),
    domain: v.pipe(v.string(), v.description('The registered domain/hostname.')),
    error_redirect_link: v.pipe(
      v.string(),
      v.description('URL to redirect customers if a short link is broken or inactive.'),
    ),
    status: v.pipe(
      v.picklist(['configured', 'not_configured']),
      v.description('The configuration status of the domain.'),
    ),
    created_at: v.pipe(v.string(), v.description('The date and time the domain was created.')),
    updated_at: v.pipe(v.string(), v.description('The date and time the domain was last updated.')),
  }),
)

export type DomainResponse = v.InferOutput<typeof DomainResponseSchema>

export const DomainDeleteSchema = v.partial(
  v.object({
    id: v.pipe(v.string(), v.description('Unique identifier for a domain.')),
    deleted: v.pipe(
      v.boolean(),
      v.description('Only returned if the domain was successfully deleted.'),
    ),
  }),
)

export type DomainDelete = v.InferOutput<typeof DomainDeleteSchema>

export const DomainsResponseSchema = v.intersect([
  ListSchema,
  v.partial(
    v.object({ data: v.pipe(v.array(DomainResponseSchema), v.description('List of domains.')) }),
  ),
])

export type DomainsResponse = v.InferOutput<typeof DomainsResponseSchema>

export const DomainSchema = v.pipe(v.string(), v.description('The registered domain/hostname.'))

export type Domain = v.InferOutput<typeof DomainSchema>

export const ErrorRedirectLinkSchema = v.pipe(
  v.string(),
  v.description('URL to redirect customers if a short link is broken or inactive.'),
)

export type ErrorRedirectLink = v.InferOutput<typeof ErrorRedirectLinkSchema>

export const DomainsSchema = v.object({
  domain: DomainSchema,
  error_redirect_link: v.optional(ErrorRedirectLinkSchema),
})

export type Domains = v.InferOutput<typeof DomainsSchema>

export const RedirectLinkSchema = v.pipe(v.string(), v.description('The original target URL.'))

export type RedirectLink = v.InferOutput<typeof RedirectLinkSchema>

export const LinkResponseSchema = v.partial(
  v.object({
    id: v.pipe(v.string(), v.description('Unique identifier prefixed with `lnk_`.')),
    title: v.pipe(v.string(), v.description('The title of the URL.')),
    domain_id: v.pipe(v.string(), v.description('A unique identifier for the registered domain.')),
    redirect_link: RedirectLinkSchema,
    short_link: v.pipe(
      v.string(),
      v.description('The shortened URL for the associated original URL.'),
    ),
    metadata: MetadataSchema,
    created_at: v.pipe(v.string(), v.description('The date and time the link was created.')),
    updated_at: v.pipe(v.string(), v.description('The date and time the link was last updated.')),
  }),
)

export type LinkResponse = v.InferOutput<typeof LinkResponseSchema>

export const LinkDeleteResponseSchema = v.partial(
  v.object({
    id: v.pipe(v.string(), v.description('Unique identifier for a link.')),
    deleted: v.pipe(
      v.boolean(),
      v.description('Only returned if the link was successfully deleted.'),
    ),
  }),
)

export type LinkDeleteResponse = v.InferOutput<typeof LinkDeleteResponseSchema>

export const LinkUpdateSchema = v.object({
  title: v.optional(v.pipe(v.string(), v.description('The title of the URL.'))),
  redirect_link: RedirectLinkSchema,
  metadata: v.optional(MetadataSchema),
})

export type LinkUpdate = v.InferOutput<typeof LinkUpdateSchema>

export const LinksResponseSchema = v.intersect([
  ListSchema,
  v.partial(
    v.object({ data: v.pipe(v.array(LinkResponseSchema), v.description('List of links')) }),
  ),
])

export type LinksResponse = v.InferOutput<typeof LinksResponseSchema>

export const LinkSingleSchema = v.object({
  title: v.optional(v.pipe(v.string(), v.description('The title of the URL.'))),
  redirect_link: RedirectLinkSchema,
  domain: v.pipe(
    v.optional(v.string(), 'lob.st'),
    v.description('The registered domain to be used for the short URL.'),
  ),
  slug: v.optional(
    v.pipe(
      v.string(),
      v.description('The unique path for the shortened URL, if empty a unique path will be used.'),
    ),
  ),
  metadata: v.optional(MetadataSchema),
})

export type LinkSingle = v.InferOutput<typeof LinkSingleSchema>

export const ResPrfIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^res_prf_[a-zA-Z0-9]+$/)),
  v.description('Unique identifier prefixed with `res_prf_`.'),
)

export type ResPrfId = v.InferOutput<typeof ResPrfIdSchema>

export const ResPrfResourceTypeSchema = v.pipe(
  v.picklist(['postcard', 'letter', 'self_mailer']),
  v.description('The type of resource to generate a proof for.'),
)

export type ResPrfResourceType = v.InferOutput<typeof ResPrfResourceTypeSchema>

export const ResPrfStatusSchema = v.pipe(
  v.picklist(['processing', 'completed', 'failed']),
  v.description('The processing status of the resource proof.'),
)

export type ResPrfStatus = v.InferOutput<typeof ResPrfStatusSchema>

export const IssueEntrySchema = v.object({
  code: v.pipe(v.string(), v.description('A machine-readable error code.')),
  message: v.pipe(v.string(), v.description('A human-readable description of the issue.')),
  urls: v.optional(
    v.pipe(v.array(v.string()), v.description('Relevant URLs for more information.')),
  ),
})

export type IssueEntry = v.InferOutput<typeof IssueEntrySchema>

export const ResourceProofBaseSchema = v.partial(
  v.object({
    template_id: v.pipe(
      v.nullable(v.string()),
      v.description('The template ID associated with the resource proof, if any.'),
    ),
    resource_type: ResPrfResourceTypeSchema,
    status: ResPrfStatusSchema,
    thumbnails: v.pipe(
      v.array(ThumbnailSchema),
      v.description('Thumbnail images of the resource proof.'),
    ),
    url: v.pipe(v.nullable(v.string()), v.description('A URL to the resource proof PDF.')),
    errors: v.pipe(
      v.array(IssueEntrySchema),
      v.description('Errors encountered during processing.'),
    ),
  }),
)

export type ResourceProofBase = v.InferOutput<typeof ResourceProofBaseSchema>

export const ResourceProofSchema = v.intersect([
  ResourceProofBaseSchema,
  v.pipe(
    v.looseObject({
      id: ResPrfIdSchema,
      date_created: DateCreatedSchema,
      date_modified: DateModifiedSchema,
      object: v.pipe(
        v.optional(v.string(), 'resource_proof'),
        v.description('Value is resource type.'),
      ),
    }),
    v.check((input) =>
      ['resource_type', 'status', 'thumbnails', 'errors'].every((key) => key in input),
    ),
  ),
])

export type ResourceProof = v.InferOutput<typeof ResourceProofSchema>

export const ResourceProofUpdatableSchema = v.partial(
  v.object({
    template_id: v.pipe(
      v.nullable(v.string()),
      v.description('The template ID to associate with the resource proof.'),
    ),
  }),
)

export type ResourceProofUpdatable = v.InferOutput<typeof ResourceProofUpdatableSchema>

export const ResourceProofEditableSchema = v.variant('resource_type', [
  v.partial(
    v.object({
      template_id: v.pipe(
        v.nullable(v.string()),
        v.description('The template ID to associate with the resource proof.'),
      ),
      resource_type: v.pipe(
        v.literal('postcard'),
        v.description('The type of resource to generate a proof for.'),
      ),
      resource_parameters: PostcardResourceParametersSchema,
    }),
  ),
  v.partial(
    v.object({
      template_id: v.pipe(
        v.nullable(v.string()),
        v.description('The template ID to associate with the resource proof.'),
      ),
      resource_type: v.pipe(
        v.literal('letter'),
        v.description('The type of resource to generate a proof for.'),
      ),
      resource_parameters: LetterResourceParametersSchema,
    }),
  ),
  v.partial(
    v.object({
      template_id: v.pipe(
        v.nullable(v.string()),
        v.description('The template ID to associate with the resource proof.'),
      ),
      resource_type: v.pipe(
        v.literal('self_mailer'),
        v.description('The type of resource to generate a proof for.'),
      ),
      resource_parameters: SelfMailerResourceParametersSchema,
    }),
  ),
])

export type ResourceProofEditable = v.InferOutput<typeof ResourceProofEditableSchema>

export const SfmIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^sfm_[a-zA-Z0-9]+$/)),
  v.description('Unique identifier prefixed with `sfm_`.'),
)

export type SfmId = v.InferOutput<typeof SfmIdSchema>

export const SelfMailerBaseSchema = v.intersect([
  EditableSchema,
  v.partial(v.object({ size: SelfMailerSizeSchema })),
])

export type SelfMailerBase = v.InferOutput<typeof SelfMailerBaseSchema>

export const SfmUseTypeSchema = v.pipe(
  v.nullable(v.picklist(['marketing', 'operational'])),
  v.description(
    'The use type for each mailpiece. Can be one of marketing, operational, or null. Null use_type is only allowed if an account default use_type is selected in Account Settings. For more information on use_type, see our  [Help Center article](https://help.lob.com/print-and-mail/building-a-mail-strategy/managing-mail-settings/declaring-mail-use-type).',
  ),
)

export type SfmUseType = v.InferOutput<typeof SfmUseTypeSchema>

export const SelfMailerSchema = v.intersect([
  SelfMailerBaseSchema,
  GeneratedSchema,
  FromUsSchema,
  v.object({
    id: SfmIdSchema,
    outside_template_id: v.optional(
      v.pipe(
        v.intersect([TmplIdSchema, v.nullable(v.string())]),
        v.description(
          'The unique ID of the HTML template used for the outside of the self mailer.',
        ),
      ),
    ),
    inside_template_id: v.optional(
      v.pipe(
        v.intersect([TmplIdSchema, v.nullable(v.string())]),
        v.description('The unique ID of the HTML template used for the inside of the self mailer.'),
      ),
    ),
    outside_template_version_id: v.optional(
      v.pipe(
        v.intersect([VrsnIdSchema, v.nullable(v.string())]),
        v.description(
          'The unique ID of the specific version of the HTML template used for the outside of the self mailer.',
        ),
      ),
    ),
    inside_template_version_id: v.optional(
      v.pipe(
        v.intersect([VrsnIdSchema, v.nullable(v.string())]),
        v.description(
          'The unique ID of the specific version of the HTML template used for the inside of the self mailer.',
        ),
      ),
    ),
    object: v.pipe(
      v.optional(v.literal('self_mailer'), 'self_mailer'),
      v.description('Value is resource type.'),
    ),
    tracking_events: v.optional(
      v.pipe(
        v.array(TrackingEventCertifiedSchema),
        v.description(
          'An array of certified tracking events ordered by ascending `time`. Not populated in test mode.',
        ),
      ),
    ),
    use_type: SfmUseTypeSchema,
    url: SignedLinkSchema,
    fsc: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'This is in beta. Contact support@lob.com or your account contact to learn more. Not available for `11x9_bifold` self-mailer size.',
      ),
    ),
    status: v.optional(StatusSchema),
    campaign_id: v.optional(CampaignIdSchema),
    failure_reason: v.optional(v.nullable(FailureReasonSchema)),
  }),
])

export type SelfMailer = v.InferOutput<typeof SelfMailerSchema>

export const SelfMailerDeletionSchema = v.pipe(
  v.partial(v.object({ id: SfmIdSchema, deleted: DeletedSchema })),
  v.description(
    "Lob uses RESTful HTTP response codes to indicate success or failure of an API request. In general, 2xx indicates success, 4xx indicate an input error, and 5xx indicates an error on Lob's end.",
  ),
)

export type SelfMailerDeletion = v.InferOutput<typeof SelfMailerDeletionSchema>

export const SelfMailerEditableSchema = v.intersect([
  SelfMailerBaseSchema,
  InputToSchema,
  InputFromUsSchema,
  v.pipe(
    v.looseObject({
      inside: v.pipe(
        v.union([HtmlStringSchema, TmplIdSchema, RemoteFileUrlSchema, LocalFilePathSchema]),
        v.description(
          'The artwork to use as the inside of your self mailer.\n\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- PDF, PNG, and JPGs must be sized at 6"x18" at 300 DPI, while supplied HTML will be rendered to the specified `size`.\n- Be sure to leave room for address and postage information by following the templates provided here:\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/self_mailers/6x18_sfm_bifold_template.pdf" target="_blank">6x18 bifold template</a>\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/self_mailers/12x9_sfm_bifold_template.pdf" target="_blank">12x9 bifold template</a>\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/self_mailers/17_75x9_trifold_sfm_template.pdf" target="_blank">17.75x9 trifold template</a>\n\n\nSee [here](#section/HTML-Examples) for HTML examples.\n',
        ),
      ),
      outside: v.pipe(
        v.union([HtmlStringSchema, TmplIdSchema, RemoteFileUrlSchema, LocalFilePathSchema]),
        v.description(
          'The artwork to use as the outside of your self mailer.\n\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- PDF, PNG, and JPGs must be sized at 6"x18" at 300 DPI, while supplied HTML will be rendered to the specified `size`.\n\nSee [here](#section/HTML-Examples) for HTML examples.\n',
        ),
      ),
      billing_group_id: v.optional(BillingGroupIdSchema),
      qr_code: v.optional(QrCodeSchema),
      use_type: SfmUseTypeSchema,
      service_request_number: v.optional(ServiceRequestNumberSchema),
      fsc: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'This is in beta. Contact support@lob.com or your account contact to learn more. Not available for `11x9_bifold` self-mailer size.',
        ),
      ),
      print_speed: v.optional(PrintSpeedSchema),
    }),
    v.check((input) => ['to'].every((key) => key in input)),
  ),
])

export type SelfMailerEditable = v.InferOutput<typeof SelfMailerEditableSchema>

export const SnapPackIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^ord_[0-9a-f]{26}$/)),
  v.description('Unique identifier prefixed with `ord_`.'),
)

export type SnapPackId = v.InferOutput<typeof SnapPackIdSchema>

export const SnapPackSizeSchema = v.pipe(
  v.optional(v.literal('8.5x11'), '8.5x11'),
  v.description('Specifies the size of the snap pack.'),
)

export type SnapPackSize = v.InferOutput<typeof SnapPackSizeSchema>

export const SnapPackBaseSchema = v.intersect([
  EditableSchema,
  v.partial(v.object({ size: SnapPackSizeSchema })),
])

export type SnapPackBase = v.InferOutput<typeof SnapPackBaseSchema>

export const SnapPackUseTypeSchema = v.pipe(
  v.nullable(v.picklist(['marketing', 'operational'])),
  v.description(
    'The use type for each mailpiece. Can be one of marketing, operational, or null. Null use_type is only allowed if an account default use_type is selected in Account Settings. For more information on use_type, see our  [Help Center article](https://help.lob.com/print-and-mail/building-a-mail-strategy/managing-mail-settings/declaring-mail-use-type).',
  ),
)

export type SnapPackUseType = v.InferOutput<typeof SnapPackUseTypeSchema>

export const SnapPackSchema = v.intersect([
  SnapPackBaseSchema,
  GeneratedSchema,
  FromUsSchema,
  v.object({
    id: SnapPackIdSchema,
    outside_template_id: v.optional(
      v.pipe(
        v.intersect([TmplIdSchema, v.nullable(v.string())]),
        v.description('The unique ID of the HTML template used for the outside of the snap pack.'),
      ),
    ),
    inside_template_id: v.optional(
      v.pipe(
        v.intersect([TmplIdSchema, v.nullable(v.string())]),
        v.description('The unique ID of the HTML template used for the inside of the snap pack.'),
      ),
    ),
    outside_template_version_id: v.optional(
      v.pipe(
        v.intersect([VrsnIdSchema, v.nullable(v.string())]),
        v.description(
          'The unique ID of the specific version of the HTML template used for the outside of the snap pack.',
        ),
      ),
    ),
    inside_template_version_id: v.optional(
      v.pipe(
        v.intersect([VrsnIdSchema, v.nullable(v.string())]),
        v.description(
          'The unique ID of the specific version of the HTML template used for the inside of the snap pack.',
        ),
      ),
    ),
    object: v.pipe(
      v.optional(v.literal('snap_pack'), 'snap_pack'),
      v.description('Value is resource type.'),
    ),
    tracking_events: v.optional(
      v.pipe(
        v.array(TrackingEventNormalSchema),
        v.description(
          'An array of tracking events ordered by ascending `time`. Not populated in test mode.',
        ),
      ),
    ),
    use_type: SnapPackUseTypeSchema,
    url: SignedLinkSchema,
    fsc: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Contact support@lob.com or your account contact to learn more. Not available for snap_pack currently.',
      ),
    ),
    status: v.optional(StatusSchema),
    campaign_id: v.optional(CampaignIdSchema),
    failure_reason: v.optional(v.nullable(FailureReasonSchema)),
    color: v.optional(ColorSchema),
  }),
])

export type SnapPack = v.InferOutput<typeof SnapPackSchema>

export const SnapPackDeletionSchema = v.pipe(
  v.partial(v.object({ id: SnapPackIdSchema, deleted: DeletedSchema })),
  v.description(
    "Lob uses RESTful HTTP response codes to indicate success or failure of an API request. In general, 2xx indicates success, 4xx indicate an input error, and 5xx indicates an error on Lob's end.",
  ),
)

export type SnapPackDeletion = v.InferOutput<typeof SnapPackDeletionSchema>

export const SnapPackEditableSchema = v.intersect([
  SnapPackBaseSchema,
  InputToSchema,
  InputFromUsSchema,
  v.pipe(
    v.looseObject({
      inside: v.pipe(
        v.union([HtmlStringSchema, TmplIdSchema, RemoteFileUrlSchema, LocalFilePathSchema]),
        v.description(
          'The artwork to use as the inside of your snap pack.\n\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- PDF, PNG, and JPGs must be sized at 8.5"x11" at 300 DPI, while supplied HTML will be rendered to the specified `size`.\n- Be sure to leave room for address and postage information by following the template provided here:\n  - <a href="https://s3.us-west-2.amazonaws.com/public.lob.com/assets/8.5x11_Snappack_template_address.pdf" target="_blank">8.5x11 snap pack template</a>\n\n\nSee [here](#section/HTML-Examples) for HTML examples.\n',
        ),
      ),
      outside: v.pipe(
        v.union([HtmlStringSchema, TmplIdSchema, RemoteFileUrlSchema, LocalFilePathSchema]),
        v.description(
          'The artwork to use as the outside of your snap pack.\n\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- PDF, PNG, and JPGs must be sized at 6"x18" at 300 DPI, while supplied HTML will be rendered to the specified `size`.\n\nSee [here](#section/HTML-Examples) for HTML examples.\n',
        ),
      ),
      billing_group_id: v.optional(BillingGroupIdSchema),
      use_type: SnapPackUseTypeSchema,
      color: v.optional(ColorSchema, false),
      qr_code: v.optional(QrCodeSchema),
      print_speed: v.optional(PrintSpeedSchema),
    }),
    v.check((input) => ['to'].every((key) => key in input)),
  ),
])

export type SnapPackEditable = v.InferOutput<typeof SnapPackEditableSchema>

export const TemplateHtmlSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(100000)),
  v.description(
    'An HTML string of less than 100,000 characters to be used as the `published_version` of this template. See [here](#section/HTML-Examples) for guidance on designing HTML templates. Please see endpoint specific documentation for any other product-specific HTML details:\n- [Postcards](#operation/postcard_create) - `front` and `back`\n- [Self Mailers](#operation/self_mailer_create) - `inside` and `outside`\n- [Letters](#operation/letter_create) - `file`\n- [Checks](#operation/check_create) - `check_bottom` and `attachment`\n- [Cards](#operation/card_create) - `front` and `back`\n\nIf there is a syntax error with your variable names within your HTML, then an error will be thrown, e.g. using a `{{#users}}` opening tag without the corresponding closing tag `{{/users}}`.\n',
  ),
)

export type TemplateHtml = v.InferOutput<typeof TemplateHtmlSchema>

export const EngineSchema = v.pipe(
  v.optional(v.nullable(v.picklist(['legacy', 'handlebars'])), 'legacy'),
  v.description(
    "The engine used to combine HTML template with merge variables.\n  * `legacy` - Lob's original engine\n  * `handlebars`\n",
  ),
)

export type Engine = v.InferOutput<typeof EngineSchema>

export const TemplateRequiredVarsSchema = v.pipe(
  v.array(v.string()),
  v.description(
    'An array of required variables to be used in a template. Only available for `handlebars` templates.\n',
  ),
)

export type TemplateRequiredVars = v.InferOutput<typeof TemplateRequiredVarsSchema>

export const TemplateVersionWritableSchema = v.object({
  description: v.optional(ResourceDescriptionSchema),
  html: TemplateHtmlSchema,
  engine: v.optional(EngineSchema),
  required_vars: v.optional(TemplateRequiredVarsSchema),
})

export type TemplateVersionWritable = v.InferOutput<typeof TemplateVersionWritableSchema>

export const TemplateVersionSchema = v.intersect([
  TemplateVersionWritableSchema,
  LobBaseSchema,
  v.object({
    id: VrsnIdSchema,
    suggest_json_editor: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Used by frontend, true if the template uses advanced features.\n'),
      ),
    ),
    merge_variables: v.optional(
      v.pipe(
        v.object({}),
        v.description(
          "Object representing the keys of every merge variable present in the template. It has one key named 'keys', and its value is an array of strings.\n",
        ),
      ),
    ),
    object: v.pipe(
      v.optional(v.literal('version'), 'version'),
      v.description('Value is resource type.'),
    ),
  }),
])

export type TemplateVersion = v.InferOutput<typeof TemplateVersionSchema>

export const TemplateVersionUpdatableSchema = v.partial(
  v.object({
    description: ResourceDescriptionSchema,
    engine: EngineSchema,
    required_vars: TemplateRequiredVarsSchema,
  }),
)

export type TemplateVersionUpdatable = v.InferOutput<typeof TemplateVersionUpdatableSchema>

export const TemplateVersionDeletionSchema = v.pipe(
  v.partial(v.object({ id: VrsnIdSchema, deleted: DeletedSchema })),
  v.description(
    "Lob uses RESTful HTTP response codes to indicate success or failure of an API request. In general, 2xx indicates success, 4xx indicate an input error, and 5xx indicates an error on Lob's end.",
  ),
)

export type TemplateVersionDeletion = v.InferOutput<typeof TemplateVersionDeletionSchema>

export const TemplateSchema = v.object({
  description: v.optional(ResourceDescriptionSchema),
  id: TmplIdSchema,
  versions: v.pipe(
    v.array(TemplateVersionSchema),
    v.description(
      'An array of all non-deleted [version objects](#tag/Template-Versions) associated with the template.',
    ),
  ),
  published_version: v.intersect([
    v.pipe(
      v.any(),
      v.description(
        "The template's currently published version. This version will be used in any Print & Mail API requests that reference the specified template.",
      ),
    ),
    TemplateVersionSchema,
  ]),
  object: v.pipe(
    v.optional(v.literal('template'), 'template'),
    v.description('Value is resource type.'),
  ),
  metadata: v.optional(MetadataSchema),
  date_created: v.optional(DateCreatedSchema),
  date_modified: v.optional(DateModifiedSchema),
  deleted: v.optional(DeletedSchema),
})

export type Template = v.InferOutput<typeof TemplateSchema>

export const TemplateUpdateSchema = v.partial(
  v.object({
    description: ResourceDescriptionSchema,
    published_version: v.intersect([
      v.pipe(
        v.string(),
        v.description(
          "The ID of the published version of a template you'd like to update. The published version is the one that will be used in any Print & Mail API requests that reference the specified template. Will err if the referenced `published_version` has been deleted or does not exist.",
        ),
      ),
      VrsnIdSchema,
    ]),
  }),
)

export type TemplateUpdate = v.InferOutput<typeof TemplateUpdateSchema>

export const TemplateDeletionSchema = v.pipe(
  v.partial(v.object({ id: TmplIdSchema, deleted: DeletedSchema })),
  v.description(
    "Lob uses RESTful HTTP response codes to indicate success or failure of an API request. In general, 2xx indicates success, 4xx indicate an input error, and 5xx indicates an error on Lob's end.",
  ),
)

export type TemplateDeletion = v.InferOutput<typeof TemplateDeletionSchema>

export const TemplateWritableSchema = v.object({
  description: v.optional(ResourceDescriptionSchema),
  html: TemplateHtmlSchema,
  metadata: v.optional(MetadataSchema),
  engine: v.optional(EngineSchema),
  required_vars: v.optional(TemplateRequiredVarsSchema),
})

export type TemplateWritable = v.InferOutput<typeof TemplateWritableSchema>

export const UploadUpdatableSchema = v.partial(
  v.object({
    originalFilename: v.pipe(
      v.string(),
      v.description('Original filename provided when the upload is created.'),
    ),
    requiredAddressColumnMapping: RequiredAddressColumnMappingSchema,
    optionalAddressColumnMapping: OptionalAddressColumnMappingSchema,
    metadata: UploadsMetadataSchema,
    mergeVariableColumnMapping: MergeVariableColumnMappingSchema,
  }),
)

export type UploadUpdatable = v.InferOutput<typeof UploadUpdatableSchema>

export const UploadFileSchema = v.object({
  message: v.optional(v.literal('File uploaded successfully'), 'File uploaded successfully'),
  filename: v.string(),
})

export type UploadFile = v.InferOutput<typeof UploadFileSchema>

export const UploadCreateExportSchema = v.object({
  message: v.optional(v.literal('Export is processing'), 'Export is processing'),
  exportId: v.pipe(v.string(), v.metadata({ examples: ['ex_2dafd758ed3da9c43'] })),
})

export type UploadCreateExport = v.InferOutput<typeof UploadCreateExportSchema>

export const ExIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^ex_[a-zA-Z0-9]+$/)),
  v.description('Unique identifier prefixed with `ex_`.'),
)

export type ExId = v.InferOutput<typeof ExIdSchema>

export const UsAutocompletionsWritableSchema = v.object({
  address_prefix: v.pipe(
    v.string(),
    v.description('Only accepts numbers and street names in an alphanumeric format.\n'),
  ),
  city: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'An optional city input used to filter suggestions. Case insensitive and does not match partial abbreviations.\n',
      ),
    ),
  ),
  state: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'An optional state input used to filter suggestions. Case insensitive and does not match partial abbreviations.\n',
      ),
    ),
  ),
  zip_code: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'An optional ZIP Code input used to filter suggestions. Matches partial entries.\n',
      ),
    ),
  ),
  geo_ip_sort: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'If `true`, sort suggestions by proximity to the IP set in the `X-Forwarded-For` header.\n',
      ),
    ),
  ),
})

export type UsAutocompletionsWritable = v.InferOutput<typeof UsAutocompletionsWritableSchema>

export const UsAutoIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^us_auto_[a-zA-Z0-9]+$/)),
  v.description('Unique identifier prefixed with `us_auto_`.'),
)

export type UsAutoId = v.InferOutput<typeof UsAutoIdSchema>

export const SuggestionsSchema = v.object({
  primary_line: v.pipe(
    v.string(),
    v.description(
      'The primary delivery line (usually the street address) of the address.\nCombination of the following applicable `components` (primary number &\nsecondary information may be missing or inaccurate):\n* `primary_number`\n* `street_predirection`\n* `street_name`\n* `street_suffix`\n* `street_postdirection`\n* `secondary_designator`\n* `secondary_number`\n* `pmb_designator`\n* `pmb_number`\n',
    ),
  ),
  city: CitySchema,
  state: StateSchema,
  zip_code: v.intersect([
    v.pipe(
      v.any(),
      v.description(
        'Must be formatted as a US ZIP or ZIP+4 (e.g. `94107`, `941072282`, `94107-2282`).\n',
      ),
    ),
    ZipCodeSchema,
  ]),
  object: v.pipe(
    v.optional(v.literal('us_autocompletion'), 'us_autocompletion'),
    v.description('Value is resource type.'),
  ),
})

export type Suggestions = v.InferOutput<typeof SuggestionsSchema>

export const UsAutocompletionsSchema = v.object({
  id: v.optional(UsAutoIdSchema),
  suggestions: v.optional(
    v.pipe(
      v.pipe(v.array(SuggestionsSchema), v.minLength(0), v.maxLength(10)),
      v.description('An array of objects representing suggested addresses.\n'),
    ),
  ),
  object: v.pipe(
    v.optional(v.literal('us_autocompletion'), 'us_autocompletion'),
    v.description('Value is resource type.'),
  ),
})

export type UsAutocompletions = v.InferOutput<typeof UsAutocompletionsSchema>

export const LocationSchema = v.object({
  latitude: v.pipe(
    v.nullable(
      v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
        v.minValue(-90),
        v.maxValue(90),
      ),
    ),
    v.description(
      'A positive or negative decimal indicating the geographic latitude of the address, specifying the north-to-south position of a location. This should be input with `longitude` to pinpoint locations on a map.\n',
    ),
  ),
  longitude: v.pipe(
    v.nullable(
      v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
        v.minValue(-180),
        v.maxValue(180),
      ),
    ),
    v.description(
      'A positive or negative decimal indicating the geographic longitude of the address, specifying the north-to-south position of a location. This should be input with `latitude` to pinpoint locations on a map.\n',
    ),
  ),
})

export type Location = v.InferOutput<typeof LocationSchema>

export const ReverseGeocodeIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^us_reverse_geocode_[a-zA-Z0-9_]+$/)),
  v.description('Unique identifier prefixed with `us_reverse_geocode_`.'),
)

export type ReverseGeocodeId = v.InferOutput<typeof ReverseGeocodeIdSchema>

export const ComponentsSchema = v.pipe(
  v.object({
    zip_code: v.pipe(v.pipe(v.string(), v.regex(/^\d{5}$/)), v.description('The 5-digit ZIP code')),
    zip_code_plus_4: v.intersect([
      v.pipe(v.any(), v.description('A 4-digit ZIP add-on code')),
      ZipCodePlus4Schema,
    ]),
  }),
  v.description(
    'A nested object containing a breakdown of each component of a reverse geocoded response.',
  ),
)

export type Components = v.InferOutput<typeof ComponentsSchema>

export const LocationAnalysisSchema = v.pipe(
  v.object({
    latitude: v.pipe(
      v.nullable(
        v.pipe(
          v.number(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
          v.minValue(-90),
          v.maxValue(90),
        ),
      ),
      v.description(
        'A positive or negative decimal indicating the geographic latitude of the address, specifying the north-to-south position of a location. This should be used with `longitude` to pinpoint locations on a map. Will not be returned for undeliverable addresses or military addresses (state is `AA`, `AE`, or `AP`).\n',
      ),
    ),
    longitude: v.pipe(
      v.nullable(
        v.pipe(
          v.number(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
          v.minValue(-180),
          v.maxValue(180),
        ),
      ),
      v.description(
        'A positive or negative decimal indicating the geographic longitude of the address, specifying the north-to-south position of a location. This should be used with `latitude` to pinpoint locations on a map. Will not be returned for undeliverable addresses or military addresses (state is `AA`, `AE`, or `AP`).\n',
      ),
    ),
    distance: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('The distance from the input location to this exact zip code in miles.\n'),
    ),
  }),
  v.description(
    'A nested object containing a breakdown of the analysis of a reverse geocoded location.',
  ),
)

export type LocationAnalysis = v.InferOutput<typeof LocationAnalysisSchema>

export const AddressesSchema = v.partial(
  v.object({ components: ComponentsSchema, location_analysis: LocationAnalysisSchema }),
)

export type Addresses = v.InferOutput<typeof AddressesSchema>

export const ReverseGeocodeSchema = v.object({
  id: v.optional(ReverseGeocodeIdSchema),
  addresses: v.optional(v.pipe(v.array(AddressesSchema), v.description('list of addresses\n'))),
  object: v.pipe(
    v.optional(v.literal('us_reverse_geocode_lookup'), 'us_reverse_geocode_lookup'),
    v.description('Value is resource type.'),
  ),
})

export type ReverseGeocode = v.InferOutput<typeof ReverseGeocodeSchema>

export const SingleLineAddressSchema = v.object({
  address: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(500)),
    v.description(
      'The entire address in one string (e.g., "210 King Street 94107"). _Does not support a recipient and will error when other payload parameters are provided._\n',
    ),
  ),
})

export type SingleLineAddress = v.InferOutput<typeof SingleLineAddressSchema>

export const UsVerificationsWritableSchema = v.union([
  MultipleComponentsSchema,
  SingleLineAddressSchema,
])

export type UsVerificationsWritable = v.InferOutput<typeof UsVerificationsWritableSchema>

export const Zip5Schema = v.object({
  zip_code: v.pipe(
    v.pipe(v.string(), v.regex(/^\d{5}$/)),
    v.description('A 5-digit ZIP code.'),
    v.metadata({ examples: ['94107'] }),
  ),
})

export type Zip5 = v.InferOutput<typeof Zip5Schema>

export const ZipIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^us_zip_[a-zA-Z0-9]+$/)),
  v.description('Unique identifier prefixed with `us_zip_`.'),
)

export type ZipId = v.InferOutput<typeof ZipIdSchema>

export const ZipLookupCitySchema = v.object({
  city: CitySchema,
  state: StateSchema,
  county: CountySchema,
  county_fips: CountyFipsSchema,
  preferred: v.pipe(
    v.boolean(),
    v.description(
      'Indicates whether or not the city is the <a href="https://en.wikipedia.org/wiki/ZIP_Code#ZIP_Codes_and_previous_zoning_lines" target="_blank">USPS default city</a> (preferred city) of a ZIP code. There is only one preferred city per ZIP code, which will always be in position 0 in the array of cities.\n',
    ),
    v.metadata({ examples: [true] }),
  ),
})

export type ZipLookupCity = v.InferOutput<typeof ZipLookupCitySchema>

export const ZipSchema = v.intersect([
  Zip5Schema,
  v.object({
    id: ZipIdSchema,
    cities: v.pipe(
      v.array(ZipLookupCitySchema),
      v.description(
        'An array of city objects containing valid cities for the `zip_code`. Multiple cities will be returned if more than one city is associated with the input ZIP code.\n',
      ),
    ),
    zip_code_type: ZipCodeTypeSchema,
    object: v.pipe(
      v.optional(v.literal('us_zip_lookup'), 'us_zip_lookup'),
      v.description('Value is resource type.'),
    ),
  }),
])

export type Zip = v.InferOutput<typeof ZipSchema>

export const PostcardTypesSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description('Unique identifier referring to status of postcard'),
)

export type PostcardTypes = v.InferOutput<typeof PostcardTypesSchema>

export const SelfMailerTypesSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description('Unique identifier referring to status of self mailer'),
)

export type SelfMailerTypes = v.InferOutput<typeof SelfMailerTypesSchema>

export const LetterTypesSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description('Unique identifier referring to status of letter'),
)

export type LetterTypes = v.InferOutput<typeof LetterTypesSchema>

export const CheckTypesSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description('Unique identifier referring to status of check'),
)

export type CheckTypes = v.InferOutput<typeof CheckTypesSchema>

export const AddressTypesSchema = v.pipe(
  v.picklist(['address.created', 'address.deleted']),
  v.description('Unique identifier referring to status of address'),
)

export type AddressTypes = v.InferOutput<typeof AddressTypesSchema>

export const BankAccountTypesSchema = v.pipe(
  v.picklist(['bank_account.created', 'bank_account.deleted', 'bank_account.verified']),
  v.description('Unique identifier referring to status of bank account'),
)

export type BankAccountTypes = v.InferOutput<typeof BankAccountTypesSchema>

export const EventTypeSchema = v.object({
  id: v.union([
    PostcardTypesSchema,
    SelfMailerTypesSchema,
    LetterTypesSchema,
    CheckTypesSchema,
    AddressTypesSchema,
    BankAccountTypesSchema,
  ]),
  enabled_for_test: v.pipe(
    v.boolean(),
    v.description(
      'Value is `true` if the event type is enabled in both the test and live environments and `false` if it is only enabled in the live environment.',
    ),
  ),
  resource: v.picklist([
    'postcards',
    'self mailers',
    'letters',
    'checks',
    'addresses',
    'bank accounts',
  ]),
  object: v.pipe(
    v.optional(v.literal('event_type'), 'event_type'),
    v.description('Value is resource type.'),
  ),
})

export type EventType = v.InferOutput<typeof EventTypeSchema>

export const EventsSchema = v.object({
  id: v.pipe(
    v.pipe(v.string(), v.regex(/^evt_[a-zA-Z0-9_]+$/)),
    v.description('Unique identifier prefixed with `evt_`.'),
  ),
  body: v.pipe(
    v.object({}),
    v.description(
      'The body of the associated resource as they were at the time of the event, i.e. the [postcard object](#operation/postcard_retrieve), [the letter object](#operation/letter_retrieve), [the check object](#operation/check_retrieve), [the address object](#operation/address_retrieve), or [the bank account object](#operation/bank_account_retrieve). For `.deleted` events, the body matches the response for the corresponding delete endpoint for that resource (e.g. the [postcard delete response](#operation/postcard_delete)).',
    ),
  ),
  reference_id: v.pipe(
    v.string(),
    v.description('Unique identifier of the related resource for the event.'),
  ),
  event_type: EventTypeSchema,
  date_created: DateCreatedSchema,
  object: v.pipe(v.optional(v.literal('event'), 'event'), v.description('Value is resource type.')),
})

export type Events = v.InferOutput<typeof EventsSchema>

export const LimitParamsSchema = v.pipe(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(100),
    ),
    '10',
  ),
  v.metadata({ examples: [10], default: 10 }),
)
export const BeforeAfterParamsSchema = v.intersect([
  v.partial(
    v.object({
      before: v.pipe(
        v.string(),
        v.description(
          'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
        ),
      ),
      after: v.pipe(
        v.string(),
        v.description(
          'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
        ),
      ),
    }),
  ),
  v.union([v.any(), v.any()]),
])
export const IncludeParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
  v.array(v.string()),
)
export const DateCreatedParamsSchema = DateFilterSchema
export const MetadataParamsSchema = MetadataSchema
export const OffsetParamsSchema = v.pipe(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    '0',
  ),
  v.metadata({ default: 0 }),
)
export const DateModifiedParamsSchema = DateFilterSchema
export const SendDateParamsSchema = SendDateSchema
export const MailTypeParamsSchema = MailTypeSchema
export const SortByParamsSchema = v.intersect([
  v.partial(
    v.object({ date_created: v.picklist(['asc', 'desc']), send_date: v.picklist(['asc', 'desc']) }),
  ),
  v.union([v.any(), v.any()]),
])
export const CampaignIdParamsSchema = CampaignIdSchema
export const StatusParamsSchema = StatusSchema
export const IdemHeaderParamsSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(256)),
  v.metadata({ examples: ['026e7634-24d7-486c-a0bb-4a17fd0eebc5'] }),
)
export const IdemQueryParamsSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(256)),
  v.metadata({ examples: ['026e7634-24d7-486c-a0bb-4a17fd0eebc5'] }),
)
export const LangSpecParamsSchema = v.picklist(['native', 'match'])
export const ScheduledParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const LobVersionParamsSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)),
  v.metadata({ examples: ['2024-01-01'] }),
)

export const RatelimitLimitHeaderSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ examples: [150] }),
)
export const RatelimitRemainingHeaderSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ examples: [100] }),
)
export const RatelimitResetHeaderSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ examples: [1528749846] }),
)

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
      schema: v.intersect([
        ListSchema,
        v.partial(
          v.object({ data: v.pipe(v.array(AddressSchema), v.description('list of addresses')) }),
        ),
      ]),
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
      schema: v.intersect([
        ListSchema,
        v.partial(
          v.object({
            data: v.pipe(v.array(BankAccountSchema), v.description('list of bank_accounts')),
          }),
        ),
      ]),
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
      schema: v.intersect([
        ListSchema,
        v.partial(
          v.object({ data: v.pipe(v.array(BookletSchema), v.description('list of booklets')) }),
        ),
      ]),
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
      schema: v.intersect([
        ListSchema,
        v.partial(
          v.object({ data: v.pipe(v.array(CampaignSchema), v.description('list of campaigns')) }),
        ),
      ]),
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
      schema: v.pipe(
        v.partial(
          v.object({
            id: CmpIdSchema,
            deleted: v.pipe(
              v.boolean(),
              v.description('True if the resource has been successfully deleted.'),
            ),
          }),
        ),
        v.description(
          "Lob uses RESTful HTTP response codes to indicate success or failure of an API request. In general, 2xx indicates success, 4xx indicate an input error, and 5xx indicates an error on Lob's end.",
        ),
      ),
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
      schema: v.intersect([
        ListSchema,
        v.partial(
          v.object({ data: v.pipe(v.array(CheckSchema), v.description('list of checks')) }),
        ),
      ]),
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
      schema: v.intersect([
        ListSchema,
        v.partial(
          v.object({
            data: v.pipe(
              v.array(ResponseSchema),
              v.description('list of Informed Delivery campaigns'),
            ),
          }),
        ),
      ]),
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
      schema: v.intersect([
        ListSchema,
        v.partial(
          v.object({ data: v.pipe(v.array(LetterSchema), v.description('list of letters')) }),
        ),
      ]),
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
      schema: v.intersect([
        ListSchema,
        v.partial(
          v.object({ data: v.pipe(v.array(PostcardSchema), v.description('list of postcards')) }),
        ),
      ]),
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
      schema: v.intersect([
        ListSchema,
        v.partial(
          v.object({
            data: v.pipe(v.array(SelfMailerSchema), v.description('list of self_mailers')),
          }),
        ),
      ]),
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
      schema: v.intersect([
        ListSchema,
        v.partial(
          v.object({ data: v.pipe(v.array(SnapPackSchema), v.description('list of snap_packs')) }),
        ),
      ]),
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
      schema: v.intersect([
        ListSchema,
        v.partial(
          v.object({
            data: v.pipe(
              v.array(TemplateVersionSchema),
              v.description('list of template versions'),
            ),
          }),
        ),
      ]),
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
      schema: v.intersect([
        ListSchema,
        v.partial(
          v.object({ data: v.pipe(v.array(TemplateSchema), v.description('list of templates')) }),
        ),
      ]),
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
      schema: v.array(UploadSchema),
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
      schema: v.partial(
        v.object({
          detail: v.array(
            v.object({
              loc: v.array(v.union([v.string(), v.pipe(v.number(), v.integer())])),
              msg: v.string(),
              type: v.string(),
            }),
          ),
        }),
      ),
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
      schema: v.pipe(
        v.object({
          code: v.pipe(
            v.union([v.literal(400), v.literal(404)]),
            v.description('A conventional HTTP status code'),
          ),
          message: v.pipe(
            v.string(),
            v.description('A human-readable message with more details about the error'),
          ),
          errors: v.pipe(
            v.array(v.string()),
            v.description('An array of pre-defined strings that identify an error'),
          ),
        }),
        v.metadata({
          examples: [
            {
              code: 400,
              message: "Invalid body, check 'errors' property for more info.",
              errors: ['type must be a string'],
            },
          ],
        }),
      ),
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
      schema: v.union([TrackingEventNormalSchema, TrackingEventCertifiedSchema]),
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
  query: v.object({
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '10',
      ),
      v.metadata({ examples: [10], default: 10 }),
    ),
    'before/after': v.optional(
      v.intersect([
        v.partial(
          v.object({
            before: v.pipe(
              v.string(),
              v.description(
                'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
              ),
            ),
            after: v.pipe(
              v.string(),
              v.description(
                'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
              ),
            ),
          }),
        ),
        v.union([v.any(), v.any()]),
      ]),
    ),
    include: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    date_created: v.optional(DateFilterSchema),
    metadata: v.optional(MetadataSchema),
  }),
  response: v.intersect([
    ListSchema,
    v.partial(
      v.object({ data: v.pipe(v.array(AddressSchema), v.description('list of addresses')) }),
    ),
  ]),
})

export const postAddressesHandler = defineHandler({
  form: AddressEditableSchema,
  json: AddressEditableSchema,
  response: AddressSchema,
})

export const getAddressesAdrIdHandler = defineHandler({
  param: v.object({ adr_id: AdrIdSchema }),
  response: AddressSchema,
})

export const deleteAddressesAdrIdHandler = defineHandler({
  param: v.object({ adr_id: AdrIdSchema }),
  response: AddressDeletionSchema,
})

export const postBankAccountsBankIdVerifyHandler = defineHandler({
  param: v.object({ bank_id: BankIdSchema }),
  form: v.union([
    v.strictObject({
      amounts: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
          ),
          v.length(2),
        ),
        v.description(
          'In live mode, an array containing the two microdeposit amounts (in cents) placed in the bank account. In test mode, no microdeposits will be placed, so any two integers between `1` and `100` will work.',
        ),
      ),
    }),
    v.strictObject({
      descriptor_code: v.pipe(
        v.pipe(v.string(), v.regex(/^[Ss][Mm][A-Za-z0-9]{4}$/), v.codePoints(6)),
        v.description(
          'The 6-character code (beginning with `SM`) found in the statement descriptor of the $0.01 microdeposit placed in the bank account.',
        ),
      ),
    }),
  ]),
  json: BankAccountVerifySchema,
})

export const getBankAccountsBankIdHandler = defineHandler({
  param: v.object({ bank_id: BankIdSchema }),
})

export const deleteBankAccountsBankIdHandler = defineHandler({
  param: v.object({ bank_id: BankIdSchema }),
  response: BankDeletionSchema,
})

export const getBankAccountsHandler = defineHandler({
  query: v.object({
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '10',
      ),
      v.metadata({ examples: [10], default: 10 }),
    ),
    'before/after': v.optional(
      v.intersect([
        v.partial(
          v.object({
            before: v.pipe(
              v.string(),
              v.description(
                'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
              ),
            ),
            after: v.pipe(
              v.string(),
              v.description(
                'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
              ),
            ),
          }),
        ),
        v.union([v.any(), v.any()]),
      ]),
    ),
    include: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    date_created: v.optional(DateFilterSchema),
    metadata: v.optional(MetadataSchema),
  }),
  response: v.intersect([
    ListSchema,
    v.partial(
      v.object({
        data: v.pipe(v.array(BankAccountSchema), v.description('list of bank_accounts')),
      }),
    ),
  ]),
})

export const postBankAccountsHandler = defineHandler({
  form: BankAccountBaseSchema,
  json: BankAccountBaseSchema,
})

export const getBillingGroupsBgIdHandler = defineHandler({ param: v.object({ bg_id: BgIdSchema }) })

export const postBillingGroupsBgIdHandler = defineHandler({
  param: v.object({ bg_id: BgIdSchema }),
  form: BillingGroupBaseSchema,
  json: BillingGroupBaseSchema,
})

export const getBillingGroupsHandler = defineHandler({
  query: v.object({
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '10',
      ),
      v.metadata({ examples: [10], default: 10 }),
    ),
    offset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    include: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    date_created: v.optional(DateFilterSchema),
    date_modified: v.optional(DateFilterSchema),
    sort_by: v.optional(
      v.intersect([
        v.partial(
          v.object({
            date_created: v.picklist(['asc', 'desc']),
            date_modified: v.picklist(['asc', 'desc']),
          }),
        ),
        v.union([v.any(), v.any()]),
      ]),
    ),
  }),
})

export const postBillingGroupsHandler = defineHandler({
  form: BillingGroupEditableSchema,
  json: BillingGroupEditableSchema,
})

export const getBookletsBookletIdHandler = defineHandler({
  param: v.object({ booklet_id: BookletIdSchema }),
})

export const deleteBookletsBookletIdHandler = defineHandler({
  param: v.object({ booklet_id: BookletIdSchema }),
  response: BookletDeletionSchema,
})

export const getBookletsHandler = defineHandler({
  query: v.object({
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '10',
      ),
      v.metadata({ examples: [10], default: 10 }),
    ),
    'before/after': v.optional(
      v.intersect([
        v.partial(
          v.object({
            before: v.pipe(
              v.string(),
              v.description(
                'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
              ),
            ),
            after: v.pipe(
              v.string(),
              v.description(
                'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
              ),
            ),
          }),
        ),
        v.union([v.any(), v.any()]),
      ]),
    ),
    include: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    date_created: v.optional(DateFilterSchema),
    metadata: v.optional(MetadataSchema),
    send_date: v.optional(SendDateSchema),
    mail_type: v.optional(MailTypeSchema),
    sort_by: v.optional(
      v.intersect([
        v.partial(
          v.object({
            date_created: v.picklist(['asc', 'desc']),
            send_date: v.picklist(['asc', 'desc']),
          }),
        ),
        v.union([v.any(), v.any()]),
      ]),
    ),
    campaign_id: v.optional(CampaignIdSchema),
    status: v.optional(StatusSchema),
  }),
  response: v.intersect([
    ListSchema,
    v.partial(
      v.object({ data: v.pipe(v.array(BookletSchema), v.description('list of booklets')) }),
    ),
  ]),
})

export const postBookletsHandler = defineHandler({
  query: v.partial(
    v.object({
      idempotency_key: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(256)),
        v.metadata({ examples: ['026e7634-24d7-486c-a0bb-4a17fd0eebc5'] }),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.pipe(v.string(), v.maxCodePoints(256)),
        v.metadata({ examples: ['026e7634-24d7-486c-a0bb-4a17fd0eebc5'] }),
      ),
    }),
  ),
  form: v.intersect([
    InputToSchema,
    InputFromSchema,
    v.partial(
      v.object({
        description: ResourceDescriptionSchema,
        metadata: MetadataSchema,
        mail_type: MailTypeSchema,
        merge_variables: v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(v.object({})),
          ),
          v.description(
            'You can input a merge variable payload object to your template or QR code redirect URLs to render dynamic content. For example, if you have a template like: `{{variable_name}}`, pass in `{"variable_name": "Harry"}` to render `Harry`. `merge_variables` must be an object. Any type of value is accepted as long as the object is valid JSON; you can use `strings`, `numbers`, `booleans`, `arrays`, `objects`, or `null`. The max length of the object is 25,000 characters. If you call `JSON.stringify` on your object, it can be no longer than 25,000 characters. Your variable names cannot contain any whitespace or any of the following special characters: `!`, `"`, `#`, `%`, `&`, `\'`, `(`, `)`, `*`, `+`, `,`, `/`, `;`, `<`, `=`, `>`, `@`, `[`, `\\`, `]`, `^`, `` ` ``, `{`, `|`, `}`, `~`. More instructions can be found in <a href="https://help.lob.com/print-and-mail/designing-mail-creatives/dynamic-personalization#using-html-and-merge-variables-10" target="_blank">our guide to using html and merge variables</a>. Depending on your <a href="https://dashboard.lob.com/#/settings/account" target="_blank">Merge Variable strictness</a> setting, if you define variables in your HTML but do not pass them here, you will either receive an error or the variable will render as an empty string. These settings only apply on HTML templates and not on QR code redirect URLs.',
          ),
        ),
        send_date: SendDateSchema,
        print_speed: PrintSpeedSchema,
      }),
    ),
    v.pipe(
      v.looseObject({
        file: BookletFileSchema,
        mail_type: v.optional(MailTypeSchema),
        billing_group_id: v.optional(BillingGroupIdSchema),
        qr_code: v.optional(
          v.pipe(
            v.object({
              position: v.pipe(
                v.literal('relative'),
                v.description(
                  "Sets how a QR code is being positioned in the document. Together with this, you should provide one of 'top' or 'bottom', and one of 'left' or 'right'.",
                ),
              ),
              top: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                  v.description(
                    'Vertical distance (in inches) to place QR code from the top. Only allowed if "bottom" isn\'t provided.',
                  ),
                ),
              ),
              right: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                  v.description(
                    'Horizontal distance (in inches) to place QR code from the right. Only allowed if "left" isn\'t provided.',
                  ),
                ),
              ),
              left: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                  v.description(
                    'Horizontal distance (in inches) to place QR code from the left. Only allowed if "right" isn\'t provided.',
                  ),
                ),
              ),
              bottom: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                  v.description(
                    'Vertical distance (in inches) to place QR code from the bottom. Only allowed if "top" isn\'t provided.',
                  ),
                ),
              ),
              redirect_url: v.pipe(
                v.string(),
                v.description(
                  'The url to redirect the user when a QR code is scanned. The URL can be a literal URL, a template URL containing merge variables, or consist entirely of merge variables. For example, `https://www.example.com` or `https://www.example.com?q={{name}}` or `{{name}}`, respectively. When a merge variable exists in the URL, it is replaced with data from merge_variables. If the variable does not exist, then nothing with be replaced and the destination URL will be the same as the input URL. More details on merge variables can be found in <a href="https://help.lob.com/print-and-mail/designing-mail-creatives/adding-qr-codes#destination-url-and-redirects" target="_blank">our help center</a>.',
                ),
              ),
              width: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  v.metadata({ type: 'number' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.finite(),
                ),
                v.description(
                  'The size (in inches) of the QR code with a minimum of 1 inch. All QR codes are generated as a square.',
                ),
              ),
              pages: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'Specify the pages where the QR code should be stamped in a comma separated format. Your QR code can be printed in the same position on multiple pages. For postcards, the values should either be "front", "back" (for either front or back) or "front,back" (for the QR code to be printed on both sides). For self-mailers and snap packs, the values should either be "inside", "outside" (for either inside or outside) or "inside,outside" (for the QR code to be printed on both sides). For letters and booklets, the values can be specific page numbers ("1", "3"), page number ranges such as "1-3", or a comma separated combination of both ("1,3,5-7").',
                  ),
                ),
              ),
              logo: v.optional(
                v.pipe(
                  v.partial(
                    v.object({
                      url: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^https:\/\/[-a-zA-Z0-9@:%._+~#=\/]{1,256}.(png|jpe?g)$/),
                        ),
                        v.description(
                          'The public URL of the logo image to be retrieved and placed over the center of the QR code.',
                        ),
                      ),
                    }),
                  ),
                  v.description(
                    'Allows specifying a logo to be placed over the center of the QR code.  Logos must be in PNG or JPEG format and have a maximum file size of 1 MB.',
                  ),
                ),
              ),
              style: v.optional(
                v.pipe(
                  v.partial(
                    v.object({
                      background_color: v.pipe(
                        v.pipe(v.string(), v.regex(/^#[A-Fa-f0-9]{6}$/)),
                        v.description(
                          'The background color of the QR code in hexadecimal format. For example, `#000000` is black and `#FFFFFF` is white.',
                        ),
                      ),
                      foreground_color: v.pipe(
                        v.pipe(v.string(), v.regex(/^#[A-Fa-f0-9]{6}$/)),
                        v.description(
                          'The foreground color of the QR code in hexadecimal format. For example, `#000000` is black and `#FFFFFF` is white.',
                        ),
                      ),
                    }),
                  ),
                  v.description('Customizes the appearance of the QR code.'),
                ),
              ),
            }),
            v.description(
              'Customize and place a QR code on the creative at the required position.',
            ),
          ),
        ),
        use_type: BookletUseTypeSchema,
        fsc: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description(
            'This is in beta. Contact support@lob.com or your account contact to learn more. Not available for `A4` and `us_legal` letter size.',
          ),
        ),
        size: BookletSizeSchema,
        pages: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description(
            'Pages specifies the total number of pages in a booklet, where four pages make up one sheet. Pages must always be in increments of four to maintain booklet integrity. For a booklet with dimensions of 8.375x5.375 inches, we allow for 8, 12, 16, 20, 24, 28, or 32 pages.',
          ),
        ),
        source_material: v.optional(BookletSourceMaterialSchema),
        print_speed: v.optional(PrintSpeedSchema),
      }),
      v.check((input) => ['to', 'from'].every((key) => key in input)),
    ),
  ]),
  json: BookletEditableSchema,
})

export const getBuckslipsHandler = defineHandler({
  query: v.object({
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '10',
      ),
      v.metadata({ examples: [10], default: 10 }),
    ),
    'before/after': v.optional(
      v.intersect([
        v.partial(
          v.object({
            before: v.pipe(
              v.string(),
              v.description(
                'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
              ),
            ),
            after: v.pipe(
              v.string(),
              v.description(
                'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
              ),
            ),
          }),
        ),
        v.union([v.any(), v.any()]),
      ]),
    ),
    include: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
  }),
})

export const postBuckslipsHandler = defineHandler({
  form: BuckslipEditableSchema,
  json: BuckslipEditableSchema,
})

export const getBuckslipsBuckslipIdHandler = defineHandler({
  param: v.object({ buckslip_id: BuckslipIdSchema }),
})

export const deleteBuckslipsBuckslipIdHandler = defineHandler({
  param: v.object({ buckslip_id: BuckslipIdSchema }),
  response: BuckslipDeletionSchema,
})

export const patchBuckslipsBuckslipIdHandler = defineHandler({
  param: v.object({ buckslip_id: BuckslipIdSchema }),
  form: v.partial(
    v.object({
      description: BuckslipDescriptionSchema,
      auto_reorder: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Allows for auto reordering'),
      ),
      reorder_quantity: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', minimum: 5000, maximum: 10000000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(5000),
          v.maxValue(10000000),
        ),
        v.description(
          'The quantity of items to be reordered (only required when auto_reorder is true).',
        ),
      ),
    }),
  ),
  json: BuckslipUpdatableSchema,
})

export const getBuckslipsBuckslipIdOrdersHandler = defineHandler({
  param: v.object({ buckslip_id: BuckslipIdSchema }),
  query: v.object({
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '10',
      ),
      v.metadata({ examples: [10], default: 10 }),
    ),
    offset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
  }),
})

export const postBuckslipsBuckslipIdOrdersHandler = defineHandler({
  param: v.object({ buckslip_id: BuckslipIdSchema }),
  form: v.object({
    quantity: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 5000, maximum: 10000000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(5000),
        v.maxValue(10000000),
      ),
      v.description('The quantity of buckslips in the order (minimum 5,000).'),
    ),
  }),
  json: BuckslipOrderEditableSchema,
})

export const postBulkUsVerificationsHandler = defineHandler({
  query: v.object({ case: v.optional(v.picklist(['upper', 'proper']), 'upper') }),
  form: v.object({
    addresses: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(MultipleComponentsSchema),
      v.minLength(1),
      v.maxLength(20),
    ),
  }),
  json: MultipleComponentsListSchema,
  response: UsVerificationsSchema,
})

export const postBulkIntlVerificationsHandler = defineHandler({
  form: v.object({
    addresses: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(MultipleComponentsIntlSchema),
      v.minLength(1),
      v.maxLength(20),
    ),
  }),
  json: IntlVerificationsPayloadSchema,
  response: IntlVerificationsSchema,
})

export const getCampaignsHandler = defineHandler({
  query: v.object({
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '10',
      ),
      v.metadata({ examples: [10], default: 10 }),
    ),
    include: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    'before/after': v.optional(
      v.intersect([
        v.partial(
          v.object({
            before: v.pipe(
              v.string(),
              v.description(
                'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
              ),
            ),
            after: v.pipe(
              v.string(),
              v.description(
                'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
              ),
            ),
          }),
        ),
        v.union([v.any(), v.any()]),
      ]),
    ),
  }),
  response: v.intersect([
    ListSchema,
    v.partial(
      v.object({ data: v.pipe(v.array(CampaignSchema), v.description('list of campaigns')) }),
    ),
  ]),
})

export const postCampaignsHandler = defineHandler({
  header: v.partial(v.object({ 'x-lang-output': v.picklist(['native', 'match']) })),
  form: v.object({
    billing_group_id: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.regex(/^bg_[a-zA-Z0-9]+$/))),
        v.description('Unique identifier prefixed with `bg_`.'),
      ),
    ),
    name: v.pipe(v.string(), v.description('Name of the campaign.')),
    description: v.optional(ResourceDescriptionSchema),
    schedule_type: CmpScheduleTypeSchema,
    target_delivery_date: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description(
          'If `schedule_type` is `target_delivery_date`, provide a targeted delivery date for mail pieces in this campaign.',
        ),
      ),
    ),
    send_date: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description(
          'If `schedule_type` is `scheduled_send_date`, provide a date to send this campaign.',
        ),
      ),
    ),
    cancel_window_campaign_minutes: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
        ),
        v.description('A window, in minutes, within which the campaign can be canceled.'),
      ),
    ),
    metadata: v.optional(MetadataSchema),
    use_type: CmpUseTypeSchema,
    auto_cancel_if_ncoa: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description(
          'Whether or not a mail piece should be automatically canceled and not sent if the address is updated via NCOA.',
        ),
      ),
    ),
    print_speed: v.optional(PrintSpeedSchema),
  }),
  json: CampaignWritableSchema,
})

export const getCampaignsCmpIdHandler = defineHandler({ param: v.object({ cmp_id: CmpIdSchema }) })

export const deleteCampaignsCmpIdHandler = defineHandler({
  param: v.object({ cmp_id: CmpIdSchema }),
  response: v.pipe(
    v.partial(
      v.object({
        id: CmpIdSchema,
        deleted: v.pipe(
          v.boolean(),
          v.description('True if the resource has been successfully deleted.'),
        ),
      }),
    ),
    v.description(
      "Lob uses RESTful HTTP response codes to indicate success or failure of an API request. In general, 2xx indicates success, 4xx indicate an input error, and 5xx indicates an error on Lob's end.",
    ),
  ),
})

export const patchCampaignsCmpIdHandler = defineHandler({
  param: v.object({ cmp_id: CmpIdSchema }),
  form: v.partial(
    v.object({
      name: v.string(),
      description: ResourceDescriptionSchema,
      schedule_type: CmpScheduleTypeSchema,
      target_delivery_date: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'If `schedule_type` is `target_delivery_date`, provide a targeted delivery date for mail pieces in this campaign.',
        ),
      ),
      send_date: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'If `schedule_type` is `scheduled_send_date`, provide a date to send this campaign.',
        ),
      ),
      cancel_window_campaign_minutes: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('A window, in minutes, within which the campaign can be canceled.'),
      ),
      metadata: MetadataSchema,
      is_draft: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description(
          'Whether or not the campaign is still a draft. Can either be excluded or `false`.',
        ),
      ),
      use_type: CmpUseTypeSchema,
      auto_cancel_if_ncoa: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description(
          'Whether or not a mail piece should be automatically canceled and not sent if the address is updated via NCOA.',
        ),
      ),
    }),
  ),
  json: CampaignUpdatableSchema,
})

export const postCampaignsCmpIdSendHandler = defineHandler({
  param: v.object({ cmp_id: CmpIdSchema }),
})

export const getCardsHandler = defineHandler({
  query: v.object({
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '10',
      ),
      v.metadata({ examples: [10], default: 10 }),
    ),
    'before/after': v.optional(
      v.intersect([
        v.partial(
          v.object({
            before: v.pipe(
              v.string(),
              v.description(
                'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
              ),
            ),
            after: v.pipe(
              v.string(),
              v.description(
                'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
              ),
            ),
          }),
        ),
        v.union([v.any(), v.any()]),
      ]),
    ),
    include: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
  }),
})

export const postCardsHandler = defineHandler({
  form: CardEditableSchema,
  json: CardEditableSchema,
})

export const getCardsCardIdHandler = defineHandler({ param: v.object({ card_id: CardIdSchema }) })

export const postCardsCardIdHandler = defineHandler({
  param: v.object({ card_id: CardIdSchema }),
  form: v.partial(
    v.object({
      description: CardDescriptionSchema,
      auto_reorder: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Allows for auto reordering'),
      ),
      reorder_quantity: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', minimum: 10000, maximum: 10000000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(10000),
          v.maxValue(10000000),
        ),
        v.description(
          'The quantity of items to be reordered (only required when auto_reorder is true).',
        ),
      ),
    }),
  ),
  json: CardUpdatableSchema,
})

export const deleteCardsCardIdHandler = defineHandler({
  param: v.object({ card_id: CardIdSchema }),
  response: CardDeletionSchema,
})

export const getCardsCardIdOrdersHandler = defineHandler({
  param: v.object({ card_id: CardIdSchema }),
  query: v.object({
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '10',
      ),
      v.metadata({ examples: [10], default: 10 }),
    ),
    offset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
  }),
})

export const postCardsCardIdOrdersHandler = defineHandler({
  param: v.object({ card_id: CardIdSchema }),
  form: v.object({
    quantity: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 10000, maximum: 10000000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(10000),
        v.maxValue(10000000),
      ),
      v.description('The quantity of cards in the order (minimum 10,000).'),
    ),
  }),
  json: CardOrderEditableSchema,
})

export const getChecksHandler = defineHandler({
  query: v.object({
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '10',
      ),
      v.metadata({ examples: [10], default: 10 }),
    ),
    'before/after': v.optional(
      v.intersect([
        v.partial(
          v.object({
            before: v.pipe(
              v.string(),
              v.description(
                'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
              ),
            ),
            after: v.pipe(
              v.string(),
              v.description(
                'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
              ),
            ),
          }),
        ),
        v.union([v.any(), v.any()]),
      ]),
    ),
    include: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    date_created: v.optional(DateFilterSchema),
    metadata: v.optional(MetadataSchema),
    scheduled: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    send_date: v.optional(SendDateSchema),
    mail_type: v.optional(MailTypeSchema),
    sort_by: v.optional(
      v.intersect([
        v.partial(
          v.object({
            date_created: v.picklist(['asc', 'desc']),
            send_date: v.picklist(['asc', 'desc']),
          }),
        ),
        v.union([v.any(), v.any()]),
      ]),
    ),
    status: v.optional(StatusSchema),
  }),
  response: v.intersect([
    ListSchema,
    v.partial(v.object({ data: v.pipe(v.array(CheckSchema), v.description('list of checks')) })),
  ]),
})

export const postChecksHandler = defineHandler({
  query: v.partial(
    v.object({
      idempotency_key: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(256)),
        v.metadata({ examples: ['026e7634-24d7-486c-a0bb-4a17fd0eebc5'] }),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.pipe(v.string(), v.maxCodePoints(256)),
        v.metadata({ examples: ['026e7634-24d7-486c-a0bb-4a17fd0eebc5'] }),
      ),
    }),
  ),
  form: v.union([
    v.intersect([
      v.any(),
      v.intersect([
        v.intersect([
          v.partial(
            v.object({
              description: ResourceDescriptionSchema,
              metadata: MetadataSchema,
              merge_variables: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.nullable(v.object({})),
                ),
                v.description(
                  'You can input a merge variable payload object to your template or QR code redirect URLs to render dynamic content. For example, if you have a template like: `{{variable_name}}`, pass in `{"variable_name": "Harry"}` to render `Harry`. `merge_variables` must be an object. Any type of value is accepted as long as the object is valid JSON; you can use `strings`, `numbers`, `booleans`, `arrays`, `objects`, or `null`. The max length of the object is 25,000 characters. If you call `JSON.stringify` on your object, it can be no longer than 25,000 characters. Your variable names cannot contain any whitespace or any of the following special characters: `!`, `"`, `#`, `%`, `&`, `\'`, `(`, `)`, `*`, `+`, `,`, `/`, `;`, `<`, `=`, `>`, `@`, `[`, `\\`, `]`, `^`, `` ` ``, `{`, `|`, `}`, `~`. More instructions can be found in <a href="https://help.lob.com/print-and-mail/designing-mail-creatives/dynamic-personalization#using-html-and-merge-variables-10" target="_blank">our guide to using html and merge variables</a>. Depending on your <a href="https://dashboard.lob.com/#/settings/account" target="_blank">Merge Variable strictness</a> setting, if you define variables in your HTML but do not pass them here, you will either receive an error or the variable will render as an empty string. These settings only apply on HTML templates and not on QR code redirect URLs.',
                ),
              ),
              send_date: SendDateSchema,
            }),
          ),
          v.object({
            mail_type: v.pipe(
              v.optional(v.literal('usps_first_class'), 'usps_first_class'),
              v.description('Checks must be sent `usps_first_class`'),
            ),
            memo: v.optional(
              v.pipe(
                v.nullable(v.pipe(v.string(), v.maxCodePoints(40))),
                v.description('Text to include on the memo line of the check.'),
              ),
            ),
            check_number: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1, maximum: 500000000 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                  v.maxValue(500000000),
                ),
                v.description(
                  'An integer that designates the check number.\nIf `check_number` is not provided, checks created from a new `bank_account` will start at `10000` and increment with each check created with the `bank_account`.\nA provided `check_number` overrides the defaults. Subsequent checks created with the same `bank_account` will increment from the provided check number.',
                ),
              ),
            ),
            message: v.optional(
              v.pipe(
                v.pipe(v.string(), v.maxCodePoints(400)),
                v.description(
                  'Max of 400 characters to be included at the bottom of the check page.',
                ),
              ),
            ),
            use_type: v.optional(ChkUseTypeSchema),
          }),
        ]),
        CheckInputToSchema,
        v.pipe(
          v.looseObject({
            from: v.pipe(
              v.union([AdrIdSchema, InlineAddressUsSchema]),
              v.description(
                'Must either be an address ID or an inline object with correct address parameters. Must either be an address ID or an inline object with correct address parameters. All addresses will be standardized into uppercase without being modified by verification.',
              ),
            ),
            bank_account: v.intersect([
              BankIdNoDescriptionSchema,
              v.pipe(v.string(), v.description('The id for a verified bank account.')),
            ]),
            amount: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number', minimum: -3.4028234663852886e38, maximum: 999999.99 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
                v.maxValue(999999.99),
              ),
              v.description(
                'The payment amount to be sent in US dollars. Amounts will be rounded to two decimal places.',
              ),
            ),
            logo: v.optional(
              v.pipe(
                v.union([
                  v.pipe(
                    v.string(),
                    v.regex(/^https:\/\/[-a-zA-Z0-9@:%._+~#=\/]{1,256}.(png|jpg)$/),
                  ),
                  v.pipe(
                    v.string(),
                    v.regex(/^(?!https:\/\/)[a-zA-Z0-9@:%._+~#=\/]{1,256}.(png|jpg)$/),
                  ),
                ]),
                v.description(
                  'Accepts a remote URL or local file upload to an image to print (in grayscale) in the upper-left corner of your check. Image requirements:\n\n  * RGB or CMYK\n\n  * square\n\n  * minimum size: 100px x 100px\n\n  * transparent backgrond\n\n  * `png` or `jpg`',
                ),
              ),
            ),
            check_bottom: v.optional(CheckBottomSchema),
            attachment: v.optional(
              v.pipe(
                v.union([HtmlStringSchema, TmplIdSchema, RemoteFileUrlSchema, LocalFilePathSchema]),
                v.description(
                  'A document to include with the check.\n\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- All pages of PDF, PNG, and JPGs must be sized at 8.5"x11" at 300 DPI, while supplied HTML will be rendered and trimmed to as many 8.5"x11" pages as necessary.\n- If a PDF is provided, it must be 6 pages or fewer.\n- The attachment will be printed double-sided in black & white and will be included in the envelope after the check page.\n- Please follow these <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/check_attachment_template.pdf" target="_blank">design guidelines</a>.\n\nSee <a href="https://lob.com/pricing/print-mail#compare" target="_blank">pricing</a> for extra costs incurred. Need more help? Consult our [HTML examples](#section/HTML-Examples).',
                ),
              ),
            ),
            billing_group_id: v.optional(BillingGroupIdSchema),
            use_type: ChkUseTypeSchema,
            service_request_number: v.optional(ServiceRequestNumberSchema),
            print_speed: v.optional(PrintSpeedSchema),
          }),
          v.check((input) => ['to'].every((key) => key in input)),
        ),
      ]),
    ]),
    v.intersect([
      v.any(),
      v.intersect([
        v.intersect([
          v.partial(
            v.object({
              description: ResourceDescriptionSchema,
              metadata: MetadataSchema,
              merge_variables: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) => (input === 'null' ? null : input)),
                  v.nullable(v.object({})),
                ),
                v.description(
                  'You can input a merge variable payload object to your template or QR code redirect URLs to render dynamic content. For example, if you have a template like: `{{variable_name}}`, pass in `{"variable_name": "Harry"}` to render `Harry`. `merge_variables` must be an object. Any type of value is accepted as long as the object is valid JSON; you can use `strings`, `numbers`, `booleans`, `arrays`, `objects`, or `null`. The max length of the object is 25,000 characters. If you call `JSON.stringify` on your object, it can be no longer than 25,000 characters. Your variable names cannot contain any whitespace or any of the following special characters: `!`, `"`, `#`, `%`, `&`, `\'`, `(`, `)`, `*`, `+`, `,`, `/`, `;`, `<`, `=`, `>`, `@`, `[`, `\\`, `]`, `^`, `` ` ``, `{`, `|`, `}`, `~`. More instructions can be found in <a href="https://help.lob.com/print-and-mail/designing-mail-creatives/dynamic-personalization#using-html-and-merge-variables-10" target="_blank">our guide to using html and merge variables</a>. Depending on your <a href="https://dashboard.lob.com/#/settings/account" target="_blank">Merge Variable strictness</a> setting, if you define variables in your HTML but do not pass them here, you will either receive an error or the variable will render as an empty string. These settings only apply on HTML templates and not on QR code redirect URLs.',
                ),
              ),
              send_date: SendDateSchema,
            }),
          ),
          v.object({
            mail_type: v.pipe(
              v.optional(v.literal('usps_first_class'), 'usps_first_class'),
              v.description('Checks must be sent `usps_first_class`'),
            ),
            memo: v.optional(
              v.pipe(
                v.nullable(v.pipe(v.string(), v.maxCodePoints(40))),
                v.description('Text to include on the memo line of the check.'),
              ),
            ),
            check_number: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1, maximum: 500000000 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                  v.maxValue(500000000),
                ),
                v.description(
                  'An integer that designates the check number.\nIf `check_number` is not provided, checks created from a new `bank_account` will start at `10000` and increment with each check created with the `bank_account`.\nA provided `check_number` overrides the defaults. Subsequent checks created with the same `bank_account` will increment from the provided check number.',
                ),
              ),
            ),
            message: v.optional(
              v.pipe(
                v.pipe(v.string(), v.maxCodePoints(400)),
                v.description(
                  'Max of 400 characters to be included at the bottom of the check page.',
                ),
              ),
            ),
            use_type: v.optional(ChkUseTypeSchema),
          }),
        ]),
        CheckInputToSchema,
        v.pipe(
          v.looseObject({
            from: v.pipe(
              v.union([AdrIdSchema, InlineAddressUsSchema]),
              v.description(
                'Must either be an address ID or an inline object with correct address parameters. Must either be an address ID or an inline object with correct address parameters. All addresses will be standardized into uppercase without being modified by verification.',
              ),
            ),
            bank_account: v.intersect([
              BankIdNoDescriptionSchema,
              v.pipe(v.string(), v.description('The id for a verified bank account.')),
            ]),
            amount: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number', minimum: -3.4028234663852886e38, maximum: 999999.99 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
                v.maxValue(999999.99),
              ),
              v.description(
                'The payment amount to be sent in US dollars. Amounts will be rounded to two decimal places.',
              ),
            ),
            logo: v.optional(
              v.pipe(
                v.union([
                  v.pipe(
                    v.string(),
                    v.regex(/^https:\/\/[-a-zA-Z0-9@:%._+~#=\/]{1,256}.(png|jpg)$/),
                  ),
                  v.pipe(
                    v.string(),
                    v.regex(/^(?!https:\/\/)[a-zA-Z0-9@:%._+~#=\/]{1,256}.(png|jpg)$/),
                  ),
                ]),
                v.description(
                  'Accepts a remote URL or local file upload to an image to print (in grayscale) in the upper-left corner of your check. Image requirements:\n\n  * RGB or CMYK\n\n  * square\n\n  * minimum size: 100px x 100px\n\n  * transparent backgrond\n\n  * `png` or `jpg`',
                ),
              ),
            ),
            check_bottom: v.optional(CheckBottomSchema),
            attachment: v.optional(
              v.pipe(
                v.union([HtmlStringSchema, TmplIdSchema, RemoteFileUrlSchema, LocalFilePathSchema]),
                v.description(
                  'A document to include with the check.\n\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- All pages of PDF, PNG, and JPGs must be sized at 8.5"x11" at 300 DPI, while supplied HTML will be rendered and trimmed to as many 8.5"x11" pages as necessary.\n- If a PDF is provided, it must be 6 pages or fewer.\n- The attachment will be printed double-sided in black & white and will be included in the envelope after the check page.\n- Please follow these <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/check_attachment_template.pdf" target="_blank">design guidelines</a>.\n\nSee <a href="https://lob.com/pricing/print-mail#compare" target="_blank">pricing</a> for extra costs incurred. Need more help? Consult our [HTML examples](#section/HTML-Examples).',
                ),
              ),
            ),
            billing_group_id: v.optional(BillingGroupIdSchema),
            use_type: ChkUseTypeSchema,
            service_request_number: v.optional(ServiceRequestNumberSchema),
            print_speed: v.optional(PrintSpeedSchema),
          }),
          v.check((input) => ['to'].every((key) => key in input)),
        ),
      ]),
    ]),
  ]),
  json: CheckEditableSchema,
})

export const getChecksChkIdHandler = defineHandler({ param: v.object({ chk_id: ChkIdSchema }) })

export const deleteChecksChkIdHandler = defineHandler({
  param: v.object({ chk_id: ChkIdSchema }),
  response: CheckDeletionSchema,
})

export const postCreativesHandler = defineHandler({
  header: v.partial(v.object({ 'x-lang-output': v.picklist(['native', 'match']) })),
  form: v.union([
    v.intersect([
      v.object({
        resource_type: v.pipe(
          v.literal('postcard'),
          v.description('Mailpiece type for the creative'),
        ),
        campaign_id: CmpIdSchema,
        front: CrvFrontSchema,
        back: CrvBackSchema,
        details: WritableSchema,
      }),
      CreativeBaseSchema,
    ]),
    v.intersect([
      v.pipe(
        v.looseObject({
          resource_type: v.pipe(
            v.literal('letter'),
            v.description('Mailpiece type for the creative'),
          ),
          campaign_id: CmpIdSchema,
          details: v.pipe(
            v.object({
              address_placement: v.optional(AddressPlacementSchema),
              add_on_types: v.optional(
                v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.nullable(
                      v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(LetterAddOnTypesSchema),
                        v.minLength(0),
                        v.maxLength(3),
                      ),
                    ),
                  ),
                  v.description(
                    'An array containing the types of add-ons for the Letter Creative.',
                  ),
                ),
              ),
              buckslips: v.optional(
                v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.nullable(
                      v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(BuckslipIdSchema),
                        v.minLength(0),
                        v.maxLength(1),
                      ),
                    ),
                  ),
                  v.description(
                    'A single-element array containing an existing buckslip id in a string format. See [buckslips](#tag/Buckslips) for more information. Note that buckslip letter campaigns require a minimum send quantity of 5,000 letters per campaign.',
                  ),
                ),
              ),
              cards: v.optional(
                v.pipe(
                  v.pipe(
                    v.unknown(),
                    v.transform((input) => (input === 'null' ? null : input)),
                    v.nullable(
                      v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(CardIdSchema),
                        v.minLength(0),
                        v.maxLength(1),
                      ),
                    ),
                  ),
                  v.description(
                    'A single-element array containing an existing card id in a string format. See [cards](#tag/Cards) for more information.',
                  ),
                ),
              ),
              color: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
                v.description(
                  'Set this key to `true` if you would like to print in color. Set to `false` if you would like to print in black and white.',
                ),
              ),
              custom_envelope: v.optional(UserProvidedSchema),
              double_sided: v.pipe(
                v.optional(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  'true',
                ),
                v.description(
                  'Set this attribute to `true` for double sided printing, or `false` for for single sided printing. Defaults to `true`.',
                ),
              ),
              extra_service: v.optional(ExtraServiceSchema),
              mail_type: v.optional(MailTypeSchema),
              qr_code: v.optional(QrCodeCampaignsSchema),
            }),
            v.description(
              'Properties that the letters in your Creative should have. See the `qr_code` attribute below to add a QR code to your creative.',
            ),
          ),
          file: CrvFileSchema,
        }),
        v.check((input) => ['from'].every((key) => key in input)),
      ),
      CreativeBaseSchema,
    ]),
    v.intersect([
      v.object({
        resource_type: v.pipe(
          v.literal('self_mailer'),
          v.description('Mailpiece type for the creative'),
        ),
        campaign_id: CmpIdSchema,
        inside: CrvInsideSchema,
        outside: CrvOutsideSchema,
        details: Writable3Schema,
      }),
      CreativeBaseSchema,
    ]),
  ]),
  json: CreativeWritableSchema,
})

export const getCreativesCrvIdHandler = defineHandler({ param: v.object({ crv_id: CrvIdSchema }) })

export const patchCreativesCrvIdHandler = defineHandler({
  param: v.object({ crv_id: CrvIdSchema }),
  form: CreativeBaseSchema,
  json: CreativeBaseSchema,
})

export const postIdentityValidationHandler = defineHandler({
  form: IdentityValidationWritableSchema,
  json: IdentityValidationWritableSchema,
  response: IdentityValidationSchema,
})

export const getInformedDeliveryCampaignsHandler = defineHandler({
  response: v.intersect([
    ListSchema,
    v.partial(
      v.object({
        data: v.pipe(v.array(ResponseSchema), v.description('list of Informed Delivery campaigns')),
      }),
    ),
  ]),
})

export const postInformedDeliveryCampaignsHandler = defineHandler({
  form: v.intersect([
    v.intersect([
      v.partial(
        v.object({
          quantity: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 2, maximum: 10000000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(2),
              v.maxValue(10000000),
            ),
            v.description(
              'The number of mail pieces that will be part of this Informed Delivery campaign. USPS requires that IMB Codes are in sequence, so any mail pieces sent beyond this quantity will be rejected.\n',
            ),
          ),
          status: v.string(),
          ride_along_url: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^https:\/\/.{5,247}$/),
              v.minCodePoints(10),
              v.maxCodePoints(255),
            ),
            v.description(
              'To qualify as part of a promotion, the base domain must match the domain used to register the promotion.\nI.e. If the promo was registered with https://lob.com then you could use any variation of https://lob.com such as\nhttps://lob.com/promotions/promo_123\n',
            ),
          ),
          start_date: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description(
              'The first date that mail can be handed off to USPS and still included in the informed delivery campaign.\nThe start date must be at least two days in the future. The end date will be automatically calculated to be 45 days from the start.\nFor Target Delivery Date, recommended to set the start date to the earliest possible date (2 days from now).\n',
            ),
          ),
          brand_name: v.pipe(
            v.string(),
            v.description(
              'The brand name you would like included in the informed delivery email. Will default to the “company” on the users account.',
            ),
          ),
          usps_title: v.pipe(
            v.string(),
            v.description(
              'Unique title for the campaign. One will be auto generated if not provided.',
            ),
          ),
          lob_campaign_id: v.pipe(
            v.nullable(v.pipe(v.string(), v.regex(/^cmp_[a-zA-Z0-9]+$/))),
            v.description(
              'When sending as part of Lob’s campaign workflow, include the lob_campaign_id as part of the request to associate this Informed Delivery campaign with the Lob campaign\n',
            ),
          ),
        }),
      ),
      v.partial(
        v.object({
          ride_along_image: v.pipe(
            v.object({}),
            v.description(
              'JPG Image. Maximum file size is 200 KBs. Maximum pixel size is 300 pixels wide x 200 pixels high',
            ),
          ),
          representative_image: v.pipe(
            v.object({}),
            v.description(
              'JPG Image. Maximum file size is 200 KBs. Maximum pixel size is 300 pixels wide x 200 pixels high',
            ),
          ),
        }),
      ),
    ]),
    v.pipe(
      v.looseObject({
        status: v.optional(
          v.pipe(
            v.literal('pending_approval'),
            v.description(
              'If setting a campaign to `pending_approval` the Informed Delivery campaign will not be active, and you can not send mail using it.\nIt will be editable in this status however, and changes can be made until `approved`.\n**NOTE** that the default status is `approved` which makes the campaign active, but un-editable.\n',
            ),
          ),
        ),
      }),
      v.check((input) =>
        ['quantity', 'ride_along_image', 'ride_along_url', 'start_date'].every(
          (key) => key in input,
        ),
      ),
    ),
  ]),
})

export const getInformedDeliveryCampaignsUspsCampaignIdHandler = defineHandler({
  param: v.object({ usps_campaign_id: UspsCampaignIdSchema }),
})

export const patchInformedDeliveryCampaignsUspsCampaignIdHandler = defineHandler({
  param: v.object({ usps_campaign_id: UspsCampaignIdSchema }),
  form: v.intersect([
    v.intersect([
      v.partial(
        v.object({
          quantity: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 2, maximum: 10000000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(2),
              v.maxValue(10000000),
            ),
            v.description(
              'The number of mail pieces that will be part of this Informed Delivery campaign. USPS requires that IMB Codes are in sequence, so any mail pieces sent beyond this quantity will be rejected.\n',
            ),
          ),
          status: v.string(),
          ride_along_url: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^https:\/\/.{5,247}$/),
              v.minCodePoints(10),
              v.maxCodePoints(255),
            ),
            v.description(
              'To qualify as part of a promotion, the base domain must match the domain used to register the promotion.\nI.e. If the promo was registered with https://lob.com then you could use any variation of https://lob.com such as\nhttps://lob.com/promotions/promo_123\n',
            ),
          ),
          start_date: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description(
              'The first date that mail can be handed off to USPS and still included in the informed delivery campaign.\nThe start date must be at least two days in the future. The end date will be automatically calculated to be 45 days from the start.\nFor Target Delivery Date, recommended to set the start date to the earliest possible date (2 days from now).\n',
            ),
          ),
          brand_name: v.pipe(
            v.string(),
            v.description(
              'The brand name you would like included in the informed delivery email. Will default to the “company” on the users account.',
            ),
          ),
          usps_title: v.pipe(
            v.string(),
            v.description(
              'Unique title for the campaign. One will be auto generated if not provided.',
            ),
          ),
          lob_campaign_id: v.pipe(
            v.nullable(v.pipe(v.string(), v.regex(/^cmp_[a-zA-Z0-9]+$/))),
            v.description(
              'When sending as part of Lob’s campaign workflow, include the lob_campaign_id as part of the request to associate this Informed Delivery campaign with the Lob campaign\n',
            ),
          ),
        }),
      ),
      v.partial(
        v.object({
          ride_along_image: v.pipe(
            v.object({}),
            v.description(
              'JPG Image. Maximum file size is 200 KBs. Maximum pixel size is 300 pixels wide x 200 pixels high',
            ),
          ),
          representative_image: v.pipe(
            v.object({}),
            v.description(
              'JPG Image. Maximum file size is 200 KBs. Maximum pixel size is 300 pixels wide x 200 pixels high',
            ),
          ),
        }),
      ),
    ]),
    v.partial(
      v.object({
        status: v.pipe(
          v.literal('approved'),
          v.description(
            'After setting an Informed Delivery campaign to “approved” said campaign will activate, and you can start sending mail using it.\nYou will no longer be able to edit an Informed Delivery campaign in this status.\n',
          ),
        ),
      }),
    ),
  ]),
})

export const postIntlVerificationsHandler = defineHandler({
  header: v.partial(v.object({ 'x-lang-output': v.picklist(['native', 'match']) })),
  form: IntlVerificationWritableSchema,
  json: IntlVerificationWritableSchema,
  response: IntlVerificationSchema,
})

export const getLettersLtrIdHandler = defineHandler({ param: v.object({ ltr_id: LtrIdSchema }) })

export const deleteLettersLtrIdHandler = defineHandler({
  param: v.object({ ltr_id: LtrIdSchema }),
  response: LetterDeletionSchema,
})

export const getLettersHandler = defineHandler({
  query: v.object({
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '10',
      ),
      v.metadata({ examples: [10], default: 10 }),
    ),
    'before/after': v.optional(
      v.intersect([
        v.partial(
          v.object({
            before: v.pipe(
              v.string(),
              v.description(
                'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
              ),
            ),
            after: v.pipe(
              v.string(),
              v.description(
                'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
              ),
            ),
          }),
        ),
        v.union([v.any(), v.any()]),
      ]),
    ),
    include: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    date_created: v.optional(DateFilterSchema),
    metadata: v.optional(MetadataSchema),
    campaign_id: v.optional(CampaignIdSchema),
    status: v.optional(StatusSchema),
    color: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    scheduled: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    send_date: v.optional(SendDateSchema),
    mail_type: v.optional(MailTypeSchema),
    sort_by: v.optional(
      v.intersect([
        v.partial(
          v.object({
            date_created: v.picklist(['asc', 'desc']),
            send_date: v.picklist(['asc', 'desc']),
          }),
        ),
        v.union([v.any(), v.any()]),
      ]),
    ),
  }),
  response: v.intersect([
    ListSchema,
    v.partial(v.object({ data: v.pipe(v.array(LetterSchema), v.description('list of letters')) })),
  ]),
})

export const postLettersHandler = defineHandler({
  query: v.partial(
    v.object({
      idempotency_key: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(256)),
        v.metadata({ examples: ['026e7634-24d7-486c-a0bb-4a17fd0eebc5'] }),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.pipe(v.string(), v.maxCodePoints(256)),
        v.metadata({ examples: ['026e7634-24d7-486c-a0bb-4a17fd0eebc5'] }),
      ),
      'lob-version': v.pipe(
        v.pipe(v.string(), v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)),
        v.metadata({ examples: ['2024-01-01'] }),
      ),
    }),
  ),
  form: v.intersect([
    InputToSchema,
    InputFromSchema,
    v.partial(
      v.object({
        description: ResourceDescriptionSchema,
        metadata: MetadataSchema,
        mail_type: MailTypeSchema,
        merge_variables: v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(v.object({})),
          ),
          v.description(
            'You can input a merge variable payload object to your template or QR code redirect URLs to render dynamic content. For example, if you have a template like: `{{variable_name}}`, pass in `{"variable_name": "Harry"}` to render `Harry`. `merge_variables` must be an object. Any type of value is accepted as long as the object is valid JSON; you can use `strings`, `numbers`, `booleans`, `arrays`, `objects`, or `null`. The max length of the object is 25,000 characters. If you call `JSON.stringify` on your object, it can be no longer than 25,000 characters. Your variable names cannot contain any whitespace or any of the following special characters: `!`, `"`, `#`, `%`, `&`, `\'`, `(`, `)`, `*`, `+`, `,`, `/`, `;`, `<`, `=`, `>`, `@`, `[`, `\\`, `]`, `^`, `` ` ``, `{`, `|`, `}`, `~`. More instructions can be found in <a href="https://help.lob.com/print-and-mail/designing-mail-creatives/dynamic-personalization#using-html-and-merge-variables-10" target="_blank">our guide to using html and merge variables</a>. Depending on your <a href="https://dashboard.lob.com/#/settings/account" target="_blank">Merge Variable strictness</a> setting, if you define variables in your HTML but do not pass them here, you will either receive an error or the variable will render as an empty string. These settings only apply on HTML templates and not on QR code redirect URLs.',
          ),
        ),
        send_date: SendDateSchema,
        print_speed: PrintSpeedSchema,
      }),
    ),
    v.pipe(
      v.looseObject({
        file: LtrFileSchema,
        extra_service: v.optional(ExtraServiceSchema),
        cards: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(CardIdSchema),
                  v.minLength(0),
                  v.maxLength(1),
                ),
              ),
            ),
            v.description(
              'A single-element array containing an existing card id in a string format. See [cards](#tag/Cards) for more information. Not available for `us_legal` letter size.',
            ),
          ),
        ),
        mail_type: v.optional(MailTypeSchema),
        color: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'Set this key to `true` if you would like to print in color. Set to `false` if you would like to print in black and white.',
            ),
          ),
          false,
        ),
        double_sided: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
          v.description(
            'Set this attribute to `true` for double sided printing, or `false` for for single sided printing. Defaults to `true`.',
          ),
        ),
        address_placement: v.optional(AddressPlacementSchema),
        return_envelope: v.pipe(
          v.optional(
            v.union([
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.string(),
            ]),
            'false',
          ),
          v.description(
            'Indicates if a return envelope is requested for the letter. The value corresponding to this field is by default a boolean. But if the account is signed up for custom return envelopes, the value is of type string and is `no_9_single_window` for a standard return envelope and a custom `return_envelope_id` for non-standard return envelopes.\n\nTo include a return envelope with your letter, set to `true` and specify the `perforated_page`. See <a href="https://www.lob.com/pricing/print-mail#compare" target="_blank">pricing</a> for extra costs incurred.',
          ),
        ),
        perforated_page: v.optional(
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
              ),
            ),
            v.description(
              'Required if `return_envelope` is `true`. The number of the page that should be perforated for use with the return envelope. Must be greater than or equal to `1`. The blank page added by `address_placement=insert_blank_page` will be ignored when considering the perforated page number. To see how perforation will impact your letter design, view our <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/letter_perf_template.pdf" target="_blank">perforation guide</a>.',
            ),
          ),
        ),
        custom_envelope: v.optional(UserProvidedSchema),
        billing_group_id: v.optional(BillingGroupIdSchema),
        qr_code: v.optional(
          v.pipe(
            v.object({
              position: v.pipe(
                v.literal('relative'),
                v.description(
                  "Sets how a QR code is being positioned in the document. Together with this, you should provide one of 'top' or 'bottom', and one of 'left' or 'right'.",
                ),
              ),
              top: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                  v.description(
                    'Vertical distance (in inches) to place QR code from the top. Only allowed if "bottom" isn\'t provided.',
                  ),
                ),
              ),
              right: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                  v.description(
                    'Horizontal distance (in inches) to place QR code from the right. Only allowed if "left" isn\'t provided.',
                  ),
                ),
              ),
              left: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                  v.description(
                    'Horizontal distance (in inches) to place QR code from the left. Only allowed if "right" isn\'t provided.',
                  ),
                ),
              ),
              bottom: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                  v.description(
                    'Vertical distance (in inches) to place QR code from the bottom. Only allowed if "top" isn\'t provided.',
                  ),
                ),
              ),
              redirect_url: v.pipe(
                v.string(),
                v.description(
                  'The url to redirect the user when a QR code is scanned. The URL can be a literal URL, a template URL containing merge variables, or consist entirely of merge variables. For example, `https://www.example.com` or `https://www.example.com?q={{name}}` or `{{name}}`, respectively. When a merge variable exists in the URL, it is replaced with data from merge_variables. If the variable does not exist, then nothing with be replaced and the destination URL will be the same as the input URL. More details on merge variables can be found in <a href="https://help.lob.com/print-and-mail/designing-mail-creatives/adding-qr-codes#destination-url-and-redirects" target="_blank">our help center</a>.',
                ),
              ),
              width: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  v.metadata({ type: 'number' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.finite(),
                ),
                v.description(
                  'The size (in inches) of the QR code with a minimum of 1 inch. All QR codes are generated as a square.',
                ),
              ),
              pages: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'Specify the pages where the QR code should be stamped in a comma separated format. Your QR code can be printed in the same position on multiple pages. For postcards, the values should either be "front", "back" (for either front or back) or "front,back" (for the QR code to be printed on both sides). For self-mailers and snap packs, the values should either be "inside", "outside" (for either inside or outside) or "inside,outside" (for the QR code to be printed on both sides). For letters and booklets, the values can be specific page numbers ("1", "3"), page number ranges such as "1-3", or a comma separated combination of both ("1,3,5-7").',
                  ),
                ),
              ),
              logo: v.optional(
                v.pipe(
                  v.partial(
                    v.object({
                      url: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^https:\/\/[-a-zA-Z0-9@:%._+~#=\/]{1,256}.(png|jpe?g)$/),
                        ),
                        v.description(
                          'The public URL of the logo image to be retrieved and placed over the center of the QR code.',
                        ),
                      ),
                    }),
                  ),
                  v.description(
                    'Allows specifying a logo to be placed over the center of the QR code.  Logos must be in PNG or JPEG format and have a maximum file size of 1 MB.',
                  ),
                ),
              ),
              style: v.optional(
                v.pipe(
                  v.partial(
                    v.object({
                      background_color: v.pipe(
                        v.pipe(v.string(), v.regex(/^#[A-Fa-f0-9]{6}$/)),
                        v.description(
                          'The background color of the QR code in hexadecimal format. For example, `#000000` is black and `#FFFFFF` is white.',
                        ),
                      ),
                      foreground_color: v.pipe(
                        v.pipe(v.string(), v.regex(/^#[A-Fa-f0-9]{6}$/)),
                        v.description(
                          'The foreground color of the QR code in hexadecimal format. For example, `#000000` is black and `#FFFFFF` is white.',
                        ),
                      ),
                    }),
                  ),
                  v.description('Customizes the appearance of the QR code.'),
                ),
              ),
            }),
            v.description(
              'Customize and place a QR code on the creative at the required position.',
            ),
          ),
        ),
        use_type: LtrUseTypeSchema,
        service_request_number: v.optional(ServiceRequestNumberSchema),
        fsc: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description(
            'This is in beta. Contact support@lob.com or your account contact to learn more. Not available for `A4` and `us_legal` letter size.',
          ),
        ),
        size: v.optional(LtrSizeSchema),
        print_speed: v.optional(PrintSpeedSchema),
      }),
      v.check((input) => ['to', 'from'].every((key) => key in input)),
    ),
  ]),
  json: LetterEditableSchema,
})

export const getPostcardsPscIdHandler = defineHandler({ param: v.object({ psc_id: PscIdSchema }) })

export const deletePostcardsPscIdHandler = defineHandler({
  param: v.object({ psc_id: PscIdSchema }),
  response: PostcardDeletionSchema,
})

export const getPostcardsHandler = defineHandler({
  query: v.object({
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '10',
      ),
      v.metadata({ examples: [10], default: 10 }),
    ),
    'before/after': v.optional(
      v.intersect([
        v.partial(
          v.object({
            before: v.pipe(
              v.string(),
              v.description(
                'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
              ),
            ),
            after: v.pipe(
              v.string(),
              v.description(
                'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
              ),
            ),
          }),
        ),
        v.union([v.any(), v.any()]),
      ]),
    ),
    include: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    date_created: v.optional(DateFilterSchema),
    metadata: v.optional(MetadataSchema),
    campaign_id: v.optional(CampaignIdSchema),
    status: v.optional(StatusSchema),
    size: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(PostcardSizeSchema),
      ),
    ),
    scheduled: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    send_date: v.optional(SendDateSchema),
    mail_type: v.optional(MailTypeSchema),
    sort_by: v.optional(
      v.intersect([
        v.partial(
          v.object({
            date_created: v.picklist(['asc', 'desc']),
            send_date: v.picklist(['asc', 'desc']),
          }),
        ),
        v.union([v.any(), v.any()]),
      ]),
    ),
  }),
  response: v.intersect([
    ListSchema,
    v.partial(
      v.object({ data: v.pipe(v.array(PostcardSchema), v.description('list of postcards')) }),
    ),
  ]),
})

export const postPostcardsHandler = defineHandler({
  query: v.partial(
    v.object({
      idempotency_key: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(256)),
        v.metadata({ examples: ['026e7634-24d7-486c-a0bb-4a17fd0eebc5'] }),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.pipe(v.string(), v.maxCodePoints(256)),
        v.metadata({ examples: ['026e7634-24d7-486c-a0bb-4a17fd0eebc5'] }),
      ),
    }),
  ),
  form: v.intersect([
    v.intersect([
      v.partial(
        v.object({
          description: ResourceDescriptionSchema,
          metadata: MetadataSchema,
          mail_type: MailTypeSchema,
          merge_variables: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(v.object({})),
            ),
            v.description(
              'You can input a merge variable payload object to your template or QR code redirect URLs to render dynamic content. For example, if you have a template like: `{{variable_name}}`, pass in `{"variable_name": "Harry"}` to render `Harry`. `merge_variables` must be an object. Any type of value is accepted as long as the object is valid JSON; you can use `strings`, `numbers`, `booleans`, `arrays`, `objects`, or `null`. The max length of the object is 25,000 characters. If you call `JSON.stringify` on your object, it can be no longer than 25,000 characters. Your variable names cannot contain any whitespace or any of the following special characters: `!`, `"`, `#`, `%`, `&`, `\'`, `(`, `)`, `*`, `+`, `,`, `/`, `;`, `<`, `=`, `>`, `@`, `[`, `\\`, `]`, `^`, `` ` ``, `{`, `|`, `}`, `~`. More instructions can be found in <a href="https://help.lob.com/print-and-mail/designing-mail-creatives/dynamic-personalization#using-html-and-merge-variables-10" target="_blank">our guide to using html and merge variables</a>. Depending on your <a href="https://dashboard.lob.com/#/settings/account" target="_blank">Merge Variable strictness</a> setting, if you define variables in your HTML but do not pass them here, you will either receive an error or the variable will render as an empty string. These settings only apply on HTML templates and not on QR code redirect URLs.',
            ),
          ),
          send_date: SendDateSchema,
          print_speed: PrintSpeedSchema,
        }),
      ),
      v.partial(v.object({ size: PostcardSizeSchema })),
    ]),
    InputToSchema,
    InputFromUsSchema,
    v.pipe(
      v.looseObject({
        front: PscFrontSchema,
        back: PscBackSchema,
        billing_group_id: v.optional(BillingGroupIdSchema),
        qr_code: v.optional(
          v.pipe(
            v.object({
              position: v.pipe(
                v.literal('relative'),
                v.description(
                  "Sets how a QR code is being positioned in the document. Together with this, you should provide one of 'top' or 'bottom', and one of 'left' or 'right'.",
                ),
              ),
              top: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                  v.description(
                    'Vertical distance (in inches) to place QR code from the top. Only allowed if "bottom" isn\'t provided.',
                  ),
                ),
              ),
              right: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                  v.description(
                    'Horizontal distance (in inches) to place QR code from the right. Only allowed if "left" isn\'t provided.',
                  ),
                ),
              ),
              left: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                  v.description(
                    'Horizontal distance (in inches) to place QR code from the left. Only allowed if "right" isn\'t provided.',
                  ),
                ),
              ),
              bottom: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                  v.description(
                    'Vertical distance (in inches) to place QR code from the bottom. Only allowed if "top" isn\'t provided.',
                  ),
                ),
              ),
              redirect_url: v.pipe(
                v.string(),
                v.description(
                  'The url to redirect the user when a QR code is scanned. The URL can be a literal URL, a template URL containing merge variables, or consist entirely of merge variables. For example, `https://www.example.com` or `https://www.example.com?q={{name}}` or `{{name}}`, respectively. When a merge variable exists in the URL, it is replaced with data from merge_variables. If the variable does not exist, then nothing with be replaced and the destination URL will be the same as the input URL. More details on merge variables can be found in <a href="https://help.lob.com/print-and-mail/designing-mail-creatives/adding-qr-codes#destination-url-and-redirects" target="_blank">our help center</a>.',
                ),
              ),
              width: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  v.metadata({ type: 'number' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.finite(),
                ),
                v.description(
                  'The size (in inches) of the QR code with a minimum of 1 inch. All QR codes are generated as a square.',
                ),
              ),
              pages: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'Specify the pages where the QR code should be stamped in a comma separated format. Your QR code can be printed in the same position on multiple pages. For postcards, the values should either be "front", "back" (for either front or back) or "front,back" (for the QR code to be printed on both sides). For self-mailers and snap packs, the values should either be "inside", "outside" (for either inside or outside) or "inside,outside" (for the QR code to be printed on both sides). For letters and booklets, the values can be specific page numbers ("1", "3"), page number ranges such as "1-3", or a comma separated combination of both ("1,3,5-7").',
                  ),
                ),
              ),
              logo: v.optional(
                v.pipe(
                  v.partial(
                    v.object({
                      url: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^https:\/\/[-a-zA-Z0-9@:%._+~#=\/]{1,256}.(png|jpe?g)$/),
                        ),
                        v.description(
                          'The public URL of the logo image to be retrieved and placed over the center of the QR code.',
                        ),
                      ),
                    }),
                  ),
                  v.description(
                    'Allows specifying a logo to be placed over the center of the QR code.  Logos must be in PNG or JPEG format and have a maximum file size of 1 MB.',
                  ),
                ),
              ),
              style: v.optional(
                v.pipe(
                  v.partial(
                    v.object({
                      background_color: v.pipe(
                        v.pipe(v.string(), v.regex(/^#[A-Fa-f0-9]{6}$/)),
                        v.description(
                          'The background color of the QR code in hexadecimal format. For example, `#000000` is black and `#FFFFFF` is white.',
                        ),
                      ),
                      foreground_color: v.pipe(
                        v.pipe(v.string(), v.regex(/^#[A-Fa-f0-9]{6}$/)),
                        v.description(
                          'The foreground color of the QR code in hexadecimal format. For example, `#000000` is black and `#FFFFFF` is white.',
                        ),
                      ),
                    }),
                  ),
                  v.description('Customizes the appearance of the QR code.'),
                ),
              ),
            }),
            v.description(
              'Customize and place a QR code on the creative at the required position.',
            ),
          ),
        ),
        use_type: PscUseTypeSchema,
        service_request_number: v.optional(ServiceRequestNumberSchema),
        fsc: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description(
            'This is in beta. Contact support@lob.com or your account contact to learn more. Not available for `4x6` or `A5` postcard sizes.',
          ),
        ),
        print_speed: v.optional(PrintSpeedSchema),
      }),
      v.check((input) => ['to'].every((key) => key in input)),
    ),
  ]),
  json: PostcardEditableSchema,
})

export const getQrCodeAnalyticsHandler = defineHandler({
  query: v.object({
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '10',
      ),
      v.metadata({ examples: [10], default: 10 }),
    ),
    offset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    include: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    date_created: v.optional(DateFilterSchema),
    scanned: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    resource_ids: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.any()),
        v.maxLength(100),
      ),
      [],
    ),
  }),
})

export const getDomainsDomainIdHandler = defineHandler({
  param: v.object({ domain_id: v.string() }),
  response: DomainResponseSchema,
})

export const deleteDomainsDomainIdHandler = defineHandler({
  param: v.object({ domain_id: v.string() }),
  response: DomainDeleteSchema,
})

export const getDomainsHandler = defineHandler({
  query: v.object({
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '10',
      ),
      v.metadata({ examples: [10], default: 10 }),
    ),
    'before/after': v.optional(
      v.intersect([
        v.partial(
          v.object({
            before: v.pipe(
              v.string(),
              v.description(
                'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
              ),
            ),
            after: v.pipe(
              v.string(),
              v.description(
                'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
              ),
            ),
          }),
        ),
        v.union([v.any(), v.any()]),
      ]),
    ),
    status: v.optional(v.picklist(['configured', 'not_configured'])),
  }),
  response: DomainsResponseSchema,
})

export const postDomainsHandler = defineHandler({
  form: DomainsSchema,
  json: DomainsSchema,
  response: DomainResponseSchema,
})

export const getLinksLinkIdHandler = defineHandler({
  param: v.object({ link_id: v.string() }),
  response: LinkResponseSchema,
})

export const deleteLinksLinkIdHandler = defineHandler({
  param: v.object({ link_id: v.string() }),
  response: LinkDeleteResponseSchema,
})

export const patchLinksLinkIdHandler = defineHandler({
  param: v.object({ link_id: v.string() }),
  form: LinkUpdateSchema,
  json: LinkUpdateSchema,
  response: LinkResponseSchema,
})

export const getLinksHandler = defineHandler({
  query: v.object({
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '10',
      ),
      v.metadata({ examples: [10], default: 10 }),
    ),
    'before/after': v.optional(
      v.intersect([
        v.partial(
          v.object({
            before: v.pipe(
              v.string(),
              v.description(
                'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
              ),
            ),
            after: v.pipe(
              v.string(),
              v.description(
                'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
              ),
            ),
          }),
        ),
        v.union([v.any(), v.any()]),
      ]),
    ),
    campaign_id: v.optional(CampaignIdSchema),
    domain_id: v.optional(v.pipe(v.string(), v.regex(/^(dom)_[a-zA-Z0-9]+$/))),
  }),
  response: LinksResponseSchema,
})

export const postLinksHandler = defineHandler({
  form: LinkSingleSchema,
  json: LinkSingleSchema,
  response: LinkResponseSchema,
})

export const getResourceProofsResPrfIdHandler = defineHandler({
  param: v.object({ res_prf_id: ResPrfIdSchema }),
})

export const patchResourceProofsResPrfIdHandler = defineHandler({
  param: v.object({ res_prf_id: ResPrfIdSchema }),
  json: ResourceProofUpdatableSchema,
})

export const postResourceProofsHandler = defineHandler({ json: ResourceProofEditableSchema })

export const getSelfMailersSfmIdHandler = defineHandler({
  param: v.object({ sfm_id: SfmIdSchema }),
})

export const deleteSelfMailersSfmIdHandler = defineHandler({
  param: v.object({ sfm_id: SfmIdSchema }),
  response: SelfMailerDeletionSchema,
})

export const getSelfMailersHandler = defineHandler({
  query: v.object({
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '10',
      ),
      v.metadata({ examples: [10], default: 10 }),
    ),
    'before/after': v.optional(
      v.intersect([
        v.partial(
          v.object({
            before: v.pipe(
              v.string(),
              v.description(
                'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
              ),
            ),
            after: v.pipe(
              v.string(),
              v.description(
                'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
              ),
            ),
          }),
        ),
        v.union([v.any(), v.any()]),
      ]),
    ),
    include: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    date_created: v.optional(DateFilterSchema),
    metadata: v.optional(MetadataSchema),
    size: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(SelfMailerSizeSchema),
      ),
    ),
    scheduled: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    send_date: v.optional(SendDateSchema),
    mail_type: v.optional(MailTypeSchema),
    sort_by: v.optional(
      v.intersect([
        v.partial(
          v.object({
            date_created: v.picklist(['asc', 'desc']),
            send_date: v.picklist(['asc', 'desc']),
          }),
        ),
        v.union([v.any(), v.any()]),
      ]),
    ),
    campaign_id: v.optional(CampaignIdSchema),
    status: v.optional(StatusSchema),
  }),
  response: v.intersect([
    ListSchema,
    v.partial(
      v.object({ data: v.pipe(v.array(SelfMailerSchema), v.description('list of self_mailers')) }),
    ),
  ]),
})

export const postSelfMailersHandler = defineHandler({
  query: v.partial(
    v.object({
      idempotency_key: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(256)),
        v.metadata({ examples: ['026e7634-24d7-486c-a0bb-4a17fd0eebc5'] }),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.pipe(v.string(), v.maxCodePoints(256)),
        v.metadata({ examples: ['026e7634-24d7-486c-a0bb-4a17fd0eebc5'] }),
      ),
    }),
  ),
  form: v.intersect([
    v.intersect([
      v.partial(
        v.object({
          description: ResourceDescriptionSchema,
          metadata: MetadataSchema,
          mail_type: MailTypeSchema,
          merge_variables: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(v.object({})),
            ),
            v.description(
              'You can input a merge variable payload object to your template or QR code redirect URLs to render dynamic content. For example, if you have a template like: `{{variable_name}}`, pass in `{"variable_name": "Harry"}` to render `Harry`. `merge_variables` must be an object. Any type of value is accepted as long as the object is valid JSON; you can use `strings`, `numbers`, `booleans`, `arrays`, `objects`, or `null`. The max length of the object is 25,000 characters. If you call `JSON.stringify` on your object, it can be no longer than 25,000 characters. Your variable names cannot contain any whitespace or any of the following special characters: `!`, `"`, `#`, `%`, `&`, `\'`, `(`, `)`, `*`, `+`, `,`, `/`, `;`, `<`, `=`, `>`, `@`, `[`, `\\`, `]`, `^`, `` ` ``, `{`, `|`, `}`, `~`. More instructions can be found in <a href="https://help.lob.com/print-and-mail/designing-mail-creatives/dynamic-personalization#using-html-and-merge-variables-10" target="_blank">our guide to using html and merge variables</a>. Depending on your <a href="https://dashboard.lob.com/#/settings/account" target="_blank">Merge Variable strictness</a> setting, if you define variables in your HTML but do not pass them here, you will either receive an error or the variable will render as an empty string. These settings only apply on HTML templates and not on QR code redirect URLs.',
            ),
          ),
          send_date: SendDateSchema,
          print_speed: PrintSpeedSchema,
        }),
      ),
      v.partial(v.object({ size: SelfMailerSizeSchema })),
    ]),
    InputToSchema,
    InputFromUsSchema,
    v.pipe(
      v.looseObject({
        inside: v.pipe(
          v.union([HtmlStringSchema, TmplIdSchema, RemoteFileUrlSchema, LocalFilePathSchema]),
          v.description(
            'The artwork to use as the inside of your self mailer.\n\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- PDF, PNG, and JPGs must be sized at 6"x18" at 300 DPI, while supplied HTML will be rendered to the specified `size`.\n- Be sure to leave room for address and postage information by following the templates provided here:\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/self_mailers/6x18_sfm_bifold_template.pdf" target="_blank">6x18 bifold template</a>\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/self_mailers/12x9_sfm_bifold_template.pdf" target="_blank">12x9 bifold template</a>\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/self_mailers/17_75x9_trifold_sfm_template.pdf" target="_blank">17.75x9 trifold template</a>\n\n\nSee [here](#section/HTML-Examples) for HTML examples.\n',
          ),
        ),
        outside: v.pipe(
          v.union([HtmlStringSchema, TmplIdSchema, RemoteFileUrlSchema, LocalFilePathSchema]),
          v.description(
            'The artwork to use as the outside of your self mailer.\n\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- PDF, PNG, and JPGs must be sized at 6"x18" at 300 DPI, while supplied HTML will be rendered to the specified `size`.\n\nSee [here](#section/HTML-Examples) for HTML examples.\n',
          ),
        ),
        billing_group_id: v.optional(BillingGroupIdSchema),
        qr_code: v.optional(
          v.pipe(
            v.object({
              position: v.pipe(
                v.literal('relative'),
                v.description(
                  "Sets how a QR code is being positioned in the document. Together with this, you should provide one of 'top' or 'bottom', and one of 'left' or 'right'.",
                ),
              ),
              top: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                  v.description(
                    'Vertical distance (in inches) to place QR code from the top. Only allowed if "bottom" isn\'t provided.',
                  ),
                ),
              ),
              right: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                  v.description(
                    'Horizontal distance (in inches) to place QR code from the right. Only allowed if "left" isn\'t provided.',
                  ),
                ),
              ),
              left: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                  v.description(
                    'Horizontal distance (in inches) to place QR code from the left. Only allowed if "right" isn\'t provided.',
                  ),
                ),
              ),
              bottom: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                  v.description(
                    'Vertical distance (in inches) to place QR code from the bottom. Only allowed if "top" isn\'t provided.',
                  ),
                ),
              ),
              redirect_url: v.pipe(
                v.string(),
                v.description(
                  'The url to redirect the user when a QR code is scanned. The URL can be a literal URL, a template URL containing merge variables, or consist entirely of merge variables. For example, `https://www.example.com` or `https://www.example.com?q={{name}}` or `{{name}}`, respectively. When a merge variable exists in the URL, it is replaced with data from merge_variables. If the variable does not exist, then nothing with be replaced and the destination URL will be the same as the input URL. More details on merge variables can be found in <a href="https://help.lob.com/print-and-mail/designing-mail-creatives/adding-qr-codes#destination-url-and-redirects" target="_blank">our help center</a>.',
                ),
              ),
              width: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  v.metadata({ type: 'number' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.finite(),
                ),
                v.description(
                  'The size (in inches) of the QR code with a minimum of 1 inch. All QR codes are generated as a square.',
                ),
              ),
              pages: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'Specify the pages where the QR code should be stamped in a comma separated format. Your QR code can be printed in the same position on multiple pages. For postcards, the values should either be "front", "back" (for either front or back) or "front,back" (for the QR code to be printed on both sides). For self-mailers and snap packs, the values should either be "inside", "outside" (for either inside or outside) or "inside,outside" (for the QR code to be printed on both sides). For letters and booklets, the values can be specific page numbers ("1", "3"), page number ranges such as "1-3", or a comma separated combination of both ("1,3,5-7").',
                  ),
                ),
              ),
              logo: v.optional(
                v.pipe(
                  v.partial(
                    v.object({
                      url: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^https:\/\/[-a-zA-Z0-9@:%._+~#=\/]{1,256}.(png|jpe?g)$/),
                        ),
                        v.description(
                          'The public URL of the logo image to be retrieved and placed over the center of the QR code.',
                        ),
                      ),
                    }),
                  ),
                  v.description(
                    'Allows specifying a logo to be placed over the center of the QR code.  Logos must be in PNG or JPEG format and have a maximum file size of 1 MB.',
                  ),
                ),
              ),
              style: v.optional(
                v.pipe(
                  v.partial(
                    v.object({
                      background_color: v.pipe(
                        v.pipe(v.string(), v.regex(/^#[A-Fa-f0-9]{6}$/)),
                        v.description(
                          'The background color of the QR code in hexadecimal format. For example, `#000000` is black and `#FFFFFF` is white.',
                        ),
                      ),
                      foreground_color: v.pipe(
                        v.pipe(v.string(), v.regex(/^#[A-Fa-f0-9]{6}$/)),
                        v.description(
                          'The foreground color of the QR code in hexadecimal format. For example, `#000000` is black and `#FFFFFF` is white.',
                        ),
                      ),
                    }),
                  ),
                  v.description('Customizes the appearance of the QR code.'),
                ),
              ),
            }),
            v.description(
              'Customize and place a QR code on the creative at the required position.',
            ),
          ),
        ),
        use_type: SfmUseTypeSchema,
        service_request_number: v.optional(ServiceRequestNumberSchema),
        fsc: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description(
            'This is in beta. Contact support@lob.com or your account contact to learn more. Not available for `11x9_bifold` self-mailer size.',
          ),
        ),
        print_speed: v.optional(PrintSpeedSchema),
      }),
      v.check((input) => ['to'].every((key) => key in input)),
    ),
  ]),
  json: SelfMailerEditableSchema,
})

export const getSnapPacksSnapPackIdHandler = defineHandler({
  param: v.object({ snap_pack_id: SnapPackIdSchema }),
})

export const deleteSnapPacksSnapPackIdHandler = defineHandler({
  param: v.object({ snap_pack_id: SnapPackIdSchema }),
  response: SnapPackDeletionSchema,
})

export const getSnapPacksHandler = defineHandler({
  query: v.object({
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '10',
      ),
      v.metadata({ examples: [10], default: 10 }),
    ),
    'before/after': v.optional(
      v.intersect([
        v.partial(
          v.object({
            before: v.pipe(
              v.string(),
              v.description(
                'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
              ),
            ),
            after: v.pipe(
              v.string(),
              v.description(
                'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
              ),
            ),
          }),
        ),
        v.union([v.any(), v.any()]),
      ]),
    ),
    include: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    date_created: v.optional(DateFilterSchema),
    metadata: v.optional(MetadataSchema),
    send_date: v.optional(SendDateSchema),
    mail_type: v.optional(MailTypeSchema),
    sort_by: v.optional(
      v.intersect([
        v.partial(
          v.object({
            date_created: v.picklist(['asc', 'desc']),
            send_date: v.picklist(['asc', 'desc']),
          }),
        ),
        v.union([v.any(), v.any()]),
      ]),
    ),
    campaign_id: v.optional(CampaignIdSchema),
    status: v.optional(StatusSchema),
  }),
  response: v.intersect([
    ListSchema,
    v.partial(
      v.object({ data: v.pipe(v.array(SnapPackSchema), v.description('list of snap_packs')) }),
    ),
  ]),
})

export const postSnapPacksHandler = defineHandler({
  query: v.partial(
    v.object({
      idempotency_key: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(256)),
        v.metadata({ examples: ['026e7634-24d7-486c-a0bb-4a17fd0eebc5'] }),
      ),
    }),
  ),
  header: v.partial(
    v.object({
      'idempotency-key': v.pipe(
        v.pipe(v.string(), v.maxCodePoints(256)),
        v.metadata({ examples: ['026e7634-24d7-486c-a0bb-4a17fd0eebc5'] }),
      ),
    }),
  ),
  form: v.intersect([
    v.intersect([
      v.partial(
        v.object({
          description: ResourceDescriptionSchema,
          metadata: MetadataSchema,
          mail_type: MailTypeSchema,
          merge_variables: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(v.object({})),
            ),
            v.description(
              'You can input a merge variable payload object to your template or QR code redirect URLs to render dynamic content. For example, if you have a template like: `{{variable_name}}`, pass in `{"variable_name": "Harry"}` to render `Harry`. `merge_variables` must be an object. Any type of value is accepted as long as the object is valid JSON; you can use `strings`, `numbers`, `booleans`, `arrays`, `objects`, or `null`. The max length of the object is 25,000 characters. If you call `JSON.stringify` on your object, it can be no longer than 25,000 characters. Your variable names cannot contain any whitespace or any of the following special characters: `!`, `"`, `#`, `%`, `&`, `\'`, `(`, `)`, `*`, `+`, `,`, `/`, `;`, `<`, `=`, `>`, `@`, `[`, `\\`, `]`, `^`, `` ` ``, `{`, `|`, `}`, `~`. More instructions can be found in <a href="https://help.lob.com/print-and-mail/designing-mail-creatives/dynamic-personalization#using-html-and-merge-variables-10" target="_blank">our guide to using html and merge variables</a>. Depending on your <a href="https://dashboard.lob.com/#/settings/account" target="_blank">Merge Variable strictness</a> setting, if you define variables in your HTML but do not pass them here, you will either receive an error or the variable will render as an empty string. These settings only apply on HTML templates and not on QR code redirect URLs.',
            ),
          ),
          send_date: SendDateSchema,
          print_speed: PrintSpeedSchema,
        }),
      ),
      v.partial(v.object({ size: SnapPackSizeSchema })),
    ]),
    InputToSchema,
    InputFromUsSchema,
    v.pipe(
      v.looseObject({
        inside: v.pipe(
          v.union([HtmlStringSchema, TmplIdSchema, RemoteFileUrlSchema, LocalFilePathSchema]),
          v.description(
            'The artwork to use as the inside of your snap pack.\n\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- PDF, PNG, and JPGs must be sized at 8.5"x11" at 300 DPI, while supplied HTML will be rendered to the specified `size`.\n- Be sure to leave room for address and postage information by following the template provided here:\n  - <a href="https://s3.us-west-2.amazonaws.com/public.lob.com/assets/8.5x11_Snappack_template_address.pdf" target="_blank">8.5x11 snap pack template</a>\n\n\nSee [here](#section/HTML-Examples) for HTML examples.\n',
          ),
        ),
        outside: v.pipe(
          v.union([HtmlStringSchema, TmplIdSchema, RemoteFileUrlSchema, LocalFilePathSchema]),
          v.description(
            'The artwork to use as the outside of your snap pack.\n\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- PDF, PNG, and JPGs must be sized at 6"x18" at 300 DPI, while supplied HTML will be rendered to the specified `size`.\n\nSee [here](#section/HTML-Examples) for HTML examples.\n',
          ),
        ),
        billing_group_id: v.optional(BillingGroupIdSchema),
        use_type: SnapPackUseTypeSchema,
        color: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'Set this key to `true` if you would like to print in color. Set to `false` if you would like to print in black and white.',
            ),
          ),
          false,
        ),
        qr_code: v.optional(
          v.pipe(
            v.object({
              position: v.pipe(
                v.literal('relative'),
                v.description(
                  "Sets how a QR code is being positioned in the document. Together with this, you should provide one of 'top' or 'bottom', and one of 'left' or 'right'.",
                ),
              ),
              top: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                  v.description(
                    'Vertical distance (in inches) to place QR code from the top. Only allowed if "bottom" isn\'t provided.',
                  ),
                ),
              ),
              right: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                  v.description(
                    'Horizontal distance (in inches) to place QR code from the right. Only allowed if "left" isn\'t provided.',
                  ),
                ),
              ),
              left: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                  v.description(
                    'Horizontal distance (in inches) to place QR code from the left. Only allowed if "right" isn\'t provided.',
                  ),
                ),
              ),
              bottom: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                  ),
                  v.description(
                    'Vertical distance (in inches) to place QR code from the bottom. Only allowed if "top" isn\'t provided.',
                  ),
                ),
              ),
              redirect_url: v.pipe(
                v.string(),
                v.description(
                  'The url to redirect the user when a QR code is scanned. The URL can be a literal URL, a template URL containing merge variables, or consist entirely of merge variables. For example, `https://www.example.com` or `https://www.example.com?q={{name}}` or `{{name}}`, respectively. When a merge variable exists in the URL, it is replaced with data from merge_variables. If the variable does not exist, then nothing with be replaced and the destination URL will be the same as the input URL. More details on merge variables can be found in <a href="https://help.lob.com/print-and-mail/designing-mail-creatives/adding-qr-codes#destination-url-and-redirects" target="_blank">our help center</a>.',
                ),
              ),
              width: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  v.metadata({ type: 'number' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.finite(),
                ),
                v.description(
                  'The size (in inches) of the QR code with a minimum of 1 inch. All QR codes are generated as a square.',
                ),
              ),
              pages: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'Specify the pages where the QR code should be stamped in a comma separated format. Your QR code can be printed in the same position on multiple pages. For postcards, the values should either be "front", "back" (for either front or back) or "front,back" (for the QR code to be printed on both sides). For self-mailers and snap packs, the values should either be "inside", "outside" (for either inside or outside) or "inside,outside" (for the QR code to be printed on both sides). For letters and booklets, the values can be specific page numbers ("1", "3"), page number ranges such as "1-3", or a comma separated combination of both ("1,3,5-7").',
                  ),
                ),
              ),
              logo: v.optional(
                v.pipe(
                  v.partial(
                    v.object({
                      url: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^https:\/\/[-a-zA-Z0-9@:%._+~#=\/]{1,256}.(png|jpe?g)$/),
                        ),
                        v.description(
                          'The public URL of the logo image to be retrieved and placed over the center of the QR code.',
                        ),
                      ),
                    }),
                  ),
                  v.description(
                    'Allows specifying a logo to be placed over the center of the QR code.  Logos must be in PNG or JPEG format and have a maximum file size of 1 MB.',
                  ),
                ),
              ),
              style: v.optional(
                v.pipe(
                  v.partial(
                    v.object({
                      background_color: v.pipe(
                        v.pipe(v.string(), v.regex(/^#[A-Fa-f0-9]{6}$/)),
                        v.description(
                          'The background color of the QR code in hexadecimal format. For example, `#000000` is black and `#FFFFFF` is white.',
                        ),
                      ),
                      foreground_color: v.pipe(
                        v.pipe(v.string(), v.regex(/^#[A-Fa-f0-9]{6}$/)),
                        v.description(
                          'The foreground color of the QR code in hexadecimal format. For example, `#000000` is black and `#FFFFFF` is white.',
                        ),
                      ),
                    }),
                  ),
                  v.description('Customizes the appearance of the QR code.'),
                ),
              ),
            }),
            v.description(
              'Customize and place a QR code on the creative at the required position.',
            ),
          ),
        ),
        print_speed: v.optional(PrintSpeedSchema),
      }),
      v.check((input) => ['to'].every((key) => key in input)),
    ),
  ]),
  json: SnapPackEditableSchema,
})

export const getTemplatesTmplIdVersionsVrsnIdHandler = defineHandler({
  param: v.object({ tmpl_id: TmplIdSchema, vrsn_id: VrsnIdSchema }),
})

export const postTemplatesTmplIdVersionsVrsnIdHandler = defineHandler({
  param: v.object({ tmpl_id: TmplIdSchema, vrsn_id: VrsnIdSchema }),
  form: v.partial(
    v.object({
      description: ResourceDescriptionSchema,
      engine: EngineSchema,
      required_vars: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        v.description(
          'An array of required variables to be used in a template. Only available for `handlebars` templates.\n',
        ),
      ),
    }),
  ),
  json: TemplateVersionUpdatableSchema,
})

export const deleteTemplatesTmplIdVersionsVrsnIdHandler = defineHandler({
  param: v.object({ tmpl_id: TmplIdSchema, vrsn_id: VrsnIdSchema }),
  response: TemplateVersionDeletionSchema,
})

export const getTemplatesTmplIdVersionsHandler = defineHandler({
  param: v.object({ tmpl_id: TmplIdSchema }),
  query: v.object({
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '10',
      ),
      v.metadata({ examples: [10], default: 10 }),
    ),
    'before/after': v.optional(
      v.intersect([
        v.partial(
          v.object({
            before: v.pipe(
              v.string(),
              v.description(
                'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
              ),
            ),
            after: v.pipe(
              v.string(),
              v.description(
                'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
              ),
            ),
          }),
        ),
        v.union([v.any(), v.any()]),
      ]),
    ),
    include: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    date_created: v.optional(DateFilterSchema),
  }),
  response: v.intersect([
    ListSchema,
    v.partial(
      v.object({
        data: v.pipe(v.array(TemplateVersionSchema), v.description('list of template versions')),
      }),
    ),
  ]),
})

export const postTemplatesTmplIdVersionsHandler = defineHandler({
  param: v.object({ tmpl_id: TmplIdSchema }),
  form: v.object({
    description: v.optional(ResourceDescriptionSchema),
    html: TemplateHtmlSchema,
    engine: v.optional(EngineSchema),
    required_vars: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        v.description(
          'An array of required variables to be used in a template. Only available for `handlebars` templates.\n',
        ),
      ),
    ),
  }),
  json: TemplateVersionWritableSchema,
})

export const getTemplatesTmplIdHandler = defineHandler({
  param: v.object({ tmpl_id: TmplIdSchema }),
})

export const postTemplatesTmplIdHandler = defineHandler({
  param: v.object({ tmpl_id: TmplIdSchema }),
  form: TemplateUpdateSchema,
  json: TemplateUpdateSchema,
})

export const deleteTemplatesTmplIdHandler = defineHandler({
  param: v.object({ tmpl_id: TmplIdSchema }),
  response: TemplateDeletionSchema,
})

export const getTemplatesHandler = defineHandler({
  query: v.object({
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '10',
      ),
      v.metadata({ examples: [10], default: 10 }),
    ),
    'before/after': v.optional(
      v.intersect([
        v.partial(
          v.object({
            before: v.pipe(
              v.string(),
              v.description(
                'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
              ),
            ),
            after: v.pipe(
              v.string(),
              v.description(
                'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
              ),
            ),
          }),
        ),
        v.union([v.any(), v.any()]),
      ]),
    ),
    include: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    date_created: v.optional(DateFilterSchema),
    metadata: v.optional(MetadataSchema),
  }),
  response: v.intersect([
    ListSchema,
    v.partial(
      v.object({ data: v.pipe(v.array(TemplateSchema), v.description('list of templates')) }),
    ),
  ]),
})

export const postTemplatesHandler = defineHandler({
  form: v.object({
    description: v.optional(ResourceDescriptionSchema),
    html: TemplateHtmlSchema,
    metadata: v.optional(MetadataSchema),
    engine: v.optional(EngineSchema),
    required_vars: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        v.description(
          'An array of required variables to be used in a template. Only available for `handlebars` templates.\n',
        ),
      ),
    ),
  }),
  json: TemplateWritableSchema,
})

export const getUploadsHandler = defineHandler({
  query: v.partial(v.object({ campaignId: CmpIdSchema })),
  response: v.array(UploadSchema),
})

export const postUploadsHandler = defineHandler({ json: UploadWritableSchema })

export const getUploadsUplIdHandler = defineHandler({ param: v.object({ upl_id: UplIdSchema }) })

export const deleteUploadsUplIdHandler = defineHandler({ param: v.object({ upl_id: UplIdSchema }) })

export const patchUploadsUplIdHandler = defineHandler({
  param: v.object({ upl_id: UplIdSchema }),
  json: UploadUpdatableSchema,
})

export const postUploadsUplIdFileHandler = defineHandler({
  param: v.object({ upl_id: UplIdSchema }),
  form: v.partial(v.object({ file: v.file() })),
  response: UploadFileSchema,
})

export const postUploadsUplIdExportsHandler = defineHandler({
  param: v.object({ upl_id: UplIdSchema }),
  json: v.partial(v.object({ type: v.picklist(['all', 'failures', 'successes']) })),
  response: UploadCreateExportSchema,
})

export const getUploadsUplIdReportHandler = defineHandler({
  param: v.object({ upl_id: UplIdSchema }),
  query: v.object({
    status: v.optional(v.picklist(['Validated', 'Failed', 'Processing'])),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '100',
      ),
      v.metadata({ examples: [10], default: 100 }),
    ),
    offset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
  }),
  response: v.pipe(
    v.looseObject({
      data: v.array(
        v.partial(
          v.object({
            rowNumber: v.pipe(
              v.number(),
              v.description('The row number of the csv file containing this data.'),
            ),
            status: v.pipe(
              v.picklist(['Validated', 'Failed', 'Processing']),
              v.description('The processing status of line item.'),
            ),
            errorMessage: v.pipe(
              v.nullable(v.string()),
              v.description(
                'The error message detailing the reason why processing the line item failed.',
              ),
            ),
            mailpieceId: v.pipe(
              v.nullable(v.string()),
              v.description('The mailpiece id created from the line item when it was validated.'),
            ),
            originalData: v.pipe(
              v.object({}),
              v.description(
                'Key-value pairs where each key is the column header and each value is the value of the column for the row.',
              ),
            ),
          }),
        ),
      ),
      next_url: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Url of next page of items in list.')),
      ),
      prev_url: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Url of previous page of items in list.')),
      ),
      count: CountSchema,
      total_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Indicates the total number of records. Provided when the request specifies an "include" query parameter',
        ),
      ),
    }),
    v.check((input) => ['offset'].every((key) => key in input)),
  ),
})

export const getUploadsUplIdExportsExIdHandler = defineHandler({
  param: v.object({ upl_id: UplIdSchema, ex_id: ExIdSchema }),
  response: v.object({
    id: ExIdSchema,
    dateCreated: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('A timestamp in ISO 8601 format of the date the export was created'),
    ),
    dateModified: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('A timestamp in ISO 8601 format of the date the export was last modified'),
    ),
    deleted: v.pipe(
      v.boolean(),
      v.description('Returns as `true` if the resource has been successfully deleted.'),
    ),
    s3Url: v.pipe(v.string(), v.description('The URL for the generated export file.')),
    state: v.pipe(
      v.picklist(['in_progress', 'failed', 'succeeded']),
      v.description(
        'The state of the export file, which can be `in_progress`, `failed` or `succeeded`.',
      ),
    ),
    type: v.pipe(
      v.picklist(['all', 'failures', 'successes']),
      v.description('The export file type, which can be `all`, `failures` or `successes`.'),
    ),
    uploadId: UplIdSchema,
  }),
})

export const postUsAutocompletionsHandler = defineHandler({
  query: v.object({
    case: v.optional(v.picklist(['upper', 'proper']), 'upper'),
    valid_addresses: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        v.union([v.literal(true), v.literal(false)]),
      ),
      'false',
    ),
  }),
  form: v.object({
    address_prefix: v.pipe(
      v.string(),
      v.description('Only accepts numbers and street names in an alphanumeric format.\n'),
    ),
    city: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'An optional city input used to filter suggestions. Case insensitive and does not match partial abbreviations.\n',
        ),
      ),
    ),
    state: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'An optional state input used to filter suggestions. Case insensitive and does not match partial abbreviations.\n',
        ),
      ),
    ),
    zip_code: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'An optional ZIP Code input used to filter suggestions. Matches partial entries.\n',
        ),
      ),
    ),
    geo_ip_sort: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description(
          'If `true`, sort suggestions by proximity to the IP set in the `X-Forwarded-For` header.\n',
        ),
      ),
    ),
  }),
  json: UsAutocompletionsWritableSchema,
  response: UsAutocompletionsSchema,
})

export const postUsReverseGeocodeLookupsHandler = defineHandler({
  query: v.object({
    size: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(50),
        ),
        '5',
      ),
      v.metadata({ examples: [5], default: 5 }),
    ),
  }),
  form: v.object({
    latitude: v.pipe(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: -90, maximum: 90 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.minValue(-90),
            v.maxValue(90),
          ),
        ),
      ),
      v.description(
        'A positive or negative decimal indicating the geographic latitude of the address, specifying the north-to-south position of a location. This should be input with `longitude` to pinpoint locations on a map.\n',
      ),
    ),
    longitude: v.pipe(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: -180, maximum: 180 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.minValue(-180),
            v.maxValue(180),
          ),
        ),
      ),
      v.description(
        'A positive or negative decimal indicating the geographic longitude of the address, specifying the north-to-south position of a location. This should be input with `latitude` to pinpoint locations on a map.\n',
      ),
    ),
  }),
  json: LocationSchema,
  response: ReverseGeocodeSchema,
})

export const postUsVerificationsHandler = defineHandler({
  query: v.object({ case: v.optional(v.picklist(['upper', 'proper']), 'upper') }),
  form: UsVerificationsWritableSchema,
  json: UsVerificationsWritableSchema,
  response: UsVerificationSchema,
})

export const postUsZipLookupsHandler = defineHandler({
  form: Zip5Schema,
  json: Zip5Schema,
  response: ZipSchema,
})
