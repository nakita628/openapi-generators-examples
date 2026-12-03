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

export const AdrIdSchema = Type.String({
  ref: 'adr_id',
  pattern: '^adr_[a-zA-Z0-9]+$',
  description: 'Unique identifier prefixed with `adr_`.',
})

export type AdrId = Static<typeof AdrIdSchema>

export const AddressFieldsUsSchema = Type.Object(
  {
    address_line1: Type.String({
      maxLength: 64,
      description: 'The primary number, street name, and directional information.',
    }),
    address_line2: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 64,
          description: "An optional field containing any information which can't fit into line 1.",
        }),
        Type.Null(),
      ]),
    ),
    address_city: Type.String({ maxLength: 200 }),
    address_state: Type.String({
      pattern: '^[a-zA-Z]{2}$',
      description: '2 letter state short-name code',
    }),
    address_zip: Type.String({
      pattern: '^\\d{5}(-\\d{4})?$',
      description: 'Must follow the ZIP format of `12345` or ZIP+4 format of `12345-1234`.\n',
    }),
  },
  { ref: 'address_fields_us' },
)

export type AddressFieldsUs = Static<typeof AddressFieldsUsSchema>

export const ResourceDescriptionSchema = Type.Union([
  Type.String({
    ref: 'resource_description',
    maxLength: 255,
    description:
      'An internal description that identifies this resource. Must be no longer than 255 characters.\n',
  }),
  Type.Null(),
])

export type ResourceDescription = Static<typeof ResourceDescriptionSchema>

export const CompanySchema = Type.Union([
  Type.String({
    ref: 'company',
    maxLength: 40,
    description:
      'Either `name` or `company` is required, you may also add both. Must be no longer than 40 characters. If both `name` and `company` are provided, they will be printed on two separate lines above the rest of the address. This field can be used for any secondary recipient information which is not part of the actual mailing address (Company Name, Department, Attention Line, etc).\n',
  }),
  Type.Null(),
])

export type Company = Static<typeof CompanySchema>

export const MetadataSchema = Type.Record(Type.String(), Type.String(), {
  ref: 'metadata',
  description:
    'Use metadata to store custom information for tagging and labeling back to your internal systems. Must be an object with up to 20 key-value pairs. Keys must be at most 40 characters and values must be at most 500 characters. Neither can contain the characters `"` and `\\`. i.e. \'{"customer_id" : "NEWYORK2015"}\' Nested objects are not supported.  See [Metadata](#section/Metadata) for more information.',
})

export type Metadata = Static<typeof MetadataSchema>

export const AddressEditableUsSchema = Type.Intersect(
  [AddressFieldsUsSchema, Type.Union([Type.Any(), Type.Any()])],
  { ref: 'address_editable_us' },
)

export type AddressEditableUs = Static<typeof AddressEditableUsSchema>

export const InlineAddressUsSchema = Type.Intersect(
  [
    AddressEditableUsSchema,
    Type.Object(
      {},
      { required: ['address_line1', 'address_city', 'address_state', 'address_zip'] },
    ),
  ],
  { ref: 'inline_address_us' },
)

export type InlineAddressUs = Static<typeof InlineAddressUsSchema>

export const AddressFieldsIntlSchema = Type.Object(
  {
    address_line1: Type.String({
      maxLength: 200,
      description: 'The primary number, street name, and directional information.',
    }),
    address_line2: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 200,
          description: "An optional field containing any information which can't fit into line 1.",
        }),
        Type.Null(),
      ]),
    ),
    address_city: Type.Optional(Type.Union([Type.String({ maxLength: 200 }), Type.Null()])),
    address_state: Type.Optional(Type.Union([Type.String({ maxLength: 200 }), Type.Null()])),
    address_zip: Type.Optional(
      Type.Union([
        Type.String({ maxLength: 40, description: 'Optional postal code.' }),
        Type.Null(),
      ]),
    ),
    address_country: Type.Unknown(),
  },
  { ref: 'address_fields_intl' },
)

export type AddressFieldsIntl = Static<typeof AddressFieldsIntlSchema>

export const CountryExtendedSchema = Type.Union(
  [
    Type.Literal('AD'),
    Type.Literal('AE'),
    Type.Literal('AF'),
    Type.Literal('AG'),
    Type.Literal('AI'),
    Type.Literal('AL'),
    Type.Literal('AN'),
    Type.Literal('AO'),
    Type.Literal('AQ'),
    Type.Literal('AR'),
    Type.Literal('AT'),
    Type.Literal('AU'),
    Type.Literal('AW'),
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
    Type.Literal('BM'),
    Type.Literal('BN'),
    Type.Literal('BO'),
    Type.Literal('BQ'),
    Type.Literal('BR'),
    Type.Literal('BS'),
    Type.Literal('BT'),
    Type.Literal('BW'),
    Type.Literal('BY'),
    Type.Literal('BZ'),
    Type.Literal('CA'),
    Type.Literal('CD'),
    Type.Literal('CG'),
    Type.Literal('CH'),
    Type.Literal('CI'),
    Type.Literal('CK'),
    Type.Literal('CL'),
    Type.Literal('CM'),
    Type.Literal('CN'),
    Type.Literal('CO'),
    Type.Literal('CR'),
    Type.Literal('CS'),
    Type.Literal('CU'),
    Type.Literal('CV'),
    Type.Literal('CW'),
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
    Type.Literal('FO'),
    Type.Literal('FR'),
    Type.Literal('GA'),
    Type.Literal('GB'),
    Type.Literal('GD'),
    Type.Literal('GE'),
    Type.Literal('GH'),
    Type.Literal('GI'),
    Type.Literal('GL'),
    Type.Literal('GM'),
    Type.Literal('GN'),
    Type.Literal('GQ'),
    Type.Literal('GR'),
    Type.Literal('GS'),
    Type.Literal('GT'),
    Type.Literal('GW'),
    Type.Literal('GY'),
    Type.Literal('HK'),
    Type.Literal('HN'),
    Type.Literal('HR'),
    Type.Literal('HT'),
    Type.Literal('HU'),
    Type.Literal('ID'),
    Type.Literal('IE'),
    Type.Literal('IL'),
    Type.Literal('IN'),
    Type.Literal('IO'),
    Type.Literal('IQ'),
    Type.Literal('IR'),
    Type.Literal('IS'),
    Type.Literal('IT'),
    Type.Literal('JM'),
    Type.Literal('JO'),
    Type.Literal('JP'),
    Type.Literal('KE'),
    Type.Literal('KG'),
    Type.Literal('KH'),
    Type.Literal('KI'),
    Type.Literal('KM'),
    Type.Literal('KN'),
    Type.Literal('KP'),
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
    Type.Literal('LY'),
    Type.Literal('MA'),
    Type.Literal('MC'),
    Type.Literal('MD'),
    Type.Literal('ME'),
    Type.Literal('MG'),
    Type.Literal('MK'),
    Type.Literal('ML'),
    Type.Literal('MM'),
    Type.Literal('MN'),
    Type.Literal('MO'),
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
    Type.Literal('NE'),
    Type.Literal('NF'),
    Type.Literal('NG'),
    Type.Literal('NI'),
    Type.Literal('NL'),
    Type.Literal('NO'),
    Type.Literal('NP'),
    Type.Literal('NR'),
    Type.Literal('NU'),
    Type.Literal('NZ'),
    Type.Literal('OM'),
    Type.Literal('PA'),
    Type.Literal('PE'),
    Type.Literal('PG'),
    Type.Literal('PH'),
    Type.Literal('PK'),
    Type.Literal('PL'),
    Type.Literal('PN'),
    Type.Literal('PT'),
    Type.Literal('PY'),
    Type.Literal('QA'),
    Type.Literal('RO'),
    Type.Literal('RS'),
    Type.Literal('RU'),
    Type.Literal('RW'),
    Type.Literal('SA'),
    Type.Literal('SB'),
    Type.Literal('SC'),
    Type.Literal('SD'),
    Type.Literal('SE'),
    Type.Literal('SG'),
    Type.Literal('SH'),
    Type.Literal('SI'),
    Type.Literal('SK'),
    Type.Literal('SL'),
    Type.Literal('SM'),
    Type.Literal('SN'),
    Type.Literal('SO'),
    Type.Literal('SR'),
    Type.Literal('SS'),
    Type.Literal('ST'),
    Type.Literal('SV'),
    Type.Literal('SX'),
    Type.Literal('SY'),
    Type.Literal('SZ'),
    Type.Literal('TC'),
    Type.Literal('TD'),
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
    Type.Literal('UY'),
    Type.Literal('UZ'),
    Type.Literal('VA'),
    Type.Literal('VC'),
    Type.Literal('VE'),
    Type.Literal('VG'),
    Type.Literal('VN'),
    Type.Literal('VU'),
    Type.Literal('WS'),
    Type.Literal('YE'),
    Type.Literal('ZA'),
    Type.Literal('ZM'),
    Type.Literal('ZW'),
  ],
  {
    ref: 'country_extended',
    description:
      'Must be a 2 letter country short-name code (ISO 3166). Does not accept `US`, `AS`, `PR`, `FM`, `GU`, `MH`, `MP`, `PW`, or `VI`. For these addresses, please use the US verification API. Also does not accept `PS`, which is not currently supported.',
  },
)

export type CountryExtended = Static<typeof CountryExtendedSchema>

export const AddressEditableIntlSchema = Type.Intersect(
  [AddressFieldsIntlSchema, Type.Union([Type.Any(), Type.Any()])],
  { ref: 'address_editable_intl' },
)

export type AddressEditableIntl = Static<typeof AddressEditableIntlSchema>

export const InlineAddressIntlSchema = Type.Intersect(
  [
    AddressEditableIntlSchema,
    Type.Object({}, { required: ['address_line1', 'address_country'] }),
    Type.Union([Type.Any(), Type.Any()]),
  ],
  { ref: 'inline_address_intl' },
)

export type InlineAddressIntl = Static<typeof InlineAddressIntlSchema>

export const InlineAddressSchema = Type.Union([InlineAddressUsSchema, InlineAddressIntlSchema], {
  ref: 'inline_address',
})

export type InlineAddress = Static<typeof InlineAddressSchema>

export const InputToSchema = Type.Object(
  {
    to: Type.Optional(
      Type.Union([AdrIdSchema, InlineAddressSchema], {
        description:
          'Must either be an address ID or an inline object with correct address parameters. If an object is used, an address will be created, corrected, and standardized for free whenever possible using our US Address Verification engine (if it is a US address), and returned back with an ID. Depending on your <a href="https://dashboard.lob.com/#/settings/editions" target="_blank">Print & Mail Edition</a>, US addresses may also be run through <a href="#tag/National-Change-of-Address">National Change of Address Linkage(NCOALink)</a>. Non-US addresses will be standardized into uppercase only. If a US address used does not meet your account’s <a href="https://dashboard.lob.com/#/settings/account" target="_blank">US Mail strictness setting</a>, the request will fail. <a href="https://help.lob.com/print-and-mail/all-about-addresses" target="_blank">Lob Guide: Verification of Mailing Addresses</a>',
      }),
    ),
  },
  { ref: 'input_to' },
)

export type InputTo = Static<typeof InputToSchema>

export const InputFromUsSchema = Type.Object(
  {
    from: Type.Optional(
      Type.Union([AdrIdSchema, InlineAddressUsSchema], {
        description:
          '*Required* if `to` address is international. Must either be an address ID or an inline object with correct address parameters. Must either be an address ID or an inline object with correct address parameters. All addresses will be standardized into uppercase without being modified by verification.',
      }),
    ),
  },
  { ref: 'input_from_us' },
)

export type InputFromUs = Static<typeof InputFromUsSchema>

export const PostcardSizeSchema = Type.Optional(
  Type.Union([Type.Literal('4x6'), Type.Literal('6x9'), Type.Literal('6x11')], {
    ref: 'postcard_size',
    description:
      'Specifies the size of the postcard. Only `4x6` postcards can be sent to international destinations.\n',
    default: '4x6',
  }),
)

export type PostcardSize = Static<typeof PostcardSizeSchema>

export const MergeVariablesSchema = Type.Union([
  Type.Object(
    {},
    {
      ref: 'merge_variables',
      description:
        'You can input a merge variable payload object to your template or QR code redirect URLs to render dynamic content. For example, if you have a template like: `{{variable_name}}`, pass in `{"variable_name": "Harry"}` to render `Harry`. `merge_variables` must be an object. Any type of value is accepted as long as the object is valid JSON; you can use `strings`, `numbers`, `booleans`, `arrays`, `objects`, or `null`. The max length of the object is 25,000 characters. If you call `JSON.stringify` on your object, it can be no longer than 25,000 characters. Your variable names cannot contain any whitespace or any of the following special characters: `!`, `"`, `#`, `%`, `&`, `\'`, `(`, `)`, `*`, `+`, `,`, `/`, `;`, `<`, `=`, `>`, `@`, `[`, `\\`, `]`, `^`, `` ` ``, `{`, `|`, `}`, `~`. More instructions can be found in <a href="https://help.lob.com/print-and-mail/designing-mail-creatives/dynamic-personalization#using-html-and-merge-variables-10" target="_blank">our guide to using html and merge variables</a>. Depending on your <a href="https://dashboard.lob.com/#/settings/account" target="_blank">Merge Variable strictness</a> setting, if you define variables in your HTML but do not pass them here, you will either receive an error or the variable will render as an empty string. These settings only apply on HTML templates and not on QR code redirect URLs.',
    },
  ),
  Type.Null(),
])

export type MergeVariables = Static<typeof MergeVariablesSchema>

export const HtmlStringSchema = Type.String({
  ref: 'html_string',
  pattern: '<',
  maxLength: 10000,
  description: 'An HTML string of under 10,000 characters.',
})

export type HtmlString = Static<typeof HtmlStringSchema>

export const TmplIdSchema = Type.String({
  ref: 'tmpl_id',
  pattern: '^tmpl_[a-zA-Z0-9]+$',
  description:
    'Unique identifier prefixed with `tmpl_`. ID of a saved [HTML template](#section/HTML-Templates).',
})

export type TmplId = Static<typeof TmplIdSchema>

export const RemoteFileUrlSchema = Type.String({
  ref: 'remote_file_url',
  pattern: '^https://[-a-zA-Z0-9@:%._+~#=/]{1,256}.(html?|pdf|png|jpg)$',
  description:
    'The location of a remote file. Remote URLs have a 5 MB file size limit and must be downloaded within 40 seconds.\n',
})

export type RemoteFileUrl = Static<typeof RemoteFileUrlSchema>

export const LocalFilePathSchema = Type.String({
  ref: 'local_file_path',
  pattern: '^(?!https://)[a-zA-Z0-9@:%._+~#=/]{1,256}.(html?|pdf|png|jpg)$',
  description: 'The path to a local file.',
})

export type LocalFilePath = Static<typeof LocalFilePathSchema>

export const PscFrontSchema = Type.Union(
  [HtmlStringSchema, TmplIdSchema, RemoteFileUrlSchema, LocalFilePathSchema],
  {
    ref: 'psc_front',
    description:
      'The artwork to use as the front of your postcard.\n\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- PDF, PNG, and JPGs must be sized at 4.25"x6.25", 6.25"x9.25", or 6.25"x11.25" at 300 DPI, while supplied HTML will be rendered to the specified `size`.\n\nSee [here](#section/HTML-Examples) for HTML examples.\n',
  },
)

export type PscFront = Static<typeof PscFrontSchema>

export const PscBackSchema = Type.Union(
  [HtmlStringSchema, TmplIdSchema, RemoteFileUrlSchema, LocalFilePathSchema],
  {
    ref: 'psc_back',
    description:
      'The artwork to use as the back of your postcard.\n\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- PDF, PNG, and JPGs must be sized at 4.25"x6.25", 6.25"x9.25", or 6.25"x11.25" at 300 DPI, while supplied HTML will be rendered to the specified `size`.\n- Be sure to leave room for address and postage information by following the templates provided here:\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/postcards/4x6_postcard.pdf" target="_blank">4x6 template</a>\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/postcards/6x9_postcard.pdf" target="_blank">6x9 template</a>\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/postcards/6x11_postcard.pdf" target="_blank">6x11 template</a>\n\n\nSee [here](#section/HTML-Examples) for HTML examples.\n',
  },
)

export type PscBack = Static<typeof PscBackSchema>

export const PostcardResourceParametersSchema = Type.Intersect(
  [
    InputToSchema,
    InputFromUsSchema,
    Type.Object({
      size: Type.Optional(PostcardSizeSchema),
      merge_variables: Type.Optional(MergeVariablesSchema),
      front: PscFrontSchema,
      back: PscBackSchema,
      to: Type.Unknown(),
    }),
  ],
  { ref: 'postcard_resource_parameters' },
)

export type PostcardResourceParameters = Static<typeof PostcardResourceParametersSchema>

export const _0Schema = Type.Object(
  {
    template_id: Type.Optional(
      Type.Union([
        Type.String({ description: 'The template ID to associate with the resource proof.' }),
        Type.Null(),
      ]),
    ),
    resource_type: Type.Optional(
      Type.Literal('postcard', { description: 'The type of resource to generate a proof for.' }),
    ),
    resource_parameters: Type.Optional(PostcardResourceParametersSchema),
  },
  { ref: '0' },
)

export type _0 = Static<typeof _0Schema>

export const InputFromSchema = Type.Object(
  {
    from: Type.Optional(
      Type.Union([AdrIdSchema, InlineAddressSchema], {
        description:
          'Must either be an address ID or an inline object with correct address parameters. Must be a US address unless using a `custom_envelope`. All addresses will be standardized into uppercase without being modified by verification.',
      }),
    ),
  },
  { ref: 'input_from' },
)

export type InputFrom = Static<typeof InputFromSchema>

export const LtrFileSchema = Type.Union(
  [
    HtmlStringSchema,
    TmplIdSchema,
    RemoteFileUrlSchema,
    Type.String({ pattern: '^(?!https://)[a-zA-Z0-9@:%._+~#=/]{1,256}.(html?|pdf)$' }),
  ],
  {
    ref: 'ltr_file',
    description:
      'Notes:\n- HTML merge variables should not include delimiting whitespace.\n- All pages of a supplied PDF file must be sized at 8.5"x11", while supplied HTML will be rendered and trimmed to as many 8.5"x11" pages as necessary.\n- For design specifications, please see our <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/letter_template.pdf" target="_blank">PDF</a> and [HTML](#section/HTML-Examples) templates.\n- If a `custom_envelope` is used, follow <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/letter_custom_envelope.pdf" target="_blank">this template</a>.\n- For domestic destinations, the file limit is 60 pages single-sided or 120 pages double-sided. For international destinations, the file limit is 6 pages single-sided or 12 pages double-sided. PDFs that surpass the file limit will error, while HTML that renders more pages than the file limit will be trimmed.\n- Any letters over 6 pages single-sided or 12 pages double-sided will be placed in a <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/letter_flat_template.pdf" target="_blank">flat envelope</a> instead of the standard double window envelope.\n\nSee <a href="https://lob.com/pricing/print-mail#compare" target="_blank">pricing</a> for extra costs incurred.',
  },
)

export type LtrFile = Static<typeof LtrFileSchema>

export const ColorSchema = Type.Boolean({
  ref: 'color',
  description:
    'Set this key to `true` if you would like to print in color. Set to `false` if you would like to print in black and white.',
})

export type Color = Static<typeof ColorSchema>

export const DoubleSidedSchema = Type.Optional(
  Type.Boolean({
    ref: 'double_sided',
    description:
      'Set this attribute to `true` for double sided printing, or `false` for for single sided printing. Defaults to `true`.',
    default: true,
  }),
)

export type DoubleSided = Static<typeof DoubleSidedSchema>

export const AddressPlacementSchema = Type.Optional(
  Type.Union(
    [
      Type.Literal('top_first_page'),
      Type.Literal('insert_blank_page'),
      Type.Literal('bottom_first_page_center'),
      Type.Literal('bottom_first_page'),
    ],
    {
      ref: 'address_placement',
      description:
        'Specifies the location of the address information that will show through the double-window envelope. To see how this will impact your letter design, view our letter template.\nSome values are exclusive to certain customers. Upgrade to the appropriate <a href="https://dashboard.lob.com/#/settings/editions" target="_blank">Print & Mail Edition</a> to gain access.\n  * `top_first_page` - (default) print address information at the top of your provided first page\n  * `insert_blank_page` - insert a blank address page at the beginning of your file (you will be charged for the extra page)\n  * `bottom_first_page_center` - **(exclusive, deprecation planned within a few months)** print address information at the bottom center of your provided first page\n  * `bottom_first_page` - **(exclusive)** print address information at the bottom of your provided first page\n',
      default: 'top_first_page',
    },
  ),
)

export type AddressPlacement = Static<typeof AddressPlacementSchema>

export const LtrSizeSchema = Type.Optional(
  Type.Union([Type.Literal('us_letter'), Type.Literal('us_legal')], {
    ref: 'ltr_size',
    description:
      'Specifies the size of the letter. It accepts two values `us_letter` and `us_legal`. If the [Lob-Version header](#tag/Versioning-and-Changelog) in the request is set to `2024-01-01` and above, the `size` property is automatically included with the default value of `us_letter`, unless explicitly specified.\n\nPlease note that attempting to include the `size` property in the request with the `Lob-Version` header predating to `2024-01-01` will result in an error.\n',
    default: 'us_letter',
  }),
)

export type LtrSize = Static<typeof LtrSizeSchema>

export const LetterResourceParametersSchema = Type.Intersect(
  [
    InputToSchema,
    InputFromSchema,
    Type.Object({
      merge_variables: Type.Optional(MergeVariablesSchema),
      file: LtrFileSchema,
      color: Type.Optional(Type.Intersect([ColorSchema], { default: false })),
      double_sided: Type.Optional(DoubleSidedSchema),
      address_placement: Type.Optional(AddressPlacementSchema),
      size: Type.Optional(LtrSizeSchema),
      to: Type.Unknown(),
      from: Type.Unknown(),
    }),
  ],
  { ref: 'letter_resource_parameters' },
)

export type LetterResourceParameters = Static<typeof LetterResourceParametersSchema>

export const _1Schema = Type.Object(
  {
    template_id: Type.Optional(
      Type.Union([
        Type.String({ description: 'The template ID to associate with the resource proof.' }),
        Type.Null(),
      ]),
    ),
    resource_type: Type.Optional(
      Type.Literal('letter', { description: 'The type of resource to generate a proof for.' }),
    ),
    resource_parameters: Type.Optional(LetterResourceParametersSchema),
  },
  { ref: '1' },
)

export type _1 = Static<typeof _1Schema>

export const SelfMailerSizeSchema = Type.Optional(
  Type.Union(
    [
      Type.Literal('6x18_bifold'),
      Type.Literal('11x9_bifold'),
      Type.Literal('12x9_bifold'),
      Type.Literal('17.75x9_trifold'),
    ],
    {
      ref: 'self_mailer_size',
      description:
        'Specifies the size of the self mailer. The `17.75x9_trifold` size is in beta. Contact support@lob.com or your account contact to learn more.',
      default: '6x18_bifold',
    },
  ),
)

export type SelfMailerSize = Static<typeof SelfMailerSizeSchema>

export const SelfMailerResourceParametersSchema = Type.Intersect(
  [
    InputToSchema,
    InputFromUsSchema,
    Type.Object({
      size: Type.Optional(SelfMailerSizeSchema),
      merge_variables: Type.Optional(MergeVariablesSchema),
      inside: Type.Union(
        [HtmlStringSchema, TmplIdSchema, RemoteFileUrlSchema, LocalFilePathSchema],
        {
          description:
            'The artwork to use as the inside of your self mailer.\n\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- PDF, PNG, and JPGs must be sized at 6"x18" at 300 DPI, while supplied HTML will be rendered to the specified `size`.\n- Be sure to leave room for address and postage information by following the templates provided here:\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/self_mailers/6x18_sfm_bifold_template.pdf" target="_blank">6x18 bifold template</a>\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/self_mailers/12x9_sfm_bifold_template.pdf" target="_blank">12x9 bifold template</a>\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/self_mailers/17_75x9_trifold_sfm_template.pdf" target="_blank">17.75x9 trifold template</a>\n\n\nSee [here](#section/HTML-Examples) for HTML examples.\n',
        },
      ),
      outside: Type.Union(
        [HtmlStringSchema, TmplIdSchema, RemoteFileUrlSchema, LocalFilePathSchema],
        {
          description:
            'The artwork to use as the outside of your self mailer.\n\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- PDF, PNG, and JPGs must be sized at 6"x18" at 300 DPI, while supplied HTML will be rendered to the specified `size`.\n\nSee [here](#section/HTML-Examples) for HTML examples.\n',
        },
      ),
      to: Type.Unknown(),
    }),
  ],
  { ref: 'self_mailer_resource_parameters' },
)

export type SelfMailerResourceParameters = Static<typeof SelfMailerResourceParametersSchema>

export const _2Schema = Type.Object(
  {
    template_id: Type.Optional(
      Type.Union([
        Type.String({ description: 'The template ID to associate with the resource proof.' }),
        Type.Null(),
      ]),
    ),
    resource_type: Type.Optional(
      Type.Literal('self_mailer', { description: 'The type of resource to generate a proof for.' }),
    ),
    resource_parameters: Type.Optional(SelfMailerResourceParametersSchema),
  },
  { ref: '2' },
)

export type _2 = Static<typeof _2Schema>

export const LobCreditsBalanceSchema = Type.Object(
  {
    balance: Type.Number({
      description: "Account's current balance of Lob Credits. Can be positive, negative, or zero.",
      examples: [1000],
    }),
  },
  { ref: 'lob_credits_balance' },
)

export type LobCreditsBalance = Static<typeof LobCreditsBalanceSchema>

export const DateFilterSchema = Type.Record(Type.String(), Type.String(), {
  ref: 'date_filter',
  description:
    'Filter by ISO-8601 date or datetime, e.g. `{ "gt": "2012-01-01", "lt": "2012-01-31T12:34:56Z" }` where `gt` is >, `lt` is <, `gte` is ≥, and `lte` is ≤.',
})

export type DateFilter = Static<typeof DateFilterSchema>

export const FailureStatusCodeSchema = Type.Union(
  [
    Type.Literal(401),
    Type.Literal(403),
    Type.Literal(404),
    Type.Literal(413),
    Type.Literal(422),
    Type.Literal(429),
    Type.Literal(500),
  ],
  {
    ref: 'failure_status_code',
    description:
      'A conventional HTTP status code:\n  * `401` - Authorization error with your API key or account\n  * `403` - Forbidden error with your API key or account\n  * `404` - The requested item does not exist\n  * `413` - Payload too large\n  * `422` - The query or body parameters did not pass validation\n  * `429` - Too many requests have been sent with an API key in a given amount of time\n  * `500` - An internal server error occurred, please contact support@lob.com\n',
  },
)

export type FailureStatusCode = Static<typeof FailureStatusCodeSchema>

export const ErrorSchema = Type.Object(
  {
    error: Type.Object({
      message: Type.String({
        description: 'A human-readable message with more details about the error',
        examples: ['Rate limit exceeded. Please wait 5 seconds and try your request again.'],
      }),
      status_code: FailureStatusCodeSchema,
      code: Type.Union(
        [
          Type.Literal('bad_request'),
          Type.Literal('conflict'),
          Type.Literal('feature_limit_reached'),
          Type.Literal('internal_server_error'),
          Type.Literal('invalid'),
          Type.Literal('not_deletable'),
          Type.Literal('not_found'),
          Type.Literal('request_timeout'),
          Type.Literal('service_unavailable'),
          Type.Literal('unrecognized_endpoint'),
          Type.Literal('unsupported_lob_version'),
          Type.Literal('address_length_exceeds_limit'),
          Type.Literal('bank_account_already_verified'),
          Type.Literal('bank_error'),
          Type.Literal('billing_address_required'),
          Type.Literal('custom_envelope_inventory_depleted'),
          Type.Literal('deleted_bank_account'),
          Type.Literal('failed_deliverability_strictness'),
          Type.Literal('file_pages_below_min'),
          Type.Literal('file_pages_exceed_max'),
          Type.Literal('file_size_exceeds_limit'),
          Type.Literal('foreign_return_address'),
          Type.Literal('inconsistent_page_dimensions'),
          Type.Literal('invalid_bank_account'),
          Type.Literal('invalid_bank_account_verification'),
          Type.Literal('invalid_check_international'),
          Type.Literal('invalid_country_covid'),
          Type.Literal('invalid_file'),
          Type.Literal('invalid_file_dimensions'),
          Type.Literal('invalid_file_download_time'),
          Type.Literal('invalid_file_url'),
          Type.Literal('invalid_image_dpi'),
          Type.Literal('invalid_international_feature'),
          Type.Literal('invalid_perforation_return_envelope'),
          Type.Literal('invalid_template_html'),
          Type.Literal('mail_use_type_can_not_be_null'),
          Type.Literal('merge_variable_required'),
          Type.Literal('merge_variable_whitespace'),
          Type.Literal('payment_method_unverified'),
          Type.Literal('pdf_encrypted'),
          Type.Literal('special_characters_restricted'),
          Type.Literal('unembedded_fonts'),
          Type.Literal('email_required'),
          Type.Literal('invalid_api_key'),
          Type.Literal('publishable_key_not_allowed'),
          Type.Literal('rate_limit_exceeded'),
          Type.Literal('unauthorized'),
          Type.Literal('unauthorized_token'),
        ],
        {
          description:
            'A pre-defined string identifying an error. Error codes fall into three categories:\n\n**GENERIC**\n* `bad_request` - 422: an invalid request was made. See error message for details.\n* `conflict` - 409/422: this operation would leave data in a conflicted state.\n* `feature_limit_reached` - 403: the account has reached its resource limit and requires upgrading to add more.\n* `internal_server_error` - 500: an error has occured on Lob\'s servers. Please try request again.\n* `invalid` - 422: an invalid request was made. See error message for details.\n* `not_deletable` - 422: an attempt was made to delete a resource, but the resource cannot be deleted.\n* `not_found` - 404: the requested resource was not found.\n* `request_timeout` - 408: the request took too long. Please try again.\n* `service_unavailable` - 503: the Lob servers are temporarily unavailable. Please try agian.\n* `unrecognized_endpoint` - 404: the requested endpoint doesn\'t exist.\n* `unsupported_lob_version` - 422: an unsupported Lob API version was requested.\n\n**ADVANCED**\n* `address_length_exceeds_limit` - 422: the sum of to.address_line1 and to.address_line2 cannot surpass 50 characters.\n* `bank_account_already_verified` - 422: the bank account has already been verified.\n* `bank_error` - 422: there\'s an issue with the bank account.\n* `billing_address_required` - 403: in order to create a live mail piece, your account needs to set up a billing address.\n* `custom_envelope_inventory_depleted` - 422: custom envelope inventory is depleted, and more will need to be ordered.\n* `deleted_bank_account` - 404: checks cannot be created with a deleted bank account.\n* `failed_deliverability_strictness` - 422: the `to` address doesn\'t meet strictness requirements. See <a href="https://dashboard.lob.com/#/settings/account" target="_blank">Account Settings</a> to configure strictness.\n* `file_pages_below_min` - 422: not enough pages.\n* `file_pages_exceed_max` - 422: too many pages.\n* `file_size_exceeds_limit` - 422: the file size is too large. See description for details.\n* `foreign_return_address` - 422: the `from` address must be a US address.\n* `inconsistent_page_dimensions` - 422: all pages of the input file must have the same dimensions.\n* `invalid_bank_account` - 422: the provided bank routing number is invalid.\n* `invalid_bank_account_verification` - 422: verification amounts do not match.\n* `invalid_check_international` - 422: checks cannot be sent internationally.\n* `invalid_country_covid` - 422: the postal service in the specified country is currently unable to process the request due to COVID-19 restrictions.\n* `invalid_file` - 422: the file is invalid.\n* `invalid_file_dimensions` - 422: file dimensions are incorrect for the selected mail type.\n* `invalid_file_download_time` - 422: file download from remote server took too long.\n* `invalid_file_url` - 422: the file URL when creating a resource is invalid.\n* `invalid_image_dpi` - 422: DPI must be at least 300.\n* `invalid_international_feature` - 422: the specified product cannot be sent to the destination.\n* `invalid_perforation_return_envelope` - 422: both `return_envelope` and `perforation` must be used together.\n* `invalid_template_html` - 422: the provided HTML is invalid.\n* `mail_use_type_can_not_be_null` - 422: use_type must be one of "marketing" or "operational". Alternatively, an admin can set the account default use type in Account Settings.\n* `merge_variable_required` - 422: a required merge variable is missing.\n* `merge_variable_whitespace` - 422: merge variable names cannot contain whitespace.\n* `payment_method_unverified` - 401: you must have a verified bank account or credit card to submit live requests.\n* `pdf_encrypted` - 422: an encrypted PDF was provided.\n* `special_characters_restricted` - 422: cannot use special characters for merge variable names.\n* `unembedded_fonts` - 422: the provided PDF contains non-standard unembedded fonts. See description for details.\n\n**AUTHENTICATION**\n* `email_required` - 401: account must have a verified email address before creating live resources.\n* `invalid_api_key` - 401/403: the API key is invalid.\n* `publishable_key_not_allowed` - 403: the requested operation needs a secret key, not a publishable key. See [API Keys](#section/API-Keys) for more information.\n* `rate_limit_exceeded` - 429: requests were sent too quickly and must be slowed down.\n* `unauthorized` - 401: the request isn\'t authorized.\n* `unauthorized_token` - 401: token isn\'t authorized.\n',
        },
      ),
    }),
  },
  {
    ref: 'error',
    description:
      "Lob uses RESTful HTTP response codes to indicate success or failure of an API request. In general, 2xx indicates success, 4xx indicate an input error, and 5xx indicates an error on Lob's end.",
  },
)

export type Error = Static<typeof ErrorSchema>

export const ObjectSchema = Type.String({ ref: 'object', description: 'Value is resource type.' })

export type Object = Static<typeof ObjectSchema>

export const CountSchema = Type.Integer({
  ref: 'count',
  description: 'number of resources in a set',
})

export type Count = Static<typeof CountSchema>

export const ListSchema = Type.Object(
  {
    object: Type.Optional(ObjectSchema),
    next_url: Type.Optional(
      Type.Union([Type.String({ description: 'Url of next page of items in list.' }), Type.Null()]),
    ),
    previous_url: Type.Optional(
      Type.Union([
        Type.String({ description: 'Url of previous page of items in list.' }),
        Type.Null(),
      ]),
    ),
    count: Type.Optional(CountSchema),
    total_count: Type.Optional(
      Type.Integer({
        description:
          'Indicates the total number of records. Provided when the request specifies an "include" query parameter',
      }),
    ),
  },
  { ref: 'list', description: 'Multiple items returned in order' },
)

export type List = Static<typeof ListSchema>

export const DateCreatedSchema = Type.String({
  ref: 'date_created',
  format: 'date-time',
  description: 'A timestamp in ISO 8601 format of the date the resource was created.',
})

export type DateCreated = Static<typeof DateCreatedSchema>

export const DateModifiedSchema = Type.String({
  ref: 'date_modified',
  format: 'date-time',
  description: 'A timestamp in ISO 8601 format of the date the resource was last modified.',
})

export type DateModified = Static<typeof DateModifiedSchema>

export const DeletedSchema = Type.Boolean({
  ref: 'deleted',
  description: 'Only returned if the resource has been successfully deleted.',
})

export type Deleted = Static<typeof DeletedSchema>

export const LobBaseSchema = Type.Object(
  {
    date_created: DateCreatedSchema,
    date_modified: DateModifiedSchema,
    deleted: Type.Optional(DeletedSchema),
    object: ObjectSchema,
  },
  { ref: 'lob_base' },
)

export type LobBase = Static<typeof LobBaseSchema>

export const AddressUsSchema = Type.Intersect(
  [
    LobBaseSchema,
    Type.Union([Type.Any(), Type.Any()], {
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
  ],
  { ref: 'address_us' },
)

export type AddressUs = Static<typeof AddressUsSchema>

export const AddressIntlSchema = Type.Intersect(
  [
    LobBaseSchema,
    Type.Union([Type.Any(), Type.Any()], {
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
  ],
  { ref: 'address_intl' },
)

export type AddressIntl = Static<typeof AddressIntlSchema>

export const AddressSchema = Type.Union([AddressUsSchema, AddressIntlSchema], { ref: 'address' })

export type Address = Static<typeof AddressSchema>

export const AddressEditableSchema = Type.Union(
  [AddressEditableUsSchema, AddressEditableIntlSchema],
  { ref: 'address_editable' },
)

export type AddressEditable = Static<typeof AddressEditableSchema>

export const AddressDeletionSchema = Type.Object(
  { id: Type.Optional(AdrIdSchema), deleted: Type.Optional(DeletedSchema) },
  {
    ref: 'address_deletion',
    description:
      "Lob uses RESTful HTTP response codes to indicate success or failure of an API request. In general, 2xx indicates success, 4xx indicate an input error, and 5xx indicates an error on Lob's end.",
  },
)

export type AddressDeletion = Static<typeof AddressDeletionSchema>

export const BankIdNoDescriptionSchema = Type.String({
  ref: 'bank_id_no_description',
  pattern: '^bank_[a-zA-Z0-9]+$',
})

export type BankIdNoDescription = Static<typeof BankIdNoDescriptionSchema>

export const BankIdSchema = Type.Intersect(
  [
    BankIdNoDescriptionSchema,
    Type.String({ description: 'Unique identifier prefixed with `bank_`.' }),
  ],
  { ref: 'bank_id' },
)

export type BankId = Static<typeof BankIdSchema>

export const CentsSchema = Type.Integer({ ref: 'cents', minimum: 1, maximum: 100 })

export type Cents = Static<typeof CentsSchema>

export const BankAccountVerifySchema = Type.Union(
  [
    Type.Object(
      {
        amounts: Type.Array(CentsSchema, {
          minItems: 2,
          maxItems: 2,
          description:
            'In live mode, an array containing the two microdeposit amounts (in cents) placed in the bank account. In test mode, no microdeposits will be placed, so any two integers between `1` and `100` will work.',
        }),
      },
      { additionalProperties: false },
    ),
    Type.Object(
      {
        descriptor_code: Type.String({
          pattern: '^[Ss][Mm][A-Za-z0-9]{4}$',
          minLength: 6,
          maxLength: 6,
          description:
            'The 6-character code (beginning with `SM`) found in the statement descriptor of the $0.01 microdeposit placed in the bank account.',
        }),
      },
      { additionalProperties: false },
    ),
  ],
  { ref: 'bank_account_verify' },
)

export type BankAccountVerify = Static<typeof BankAccountVerifySchema>

export const BankAccountBaseSchema = Type.Object(
  {
    description: Type.Optional(ResourceDescriptionSchema),
    routing_number: Type.String({
      minLength: 9,
      maxLength: 9,
      description:
        'Must be a <a href="https://www.frbservices.org/index.html" target="_blank">valid US routing number</a>.',
    }),
    account_number: Type.String({ maxLength: 17 }),
    account_type: Type.Union([Type.Literal('company'), Type.Literal('individual')], {
      description: 'The type of entity that holds the account.',
    }),
    signatory: Type.String({
      maxLength: 30,
      description:
        'The signatory associated with your account. This name will be printed on checks created with this bank account. If you prefer to use a custom signature image on your checks instead, please create your bank account from the <a href="https://dashboard.lob.com/#/login" target="_blank">Dashboard</a>.',
    }),
    check_template: Type.Optional(
      Type.Union([Type.Literal('common'), Type.Literal('jpm')], {
        description:
          'The check template used for printing. The defualt value is `common`. If you bank with JP Morgan Chase and wish to use Positive Pay use the `jpm` template. `jpm` requires additional information to be provided.',
      }),
    ),
    fractional_routing_number: Type.Optional(
      Type.String({
        description:
          'The fractional routing number for your home bank account. Required for the `jpm` check template only. Please contact a bank representative if you do not know the fractional routing number associated with your home bank institution.',
      }),
    ),
    city: Type.Optional(
      Type.String({
        description:
          'The city associated with your home bank account. Required for the `jpm` check template only. Please contact a bank representative if you do not know the city associated with your home bank institution.',
      }),
    ),
    state: Type.Optional(
      Type.String({
        description:
          'The state associated with your home bank account. Required for the `jpm` check template only. Please contact a bank representative if you do not know the state associated with your home bank institution.',
      }),
    ),
    zipcode: Type.Optional(
      Type.String({
        description:
          'The zipcode associated with your home bank account. Required for the `jpm` check template only. Please contact a bank representative if you do not know the zipcode associated with your home bank institution.',
      }),
    ),
    metadata: Type.Optional(MetadataSchema),
  },
  { ref: 'bank_account_base' },
)

export type BankAccountBase = Static<typeof BankAccountBaseSchema>

export const SignedLinkSchema = Type.String({
  ref: 'signed_link',
  pattern:
    "^https://lob-assets.com/(letters|postcards|bank-accounts|checks|self-mailers|cards|order-creatives)/([a-z]{3,4}_[a-z0-9]{15,16}|[a-z]{3}_[a-z0-9]{26}_[a-z]{4}_[a-z0-9]{26})('|_signature)(.pdf|_thumb_[a-z]+_[0-9]+.png|.png)?(version=[a-z0-9]*&)expires=[0-9]{10}&signature=[a-zA-Z0-9-_]+",
  description:
    'A [signed link](#section/Asset-URLs) served over HTTPS. The link returned will expire in 30 days to prevent mis-sharing. Each time a GET request is initiated, a new signed URL will be generated.',
})

export type SignedLink = Static<typeof SignedLinkSchema>

export const BankAccountSchema = Type.Intersect(
  [
    BankAccountBaseSchema,
    LobBaseSchema,
    Type.Object({
      id: BankIdSchema,
      signature_url: Type.Optional(
        Type.Intersect([
          Type.Union([
            Type.String({
              description: 'A [signed link](#section/Asset-URLs) to the signature image.',
            }),
            Type.Null(),
          ]),
          SignedLinkSchema,
        ]),
      ),
      bank_name: Type.Optional(
        Type.String({
          description:
            'The name of the bank based on the provided routing number, e.g. `JPMORGAN CHASE BANK`.',
        }),
      ),
      verified: Type.Optional(
        Type.Boolean({
          description:
            'A bank account must be verified before a check can be created. More info [here](#operation/bank_account_verify).',
          default: false,
        }),
      ),
      microdeposit_type: Type.Optional(
        Type.Union([
          Type.Union([Type.Literal('amounts'), Type.Literal('descriptor_code')], {
            description:
              'The type of microdeposit verification required for this bank account. Always present when `verified` is `false`; `null` once the account is verified. Use this value to determine which field to submit to `POST /v1/bank_accounts/:id/verify`: `amounts` (an array of two integers) or `descriptor_code` (the 6-character code from the bank statement).',
          }),
          Type.Null(),
        ]),
      ),
      object: Type.Optional(
        Type.Literal('bank_account', {
          description: 'Value is resource type.',
          default: 'bank_account',
        }),
      ),
    }),
  ],
  {
    ref: 'bank_account',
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
  },
)

export type BankAccount = Static<typeof BankAccountSchema>

export const BankDeletionSchema = Type.Object(
  { id: Type.Optional(BankIdSchema), deleted: Type.Optional(DeletedSchema) },
  {
    ref: 'bank_deletion',
    description:
      "Lob uses RESTful HTTP response codes to indicate success or failure of an API request. In general, 2xx indicates success, 4xx indicate an input error, and 5xx indicates an error on Lob's end.",
  },
)

export type BankDeletion = Static<typeof BankDeletionSchema>

export const BgIdSchema = Type.String({
  ref: 'bg_id',
  pattern: '^bg_[a-zA-Z0-9]+$',
  description: 'Unique identifier prefixed with `bg_`.',
})

export type BgId = Static<typeof BgIdSchema>

export const BgDescriptionSchema = Type.String({
  ref: 'bg_description',
  maxLength: 255,
  description: 'Description of the billing group.',
})

export type BgDescription = Static<typeof BgDescriptionSchema>

export const NameSchema = Type.String({
  ref: 'name',
  maxLength: 255,
  description: 'Name of the billing group.',
})

export type Name = Static<typeof NameSchema>

export const BillingGroupBaseSchema = Type.Object(
  { description: Type.Optional(BgDescriptionSchema), name: Type.Optional(NameSchema) },
  { ref: 'billing_group_base' },
)

export type BillingGroupBase = Static<typeof BillingGroupBaseSchema>

export const BillingGroupSchema = Type.Intersect(
  [
    BillingGroupBaseSchema,
    Type.Object({
      id: Type.Optional(BgIdSchema),
      date_created: Type.Optional(DateCreatedSchema),
      date_modified: Type.Optional(DateModifiedSchema),
      object: Type.Optional(
        Type.Literal('billing_group', {
          description: 'Value is resource type.',
          default: 'billing_group',
        }),
      ),
    }),
  ],
  { ref: 'billing_group' },
)

export type BillingGroup = Static<typeof BillingGroupSchema>

export const BillingGroupEditableSchema = Type.Intersect([BillingGroupBaseSchema, Type.Any()], {
  ref: 'billing_group_editable',
})

export type BillingGroupEditable = Static<typeof BillingGroupEditableSchema>

export const BookletIdSchema = Type.String({
  ref: 'booklet_id',
  pattern: '^ord_[0-9a-f]{26}$',
  description: 'Unique identifier prefixed with `ord_`.',
})

export type BookletId = Static<typeof BookletIdSchema>

export const EvntIdSchema = Type.String({
  ref: 'evnt_id',
  pattern: '^evnt_[a-zA-Z0-9]+$',
  description: 'Unique identifier prefixed with `evnt_`.',
})

export type EvntId = Static<typeof EvntIdSchema>

export const TrackingEventBaseSchema = Type.Object(
  {
    id: EvntIdSchema,
    time: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'A timestamp in ISO 8601 format of the date USPS registered the event.',
      }),
    ),
    date_created: DateCreatedSchema,
    date_modified: DateModifiedSchema,
    object: Type.Intersect([
      ObjectSchema,
      Type.Optional(Type.Literal('tracking_event', { default: 'tracking_event' })),
    ]),
  },
  {
    ref: 'tracking_event_base',
    description:
      'As mail pieces travel through the mail stream, USPS scans their unique barcodes, and Lob processes these mail scans to generate tracking events.',
  },
)

export type TrackingEventBase = Static<typeof TrackingEventBaseSchema>

export const TrackingEventNormalSchema = Type.Intersect(
  [
    TrackingEventBaseSchema,
    Type.Object({
      type: Type.Literal('normal', {
        description: 'non-Certified postcards, self mailers, letters, checks and snap packs',
      }),
      name: Type.Union(
        [
          Type.Literal('Mailed'),
          Type.Literal('In Transit'),
          Type.Literal('In Local Area'),
          Type.Literal('Processed for Delivery'),
          Type.Literal('Delivered'),
          Type.Literal('Re-Routed'),
          Type.Literal('Returned to Sender'),
          Type.Literal('International Exit'),
        ],
        {
          description:
            'Name of tracking event (for normal postcards, self mailers, letters, checks and snap packs):\n\n  * `Mailed` - The mailpiece has been handed off to and accepted by USPS\n    and is en route. <a href="https://help.lob.com/print-and-mail/getting-data-and-results/tracking-your-mail#mailed-tracking-events-4" target="_blank">More about\n    Mailed.</a>\n    Note this data is only available in Enterprise editions of\n    Lob. <a href="https://lob.com/support/contact#contact" target="_blank">Contact Sales</a> if\n    you want access to this feature.\n\n  * `In Transit` - The mailpiece is being processed at the entry/origin facility.\n\n  * `In Local Area` - The mailpiece is being processed at the destination facility.\n\n  * `Processed for Delivery` - The mailpiece has been greenlit for\n    delivery at the recipient\'s nearest postal facility. The mailpiece\n    should reach the mailbox within 1 business day of this tracking\n    event.\n\n  * `Delivered` - The mail piece has been delivered to \n    the recipient’s address. The final scan is generated when the mail \n    carrier\'s GPS unit leaves the delivery area.\n\n  * `Re-Routed` - The mailpiece is re-routed due to recipient change of\n    address, address errors, or USPS relabeling of barcode/ID tag\n    area.\n\n  * `Returned to Sender` - The mailpiece is being returned to sender due\n    to barcode, ID tag area, or address errors.\n  \n  * `International Exit` - The mail piece has been processed to \n    ship to a destination abroad. This is typically the last \n    scan a US-originated international mail piece will receive \n    from the USPS.\n\n<a href="https://help.lob.com/print-and-mail/getting-data-and-results/tracking-your-mail#mailed-tracking-events-4" target="_blank">More about tracking</a>\n',
        },
      ),
      details: Type.Optional(
        Type.Union([
          Type.Null({ description: 'Will be `null` for `type=normal` events' }),
          Type.Null(),
        ]),
      ),
      location: Type.Optional(
        Type.Union([
          Type.String({
            description:
              'The zip code in which the scan event occurred. Null for `Mailed` events.\n',
          }),
          Type.Null(),
        ]),
      ),
    }),
  ],
  { ref: 'tracking_event_normal' },
)

export type TrackingEventNormal = Static<typeof TrackingEventNormalSchema>

export const SendDateSchema = Type.Union([Type.Any(), Type.Any()], {
  ref: 'send_date',
  description:
    'A timestamp in ISO 8601 format which specifies a date after the current time and up to 180 days in the future to send the letter off for production. Setting a send date overrides the default [cancellation window](#section/Cancellation-Windows) applied to the mailpiece. Until the `send_date` has passed, the mailpiece can be canceled. If a date in the format `2017-11-01` is passed, it will evaluate to midnight UTC of that date (`2017-11-01T00:00:00.000Z`). If a datetime is passed, that exact time will be used. A `send_date` passed with no time zone will default to UTC, while a `send_date` passed with a time zone will be converted to UTC.',
})

export type SendDate = Static<typeof SendDateSchema>

export const MailTypeSchema = Type.Optional(
  Type.Union([Type.Literal('usps_first_class'), Type.Literal('usps_standard')], {
    ref: 'mail_type',
    description:
      'A string designating the mail postage type:\n* `usps_first_class` - (default)\n* `usps_standard` - a <a href="https://lob.com/pricing/print-mail#compare" target="_blank">cheaper option</a> which is\nless predictable and takes longer to deliver. `usps_standard` cannot be used with `4x6`\npostcards or for any postcards sent outside of the United States.\n',
    default: 'usps_first_class',
  }),
)

export type MailType = Static<typeof MailTypeSchema>

export const ThumbnailSchema = Type.Object(
  {
    small: Type.Optional(SignedLinkSchema),
    medium: Type.Optional(SignedLinkSchema),
    large: Type.Optional(SignedLinkSchema),
  },
  { ref: 'thumbnail' },
)

export type Thumbnail = Static<typeof ThumbnailSchema>

export const ExpectedDeliveryDateSchema = Type.String({
  ref: 'expected_delivery_date',
  format: 'date',
  description:
    "A date in YYYY-MM-DD format of the mailpiece's expected delivery date based on its `send_date`.",
})

export type ExpectedDeliveryDate = Static<typeof ExpectedDeliveryDateSchema>

export const GeneratedSchema = Type.Object(
  {
    to: AddressSchema,
    carrier: Type.Optional(Type.Literal('USPS', { default: 'USPS' })),
    thumbnails: Type.Optional(Type.Array(ThumbnailSchema)),
    expected_delivery_date: Type.Optional(ExpectedDeliveryDateSchema),
    date_created: Type.Optional(DateCreatedSchema),
    date_modified: Type.Optional(DateModifiedSchema),
    deleted: Type.Optional(DeletedSchema),
  },
  { ref: 'generated' },
)

export type Generated = Static<typeof GeneratedSchema>

export const FromSchema = Type.Object({ from: Type.Optional(AddressSchema) }, { ref: 'from' })

export type From = Static<typeof FromSchema>

export const VrsnIdSchema = Type.String({
  ref: 'vrsn_id',
  pattern: '^vrsn_[a-zA-Z0-9]+$',
  description: 'Unique identifier prefixed with `vrsn_`.',
})

export type VrsnId = Static<typeof VrsnIdSchema>

export const CampaignIdSchema = Type.Union([
  Type.String({
    ref: 'campaign_id',
    pattern: '^(cmp|camp)_[a-zA-Z0-9]+$',
    description:
      'Denotes resources created by the provided campaign id, prefixed with `cmp_`. In the case of snap packs, booklets, and letters with size `us_legal`, however, the campaign id is prefixed with `camp_` instead of `cmp_`.',
  }),
  Type.Null(),
])

export type CampaignId = Static<typeof CampaignIdSchema>

export const BookletUseTypeSchema = Type.Union([
  Type.Union([Type.Literal('marketing'), Type.Literal('operational')], {
    ref: 'booklet_use_type',
    description:
      'The use type for each mailpiece. Can be one of marketing, operational, or null. Null use_type is only allowed if an account default use_type is selected in Account Settings. For more information on use_type, see our  [Help Center article](https://help.lob.com/print-and-mail/building-a-mail-strategy/managing-mail-settings/declaring-mail-use-type).',
  }),
  Type.Null(),
])

export type BookletUseType = Static<typeof BookletUseTypeSchema>

export const BookletSizeSchema = Type.Optional(
  Type.Literal('8.375x5.375', {
    ref: 'booklet_size',
    description: 'Specifies the size of the booklet.\n',
    default: '8.375x5.375',
  }),
)

export type BookletSize = Static<typeof BookletSizeSchema>

export const BookletPagesSchema = Type.Integer({
  ref: 'booklet_pages',
  description:
    'Pages specifies the total number of pages in a booklet, where four pages make up one sheet. Pages must always be in increments of four to maintain booklet integrity. For a booklet with dimensions of 8.375x5.375 inches, we allow for 8, 12, 16, 20, 24, 28, or 32 pages.',
})

export type BookletPages = Static<typeof BookletPagesSchema>

export const StatusSchema = Type.Union(
  [Type.Literal('processed'), Type.Literal('rendered'), Type.Literal('failed')],
  {
    ref: 'status',
    description:
      'A string describing the PDF render status:\n* `processed` - the rendering process is currently in progress.\n* `rendered` - a PDF has been successfully rendered of the mailpiece.\n* `failed` - one or more issues has caused the rendering process to fail.\n',
  },
)

export type Status = Static<typeof StatusSchema>

export const BookletSourceMaterialSchema = Type.Optional(
  Type.Literal('60# Gloss Text', {
    ref: 'booklet_source_material',
    description:
      "Defines the material used to create the mail piece, specifically for booklets.  This property is directly tied to the size of the booklet, ensuring that the appropriate material is selected based on the booklet's dimensions. For booklets with `size` equal to `8.375x5.375` inches, the default source material is `60# Gloss Text`.",
    default: '60# Gloss Text',
  }),
)

export type BookletSourceMaterial = Static<typeof BookletSourceMaterialSchema>

export const FailureReasonErrorSchema = Type.Object(
  {
    url: Type.Optional(
      Type.Union([Type.String({ description: 'Failed URL of asset' }), Type.Null()]),
    ),
    host: Type.Optional(Type.Union([Type.String({ description: 'URL host' }), Type.Null()])),
    path: Type.Optional(Type.Union([Type.String({ description: 'URL path' }), Type.Null()])),
    protocol: Type.Optional(
      Type.Union([Type.String({ description: 'Network protocol' }), Type.Null()]),
    ),
    remediation: Type.Optional(
      Type.Union([
        Type.String({ description: 'Instructions on how to resolve the error' }),
        Type.Null(),
      ]),
    ),
    error_type: Type.Optional(
      Type.Union([
        Type.String({ description: 'HTTP response status code message or service defined error' }),
        Type.Null(),
      ]),
    ),
    status_code: Type.Optional(
      Type.Union([
        Type.Number({ description: 'HTTP response status codes if the error is asset related' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'failure_reason_error', description: 'Failure error details' },
)

export type FailureReasonError = Static<typeof FailureReasonErrorSchema>

export const FailureReasonSchema = Type.Object(
  {
    remediation: Type.Optional(
      Type.String({ description: 'Instructions on how to resolve the error' }),
    ),
    failure_reason: Type.Optional(Type.String({ description: 'Reason failure occurred' })),
    errors: Type.Optional(Type.Union([Type.Array(FailureReasonErrorSchema), Type.Null()])),
  },
  {
    ref: 'failure_reason',
    description: 'An object describing the reason for failure if the resource failed to render.',
  },
)

export type FailureReason = Static<typeof FailureReasonSchema>

export const BookletGeneratedBaseSchema = Type.Intersect(
  [
    GeneratedSchema,
    FromSchema,
    Type.Object({
      url: Type.Optional(SignedLinkSchema),
      id: BookletIdSchema,
      template_id: Type.Optional(
        Type.Intersect([
          Type.Any({ description: 'The unique ID of the HTML template used for the booklet.' }),
          TmplIdSchema,
        ]),
      ),
      template_version_id: Type.Optional(
        Type.Intersect([
          Type.String({
            description:
              'The unique ID of the specific version of the HTML template used for the booklet.',
          }),
          VrsnIdSchema,
        ]),
      ),
      campaign_id: Type.Optional(CampaignIdSchema),
      use_type: BookletUseTypeSchema,
      size: Type.Optional(BookletSizeSchema),
      pages: Type.Optional(BookletPagesSchema),
      fsc: Type.Optional(
        Type.Boolean({
          description:
            'This is in beta. Contact support@lob.com or your account contact to learn more.',
          default: false,
        }),
      ),
      status: Type.Optional(StatusSchema),
      source_material: Type.Optional(BookletSourceMaterialSchema),
      failure_reason: Type.Optional(Type.Union([FailureReasonSchema, Type.Null()])),
      object: Type.Optional(
        Type.Literal('booklet', { description: 'Value is resource type.', default: 'booklet' }),
      ),
      from: Type.Unknown(),
    }),
  ],
  { ref: 'booklet_generated_base' },
)

export type BookletGeneratedBase = Static<typeof BookletGeneratedBaseSchema>

export const BookletSchema = Type.Intersect(
  [
    Type.Object({
      tracking_events: Type.Optional(
        Type.Array(TrackingEventNormalSchema, {
          description: 'An array of tracking events ordered by ascending `time`.',
        }),
      ),
      description: Type.Optional(ResourceDescriptionSchema),
      metadata: Type.Optional(MetadataSchema),
      merge_variables: Type.Optional(MergeVariablesSchema),
      send_date: Type.Optional(SendDateSchema),
      mail_type: Type.Optional(MailTypeSchema),
    }),
    BookletGeneratedBaseSchema,
  ],
  { ref: 'booklet' },
)

export type Booklet = Static<typeof BookletSchema>

export const BookletDeletionSchema = Type.Object(
  { id: Type.Optional(BookletIdSchema), deleted: Type.Optional(DeletedSchema) },
  {
    ref: 'booklet_deletion',
    description:
      "Lob uses RESTful HTTP response codes to indicate success or failure of an API request. In general, 2xx indicates success, 4xx indicate an input error, and 5xx indicates an error on Lob's end.",
  },
)

export type BookletDeletion = Static<typeof BookletDeletionSchema>

export const PrintSpeedSchema = Type.Optional(
  Type.Union([
    Type.Literal('core', {
      ref: 'print_speed',
      description:
        'A string designating the mail speed type:\n* `core` - 2 production business days\n',
      default: 'core',
    }),
    Type.Null(),
  ]),
)

export type PrintSpeed = Static<typeof PrintSpeedSchema>

export const EditableSchema = Type.Object(
  {
    description: Type.Optional(ResourceDescriptionSchema),
    metadata: Type.Optional(MetadataSchema),
    mail_type: Type.Optional(MailTypeSchema),
    merge_variables: Type.Optional(MergeVariablesSchema),
    send_date: Type.Optional(SendDateSchema),
    print_speed: Type.Optional(PrintSpeedSchema),
  },
  { ref: 'editable' },
)

export type Editable = Static<typeof EditableSchema>

export const BookletFileSchema = Type.Union(
  [
    HtmlStringSchema,
    TmplIdSchema,
    RemoteFileUrlSchema,
    Type.String({ pattern: '^(?!https://)[a-zA-Z0-9@:%._+~#=/]{1,256}.(html?|pdf)$' }),
  ],
  {
    ref: 'booklet_file',
    description:
      'Notes:\n- HTML merge variables should not include delimiting whitespace.\n- All pages of a supplied PDF file must be sized per the `size` attribute, while supplied HTML will be rendered and trimmed to as many `size` pages as necessary.\n- For design specifications, please see our <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/letter_template.pdf" target="_blank">PDF</a> and [HTML](#section/HTML-Examples) templates.\nSee <a href="https://lob.com/pricing/print-mail#compare" target="_blank">pricing</a> for extra costs incurred.',
  },
)

export type BookletFile = Static<typeof BookletFileSchema>

export const BillingGroupIdSchema = Type.String({
  ref: 'billing_group_id',
  description:
    'An optional string with the billing group ID to tag your usage with. Is used for billing purposes. Requires special activation to use. See <a href="#tag/Billing-Groups">Billing Group API</a> for more information.',
})

export type BillingGroupId = Static<typeof BillingGroupIdSchema>

export const QrCodeSchema = Type.Object(
  {
    position: Type.Literal('relative', {
      description:
        "Sets how a QR code is being positioned in the document. Together with this, you should provide one of 'top' or 'bottom', and one of 'left' or 'right'.",
    }),
    top: Type.Optional(
      Type.Number({
        description:
          'Vertical distance (in inches) to place QR code from the top. Only allowed if "bottom" isn\'t provided.',
      }),
    ),
    right: Type.Optional(
      Type.Number({
        description:
          'Horizontal distance (in inches) to place QR code from the right. Only allowed if "left" isn\'t provided.',
      }),
    ),
    left: Type.Optional(
      Type.Number({
        description:
          'Horizontal distance (in inches) to place QR code from the left. Only allowed if "right" isn\'t provided.',
      }),
    ),
    bottom: Type.Optional(
      Type.Number({
        description:
          'Vertical distance (in inches) to place QR code from the bottom. Only allowed if "top" isn\'t provided.',
      }),
    ),
    redirect_url: Type.String({
      description:
        'The url to redirect the user when a QR code is scanned. The URL can be a literal URL, a template URL containing merge variables, or consist entirely of merge variables. For example, `https://www.example.com` or `https://www.example.com?q={{name}}` or `{{name}}`, respectively. When a merge variable exists in the URL, it is replaced with data from merge_variables. If the variable does not exist, then nothing with be replaced and the destination URL will be the same as the input URL. More details on merge variables can be found in <a href="https://help.lob.com/print-and-mail/designing-mail-creatives/adding-qr-codes#destination-url-and-redirects" target="_blank">our help center</a>.',
    }),
    width: Type.Number({
      description:
        'The size (in inches) of the QR code with a minimum of 1 inch. All QR codes are generated as a square.',
    }),
    pages: Type.Optional(
      Type.String({
        description:
          'Specify the pages where the QR code should be stamped in a comma separated format. Your QR code can be printed in the same position on multiple pages. For postcards, the values should either be "front", "back" (for either front or back) or "front,back" (for the QR code to be printed on both sides). For self-mailers and snap packs, the values should either be "inside", "outside" (for either inside or outside) or "inside,outside" (for the QR code to be printed on both sides). For letters and booklets, the values can be specific page numbers ("1", "3"), page number ranges such as "1-3", or a comma separated combination of both ("1,3,5-7").',
      }),
    ),
    logo: Type.Optional(
      Type.Object(
        {
          url: Type.Optional(
            Type.String({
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
    style: Type.Optional(
      Type.Object(
        {
          background_color: Type.Optional(
            Type.String({
              pattern: '^#[A-Fa-f0-9]{6}$',
              description:
                'The background color of the QR code in hexadecimal format. For example, `#000000` is black and `#FFFFFF` is white.',
            }),
          ),
          foreground_color: Type.Optional(
            Type.String({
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
  {
    ref: 'qr_code',
    description: 'Customize and place a QR code on the creative at the required position.',
  },
)

export type QrCode = Static<typeof QrCodeSchema>

export const BookletEditableSchema = Type.Intersect(
  [
    InputToSchema,
    InputFromSchema,
    EditableSchema,
    Type.Object({
      file: BookletFileSchema,
      mail_type: Type.Optional(MailTypeSchema),
      billing_group_id: Type.Optional(BillingGroupIdSchema),
      qr_code: Type.Optional(QrCodeSchema),
      use_type: BookletUseTypeSchema,
      fsc: Type.Optional(
        Type.Boolean({
          description:
            'This is in beta. Contact support@lob.com or your account contact to learn more. Not available for `A4` and `us_legal` letter size.',
          default: false,
        }),
      ),
      size: BookletSizeSchema,
      pages: BookletPagesSchema,
      source_material: Type.Optional(BookletSourceMaterialSchema),
      print_speed: Type.Optional(PrintSpeedSchema),
      to: Type.Unknown(),
      from: Type.Unknown(),
    }),
  ],
  { ref: 'booklet_editable' },
)

export type BookletEditable = Static<typeof BookletEditableSchema>

export const BuckslipDescriptionSchema = Type.Union([
  Type.String({
    ref: 'buckslip_description',
    maxLength: 255,
    description: 'Description of the buckslip.',
  }),
  Type.Null(),
])

export type BuckslipDescription = Static<typeof BuckslipDescriptionSchema>

export const BuckslipBaseSchema = Type.Object(
  {
    description: Type.Optional(BuckslipDescriptionSchema),
    size: Type.Optional(
      Type.Literal('8.75x3.75', { description: 'The size of the buckslip', default: '8.75x3.75' }),
    ),
  },
  { ref: 'buckslip_base' },
)

export type BuckslipBase = Static<typeof BuckslipBaseSchema>

export const BuckslipIdSchema = Type.String({
  ref: 'buckslip_id',
  pattern: '^bck_[a-zA-Z0-9]+$',
  description: 'Unique identifier prefixed with `bck_`.',
})

export type BuckslipId = Static<typeof BuckslipIdSchema>

export const BoIdSchema = Type.String({
  ref: 'bo_id',
  pattern: '^bo_[a-zA-Z0-9]+$',
  description: 'Unique identifier prefixed with `bo_`.',
})

export type BoId = Static<typeof BoIdSchema>

export const BuckslipOrderSchema = Type.Intersect(
  [
    LobBaseSchema,
    Type.Object({
      id: Type.Optional(BoIdSchema),
      buckslip_id: Type.Optional(BuckslipIdSchema),
      status: Type.Optional(
        Type.Union(
          [
            Type.Literal('pending'),
            Type.Literal('printing'),
            Type.Literal('available'),
            Type.Literal('cancelled'),
            Type.Literal('depleted'),
          ],
          { description: 'The status of the buckslip order.' },
        ),
      ),
      quantity_ordered: Type.Optional(
        Type.Number({ description: 'The quantity of buckslips ordered.', default: 0 }),
      ),
      unit_price: Type.Optional(
        Type.Number({ description: 'The unit price for the buckslip order.', default: 0 }),
      ),
      inventory: Type.Optional(
        Type.Number({ description: 'The inventory of the buckslip order.', default: 0 }),
      ),
      cancelled_reason: Type.Optional(Type.String({ description: 'The reason for cancellation.' })),
      availability_date: Type.Optional(
        Type.String({
          format: 'date-time',
          description: 'A timestamp in ISO 8601 format of the date the resource was created.',
        }),
      ),
      expected_availability_date: Type.Optional(
        Type.String({
          format: 'date-time',
          description: 'The fixed deadline for the buckslips to be printed.',
        }),
      ),
    }),
  ],
  { ref: 'buckslip_order' },
)

export type BuckslipOrder = Static<typeof BuckslipOrderSchema>

export const BuckslipSchema = Type.Intersect(
  [
    LobBaseSchema,
    BuckslipBaseSchema,
    Type.Any(),
    Type.Object({
      id: BuckslipIdSchema,
      auto_reorder: Type.Optional(
        Type.Boolean({
          description: 'True if the buckslips should be auto-reordered.',
          default: false,
        }),
      ),
      reorder_quantity: Type.Union([
        Type.Integer({ description: 'The number of buckslips to be reordered.' }),
        Type.Null(),
      ]),
      threshold_amount: Type.Optional(
        Type.Integer({ description: 'The threshold amount of the buckslip', default: 0 }),
      ),
      url: Type.String({
        format: 'uri',
        minLength: 1,
        maxLength: 2083,
        description: 'The signed link for the buckslip.',
      }),
      raw_url: Type.String({
        format: 'uri',
        minLength: 1,
        maxLength: 2083,
        description: 'The raw URL of the buckslip.',
      }),
      front_original_url: Type.String({
        format: 'uri',
        minLength: 1,
        maxLength: 2083,
        description: 'The original URL of the front template.',
      }),
      back_original_url: Type.String({
        format: 'uri',
        minLength: 1,
        maxLength: 2083,
        description: 'The original URL of the back template.',
      }),
      thumbnails: Type.Array(ThumbnailSchema),
      available_quantity: Type.Optional(
        Type.Number({ description: 'The available quantity of buckslips.', default: 0 }),
      ),
      allocated_quantity: Type.Optional(
        Type.Number({ description: 'The allocated quantity of buckslips.', default: 0 }),
      ),
      onhand_quantity: Type.Optional(
        Type.Number({ description: 'The onhand quantity of buckslips.', default: 0 }),
      ),
      pending_quantity: Type.Optional(
        Type.Number({ description: 'The pending quantity of buckslips.', default: 0 }),
      ),
      projected_quantity: Type.Optional(
        Type.Number({
          description: 'The sum of pending and onhand quantities of buckslips.',
          default: 0,
        }),
      ),
      buckslip_orders: Type.Array(BuckslipOrderSchema, {
        minItems: 0,
        description: 'An array of buckslip orders that are associated with the buckslip.',
      }),
      stock: Type.Union([Type.Literal('text'), Type.Literal('cover')]),
      weight: Type.Literal('80#'),
      finish: Type.Union([Type.Literal('gloss'), Type.Literal('matte')]),
      status: Type.Union([
        Type.Literal('processed'),
        Type.Literal('rendered'),
        Type.Literal('failed'),
      ]),
      object: Type.Optional(
        Type.Literal('buckslip', { description: 'object', default: 'buckslip' }),
      ),
    }),
  ],
  { ref: 'buckslip' },
)

export type Buckslip = Static<typeof BuckslipSchema>

export const BuckslipEditableSchema = Type.Intersect(
  [
    BuckslipBaseSchema,
    Type.Object({
      front: Type.Union([RemoteFileUrlSchema, LocalFilePathSchema], {
        description: 'A PDF template for the front of the buckslip',
      }),
      back: Type.Optional(
        Type.Union([RemoteFileUrlSchema, LocalFilePathSchema], {
          description: 'A PDF template for the back of the buckslip',
        }),
      ),
    }),
  ],
  { ref: 'buckslip_editable' },
)

export type BuckslipEditable = Static<typeof BuckslipEditableSchema>

export const BuckslipDeletionSchema = Type.Object(
  { id: Type.Optional(BuckslipIdSchema), deleted: Type.Optional(DeletedSchema) },
  {
    ref: 'buckslip_deletion',
    description:
      "Lob uses RESTful HTTP response codes to indicate success or failure of an API request. In general, 2xx indicates success, 4xx indicate an input error, and 5xx indicates an error on Lob's end.",
  },
)

export type BuckslipDeletion = Static<typeof BuckslipDeletionSchema>

export const BuckslipUpdatableSchema = Type.Object(
  {
    description: Type.Optional(BuckslipDescriptionSchema),
    auto_reorder: Type.Optional(Type.Boolean({ description: 'Allows for auto reordering' })),
    reorder_quantity: Type.Optional(
      Type.Number({
        minimum: 5000,
        maximum: 10000000,
        description:
          'The quantity of items to be reordered (only required when auto_reorder is true).',
      }),
    ),
  },
  { ref: 'buckslip_updatable' },
)

export type BuckslipUpdatable = Static<typeof BuckslipUpdatableSchema>

export const BuckslipOrderEditableSchema = Type.Object(
  {
    quantity: Type.Integer({
      minimum: 5000,
      maximum: 10000000,
      description: 'The quantity of buckslips in the order (minimum 5,000).',
    }),
  },
  { ref: 'buckslip_order_editable' },
)

export type BuckslipOrderEditable = Static<typeof BuckslipOrderEditableSchema>

export const RecipientSchema = Type.Union([
  Type.String({
    ref: 'recipient',
    maxLength: 500,
    description: "The intended recipient, typically a person's or firm's name.",
  }),
  Type.Null(),
])

export type Recipient = Static<typeof RecipientSchema>

export const PrimaryLineUsSchema = Type.String({
  ref: 'primary_line_us',
  maxLength: 200,
  description:
    'The primary delivery line (usually the street address) of the address.\nCombination of the following applicable `components`:\n* `primary_number`\n* `street_predirection`\n* `street_name`\n* `street_suffix`\n* `street_postdirection`\n* `secondary_designator`\n* `secondary_number`\n* `pmb_designator`\n* `pmb_number`\n',
})

export type PrimaryLineUs = Static<typeof PrimaryLineUsSchema>

export const SecondaryLineSchema = Type.String({
  ref: 'secondary_line',
  maxLength: 200,
  description:
    'The secondary delivery line of the address. This field is typically empty but may contain information if `primary_line` is too long.\n',
})

export type SecondaryLine = Static<typeof SecondaryLineSchema>

export const UrbanizationSchema = Type.String({
  ref: 'urbanization',
  maxLength: 200,
  description:
    'Only present for addresses in Puerto Rico. An urbanization refers to an area, sector, or development within a city. See <a href="https://pe.usps.com/text/pub28/28api_008.htm#:~:text=I51.,-4%20Urbanizations&text=In%20Puerto%20Rico%2C%20identical%20street,placed%20before%20the%20urbanization%20name." target="_blank">USPS documentation</a> for clarification.\n',
})

export type Urbanization = Static<typeof UrbanizationSchema>

export const CityNoDescriptionSchema = Type.String({ ref: 'city_no_description', maxLength: 200 })

export type CityNoDescription = Static<typeof CityNoDescriptionSchema>

export const ZipCodeSchema = Type.String({ ref: 'zip_code', pattern: '^\\d{5}((-)?\\d{4})?$' })

export type ZipCode = Static<typeof ZipCodeSchema>

export const MultipleComponentsSchema = Type.Intersect(
  [
    Type.Union([Type.Any(), Type.Any()]),
    Type.Object({
      recipient: Type.Optional(RecipientSchema),
      primary_line: PrimaryLineUsSchema,
      secondary_line: Type.Optional(SecondaryLineSchema),
      urbanization: Type.Optional(UrbanizationSchema),
      city: Type.Optional(
        Type.Intersect([
          CityNoDescriptionSchema,
          Type.String({
            description:
              'The name of the city. `city` and `state` are required if no `zip_code` is passed.',
          }),
        ]),
      ),
      state: Type.Optional(
        Type.String({
          maxLength: 50,
          description:
            'The <a href="https://en.wikipedia.org/wiki/ISO_3166-2:US" target="_blank">ISO 3166-2</a> two letter code or subdivision name for the state. `city` and `state` are required if no `zip_code` is passed.',
        }),
      ),
      zip_code: Type.Optional(
        Type.Intersect([
          Type.Any({
            description:
              'Required if `city` and `state` are not passed in. If included, must be formatted as a US ZIP or ZIP+4 (e.g. `94107`, `941072282`, `94107-2282`).',
          }),
          ZipCodeSchema,
        ]),
      ),
    }),
  ],
  { ref: 'multiple_components' },
)

export type MultipleComponents = Static<typeof MultipleComponentsSchema>

export const MultipleComponentsListSchema = Type.Object(
  { addresses: Type.Array(MultipleComponentsSchema, { minItems: 1, maxItems: 20 }) },
  { ref: 'multiple_components_list' },
)

export type MultipleComponentsList = Static<typeof MultipleComponentsListSchema>

export const UsVerIdSchema = Type.String({
  ref: 'us_ver_id',
  pattern: '^us_ver_[a-zA-Z0-9_]+$',
  description: 'Unique identifier prefixed with `us_ver_`.',
})

export type UsVerId = Static<typeof UsVerIdSchema>

export const PrimaryNumberSchema = Type.String({
  ref: 'primary_number',
  description:
    'The numeric or alphanumeric part of an address preceding the street name. Often the house, building, or PO Box number.',
})

export type PrimaryNumber = Static<typeof PrimaryNumberSchema>

export const StreetNameSchema = Type.String({
  ref: 'street_name',
  description: 'The name of the street.',
})

export type StreetName = Static<typeof StreetNameSchema>

export const CitySchema = Type.Intersect(
  [CityNoDescriptionSchema, Type.String({ description: 'The name of the city.' })],
  { ref: 'city' },
)

export type City = Static<typeof CitySchema>

export const StateSchema = Type.String({
  ref: 'state',
  maxLength: 2,
  description:
    'The <a href="https://en.wikipedia.org/wiki/ISO_3166-2" target="_blank">ISO 3166-2</a> two letter code for the state.\n',
})

export type State = Static<typeof StateSchema>

export const ZipCodePlus4Schema = Type.String({ ref: 'zip_code_plus_4', pattern: '^\\d{4}$' })

export type ZipCodePlus4 = Static<typeof ZipCodePlus4Schema>

export const ZipCodeTypeSchema = Type.Union(
  [
    Type.Literal('standard'),
    Type.Literal('po_box'),
    Type.Literal('unique'),
    Type.Literal('military'),
    Type.Literal(''),
  ],
  {
    ref: 'zip_code_type',
    description:
      'A description of the ZIP code type. For more detailed information about\neach ZIP code type, see [US Verification Details](#tag/US-Verification-Types).\n',
  },
)

export type ZipCodeType = Static<typeof ZipCodeTypeSchema>

export const CountySchema = Type.String({
  ref: 'county',
  description: 'County name of the address city.',
})

export type County = Static<typeof CountySchema>

export const CountyFipsSchema = Type.String({
  ref: 'county_fips',
  pattern: '\\d{5}',
  description:
    'A 5-digit <a href="https://en.wikipedia.org/wiki/FIPS_county_code" target="_blank">FIPS county code</a> which uniquely identifies `components[county]`. It consists of a 2-digit state code and a 3-digit county code.\n',
})

export type CountyFips = Static<typeof CountyFipsSchema>

export const UsComponentsSchema = Type.Object(
  {
    primary_number: PrimaryNumberSchema,
    street_predirection: Type.Union(
      [
        Type.Literal('N'),
        Type.Literal('S'),
        Type.Literal('E'),
        Type.Literal('W'),
        Type.Literal('NE'),
        Type.Literal('SW'),
        Type.Literal('SE'),
        Type.Literal('NW'),
        Type.Literal(''),
      ],
      {
        description:
          'Geographic direction preceding a street name (`N`, `S`, `E`, `W`, `NE`, `SW`, `SE`, `NW`).\n',
      },
    ),
    street_name: StreetNameSchema,
    street_suffix: Type.String({
      description:
        'The standard USPS abbreviation for the street suffix (`ST`, `AVE`, `BLVD`, etc).\n',
    }),
    street_postdirection: Type.Union(
      [
        Type.Literal('N'),
        Type.Literal('S'),
        Type.Literal('E'),
        Type.Literal('W'),
        Type.Literal('NE'),
        Type.Literal('SW'),
        Type.Literal('SE'),
        Type.Literal('NW'),
        Type.Literal(''),
      ],
      {
        description:
          'Geographic direction following a street name (`N`, `S`, `E`, `W`, `NE`, `SW`, `SE`, `NW`).\n',
      },
    ),
    secondary_designator: Type.String({
      description:
        'The standard USPS abbreviation describing the `components[secondary_number]` (`STE`, `APT`, `BLDG`, etc).\n',
    }),
    secondary_number: Type.String({ description: 'Number of the apartment/unit/etc.\n' }),
    pmb_designator: Type.String({
      description:
        'Designator of a <a href="https://en.wikipedia.org/wiki/Commercial_mail_receiving_agency" target="_blank">CMRA-authorized</a> private mailbox.\n',
    }),
    pmb_number: Type.String({
      description:
        'Number of a <a href="https://en.wikipedia.org/wiki/Commercial_mail_receiving_agency" target="_blank">CMRA-authorized</a> private mailbox.\n',
    }),
    extra_secondary_designator: Type.String({
      description:
        'An extra (often unnecessary) secondary designator provided with the input address.\n',
    }),
    extra_secondary_number: Type.String({
      description:
        'An extra (often unnecessary) secondary number provided with the input address.\n',
    }),
    city: CitySchema,
    state: StateSchema,
    zip_code: Type.String({ pattern: '^\\d{5}$', description: 'The 5-digit ZIP code' }),
    zip_code_plus_4: Type.Intersect([
      Type.Any({ description: 'The 4-digit ZIP add-on code' }),
      ZipCodePlus4Schema,
    ]),
    zip_code_type: ZipCodeTypeSchema,
    delivery_point_barcode: Type.String({
      description:
        'A 12-digit identifier that uniquely identifies a delivery point (location where mail can be sent and received). It consists of the 5-digit ZIP code (`zip_code`), 4-digit ZIP+4 add-on (`zip_code_plus_4`), 2-digit delivery point, and 1-digit delivery point check digit.\n',
    }),
    address_type: Type.Union(
      [Type.Literal('residential'), Type.Literal('commercial'), Type.Literal('')],
      {
        description:
          'Uses USPS\'s <a href="https://www.usps.com/nationalpremieraccounts/rdi.htm" target="_blank">Residential Delivery Indicator (RDI)</a> to identify\nwhether an address is classified as residential or\nbusiness. Possible values are:\n* `residential` –– The address is residential or a PO Box.\n* `commercial` –– The address is commercial.\n* `\'\'` –– Not enough information provided to be determined.\n',
      },
    ),
    record_type: Type.Union(
      [
        Type.Literal('street'),
        Type.Literal('highrise'),
        Type.Literal('firm'),
        Type.Literal('po_box'),
        Type.Literal('rural_route'),
        Type.Literal('general_delivery'),
        Type.Literal(''),
      ],
      {
        description:
          'A description of the type of address. Populated if a DPV match is made (`deliverability_analysis[dpv_confirmation]`\nis `Y`, `S`, or `D`). For more detailed information about each record type, see\n[US Verification Details](#tag/US-Verification-Types).\n',
      },
    ),
    default_building_address: Type.Boolean({
      description:
        'Designates whether or not the address is the default address for a building containing multiple delivery points.\n',
    }),
    county: CountySchema,
    county_fips: CountyFipsSchema,
    carrier_route: Type.String({
      description: 'A 4-character code assigned to a mail delivery route within a ZIP code.\n',
    }),
    carrier_route_type: Type.Union(
      [
        Type.Literal('city_delivery'),
        Type.Literal('rural_route'),
        Type.Literal('highway_contract'),
        Type.Literal('po_box'),
        Type.Literal('general_delivery'),
      ],
      {
        description:
          'The type of `components[carrier_route]`. For more detailed information about\neach carrier route type, see [US Verification Details](#tag/US-Verification-Types).\n',
      },
    ),
    po_box_only_flag: Type.Union([Type.Literal('Y'), Type.Literal('N'), Type.Literal('')], {
      description:
        'Indicates the mailing facility for an address only supports PO Box deliveries and other forms of mail delivery are not available.\n',
    }),
    latitude: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'A positive or negative decimal indicating the geographic latitude of the address, specifying the north-to-south position of a location. This should be used with `longitude` to pinpoint locations on a map. Will not be returned for undeliverable addresses or military addresses (state is `AA`, `AE`, or `AP`).\n',
        }),
        Type.Null(),
      ]),
    ),
    longitude: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'A positive or negative decimal indicating the geographic longitude of the address, specifying the north-to-south position of a location. This should be used with `latitude` to pinpoint locations on a map. Will not be returned for undeliverable addresses or military addresses (state is `AA`, `AE`, or `AP`).\n',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'us_components',
    description: 'A nested object containing a breakdown of each component of an address.',
  },
)

export type UsComponents = Static<typeof UsComponentsSchema>

export const DpvFootnoteSchema = Type.Union(
  [
    Type.Literal('AA'),
    Type.Literal('A1'),
    Type.Literal('BB'),
    Type.Literal('CC'),
    Type.Literal('N1'),
    Type.Literal('F1'),
    Type.Literal('G1'),
    Type.Literal('U1'),
    Type.Literal('M1'),
    Type.Literal('M3'),
    Type.Literal('P1'),
    Type.Literal('P3'),
    Type.Literal('R1'),
    Type.Literal('R7'),
    Type.Literal('RR'),
  ],
  { ref: 'dpv_footnote', examples: ['AA'] },
)

export type DpvFootnote = Static<typeof DpvFootnoteSchema>

export const DeliverabilityAnalysisSchema = Type.Object(
  {
    dpv_confirmation: Type.Union(
      [
        Type.Literal('Y'),
        Type.Literal('S'),
        Type.Literal('D'),
        Type.Literal('N'),
        Type.Literal(''),
      ],
      {
        description:
          "Result of Delivery Point Validation (DPV), which determines whether or not the address is deliverable by the USPS. Possible values are:\n* `Y` –– The address is deliverable by the USPS.\n* `S` –– The address is deliverable by removing the provided secondary unit designator. This information may be incorrect or unnecessary.\n* `D` –– The address is deliverable to the building's default address but is missing a secondary unit designator and/or number.\n  There is a chance the mail will not reach the intended recipient.\n* `N` –– The address is not deliverable according to the USPS, but parts of the address are valid (such as the street and ZIP code).\n* `''` –– This address is not deliverable. No matching street could be found within the city or ZIP code.\n",
        examples: ['Y'],
      },
    ),
    dpv_cmra: Type.Union([Type.Literal('Y'), Type.Literal('N'), Type.Literal('')], {
      description:
        'Indicates whether or not the address is <a href="https://en.wikipedia.org/wiki/Commercial_mail_receiving_agency" target="_blank">CMRA-authorized</a>. Possible values are:\n* `Y` –– Address is CMRA-authorized.\n* `N` –– Address is not CMRA-authorized.\n* `\'\'` –– A DPV match is not made (`deliverability_analysis[dpv_confirmation]` is `N` or an empty string).\n',
      examples: ['N'],
    }),
    dpv_vacant: Type.Union([Type.Literal('Y'), Type.Literal('N'), Type.Literal('')], {
      description:
        "Indicates that an address was once deliverable, but has become vacant and is no longer receiving deliveries. Possible values are:\n* `Y` –– Address is vacant.\n* `N` –– Address is not vacant.\n* `''` –– A DPV match is not made (`deliverability_analysis[dpv_confirmation]` is `N` or an empty string).\n",
      examples: ['N'],
    }),
    dpv_active: Type.Union([Type.Literal('Y'), Type.Literal('N'), Type.Literal('')], {
      description:
        "Corresponds to the USPS field `dpv_no_stat`. Indicates that an address has been vacated in the recent past, and is no longer receiving deliveries. If it's been unoccupied for 90+ days, or temporarily vacant, this will be flagged. Possible values are:\n* `Y` –– Address is active.\n* `N` –– Address is not active.\n* `''` –– A DPV match is not made (`deliverability_analysis[dpv_confirmation]` is `N` or an empty string).\n",
      examples: ['Y'],
    }),
    dpv_inactive_reason: Type.Union(
      [
        Type.Literal('01'),
        Type.Literal('02'),
        Type.Literal('03'),
        Type.Literal('04'),
        Type.Literal('05'),
        Type.Literal('06'),
        Type.Literal(''),
      ],
      {
        description:
          "Indicates the reason why an address is vacant or no longer receiving deliveries. Possible values are:\n* `01` –– Address does not receive mail from the USPS directly, but is serviced by a drop address.\n* `02` –– Address not yet deliverable.\n* `03` –– A DPV match is not made (`deliverability_analysis[dpv_confirmation]` is `N` or an empty string).\n* `04` –– Address is a College, Military Zone, or other type.\n* `05` –– Address no longer receives deliveries.\n* `06` –– Address is missing required secondary information.\n* `''` –– A DPV match is not made or the address is active.\n",
        examples: ['06'],
      },
    ),
    dpv_throwback: Type.Union([Type.Literal('Y'), Type.Literal('N'), Type.Literal('')], {
      description:
        "Indicates a street address for which mail is delivered to a PO Box. Possible values are:\n* `Y` –– Address is a PO Box throwback delivery point.\n* `N` –– Address is not a PO Box throwback delivery point.\n* `''` –– A DPV match is not made (`deliverability_analysis[dpv_confirmation]` is `N` or an empty string).\n",
      examples: ['N'],
    }),
    dpv_non_delivery_day_flag: Type.Union(
      [Type.Literal('Y'), Type.Literal('N'), Type.Literal('')],
      {
        description:
          "Indicates whether deliveries are not performed on one or more days of the week at an address. Possible values are:\n* `Y` –– Mail delivery does not occur on some days of the week.\n* `N` –– Mail delivery occurs every day of the week.\n* `''` –– A DPV match is not made (`deliverability_analysis[dpv_confirmation]` is `N` or an empty string).\n",
        examples: ['N'],
      },
    ),
    dpv_non_delivery_day_values: Type.String({
      description:
        "Indicates days of the week (starting on Sunday) deliveries are not performed at an address. For example:\n* `YNNNNNN` –– Mail delivery does not occur on Sunday's.\n* `NYNNNYN` –– Mail delivery does not occur on Monday's or Friday's.\n* `''` –– A DPV match is not made (`deliverability_analysis[dpv_confirmation]` is `N` or an empty string) or address receives mail every day of the week (`deliverability_analysis[dpv_non_delivery_day_flag]` is `N` or an empty string).\n",
      examples: ['YNNNNNN'],
    }),
    dpv_no_secure_location: Type.Union([Type.Literal('Y'), Type.Literal('N'), Type.Literal('')], {
      description:
        "Indicates packages to this address will not be left due to security concerns. Possible values are:\n* `Y` –– Address does not have a secure mailbox.\n* `N` –– Address has a secure mailbox.\n* `''` –– A DPV match is not made (`deliverability_analysis[dpv_confirmation]` is `N` or an empty string).\n",
      examples: ['N'],
    }),
    dpv_door_not_accessible: Type.Union([Type.Literal('Y'), Type.Literal('N'), Type.Literal('')], {
      description:
        "Indicates the door of the address is not accessible for mail delivery. Possible values are:\n* `Y` –– Door is not accessible.\n* `N` –– Door is accessible.\n* `''` –– A DPV match is not made (`deliverability_analysis[dpv_confirmation]` is `N` or an empty string).\n",
      examples: ['N'],
    }),
    dpv_footnotes: Type.Array(DpvFootnoteSchema, {
      description:
        'An array of 2-character strings that gives more insight into how `deliverability_analysis[dpv_confirmation]` was determined. Will always include at least 1 string, and can include up to 3. For details, see [US Verification Details](#tag/US-Verification-Types).\n',
      examples: [['AA', 'BB']],
    }),
    ews_match: Type.Boolean({
      description:
        'Indicates whether or not an address has been flagged in the <a href="https://docs.informatica.com/data-engineering/data-engineering-quality/10-4-0/address-validator-port-reference/postal-carrier-certification-data-ports/early-warning-system-return-code.html" target="_blank">Early Warning System</a>, meaning the address is under development and not yet ready to receive mail. However, it should become available in a few months.\n',
      examples: [false],
    }),
    lacs_indicator: Type.Union([Type.Literal('Y'), Type.Literal('N'), Type.Literal('')], {
      description:
        'Indicates whether this address has been converted by\n<a href="https://postalpro.usps.com/address-quality/lacslink" target="_blank">LACS<sup>Link</sup></a>.\nLACS<sup>Link</sup> corrects outdated addresses into their modern counterparts.\nPossible values are:\n* `Y` –– New address produced with a matching record in LACS<sup>Link</sup>.\n* `N` –– New address could not be produced with a matching record in LACS<sup>Link</sup>.\n* `\'\'` –– A DPV match is not made (`deliverability_analysis[dpv_confirmation]` is `N` or an empty string).\n',
      examples: [''],
    }),
    lacs_return_code: Type.String({
      description:
        "A code indicating how `deliverability_analysis[lacs_indicator]` was determined.\nPossible values are:\n* `A` — A new address was produced because a match was found in LACS<sup>Link</sup>.\n* `92` — A LACS<sup>Link</sup> record was matched after dropping secondary information.\n* `14` — A match was found in LACS<sup>Link</sup>, but could not be converted to a deliverable address.\n* `00` — A match was not found in LACS<sup>Link</sup>, and no new address was produced.\n* `''` — LACS<sup>Link</sup> was not attempted.\n",
      examples: [''],
    }),
    suite_return_code: Type.Union([Type.Literal('A'), Type.Literal('00'), Type.Literal('')], {
      description:
        'A return code that indicates whether the address was matched and corrected by\n<a href="https://postalpro.usps.com/address-quality-solutions/suitelink" target="_blank">Suite<sup>Link</sup></a>.\nSuite<sup>Link</sup> attempts to provide secondary information to business addresses.\nPossible values are:\n* `A` –– A Suite<sup>Link</sup> match was found and secondary information was added.\n* `00` –– A Suite<sup>Link</sup> match could not be found and no secondary information was added.\n* `\'\'` –– Suite<sup>Link</sup> lookup was not attempted.\n',
      examples: [''],
    }),
  },
  {
    ref: 'deliverability_analysis',
    description: 'A nested object containing a breakdown of the deliverability of an address.',
  },
)

export type DeliverabilityAnalysis = Static<typeof DeliverabilityAnalysisSchema>

export const LobConfidenceScoreSchema = Type.Object(
  {
    score: Type.Optional(
      Type.Union([
        Type.Number({
          minimum: 0,
          maximum: 100,
          description:
            'A numerical score between 0 and 100 that represents the percentage of mailpieces Lob has sent to this addresses that have been delivered successfully over the past 2 years. Will be `null` if no tracking data exists for this address.\n',
          default: null,
        }),
        Type.Null(),
      ]),
    ),
    level: Type.Union(
      [Type.Literal('high'), Type.Literal('medium'), Type.Literal('low'), Type.Literal('')],
      {
        description:
          'Indicates the likelihood that the address is a valid, mail-receiving address. Possible values are:\n  - `high` — Over 70% of mailpieces Lob has sent to this address were delivered successfully and recent mailings were also successful.\n  - `medium` — Between 40% and 70% of mailpieces Lob has sent to this address were delivered successfully.\n  - `low` — Less than 40% of mailpieces Lob has sent to this address were delivered successfully and recent mailings weren\'t successful.\n  - `""` — No tracking data exists for this address or lob deliverability was unable to find a corresponding level of mail success.\n',
      },
    ),
  },
  {
    ref: 'lob_confidence_score',
    description:
      'Lob Confidence Score is a nested object that provides a numerical value between 0-100 of the likelihood that an address is deliverable based on Lob’s mail delivery data to over half of US households.',
  },
)

export type LobConfidenceScore = Static<typeof LobConfidenceScoreSchema>

export const UsVerificationSchema = Type.Object(
  {
    id: Type.Optional(UsVerIdSchema),
    recipient: Type.Optional(RecipientSchema),
    primary_line: Type.Optional(PrimaryLineUsSchema),
    secondary_line: Type.Optional(SecondaryLineSchema),
    urbanization: Type.Optional(UrbanizationSchema),
    last_line: Type.Optional(
      Type.String({
        description:
          'Combination of the following applicable `components`:\n* City (`city`)\n* State (`state`)\n* ZIP code (`zip_code`)\n* ZIP+4 (`zip_code_plus_4`)\n',
      }),
    ),
    deliverability: Type.Optional(
      Type.Union(
        [
          Type.Literal('deliverable'),
          Type.Literal('deliverable_unnecessary_unit'),
          Type.Literal('deliverable_incorrect_unit'),
          Type.Literal('deliverable_missing_unit'),
          Type.Literal('undeliverable'),
        ],
        {
          description:
            "Summarizes the deliverability of the `us_verification` object.\nFor full details, see the `deliverability_analysis` field. Possible values are:\n* `deliverable` – The address is deliverable by the USPS.\n* `deliverable_unnecessary_unit` – The address is deliverable, but the secondary unit information is unnecessary.\n* `deliverable_incorrect_unit` – The address is deliverable to the building's default address but the secondary unit provided may not exist. There is a chance the mail will not reach the intended recipient.\n* `deliverable_missing_unit` – The address is deliverable to the building's default address but is missing secondary unit information. There is a chance the mail will not reach the intended recipient.\n* `undeliverable` – The address is not deliverable according to the USPS.\n",
        },
      ),
    ),
    valid_address: Type.Optional(
      Type.Union([Type.Literal(true), Type.Literal(false)], {
        description:
          'This field indicates whether an address was found in a more comprehensive address dataset that includes sources from the USPS, open source mapping data, and our proprietary mail delivery data.\nThis field can be interpreted as a representation of whether an address is a real location or not. Additionally a valid address may contradict the deliverability field since an address can be a real valid location but the USPS may not deliver to that address.\n',
      }),
    ),
    components: Type.Optional(UsComponentsSchema),
    deliverability_analysis: Type.Optional(DeliverabilityAnalysisSchema),
    lob_confidence_score: Type.Optional(LobConfidenceScoreSchema),
    object: Type.Optional(
      Type.Literal('us_verification', {
        description: 'Value is resource type.',
        default: 'us_verification',
      }),
    ),
  },
  { ref: 'us_verification' },
)

export type UsVerification = Static<typeof UsVerificationSchema>

export const UsVerificationsSchema = Type.Object(
  {
    addresses: Type.Array(Type.Union([UsVerificationSchema, ErrorSchema])),
    errors: Type.Boolean({
      description: 'Indicates whether any errors occurred during the verification process.',
    }),
  },
  { ref: 'us_verifications' },
)

export type UsVerifications = Static<typeof UsVerificationsSchema>

export const PrimaryLineSchema = Type.String({
  ref: 'primary_line',
  maxLength: 200,
  description: 'The primary delivery line (usually the street address) of the address.\n',
})

export type PrimaryLine = Static<typeof PrimaryLineSchema>

export const IntlVerificationBaseSchema = Type.Object(
  {
    recipient: Type.Optional(RecipientSchema),
    primary_line: Type.Optional(PrimaryLineSchema),
    secondary_line: Type.Optional(SecondaryLineSchema),
  },
  { ref: 'intl_verification_base' },
)

export type IntlVerificationBase = Static<typeof IntlVerificationBaseSchema>

export const PostalCodeSchema = Type.String({
  ref: 'postal_code',
  maxLength: 12,
  description: 'The postal code.',
})

export type PostalCode = Static<typeof PostalCodeSchema>

export const MultipleComponentsIntlSchema = Type.Intersect(
  [
    IntlVerificationBaseSchema,
    Type.Object({
      city: Type.Optional(CitySchema),
      state: Type.Optional(Type.String({ description: 'The name of the state.' })),
      postal_code: Type.Optional(PostalCodeSchema),
      country: CountryExtendedSchema,
      primary_line: Type.Unknown(),
    }),
  ],
  { ref: 'multiple_components_intl' },
)

export type MultipleComponentsIntl = Static<typeof MultipleComponentsIntlSchema>

export const IntlVerificationsPayloadSchema = Type.Object(
  { addresses: Type.Array(MultipleComponentsIntlSchema, { minItems: 1, maxItems: 20 }) },
  { ref: 'intl_verifications_payload' },
)

export type IntlVerificationsPayload = Static<typeof IntlVerificationsPayloadSchema>

export const IntlVerIdSchema = Type.String({
  ref: 'intl_ver_id',
  pattern: '^intl_ver_[a-zA-Z0-9]+$',
  description: 'Unique identifier prefixed with `intl_ver_`.',
})

export type IntlVerId = Static<typeof IntlVerIdSchema>

export const CountryShortSchema = Type.String({
  ref: 'country_short',
  description:
    'The country of the address. Will be returned as a 2 letter country short-name code (ISO 3166).',
  examples: ['CA'],
})

export type CountryShort = Static<typeof CountryShortSchema>

export const IntlComponentsSchema = Type.Object(
  {
    primary_number: Type.Optional(PrimaryNumberSchema),
    street_name: Type.Optional(StreetNameSchema),
    city: Type.Optional(CitySchema),
    state: Type.Optional(StateSchema),
    postal_code: Type.Optional(PostalCodeSchema),
  },
  {
    ref: 'intl_components',
    description: 'A nested object containing a breakdown of each component of an address.',
  },
)

export type IntlComponents = Static<typeof IntlComponentsSchema>

export const IntlVerificationSchema = Type.Intersect(
  [
    IntlVerificationBaseSchema,
    Type.Object({
      id: Type.Optional(IntlVerIdSchema),
      last_line: Type.Optional(
        Type.String({
          description:
            'Combination of the following applicable `components`:\n* `city`\n* `state`\n* `zip_code`\n* `zip_code_plus_4`\n',
        }),
      ),
      country: Type.Optional(CountryShortSchema),
      coverage: Type.Optional(
        Type.Union(
          [
            Type.Literal('SUBBUILDING'),
            Type.Literal('HOUSENUMBER/BUILDING'),
            Type.Literal('STREET'),
            Type.Literal('LOCALITY'),
            Type.Literal('SPARSE'),
          ],
          {
            description:
              'The coverage level for the country. This represents the maximum level of\naccuracy an input address can be verified to.\n\n* `SUBBUILDING` - Coverage down to unit numbers. For example, in an apartment or a large building\n* `HOUSENUMBER/BUILDING` - Coverage down to house number. For example, the address where a house or building may be located\n* `STREET` - Coverage down to street. This means that we can verify that an street exists in a city, state, country\n* `LOCALITY` - Coverage down to city, state, or village or province. This means that we can verify that a city, village, province, or state exists in a country. Countries differ in how they define what is a province, state, city, village, etc. This attempts to group eveyrthing together.\n* `SPARSE` - Some addresses for this country exist in our databases\n',
          },
        ),
      ),
      deliverability: Type.Optional(
        Type.Union(
          [
            Type.Literal('deliverable'),
            Type.Literal('deliverable_missing_info'),
            Type.Literal('undeliverable'),
            Type.Literal('no_match'),
          ],
          {
            description:
              'Summarizes the deliverability of the `intl_verification` object. Possible values are:\n* `deliverable` — The address is deliverable.\n* `deliverable_missing_info` — The address is missing some information, but is most likely deliverable.\n* `undeliverable` — The address is most likely not deliverable. Some components of the address (such as city or postal code) may have been found.\n* `no_match` — This address is not deliverable. No matching street could be found within the city or postal code.\n',
          },
        ),
      ),
      status: Type.Optional(
        Type.Union(
          [
            Type.Literal('LV4'),
            Type.Literal('LV3'),
            Type.Literal('LV2'),
            Type.Literal('LV1'),
            Type.Literal('LF4'),
            Type.Literal('LF3'),
            Type.Literal('LF2'),
            Type.Literal('LF1'),
            Type.Literal('LM4'),
            Type.Literal('LM3'),
            Type.Literal('LM2'),
            Type.Literal('LU1'),
          ],
          {
            description:
              'The status level for the country. This represents the maximum level of\naccuracy an input address can be verified to.\n\n* `LV4` - Verified. The input data is correct. All input data was able to match in databases.\n* `LV3` - Verified. The input data is correct. All input data was able to match in databases <em>after</em> some or all elements were standarized. The input data may also be using outdated city, state, or country names.\n* `LV2` - Verified. The input data is correct although some input data is unverifiable due to incomplete data.\n* `LV1` - Verified. The input data is acceptable but in an attempt to standarize user input, errors were introduced.\n* `LF4` - Fixed. The input data is matched and fixed. (Example: Brighon, UK -> Brighton, UK)\n* `LF3` - Fixed. The input data is matched and fixed but some elements such as Subbuilding number and house number cannot be checked.\n* `LF2` - Fixed. The input data is matched but some elements such as Street cannot be checked.\n* `LF1` - Fixed. The input data is acceptable but in an attempt to standarize user input, errors were introduced.\n* `LM4` - Missing Info. The input data cannot be corrected completely.\n* `LM3` - Missing Info. The input data cannot be corrected completely and there were multiple matches found in databases.\n* `LM2` - Missing Info. The input data cannot be corrected completely and only some elements were found.\n* `LU1` - Unverified. The input data cannot be corrected or matched.\n',
          },
        ),
      ),
      components: Type.Optional(IntlComponentsSchema),
      object: Type.Optional(
        Type.Literal('intl_verification', {
          description: 'Value is resource type.',
          default: 'intl_verification',
        }),
      ),
    }),
  ],
  { ref: 'intl_verification' },
)

export type IntlVerification = Static<typeof IntlVerificationSchema>

export const IntlVerificationsSchema = Type.Object(
  {
    addresses: Type.Array(Type.Union([IntlVerificationSchema, ErrorSchema])),
    errors: Type.Boolean({
      description: 'Indicates whether any errors occurred during the verification process.',
    }),
  },
  { ref: 'intl_verifications' },
)

export type IntlVerifications = Static<typeof IntlVerificationsSchema>

export const CmpScheduleTypeSchema = Type.Literal('immediate', {
  ref: 'cmp_schedule_type',
  description: 'How the campaign should be scheduled. Only value available today is `immediate`.',
})

export type CmpScheduleType = Static<typeof CmpScheduleTypeSchema>

export const CmpUseTypeSchema = Type.Union([
  Type.Union([Type.Literal('marketing'), Type.Literal('operational')], {
    ref: 'cmp_use_type',
    description:
      'The use type for each mailpiece. Can be one of marketing, operational, or null. Null use_type is only allowed if an account default use_type is selected in Account Settings. For more information on use_type, see our  [Help Center article](https://help.lob.com/print-and-mail/building-a-mail-strategy/managing-mail-settings/declaring-mail-use-type).',
  }),
  Type.Null(),
])

export type CmpUseType = Static<typeof CmpUseTypeSchema>

export const CampaignWritableSchema = Type.Object(
  {
    billing_group_id: Type.Optional(
      Type.Union([
        Type.String({
          pattern: '^bg_[a-zA-Z0-9]+$',
          description: 'Unique identifier prefixed with `bg_`.',
        }),
        Type.Null(),
      ]),
    ),
    name: Type.String({ description: 'Name of the campaign.' }),
    description: Type.Optional(ResourceDescriptionSchema),
    schedule_type: CmpScheduleTypeSchema,
    target_delivery_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'If `schedule_type` is `target_delivery_date`, provide a targeted delivery date for mail pieces in this campaign.',
        }),
        Type.Null(),
      ]),
    ),
    send_date: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'If `schedule_type` is `scheduled_send_date`, provide a date to send this campaign.',
        }),
        Type.Null(),
      ]),
    ),
    cancel_window_campaign_minutes: Type.Optional(
      Type.Union([
        Type.Integer({
          description: 'A window, in minutes, within which the campaign can be canceled.',
        }),
        Type.Null(),
      ]),
    ),
    metadata: Type.Optional(MetadataSchema),
    use_type: CmpUseTypeSchema,
    auto_cancel_if_ncoa: Type.Optional(
      Type.Boolean({
        description:
          'Whether or not a mail piece should be automatically canceled and not sent if the address is updated via NCOA.',
      }),
    ),
    print_speed: Type.Optional(PrintSpeedSchema),
  },
  { ref: 'campaign_writable' },
)

export type CampaignWritable = Static<typeof CampaignWritableSchema>

export const CmpIdSchema = Type.String({
  ref: 'cmp_id',
  pattern: '^cmp_[a-zA-Z0-9]+$',
  description: 'Unique identifier prefixed with `cmp_`.',
})

export type CmpId = Static<typeof CmpIdSchema>

export const ReturnedSchema = Type.Object(
  {
    mail_type: Type.Optional(MailTypeSchema),
    size: Type.Optional(PostcardSizeSchema),
    front_original_url: Type.Optional(
      Type.String({
        format: 'uri',
        minLength: 1,
        maxLength: 2083,
        description: 'The original URL of the `front` template.',
      }),
    ),
    back_original_url: Type.Optional(
      Type.String({
        format: 'uri',
        minLength: 1,
        maxLength: 2083,
        description: 'The original URL of the `back` template.',
      }),
    ),
  },
  {
    ref: 'returned',
    description:
      'Properties that the postcards in your Creative should have. See the `qr_code` attribute below to add a QR code to your creative.',
  },
)

export type Returned = Static<typeof ReturnedSchema>

export const FromAttributeSchema = Type.Union([AdrIdSchema, InlineAddressUsSchema], {
  ref: 'from_attribute',
  description:
    'Must either be an address ID or an inline object with correct address parameters. All addresses will be standardized into uppercase without being modified by verification.',
})

export type FromAttribute = Static<typeof FromAttributeSchema>

export const CreativeBaseSchema = Type.Object(
  {
    from: Type.Optional(FromAttributeSchema),
    description: Type.Optional(ResourceDescriptionSchema),
    metadata: Type.Optional(MetadataSchema),
  },
  { ref: 'creative_base' },
)

export type CreativeBase = Static<typeof CreativeBaseSchema>

export const CardIdSchema = Type.String({
  ref: 'card_id',
  pattern: '^card_[a-zA-Z0-9]+$',
  description: 'Unique identifier prefixed with `card_`.',
})

export type CardId = Static<typeof CardIdSchema>

export const Returned2Schema = Type.Union([
  Type.Object(
    {
      id: Type.String({
        maxLength: 40,
        description: 'The unique identifier of the custom envelope used.',
      }),
      url: Type.String({ description: 'The url of the envelope asset used.' }),
      object: Type.Optional(Type.Literal('envelope', { default: 'envelope' })),
    },
    {
      ref: 'returned-2',
      description:
        'A nested custom envelope object containing more information about the custom envelope used or `null` if a custom envelope was not used.',
    },
  ),
  Type.Null(),
])

export type Returned2 = Static<typeof Returned2Schema>

export const ExtraServiceSchema = Type.Union([
  Type.Union(
    [
      Type.Literal('certified'),
      Type.Literal('certified_return_receipt'),
      Type.Literal('registered'),
    ],
    {
      ref: 'extra_service',
      description:
        'Add an extra service to your letter. Can only be non-`null` if `mail_type` isn\'t `usps_standard`. See <a href="https://www.lob.com/pricing/print-mail#compare" target="_blank">pricing</a> for extra costs incurred.\n  * `certified` - track and confirm delivery for domestic destinations. An extra sheet (1 PDF page single-sided or 2 PDF pages double-sided) is added to the beginning of your letter for address and barcode information. See here for templates: <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/letter_certified_template.pdf" target="_blank">#10 envelope</a> and <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/letter_certified_flat_template.pdf" target="_blank">flat envelope</a> (used for letters over 6 pages single-sided or 12 pages double-sided). You will not be charged for this extra sheet.\n  * `certified_return_receipt` - request an electronic copy of the recipient\'s signature to prove delivery of your certified letter\n  * `registered` - provides tracking and confirmation for international addresses\n  \nNot available for `us_legal` letter size.\n',
    },
  ),
  Type.Null(),
])

export type ExtraService = Static<typeof ExtraServiceSchema>

export const Returned3Schema = Type.Object(
  {
    address_placement: Type.Optional(AddressPlacementSchema),
    buckslips: Type.Optional(
      Type.Union([
        Type.Array(BuckslipIdSchema, {
          minItems: 0,
          maxItems: 1,
          description:
            'A single-element array containing an existing buckslip id in a string format. See [buckslips](#tag/Buckslips) for more information.',
        }),
        Type.Null(),
      ]),
    ),
    cards: Type.Optional(
      Type.Union([
        Type.Array(CardIdSchema, {
          minItems: 0,
          maxItems: 1,
          description:
            'A single-element array containing an existing card id in a string format. See [cards](#tag/Cards) for more information.',
        }),
        Type.Null(),
      ]),
    ),
    custom_envelope: Type.Optional(Returned2Schema),
    color: Type.Optional(ColorSchema),
    double_sided: Type.Optional(DoubleSidedSchema),
    extra_service: Type.Optional(ExtraServiceSchema),
    file_original_url: Type.Optional(
      Type.String({ description: 'The original URL of the `file` template.' }),
    ),
    mail_type: Type.Optional(MailTypeSchema),
  },
  {
    ref: 'returned-3',
    description:
      'Properties that the letters in your Creative should have. See the `qr_code` attribute below to add a QR code to your creative.',
  },
)

export type Returned3 = Static<typeof Returned3Schema>

export const Returned4Schema = Type.Object(
  {
    mail_type: Type.Optional(MailTypeSchema),
    size: Type.Optional(SelfMailerSizeSchema),
    inside_original_url: Type.Optional(
      Type.String({
        format: 'uri',
        minLength: 1,
        maxLength: 2083,
        description: 'The original URL of the `inside` template.',
      }),
    ),
    outside_original_url: Type.Optional(
      Type.String({
        format: 'uri',
        minLength: 1,
        maxLength: 2083,
        description: 'The original URL of the `outside` template.',
      }),
    ),
  },
  {
    ref: 'returned-4',
    description:
      'Properties that the self mailers in your Creative should have. See the `qr_code` attribute below to add a QR code to your creative.',
  },
)

export type Returned4 = Static<typeof Returned4Schema>

export const ReturnedResourceSchema = Type.Union(
  [
    Type.Intersect([
      Type.Object({
        resource_type: Type.Literal('postcard', { description: 'Mailpiece type for the creative' }),
        details: ReturnedSchema,
      }),
      CreativeBaseSchema,
    ]),
    Type.Intersect([
      Type.Object({
        resource_type: Type.Literal('letter', { description: 'Mailpiece type for the creative' }),
        details: Returned3Schema,
        from: Type.Unknown(),
      }),
      CreativeBaseSchema,
    ]),
    Type.Intersect([
      Type.Object({
        resource_type: Type.Literal('self_mailer', {
          description: 'Mailpiece type for the creative',
        }),
        details: Returned4Schema,
      }),
      CreativeBaseSchema,
    ]),
  ],
  { ref: 'returned_resource' },
)

export type ReturnedResource = Static<typeof ReturnedResourceSchema>

export const CrvIdSchema = Type.String({
  ref: 'crv_id',
  pattern: '^crv_[a-zA-Z0-9]+$',
  description: 'Unique identifier prefixed with `crv_`.',
  examples: ['crv_2a3b096c409b32c'],
})

export type CrvId = Static<typeof CrvIdSchema>

export const CampaignItemSchema = Type.Intersect(
  [
    CampaignWritableSchema,
    Type.Object({
      id: CmpIdSchema,
      is_draft: Type.Optional(
        Type.Boolean({
          description: 'Whether or not the campaign is still a draft.',
          default: true,
        }),
      ),
      creatives: Type.Array(Type.Any(), {
        description: 'An array of creatives that have been associated with this campaign.',
      }),
      uploads: Type.Array(Type.Any(), {
        minItems: 0,
        maxItems: 1,
        description:
          'A single-element array containing the upload object that is assocated with this campaign.',
      }),
      object: Type.Optional(
        Type.Literal('campaign', { description: 'Value is resource type.', default: 'campaign' }),
      ),
      date_created: DateCreatedSchema,
      date_modified: DateModifiedSchema,
      deleted: Type.Optional(DeletedSchema),
      name: Type.Unknown(),
      description: Type.Unknown(),
      schedule_type: Type.Unknown(),
      use_type: Type.Unknown(),
      auto_cancel_if_ncoa: Type.Unknown(),
    }),
  ],
  { ref: 'campaign_item' },
)

export type CampaignItem = Static<typeof CampaignItemSchema>

export const CampaignListSchema = Type.Array(CampaignItemSchema, {
  ref: 'campaign_list',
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

export type CampaignList = Static<typeof CampaignListSchema>

export const CreativeSchema = Type.Intersect(
  [
    LobBaseSchema,
    ReturnedResourceSchema,
    Type.Object({
      deleted: Type.Boolean({ description: 'Whether the resource has been deleted.' }),
      id: CrvIdSchema,
      template_preview_urls: Type.Object(
        {},
        {
          description:
            "Preview URLs associated with a creative's artwork asset(s) if the creative uses HTML templates as assets. An empty object will be returned if no `template_preview`s have been generated.",
        },
      ),
      template_previews: Type.Array(Type.Object({}), {
        description:
          'A list of template preview objects if the creative uses HTML template(s) as artwork asset(s). An empty array will be returned if no `template_preview`s have been generated for the creative.',
      }),
      campaigns: CampaignListSchema,
      object: Type.Optional(
        Type.Literal('creative', { description: 'Value is resource type.', default: 'creative' }),
      ),
      description: Type.Unknown(),
      from: Type.Unknown(),
      resource_type: Type.Unknown(),
      details: Type.Unknown(),
      metadata: Type.Unknown(),
      date_created: Type.Unknown(),
      date_modified: Type.Unknown(),
    }),
  ],
  { ref: 'creative' },
)

export type Creative = Static<typeof CreativeSchema>

export const RequiredAddressColumnMappingSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The column header from the csv file that should be mapped to the required field `name`',
          default: null,
        }),
        Type.Null(),
      ]),
    ),
    address_line1: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The column header from the csv file that should be mapped to the required field `address_line1`',
          default: null,
        }),
        Type.Null(),
      ]),
    ),
    address_city: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The column header from the csv file that should be mapped to the required field `address_city`',
          default: null,
        }),
        Type.Null(),
      ]),
    ),
    address_state: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The column header from the csv file that should be mapped to the required field `address_state`',
          default: null,
        }),
        Type.Null(),
      ]),
    ),
    address_zip: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The column header from the csv file that should be mapped to the required field `address_zip`',
          default: null,
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'required_address_column_mapping',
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
  },
)

export type RequiredAddressColumnMapping = Static<typeof RequiredAddressColumnMappingSchema>

export const OptionalAddressColumnMappingSchema = Type.Object(
  {
    address_line2: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The column header from the csv file that should be mapped to the optional field "address_line2"',
          default: null,
        }),
        Type.Null(),
      ]),
    ),
    company: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The column header from the csv file that should be mapped to the optional field "company"',
          default: null,
        }),
        Type.Null(),
      ]),
    ),
    address_country: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The column header from the csv file that should be mapped to the optional field "address_country"',
          default: null,
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'optional_address_column_mapping',
    description:
      'The mapping of column headers in your file to Lob-optional fields for the resource created. See our <a href="https://help.lob.com/print-and-mail/building-a-mail-strategy/campaign-or-triggered-sends/campaign-audience-guide#optional-columns-3" target="_blank">Campaign Audience Guide</a> for additional details.',
    examples: [
      { address_line2: 'secondary_line', company: 'company', address_country: 'country,' },
    ],
  },
)

export type OptionalAddressColumnMapping = Static<typeof OptionalAddressColumnMappingSchema>

export const UploadsMetadataSchema = Type.Optional(
  Type.Object(
    {
      columns: Type.Optional(
        Type.Array(Type.String(), {
          description:
            'The list of column names from the csv file which you want associated with each of your mailpieces',
          default: [],
        }),
      ),
    },
    {
      ref: 'uploads_metadata',
      description:
        'The list of column headers in your file as an array that you want as metadata associated with each mailpiece. See our <a href="https://help.lob.com/print-and-mail/building-a-mail-strategy/campaign-or-triggered-sends/campaign-audience-guide#required-columns-2" target="_blank">Campaign Audience Guide</a> for additional details.',
      examples: [{ columns: ['recipient_name'] }],
      default: { columns: [] },
    },
  ),
)

export type UploadsMetadata = Static<typeof UploadsMetadataSchema>

export const MergeVariableColumnMappingSchema = Type.Optional(
  Type.Union([
    Type.Object(
      {},
      {
        ref: 'merge_variable_column_mapping',
        description:
          'The mapping of column headers in your file to the merge variables present in your creative. See our <a href="https://help.lob.com/print-and-mail/building-a-mail-strategy/campaign-or-triggered-sends/campaign-audience-guide#step-3-map-merge-variable-data-if-applicable-7" target="_blank">Campaign Audience Guide</a> for additional details. <br />If a merge variable has the same "name" as a "key" in the `requiredAddressColumnMapping` or `optionalAddressColumnMapping` objects, then they **CANNOT** have a different value in this object. If a different value is provided, then when the campaign is processing it will get overwritten with the mapped value present in the `requiredAddressColumnMapping` or `optionalAddressColumnMapping` objects. The redirect URLs for QR codes can also be customized using this mapping. If the URL has a variable and the variable mapping existsing here, then data from the respective column in the audience file will be merged into the URL template.',
        examples: [
          { name: 'recipient_name', gift_code: 'code', qr_code_redirect_url: 'redirect_url' },
        ],
        default: null,
      },
    ),
    Type.Null(),
  ]),
)

export type MergeVariableColumnMapping = Static<typeof MergeVariableColumnMappingSchema>

export const UploadWritableSchema = Type.Object(
  {
    campaignId: Type.Intersect([
      CmpIdSchema,
      Type.String({ description: 'Associated Campaign ID', examples: ['cmp_1933ad629bae1408'] }),
    ]),
    requiredAddressColumnMapping: Type.Optional(RequiredAddressColumnMappingSchema),
    optionalAddressColumnMapping: Type.Optional(OptionalAddressColumnMappingSchema),
    metadata: Type.Optional(UploadsMetadataSchema),
    mergeVariableColumnMapping: Type.Optional(MergeVariableColumnMappingSchema),
  },
  { ref: 'upload_writable' },
)

export type UploadWritable = Static<typeof UploadWritableSchema>

export const UplIdSchema = Type.String({
  ref: 'upl_id',
  pattern: '^upl_[a-zA-Z0-9]+$',
  description: 'Unique identifier prefixed with `upl_`.',
})

export type UplId = Static<typeof UplIdSchema>

export const UploadStateSchema = Type.Optional(
  Type.Union(
    [
      Type.Literal('Preprocessing'),
      Type.Literal('Draft'),
      Type.Literal('Ready for Validation'),
      Type.Literal('Validating'),
      Type.Literal('Scheduled'),
      Type.Literal('Cancelled'),
      Type.Literal('Errored'),
    ],
    {
      ref: 'upload_state',
      description:
        'The `state` property on the `upload` object. As the file is processed, the `state` will change from `Ready for Validation` to `Validating` and then will be either `Scheduled` (successfully processed) or `Errored` (Unsuccessfully processed).',
      default: 'Draft',
    },
  ),
)

export type UploadState = Static<typeof UploadStateSchema>

export const UploadSchema = Type.Intersect(
  [
    UploadWritableSchema,
    Type.Object({
      id: UplIdSchema,
      accountId: Type.String({
        description: 'Account ID that made the request',
        examples: ['fa9ea650fc7b31a89f92'],
      }),
      mode: Type.Union([Type.Literal('test'), Type.Literal('live')], {
        description:
          'The environment in which the mailpieces were created. Today, will only be `live`.',
      }),
      failuresUrl: Type.Optional(
        Type.String({
          description: 'Url where your campaign mailpiece failures can be retrieved',
          examples: ['https://www.example.com'],
        }),
      ),
      originalFilename: Type.Optional(
        Type.String({ description: 'Filename of the upload', examples: ['my_audience.csv'] }),
      ),
      state: UploadStateSchema,
      totalMailpieces: Type.Integer({
        description: 'Total number of recipients for the campaign',
        examples: [100],
      }),
      failedMailpieces: Type.Integer({
        description: 'Number of mailpieces that failed to create',
        examples: [5],
      }),
      validatedMailpieces: Type.Integer({
        description: 'Number of mailpieces that were successfully created',
        examples: [95],
      }),
      bytesProcessed: Type.Integer({
        description: 'Number of bytes processed in your CSV',
        examples: [17268],
      }),
      dateCreated: Type.String({
        format: 'date-time',
        description: 'A timestamp in ISO 8601 format of the date the upload was created',
      }),
      dateModified: Type.String({
        format: 'date-time',
        description: 'A timestamp in ISO 8601 format of the date the upload was last modified',
      }),
      campaignId: Type.Unknown(),
      requiredAddressColumnMapping: Type.Unknown(),
      optionalAddressColumnMapping: Type.Unknown(),
      metadata: Type.Unknown(),
      mergeVariableColumnMapping: Type.Unknown(),
    }),
  ],
  { ref: 'upload' },
)

export type Upload = Static<typeof UploadSchema>

export const CampaignSchema = Type.Intersect(
  [
    LobBaseSchema,
    CampaignWritableSchema,
    Type.Object({
      id: CmpIdSchema,
      is_draft: Type.Optional(
        Type.Boolean({
          description: 'Whether or not the campaign is still a draft.',
          default: true,
        }),
      ),
      creatives: Type.Array(CreativeSchema, {
        minItems: 0,
        description: 'An array of creatives that have been associated with this campaign.',
      }),
      uploads: Type.Array(UploadSchema, {
        minItems: 0,
        maxItems: 1,
        description:
          'A single-element array containing the upload object that is assocated with this campaign.',
      }),
      object: Type.Optional(
        Type.Literal('campaign', { description: 'Value is resource type.', default: 'campaign' }),
      ),
      use_type: CmpUseTypeSchema,
      name: Type.Unknown(),
      description: Type.Unknown(),
      schedule_type: Type.Unknown(),
      auto_cancel_if_ncoa: Type.Unknown(),
      date_created: Type.Unknown(),
      date_modified: Type.Unknown(),
    }),
  ],
  { ref: 'campaign' },
)

export type Campaign = Static<typeof CampaignSchema>

export const CampaignUpdatableSchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    description: Type.Optional(ResourceDescriptionSchema),
    schedule_type: Type.Optional(CmpScheduleTypeSchema),
    target_delivery_date: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'If `schedule_type` is `target_delivery_date`, provide a targeted delivery date for mail pieces in this campaign.',
      }),
    ),
    send_date: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'If `schedule_type` is `scheduled_send_date`, provide a date to send this campaign.',
      }),
    ),
    cancel_window_campaign_minutes: Type.Optional(
      Type.Integer({
        description: 'A window, in minutes, within which the campaign can be canceled.',
      }),
    ),
    metadata: Type.Optional(MetadataSchema),
    is_draft: Type.Optional(
      Type.Boolean({
        description:
          'Whether or not the campaign is still a draft. Can either be excluded or `false`.',
      }),
    ),
    use_type: Type.Optional(CmpUseTypeSchema),
    auto_cancel_if_ncoa: Type.Optional(
      Type.Boolean({
        description:
          'Whether or not a mail piece should be automatically canceled and not sent if the address is updated via NCOA.',
      }),
    ),
  },
  { ref: 'campaign_updatable' },
)

export type CampaignUpdatable = Static<typeof CampaignUpdatableSchema>

export const CardDescriptionSchema = Type.Union([
  Type.String({ ref: 'card_description', maxLength: 255, description: 'Description of the card.' }),
  Type.Null(),
])

export type CardDescription = Static<typeof CardDescriptionSchema>

export const CardBaseSchema = Type.Object(
  {
    description: Type.Optional(CardDescriptionSchema),
    size: Type.Optional(
      Type.Union([Type.Literal('3.375x2.125'), Type.Literal('2.125x3.375')], {
        description: 'The size of the card',
        default: '2.125x3.375',
      }),
    ),
  },
  { ref: 'card_base' },
)

export type CardBase = Static<typeof CardBaseSchema>

export const CardSchema = Type.Intersect(
  [
    LobBaseSchema,
    CardBaseSchema,
    Type.Any(),
    Type.Object({
      id: CardIdSchema,
      url: Type.String({
        format: 'uri',
        minLength: 1,
        maxLength: 2083,
        description: 'The signed link for the card.',
      }),
      auto_reorder: Type.Optional(
        Type.Boolean({
          description: 'True if the cards should be auto-reordered.',
          default: false,
        }),
      ),
      reorder_quantity: Type.Union([
        Type.Integer({ description: 'The number of cards to be reordered.' }),
        Type.Null(),
      ]),
      raw_url: Type.String({
        format: 'uri',
        minLength: 1,
        maxLength: 2083,
        description: 'The raw URL of the card.',
      }),
      front_original_url: Type.String({
        format: 'uri',
        minLength: 1,
        maxLength: 2083,
        description: 'The original URL of the front template.',
      }),
      back_original_url: Type.String({
        format: 'uri',
        minLength: 1,
        maxLength: 2083,
        description: 'The original URL of the back template.',
      }),
      thumbnails: Type.Array(ThumbnailSchema),
      available_quantity: Type.Optional(
        Type.Integer({ description: 'The available quantity of cards.', default: 0 }),
      ),
      pending_quantity: Type.Optional(
        Type.Integer({ description: 'The pending quantity of cards.', default: 0 }),
      ),
      status: Type.Union([Type.Literal('processed'), Type.Literal('rendered')]),
      orientation: Type.Optional(
        Type.Union([Type.Literal('horizontal'), Type.Literal('vertical')], {
          description: 'The orientation of the card.',
          default: 'horizontal',
        }),
      ),
      threshold_amount: Type.Optional(
        Type.Integer({ description: 'The threshold amount of the card', default: 0 }),
      ),
      object: Type.Optional(Type.Literal('card', { description: 'object', default: 'card' })),
    }),
  ],
  { ref: 'card' },
)

export type Card = Static<typeof CardSchema>

export const CardEditableSchema = Type.Intersect(
  [
    CardBaseSchema,
    Type.Object({
      front: Type.Union([RemoteFileUrlSchema, LocalFilePathSchema], {
        description: 'A PDF template for the front of the card',
      }),
      back: Type.Optional(
        Type.Union([RemoteFileUrlSchema, LocalFilePathSchema], {
          description: 'A PDF template for the back of the card',
          default:
            'https://s3.us-west-2.amazonaws.com/public.lob.com/assets/card_blank_horizontal.pdf',
        }),
      ),
    }),
  ],
  { ref: 'card_editable' },
)

export type CardEditable = Static<typeof CardEditableSchema>

export const CardUpdatableSchema = Type.Object(
  {
    description: Type.Optional(CardDescriptionSchema),
    auto_reorder: Type.Optional(Type.Boolean({ description: 'Allows for auto reordering' })),
    reorder_quantity: Type.Optional(
      Type.Number({
        minimum: 10000,
        maximum: 10000000,
        description:
          'The quantity of items to be reordered (only required when auto_reorder is true).',
      }),
    ),
  },
  { ref: 'card_updatable' },
)

export type CardUpdatable = Static<typeof CardUpdatableSchema>

export const CardDeletionSchema = Type.Object(
  { id: Type.Optional(CardIdSchema), deleted: Type.Optional(DeletedSchema) },
  {
    ref: 'card_deletion',
    description:
      "Lob uses RESTful HTTP response codes to indicate success or failure of an API request. In general, 2xx indicates success, 4xx indicate an input error, and 5xx indicates an error on Lob's end.",
  },
)

export type CardDeletion = Static<typeof CardDeletionSchema>

export const CoIdSchema = Type.String({
  ref: 'co_id',
  pattern: '^co_[a-zA-Z0-9]+$',
  description: 'Unique identifier prefixed with `co_`.',
})

export type CoId = Static<typeof CoIdSchema>

export const CardOrderSchema = Type.Intersect(
  [
    LobBaseSchema,
    Type.Object({
      id: Type.Optional(CoIdSchema),
      card_id: Type.Optional(CardIdSchema),
      status: Type.Optional(
        Type.Union(
          [
            Type.Literal('pending'),
            Type.Literal('printing'),
            Type.Literal('available'),
            Type.Literal('cancelled'),
            Type.Literal('depleted'),
          ],
          { description: 'The status of the card order.' },
        ),
      ),
      inventory: Type.Optional(
        Type.Number({ description: 'The inventory of the card order.', default: 0 }),
      ),
      quantity_ordered: Type.Optional(
        Type.Number({ description: 'The quantity of cards ordered', default: 0 }),
      ),
      unit_price: Type.Optional(
        Type.Number({ description: 'The unit price for the card order.', default: 0 }),
      ),
      cancelled_reason: Type.Optional(Type.String({ description: 'The reason for cancellation.' })),
      availability_date: Type.Optional(
        Type.String({
          format: 'date-time',
          description: 'A timestamp in ISO 8601 format of the date the resource was created.',
        }),
      ),
      expected_availability_date: Type.Optional(
        Type.String({
          format: 'date-time',
          description: 'The fixed deadline for the cards to be printed.',
        }),
      ),
    }),
  ],
  { ref: 'card_order' },
)

export type CardOrder = Static<typeof CardOrderSchema>

export const CardOrderEditableSchema = Type.Object(
  {
    quantity: Type.Integer({
      minimum: 10000,
      maximum: 10000000,
      description: 'The quantity of cards in the order (minimum 10,000).',
    }),
  },
  { ref: 'card_order_editable' },
)

export type CardOrderEditable = Static<typeof CardOrderEditableSchema>

export const EditableNoMailtypeSchema = Type.Object(
  {
    description: Type.Optional(ResourceDescriptionSchema),
    metadata: Type.Optional(MetadataSchema),
    merge_variables: Type.Optional(MergeVariablesSchema),
    send_date: Type.Optional(SendDateSchema),
  },
  { ref: 'editable_no_mailtype' },
)

export type EditableNoMailtype = Static<typeof EditableNoMailtypeSchema>

export const ChkUseTypeSchema = Type.Union([
  Type.Union([Type.Literal('marketing'), Type.Literal('operational')], {
    ref: 'chk_use_type',
    description:
      'TThe use type for each mailpiece. Can be one of marketing, operational, or null. Null use_type is only allowed if an account default use_type is selected in Account Settings. For more information on use_type, see our  [Help Center article](https://help.lob.com/print-and-mail/building-a-mail-strategy/managing-mail-settings/declaring-mail-use-type).',
  }),
  Type.Null(),
])

export type ChkUseType = Static<typeof ChkUseTypeSchema>

export const CheckBaseSchema = Type.Intersect(
  [
    EditableNoMailtypeSchema,
    Type.Object({
      mail_type: Type.Optional(
        Type.Literal('usps_first_class', {
          description: 'Checks must be sent `usps_first_class`',
          default: 'usps_first_class',
        }),
      ),
      memo: Type.Optional(
        Type.Union([
          Type.String({
            maxLength: 40,
            description: 'Text to include on the memo line of the check.',
          }),
          Type.Null(),
        ]),
      ),
      check_number: Type.Optional(
        Type.Integer({
          minimum: 1,
          maximum: 500000000,
          description:
            'An integer that designates the check number.\nIf `check_number` is not provided, checks created from a new `bank_account` will start at `10000` and increment with each check created with the `bank_account`.\nA provided `check_number` overrides the defaults. Subsequent checks created with the same `bank_account` will increment from the provided check number.',
        }),
      ),
      message: Type.Optional(
        Type.String({
          maxLength: 400,
          description: 'Max of 400 characters to be included at the bottom of the check page.',
        }),
      ),
      use_type: Type.Optional(ChkUseTypeSchema),
    }),
  ],
  { ref: 'check_base' },
)

export type CheckBase = Static<typeof CheckBaseSchema>

export const FromUsSchema = Type.Object(
  { from: Type.Optional(AddressUsSchema) },
  { ref: 'from_us' },
)

export type FromUs = Static<typeof FromUsSchema>

export const ChkIdSchema = Type.String({
  ref: 'chk_id',
  pattern: '^chk_[a-zA-Z0-9]+$',
  description: 'Unique identifier prefixed with `chk_`.',
})

export type ChkId = Static<typeof ChkIdSchema>

export const ToAddressUsChkSchema = Type.Intersect(
  [
    LobBaseSchema,
    Type.Union([Type.Any(), Type.Any()], {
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
  ],
  { ref: 'to_address_us_chk' },
)

export type ToAddressUsChk = Static<typeof ToAddressUsChkSchema>

export const CheckSchema = Type.Intersect(
  [
    CheckBaseSchema,
    FromUsSchema,
    Type.Object({
      id: ChkIdSchema,
      amount: Type.Number({
        maximum: 999999.99,
        multipleOf: 0.01,
        description: 'The payment amount to be sent in US dollars.',
      }),
      bank_account: BankAccountSchema,
      check_bottom_template_id: Type.Optional(
        Type.Intersect([
          Type.Any({
            description: 'The unique ID of the HTML template used for the check bottom.',
          }),
          TmplIdSchema,
        ]),
      ),
      attachment_template_id: Type.Optional(
        Type.Intersect([
          Type.Any({ description: 'The unique ID of the HTML template used for the attachment.' }),
          TmplIdSchema,
        ]),
      ),
      check_bottom_template_version_id: Type.Optional(
        Type.Intersect([
          Type.String({
            description:
              'The unique ID of the specific version of the HTML template used for the check bottom.',
          }),
          VrsnIdSchema,
        ]),
      ),
      attachment_template_version_id: Type.Optional(
        Type.Intersect([
          Type.String({
            description:
              'The unique ID of the specific version of the HTML template used for the attachment.',
          }),
          VrsnIdSchema,
        ]),
      ),
      url: SignedLinkSchema,
      to: ToAddressUsChkSchema,
      carrier: Type.Optional(Type.Literal('USPS', { default: 'USPS' })),
      thumbnails: Type.Optional(Type.Array(ThumbnailSchema)),
      expected_delivery_date: Type.Optional(ExpectedDeliveryDateSchema),
      tracking_events: Type.Optional(
        Type.Union([
          Type.Array(TrackingEventNormalSchema, {
            description:
              'An array of tracking_event objects ordered by ascending `time`. Will not be populated for checks created in test mode.',
          }),
          Type.Null(),
        ]),
      ),
      use_type: ChkUseTypeSchema,
      status: Type.Optional(StatusSchema),
      failure_reason: Type.Optional(Type.Union([FailureReasonSchema, Type.Null()])),
      object: Type.Optional(
        Type.Literal('check', { description: 'Value is resource type.', default: 'check' }),
      ),
      date_created: DateCreatedSchema,
      date_modified: DateModifiedSchema,
      deleted: Type.Optional(DeletedSchema),
    }),
  ],
  { ref: 'check' },
)

export type Check = Static<typeof CheckSchema>

export const InlineAddressUsChkSchema = Type.Union([Type.Any(), Type.Any()])

export type InlineAddressUsChk = Static<typeof InlineAddressUsChkSchema>

export const CheckInputToSchema = Type.Object(
  {
    to: Type.Optional(
      Type.Union([AdrIdSchema, InlineAddressUsChkSchema], {
        description:
          'Must either be an address ID or an inline object with correct address parameters. Checks cannot be sent internationally (`address_country` must be `US`). The total string of the sum of `address_line1` and `address_line2` must be no longer than 50 characters combined. If an object is used, an address will be created, corrected, and standardized for free whenever possible using our US Address Verification engine, and returned back with an ID. Depending on your <a href="https://dashboard.lob.com/#/settings/editions" target="_blank">Print & Mail Edition</a>, addresses may also be run through [National Change of Address (NCOALink)](#tag/National-Change-of-Address). If an address used does not meet your account’s <a href="https://dashboard.lob.com/#/settings/account" target="_blank">US Mail Strictness Setting</a>, the request will fail. <a href="https://help.lob.com/print-and-mail/all-about-addresses" target="_blank">More about verification of mailing addresses</a>',
      }),
    ),
  },
  { ref: 'check_input_to' },
)

export type CheckInputTo = Static<typeof CheckInputToSchema>

export const CheckBottomSchema = Type.Union(
  [HtmlStringSchema, TmplIdSchema, RemoteFileUrlSchema, LocalFilePathSchema],
  {
    ref: 'check_bottom',
    description:
      'The artwork to use on the bottom of the check page.\n\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- PDF, PNG, and JPGs must be sized at 8.5"x11" at 300 DPI, while supplied HTML will be rendered and trimmed to fit on a 8.5"x11" page.\n- The check bottom will always be printed in black & white.\n- Must conform to <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/check_bottom_template.pdf" target="_blank">this template</a>.\n\nNeed more help? Consult our [HTML examples](#section/HTML-Examples).',
  },
)

export type CheckBottom = Static<typeof CheckBottomSchema>

export const ServiceRequestNumberSchema = Type.Union([
  Type.String({
    ref: 'service_request_number',
    description:
      'The service request number (SR#) of an approved USPS promotion (for example, the Integrated Technology promotion) to apply to this mailpiece. Supported on letters, postcards, self mailers, and checks.\n\nThis must be a **top-level** field in the create request, alongside `size`, `front`, and `back` — **not** nested inside `merge_variables` or any other object. A misplaced `service_request_number` is silently ignored: the mailpiece is created successfully with no promotion applied and no error returned.\n\nThe SR# must be approved for your account and cover the resource type, size, and mail type of this mailpiece for the promotion to apply. If omitted, no promotion is applied. See our <a href="https://help.lob.com/print-and-mail/building-a-mail-strategy/usps-promotions-through-lob" target="_blank">guide to USPS promotions through Lob</a> for more information.',
  }),
  Type.Null(),
])

export type ServiceRequestNumber = Static<typeof ServiceRequestNumberSchema>

export const CheckEditablePropsSchema = Type.Intersect(
  [
    CheckBaseSchema,
    CheckInputToSchema,
    Type.Object({
      from: Type.Union([AdrIdSchema, InlineAddressUsSchema], {
        description:
          'Must either be an address ID or an inline object with correct address parameters. Must either be an address ID or an inline object with correct address parameters. All addresses will be standardized into uppercase without being modified by verification.',
      }),
      bank_account: Type.Intersect([
        BankIdNoDescriptionSchema,
        Type.String({ description: 'The id for a verified bank account.' }),
      ]),
      amount: Type.Number({
        maximum: 999999.99,
        description:
          'The payment amount to be sent in US dollars. Amounts will be rounded to two decimal places.',
      }),
      logo: Type.Optional(
        Type.Union(
          [
            Type.String({ pattern: '^https://[-a-zA-Z0-9@:%._+~#=/]{1,256}.(png|jpg)$' }),
            Type.String({ pattern: '^(?!https://)[a-zA-Z0-9@:%._+~#=/]{1,256}.(png|jpg)$' }),
          ],
          {
            description:
              'Accepts a remote URL or local file upload to an image to print (in grayscale) in the upper-left corner of your check. Image requirements:\n\n  * RGB or CMYK\n\n  * square\n\n  * minimum size: 100px x 100px\n\n  * transparent backgrond\n\n  * `png` or `jpg`',
          },
        ),
      ),
      check_bottom: Type.Optional(CheckBottomSchema),
      attachment: Type.Optional(
        Type.Union([HtmlStringSchema, TmplIdSchema, RemoteFileUrlSchema, LocalFilePathSchema], {
          description:
            'A document to include with the check.\n\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- All pages of PDF, PNG, and JPGs must be sized at 8.5"x11" at 300 DPI, while supplied HTML will be rendered and trimmed to as many 8.5"x11" pages as necessary.\n- If a PDF is provided, it must be 6 pages or fewer.\n- The attachment will be printed double-sided in black & white and will be included in the envelope after the check page.\n- Please follow these <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/check_attachment_template.pdf" target="_blank">design guidelines</a>.\n\nSee <a href="https://lob.com/pricing/print-mail#compare" target="_blank">pricing</a> for extra costs incurred. Need more help? Consult our [HTML examples](#section/HTML-Examples).',
        }),
      ),
      billing_group_id: Type.Optional(BillingGroupIdSchema),
      use_type: ChkUseTypeSchema,
      service_request_number: Type.Optional(ServiceRequestNumberSchema),
      print_speed: Type.Optional(PrintSpeedSchema),
      to: Type.Unknown(),
    }),
  ],
  { ref: 'check_editable_props' },
)

export type CheckEditableProps = Static<typeof CheckEditablePropsSchema>

export const CheckEditableSchema = Type.Union(
  [
    Type.Intersect([Type.Any(), CheckEditablePropsSchema]),
    Type.Intersect([Type.Any(), CheckEditablePropsSchema]),
  ],
  { ref: 'check_editable' },
)

export type CheckEditable = Static<typeof CheckEditableSchema>

export const CheckDeletionSchema = Type.Object(
  { id: Type.Optional(ChkIdSchema), deleted: Type.Optional(DeletedSchema) },
  {
    ref: 'check_deletion',
    description:
      "Lob uses RESTful HTTP response codes to indicate success or failure of an API request. In general, 2xx indicates success, 4xx indicate an input error, and 5xx indicates an error on Lob's end.",
  },
)

export type CheckDeletion = Static<typeof CheckDeletionSchema>

export const CrvFrontSchema = Type.Union([TmplIdSchema, LocalFilePathSchema], {
  ref: 'crv_front',
  description:
    'The artwork to use as the front of your postcard.\n\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- PDF, PNG, and JPGs must be sized at 4.25"x6.25", 6.25"x9.25", or 6.25"x11.25" at 300 DPI, while supplied HTML template will be rendered to the specified `size`.\n\nSee [here](#section/HTML-Examples) for HTML examples.\n',
})

export type CrvFront = Static<typeof CrvFrontSchema>

export const CrvBackSchema = Type.Union([TmplIdSchema, LocalFilePathSchema], {
  ref: 'crv_back',
  description:
    'The artwork to use as the back of your postcard creative.\n\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- PDF, PNG, and JPGs must be sized at 4.25"x6.25", 6.25"x9.25", or 6.25"x11.25" at 300 DPI, while supplied HTML template will be rendered to the specified `size`.\n- Be sure to leave room for address and postage information by following the templates provided here:\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/postcards/4x6_postcard.pdf" target="_blank">4x6 template</a>\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/postcards/6x9_postcard.pdf" target="_blank">6x9 template</a>\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/postcards/6x11_postcard.pdf" target="_blank">6x11 template</a>\n\n\nSee [here](#section/HTML-Examples) for HTML examples.\n',
})

export type CrvBack = Static<typeof CrvBackSchema>

export const QrCodeCampaignsSchema = Type.Object(
  {
    position: Type.Literal('relative', {
      description:
        "Sets how a QR code is being positioned in the document. Together with this, you should provide one of 'top' or 'bottom', and one of 'left' or 'right'.",
    }),
    top: Type.Optional(
      Type.String({
        description:
          'Vertical distance (in inches) to place QR code from the top. Only allowed if "bottom" isn\'t provided.',
      }),
    ),
    right: Type.Optional(
      Type.String({
        description:
          'Horizontal distance (in inches) to place QR code from the right. Only allowed if "left" isn\'t provided.',
      }),
    ),
    left: Type.Optional(
      Type.String({
        description:
          'Horizontal distance (in inches) to place QR code from the left. Only allowed if "right" isn\'t provided.',
      }),
    ),
    bottom: Type.Optional(
      Type.String({
        description:
          'Vertical distance (in inches) to place QR code from the bottom. Only allowed if "top" isn\'t provided.',
      }),
    ),
    redirect_url: Type.Optional(
      Type.Any({
        description:
          'The url to redirect the user when a QR code is scanned. The URL can be a standard URL for all recipients in the campaign or customized per recipient. To customize for each recipient, use a mustache style template with merge variables enclosed in curly braces(for example, `https://www.example.com` or `{{name}}` or `https://www.example.com?q={{name}}`). If a merge variable is used in the URL, a mapping to that merge variable should be provided in the `mergeVariableColumnMapping` property when creating an upload. If the variable is not provided/does not exist, then the templated URL will be used. More details on customizing redirect URLs can be found in <a href="https://help.lob.com/print-and-mail/designing-mail-creatives/adding-qr-codes#destination-url-and-redirects" target="_blank">our help center.</a>.\nNote: Please use unique variable names between HTML templates and Redirect URLs to avoid conflicts. For example, if you are using `{{name}}` in the HTML template, use `{{name_redirect}}` in the Redirect URL. They can still be mapped to the same column in the audience file. Failing to set or map the redirect URL when using QR codes may lead to errors in generating mail pieces.\n',
      }),
    ),
    width: Type.String({
      description:
        'The size (in inches) of the QR code with a minimum of 1 inch. All QR codes are generated as a square.',
    }),
    pages: Type.Optional(
      Type.String({
        description:
          'Specify the pages where the QR code should be stamped in a comma separated format. Your QR code can be printed in the same position on multiple pages. For postcards, the values should either be "front", "back" (for either front or back) or "front,back" (for the QR code to be printed on both sides). For self-mailers and snap packs, the values should either be "inside", "outside" (for either inside or outside) or "inside,outside" (for the QR code to be printed on both sides). For letters and booklets, the values can be specific page numbers ("1", "3"), page number ranges such as "1-3", or a comma separated combination of both ("1,3,5-7").',
      }),
    ),
  },
  {
    ref: 'qr_code_campaigns',
    description:
      'Customize and place a QR code on all the postcards, letters or self mailers in a campaign. Redirect URLs are fully customizable i.e. they can be standard single URLs for the whole campaign, or variables can be used to customize them for each recipient. More details on customizing redirect URLs can be found in <a href="https://help.lob.com/print-and-mail/designing-mail-creatives/adding-qr-codes#destination-url-and-redirects" target="_blank">our help center.</a>',
  },
)

export type QrCodeCampaigns = Static<typeof QrCodeCampaignsSchema>

export const WritableSchema = Type.Object(
  {
    mail_type: Type.Optional(MailTypeSchema),
    size: Type.Optional(PostcardSizeSchema),
    qr_code: Type.Optional(QrCodeCampaignsSchema),
    color: Type.Unknown(),
  },
  {
    ref: 'writable',
    description:
      'Properties that the postcards in your Creative should have. See the `qr_code` attribute below to add a QR code to your creative.',
  },
)

export type Writable = Static<typeof WritableSchema>

export const LetterAddOnTypesSchema = Type.Union(
  [Type.Literal('buckslips'), Type.Literal('cards'), Type.Literal('custom_envelope')],
  { ref: 'letter_add_on_types' },
)

export type LetterAddOnTypes = Static<typeof LetterAddOnTypesSchema>

export const UserProvidedSchema = Type.Union([
  Type.String({
    ref: 'user_provided',
    pattern: '^env_[a-zA-Z0-9]+$',
    description:
      'Accepts an envelope ID for any customized envelope with available inventory. If no inventory is available for the specified ID, the letter will not be sent, and an error will be returned. If the letter has more than 6 sheets, it will be sent in a blank flat envelope. Custom envelopes may be created and ordered from the dashboard. This feature is exclusive to certain customers. Upgrade to the appropriate <a href="https://dashboard.lob.com/#/settings/editions" target="_blank">Print & Mail Edition</a> to gain access.',
  }),
  Type.Null(),
])

export type UserProvided = Static<typeof UserProvidedSchema>

export const Writable2Schema = Type.Object(
  {
    address_placement: Type.Optional(AddressPlacementSchema),
    add_on_types: Type.Optional(
      Type.Union([
        Type.Array(LetterAddOnTypesSchema, {
          minItems: 0,
          maxItems: 3,
          description: 'An array containing the types of add-ons for the Letter Creative.',
        }),
        Type.Null(),
      ]),
    ),
    buckslips: Type.Optional(
      Type.Union([
        Type.Array(BuckslipIdSchema, {
          minItems: 0,
          maxItems: 1,
          description:
            'A single-element array containing an existing buckslip id in a string format. See [buckslips](#tag/Buckslips) for more information. Note that buckslip letter campaigns require a minimum send quantity of 5,000 letters per campaign.',
        }),
        Type.Null(),
      ]),
    ),
    cards: Type.Optional(
      Type.Union([
        Type.Array(CardIdSchema, {
          minItems: 0,
          maxItems: 1,
          description:
            'A single-element array containing an existing card id in a string format. See [cards](#tag/Cards) for more information.',
        }),
        Type.Null(),
      ]),
    ),
    color: ColorSchema,
    custom_envelope: Type.Optional(UserProvidedSchema),
    double_sided: Type.Optional(DoubleSidedSchema),
    extra_service: Type.Optional(ExtraServiceSchema),
    mail_type: Type.Optional(MailTypeSchema),
    qr_code: Type.Optional(QrCodeCampaignsSchema),
  },
  {
    ref: 'writable-2',
    description:
      'Properties that the letters in your Creative should have. See the `qr_code` attribute below to add a QR code to your creative.',
  },
)

export type Writable2 = Static<typeof Writable2Schema>

export const CrvFileSchema = Type.Union([TmplIdSchema, LocalFilePathSchema], {
  ref: 'crv_file',
  description:
    'Notes:\n- HTML merge variables should not include delimiting whitespace.\n- All pages of a supplied PDF file must be sized at 8.5"x11", while supplied HTML will be rendered and trimmed to as many 8.5"x11" pages as necessary.\n- For design specifications, please see our <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/letter_template.pdf" target="_blank">PDF</a> and [HTML](#section/HTML-Examples) templates.\n- If a `custom_envelope` is used, follow <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/letter_custom_envelope.pdf" target="_blank">this template</a>.\n- For domestic destinations, the file limit is 60 pages single-sided or 120 pages double-sided. For international destinations, the file limit is 6 pages single-sided or 12 pages double-sided. PDFs that surpass the file limit will error, while HTML that renders more pages than the file limit will be trimmed.\n- Any letters over 6 pages single-sided or 12 pages double-sided will be placed in a <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/letter_flat_template.pdf" target="_blank">flat envelope</a> instead of the standard double window envelope.\n\nSee <a href="https://lob.com/pricing/print-mail#compare" target="_blank">pricing</a> for extra costs incurred.',
})

export type CrvFile = Static<typeof CrvFileSchema>

export const CrvInsideSchema = Type.Union([TmplIdSchema, LocalFilePathSchema], {
  ref: 'crv_inside',
  description:
    'The artwork to use as the inside of your self mailer creative.\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- PDF, PNG, and JPGs must be sized at 6.25"x18.25", 12.25"x9.25" or 11.25"x9.25" at 300 DPI, while supplied HTML template will be rendered to the specified `size`.\n- Be sure to leave room for address and postage information by following the templates provided here:\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/self_mailers/6x18_sfm_bifold_template.pdf" target="_blank">6x18 bifold template</a>\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/self_mailers/11x9_sfm_bifold_template.pdf" target="_blank">11x9 bifold template</a>\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/self_mailers/12x9_sfm_bifold_template.pdf" target="_blank">12x9 bifold template</a>\n\n\nSee [here](#section/HTML-Examples) for HTML examples.\n',
})

export type CrvInside = Static<typeof CrvInsideSchema>

export const CrvOutsideSchema = Type.Union([TmplIdSchema, LocalFilePathSchema], {
  ref: 'crv_outside',
  description:
    'The artwork to use as the outside of your self mailer creative.\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- PDF, PNG, and JPGs must be sized at 6.25"x18.25", 12.25"x9.25" or 11.25"x9.25" at 300 DPI, while supplied HTML template will be rendered to the specified `size`.\n- Be sure to leave room for address and postage information by following the templates provided here:\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/self_mailers/6x18_sfm_bifold_template.pdf" target="_blank">6x18 bifold template</a>\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/self_mailers/11x9_sfm_bifold_template.pdf" target="_blank">11x9 bifold template</a>\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/self_mailers/12x9_sfm_bifold_template.pdf" target="_blank">12x9 bifold template</a>\n\n\nSee [here](#section/HTML-Examples) for HTML examples.\n',
})

export type CrvOutside = Static<typeof CrvOutsideSchema>

export const Writable3Schema = Type.Object(
  {
    mail_type: Type.Optional(MailTypeSchema),
    size: Type.Optional(SelfMailerSizeSchema),
    qr_code: Type.Optional(QrCodeCampaignsSchema),
    color: Type.Unknown(),
  },
  {
    ref: 'writable-3',
    description:
      'Properties that the self mailers in your Creative should have. See the `qr_code` attribute below to add a QR code to your creative.',
  },
)

export type Writable3 = Static<typeof Writable3Schema>

export const CreativeWritableSchema = Type.Union(
  [
    Type.Intersect([
      Type.Object({
        resource_type: Type.Literal('postcard', { description: 'Mailpiece type for the creative' }),
        campaign_id: CmpIdSchema,
        front: CrvFrontSchema,
        back: CrvBackSchema,
        details: WritableSchema,
      }),
      CreativeBaseSchema,
    ]),
    Type.Intersect([
      Type.Object({
        resource_type: Type.Literal('letter', { description: 'Mailpiece type for the creative' }),
        campaign_id: CmpIdSchema,
        details: Writable2Schema,
        file: CrvFileSchema,
        from: Type.Unknown(),
      }),
      CreativeBaseSchema,
    ]),
    Type.Intersect([
      Type.Object({
        resource_type: Type.Literal('self_mailer', {
          description: 'Mailpiece type for the creative',
        }),
        campaign_id: CmpIdSchema,
        inside: CrvInsideSchema,
        outside: CrvOutsideSchema,
        details: Writable3Schema,
      }),
      CreativeBaseSchema,
    ]),
  ],
  { ref: 'creative_writable' },
)

export type CreativeWritable = Static<typeof CreativeWritableSchema>

export const RecipientInputSchema = Type.Intersect(
  [
    Type.Union([Type.Any(), Type.Any()]),
    Type.Object({
      recipient: RecipientSchema,
      primary_line: PrimaryLineUsSchema,
      secondary_line: Type.Optional(SecondaryLineSchema),
      urbanization: Type.Optional(UrbanizationSchema),
      city: Type.Optional(
        Type.Intersect([
          CityNoDescriptionSchema,
          Type.String({
            description:
              'The name of the city. `city` and `state` are required if no `zip_code` is passed.',
          }),
        ]),
      ),
      state: Type.Optional(
        Type.String({
          maxLength: 50,
          description:
            'The <a href="https://en.wikipedia.org/wiki/ISO_3166-2:US" target="_blank">ISO 3166-2</a> two letter code or subdivision name for the state. `city` and `state` are required if no `zip_code` is passed.',
        }),
      ),
      zip_code: Type.Optional(
        Type.Intersect([
          Type.Any({
            description:
              'Required if `city` and `state` are not passed in. If included, must be formatted as a US ZIP or ZIP+4 (e.g. `94107`, `941072282`, `94107-2282`).',
          }),
          ZipCodeSchema,
        ]),
      ),
    }),
  ],
  { ref: 'recipient_input' },
)

export type RecipientInput = Static<typeof RecipientInputSchema>

export const IdentityValidationCompanySchema = Type.Union([
  Type.String({
    ref: 'identity_validation_company',
    maxLength: 500,
    description: 'The name of the company or firm.',
  }),
  Type.Null(),
])

export type IdentityValidationCompany = Static<typeof IdentityValidationCompanySchema>

export const CompanyInputSchema = Type.Intersect(
  [
    Type.Union([Type.Any(), Type.Any()]),
    Type.Object({
      company: IdentityValidationCompanySchema,
      primary_line: PrimaryLineUsSchema,
      secondary_line: Type.Optional(SecondaryLineSchema),
      urbanization: Type.Optional(UrbanizationSchema),
      city: Type.Optional(
        Type.Intersect([
          CityNoDescriptionSchema,
          Type.String({
            description:
              'The name of the city. `city` and `state` are required if no `zip_code` is passed.',
          }),
        ]),
      ),
      state: Type.Optional(
        Type.String({
          maxLength: 50,
          description:
            'The <a href="https://en.wikipedia.org/wiki/ISO_3166-2:US" target="_blank">ISO 3166-2</a> two letter code or subdivision name for the state. `city` and `state` are required if no `zip_code` is passed.',
        }),
      ),
      zip_code: Type.Optional(
        Type.Intersect([
          Type.String({
            description:
              'Required if `city` and `state` are not passed in. If included, must be formatted as a US ZIP or ZIP+4 (e.g. `94107`, `941072282`, `94107-2282`).',
          }),
          ZipCodeSchema,
        ]),
      ),
    }),
  ],
  { ref: 'company_input' },
)

export type CompanyInput = Static<typeof CompanyInputSchema>

export const IdentityValidationWritableSchema = Type.Union(
  [RecipientInputSchema, CompanyInputSchema],
  { ref: 'identity_validation_writable' },
)

export type IdentityValidationWritable = Static<typeof IdentityValidationWritableSchema>

export const IdentityValidationIdSchema = Type.String({
  ref: 'identity_validation_id',
  pattern: '^id_validation_[a-zA-Z0-9_]+$',
  description: 'Unique identifier prefixed with `id_validation_`.',
})

export type IdentityValidationId = Static<typeof IdentityValidationIdSchema>

export const IdentityValidationRecipientSchema = Type.Union([
  Type.String({
    ref: 'identity_validation_recipient',
    maxLength: 500,
    description: 'The name of the person whose identity is being validated.',
  }),
  Type.Null(),
])

export type IdentityValidationRecipient = Static<typeof IdentityValidationRecipientSchema>

export const RecipientValidationSchema = Type.Object(
  {
    id: Type.Optional(IdentityValidationIdSchema),
    recipient: Type.Optional(IdentityValidationRecipientSchema),
    primary_line: Type.Optional(PrimaryLineUsSchema),
    secondary_line: Type.Optional(SecondaryLineSchema),
    urbanization: Type.Optional(UrbanizationSchema),
    last_line: Type.Optional(
      Type.String({
        description:
          'Combination of the following applicable `components`:\n* City (`city`)\n* State (`state`)\n* ZIP code (`zip_code`)\n* ZIP+4 (`zip_code_plus_4`)\n',
      }),
    ),
    score: Type.Optional(
      Type.Union([
        Type.Number({
          minimum: 0,
          maximum: 100,
          description:
            'A numerical score between 0 and 100 that represents the likelihood the provided name is associated with a physical address.\n',
          default: null,
        }),
        Type.Null(),
      ]),
    ),
    confidence: Type.Optional(
      Type.Union(
        [Type.Literal('high'), Type.Literal('medium'), Type.Literal('low'), Type.Literal('')],
        {
          description:
            'Indicates the likelihood the recipient name and address match based on our custom internal calculation. Possible values are:\n- `high` — Has a Lob confidence score greater than 70.\n- `medium` — Has a Lob confidence score between 40 and 70.\n- `low` — Has a Lob confidence score less than 40.\n- `""` — No tracking data exists for this address.\n',
        },
      ),
    ),
    object: Type.Optional(
      Type.Literal('id_validation', {
        description: 'Value is resource type.',
        default: 'id_validation',
      }),
    ),
  },
  { ref: 'recipient_validation' },
)

export type RecipientValidation = Static<typeof RecipientValidationSchema>

export const CompanyValidationSchema = Type.Object(
  {
    id: Type.Optional(IdentityValidationIdSchema),
    company: Type.Optional(IdentityValidationCompanySchema),
    primary_line: Type.Optional(PrimaryLineUsSchema),
    secondary_line: Type.Optional(SecondaryLineSchema),
    urbanization: Type.Optional(UrbanizationSchema),
    last_line: Type.Optional(
      Type.String({
        description:
          'Combination of the following applicable `components`:\n* City (`city`)\n* State (`state`)\n* ZIP code (`zip_code`)\n* ZIP+4 (`zip_code_plus_4`)\n',
      }),
    ),
    score: Type.Optional(
      Type.Union([
        Type.Number({
          minimum: 0,
          maximum: 100,
          description:
            'A numerical score between 0 and 100 that represents the likelihood the provided name is associated with a physical address.\n',
          default: null,
        }),
        Type.Null(),
      ]),
    ),
    confidence: Type.Optional(
      Type.Union(
        [Type.Literal('high'), Type.Literal('medium'), Type.Literal('low'), Type.Literal('')],
        {
          description:
            'Indicates the likelihood the recipient name and address match based on our custom internal calculation. Possible values are:\n- `high` — Has a Lob confidence score greater than 70.\n- `medium` — Has a Lob confidence score between 40 and 70.\n- `low` — Has a Lob confidence score less than 40.\n- `""` — No tracking data exists for this address.\n',
        },
      ),
    ),
    object: Type.Optional(
      Type.Literal('id_validation', {
        description: 'Value is resource type.',
        default: 'id_validation',
      }),
    ),
  },
  { ref: 'company_validation' },
)

export type CompanyValidation = Static<typeof CompanyValidationSchema>

export const IdentityValidationSchema = Type.Union(
  [RecipientValidationSchema, CompanyValidationSchema],
  { ref: 'identity_validation' },
)

export type IdentityValidation = Static<typeof IdentityValidationSchema>

export const CommonSchema = Type.Object({
  quantity: Type.Optional(
    Type.Integer({
      minimum: 2,
      maximum: 10000000,
      description:
        'The number of mail pieces that will be part of this Informed Delivery campaign. USPS requires that IMB Codes are in sequence, so any mail pieces sent beyond this quantity will be rejected.\n',
    }),
  ),
  status: Type.Optional(Type.String()),
  ride_along_url: Type.Optional(
    Type.String({
      pattern: '^https:\\/\\/.{5,247}$',
      minLength: 10,
      maxLength: 255,
      description:
        'To qualify as part of a promotion, the base domain must match the domain used to register the promotion.\nI.e. If the promo was registered with https://lob.com then you could use any variation of https://lob.com such as\nhttps://lob.com/promotions/promo_123\n',
    }),
  ),
  start_date: Type.Optional(
    Type.String({
      format: 'date',
      description:
        'The first date that mail can be handed off to USPS and still included in the informed delivery campaign.\nThe start date must be at least two days in the future. The end date will be automatically calculated to be 45 days from the start.\nFor Target Delivery Date, recommended to set the start date to the earliest possible date (2 days from now).\n',
    }),
  ),
  brand_name: Type.Optional(
    Type.String({
      description:
        'The brand name you would like included in the informed delivery email. Will default to the “company” on the users account.',
    }),
  ),
  usps_title: Type.Optional(
    Type.String({
      description: 'Unique title for the campaign. One will be auto generated if not provided.',
    }),
  ),
  lob_campaign_id: Type.Optional(
    Type.Union([
      Type.String({
        pattern: '^cmp_[a-zA-Z0-9]+$',
        description:
          'When sending as part of Lob’s campaign workflow, include the lob_campaign_id as part of the request to associate this Informed Delivery campaign with the Lob campaign\n',
      }),
      Type.Null(),
    ]),
  ),
})

export type Common = Static<typeof CommonSchema>

export const InfdIdSchema = Type.String({
  ref: 'infd_id',
  pattern: '^infd_[a-zA-Z0-9]+$',
  description: 'Unique identifier prefixed with `infd_`.',
  examples: ['infd_23g423g4234g342'],
})

export type InfdId = Static<typeof InfdIdSchema>

export const UspsCampaignIdSchema = Type.String({
  ref: 'usps_campaign_id',
  pattern: '^[0-9]+$',
  description: 'A numberical string up to 12 characters long.',
  examples: ['1200772869'],
})

export type UspsCampaignId = Static<typeof UspsCampaignIdSchema>

export const ResponseSchema = Type.Intersect(
  [
    CommonSchema,
    Type.Object({
      id: InfdIdSchema,
      object: Type.Literal('informed_delivery_campaign', {
        description: 'Value is the resource type.',
      }),
      account_id: Type.String({ description: 'Your Lob account id.' }),
      usps_campaign_id: UspsCampaignIdSchema,
      end_date: Type.String({
        format: 'date-time',
        description: 'A timestamp in ISO 8601 format of the date the campaign ends.',
      }),
      start_serial: Type.Union([
        Type.Integer({
          description:
            'The first serial number in the range of serial numbers for this campaign.\nOnly non-null when campaign is approved.\n',
        }),
        Type.Null(),
      ]),
      end_serial: Type.Union([
        Type.Integer({
          description:
            'The last serial number in the range of serial numbers for this campaign.\nOnly non-null when campaign is approved.\n',
        }),
        Type.Null(),
      ]),
      ride_along_image_s3_link: Type.String({
        description: 'A URL link to the campaigns ride along image.',
      }),
      representative_image_s3_link: Type.Union([
        Type.String({ description: 'A URL link to the campaigns representative image.' }),
        Type.Null(),
      ]),
      date_created: DateCreatedSchema,
      date_modified: DateModifiedSchema,
      mode: Type.Union([Type.Literal('live'), Type.Literal('test')], {
        description:
          'The mode of the Informed Delivery campaign. This is set by the API token you used to create the campaign.',
      }),
      deleted: Type.Boolean({ description: 'Whether the resource has been deleted.' }),
      campaign_code: Type.String({
        description: 'The campaign code associated with the Informed Delivery campaign.',
      }),
      service_request_number: Type.Union([
        Type.String({
          description:
            'The USPS promotion service request number used to create this campaign (if there was one used).',
        }),
        Type.Null(),
      ]),
      quantity: Type.Unknown(),
      usps_title: Type.Unknown(),
      start_date: Type.Unknown(),
      ride_along_url: Type.Unknown(),
      status: Type.Unknown(),
      lob_campaign_id: Type.Unknown(),
      brand_name: Type.Unknown(),
    }),
  ],
  { ref: 'response' },
)

export type Response = Static<typeof ResponseSchema>

export const WritableBaseSchema = Type.Intersect(
  [
    CommonSchema,
    Type.Object({
      ride_along_image: Type.Optional(
        Type.Object(
          {},
          {
            description:
              'JPG Image. Maximum file size is 200 KBs. Maximum pixel size is 300 pixels wide x 200 pixels high',
          },
        ),
      ),
      representative_image: Type.Optional(
        Type.Object(
          {},
          {
            description:
              'JPG Image. Maximum file size is 200 KBs. Maximum pixel size is 300 pixels wide x 200 pixels high',
          },
        ),
      ),
    }),
  ],
  { ref: 'writable_base' },
)

export type WritableBase = Static<typeof WritableBaseSchema>

export const CreateSchema = Type.Intersect(
  [
    WritableBaseSchema,
    Type.Object({
      status: Type.Optional(
        Type.Literal('pending_approval', {
          description:
            'If setting a campaign to `pending_approval` the Informed Delivery campaign will not be active, and you can not send mail using it.\nIt will be editable in this status however, and changes can be made until `approved`.\n**NOTE** that the default status is `approved` which makes the campaign active, but un-editable.\n',
        }),
      ),
      quantity: Type.Unknown(),
      ride_along_image: Type.Unknown(),
      ride_along_url: Type.Unknown(),
      start_date: Type.Unknown(),
    }),
  ],
  { ref: 'create' },
)

export type Create = Static<typeof CreateSchema>

export const UpdateSchema = Type.Intersect(
  [
    WritableBaseSchema,
    Type.Object({
      status: Type.Optional(
        Type.Literal('approved', {
          description:
            'After setting an Informed Delivery campaign to “approved” said campaign will activate, and you can start sending mail using it.\nYou will no longer be able to edit an Informed Delivery campaign in this status.\n',
        }),
      ),
    }),
  ],
  { ref: 'update' },
)

export type Update = Static<typeof UpdateSchema>

export const SingleLineAddressIntlSchema = Type.Object(
  {
    address: Type.String({
      maxLength: 500,
      description: 'The entire address in one string (e.g., "370 Water St C1N 1C4").\n',
    }),
    country: CountryExtendedSchema,
  },
  { ref: 'single_line_address_intl' },
)

export type SingleLineAddressIntl = Static<typeof SingleLineAddressIntlSchema>

export const IntlVerificationWritableSchema = Type.Union(
  [MultipleComponentsIntlSchema, SingleLineAddressIntlSchema],
  { ref: 'intl_verification_writable' },
)

export type IntlVerificationWritable = Static<typeof IntlVerificationWritableSchema>

export const LtrIdSchema = Type.String({
  ref: 'ltr_id',
  pattern: '^ltr_[a-zA-Z0-9]+$',
  description: 'Unique identifier prefixed with `ltr_`.',
})

export type LtrId = Static<typeof LtrIdSchema>

export const ReturnAddressSchema = Type.Union([AdrIdSchema, InlineAddressSchema], {
  ref: 'return_address',
  description:
    'Specifies the address the return envelope will be sent back to. This is an optional argument that is available if an account is signed up for the return envelope tracking beta, and has `return_envelope`, and `perforated_page` fields populated in the API request.',
})

export type ReturnAddress = Static<typeof ReturnAddressSchema>

export const Returned5Schema = Type.Union([Type.Boolean(), Type.Object({})], { ref: 'returned-5' })

export type Returned5 = Static<typeof Returned5Schema>

export const LtrUseTypeSchema = Type.Union([
  Type.Union([Type.Literal('marketing'), Type.Literal('operational')], {
    ref: 'ltr_use_type',
    description:
      'The use type for each mailpiece. Can be one of marketing, operational, or null. Null use_type is only allowed if an account default use_type is selected in Account Settings. For more information on use_type, see our  [Help Center article](https://help.lob.com/print-and-mail/building-a-mail-strategy/managing-mail-settings/declaring-mail-use-type).',
  }),
  Type.Null(),
])

export type LtrUseType = Static<typeof LtrUseTypeSchema>

export const LetterGeneratedBaseSchema = Type.Intersect(
  [
    GeneratedSchema,
    FromSchema,
    Type.Object({
      url: Type.Optional(SignedLinkSchema),
      id: LtrIdSchema,
      template_id: Type.Optional(
        Type.Intersect([
          Type.Any({ description: 'The unique ID of the HTML template used for the letter.' }),
          TmplIdSchema,
        ]),
      ),
      template_version_id: Type.Optional(
        Type.Intersect([
          Type.String({
            description:
              'The unique ID of the specific version of the HTML template used for the letter.',
          }),
          VrsnIdSchema,
        ]),
      ),
      campaign_id: Type.Optional(CampaignIdSchema),
      use_type: LtrUseTypeSchema,
      fsc: Type.Optional(
        Type.Boolean({
          description:
            'This is in beta. Contact support@lob.com or your account contact to learn more. Not available for `A4` letter size.',
          default: false,
        }),
      ),
      status: Type.Optional(StatusSchema),
      failure_reason: Type.Optional(Type.Union([FailureReasonSchema, Type.Null()])),
      object: Type.Optional(
        Type.Literal('letter', { description: 'Value is resource type.', default: 'letter' }),
      ),
      from: Type.Unknown(),
    }),
  ],
  { ref: 'letter_generated_base' },
)

export type LetterGeneratedBase = Static<typeof LetterGeneratedBaseSchema>

export const NoExtraServiceSchema = Type.Intersect(
  [
    Type.Object({
      tracking_events: Type.Optional(
        Type.Array(TrackingEventNormalSchema, {
          description: 'An array of tracking events ordered by ascending `time`.',
        }),
      ),
      cards: Type.Optional(
        Type.Union([
          Type.Array(CardSchema, {
            description: 'An array of cards associated with a specific letter',
          }),
          Type.Null(),
        ]),
      ),
      buckslips: Type.Optional(
        Type.Union([
          Type.Array(BuckslipSchema, {
            description: 'An array of buckslip(s) associated with a specific letter',
          }),
          Type.Null(),
        ]),
      ),
      return_address: Type.Optional(ReturnAddressSchema),
      description: Type.Optional(ResourceDescriptionSchema),
      metadata: Type.Optional(MetadataSchema),
      merge_variables: Type.Optional(MergeVariablesSchema),
      send_date: Type.Optional(SendDateSchema),
      mail_type: Type.Optional(MailTypeSchema),
      color: ColorSchema,
      double_sided: Type.Optional(DoubleSidedSchema),
      address_placement: Type.Optional(AddressPlacementSchema),
      return_envelope: Type.Optional(Returned5Schema),
      perforated_page: Type.Optional(
        Type.Union([
          Type.Integer({
            description:
              'Required if `return_envelope` is `true`. The number of the page that should be perforated for use with the return envelope. Must be greater than or equal to `1`. The blank page added by `address_placement=insert_blank_page` will be ignored when considering the perforated page number. To see how perforation will impact your letter design, view our <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/letter_perf_template.pdf" target="_blank">perforation guide</a>.',
          }),
          Type.Null(),
        ]),
      ),
      custom_envelope: Type.Optional(Returned2Schema),
    }),
    LetterGeneratedBaseSchema,
  ],
  { ref: 'no_extra_service' },
)

export type NoExtraService = Static<typeof NoExtraServiceSchema>

export const RegisteredSchema = Type.Intersect(
  [
    Type.Object({
      extra_service: Type.Literal('registered', {
        description:
          'Add an extra service to your letter. See <a href="https://www.lob.com/pricing/print-mail#compare" target="_blank">pricing</a> for extra costs incurred.\n  * registered - provides tracking and confirmation for international addresses\n',
      }),
      tracking_number: Type.Optional(
        Type.Union([
          Type.String({
            description:
              'The tracking number will appear here when it becomes available.\nDummy tracking numbers are not created in test mode.',
          }),
          Type.Null(),
        ]),
      ),
      tracking_events: Type.Optional(
        Type.Array(TrackingEventNormalSchema, {
          maxItems: 0,
          description: 'Tracking events are not populated for registered letters.',
        }),
      ),
      return_address: Type.Optional(ReturnAddressSchema),
      description: Type.Optional(ResourceDescriptionSchema),
      metadata: Type.Optional(MetadataSchema),
      merge_variables: Type.Optional(MergeVariablesSchema),
      send_date: Type.Optional(SendDateSchema),
      mail_type: Type.Optional(MailTypeSchema),
      color: ColorSchema,
      double_sided: Type.Optional(DoubleSidedSchema),
      address_placement: Type.Optional(AddressPlacementSchema),
      return_envelope: Type.Optional(Returned5Schema),
      perforated_page: Type.Optional(
        Type.Union([
          Type.Integer({
            description:
              'Required if `return_envelope` is `true`. The number of the page that should be perforated for use with the return envelope. Must be greater than or equal to `1`. The blank page added by `address_placement=insert_blank_page` will be ignored when considering the perforated page number. To see how perforation will impact your letter design, view our <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/letter_perf_template.pdf" target="_blank">perforation guide</a>.',
          }),
          Type.Null(),
        ]),
      ),
      custom_envelope: Type.Optional(Returned2Schema),
    }),
    LetterGeneratedBaseSchema,
  ],
  { ref: 'registered' },
)

export type Registered = Static<typeof RegisteredSchema>

export const TrackingEventDetailsSchema = Type.Object(
  {
    event: Type.Union(
      [
        Type.Literal('package_accepted'),
        Type.Literal('package_arrived'),
        Type.Literal('package_departed'),
        Type.Literal('package_processing'),
        Type.Literal('package_processed'),
        Type.Literal('package_in_local_area'),
        Type.Literal('delivery_scheduled'),
        Type.Literal('out_for_delivery'),
        Type.Literal('pickup_available'),
        Type.Literal('delivered'),
        Type.Literal('package_forwarded'),
        Type.Literal('returned_to_sender'),
        Type.Literal('address_issue'),
        Type.Literal('contact_carrier'),
        Type.Literal('delayed'),
        Type.Literal('delivery_attempted'),
        Type.Literal('delivery_rescheduled'),
        Type.Literal('location_inaccessible'),
        Type.Literal('notice_left'),
        Type.Literal('package_damaged'),
        Type.Literal('package_disposed'),
        Type.Literal('package_held'),
        Type.Literal('package_lost'),
        Type.Literal('package_unclaimed'),
        Type.Literal('package_undeliverable'),
        Type.Literal('reschedule_delivery'),
        Type.Literal('other'),
      ],
      {
        description:
          'Find the full table [here](#tag/Tracking-Events). A detailed substatus about the event:\n* `package_accepted` - Package has been accepted into the carrier network for delivery.\n* `package_arrived` - Package has arrived at an intermediate location in the carrier network.\n* `package_departed` - Package has departed from an intermediate location in the carrier network.\n* `package_processing` - Package is processing at an intermediate location in the carrier network.\n* `package_processed` - Package has been processed at an intermediate location.\n* `package_in_local_area` - Package is at a location near the end destination.\n* `delivery_scheduled` - Package is scheduled for delivery.\n* `out_for_delivery` - Package is out for delivery.\n* `pickup_available` - Package is available for pickup at carrier location.\n* `delivered` - Package has been delivered.\n* `package_forwarded` - Package has been forwarded.\n* `returned_to_sender` - Package is to be returned to sender.\n* `address_issue` - Address information is incorrect. Contact carrier to ensure delivery.\n* `contact_carrier` - Contact the carrier for more information.\n* `delayed` - Delivery of package is delayed.\n* `delivery_attempted` - Delivery of package has been attempted. Contact carrier to ensure delivery.\n* `delivery_rescheduled` - Delivery of package has been rescheduled.\n* `location_inaccessible` - Delivery location inaccessible to carrier. Contact carrier to ensure delivery.\n* `notice_left` - Carrier left notice during attempted delivery. Follow carrier instructions on notice.\n* `package_damaged` - Package has been damaged. Contact carrier for more details.\n* `package_disposed` - Package has been disposed.\n* `package_held` - Package held at carrier location. Contact carrier for more details.\n* `package_lost` - Package has been lost. Contact carrier for more details.\n* `package_unclaimed` - Package is unclaimed.\n* `package_undeliverable` - Package is not able to be delivered.\n* `reschedule_delivery` - Contact carrier to reschedule delivery.\n* `other` - Unrecognized carrier status.\n',
      },
    ),
    description: Type.String({
      description: 'The description as listed in the description for event.',
    }),
    notes: Type.Optional(
      Type.String({ description: 'Event-specific notes from USPS about the tracking event.' }),
    ),
    action_required: Type.Boolean({
      description: '`true` if action is required by the end recipient, `false` otherwise.\n',
    }),
  },
  { ref: 'tracking_event_details' },
)

export type TrackingEventDetails = Static<typeof TrackingEventDetailsSchema>

export const TrackingEventCertifiedSchema = Type.Intersect(
  [
    TrackingEventBaseSchema,
    Type.Object({
      type: Type.Literal('certified', { description: 'a Certified letter tracking event' }),
      name: Type.Union(
        [
          Type.Literal('Mailed'),
          Type.Literal('In Transit'),
          Type.Literal('In Local Area'),
          Type.Literal('Processed for Delivery'),
          Type.Literal('Pickup Available'),
          Type.Literal('Delivered'),
          Type.Literal('Re-Routed'),
          Type.Literal('Returned to Sender'),
          Type.Literal('Issue'),
        ],
        {
          description:
            'Name of tracking event for Certified letters. Letters sent with USPS Certified Mail are fully tracked by USPS, therefore their tracking events have an additional details object with more detailed information about the tracking event. Some certified tracking event names have multiple meanings, noted in the list here. See the description of the details object for the full set of combined certified tracking event name meanings.\n\n  * `Mailed` - Package has been accepted into the carrier network for delivery.\n\n  * `In Transit` - Maps to four distinct stages of transit.\n\n  * `In Local Area` - Package is at a location near the end destination.\n\n  * `Processed for Delivery` - Maps to two distinct stages of delivery.\n\n  * `Pickup Available` - Package is available for pickup at carrier location.\n\n  * `Delivered` - Package has been delivered.\n\n  * `Re-Routed` - Package has been forwarded.\n\n  * `Returned to Sender` - Package is to be returned to sender.\n\n  * `Issue` - Maps to (at least) 15 possible issues, some of which are actionable.\n',
        },
      ),
      details: Type.Optional(TrackingEventDetailsSchema),
      location: Type.Optional(
        Type.Union([
          Type.String({
            description:
              'The zip code in which the event occurred if it exists, otherwise will be the name of a Regional Distribution Center if it exists, otherwise will be null.\n',
          }),
          Type.Null(),
        ]),
      ),
    }),
  ],
  { ref: 'tracking_event_certified' },
)

export type TrackingEventCertified = Static<typeof TrackingEventCertifiedSchema>

export const CertifiedSchema = Type.Intersect(
  [
    Type.Object({
      extra_service: Type.Union(
        [Type.Literal('certified'), Type.Literal('certified_return_receipt')],
        {
          description:
            'Add an extra service to your letter. See <a href="https://www.lob.com/pricing/print-mail#compare" target="_blank">pricing</a> for extra costs incurred.\n  * `certified` - track and confirm delivery for domestic destinations. An extra sheet (1 PDF page single-sided or 2 PDF pages double-sided) is added to the beginning of your letter for address and barcode information. See here for templates: <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/letter_certified_template.pdf" target="_blank">#10 envelope</a> and <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/letter_certified_flat_template.pdf" target="_blank">flat envelope</a> (used for letters over 6 pages single-sided or 12 pages double-sided). You will not be charged for this extra sheet.\n  * `certified_return_receipt` - request an electronic copy of the recipient\'s signature to prove delivery of your certified letter\n',
        },
      ),
      tracking_number: Type.Optional(
        Type.Union([
          Type.String({
            description:
              'The tracking number will be here immediately upon creation.\nDummy tracking numbers are created in test mode.',
          }),
          Type.Null(),
        ]),
      ),
      tracking_events: Type.Array(TrackingEventCertifiedSchema, {
        description:
          'An array of certified tracking events ordered by ascending `time`. Not populated in test mode.',
      }),
      return_address: Type.Optional(ReturnAddressSchema),
      description: Type.Optional(ResourceDescriptionSchema),
      metadata: Type.Optional(MetadataSchema),
      merge_variables: Type.Optional(MergeVariablesSchema),
      send_date: Type.Optional(SendDateSchema),
      mail_type: Type.Optional(MailTypeSchema),
      color: ColorSchema,
      double_sided: Type.Optional(DoubleSidedSchema),
      address_placement: Type.Optional(AddressPlacementSchema),
      return_envelope: Type.Optional(Returned5Schema),
      perforated_page: Type.Optional(
        Type.Union([
          Type.Integer({
            description:
              'Required if `return_envelope` is `true`. The number of the page that should be perforated for use with the return envelope. Must be greater than or equal to `1`. The blank page added by `address_placement=insert_blank_page` will be ignored when considering the perforated page number. To see how perforation will impact your letter design, view our <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/letter_perf_template.pdf" target="_blank">perforation guide</a>.',
          }),
          Type.Null(),
        ]),
      ),
      custom_envelope: Type.Optional(Returned2Schema),
    }),
    LetterGeneratedBaseSchema,
  ],
  { ref: 'certified' },
)

export type Certified = Static<typeof CertifiedSchema>

export const LetterSchema = Type.Union(
  [
    Type.Intersect([Type.Any(), NoExtraServiceSchema]),
    Type.Intersect([Type.Any(), RegisteredSchema]),
    Type.Intersect([Type.Any(), CertifiedSchema]),
  ],
  { ref: 'letter' },
)

export type Letter = Static<typeof LetterSchema>

export const LetterDeletionSchema = Type.Object(
  { id: Type.Optional(LtrIdSchema), deleted: Type.Optional(DeletedSchema) },
  {
    ref: 'letter_deletion',
    description:
      "Lob uses RESTful HTTP response codes to indicate success or failure of an API request. In general, 2xx indicates success, 4xx indicate an input error, and 5xx indicates an error on Lob's end.",
  },
)

export type LetterDeletion = Static<typeof LetterDeletionSchema>

export const UserProvided2Schema = Type.Optional(
  Type.Union([Type.Boolean(), Type.String()], {
    ref: 'user_provided-2',
    description:
      'Indicates if a return envelope is requested for the letter. The value corresponding to this field is by default a boolean. But if the account is signed up for custom return envelopes, the value is of type string and is `no_9_single_window` for a standard return envelope and a custom `return_envelope_id` for non-standard return envelopes.\n\nTo include a return envelope with your letter, set to `true` and specify the `perforated_page`. See <a href="https://www.lob.com/pricing/print-mail#compare" target="_blank">pricing</a> for extra costs incurred.',
    default: false,
  }),
)

export type UserProvided2 = Static<typeof UserProvided2Schema>

export const LetterEditableSchema = Type.Intersect(
  [
    InputToSchema,
    InputFromSchema,
    EditableSchema,
    Type.Object({
      file: LtrFileSchema,
      extra_service: Type.Optional(ExtraServiceSchema),
      cards: Type.Optional(
        Type.Union([
          Type.Array(CardIdSchema, {
            minItems: 0,
            maxItems: 1,
            description:
              'A single-element array containing an existing card id in a string format. See [cards](#tag/Cards) for more information. Not available for `us_legal` letter size.',
          }),
          Type.Null(),
        ]),
      ),
      mail_type: Type.Optional(MailTypeSchema),
      color: Type.Optional(Type.Intersect([ColorSchema], { default: false })),
      double_sided: Type.Optional(DoubleSidedSchema),
      address_placement: Type.Optional(AddressPlacementSchema),
      return_envelope: Type.Optional(UserProvided2Schema),
      perforated_page: Type.Optional(
        Type.Union([
          Type.Integer({
            description:
              'Required if `return_envelope` is `true`. The number of the page that should be perforated for use with the return envelope. Must be greater than or equal to `1`. The blank page added by `address_placement=insert_blank_page` will be ignored when considering the perforated page number. To see how perforation will impact your letter design, view our <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/letter_perf_template.pdf" target="_blank">perforation guide</a>.',
          }),
          Type.Null(),
        ]),
      ),
      custom_envelope: Type.Optional(UserProvidedSchema),
      billing_group_id: Type.Optional(BillingGroupIdSchema),
      qr_code: Type.Optional(QrCodeSchema),
      use_type: LtrUseTypeSchema,
      service_request_number: Type.Optional(ServiceRequestNumberSchema),
      fsc: Type.Optional(
        Type.Boolean({
          description:
            'This is in beta. Contact support@lob.com or your account contact to learn more. Not available for `A4` and `us_legal` letter size.',
          default: false,
        }),
      ),
      size: Type.Optional(LtrSizeSchema),
      print_speed: Type.Optional(PrintSpeedSchema),
      to: Type.Unknown(),
      from: Type.Unknown(),
    }),
  ],
  { ref: 'letter_editable' },
)

export type LetterEditable = Static<typeof LetterEditableSchema>

export const PscIdSchema = Type.String({
  ref: 'psc_id',
  pattern: '^psc_[a-zA-Z0-9]+$',
  description: 'Unique identifier prefixed with `psc_`.',
})

export type PscId = Static<typeof PscIdSchema>

export const PostcardBaseSchema = Type.Intersect(
  [EditableSchema, Type.Object({ size: Type.Optional(PostcardSizeSchema) })],
  { ref: 'postcard_base' },
)

export type PostcardBase = Static<typeof PostcardBaseSchema>

export const PscUseTypeSchema = Type.Union([
  Type.Union([Type.Literal('marketing'), Type.Literal('operational')], {
    ref: 'psc_use_type',
    description:
      'The use type for each mailpiece. Can be one of marketing, operational, or null. Null use_type is only allowed if an account default use_type is selected in Account Settings. For more information on use_type, see our  [Help Center article](https://help.lob.com/print-and-mail/building-a-mail-strategy/managing-mail-settings/declaring-mail-use-type).',
  }),
  Type.Null(),
])

export type PscUseType = Static<typeof PscUseTypeSchema>

export const PostcardSchema = Type.Intersect(
  [
    PostcardBaseSchema,
    GeneratedSchema,
    FromUsSchema,
    Type.Object({
      id: PscIdSchema,
      front_template_id: Type.Union([
        Type.String({
          pattern: '^tmpl_[a-zA-Z0-9]+$',
          description:
            'The unique ID of the HTML template used for the front of the postcard. Only filled out when the request contains a valid postcard template ID.',
        }),
        Type.Null(),
      ]),
      back_template_id: Type.Union([
        Type.String({
          pattern: '^tmpl_[a-zA-Z0-9]+$',
          description:
            'The unique ID of the HTML template used for the back of the postcard. Only filled out when the request contains a valid postcard template ID.',
        }),
        Type.Null(),
      ]),
      front_template_version_id: Type.Optional(
        Type.Union([
          Type.String({
            pattern: '^vrsn_[a-zA-Z0-9]+$',
            description:
              'The unique ID of the specific version of the HTML template used for the front of the postcard. Only filled out when the request contains a valid postcard template ID.',
          }),
          Type.Null(),
        ]),
      ),
      back_template_version_id: Type.Optional(
        Type.Union([
          Type.String({
            pattern: '^vrsn_[a-zA-Z0-9]+$',
            description:
              'The unique ID of the specific version of the HTML template used for the back of the postcard. Only filled out when the request contains a valid postcard template ID.',
          }),
          Type.Null(),
        ]),
      ),
      tracking_events: Type.Optional(
        Type.Union([
          Type.Array(TrackingEventNormalSchema, {
            description:
              'An array of tracking_event objects ordered by ascending `time`. Will not be populated for postcards created in test mode.',
          }),
          Type.Null(),
        ]),
      ),
      url: SignedLinkSchema,
      campaign_id: Type.Optional(CampaignIdSchema),
      use_type: Type.Optional(PscUseTypeSchema),
      fsc: Type.Optional(
        Type.Boolean({
          description:
            'This is in beta. Contact support@lob.com or your account contact to learn more. Not available for `4x6` or `A5` postcard sizes.',
          default: false,
        }),
      ),
      status: Type.Optional(StatusSchema),
      failure_reason: Type.Optional(Type.Union([FailureReasonSchema, Type.Null()])),
      object: Type.Optional(
        Type.Literal('postcard', { description: 'Value is resource type.', default: 'postcard' }),
      ),
    }),
  ],
  { ref: 'postcard' },
)

export type Postcard = Static<typeof PostcardSchema>

export const PostcardDeletionSchema = Type.Object(
  { id: Type.Optional(PscIdSchema), deleted: Type.Optional(DeletedSchema) },
  {
    ref: 'postcard_deletion',
    description:
      "Lob uses RESTful HTTP response codes to indicate success or failure of an API request. In general, 2xx indicates success, 4xx indicate an input error, and 5xx indicates an error on Lob's end.",
  },
)

export type PostcardDeletion = Static<typeof PostcardDeletionSchema>

export const PostcardEditableSchema = Type.Intersect(
  [
    PostcardBaseSchema,
    InputToSchema,
    InputFromUsSchema,
    Type.Object({
      front: PscFrontSchema,
      back: PscBackSchema,
      billing_group_id: Type.Optional(BillingGroupIdSchema),
      qr_code: Type.Optional(QrCodeSchema),
      use_type: PscUseTypeSchema,
      service_request_number: Type.Optional(ServiceRequestNumberSchema),
      fsc: Type.Optional(
        Type.Boolean({
          description:
            'This is in beta. Contact support@lob.com or your account contact to learn more. Not available for `4x6` or `A5` postcard sizes.',
          default: false,
        }),
      ),
      print_speed: Type.Optional(PrintSpeedSchema),
      to: Type.Unknown(),
    }),
  ],
  { ref: 'postcard_editable' },
)

export type PostcardEditable = Static<typeof PostcardEditableSchema>

export const ScansSchema = Type.Object(
  { ip_location: Type.Optional(Type.String()), scan_date: Type.Optional(Type.String()) },
  { ref: 'scans' },
)

export type Scans = Static<typeof ScansSchema>

export const QrCodeScansSchema = Type.Object({
  resource_id: Type.Optional(
    Type.String({ description: 'Unique identifier for each mail piece.' }),
  ),
  date_created: Type.Optional(DateCreatedSchema),
  number_of_scans: Type.Optional(
    Type.Number({
      description: 'Number of times the QR Code associated with this mail piece was scanned.',
    }),
  ),
  scans: Type.Optional(
    Type.Array(ScansSchema, {
      description: 'Detailed scan information associated with each mail piece.',
    }),
  ),
})

export type QrCodeScans = Static<typeof QrCodeScansSchema>

export const DomainResponseSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'Unique identifier for a domain.' })),
    domain: Type.Optional(Type.String({ description: 'The registered domain/hostname.' })),
    error_redirect_link: Type.Optional(
      Type.String({
        description: 'URL to redirect customers if a short link is broken or inactive.',
      }),
    ),
    status: Type.Optional(
      Type.Union([Type.Literal('configured'), Type.Literal('not_configured')], {
        description: 'The configuration status of the domain.',
      }),
    ),
    created_at: Type.Optional(
      Type.String({ description: 'The date and time the domain was created.' }),
    ),
    updated_at: Type.Optional(
      Type.String({ description: 'The date and time the domain was last updated.' }),
    ),
  },
  { ref: 'domain_response' },
)

export type DomainResponse = Static<typeof DomainResponseSchema>

export const DomainDeleteSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'Unique identifier for a domain.' })),
    deleted: Type.Optional(
      Type.Boolean({ description: 'Only returned if the domain was successfully deleted.' }),
    ),
  },
  { ref: 'domain_delete' },
)

export type DomainDelete = Static<typeof DomainDeleteSchema>

export const DomainsResponseSchema = Type.Intersect(
  [
    ListSchema,
    Type.Object({
      data: Type.Optional(Type.Array(DomainResponseSchema, { description: 'List of domains.' })),
    }),
  ],
  { ref: 'domains_response' },
)

export type DomainsResponse = Static<typeof DomainsResponseSchema>

export const DomainSchema = Type.String({
  ref: 'domain',
  description: 'The registered domain/hostname.',
})

export type Domain = Static<typeof DomainSchema>

export const ErrorRedirectLinkSchema = Type.String({
  ref: 'error_redirect_link',
  description: 'URL to redirect customers if a short link is broken or inactive.',
})

export type ErrorRedirectLink = Static<typeof ErrorRedirectLinkSchema>

export const DomainsSchema = Type.Object(
  { domain: DomainSchema, error_redirect_link: Type.Optional(ErrorRedirectLinkSchema) },
  { ref: 'domains' },
)

export type Domains = Static<typeof DomainsSchema>

export const RedirectLinkSchema = Type.String({
  ref: 'redirect_link',
  description: 'The original target URL.',
})

export type RedirectLink = Static<typeof RedirectLinkSchema>

export const LinkResponseSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'Unique identifier prefixed with `lnk_`.' })),
    title: Type.Optional(Type.String({ description: 'The title of the URL.' })),
    domain_id: Type.Optional(
      Type.String({ description: 'A unique identifier for the registered domain.' }),
    ),
    redirect_link: Type.Optional(RedirectLinkSchema),
    short_link: Type.Optional(
      Type.String({ description: 'The shortened URL for the associated original URL.' }),
    ),
    metadata: Type.Optional(MetadataSchema),
    created_at: Type.Optional(
      Type.String({ description: 'The date and time the link was created.' }),
    ),
    updated_at: Type.Optional(
      Type.String({ description: 'The date and time the link was last updated.' }),
    ),
  },
  { ref: 'link_response' },
)

export type LinkResponse = Static<typeof LinkResponseSchema>

export const LinkDeleteResponseSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'Unique identifier for a link.' })),
    deleted: Type.Optional(
      Type.Boolean({ description: 'Only returned if the link was successfully deleted.' }),
    ),
  },
  { ref: 'link_delete_response' },
)

export type LinkDeleteResponse = Static<typeof LinkDeleteResponseSchema>

export const LinkUpdateSchema = Type.Object(
  {
    title: Type.Optional(Type.String({ description: 'The title of the URL.' })),
    redirect_link: RedirectLinkSchema,
    metadata: Type.Optional(MetadataSchema),
  },
  { ref: 'link_update' },
)

export type LinkUpdate = Static<typeof LinkUpdateSchema>

export const LinksResponseSchema = Type.Intersect(
  [
    ListSchema,
    Type.Object({
      data: Type.Optional(Type.Array(LinkResponseSchema, { description: 'List of links' })),
    }),
  ],
  { ref: 'links_response' },
)

export type LinksResponse = Static<typeof LinksResponseSchema>

export const LinkSingleSchema = Type.Object(
  {
    title: Type.Optional(Type.String({ description: 'The title of the URL.' })),
    redirect_link: RedirectLinkSchema,
    domain: Type.Optional(
      Type.String({
        description: 'The registered domain to be used for the short URL.',
        default: 'lob.st',
      }),
    ),
    slug: Type.Optional(
      Type.String({
        description: 'The unique path for the shortened URL, if empty a unique path will be used.',
      }),
    ),
    metadata: Type.Optional(MetadataSchema),
  },
  { ref: 'link_single' },
)

export type LinkSingle = Static<typeof LinkSingleSchema>

export const ResPrfIdSchema = Type.String({
  ref: 'res_prf_id',
  pattern: '^res_prf_[a-zA-Z0-9]+$',
  description: 'Unique identifier prefixed with `res_prf_`.',
})

export type ResPrfId = Static<typeof ResPrfIdSchema>

export const ResPrfResourceTypeSchema = Type.Union(
  [Type.Literal('postcard'), Type.Literal('letter'), Type.Literal('self_mailer')],
  { ref: 'res_prf_resource_type', description: 'The type of resource to generate a proof for.' },
)

export type ResPrfResourceType = Static<typeof ResPrfResourceTypeSchema>

export const ResPrfStatusSchema = Type.Union(
  [Type.Literal('processing'), Type.Literal('completed'), Type.Literal('failed')],
  { ref: 'res_prf_status', description: 'The processing status of the resource proof.' },
)

export type ResPrfStatus = Static<typeof ResPrfStatusSchema>

export const IssueEntrySchema = Type.Object(
  {
    code: Type.String({ description: 'A machine-readable error code.' }),
    message: Type.String({ description: 'A human-readable description of the issue.' }),
    urls: Type.Optional(
      Type.Array(Type.String(), { description: 'Relevant URLs for more information.' }),
    ),
  },
  { ref: 'issue_entry' },
)

export type IssueEntry = Static<typeof IssueEntrySchema>

export const ResourceProofBaseSchema = Type.Object(
  {
    template_id: Type.Optional(
      Type.Union([
        Type.String({ description: 'The template ID associated with the resource proof, if any.' }),
        Type.Null(),
      ]),
    ),
    resource_type: Type.Optional(ResPrfResourceTypeSchema),
    status: Type.Optional(ResPrfStatusSchema),
    thumbnails: Type.Optional(
      Type.Array(ThumbnailSchema, { description: 'Thumbnail images of the resource proof.' }),
    ),
    url: Type.Optional(
      Type.Union([Type.String({ description: 'A URL to the resource proof PDF.' }), Type.Null()]),
    ),
    errors: Type.Optional(
      Type.Array(IssueEntrySchema, { description: 'Errors encountered during processing.' }),
    ),
  },
  { ref: 'resource_proof_base' },
)

export type ResourceProofBase = Static<typeof ResourceProofBaseSchema>

export const ResourceProofSchema = Type.Intersect(
  [
    ResourceProofBaseSchema,
    Type.Object({
      id: ResPrfIdSchema,
      date_created: DateCreatedSchema,
      date_modified: DateModifiedSchema,
      object: Type.Optional(
        Type.String({ description: 'Value is resource type.', default: 'resource_proof' }),
      ),
      resource_type: Type.Unknown(),
      status: Type.Unknown(),
      thumbnails: Type.Unknown(),
      errors: Type.Unknown(),
    }),
  ],
  { ref: 'resource_proof' },
)

export type ResourceProof = Static<typeof ResourceProofSchema>

export const ResourceProofUpdatableSchema = Type.Object(
  {
    template_id: Type.Optional(
      Type.Union([
        Type.String({ description: 'The template ID to associate with the resource proof.' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'resource_proof_updatable' },
)

export type ResourceProofUpdatable = Static<typeof ResourceProofUpdatableSchema>

export const ResourceProofEditableSchema = Type.Union(
  [
    Type.Object({
      template_id: Type.Optional(
        Type.Union([
          Type.String({ description: 'The template ID to associate with the resource proof.' }),
          Type.Null(),
        ]),
      ),
      resource_type: Type.Optional(
        Type.Literal('postcard', { description: 'The type of resource to generate a proof for.' }),
      ),
      resource_parameters: Type.Optional(PostcardResourceParametersSchema),
    }),
    Type.Object({
      template_id: Type.Optional(
        Type.Union([
          Type.String({ description: 'The template ID to associate with the resource proof.' }),
          Type.Null(),
        ]),
      ),
      resource_type: Type.Optional(
        Type.Literal('letter', { description: 'The type of resource to generate a proof for.' }),
      ),
      resource_parameters: Type.Optional(LetterResourceParametersSchema),
    }),
    Type.Object({
      template_id: Type.Optional(
        Type.Union([
          Type.String({ description: 'The template ID to associate with the resource proof.' }),
          Type.Null(),
        ]),
      ),
      resource_type: Type.Optional(
        Type.Literal('self_mailer', {
          description: 'The type of resource to generate a proof for.',
        }),
      ),
      resource_parameters: Type.Optional(SelfMailerResourceParametersSchema),
    }),
  ],
  { ref: 'resource_proof_editable' },
)

export type ResourceProofEditable = Static<typeof ResourceProofEditableSchema>

export const SfmIdSchema = Type.String({
  ref: 'sfm_id',
  pattern: '^sfm_[a-zA-Z0-9]+$',
  description: 'Unique identifier prefixed with `sfm_`.',
})

export type SfmId = Static<typeof SfmIdSchema>

export const SelfMailerBaseSchema = Type.Intersect(
  [EditableSchema, Type.Object({ size: Type.Optional(SelfMailerSizeSchema) })],
  { ref: 'self_mailer_base' },
)

export type SelfMailerBase = Static<typeof SelfMailerBaseSchema>

export const SfmUseTypeSchema = Type.Union([
  Type.Union([Type.Literal('marketing'), Type.Literal('operational')], {
    ref: 'sfm_use_type',
    description:
      'The use type for each mailpiece. Can be one of marketing, operational, or null. Null use_type is only allowed if an account default use_type is selected in Account Settings. For more information on use_type, see our  [Help Center article](https://help.lob.com/print-and-mail/building-a-mail-strategy/managing-mail-settings/declaring-mail-use-type).',
  }),
  Type.Null(),
])

export type SfmUseType = Static<typeof SfmUseTypeSchema>

export const SelfMailerSchema = Type.Intersect(
  [
    SelfMailerBaseSchema,
    GeneratedSchema,
    FromUsSchema,
    Type.Object({
      id: SfmIdSchema,
      outside_template_id: Type.Optional(
        Type.Intersect([TmplIdSchema, Type.Union([Type.String(), Type.Null()])], {
          description:
            'The unique ID of the HTML template used for the outside of the self mailer.',
        }),
      ),
      inside_template_id: Type.Optional(
        Type.Intersect([TmplIdSchema, Type.Union([Type.String(), Type.Null()])], {
          description: 'The unique ID of the HTML template used for the inside of the self mailer.',
        }),
      ),
      outside_template_version_id: Type.Optional(
        Type.Intersect([VrsnIdSchema, Type.Union([Type.String(), Type.Null()])], {
          description:
            'The unique ID of the specific version of the HTML template used for the outside of the self mailer.',
        }),
      ),
      inside_template_version_id: Type.Optional(
        Type.Intersect([VrsnIdSchema, Type.Union([Type.String(), Type.Null()])], {
          description:
            'The unique ID of the specific version of the HTML template used for the inside of the self mailer.',
        }),
      ),
      object: Type.Optional(
        Type.Literal('self_mailer', {
          description: 'Value is resource type.',
          default: 'self_mailer',
        }),
      ),
      tracking_events: Type.Optional(
        Type.Array(TrackingEventCertifiedSchema, {
          description:
            'An array of certified tracking events ordered by ascending `time`. Not populated in test mode.',
        }),
      ),
      use_type: SfmUseTypeSchema,
      url: SignedLinkSchema,
      fsc: Type.Optional(
        Type.Boolean({
          description:
            'This is in beta. Contact support@lob.com or your account contact to learn more. Not available for `11x9_bifold` self-mailer size.',
          default: false,
        }),
      ),
      status: Type.Optional(StatusSchema),
      campaign_id: Type.Optional(CampaignIdSchema),
      failure_reason: Type.Optional(Type.Union([FailureReasonSchema, Type.Null()])),
    }),
  ],
  { ref: 'self_mailer' },
)

export type SelfMailer = Static<typeof SelfMailerSchema>

export const SelfMailerDeletionSchema = Type.Object(
  { id: Type.Optional(SfmIdSchema), deleted: Type.Optional(DeletedSchema) },
  {
    ref: 'self_mailer_deletion',
    description:
      "Lob uses RESTful HTTP response codes to indicate success or failure of an API request. In general, 2xx indicates success, 4xx indicate an input error, and 5xx indicates an error on Lob's end.",
  },
)

export type SelfMailerDeletion = Static<typeof SelfMailerDeletionSchema>

export const SelfMailerEditableSchema = Type.Intersect(
  [
    SelfMailerBaseSchema,
    InputToSchema,
    InputFromUsSchema,
    Type.Object({
      inside: Type.Union(
        [HtmlStringSchema, TmplIdSchema, RemoteFileUrlSchema, LocalFilePathSchema],
        {
          description:
            'The artwork to use as the inside of your self mailer.\n\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- PDF, PNG, and JPGs must be sized at 6"x18" at 300 DPI, while supplied HTML will be rendered to the specified `size`.\n- Be sure to leave room for address and postage information by following the templates provided here:\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/self_mailers/6x18_sfm_bifold_template.pdf" target="_blank">6x18 bifold template</a>\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/self_mailers/12x9_sfm_bifold_template.pdf" target="_blank">12x9 bifold template</a>\n  - <a href="https://s3-us-west-2.amazonaws.com/public.lob.com/assets/templates/self_mailers/17_75x9_trifold_sfm_template.pdf" target="_blank">17.75x9 trifold template</a>\n\n\nSee [here](#section/HTML-Examples) for HTML examples.\n',
        },
      ),
      outside: Type.Union(
        [HtmlStringSchema, TmplIdSchema, RemoteFileUrlSchema, LocalFilePathSchema],
        {
          description:
            'The artwork to use as the outside of your self mailer.\n\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- PDF, PNG, and JPGs must be sized at 6"x18" at 300 DPI, while supplied HTML will be rendered to the specified `size`.\n\nSee [here](#section/HTML-Examples) for HTML examples.\n',
        },
      ),
      billing_group_id: Type.Optional(BillingGroupIdSchema),
      qr_code: Type.Optional(QrCodeSchema),
      use_type: SfmUseTypeSchema,
      service_request_number: Type.Optional(ServiceRequestNumberSchema),
      fsc: Type.Optional(
        Type.Boolean({
          description:
            'This is in beta. Contact support@lob.com or your account contact to learn more. Not available for `11x9_bifold` self-mailer size.',
          default: false,
        }),
      ),
      print_speed: Type.Optional(PrintSpeedSchema),
      to: Type.Unknown(),
    }),
  ],
  { ref: 'self_mailer_editable' },
)

export type SelfMailerEditable = Static<typeof SelfMailerEditableSchema>

export const SnapPackIdSchema = Type.String({
  ref: 'snap_pack_id',
  pattern: '^ord_[0-9a-f]{26}$',
  description: 'Unique identifier prefixed with `ord_`.',
})

export type SnapPackId = Static<typeof SnapPackIdSchema>

export const SnapPackSizeSchema = Type.Optional(
  Type.Literal('8.5x11', {
    ref: 'snap_pack_size',
    description: 'Specifies the size of the snap pack.',
    default: '8.5x11',
  }),
)

export type SnapPackSize = Static<typeof SnapPackSizeSchema>

export const SnapPackBaseSchema = Type.Intersect(
  [EditableSchema, Type.Object({ size: Type.Optional(SnapPackSizeSchema) })],
  { ref: 'snap_pack_base' },
)

export type SnapPackBase = Static<typeof SnapPackBaseSchema>

export const SnapPackUseTypeSchema = Type.Union([
  Type.Union([Type.Literal('marketing'), Type.Literal('operational')], {
    ref: 'snap_pack_use_type',
    description:
      'The use type for each mailpiece. Can be one of marketing, operational, or null. Null use_type is only allowed if an account default use_type is selected in Account Settings. For more information on use_type, see our  [Help Center article](https://help.lob.com/print-and-mail/building-a-mail-strategy/managing-mail-settings/declaring-mail-use-type).',
  }),
  Type.Null(),
])

export type SnapPackUseType = Static<typeof SnapPackUseTypeSchema>

export const SnapPackSchema = Type.Intersect(
  [
    SnapPackBaseSchema,
    GeneratedSchema,
    FromUsSchema,
    Type.Object({
      id: SnapPackIdSchema,
      outside_template_id: Type.Optional(
        Type.Intersect([TmplIdSchema, Type.Union([Type.String(), Type.Null()])], {
          description: 'The unique ID of the HTML template used for the outside of the snap pack.',
        }),
      ),
      inside_template_id: Type.Optional(
        Type.Intersect([TmplIdSchema, Type.Union([Type.String(), Type.Null()])], {
          description: 'The unique ID of the HTML template used for the inside of the snap pack.',
        }),
      ),
      outside_template_version_id: Type.Optional(
        Type.Intersect([VrsnIdSchema, Type.Union([Type.String(), Type.Null()])], {
          description:
            'The unique ID of the specific version of the HTML template used for the outside of the snap pack.',
        }),
      ),
      inside_template_version_id: Type.Optional(
        Type.Intersect([VrsnIdSchema, Type.Union([Type.String(), Type.Null()])], {
          description:
            'The unique ID of the specific version of the HTML template used for the inside of the snap pack.',
        }),
      ),
      object: Type.Optional(
        Type.Literal('snap_pack', { description: 'Value is resource type.', default: 'snap_pack' }),
      ),
      tracking_events: Type.Optional(
        Type.Array(TrackingEventNormalSchema, {
          description:
            'An array of tracking events ordered by ascending `time`. Not populated in test mode.',
        }),
      ),
      use_type: SnapPackUseTypeSchema,
      url: SignedLinkSchema,
      fsc: Type.Optional(
        Type.Boolean({
          description:
            'Contact support@lob.com or your account contact to learn more. Not available for snap_pack currently.',
          default: false,
        }),
      ),
      status: Type.Optional(StatusSchema),
      campaign_id: Type.Optional(CampaignIdSchema),
      failure_reason: Type.Optional(Type.Union([FailureReasonSchema, Type.Null()])),
      color: Type.Optional(ColorSchema),
    }),
  ],
  { ref: 'snap_pack' },
)

export type SnapPack = Static<typeof SnapPackSchema>

export const SnapPackDeletionSchema = Type.Object(
  { id: Type.Optional(SnapPackIdSchema), deleted: Type.Optional(DeletedSchema) },
  {
    ref: 'snap_pack_deletion',
    description:
      "Lob uses RESTful HTTP response codes to indicate success or failure of an API request. In general, 2xx indicates success, 4xx indicate an input error, and 5xx indicates an error on Lob's end.",
  },
)

export type SnapPackDeletion = Static<typeof SnapPackDeletionSchema>

export const SnapPackEditableSchema = Type.Intersect(
  [
    SnapPackBaseSchema,
    InputToSchema,
    InputFromUsSchema,
    Type.Object({
      inside: Type.Union(
        [HtmlStringSchema, TmplIdSchema, RemoteFileUrlSchema, LocalFilePathSchema],
        {
          description:
            'The artwork to use as the inside of your snap pack.\n\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- PDF, PNG, and JPGs must be sized at 8.5"x11" at 300 DPI, while supplied HTML will be rendered to the specified `size`.\n- Be sure to leave room for address and postage information by following the template provided here:\n  - <a href="https://s3.us-west-2.amazonaws.com/public.lob.com/assets/8.5x11_Snappack_template_address.pdf" target="_blank">8.5x11 snap pack template</a>\n\n\nSee [here](#section/HTML-Examples) for HTML examples.\n',
        },
      ),
      outside: Type.Union(
        [HtmlStringSchema, TmplIdSchema, RemoteFileUrlSchema, LocalFilePathSchema],
        {
          description:
            'The artwork to use as the outside of your snap pack.\n\nNotes:\n- HTML merge variables should not include delimiting whitespace.\n- PDF, PNG, and JPGs must be sized at 6"x18" at 300 DPI, while supplied HTML will be rendered to the specified `size`.\n\nSee [here](#section/HTML-Examples) for HTML examples.\n',
        },
      ),
      billing_group_id: Type.Optional(BillingGroupIdSchema),
      use_type: SnapPackUseTypeSchema,
      color: Type.Optional(Type.Intersect([ColorSchema], { default: false })),
      qr_code: Type.Optional(QrCodeSchema),
      print_speed: Type.Optional(PrintSpeedSchema),
      to: Type.Unknown(),
    }),
  ],
  { ref: 'snap_pack_editable' },
)

export type SnapPackEditable = Static<typeof SnapPackEditableSchema>

export const TemplateHtmlSchema = Type.String({
  ref: 'template_html',
  maxLength: 100000,
  description:
    'An HTML string of less than 100,000 characters to be used as the `published_version` of this template. See [here](#section/HTML-Examples) for guidance on designing HTML templates. Please see endpoint specific documentation for any other product-specific HTML details:\n- [Postcards](#operation/postcard_create) - `front` and `back`\n- [Self Mailers](#operation/self_mailer_create) - `inside` and `outside`\n- [Letters](#operation/letter_create) - `file`\n- [Checks](#operation/check_create) - `check_bottom` and `attachment`\n- [Cards](#operation/card_create) - `front` and `back`\n\nIf there is a syntax error with your variable names within your HTML, then an error will be thrown, e.g. using a `{{#users}}` opening tag without the corresponding closing tag `{{/users}}`.\n',
})

export type TemplateHtml = Static<typeof TemplateHtmlSchema>

export const EngineSchema = Type.Optional(
  Type.Union([
    Type.Union([Type.Literal('legacy'), Type.Literal('handlebars')], {
      ref: 'engine',
      description:
        "The engine used to combine HTML template with merge variables.\n  * `legacy` - Lob's original engine\n  * `handlebars`\n",
      default: 'legacy',
    }),
    Type.Null(),
  ]),
)

export type Engine = Static<typeof EngineSchema>

export const TemplateRequiredVarsSchema = Type.Array(Type.String(), {
  ref: 'template_required_vars',
  description:
    'An array of required variables to be used in a template. Only available for `handlebars` templates.\n',
})

export type TemplateRequiredVars = Static<typeof TemplateRequiredVarsSchema>

export const TemplateVersionWritableSchema = Type.Object(
  {
    description: Type.Optional(ResourceDescriptionSchema),
    html: TemplateHtmlSchema,
    engine: Type.Optional(EngineSchema),
    required_vars: Type.Optional(TemplateRequiredVarsSchema),
  },
  { ref: 'template_version_writable' },
)

export type TemplateVersionWritable = Static<typeof TemplateVersionWritableSchema>

export const TemplateVersionSchema = Type.Intersect(
  [
    TemplateVersionWritableSchema,
    LobBaseSchema,
    Type.Object({
      id: VrsnIdSchema,
      suggest_json_editor: Type.Optional(
        Type.Boolean({
          description: 'Used by frontend, true if the template uses advanced features.\n',
        }),
      ),
      merge_variables: Type.Optional(
        Type.Object(
          {},
          {
            description:
              "Object representing the keys of every merge variable present in the template. It has one key named 'keys', and its value is an array of strings.\n",
          },
        ),
      ),
      object: Type.Optional(
        Type.Literal('version', { description: 'Value is resource type.', default: 'version' }),
      ),
    }),
  ],
  { ref: 'template_version' },
)

export type TemplateVersion = Static<typeof TemplateVersionSchema>

export const TemplateVersionUpdatableSchema = Type.Object(
  {
    description: Type.Optional(ResourceDescriptionSchema),
    engine: Type.Optional(EngineSchema),
    required_vars: Type.Optional(TemplateRequiredVarsSchema),
  },
  { ref: 'template_version_updatable' },
)

export type TemplateVersionUpdatable = Static<typeof TemplateVersionUpdatableSchema>

export const TemplateVersionDeletionSchema = Type.Object(
  { id: Type.Optional(VrsnIdSchema), deleted: Type.Optional(DeletedSchema) },
  {
    ref: 'template_version_deletion',
    description:
      "Lob uses RESTful HTTP response codes to indicate success or failure of an API request. In general, 2xx indicates success, 4xx indicate an input error, and 5xx indicates an error on Lob's end.",
  },
)

export type TemplateVersionDeletion = Static<typeof TemplateVersionDeletionSchema>

export const TemplateSchema = Type.Object(
  {
    description: Type.Optional(ResourceDescriptionSchema),
    id: TmplIdSchema,
    versions: Type.Array(TemplateVersionSchema, {
      description:
        'An array of all non-deleted [version objects](#tag/Template-Versions) associated with the template.',
    }),
    published_version: Type.Intersect([
      Type.Any({
        description:
          "The template's currently published version. This version will be used in any Print & Mail API requests that reference the specified template.",
      }),
      TemplateVersionSchema,
    ]),
    object: Type.Optional(
      Type.Literal('template', { description: 'Value is resource type.', default: 'template' }),
    ),
    metadata: Type.Optional(MetadataSchema),
    date_created: Type.Optional(DateCreatedSchema),
    date_modified: Type.Optional(DateModifiedSchema),
    deleted: Type.Optional(DeletedSchema),
  },
  { ref: 'template' },
)

export type Template = Static<typeof TemplateSchema>

export const TemplateUpdateSchema = Type.Object(
  {
    description: Type.Optional(ResourceDescriptionSchema),
    published_version: Type.Optional(
      Type.Intersect([
        Type.String({
          description:
            "The ID of the published version of a template you'd like to update. The published version is the one that will be used in any Print & Mail API requests that reference the specified template. Will err if the referenced `published_version` has been deleted or does not exist.",
        }),
        VrsnIdSchema,
      ]),
    ),
  },
  { ref: 'template_update' },
)

export type TemplateUpdate = Static<typeof TemplateUpdateSchema>

export const TemplateDeletionSchema = Type.Object(
  { id: Type.Optional(TmplIdSchema), deleted: Type.Optional(DeletedSchema) },
  {
    ref: 'template_deletion',
    description:
      "Lob uses RESTful HTTP response codes to indicate success or failure of an API request. In general, 2xx indicates success, 4xx indicate an input error, and 5xx indicates an error on Lob's end.",
  },
)

export type TemplateDeletion = Static<typeof TemplateDeletionSchema>

export const TemplateWritableSchema = Type.Object(
  {
    description: Type.Optional(ResourceDescriptionSchema),
    html: TemplateHtmlSchema,
    metadata: Type.Optional(MetadataSchema),
    engine: Type.Optional(EngineSchema),
    required_vars: Type.Optional(TemplateRequiredVarsSchema),
  },
  { ref: 'template_writable' },
)

export type TemplateWritable = Static<typeof TemplateWritableSchema>

export const UploadUpdatableSchema = Type.Object(
  {
    originalFilename: Type.Optional(
      Type.String({ description: 'Original filename provided when the upload is created.' }),
    ),
    requiredAddressColumnMapping: Type.Optional(RequiredAddressColumnMappingSchema),
    optionalAddressColumnMapping: Type.Optional(OptionalAddressColumnMappingSchema),
    metadata: Type.Optional(UploadsMetadataSchema),
    mergeVariableColumnMapping: Type.Optional(MergeVariableColumnMappingSchema),
  },
  { ref: 'upload_updatable' },
)

export type UploadUpdatable = Static<typeof UploadUpdatableSchema>

export const UploadFileSchema = Type.Object(
  {
    message: Type.Optional(
      Type.Literal('File uploaded successfully', { default: 'File uploaded successfully' }),
    ),
    filename: Type.String(),
  },
  { ref: 'upload_file' },
)

export type UploadFile = Static<typeof UploadFileSchema>

export const UploadCreateExportSchema = Type.Object(
  {
    message: Type.Optional(
      Type.Literal('Export is processing', { default: 'Export is processing' }),
    ),
    exportId: Type.String({ examples: ['ex_2dafd758ed3da9c43'] }),
  },
  { ref: 'upload_create_export' },
)

export type UploadCreateExport = Static<typeof UploadCreateExportSchema>

export const ExIdSchema = Type.String({
  ref: 'ex_id',
  pattern: '^ex_[a-zA-Z0-9]+$',
  description: 'Unique identifier prefixed with `ex_`.',
})

export type ExId = Static<typeof ExIdSchema>

export const UsAutocompletionsWritableSchema = Type.Object(
  {
    address_prefix: Type.String({
      description: 'Only accepts numbers and street names in an alphanumeric format.\n',
    }),
    city: Type.Optional(
      Type.String({
        description:
          'An optional city input used to filter suggestions. Case insensitive and does not match partial abbreviations.\n',
      }),
    ),
    state: Type.Optional(
      Type.String({
        description:
          'An optional state input used to filter suggestions. Case insensitive and does not match partial abbreviations.\n',
      }),
    ),
    zip_code: Type.Optional(
      Type.String({
        description:
          'An optional ZIP Code input used to filter suggestions. Matches partial entries.\n',
      }),
    ),
    geo_ip_sort: Type.Optional(
      Type.Boolean({
        description:
          'If `true`, sort suggestions by proximity to the IP set in the `X-Forwarded-For` header.\n',
      }),
    ),
  },
  { ref: 'us_autocompletions_writable' },
)

export type UsAutocompletionsWritable = Static<typeof UsAutocompletionsWritableSchema>

export const UsAutoIdSchema = Type.String({
  ref: 'us_auto_id',
  pattern: '^us_auto_[a-zA-Z0-9]+$',
  description: 'Unique identifier prefixed with `us_auto_`.',
})

export type UsAutoId = Static<typeof UsAutoIdSchema>

export const SuggestionsSchema = Type.Object(
  {
    primary_line: Type.String({
      description:
        'The primary delivery line (usually the street address) of the address.\nCombination of the following applicable `components` (primary number &\nsecondary information may be missing or inaccurate):\n* `primary_number`\n* `street_predirection`\n* `street_name`\n* `street_suffix`\n* `street_postdirection`\n* `secondary_designator`\n* `secondary_number`\n* `pmb_designator`\n* `pmb_number`\n',
    }),
    city: CitySchema,
    state: StateSchema,
    zip_code: Type.Intersect([
      Type.Any({
        description:
          'Must be formatted as a US ZIP or ZIP+4 (e.g. `94107`, `941072282`, `94107-2282`).\n',
      }),
      ZipCodeSchema,
    ]),
    object: Type.Optional(
      Type.Literal('us_autocompletion', {
        description: 'Value is resource type.',
        default: 'us_autocompletion',
      }),
    ),
  },
  { ref: 'suggestions' },
)

export type Suggestions = Static<typeof SuggestionsSchema>

export const UsAutocompletionsSchema = Type.Object(
  {
    id: Type.Optional(UsAutoIdSchema),
    suggestions: Type.Optional(
      Type.Array(SuggestionsSchema, {
        minItems: 0,
        maxItems: 10,
        description: 'An array of objects representing suggested addresses.\n',
      }),
    ),
    object: Type.Optional(
      Type.Literal('us_autocompletion', {
        description: 'Value is resource type.',
        default: 'us_autocompletion',
      }),
    ),
  },
  { ref: 'us_autocompletions' },
)

export type UsAutocompletions = Static<typeof UsAutocompletionsSchema>

export const LocationSchema = Type.Object(
  {
    latitude: Type.Union([
      Type.Number({
        minimum: -90,
        maximum: 90,
        description:
          'A positive or negative decimal indicating the geographic latitude of the address, specifying the north-to-south position of a location. This should be input with `longitude` to pinpoint locations on a map.\n',
      }),
      Type.Null(),
    ]),
    longitude: Type.Union([
      Type.Number({
        minimum: -180,
        maximum: 180,
        description:
          'A positive or negative decimal indicating the geographic longitude of the address, specifying the north-to-south position of a location. This should be input with `latitude` to pinpoint locations on a map.\n',
      }),
      Type.Null(),
    ]),
  },
  { ref: 'location' },
)

export type Location = Static<typeof LocationSchema>

export const ReverseGeocodeIdSchema = Type.String({
  ref: 'reverse_geocode_id',
  pattern: '^us_reverse_geocode_[a-zA-Z0-9_]+$',
  description: 'Unique identifier prefixed with `us_reverse_geocode_`.',
})

export type ReverseGeocodeId = Static<typeof ReverseGeocodeIdSchema>

export const ComponentsSchema = Type.Object(
  {
    zip_code: Type.String({ pattern: '^\\d{5}$', description: 'The 5-digit ZIP code' }),
    zip_code_plus_4: Type.Intersect([
      Type.Any({ description: 'A 4-digit ZIP add-on code' }),
      ZipCodePlus4Schema,
    ]),
  },
  {
    ref: 'components',
    description:
      'A nested object containing a breakdown of each component of a reverse geocoded response.',
  },
)

export type Components = Static<typeof ComponentsSchema>

export const LocationAnalysisSchema = Type.Object(
  {
    latitude: Type.Union([
      Type.Number({
        minimum: -90,
        maximum: 90,
        description:
          'A positive or negative decimal indicating the geographic latitude of the address, specifying the north-to-south position of a location. This should be used with `longitude` to pinpoint locations on a map. Will not be returned for undeliverable addresses or military addresses (state is `AA`, `AE`, or `AP`).\n',
      }),
      Type.Null(),
    ]),
    longitude: Type.Union([
      Type.Number({
        minimum: -180,
        maximum: 180,
        description:
          'A positive or negative decimal indicating the geographic longitude of the address, specifying the north-to-south position of a location. This should be used with `latitude` to pinpoint locations on a map. Will not be returned for undeliverable addresses or military addresses (state is `AA`, `AE`, or `AP`).\n',
      }),
      Type.Null(),
    ]),
    distance: Type.Number({
      description: 'The distance from the input location to this exact zip code in miles.\n',
    }),
  },
  {
    ref: 'location_analysis',
    description:
      'A nested object containing a breakdown of the analysis of a reverse geocoded location.',
  },
)

export type LocationAnalysis = Static<typeof LocationAnalysisSchema>

export const AddressesSchema = Type.Object(
  {
    components: Type.Optional(ComponentsSchema),
    location_analysis: Type.Optional(LocationAnalysisSchema),
  },
  { ref: 'addresses' },
)

export type Addresses = Static<typeof AddressesSchema>

export const ReverseGeocodeSchema = Type.Object(
  {
    id: Type.Optional(ReverseGeocodeIdSchema),
    addresses: Type.Optional(Type.Array(AddressesSchema, { description: 'list of addresses\n' })),
    object: Type.Optional(
      Type.Literal('us_reverse_geocode_lookup', {
        description: 'Value is resource type.',
        default: 'us_reverse_geocode_lookup',
      }),
    ),
  },
  { ref: 'reverse_geocode' },
)

export type ReverseGeocode = Static<typeof ReverseGeocodeSchema>

export const SingleLineAddressSchema = Type.Object(
  {
    address: Type.String({
      maxLength: 500,
      description:
        'The entire address in one string (e.g., "210 King Street 94107"). _Does not support a recipient and will error when other payload parameters are provided._\n',
    }),
  },
  { ref: 'single_line_address' },
)

export type SingleLineAddress = Static<typeof SingleLineAddressSchema>

export const UsVerificationsWritableSchema = Type.Union(
  [MultipleComponentsSchema, SingleLineAddressSchema],
  { ref: 'us_verifications_writable' },
)

export type UsVerificationsWritable = Static<typeof UsVerificationsWritableSchema>

export const Zip5Schema = Type.Object(
  {
    zip_code: Type.String({
      pattern: '^\\d{5}$',
      description: 'A 5-digit ZIP code.',
      examples: ['94107'],
    }),
  },
  { ref: 'zip5' },
)

export type Zip5 = Static<typeof Zip5Schema>

export const ZipIdSchema = Type.String({
  ref: 'zip_id',
  pattern: '^us_zip_[a-zA-Z0-9]+$',
  description: 'Unique identifier prefixed with `us_zip_`.',
})

export type ZipId = Static<typeof ZipIdSchema>

export const ZipLookupCitySchema = Type.Object(
  {
    city: CitySchema,
    state: StateSchema,
    county: CountySchema,
    county_fips: CountyFipsSchema,
    preferred: Type.Boolean({
      description:
        'Indicates whether or not the city is the <a href="https://en.wikipedia.org/wiki/ZIP_Code#ZIP_Codes_and_previous_zoning_lines" target="_blank">USPS default city</a> (preferred city) of a ZIP code. There is only one preferred city per ZIP code, which will always be in position 0 in the array of cities.\n',
      examples: [true],
    }),
  },
  { ref: 'zip_lookup_city' },
)

export type ZipLookupCity = Static<typeof ZipLookupCitySchema>

export const ZipSchema = Type.Intersect(
  [
    Zip5Schema,
    Type.Object({
      id: ZipIdSchema,
      cities: Type.Array(ZipLookupCitySchema, {
        description:
          'An array of city objects containing valid cities for the `zip_code`. Multiple cities will be returned if more than one city is associated with the input ZIP code.\n',
      }),
      zip_code_type: ZipCodeTypeSchema,
      object: Type.Optional(
        Type.Literal('us_zip_lookup', {
          description: 'Value is resource type.',
          default: 'us_zip_lookup',
        }),
      ),
    }),
  ],
  { ref: 'zip' },
)

export type Zip = Static<typeof ZipSchema>

export const PostcardTypesSchema = Type.Union(
  [
    Type.Literal('postcard.created'),
    Type.Literal('postcard.rejected'),
    Type.Literal('postcard.rendered_pdf'),
    Type.Literal('postcard.rendered_thumbnails'),
    Type.Literal('postcard.deleted'),
    Type.Literal('postcard.delivered'),
    Type.Literal('postcard.failed'),
    Type.Literal('postcard.mailed'),
    Type.Literal('postcard.in_transit'),
    Type.Literal('postcard.in_local_area'),
    Type.Literal('postcard.international_exit'),
    Type.Literal('postcard.processed_for_delivery'),
    Type.Literal('postcard.re-routed'),
    Type.Literal('postcard.returned_to_sender'),
    Type.Literal('postcard.viewed'),
  ],
  { ref: 'postcard_types', description: 'Unique identifier referring to status of postcard' },
)

export type PostcardTypes = Static<typeof PostcardTypesSchema>

export const SelfMailerTypesSchema = Type.Union(
  [
    Type.Literal('self_mailer.created'),
    Type.Literal('self_mailer.rejected'),
    Type.Literal('self_mailer.rendered_pdf'),
    Type.Literal('self_mailer.rendered_thumbnails'),
    Type.Literal('self_mailer.deleted'),
    Type.Literal('self_mailer.delivered'),
    Type.Literal('self_mailer.failed'),
    Type.Literal('self_mailer.mailed'),
    Type.Literal('self_mailer.in_transit'),
    Type.Literal('self_mailer.in_local_area'),
    Type.Literal('self_mailer.international_exit'),
    Type.Literal('self_mailer.processed_for_delivery'),
    Type.Literal('self_mailer.re-routed'),
    Type.Literal('self_mailer.returned_to_sender'),
    Type.Literal('self_mailer.viewed'),
  ],
  { ref: 'self_mailer_types', description: 'Unique identifier referring to status of self mailer' },
)

export type SelfMailerTypes = Static<typeof SelfMailerTypesSchema>

export const LetterTypesSchema = Type.Union(
  [
    Type.Literal('letter.created'),
    Type.Literal('letter.rejected'),
    Type.Literal('letter.rendered_pdf'),
    Type.Literal('letter.rendered_thumbnails'),
    Type.Literal('letter.deleted'),
    Type.Literal('letter.delivered'),
    Type.Literal('letter.failed'),
    Type.Literal('letter.mailed'),
    Type.Literal('letter.in_transit'),
    Type.Literal('letter.in_local_area'),
    Type.Literal('letter.international_exit'),
    Type.Literal('letter.processed_for_delivery'),
    Type.Literal('letter.re-routed'),
    Type.Literal('letter.returned_to_sender'),
    Type.Literal('letter.certified.mailed'),
    Type.Literal('letter.certified.in_transit'),
    Type.Literal('letter.certified.in_local_area'),
    Type.Literal('letter.certified.processed_for_delivery'),
    Type.Literal('letter.certified.re-routed'),
    Type.Literal('letter.certified.returned_to_sender'),
    Type.Literal('letter.certified.delivered'),
    Type.Literal('letter.certified.pickup_available'),
    Type.Literal('letter.certified.issue'),
    Type.Literal('letter.return_envelope.created'),
    Type.Literal('letter.return_envelope.delivered'),
    Type.Literal('letter.return_envelope.in_transit'),
    Type.Literal('letter.return_envelope.in_local_area'),
    Type.Literal('letter.return_envelope.international_exit'),
    Type.Literal('letter.return_envelope.processed_for_delivery'),
    Type.Literal('letter.return_envelope.re_routed'),
    Type.Literal('letter.return_envelope.returned_to_sender'),
    Type.Literal('letter.viewed'),
  ],
  { ref: 'letter_types', description: 'Unique identifier referring to status of letter' },
)

export type LetterTypes = Static<typeof LetterTypesSchema>

export const CheckTypesSchema = Type.Union(
  [
    Type.Literal('check.created'),
    Type.Literal('check.rejected'),
    Type.Literal('check.rendered_pdf'),
    Type.Literal('check.rendered_thumbnails'),
    Type.Literal('check.deleted'),
    Type.Literal('check.delivered'),
    Type.Literal('check.failed'),
    Type.Literal('check.mailed'),
    Type.Literal('check.in_transit'),
    Type.Literal('check.in_local_area'),
    Type.Literal('check.international_exit'),
    Type.Literal('check.processed_for_delivery'),
    Type.Literal('check.re-routed'),
    Type.Literal('check.returned_to_sender'),
  ],
  { ref: 'check_types', description: 'Unique identifier referring to status of check' },
)

export type CheckTypes = Static<typeof CheckTypesSchema>

export const AddressTypesSchema = Type.Union(
  [Type.Literal('address.created'), Type.Literal('address.deleted')],
  { ref: 'address_types', description: 'Unique identifier referring to status of address' },
)

export type AddressTypes = Static<typeof AddressTypesSchema>

export const BankAccountTypesSchema = Type.Union(
  [
    Type.Literal('bank_account.created'),
    Type.Literal('bank_account.deleted'),
    Type.Literal('bank_account.verified'),
  ],
  {
    ref: 'bank_account_types',
    description: 'Unique identifier referring to status of bank account',
  },
)

export type BankAccountTypes = Static<typeof BankAccountTypesSchema>

export const EventTypeSchema = Type.Object(
  {
    id: Type.Union([
      PostcardTypesSchema,
      SelfMailerTypesSchema,
      LetterTypesSchema,
      CheckTypesSchema,
      AddressTypesSchema,
      BankAccountTypesSchema,
    ]),
    enabled_for_test: Type.Boolean({
      description:
        'Value is `true` if the event type is enabled in both the test and live environments and `false` if it is only enabled in the live environment.',
    }),
    resource: Type.Union([
      Type.Literal('postcards'),
      Type.Literal('self mailers'),
      Type.Literal('letters'),
      Type.Literal('checks'),
      Type.Literal('addresses'),
      Type.Literal('bank accounts'),
    ]),
    object: Type.Optional(
      Type.Literal('event_type', { description: 'Value is resource type.', default: 'event_type' }),
    ),
  },
  { ref: 'event_type' },
)

export type EventType = Static<typeof EventTypeSchema>

export const EventsSchema = Type.Object(
  {
    id: Type.String({
      pattern: '^evt_[a-zA-Z0-9_]+$',
      description: 'Unique identifier prefixed with `evt_`.',
    }),
    body: Type.Object(
      {},
      {
        description:
          'The body of the associated resource as they were at the time of the event, i.e. the [postcard object](#operation/postcard_retrieve), [the letter object](#operation/letter_retrieve), [the check object](#operation/check_retrieve), [the address object](#operation/address_retrieve), or [the bank account object](#operation/bank_account_retrieve). For `.deleted` events, the body matches the response for the corresponding delete endpoint for that resource (e.g. the [postcard delete response](#operation/postcard_delete)).',
      },
    ),
    reference_id: Type.String({
      description: 'Unique identifier of the related resource for the event.',
    }),
    event_type: EventTypeSchema,
    date_created: DateCreatedSchema,
    object: Type.Optional(
      Type.Literal('event', { description: 'Value is resource type.', default: 'event' }),
    ),
  },
  { ref: 'events' },
)

export type Events = Static<typeof EventsSchema>

export const LimitParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) >= 1,
            () => 'must be >= 1',
          ),
          (value) => Number(value) <= 100,
          () => 'must be <= 100',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const BeforeAfterParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Intersect([
      Type.Object({
        before: Type.Optional(
          Type.String({
            description:
              'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
          }),
        ),
        after: Type.Optional(
          Type.String({
            description:
              'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
          }),
        ),
      }),
      Type.Union([Type.Any(), Type.Any()]),
    ]),
  ),
)
export const IncludeParamsSchema = resolver(toStandardSchemaV1(Type.Array(Type.String())))
export const DateCreatedParamsSchema = resolver(toStandardSchemaV1(DateFilterSchema))
export const MetadataParamsSchema = resolver(toStandardSchemaV1(MetadataSchema))
export const OffsetParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
          (value) => Number.isSafeInteger(Number(value)),
          () => 'must be a safe integer',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const DateModifiedParamsSchema = resolver(toStandardSchemaV1(DateFilterSchema))
export const SendDateParamsSchema = resolver(toStandardSchemaV1(SendDateSchema))
export const MailTypeParamsSchema = resolver(toStandardSchemaV1(MailTypeSchema))
export const SortByParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Intersect([
      Type.Object({
        date_created: Type.Optional(Type.Union([Type.Literal('asc'), Type.Literal('desc')])),
        send_date: Type.Optional(Type.Union([Type.Literal('asc'), Type.Literal('desc')])),
      }),
      Type.Union([Type.Any(), Type.Any()]),
    ]),
  ),
)
export const CampaignIdParamsSchema = resolver(toStandardSchemaV1(CampaignIdSchema))
export const StatusParamsSchema = resolver(toStandardSchemaV1(StatusSchema))
export const IdemHeaderParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({ maxLength: 256, examples: ['026e7634-24d7-486c-a0bb-4a17fd0eebc5'] }),
  ),
)
export const IdemQueryParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({ maxLength: 256, examples: ['026e7634-24d7-486c-a0bb-4a17fd0eebc5'] }),
  ),
)
export const LangSpecParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('native'), Type.Literal('match')])),
)
export const ScheduledParamsSchema = resolver(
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
export const LobVersionParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({ pattern: '^[0-9]{4}-[0-9]{2}-[0-9]{2}$', examples: ['2024-01-01'] }),
  ),
)

export const RatelimitLimitHeaderSchema = resolver(
  toStandardSchemaV1(Type.Integer({ examples: [150] })),
)
export const RatelimitRemainingHeaderSchema = resolver(
  toStandardSchemaV1(Type.Integer({ examples: [100] })),
)
export const RatelimitResetHeaderSchema = resolver(
  toStandardSchemaV1(Type.Integer({ examples: [1528749846] })),
)

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }

export const _404Response = {
  description: 'Error',
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(ErrorSchema)),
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
      schema: resolver(toStandardSchemaV1(ErrorSchema)),
      example: { error: { code: 'not_found', message: 'address not found', status_code: 404 } },
    },
  },
}
export const AllAddressesResponse = {
  description:
    'A dictionary with a data property that contains an array of up to `limit` addresses. Each entry in the array is a separate address object. The previous and next page of address entries can be retrieved by calling the endpoint contained in the `previous_url` and `next_url` fields in the API response respectively.<br>If no more addresses are available beyond the current set of returned results, the `next_url` field will be empty.',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Intersect([
            ListSchema,
            Type.Object({
              data: Type.Optional(Type.Array(AddressSchema, { description: 'list of addresses' })),
            }),
          ]),
        ),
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
      schema: resolver(toStandardSchemaV1(AddressSchema)),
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
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(AddressSchema)) } },
}
export const AddressDeletedResponse = {
  description: 'Deleted',
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(AddressDeletionSchema)),
      example: { id: 'adr_123456789', deleted: true },
    },
  },
}
export const BankAccountErrorResponse = {
  description: 'Error',
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(ErrorSchema)),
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
      schema: resolver(toStandardSchemaV1(BankDeletionSchema)),
      example: { id: 'bank_123456789', deleted: true },
    },
  },
}
export const AllBankAccountsResponse = {
  description:
    'A dictionary with a data property that contains an array of up to `limit` bank_accounts. Each entry in the array is a separate bank_account. The previous and next page of bank_accounts can be retrieved by calling the endpoint contained in the `previous_url` and `next_url` fields in the API response respectively.<br>If no more bank_accounts are available beyond the current set of returned results, the `next_url` field will be empty.',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Intersect([
            ListSchema,
            Type.Object({
              data: Type.Optional(
                Type.Array(BankAccountSchema, { description: 'list of bank_accounts' }),
              ),
            }),
          ]),
        ),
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
      schema: resolver(toStandardSchemaV1(ErrorSchema)),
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
      schema: resolver(toStandardSchemaV1(ErrorSchema)),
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
      schema: resolver(toStandardSchemaV1(ErrorSchema)),
      example: { error: { code: 'not_found', message: 'to address not found', status_code: 404 } },
    },
  },
}
export const BookletDeletedResponse = {
  description: 'Deleted',
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(BookletDeletionSchema)),
      example: { id: 'ord_0d6a16a3fff6318ac8f8008dc1', deleted: true },
    },
  },
}
export const AllBookletsResponse = {
  description:
    'A dictionary with a data property that contains an array of up to `limit` booklets. Each entry in the array is a separate booklet. The previous and next page of booklets can be retrieved by calling the endpoint contained in the `previous_url` and `next_url` fields in the API response respectively. If no more booklets are available beyond the current set of returned results, the `next_url` field will be empty.',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Intersect([
            ListSchema,
            Type.Object({
              data: Type.Optional(Type.Array(BookletSchema, { description: 'list of booklets' })),
            }),
          ]),
        ),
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
      schema: resolver(toStandardSchemaV1(ErrorSchema)),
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
      schema: resolver(toStandardSchemaV1(BuckslipDeletionSchema)),
      example: { id: 'buckslip_123456789', deleted: true },
    },
  },
}
export const BuckslipOrderErrorResponse = {
  description: 'Error',
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(ErrorSchema)),
      example: { error: { code: 'not_found', message: 'buckslip not found', status_code: 404 } },
    },
  },
}
export const UsVerificationsErrorResponse = {
  description: 'Error',
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(ErrorSchema)),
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
      schema: resolver(toStandardSchemaV1(UsVerificationsSchema)),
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
      schema: resolver(toStandardSchemaV1(ErrorSchema)),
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
      schema: resolver(toStandardSchemaV1(IntlVerificationsSchema)),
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
      schema: resolver(
        toStandardSchemaV1(
          Type.Intersect([
            ListSchema,
            Type.Object({
              data: Type.Optional(Type.Array(CampaignSchema, { description: 'list of campaigns' })),
            }),
          ]),
        ),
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
      schema: resolver(toStandardSchemaV1(ErrorSchema)),
      example: { error: { code: 'not_found', message: 'campaign not found', status_code: 404 } },
    },
  },
}
export const CampaignDeletedResponse = {
  description: 'Deleted the campaign.',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object(
            {
              id: Type.Optional(CmpIdSchema),
              deleted: Type.Optional(
                Type.Boolean({
                  description: 'True if the resource has been successfully deleted.',
                }),
              ),
            },
            {
              description:
                "Lob uses RESTful HTTP response codes to indicate success or failure of an API request. In general, 2xx indicates success, 4xx indicate an input error, and 5xx indicates an error on Lob's end.",
            },
          ),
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
      schema: resolver(toStandardSchemaV1(CardDeletionSchema)),
      example: { id: 'card_123456789', deleted: true },
    },
  },
}
export const CardOrderErrorResponse = {
  description: 'Error',
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(ErrorSchema)),
      example: { error: { code: 'not_found', message: 'card not found', status_code: 404 } },
    },
  },
}
export const AllChecksResponse = {
  description:
    'A dictionary with a data property that contains an array of up to `limit` checks. Each entry in the array is a separate check. The previous and next page of checks can be retrieved by calling the endpoint contained in the `previous_url` and `next_url` fields in the API response respectively.<br>If no more checks are available beyond the current set of returned results, the `next_url` field will be empty.',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Intersect([
            ListSchema,
            Type.Object({
              data: Type.Optional(Type.Array(CheckSchema, { description: 'list of checks' })),
            }),
          ]),
        ),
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
      schema: resolver(toStandardSchemaV1(CheckDeletionSchema)),
      example: { id: 'chk_123456789', deleted: true },
    },
  },
}
export const CreativesErrorResponse = {
  description: 'Error',
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(ErrorSchema)),
      example: { error: { code: 'not_found', message: 'creative not found', status_code: 404 } },
    },
  },
}
export const IdentityValidationErrorResponse = {
  description: 'Error',
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(ErrorSchema)),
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
      schema: resolver(toStandardSchemaV1(IdentityValidationSchema)),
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
      schema: resolver(
        toStandardSchemaV1(
          Type.Intersect([
            ListSchema,
            Type.Object({
              data: Type.Optional(
                Type.Array(ResponseSchema, { description: 'list of Informed Delivery campaigns' }),
              ),
            }),
          ]),
        ),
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
      schema: resolver(toStandardSchemaV1(ErrorSchema)),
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
      schema: resolver(toStandardSchemaV1(IntlVerificationSchema)),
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
      schema: resolver(toStandardSchemaV1(LetterDeletionSchema)),
      example: { id: 'ltr_123456789', deleted: true },
    },
  },
}
export const AllLettersResponse = {
  description:
    'A dictionary with a data property that contains an array of up to `limit` letters. Each entry in the array is a separate letter. The previous and next page of letters can be retrieved by calling the endpoint contained in the `previous_url` and `next_url` fields in the API response respectively. If no more letters are available beyond the current set of returned results, the `next_url` field will be empty.',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Intersect([
            ListSchema,
            Type.Object({
              data: Type.Optional(Type.Array(LetterSchema, { description: 'list of letters' })),
            }),
          ]),
        ),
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
      schema: resolver(toStandardSchemaV1(PostcardDeletionSchema)),
      example: { id: 'psc_123456789', deleted: true },
    },
  },
}
export const AllPostcardsResponse = {
  description:
    'A dictionary with a data property that contains an array of up to `limit` postcards. Each entry in the array is a separate postcard. The previous and next page of postcards can be retrieved by calling the endpoint contained in the `previous_url` and `next_url` fields in the API response respectively.<br>If no more postcards are available beyond the current set of returned results, the `next_url` field will be empty.',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Intersect([
            ListSchema,
            Type.Object({
              data: Type.Optional(Type.Array(PostcardSchema, { description: 'list of postcards' })),
            }),
          ]),
        ),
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
      schema: resolver(toStandardSchemaV1(SelfMailerDeletionSchema)),
      example: { id: 'sfm_123456789', deleted: true },
    },
  },
}
export const AllSelfMailersResponse = {
  description:
    'A dictionary with a data property that contains an array of up to `limit` self_mailers. Each entry in the array is a separate self_mailer. The previous and next page of self_mailers can be retrieved by calling the endpoint contained in the `previous_url` and `next_url` fields in the API response respectively.<br>If no more self_mailers are available beyond the current set of returned results, the `next_url` field will be empty.',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Intersect([
            ListSchema,
            Type.Object({
              data: Type.Optional(
                Type.Array(SelfMailerSchema, { description: 'list of self_mailers' }),
              ),
            }),
          ]),
        ),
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
      schema: resolver(toStandardSchemaV1(SnapPackDeletionSchema)),
      example: { id: 'ord_0d6a16a3fff6318ac8f8008dc1', deleted: true },
    },
  },
}
export const AllSnapPacksResponse = {
  description:
    'A dictionary with a data property that contains an array of up to `limit` snap_packs. Each entry in the array is a separate self_mailer. The previous and next page of snap_packs can be retrieved by calling the endpoint contained in the `previous_url` and `next_url` fields in the API response respectively.<br>If no more snap_packs are available beyond the current set of returned results, the `next_url` field will be empty.',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Intersect([
            ListSchema,
            Type.Object({
              data: Type.Optional(
                Type.Array(SnapPackSchema, { description: 'list of snap_packs' }),
              ),
            }),
          ]),
        ),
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
      schema: resolver(toStandardSchemaV1(ErrorSchema)),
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
      schema: resolver(toStandardSchemaV1(TemplateVersionDeletionSchema)),
      example: { value: { id: 'vrsn_123456789', deleted: true } },
    },
  },
}
export const AllTemplateVersionsResponse = {
  description:
    'A dictionary with a data property that contains an array of up to `limit` template versions. Each entry in the array is a separate template version object. The previous and next page of template versions can be retrieved by calling the endpoint contained in the `previous_url` and `next_url` fields in the API response respectively.<br>If no more template versions are available beyond the current set of returned results, the `next_url` field will be empty.',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Intersect([
            ListSchema,
            Type.Object({
              data: Type.Optional(
                Type.Array(TemplateVersionSchema, { description: 'list of template versions' }),
              ),
            }),
          ]),
        ),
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
      schema: resolver(toStandardSchemaV1(TemplateDeletionSchema)),
      example: { value: { id: 'tmpl_123456789', deleted: true } },
    },
  },
}
export const AllTemplatesResponse = {
  description:
    'A dictionary with a data property that contains an array of up to `limit` templates. Each entry in the array is a separate template. The previous and next page of templates can be retrieved by calling the endpoint contained in the `previous_url` and `next_url` fields in the API response respectively.<br>If no more templates are available beyond the current set of returned results, the `next_url` field will be empty.',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Intersect([
            ListSchema,
            Type.Object({
              data: Type.Optional(Type.Array(TemplateSchema, { description: 'list of templates' })),
            }),
          ]),
        ),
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
      schema: resolver(toStandardSchemaV1(Type.Array(UploadSchema))),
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
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            detail: Type.Optional(
              Type.Array(
                Type.Object({
                  loc: Type.Array(Type.Union([Type.String(), Type.Integer()])),
                  msg: Type.String(),
                  type: Type.String(),
                }),
              ),
            ),
          }),
        ),
      ),
    },
  },
}
export const UploadNotFoundResponse = {
  description: 'Not Found Error',
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(ErrorSchema)),
      example: { error: { code: 'not_found', message: 'upload not found', status_code: 404 } },
    },
  },
}
export const UploadExportErrorResponse = {
  description: 'Create Export Error',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object(
            {
              code: Type.Union([Type.Literal(400), Type.Literal(404)], {
                description: 'A conventional HTTP status code',
              }),
              message: Type.String({
                description: 'A human-readable message with more details about the error',
              }),
              errors: Type.Array(Type.String(), {
                description: 'An array of pre-defined strings that identify an error',
              }),
            },
            {
              examples: [
                {
                  code: 400,
                  message: "Invalid body, check 'errors' property for more info.",
                  errors: ['type must be a string'],
                },
              ],
            },
          ),
        ),
      ),
    },
  },
}
export const UsAutocompletionsErrorResponse = {
  description: 'Error',
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(ErrorSchema)),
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
      schema: resolver(toStandardSchemaV1(UsAutocompletionsSchema)),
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
      schema: resolver(toStandardSchemaV1(ErrorSchema)),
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
      schema: resolver(toStandardSchemaV1(ReverseGeocodeSchema)),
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
      schema: resolver(toStandardSchemaV1(UsVerificationSchema)),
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
      schema: resolver(toStandardSchemaV1(ErrorSchema)),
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
      schema: resolver(toStandardSchemaV1(ZipSchema)),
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
      schema: resolver(toStandardSchemaV1(EventsSchema)),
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
      schema: resolver(
        toStandardSchemaV1(Type.Union([TrackingEventNormalSchema, TrackingEventCertifiedSchema])),
      ),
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
